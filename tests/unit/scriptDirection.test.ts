import { describe, expect, it, vi } from "vitest";
import { initialWorldState } from "../../src/compiler/worldState";
import { parseParagraph } from "../../src/director/offline/parser";
import { directParagraph } from "../../src/director/client";
import { store } from "../../src/app/store";
import { RecordedSpeechBank } from "../../src/engine/audio/recordedSpeech";

vi.mock("../../src/shared/scriptPreview", () => ({ localScriptPreview: true }));
vi.mock("../../src/director/client", () => ({ directParagraph: vi.fn() }));

const read = (text: string, lang: "ru" | "en" = "ru") => parseParagraph(text, lang, initialWorldState()).beats;
const running = "Камера следом. Маша весело бежит к домику Медведя и кричит: «Мишка, выходи играть!»";
const quiet = "Крупный план. Маша крадётся к крыльцу и шепчет: «Ты здесь?»";

describe("scene directions written as text", () => {
  it("keeps the call on the run and distinguishes the house from its owner", () => {
    const beats = read(running);
    expect(beats[0]).toMatchObject({ actor: "masha", verb: "run_to", target: "door", emotion: "happy", line: "Мишка, выходи играть!", shot: "tracking" });
    expect(beats[1]).toMatchObject({ actor: "bear", verb: "look_at" });
    expect(read("Маша бежит к Медведю.")[0].target).toBe("bear");
    expect(read("Маша идёт в дом.")[0].target).toBe("house_living");
    expect(read("Masha is jolly and is running towards the Bear’s house shouting “Bear, come out to play!”", "en")[0])
      .toMatchObject({ actor: "masha", verb: "run_to", target: "door", emotion: "happy", line: "Bear, come out to play!" });
  });

  it("respects sequence and keeps shot words in dialogue verbatim", () => {
    const beats = read("Маша бежит к дому, а потом кричит: «Крупный план!»");
    expect(beats[0]).toMatchObject({ line: null, shot: "auto" });
    expect(beats[1]).toMatchObject({ line: "Крупный план!", shot: "auto", with_previous: false });
    expect(read("Маша бежит к крыльцу. Камера следует за ней.")[0].shot).toBe("tracking");
    expect(read("Medium shot. Masha walks to the house and calls: “Hello!”", "en")[0])
      .toMatchObject({ target: "door", line: "Hello!", shot: "medium", verb: "walk_to" });
    expect(read("Общий план. Медведь машет.")[0].shot).toBe("wide");
  });

  it("preserves screenplay lines and isolates camera and timing edits", () => {
    store.newStory(false);
    store.setLang("ru");
    const id = store.addParagraph();
    const preview = (text: string) => {
      store.editText(id, text);
      store.prepare(0);
      return store.getState().timeline.segments[0].segment;
    };
    const script = "Крупный план\nМаша: Ты здесь?\nОбщий план\nМедведь машет.";
    const scene = preview(script);
    expect(scene.dialogue.map(d => d.text)).toEqual(["Ты здесь?"]);
    expect(store.getState().paragraphs[0].versions[0].text).toBe(script);
    const first = preview(running);
    const close = preview(running.replace("Камера следом", "Крупный план"));
    expect(close.camera[0].shot).toBe("close");
    expect(close.actorClips).toEqual(first.actorClips);
    expect(close.dialogue).toEqual(first.dialogue);
    const delayed = preview(running.replace(" и кричит", ", а потом кричит"));
    expect(delayed.dialogue[0].start).toBeGreaterThanOrEqual(delayed.actorClips.masha[0].dur);
  });

  it("compiles revised writing into a new take and replays without requesting direction or new audio", async () => {
    store.newStory(false);
    store.setLang("ru");
    const id = store.addParagraph();
    store.editText(id, running);
    expect(store.prepare(0)).toBe(0);
    const one = store.getState().timeline.segments[0].segment;
    expect(one.camera[0].shot).toBe("tracking");
    expect(one.endState.actors.masha.mark).toBe("door");
    expect(one.dialogue[0].start).toBe(0);
    store.editText(id, quiet);
    expect(store.prepare(0)).toBe(0);
    const two = store.getState().timeline;
    expect(two.segments[0].segment.camera[0].shot).toBe("close");
    expect(two.segments[0].segment.endState.actors.masha.mark).toBe("porch");
    expect(two.duration).toBeGreaterThan(one.duration);
    const request = vi.fn();
    const bank = new RecordedSpeechBank(() => null, request);
    expect(await bank.prepare(two, "ru")).toEqual({});
    expect(bank.readyUntil(two, "ru", 0)).toBe(two.duration);
    bank.dispose();
    expect(request).not.toHaveBeenCalled();
    store.prepare(0);
    expect(store.getState().paragraphs[0].versions.map(v => v.text)).toEqual([running, quiet]);
    expect(directParagraph).not.toHaveBeenCalled();
  });
});
