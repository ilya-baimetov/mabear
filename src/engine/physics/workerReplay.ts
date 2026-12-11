import type { FoleyCue, PropId, Timeline } from '../../shared/schema';
import type { FrameState, PlaybackEvaluator } from '../api';
import { evaluate } from '../player/evaluate';
import { applySampleToFrame, createRapierReplay, interpolateSamples, type RapierReplay } from './rapierReplay';
import { canSimulateBallContinuity, schedulePropTimeline } from './replaySchedule';
import type { PreSampledRelease, WorkerOutMessage } from './replayWorkerCore';
import type { BallImpulse, PropTransform, ReplayOptions, Sample } from './trajectory';

/**
 * Main-thread proxy for the Rapier simulation Web Worker.
 * Cancels superseded jobs by monotonic `jobId`, preserves active-window fast-forward
 * via `advance`, and maintains atomic `Trajectory.prepareActions` continuity.
 */
export class WorkerRapierReplay implements PlaybackEvaluator {
  private worker: Worker | null = null;
  private fallback: RapierReplay | null = null;
  private fingerprint = '';
  private lastRevision: number | undefined;
  private timeline: Timeline = { segments: [], duration: 0 };
  private jobId = 0;
  private samples: Sample[] = [];
  private cues: FoleyCue[] = [];
  private complete = false;
  private failed = false;
  private continuity = false;
  private reason: string | null = null;
  private propCount = 0;
  private releases: { t: number; prop: PropId }[] = [];
  private steps = 0;
  private computeMs = 0;
  private routes: { start: number; path: [number, number][]; target: string | null }[] = [];
  private pickups: { start: number; attach: number; position: [number, number, number] }[] = [];
  private impulses: BallImpulse[] = [];
  private adjustedTimeline: Timeline | null = null;
  private highestAdvanceSent = -1;
  private onUpdate: (() => void) | null = null;
  private disposed = false;
  revision = 0;

  constructor(private options: ReplayOptions = {}) {
    try {
      this.worker = new Worker(new URL('./replayWorker.ts', import.meta.url), { type: 'module' });
      this.worker.addEventListener('message', (e: MessageEvent<WorkerOutMessage>) => this.onWorkerMessage(e.data));
      this.worker.addEventListener('error', () => {
        void this.activateFallback();
      });
    } catch {
      void this.activateFallback();
    }
  }

  private async activateFallback(): Promise<void> {
    if (this.disposed || this.fallback) return;
    this.worker?.terminate();
    this.worker = null;
    const fb = await createRapierReplay(this.options);
    if (this.disposed) {
      fb.dispose();
      return;
    }
    this.fallback = fb;
    fb.setOnUpdate(this.onUpdate);
    if (this.timeline.segments.length > 0) fb.setTimeline(this.timeline, this.lastRevision);
    this.onUpdate?.();
  }

  private onWorkerMessage(msg: WorkerOutMessage): void {
    if (this.disposed || msg.jobId !== this.jobId) return;
    if (msg.type === 'error') {
      void this.activateFallback();
      return;
    }
    if (msg.type === 'snapshot') {
      for (const s of msg.samples) this.samples.push(s);
      this.cues = msg.collisionCues;
      this.complete = msg.complete;
      this.failed = msg.failed;
      this.continuity = msg.continuity;
      this.reason = msg.reason;
      this.propCount = msg.propCount;
      this.releases = msg.releases;
      this.steps = msg.steps;
      this.computeMs = msg.computeMs;
      this.routes = msg.routes;
      this.pickups = msg.pickups;
      this.impulses = msg.impulses;
      if (msg.adjustedSegments) {
        this.adjustedTimeline = { segments: msg.adjustedSegments, duration: this.timeline.duration };
      }
      this.onUpdate?.();
    }
  }

  collisionCues(): readonly FoleyCue[] {
    return this.fallback ? this.fallback.collisionCues() : this.cues;
  }

  setOnUpdate(cb: (() => void) | null): void {
    this.onUpdate = cb;
    this.fallback?.setOnUpdate(cb);
  }

