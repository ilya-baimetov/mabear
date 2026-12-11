import { HOUSE_PREP_TABLE, HOUSE_READING_TABLE, HOUSE_KITCHEN_WORK_SHIFT, houseWorld } from "./houseLayout";
import { KITCHEN_CONTAINERS } from "./kitchenContainers";
import {
  isBerry,
  isCarrot,
  isMushroom,
  PROP_IDS,
  type MarkId,
  type PropId,
  type Vec3,
  type WorldState,
} from "./schema";
import { isStage4Item } from "./stage4Objects";
import { YARD_BENCH_SPEC, TABLE_TOP } from "./yardLayout";

export interface SurfaceSlot {
  pos: Vec3;
  rot?: Vec3;
}

export interface PlacementSurface {
  mark: MarkId;
  height: number;
  slots: readonly SurfaceSlot[];
}

const [rtx, rtz] = HOUSE_READING_TABLE.position;
const [k1x, k1z] = houseWorld([-3.42, 1.66 + HOUSE_KITCHEN_WORK_SHIFT]);
const [k2x, k2z] = houseWorld([-3.42, 1.98 + HOUSE_KITCHEN_WORK_SHIFT]);
const [k3x, k3z] = houseWorld([-3.42, 2.30 + HOUSE_KITCHEN_WORK_SHIFT]);
const [k4x, k4z] = houseWorld([-4.28, 1.68 + HOUSE_KITCHEN_WORK_SHIFT]);

/**
 * Multi-slot horizontal placement surfaces replacing single-item placement on tables,
 * benches, and kitchen/living surfaces. Slots clear existing static fixtures (samovar,
 * kitchen bowl) and preserve legacy first-slot coordinates where tested.
 */
export const PLACEMENT_SURFACES: Partial<Record<MarkId, PlacementSurface>> = {
  bench: {
    mark: "bench",
    height: YARD_BENCH_SPEC.top,
    slots: [
      { pos: [1.50, YARD_BENCH_SPEC.top, 3.0] },
      { pos: [2.00, YARD_BENCH_SPEC.top, 3.0] },
      { pos: [2.50, YARD_BENCH_SPEC.top, 3.0] },
    ],
  },
  table: {
    mark: "table",
    height: TABLE_TOP,
    slots: [
      { pos: [1.52, TABLE_TOP, 1.54] },
      { pos: [1.86, TABLE_TOP, 1.94] },
      { pos: [2.46, TABLE_TOP, 1.84] },
      { pos: [1.68, TABLE_TOP, 1.12] },
    ],
  },
  house_kitchen: {
    mark: "house_kitchen",
    height: HOUSE_PREP_TABLE.height,
    slots: [
      { pos: [k1x, HOUSE_PREP_TABLE.height, k1z] },
      { pos: [k2x, HOUSE_PREP_TABLE.height, k2z] },
      { pos: [k3x, HOUSE_PREP_TABLE.height, k3z] },
      { pos: [k4x, HOUSE_PREP_TABLE.height, k4z] },
    ],
  },
  house_living: {
    mark: "house_living",
    height: HOUSE_READING_TABLE.height,
    slots: [
      { pos: [rtx - 0.50, HOUSE_READING_TABLE.height, rtz + 0.20] },
      { pos: [rtx, HOUSE_READING_TABLE.height, rtz + 0.20] },
      { pos: [rtx + 0.50, HOUSE_READING_TABLE.height, rtz + 0.20] },
    ],
  },
};

export function isPlacementSurface(mark: unknown): mark is MarkId {
  return typeof mark === "string" && mark in PLACEMENT_SURFACES;
}

export function surfaceSlots(mark: MarkId): readonly SurfaceSlot[] {
  return PLACEMENT_SURFACES[mark]?.slots ?? [];
}

/** Nominal resting XZ coordinates for an item at a mark without importing propPlacement (breaks circular imports). */
function approxPropPosAtMark(id: PropId, state: WorldState["props"][PropId], mark: MarkId): Vec3 | null {
  if (state.position) return state.position;
  if (mark === "bench") {
    if (id === "ball") return [1.90, YARD_BENCH_SPEC.top, 3.075];
    if (id === "book") return [2.45, YARD_BENCH_SPEC.top, 3.0];
    if (isCarrot(id)) return [1.50, YARD_BENCH_SPEC.top + 0.136, 3.0];
  }
  if (mark === "table") {
    if (id === "jam_jar") return [1.62, TABLE_TOP, 1.74];
    if (id === "frying_pan") return [1.60, TABLE_TOP, 1.20];
    if (id === "flour_bag") return [2.42, TABLE_TOP, 1.80];
    if (id === "teapot") return [2.22, 1.25, 1.28];
    if (id === "pancakes") return [1.92, TABLE_TOP, 1.88];
    if (id === "cake") return [1.90, TABLE_TOP, 1.60];
    if (id === "lollipop") return [2.30, 0.79, 1.62];
    if (id === "teacup_1") return [1.88, TABLE_TOP, 1.32];
    if (id === "teacup_2") return [2.46, TABLE_TOP, 1.56];
  }
  return null;
}

/**
 * Find the first unoccupied placement slot on `mark`. Checks both explicitly
 * positioned props (`state.position`) and other interactive/forageable/Stage-4 props
 * resting at `mark`. Static decorative defaults (e.g., initial jam_jar on table) do
 * not block the 4 designated open placement slots unless a prop was explicitly placed
 * into that slot (`state.position` or carrot/stage4 item).
 */
export function findFreeSurfaceSlot(
  mark: MarkId,
  ws: WorldState,
  excludeItem?: PropId | null,
): SurfaceSlot | null {
  const surface = PLACEMENT_SURFACES[mark];
  if (!surface) return null;

  const occupied: Vec3[] = [];
  for (const id of PROP_IDS) {
    if (id === excludeItem) continue;
    const p = ws.props[id];
    if (!p || p.at !== mark) continue;
    if (p.position) {
      occupied.push(p.position);
    } else if (isCarrot(id) || isBerry(id) || isMushroom(id) || isStage4Item(id) || id === "ball") {
      const approx = approxPropPosAtMark(id, p, mark);
      if (approx) occupied.push(approx);
    }
  }
  if (mark === "house_kitchen") {
    occupied.push([
      KITCHEN_CONTAINERS.kitchen_bowl.position[0],
      HOUSE_PREP_TABLE.height,
      KITCHEN_CONTAINERS.kitchen_bowl.position[1],
    ]);
  }

  for (const slot of surface.slots) {
    const busy = occupied.some(
      (o) => Math.hypot(o[0] - slot.pos[0], o[2] - slot.pos[2]) < 0.22,
    );
    if (!busy) return { pos: [...slot.pos], ...(slot.rot ? { rot: [...slot.rot] } : {}) };
  }
  return null;
}

export function formatSurfacePlacement(
  item: PropId,
  mark: MarkId,
  slot: SurfaceSlot,
): { pos: Vec3; rot: Vec3 } {
  if (isCarrot(item)) {
    return {
      pos: [slot.pos[0], slot.pos[1] + 0.136, slot.pos[2]],
      rot: mark === "bench" ? [Math.PI / 2, Math.PI / 2, 0] : [Math.PI / 2, 0, 0.15],
    };
  }
  if (isMushroom(item)) {
    return {
      pos: [slot.pos[0], slot.pos[1] + 0.04, slot.pos[2]],
      rot: [Math.PI / 2, 0, 0.15],
    };
  }
  return {
    pos: [...slot.pos],
    rot: slot.rot ? [...slot.rot] : [0, 0, 0],
  };
}
