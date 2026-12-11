# MaBear council — roadmap and report, v2

**Date:** December11,2026. **SRI:** A. **State:** P12 closed synthesis; P11 A ACCEPT-WITH-DISSENT, B/C ACCEPT; round3 required; design and acceptance criteria, not implemented software or a legal clearance. No paid API/model experiment, deployment, Git operation or child study was performed by A in this council task.

**Read first:** Engine/performance-first remains the recommendation. The largest correction is prompt economics: existing ~20k-token input can cost about$0.93 per100 newly directed minutes for direction alone; the compact prompt must prove quality before the low-cost scenario is credible. The first$5,000 is a proposed narrow tranche, not a quote.

**Labels:** Facts cite sources; estimates state assumptions; proposed choices/tests are opinions. All unit prices/licences need refreshing before procurement. The report contains no training authorization; no Opus/GPT/Gemini-derived training and no actual series child-voice cloning.

**Process record:** B and C initially used superseded P8 lens wording. C appended seven technical findings and five spikes before sign-off; these are dispositioned below. B documented technical coverage and endorsed the existing five engineering spikes, but did not add the requested structured `spikes` array to P8. That schema/procedure limitation is preserved, not silently counted as an independent five-spike submission. The required final round rotates lenses and supplies another technical review. [Notes](../A-P8-protocol-note.md), [sign-offs](../p11/B-signoff.md).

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

