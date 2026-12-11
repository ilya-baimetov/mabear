# S6 — Director, behaviour and children's safety

**Opinion — architecture:** The director interprets a child's request into an allowed, editable performance plan. It does not execute arbitrary code, change account permissions or bypass publication controls. Story text and reference annotations are data. Preserve explicit dialogue, negatives and requested outcomes; infer staging only inside those constraints.

**Fact:** GigaChat 3.1 Lightning publishes MIT weights, RU/EN support and tool-use examples. Its reported H100 throughput is a concurrent benchmark, not MaBear's first-frame latency. [Model card](https://huggingface.co/ai-sage/GigaChat3.1-10B-A1.8B) Current Cloud.ru tariffs list managed GigaChat 4 37B input/output rates, while Sber's legacy channel documentation describes migration. [Cloud.ru tariff](https://cloud.ru/documents/tariffs/evolution/foundation-models), [legacy channel](https://developers.sber.ru/docs/ru/gigachat/tariffs/legal-tariffs)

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

**Opinion — evaluation:** On 30 unseen Russian prompts plus 10 English regressions, require valid schema after a bounded repair, at least 90% requested-action preservation and target warm p95 ≤5 seconds to first playable beat. Report cold start, full-audio readiness, playback frame rate, concurrency and retry cost separately. Compare in-character staging blind; an eligible baseline comparison may inform evaluation but its output must never enter the prohibited training path. A small test is a screening gate, not a reliability certification.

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
