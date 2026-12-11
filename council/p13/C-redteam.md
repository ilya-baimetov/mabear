# C — P13 red team of FINAL2 (rotated lens: architecture and integration, plus sequencing)

**Input check (fact):** `FINAL2/DONE` and `DELTA.md` (`ROUND3: YES`) exist; all three P12 acks exist; no `C-RESTART*`. I focus on what changed in round 2 (typed artifact chain, baked finals, compact prompt, durable jobs, single-builder WBS, re-dated gates) and on what round 2 missed. Labels: **fact**, **estimate**, **opinion**.

## Findings (11; 9 technical; 5 against C's own sections S2, S7, S11)

**C-19 (S3, MAJOR, technical; schema contract).** S3 makes BeatScript an "integer-tick timeline (startTick, durationTicks) … tickRate=60". The current schema times beats and cues in seconds (`start: z.number(), dur: z.number()`, [schema.ts](../../src/shared/schema.ts)). The repo's rules say "`src/shared/schema.ts` and the bible are frozen after M1; later changes must be additive" ([CLAUDE.md](../../CLAUDE.md)). Changing time units isn't additive, and it would also break every saved story. **Fix:** keep BeatScript in seconds and add ticks only in the new downstream artifacts (`CompiledScene`, `FinalManifest`), which are additive; or get the owner's explicit approval for a versioned schema break with a tested migration.

**C-20 (S3 and S8, MAJOR, technical; the Russia backend is unplanned).** S3 says "The Russia pilot needs an equivalently bounded, eligible domestic API/job store and object storage". S8 picks "one eligible region" but never says which. The WBS budgets WP2 (48-72 h) for ledger and auth and mentions "R2/RU storage", but has no work package to stand up a second backend (auth, database, job ledger, object store, secrets, deployment, monitoring) on Russian infrastructure. The whole current stack is Cloudflare Workers ([CLAUDE.md](../../CLAUDE.md)), and 152-FZ art. 18(5) keeps Russian users' personal data in Russian databases ([art. 18](https://www.consultant.ru/document/cons_doc_LAW_61801/cbf4e15b7c330f9372e876cdf2bc928bad7950ef/)). **Fix:** decide on Day 1 which region the 90-day pilot uses. If Russia (the owner's RU-first constraint), add a "domestic backend" package (estimate 40-80 h [unsourced]) and cut elsewhere. If the 90-day adult pilot stays on the current stack with non-Russian adult testers and non-personal scripts, say so, and defer Russian hosting to the child pilot.

**C-21 (S6, MAJOR, technical; latency budget).** The warm budget gives the director "2.5s … including any repair". A repair is a second full model call, so both calls must finish in 2.5 s at p95. The only measured director latencies are P50 3.1 s (Haiku) and 6.9 s (Opus) on the long prompt ([STATUS](../../docs/STATUS.md)); none exist for GigaChat. **Fix:** stream the plan beat by beat so the first beat can play once parsed and validated, and measure "first movement" from the first beat, not the full plan. Report repaired requests as a separate latency cohort rather than hiding them inside the p95.

**C-22 (S3, MAJOR, technical; who bakes the final, and who checks it).** S3 says "the compiler bakes object transforms, contact impulse cues, and speech durations into immutable FinalManifest keyframes" but doesn't say where. If the client bakes, a modified client can submit any manifest for parent approval and publication; the hash proves identity, not provenance. If the server bakes, it needs the engine and physics, and the repo rule is that "the worker never imports React or Three.js" ([CLAUDE.md](../../CLAUDE.md)). **Fix:** bake on the client, and add a server-side manifest validator that checks the manifest against its BeatScript with plain kinematic and event checks, no rendering. Publication requires validator pass plus parent approval. The other option is a separate bake service outside the Worker, priced in S7.

**C-23 (S3, MAJOR, technical; replay across engine versions).** Replays of community episodes pin `engineVersion` and `compilerVersion`. Every engine release then needs old engines to stay loadable, or old episodes to be re-baked, or old episodes break. The report has no policy. **Fix:** keep a small number of engine bundles loadable side by side; re-bake on upgrade with an automated event-sequence diff; for episodes that fail the diff, serve stored audio plus a rendered video (priced in S7).

