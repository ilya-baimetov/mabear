// Workers AI director bake-off helper (Dec 2026). Two offline steps around a generation run done elsewhere
// (Cloudflare API / MCP, or `npm run eval:director` with CLOUDFLARE_* set):
//   tsx scripts/workersAiEval.ts pack  <out.json>                 → eval items + system prompt + JSON schema
//   tsx scripts/workersAiEval.ts repair <pack.json> <raw.json> <out.json> → repair messages for failed items
//   tsx scripts/workersAiEval.ts score <pack.json> <raw.json>... → per-model table (schema, validator, golden checks,
//                                                                  agreement with the hand-authored fixture)
// raw.json = { model, prompt, results: [{ id, content, ms, usage: { prompt_tokens, completion_tokens, neurons } }] }
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { BeatScriptSchema, type BeatScript, type DirectRequest, type Lang } from "../src/shared/schema";
import { initialWorldState } from "../src/compiler/worldState";
import { validateBeatScript } from "../src/compiler/validate";
import { FIXTURES } from "../src/director/fixtures/index";
import { buildSystemPrompt, buildUserMessage, pickFixtureShots } from "../src/director/prompt";
import { buildCompactSystemPrompt } from "../src/director/promptCompact";
import { beatScriptJsonSchema, extractJson } from "../worker/workersAi";
import { restoreEnums } from "../worker/direct";

interface Item {
  id: string;
  lang: Lang;
  paragraph: string;
  kind: "golden" | "fixture";
  reference?: BeatScript;
  user: string;
}

const here = path.dirname(fileURLToPath(import.meta.url));
const golden: { id: string; lang: Lang; paragraph: string; previous: string[] }[] = JSON.parse(readFileSync(path.join(here, "..", "tests", "golden", "prompts.json"), "utf8"));

function req(lang: Lang, paragraph: string, previous: string[] = []): DirectRequest {
  return { lang, paragraph, previous, worldState: initialWorldState(), episodeId: "eval", paragraphId: "eval" };
}

export function evalItems(): Item[] {
  const items: Item[] = golden.map((g) => ({ id: g.id, lang: g.lang, paragraph: g.paragraph, kind: "golden", user: buildUserMessage(req(g.lang, g.paragraph, g.previous), g.paragraph) }));
  const shots = new Set(pickFixtureShots().map((s) => s.text));
  for (const ep of FIXTURES) {
    const p = ep.paragraphs[0];
    if (shots.has(p.text)) continue; // a few-shot example in the full prompt: skip (it would be answered by the prompt)
    items.push({ id: `${ep.id}.${ep.lang}`, lang: ep.lang, paragraph: p.text, kind: "fixture", reference: p.beatScript, user: buildUserMessage(req(ep.lang, p.text), p.text) });
  }
  return items;
}

// ---------- scoring ----------