  setTimeline(timeline: Timeline, revision?: number): void {
    if (this.fallback) {
      this.fallback.setTimeline(timeline, revision);
      return;
    }
    if (revision !== undefined && revision === this.lastRevision) return;
    const key = JSON.stringify(timeline);
    if (key === this.fingerprint) {
      if (revision !== undefined) this.lastRevision = revision;
      return;
    }
    this.lastRevision = revision;
    this.fingerprint = key;
    this.timeline = structuredClone(timeline);
    this.revision++;
    this.jobId++;
    this.samples = [];
    this.cues = [];
    this.complete = false;
    this.failed = false;
    this.continuity = false;
    this.reason = null;
    this.propCount = 0;
    this.releases = [];
    this.steps = 0;
    this.computeMs = 0;
    this.routes = [];
    this.pickups = [];
    this.impulses = [];
    this.adjustedTimeline = null;
    this.highestAdvanceSent = -1;

    const preSampledReleases: PreSampledRelease[] = [];
    if (this.options.sampleProp || this.options.sampleBall) {
      const allowContinuity = canSimulateBallContinuity(this.timeline);
      const scheduled = schedulePropTimeline(this.timeline, allowContinuity);
      for (const rel of scheduled.releases) {
        const held = evaluate(this.timeline, Math.max(0, rel.t - 1e-6));
        const af = held.actors[rel.actor];
        if (!af || af.posture === 'offstage' || af.opacity <= 0.05) continue;
        const transform: PropTransform | undefined =
          this.options.sampleProp?.(held, rel.actor, rel.prop) ??
          (rel.actor === 'masha' && rel.prop === 'ball' ? this.options.sampleBall?.(held) : undefined);
        if (transform) {
          preSampledReleases.push({ t: rel.t, actor: rel.actor, prop: rel.prop, transform });
        }
      }
    }

    try {
      this.worker?.postMessage({
        type: 'prepare',
        jobId: this.jobId,
        timeline: this.timeline,
        preSampledReleases,
        background: this.options.background ?? true,
      });
    } catch {
      void this.activateFallback();
    }
  }

  evaluate(view: Timeline, t: number): FrameState {
    if (this.fallback) return this.fallback.evaluate(view, t);
    const base =
      this.continuity && !this.reason && this.adjustedTimeline
        ? evaluate(
            {
              segments: this.adjustedTimeline.segments.slice(0, view.segments.length),
              duration: view.duration,
            },
            t,
          )
        : evaluate(view, t);

    if (this.failed || (this.reason && this.releases.length === 0) || this.samples.length === 0) {
      if (!this.complete && t > this.highestAdvanceSent + 1e-6 && this.timeline.duration > 0) {
        this.highestAdvanceSent = Math.min(this.timeline.duration, t + 0.25);
        this.worker?.postMessage({ type: 'advance', jobId: this.jobId, targetT: this.highestAdvanceSent });
      }
      return base;
    }

    const frontier = this.samples.at(-1)!.t;
    const at = Math.max(0, Math.min(t, view.duration));
    if (!this.complete && at > frontier + 1e-6 && at > this.highestAdvanceSent + 1e-6) {
      this.highestAdvanceSent = Math.min(this.timeline.duration, at + 0.25);
      this.worker?.postMessage({ type: 'advance', jobId: this.jobId, targetT: this.highestAdvanceSent });
    }

    const last = view.segments.at(-1);
    const left =
      view.segments.length < this.timeline.segments.length &&
      at === view.duration &&
      last &&
      Math.abs(last.offset + last.segment.duration - at) < 1e-7;
    const sample = interpolateSamples(this.samples, at, view.duration, left ? 'left' : 'right');
    if (!sample) return base;
    return applySampleToFrame(base, sample, this.releases, at);
  }

  inspect(view: Timeline, t: number) {
    if (this.fallback) return this.fallback.inspect(view, t);
    const sample = interpolateSamples(this.samples, t, view.duration) ?? {
      t,
      root: null,
      grounded: false,
      stride: 1,
      props: {},
      ball: null,
      sleeping: true,
    };
    return {
      ...sample,
      simulatedProps: this.propCount,
      simulatedReleases: this.releases.length,
      activeProps: Object.keys(sample.props) as PropId[],
      reason: this.reason,
      steps: this.steps,
      computeMs: this.computeMs,
      samples: this.samples.length,
      caches: 1,
      revision: this.revision,
      continuity: this.continuity,
      routes: this.routes,
      pickups: this.pickups,
      impulses: this.impulses,
    };
  }

  dispose(): void {
    this.disposed = true;
    this.jobId++;
    this.samples = [];
    this.cues = [];
    if (this.worker) {
      try {
        this.worker.postMessage({ type: 'dispose' });
      } catch {
        /* ignore */
      }
      this.worker.terminate();
      this.worker = null;
    }
    this.fallback?.dispose();
    this.fallback = null;
  }
}
