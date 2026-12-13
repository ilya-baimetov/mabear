import { expect, it } from "vitest";
import { actionGroups } from "../../src/shared/actionGroups";
import { moveAction, removeAction, toggleTogether } from "../../src/app/components/planGroups";
import type { Beat } from "../../src/shared/schema";

function wave(actor: Beat["actor"], with_previous = false): Beat {
  return { actor, verb: "wave", with_previous, delay_s: 0, line: null, emote: null, target: null,
    item: null, sfx: null, emotion: "happy", shot: "auto" };
}
const rows = [wave("bear"), wave("hare"), wave("masha", true), wave("rosie")];
const names = (beats: Beat[]) => actionGroups(beats).map(g => g.actions.map(a => a.actor).join("+"));

it("joins and splits at the tapped boundary without changing the script or the other links", () => {
  const merged = toggleTogether(rows, 1);
  expect(names(merged)).toEqual(["bear+hare+masha", "rosie"]);
  expect(names(toggleTogether(merged, 2))).toEqual(["bear+hare", "masha", "rosie"]);
  expect(toggleTogether(merged, 1)).toEqual(rows);
  expect(names(rows)).toEqual(["bear", "hare+masha", "rosie"]);
});

it("removing the first card of a group never joins the previous one", () => {
  expect(names(removeAction(rows, 1))).toEqual(["bear", "masha", "rosie"]);
  expect(names(removeAction(rows, 2))).toEqual(["bear", "hare", "rosie"]);
});

it("moves single cards past groups, reorders inside them and detaches a card at the edge", () => {
  const moved = moveAction(rows, 0, 1);
  expect(moved.index).toBe(2);
  expect(names(moved.beats)).toEqual(["hare+masha", "bear", "rosie"]);
  expect(names(moveAction(rows, 2, -1).beats)).toEqual(["bear", "masha+hare", "rosie"]);
  expect(names(moveAction(rows, 1, -1).beats)).toEqual(["bear", "hare", "masha", "rosie"]);
});
