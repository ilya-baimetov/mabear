# MaBear council — roadmap and report, v1

**Report date:** December11,2026. **SRI:** A, elected2–1. **Status:** council synthesis for adversarial review; no product deployment, model benchmark or child study performed. Original submissions, ballots and reviews remain unchanged in `council/`.

**Reading key:** facts cite sources; estimates state assumptions; recommendations and acceptance gates are opinions. Owner constraints override candidate preferences. Prices/licences must be refreshed before procurement. This report is not a chain-of-title or compliance determination.

# S1 — Executive summary and thesis

**Opinion — recommendation:** Build a Russian-first scene director on the existing editable 3D engine. Improve the performances children see and hear: Masha's facial expression, character-specific movement, delivery, gaze, reaction timing and synchronized sound. Use episode footage as a rights-cleared reference and evaluation collection; do not presume it recovers production rigs or grants training permission. This is the strongest next prototype bet, not a promise of series-level fidelity.

**Owner requirements:** Russian primary, English second; GigaChat or an economical open-weight director for Russia; free real-time drafts and noticeably better finals on a $2–5/month product with allowances/credits; only finals may enter the community library. No training on Opus/GPT/Gemini outputs, including derived labels. Actual series child performers must never be cloned. [Constraints](../C-owner-constraints.md), [A addendum](../p0/A-proposal-addendum.md), [protocol](../PROTOCOL.md)

| Order | Build (opinion) | Evidence of success: proposed gate |
|---|---|---|
| 1 | One house-entrance scene with existing assets as control; meters and rights/data boundaries | Baseline recorded; each input/model/asset has a permitted-use record |
| 2 | Bounded Masha face commission, actual-audio mouth timing, expressive RU voice and reviewed acting clips | At least 70% paired adult preference for the improved face/performance; native RU delivery at least 4/5 |
| 3 | GigaChat/open director plus reviewed comedy-beat retrieval; text and consent-gated push-to-talk | 30 unseen RU prompts plus 10 EN regressions: all plans schema-valid, at least 90% requested-action preservation; warm p95 first playable beat target ≤5 seconds |
| 4 | Free budgeted Draft and deterministic Final sharing the same approved timeline | Final visibly preferred without changing action/dialogue/state; all new inference and retries metered |
| 5 | Optional neural finishing and closed-pilot readiness | Neural clips pass at least 18/20 correctness cases and visual preference/cost gates; launch also requires rights and child-data approval |

**Fact — current baseline:** The repository already enables generated character performance; it is not a blank procedural prototype. Two concrete gaps remain visible in source: uniformly distributed text-derived visemes and a fixed happy TTS emotion. [Asset loader](../../src/engine/assets.ts), [visemes](../../src/compiler/dialogue.ts), [speech request](../../src/shared/speech.ts)

