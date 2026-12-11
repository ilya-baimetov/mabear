import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { textStory } from "../../scripts/interactive-objects-fixtures";
import { trialStories } from "../../scripts/rapier-trial-fixtures";
import { transformRapierSource } from "../../scripts/viteRapierWasmPlugin";
import { actorsForTimeline, openingActorsForTimeline } from "../../src/app/openingActors";
import type { PlaybackEvaluator } from "../../src/engine/api";
import { createLazyStageReplay } from "../../src/engine/physics/lazyStageReplay";
import { needsRapierPhysics } from "../../src/engine/physics/replaySchedule";
import type { StageHandleEx } from "../../src/engine/stage";
import { evaluate } from "../../src/engine/player/evaluate";
import type { FoleyCue } from "../../src/shared/schema";

describe("Track 1: Lazy boot, streaming Rapier WASM & on-demand cast", () => {
  it("needsRapierPhysics stays false for empty or non-moving/non-drop stories and true for drops/walks", () => {
    expect(needsRapierPhysics({ segments: [], duration: 0 })).toBe(false);
    const waveOnly = textStory(["Masha waves."]);
    expect(needsRapierPhysics(waveOnly)).toBe(false);

    const dropStory = textStory(["Masha takes the ball. Masha drops the ball."]);
    expect(needsRapierPhysics(dropStory)).toBe(true);

    const walkStory = trialStories().obstacle;
    expect(needsRapierPhysics(walkStory)).toBe(true);
  });

  it("createLazyStageReplay never loads Rapier for non-physics stories and loads once for physics stories", async () => {
    const cues: FoleyCue[] = [{ start: 1.2, actor: "masha", id: "prop_impact", surface: "wood", gain: 0.5, pan: 0 }];
    const mockDelegate: PlaybackEvaluator = {
      setTimeline: vi.fn(),
      evaluate: (view, t) => ({ ...evaluate(view, t), t }),
      collisionCues: () => cues,
      setOnUpdate: vi.fn(),
      inspect: () => ({ mock: true }),
      dispose: vi.fn(),
    };
    const loader = vi.fn(async () => mockDelegate);
    const lazy = createLazyStageReplay({} as StageHandleEx, loader);

    const waveOnly = textStory(["Masha waves."]);
    lazy.setTimeline(waveOnly);
    expect(loader).not.toHaveBeenCalled();
    expect(lazy.collisionCues?.()).toEqual([]);
    expect(lazy.evaluate(waveOnly, 0.5)).toEqual(evaluate(waveOnly, 0.5));

    const dropStory = textStory(["Masha takes the ball. Masha drops the ball."]);
    const onUpdate = vi.fn();
    lazy.setOnUpdate?.(onUpdate);
    lazy.setTimeline(dropStory);
    lazy.setTimeline(dropStory); // second call while loading should not trigger a duplicate load
    expect(loader).toHaveBeenCalledTimes(1);

    await new Promise((r) => setTimeout(r, 10));
    expect(mockDelegate.setTimeline).toHaveBeenCalledWith(dropStory);
    expect(mockDelegate.setOnUpdate).toHaveBeenCalledWith(onUpdate);
    expect(onUpdate).toHaveBeenCalled();
    expect(lazy.collisionCues?.()).toEqual(cues);
    expect(lazy.inspect?.(dropStory, 0)).toEqual({ mock: true });

    lazy.dispose();
    expect(mockDelegate.dispose).toHaveBeenCalled();
  });

  it("createLazyStageReplay disposes delegate if disposed before loader resolves", async () => {
    let resolveLoad!: (ev: PlaybackEvaluator) => void;
    const mockDelegate: PlaybackEvaluator = {
      setTimeline: vi.fn(),
      evaluate: (view, t) => evaluate(view, t),
      dispose: vi.fn(),
    };
    const loader = () =>
      new Promise<PlaybackEvaluator>((res) => {
        resolveLoad = res;
      });
    const lazy = createLazyStageReplay({} as StageHandleEx, loader);
    lazy.setTimeline(trialStories().obstacle);
    lazy.dispose();
    resolveLoad(mockDelegate);
    await new Promise((r) => setTimeout(r, 10));
    expect(mockDelegate.dispose).toHaveBeenCalledTimes(1);
  });

  it("lazyStageReplay module has zero static imports of @dimforge/rapier3d-compat or stageReplay", () => {
    const src = readFileSync(resolve(process.cwd(), "src/engine/physics/lazyStageReplay.ts"), "utf8");
    expect(src).not.toMatch(/from\s+['"]@dimforge\/rapier3d-compat['"]/);
    expect(src).not.toMatch(/^import\s+.*stageReplay/m);
  });

  it("openingActorsForTimeline selects only opening-scene characters rather than all 9", () => {
    expect(openingActorsForTimeline(null)).toEqual(["masha", "bear"]);
    expect(openingActorsForTimeline({ segments: [], duration: 0 })).toEqual(["masha", "bear"]);

    const tl = textStory(["Masha waves at Bear.", "Rosie waves. Hare dances."]);
    expect(openingActorsForTimeline(tl)).toEqual(["masha", "bear"]);
    expect(actorsForTimeline(tl)).toEqual(["masha", "bear", "hare", "rosie"]);
  });

  it("transformRapierSource removes base64 WASM blob and replaces it with streaming URL expression", () => {
    const sample = 'function FC(){return DC(this,void 0,void 0,(function*(){yield EI({module_or_path:oC.toByteArray("AGFzbQEAAAAB")})}))}';
    const out = transformRapierSource(sample, "import.meta.ROLLUP_FILE_URL_abc123");
    expect(out).not.toBeNull();
    expect(out).not.toContain("AGFzbQ");
    expect(out).toContain("import.meta.ROLLUP_FILE_URL_abc123");
    expect(transformRapierSource("const x = 1;", "url")).toBeNull();
  });
});
