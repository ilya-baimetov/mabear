import type { Beat } from "../../shared/schema";
import { actionGroups } from "../../shared/actionGroups";

export function toggleTogether(beats: Beat[], index: number) {
  if (index <= 0 || index >= beats.length) return beats;
  return beats.map((beat, i) => i === index ? { ...beat, with_previous: !beat.with_previous } : beat);
}

const flatten = (groups: Beat[][]) => groups.flatMap(actions =>
  actions.map((beat, i) => ({ ...beat, with_previous: i > 0 })));

export function removeAction(beats: Beat[], index: number) {
  if (beats.length <= 1) return beats;
  return flatten(actionGroups(beats).map(({ start, actions }) =>
    actions.filter((_, i) => start + i !== index)));
}

/** A single card passes an entire group. Moving out of a group detaches just that card. */
export function moveAction(beats: Beat[], index: number, direction: -1 | 1) {
  const groups = actionGroups(beats);
  const g = groups.findIndex(({ start, actions }) => index >= start && index < start + actions.length);
  if (g < 0 || !beats[index + direction]) return { beats, index };
  const { start, actions } = groups[g];
  const offset = index - start;
  const rows = groups.map(group => group.actions);
  if (actions.length === 1) {
    const distance = rows[g + direction].length;
    rows.splice(g + direction, 0, ...rows.splice(g, 1));
    index += direction * distance;
  } else if (actions[offset + direction]) {
    actions.splice(offset + direction, 0, ...actions.splice(offset, 1));
    index += direction;
  } else {
    rows.splice(direction < 0 ? g : g + 1, 0, actions.splice(offset, 1));
  }
  return { beats: flatten(rows), index };
}
