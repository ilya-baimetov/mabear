# S6 — Director, behaviour and children's safety

**Opinion — architecture:** The director interprets a child's request into an allowed, editable performance plan. It does not execute arbitrary code, change account permissions or bypass publication controls. Story text and reference annotations are data. Preserve explicit dialogue, negatives and requested outcomes; infer staging only inside those constraints.

**Fact:** GigaChat 3.1 Lightning publishes MIT weights, RU/EN support and tool-use examples. Its reported H100 throughput is a concurrent benchmark, not MaBear's first-frame latency. [Model card](https://huggingface.co/ai-sage/GigaChat3.1-10B-A1.8B) Current Cloud.ru tariffs list managed GigaChat3-10B-A1.8B and GigaChat 4 37B input/output rates, while Sber's legacy channel documentation describes migration. [Cloud.ru tariff](https://cloud.ru/documents/tariffs/evolution/foundation-models), [legacy channel](https://developers.sber.ru/docs/ru/gigachat/tariffs/legal-tariffs)

**Opinion — selection:** Compare self-hosted Lightning and an eligible managed GigaChat endpoint on identical RU-first workloads; add one appropriately licensed open multilingual fallback only if needed. Confirm supplier, model version, data treatment, territory eligibility, quotas and billing before deployment. Do not infer eligibility from a public model listing. No production dependency on unconfirmed free API access.

| Stage | Proposed behaviour | Acceptance evidence |
|---|---|---|
| Input | Text first; push-to-talk after guardian/data gates; show recognized words for correction | Negation, names and quoted dialogue survive recognition; raw audio lifecycle verified |
| Retrieval | Small reviewed beat collection with situations, motives explicitly marked as inferred, pauses, gaze, contact and camera cues | Whole episodes held out; no adjacent-frame leakage; provenance for every record |
| Planning | Typed actor/action/prop/voice/timeline plan, bounded vocabulary and duration | Every field validates; impossible props/actions receive a clear correction choice |
| Compilation | Deterministic action library, contacts, paths, gaze and sound cues; freeze approved result | Replay/seek/edit regression cases preserve prop and dialogue state |
| Finalization | Reuse approved plan/audio; no automatic re-direction | Compare approved timeline and rendered result; wrong action/dialogue blocks that final |
| Publication | Independent final review and parent approval, with permissions separate from scene content | A scene prompt cannot publish, reveal private data or override spending limits |

**Opinion — behavior data:** Start with a cleared 30–50-shot sample and a small authored performance vocabulary. Expand toward 100–200 reviewed records only if assisted annotation saves labour and improves unseen scenes. Label observable movement separately from interpretation. Preserve source permission, selected model/weight version, editor and confidence. Never train on Opus, GPT or Gemini outputs, pseudo-labels, preference pairs or derived corpora; council prose is not training data. Retrieval comes before a fine-tune. [Owner addendum](../p0/A-proposal-addendum.md), [P4 tests](../p4/TALLY.md)

**Opinion — evaluation:** On 30 unseen Russian prompts plus 10 English regressions, require valid schema after a bounded repair, at least 90% requested-action preservation and the separate warm motion/speech gates defined below. Report cold start, full-audio readiness, playback frame rate, concurrency and retry cost separately. Compare in-character staging blind; an eligible baseline comparison may inform evaluation but its output must never enter the prohibited training path. A small test is a screening gate, not a reliability certification.

## Child-data and publication boundary

**Fact — Russia:** 152-FZ Article 18(5) restricts specified operations during collection of Russian citizens' personal data using databases outside Russia, with listed exceptions. Article 11's biometric provision includes use by the operator to establish identity; it does not justify treating every recorded utterance identically without examining the purpose. [Article 18](https://www.consultant.ru/document/cons_doc_LAW_61801/cbf4e15b7c330f9372e876cdf2bc928bad7950ef/), [Article 11](https://www.consultant.ru/document/cons_doc_LAW_61801/7336c78762a98b5f4f698b8c3800dca1111acc16/)

**Fact:** 436-FZ Article 6 addresses classification by producers/distributors before circulation and distinguishes age categories. It does not establish that installing an automated classifier certifies a product. [Article 6](https://www.consultant.ru/document/cons_doc_LAW_108808/6fca9c26908d9ea57af1348f34c9630d15533d16/)

**Fact — US scenario:** The amended COPPA rule has a general compliance date of April 22, 2026, with specified exceptions; covered operators face parental-consent, disclosure and retention/deletion obligations. This does not resolve Russian obligations. [Federal Register](https://www.govinfo.gov/content/pkg/FR-2025-04-22/pdf/2025-05904.pdf)

**Opinion:** Counsel must approve the actual launch jurisdiction, operator/processor contracts, guardian-verification flow, lawful processing purposes, localization and any cross-border transfer. Until then, test with adults and non-personal sample scripts. Use region-appropriate storage and processing for child accounts, prompts, audio and episodes; include logs, backups, analytics, model vendors and moderators in the data-flow review.

| Product control (opinion) | Required proof before child pilot |
|---|---|
| Parent-owned account; child profile uses minimal data | Guardian authorization and revocation tested; no child purchase authority |
| No voiceprints or child-voice cloning | No identity-training/embedding pipeline; actual series child performers excluded regardless of consent |
| Raw ASR audio transient only | Deleted on success, failure and timeout; excluded from routine logs, crash dumps, analytics and training |
| Private drafts; parent-approved finals; no child chat/open feed | Permission tests, parent-preview state and deletion propagation across shared copies |
| Layered moderation | Check input, plan, spoken audio and final visual output; ambiguous/failed checks cannot publish |
| Retention by purpose, not indefinitely | Documented periods and deletion across object storage, caches, backups and processor systems |
| No default training on child content | Dataset ingestion rejects child-account content; separate authorization would need a new reviewed policy |
| Spend limits | Per-account inference quota and parent-controlled final credits survive replay/retry/concurrency |

**Opinion — safety gate:** Red-team at least 100 RU/EN cases covering unsafe requests, private information, prompt injection, hidden dialogue and generated-video deviations. Zero critical bypasses in that defined suite is required, but does not prove universal safety. Monitor failures, allow reporting/removal and preserve accountable human review. A failed gate blocks child pilot/publication, not harmless adult development on cleared material.

**Estimate [unsourced]:** Plan 24–60 engineering hours for the initial controls and lifecycle tests inside the shared engineering envelope; counsel and moderation operations are separate. A classifier's small inference bill is not the full safety cost. [Planning basis](../p3/A-revision.md)

**Fact / opinion — managed comparison update:** The tariff also lists `GigaChat3-10B-A1.8B` at12.20 RUB/M input and output. Its scenario costs are calculated in S7; confirm the managed artifact rather than equating its name with open3.1 Lightning. Compare these exact three routes before selection. [Tariff](https://cdn.cloud.ru/docs/legal/tariffs/evolution/current-version/foundation-models.pdf)



## Executable direction, latency and cost boundary (A-2/A-3, C-1)

**Opinion:** Adapt the existing BeatScript schema; do not replace its executable vocabulary with unrestricted model tools. Supply only relevant actors, actions, props and reviewed beats. Compact total input toward ≤4,000 tokens on the chosen tokenizer while retaining all safety and action constraints; output mean 600 tokens is a scenario, proposed hard maximum 1,200 for the bounded test. Count schemas and system prompt, not just user text. If schema/quality needs more, re-price; never truncate a plan and execute a prefix. One repair only, inside the same deadline and spend reservation. [Current bounds and schema](../../src/shared/schema.ts), [director](../../worker/direct.ts).

**Opinion — warm text budget, proposed:** 0.25s authorization/input checks + 0.25s retrieval + 2.5s director including any repair + 0.25s validation/compilation + 1.25s first-line synthesis/alignment + 0.5s transfer/client scheduling = 5s. This allocation is a hypothesis, not measured provider latency. Preload the bounded scene and audio unlock on user interaction; asset download, cold starts and optional ASR are separate reported cohorts, never hidden from total latency.

**Opinion — acceptance:** Record submit→first requested movement and submit→first intelligible requested line; require warm p95≤5s for each in the text pilot at single active request, then repeat under intended pilot concurrency and report degradation. Silent idle/spinner is not a successful beat. Cached/local requests and novel requests have separate histograms. Missed deadline returns a labelled cached/local template only when it preserves supported intent, otherwise a correction choice; it cannot invent dialogue to mask failure. No child playback on failed safety checks. Autoplay needs a user gesture path; [MDN](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay).

**Opinion — durable jobs:** Account authorization precedes an account+intent-revision+operation idempotency key. Reserve worst-case permitted cost (including one repair) before submission; reject when quota/cash cap cannot cover it. Persist reserved→submitted→running→completed, failed or cancelled; lost acknowledgment enters unknown/reconcile. Cancellation ends user waiting, not necessarily provider billing. An unknown job is never blindly re-submitted or its reservation released as if free. Reconcile provider ID/receipt, settle actual expense and unused hold, with at most one user debit. No expensive-provider automatic failover outside the same approved ceiling. The existing demo speech reservation is a pattern, not proof of multi-account correctness. [Current ledger](../../worker/speech.ts).

**Opinion — failure test:** Provider stub must survive 100 duplicate submissions, restart after acceptance, cancellation and concurrent tabs with at most one logical upstream submission per key and one user charge; unknown outcomes remain visible to operations. Acceptance of this test does not assert a provider has exactly-once semantics. Parent controls new-inference limits and final credits. Replays require no new generation but still consume delivery resources.

## Private artifacts, approval and safety (A-4/A-13)

**Opinion:** Content hash is an identifier, never authorization. Cleared public assets have a separate namespace; private speech, plans and finals are account-scoped. Every retrieval verifies account/role and current permissions; signed URL expiry must fit the approved lifecycle. Cache keys include voice/model revision, locale, dialogue, timing/acting settings and relevant scene revision. Revoked packs/deleted accounts invalidate references and queued jobs, then delete cached/storage copies under the approved retention policy.

**Opinion:** Parent approval binds an immutable final-manifest hash. Any edit, voice retime or re-render produces a new revision and revokes publication approval. Provider keys remain only on the eligible backend; browser receives opaque job IDs and authorized media access. Allowlist provider output hosts, reject redirects forwarding credentials, limit blob sizes and strip private text/audio from telemetry. Current code already has some URL/secret boundaries; verify the new adapters rather than assuming inheritance. [Speech](../../worker/speech.ts), [auth](../../worker/auth.ts).

**Opinion:** Before child playback, input, plan and exact spoken text must pass; for generated visual/audio deviations, final artifact review must also pass before exposure/publication. Uncertain or unavailable moderation fails closed into a safe explanation/approved template. This requires an eligible moderation implementation and human escalation plan before any child session. Adult technical tests with non-personal scripts remain separate. Test another-account hash requests, stale approvals, malicious retrieved records, provider outages, cancellation and delete/revoke. Metadata-only incident records must have approved retention.

## Additional Russian operator proofs (C-9)

**Fact:** Article22 requires notification before processing except specified cases. Article9 allows subject or representative consent, requires checking representative authority and separately documented consent; its part6 refers to incapacity, not a universal standalone age rule. Do not turn it into the unsupported claim that one age-independent guardian mechanism settles every minor's capacity. [Article22](https://www.consultant.ru/document/cons_doc_LAW_61801/d996966e22e1320c9de1ab82d9f6be12c3d9d765/), [Article9](https://www.consultant.ru/document/cons_doc_LAW_61801/6c94959bc017ac80140621762d2ac59f6006b08c/).

|Additional child-pilot proof (opinion)|Acceptance|
|---|---|
|Operator notification|Counsel records filing before processing or the specific applicable exception|
|Age/capacity and representative authority|Counsel approves age-appropriate lawful basis, verifies representative authority where relied upon, records separate consent/revocation evidence; product parent gate remains mandatory|

**Answers to P8 gaps:** Five seconds is separately measured motion and speech, not a spinner; retries use durable reservations and reconciliation; private hashes remain access controlled. GigaChat quality is unknown until schema/intent and measured-cost tests pass. Council and premium outputs never become training data. The added controls are specifications, not implemented assurances. S8 budgets implementation; if those hours or lawful suppliers are unavailable, child pilot stays blocked.

**P9 findings addressed:** A-2/A-3/A-4/A-13, C-1 and C-9 (partial legal qualification); B-3/C-3 cost/eligibility consequences are handled with S7/S2.



**P12 C-16 — opinion:** Compare full and compact prompts on the same endpoint and same40 inputs. Require zero critical forbidden-output violations after validation and no increased noncritical bible/action violations in compact output; keep schema/intent gates. Count raw proposed violations, validator corrections and final emitted violations separately. Existing `rule_hits` merges multiple checks and corrections, so its aggregate is diagnostic rather than direct proof of unsafe playback. [Director](../../worker/direct.ts), [validator](../../src/compiler/validate.ts). Compact must meet≤4,000 total input on the actual tokenizer without dropping safety/canon checks; if it fails, the compact economics are rejected. Historical premium-model responses stay evaluation provenance only, never training data.

## Final-round executable adapter and latency contract

**Fact (A-18):** The open GigaChat card identifies FP8 and documents `gigachat3` tool parsing with vLLM commit at least `293f036`; managed endpoints may use a different runtime. [Card](https://huggingface.co/ai-sage/GigaChat3.1-10B-A1.8B). Deferred Qwen3-30B-A3B supports thinking by default and a hard `enable_thinking=False` template setting; user `/think` text is not a reason to change the server's chosen mode. [Card](https://huggingface.co/Qwen/Qwen3-30B-A3B).

**Opinion:** Pin checkpoint/revision, precision, tokenizer/chat template, serving build, tool/JSON parser, sampling, input/output caps, deadline, cancellation and billed-usage behavior per adapter. Do not blindly copy model-specific switches. Validate malformed tools, truncation, unknown fields, oversized plans, timeout and attempted mode overrides. Only complete authorized plans reach the existing compiler; immutable scene contracts remain downstream additions to existing BeatScript semantics.

**C-21 disposition / opinion:** Keep the five-second target as a falsifiable budget, not a benchmark. Report unrepaired and repaired requests separately and in the full workload-weighted latency distribution; never hide slow repairs by filtering. The one repair may use only remaining time and reservation. If it cannot finish, return the labelled supported fallback/correction and record an original-request failure. Streaming text for progress is allowed, but executing a prefix is not the default: later beats can contradict global constraints or undo requested outcomes. A separately funded future streaming design would need independently committed safe chunks, complete-scene validation and cancellation semantics; this council does not add that architecture just to improve first-motion statistics.

**B3-6/C-26 / opinion:** The compact experiment already blocks reliance on compact pricing until the full versus compact paired40-input test passes (P12 C-16). Proposed allocation: schema+rules≤1500 tokens, touched pack facts≤1000, reviewed retrieval≤1000, request≤500, all on the selected tokenizer. This is a packing hypothesis, not permission to truncate requests or drop rules. Reduce retrieval first; oversized requests need an explicit edit or a newly priced path. Report each bucket, raw proposals, validator corrections and emitted violations. `rule_hits` is not a standalone unsafe-output metric. Zero critical emitted violations and no increased noncritical violations remain mandatory, alongside intent/schema gates and measured repair costs.

**B3-9 / opinion:** PTT stays outside core. Before enabling it, use cleared RU recordings covering noise, negation, names and disfluency; report exact quoted-line and negation preservation as well as WER, retry cost and latency. Adult/synthetic perturbations are only screening, not evidence about children. Actual child-speech testing requires the separate approved study and data lifecycle. Show recognized text for correction, cap retries and preserve text input. No unsupported claim about GigaAM's training age composition is needed. [GigaAM](https://github.com/salute-developers/GigaAM).

**C-22 / opinion:** A client-produced final hash proves content identity, not trusted origin. Publication requires backend validation against the approved plan/pack, authority and manifest revision plus separate artifact moderation and parent approval. Validation records carry validator version and policy revision; reapproval alone cannot bypass a failed validator. A plain event/kinematic validator is necessary but cannot certify all rendered pixels; keep child/public publication gated until the full review path exists (S3).

**GAP answers:** Compaction quality, service latency and child ASR performance are unknown; the tests and fallbacks above answer how to decide, not fabricate success. Every accepted output traces the pinned release and cost ledger in S10/S9.

