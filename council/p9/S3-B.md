# S3 — Architecture and Rendering

**Owner:** Member B (P9 revised; addresses red-team findings **A-1, A-5, A-6, A-7, B-5**).  
**Labels:** **Fact**, **Estimate**, **Opinion**, **Owner constraint** ([C-owner-constraints.md](../C-owner-constraints.md)).

---

## 1. Core Architectural Thesis
- **Opinion:** Keep the deterministic client **Three.js WebGL + Rapier** engine and editable typed BeatScript scene representation as the authoritative runtime core ([README.md](../../README.md), [schema.ts](../../src/shared/schema.ts)). Never replace interactive control with pure text-to-video generation (`Sora`/`Veo`) or live stream restyle (`Lucy 2.6`, closing **27 Dec 2026**, [fal Lucy](https://fal.ai/models/decart/lucy-2-6/realtime); `LTX-2` `<$10M ARR` enterprise limit, [LICENSE-2](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2)).
- **Opinion (IP-Agnostic Pack Boundary):** Isolate all character meshes, facial blendshapes, signature movement clips, behavior RAG corpus, licensed audio/voice recipes, bible rules, and asset-use provenance inside versioned **Character Packs** so the engine survives either outcome of 2026 litigation (`S2`).

---

## 2. Typed Interchange Contracts & Replay Authority (`Fixes A-1, A-6`)

```mermaid
flowchart LR
    I["RU Prompt / Voice Input (Consent-Gated)"] --> G["Safety, Auth & Quota Reservation"]
    G --> D["Eligible Director (Cloud.ru GigaChat / Open Lightning / Haiku non-RU)"]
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
4. **Worked Example (`"Маша радостно бежит к дому Медведя и кричит: Мишка, выходи играть!"`):**
   - `IntentPlan`: `[{actor:"masha", verb:"run_to", target:"bear_house_porch", emotion:"joyful"}, {actor:"masha", verb:"say", text:"Мишка, выходи играть!", emotion:"excited_call"}, {actor:"bear", verb:"react_door", emotion:"sleepy_startled"}]`.
   - `BeatScript`: `[ticks 0–150: Masha run_to porch; ticks 150–264: shout dialogue + door knock cue; ticks 264–390: Bear door open pause + sigh]`.
   - Re-edits on Beat 2 invalidate *only* Beats 2–3 in `CompiledScene`, keeping unchanged cached audio/assets reusable.

### Authoritative Replay Policy (`Fixes A-6`, `Answers A GAP #7`)
- **Draft vs. Final Simulation Rule:** Live **Draft** may run client Rapier physics interactively for speed; once approved for **Deterministic Final**, the compiler **bakes object transforms, contact impulse cues, and speech durations into immutable `FinalManifest` keyframes** (never re-running unconstrained live physics across heterogeneous client CPUs). Tolerances for deterministic replay verification: **position drift `<= 1 cm`**, **event/audio cue error `<= 1` frame at target FPS** (`kinematics.ts`, `audioCues.ts`). Pixel equality across GPUs is **not** required.
- **Handling Longer Final Speech Takes:** If Final TTS runs longer than Draft estimate (`durFinal > durDraft`), `FinalManifest` extends that dialogue beat by `(durFinal - durDraft)` integer ticks, retimes viseme keyframes and idle/hold loops cleanly without adding or dropping requested actions or changing prop state, and presents a **zero-charge duration preview** before committing parent-approved publication or credit export.
- **Neural Final Replay Rule:** A reviewed Neural Final **must store its rendered MP4 video** alongside `FinalManifest`, because re-running deterministic geometry cannot reproduce stochastic diffusion surface pixels.

---

## 3. Media Compute Boundary & Neural Finishing Bounds (`Fixes A-5, B-5`)
- **Fact (Edge Runtime Limits):** Cloudflare Workers enforce a **128 MB** isolate memory limit and **6 simultaneous outbound connections** ([Workers Limits](https://developers.cloudflare.com/workers/platform/limits/)); Durable Objects inherit memory/connection bounds alongside storage limits ([DO Limits](https://developers.cloudflare.com/durable-objects/platform/limits/)). Client `WebCodecs` encoding and Web Audio autoplay unlock vary across mobile browsers ([WebCodecs](https://developer.mozilla.org/en-US/docs/Web/API/WebCodecs_API), [Autoplay](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay)).
- **Opinion (Clean Execution Boundary):** Workers/Durable Objects handle **auth, intent/job state machines, credit reservations, and signed object URLs only**—never CPU/GPU video encoding. Heavy final exports run either client-side (`WebCodecs` where supported, streaming chunks to region-appropriate object storage with persistent cancel/status polling) or via a dedicated single-region asynchronous GPU worker queue. Devices without stable `WebCodecs` / export retain deterministic **interactive replay** cleanly and show a clear export-unavailable message rather than crashing or hanging (`no unquoted cloud export promise`).
- **Director Candidate Note (`Fact / Opinion`):** Cloud.ru lists managed `GigaChat3-10B-A1.8B` (`12.20 RUB/M`, [Tariff PDF](https://cdn.cloud.ru/docs/legal/tariffs/evolution/current-version/foundation-models.pdf)) separately from open `GigaChat3.1-10B-A1.8B` ([HuggingFace](https://huggingface.co/ai-sage/GigaChat3.1-10B-A1.8B)). Compact prompts (`<= 4k` tokens per `C-1`) and compare managed `10B`, managed `37B`, open `Lightning`, and `Qwen3-30B-A3B` (`S6`, `S7`).
- **Neural Restyle Bounds (`Fixes B-5`, `Answers B GAP #5`):**
  - Default `Wan-AI/Wan2.2-Animate-2-14B` configs require **`8 × A800 (80GB)`** (`720p`) or **`2 × A800 (80GB)`** (`480p`, or single 80GB A800 with heavy CPU offloading, [HF Card](https://huggingface.co/Wan-AI/Wan2.2-Animate-2-14B)). Exclude `Kandinsky 5.0` from default restyle until driving-video preservation is documented, and note `EdenLive` ([HF Card](https://huggingface.co/VAST-AI/EdenLive)) carries non-commercial FLUX components.
  - **Bounded Gate:** Inside optional post-core work only (`S8`), run a **`5`-clip `480p` screening spike** (`~$40–$80` compute cap on single offloaded 80GB A800/H100) before committing to the full `20`-clip two-character gate (`>= 18/20` zero action/prop/dialogue drift, `>= 70%` adult preference over Deterministic Final, `<= $1.00/accepted minute` incl. retakes). Conditioning never guarantees invariance ([Wan Paper](https://arxiv.org/html/2509.14055v1)).

---

## 4. Target Devices, Core Frame Floor & Set Geometry (`Fixes A-7`)
- **Target Device Classes & Core Budgets (`Answers A GAP #6`):** Record three explicit hardware baselines in Day-1 telemetry (`iPad/Safari` available test unit, `lower-end Android/Chrome` target tablet, and `developer desktop Chrome`). Enforce a **provisional core-scene target of `>= 30 FPS` median**, **`p95` frame interval `<= 50 ms`**, bounded boot/pack asset load bytes, explicit user-gesture Web Audio unlock before TTS playback, thermal/background-resume survival (`60 s` scene), and **`720p` export `<= 3×` realtime duration with `<= 100 ms` A/V drift** (dropping cleanly to replay-only if device fails export spike).
- **World Geometry & Spark Priority:** Core scene stays **authored Three.js meshes + Rapier colliders** (`>= 30 FPS` floor). Optional **authored** (never episode-reconstructed) `@sparkjsdev/spark` (`MIT`, [GitHub](https://github.com/sparkjsdev/spark)) perimeter `.spz` backdrops run **only** if core device/director budgets leave spare capacity, requiring `>= 45 FPS` on the target tablet, zero depth seams, and `>= 30%` setup labour savings. `VGGT-1B-Commercial` ([GitHub](https://github.com/facebookresearch/vggt)) remains strictly internal scale reference, pending rights clearance (`S2`).
