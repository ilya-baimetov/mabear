import { ACTOR_IDS, type ActorId, type Timeline } from "../shared/schema";

/** Actors needed immediately for the opening frame; additional cast loads lazily on demand. */
export function openingActorsForTimeline(tl: Timeline | null | undefined): ActorId[] {
  if (!tl || !tl.segments.length) return ["masha", "bear"];
  const seg = tl.segments[0].segment;
  const active = new Set<ActorId>();
  for (const id of ACTOR_IDS) {
    const inCast = seg.cast
      ? seg.cast.includes(id)
      : (seg.actorClips[id]?.some((c) => !c.params.ambient) || seg.startState.actors[id]?.posture !== "offstage");
    if (inCast) active.add(id);
  }
  return active.size > 0 ? [...active] : ["masha", "bear"];
}

/** All actors needed across an entire timeline (for lazy background baking). */
export function actorsForTimeline(tl: Timeline | null | undefined): ActorId[] {
  if (!tl || !tl.segments.length) return ["masha", "bear"];
  const active = new Set<ActorId>();
  for (const { segment } of tl.segments) {
    for (const id of ACTOR_IDS) {
      const inSeg = segment.cast
        ? segment.cast.includes(id)
        : (segment.actorClips[id]?.some((c) => !c.params.ambient) || segment.startState.actors[id]?.posture !== "offstage");
      if (inSeg) active.add(id);
    }
  }
  return active.size > 0 ? [...active] : ["masha", "bear"];
}
