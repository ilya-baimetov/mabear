# S3 — Architecture and Rendering

**Owner:** Member B (elected by majority vote in [TALLY.md](../p4/TALLY.md))  
**Scope:** Deterministic engine vs. generative video vs. hybrid two-speed rendering, IP-agnostic character packs, world geometry / `@sparkjsdev/spark`, and replay/bake-off guarantees.  
**Labels:** **Fact**, **Estimate**, **Opinion**, and **Owner constraint** ([C-owner-constraints.md](../C-owner-constraints.md)).

---

## 1. Core Architectural Decision (Fact / Opinion / Owner Constraint)
- **Opinion:** Keep the deterministic client **Three.js WebGL + Rapier Web Worker** 3D engine as the authoritative simulation and rendering core. Never replace interactive scene staging with free-form end-to-end text-to-video generation (`Sora`-style diffusion, Veo 3.1, or real-time stream restyling), which breaks object permanence, multi-character contact, beat-level editing, and `$2–5/month` child subscription unit economics (`Owner constraint`).
- **Fact (Current Baseline):** MaBear already runs an authoritative Three.js + Zod-validated BeatScript pipeline with deterministic skeletal playback, Rapier physics in a Web Worker, client-side audio timeline sync, and a behind-the-scenes honesty overlay ([SPEC.md](../../docs/SPEC.md), [STATUS.md](../../docs/STATUS.md)).
- **Opinion (IP-Agnostic Character Pack Boundary):** Decouple the runtime engine cleanly from any single franchise via versioned **Character Packs** (`mesh/rig + facial blendshapes + signature motion clips + behavior RAG corpus + licensed voice recipe + character bible + provenance manifest`). This lets the exact same engine host a private Masha test pack, a Sber/Soyuzmultfilm pilot pack, or original IP depending on counsel clearance (`S2`).

---

## 2. Two-Speed Pipeline & Replay Determinism

```mermaid
flowchart LR
    U["Child Input (RU primary, EN second)<br/>Push-to-Talk GigaAM ASR / Text / Storyboard"] --> M1["Pre-Director Safety & Classifier Gate"]
    M1 --> DIR["Director LLM (Non-RU: Haiku 5.5;<br/>RU: MIT GigaChat 3.1 Lightning / cloud.ru)"]
    RAG["Private Gold BeatScript RAG (~200 scenes)<br/>+ Character Pack Bible"] --> DIR
    DIR --> VAL["Zod Schema & Continuity Validator"]
    VAL --> COMP["Deterministic Timeline Compiler<br/>Paths, Camera, Audio-Aligned Visemes, Rapier Cues"]
    COMP -->|"Speed 1: Instant Client Play (~$0.001-0.004/min)"| DRAFT["Live Three.js WebGL Draft (60 fps target)"]
    DRAFT -->|"Approve Draft (Beats Frozen; Zero LLM Re-Call)"| FIN{"Final Render Mode"}
    FIN -->|"Speed 2A: Premiere Final (Included)"| PREM["Deterministic Offline Engine Pass<br/>SSAA, Soft Shadows, AO, Motion Blur, Fur Shader, Foot-Lock<br/>(Device Offline; Weak-Tablet Cloud L4 = Credits)"]
    FIN -->|"Speed 2B: Magic Final (Credits; Gated on Bake-off)"| MAG["Structure-Locked Video Restyle<br/>RGB + Depth + Normal + Pose -> Apache Wan2.2-Animate-2 / MIT Kandinsky 5.0"]
    PREM --> SAFE["Post-Render Moderation Gate"]
    MAG --> SAFE
    SAFE -->|"Parent-Approved Finals Only"| LIB["Community Data Library (RU Hosting / R2)<br/>Pinned Script + Asset/Engine Versions + Audio + Seed"]
    LIB -->|"Viewer Replays & Future Horizon-2 Games"| REPLAY["Viewer Browser Re-Render (~$0 Video Streaming)"]
```