**Critical correction (C-1/A-9):** Historical director measurements include a 19,576-token prefix plus roughly 800 input tokens, not the 2,000-input scenario used in v1. Different tokenizers mean these are not measured GigaChat counts. At the published managed10B rate and approximately 21,000 total billed tokens/paragraph, three paragraphs/minute would cost about **$0.0093 per new minute for direction alone**, or **$0.93 per typical 100-minute user-month**, before speech and other costs. This fails the proposed $0.55 variable ceiling. [Measured source](../../docs/kitchen-bench/director/summary.json), [tariff](https://cdn.cloud.ru/docs/legal/tariffs/evolution/current-version/foundation-models.pdf), [FX](https://www.cbr.ru/currency_base/daily/?UniDbQuery.Posted=True&UniDbQuery.To=11.12.2026).

**Estimate:** A proposed compact 4,000-input/600-output scenario at that same rate costs about $0.00203/new minute for direction alone ($0.203/100 minutes). This is an unproven optimization, not the forecast until measured. Final costs are incremental to an already directed approved draft; new-session drafting is added separately. S7 governs scenarios, heavier-model fallback, actual payment rails, capacity and full margin. Free access from Sber is unconfirmed upside, never the production basis.

**Estimate [unsourced]:** $7,000–37,000 external cash over 90 days, excluding rights fees, taxes and founder engineering; 120–240 art hours, 16–40 sound hours, 8–20 counsel hours plus $200–900 on-demand infrastructure at stated planning rates (S8). No quotes secured. Founder capacity must fit S8's work breakdown; optional PTT, second region, splats, neural finishing and training are not baseline commitments.

**Opinion:** Proposed first $5,000 cap is a narrower gate: counsel scope up to $2,000, compute up to $300, fixed-scope head trial up to $2,700; all conditional on quotes. Full performer/stem commissioning waits until after Day30. Existing cleared audio or an adult/designed audition supports the test; a higher quote reduces scope or stops work. This is not an assertion those services can be bought at those prices.

**Opinion:** By March13,2027 produce a measured readiness/stop decision. Track breadth by Day60 and adult-proxy episodes created/returned use by Day90; proxy behavior does not establish child retention. Do not launch on one excellent showcase alone. Rights, safety, cost and staffing remain real gates. A is SRI; council output demonstrates analysis, not deployed execution or native listening. [Tally](../p4/TALLY.md).

**P9 findings addressed:** A-9; C-1/C-8/C-11; B-4 consequences. S8 supplies engineering allocations; S7 owns the cost model.


# S2 — Rights, IP and distribution path (v2)

**Owner:** C. Revised from FINAL v1 S2 (A's integration of P5 + P6). **Fixes:** C-4, C-5, C-3 (sanctions part); answers GAP questions 1 and 4 of `p8/C-redteam.md`. Labels: **fact**, **estimate**, **opinion**. Not legal advice.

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

## 6. Gate

**Day 14 written memo**, in this order: (1) Ilya's Animaccord contract; (2) chain of title and case status; (3) sanctions and vendor eligibility; (4) data-processing and operator duties. If neither claimant can grant interactive-adaptation rights in 2027, stop all uncleared Masha uses; a different pack and platform code may be shown only after their own permissions are confirmed. Private Masha research also requires clearance. No child release or uncleared training proceeds because a technical trial passed.


# S3 — Architecture and Rendering

**Owner:** Member B (P9 revised; addresses red-team findings **A-1, A-5, A-6, A-7, B-5**).  
**Labels:** **Fact**, **Estimate**, **Opinion**, **Owner constraint** ([C-owner-constraints.md](../C-owner-constraints.md)).

---

## 1. Core Architectural Thesis
- **Opinion:** Keep the existing client **Three.js WebGL** engine, retaining the currently selected physics path and editable typed BeatScript scene representation as the authoritative runtime core ([README.md](../../README.md), [schema.ts](../../src/shared/schema.ts)). Never replace interactive control with pure text-to-video generation (`Sora`/`Veo`) or live stream restyle (`Lucy 2.6`, closing **27 Dec 2026**, [fal Lucy](https://fal.ai/models/decart/lucy-2-6/realtime); LTX-2 enterprise revenue conditions (paid licensing may be available), [LICENSE-2](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2)).
- **Opinion (IP-Agnostic Pack Boundary):** Isolate all character meshes, facial blendshapes, signature movement clips, behavior RAG corpus, licensed audio/voice recipes, bible rules, and asset-use provenance inside versioned **Character Packs** so the engine survives either outcome of 2026 litigation (`S2`).

---

## 2. Typed Interchange Contracts & Replay Authority (`Fixes A-1, A-6`)

```mermaid
flowchart LR
    I["RU Prompt / Voice Input (Consent-Gated)"] --> G["Safety, Auth & Quota Reservation"]
    G --> D["Eligible Director (managed GigaChat or tested open weights)"]
    R["Cleared Gold Beat RAG (<=4k Token Compact Prompt)"] --> D
    D --> IP["1. IntentPlan (v, actor/prop ids, goal, dialogue)"]
    IP -->|"Pre-Charge Unsupported-Action Reject"| BS["2. BeatScript (v, integer ticks @60Hz, valid actions)"]
    BS -->|"Draft Speed: Live WebGL"| CS["3. CompiledScene + AudioManifest (v, hashes, baked ticks)"]
    CS -->|"Approve Timeline (Beats Frozen; Zero LLM Re-Call)"| FM{"4. FinalManifest"}
    FM -->|"Deterministic Final (Default)"| PREM["Baked Transforms/Events/Audio + Device/Cloud Export"]
    FM -->|"Optional Credit Experiment (Post-Gate)"| MAG["Conditioned Neural Restyle (Apache Wan2.2 / Checked)"]
    PREM --> LIB["Versioned Scene Data + Rendered Audio (Account-Scoped / Approved Finals Only)"]
    MAG -->|"Must Store MP4 Video (Cannot Re-Render Pixels)"| LIB
```

### Versioned Artifact Chain (`Answers A GAP #1`)
1. **`IntentPlan (schemaVersion, packVersion, language)`:** Structured director output containing normalized actor IDs, target props, dialogue lines, emotion tags, and rough beat intents. Before charging final/audio credits, the validator verifies every actor, prop, and verb exists in the active pack; unsupported actions return a clean structured rejection rather than silent substitution.
2. **`BeatScript (beatScriptVersion, tickRate=60, seed)`:** Deterministic integer-tick timeline (`startTick`, `durationTicks`) locking cue order and camera beats, migrating forward strictly via explicit `migrateBeatScript(vN -> vN+1)` transforms ([worldState.ts](../../src/shared/worldState.ts)).
3. **`CompiledScene + AudioManifest (engineVersion, compilerVersion, assetHashes[], alignerVersion, audioIds[])`:** Binds compiled trajectories, camera tracks, audio buffers, actual durations, and baked phoneme viseme curves.
4. **Worked example — proposed contract, not current executable JSON:** for «Маша радостно бежит к дому Медведя и кричит: “Мишка, выходи играть!”», preserve running and calling as overlapping tracks. The intent carries Masha, the house target, joy and the exact quoted line. The compiler maps these to supported current actions or returns an unsupported-action choice; `run_to`/`react_door` are not claimed existing schema verbs. A proposed 60Hz timeline might run on ticks 0–240, speak on ticks 60–210 and settle at the porch after 240. These times are illustrative and are replaced by actual recorded duration. A Bear response is inferred staging, shown in preview and omitted if unavailable or rejected; never force a door knock the child did not request.

**Opinion:** Every artifact has `schemaVersion`, `sceneRevision`, parent revision, immutable content hash and permission/pack revision. Units are meters, radians and integer 60Hz ticks; audio retains source sample rate and converts with explicit rounding. Compiler refuses unknown versions; migrations create new revisions, preserving old approved artifacts. A changed beat invalidates dependent downstream state/trajectories and any overlapping track it affects, not merely the next numbered beat. Reuse audio only when text, voice, acting and duration requirements match.

### Authoritative Replay Policy (`Fixes A-6`, `Answers A GAP #7`)
- **Draft vs. Final Simulation Rule:** Live **Draft** may run client Rapier physics interactively for speed; once approved for **Deterministic Final**, the compiler **bakes object transforms, contact impulse cues, and speech durations into immutable `FinalManifest` keyframes** (never re-running unconstrained live physics across heterogeneous devices). Tolerances for deterministic replay verification: **position drift `<= 1 cm`**, **event/audio cue error `<= 1` frame at target FPS** (`kinematics.ts`, `audioCues.ts`). Pixel equality across GPUs is **not** required.
- **Handling longer Final speech:** Retiming is a constrained recompilation of all overlapping tracks. Preserve explicit “while running” constraints, prop states and action order; extend compatible motion/hold loops only where allowed. If no compatible schedule exists, offer a shorter delivery or an explicit edit instead of silently altering intent. Preview the timing diff and obtain new approval; approval binds the new manifest. Any new paid voice take is pre-metered under the declared allowance/credits; a “free preview” does not mean free synthesis. No final export debit until approval; provider expense and user debit are accounted separately.
- **Neural Final Replay Rule:** A reviewed Neural Final **must store its rendered MP4 video** alongside `FinalManifest`, because re-running deterministic geometry cannot reproduce stochastic diffusion surface pixels.

---

## 3. Media Compute Boundary & Neural Finishing Bounds (`Fixes A-5, B-5`)
- **Fact (Edge Runtime Limits):** Cloudflare Workers enforce a **128 MB** isolate memory limit and **6 simultaneous outbound connections** ([Workers Limits](https://developers.cloudflare.com/workers/platform/limits/)); Durable Objects inherit memory/connection bounds alongside storage limits ([DO Limits](https://developers.cloudflare.com/durable-objects/platform/limits/)). Client `WebCodecs` encoding and Web Audio autoplay unlock vary across mobile browsers ([WebCodecs](https://developer.mozilla.org/en-US/docs/Web/API/WebCodecs_API), [Autoplay](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay)).
- **Opinion (Clean Execution Boundary):** For an eligible non-Russia path, Workers/Durable Objects handle **auth, intent/job state machines, credit reservations, and signed object URLs only**—never CPU/GPU video encoding. The Russia pilot needs an equivalently bounded, eligible domestic API/job store and object storage; no child data is automatically routed through the existing edge stack. Heavy final exports run either client-side (`WebCodecs` where supported, streaming chunks to region-appropriate object storage with persistent cancel/status polling) or via a dedicated single-region asynchronous GPU worker queue. Devices without stable `WebCodecs` / export retain deterministic **interactive replay** cleanly and show a clear export-unavailable message rather than crashing or hanging (`no unquoted cloud export promise`).
- **Director Candidate Note (`Fact / Opinion`):** Cloud.ru lists managed `GigaChat3-10B-A1.8B` (`12.20 RUB/M`, [Tariff PDF](https://cdn.cloud.ru/docs/legal/tariffs/evolution/current-version/foundation-models.pdf)) separately from open `GigaChat3.1-10B-A1.8B` ([HuggingFace](https://huggingface.co/ai-sage/GigaChat3.1-10B-A1.8B)). Compact prompts (≤4,000 total input tokens, including system/schema/context/user text; unproven target) and compare managed `10B`, managed `37B`, open `Lightning`, with Qwen3-30B-A3B only as a conditional later candidate, not a fourth mandatory deployment.
- **Neural Restyle Bounds (`Fixes B-5`, `Answers B GAP #5`):**
  - Default `Wan-AI/Wan2.2-Animate-2-14B` configs require **`8 × A800 (80GB)`** (`720p`) or **`2 × A800 (80GB)`** (`480p`, or single 80GB A800 with heavy CPU offloading, [HF Card](https://huggingface.co/Wan-AI/Wan2.2-Animate-2-14B)). Exclude `Kandinsky 5.0` from default restyle until driving-video preservation is documented, and note `EdenLive` ([HF Card](https://huggingface.co/VAST-AI/EdenLive)) carries non-commercial FLUX components.
  - **Bounded Gate:** Inside optional post-core work only (`S8`), run a **`5`-clip `480p` screening spike** (a proposed $80 maximum experiment budget [unsourced], with exact supported hardware/offload settings and a quote checked before starting; stop if this cannot buy a meaningful test) before committing to the full `20`-clip two-character gate (`>= 18/20` zero action/prop/dialogue drift, `>= 70%` adult preference over Deterministic Final, `<= $1.00/accepted minute` incl. retakes). Conditioning never guarantees invariance ([Wan Paper](https://arxiv.org/html/2509.14055v1)).

---

## 4. Target Devices, Core Frame Floor & Set Geometry (`Fixes A-7`)
- **Target Device Classes & Core Budgets (`Answers A GAP #6`):** Record three explicit hardware baselines in Day-1 telemetry (`iPad/Safari` available test unit, `lower-end Android/Chrome` target tablet, and `developer desktop Chrome`). Enforce a **provisional core-scene target of `>= 30 FPS` median**, **`p95` frame interval `<= 50 ms`**, bounded boot/pack asset load bytes, explicit user-gesture Web Audio unlock before TTS playback, thermal/background-resume survival (`60 s` scene), and **`720p` export `<= 3×` realtime duration with `<= 100 ms` A/V drift** (dropping cleanly to replay-only if device fails export spike).
- **World Geometry & Spark Priority:** Core scene stays **authored Three.js meshes with the selected collider/physics path** (`>= 30 FPS` floor). Optional **authored** (never episode-reconstructed) `@sparkjsdev/spark` (`MIT`, [GitHub](https://github.com/sparkjsdev/spark)) perimeter `.spz` backdrops run **only** if core device/director budgets leave spare capacity, requiring `>= 45 FPS` on the target tablet, zero depth seams, and `>= 30%` setup labour savings. Further reconstruction tools remain deferred; internal use still requires source and model permission (S2).

**Opinion:** Asset-byte limits are fixed after the Day1 baseline on actual available devices; no arbitrary universal RAM or download target is claimed. Browser video export additionally needs a pinned encoder/container-muxer implementation and supported codec probe. Until that spike passes, interactive replay is the only promised output on that device. A reviewed final uses immutable audio and baked state; an unsupported device cannot publish an unreviewed substitute.



**P12 C-17 — opinion:** Optional neural screening must include at least two two-character shots lasting≥10s, with contact, crossing/occlusion and identity checked at each output boundary. If a supported model cannot handle the input or duration, that is a failed screen, not permission to invent a stitched workflow. No multi-character or multi-window continuity is established. Keep it outside core; do not widen the $80 cap to chase a result.

# S4 — Characters, Motion, and Footage Data

**Owner:** Member B (P9 revised; addresses red-team finding **B-6** and integrates `S8`/`S10` engineering alignment).  
**Labels:** **Fact**, **Estimate**, **Opinion**, **Owner constraint**.

---

## 1. Character Models & Rigs (`BAKE-OFF` Gate + Runtime Wiring Fix)
- **Fact (Verified Code Baseline):** Current source already loads `7` generated Meshy v7.1 GLBs (`assets.ts:56`) with procedural Wolf A/B stand-ins, enabling `mashaPerformance` (`masha-v3`) and `animalPerformance` (`animal-v1`) facial modules ([assets.ts](../../src/engine/assets.ts), [generated.ts](../../src/engine/characters/generated.ts)). Existing docs note topology constraints ([face.md](../../docs/masha-animation-v3/face.md)), rigid cloth, and historical foot slip ([STATUS.md](../../docs/STATUS.md)).
- **Bounded Face Commission (`Fixes B-6`):**
  - Commission a **narrowed Masha Head / Facial Blendshape Pilot** (~20 controllable shapes, eye/brow/jaw topology clean enough for Russian bilabials/expressions) sized to **`<= $2,700` fixed vendor quote** (scope reduced to fit the quote; the illustrative 35–45h at $60–75/h spans $2,100–3,375 and is not guaranteed to fit; broad `40–80h × $40–100/h = $1,600–$8,000` [unsourced assumption] expands into Bear/full-body rigs **only after** the Day-30 preference gate passes).
  - **Explicit Engineering Integration Receiver (`Fixes B-6`, aligning `A-11`/`S8`):** Budget **`16–32 hours`** inside the founder engineering WBS (`S8`) specifically to bind the artist's morph-target names into [generated.ts](../../src/engine/characters/generated.ts), wire viseme weight blending in [dialogue.ts](../../src/compiler/dialogue.ts), and pass automated snapshot/unit checks *before* the blinded comparison runs.
- **Opinion:** Secondary-cast model generation and automated rigging are deferred; do not add new tools to the core dependency chain before hero performance passes.
- **Face Evaluation Gate (`A-8` calibrated):** Across `20` held-out scenes × `3` independent adult raters (side-randomized, ties counted non-wins), corrected Masha head must win majority preference on **`>= 14/20` (`70%`) scenes with zero critical deformation/rig failures** before unlocking Bear or body commissions.

---

## 2. Character Motion (`BAKE-OFF` vs. Authored Clips)
- **Fact (Strict Commercial Licence Boundary):**
  - `GVHMR` ([LICENSE](https://raw.githubusercontent.com/zju3dv/GVHMR/main/LICENSE)) and `WHAM` ([GitHub](https://github.com/yohanshin/WHAM)) carry non-commercial research licences and depend on `SMPL`/`SMPL-X`, whose licence prohibits commercial deployment and training commercial networks ([SMPL License](https://smpl.is.tue.mpg.de/modellicense.html)). `FlowHMR` pretrained weights ([HF Card](https://huggingface.co/fafsaf1/flowhmr-0.46B)) forbid commercial inference (though allowing commercial output motion subject to third-party terms). `HY-Motion 1.0` ([License.txt](https://raw.githubusercontent.com/Tencent-Hunyuan/HY-Motion-1.0/master/License.txt)) excludes EU/UK/South Korea and has training restrictions and an additional-license MAU condition tied to the specified release date. None of these is an unqualified default.
  - `MoCapAnything` V2 ([GitHub](https://github.com/phongdaot/MocapAnything)) offers clean MIT code and released V2 weights while auxiliary dependencies (`BRIA RMBG-1.4`, `Truebones`) carry separate terms that must remain excluded/pinned in the licence register (`S2`).
- **Adopted Strategy:**
  1. **Core Signature Bank:** Author **`10–20` core performance clips** per hero defining explicit entry pose, exit pose, gaze target, emotional intensity, contact frame timestamps, anticipation, and settle curves, blended via runtime inertial blending + baked into `FinalManifest` (`S3`) to preserve the reviewed contact result; baking cannot repair bad contacts.
  2. **10-Shot Extraction Comparison (`BAKE-OFF`):** Compare pure animator authoring against cleared extraction (a pinned cleared MoCapAnything V2 pipeline; any alternative detector requires separate weight/dependency verification) + cleanup on `10` representative Masha/Bear shots (tracking **accepted seconds per animator hour**).
  3. **Defined Foot-Slip Metric (Aligned with `S9`):** Measure the **fraction of labelled planted-foot intervals whose ground-relative drift exceeds `5%` of foot length**, targeting **`< 5%` of planted intervals** (reporting raw drift distribution and interval count). Extraction survives **only** if it saves **`>= 25%` animator labour** at matched blinded contact/style quality (all ten matched-shot pairs inspected; style/contact acceptance rubric fixed before the test); otherwise author signature clips directly.

---

## 3. Footage Data Extraction & Training Boundary (`BAKE-OFF`)

| Asset / Pipeline Stage | Permitted Tools (Version-Pinned) | Pilot Scope & Guardrails | Gate & Prohibited Uses |
|---|---|---|---|
| **Shot Indexing** | `TransNetV2` (`MIT`, [GitHub](https://github.com/soCzech/TransNetV2)), manual cut marking as fallback | `30–50` rights-cleared shots first (no archive expansion in the baseline) | **No** shipping raw episode frames, meshes, or splats |
| **BeatScript Annotation** | Open `Apache-2.0` `Qwen3-VL` ([HF Card](https://huggingface.co/Qwen/Qwen3-VL-8B-Instruct)) + human curation | Separate `observed` kinematics from `inferred` comedy motivation; **whole-episode holdouts** (zero frame leakage) | **STRICT BAN:** Zero training, pseudo-labels, or preference pairs from **Opus, GPT, or Gemini** ([constraints](../p0/A-proposal-addendum.md)) |
| **Retrieval -> Tuning** | Gold BeatScript RAG (`<= ~200` scenes) | Default runtime retrieval grounded in Character Pack bible (`<= 4k` token budget in `S8`/`S7`) | Training deferred post-90d unless retrieval plateaus and cleared fine-tune beats baseline by **`>= 10pp`** at constant correctness |

- **Footage Extraction Pass Gate:** Automated pre-annotation survives only if all provenance is cleared, fewer than50% of labels need full rewriting, and total curation time saves≥25% against direct authoring. Otherwise manually author only the small set required by breadth failures; 100–200 records is an expansion ceiling, not a mandatory task.

## Data contracts and quality failure modes

**Opinion:** Index each cleared shot with source/version/time range, camera-cut boundaries, actor visibility and permissions. Keep segmentation masks, image-space joints, inferred camera, root motion and rig-retargeted motion as separate artifacts with confidence and human corrections. A plausible 2D track does not uniquely recover 3D camera/root motion or hidden contacts. Bear's anatomy and stylized Masha proportions require a manual reject option; do not force a human skeleton fit.

**Opinion:** Compare annotation/editing total time, including setup, rejected shots and retarget cleanup. Corrected labels record what was observed versus inferred behavior; train/validation/test splits are by entire source episode and distinct scene, not adjacent frames. Labelled root/contact trajectories must pass rig-scale and floor checks before import. Synthetic renders are useful controlled probes, not proof of real-footage accuracy. No fine-tuning job, GPU-hour estimate or required dataset size is established here; training remains outside the baseline and needs a separately costed, permitted dataset and held-out improvement gate.



**P12 C-12 — opinion:** Face preference and series likeness are different. Keep≥14/20 majority preference as an inexpensive improvement screen only. A likeness claim additionally needs approved reference turnarounds/footage, a reference-anchored comparison on20 distinct scenes and≥10 independent adult raters per scene, randomized sides, ties not wins. Report scene-majority counts, per-rater results and agreement; do not treat200 correlated judgments as200 independent scenes. A proposed conservative screen is≥15/20 scene-majority wins; a Wilson lower bound above50% on those20 scene units is descriptive only, since shared raters/episodes create dependence. No population superiority claim. Under an independent50/50 binomial null,≥14/20 occurs about5.77%; that calculation is not an empirical error rate for this test. Instrument sanity-check: six available raters must prefer an intact over a deliberately degraded face in≥90% of preregistered comparisons. Passing this easy check does not prove likeness validity. If staffing/reference permissions fail, report improvement only.

**P12 C-13 — opinion:** Record weight training provenance as well as runtime dependencies for MoCapAnything V2. Removing Truebones/BRIA files at runtime does not resolve whatever terms may apply to the released weights. [Repository](https://github.com/phongdaot/MocapAnything). Seek clarification of actual intended use if the register is ambiguous; keep that inference path off the production plan. Do not automatically call it “analysis-only permitted”: research/analysis still needs an applicable permission. Authored motion remains the production fallback.

**P12 C-14 — opinion:** VLM timing requires its own gate: against manually timed cleared clips, median matched beat-boundary error≤0.5s and≥80% action-label accuracy, plus missed/spurious event counts and tail timing error. A uniformly offset label can pass a rewrite-rate test yet fail comedy. If timing fails, model may suggest beat semantics while humans time them; if total labor savings also fail, use manual authoring. No subsecond cartoon timing capability is established by the [Qwen3-VL card](https://huggingface.co/Qwen/Qwen3-VL-8B-Instruct).

# S5 — Voice, Lip Sync, SFX, and Music

**Owner:** Member B (P9 revised; addresses red-team findings **A-12, B-1, B-2, B-7** and completes **A GAP #1 / B GAP #2**).  
**Labels:** **Fact**, **Estimate**, **Opinion**, **Owner constraint**.

---

## 1. Current Baseline & Child-Voice Red Lines
- **Fact (Code Baseline):** Playback uses **MiniMax Speech 2.8 HD** (`Lively_Girl`) via Cloudflare Worker/Durable Object cache (~$0.0001/char non-invoiced repo estimate; `10,000` char runtime allowance = `~$1`; historical total voice budget cap = `$2`, [voice-integration/README.md](../../docs/voice-integration/README.md)). However, [speech.ts](../../src/shared/speech.ts#L48) hardcodes `emotion: 'happy'`, [dialogue.ts](../../src/compiler/dialogue.ts#L48-L65) distributes text-derived visemes uniformly over `(dur - 0.3s)`, and Bear/Wolves use synthesized cues only.
- **Product Rules (Never Waived):** **Never clone actual series child performers** (Alina Kukushkina, Varvara Sarantseva, [RBTH](https://www.rbth.com/lifestyle/332622-who-are-voices-behind-masha-and-the-bear)) or train speech models on episode vocal audio ([PROTOCOL.md](../PROTOCOL.md)). Commissioned adult or designed synthetic RU/EN speech is the baseline candidate, subject to permissions; recruiting any new child performer remains gated on specialized minor-talent contracts, the age/capacity and representative-authority assessment described in S6, and full `S6` compliance clearance.
- **Fact (Terms):** ElevenLabs Professional Voice Cloning requires speaker verification under the provider’s process (legal biometric classification depends on use) ([ElevenLabs](https://elevenlabs.io/docs/help-center/product/voices/voice-cloning/can-i-create-a-professional-voice-clone-of-someone-elses-voice)), barring episode audio cloning.

---

## 2. Russian-First Voice Synthesis & Licence Controls (`Fixes B-2, B-7`)

| Candidate / Component | Exact Checkpoint, VRAM & Spec | Exact Licence & Restriction Audit | Role & Boundary |
|---|---|---|---|
| **Qwen3-TTS (`1.7B VoiceDesign` vs `0.6B`)** ([GitHub](https://github.com/QwenLM/Qwen3-TTS), [1.7B Card](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign)) | **Fact:** Natural-language `VoiceDesign` exists **only at `1.7B` params** (runtime memory under load must be measured; `0.6B` covers `Base`/`CustomVoice` only). Author-claimed `~97 ms` TTFA is not measured MaBear latency. | **Apache-2.0** (code + open weights, RU + EN) | Primary self-hosted RU/EN Final candidate + cached Draft candidate. **S7/S8 Gate (`B-2`):** Measure single-L4 throughput at concurrency; **do NOT assume free co-hosted `GigaAM` ASR on the same GPU** without verified VRAM/latency headroom. |
| **Commissioned Adult Performer (`Fixes B-7`)** | Studio recording of RU expressions (`happy`, `calling`, `impatient`, `whisper`, `pout`, `sleepy`). | Work-for-hire + synthetic-use & adaptation clause (`S2`) | **`$500–$1,500` `[unsourced]` covers initial RU audition + pilot line bank ONLY.** Bilingual `EN` sessions, Phase 3–4 pickups, and commercial synthetic-adaptation scope, term, compensation and any withdrawal terms require separate budgeted line items. |
| **MiniMax Speech 2.8 HD** ([fal API](https://fal.ai/models/fal-ai/minimax/speech-2.8-hd/api)) | Cloud HTTP MP3 (`256 kbit/s` -> **`~1.9 MB/min`** audio storage per `speech.ts` & `C-10`). | Commercial API; eligibility and actual data route must be reviewed under S2/S6; no Russia routing assumed. | Eligible non-Russia baseline control only; re-encode cached stored finals to speech bitrate (`64–96 kbps`) to curb R2/storage growth. |
| **GigaAM ASR** ([GitHub](https://github.com/salute-developers/GigaAM)) | Russian Push-to-Talk speech recognition for pre-readers. | **MIT License** | Consent-gated PTT input post-core milestones (`S8`); raw audio deleted post-transcription (`S6`). |
| **Disqualified / Deferred Audio Models** | `Fish Audio S2-Pro` (`Fish Audio Research License`, no commercial rights, [Card](https://huggingface.co/fishaudio/s2-pro/blob/main/LICENSE.md)); `F5-TTS` (`CC-BY-NC` official weights, [Repo](https://github.com/SWivid/F5-TTS)); `Piper ru_RU irina` (`63.2 MB`, Dataset License: `Unknown`, [Card](https://huggingface.co/rhasspy/piper-voices/blob/v1.0.0/ru/ru_RU/irina/medium/MODEL_CARD)); `Seed-VC` (`GPL-3.0`, archived, [LICENSE](https://raw.githubusercontent.com/Plachtaa/seed-vc/main/LICENSE)). | NC weights, `Unknown` training provenance, or GPL complexity. | Excluded from simple default dependency chain (`S2`). |
| **Human Bear & Wolves Soundbank** | Custom recorded grunts, sighs, hums, snores, howls. | Original studio recording (`$0` runtime GPU). | Committed Final & Draft vocal layer (`0` TTS cost). |

### Voice Screening Gates
1. **Native RU Pronunciation & Acting Gate:** Blind native-RU panel scores `20` Russian lines (calling, whisper, negation, palatalization/stress) + `10` English lines. Pass: **`>= 4.0/5` pronunciation & acting, `0` dropped/mispronounced words** (`Qwen3-TTS 1.7B VoiceDesign` must hit `>= 4/5` under measured L4 capacity, else commit to commissioned adult performer).
2. **Draft Voice vs. Babble UX Gate (Post-Guardian Approval):** Test `20` parent-child pairs (<7s) comparing **cached `Qwen3-TTS` RU speech** vs. **character babble ([animalese.js](https://github.com/Acedio/animalese.js) MIT) + captions**; select the cheaper option sustaining `>= 75%` scene completion.

---

## 3. Lip Sync, Aligner Interface & Export-Control Screening (`Fixes A-12, B-1`)
- **Fact (`B-1 BLOCKER` on `Audio2Face-3D`):** NVIDIA `Audio2Face-3D-v3.0` weights carry the **NVIDIA Open Model License** ([HF Card](https://huggingface.co/nvidia/Audio2Face-3D-v3.0), [License](https://www.nvidia.com/en-us/agreements/enterprise-software/nvidia-open-model-license/)), which mandates full compliance with **US BIS export controls and economic sanctions** (requiring assessment of applicable restrictions on destinations, end-users and uses; counsel determines whether a route is permissible, and cannot waive applicable law), while `Audio2Emotion` restricts usage solely inside Audio2Face. **Decision:** Exclude `Audio2Face-3D` from any Sber/Russian default pipeline unless trade/sanctions counsel clears export applicability in writing; rely on a separately cleared **actual-audio phoneme-alignment** implementation instead.
- **Concrete Audio-to-Rig Adapter Contract (`Fixes A-12`, `Completes A GAP #1`):**
  1. **Canonical Clock & Artifact (`AudioManifest -> CompiledScene`):** Preserve decoded audio sample rate in the manifest; resample explicitly only where needed, and map sample indices deterministically to BeatScript integer ticks (`60 Hz`), emitting a typed `VisemeTrack[]` (`tick`, `visemeId`: `rest|MBP|FV|AI|E|O|U|wide`, `weight 0..1`).
  2. **Blendshape Channel Map:** Use a documented weighted mapping from `VisemeTrack` onto Masha's artist rig blendshapes (`S4`, fallback to existing `masha-v3` mouth targets in [generated.ts](../../src/engine/characters/generated.ts)) with zero unmapped channel IDs.
  3. **One-Day Lawful Aligner Spike (`S8` Phase 2):** Benchmark one pinned candidate: Montreal Forced Aligner with the published Russian MFA acoustic/dictionary package; verify code and every bundled model/dictionary licence and retain attribution before use on `20` Russian lines against manual bilabial closure timestamps: require **`0` altered words, `0` invalid rig channels, and `p95` closure error `<= 100 ms`** (`>= 4.0/5` native sync). **Clean Fallback:** If automated RU aligner setup exceeds 1 engineering day or misses `<= 100 ms`, serve a **manually phoneme-timed cleared line bank** for core phrases—**never** revert to uniform text spreading in [dialogue.ts](../../src/compiler/dialogue.ts#L50).

---

## 4. SFX, Ambience & Music (Both **DECIDED** in P4)
- **SFX & Ambience — `DECIDED A`:** Trigger footsteps, door thuds, table props, and Bear/Wolves non-verbal vocal cues directly from baked `FinalManifest` contact ticks and Draft collision events ([audioCues.ts](../../src/compiler/audioCues.ts)). Require `0` desynchronized or duplicated cues across pause, seek, and speed-change tests. Stock [Demucs](https://github.com/facebookresearch/demucs) splits `vocals/drums/bass/other` only and does not provide a dedicated dialogue/music/SFX split; technical separation never supplies recording permissions.
- **Music — `DECIDED B`:** Original composed/licensed mood stems and beat-triggered comedic accents ([music.ts](../../src/engine/audio/music.ts)), starting around **`12 dB` music-bus attenuation** under speech (verified and adjusted by native intelligibility tests). Never extract, sample, or imitate *Masha and the Bear* series score themes (`S2`).

**Fact / opinion — alignment source:** The [Russian MFA card](https://huggingface.co/MontrealCorpusTools/russian_mfa) describes Russian alignment and CC-BY-4.0, and warns it is not a pronunciation assessor or transcriber. [MFA alignment docs](https://montreal-forced-aligner.readthedocs.io/en/latest/user_guide/workflows/alignment.html) require audio/transcript and compatible dictionary/acoustic assets and describe version-dependent interfaces. Pin the downloaded revisions; do not rely on the name “MFA-Russian-free.” Native listeners and manual closure labels remain the ground truth. An energy envelope alone cannot distinguish phonemes. The one-day spike may fail to establish acceptable alignment; the manually timed approved bank keeps the bounded demo usable.

**Opinion:** The native RU panel reviews RU; a separately qualified EN reviewer handles English regressions. Scheduled child/babble comparisons are optional only after S6 gates and available staffing, not baseline recruitment. A commissioned voice bank covers a finite line set; if arbitrary synthesis fails, narrow offered dialogue rather than imply recording one session solves open-ended speech.



**P12 C-15 — fact/opinion:** The Qwen repository documents [Voice Design then Clone](https://github.com/QwenLM/Qwen3-TTS#voice-design-then-clone). Design an original voice once with1.7B-VoiceDesign, store its approved synthetic reference audio/text, then test1.7B-Base reference-conditioned synthesis with a reusable prompt for subsequent lines. This replaces repeated per-line persona design; it is inference conditioning, not model training. Store voice/reference/checkpoint hashes and version. Never use series performer recordings or name an actual series performer in the design prompt. Test30 RU lines across multiple sessions/styles: native identity consistency≥4/5, correct words, plus separate acting score. Re-price Base serving and reference processing; VoiceDesign throughput cannot stand in for it. No additional speaker-embedding model is assumed.

**P12 C-18 — opinion:** The20-line alignment set includes ё/е ambiguity, explicit stress, names, loan words and onomatopoeia. Preserve intended spoken text; record normalizations, dictionary substitutions and OOV count. Manually inspect missing/extra closures and pronunciation. A successful forced alignment cannot prove the generated word was pronounced correctly.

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

# S7 — Hosting and cost model

**P9 findings integrated:** C-1/C-2/C-3/C-10, B-2/B-3/B-9, A-9. All figures below are scenario calculations, not an executed Russia workload. Prices are facts at cited sources; performance/capacity and utilization are unmeasured. Final costs are incremental to existing approved drafts; new-session drafting is added.

## Prompt size invalidated the earlier cheap-draft forecast

**Fact:** The [kitchen-bench logs](../../docs/kitchen-bench/director/summary.json) show a 19,576-token prefix plus 784–815 input and 528–938 output tokens under the historical tokenizer. A [smoke run](../../docs/expansion/director-smoke.json) used a 17,653-token prefix. Those are historical measurements, not GigaChat token counts. Managed GigaChat tariff rows do not advertise a cache-read discount; confirm actual billing before assuming one. v1's 2,000-input arithmetic was correct but unrepresentative of this existing prompt.

|Price input (fact)|Rate|Source / boundary|
|---|---|---|
|Managed GigaChat3-10B-A1.8B|12.20 RUB/M input and output, VAT included|[Tariff items153–154](https://cdn.cloud.ru/docs/legal/tariffs/evolution/current-version/foundation-models.pdf); managed3 is not proven identical to open3.1|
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

## Modes and monthly sensitivity

|Mode|Variable scenario USD/min (estimate)|Limits|
|---|---:|---|
|New Draft, compact10B|0.003–0.005 planning allowance|Director alone0.002034; room for a mix of novel/cached speech, repairs and optional ASR is unmeasured. Text-only baseline; 20s ASR adds0.001474 when enabled|
|New Draft, current prompt|0.010–0.012|Full prompt cost; already fails typical target before fixed costs|
|Incremental ordinary Final|0.002–0.01 Qwen scenario;0.01–0.05 premium voice allowance|Unmeasured TTS throughput/yield; device final picture; existing draft reused|
|Offloaded engine export|0.04–0.35 [unsourced planning allowance]|Only separately priced credits after measured accepted output/queue cost|
|Neural final|0.25–1.00 [unsourced planning allowance]|A target/screening envelope, not a demonstrated Wan price; rejects and retakes included|
|Replay/watch|No new generation|Storage, delivery, operations and moderation remain costs|

**Opinion:** Use1.7B-VoiceDesign for initial reference creation and test1.7B-Base for ongoing reference-conditioned speech (C-15);0.6B variants are separate candidates. The unmeasured price allowance must be rechecked on the actual serving checkpoint. Measure throughput, memory, cold/warm queues and accept rate; no free co-hosted ASR assumption. [Model family](https://github.com/QwenLM/Qwen3-TTS).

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

**Estimate [unsourced]:** At a hypothetical $1,500–2,200 monthly self-hosted director bill, price-only crossover with10B's flat rate is roughly10.2–14.9B billed tokens/month; compact4,600-token calls imply about2.2–3.2M paragraphs. This is not a throughput or profitable-scale forecast: operations, idle/caching behavior and equivalent quality are unproved. No H100 reservation in the pilot.

**Fact / estimate:** The source speech setting is256kbit/s, implying1.92MB/min before container overhead. One million one-minute audio tracks≈1.92TB; at$0.0185/GB-month≈$35.52/month, excluding scene/video, replicas and operations. [Source setting](../../src/shared/speech.ts), [R2](https://developers.cloudflare.com/r2/pricing/). Re-encoding must pass listening tests; storage savings are not assumed without measured encoded files.

**Fact:** Google Play billing is paused for users in Russia, with changed billing-policy applicability. [Google](https://support.google.com/googleplay/android-developer/answer/11950272?hl=en). **Opinion:** Obtain an actual Russian payment-rail quote (channel billing, acquiring or another eligible rail); the council chose none. The 15–30% store deduction is only an unsourced non-Russia illustration, not a Russian fee. Licensing, refunds, taxes, moderation/review, support, backups, payment and fixed app costs remain outside the AI subtotal. No positive full margin has been demonstrated.

**Gate:** Measure exact-token compact/long quality first, then a representative metered week of tokens, speech seconds, retries/rejects, cache misses, capacity, moderation and stored/delivered bytes. Reconcile usage against bills; publish uncertainty and 37B fallback sensitivity. The compact scenario becomes forecast only after it works. Otherwise narrow scope/allowance or stop; cheap token prices alone do not make the subscription viable.


# S8 — First90 days: December14,2026–March13,2027

**Opinion:** A staged adult prototype/readiness decision, not a child-launch promise. RU text, one house/yard, one eligible region. Available people and fixed quotes are prerequisites to calendar commitment; dates include holidays. Ninety inclusive days are not ninety working days. Proposed gates and hour estimates are unmeasured.

```mermaid
flowchart LR
 A[Dec14–27: permission, baseline, contracts and cost] --> B[Dec28–Jan12: bounded face/audio/director]
 B --> C[Jan13–Feb11: breadth and measured economics]
 C --> D[Feb12–Mar13: final/replay and readiness]
```

|Phase|Deliverables / owner roles (S10)|Hard gate|
|---|---|---|
|Day1–14, Dec14–27|Counsel: contract/work product, current case and supplier eligibility. Engineer: current device baseline, compact total-input prompt, job/audio/replay interfaces and small stub spikes. Procurement: domestic GPU/payment quotes|Day14: permitted scope and fixed head quote; no uncleared third-party demo. Quote failure narrows scope/stops. Five one-day spikes are maximum discovery boxes, not complete implementations|
|Day15–30, Dec28–Jan12|Technical artist narrow face pilot; engineer16–32h morph wiring within WBS, actual-audio timing/manual bank, RU director evaluation; native reviewers|Day30: ≥14/20 majority face preference and no critical defects; p95 closure≤100ms;30RU+10EN schema/intent and separate motion/speech tests. No further art/voice spend if core fails|
|Day31–60, Jan13–Feb11|Animator expands only needed clips; ML/engineer ten-shot extraction/manual comparison; RU voice audition; fifty-prompt breadth; one-week metered cost/capacity|Day60: ≥35/50 unseen kid-style RU prompts playable without new authoring; ≥25% extraction labor saving or manual route; native RU≥4/5; compact cost proven or allowance changed. Corpus grows only when it fixes observed failures|
|Day61–90, Feb12–Mar13|Engineer final manifest/replay/export or explicit replay-only support; counsel and engineering lifecycle/notification/security gates; restricted adult-proxy trial|Day90: repeat creation recorded descriptively; fidelity screening; no unresolved safety/rights or unviable fully loaded costs. Child pilot is separate and blocked until every S6 gate passes|

**Opinion — scope of first $5,000:** Up to$2,000 scoped counsel, up to$300 total paid experiments, up to$2,700 fixed head pilot. No claim these quotes exist. Narrow face shape count/scope if needed; full adult voice/stems and Bear/body commissions wait until after Day30. Existing permitted audio or adult/designed audition suffices for the narrow test. Every paid spike shares the same compute cap, not a fresh cap per member.

**Estimate [unsourced]:** The overall $7,000–37,000 cash envelope comes from120–240 art hours×$40–100,16–40 audio hours×$50–100,8–20 counsel hours×$150–400 and$200–900 on-demand infrastructure, excluding rights acquisition, taxes and founder engineering. Voice synthetic-use rights/bilingual pickups can exceed this assumption: re-quote and revise the envelope before commissioning. No additional per-phase cash bands are asserted without reconciling these totals.

**Opinion:** Proposed trained behavior corpus ceiling100–200 records is not a mandatory deliverable. Start with the smallest set that solves the showcase and breadth failures. PTT/child tests, second region, extra sets/cast, splats, neural finishing and all model training remain deferred unless core work and staffing leave verified capacity. Rights-cleared studio assets may change the plan; they are not assumed.

## Agreed technical discovery spikes

|Spike (≤one engineer-day each)|Experiment and gate|
|---|---|
|Director-to-player contract/latency|≤1 engineer-day: one eligible endpoint or fixtures to schema; 30 RU cases with spans, bad plans and timeouts. Fixtures cannot prove provider latency. **Gate:** All executable plans valid; ≥27/30 intent; no unsupported execution; warm live p95 motion≤5s, speech separately. Failure narrows to explicit templates.|
|Device playback/export|≤1 day: same 60s scene on available named devices; seek/background/resume, 720p export. **Gate:** Every targeted device median≥30fps, p95 frame interval≤50ms, no context loss or missing cues. Export≤3× duration and A/V drift≤100ms or explicitly unsupported; no extrapolation.|
|Audio-to-rig mapping|≤1 day: 20 short RU lines, lawful pinned aligner, manual closure labels and current rig; manual bank if setup exceeds day. **Gate:** Unchanged words; p95 closure≤100ms; no invalid channels. Native acting separate. Failure to manually timed bank.|
|Durable jobs/access|≤1 day with provider stub: 100 duplicate submits, lost acknowledgment, restart, cancel, two accounts and stale approval. **Gate:** At most one logical upstream submit/key, one user debit, zero cross-account fetch/stale publish; unknown submission held for reconciliation.|
|Final replay authority|≤1 day: bake scene with contact/carry/speech; desktop/tablet comparison at ticks and ten seeks. **Gate:** Same event/prop/dialogue sequence; position error≤1cm, cue≤1 frame at chosen rate; dynamic object baked or excluded if failure. No pixel equality.|

**Opinion:** Discovery order: contract/latency and job/access stubs first, then device/audio/replay using the same scene. They reuse WBS time; five discovery days do not include five production implementations. If a spike cannot finish within its day, report failed/inconclusive and take its fallback instead of running indefinitely. No paid model/GPU tests without eligible quotes and cap.

**Optional neural screen:** Only after core gates, inspect the documented supported Wan configuration and buy at most a proposed$80 experiment within remaining infrastructure budget. Five short screening clips precede the20-case quality gate; exact single-GPU fit/throughput remains unproved. Stop before spending if a supported quoted setup cannot fit. Never claim that $80 buys a specified quality or accepted-minute rate.

**Adult-proxy engagement:** Record distinct episodes completed, sessions returned and episodes/week per tester, alongside failed attempts and assistance. This explores whether breadth supports repeated creation; it does not forecast children's retention. Any child study is separately approved and staffed.

## 3. Single-Builder Founder Engineering WBS (`320–480 Hours`, `Fixes A-10`)
One builder cannot deliver parallel dual-region infra, live PTT UI, Spark splats, neural restyle pipelines, and LoRA training inside 90 days. Baseline scope targets **RU text, 1 core house/yard set, adult fidelity pilot, and 1 eligible region**:

| Work Package (`Founder TS/Infra Eng`) | Hours Est. | Strict Deliverable & Contingency Ceiling |
|---|---:|---|
| **WP1: Interchange Contracts & Prompt Compaction (`A-1`, `C-1`)** | `48–72h` | Typed `IntentPlan -> BeatScript -> CompiledScene`, unsupported-action reject, **≤4,000 total-input-token compaction**, `GigaChat` adapter & repair loop. |
| **WP2: Durable Credit/Job Ledger, Auth & Outage Safe Mode (`A-3`, `A-4`, `A-13`)** | `48–72h` | Idempotent reservations, unknown-ack reconciliation, account-scoped R2/RU storage fetches, layered pre-child moderation fallback templates. |
| **WP3: Face Morphs, Lip-Sync Aligner & Motion Blending (`B-6`, `A-12`)** | `64–96h` | `16–32h` `generated.ts` morph wiring + canonical `AudioManifest` aligner spike/manual bank + bounded clip transitions + `FinalManifest` baking (`A-6`). |
| **WP4: Device Floor (`>= 30 FPS`), Audio Storage & Telemetry (`A-7`, `C-10`)** | `48–72h` | Named device suite checks, audio bitrate compaction, metered token/ASR/cache dashboard (`Light/Typical/Heavy` verification). |
| **WP5: Gold Corpus Tooling, Eval Harness & `50`-Prompt Breadth (`C-8`)** | `40–64h` | cleared small annotation pilot (`S4`), `30+10` director harness, `50`-prompt zero-new-clip breadth harness (`C-8`). |
| **WP6: Integration Buffer & Bug Stabilization** | `72–104h` | Reserve **ONLY** for core blockers; any **deferred** track (`GigaAM` live PTT UI, 2nd EN region, `Spark` `.spz`, `5`-clip `Wan2.2` restyle, fine-tuning) requires a separate explicit capacity decision after core stabilization; buffer is not automatically feature budget. |
| **Total Founder Engineering** | **`320–480h`** | Baseline core fits in `248–376h` work + `72–104h` stabilization buffer; deferred features drop cleanly rather than slipping Day 90. |



## P12 additional discovery probes from C

**Opinion:** These fit existing work packages, not five new promised days. Availability of raters and permitted inputs must precede the one-day clock. Merge compact-prompt and audio probes with existing A spikes; defer lower-priority motion/VLM work if capacity is exhausted.

|Probe (≤one working day)|Scope and fixed result criterion|
|---|---|
|Compact prompt rules|Same40 inputs long/compact on one eligible endpoint; measure actual tokens, schema, intent and independently checked violations. Zero critical emitted violations; no increased noncritical violations;≤4k total input; failures reject cheap scenario|
|Face instrument sanity|Six available raters, fixed intact/degraded pairs;≥90% intact selection and agreement reported. This checks obvious sensitivity, not series likeness; full reference test is separate|
|Stable designed voice|One permitted synthetic reference;1.7B-Base30 RU lines across styles; native consistency/acting each≥4/5 and no altered words; meter capacity. Failure uses approved finite bank|
|VLM timing|Pre-cleared short sample with existing manual labels, at most10min source; median matched boundary≤0.5s,≥80% action labels, record misses/spurious/tails and total labor. If setup/day budget fails, human timing|
|Motion/provenance|Check full model/data terms first; inspect10 short candidate shots and retarget at most two representative clips within the remaining day. Unclear permission or unusable two-clip result stops automation. Full ten-shot cleanup comparison is a separately scheduled S4 task; ten×2h cleanup does not fit a one-day spike|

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
| `rendering_realtime_vs_video_gen` | A | BAKE-OFF | Engine authoritative; deterministic Final then optional neural test | Direct video product; mandatory Magic | Approved actions, audio and prop state must survive finishing. [Evidence](https://arxiv.org/html/2509.14055v1) | 86 | 18/20 fully correct; ≥70% visual preference; ≤$1/accepted neural minute target | Neural cost/quality unmeasured; no geometry-lock guarantee |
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
|Head deformation / morph vocabulary|Technical artist|Engineering lead receives GLB, named channels, ranges, test poses and provenance; no orphan channels|Bounded quote before Day14; delivery before Day30 evaluation|
|Clips, contacts and transitions|Animator|Engineer receives fixed coordinate/clock convention, entry/exit poses and contact markers; held-out playback pass|Prioritize run/call/react/door interactions; expand after showcase passes|
|RU audio and mouth mapping|Native RU speech director plus engineer|Exact text/audio/sample clock/viseme channel map; manual closure and native acting judgments|RU audition/clearance before commission; integration allocation before evaluation|
|Jobs, region and data lifecycle|Engineering lead with counsel approval|Authorizations, secret boundary, deletion and fail-closed tests; supplier contract/region evidence|Before any child data or payment|
|Costs and release gate|Engineering lead, with Ilya business decision|One-week token/queue/capacity invoice reconciliation and staffing budget|Before pricing or pilot readiness claim|

**Opinion:** Missing artist blocks the face-fidelity claim; missing native reviewer blocks RU voice acceptance; missing eligible supplier blocks that hosted path. A still owns the report's tradeoffs, not these production sign-offs. B reviews technical risks; C maintains synthesis clarity. S8's WBS is the capacity plan; no extra unbudgeted integration work may be smuggled in as artist labor.

**P9 findings addressed:** A-11, A-10/B-6 integration consequences. GAP answer: no available builder/team is proven; scope and calendar become commitments only after Ilya allocates people and quotes.


# S11 — Risks and decisions for Ilya (v2)

**Owner:** C. Revised from FINAL v1 S11. **Fixes:** C-6, C-7; carries C-1, C-2, C-3 and C-4 into the risk table. Labels: **fact**, **estimate**, **opinion**. Ranked by likely damage (opinion), not quantified probabilities.

## 1. Risks

| # | Risk | Evidence / uncertainty | Mitigation and trigger |
|---|---|---|---|
| 1 | **Ilya's Animaccord contract bars selling or showing MaBear** (new) | Repo: "Confidential prototype built under contract for Animaccord. Not for public release." ([CLAUDE.md](../../CLAUDE.md)). S2 §1 | Counsel reads the contract first (Day 14 memo item 1). Until cleared, no Masha content and no Animaccord-funded code in any third-party demo |
| 2 | Character title or intended-use permissions stay unclear | Case No. 02-7637/2026 unresolved in public reporting ([Pravo.ru](https://pravo.ru/news/265581/)). S2 §2 | Check the case card on Day 1 and monthly; stop uncleared Masha work; use a cleared pack |
| 3 | **Free drafts cost more than a subscription carries** (rewritten) | The measured director prompt is ~20k tokens per paragraph; at managed prices without a cache discount, a typical kid costs ~$1 a month in drafts alone. S7 §1, §5 | Phase 1 prompt compaction (≤4k) or a prefix-caching route; daily cap on newly directed minutes; trigger: typical > $0.55 or heavy > $1.50 variable |
| 4 | **No way to charge Russian kids** (new) | Google Play billing paused in Russia since 2022 ([Play Console](https://support.google.com/googleplay/android-developer/answer/11950272?hl=en)). S7 §6 | Choose and quote a rail (Sber channel billing, RuStore, acquiring) before pricing tests |
| 5 | **Sanctions or vendor eligibility blocks the stack** (expanded) | Sberbank SDN-listed ([OFAC](https://ofac.treasury.gov/recent-actions/20220406)); GigaChat is Sber's; Cloud.ru was SberCloud. S2 §4 | Sanctions counsel in the Day 14 memo before money moves; conditional Qwen3-30B-A3B comparison on separately eligible infrastructure; no automatic legal/cost clearance |
| 6 | **Single-channel dependence on Sber** (new) | The deck relies on Sber for distribution, child IDs (Sber ID) and studio sources (Soyuzmultfilm) ([C's P0 summary](../p0/C-proposal.md)) | Keep the engine and packs channel-neutral; a non-Sber pilot path (original or another licensed pack); contract terms that let Ilya keep the platform |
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

## 3. Decisions reserved for Ilya (with specialist advice where needed)

1. **Who owns MaBear's code and assets under your Animaccord contract, and may you show or license them elsewhere?** Answer this first (new).
2. Which IP pack, counterparty, uses and territories are permissible? A private demo is conditional on clearance too.
3. **Which pack do you show at the Sber workshop?** (new)
4. Which launch scenario and actual user, operator and data flows? Russia, US and other rules aren't one switch.
5. **Which payment rail for Russian subscriptions?** (new)
6. Is the $7,000-37,000 envelope acceptable, and can a $5,000 first tranche buy a narrow useful test? Quotes may require smaller scope.
7. Who owns runtime work, art, animation, RU voice acceptance and counsel? The council demonstrated analysis, not implementation.
8. What subscription price, daily allowance of newly directed minutes, included final minutes and credit price should be tested after metering?
9. Designed voice or commissioned adult performer? New child-performer work adds contracts and guardian and minor-data duties; the series' child actors stay excluded.
10. If free Sber access is offered, what written quotas, commercial terms, data location and training permissions apply, and does sanctions counsel clear it?
11. What counts as enough fidelity to proceed: perceptual improvement, studio likeness or formal studio acceptance? Record the gate before seeing results.

**Opinion:** Day 90 may validly end in "do not launch". That beats presenting incomplete rights, unmeasured capacity or an unaffordable service as a product. No release, purchase, recruitment or training job is authorised by this report.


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
