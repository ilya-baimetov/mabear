#!/usr/bin/env node
// Structured, blind, evidence-first debate between N AI models. Dependency-free (Node >= 18).
// See debate/README.md. Every round is resumable: an existing response file is never regenerated.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomInt } from 'node:crypto';

const HERE = dirname(fileURLToPath(import.meta.url));
const RUNS = join(HERE, 'runs');
const read = (p) => readFileSync(p, 'utf8');
const write = (p, s) => { mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, s); };

const AREAS = [
  'product_scope', 'world_and_assets', 'character_models_rigs', 'motion', 'behavior_direction_llm',
  'rendering_realtime_vs_video_gen', 'voice_tts_cloning', 'lip_sync', 'sfx_ambience', 'music',
  'footage_data_extraction', 'training_finetuning', 'hosting_serving_cost', 'kids_safety_compliance',
  'ip_licensing', 'roadmap_first_90_days',
];
const TASKS = [
  'architecture_and_tradeoffs', 'research_with_citations', 'code_implementation_ts', 'ml_pipeline_python',
  'visual_review_of_frames', 'russian_language_and_voice', 'adversarial_review',
];

function loadConfig() {
  const p = existsSync(join(HERE, 'debate.config.json')) ? join(HERE, 'debate.config.json') : null;
  if (!p) die('Copy debate/debate.config.example.json to debate/debate.config.json and edit it.');
  const cfg = JSON.parse(read(p));
  cfg.names = Object.keys(cfg.models);
  if (cfg.names.length < 2 || cfg.names.length > 26) die('Need 2..26 models.');
  return cfg;
}
function die(msg) { console.error(msg); process.exit(1); }

function shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = randomInt(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }

function latestRun() {
  const ids = existsSync(RUNS) ? readdirSync(RUNS).filter((d) => existsSync(join(RUNS, d, 'key.json'))).sort() : [];
  return ids.at(-1) ?? die('No run yet: node debate/run.mjs init');
}
function openRun(id) {
  const dir = join(RUNS, id ?? latestRun());
  const key = JSON.parse(read(join(dir, 'key.json'))); // { modelName: letter }
  const byLetter = Object.fromEntries(Object.entries(key).map(([m, l]) => [l, m]));
  return { dir, key, byLetter };
}

function fill(template, vars) {
  return template.replace(/\{\{(\w+)\}\}/g, (_, k) => (k in vars ? vars[k] : `{{${k}}}`));
}
function prompt(name, vars) {
  return fill(read(join(HERE, 'prompts', name)), {
    RULES: read(join(HERE, 'prompts', '_rules.md')), AREAS: AREAS.join(', '), TASKS: TASKS.join(', '), ...vars,
  });
}

function lastJson(text) {
  const blocks = [...text.matchAll(/```json\s*([\s\S]*?)```/g)];
  if (!blocks.length) return null;
  try { return JSON.parse(blocks.at(-1)[1]); } catch { return null; }
}

// Ask one model. CLI models get the prompt on stdin; manual models get a prompt file to paste.
async function ask(cfg, model, promptText, outFile) {
  if (existsSync(outFile) && read(outFile).trim()) return { model, status: 'cached' };
  const promptFile = outFile.replace(/\.md$/, '.prompt.md');
  write(promptFile, promptText);
  const m = cfg.models[model];
  if (m.mode === 'manual') return { model, status: 'manual', promptFile, outFile };
  const [cmd, ...args] = m.cmd;
  return new Promise((resolve) => {
    const child = spawn(cmd, args, { cwd: m.cwd ?? join(HERE, '..'), env: process.env });
    let out = '', err = '';
    const timer = setTimeout(() => child.kill('SIGTERM'), (m.timeoutSec ?? 1800) * 1000);
    child.stdout.on('data', (d) => (out += d));
    child.stderr.on('data', (d) => (err += d));
    child.on('error', (e) => { clearTimeout(timer); resolve({ model, status: `error: ${e.message}` }); });
    child.on('close', (code) => {
      clearTimeout(timer);
      if (code === 0 && out.trim()) { write(outFile, out); resolve({ model, status: 'ok' }); }
      else { write(outFile.replace(/\.md$/, '.stderr.txt'), err); resolve({ model, status: `exit ${code}` }); }
    });
    child.stdin.end(promptText);
  });
}

