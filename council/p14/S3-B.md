# S3 — Architecture and Rendering (v3)

**Owner:** Member B (P14 Round 3 revised; addresses **A-17, B3-3, B3-7, C-19, C-20, C-22, C-23** alongside v2 fixes `A-1, A-5, A-6, A-7, B-5`).  
**Labels:** **Fact**, **Estimate**, **Opinion**, **Owner constraint** ([C-owner-constraints.md](../C-owner-constraints.md)).

---

## 1. Core Architectural Thesis
- **Opinion:** Keep the existing client **Three.js WebGL** engine, retaining the currently selected physics path and editable typed `BeatScript` scene representation as the authoritative runtime core ([README.md](../../README.md), [schema.ts](../../src/shared/schema.ts)). Never replace interactive control with pure text-to-video generation (`Sora`/`Veo`) or live stream restyle (`Lucy 2.6`, closing **27 Dec 2026**, [fal Lucy](https://fal.ai/models/decart/lucy-2-6/realtime); `LTX-2` annual-revenue conditions — paid licensing may be available, [LICENSE-2](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2)).
- **Opinion (IP-Agnostic Pack Boundary):** Isolate all character meshes, facial blendshapes, signature movement clips, behavior RAG corpus, licensed audio/voice recipes, bible rules, and asset-use provenance inside versioned **Character Packs** so the engine survives either outcome of 2026 litigation (`S2`).

---

## 2. Additive Schema Contracts, Synthesis-First Baking & Replay Policy (`Fixes A-1, A-6, B3-7, C-19, C-22, C-23`)

```mermaid
flowchart LR
    I["RU Prompt / Voice Input (Consent-Gated)"] --> G["Safety, Auth & Durable Quota Reservation"]
    G --> D["Eligible Director (Cloud.ru / Open Weights; <=4k Compact Budget)"]
    R["Cleared Gold Beat RAG"] --> D
    D -->|"Stream Beat-by-Beat (C-21)"| IP["1. IntentPlan (v, actor/prop ids, dialogue)"]
    IP -->|"Pre-Charge Unsupported-Action Reject"| BS["2. BeatScript (seconds per M1 schema.ts, seed)"]
    BS -->|"Draft Speed: Live WebGL"| DRAFT["Interactive Preview (Client Sim)"]
    DRAFT -->|"Approve Draft -> Synthesis FIRST (B3-7)"| AM["3. AudioManifest (44.1kHz PCM/MP3, exact durations, VisemeTrack)"]
    AM -->|"Client Bake (B3-7) -> Integer 60Hz Ticks"| FM["4. CompiledScene + FinalManifest (Baked Transforms, Contacts, Hashes)"]
    FM -->|"Server Render-Free Kinematic Validator (C-22)"| PUB{"Parent Approval & Pub"}
    PUB -->|"Deterministic Final (Default)"| LIB["Pinned Scene Data + Legacy Engine Bundle / Re-Bake Diff (C-23)"]
    FM -->|"Optional Credit Screen (Post-Core)"| MAG["Multi-Subject-Cleared V2V (NOT single-person Wan-Animate-2; B3-3)"]
    MAG -->|"Must Store MP4 Video"| LIB
```

### Additive Versioned Artifact Chain (`Fixes C-19`, preserving M1 `schema.ts`)
1. **`IntentPlan (schemaVersion, packVersion, language)`:** Structured director output normalized to active character/prop IDs and explicit quoted dialogue. Unsupported verbs/props are cleanly rejected **before** charging final/audio credits.
2. **`BeatScript (beatScriptVersion, seconds timing, seed)` — Frozen Contract Preserved (`Fixes C-19`):** Per [CLAUDE.md](../../CLAUDE.md), `src/shared/schema.ts` is frozen post-M1 (`start: z.number(), dur: z.number()` in **seconds**, additive changes only). `BeatScript` remains in **seconds** so zero existing stories break; `migrateBeatScript(vN -> vN+1)` runs additive optional metadata only ([worldState.ts](../../src/shared/worldState.ts)).
3. **`AudioManifest (audioManifestVersion, sampleRate, alignerVersion, audioIds[], visemeTracks[])` — Synthesized FIRST (`Fixes B3-7`):** For any **Deterministic Final**, all final TTS lines are synthesized/cached and phoneme-aligned **before** deterministic physics baking begins (`AudioManifest -> FinalPhysicsBake -> FinalManifest`). This guarantees longer Final dialogue (`durFinal > durDraft`) updates all simultaneous track intervals *prior* to collision baking, preventing floating props or missed door impacts (`B3-7`). (Still previews duration diffs and preserves explicit overlaps/order before charging/publishing; offers shorter delivery if no compatible schedule fits.)
4. **`CompiledScene` & `FinalManifest (tickRate=60, startTick, durationTicks, engineVersion, compilerVersion, manifestHash)`:** Integer `60 Hz` ticks live strictly in these **new additive downstream artifacts** (`C-19`), binding baked transforms, baked collision ticks (`<= 1 cm` position drift, `<= 1` frame cue drift, `pixel equality not required`), and asset/pack hashes.
5. **Worked Example (Proposed Contract — Non-Executable Illustration):** For «Маша радостно бежит к дому Медведя и кричит: “Мишка, выходи играть!”», preserve running and calling concurrently. `IntentPlan` targets Masha, Bear's house, joy, and exact quoted RU speech, mapping to supported schema verbs (or clean unsupported choice; `run_to`/`react_door` are illustrative labels). If speech extends from `2.0s` to `2.5s`, `AudioManifest` locks `2.5s` *before* `FinalManifest` bakes Masha's porch arrival and knock ticks cleanly.

### Client Bake Authority + Server Render-Free Validation (`Fixes C-22`, `Answers C GAP #4`)
- **Rule:** Client browser renders and bakes `FinalManifest` keyframes locally (`worker` never imports React or Three.js per `CLAUDE.md`). Before any parent approval or community publication succeeds, the **server backend executes a render-free manifest validator**: checking canonical asset/pack hashes, immutable `BeatScript -> FinalManifest` correspondence, actor speed/bounds invariants, contact-event plausibility, and signed `AudioManifest` bindings. Forged client manifests (`20/20` rejection gate in `Spike C-2`) fail server validation automatically. (If a standalone server bake microservice is ever introduced later, `S7` must price it separately.)

### Cross-Version Replay Policy (`Fixes C-23`, `Answers C GAP #5`)
- Community episodes pin `engineVersion` and `compilerVersion`. Maintain replay stability across upgrades via a two-tier rule:
  1. Host a bounded rolling set (`2–3` active minor/major runtime bundles) of immutable static engine viewers side-by-side so historical `FinalManifest` episodes open on their pinned runtime immediately; **plus**
  2. When retiring old bundles (`vN -> vN+1`), run automated event-sequence/trajectory diff checks (`<= 1 cm` / `<= 1` frame); episodes passing diff re-bake cleanly into `FinalManifest(vN+1)`, while any diverging episode automatically falls back to storing/serving its pre-rendered video + audio (`S7`).

---

## 3. Region Backend Boundary & Neural Finishing Disqualification (`Fixes A-17, B3-3, C-20`)
- **Fact (Edge Runtime Limits):** Cloudflare Workers enforce **128 MB** isolate memory and **6 simultaneous outbound connections** ([Workers](https://developers.cloudflare.com/workers/platform/limits/)); Durable Objects inherit edge limits ([DO](https://developers.cloudflare.com/durable-objects/platform/limits/)). Under **152-FZ Art. 18(5)** ([ConsultantPlus](https://www.consultant.ru/document/cons_doc_LAW_61801/cbf4e15b7c330f9372e876cdf2bc928bad7950ef/)), personal data of Russian users cannot be collected into foreign databases.
- **Day-1 Region Architecture Switch (`Fixes C-20`, `Answers C GAP #1`):**
  - **Option R (RU Domestic Pilot):** Stand up a clean, non-Cloudflare Russian API, auth, PostgreSQL/Redis idempotent job ledger, and S3-compatible object store on a vetted Russian host (`Spike C-4` + `40–80h [unsourced]` domestic backend WBS in `S8`, trimming lower-priority scope cleanly).
  - **Option E (Current Cloudflare Stack — Adult Non-Personal Pilot):** Run the 90-day adult technical pilot purely on existing Cloudflare Workers/DO/R2 with **non-Russian adult testers and non-personal synthetic prompts**, deferring the Russian backend build until post-pilot child-launch approval. **Region selection is a mandatory Day-1 decision (`S11`).**
- **Workers Media Boundary:** Regardless of region, API orchestration handles auth, reservations, signed upload/download URLs, and manifest validation—never GPU video encoding. Export runs via client `WebCodecs` ([MDN](https://developer.mozilla.org/en-US/docs/Web/API/WebCodecs_API)) when supported, or declines export cleanly while preserving deterministic interactive replay (`S3` §4).
- **Neural Finishing Update (`Fixes A-17, B3-3`, `Answers B GAP #3`):**
  - **Fact (`B3-3 BLOCKER`):** Official `Wan-AI/Wan2.2-Animate-2-14B` documentation (`Apache-2.0`, [HF Card](https://huggingface.co/Wan-AI/Wan2.2-Animate-2-14B), [arXiv:2608.06009](https://arxiv.org/abs/2608.06009)) tests **`8× A800 (80GB)`** (`720p`) and **`2× A800 (80GB)`** (`480p`—no single-card offload or Lite checkpoint claim is supported, per `A-17`), AND implements a **single-subject humanoid** animation paradigm. Applying it directly to **two simultaneous non-humanoid/chibi characters (`Masha + Bear`)** violates its single-person conditioning assumptions (`C-17`).
  - **Decision:** Exclude raw `Wan2.2-Animate-2-14B` from multi-character restyle; keep optional neural finishing **strictly deferred post-core**, permitting an `<= $80` optional exploratory screen *only* after quoting a documented multi-subject conditioning / per-actor `SAM 2` compositing workflow on verified hardware (`>= 18/20` drift-free, `>= 70%` adult preference, `<= $1.00/accepted min`).

---

## 4. Target Devices, Core Floor & Set Geometry (`A-7` Preserved)
- Record explicit Day-1 baselines on `iPad/Safari`, `lower-end Android/Chrome`, and `desktop Chrome`. Core scene floor: **`>= 30 FPS` median**, **`p95 <= 50 ms`** frame interval, user-gesture audio unlock ([Autoplay](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay)), `60 s` thermal/background survival, and `720p` export `<= 3×` duration with `<= 100 ms` A/V drift (or replay-only on unsupported tablets).
- Keep core sets as **authored Three.js meshes + Rapier colliders**; authored `@sparkjsdev/spark` (`MIT`, [GitHub](https://github.com/sparkjsdev/spark)) `.spz` perimeters remain optional post-core only (`>= 45 FPS`, zero seams, `>= 30%` setup time saved).
