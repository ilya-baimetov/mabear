import type { Beat } from "./schema";

/** Keep the saved plan flat. Each unlinked action starts a new group. */
export function actionGroups(beats: Beat[]) {
  const groups: { start: number; actions: Beat[] }[] = [];
  beats.forEach((beat, i) => {
    if (!i || !beat.with_previous) groups.push({ start: i, actions: [] });
    groups[groups.length - 1].actions.push(beat);
  });
  return groups;
}
