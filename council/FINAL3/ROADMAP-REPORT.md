# MaBear council — roadmap and report, v3

**Status:** Final-round synthesis closed after P16; SRI A until the mandatory final re-election/handover. **Date:**2026-12-11. This is an evidence-labelled conditional roadmap, not authorization to deploy, spend, train or recruit. Russian first, English second; no training on Opus/GPT/Gemini-derived outputs. No Git or product edits performed by A.

**Read first:** S1 thesis and scope; S8 dated stop gates; S7 economics; S11 decisions reserved for Ilya. S3–S6 specify the technical experiments. S9 preserves all16 council decision areas. Final-round ledger explains30 changes/disputes; historical v2 ledger and all existing dissents follow unchanged. Future P16 dissents are appended at P17.

# S1 — Executive summary and thesis

**Opinion:** Build a Russian-first, editable 3D scene director with a visibly better performance, not an archive-trained video model as the first deliverable. Preserve the engine; improve face deformation, acting clips, RU delivery and actual-audio mouth timing. Start with one house/yard and one eligible processing region, text input, adult testers and cleared material. Series-level fidelity is an ambition, not an achieved result.

**Owner constraints:** Russian primary, English second; Russia director GigaChat or economical open weights; budgeted free Draft and paid Final on a proposed $2–5/month product; community posts only approved finals; games later. No training on Opus/GPT/Gemini outputs or derived labels; never clone actual series child actors. [Constraints](../C-owner-constraints.md), [protocol](../PROTOCOL.md), [addendum](../p0/A-proposal-addendum.md).

|Order (opinion)|Deliverable|Stop/advance evidence|
|---|---|---|
|1|Contract/IP/vendor eligibility review; baseline; compact director and cost meters|No uncleared third-party demo; exact endpoint and prompt tokens recorded|
|2|Narrow face trial, audio timing and authored running/calling/reaction scene|Blind preference plus correctness; quote fits tranche; rig channels integrate|
|3|Reusable performance vocabulary and RU director|30 unseen RU + 10 EN regression plans; ≥90% intent; separate motion/speech latency gates|
|4|Breadth beyond the showcase|≥35/50 unseen kid-style RU requests playable with existing clips and no new authoring; publish failures, not only highlights|
|5|Approved deterministic Final and readiness decision|Parent approval tied to final revision; device/replay, cost and child-data gates; optional models only after core passes|

**Fact:** Existing source already enables generated faces; uniform text visemes and fixed happy speech are concrete gaps. [Assets](../../src/engine/assets.ts), [dialogue](../../src/compiler/dialogue.ts), [speech](../../src/shared/speech.ts).