### How Each Layer Operates
1. **Free Real-Time Draft (Interactive Loop, Estimated `~$0.001–$0.004/min` variable AI):**
   - **Director invocation:** Called **only** on newly submitted or edited story beats; replays, scrubs, camera tweaks, and remixes reuse cached BeatScripts (`0` LLM tokens). For Russia, Anthropic is unsupported effective 12 Nov 2026 ([Supported Regions](https://www.anthropic.com/supported-countries)), and SaluteDevices ceased new corporate processing after 30 Nov 2026 ([Sber Tariffs](https://developers.sber.ru/docs/ru/gigachat/tariffs/legal-tariffs)); therefore Russia targets self-hosted `GigaChat 3.1 Lightning` (`MIT`, [Model Card](https://huggingface.co/ai-sage/GigaChat3.1-10B-A1.8B)) or verified `cloud.ru` GigaChat Evolution tariffs ([cloud.ru Tariffs](https://cloud.ru/documents/tariffs/evolution/foundation-models)), with `Qwen3-30B-A3B` (`Apache-2.0`, [Model Card](https://huggingface.co/Qwen/Qwen3-30B-A3B)) fallback. **Zero training or distillation from Opus, GPT, or Gemini outputs (`Owner constraint`, [Anthropic D.4](https://www.anthropic.com/legal/commercial-terms)).**
   - **Draft picture:** Real-time Three.js WebGL on the child's device (`$0` server render cost).
2. **Premiere Final (Included Subscription Allowance, Estimated `~$0.01–$0.05/min` variable):**
   - **Opinion (Critical Invariant):** Finalization **never re-directs** the story; it consumes the child's approved, frozen BeatScript so a paid Final never changes dialogue or action.
   - **Upgrades:** Full-precision TTS (`S5`), offline multi-sample WebGL render on device (higher-res shadow maps, screen-space ambient occlusion, fur shell shading, cloth secondary motion, offline foot-locking, frame-exact audio-aligned lip sync). Cloud L4 offloading (`$0.44/h` Community / `$0.69/h` Secure on [RunPod](https://www.runpod.io/gpu-models/l4)) for weak tablets moves to **credit billing** (`Estimate: ~$0.03–$0.35/min`), preventing heavy cloud renders from breaking `$2–5/mo` unit economics.
3. **Magic Final (Credit-Only Optional Restyle, Estimated `~$0.25–$1.00/min` unmeasured, Bake-Off Gated):**
   - **Fact:** Decart's `Lucy 2.6` real-time endpoint carries a scheduled removal date of **27 Dec 2026** ([fal Lucy 2.6](https://fal.ai/models/decart/lucy-2-6/realtime)), and Lightricks `LTX-2` weights restrict free commercial usage to entities below **\$10M annual revenue** ([LTX-2 License](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2)), disqualifying both for enterprise/Sber deployment. `EdenLive` ([GitHub](https://github.com/VAST-AI-Research/EdenLive)) achieves ~24.7 FPS at 1280×704 on an RTX 5090 (with an 80 GB CUDA 13 verified install profile and non-commercial FLUX components in its workbench, [HuggingFace](https://huggingface.co/VAST-AI/EdenLive)), making it a watch-list research track rather than a 90-day dependency.
   - **Candidate Stack:** Condition offline restyle on Three.js RGB, depth, normal, and skeletal pose passes using **Apache-2.0** `Wan2.2-Animate-2-14B` ([HuggingFace](https://huggingface.co/Wan-AI/Wan2.2-Animate-2-14B)) or **MIT** `Kandinsky 5.0` ([GitHub](https://github.com/kandinskylab/kandinsky-5)).
   - **Fact / Rejection of Guarantee:** Conditioning **does not mathematically lock geometry or guarantee zero limb/identity hallucinations** ([Wan-Animate paper](https://arxiv.org/html/2509.14055v1)). Therefore Magic must pass the P4 `BAKE-OFF` gate (`>=18/20` zero action/prop/dialogue drift, `>=70%` adult preference over Premiere, `<= $1.00`/accepted minute including retakes) before UI release.
4. **Community Library & Replay Pinning:**
   - **Opinion:** Because community episodes are stored as BeatScript JSON + generated audio + seed rather than MP4 streams (except optional cached Magic exports), **deterministic replay** requires pinning `packVersion`, `assetHashes`, `engineVersion`, `compilerVersion`, random `seed`, and `audioAssetIds` alongside the BeatScript. That same structured representation cleanly supports future interactive Horizon-2 mini-games.

---

## 3. World Geometry & `@sparkjsdev/spark` Bake-Off Boundary (`BAKE-OFF`)
- **Fact:** `@sparkjsdev/spark` ([GitHub](https://github.com/sparkjsdev/spark), `MIT`) renders `.spz` 3D Gaussian Splatting directly inside Three.js `WebGLRenderer`. However, reconstructing backdrops from copyrighted TV episode pans using `MASt3R` (`CC BY-NC-SA 4.0`, [GitHub](https://github.com/naver/mast3r)) or base non-commercial `VGGT` checkpoints violates both rights holders' pixel/output claims and non-commercial weight licences, and series cuts/occlusion leave geometric holes.
- **Adopted Direction:** Author clean interactive foreground sets (cabin, porch, yard, interior props) as Three.js meshes with exact Rapier colliders, using commercial `VGGT-1B-Commercial` ([VGGT GitHub](https://github.com/facebookresearch/vggt)) or artist proportions strictly as **private internal scale reference** (replacing `CC BY-NC 4.0` `Depth Anything 3 Large/Giant`, [DA3-Large](https://huggingface.co/depth-anything/DA3-LARGE)).
- **Week 1–2 `world_and_assets` Bake-Off:** Test whether **original/authored** (never episode-reconstructed) `@sparkjsdev/spark` `.spz` forest perimeter backdrops composite cleanly behind foreground meshes on a mid-range tablet (`Pass: >=45 FPS`, zero depth/occlusion seams, `>=30%` artist environment time saved). If it fails any metric, keep pure authored Three.js meshes + stylized LUT/rim shaders (`A/C` default).
