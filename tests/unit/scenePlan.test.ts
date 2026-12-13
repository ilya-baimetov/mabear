import { describe, expect, it, vi } from "vitest";
import { store } from "../../src/app/store";
import { directParagraph } from "../../src/director/client";
import { DEFAULT_REMIX } from "../../src/shared/schema";
import { changeRole } from "../../src/app/components/planChoices";

vi.mock("../../src/shared/scriptPreview", () => ({ localScriptPreview: true }));
vi.mock("../../src/director/client", () => ({ directParagraph: vi.fn() }));

const text = "Маша бежит к двери и кричит: «Привет!»";
const scene = (n = 0) => store.getState().paragraphs[n];
const version = (n = 0) => scene(n).versions[scene(n).current];
function start() {
  store.newStory(false);
  store.setLang("ru");
  const id = store.addParagraph();
  store.editText(id, text);
  store.prepare(0);
  return id;
}

describe("one editable plan per script", () => {
  it("edits the action, camera, dialogue and pause locally, with undo and no additional version", () => {
    const id = start(), v = version();
    const plan = structuredClone(v.beatScript);
    Object.assign(plan.beats[0], { verb: "tiptoe_to", shot: "close", line: "Привет, друг!", delay_s: 1, target: "porch" });
    expect(store.savePlan(id, v, plan)).toBe(true);
    expect(scene().versions).toHaveLength(1);
    expect(scene().text).toBe(text);
    expect(store.prepare(0)).toBe(0);
    const segment = store.getState().timeline.segments[0].segment;
    expect(segment.dialogue[0]).toMatchObject({ text: "Привет, друг!", start: 1 });
    expect(segment.endState.actors.masha.mark).toBe("porch");
    expect(segment.camera.some(c => c.shot === "close")).toBe(true);
    expect(store.savePlan(id, v, plan)).toBe(false);
    expect(store.undo()).toBe(true);
    expect(version().beatScript).toEqual(v.beatScript);
    expect(store.redo()).toBe(true);
    expect(version().beatScript.beats[0]).toMatchObject({ verb: "tiptoe_to", shot: "close" });
    expect(directParagraph).not.toHaveBeenCalled();
  });

  it("replaces the plan on Play even after a punctuation change and leaves the other scene alone", () => {
    const id = start();
    const next = store.addParagraph();
    store.editText(next, "Медведь машет.");
    store.prepare(1);
    const before = version(1);
    const v = version(), plan = structuredClone(v.beatScript);
    plan.beats[0].shot = "close";
    plan.beats[0].line = "Другая фраза";
    expect(store.savePlan(id, v, plan)).toBe(true);
    store.setRemix(id, { timeOfDay: "night", cameraSeed: 5 });
    store.editText(id, text.replace("!", "?"));
    expect(scene().status).toBe("draft");
    expect(store.savePlan(id, version(), plan)).toBe(false);
    expect(version().beatScript.beats[0].shot).toBe("close");
    store.prepare(0);
    expect(version().beatScript.beats[0]).toMatchObject({ shot: "auto", line: "Привет?" });
    expect(version().remix).toEqual(DEFAULT_REMIX);
    expect(version(1)).toBe(before);
  });

  it("validates edited lines, protects a silent actor and prevents empty scenes", () => {
    const id = start(), v = version();
    const plan = structuredClone(v.beatScript);
    expect(store.savePlan(id, v, { ...plan, beats: [] })).toBe(false);
    const silent = changeRole(plan.beats[0], "bear", "wave");
    expect(silent.line).toBeNull();
    plan.beats[0].line = "test@example.com";
    plan.beats[1] = { ...silent, line: "Hello!" };
    expect(store.savePlan(id, v, plan)).toBe(true);
    expect(version().beatScript.beats[0].line ?? "").not.toContain("@");
    expect(version().beatScript.beats[1].line).toBeNull();
    expect(scene().status).toBe("adjusted");
  });

  it("keeps an edited example when the interface language changes", () => {
    store.setLang("ru");
    store.loadFixtureById("garden_party");
    const id = scene().id, v = version();
    const plan = structuredClone(v.beatScript);
    plan.beats[0].emotion = "proud";
    expect(store.savePlan(id, v, plan)).toBe(true);
    expect(store.hasOwnWriting()).toBe(true);
    store.setLang("en");
    expect(scene().id).toBe(id);
    expect(version().beatScript.beats[0].emotion).toBe("proud");
  });
});