**Opinion — rendering:** Keep world state and approved direction in the engine. Store a versioned timeline with pinned assets/compiler/engine and recorded audio. A final upgrades presentation; it must not invent new direction. Neural finishing is a bake-off, not a dependency. Geometry-conditioned generation is not a guarantee of correct limbs, contacts or continuity. [Wan technical description](https://arxiv.org/html/2509.14055v1)

**Estimate — spending:** A staged 90-day planning envelope is **$7,000–37,000 cash**, excluding rights fees, taxes and founder engineering. Basis: 120–240 artist hours, 16–40 sound/performer hours, 8–20 counsel hours, and $200–900 on-demand/batched experiments and pilot infrastructure (not three months of an always-on GPU), at explicitly assumed rates; none is a vendor quote. Founder engineering is an additional 320–480-hour workload. Stop after the bounded trials if they fail. [Assumptions](../p3/A-revision.md)

**Opinion — initial tranche:** Proposed pre-Day30 ceiling $5,000, including up to $300 compute and the Day14 counsel gate; quotes and scope must fit before commitment. It is not a guarantee that the full head commission fits.

**Estimate — economics:** Initial variable-AI targets are $0.001/new draft minute and $0.01–0.05/ordinary final minute, not achieved prices or full service costs. Typical 100 draft + 4 final minutes implies $0.14–0.30 before fixed capacity, moderation, storage, support, payments and licensing. Heavy 400+15 implies $0.55–1.15. These estimates require metering and free-inference/paid-final limits; “free drafts” cannot mean unlimited paid inference. An alternative, unmeasured self-hosted Qwen3-TTS scenario budgets $0.002–0.01/final minute; S7 separates capacity accounting and all three usage levels. [A assumptions](../p0/A-proposal-addendum.md)

**Opinion:** Compare an eligible managed GigaChat route with self-hosting before reserving a GPU. Current Cloud.ru pricing provides a real alternative; possible free Sber access remains upside only. [Current tariff evidence](../p4/A-current-api-price.md)

**Opinion — outcome by March 13, 2027:** A defensible fidelity/cost decision and, only if all gates pass, closed-pilot readiness. Public child launch, full episodes, companion memory and games are later decisions. The council elected **A as SRI**; **B** reviews adversarially and **C** edits the report. Technical execution and native listening assignments remain conditional on actual work evidence. [Tally](../p4/TALLY.md)

**Fact / estimate:** Cloud.ru lists `GigaChat3-10B-A1.8B` at 12.20 RUB/million input and output tokens: approximately $0.00038 per assumed 2,000-input/600-output paragraph at the December11 CBR rate. Its equivalence to self-hosted GigaChat **3.1** Lightning is unconfirmed; benchmark the exact managed endpoint. [Tariff](https://cdn.cloud.ru/docs/legal/tariffs/evolution/current-version/foundation-models.pdf), [dated FX](https://www.cbr.ru/currency_base/daily/?UniDbQuery.Posted=True&UniDbQuery.To=11.12.2026)


# S2 — Rights, IP and distribution path

**Fact:** May reporting attributes a character-rights claim to the Animaccord-owned company; August reporting describes a 2010 licence expiring in2025 and an October19 hearing. AWN reported Kuzovkov's return to creative control; November reporting describes an accepted counterclaim. These are reports/party assertions, not a final title determination; the latest case disposition has not been independently confirmed here. [RBC](https://amp.rbc.ru/rbcnews/technology_and_media/13/05/2026/6a04244a9a794749efd513a1), [Kommersant](https://www.kommersant.ru/doc/8921424), [AWN](https://awn.com/news/oleg-kuzovkov-regains-masha-and-bear-control-now-pre-production-feature), [Mel](https://mel.fm/novosti/6791250-avtor-mashi-i-medvedya-vstupil-v-borbu-za-svoikh-geroyev-i-podal-vstrechny-isk-k-studii)

**Fact:** Sberbank was added to OFAC's SDN list in2022. Public catalogue listings and a historical repository reference to an Animaccord contract do not establish this project's current permissions. [OFAC](https://ofac.treasury.gov/recent-actions/20220406), [repository conventions](../../CLAUDE.md)

| Required right | Potential grantor, to verify (opinion) | Required evidence |
|---|---|---|
| Characters and interactive adaptation | Relevant title holders; rights contested | Chain of title, intended interactive uses, territories and term |
| Footage, rigs, scripts and derivatives | Producing studio and other relevant rights holders | Asset-specific analysis/training/adaptation/distribution permission |
| Voice and recordings | Performer plus recording/phonogram rights holder | Performance, synthetic-use and recording permissions, scope and revocation terms |
| Music | Relevant composers/publishers/recording owners | Composition and recording licences for intended use |
| Other franchise/original pack | Its actual rights holders/contributors | Equivalent contracts; original IP does not automatically clear model/data inputs |

**Opinion:** Build an IP-agnostic character-pack boundary. Continue a private Masha pack only for uses counsel has cleared; NDA/private status alone is insufficient. If clearance fails, stop that pack and use cleared original or licensed IP. A Soyuzmultfilm pilot proves a pipeline, not Masha fidelity. A court victory or settlement does not itself grant every asset, audio and territory permission this service needs.

**Product rules:** Never clone actual series child performers. No episode audio trains a voice model. Do not ship episode pixels, extracted stems or episode-trained weights without explicit clearance for the proposed use. No training on Opus/GPT/Gemini outputs, pseudo-labels or derived datasets. A future explicitly licensed studio-asset workflow remains possible. No copying of the series score. [Owner constraints](../C-owner-constraints.md), [protocol](../PROTOCOL.md)

**Fact / opinion:** Code, weights, datasets and dependencies require separate pinned entries in the licence register. GVHMR research restrictions, HY-Motion territory/training/MAU clauses, Fish S2-Pro research terms and LTX revenue conditions are not interchangeable. LTX enterprise use may be available under a paid licence; GPL is not a blanket prohibition on every hosted service. [GVHMR](https://raw.githubusercontent.com/zju3dv/GVHMR/main/LICENSE), [HY-Motion](https://raw.githubusercontent.com/Tencent-Hunyuan/HY-Motion-1.0/master/License.txt), [Fish S2-Pro](https://huggingface.co/fishaudio/s2-pro/blob/main/LICENSE.md), [LTX](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2), [GPL text](https://raw.githubusercontent.com/Plachtaa/seed-vc/main/LICENSE)

**Opinion:** Counsel must review actual operator, users, vendor chain, sanctions, data flows and contracts. Russian localization and child-data provisions are detailed in S6; a Russian provider is not automatic legal clearance. The Day14 deliverable is a scoped written rights/eligibility decision, not a promised licence or court outcome. No child release or uncleared training proceeds merely because the technical trial passes.


# S3 — Architecture and rendering

**Opinion:** Preserve the existing browser engine and editable scene state; use a structured director and reusable performances. Neural finishing remains an optional experiment. A versioned pack separates rigs, clips, voice recipes, behaviour and permissions from the runtime. [Current architecture](../../README.md)

```mermaid
flowchart LR
    I[RU text or consent-gated voice input] --> G[Input and permission checks]
    G --> D[Eligible managed GigaChat or open director]
    R[Cleared reviewed beats and character bible] --> D
    D --> V[Schema and continuity validation]
    V --> T[Versioned approved timeline]
    T --> P[Local interactive draft]
    P --> A[Approve story and dialogue]
    A --> F[Deterministic final]
    A --> N[Optional conditioned-video experiment]
    F --> Q[Final checks and parent approval]
    N --> Q
    Q --> L[Pinned scene and audio or reviewed video]
```

| Route | Benefit (opinion) | Limitation / test |
|---|---|---|
| Browser Draft | Immediate replay/editing without new render-server inference | Device frame rate and first-scene loading require measurement |
| Deterministic Final | Better face, voice, lighting and sampling on approved direction | Offline mobile render/export time, memory and thermal limits unmeasured |
| Neural Final | Potential surface/lighting improvement | Can change identity, action and contacts; accepted-minute cost includes rejects |
| Direct text-to-video | Useful comparison for individual shots | Does not supply the persistent editable state required here |

**Opinion:** New narrative requests call the director. Replays, scrubs, camera-only/local-parameter changes and identical cached plans do not; arbitrary remixes are not free. Freeze approved intent, timeline and dialogue before finalization. If a final speech take changes duration, retime mouth and compatible gestures without silently changing requested actions, then preview timing before purchase/publication.

**Fact:** Cloud.ru lists managed `GigaChat3-10B-A1.8B`; self-hosted GigaChat3.1 Lightning is a separately identified artifact. **Opinion:** the managed route is the first pilot cost candidate, contingent on endpoint/version and quality checks; compare it with managed37B and open Lightning. [Tariff](https://cdn.cloud.ru/docs/legal/tariffs/evolution/current-version/foundation-models.pdf), [open card](https://huggingface.co/ai-sage/GigaChat3.1-10B-A1.8B)

**Opinion:** Test Wan's documented driving-video/reference inputs. Do not promise RGB/depth/normal/pose controls without a working, documented integration. Kandinsky's published T2V/I2V/camera-control capabilities do not establish the proposed restyle pipeline; exclude it from the default restyle stack until verified. [Wan card](https://huggingface.co/Wan-AI/Wan2.2-Animate-2-14B), [Kandinsky](https://github.com/kandinskylab/kandinsky-5)

**Fact:** Lucy's fal endpoint announces removal on December27,2026. LTX enterprise usage requires examining its paid-licence conditions. EdenLive has a reported GPU throughput result and mixed component licences; neither establishes MaBear's cost/latency. [Lucy](https://fal.ai/models/decart/lucy-2-6/realtime), [LTX licence](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2), [EdenLive card](https://huggingface.co/VAST-AI/EdenLive)

**Opinion — gates:** Neural finishing must preserve all requested actions/dialogue/props in at least18/20 held-out clips, gain at least70% paired visual preference over the deterministic final, and fit a proposed $1/accepted-minute cap including retries. These are screening gates, not demonstrated capabilities.

**Opinion — replay:** Store timeline, asset hashes, pack/compiler/engine versions, seeds, explicit cue times and audio IDs. Browser replay still needs cross-device tests; version pinning alone does not prove identical physics everywhere. Store a reviewed neural final as video if its appearance is to be replayed; rendering its base timeline cannot recreate neural surfaces. Delivery/storage are separate costs from generation.

**Opinion — sets:** Use authored meshes/colliders for the bounded yard/house. An optional authored Spark backdrop may be compared with meshes, only after core work fits. Target ≥45fps on the chosen tablet, no seams and ≥30% setup-time saving. Reconstruction requires both source and model permissions; internal reference is not automatic clearance. [Spark](https://github.com/sparkjsdev/spark), [VGGT](https://github.com/facebookresearch/vggt)


# S4 — Characters, motion and footage data

**Fact:** Current source enables generated Masha and animal facial performance. Historical documents record topology limitations and historical foot-slip measurements; they are not a current device/acting benchmark. [Loader](../../src/engine/assets.ts), [generated runtime](../../src/engine/characters/generated.ts), [face notes](../../docs/masha-animation-v3/face.md), [historical STATUS](../../docs/STATUS.md)

**Opinion:** Commission a bounded Masha face/deformation trial before expanding to Bear/body work. Approximately20 controllable expressions is a proposed starting vocabulary, not a proven optimal count. Compare the same speech/emotions against the current rig; require ≥70% paired adult preference before more art spend. A 40–80-hour trial at assumed $40–100/h spans $1,600–8,000, so it may not fit the proposed first tranche without narrowing scope or a quote. [Planning assumptions](../p3/A-revision.md)

| Asset/data | Proposed extraction or authoring | What remains human work |
|---|---|---|
| Hero face/rig | Artist topology, blendshapes, eyes and skinning; automated aids optional | Likeness, deformation, topology and expression judgment |
| Signature movement |10–20 reviewed clips, defined entry/exit poses, gaze, contacts, anticipation and intensity | Style, contact cleanup, timing and transitions |
| Footage sample |30–50 cleared shots, open annotation tools and human correction | Permission, observations versus inferred motivation, usable labels |
| Reviewed behaviour collection | Expand toward100–200 records only after pilot yields value | Editorial correction and whole-episode holdouts |

**Fact:** MoCapAnything V2's repository describes a clean reimplementation and MIT code/released V2 weights; BRIA RMBG-1.4 and Truebones motion data follow separate terms. Do not transfer an original paper benchmark to this implementation without reproduction. [Repository](https://github.com/phongdaot/MocapAnything)

**Fact:** FlowHMR's model card restricts pretrained weights to noncommercial educational/research/nonprofit use while permitting commercial motion outputs, subject to third-party terms; this is not blanket commercial permission for its inference pipeline. GVHMR is research-restricted. HY-Motion has territory/output/training restrictions and an additional-license condition tied to MAU at the specified release date. [FlowHMR card](https://huggingface.co/fafsaf1/flowhmr-0.46B), [GVHMR](https://raw.githubusercontent.com/zju3dv/GVHMR/main/LICENSE), [HY licence](https://raw.githubusercontent.com/Tencent-Hunyuan/HY-Motion-1.0/master/License.txt)

**Opinion:** On ten matched shots, compare cleared extraction plus cleanup against manual authoring on the same rig. Require ≥25% labour saving at matched blinded contact/style quality; otherwise author directly. Proposed foot-slip metric: fraction of labelled planted-foot intervals with ground-relative drift over5% of foot length; target under5% of intervals, reporting count and raw drift. This definition and threshold are proposed, not measured performance.

**Opinion:** Character proportions, camera movement, occlusion and exaggerated motion make raw capture uncertain. Synthetic renders of an owned/cleared rig can supply controlled tests, but must improve held-out footage results before adapting a tracker. Do not equate model availability with usable cartoon capture accuracy.

**Opinion:** Shot detection and an appropriately licensed open VLM may assist annotation; pin exact code/weight/dependency versions. Pilot gate: complete provenance, less than50% full label rewrites and ≥25% labour saving versus human authoring. Never train on Opus/GPT/Gemini outputs. Retrieval precedes adaptation; permit a fine-tune only for repeated held-out failures and ≥10-percentage-point gain at unchanged correctness and affordable cost. [TransNetV2](https://github.com/soCzech/TransNetV2), [Qwen3-VL card](https://huggingface.co/Qwen/Qwen3-VL-8B-Instruct), [owner addendum](../p0/A-proposal-addendum.md)


# S5 — Voice, lip sync, SFX and music

**Fact:** The selected MiniMax speech path fixes emotion to happy; current visemes spread text-derived tokens over the line. The durable runtime allowance is10,000 characters, estimated at$1; the historical overall approved voice cap was$2. Neither figure is an invoice. [Speech](../../src/shared/speech.ts), [visemes](../../src/compiler/dialogue.ts), [allowance ledger](../../docs/voice-integration/README.md)

**Product rule:** Never clone actual series child performers or train speech on their episode audio. Adult-designed/consented performance is the default candidate. New child-performer work would require specialist contracts, guardian/minor-data and other applicable obligations; parental assent alone is not the whole clearance. All child studies wait for S6 gates. [Protocol](../PROTOCOL.md)

| Candidate | Evidence / limits | Proposed use |
|---|---|---|
| Qwen3-TTS | RU/EN and Apache licensing; published first-packet minimum as low as97ms is not MaBear end-to-end latency. [Repo](https://github.com/QwenLM/Qwen3-TTS) | Designed/consented voice candidate, metered on eligible infrastructure |
| Adult performer | Explicit performance/synthetic-use contract; $500–1,500 session allowance is unquoted [unsourced] | Native RU acting control and reusable vocal bank |
| MiniMax | Existing stock baseline; eligibility/terms must fit deployment. [API](https://fal.ai/models/fal-ai/minimax/speech-2.8-hd/api) | Eligible non-Russia control; no unreviewed Russia routing |
| GigaAM | Russian ASR, MIT code; compute is not free. [Repo](https://github.com/salute-developers/GigaAM) | Consent-gated voice input; exact runtime/cost to test |
| Audio2Face3D | NVIDIA Open Model weights and separate SDK terms; server/offline pipeline. [Card](https://huggingface.co/nvidia/Audio2Face-3D-v3.0) | Optional learned facial solver after aligned-viseme baseline |

**Fact / opinion:** Fish S2-Pro research terms, F5 official NC weights, Piper irina's unknown dataset licence and Seed-VC's GPL/distribution obligations require artifact-specific handling; exclude them from the simple default, not by claiming every GPL service is forbidden. [Fish](https://huggingface.co/fishaudio/s2-pro/blob/main/LICENSE.md), [F5](https://github.com/SWivid/F5-TTS), [Piper](https://huggingface.co/rhasspy/piper-voices/blob/v1.0.0/ru/ru_RU/irina/medium/MODEL_CARD), [Seed licence](https://raw.githubusercontent.com/Plachtaa/seed-vc/main/LICENSE)

**Opinion — voice trial:** Twenty Russian lines plus ten English regressions covering stress, emotional calling, pauses and negation; require ≥4/5 native pronunciation/acting and unchanged words. Measure warm/cold queueing, synthesis, complete-audio readiness, alignment and accepted-output cost. An intelligible draft is preferred for pre-readers; compare cached speech with babble only after adult checks and guardian/data approval. A proposed child screening gate is ≥75% completing a short scene; it is not a population retention forecast.

**Opinion — mouth timing:** Align mouth shapes to actual generated audio. Target p95 selected closure timing error ≤100ms and native review≥4/5. Use identical audio/rig to compare Audio2Face; adopt only for ≥0.5/5 added quality within capacity budget. A solver cannot repair unsuitable face topology.

**DECIDED A — SFX (opinion):** Record/license Bear reactions, prop foley and ambience; trigger them from animation contact times and physics events. Regression tests cover seeks, replay and speed changes without duplicate/misaligned cues. Stock Demucs does not yield isolated dialogue/music/SFX and does not clear recording rights. [Demucs](https://github.com/facebookresearch/demucs), [cue implementation](../../src/compiler/audioCues.ts)

**DECIDED B — music (opinion):** Original licensed stems and comic accents tied to beats; never lift the series score. Start with about12dB attenuation of the music bus during speech, adjusting gain and envelope by intelligibility tests. This is a proposed mix setting, not a guaranteed ratio to the voice. Streaming adaptive generation is deferred. [Current music](../../src/engine/audio/music.ts)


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

**Fact / opinion — managed comparison update:** The tariff also lists `GigaChat3-10B-A1.8B` at12.20 RUB/M input and output. At the stated token scenario it is about one-sixth of37B cost; confirm the managed artifact rather than equating its name with open3.1 Lightning. Compare these exact three routes before selection. [Tariff](https://cdn.cloud.ru/docs/legal/tariffs/evolution/current-version/foundation-models.pdf)


# S7 — Hosting and cost model

**Estimate:** Historical director measurements plus assumed3 paragraphs/450 spoken characters per minute imply about$0.106/min for the old premium-director/voice route. This is an illustrative calculation, not a measured deployed finished-minute invoice. [STATUS](../../docs/STATUS.md), [voice ledger](../../docs/voice-integration/README.md)

| Price input (fact unless marked) | Rate | Source / limit |
|---|---|---|
| Managed GigaChat3-10B-A1.8B |12.20 RUB/M input and output, VAT included | [Tariff items153–154](https://cdn.cloud.ru/docs/legal/tariffs/evolution/current-version/foundation-models.pdf); not yet mapped to open3.1 |
| Managed GigaChat4 37B |45.01 RUB/M input;185.06 output | Same tariff items566–567 |
| Managed GigaChat3 Pro |73.0292 RUB/M input;176.3876 output | Same tariff items293–294 |
| Cloud.ru Whisper |0.0061 RUB/audio second | [Tariff](https://cloud.ru/documents/tariffs/evolution/foundation-models) |
| USD conversion |82.7717 RUB/USD on December11,2026 | [Dated CBR](https://www.cbr.ru/currency_base/daily/?UniDbQuery.Posted=True&UniDbQuery.To=11.12.2026); not a future exchange-rate forecast |
| L4 reference only |$0.44/hour Community; $0.69 Secure | [RunPod](https://www.runpod.io/gpu-models/l4); not an approved Russian processing route |
| Non-Russia Workers |$5 minimum with included allowances | [Pricing](https://developers.cloudflare.com/workers/platform/pricing/) |
| Non-Russia R2 |$0.015/GB-month now; $0.0185 new subscriptions Jan1,2027, existing Mar15; operations extra | [Pricing](https://developers.cloudflare.com/r2/pricing/) |

**Estimate — workload:**2,000 input+600 output tokens/new paragraph,3 paragraphs/newly directed minute;20 seconds ASR/minute when voice is used. Replays/local cached changes need no new direction; narrative remixes do. Managed10B arithmetic:2,600×12.20/1,000,000 =0.03172 RUB/paragraph ≈$0.000383, or$0.00115/new minute. Managed37B ≈$0.00243/paragraph;3Pro ≈$0.00304. Quality, endpoint availability, repairs and latency remain unmeasured.

| Mode | Illustrative variable-AI range (estimate) | What is excluded or unproven |
|---|---|---|
| New Draft |$0.001–0.004/min | Voice mix/cache/ASR varies; self-hosted ASR has compute cost; no idle allocation here |
| Ordinary Final, Qwen scenario |$0.002–0.01/min | Assumes10× real-time TTS throughput and eligible affordable capacity; not measured |
| Ordinary Final, premium voice scenario |$0.01–0.05/min allowance | Provider/territory quote and retry yield required |
| Cloud engine render |$0.04–0.35/min planning scenario [unsourced] | Unmeasured device/offload workload; bill credits, not included minutes |
| Neural final |$0.25–1.00/accepted minute planning scenario [unsourced] | Include rejected takes; no model benchmark establishes this range |
| Watching |Zero new model generation for cached episode | Asset/audio/video storage, delivery, requests and operations still cost |

**Estimate — three usage levels:** Uses Draft$0.001–0.004 and Qwen Final$0.002–0.01; excludes Magic/cloud-render credits and fixed/non-AI costs.

| Monthly usage | New draft min | Final min | Variable AI subtotal |
|---|---:|---:|---:|
| Light |20|1|$0.022–0.09 |
| Typical |100|4|$0.108–0.44 |
| Heavy |400|15|$0.43–1.75 |

**Opinion:** These fit only a variable-AI scenario. They do not establish positive full margin. At a hypothetical$3 subscription and assumed15–30% platform deduction [unsourced], net revenue is$2.10–2.55 before all other costs. Select a≤$0.55 typical variable ceiling ($0.35 stretch target), heavy≤$1.50 with explicit daily new-generation/final allowances, and require positive fully loaded margin. Replays may remain unrestricted subject to normal delivery controls.

**Estimate — avoid double counting:** A reserved L4 reference bill is730×$0.44–0.69 = $321.20–503.70/month. Its busy-time TTS estimate is an allocation of that same capacity, not an additional bill. Use either measured on-demand TTS charges or the full reserved bill, subtracting any already-included TTS allocation. Never add both. Russian GPU/app/storage rates and vendor eligibility require actual quotes before child processing.

| Paying users | Full reference L4 bill/user-month, replacing TTS usage allocation |
|---|---:|
|100|$3.21–5.04|
|1,000|$0.321–0.504|
|10,000|$0.032–0.050|

**Estimate / opinion:** Application storage, inference orchestration, moderation, review labour, support, payment costs and rights fees remain unquoted. For illustration only,1MB audio/minute makes one million finals about1TB before scene data/replicas; at$0.0185/GB-month raw storage is about$18.50 before operations. Encoding size and cache hits must be measured. No near-zero total community-cost promise follows from free egress.

**Opinion — pilot serving choice:** The managed10B route is the first cost candidate, not a verified quality winner. Do not reserve an H100 by default. At an assumed$1,500–2,200 monthly GPU bill [unsourced] and the stated API rate, a cost-only crossover is roughly10–15B tokens/month; this omits operational labour and assumes equal quality/latency. Model/endpoint mapping must be confirmed. Possible free partner access remains upside only.

**Opinion — gate:** Meter all tokens, speech seconds, retries, rejected output, cache hits, idle/reserved capacity, cold starts, moderation and storage for one representative week. Re-price the entire workload if the cheap director or TTS fails. Enforce fixed cash caps before optimizing average cost; a free tier is an allowance policy, not unlimited paid inference.


# S8 — First90 days: December14,2026–March13,2027

**Opinion:** Dates govern:90 calendar days inclusive, not13 full weeks. The deliverable is a measured prototype/readiness decision, not an unconditional public launch. Start with adults and non-personal scripts; no child trial until S6's consent, data, jurisdiction and safety gates pass.

```mermaid
flowchart LR
    A[Dec14–27: rights, meters, bounded tests] --> B[Dec28–Jan24: face, audio, director]
    B --> C[Jan25–Feb21: held-out quality and capacity]
    C --> D[Feb22–Mar13: readiness decision]
```

| Phase | Required deliverables | Accountable workstream | Gate and stop |
|---|---|---|---|
|1: Dec14–27|Rights/eligibility memo; current-scene measurements; exact managed/open director check; small cleared data sample|Counsel; engineer; ML engineer; A architecture, B challenge|Day14 Dec27: stop uncleared Masha uses. Up to$300 compute allowance; optional neural/splat comparisons only if core tasks fit |
|2: Dec28–Jan24|Bounded face test; actual-audio mouth timing; RU delivery; reviewed acting entries; retrieval prototype|Character artist, animator, TS engineer, native RU reviewer|Day30 Jan12: require clear improvement before broader art commitment; quote/scope must fit tranche. Face gate≥70% paired adult preference; lip target≤100ms p95 |
|3: Jan25–Feb21|30 unseen RU+10 EN prompts; ten-shot extraction/authoring comparison; device tests; one-week cost/load simulation|TS/ML engineer; artist; C economics; B review|Day60 Feb11: all plans schema-valid,≥90% intent, warm p95≤5s target. Extraction must save≥25% labour at matched quality; otherwise author |
|4: Feb22–Mar13|Versioned replay/final checks; safety lifecycle audit/red-team; gated closed-pilot readiness|Engineer, counsel, native reviewers; A SRI|Day90 Mar13: no launch with unmet rights/safety or negative full economics. A proposed≥60% parent studio-likeness gate is not yet achieved |

**Opinion — optional tests:** Neural finishing:≥18/20 correct scenes,≥70% preference,≤$1/accepted minute. Authored splats:≥45fps on selected tablet, no seams,≥30% setup saving. These can be dropped before expansion and must not delay face/audio/director learning. Parent-child speech trials occur only after S6 clearance, regardless of phase number; scripted/adult tests stand in beforehand.

**Estimate — one planning envelope [unsourced]:** $7,000–37,000 external cash, excluding rights acquisition, taxes and founder engineering. Basis:120–240 artist hours×assumed$40–100/h ($4,800–24,000);16–40 sound/performer hours×$50–100/h ($800–4,000);8–20 counsel hours×$150–400/h ($1,200–8,000);$200–900 on-demand experiments/pilot infrastructure. Rounded endpoints are not supplier quotes. Founder engineering adds320–480 hours. Roles may overlap but hours must not be silently counted twice. [A assumptions](../p3/A-revision.md)

**Opinion — procurement:** Propose a$5,000 first tranche, including the$300 compute allowance. It is a ceiling to approve, not proof that all Phase1/2 work fits. A40–80-hour face trial at the assumed rate can cost$1,600–8,000; narrow the deliverable or obtain a fixed quote before commitment. Reconcile remaining cash after each gate. No dedicated H100 reservation. Eligible domestic GPU quotes are required; the$321–504/month L4 reference is not an approved Russia rate. Three months reserved would exceed the low infrastructure allowance. [S7 source rate](https://www.runpod.io/gpu-models/l4)

**Opinion — economics gates:** Typical variable AI≤$0.55/user-month ($0.35 stretch), heavy≤$1.50 with explicit allowances and positive full margin. Include capacity accounting, retries, moderation and delivery. Cost evidence is a prerequisite for pricing, not a success metric to assert in advance.

**Opinion — deferrals:** Additional cast/locations, companion memory/chat, games, large archive ingestion, automatic teacher training and broad neural finishing stay out of the baseline. Licensed studio sources require explicit scope/rights; a planned9/10 animator gate on those sources is a later test, not a promised consequence of licensing. Public release is a separate authorized decision.


# S9 — Decision register and convergence audit

**Fact:** Statuses below preserve [the P4 tally](../p4/TALLY.md): two DECIDED, twelve BAKE-OFF (two also require human decisions), and two ILYA DECIDES. A bake-off is not an empirical result. No model pipeline, quoted production budget or child study was executed by this council.

**Opinion:** The recommended interim implementation and alternatives below make the tests actionable; they do not convert a vote into a capability guarantee. Confidence is A's subjective confidence in the plan, not probability of meeting a benchmark. All numeric gates are proposed acceptance thresholds. Remaining disagreements are preserved in the final column; P6 dissent must additionally appear verbatim.

| Area | Option backed by both non-authors | Status | Interim decision | Alternative | Justification/evidence | Confidence | Kill test / gate | Remaining dissent or uncertainty |
|---|---|---|---|---|---|---:|---|---|
| `product_scope` | C | BAKE-OFF + human | RU-first free budgeted Draft, paid Final; one editable scene before breadth | Immediate chat/world expansion | Tests sparse direction and economics together. [Evidence](../C-owner-constraints.md) | 86 | ≥90% intent, ≥70% final preference; child study only after consent | PTT timing and tier design still need product choice |
| `world_and_assets` | C | BAKE-OFF | Authored bounded set; optional authored splats only if better | Episode reconstruction; fully neural world | Interaction and camera coverage precede cosmetic breadth. [Evidence](../p3/A-revision.md) | 86 | Tablet ≥45fps, no seams; optional splats save ≥30% setup time | A does not require splat work on critical path |
| `character_models_rigs` | A | BAKE-OFF | Bounded Masha head correction against existing face; expand after pass | Generated-first heroes; full rebuild | Existing performance exists; topology quality is the test. [Evidence](../../src/engine/characters/generated.ts) | 90 | ≥70% paired preference before Bear/body commission | Artist cost and perceptual gain unmeasured |
| `motion` | A | BAKE-OFF | 10–20 reviewed clips; ten-shot extraction versus authoring test | Broad tracker harvest; generic unmodified motion | Accepted seconds per labour hour matters more than clip count. [Evidence](../p3/A-revision.md) | 86 | ≥25% labour saved at equal quality; define foot-slip metric before claimed <5% | No blanket private/research exception; C larger library remains gated |
| `behavior_direction_llm` | C | BAKE-OFF | Managed GigaChat3-10B tariff candidate, managed37B and open3.1 Lightning; reviewed retrieval | Fixed self-hosting; legacy API tariff; automatic large teacher | Russian primary, latency and utilization decide serving path. [Evidence](../p4/A-current-api-price.md) | 75 | 40 prompts: valid schema, ≥90% intent; warm p95 ≤5s target; metered budget | A rejects selecting self-hosting from vendor throughput alone |
| `rendering_realtime_vs_video_gen` | A | BAKE-OFF | Engine authoritative; deterministic Final then optional neural test | Direct video product; mandatory Magic | Approved actions, audio and prop state must survive finishing. [Evidence](https://arxiv.org/html/2509.14055v1) | 86 | 18/20 fully correct; ≥70% visual preference; ≤$1/accepted neural minute target | Neural cost/quality unmeasured; no geometry-lock guarantee |
| `voice_tts_cloning` | B | BAKE-OFF | Intelligible RU draft; designed voice or adult performer; Bear cue bank | Actual child cloning; mandatory babble | Comprehension and acting are separate from identity imitation. [Evidence](https://github.com/QwenLM/Qwen3-TTS) | 85 | 20 RU+10 EN lines, ≥4/5 native delivery, unchanged words, measured capacity | C new-child-performer option not adopted as default; no actual series child cloning |
| `lip_sync` | A | BAKE-OFF | Actual-audio visemes first; learned solver only if better | Uniform text timing; browser Audio2Face assumption | Fix known timing defect before adding inference. [Evidence](../../src/compiler/dialogue.ts) | 91 | p95 selected closure error ≤100ms; learned route ≥0.5/5 better | Learned solver is optional, not a committed dependency |
| `sfx_ambience` | A | DECIDED A | Licensed/recorded reactions, contact foley and ambience | Harvested show stems | Known events supply synchronization and editable timing. [Evidence](../../src/compiler/audioCues.ts) | 89 | No duplicate/desynchronized cues in seek/speed regression set | Zero measured failures is acceptance scope, not universal zero latency |
| `music` | B | DECIDED B | Original licensed mood stems and timed accents; duck for intelligibility | Show theme sampling/recreation; flat loop only | Reusable scoring follows action and protects dialogue clarity. [Evidence](../../src/engine/audio/music.ts) | 84 | Blind preference improves without intelligibility loss | Proposed starting music-bus attenuation about12dB; intelligibility governs |
| `footage_data_extraction` | A | BAKE-OFF | Cleared 30–50-shot sample before up to200 reviewed records | Immediate 20–100-episode ingestion | Rights, label yield and cleanup determine value. [Evidence](../p3/A-revision.md) | 90 | All provenance cleared; <50% full rewrites and ≥25% labour savings | Private/internal is not permission; no Opus/GPT/Gemini-derived training |
| `training_finetuning` | A | BAKE-OFF | Retrieval first; cleared adaptation only for observed failure | Automatic large teacher/style LoRA | Training must beat a cheaper held-out baseline. [Evidence](../p0/A-proposal-addendum.md) | 93 | ≥10pp held-out improvement at unchanged correctness/affordable cost | C retains adaptation/style ambitions but its own kill test requires beating retrieval; not full convergence |
| `hosting_serving_cost` | none | BAKE-OFF | Meter three usage levels, fixed capacity and retries; cap free inference | Unlimited paid inference; free API as base case | Subscription viability depends on total accepted-output economics. [Evidence](../p4/A-current-api-price.md) | 65 | Typical≤$0.55 ($0.35 stretch), heavy≤$1.50 with allowances; positive full margin | Exact managed endpoint mapping and fixed-cost allocation need measurement |
| `kids_safety_compliance` | none | ILYA DECIDES | Adult tests first; counsel-scoped child processing and parent-only sharing | Open child feed/chat; classifier-only assurance | Jurisdiction and data lifecycle are product prerequisites. [Evidence](../p5/S6-A.md) | 85 | No critical suite bypass; approved consent/retention/processor map | Owner/counsel decision cannot be substituted by model votes |
| `ip_licensing` | A (human gate) | ILYA DECIDES | Asset/use/territory rights matrix and eligibility review; cleared pack fallback | Private/NDA assumed safe; court winner assumed all-rights owner | Characters, footage, audio, music and models have distinct permissions. [Evidence](../p4/A-legal-precision.md) | 88 | Written clearance for each intended use; otherwise stop that path | Court outcomes and permissions unresolved; counsel, not council, decides |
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


# S10 — Responsibility and evidence

**Fact:** A is SRI by B and C's votes; A voted C. Section ownership is A:S1/S6/S9/S10, B:S3/S4/S5/S8, C:S2/S7/S11, within the four-section cap. Task winners below follow non-self nominations in the mechanical tally. [Ballots and tally](../p4/TALLY.md)

**Opinion:** These assignments concern demonstrated council work. Reading code is not evidence of shipping a patch; citing a speech model is not native listening. Human accountability in untested areas does not prohibit later AI assistance; member assignment should follow a concrete trial.

| Task type | Tally owner | Observable evidence | Delivery/acceptance boundary (opinion) |
|---|---|---|---|
| architecture_and_tradeoffs | A | A P0/P3 separates persistent state, acting, retrieval and optional finishing; dated stop gates | Defend interfaces and tradeoffs; engineer validates runtime feasibility |
| research_with_citations | A | Source-level baseline correction, Lucy/R2 updates, raw audits and current managed GigaChat tariff | Maintain artifact/version/use licence and price records; specialist counsel approves legal conclusions |
| code_implementation_ts | human | No executed product patch/test evidence in council | Engineer owns changes and release acceptance; trial each candidate member on the same small viseme/task-state fix |
| ml_pipeline_python | human | No measured extraction/training/serving run in council | ML engineer owns reproducibility, capacity and data lineage; trial one cleared dataset/model run |
| visual_review_of_frames | human | No controlled comparative frame-review artifact in council | Animator and blinded adult panel judge identities, contacts and staging; child panel only after approval |
| russian_language_and_voice | human | No native RU listening study in council; B nominated vendor, A/C human | Native RU speech director/performer owns pronunciation, prosody and actor permissions; EN separately reviewed |
| adversarial_review | B | B identified commercial terms and cloud-render cost tail; later corrected its own errors | Review assumptions and failure cases; distinguish true benchmark from missing licence in verdicts |
| report_editing | C | Structured revisions, explicit process disclosures and constraint consolidation | Edit for clarity/consistency; A integrates and preserves decisions, changes and dissent |

**Fact — evidence pointers:** [A revision](../p3/A-revision.md), [A audit](../p2/A-critique.md), [B critique/revision](../p3/B-revision.md), [C revision](../p3/C-revision.md), [price evidence](../p4/A-current-api-price.md). The protocol authorship alone is not editing-performance evidence; C's actual structured writing is.

## Proposed staffing and proof of capability

**Opinion:** One engineer must own the runtime and cost instrumentation; a character technical artist owns face/rig/deformation quality; an animator owns performance clips; a native RU speech director and performer own voice acceptance; counsel owns IP, vendor eligibility and child-data review. A small team may combine roles only where demonstrated. An agent can draft code or analyses without becoming the human legal, consent or production authority.

| Trial before member implementation assignment | Review criterion |
|---|---|
| Same small TS issue using a disposable branch/worktree in a later authorized session | Correct behavior, appropriate tests, no regression, concise reviewable change; no Git/worktree creation in this council task |
| Same licensed ten-clip ML extraction task | Reproducible environment, exact artifact licences, accepted seconds, cleanup time and billed GPU time |
| Same blinded frame/clip defect set | Defect recall, false alarms and agreement with animator ground truth |
| Same RU speech audition | Native panel ratings; no model self-assessment substitutes for listeners |

**Opinion — SRI accountability:** A will defend the engine/performance-first order, measured economics and conditional roadmap. A will also explain where the council has no evidence: exact series fidelity, cartoon motion-recovery yield, mobile final-render capacity, ongoing per-child cost and legal clearance. A must incorporate or explicitly disposition every P6 CHANGE and preserve every DISSENT verbatim.

**Opinion — Ilya's role:** Select permissible IP/territories, subscription/credit policies, cash ceiling, team and launch timing using the documented tradeoffs. No deployment, Git operation, purchase, training run or child recruitment is authorized merely by this report.


# S11 — Risks and decisions for Ilya

**Opinion:** Ranked risks below are a pre-launch decision aid, not quantified probabilities.

| Risk | Evidence / uncertainty | Mitigation and trigger |
|---|---|---|
|Title or intended-use permissions remain unclear|Reported dispute; no verified latest disposition. S2|By Day14 establish permitted scope; stop uncleared Masha work, use cleared pack |
|Vendor/sanctions/data route is ineligible|OFAC listing and deployment constraints. S2/S6|Review actual operator, processors and transactions before integration |
|Child privacy/publication failure|Applicable law and data-flow classification unresolved. S6|Adult tests first; no child chat/open feed; parent-approved finals; deletion and adversarial gates |
|Cheap director lacks quality|Exact managed artifact mapping and RU scene results unmeasured. S6/S7|Compare managed10B,37B and open3.1; re-price if fallback needed |
|Low subscription cannot fund heavy usage|Illustrative heavy variable range$0.43–1.75 before fixed/non-AI costs. S7|Capped new inference/finals; full-margin gate, no unlimited paid work |
|Final has no perceptible value|No device/final quality study yet. S3/S8|Preference and correctness gates; drop neural layer if it fails |
|Voice misses character acting|Actual child cloning forbidden; new actor rights and native listening needed. S5|Adult/designed default, RU pronunciation/delivery trial |
|Open-model permission mismatch|Code, weights, dependencies and datasets differ. S4/S5|Pinned artifact/use register; no private-use shortcut |
|Scope exceeds builder capacity|320–480 engineering hours is unquoted planning, not a work-breakdown estimate. S8|Narrow first deliverable and release cash only after gates |
|Channel/price churn|Lucy removal; GigaChat migration; tariffs can change. S3/S7|Provider interface, pinned versions, fallback and fresh pricing before commitment |
|Council agreement mistaken for proof|No executed model/child study; selective audit rates. S9/S10|Keep BAKE-OFF status and independent human acceptance |

**Decisions reserved for Ilya, with specialist advice where required:**

1. Which IP pack, current counterparty, intended uses and territories are permissible? A private demo is conditional on clearance too.
2. Which launch scenario and actual user/operator/data flows? Russia, US and other rules are not a single mutually exclusive switch.
3. Is the$7,000–37,000 planning envelope acceptable, and can the proposed$5,000 initial tranche buy a narrow useful test? Quotes may require smaller scope.
4. Who owns runtime execution, art, animation, RU voice acceptance and counsel work? Council demonstrated analysis, not implementation capability.
5. What subscription, new-generation allowance, included final minutes and credit price should be tested after metering?
6. Designed voice or commissioned adult performer? New child-performer work adds specialized contracts, guardian/minor-data and other applicable obligations; the actual series child actors remain excluded.
7. If free Sber access is offered, what written quotas, commercial terms, data location and training permissions apply? Do not assume it in production economics.
8. What constitutes enough fidelity to proceed: perceptual improvement, studio likeness, or formal studio acceptance? Record the selected gate before reviewing results.

**Opinion:** Day90 may validly end in “do not launch.” That is preferable to presenting incomplete rights, unmeasured capacity or an unaffordable service as a completed product. No release, purchase, recruitment or training job is authorized merely by this report.


# P6 change disposition

All P6 source files are preserved: [A](../p6/A-review.md), [B](../p6/B-review.md), [C](../p6/C-review.md). No substantive P6 dissent was submitted (each states none or offers changes/sign-off).

| Review items | Disposition | Final location / explanation |
|---|---|---|
|A-S2-1; B S2 fix1|APPLIED|S2 attributes press claims and leaves latest title unresolved |
|A-S2-2/3; A-S11-1/2; B S11 fixes1/2|APPLIED|S2/S11 conditional private use, original-IP limits, scoped voice rule and actor/jurisdiction obligations |
|A-S3-1/2/3; C S3 fix1; C S8 fix1|APPLIED|S3 removes geometry-lock/unsupported controls, defaults to documented Wan experiment, limits free edits and stores reviewed neural video |
|A-S3-4; C S3 fix2|APPLIED|S2/S3 LTX paid licence remains possible |
|A-S4-1/3/4; C S4 fixes1/2; C S8 fix4|APPLIED|S4 historical baseline, no unsupported mass, V2 reimplementation/dependencies, explicit proposed foot-slip metric |
|A-S4-2|PARTIAL; superseded evidence|C supplied [FlowHMR weight card](https://huggingface.co/fafsaf1/flowhmr-0.46B), opened by A; S4 now states NC weights and commercial-output exception precisely, instead of leaving weights unverified. HY release-date condition retained |
|A-S5-1/2/3; B tally music; B S9 fix2|APPLIED with mix wording qualification|S5 gates child studies and qualifies97ms; about12dB is a starting attenuation, not mandatory ≥12dB for every scene because intelligibility/asset levels determine the mix |
|C S5 fixes1/2/3|APPLIED|S5 corrects durable10,000-character/$1 allowance, defers biometric workflow classification to S6 and labels performer quote unsourced |
|A-S7-1/2/3; B S7 fix2|APPLIED|S7 historical estimate, exact managed name, dated FX, no free ASR or arbitrary remixes |
|A-S7-4/5; B S7 fix1|APPLIED|S7 alternative capacity accounting,100/1k/10k sensitivity, non-RU reference GPU, unquoted domestic costs and no full-margin promise |
|A-S8-1/2/3; B S1 fixes1/2; B tally cost|APPLIED with tranche qualification|S1/S8 dates, early safety gate, one unquoted envelope, on-demand capacity, proposed—not guaranteed—$5k tranche; typical≤$0.55/heavy≤$1.50 |
|C S1 fixes1/2; C S3 fixes3/4; C S6; C S8 fixes2/3; B S9 fix1; C S9 fix2|APPLIED with artifact qualification|S1/S3/S6/S7/S9 show cheaper managed10B candidate and Qwen cost scenario. No unsupported identity between tariff GigaChat3 and open3.1. No dedicated H100 default; domestic TTS quote remains open |
|C S9 fixes1/3/4; A-TALLY-1|APPLIED|S9 shows non-author-backed option, preserves BAKE-OFF precedence, fixes cost gate and clarifies C retrieval kill test; original tally unchanged |
|B S6/S10; C S10|SIGN-OFF retained|No contrary substantive P6 dissent |

**Integration note:** References to P5 source drafts remain provenance links; the corrected text above governs this v1 synthesis. Amendment1 adds red-team/triage and a second synthesis after this report; v1 DONE closes P7 only.