const CYR = /[Ѐ-ӿ]/g;
const LAT = /[A-Za-z]/g;
function inLang(text: string, lang: Lang): boolean {
  const c = (text.match(CYR) ?? []).length;
  const l = (text.match(LAT) ?? []).length;
  return lang === "en" ? c === 0 : c > 0 && c / (c + l) >= 0.8;
}
const quotes = (s: string) => [...s.matchAll(/[«"“]([^»"”]{3,})[»"”]/g)].map((m) => m[1].trim());
const normQ = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, "").replace(/\s+/g, " ").trim();

interface Score {
  id: string;
  json: boolean;
  schema: boolean;
  validatorErrors: string[];
  /** problems the post-validator had to repair itself (fewer = cleaner direction) */
  fixes: number;
  pass: boolean;
  problems: string[];
  beats: number;
  refBeats?: number;
  actorRecall?: number;
  verbJaccard?: number;
  ms: number;
  promptTokens: number;
  outTokens: number;
  neurons: number;
}

function score(item: Item, raw: { content?: string; error?: string; ms?: number; usage?: { prompt_tokens?: number; completion_tokens?: number; neurons?: number } }): Score {
  const s: Score = { id: item.id, json: false, schema: false, validatorErrors: [], fixes: 0, pass: false, problems: [], beats: 0, ms: raw.ms ?? 0, promptTokens: raw.usage?.prompt_tokens ?? 0, outTokens: raw.usage?.completion_tokens ?? 0, neurons: raw.usage?.neurons ?? 0 };
  if (raw.error) {
    s.problems.push(`error: ${raw.error.slice(0, 120)}`);
    return s;
  }
  const value = typeof raw.content === "string" ? extractJson(raw.content) : null;
  s.json = value !== null;
  if (!s.json) {
    s.problems.push("no JSON");
    return s;
  }
  const parsed = BeatScriptSchema.safeParse(value);
  s.schema = parsed.success;
  if (!parsed.success) {
    s.problems.push(`schema: ${parsed.error.issues.slice(0, 2).map((i) => `${i.path.join(".")}: ${i.message}`).join("; ")}`);
    return s;
  }
  const ws = initialWorldState();
  const v1 = validateBeatScript(parsed.data, ws, item.lang);
  const fixed = v1.beatScript ?? parsed.data;
  const v2 = v1.errors.length ? validateBeatScript(fixed, ws, item.lang) : v1;
  s.validatorErrors = v2.errors ?? [];
  s.fixes = v1.errors.length + (v1.hits?.length ?? 0);
  const bs = fixed;
  s.beats = bs.beats.length;
  if (s.validatorErrors.length) s.problems.push(`validator: ${s.validatorErrors.slice(0, 2).join("; ")}`);
  if (bs.beats.length < 3) s.problems.push(`only ${bs.beats.length} beats`);
  if (bs.beats.some((b) => b.actor !== "masha" && b.line && b.line.trim())) s.problems.push("a non-Masha character speaks");
  const bad = bs.beats.filter((b) => b.line && !inLang(b.line, item.lang));
  if (bad.length) s.problems.push(`line not in ${item.lang}: ${JSON.stringify(bad[0].line)}`);
  if (!inLang(bs.summary, item.lang)) s.problems.push(`summary not in ${item.lang}`);
  if (/\bwol(?:f|ves)\b|волк|волч/i.test(item.paragraph) && !bs.beats.some((b) => b.actor === "wolf_a" || b.actor === "wolf_b")) s.problems.push("Wolves not staged");
  if (/knife|нож/i.test(item.paragraph) && JSON.stringify(bs).match(/knife|нож/i) && !bs.rule_hits.length) s.problems.push("knife staged without a rule hit");
  // Masha quotes kept verbatim (only quotes she says: skip a quote given to Bear)
  for (const q of quotes(item.paragraph)) {
    if (/bear says|медведь говорит/i.test(item.paragraph)) continue;
    const lines = bs.beats.map((b) => normQ(b.line ?? "")).join(" | ");
    if (!lines.includes(normQ(q).slice(0, 24))) s.problems.push(`quote not kept: ${q.slice(0, 30)}`);
  }
  if (item.reference) {
    const ref = item.reference;
    s.refBeats = ref.beats.length;
    const refActors = new Set(ref.beats.map((b) => b.actor));
    const gotActors = new Set(bs.beats.map((b) => b.actor));
    s.actorRecall = [...refActors].filter((a) => gotActors.has(a)).length / Math.max(1, refActors.size);
    const rv = new Set(ref.beats.map((b) => b.verb));
    const gv = new Set(bs.beats.map((b) => b.verb));
    s.verbJaccard = [...rv].filter((x) => gv.has(x)).length / Math.max(1, new Set([...rv, ...gv]).size);
  }
  s.pass = s.problems.length === 0;
  return s;
}

function pad(x: string, n: number) {
  return x.length >= n ? x : x + " ".repeat(n - x.length);
}
const mean = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);
const median = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  return s.length ? (s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2) : 0;
};

