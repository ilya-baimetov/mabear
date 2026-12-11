# S9 — Decision register and convergence audit

**Fact:** Statuses below preserve [the P4 tally](../p4/TALLY.md): two DECIDED, twelve BAKE-OFF (two also require human decisions), and two ILYA DECIDES. A bake-off is not an empirical result. No model pipeline, quoted production budget or child study was executed by this council.

**Opinion:** The recommended interim implementation and alternatives below make the tests actionable; they do not convert a vote into a capability guarantee. Confidence is A's subjective confidence in the plan, not probability of meeting a benchmark. All numeric gates are proposed acceptance thresholds. Remaining disagreements are preserved in the final column; P6 dissent must additionally appear verbatim.

| Area | Option backed by both non-authors | Status | Interim decision | Alternative | Justification/evidence | Confidence | Kill test / gate | Remaining dissent or uncertainty |
|---|---|---|---|---|---|---:|---|---|
| `product_scope` | C | BAKE-OFF + human | RU-first free budgeted Draft, paid Final; one editable scene before breadth | Immediate chat/world expansion | Tests sparse direction and economics together. [Evidence](../C-owner-constraints.md) | 86 | ≥90% intent, ≥70% final preference; child study only after consent | PTT timing and tier design still need product choice |
| `world_and_assets` | C | BAKE-OFF | Authored bounded set; optional authored splats only if better | Episode reconstruction; fully neural world | Interaction and camera coverage precede cosmetic breadth. [Evidence](../p3/A-revision.md) | 86 | Core≥30fps median/p95≤50ms; optional splats≥45fps, no seams and≥30% setup saving | A does not require splat work on critical path |
| `character_models_rigs` | A | BAKE-OFF | Bounded Masha head correction against existing face; expand after pass | Generated-first heroes; full rebuild | Existing performance exists; topology quality is the test. [Evidence](../../src/engine/characters/generated.ts) | 90 | ≥70% paired preference before Bear/body commission | Artist cost and perceptual gain unmeasured |
| `motion` | A | BAKE-OFF | 10–20 reviewed clips; ten-shot extraction versus authoring test | Broad tracker harvest; generic unmodified motion | Accepted seconds per labour hour matters more than clip count. [Evidence](../p3/A-revision.md) | 86 | ≥25% labour saved at equal quality; use S4 planted-foot drift metric; <5% of labelled planted intervals | No blanket private/research exception; C larger library remains gated |
| `behavior_direction_llm` | C | BAKE-OFF | Managed GigaChat3-10B tariff candidate, managed37B and open3.1 Lightning; reviewed retrieval | Fixed self-hosting; legacy API tariff; automatic large teacher | Russian primary, latency and utilization decide serving path. [Evidence](../p4/A-current-api-price.md) | 75 | 30RU+10EN: valid schema, intent/rule gates; separate S6 motion/speech p95≤5s targets; metered budget | A rejects selecting self-hosting from vendor throughput alone |
| `rendering_realtime_vs_video_gen` | A | BAKE-OFF | Engine authoritative; deterministic Final then optional neural test | Direct video product; mandatory Magic | Approved actions, audio and prop state must survive finishing. [Evidence](https://arxiv.org/abs/2608.06009) | 86 | 18/20 fully correct; ≥70% visual preference; ≤$1/accepted neural minute target | Neural cost/quality unmeasured; no geometry-lock guarantee |
| `voice_tts_cloning` | B | BAKE-OFF | Intelligible RU draft; designed voice or adult performer; Bear cue bank | Actual child cloning; mandatory babble | Comprehension and acting are separate from identity imitation. [Evidence](https://github.com/QwenLM/Qwen3-TTS) | 85 | 20 RU+10 EN lines, ≥4/5 native delivery, unchanged words, measured capacity | C new-child-performer option not adopted as default; no actual series child cloning |
| `lip_sync` | A | BAKE-OFF | Actual-audio visemes first; learned solver only if better | Uniform text timing; browser Audio2Face assumption | Fix known timing defect before adding inference. [Evidence](../../src/compiler/dialogue.ts) | 91 | p95 selected closure error ≤100ms; learned route ≥0.5/5 better | Learned solver is optional, not a committed dependency |
| `sfx_ambience` | A | DECIDED A | Licensed/recorded reactions, contact foley and ambience | Harvested show stems | Known events supply synchronization and editable timing. [Evidence](../../src/compiler/audioCues.ts) | 89 | No duplicate/desynchronized cues in seek/speed regression set | Zero measured failures is acceptance scope, not universal zero latency |
| `music` | B | DECIDED B | Original licensed mood stems and timed accents; duck for intelligibility | Show theme sampling/recreation; flat loop only | Reusable scoring follows action and protects dialogue clarity. [Evidence](../../src/engine/audio/music.ts) | 84 | Blind preference improves without intelligibility loss | Proposed starting music-bus attenuation about12dB; intelligibility governs |
| `footage_data_extraction` | A | BAKE-OFF | Cleared 30–50-shot sample before up to200 reviewed records | Immediate 20–100-episode ingestion | Rights, label yield and cleanup determine value. [Evidence](../p3/A-revision.md) | 90 | All provenance cleared; <50% full rewrites and ≥25% labour savings | Private/internal is not permission; no Opus/GPT/Gemini-derived training |
| `training_finetuning` | A | BAKE-OFF | Retrieval first; cleared adaptation only for observed failure | Automatic large teacher/style LoRA | Training must beat a cheaper held-out baseline. [Evidence](../p0/A-proposal-addendum.md) | 93 | ≥10pp held-out improvement at unchanged correctness/affordable cost | C retains adaptation/style ambitions but its own kill test requires beating retrieval; not full convergence |
| `hosting_serving_cost` | none | BAKE-OFF | Re-price full prompt; compact ≤4k input only if quality holds; meter retries/capacity; cap inference | Unlimited paid inference; free API as base case | Subscription viability depends on total accepted-output economics. [Evidence](../p4/A-current-api-price.md) | 65 | Typical≤$0.55 ($0.35 stretch), heavy≤$1.50 with allowances; positive full margin | Draft-cost target unproven pending exact tokenizer/prompt size; current ~21k-token proxy breaks gate; fixed costs extra |
| `kids_safety_compliance` | none | ILYA DECIDES | Adult tests first; counsel-scoped child processing and parent-only sharing | Open child feed/chat; classifier-only assurance | Jurisdiction and data lifecycle are product prerequisites. [Evidence](../p5/S6-A.md) | 85 | No critical suite bypass; approved consent/retention/processor map | Owner/counsel decision cannot be substituted by model votes |
| `ip_licensing` | A | ILYA DECIDES | Asset/use/territory rights matrix and eligibility review; cleared pack fallback | Private/NDA assumed safe; court winner assumed all-rights owner | Characters, footage, audio, music and models have distinct permissions. [Evidence](../p4/A-legal-precision.md) | 88 | Written clearance for each intended use; otherwise stop that path | Court outcomes and permissions unresolved; counsel, not council, decides |
| `roadmap_first_90_days` | none | BAKE-OFF + human | Dec14,2026–Mar13,2027 staged plan, day30/60/90 stops | Unbounded fidelity promise; 16-week scope | Bound spending and learn before public launch. [Evidence](../p3/A-revision.md) | 78 | Day30 performance, day60 quality/capacity, day90 rights/safety/economics | Dates cover90 inclusive days; 13 full weeks would be91 |

## Raw audit and limits

**Fact:** Mechanical totals are A: 2 wrong/24 audited (8.33%; 21 verified,1 unverifiable), B:7/30 (23.33%;14 verified,9 unverifiable), C:6/30 (20%;22 verified,2 unverifiable). A won SRI by two votes, so no error-rate tie-break was needed. [Reconciliation](../p4/A-audit-reconciliation.md), [tally](../p4/TALLY.md)

**Opinion:** Do not market these as model accuracy. Samples differ, overlap and contain compound claims. B's audits of A include omissions reframed as false claims; C disputes its LTX benchmark/licence compound verdict. GPL does not automatically prohibit every proprietary hosted service, and Russian biometric classification requires examining operator purpose. Preserve the original verdicts and these qualifications together. [A P3](../p3/A-revision.md), [C P3](../p3/C-revision.md), [statutory/licence note](../p4/A-legal-precision.md)

## Every tally convergence flag addressed

| Flagged area(s) | Why positions moved (fact from revisions) | Interpretation (opinion) |
|---|---|---|
| product_scope | Owner relayed low subscription price, free drafts/paid finals and RU priority; B withdrew live chat | Mandated product constraints explain convergence; PTT timing and tier efficacy remain tests |
| behavior_direction_llm | Russian director requirement and prohibited teacher-output training; API migration verified | Shared candidate is not a selected deployment; managed versus self-hosted remains open |
| voice_tts_cloning | Protocol excludes actual child voices; licence audit and pre-reader concerns remove defaults | Shared ban, different delivery options; native listening still required |
| footage_data_extraction | Teacher-output restrictions, held-out evaluation and cleanup/IP concerns | Partial convergence only: small pilot versus whole-episode scale and private-use assumptions differ |
| music | B withdrew direct show-score harvesting; all retain original cue timing | Reasoned convergence on source permissions; efficacy still evaluated |
| training_finetuning | Owner ban and contractual concerns; retrieval baseline adopted | Partial convergence: C still proposes teacher/style adaptation earlier; no training is authorized by agreement |
| motion | NC/territory/dependency audit and stylized-anatomy uncertainty | A/C already favored curated work; not three independent positions suddenly identical |
| rendering_realtime_vs_video_gen | B withdrew guarantee; Lucy removal and LTX terms affect candidates | Engine-first was shared in P0; changed candidates are not new proof of hybrid superiority |
| world_and_assets | Rights/parallax concerns moved B from episode splats toward authored assets | Authored splats versus meshes remain a bake-off, not full convergence |
| sfx_ambience | Stock Demucs limitation and recording rights undermine B harvesting | A/C already favored event cues; source correction explains B's change |
| hosting_serving_cost | Owner cost constraints fill A/B omissions; C GPU-tail issue recognized | Filling silence is not reversal; no achieved economic consensus |
| kids_safety_compliance | Peer critiques expose omissions and community/data risks | Mandatory product governance does not establish legal compliance |
| ip_licensing | Dispute reporting and eligibility review expand thin/absent plans | Clear uncertainty remains; no council assignment determines title |
| roadmap_first_90_days | Explicit90-day request, budget gaps and staged trial argument | Revised plans still differ in scope/staffing; budget is owner decision |

**Fact:** No `changed:true` row has an empty reason. C's two `changed:false` empty reasons are schema-valid. C disclosed a duplicate-session P1 overwrite and late P0 erratum; the original pre-erratum position must remain the originality baseline. A/B's owner-requested addenda are later revisions, not retroactive P0. [C disclosures](../p2/C-critique.md), [A addendum](../p0/A-proposal-addendum.md), [B addendum](../p0/B-proposal-addendum.md)

**Opinion:** The tally's broad semantic flags are prompts for scrutiny, not proof of sycophancy. Most convergence has named external constraints or corrective evidence; differing tests and the documented minority positions prevent false unanimity.



## Preregistered acceptance rules (A-8; C-8/C-11)

**Opinion:** Every metric is a screening gate, not proof of population reliability. Before outputs are reviewed, freeze input IDs, asset/model versions, rejection rules and raters; keep development clips and whole source episodes separate from evaluation. Human-derived ground truth is allowed; no prohibited model outputs enter training.

|Test|Fixed unit, denominator and acceptance|
|---|---|
|Visual/face/Final preference|20 distinct unseen scenes × 3 independent adult raters; randomize sides, ties are not wins; ≥14/20 scenes receive majority preference; any critical changed action/dialogue blocks that final. Report RU/EN subsets and all votes|
|Director|30 RU + 10 EN unseen inputs, all executed plans schema-valid after at most one repair; ≥27/30 RU intent preservation; EN regression reported separately (proposed ≥9/10), failed/time-out inputs remain denominator|
|Breadth|50 new kid-style RU requests, authored independently of demo scene; ≥35/50 acceptable without new clips, unchanged requested dialogue/actions and no critical defect. Report supported/unsupported/out-of-scope requests rather than silently filtering|
|Latency/cost|Separate novel/cached, cold/warm and concurrency cohorts; full-prompt tokens and all retries; motion and intelligible speech p95 distinct (S6); no unmeasured compact-cost forecast|
|Mouth timing|Manual reference closure events in 20 RU lines; p95 absolute timing error≤100ms, event count and missed events reported; missing closures count as failures|
|Motion extraction|Ten matched shots, same rig/quality rubric, accepted seconds and human cleanup hours; ≥25% labor reduction; S4 drift metric applied to every labelled planted interval|

**Opinion:** Three ratings of each scene are not 60 independent scenes. Report raw counts and variation; no significance or child-retention claim. RU is the primary acceptance cohort; EN remains a separately reported regression. Parent-proxy engagement is descriptive until actual child research is cleared.

**B-8 disposition:** Accept motion metric synchronization and clean IP vote column. Retain fallback evaluation conditional on failures; v1 S6/S11 did not name Qwen3-30B-A3B, so its omission was not the claimed cross-section contradiction. A fourth model adds deployment scope; pin it only if the initial eligible routes fail and a bounded comparison is justified. [v1](../FINAL/ROADMAP-REPORT.md), [tally](../p4/TALLY.md).

**P9 findings addressed:** A-8, B-8 PARTIAL, C-11, plus C-1/C-8 and cross-section cost/rights consequences. Decision statuses remain those voted; revised gates do not certify success.

**P10 synthesis qualification:** B/C now nominate Qwen3-30B-A3B as a specific possible non-Sber candidate; its [card](https://huggingface.co/Qwen/Qwen3-30B-A3B) lists Apache-2.0. Accept it as a deferred candidate only, not the alleged v1 consistency fix or a proven eligible/cheap replacement. Core comparisons stay bounded.



**P12 gate reconciliation (C-12/C-16):** ≥14/20 is an improvement-preference screen, not a series-likeness claim. S4's cleared-reference test governs likeness, with scene-level rather than pooled-rater inference. S6's long/compact independent rule-violation comparison is mandatory for accepting the compact cost case.

## Final-round accounting and evidence rules

**A-19 / opinion:** Meter attempts separately from outputs. Each job records attempted duration, accepted playable duration and published duration; count unique artifact/revision IDs, not repeat watches or cache hits as newly generated seconds. Report (a) direction cost per attempt, (b) total creation expense per accepted playable minute, (c) incremental Final expense per accepted Final minute, and (d) full session expense per published minute. The latter includes draft exploration, rejected/failed takes and repairs allocated to that session. Zero accepted or published seconds gives an undefined rate plus absolute expense, not zero cost. Provider charges survive user cancellation/refund; user credits are a separate ledger. Cohort-month totals reconcile to receipts and all active users, including users who create nothing accepted. Never compare an incremental-Final numerator with a full-session denominator.

**A-21 / opinion:** Cost acceptance includes measured peak concurrency, per-replica throughput/queue tails, required replicas and idle/availability cost. One GPU divided by user count is arithmetic only. Report novel/cached and repair cohorts without excluding failures; model and runtime must match the acceptance manifest. No hypothetical domestic price or achieved subscription margin is asserted.

**B3-8 disposition / fact and opinion:** Retain ≥14/20 scene-majority preference as a cheap product screen, not a significance claim or child-UX result. For independent binary scenes with null0.5, exact one-sided tails are 0.05766 for14/20 and0.02069 for15/20 (computed from sum of binomial coefficients divided by2^20); this hypothetical model is not established for our clustered human ratings. Raising the threshold does not by itself validate series likeness or pre-reader comprehension. S4's distinct cleared-reference likeness screen, correctness, costs and readiness gates still apply; expenditure is staged, not automatically authorized by a preference count. Report every scene vote and disagreement. A later confirmatory claim needs a separately designed sample and analysis before seeing outputs.

**A-14/A-15 / opinion:** Voice gate stratifies neutral/call/whisper and scores identity and acting independently; mouth-timing acceptance reports each style's closure tails and omissions rather than letting neutral lines dominate. Twenty predetermined face scenes are scripted independently of the director (C-25), so the face and director tests cannot conceal each other's failures. S8 combines overlapping probes within the existing work plan; unperformed spikes remain unknowns.

**Round3 owned findings:** A-19 ACCEPT; B3-8 PARTIAL (explicit distinction retained, automatic significance-driven threshold change rejected); A-18/A-20 and C-26/C-27 integration consequences. All original16 status keys remain unchanged; no experiment has converted a BAKE-OFF into DECIDED.

