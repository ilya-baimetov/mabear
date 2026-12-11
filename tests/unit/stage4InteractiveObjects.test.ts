import { describe, expect, it } from "vitest";
import { textStory } from "../../scripts/interactive-objects-fixtures";
import { evaluate } from "../../src/engine/player/evaluate";
import { initialWorldState, worldStateDigest } from "../../src/shared/worldState";
import { PLACEMENT_SURFACES, findFreeSurfaceSlot } from "../../src/shared/placementSurfaces";
import { BERRY_IDS, MUSHROOM_IDS, SegmentSchema, TEACUP_IDS, WorldStateSchema, type Timeline } from "../../src/shared/schema";
import {
  FOREST_BERRIES,
  FOREST_MUSHROOMS,
  FRIDGE_MILK_POSITION,
  OVEN_PIE_POSITION,
  invalidStage4Number,
  numberedBerry,
  numberedMushroom,
  numberedTeacup,
} from "../../src/shared/stage4Objects";
import { parseParagraph } from "../../src/director/offline/parser";

const final = (tl: Timeline) => evaluate(tl, tl.duration);

describe("Stage 4 multi-slot placement surfaces", () => {
  it("defines capacity limits for bench, table, house_kitchen, and house_living", () => {
    expect(PLACEMENT_SURFACES.bench?.slots).toHaveLength(3);
    expect(PLACEMENT_SURFACES.table?.slots).toHaveLength(4);
    expect(PLACEMENT_SURFACES.house_kitchen?.slots).toHaveLength(4);
    expect(PLACEMENT_SURFACES.house_living?.slots).toHaveLength(3);
  });

  it("places 3 distinct items onto the bench with distinct positions and refuses the 4th", () => {
    const tl = textStory([
      "Masha picks carrot number 2. Masha puts it on the bench.",
      "Masha picks carrot number 3. Masha puts it on the bench.",
      "Masha picks carrot number 4. Masha puts it on the bench.",
      "Masha picks carrot number 5. Masha puts it on the bench.",
    ]);
    const end = tl.segments.at(-1)!.segment.endState;
    expect(end.props.carrot_2.at).toBe("bench");
    expect(end.props.carrot_3.at).toBe("bench");
    expect(end.props.carrot_4.at).toBe("bench");
    expect(end.props.carrot_5.at).toBe("masha");

    const f = final(tl);
    const xs = [f.props.carrot_2.pos[0], f.props.carrot_3.pos[0], f.props.carrot_4.pos[0]];
    expect(new Set(xs.map((x) => x.toFixed(2))).size).toBe(3);
    expect(findFreeSurfaceSlot("bench", end, "carrot_5")).toBeNull();
  });

  it("supports multiple distinct props concurrently on the outdoor table (4 slots)", () => {
    const tl = textStory([
      "Masha picks berry number 1. Masha puts it on the table.",
      "Masha picks berry number 2. Masha puts it on the table.",
      "Masha picks mushroom number 1. Masha puts it on the table.",
      "Masha picks teacup number 1 from the samovar. Masha puts it on the table.",
    ]);
    const end = tl.segments.at(-1)!.segment.endState;
    expect(end.props.berry_1.at).toBe("table");
    expect(end.props.berry_2.at).toBe("table");
    expect(end.props.mushroom_1.at).toBe("table");
    expect(end.props.teacup_1.at).toBe("table");
    expect(findFreeSurfaceSlot("table", end)).toBeNull();

    const f = final(tl);
    const coords = ["berry_1", "berry_2", "mushroom_1", "teacup_1"].map((id) =>
      `${f.props[id as keyof typeof f.props].pos[0].toFixed(2)},${f.props[id as keyof typeof f.props].pos[2].toFixed(2)}`,
    );
    expect(new Set(coords).size).toBe(4);
  });
});

