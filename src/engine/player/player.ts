// Playback clock: playback = evaluate(clock), scrubbing = evaluate(scrubT) (spec §4.3, §7.4). No React.
import type { ActorId, CamKey, Lang, Timeline, Vec3 } from "../../shared/schema";
import type { AudioEngine, FrameState, PlaybackEvaluator, StageHandle } from "../api";
import { evaluate } from "./evaluate";

export interface PlayerOptions {
  stage: StageHandle;
  audio: AudioEngine | null;
  onTime?: (t: number, playing: boolean) => void;
  onFrame?: (frame: FrameState) => void;
  /** Optional deterministic physics trajectory; unsupported stories retain animation. */
  evaluator?: PlaybackEvaluator;
}

export class Player {
  /** Thumbnails use the same canonical trajectory and ownership as playback. */
  evaluateFrame(view: Timeline, t: number): FrameState {
    return this.opts.evaluator?.evaluate(view, t) ?? evaluate(view, t);
  }
  private timeline: Timeline = { segments: [], duration: 0 };
  /** A moment preview retains earlier context but excludes later moments from rendering and audio. */
  private previewTimeline: Timeline = this.timeline;
  private previewEnd: number | null = null;
  private lang: Lang = "en";
  private t = 0;
  private playing = false;
  private endT = 0;
  private wallStart = 0;
  private tStart = 0;
  private raf = 0;
  private lastFrame: FrameState | null = null;
  /** idle clock after the end (final frame holds with idle motion) */
  private idleT = 0;
  /** play() was asked to run to the end of the timeline (extend endT when the timeline grows) */
  private toEnd = false;
  private lastNow = 0;
  private resumableAudio = false;
  private seenRenderErrors = new Set<string>();
  /** debug/screenshot hook: replaces the compiled camera (e.g. a character close-up) */
  cameraOverride: ((frame: FrameState) => CamKey) | null = null;
  /** Cast inspection may show an actor who is absent from the current story. */
  castOverride: ActorId[] | null = null;
  /** debug/screenshot hook: skip rendering (the last frame stays on screen) so headless screenshots aren't starved */
  frozen = false;
  private dirty = true;
  private settleFrames = 2;
  private lastCameraOverride = this.cameraOverride;
  private lastCastOverride = this.castOverride;

  constructor(private opts: PlayerOptions) {
    this.loop = this.loop.bind(this);
    this.opts.evaluator?.setOnUpdate?.(() => {
      this.opts.audio?.setExtraFoley?.(this.opts.evaluator?.collisionCues?.() ?? []);
      this.markDirty();
    });
    this.raf = requestAnimationFrame(this.loop);
  }

  markDirty(): void {
    this.dirty = true;
    this.settleFrames = 2;
  }

  setTimeline(tl: Timeline, lang: Lang): void {
    this.markDirty();
    this.opts.evaluator?.setTimeline(tl);
    this.opts.audio?.setExtraFoley?.(this.opts.evaluator?.collisionCues?.() ?? []);
    const wasPlaying = this.playing;
    const changed = tl !== this.timeline || lang !== this.lang;
    if (changed && this.resumableAudio) { this.opts.audio?.stop(); this.resumableAudio = false; }
    this.timeline = tl;
    this.lang = lang;
    this.setPreviewEnd(this.previewEnd ?? undefined);
    if (this.t > tl.duration) this.t = tl.duration;
    if (changed && wasPlaying) {
      // timeline edited during playback: re-schedule from the current time (the engine keeps lines/music running)
      this.opts.audio?.play(this.previewTimeline, this.t, lang);
    }
    if (this.endT > tl.duration || !wasPlaying || this.toEnd) this.endT = this.previewTimeline.duration;
    // Stop at an unvoiced new paragraph; the app prepares it before resuming.
    if(wasPlaying&&this.opts.audio?.readyUntil)this.endT=Math.min(this.endT,Math.max(this.t,this.opts.audio.readyUntil(this.previewTimeline,lang,this.t)));
  }

  private setPreviewEnd(end?: number): void {
    this.previewEnd = end === undefined ? null : Math.max(0, Math.min(end, this.timeline.duration));
    this.previewTimeline = this.previewEnd === null ? this.timeline : {
      segments: this.timeline.segments.filter(s => s.offset < this.previewEnd!),
      duration: this.previewEnd,
    };
  }

  get time(): number {
    return this.t;
  }
  get isPlaying(): boolean {
    return this.playing;
  }
  get frame(): FrameState | null {
    return this.lastFrame;
  }