**Critical correction (C-1/A-9):** Historical director measurements include a 19,576-token prefix plus roughly 800 input tokens, not the 2,000-input scenario used in v1. Different tokenizers mean these are not measured GigaChat counts. At the published managed10B rate and approximately 21,000 total billed tokens/paragraph, three paragraphs/minute would cost about **$0.0093 per new minute for direction alone**, or **$0.93 per typical 100-minute user-month**, before speech and other costs. This fails the proposed $0.55 variable ceiling. [Measured source](../../docs/kitchen-bench/director/summary.json), [tariff](https://cloud.ru/documents/tariffs/evolution/foundation-models), [FX](https://www.cbr.ru/currency_base/daily/?UniDbQuery.Posted=True&UniDbQuery.To=11.12.2026).

**Estimate:** A proposed compact 4,000-input/600-output scenario at that same rate costs about $0.00203/new minute for direction alone ($0.203/100 minutes). This is an unproven optimization, not the forecast until measured. Final costs are incremental to an already directed approved draft; new-session drafting is added separately. S7 governs scenarios, heavier-model fallback, actual payment rails, capacity and full margin. Free access from Sber is unconfirmed upside, never the production basis.

**Estimate [unsourced]:** $7,000–37,000 external cash over 90 days, excluding rights fees, taxes and founder engineering; 120–240 art hours, 16–40 sound hours, 8–20 counsel hours plus $200–900 on-demand infrastructure at stated planning rates (S8). No quotes secured. Founder capacity must fit S8's work breakdown; optional PTT, second region, splats, neural finishing and training are not baseline commitments.

**Opinion:** Proposed first $5,000 cap is a narrower gate: counsel scope up to $2,000, compute up to $300, fixed-scope head trial up to $2,700; all conditional on quotes. Full performer/stem commissioning waits until after the Day40 performance gate. Existing cleared audio or an adult/designed audition supports the test; a higher quote reduces scope or stops work. This is not an assertion those services can be bought at those prices.

**Opinion:** By March13,2027 produce a measured readiness/stop decision. Track breadth by Day69 and adult-proxy episodes created/returned use by Day90; proxy behavior does not establish child retention. Do not launch on one excellent showcase alone. Rights, safety, cost and staffing remain real gates. A is SRI; council output demonstrates analysis, not deployed execution or native listening. [Tally](../p4/TALLY.md).

**P9 findings addressed:** A-9; C-1/C-8/C-11; B-4 consequences. S8 supplies engineering allocations; S7 owns the cost model.

## Final-round implementation constraints

**Opinion (C-20/C-28/C-30):** Day1 must choose the single pilot deployment jurisdiction and permitted adult cohort. Russian language does not itself establish residency, citizenship or lawful data routing. If Russia is selected, quote and staff the domestic backend explicitly before accepting the calendar; otherwise the current eligible stack supports only the counsel-cleared adult/non-personal experiment and cannot be presented as a Russian child pilot. The $200–900 infrastructure allowance does not include an unquoted domestic backend. A second simultaneous region remains excluded.

**Opinion (A-14/A-18/A-19/A-20):** Voice identity, expressive control and synchronization are separate acceptance tests. Fixed-reference Base synthesis is only a candidate; failure means a clearly limited performed bank or a different tested voice route, not a claim of arbitrary expressive speech. A deployable model configuration and accepted-output cost ledger must accompany every readiness claim. S8's holiday/availability-adjusted gate controls the face/voice tranche; Day30 remains a checkpoint, not guaranteed completed production.

# S2 — Rights, IP and distribution path (v3)

**Owner:** C. v3 starts from FINAL2 S2 (A's integrated text, kept verbatim except where marked). **Round-2 fixes:** C-4, C-5, C-3. **Round-3 fixes:** C-29 (workshop timing), C-30 and C-20 (pilot region). Labels: **fact**, **estimate**, **opinion**. Not legal advice.

## 1. Ilya's own contract comes first (new; C-4)

**Fact:** the repo describes MaBear as a "Confidential prototype built under contract for Animaccord. Not for public release." ([CLAUDE.md](../../CLAUDE.md)) The client deck pitches the same prototype to Sber as a Sber product ([C's P0 summary](../p0/C-proposal.md)).

**Opinion:** before any rights question about the characters, counsel must read Ilya's contract with Animaccord and answer:
1. Who owns the MaBear code, generated assets and documentation (work-for-hire or assignment, or Ilya)?
2. Do confidentiality, exclusivity or non-compete terms bar showing or licensing MaBear to Sber, Studio MiM or anyone else?
3. Did Animaccord grant any rights to use the characters, footage or audio in this prototype, and for which uses?

**GAP answer (Q1, "who owns the code?"):** the council can't know; it depends on that contract. Until counsel answers, treat MaBear's code and assets as possibly Animaccord's work product. Show no Masha content and no Animaccord-funded code in any third-party demo, Sber included. If Animaccord owns the work product, the platform strategy below needs a clean-room rebuild or a licence back.

## 2. Where the character rights stand

**Fact — reported, not independently adjudicated here:** the cited reporting describes a licence signed in 2010 expiring in 2025; the Animaccord-owned studio "Маша и Медведь" sued creator Oleg Kuzovkov for exclusive rights to the characters at Moscow's Kuzminsky district court, case No. 02-7637/2026, set for 19 October 2026 ([Pravo.ru](https://pravo.ru/news/265581/), [Kommersant](https://www.kommersant.ru/doc/8921424)). Kuzovkov's counter-claim over copyright in the 3D series was accepted ([Mel](https://mel.fm/novosti/6791250-avtor-mashi-i-medvedya-vstupil-v-borbu-za-svoikh-geroyev-i-podal-vstrechny-isk-k-studii)). AWN reported his return to creative control via Studio MiM, a claim the studio contests ([AWN](https://awn.com/news/oleg-kuzovkov-regains-masha-and-bear-control-now-pre-production-feature), [RBC](https://amp.rbc.ru/rbcnews/technology_and_media/13/05/2026/6a04244a9a794749efd513a1)). These are reports and party assertions, not a title determination.

**Opinion (C-5):** Day 1 task: check the court's case card for No. 02-7637/2026 and record the outcome and next hearing date; re-check monthly.

| Required right | Potential grantor, to verify (opinion) | Required evidence |
|---|---|---|
| Characters and interactive adaptation | Contested between the studio and Kuzovkov / Studio MiM | Chain of title, intended interactive uses, territories, term |
| Footage, rigs, scripts and derivatives | Producing studio and other rights holders | Asset-specific permission for analysis, training, adaptation, distribution |
| Voice and recordings | Performer (with legal representatives for minors) plus phonogram owner | Performance, synthetic-use and recording permissions; revocation terms |
| Music | Composers, publishers, recording owners | Composition and recording licences for the intended use |
| Another franchise or original pack | Its rights holders and contributors | Equivalent contracts; original IP doesn't automatically clear model or data inputs |

**Opinion:** build an IP-agnostic character-pack boundary (rig, performance library, behaviour corpus, voice recipe, bible, provenance ledger). Continue a private Masha pack only for uses counsel has cleared; NDA or private status alone isn't enough. If clearance fails, stop that pack and use a cleared licensed or original pack. A Soyuzmultfilm pilot proves the pipeline, not Masha fidelity. A court win or settlement doesn't by itself grant every asset, audio and territory permission the service needs.

## 3. What must not be trained or shipped (product rules)

Never clone the series' child performers; no episode audio trains a voice model. No shipped episode pixels, separated stems or episode-trained weights without explicit clearance for that use. No training on Claude, GPT or Gemini outputs, pseudo-labels or derived datasets ([Anthropic D.4](https://www.anthropic.com/legal/commercial-terms), [Gemini terms](https://aistudio.google.com/docs/terms), owner rule). No copying of the series' score. A future, explicitly licensed studio-asset workflow stays possible.

Code, weights, datasets and dependencies get separate, version-pinned entries in a licence register. GVHMR's research terms, HY-Motion's territory, training and MAU clauses, Fish S2 Pro's research licence and LTX-2's revenue threshold are different rules; LTX enterprise use may be available under a paid licence; GPL isn't a blanket ban on every hosted service. [GVHMR](https://raw.githubusercontent.com/zju3dv/GVHMR/main/LICENSE), [HY-Motion](https://raw.githubusercontent.com/Tencent-Hunyuan/HY-Motion-1.0/master/License.txt), [Fish S2 Pro](https://huggingface.co/fishaudio/s2-pro/blob/main/LICENSE.md), [LTX-2](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2), [GPL text](https://raw.githubusercontent.com/Plachtaa/seed-vc/main/LICENSE)

## 4. Sanctions and vendors (C-3; GAP Q4)

**Fact:** Sberbank has been on OFAC's SDN list since 2022 ([OFAC](https://ofac.treasury.gov/recent-actions/20220406)); Claude isn't offered in Russia ([supported regions](https://www.anthropic.com/supported-countries)); the GigaChat models are published by Sber's team ([ai-sage](https://huggingface.co/ai-sage)); Cloud.ru was SberCloud, and reporting says Sber left its founders in May 2022 ([ruwiki, secondary source](https://ru.ruwiki.ru/wiki/%D0%9E%D0%B1%D0%BB%D0%B0%D1%87%D0%BD%D1%8B%D0%B5_%D1%82%D0%B5%D1%85%D0%BD%D0%BE%D0%BB%D0%BE%D0%B3%D0%B8%D0%B8_(%D0%BA%D0%BE%D0%BC%D0%BF%D0%B0%D0%BD%D0%B8%D1%8F))).

**GAP answer (Q4, "can I use Sber's models and Cloud.ru?"):** it depends on facts the council doesn't have: who the operating company is, whether any US person is involved, and Cloud.ru's current ownership. **Opinion:** sanctions counsel answers it in the Day 14 memo, before money moves to Cloud.ru or Sber and before any US vendor touches Sber work. Consider a separately eligible fallback if the first routes fail: Qwen3-30B-A3B (Apache-2.0), self-hosted on reviewed non-Sber infrastructure; this does not itself establish sanctions clearance or affordable capacity ([card](https://huggingface.co/Qwen/Qwen3-30B-A3B)). Cloud.ru also resells US models; that listing is not evidence the use is permitted.

## 5. Russian data rules

**Fact:** 152-FZ art. 18(5) restricts specified database operations during collection of Russian citizens' personal data using databases outside Russia, with listed exceptions ([art. 18](https://www.consultant.ru/document/cons_doc_LAW_61801/cbf4e15b7c330f9372e876cdf2bc928bad7950ef/)); art. 22 requires the operator to notify the regulator before processing personal data, with listed exceptions ([art. 22](https://www.consultant.ru/document/cons_doc_LAW_61801/d996966e22e1320c9de1ab82d9f6be12c3d9d765/)). Art. 11's biometric provisions cover data used to establish identity ([art. 11](https://www.consultant.ru/document/cons_doc_LAW_61801/7336c78762a98b5f4f698b8c3800dca1111acc16/)). Details and child-data controls are in S6. A Russian provider isn't automatic legal clearance.

**Opinion (C-20, C-30):** these rules make the pilot region an architecture decision, not a hosting detail. If the 90-day pilot serves Russian users, accounts, prompts, audio and episodes need a Russian backend (S3, S7). If it runs on the current stack, testers must be non-Russian adults using non-personal scripts, and counsel confirms that scope in the Day 14 memo. Ilya chooses (S11 decision 5).

## 6. Gate

**Day 14 written memo**, in this order: (1) Ilya's Animaccord contract; (2) chain of title and case status; (3) sanctions and vendor eligibility; (4) data-processing and operator duties. If neither claimant can grant interactive-adaptation rights in 2027, stop all uncleared Masha uses; a different pack and platform code may be shown only after their own permissions are confirmed. Private Masha research also requires clearance. No child release or uncleared training proceeds because a technical trial passed.

**Workshop timing (C-29):** if the Sber workshop comes before the Day 14 memo, show only independently cleared, non-confidential slides and recordings without Masha or Animaccord-funded work product; do not run MaBear code, or postpone the demo (S11 §2).

# S3 — Architecture and rendering

**Opinion:** Preserve the existing editable Three.js engine and its selected physics path; Rapier is not assumed universally enabled. A versioned character pack contains rig/meshes, acting clips, voice recipe, reviewed behavior, bible and permissions. Real-time Draft uses the browser. Deterministic Final improves reviewed acting, audio and presentation; optional neural finishing is outside the 90-day baseline. Current source is the starting point, not proof the contracts below exist. [Schema](../../src/shared/schema.ts), [engine](../../src/engine/player/kinematics.ts).

```mermaid
flowchart LR
    P[RU text] --> G[Auth, safety and durable quota]
    G --> D[Eligible bounded director]
    R[Reviewed pack and beat retrieval] --> D
    D --> I[Complete validated IntentPlan]
    I --> B[Existing BeatScript: seconds]
    B --> V[Editable browser Draft]
    V --> A[Final audio and alignment]
    A --> C[Constrained recompilation: CompiledScene ticks]
    C --> F[Client bake: immutable FinalManifest]
    F --> S[Backend event and authority validation]
    S --> M[Artifact review and parent approval]
    M --> L[Approved Final library]
    L --> E[Pinned replay or reviewed video]
```

## Additive contracts and final authority — A-1/A-6, B3-7, C-19/C-22

|Artifact (proposed)|Required content / invariant|
|---|---|
|IntentPlan|Schema/pack/scene revision, allowed actor/prop/action IDs, literal dialogue, locale, requested outcomes; no executable arbitrary code|
|BeatScript|Preserve existing seconds-based start/duration and saved-story semantics; additive metadata only. No seconds→ticks reinterpretation of old stories. [Schema](../../src/shared/schema.ts), [repo rule](../../CLAUDE.md)|
|AudioManifest|Exact spoken text, approved voice/reference/checkpoint revision, audio IDs/hashes, decoded source sample rate, exact duration, aligned phonemes and weighted viseme map; explicit resampling only where necessary|
|CompiledScene|New versioned downstream artifact:60Hz integer ticks, metres/radians, supported tracks, entry/exit states, contacts and overlap constraints, seed, source revisions|
|FinalManifest|Bake after final audio/alignment and constrained recompilation; transforms/contact/audio events, all parent/artifact hashes, engine/compiler/pack/policy revisions and approved media bindings|

**Opinion:** Unknown verbs/props are rejected before final/audio purchase; the director request itself may already incur cost. All proposal numbers are contract choices, not historical implementation facts. Final audio locks before the corresponding bake. Changed duration recompiles every dependent path, gaze, contact and sound track while preserving explicit order/overlap/outcome constraints. If no compatible schedule exists, offer a visible edit such as shorter delivery; do not silently change intent. A previewed retiming is not free provider compute. Already incurred takes remain metered. New audio or timeline produces a new hash and requires approval again.

**Worked example, not executable code:** «Маша радостно бежит к дому Медведя и кричит: “Мишка, выходи играть!”» requires running and calling concurrently, exact words and the house destination. It does not require a knock. A Bear reaction may be suggested as optional staging, never silently mandated. A2.0→2.5-second utterance requires checking arrival/overlap constraints before baking; audio-first ordering alone cannot guarantee plausible motion.

**Opinion — bake location:** Browser client bakes reviewed motion using the selected physics implementation; Final replay consumes baked transforms/events rather than re-simulating unstable contacts. Baked bad contacts remain bad. The API backend does not import the renderer. It validates allowed assets, account authority, scene/pack revisions, complete plan correspondence, bounds/speeds, event sequence and plausible contacts. Hashes identify content but do not authenticate a client or prove correct pixels. Validator pass is necessary, not sufficient: final media must also pass artifact moderation/review, and parent approval binds the exact reviewed final. Arbitrary client-uploaded video cannot be certified by matching a supplied manifest. Public/child publication stays disabled until this whole path is implemented. A separately priced trusted render/bake service could strengthen assurance later; it is not included silently. [Worker boundary](../../CLAUDE.md), S6.

## Replay and upgrades — C-23

**Opinion:** Retain a bounded proposed2–3 immutable viewer bundles with pinned dependencies; do not assume every old viewer remains safe forever. For retirement, compare a staged re-bake's event/dialogue/prop sequence and trajectories against the approved original (proposed≤1cm positional and≤1frame cue difference). A changed final is a new revision requiring new approval; never silently replace approved community content. Before retiring the old viewer, ensure a reviewed video fallback actually exists and remains authorized; otherwise keep a safe viewer temporarily or mark the episode unavailable. Revoke unsafe bundles and removed pack permissions. Video encoding/storage and migration work are charged in S7/WBS; no automatic free cloud render is assumed. Neural outputs, if ever approved, require storing their actual reviewed video: base-scene replay cannot recreate their pixels.

## Compute and region — A-5/C-20

**Fact:** [Workers limits](https://developers.cloudflare.com/workers/platform/limits/) include128MB memory and6 simultaneous outgoing connections; [Durable Objects](https://developers.cloudflare.com/durable-objects/platform/limits/) provide bounded coordination, not GPU media processing. Existing Cloudflare components are only a candidate for an eligible deployment. Russian data-law scope and exceptions are as precisely stated in S2/S6; language alone does not establish citizenship or processing jurisdiction.

|Pilot branch (owner decision Day1)|Implementation consequence|
|---|---|
|R: Russian domestic pilot|One eligible domestic API/auth/job ledger/object store, secrets/logs/monitoring and deployment. A relational ledger plus S3-compatible storage is a candidate, not a selected provider; quote by Day14 and explicitly budget an additional40–80 engineering hours [unsourced estimate]. No simultaneous second region|
|E: existing-stack adult experiment|Only the counsel-approved non-Russian-adult/non-personal-script scope; actual accounts/logs and vendor flows still require review. This does not establish readiness for Russian children; domestic work is deferred|

API services perform authorization, metering and validation. Client export uses a capability-tested codec/muxer path; WebCodecs alone is not a complete portable MP4 exporter. Offloaded encoding needs a separately eligible service and cost. Unsupported export leaves interactive replay available, clearly labelled. [WebCodecs](https://developer.mozilla.org/en-US/docs/Web/API/WebCodecs_API).

## Optional neural finishing — A-17/B3-3

**Fact:** [Wan-Animate-2 card](https://huggingface.co/Wan-AI/Wan2.2-Animate-2-14B) lists Apache-2.0 and tested8×A80080GB720p/2×A80080GB480p configurations; they are not proven universal minima. Single80GB offload and an available Lite checkpoint were not established. The matching [paper](https://arxiv.org/abs/2608.06009) describes direct driving-video conditioning without intermediate motion extractors. It does not establish the council's categorical claim that two-character cartoon input is architecturally prohibited or must fail.

**Opinion / B3-3 PARTIAL:** Remove a committed Wan multi-character implementation from the baseline because no verified two-character control, hardware quote or accepted-output cost exists. That is risk containment, not an invented failed benchmark. No replacement multi-subject model or SAM2 compositing solution is selected. A later proposal must document its controls, provenance, identity/occlusion handling and viable quote before an optional≤$80 exploratory screen [budget cap, not price]. Only after that screen may the20-clip gate run:≥18/20 exact action/prop/dialogue preservation,≥70% scene-majority adult preference and≤$1/accepted minute target including failures. Include two-character clips≥10s and shot-boundary cases; never promise geometry-lock. SAM2 masks do not themselves solve interactions or composition.

**Fact/opinion:** [Lucy endpoint](https://fal.ai/models/decart/lucy-2-6/realtime) removal is listed for Dec27,2026; exclude it. [LTX terms](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2) have annual-revenue conditions with commercial licensing possible. [Kandinsky](https://github.com/kandinskylab/kandinsky-5) does not establish the proposed faithful restyle interface; [EdenLive](https://huggingface.co/VAST-AI/EdenLive) has mixed dependency terms. None becomes the default by exclusion of another.

## Devices and sets — A-7

**Opinion:** Record exact available iPad/Safari, lower-end Android/Chrome and desktop Chrome hardware/OS versions. Core60-second scene targets:median≥30fps, p95 frame interval≤50ms;720p export≤3×duration with A/V drift≤100ms, or explicit replay-only capability. Record thermal/background behavior and user-gesture audio unlock; cold asset loading is reported separately. [Autoplay](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay). Keep authored meshes and the selected collider implementation. Optional authored [Spark](https://github.com/sparkjsdev/spark) MIT splats require≥45fps, no visible seams and≥30% setup-time saving; they are not baseline work.


# S4 — Characters, Motion, and Footage Data (v3)

**Owner:** Member B (P14 Round 3 revised; addresses **A-16, B3-4, B3-5, C-25** alongside v2 fixes `B-6, C-12, C-13, C-14`).  
**Labels:** **Fact**, **Estimate**, **Opinion**, **Owner constraint**.

---

## 1. Character Models & Rigs (`BAKE-OFF` Gate Decoupled From Director, `Fixes C-25`)
- **Fact (Code Baseline):** Current repo loads `7` generated Meshy v7.1 GLBs ([assets.ts](../../src/engine/assets.ts)) with procedural Wolf A/B stand-ins, already enabling `mashaPerformance` (`masha-v3`) and `animalPerformance` (`animal-v1`) facial modules ([generated.ts](../../src/engine/characters/generated.ts)). Topology limits ([face.md](../../docs/masha-animation-v3/face.md)), rigid cloth, and historical foot slip ([STATUS.md](../../docs/STATUS.md)) remain quality constraints.
- **Bounded Face Commission (`Fixes B-6, C-24, C-25`):**
  - Contract the character artist during **Days 1–14** (`Dec 14–27`) on an **independently cleared neutral test head with no Masha likeness claim** (`~20` clean facial shapes) under a **`<= $2,700` fixed vendor quote** (availability and permissions must be confirmed; early contracting does not bypass the contract/work-product gate, `C-24`). Broad `40–80h × $40–100/h = $1,600–$8,000` [unsourced assumption] expands into Bear/full-body rigs **only after** Day-40 gates pass.
  - Pair art directly with **`16–32 hours`** of founder TS engineering (`S8` WP3) to wire morph targets into `generated.ts` and `dialogue.ts`.
  - **Director-Decoupled Face Gate (`Fixes C-25`):** Evaluate on **`20` fixed, pre-scripted scenes** (`3` independent adult raters, side-randomized, ties not counted as wins) — completely independent of the RU director — requiring majority visual preference (`>= 14/20` / `70%`; S9 retains this as a product screen, not a significance test) alongside separate **reference-anchored character likeness scoring** (`C-12`). Secondary-cast automated tools stay deferred.

---

## 2. Character Motion (`BAKE-OFF` & Licence/Masking Precision, `Fixes A-16, B3-4`)
- **Fact (Pinned Tool & Dependency Licences, `Fixes A-16`):**
  - `GVHMR` ([LICENSE](https://raw.githubusercontent.com/zju3dv/GVHMR/main/LICENSE)) weights/code carry non-commercial research restrictions. `WHAM` source code is **MIT** ([LICENSE](https://raw.githubusercontent.com/yohanshin/WHAM/main/LICENSE)), while its checkpoints and third-party dependencies (`SMPL`/`SMPL-X`) carry separate restrictions; `SMPL` research downloads are non-commercial while Max Planck offers a **negotiated commercial licensing route** ([SMPL License](https://smpl.is.tue.mpg.de/modellicense.html)). `FlowHMR` weights restrict inference to non-commercial research ([HF Card](https://huggingface.co/fafsaf1/flowhmr-0.46B)). `HY-Motion 1.0` ([License.txt](https://raw.githubusercontent.com/Tencent-Hunyuan/HY-Motion-1.0/master/License.txt)) adds territory (`EU/UK/KR`) and training/MAU conditions tied to the specified release-date clause. None of these is an unqualified default unless every layer in the chain clears `S2`'s licence register.
  - **`MoCapAnything V2` + `Apache-2.0 SAM 2` (`Fixes B3-4`, `Answers B GAP #6`):** `MoCapAnything V2` ([GitHub](https://github.com/phongdaot/MocapAnything)) supplies MIT code/V2 weights. Because its default masking (`BRIA RMBG-1.4`) and sample datasets (`Truebones`) have separate non-default terms that must stay excluded, test an adapter using **Apache-2.0 `SAM 2`** (`facebookresearch/sam2`, [GitHub](https://github.com/facebookresearch/sam2)) isolated per `TransNetV2` shot boundary; manual masks remain the simplest fallback. A compatible mask interface and corrected occlusion tracks must be demonstrated; this is not a drop-in substitution.
- **Adopted Motion Pipeline:**
  1. **Core Bank (gated expansion):** Author **`10–20` signature clips** per hero (explicit entry/exit poses, gaze, contact frame markers, anticipation, settle curves) with inertial blending and `AudioManifest`-first `FinalManifest` baking (`S3`). Baking preserves reviewed contacts cleanly but cannot fix bad raw keyframe contacts.
  2. **10-Shot Cleared Extraction Test (`BAKE-OFF`):** On `10` representative Masha/Bear shots (`SAM 2` masked -> `MoCapAnything V2` + cleanup vs pure keyframing), measure accepted seconds per animator hour and the **exact planted-foot drift metric** (`fraction of labelled planted-foot intervals with ground-relative drift > 5% of foot length; target < 5%`). Extraction survives **only** if it saves **`>= 25%` animator labour** at matched blinded style/contact rubric across all 10 pairs (`<= 1d` 5-shot occlusion spike first, `B3-4`).

---

## 3. Footage Data Extraction & Training Provenance (`Fixes B3-5`, `C-13`, `C-14`)

| Pipeline Stage | Permitted Tools (Version-Pinned) | Guardrails & Temporal Sampling (`B3-5`) | Gate & Strict Prohibitions |
|---|---|---|---|
| **Shot Indexing** | `TransNetV2` (`MIT`, [GitHub](https://github.com/soCzech/TransNetV2)) / manual cut log | `30–50` rights-cleared shots (`no archive ingest in baseline`) | Zero shipped episode pixels, frames, or splats. |
| **Cut-Windowed VLM Annotation (`Fixes B3-5`)** | Open `Apache-2.0` `Qwen3-VL-8B` ([HF Card](https://huggingface.co/Qwen/Qwen3-VL-8B-Instruct)) + human curation | Feed **cut-bounded windows sampled at `>= 4 fps` + contact keyframes** (proposed sampling, not a guaranteed model default or sufficient temporal resolution); separate `observed` vs `inferred`; whole-episode holdouts | **STRICT BAN:** Zero Opus, GPT, or Gemini outputs/pseudo-labels; ambiguous weights/dataset permissions halt ingestion (`C-13`). |
| **Gold Retrieval -> Deferred Tuning** | Cleaned BeatScript RAG (grows only for observed breadth failures; `100–200` cap ceiling) | Retrieval-only runtime (`<= 4k` total budget split per `C-26`) | No fine-tuning in 90-day baseline; later tuning needs cleared lineage + **`>= 10pp`** held-out gain (`C-13`). |

- **Pilot Gate (`C-14` Integrated):** On the `30–50`-shot cleared sample, measure full-rewrite rate (`< 50%`), **median matched boundary error≤0.5s plus timing tails**, **missed-event rate**, **action-label accuracy≥80%**, and net total hours (`>= 25%` labour savings vs manual authoring). Failure triggers immediate fallback to manual gold-scene authoring (spent setup/annotation cost remains recorded).

## Data contracts and quality failure modes

**Opinion:** Index each cleared shot with source/version/time range, camera-cut boundaries, actor visibility and permissions. Keep segmentation masks, image-space joints, inferred camera, root motion and rig-retargeted motion as separate artifacts with confidence and human corrections. A plausible 2D track does not uniquely recover 3D camera/root motion or hidden contacts. Bear's anatomy and stylized Masha proportions require a manual reject option; do not force a human skeleton fit.

**Opinion:** Compare annotation/editing total time, including setup, rejected shots and retarget cleanup. Corrected labels record what was observed versus inferred behavior; train/validation/test splits are by entire source episode and distinct scene, not adjacent frames. Labelled root/contact trajectories must pass rig-scale and floor checks before import. Synthetic renders are useful controlled probes, not proof of real-footage accuracy. No fine-tuning job, GPU-hour estimate or required dataset size is established here; training remains outside the baseline and needs a separately costed, permitted dataset and held-out improvement gate.



**P12 C-12 — opinion:** Face preference and series likeness are different. Keep≥14/20 majority preference as an inexpensive improvement screen only. A likeness claim additionally needs approved reference turnarounds/footage, a reference-anchored comparison on20 distinct scenes and≥10 independent adult raters per scene, randomized sides, ties not wins. Report scene-majority counts, per-rater results and agreement; do not treat200 correlated judgments as200 independent scenes. A proposed conservative screen is≥15/20 scene-majority wins; a Wilson lower bound above50% on those20 scene units is descriptive only, since shared raters/episodes create dependence. No population superiority claim. Under an independent50/50 binomial null,≥14/20 occurs about5.77%; that calculation is not an empirical error rate for this test. Instrument sanity-check: six available raters must prefer an intact over a deliberately degraded face in≥90% of preregistered comparisons. Passing this easy check does not prove likeness validity. If staffing/reference permissions fail, report improvement only.

**P12 C-13 — opinion:** Record weight training provenance as well as runtime dependencies for MoCapAnything V2. Removing Truebones/BRIA files at runtime does not resolve whatever terms may apply to the released weights. [Repository](https://github.com/phongdaot/MocapAnything). Seek clarification of actual intended use if the register is ambiguous; keep that inference path off the production plan. Do not automatically call it “analysis-only permitted”: research/analysis still needs an applicable permission. Authored motion remains the production fallback.

**P12 C-14 — opinion:** VLM timing requires its own gate: against manually timed cleared clips, median matched beat-boundary error≤0.5s and≥80% action-label accuracy, plus missed/spurious event counts and tail timing error. A uniformly offset label can pass a rewrite-rate test yet fail comedy. If timing fails, model may suggest beat semantics while humans time them; if total labor savings also fail, use manual authoring. No subsecond cartoon timing capability is established by the [Qwen3-VL card](https://huggingface.co/Qwen/Qwen3-VL-8B-Instruct).


**P15 clarification:** Neutral-head work tests deformation and integration only; it cannot satisfy Masha likeness or unlock Masha-specific expansion. The reference-anchored test waits for cleared character/reference material. SAM2 code/checkpoints are Apache-2.0 per its [repository](https://github.com/facebookresearch/sam2), but input footage and corrections need their own permissions. Sampling≥4fps is a proposed starting point; manually inspected contact frames and native-frame timestamps govern fast events. Five-shot setup feasibility is not a completed ten-shot labour comparison.


# S5 — Voice, Lip Sync, SFX, and Music (v3)

**Owner:** Member B (P14 Round 3 revised; addresses **A-14, A-15, A-22, B3-1, B3-2** alongside v2 fixes `A-12, B-1, B-2, B-7, C-15, C-18`).  
**Labels:** **Fact**, **Estimate**, **Opinion**, **Owner constraint**.

---

## 1. Current Baseline & Child-Voice Red Lines
- **Fact (Code Baseline):** Playback uses **MiniMax Speech 2.8 HD** (`Lively_Girl`) via Cloudflare Worker/Durable Object cache (~$0.0001/char non-invoiced repo estimate; `10,000` char runtime allowance = `~$1`; historical total voice budget cap = `$2`, [voice-integration/README.md](../../docs/voice-integration/README.md)). However, [speech.ts](../../src/shared/speech.ts#L48) hardcodes `emotion: 'happy'`, [dialogue.ts](../../src/compiler/dialogue.ts#L48-L65) distributes text-derived visemes uniformly over `(dur - 0.3s)`, and Bear/Wolves use synthesized cues only.
- **Product Rules (Never Waived):** **Never clone actual series child performers** (Alina Kukushkina, Varvara Sarantseva, [RBTH](https://www.rbth.com/lifestyle/332622-who-are-voices-behind-masha-and-the-bear)) or train speech models on episode vocal audio ([PROTOCOL.md](../PROTOCOL.md)). Commissioned adult or designed synthetic RU/EN speech is the baseline candidate, subject to permissions; recruiting any new child performer remains gated on specialized minor-talent contracts, the age/capacity and representative-authority assessment in `S6`, and full `S6` compliance clearance.
- **Fact (Terms):** ElevenLabs Professional Voice Cloning requires speaker voice verification (this vendor process does not itself determine legal biometric classification) ([ElevenLabs](https://elevenlabs.io/docs/help-center/product/voices/voice-cloning/can-i-create-a-professional-voice-clone-of-someone-elses-voice)), barring episode audio cloning.

---

## 2. Russian-First Voice Synthesis & Emotion Conditioning Fix (`Fixes A-14, A-22, B3-1`)

| Candidate / Component | Exact Architecture, Checkpoint & Limits | Exact Licence Audit | Role & Boundary |
|---|---|---|---|
| **Qwen3-TTS (`1.7B VoiceDesign`, `CustomVoice`, `Base`)** ([GitHub](https://github.com/QwenLM/Qwen3-TTS), [1.7B Card](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign)) | **Fact (`A-14`/`B3-1`):** `VoiceDesign` exists **only at `1.7B`**. `Base` (`0.6B`/`1.7B`) is a zero-shot cloning/fine-tuning foundation model **with NO `instruct` emotion-control wrapper** (documented instruction control exists in `1.7B VoiceDesign` and `1.7B CustomVoice`; do not assume it for every0.6B variant). Author `~97 ms` TTFA is not MaBear latency; single-GPU throughput/memory under load is unmeasured. | **Apache-2.0** (code + open weights, RU + EN) | **Emotion-Anchor Fix (`B3-1`):** Do not assume a single reference supplies acting control. Compare a single approved-reference baseline with (a) `Base` conditioned on **`5–6` distinct emotion-tagged `1.7B-VoiceDesign` reference anchors** (`happy`, `calling`, `impatient`, `whisper`, `pout`), vs. (b) `CustomVoice` presets, vs. (c) commissioned adult talent. Drop `Base` if emotion separation fails `>= 4/5` (`Spike 1`). **Zero free co-hosted `GigaAM` ASR assumed (`B-2`).** |
| **Commissioned Adult Performer (`B-7`)** | Studio recording of RU expressions (`happy`, `calling`, `impatient`, `whisper`, `pout`, `sleepy`). | Work-for-hire + synthetic-use & adaptation clause (`S2`) | **`$500–$1,500` `[unsourced]` covers initial RU audition + pilot bank ONLY.** Bilingual `EN`, pickups, and perpetual commercial synthetic-adaptation rights require separate quoted lines. |
| **MiniMax Speech 2.8 HD** ([fal API](https://fal.ai/models/fal-ai/minimax/speech-2.8-hd/api)) | Cloud MP3 (`256 kbit/s` -> **`~1.92 MB/min`** audio storage per `speech.ts` & `C-10`). | Commercial API; eligibility & data route require `S2`/`S6` clearance. | Eligible non-Russia baseline control only; re-encode cached finals to tested lower bitrate (`64–96 kbps`) only after listening approval. |
| **GigaAM ASR** ([GitHub](https://github.com/salute-developers/GigaAM)) | Russian Push-to-Talk ASR (`MIT`); accuracy on 5–7 yr disfluent child speech unmeasured (`B3-9`). | **MIT License** | Deferred post-core/consent (`S8`); raw audio deleted immediately post-transcription (`S6`). |
| **Animalese Babble (`Fixes A-22`)** | Optional pre-reader babble mode post-S6 clearance. | `animalese.js` code is **MIT**, while bundled `animalese.wav` carries **CC BY 4.0** ([LICENSE.md](https://raw.githubusercontent.com/Acedio/animalese.js/master/LICENSE.md)). | Record code vs. audio attribution obligations separately, or synthesize independently cleared original babble. |
| **Excluded Models** | `Fish S2-Pro` (Research Licence, [Card](https://huggingface.co/fishaudio/s2-pro/blob/main/LICENSE.md)); `F5-TTS` (`CC-BY-NC` weights); `Piper ru_RU irina` (`Unknown` dataset licence); `Seed-VC` (`GPL-3.0`, archived). | NC weights, unknown dataset provenance, or GPL complexity. | Excluded from simple default dependency chain (`S2`). |
| **Human Bear & Wolves Soundbank** | Custom recorded grunts, sighs, hums, snores, howls. | Original studio recording (`$0` runtime GPU). | Committed Final & Draft vocal layer (`0` TTS cost). |

### Stratified Identity vs. Acting Evaluation Gate (`Fixes A-14, B3-1`, `Answers A GAP #1 / B GAP #1`)
- Evaluate **voice identity consistency** and **emotional acting distinctness** **separately** across `10–30` RU sentences covering **`ё`/stress/OOV words (`C-18`)** in **three explicit styles (`neutral`, `excited_call`, `whisper`)** plus `10` EN regressions on identical text (`native RU panel >= 4.0/5` on **both** identity and acting in **every** style, zero altered words). Failure on any style disqualifies arbitrary expressive synthesis on `Base` and locks either commissioned adult talent or a finite cleared phrase bank.

---

## 3. Lip Sync, Stratified Aligner Interface & Export Screening (`Fixes A-15, B3-2`, `B-1`, `A-12`)
- **Opinion (`B-1` Retained):** Exclude `NVIDIA Audio2Face-3D` (`NVIDIA Open Model License`, [License](https://www.nvidia.com/en-us/agreements/enterprise-software/nvidia-open-model-license/)) from Sber/Russian default paths due to US BIS export-control/sanctions terms and `Audio2Emotion` limits unless trade counsel clears applicability in writing.
- **Concrete Audio-to-Rig Interface (`Fixes A-12`, `S3` Order Lock `B3-7`):**
  1. `AudioManifest` runs **before** `FinalManifest` physics baking (`S3`), locking decoded PCM/MP3 clock durations onto `60 Hz` `CompiledScene` integer ticks (`VisemeTrack[]`: `tick`, `visemeId`: `rest|MBP|FV|AI|E|O|U|wide`, weighted blendshape map onto `generated.ts` / `S4` head targets with zero orphan channels).
  2. **Pinned Russian MFA Aligner + G2P OOV Dict (`Fixes A-15, B3-2`, `Answers A GAP #2 / B GAP #2`):** Pin `MontrealCorpusTools/russian_mfa` (`CC-BY-4.0`, [HF Card](https://huggingface.co/MontrealCorpusTools/russian_mfa), [MFA Docs](https://montreal-forced-aligner.readthedocs.io/en/latest/user_guide/workflows/alignment.html)). Because `russian_mfa` explicitly warns that adult-speaker training may align child speech poorly; high-pitched/expressive synthetic performance is an additional unmeasured domain, pair MFA with a **Russian G2P OOV lexicon + explicit stress/`ё` markers** covering cartoon interjections (`"ой-ё-ёй"`, `"мяу"`, `"бух"`).
  3. **Stratified `1`-Day Pass Gate (`Never Pooled`):** Evaluate `20` approved synthetic RU lines **stratified by style** (`neutral`, `excited_call`, `whisper`) against manual bilabial closure timestamps: require **`p95` closure error `<= 100 ms`, `< 5%` `<unk>` OOV drops, and zero missed closures in EVERY style**. Failure in any style routes cleanly to the **finite manually phoneme-timed line bank**—never uniform text timing (`dialogue.ts:50`).

---

## 4. SFX, Ambience & Music (Both **DECIDED** in P4)
- **SFX & Ambience — `DECIDED A`:** Baked `FinalManifest` contact ticks + Draft collision cues + human Bear/Wolves reactions ([audioCues.ts](../../src/compiler/audioCues.ts)); `0` seek/speed desyncs. Stock `Demucs` separates only `vocals/drums/bass/other` and grants no audio reuse rights.
- **Music — `DECIDED B`:** Original composed/licensed stems and beat accents ([music.ts](../../src/engine/audio/music.ts)), starting with approximately12dB music-bus attenuation under speech (to be adjusted by native intelligibility review; not an already verified speech/music ratio); zero imitation of series score (`S2`).

**P15 preserved interface/permission rules:** Preserve decoded source sample rate and sample indices; resample explicitly only where needed, then convert to downstream60Hz ticks. MFA requires exact audio/transcript and a compatible pinned dictionary/acoustic model; alignment is not transcription or pronunciation assessment. Native RU review checks words/stress; a separate qualified EN reviewer handles English. Record normalizations/G2P corrections and missing/extra events. A low OOV percentage never permits altered or unintelligible accepted dialogue. [MFA card](https://huggingface.co/MontrealCorpusTools/russian_mfa).

**Opinion:** Multiple independently designed emotion anchors may change speaker identity; pin reference/checkpoint hashes and test identity across sessions and styles before adopting them. Do not name actual series performers in voice-design prompts. All approved references are original synthetic or specifically permitted adult recordings, never series child audio. The finite performed/manually timed bank exposes only its supported dialogue; one recording session does not solve arbitrary speech. NVIDIA eligibility review cannot waive applicable law. Recorded cues avoid runtime TTS inference but still have acquisition, delivery/storage and licensing costs. Any babble/child comparison waits for S6 clearance and staffing.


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

# S7 — Hosting and cost model (v3)

**Owner:** C. v3 starts from FINAL2 S7 (A's integrated text, kept except where marked). **Round-2 fixes:** C-1/C-2/C-3/C-10, B-2/B-3/B-9, A-9. **Round-3 fixes:** C-26 (token budget per component), C-27 (repair rate), C-28 (domestic backend line), A-21 (capacity labelling), A-19 (cost denominators, adopted here as well as in S9). All figures below are scenario calculations, not an executed Russia workload. Prices are facts at cited sources; performance/capacity and utilization are unmeasured. Final costs are incremental to existing approved drafts; new-session drafting is added.

## Prompt size invalidated the earlier cheap-draft forecast

**Fact:** The [kitchen-bench logs](../../docs/kitchen-bench/director/summary.json) show a 19,576-token prefix plus 784–815 input and 528–938 output tokens under the historical tokenizer. A [smoke run](../../docs/expansion/director-smoke.json) used a 17,653-token prefix. Those are historical measurements, not GigaChat token counts. Managed GigaChat tariff rows do not advertise a cache-read discount; confirm actual billing before assuming one. v1's 2,000-input arithmetic was correct but unrepresentative of this existing prompt.

|Price input (fact)|Rate|Source / boundary|
|---|---|---|
|Managed GigaChat3-10B-A1.8B|12.20 RUB/M input and output, VAT included|[Tariff items153–154](https://cloud.ru/documents/tariffs/evolution/foundation-models); managed3 is not proven identical to open3.1|
|Managed GigaChat4 37B|45.01 RUB/M input;185.06 output|Same tariff items566–567|
|Managed GigaChat3 Pro|73.0292 input;176.3876 output RUB/M|Same tariff items293–294|
|Cloud.ru Whisper|0.0061 RUB/audio second|[Tariff](https://cloud.ru/documents/tariffs/evolution/foundation-models)|
|Conversion|82.7717 RUB/USD, Dec11,2026|[CBR](https://www.cbr.ru/currency_base/daily/?UniDbQuery.Posted=True&UniDbQuery.To=11.12.2026); not future FX|
|L4 reference, non-Russia only|$0.44/h Community; $0.69/h Secure|[RunPod](https://www.runpod.io/gpu-models/l4); no domestic eligibility/price inference|
|Workers/R2, non-Russia reference|$5 Workers minimum; R2 $0.015/GB-month, $0.0185 new subscriptions Jan1, existing Mar15,2027; operations extra|[Workers](https://developers.cloudflare.com/workers/platform/pricing/), [R2](https://developers.cloudflare.com/r2/pricing/)|

**Opinion:** Supplier/operator ownership, model licence chain, applicable sanctions, data flow and payment eligibility must pass S2 review before purchase. An open-weight candidate on other infrastructure is not automatic exemption. Model/tariff changes require rechecking; no unconfirmed free Sber access in the base case.

## Comparable direction scenarios

**Estimate:** Three paragraphs per newly directed minute; current proxy 20,400 input+700 output; compact target **4,000 total input+600 output**, including schema, system, context and request. The P9-C draft used 4,000 prefix+800 request; this synthesis uses total input consistently. Compaction must retain quality and safety. Output maxima/reservation costs differ from these means.

|Route|Scenario tokens in/out|USD/paragraph|USD/new minute, director only|
|---|---:|---:|---:|
|Managed10B current proxy|20,400 /700|0.003110|0.009330|
|Managed10B compact target|4,000 /600|0.000678|0.002034|
|Managed37B current proxy|20,400 /700|0.012658|0.037975|
|Managed37B compact target|4,000 /600|0.003517|0.010550|

**Opinion:** Test prompt compaction first. Self-hosted prefix caching may save repeated prefill work; it does not erase decoding, attention/KV memory, cold misses or idle GPU costs. Measure hit rate, queue latency and bill before choosing it. No self-hosted per-minute forecast is claimed. Exact quality and capacity equivalence between routes is unproven.

**Opinion — token budget per component (C-26), proposed:** schema and safety rules ≤1,500; characters, places and actions the request touches ≤1,000; retrieved reviewed beats ≤1,000; the child's request and recent context ≤500 (total ≤4,000). The compact-prompt probe (S8) counts each part on the chosen tokenizer. If three retrieved examples don't fit, retrieve one example or a short summary; never drop safety rules to make room.

**Estimate — repair and retry rate (C-27):** the per-paragraph figures above assume one call. Exact director cost is the sum of actual billed input/output tokens for primary, repair and retry calls. The approximation (1 + repair rate + retry rate) × mean primary-call cost is valid only if those call types cost the same; measure each separately. At a20% repair rate with equal-cost repairs [illustrative, unmeasured] the compact 10B director rises from $0.002034 to about $0.00244 per new minute. The metered week reports both rates.

**Opinion — what "per minute" divides by (A-19):** record three durations separately: *attempted* seconds (everything generated, including rejected or repaired output), *accepted playable* seconds (unique seconds a user kept in a draft), and *published* seconds (unique seconds in parent-approved finals). Cost per accepted minute = all expense for the session, including failed and repaired calls ÷ accepted playable minutes. Report incremental Final cost separately from full creation-session cost. Replays add no accepted minutes; user debits and supplier expense are reported separately.

## Modes and monthly sensitivity

|Mode|Variable scenario USD/min (estimate)|Limits|
|---|---:|---|
|New Draft, compact10B|0.003–0.005 planning allowance|Director alone0.002034; room for a mix of novel/cached speech, repairs and optional ASR is unmeasured. Text-only baseline; 20s ASR adds0.001474 when enabled|
|New Draft, current prompt|0.010–0.012|Full prompt cost; already fails typical target before fixed costs|
|Incremental ordinary Final|0.002–0.01 Qwen scenario;0.01–0.05 premium voice allowance|Unmeasured TTS throughput/yield; device final picture; existing draft reused|
|Offloaded engine export|0.04–0.35 [unsourced planning allowance]|Only separately priced credits after measured accepted output/queue cost|
|Neural final|0.25–1.00 [unsourced planning allowance]|A target/screening envelope, not a demonstrated Wan price; rejects and retakes included|
|Replay/watch|No new generation|Storage, delivery, operations and moderation remain costs|

**Opinion:** Use S5’s identity-and-acting comparison: original synthetic-reference Base, multi-anchor Base, documented1.7B CustomVoice controls or a permitted adult bank. No candidate has passed;0.6B variants are separate configurations. Multi-anchor creation and rejected takes cost money too. The unmeasured price allowance must be rechecked on the actual serving checkpoint. Measure throughput, memory, cold/warm queues and accept rate; no free co-hosted ASR assumption. [Model family](https://github.com/QwenLM/Qwen3-TTS).

|Monthly workload|Draft/final minutes|Current-prompt variable total|Compact-target variable total|
|---|---:|---:|---:|
|Light|20 /1|$0.202–0.250|$0.062–0.110|
|Typical|100 /4|$1.008–1.240|$0.308–0.540|
|Heavy|400 /15|$4.030–4.950|$1.230–2.150|

**Estimate:** These totals are draft range×minutes + incremental Qwen final range×minutes. Fixed reserved capacity is reconciled separately below. No claim a real workload has this speech/cache mix. A compact37B fallback costs **$1.055 for direction alone** over100 minutes; with20s ASR/min it reaches $1.202 before draft voice/final/retry costs. The fallback therefore breaks the $0.55 typical variable ceiling at that usage. Re-price and cap or choose another tested route; never silently fail over to expensive generation.

**Opinion:** Proposed ceiling typical≤$0.55, heavy≤$1.50 variable with positive full margin. Heavy's lower compact scenario passes, upper fails; neither unlimited inference nor a generic ten-minute daily cap is justified. Formula: allowed new draft minutes ≤floor((available monthly variable budget − final allowance − other variable charges)/measured marginal draft rate), with per-day smoothing and server reservations. Example: $1.50 minus15 finals×$0.01 leaves $1.35; at$0.005/min, **270** new minutes/month before any other variable charge. Actual caps use measured tails and fully loaded budget, not this illustration.

## Fixed capacity, payments and storage

**Estimate:** One reserved reference L4 costs730×$0.44–0.69=$321.20–503.70/month. This replaces its already-counted busy-time TTS allocation, never adds to it twice. On-demand uses billed usage instead. Domestic Russian GPU, app and storage quotes remain a Week1–2 requirement; no such quote was obtained here.

|Paying users|Reference L4 allocation/user-month, replacing its usage allocation|
|---|---:|
|100|$3.21–5.04|
|1,000|$0.321–0.504|
|10,000|$0.032–0.050|

**Opinion — capacity, not division (A-21):** the per-user rows above divide one reference card's bill by a user count. They aren't a capacity forecast. Required replicas depend on peak concurrent synthesis, per-replica throughput and memory, and the queue latency allowed. Measure per-replica real-time factor and memory under concurrency, and model arrival bursts with a bounded queue, before claiming any per-user cost at scale. RunPod is a non-Russia reference, not a domestic quote.

**Estimate — domestic backend (C-28):** a Russia-region pilot needs its own application hosting, database, object storage, secrets and monitoring (S3 §3). No quote exists; obtain one by Day 14 alongside the GPU quote. The $200-900 infrastructure line in S1 and S8 excludes this backend, and S8 must budget its build hours if Ilya chooses a Russian pilot region (S11 decision 5).

**Estimate [unsourced]:** At a hypothetical $1,500–2,200 monthly self-hosted director bill, price-only crossover with10B's flat rate is roughly10.2–14.9B billed tokens/month; compact4,600-token calls imply about2.2–3.2M paragraphs. This is not a throughput or profitable-scale forecast: operations, idle/caching behavior and equivalent quality are unproved. No H100 reservation in the pilot.

**Fact / estimate:** The source speech setting is256kbit/s, implying1.92MB/min before container overhead. One million one-minute audio tracks≈1.92TB; at$0.0185/GB-month≈$35.52/month, excluding scene/video, replicas and operations. [Source setting](../../src/shared/speech.ts), [R2](https://developers.cloudflare.com/r2/pricing/). Re-encoding must pass listening tests; storage savings are not assumed without measured encoded files.

**Fact:** Google Play billing is paused for users in Russia, with changed billing-policy applicability. [Google](https://support.google.com/googleplay/android-developer/answer/11950272?hl=en). **Opinion:** Obtain an actual Russian payment-rail quote (channel billing, acquiring or another eligible rail); the council chose none. The 15–30% store deduction is only an unsourced non-Russia illustration, not a Russian fee. Licensing, refunds, taxes, moderation/review, support, backups, payment and fixed app costs remain outside the AI subtotal. No positive full margin has been demonstrated.

**Gate:** Measure exact-token compact/long quality first, then a representative metered week of tokens, speech seconds, retries/rejects, cache misses, capacity, moderation and stored/delivered bytes. Reconcile usage against bills; publish uncertainty and 37B fallback sensitivity. The compact scenario becomes forecast only after it works. Otherwise narrow scope/allowance or stop; cheap token prices alone do not make the subscription viable.

**P15 accounting clarification:** Scenario minutes above assume accepted draft demand and do not establish a measured yield. Actual forecasts use S9's attempt/accepted/published denominators, repair token distributions and unsuccessful users. Peak replicas and domestic fixed hosting must be quoted separately. Legacy-viewer migration/video fallback (S3) adds storage, review and possibly encoding; no fallback-video cost or free rendering is assumed. If the service cannot afford a fallback, it cannot promise perpetual replay availability.


# S8 — First90 days: December14,2026–March13,2027

**Opinion:** This is a conditional experiment plan, not a delivery commitment. Phase dates account for the known [Russian statutory holidays](https://www.consultant.ru/document/cons_doc_LAW_34683/98ef2900507766e70ff29c0b9d8e2353ea80a1cf/) including January1–8; actual supplier availability and transferred workdays must be checked. Day30 becomes a checkpoint, performance acceptance moves to Day40, breadth/cost to Day69. Missing staff/permissions may still force a stop or later delivery.

|Phase / dates|Deliverable and accountable role|Gate and cash boundary (proposed)|
|---|---|---|
|1:Day1–14, Dec14–27|Ilya chooses pilot region/cohort; counsel contract/title/vendor/data memo; engineer baseline, compact prompt and metering probes; quote artist and applicable domestic hosting/payment|Day14: no uncleared demo; quote-dependent first-tranche allocation≤$2000 counsel+≤$300 compute; reserve≤$2700 narrow face trial only if permitted. Before memo, only independently cleared non-confidential presentation material, otherwise postpone|
|2:Day15–40, Dec28–Jan22; Jan12 Day30 checkpoint|Engineer+artist face channels; native director voice/aligner screening; complete-plan RU director; device probe; region skeleton if selected|Cumulative first tranche≤$5000 conditional on quotes. Day40: scripted20-scene face preference≥14/20; separate cleared-reference likeness screen; per-style voice/timing and compact quality/latency tests. No arbitrary expressive-voice claim if only bank passes|
|3:Day41–69, Jan23–Feb20|Animator reviewed clips; engineer/ML optional cleared extraction compared with authoring; native performer/voice review;50-prompt breadth and one-week costs|Day69:≥35/50 unseen RU requests acceptable without new clips; motion automation≥25% labour savings or manual fallback; identity/acting≥4/5 per style; typical≤$0.55/heavy≤$1.50 variable plus separately positive full margin. Broader spending only within approved quotes|
|4:Day70–90, Feb21–Mar13|Engineer final bake/validation/replay, authorization/deletion/metering; counsel remaining launch gates; adult reviewers assess finals and repeat creation|Day90 readiness or stop: zero critical failures in defined auth/moderation suite, no unapproved artifact publication, measured economics and staffed operation. Adult proxy behavior is not child retention; child pilot separately gated|

**C-24/C-25 clarification:** Early artist reservation may use an independently cleared neutral head, not a “Masha-like therefore IP-neutral” shortcut. Neutral-head success proves deformation/integration only; Masha likeness waits for approved references and character work. Twenty scripted face fixtures are independent of director generation. All cash commitments remain conditional on contract/work-product permission, quotes and Ilya's budget; the council has not hired anyone. Full voice buyout/EN work requires separate quotes after the performance gate.

## Bounded discovery probes, merged rather than fifteen extra days

**Opinion:** Each row is capped at one working day with permitted inputs, environment and reviewers ready; inability to set up or finish is a recorded infeasibility, never a pass. Broader evaluation and implementation take separate WBS time. Select the minimum critical probes before spending; reuse fixtures across rows.

|Probe / finding IDs|Experiment and fixed pass rule|
|---|---|
|Director, compact packing and adapter A-18/B3-6/C-21/C-26|One pinned eligible endpoint, same30RU+10EN long/compact prompts; all executed schemas valid after≤1 repair,≥27/30 RU and≥9/10 EN intent; zero critical emitted violations and no higher noncritical violations.≤4000 total tokens by bucket; no unsafe/truncated prefix execution. Separate repaired/unrepaired/all-request p95 movement and intelligible speech≤5s target; failure rejects cheap/fast claim|
|Voice identity and acting A-14/B3-1|10 RU sentences × neutral/call/whisper using documented APIs, one-reference baseline versus candidate anchors/CustomVoice or approved bank; native identity and acting each≥4/5 per style, unchanged words, all expense logged. Independent EN follow-up for acceptance|
|Actual-audio alignment A-15/B3-2|20 approved synthetic RU lines, OOV/ё/stress cases, manual closure reference; each style p95≤100ms, no missed closures/invalid rig channels and accepted words correct. OOV diagnostics<5% is secondary; fallback finite manually timed bank|
|Face instrument C-12/C-25|Six available adult raters prefer intact versus deliberately degraded faces in≥90% preregistered comparisons; report disagreement. This only checks obvious sensitivity; full20-scene likeness study remains separate|
|VLM/mask feasibility B3-4/B3-5/C-14|Small cleared sample with manual timing, at most10min; pinned cut windows, proposed≥4fps plus contact frames; median matched boundary≤0.5s,≥80% action labels, all missing/spurious/tail errors reported. Test SAM2 adapter or manual masks; no claimed drop-in compatibility|
|Motion/provenance C-13/B3-4|Clear full weight/dependency/data terms, inspect10 shots, retarget at most2 clips in remaining day; unclear rights/unusable contacts stop automation. Full ten-shot labour comparison is separately budgeted and includes setup/rejects|
|Device/export A-7|Named three-device fixtures:60s core median≥30fps/p95frame≤50ms;720p export≤3×duration/A-Vdrift≤100ms or explicitly replay-only. Record codec/muxer and thermal failures|
|Jobs/access/ledger A-3/A-4/A-19/A-20|100 duplicate submits plus restart/lost-ack/cancel/cross-account requests;≤1 logical upstream submission/user debit per key; unknown outcomes held for reconcile; unauthorized access0. Ten cost fixtures trace exact artifacts and reconcile actual expense and unique denominators|
|Audio-first bake and validator B3-7/C-22|Five scenes with1.5×longer speech and ten seeks; preserve specified overlap/action/dialogue;≤1cm transform/≤1frame event drift.20 forged and20 genuine manifests:20/20 forgeries rejected,0/20 genuine rejected. This tests event checks, not all malicious rendered pixels|
|Replay revision C-23|Five old episodes on pinned/new viewers; same event/prop/dialogue sequence with stated positional/timing tolerances. Re-bake is new approval revision; fallback video availability and storage cost recorded before retiring viewer|
|Peak voice capacity A-21|Novel lines at concurrency1/2/4 on eligible hardware with bounded queue; published concurrency has0OOM and proposed p95voice-stage≤1.25s, otherwise reject five-second plan. Report aggregate throughput, queue tails, replica costs and accept yield|
|Domestic skeleton C-20/C-28/C-30, only if R chosen|One vetted host:auth, durable idempotent job and object storage; pass duplicate-submit and authorization fixtures, document every data/log/backup region and quoted cost. One-day skeleton is not production deployment|

**Disposition of C streamed-beat proposal:** Deferred. The baseline validates the complete bounded plan; text streaming may show progress, but early execution requires a separately proven chunk-commit/global-constraint protocol. Do not replace the requested-motion/speech metric with an easy idle movement. **Optional neural/Spark probes:** post-core only, separate quote and permission; no extra first-tranche obligation (S3).

## Budget and founder capacity

**Estimate [unsourced planning]:** Baseline external cash $7000–37000:120–240 art/animation hours×$40–100,16–40 audio hours×$50–100,8–20 counsel hours×$150–400 and$200–900 batched infrastructure. Rounded envelope excludes rights fees, taxes, founder labour, unquoted synthetic-use buyouts and domestic backend hosting/build fees. It is not a set of vendor offers. Early≤$5000 is a staged cap that may require smaller scope or stopping; it is not a claim all services fit. No24/7 H100 purchase.

|Founder work package|Planning hours, existing-stack branch E|Dependencies / scope|
|---|---:|---|
|WP1 complete-plan contracts, adapters and compact quality|48–72|No streamed execution baseline; source/weight/runtime manifest|
|WP2 auth, durable jobs, safety and metering|48–72|Account authority, idempotency/reconciliation and storage lifecycle|
|WP3 face/audio/recompilation/bake/validation|64–96|Includes16–32 morph integration hours; artist and native review access|
|WP4 devices, export and replay versions|48–72|Actual hardware/codec probe and migration/video fallback policy|
|WP5 breadth, small corpus and evaluation|40–64|50 unseen prompts mandatory for breadth claim; extraction optional, authored alternatives|
|Stabilization reserve|72–104|Core defects, not a hidden feature budget|
|Total E|320–480|Unquoted, unstaffed; must fit actual calendar|
|Additional domestic backend R|40–80|Total before cuts360–560; separate hosting/procurement cost, not free reuse of E|

**Opinion:** A480h ceiling for R is not established by saying “cut optional work”: remove priced extraction/automation work, narrow scope or extend timing against an engineer's revised estimate. Do not remove the50-prompt acceptance test, safety, core contracts or required margin to claim the same product. At the high endpoint R needs at least80h real reduction or additional capacity. One region only; PTT, second region, splats, neural finishing and training stay deferred. Ilya selects budget/staffing; Day90 can end with an honest stop.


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
| `roadmap_first_90_days` | none | BAKE-OFF + human | Dec14,2026–Mar13,2027 staged plan, Day30 checkpoint and Day40/69/90 stops | Unbounded fidelity promise; 16-week scope | Bound spending and learn before public launch. [Evidence](../p3/A-revision.md) | 78 | Day40 performance, Day69 breadth/cost, Day90 readiness | Dates cover90 inclusive days; 13 full weeks would be91 |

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



## Integration responsibilities and availability (A-11)

**Opinion:** These are roles to staff, not people already retained. Ilya confirms names, hours and quotes before committing dates. Engineer is the single runtime integration owner and can combine roles only with demonstrated capability; otherwise narrow the scope. No council member has thereby promised human work.

|Deliverable|Accountable human role|Receiver / acceptance evidence|Availability needed (planning, unquoted)|
|---|---|---|---|
|Typed scene/job contracts and metering|Engineering lead|Artist/audio adapters and reviewer; schema, duplicate/retry/access fixtures pass|Capacity reserved within S8 work packages, named before Day1|
|Head deformation / morph vocabulary|Technical artist|Engineering lead receives GLB, named channels, ranges, test poses and provenance; no orphan channels|Bounded quote before Day14; delivery before Day40 performance evaluation|
|Clips, contacts and transitions|Animator|Engineer receives fixed coordinate/clock convention, entry/exit poses and contact markers; held-out playback pass|Prioritize run/call/react/door interactions; expand after showcase passes|
|RU audio and mouth mapping|Native RU speech director plus engineer|Exact text/audio/sample clock/viseme channel map; manual closure and native acting judgments|RU audition/clearance before commission; integration allocation before evaluation|
|Jobs, region and data lifecycle|Engineering lead with counsel approval|Authorizations, secret boundary, deletion and fail-closed tests; supplier contract/region evidence|Before any child data or payment|
|Costs and release gate|Engineering lead, with Ilya business decision|One-week token/queue/capacity invoice reconciliation and staffing budget|Before pricing or pilot readiness claim|

**Opinion:** Missing artist blocks the face-fidelity claim; missing native reviewer blocks RU voice acceptance; missing eligible supplier blocks that hosted path. A still owns the report's tradeoffs, not these production sign-offs. B reviews technical risks; C maintains synthesis clarity. S8's WBS is the capacity plan; no extra unbudgeted integration work may be smuggled in as artist labor.

**P9 findings addressed:** A-11, A-10/B-6 integration consequences. GAP answer: no available builder/team is proven; scope and calendar become commitments only after Ilya allocates people and quotes.

## Release evidence and operational ownership

**A-20 / opinion:** Engineering lead delivers a release manifest with exact source/build identifiers; model/weight/tokenizer/chat-template hashes; inference precision, serving/parser and sampling settings; acoustic model, pronunciation dictionary and viseme-map revisions; asset/rig/compiler versions; environment/container and relevant CUDA/runtime dependencies; browser codec/muxer path; rights/use/territory records; target device/hardware; acceptance fixtures/results and rollback instructions. It records approved synthetic-reference provenance without exposing private audio. A family name or model-card URL alone is insufficient. Isolate incompatible service environments and require a clean-environment smoke replay before any candidate is called deployable.

|Handoff|Owner|Acceptance|
|---|---|---|
|Director service|Engineer|Pinned parser/config, bounded output/deadline, malformed/truncated response rejection; actual billed usage|
|Voice/alignment|Engineer + native RU director|Stable reference/version, documented control path, per-style identity/acting/timing; no assumed Base instruction API|
|Cost/capacity|Engineer|Attempt/accepted/published ledgers reconcile; measured peak replica model; user debit distinct from provider expense|
|Region/backend|Engineer + counsel, Ilya budget decision|One selected permitted pilot cohort, domestic quote/work package when required; no implicit second backend|
|Manifest/publication|Engineer + reviewer|Backend validation plus artifact review and parent authority; exact approval binding, revocation and replay-version policy|

**Opinion:** No named engineer, reviewer or supplier is retained by this document. These handoffs consume S8 capacity and require a quote/availability decision; a missing role means narrower scope or delayed acceptance. A owns synthesis until the final council re-election, then the elected SRI owns morning defense. No council score proves implementation skill.

# S11 — Risks and decisions for Ilya (v3)

**Owner:** C. v3 starts from FINAL2 S11 (A's integrated text, kept except where marked). **Round-2 fixes:** C-6, C-7; carries C-1 to C-4. **Round-3 fixes:** C-29 (workshop before Day 14), C-30 and C-20/C-28 (pilot region and backend), C-24 (holiday calendar risk). Labels: **fact**, **estimate**, **opinion**. Ranked by likely damage (opinion), not quantified probabilities.

## 1. Risks

| # | Risk | Evidence / uncertainty | Mitigation and trigger |
|---|---|---|---|
| 1 | **Ilya's Animaccord contract bars selling or showing MaBear** (new) | Repo: "Confidential prototype built under contract for Animaccord. Not for public release." ([CLAUDE.md](../../CLAUDE.md)). S2 §1 | Counsel reads the contract first (Day 14 memo item 1). Until cleared, no Masha content and no Animaccord-funded code in any third-party demo |
| 2 | Character title or intended-use permissions stay unclear | Case No. 02-7637/2026 unresolved in public reporting ([Pravo.ru](https://pravo.ru/news/265581/)). S2 §2 | Check the case card on Day 1 and monthly; stop uncleared Masha work; use a cleared pack |
| 3 | **Free drafts cost more than a subscription carries** (rewritten) | The measured director prompt is ~20k tokens per paragraph; at managed prices without a cache discount, a typical kid costs ~$1 a month in drafts alone. S7 §1, §5 | Phase 1 prompt compaction (≤4k) or a prefix-caching route; daily cap on newly directed minutes; trigger: typical > $0.55 or heavy > $1.50 variable |
| 4 | **Russian parent subscription payment rail unselected** (new) | Google Play billing paused in Russia since 2022 ([Play Console](https://support.google.com/googleplay/android-developer/answer/11950272?hl=en)). S7 §6 | Choose and quote a rail (Sber channel billing, RuStore, acquiring) before pricing tests |
| 5 | **Sanctions or vendor eligibility blocks the stack** (expanded) | Sberbank SDN-listed ([OFAC](https://ofac.treasury.gov/recent-actions/20220406)); GigaChat is Sber's; Cloud.ru was SberCloud. S2 §4 | Sanctions counsel in the Day 14 memo before money moves; conditional Qwen3-30B-A3B comparison on separately eligible infrastructure; no automatic legal/cost clearance |
| 6 | **Single-channel dependence on Sber** (new) | The deck relies on Sber for distribution, child IDs (Sber ID) and studio sources (Soyuzmultfilm) ([C's P0 summary](../p0/C-proposal.md)) | Keep the engine and packs channel-neutral; a non-Sber pilot path (original or another licensed pack); contract terms that let Ilya keep the platform |
| 6a | **The pilot region forces an unplanned second backend** (round 3) | The stack is Cloudflare-only; specified collection operations concerning Russian citizens’ data are restricted as stated with exceptions in S2/S6; a proposed work package now exists, but no supplier quote or staffed delivery exists. S2 §5, S3 §3, S7 | Decide the region on Day 1 (decision 5). If Russia: domestic backend quote by Day 14 and build hours in the WBS, cutting optional work. If the current stack: non-Russian adult testers and non-personal scripts only |
| 6b | **The Day 30 gate falls in the New Year holidays** (round 3) | 1-8 January are non-working days in Russia ([Labour Code art. 112](https://www.consultant.ru/document/cons_doc_LAW_34683/98ef2900507766e70ff29c0b9d8e2353ea80a1cf/)); the original Phase2 assumed availability across that holiday period; exact contracted working days are unverified. S8 | Reserve cleared neutral-head work if permitted; Jan12 becomes checkpoint, Jan22 Day40 performance gate, Feb20 Day69 breadth/cost gate; availability still controls |
| 7 | Child privacy or publication failure | Applicable law and data-flow classification unresolved; operator notification (152-FZ art. 22) and representative consent still to be built. S6 | Adult tests first; no child chat or open feed; parent-approved finals; deletion and adversarial gates |
| 8 | The cheap director lacks quality | Managed 10B vs open 3.1 mapping and RU results unmeasured; a compacted prompt may lose quality. S6, S7 §3 | Compare managed 10B, 37B and open 3.1 with long and compacted prompts; re-price if the fallback is needed |
| 9 | Finals have no perceptible value | No device or final-quality study yet. S3, S8 | Preference and correctness gates; drop the neural layer if it fails |
| 10 | Voice misses character acting | Cloning the series' child actors is forbidden; native listening needed. S5 | Designed voice or adult performer; RU pronunciation and delivery trial |
| 11 | Open-model permission mismatch | Code, weights, dependencies and datasets differ (SMPL, NC weights, revenue and MAU clauses). S4, S5 | Pinned artifact and use register; no private-use shortcut |
| 12 | Scope exceeds one builder | 320-480 engineering hours is unquoted planning. S8 | Narrow the first deliverable; release cash only after gates |
| 13 | Channel and price churn | Lucy removal; GigaChat channel migration; Cloud.ru can change tariffs unilaterally. S3, S7 | Provider-neutral director interface, pinned versions, fresh pricing before commitment |
| 14 | Council agreement mistaken for proof | No executed model or child study; audit rates are selective samples. S9, S10 | Keep BAKE-OFF status and independent human acceptance |

## 2. The Sber workshop (new; C-7)

**Opinion:** for the upcoming Sber pitch (the deck's "Ставка 1" and its 90-minute workshop):
- Demo only cleared platform code with a cleared pack; a non-Masha pack alone does not clear Animaccord-funded code. Show Masha only as private research, and only if counsel clears it under Ilya's Animaccord contract (risk 1).
- Pitch the platform: character packs, free drafts and paid finals, episodes stored as data. Offer a Soyuzmultfilm pack as pipeline proof, and say plainly that it proves the pipeline, not Masha fidelity.
- Correct the deck's claim that diffusion "failed" at OpenAI: reporting attributes Sora's shutdown to a refocus on business and coding before an IPO and to weak demand ([PetaPixel](https://petapixel.com/2026/03/24/openai-kills-sora-and-loses-disneys-1b-investment/)). The case for the engine stands on control, continuity and cost, which is enough.
- Treat Sber child ID as a possible identity integration only. It does not itself prove guardian authority, consent for each purpose, revocation or data-processing compliance; validate the actual API/contract and lifecycle under S6.

- **If the workshop comes before the Day 14 memo (C-29):** show only independently cleared, non-confidential slides and recordings without Masha or Animaccord-funded work product; do not run MaBear code, or postpone the live demo until counsel has read the Animaccord contract.

## 3. Decisions reserved for Ilya (with specialist advice where needed)

1. **Who owns MaBear's code and assets under your Animaccord contract, and may you show or license them elsewhere?** Answer this first (new).
2. Which IP pack, counterparty, uses and territories are permissible? A private demo is conditional on clearance too.
3. **Which pack do you show at the Sber workshop?** (new)
4. Which launch scenario and actual user, operator and data flows? Russia, US and other rules aren't one switch.
5. **Which region hosts the 90-day pilot: Russia (RU-first; needs a domestic backend, S7) or the current stack with non-Russian adult testers?** (round 3; C-30)
6. **Which payment rail for Russian subscriptions?** (new)
7. Is the $7,000-37,000 envelope acceptable, and can a $5,000 first tranche buy a narrow useful test? Quotes may require smaller scope.
8. Who owns runtime work, art, animation, RU voice acceptance and counsel? The council demonstrated analysis, not implementation.
9. What subscription price, daily allowance of newly directed minutes, included final minutes and credit price should be tested after metering?
10. Designed voice or commissioned adult performer? New child-performer work adds contracts and guardian and minor-data duties; the series' child actors stay excluded.
11. If free Sber access is offered, what written quotas, commercial terms, data location and training permissions apply, and does sanctions counsel clear it?
12. What counts as enough fidelity to proceed: perceptual improvement, studio likeness or formal studio acceptance? Record the gate before seeing results.

**Opinion:** Day 90 may validly end in "do not launch". That beats presenting incomplete rights, unmeasured capacity or an unaffordable service as a product. No release, purchase, recruitment or training job is authorised by this report.
# Round3 red-team ledger and changes since v2

**Fact:** Thirty findings: A9, B9, C12. Severity below is the original reviewer label, not a newly proven defect or empirical outcome. Owner triage is retained in p14; SRI synthesis qualifies overclaims explicitly. Every source section was read; no model, quote, child study or deployment was executed.

|ID|Original severity|Final disposition|Change / reason / location|
|---|---|---|---|
|A-14|MAJOR|ACCEPT|Separate identity/acting and actual documented API controls S5/S8.|
|A-15|MAJOR|ACCEPT|Per-style actual-voice alignment with manual ground truth S5/S8.|
|A-16|MINOR|ACCEPT|WHAM MIT code versus dependency/weight permissions; SMPL commercial route S4.|
|A-17|MAJOR|ACCEPT|Correct paper/tested hardware; no unsupported offload/Lite S3.|
|A-18|MAJOR|ACCEPT|Pinned adapter/mode/token/parser contracts S6/S10.|
|A-19|MAJOR|ACCEPT|Attempted/accepted/published accounting S7/S9.|
|A-20|MAJOR|ACCEPT|Runnable release manifest and accountable receiver S10.|
|A-21|MAJOR|ACCEPT|Peak replica/queue economics S7/S8.|
|A-22|MINOR|ACCEPT|MIT code versus CC BY4 audio S5.|
|B3-1|BLOCKER|ACCEPT|Base has no instruction wrapper; compare identity AND acting; anchors not proven fix S5.|
|B3-2|MAJOR|ACCEPT|Adult-domain/OOV caveat qualified, per-style closure and pronunciation S5.|
|B3-3|BLOCKER|PARTIAL|Optional neural commitment removed; reject unsupported categorical single-human/two-character failure assertion; no substitute pipeline selected (S3).|
|B3-4|MAJOR|ACCEPT|SAM2/manual-mask compatibility spike and provenance, not a drop-in promise S4/S8.|
|B3-5|MAJOR|ACCEPT|Explicit sampled/contact windows, native timestamps and timing/labour gates S4/S8.|
|B3-6|BLOCKER|PARTIAL|Keep pre-existing mandatory paired compact quality gate, add buckets/config; aggregate rule_hits rejected as output metric (S6/S8).|
|B3-7|MAJOR|ACCEPT|Audio then constrained recompilation then bake; no automatic physical guarantee S3.|
|B3-8|MAJOR|PARTIAL|Keep14/20 product screen; separate likeness and child UX; reject invented significance claim and automatic threshold change (S9).|
|B3-9|MINOR|PARTIAL|Post-core noisy/negation ASR testing accepted; training-age composition not established by cited source (S6).|
|C-19|MAJOR|ACCEPT|Existing BeatScript seconds, additive downstream ticks S3.|
|C-20|MAJOR|ACCEPT|Day1 region/cohort, explicit domestic effort/cost S3/S8/S11.|
|C-21|MAJOR|PARTIAL|Report repairs and failed deadlines; reject mandatory prefix execution and new3s/6s thresholds without safe chunk protocol (S6/S8).|
|C-22|MAJOR|ACCEPT|Client bake/backend checks/artifact review/approval; hash not trust S3/S6.|
|C-23|MAJOR|ACCEPT|Pinned viewers, reviewed migration/reapproval and actual fallback availability S3.|
|C-24|MAJOR|ACCEPT|Day40/69 gates; no exact-workday or neutral-Masha shortcut S8.|
|C-25|MAJOR|ACCEPT|Independent scripted face fixtures S4/S8/S9.|
|C-26|MAJOR|ACCEPT|Tokenizer component budgets without rule/request truncation S6/S7.|
|C-27|MINOR|ACCEPT|Actual repair/retry token costs; equal-cost multiplier only illustration S7.|
|C-28|MAJOR|ACCEPT|Domestic hosting quote excluded from baseline allowance S7/S8.|
|C-29|MAJOR|ACCEPT|Pre-memo material independently cleared/non-confidential or postpone S2/S11.|
|C-30|MAJOR|ACCEPT|Pilot region explicit owner decision with consequences S11.|

## Integration decisions that change or qualify owner drafts

**Opinion:** Preserve complete-plan validation rather than introduce C's streamed execution implicitly through B's diagram. Keep original audio clocks, exact requested outcomes and old saved-story units. A knock is not added to the user's run-and-call example. Audio-first scheduling is necessary but not proof of contact quality. Final validator plus parent approval does not certify arbitrary client pixels; artifact review remains gated.

**Fact / inference:** Exact Animate-2 sources describe direct driving-video conditioning, not a proved categorical two-cartoon-actor prohibition. B accepted its own BLOCKER, but A adopts deferral as a scope choice and records the rationale as PARTIAL. The same distinction applies to Base: missing instruction controls are real, universal flatness is not a measured fact. Sources are linked in S3/S5.

**Opinion:** Restore all v2 P12 likeness, provenance and VLM timing gates that B's shortened P14 text omitted. Neutral art does not prove franchise likeness; replacing a runtime mask model does not clear trained-weight provenance. Keep actor/speech permissions and exact audio sample rates. Correct statistical-screen versus significance language and use S9's metric rather than conflicting new thresholds.

**Opinion:** Use Jan22/Feb20 acceptance dates consistently. Domestic40–80h adds to320–480h before real scope cuts; do not call360–560h≤480h. No invented60% likeness target or automatic quote fit. Quotes and availability still govern. One-day experiments assume ready fixtures/reviewers; a ten-shot labour study is separate. Early workshop slides/videos need work-product/confidentiality clearance too.

**Opinion:** S7 repairs use actual billed tokens; one-card allocation is not capacity; replay migration/video costs are not free. All ambiguous cost denominators defer to S9. Changed scope remains BAKE-OFF, not voted proof. Original findings, source triages and dissents remain inspectable; no fourth round is proposed.

# Historical v2 change/audit/dissent record (preserved verbatim below)

Earlier implementation shorthand is superseded by S1–S11 above; this archive preserves attribution and dissent.

# Changes since v1

|Finding IDs|Change and reason|
|---|---|
|A-1/5/6/7|Typed versioned artifacts, proposed clocks, bounded backend/media split, replay authority and device/export fallback; v1 described components without connecting them|
|A-2/3/4/13|Separate motion/speech deadlines; durable spend reservations and unknown-result handling; account-scoped artifacts and final-hash approval; fail-closed child playback|
|A-8/11|Preregistered units/raters and explicit human interface acceptance; model votes do not establish implementation or listening competence|
|A-9; B-2/3/9; C-1/2/3/10/11|Full prompt pricing, consistent total-input compact scenario, expensive fallback, domestic quotes/payment rail and storage; v1 cheap forecast unsupported|
|A-10; B-4/6/7; C-8|Narrow cash tranche, engineer work packages, actual integration/voice rights costs, breadth and repeat-creation observations|
|A-12; B-1|Pinned RU alignment candidate/manual fallback; NVIDIA trade restrictions screened rather than implied unrestricted suitability|
|B-5|Wan optional screen only; no assumed single-L4 fit or purchased accepted-minute rate|
|B-8|Motion metric and IP vote column synchronized; named Qwen retained only as newly nominated conditional candidate|
|C-4/5/6/7/9|Contract/work-product and current case checks, workshop/identity caveats, operator notification and qualified representative-consent proof|

# Red-team ledger

**Disposition means the report was corrected or scoped, not the experiment passed.** Original reviews and owner triages: [A P8](../p8/A-redteam.md), [B P8](../p8/B-redteam.md), [C P8](../p8/C-redteam.md); [A P9](../p9/A-triage.md), [B P9](../p9/B-triage.md), [C P9](../p9/C-triage.md).

|ID|Severity|Disposition|Handled / qualification|
|---|---|---|---|
|A-1|MAJOR|ACCEPT|S3 contracts and worked concurrent example|
|A-2|MAJOR|ACCEPT|S6 motion/speech deadline|
|A-3|MAJOR|ACCEPT|S6 durable job/reservation|
|A-4|MAJOR|ACCEPT|S6 authorization and immutable approval|
|A-5|MAJOR|ACCEPT|S3 execution/storage boundary|
|A-6|MAJOR|ACCEPT|S3 baked authority and constrained retiming|
|A-7|MAJOR|ACCEPT|S3 device/export gate|
|A-8|MAJOR|ACCEPT|S9 fixed denominators/raters|
|A-9|MAJOR|ACCEPT|S1/S7 one scenario and incremental final cost|
|A-10|MAJOR|ACCEPT|S8 WBS and deferred tracks|
|A-11|MAJOR|ACCEPT|S10 interface receivers and staffing|
|A-12|MAJOR|ACCEPT|S5 RU alignment adapter/manual bank|
|A-13|MAJOR|ACCEPT|S6 pre-playback fail-closed checks|
|B-1|BLOCKER|ACCEPT|S5 NVIDIA trade review; aligned route also requires own clearance|
|B-2|MAJOR|ACCEPT|S5/S7 exact variant, measured memory/concurrency|
|B-3|MAJOR|ACCEPT|S7 current/compact37B fallback cost, cap formula|
|B-4|BLOCKER|ACCEPT|S1/S8 narrowed quote-dependent tranche and dates; original floor was below cap, midpoint risk real|
|B-5|MAJOR|ACCEPT|S3/S8 optional quoted screen, no guaranteed single-GPU throughput|
|B-6|MAJOR|ACCEPT|S4/S8 engineering hours separate from art|
|B-7|MAJOR|ACCEPT|S5/S8 RU audition only; rights/EN/pickups re-quoted|
|B-8|MAJOR|PARTIAL|S9 motion/IP columns fixed; named fallback was not a v1 contradiction; P9 nomination accepted conditionally|
|B-9|MINOR|ACCEPT|S7 Week1–2 domestic quote unresolved as procurement gate|
|C-1|BLOCKER|ACCEPT|S1/S6/S7/S9 full prompt and compact quality gate|
|C-2|MAJOR|ACCEPT|S7 actual Russian payment quote|
|C-3|MAJOR|ACCEPT|S2/S6/S7/S11 eligibility, no automatic open-weight exemption|
|C-4|BLOCKER|ACCEPT|S1/S2/S11 contract/work-product review before third-party demos|
|C-5|MAJOR|ACCEPT|S2 case identifier and current-card task|
|C-6|MAJOR|ACCEPT|S11 risk/decision expansion|
|C-7|MAJOR|ACCEPT|S11 cleared code+pack workshop; identity is not guardian consent|
|C-8|MAJOR|ACCEPT|S1/S8/S9 breadth and adult-proxy creation|
|C-9|MAJOR|PARTIAL|S6 notification accepted; Article9 capacity/authority legally qualified|
|C-10|MINOR|ACCEPT|S7 bitrate-based1.92MB calculation|
|C-11|MINOR|ACCEPT|S9 cheap draft target unproved|

**Integration qualifications:** No blanket commercial safety for unnamed aligners, no claim baking guarantees foot contact, no automatic Rapier default, no unsupported current schema verbs, and no private-research rights exception. Proposed example timings and5s budgets remain tests. The 4,000-token target means total input everywhere; the P9-C prefix interpretation was reconciled. Supplemental technical findings will be appended in P12 with owner disposition.

## P12 supplemental finding disposition

|ID|Severity|Disposition|Location / reason|
|---|---|---|---|
|C-12|MAJOR|PARTIAL|S4/S9 separate likeness from preference, add reference/raters/calibration; do not pool correlated votes into a false significance claim|
|C-13|MAJOR|PARTIAL|S4 full training provenance; ambiguous permission stops path, not automatic research-use permission|
|C-14|MAJOR|ACCEPT|S4 timing/label/missed-event metrics and human-timing fallback|
|C-15|MAJOR|ACCEPT|S5 fixed synthetic reference plus documented Base conditioning; S7 serving cost recheck|
|C-16|MAJOR|PARTIAL|S6 full/compact rule-adherence gate; raw rule_hits not equated with emitted violations|
|C-17|MAJOR|ACCEPT|S3 two-character≥10s screen and unsupported-input failure|
|C-18|MINOR|ACCEPT|S5 stress/ё/OOV and manual pronunciation checks|

C's original motion spike allowed up to20h cleanup in one day; S8 narrows the discovery sample and schedules full comparison separately. C's five technical probes are integrated; B endorsed A's five rather than supplying a separate P8 spike array. P13–P17 is mandatory under DELTA, not another discretionary extension.

# P6 dissents, verbatim

A: “**DISSENT:** None requiring verbatim preservation from A; these corrections are requested for factual accuracy and internal consistency. No section is an unconditional sign-off pending these changes.”

C:

## DISSENT

None.

B submitted CHANGE/SIGN-OFF requests without a DISSENT passage. All P6 source reviews remain preserved; v1's [P6 disposition](../FINAL/ROADMAP-REPORT.md#p6-change-disposition) remains part of the record. No substantive P6 dissent was removed.


# P11 sign-offs and dissent, verbatim

A: ACCEPT-WITH-DISSENT. B: ACCEPT. C: ACCEPT. No REJECT fixes were requested. C supplemental technical requests and A editorial requests were applied or qualified above in one P12 fix pass.

## A dissent

I support the engine-first architecture and narrow adult prototype. I would treat five-second novel speech, one-builder delivery and a $2–5 subscription as hypotheses with substantial failure risk, even after the report corrections. The existing prompt alone breaks the variable-cost gate; compacting it may damage acting and constraint adherence. A strong single scene is also insufficient evidence that children can repeatedly direct varied episodes. My recommendation is to release only the first quoted tranche and stop expansion unless compact-prompt quality, fifty-prompt breadth and measured accepted-output economics pass. No supplier quote, native listening study, device benchmark or child-retention study has been produced by this council.

B: no dissent. C: “No dissent.”


# P16 sign-offs and final dissent

**Fact:** A ACCEPT-WITH-DISSENT; B ACCEPT; C ACCEPT. No REJECT, so no unresolved BLOCKER fix was demanded. A performed the single P17 closeout pass and preserved earlier gates; no fourth round. The report records proposed tests and corrections, not completed experiments.

**Review-scope qualification:** C's P16 states it read S1/S2/S7/S8/S11 fully and affected portions of S3/S6; it does not claim the complete-report read required by the amendment. A and B's approvals and the integrated source/structure checks remain recorded; do not describe this as three independently documented full-report reviews. C may append its own completion erratum. This is a disclosed process limitation, not a fabricated technical BLOCKER.

## A dissent — verbatim

The final plan is more credible but still depends on three coupled experiments: cheap compact direction, expressive original Russian speech, and a face/acting improvement that survives unseen requests. None has been demonstrated. I would fund only a quoted first tranche and explicitly choose the pilot region before scheduling further work. A domestic backend can exceed the one-builder capacity ceiling; a finite voice bank can preserve a demo while failing the open-ended product goal. The five-second novel-speech target and $2–5 subscription remain hypotheses. My preference is to defer streamed execution, neural finishing and training until the bounded core passes; broader spending should follow measured accepted-output economics and breadth, not a single impressive scene.

**B:** No dissent. **C:** No dissent. Historical P6/P11 dissent remains verbatim above.