async function askAll(cfg, jobs) {
  const results = await Promise.all(jobs.map((j) => ask(cfg, j.model, j.prompt, j.out)));
  for (const r of results) {
    if (r.status === 'manual') console.log(`MANUAL ${r.model}: paste ${r.promptFile} into the app, save the reply as ${r.outFile}`);
    else console.log(`${r.model}: ${r.status}`);
  }
  const pending = results.filter((r) => !['ok', 'cached'].includes(r.status));
  if (pending.length) console.log(`\n${pending.length} pending. Re-run this command when replies are saved.`);
  return pending.length === 0;
}

function need(file) { if (!existsSync(file)) die(`Missing ${file}: finish the previous round first.`); return read(file); }
function ledgerOf(dir, round, model) {
  const t = need(join(dir, `r${round}`, `${model}.md`));
  return lastJson(t) ?? die(`No parseable json block in r${round}/${model}.md: fix it by hand and re-run.`);
}

// ---------- commands ----------
const cmds = {
  init(cfg) {
    for (const m of cfg.names) if (!existsSync(join(HERE, 'proposals', `${m}.md`))) die(`Missing debate/proposals/${m}.md`);
    const letters = shuffle(cfg.names.map((_, i) => String.fromCharCode(65 + i)));
    const key = Object.fromEntries(cfg.names.map((m, i) => [m, letters[i]]));
    const id = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
    write(join(RUNS, id, 'key.json'), JSON.stringify(key, null, 2));
    console.log(`Run ${id} created. Letters are hidden from the models; don't open key.json until the end.`);
  },

  async round(cfg, n) {
    const { dir, key } = openRun(arg('--run'));
    const L = (m) => key[m];
    const jobs = [];
    for (const m of cfg.names) {
      const others = cfg.names.filter((o) => o !== m);
      let p;
      if (n === '1') {
        p = prompt('01-ledger.md', { SELF: L(m), OWN_PROPOSAL: read(join(HERE, 'proposals', `${m}.md`)) });
      } else if (n === '2') {
        const block = others.map((o) => `## Proposal ${L(o)}\n\n${read(join(HERE, 'proposals', `${o}.md`))}\n\n### Ledger ${L(o)}\n\n\`\`\`json\n${JSON.stringify(ledgerOf(dir, 1, o), null, 2)}\n\`\`\``).join('\n\n---\n\n');
        p = prompt('02-critique.md', { SELF: L(m), OTHERS: block });
      } else if (n === '3') {
        const crit = others.map((o) => `## Critique by analyst ${L(o)}\n\n${need(join(dir, 'r2', `${o}.md`))}`).join('\n\n---\n\n');
        p = prompt('03-revise.md', { SELF: L(m), OWN_LEDGER: '```json\n' + JSON.stringify(ledgerOf(dir, 1, m), null, 2) + '\n```', CRITIQUES: crit });
      } else if (n === '4') {
        p = prompt('04-ballot.md', { SELF: L(m), MATRIX: matrix(cfg, dir, key, 3) });
      } else die('round must be 1..4');
      jobs.push({ model: m, prompt: p, out: join(dir, `r${n}`, `${m}.md`) });
    }
    await askAll(cfg, jobs);
  },

  decide(cfg) {
    const { dir, key, byLetter } = openRun(arg('--run'));
    const ballots = Object.fromEntries(cfg.names.map((m) => [m, ledgerOf(dir, 4, m)]));
    const r1 = Object.fromEntries(cfg.names.map((m) => [m, ledgerOf(dir, 1, m)]));
    const r3 = Object.fromEntries(cfg.names.map((m) => [m, ledgerOf(dir, 3, m)]));
    const row = (led, a) => (led.rows ?? []).find((r) => r.area === a) ?? {};
    const letters = cfg.names.map((m) => key[m]).sort();
    const need = Math.max(2, cfg.names.length - 1); // every non-author must back it (2 of 2 for three models)
    let md = `# Decision record\n\nRun \`${dir.split('/').at(-1)}\`. Key: ${Object.entries(key).map(([m, l]) => `${l} = ${m}`).join(', ')}.\n\n`;
    md += `Votes for one's own option are shown but do not count (self-preference bias). Status rules: **decided** = at least ${need} non-self votes agree and nobody asked for a human call; **bake-off** = any voter asked for a test; otherwise **human tie-break**.\n\n`;
    md += `| Area | ${letters.map((l) => `Option ${l}`).join(' | ')} | Non-self votes | Self votes | Status | Flags |\n|---|${letters.map(() => '---|').join('')}---|---|---|---|\n`;
    const bakeoffs = [];
    for (const a of AREAS) {
      const opts = letters.map((l) => (row(r3[byLetter[l]], a).choice ?? '').replace(/\|/g, '/'));
      const tally = {}, selfV = [], settle = [];
      for (const m of cfg.names) {
        const v = (ballots[m].votes ?? []).find((x) => x.area === a);
        if (!v) continue;
        settle.push(v.settle_by);
        if (v.vote === key[m]) selfV.push(`${key[m]}`); else tally[v.vote] = (tally[v.vote] ?? 0) + 1;
        if (v.settle_by === 'test' && v.bakeoff?.task) bakeoffs.push({ area: a, by: key[m], ...v.bakeoff });
      }
      const [top, topN] = Object.entries(tally).sort((x, y) => y[1] - x[1])[0] ?? ['-', 0];
      const status = settle.includes('human') ? 'human tie-break' : settle.includes('test') ? 'bake-off' : topN >= need ? `decided: ${top}` : 'human tie-break';
      // Sycophancy guard: rows that converged must carry a real change_reason.
      const firstChoices = new Set(cfg.names.map((m) => row(r1[m], a).choice));
      const finalChoices = new Set(cfg.names.map((m) => row(r3[m], a).choice));
      const flips = cfg.names.filter((m) => row(r3[m], a).changed && !(row(r3[m], a).change_reason ?? '').trim());
      const flags = [firstChoices.size === cfg.names.length && finalChoices.size === 1 ? 'converged from full split: audit reasons' : '', flips.length ? `unexplained flip: ${flips.map((m) => key[m]).join(',')}` : ''].filter(Boolean).join('; ');
      md += `| ${a} | ${opts.join(' | ')} | ${JSON.stringify(tally)} | ${selfV.join(',') || '-'} | ${status} | ${flags || '-'} |\n`;
    }
    md += `\n## Proposed bake-offs\n\n| Area | Proposed by | Task | Metric | Pass |\n|---|---|---|---|---|\n`;
    for (const b of bakeoffs) md += `| ${b.area} | ${b.by} | ${b.task} | ${b.metric} | ${b.pass} |\n`;
    md += `\n## Task assignment votes (self-votes excluded)\n\n| Task | Votes | Evidence cited |\n|---|---|---|\n`;
    for (const t of TASKS) {
      const vs = cfg.names.map((m) => ({ m, a: (ballots[m].assignments ?? []).find((x) => x.task === t) })).filter((x) => x.a && x.a.who !== key[x.m]);
      const tally = {}; vs.forEach((x) => (tally[x.a.who] = (tally[x.a.who] ?? 0) + 1));
      md += `| ${t} | ${JSON.stringify(tally)} | ${vs.map((x) => `${key[x.m]}: ${(x.a.evidence ?? '').replace(/\|/g, '/')}`).join('<br>')} |\n`;
    }
    md += `\nAssignments here are a hypothesis. Confirm each with \`bakeoff\` + \`grade\` before relying on it.\n`;
    write(join(dir, 'DECISIONS.md'), md);
    console.log(`Wrote ${join(dir, 'DECISIONS.md')}`);
  },

  async bakeoff(cfg, taskFile) {
    const { dir } = openRun(arg('--run'));
    const { task, rubric, slug } = parseTask(taskFile);
    const p = prompt('05-bakeoff.md', { TASK: task, RUBRIC: rubric });
    await askAll(cfg, cfg.names.map((m) => ({ model: m, prompt: p, out: join(dir, 'bakeoffs', slug, `${m}.md`) })));
  },

  async grade(cfg, taskFile) {
    const { dir } = openRun(arg('--run'));
    const { task, rubric, slug } = parseTask(taskFile);
    const bdir = join(dir, 'bakeoffs', slug);
    const orderFile = join(bdir, 'order.json');
    if (!existsSync(orderFile)) write(orderFile, JSON.stringify(shuffle(cfg.names)));
    const order = JSON.parse(read(orderFile));
    const subs = order.map((m, i) => `## Submission ${i + 1}\n\n${need(join(bdir, `${m}.md`))}`).join('\n\n---\n\n');
    const p = prompt('06-grade.md', { TASK: task, RUBRIC: rubric, SUBMISSIONS: subs });
    const done = await askAll(cfg, cfg.names.map((m) => ({ model: m, prompt: p, out: join(bdir, `grade-${m}.md`) })));
    if (!done) return;
    const totals = Object.fromEntries(order.map((m) => [m, { peer: [], self: [] }]));
    for (const g of cfg.names) {
      for (const s of lastJson(read(join(bdir, `grade-${g}.md`)))?.scores ?? []) {
        const author = order[s.submission - 1];
        if (author) totals[author][author === g ? 'self' : 'peer'].push(Number(s.score));
      }
    }
    const avg = (xs) => (xs.length ? (xs.reduce((a, b) => a + b, 0) / xs.length).toFixed(2) : '-');
    let md = `# Bake-off: ${slug}\n\n| Model | Peer score (counts) | Self score (ignored) |\n|---|---|---|\n`;
    for (const [m, t] of Object.entries(totals).sort((a, b) => avg(b[1].peer) - avg(a[1].peer))) md += `| ${m} | ${avg(t.peer)} | ${avg(t.self)} |\n`;
    md += `\nAdd your own blind score before acting on this: model graders share blind spots.\n`;
    write(join(bdir, 'SCORES.md'), md);
    console.log(md);
  },

  status() {
    const { dir } = openRun(arg('--run'));
    for (const d of readdirSync(dir).sort()) console.log(d, existsSync(join(dir, d)) && !d.includes('.') ? readdirSync(join(dir, d)).filter((f) => !f.includes('prompt')).join(' ') : '');
  },
};