describe("Stage 4 interactive objects & forageables (EN / RU)", () => {
  it.each([
    ["en", ["Bear goes to the house, opens the door and comes in.", "Bear opens the fridge, takes the milk and puts it on the table.", "Bear closes the fridge."]],
    ["ru", ["Медведь идёт к дому, открывает дверь и заходит внутрь.", "Медведь открывает холодильник, берёт молоко и кладёт на стол.", "Медведь закрывает холодильник."]],
  ] as const)("%s kitchen fridge & milk lifecycle", (lang, texts) => {
    const tl = textStory([...texts], lang);
    for (const { segment } of tl.segments) expect(SegmentSchema.safeParse(segment).success).toBe(true);
    expect(evaluate(tl, 0).props.fridge_milk.pos).toEqual(FRIDGE_MILK_POSITION);
    expect(evaluate(tl, 0).objects?.kitchen_fridge ?? 0).toBe(0);
    const seg2End = tl.segments[1].segment.endState;
    expect(seg2End.props.fridge_milk.at).toBe("table");
    expect(seg2End.objects?.kitchen_fridge).toBe(1);
    const seg3End = tl.segments[2].segment.endState;
    expect(seg3End.objects?.kitchen_fridge).toBe(0);
    expect(final(tl).objects?.kitchen_fridge).toBe(0);
  });

  it("auto-opens closed fridge/oven on take and never refills empty slots", () => {
    const tl = textStory([
      "Bear enters the kitchen.",
      "Bear takes the milk pitcher from the fridge.",
      "Bear takes the milk pitcher from the fridge.",
      "Bear puts the milk pitcher on the table.",
      "Bear takes the berry pie from the oven.",
      "Bear eats the pie.",
      "Bear takes the pie from the oven.",
    ]);
    const takeMilkEnd = tl.segments[1].segment.endState;
    expect(takeMilkEnd.objects?.kitchen_fridge).toBe(1);
    expect(takeMilkEnd.props.fridge_milk.at).toBe("bear");

    const secondMilkEnd = tl.segments[2].segment.endState;
    expect(secondMilkEnd.props.fridge_milk.at).toBe("bear");

    const placedMilkEnd = tl.segments[3].segment.endState;
    expect(placedMilkEnd.props.fridge_milk.at).toBe("table");

    const takePieEnd = tl.segments[4].segment.endState;
    expect(takePieEnd.objects?.kitchen_oven).toBe(1);
    expect(takePieEnd.props.oven_pie.at).toBe("bear");

    const eatPieEnd = tl.segments[5].segment.endState;
    expect(eatPieEnd.props.oven_pie.at).toBe("hidden");

    const refillAttemptEnd = tl.segments[6].segment.endState;
    expect(refillAttemptEnd.props.oven_pie.at).toBe("hidden");
    expect(evaluate(tl, 0).props.oven_pie.pos).toEqual(OVEN_PIE_POSITION);
  });

  it.each([
    ["en", ["Masha opens the samovar.", "Masha takes teacup number 1 from the samovar.", "Masha gives it to Bear."]],
    ["ru", ["Маша открывает самовар.", "Маша берёт чашку номер 2 у самовара.", "Маша отдаёт её Медведю."]],
  ] as const)("%s samovar tap & teacup ownership", (lang, texts) => {
    const tl = textStory([...texts], lang);
    const expectedCup = lang === "en" ? "teacup_1" : "teacup_2";
    expect(tl.segments[0].segment.endState.objects?.yard_samovar).toBe(1);
    expect(tl.segments[1].segment.endState.props[expectedCup].at).toBe("masha");
    expect(tl.segments[2].segment.endState.props[expectedCup].at).toBe("bear");
    const otherCup = TEACUP_IDS.find((id) => id !== expectedCup)!;
    expect(tl.segments[2].segment.endState.props[otherCup].at).toBe("table");
  });

  it.each([
    ["en", ["Masha picks berry number 2 from the bush and puts it on the bench.", "Masha picks mushroom number 3 near the oak tree and eats it."]],
    ["ru", ["Маша берёт ягоду номер 2 с куста и кладёт её на скамейку.", "Маша берёт гриб номер 3 у дуба и съедает его."]],
  ] as const)("%s harvests, places loose berries and consumes mushrooms cleanly", (lang, texts) => {
    const tl = textStory([...texts], lang);
    const s1 = tl.segments[0].segment.endState;
    expect(s1.props.berry_2.at).toBe("bench");
    expect(s1.props.berry_2.planted).toBe(false);
    for (const id of BERRY_IDS.filter((b) => b !== "berry_2")) {
      expect(s1.props[id]).toEqual({ at: "bush", planted: true });
    }
    const s2 = tl.segments[1].segment.endState;
    expect(s2.props.mushroom_3.at).toBe("hidden");
    for (const id of MUSHROOM_IDS.filter((m) => m !== "mushroom_3")) {
      expect(s2.props[id]).toEqual({ at: "big_tree", planted: true });
    }
    expect(evaluate(tl, 0).props.berry_1.pos).toEqual(FOREST_BERRIES[0].position);
    expect(evaluate(tl, 0).props.mushroom_1.pos).toEqual(FOREST_MUSHROOMS[0].position);
  });

  it("parses Stage 4 numbers & rejects invalid indices cleanly", () => {
    expect(numberedBerry("berry number 3")).toBe("berry_3");
    expect(numberedBerry("третья ягода")).toBe("berry_3");
    expect(numberedMushroom("second mushroom")).toBe("mushroom_2");
    expect(numberedTeacup("чашка номер 2")).toBe("teacup_2");
    expect(invalidStage4Number("berry number 9")).toBe(true);
    expect(invalidStage4Number("teacup number 5")).toBe(true);
    expect(invalidStage4Number("mushroom number 2")).toBe(false);

    const p = parseParagraph("Masha picks berry number 9.", "en", initialWorldState());
    expect(p.beats.some((b) => b.verb === "shrug")).toBe(true);
  });

  it("preserves seek determinism and upgrades legacy saved world states additively", () => {
    const tl = textStory([
      "Masha picks berry number 1. Masha puts it on the bench.",
      "Masha takes berry number 1 from the bench and gives it to Bear.",
    ]);
    for (let t = 0; t <= tl.duration; t += 0.25) {
      expect(evaluate(tl, t)).toEqual(evaluate(tl, t));
    }
    expect(worldStateDigest(tl.segments[0].segment.endState)).not.toBe(
      worldStateDigest(tl.segments[1].segment.endState),
    );

    const base = initialWorldState();
    const legacyProps = { ...base.props } as Record<string, unknown>;
    for (const k of ["teacup_1", "teacup_2", "berry_1", "berry_2", "berry_3", "mushroom_1", "mushroom_2", "mushroom_3", "fridge_milk", "oven_pie"]) {
      delete legacyProps[k];
    }
    const legacy = {
      timeOfDay: base.timeOfDay,
      actors: base.actors,
      objects: { house_door: 1, kitchen_cupboard: 0 },
      props: legacyProps,
    };
    const parsed = WorldStateSchema.parse(legacy);
    expect(parsed.objects?.kitchen_fridge ?? 0).toBe(0);
    expect(parsed.objects?.kitchen_oven ?? 0).toBe(0);
    expect(parsed.objects?.yard_samovar ?? 0).toBe(0);
    expect(parsed.props.fridge_milk).toEqual({ at: "fridge" });
    expect(parsed.props.oven_pie).toEqual({ at: "oven" });
    expect(parsed.props.berry_1).toEqual({ at: "bush", planted: true });
    expect(parsed.props.mushroom_1).toEqual({ at: "big_tree", planted: true });
    expect(parsed.props.teacup_1).toEqual({ at: "table" });
  });
});