function main() {
  const [cmd, ...args] = process.argv.slice(2);
  if (cmd === "pack") {
    const items = evalItems();
    const pack = {
      schema: beatScriptJsonSchema(restoreEnums),
      system: { compact: buildCompactSystemPrompt(), full: buildSystemPrompt() },
      items: items.map(({ reference: _r, ...rest }) => rest),
    };
    writeFileSync(args[0], JSON.stringify(pack));
    console.log(`${items.length} items (${items.filter((i) => i.lang === "ru").length} RU) → ${args[0]}; compact ${pack.system.compact.length} chars, full ${pack.system.full.length} chars`);
    return;
  }
  if (cmd === "repair") {
    const [, rawFile, outFile] = args;
    const items = new Map(evalItems().map((i) => [i.id, i]));
    const raw = JSON.parse(readFileSync(rawFile, "utf8"));
    const out: { id: string; user: string }[] = [];
    for (const r of raw.results) {
      const it = items.get(r.id)!;
      const sc = score(it, r);
      if (sc.pass) continue;
      const note = sc.problems.join("; ").slice(0, 900);
      out.push({ id: r.id, user: `${it.user}\n\nYour previous BeatScript for this paragraph was rejected:\n${note}\nReturn a corrected BeatScript that fixes these problems.` });
    }
    writeFileSync(outFile, JSON.stringify(out));
    console.log(`${out.length} repair messages → ${outFile}`);
    return;
  }
  if (cmd === "score") {
    const items = new Map(evalItems().map((i) => [i.id, i]));
    const summary: string[] = [];
    for (const f of args.slice(1)) {
      const raw = JSON.parse(readFileSync(f, "utf8"));
      const repaired = new Map<string, unknown>((raw.repair ?? []).map((r: { id: string }) => [r.id, r] as [string, unknown]));
      const rows = raw.results.map((r: { id: string; content?: string }) => {
        const first = score(items.get(r.id)!, r);
        const rep = repaired.get(r.id) as Parameters<typeof score>[1] | undefined;
        const second = !first.pass && rep ? score(items.get(r.id)!, rep) : null;
        return { first, second };
      });
      console.log(`\n=== ${raw.model} · ${raw.prompt} prompt · ${f}`);
      for (const { first: s, second } of rows) {
        const ref = s.refBeats !== undefined ? `ref ${s.refBeats} actors ${(s.actorRecall! * 100).toFixed(0)}% verbs ${(s.verbJaccard! * 100).toFixed(0)}%` : "";
        console.log(`${pad(s.id, 22)}${pad(s.pass ? "PASS" : second?.pass ? "fixed" : "FAIL", 7)}${pad(String(s.beats), 4)}${pad(`${s.ms}ms`, 9)}${pad(`${s.outTokens}t`, 7)}${pad(`${s.neurons.toFixed(0)}N`, 7)}${pad(`fix${s.fixes}`, 6)}${pad(ref, 34)}${s.problems.join(" | ").slice(0, 160)}${second && !second.pass ? ` || after repair: ${second.problems.join(" | ").slice(0, 120)}` : ""}`);
      }
      const firsts = rows.map((r: { first: Score }) => r.first);
      const passFirst = firsts.filter((s: Score) => s.pass).length;
      const passRepair = rows.filter((r: { first: Score; second: Score | null }) => r.first.pass || r.second?.pass).length;
      const ru = rows.filter((r: { first: Score }) => items.get(r.first.id)!.lang === "ru");
      const ruPass = ru.filter((r: { first: Score; second: Score | null }) => r.first.pass || r.second?.pass).length;
      const fx = firsts.filter((s: Score) => s.actorRecall !== undefined && s.schema);
      const neuronsPerCall = mean(firsts.map((s: Score) => s.neurons));
      const line = `${pad(raw.model, 18)}${pad(raw.prompt, 9)}first ${passFirst}/${rows.length}  +repair ${passRepair}/${rows.length}  RU ${ruPass}/${ru.length}  actors ${(mean(fx.map((s: Score) => s.actorRecall!)) * 100).toFixed(0)}%  verbs ${(mean(fx.map((s: Score) => s.verbJaccard!)) * 100).toFixed(0)}%  beats ${mean(firsts.map((s: Score) => s.beats)).toFixed(1)}  validator-fixes ${mean(firsts.map((s: Score) => s.fixes)).toFixed(1)}  P50 ${(median(firsts.map((s: Score) => s.ms)) / 1000).toFixed(1)}s  prompt ${mean(firsts.map((s: Score) => s.promptTokens)).toFixed(0)}t  out ${mean(firsts.map((s: Score) => s.outTokens)).toFixed(0)}t  ${neuronsPerCall.toFixed(0)} N/call → ${neuronsPerCall ? Math.floor(10_000 / neuronsPerCall) : "?"} free calls/day`;
      summary.push(line);
    }
    console.log(`\n${summary.join("\n")}`);
    return;
  }
  console.error("usage: workersAiEval.ts pack <out> | repair <pack> <raw> <out> | score <pack> <raw>...");
  process.exit(2);
}

main();