  play(from: number, to?: number): void {
    this.markDirty();
    this.castOverride = null;
    this.lastCastOverride = null;
    const resume = this.resumableAudio && !this.playing && Math.abs(from - this.t) < 1e-6 && (to ?? null) === this.previewEnd;
    this.resumableAudio = false;
    this.setPreviewEnd(to);
    this.t = Math.max(0, Math.min(from, this.previewTimeline.duration));
    this.toEnd = to === undefined;
    this.endT = this.previewTimeline.duration;
    this.playing = true;
    this.tStart = this.t;
    this.wallStart = performance.now();
    if (resume && this.opts.audio?.resume) this.opts.audio.resume();
    else { this.opts.audio?.stop(); this.opts.audio?.play(this.previewTimeline, this.t, this.lang); }
    this.opts.onTime?.(this.t, true);
  }

  pause(): void {
    if (!this.playing) return;
    this.playing = false;
    this.markDirty();
    this.resumableAudio = !!this.opts.audio?.pause;
    if (this.opts.audio?.pause) this.opts.audio.pause(); else this.opts.audio?.stop();
    this.opts.onTime?.(this.t, false);
  }

  seek(t: number, boundEnd?: number): void {
    if (this.playing) this.pause();
    this.markDirty();
    if (this.resumableAudio) this.opts.audio?.stop();
    this.resumableAudio = false;
    this.setPreviewEnd(boundEnd);
    this.t = Math.max(0, Math.min(t, this.previewTimeline.duration));
    this.idleT = 0;
    this.opts.onTime?.(this.t, false);
  }

  private loop(now: number): void {
    this.raf = requestAnimationFrame(this.loop);
    if (this.frozen) return;
    if (this.cameraOverride !== this.lastCameraOverride || this.castOverride !== this.lastCastOverride) {
      this.lastCameraOverride = this.cameraOverride;
      this.lastCastOverride = this.castOverride;
      this.markDirty();
    }
    const dt = this.lastNow ? Math.min(0.1, Math.max(0, (now - this.lastNow) / 1000)) : 1 / 60;
    this.lastNow = now;
    if (this.playing) {
      this.t = this.tStart + (now - this.wallStart) / 1000;
      if (this.t >= this.endT) {
        this.t = this.endT;
        this.playing = false;
        this.opts.audio?.stop();
        this.idleT = 0;
        this.markDirty();
        this.opts.onTime?.(this.t, false);
      } else {
        this.opts.onTime?.(this.t, true);
      }
    } else {
      this.idleT += dt;
    }
    // Excluding later segments keeps an exact moment endpoint on that moment's final
    // camera/lighting/pose. A partial-clip preview holds its frame instead of running on.
    const view = this.previewTimeline;
    const last = view.segments.at(-1);
    const atSegmentEnd = last && Math.abs(last.offset + last.segment.duration - view.duration) < 1e-6;
    const atEnd = !this.playing && view.duration > 0 && this.t >= view.duration - 1e-3;
    if (!this.playing && !(atEnd && atSegmentEnd) && !this.dirty && this.settleFrames <= 0 && this.cameraOverride === null) {
      return;
    }
    if (!this.playing) {
      this.dirty = false;
      if (this.settleFrames > 0) this.settleFrames--;
    }
    const evalT = atEnd && atSegmentEnd ? view.duration + this.idleT : this.t;
    try {
      let frame = this.opts.evaluator ? this.opts.evaluator.evaluate(view, evalT) : evaluate(view, evalT);
      if (this.cameraOverride) frame = { ...frame, camera: this.cameraOverride(frame) };
      if (this.castOverride) frame = { ...frame, cast: this.castOverride };
      this.lastFrame = frame;
      this.opts.stage.render(frame);
      if (this.playing && this.opts.audio) {
        const pos = {} as Record<ActorId, Vec3>;
        for (const id of Object.keys(frame.actors) as ActorId[]) pos[id] = frame.actors[id].pos;
        this.opts.audio.updateListener(frame.camera, pos);
      }
      this.opts.onFrame?.(frame);
      this.seenRenderErrors.clear();
    } catch (err) {
      const msg = err instanceof Error ? err.message || err.name : String(err);
      if (!this.seenRenderErrors.has(msg)) {
        this.seenRenderErrors.add(msg);
        console.warn("frame failed", err);
      }
    }
  }

  dispose(): void {
    cancelAnimationFrame(this.raf);
    this.seenRenderErrors.clear();
    this.opts.audio?.stop();
    this.opts.evaluator?.setOnUpdate?.(null);
    this.opts.evaluator?.dispose();
  }
}