**C-24 (S8, MAJOR, sequencing; holidays).** Phase 2 (Dec 28-Jan 12) ends at the Day 30 gate. In Russia, 1-8 January are non-working days ([Labour Code art. 112](https://www.consultant.ru/document/cons_doc_LAW_34683/98ef2900507766e70ff29c0b9d8e2353ea80a1cf/)). That leaves about six working days (Dec 28-31, Jan 9 and Jan 12) for a Russian artist's face pilot, 16-32 h of morph wiring, audio timing and the RU director evaluation. The same article makes 23 February and 8 March holidays, close to Day 60 and Day 90. S8 notes that "dates include holidays" but doesn't change the plan. **Fix:** contract the artist during Days 1-14, in parallel with counsel and scoped so it doesn't depend on the memo's IP answer (e.g. a neutral test head), and move the Day 30 gate to about 22 January, or cut Phase 2's scope.

**C-25 (S8 and S4, MAJOR, sequencing; circular dependency).** The Day 30 face gate needs "20 held-out scenes". If those scenes come from the new director, the face gate waits on the director evaluation that finishes at the same gate, and the two results confound each other. **Fix:** run the face gate on 20 fixed, pre-scripted scenes that don't touch the director, and keep the director evaluation as a separate gate.

**C-26 (S7, MAJOR, technical, own; token budget allocation).** S7's compact scenario is "4,000 total input tokens, including schema, system, context and request". S6 also asks for retrieval of reviewed beats, and S4 for pack-bible grounding. No allocation exists between schema, rules, characters and places, retrieved examples and the request, and three or more retrieved BeatScript examples may not fit beside a schema. **Fix:** S7 states a token budget per component (e.g. schema and rules ≤1.5k, touched characters and places ≤1k, retrieval ≤1k, request ≤0.5k [proposed]), and the compact-prompt probe measures each part. If retrieval doesn't fit, retrieve one example or a summary.

**C-27 (S7, MINOR, technical, own; repair and retry rate).** S7's per-paragraph director cost assumes one call. S6 allows one repair per request. On a small model the repair rate could be material and is unmeasured. **Fix:** S7's draft rate becomes (1 + measured repair rate) × call cost, and the metered week reports repair and retry rates.

**C-28 (S7, MAJOR, own; backend cost missing).** Following C-20, S7 lists "Russian app hosting and storage: not quoted" but carries no planning range, and S1 and S8 budgets ($200-900 infrastructure) silently assume no second backend. **Fix:** add a domestic backend line (hosting, database, object storage, monitoring) to S7 with "quote required by Day 14", and say that the $200-900 infrastructure line excludes it.

**C-29 (S2 and S11, MAJOR, own; workshop timing).** S2's gate puts the Animaccord contract review in the Day 14 memo, and S11 says to show "only cleared platform code" at the Sber workshop. Neither says what happens if the workshop comes before Day 14. **Fix:** S11 adds a branch: if the workshop precedes the memo, present slides and recorded, non-Masha material only (no live MaBear code), or postpone the demo.

**C-30 (S11, MAJOR, own; the region decision).** S11's decisions list doesn't include the architectural decision that drives C-20 and C-28: which region runs the 90-day pilot. **Fix:** add "Which region hosts the 90-day pilot: Russia (RU-first, new backend) or the current stack with non-Russian adult testers?"

**Checked and holding (opinion):** S3's idempotent job states and unknown-acknowledgement reconciliation; S6's account-scoped artifacts with hash-as-identifier-not-authorisation; S3's rule that neural finals store their video; S8's one-day spike boxes with fallbacks; S7's "never add reserved and allocated GPU twice"; S2's licence register.

## Five one-day spikes (architecture and integration)

| # | Choice | Experiment (≤1 day) | Pass, fixed in advance |
|---|---|---|---|
| 1 | Streamed plan, first beat first | Director streams beats; client validates and plays beat 1 while the rest arrives; 30 RU prompts on one eligible endpoint with the compact prompt | p95 submit→first movement ≤3 s; full plan p95 ≤6 s; no beat executed that later fails validation |
| 2 | Client bake + server validator | Bake 20 genuine finals on the client; forge 20 (moved prop, extra line, skipped beat); validator without rendering | 20/20 forgeries rejected, 0/20 genuine rejected |
| 3 | Replay across engine versions | Bake 5 episodes on engine vN, ship a vN+1 with a motion tweak, replay old manifests with old bundle side by side and with re-bake | Identical event, prop and dialogue sequence in both paths; extra bundle bytes recorded |
| 4 | Russia backend skeleton | Auth, job ledger with idempotency key, and object store on one candidate Russian host | End-to-end job passes the S6 duplicate-submit test; all stored data stays in Russia; host and costs documented |
| 5 | Token budget per component | Compact prompt with 1 and 3 retrieved examples; count tokens per component on the chosen tokenizer | Total ≤4k with retrieval included, or retrieval cut to fit; schema validity unchanged |

## The 10 hardest questions Ilya is likely to ask

| # | Question | Status | Where |
|---|---|---|---|
| 1 | Which region runs the 90-day pilot, and do we need a second backend? | GAP | S3, S8, S11 |
| 2 | Does the new artifact chain break saved stories or the frozen schema? | GAP | S3 |
| 3 | How fast does a kid see movement after speaking or typing? | ANSWERED (budget defined; streaming missing) | S6 |
| 4 | Can a hacked client publish an episode the parent didn't approve? | GAP (validator missing) | S3, S6 |
| 5 | Will old community episodes still play after an engine update? | GAP | S3 |
| 6 | Is the Day 30 gate realistic over the New Year holidays? | GAP | S8 |
| 7 | What happens if a provider times out or charges twice? | ANSWERED | S6 |
| 8 | Does the compact prompt leave room for retrieval? | GAP | S7 |
| 9 | Which device classes are supported, and what if export fails? | ANSWERED | S3 |
| 10 | What can I show Sber if the workshop is before Day 14? | GAP | S11 |

```json
{"findings": [
 {"id": "C-19", "section": "S3", "component": "BeatScript schema", "severity": "MAJOR", "quote": "integer-tick timeline (startTick, durationTicks) … tickRate=60", "problem": "Current schema uses seconds; repo rule freezes schema.ts after M1 except additive changes; unit change breaks saved stories.", "evidence": ["../../src/shared/schema.ts", "../../CLAUDE.md"], "fix": "Keep seconds in BeatScript; add ticks only in new downstream artifacts, or get explicit owner approval for a versioned break with migration."},
 {"id": "C-20", "section": "S3", "component": "Russia backend", "severity": "MAJOR", "quote": "The Russia pilot needs an equivalently bounded, eligible domestic API/job store and object storage", "problem": "No work package or region decision for standing up a second backend; the stack is Cloudflare-only and 152-FZ 18(5) keeps Russian personal data in Russia.", "evidence": ["../../CLAUDE.md", "https://www.consultant.ru/document/cons_doc_LAW_61801/cbf4e15b7c330f9372e876cdf2bc928bad7950ef/"], "fix": "Day-1 region decision; if Russia, add a 40-80 h domestic backend package and cut elsewhere; else state the adult pilot runs on the current stack with non-Russian testers."},
 {"id": "C-21", "section": "S6", "component": "latency budget", "severity": "MAJOR", "quote": "2.5s director including any repair", "problem": "Two model calls in 2.5 s p95 is unmeasured; only long-prompt Haiku/Opus latencies exist (3.1 s, 6.9 s P50).", "evidence": ["../../docs/STATUS.md"], "fix": "Stream plans beat by beat; measure first movement from first validated beat; report repaired requests as a separate cohort."},
 {"id": "C-22", "section": "S3", "component": "FinalManifest baking", "severity": "MAJOR", "quote": "the compiler bakes object transforms, contact impulse cues, and speech durations into immutable FinalManifest keyframes", "problem": "Bake location unstated: client bake lets a modified client publish forged manifests; server bake conflicts with the no-Three.js-in-worker rule.", "evidence": ["../../CLAUDE.md"], "fix": "Client bake plus server-side kinematic/event validator before approval and publication, or a separate priced bake service."},
 {"id": "C-23", "section": "S3", "component": "replay versioning", "severity": "MAJOR", "quote": "pinned engineVersion, compilerVersion", "problem": "No policy for old episodes after engine upgrades.", "evidence": ["../FINAL2/ROADMAP-REPORT.md"], "fix": "Keep a few engine bundles loadable; re-bake on upgrade with event-sequence diff; fall back to stored video."},
 {"id": "C-24", "section": "S8", "component": "Phase 2 schedule", "severity": "MAJOR", "quote": "Day15–30, Dec28–Jan12", "problem": "Jan 1-8 are non-working days in Russia; ~6 working days remain for face pilot, morph wiring, timing and director eval.", "evidence": ["https://www.consultant.ru/document/cons_doc_LAW_34683/98ef2900507766e70ff29c0b9d8e2353ea80a1cf/"], "fix": "Contract the artist in Days 1-14 with an IP-neutral test head; move the Day-30 gate to ~22 January or cut Phase 2 scope."},
 {"id": "C-25", "section": "S8", "component": "face gate inputs", "severity": "MAJOR", "quote": "Day30: ≥14/20 majority face preference", "problem": "If the 20 scenes come from the new director, the face gate depends on and is confounded by the director evaluation at the same gate.", "evidence": ["../FINAL2/ROADMAP-REPORT.md"], "fix": "Use 20 fixed pre-scripted scenes for the face gate; keep the director gate separate."},
 {"id": "C-26", "section": "S7", "component": "compact prompt budget", "severity": "MAJOR", "quote": "4,000 total input+600 output, including schema, system, context and request", "problem": "No allocation between schema, rules, characters/places, retrieval and request; retrieval may not fit.", "evidence": ["../../docs/kitchen-bench/director/summary.json"], "fix": "Per-component token budget in S7; probe measures each part; cut retrieval to one example or summary if needed."},
 {"id": "C-27", "section": "S7", "component": "repair rate", "severity": "MINOR", "quote": "USD/paragraph", "problem": "Draft cost assumes one call although one repair is allowed; repair rate unmeasured.", "evidence": ["../FINAL2/ROADMAP-REPORT.md"], "fix": "Draft rate = (1 + measured repair rate) × call cost; meter repair and retry rates."},
 {"id": "C-28", "section": "S7", "component": "domestic backend cost", "severity": "MAJOR", "quote": "Domestic Russian GPU, app and storage quotes remain a Week1–2 requirement", "problem": "No planning range; S1/S8 infrastructure budget silently excludes a second backend.", "evidence": ["https://www.consultant.ru/document/cons_doc_LAW_61801/cbf4e15b7c330f9372e876cdf2bc928bad7950ef/"], "fix": "Add a domestic backend line with quote due Day 14; state the $200-900 line excludes it."},
 {"id": "C-29", "section": "S11", "component": "Sber workshop timing", "severity": "MAJOR", "quote": "Demo only cleared platform code with a cleared pack", "problem": "No branch if the workshop precedes the Day-14 memo.", "evidence": ["../../CLAUDE.md"], "fix": "If before the memo: slides and recorded non-Masha material only, no live MaBear code, or postpone."},
 {"id": "C-30", "section": "S11", "component": "region decision", "severity": "MAJOR", "quote": "Decisions reserved for Ilya", "problem": "Missing the decision that drives the backend work: which region hosts the 90-day pilot.", "evidence": ["../FINAL2/ROADMAP-REPORT.md"], "fix": "Add the region decision with its consequences."}
],
"spikes": [
 {"choice": "Streamed plan, first beat first", "experiment": "Stream beats; validate and play beat 1 early; 30 RU prompts, compact prompt, one eligible endpoint", "pass": "p95 first movement <=3 s; full plan p95 <=6 s; no executed beat later fails validation"},
 {"choice": "Client bake + server validator", "experiment": "20 genuine and 20 forged finals through a render-free validator", "pass": "20/20 forgeries rejected, 0/20 genuine rejected"},
 {"choice": "Replay across engine versions", "experiment": "5 episodes baked on vN replayed under vN+1 side by side and re-baked", "pass": "Identical event/prop/dialogue sequence; bundle bytes recorded"},
 {"choice": "Russia backend skeleton", "experiment": "Auth, job ledger, object store on one candidate Russian host", "pass": "Duplicate-submit test passes; data stays in Russia; costs documented"},
 {"choice": "Token budget per component", "experiment": "Compact prompt with 1 and 3 retrieved examples; count tokens per part", "pass": "<=4k total with retrieval, or retrieval cut to fit; schema validity unchanged"}
],
"questions": [
 {"q": "Which region runs the 90-day pilot, and do we need a second backend?", "status": "GAP", "where": "S11"},
 {"q": "Does the new artifact chain break saved stories or the frozen schema?", "status": "GAP", "where": "S3"},
 {"q": "How fast does a kid see movement after typing?", "status": "ANSWERED", "where": "S6"},
 {"q": "Can a hacked client publish an episode the parent didn't approve?", "status": "GAP", "where": "S3"},
 {"q": "Will old community episodes still play after an engine update?", "status": "GAP", "where": "S3"},
 {"q": "Is the Day 30 gate realistic over the New Year holidays?", "status": "GAP", "where": "S8"},
 {"q": "What happens if a provider times out or charges twice?", "status": "ANSWERED", "where": "S6"},
 {"q": "Does the compact prompt leave room for retrieval?", "status": "GAP", "where": "S7"},
 {"q": "Which devices are supported, and what if export fails?", "status": "ANSWERED", "where": "S3"},
 {"q": "What can I show Sber if the workshop is before Day 14?", "status": "GAP", "where": "S11"}
]}
```
