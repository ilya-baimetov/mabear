import type { FoleyCue, Timeline } from '../../shared/schema';
import type { FrameState, PlaybackEvaluator } from '../api';
import { evaluate } from '../player/evaluate';
import type { StageHandleEx } from '../stage';
import { needsRapierPhysics } from './replaySchedule';

/**
 * Lazy wrapper around Rapier physics replay.
 * Zero `@dimforge/rapier3d-compat` or `./stageReplay` static imports: animates synchronously
 * via `evaluate` at boot and only dynamically imports `./stageReplay` when a timeline
 * actually requires Rapier physics (`needsRapierPhysics(tl)`).
 */
export function createLazyStageReplay(
  stage: StageHandleEx,
  loader: () => Promise<PlaybackEvaluator> = () => import('./stageReplay').then((m) => m.createStageReplay(stage)),
): PlaybackEvaluator {
  let delegate: PlaybackEvaluator | null = null;
  let loading: Promise<void> | null = null;
  let disposed = false;
  let latestTimeline: Timeline = { segments: [], duration: 0 };
  let onUpdate: (() => void) | null = null;

  const ensureDelegate = () => {
    if (loading || delegate || disposed) return;
    loading = loader()
      .then((ev) => {
        if (disposed) {
          ev.dispose();
          return;
        }
        delegate = ev;
        delegate.setOnUpdate?.(onUpdate);
        delegate.setTimeline(latestTimeline);
        onUpdate?.();
      })
      .catch((err) => {
        if (!disposed) console.warn('Lazy physics failed to load; using animation playback.', err);
      })
      .finally(() => {
        loading = null;
      });
  };

  return {
    setTimeline(tl: Timeline) {
      latestTimeline = tl;
      if (delegate) {
        delegate.setTimeline(tl);
        return;
      }
      if (needsRapierPhysics(tl)) {
        ensureDelegate();
      }
    },
    evaluate(view: Timeline, t: number): FrameState {
      return delegate ? delegate.evaluate(view, t) : evaluate(view, t);
    },
    collisionCues(): readonly FoleyCue[] {
      return delegate?.collisionCues?.() ?? [];
    },
    setOnUpdate(cb: (() => void) | null) {
      onUpdate = cb;
      delegate?.setOnUpdate?.(cb);
    },
    inspect(view: Timeline, t: number) {
      return delegate?.inspect?.(view, t) ?? null;
    },
    dispose() {
      disposed = true;
      onUpdate = null;
      delegate?.setOnUpdate?.(null);
      delegate?.dispose();
      delegate = null;
    },
  };
}
