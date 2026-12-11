import { clamp01 } from "./math";
import { houseWorld, HOUSE_KITCHEN_OFFSET } from "./houseLayout";
import {
  BERRY_IDS,
  MUSHROOM_IDS,
  TEACUP_IDS,
  isBerry,
  isCarrot,
  isMushroom,
  isTeacup,
  type BerryId,
  type CarrotId,
  type MushroomId,
  type PropId,
  type TeacupId,
  type Vec2,
  type Vec3,
} from "./schema";
import { YARD_SAMOVAR_SPEC } from "./yardLayout";

/** Bear's kitchen refrigerator: hinged door panel + one persistent milk pitcher. */
export const KITCHEN_FRIDGE = {
  id: "kitchen_fridge" as const,
  local: [-5.59, -1.62] as Vec2,
  rotY: 0.59,
  center: houseWorld([-5.59 + HOUSE_KITCHEN_OFFSET[0], -1.62 + HOUSE_KITCHEN_OFFSET[1]]),
  approach: houseWorld([-6.05, 0.94]),
  shelfY: 1.38,
  duration: 1.8,
  angle: 1.55,
};

export function fridgePoint(x: number, y: number, z: number): Vec3 {
  const [cx, cz] = KITCHEN_FRIDGE.center;
  const c = Math.cos(KITCHEN_FRIDGE.rotY);
  const s = Math.sin(KITCHEN_FRIDGE.rotY);
  return [cx + x * c + z * s, y, cz - x * s + z * c];
}

export const FRIDGE_MILK_POSITION: Vec3 = fridgePoint(-0.08, KITCHEN_FRIDGE.shelfY, 0.12);

export function fridgeHandleAt(open: number): Vec3 {
  const hingeX = 0.455;
  const hingeZ = 0.405;
  const a = KITCHEN_FRIDGE.angle * clamp01(open);
  const lx = -0.35 - hingeX;
  const lz = 0.56 - hingeZ;
  const rx = hingeX + lx * Math.cos(a) + lz * Math.sin(a);
  const rz = hingeZ - lx * Math.sin(a) + lz * Math.cos(a);
  return fridgePoint(rx, 1.38, rz);
}

/** Kitchen barrel stove firebox/oven: hinged door + one persistent berry pie. */
export const KITCHEN_OVEN = {
  id: "kitchen_oven" as const,
  local: [-2.93, -1.65] as Vec2,
  center: houseWorld([-2.93 + HOUSE_KITCHEN_OFFSET[0], -1.65 + HOUSE_KITCHEN_OFFSET[1]]),
  approach: houseWorld([-4.18, 0.65]),
  shelfY: 0.66,
  duration: 1.5,
  angle: -1.45,
};

export function ovenPoint(x: number, y: number, z: number): Vec3 {
  const [cx, cz] = KITCHEN_OVEN.center;
  return [cx + x, y, cz + z];
}

export const OVEN_PIE_POSITION: Vec3 = ovenPoint(0, KITCHEN_OVEN.shelfY, 0.14);

export function ovenHandleAt(open: number): Vec3 {
  const hingeX = -0.145;
  const hingeZ = 0.329;
  const a = KITCHEN_OVEN.angle * clamp01(open);
  const lx = 0.115 - hingeX;
  const lz = 0.39 - hingeZ;
  return ovenPoint(
    hingeX + lx * Math.cos(a) + lz * Math.sin(a),
    0.69,
    hingeZ - lx * Math.sin(a) + lz * Math.cos(a),
  );
}

/** Yard brass samovar on the outdoor round table: hinged tap lever (0 closed, 1 pouring). */
export const YARD_SAMOVAR_OBJECT = {
  id: "yard_samovar" as const,
  pos: [...YARD_SAMOVAR_SPEC.pos] as Vec2,
  baseY: YARD_SAMOVAR_SPEC.baseY,
  rotY: 0.4,
  approach: [2.92, 2.22] as Vec2,
  duration: 1.2,
  angle: Math.PI / 2,
};

export function samovarTapAt(open: number): Vec3 {
  const [sx, sz] = YARD_SAMOVAR_OBJECT.pos;
  const c = Math.cos(YARD_SAMOVAR_OBJECT.rotY);
  const s = Math.sin(YARD_SAMOVAR_OBJECT.rotY);
  const lx = 0;
  const lz = 0.16;
  const ly = YARD_SAMOVAR_OBJECT.baseY + 0.16 + clamp01(open) * 0.04;
  return [sx + lx * c + lz * s, ly, sz - lx * s + lz * c];
}

/** Two porcelain teacups on the outdoor table beside the samovar. */
export const SAMOVAR_TEACUPS: { id: TeacupId; pos: Vec3; rot: Vec3 }[] = [
  { id: "teacup_1", pos: [1.88, YARD_SAMOVAR_SPEC.baseY, 1.32], rot: [0, 0.3, 0] },
  { id: "teacup_2", pos: [2.46, YARD_SAMOVAR_SPEC.baseY, 1.56], rot: [0, -0.5, 0] },
];

/** Three individually addressable forest berries on the berry bush (set:bush at [6, 0, 7.6]). */
export const FOREST_BERRIES: { id: BerryId; index: number; position: Vec3; yaw: number }[] = [
  { id: "berry_1", index: 0, position: [5.62, 0.56, 6.86], yaw: 0.2 },
  { id: "berry_2", index: 1, position: [6.00, 0.64, 6.76], yaw: 1.4 },
  { id: "berry_3", index: 2, position: [6.38, 0.54, 6.88], yaw: 2.5 },
];

