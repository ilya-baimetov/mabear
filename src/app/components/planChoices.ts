import { GRAMMAR } from "../../shared/grammar";
import { CHARACTERS } from "../../shared/bible/characters";
import { MARKS } from "../../shared/bible/set";
import { PROPS } from "../../shared/bible/props";
import { ACTOR_IDS, MARK_IDS, PROP_IDS, type Beat, type Lang, type Verb } from "../../shared/schema";
import { isActor, isMark, isProp } from "../../compiler/validate";
import { isForageable, isStage4Item } from "../../shared/stage4Objects";

export function nameOf(id: string | null, lang: Lang) {
  if (isActor(id)) return CHARACTERS[id].name[lang];
  if (isMark(id)) return MARKS[id].name[lang];
  if (isProp(id)) return PROPS[id].name[lang];
  return "";
}

export const faces = {
  neutral: "🙂", happy: "😄", excited: "🤩", mischievous: "😜", curious: "🤔", surprised: "😮",
  sad: "😢", angry: "😠", scared: "😨", sleepy: "😴", proud: "😎", annoyed: "😒",
};
export const feelings = {
  neutral: ["Спокойно", "Calm"], happy: ["Весело", "Happy"], excited: ["С восторгом", "Excited"],
  mischievous: ["Озорно", "Cheeky"], curious: ["С интересом", "Curious"], surprised: ["Удивлённо", "Surprised"],
  sad: ["Грустно", "Sad"], angry: ["Сердито", "Angry"], scared: ["Испуганно", "Scared"],
  sleepy: ["Сонно", "Sleepy"], proud: ["Гордо", "Proud"], annoyed: ["Недовольно", "Annoyed"],
};
export const views = {
  auto: ["Выбери за меня", "Choose for me"], wide: ["Издалека", "Far away"], medium: ["Поближе", "Closer"],
  close: ["Совсем близко", "Close-up"], low_angle: ["Снизу", "From below"],
  over_shoulder: ["Из-за плеча", "Over the shoulder"], tracking: ["За героем", "Follow along"],
};
export const sounds = {
  door_creak: ["Скрип двери","Creak"], door_slam: ["Хлопок двери","Door slam"], knock: ["Тук-тук","Knock"],
  crash: ["Грохот","Crash"], splash: ["Плюх","Splash"], thunder_clap: ["Гром","Thunder"], pop: ["Хлоп","Pop"],
  boing: ["Пружинка","Boing"], whoosh: ["Вжух","Whoosh"], bell: ["Колокольчик","Bell"], pot_clang: ["Звон кастрюли","Clang"],
  sizzle: ["Шипение","Sizzle"], munch: ["Хрум-хрум","Crunch"], glass_clink: ["Дзынь","Clink"],
  van_horn: ["Би-бип","Honk"], engine_start: ["Мотор","Engine"], magic_chime: ["Волшебство","Magic"],
  drum_roll: ["Барабан","Drum roll"], rimshot: ["Ба-дум","Ba-dum"], cuckoo: ["Ку-ку","Cuckoo"],
};

export function destinations({ actor, verb, target }: Beat): readonly string[] {
  const others = ACTOR_IDS.filter(a => a !== actor);
  if (verb === "open" || verb === "close") return ["door", "fridge", "oven", "samovar", ...(actor === "bear" ? ["cupboard"] : [])];
  if (verb === "carry") return ["masha"];
  if (verb === "cook") return ["house_kitchen", "table"];
  if (verb === "nudge") return ["bench"];
  switch (GRAMMAR[verb].target) {
    case "actor": return others;
    case "mark": return MARK_IDS;
    case "mark_or_actor": return [...others, ...MARK_IDS, ...(isProp(target) ? [target] : [])];
    default: return [];
  }
}

export function items(verb: Verb) {
  if (verb === "eat") return PROP_IDS.filter(id => PROPS[id].edible);
  if (verb === "nudge") return ["ball"] as const;
  if (verb === "drop") return PROP_IDS.filter(id => id === "ball" || isForageable(id) || isStage4Item(id));
  return PROP_IDS;
}

export function changeRole(b: Beat, actor: Beat["actor"], verb: Verb): Beat {
  if (!GRAMMAR[verb].actors.includes(actor)) verb = "idle";
  const choices = destinations({ ...b, actor, verb });
  const props: readonly Beat["item"][] = items(verb);
  const item = GRAMMAR[verb].needsItem ? (props.includes(b.item) ? b.item : props[0]) : null;
  const target = verb === "take" ? item : choices.find(id => id === b.target) ?? choices[0] ?? null;
  return { ...b, actor, verb, item, target, line: CHARACTERS[actor].speaks ? b.line : null,
    emote: actor === b.actor && verb === b.verb ? b.emote : null };
}
