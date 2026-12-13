import { Fragment, useRef, useState } from "react";
import { ArrowDown, ArrowUp, Check, ChevronDown, Clapperboard, Link2, Scissors, Users, Pencil, Play, Plus, Trash2, X } from "lucide-react";
import { ACTOR_IDS, EMOTIONS, MAX_BEATS, MAX_DELAY_S, MAX_LINE_CHARS, SFX_IDS, SHOTS, VERBS, type Beat, type Lang } from "../../shared/schema";
import { CHARACTERS } from "../../shared/bible/characters";
import { GRAMMAR } from "../../shared/grammar";
import { store, type ParagraphVersion } from "../store";
import { STRINGS } from "../i18n";
import { PORTRAITS } from "./castPortraits";
import { ModalDialog } from "./ModalDialog";
import { changeRole, destinations, faces, feelings, items, nameOf, sounds, views } from "./planChoices";
import { actionGroups } from "../../shared/actionGroups";
import { moveAction, removeAction, toggleTogether } from "./planGroups";
import "./scene-plan.css";

interface Props {
  id: string;
  version: ParagraphVersion;
  lang: Lang;
  close: () => void;
  preview: () => void;
}

export function ScenePlan({ id, version, lang, close, preview }: Props) {
  const [source] = useState(version);
  const [beats, setBeats] = useState(source.beatScript.beats);
  const [open, setOpen] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const ru = lang === "ru", l = ru ? 0 : 1;
  const words = STRINGS[lang];
  const groups = actionGroups(beats);
  const together = ru ? "Вместе" : "Together";
  const split = ru ? "Разделить" : "Split";
  const changed = beats !== source.beatScript.beats;
  function focusCard(i: number) {
    setOpen(i);
    requestAnimationFrame(() => {
      const el = list.current?.querySelector<HTMLElement>('[data-testid="plan-card-' + i + '"]');
      el?.focus({ preventScroll: true });
      el?.scrollIntoView({ block: "start" });
    });
  }
  function update(next: Beat[]) {
    setFailed(false);
    setBeats(next);
  }
  function move(i: number, direction: -1 | 1) {
    const next = moveAction(beats, i, direction);
    update(next.beats);
    focusCard(next.index);
  }
  function linkButton(i: number, linked: boolean) {
    return <button type="button" className="plan-link" data-testid={"plan-link-" + i}
      onClick={() => {
        update(toggleTogether(beats, i));
        setOpen(null);
        requestAnimationFrame(() => {
          const control = list.current?.querySelector<HTMLButtonElement>('[data-testid="plan-link-' + i + '"]');
          control?.focus({ preventScroll: true });
          control?.scrollIntoView({ block: "nearest" });
        });
      }}>
      {linked ? <Scissors size={16}/> : <Link2 size={18}/>}
      {linked ? split : together}
    </button>;
  }
  function save(play: boolean) {
    if (changed && !store.savePlan(id, source, { ...source.beatScript, beats })) {
      setFailed(true);
      return;
    }
    close();
    if (play) preview();
  }
  function card(b: Beat, i: number) {
    const expanded = open === i;
    const change = (patch: Partial<Beat>) => update(beats.map((old, n) => n === i ? { ...old, ...patch } : old));
    const targets = destinations(b);
    const target = nameOf(b.target, lang);
    const actorName = nameOf(b.actor, lang);
    const action = words.verbs[b.verb];
    const seconds = [...new Set([0, 0.5, 1, 2, 3, 4, 5, MAX_DELAY_S, b.delay_s])].sort((a,b) => a-b);
    return <section key={i} className={expanded ? "plan-card expanded" : "plan-card"}>
      <button type="button" data-testid={"plan-card-" + i} className="plan-summary" aria-expanded={expanded}
        onClick={() => expanded ? setOpen(null) : focusCard(i)}>
        <img src={PORTRAITS[b.actor]} alt=""/>
        <span><strong>{actorName} {action} <span role="img" aria-label={feelings[b.emotion][l]}>{faces[b.emotion]}</span></strong>
          {(target || b.item) && <small>→ {[nameOf(b.item, lang), b.target !== b.item && target].filter(Boolean).join(" → ")}</small>}
          {b.line && <span className="plan-quote">{ru ? "«" + b.line + "»" : "“" + b.line + "”"}</span>}
        </span>
        {expanded ? <ChevronDown size={19}/> : <Pencil size={17}/>}
      </button>
      {expanded && <div className="plan-edit">
        <label>{ru ? "Кто?" : "Who?"}
          <select data-testid="plan-actor" value={b.actor} onChange={e => change(changeRole(b, e.target.value as Beat["actor"], b.verb))}>
            {ACTOR_IDS.map(a => <option key={a} value={a}>{nameOf(a, lang)}</option>)}
          </select>
        </label>
        <label>{ru ? "Что делает?" : "Does what?"}
          <select data-testid="plan-action" value={b.verb} onChange={e => change(changeRole(b, b.actor, e.target.value as Beat["verb"]))}>
            {VERBS.filter(v => GRAMMAR[v].actors.includes(b.actor)).map(v => <option key={v} value={v}>{words.verbs[v]}</option>)}
          </select>
        </label>
        {GRAMMAR[b.verb].needsItem && <label>{ru ? "Что?" : "What?"}
          <select data-testid="plan-item" value={b.item ?? ""} onChange={e => change({ item: e.target.value as Beat["item"], ...(b.verb === "take" ? { target: e.target.value } : {}) })}>
            {items(b.verb).map(a => <option key={a} value={a}>{nameOf(a,lang)}</option>)}
          </select>
        </label>}
        {!!targets.length && <label>{ru ? "Куда? К кому?" : "Where or who?"}
          <select data-testid="plan-target" value={b.target ?? ""} onChange={e => change({ target: e.target.value || null })}>
            {!b.target && <option value="">{ru ? "Как было" : "As before"}</option>}
            {targets.map(a => <option key={a} value={a}>{nameOf(a, lang)}</option>)}
          </select>
        </label>}
        <label>{ru ? "Настроение" : "Feeling"}
          <select data-testid="plan-feeling" value={b.emotion} onChange={e => change({ emotion: e.target.value as Beat["emotion"] })}>
            {EMOTIONS.map(a => <option key={a} value={a}>{faces[a]} {feelings[a][l]}</option>)}
          </select>
        </label>
        {CHARACTERS[b.actor].speaks && <label className="plan-wide">{ru ? "Что говорит?" : "What do they say?"}
          <input data-testid="plan-line" maxLength={MAX_LINE_CHARS} value={b.line ?? ""} onChange={e => change({ line: e.target.value || null })}
            placeholder={ru ? "Можно без слов" : "Leave blank for silence"}/>
        </label>}
        <details className="plan-more plan-wide">
          <summary data-testid="plan-more">{ru ? "Камера, звук и пауза" : "Camera, sound and timing"}</summary>
          <div className="plan-extra-fields">
            <label>{ru ? "Камера" : "Camera"}
              <select data-testid="plan-camera" value={b.shot} onChange={e => change({ shot: e.target.value as Beat["shot"] })}>
                {SHOTS.map(a => <option key={a} value={a}>{views[a][l]}</option>)}
              </select>
            </label>
            <label>{ru ? "Звук" : "Sound"}
              <select data-testid="plan-sound" value={b.sfx ?? ""} onChange={e => change({ sfx: (e.target.value || null) as Beat["sfx"] })}>
                <option value="">{ru ? "Не добавлять" : "No extra sound"}</option>
                {SFX_IDS.map(a => <option key={a} value={a}>{sounds[a][l]}</option>)}
              </select>
            </label>
            <label>{ru ? "Подождать" : "Wait first"}
              <select data-testid="plan-pause" value={b.delay_s} onChange={e => change({ delay_s: Number(e.target.value) })}>
                {seconds.map(a => <option key={a} value={a}>{a ? a.toLocaleString(lang) + " " + words.seconds : ru ? "Без паузы" : "No pause"}</option>)}
              </select>
            </label>
          </div>
        </details>
        <div className="plan-order plan-wide">
          <button type="button" aria-label={ru ? "Раньше" : "Earlier"} disabled={!i} onClick={() => move(i, -1)}><ArrowUp size={19}/></button>
          <button type="button" aria-label={ru ? "Позже" : "Later"} disabled={i === beats.length - 1} onClick={() => move(i, 1)}><ArrowDown size={19}/></button>
          <button type="button" data-testid="plan-remove" disabled={beats.length === 1} onClick={() => { update(removeAction(beats, i)); setOpen(null); }}><Trash2 size={16}/>{ru ? "Убрать" : "Remove"}</button>
        </div>
      </div>}
    </section>;
  }

  return <ModalDialog open onClose={close} lightDismiss={false} ariaLabelledBy="plan-title"
    className="scene-plan" surfaceClassName="plan-paper" dataTestId="plan">
    <header>
      <Clapperboard size={26} aria-hidden="true"/>
      <h2 id="plan-title">{ru ? "План" : "Plan"}</h2>
      <button type="button" onClick={close} aria-label={ru ? "Закрыть без изменений" : "Close without saving"}><X/></button>
    </header>
    <div className="plan-list" ref={list}>
      <p>{ru ? "Нажми на карточку, чтобы что-то поменять." : "Tap a card to change what happens."}</p>
      {groups.map(({ actions, start }, g) => {
        const joined = actions.length > 1;
        const previous = groups[g - 1];
        const busy = previous && previous.actions.some(a => actions.some(b => b.actor === a.actor));
        return <Fragment key={start}>
          {previous && <div className="plan-between">
            <ArrowDown size={18} aria-hidden="true"/>
            {!busy && linkButton(start, false)}
          </div>}
          <div className={joined ? "plan-group" : undefined} role={joined ? "group" : undefined}
            aria-label={joined ? together : undefined} data-testid={joined ? "plan-group" : undefined}>
            {joined && <div className="plan-group-title"><Users size={18}/>{together}</div>}
            {actions.map((b, j) => <Fragment key={start + j}>
              {j > 0 && <div className="plan-inside">{linkButton(start + j, true)}</div>}
              {card(b, start + j)}
            </Fragment>)}
          </div>
        </Fragment>;
      })}
      {beats.length < MAX_BEATS && <button className="plan-add" data-testid="plan-add" type="button" onClick={() => {
        update([...beats, { actor: beats[beats.length - 1].actor, verb: "jump", item: null, target: null, emotion: "happy",
          with_previous: false, delay_s: 0, line: null, sfx: null, emote: null, shot: "auto" }]);
        focusCard(beats.length);
      }}><Plus size={18}/>{ru ? "Добавить действие" : "Add an action"}</button>}
    </div>
    {failed && <p role="alert">{ru ? "Так пока не получается. Попробуй другое действие." : "That didn’t work. Try another action."}</p>}
    <footer>
      <button type="button" data-testid="plan-save" onClick={() => save(false)}><Check size={19}/>{ru ? "Готово" : "Done"}</button>
      <button type="button" data-testid="plan-play" onClick={() => save(true)}><Play size={18} fill="currentColor"/>{ru ? "Смотреть" : "Play"}</button>
    </footer>
  </ModalDialog>;
}