export function plantedBerryPlacement(id: BerryId): { pos: Vec3; rot: Vec3 } {
  const slot = FOREST_BERRIES[BERRY_IDS.indexOf(id)];
  return { pos: [...slot.position], rot: [0, slot.yaw, 0] };
}

export function looseBushBerryPlacement(id: BerryId): { pos: Vec3; rot: Vec3 } {
  const slot = FOREST_BERRIES[BERRY_IDS.indexOf(id)];
  return { pos: [slot.position[0], 0.02, 6.55], rot: [0, slot.yaw, 0] };
}

/** Three individually addressable forest mushrooms by the big pine (set:big_pine at [-2, 0, -10.6]). */
export const FOREST_MUSHROOMS: { id: MushroomId; index: number; position: Vec3; yaw: number }[] = [
  { id: "mushroom_1", index: 0, position: [-2.42, 0, -9.62], yaw: 0.4 },
  { id: "mushroom_2", index: 1, position: [-1.96, 0, -9.52], yaw: 1.9 },
  { id: "mushroom_3", index: 2, position: [-1.52, 0, -9.66], yaw: 3.1 },
];

export function plantedMushroomPlacement(id: MushroomId): { pos: Vec3; rot: Vec3 } {
  const slot = FOREST_MUSHROOMS[MUSHROOM_IDS.indexOf(id)];
  return { pos: [...slot.position], rot: [0, slot.yaw, 0] };
}

export function looseTreeMushroomPlacement(id: MushroomId): { pos: Vec3; rot: Vec3 } {
  const slot = FOREST_MUSHROOMS[MUSHROOM_IDS.indexOf(id)];
  return { pos: [slot.position[0], 0.04, slot.position[2] + 0.24], rot: [Math.PI / 2, slot.yaw, 0.15] };
}

export type ForageableId = CarrotId | BerryId | MushroomId;
export type Stage4ItemId = BerryId | MushroomId | TeacupId | "fridge_milk" | "oven_pie";

export const isForageable = (id: unknown): id is ForageableId =>
  isCarrot(id) || isBerry(id) || isMushroom(id);

export const isStage4Item = (id: unknown): id is Stage4ItemId =>
  isBerry(id) || isMushroom(id) || isTeacup(id) || id === "fridge_milk" || id === "oven_pie";

function numberedItem<T extends string>(
  text: string,
  ids: readonly T[],
  enNoun: string,
  ruStem: string,
): T | null {
  const max = ids.length;
  const numRe = new RegExp(
    `(?:${enNoun}s?|${ruStem}\\p{L}*)\\s*(?:number|no\\.?|#|номер|№)?\\s*([1-9])(?!\\d)`,
    "iu",
  );
  const n = numRe.exec(text)?.[1];
  if (n) {
    const idx = Number(n) - 1;
    return idx >= 0 && idx < max ? ids[idx] : null;
  }
  const enOrdRe = new RegExp(`\\b(first|second|third)\\s+${enNoun}\\b`, "iu");
  const ord = enOrdRe.exec(text)?.[1]?.toLowerCase();
  if (ord) {
    const idx = ["first", "second", "third"].indexOf(ord);
    return idx >= 0 && idx < max ? ids[idx] : null;
  }
  const ruOrdRe = new RegExp(
    `(перв\\p{L}*|втор\\p{L}*|треть\\p{L}*)\\s+${ruStem}`,
    "iu",
  );
  const ru = ruOrdRe.exec(text)?.[1]?.toLowerCase();
  if (ru) {
    const idx = ["перв", "втор", "треть"].findIndex((p) => ru.startsWith(p));
    return idx >= 0 && idx < max ? ids[idx] : null;
  }
  return null;
}

export function numberedBerry(text: string): BerryId | null {
  return numberedItem(text, BERRY_IDS, "berr(?:y|ies)", "ягод");
}

export function numberedMushroom(text: string): MushroomId | null {
  return numberedItem(text, MUSHROOM_IDS, "mushroom", "гриб");
}

export function numberedTeacup(text: string): TeacupId | null {
  return numberedItem(text, TEACUP_IDS, "(?:tea\\s*)?cup", "чашк");
}

export function invalidStage4Number(text: string): boolean {
  const b = /(?:berr(?:y|ies)|ягод\p{L}*)\s*(?:number|no\.?|#|номер|№)?\s*(\d+)/iu.exec(text);
  if (b && (Number(b[1]) < 1 || Number(b[1]) > BERRY_IDS.length)) return true;
  const m = /(?:mushroom(?:s)?|гриб\p{L}*)\s*(?:number|no\.?|#|номер|№)?\s*(\d+)/iu.exec(text);
  if (m && (Number(m[1]) < 1 || Number(m[1]) > MUSHROOM_IDS.length)) return true;
  const t = /(?:(?:tea\s*)?cup(?:s)?|чашк\p{L}*)\s*(?:number|no\.?|#|номер|№)?\s*(\d+)/iu.exec(text);
  if (t && (Number(t[1]) < 1 || Number(t[1]) > TEACUP_IDS.length)) return true;
  return false;
}