function matrix(cfg, dir, key, round) {
  const leds = Object.fromEntries(cfg.names.map((m) => [key[m], ledgerOf(dir, round, m)]));
  const letters = Object.keys(leds).sort();
  let md = letters.map((l) => `**Core bet ${l}:** ${leds[l].core_bet ?? ''}`).join('\n\n') + '\n\n';
  md += `| Area | ${letters.join(' | ')} |\n|---|${letters.map(() => '---').join('|')}|\n`;
  for (const a of AREAS) {
    md += `| ${a} | ${letters.map((l) => { const r = (leds[l].rows ?? []).find((x) => x.area === a) ?? {}; return `${r.choice ?? 'SILENT'} (conf ${r.confidence ?? '?'}). ${r.why ?? ''} Kill test: ${r.kill_test ?? '-'}`.replace(/\|/g, '/').replace(/\n/g, ' '); }).join(' | ')} |\n`;
  }
  return md;
}

function parseTask(file) {
  if (!file || !existsSync(file)) die('Give a task file with "## Task" and "## Rubric" sections (see debate/bakeoffs/).');
  const t = read(file);
  const task = t.split(/^## Task\s*$/m)[1]?.split(/^## Rubric\s*$/m)[0]?.trim();
  const rubric = t.split(/^## Rubric\s*$/m)[1]?.trim();
  if (!task || !rubric) die('Task file needs "## Task" and "## Rubric" sections.');
  return { task, rubric, slug: file.split('/').at(-1).replace(/\.md$/, '') };
}

function arg(flag) { const i = process.argv.indexOf(flag); return i > 0 ? process.argv[i + 1] : undefined; }

const [, , command, param] = process.argv;
if (!cmds[command]) {
  console.log('Usage: node debate/run.mjs init | round <1-4> | decide | bakeoff <task.md> | grade <task.md> | status  [--run <id>]');
  process.exit(command ? 1 : 0);
}
await cmds[command](loadConfig(), param);
