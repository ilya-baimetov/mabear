import type { ActorId, FoleyCue, PropId, Timeline } from '../../shared/schema';
import { loadRapier } from './rapierReplay';
import { MAX_SECONDS, PHYSICS_DT, rootReason } from './replaySchedule';
import { Trajectory, type BallImpulse, type PropTransform, type ReplayOptions, type Sample } from './trajectory';

export interface PreSampledRelease {
  t: number;
  actor: ActorId;
  prop: PropId;
  transform: PropTransform;
}

export interface WorkerPrepareRequest {
  type: 'prepare';
  jobId: number;
  timeline: Timeline;
  preSampledReleases: PreSampledRelease[];
  background: boolean;
}

export interface WorkerAdvanceRequest {
  type: 'advance';
  jobId: number;
  targetT: number;
}

export interface WorkerDisposeRequest {
  type: 'dispose';
}

export type WorkerInMessage = WorkerPrepareRequest | WorkerAdvanceRequest | WorkerDisposeRequest;

export interface WorkerSnapshotMessage {
  type: 'snapshot';
  jobId: number;
  samples: Sample[];
  collisionCues: FoleyCue[];
  complete: boolean;
  failed: boolean;
  continuity: boolean;
  reason: string | null;
  propCount: number;
  releases: { t: number; prop: PropId }[];
  steps: number;
  computeMs: number;
  routes: { start: number; path: [number, number][]; target: string | null }[];
  pickups: { start: number; attach: number; position: [number, number, number] }[];
  impulses: BallImpulse[];
  adjustedSegments?: Timeline['segments'];
}

export interface WorkerErrorMessage {
  type: 'error';
  jobId: number;
  message: string;
}

export type WorkerOutMessage = WorkerSnapshotMessage | WorkerErrorMessage;

const SLICE_BUDGET_MS = 10;

export function createReplayWorkerCore(
  post: (msg: WorkerOutMessage) => void,
  initRapier: () => Promise<void> = loadRapier,
) {
  let activeJobId = 0;
  let disposed = false;
  let traj: Trajectory | null = null;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let sentSamples = 0;
  let sentCueCount = 0;
  let sentComplete = false;

  const cancelTimer = () => {
    if (timer !== undefined) clearTimeout(timer);
    timer = undefined;
  };

  const clearJob = () => {
    cancelTimer();
    traj?.dispose();
    traj = null;
    sentSamples = 0;
    sentCueCount = 0;
    sentComplete = false;
  };

  const emitSnapshot = (jobId: number, force = false) => {
    if (!traj || disposed || jobId !== activeJobId) return;
    const complete = traj.warmingComplete;
    const newSamples = traj.samples.slice(sentSamples);
    const cuesChanged = traj.collisionCues.length !== sentCueCount;
    if (!force && newSamples.length === 0 && !cuesChanged && complete === sentComplete) return;
    sentSamples = traj.samples.length;
    sentCueCount = traj.collisionCues.length;
    sentComplete = complete;
    post({
      type: 'snapshot',
      jobId,
      samples: newSamples,
      collisionCues: [...traj.collisionCues],
      complete,
      failed: traj.failed,
      continuity: traj.continuity,
      reason: traj.reason,
      propCount: traj.propCount,
      releases: traj.releases.map((r) => ({ t: r.t, prop: r.prop })),
      steps: traj.steps,
      computeMs: traj.computeMs,
      routes: traj.routes,
      pickups: traj.pickups,
      impulses: traj.impulses,
      ...(complete && traj.continuity && !traj.reason ? { adjustedSegments: traj.view.segments } : {}),
    });
  };

  const stepSlice = (jobId: number) => {
    timer = undefined;
    if (!traj || disposed || jobId !== activeJobId) return;
    const deadline = performance.now() + SLICE_BUDGET_MS;
    while (!traj.warmingComplete && performance.now() < deadline) {
      const before = traj.samples.at(-1)!.t;
      traj.sample(Math.min(traj.view.duration, before + PHYSICS_DT * 2));
      if (traj.warmingComplete || traj.samples.at(-1)!.t <= before + 1e-9) break;
    }
    emitSnapshot(jobId, false);
    if (!traj.warmingComplete && jobId === activeJobId && !disposed) {
      timer = setTimeout(() => stepSlice(jobId), 0);
    }
  };

  async function handleMessage(msg: WorkerInMessage): Promise<void> {
    if (msg.type === 'dispose') {
      disposed = true;
      activeJobId++;
      clearJob();
      return;
    }
    if (msg.type === 'advance') {
      if (disposed || msg.jobId !== activeJobId || !traj) return;
      if (!traj.warmingComplete && msg.targetT > traj.samples.at(-1)!.t) {
        traj.sample(Math.min(traj.view.duration, msg.targetT));
        emitSnapshot(msg.jobId, true);
      }
      return;
    }
    if (msg.type === 'prepare') {
      if (disposed) return;
      clearJob();
      const jobId = msg.jobId;
      activeJobId = jobId;
      try {
        await initRapier();
        if (disposed || jobId !== activeJobId) return;
        const pool = [...msg.preSampledReleases];
        const consumePreSample = (actor: ActorId, prop: PropId): PropTransform | undefined => {
          const idx = pool.findIndex((p) => p.actor === actor && p.prop === prop);
          if (idx < 0) return undefined;
          return pool.splice(idx, 1)[0].transform;
        };
        const options: ReplayOptions = {
          background: msg.background,
          sampleProp: pool.length > 0 ? (_frame, actor, prop) => consumePreSample(actor, prop) : undefined,
        };
        const tl = msg.timeline;
        const reason = tl.duration > MAX_SECONDS ? `trial limit: ${MAX_SECONDS}s` : rootReason(tl);
        traj = new Trajectory(tl, options, reason);
        if (traj.continuity || !msg.background) {
          traj.sample(tl.duration);
          emitSnapshot(jobId, true);
          return;
        }
        emitSnapshot(jobId, true);
        if (!traj.warmingComplete) {
          timer = setTimeout(() => stepSlice(jobId), 0);
        }
      } catch (err) {
        if (jobId === activeJobId && !disposed) {
          post({ type: 'error', jobId, message: err instanceof Error ? err.message : String(err) });
        }
      }
    }
  }

  return {
    handleMessage,
    isActiveJob: (jobId: number) => !disposed && jobId === activeJobId && traj !== null,
  };
}
