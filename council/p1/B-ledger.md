# P1 Position Ledger — Member B

## Summary & Core Bet
- **Opinion:** MaBear's highest-ROI path over the current WebGL prototype is **Video-to-Engine Distillation**—mining show comedy grammar, character motion curves, audio stems, lookdev, and 3DGS backdrops from existing episodes into deterministic Three.js staging, paired with push-to-talk kid directing, an optional structure-locked V2V export, and a 60s live-chat proof of Horizon 2.
- **Fact (repo baseline):** The current prototype renders 9 procedurally recreated characters on WebGL/Three.js with ~370k triangles, ~9% Masha / ~20% Bear foot slip, rigid skirt/kerchief geometry, rule-based visemes, synthesized stand-in audio, and zero likeness approval ([README.md](file:///Users/ilya.baimetov/Projects/mabear/README.md), [docs/STATUS.md](file:///Users/ilya.baimetov/Projects/mabear/docs/STATUS.md), [docs/SPEC.md](file:///Users/ilya.baimetov/Projects/mabear/docs/SPEC.md)).

## Critical P0 Self-Audit & Licence Findings
1. **Protocol Conflict in `voice_tts_cloning` (Fact):** My P0 proposal ([B-proposal.md](file:///Users/ilya.baimetov/Projects/mabear/council/p0/B-proposal.md)) proposed extracting Masha episode vocal stems to fine-tune `CosyVoice 2` / `Fish Speech` / `F5-TTS`. Per `council/PROTOCOL.md`, Masha's real child voice actors must **never** be cloned. P1 records P0 accurately with an explicit **blocker/confidence=20** flag; P3 will replace Masha's vocal source with a consented adult actress or bespoke synthetic/non-child timbre while retaining the Bear/Wolves non-verbal cue strategy.
2. **Non-Commercial Licence Traps Found in P0 Candidates (Fact):**
   - `MASt3R` (`CC BY-NC-SA 4.0`), `GVHMR` (non-commercial + MPI SMPL), `WHAM` (research + SMPL), `EMOCA` (non-commercial research), `Fish Speech` weights (`CC-BY-NC-SA 4.0`), and `F5-TTS` official weights (`CC-BY-NC 4.0`) cannot ship directly in a commercial Sber/consumer pipeline without replacement or commercial licensing.
   - `VGGT` restricts base checkpoints to NC, though `VGGT-1B-Commercial` checkpoint excludes only military use (`facebookresearch/vggt`).
   - `CAMDM` splits PyTorch training/inference (`Apache-2.0`) from Unity integration (`GPL-3.0`), and `MoMask` (`MIT`) depends on `SMPL` terms.
   - `@sparkjsdev/spark` (`MIT`), `SAM2` (`Apache-2.0`), `PySceneDetect` (`BSD-3-Clause`), `TransNetV2` (`MIT`), `ViTPose` (`Apache-2.0`), `DWPose` (`Apache-2.0`), `TRELLIS`/`TRELLIS.2` (`MIT`), `TripoSG` (`MIT`), `Wan2.1` (`Apache-2.0`), `QwenAudio/CosyVoice` (`Apache-2.0`), `salute-developers/GigaAM` (`MIT`), and `Audio2Face-3D-SDK` (`MIT` code + NVIDIA Open Model License) allow commercial usage under their stated terms.
3. **Silent Areas in P0 (Fact):** `B-proposal.md` did not address `hosting_serving_cost`, `kids_safety_compliance`, `ip_licensing`, or a dated `roadmap_first_90_days`. Per protocol, those rows are marked `"SILENT"` here and will be filled in P3.

## Area Notes (Fact / Estimate / Opinion)
- **`product_scope` (Fact / Estimate / Opinion):** Target kids ages 5–9 (`TAM 24.7M / SAM 8.6M` per project source deck) via voice-first Push-to-Talk RU ASR -> Series-Tuned Director -> instant real-time 3D episode playback (estimated ~2–3s director-to-play latency on warm worker + streaming ASR), optional 1-click HD stylized V2V share export, and a 60s Horizon 2 live voice chat demo ("Поговори с Машей").
- **`world_and_assets` (Fact / Opinion):** Use `@sparkjsdev/spark` (`MIT`, `https://github.com/sparkjsdev/spark`) in the existing Three.js WebGL renderer for `.spz` 3DGS forest/yard/cabin backdrops reconstructed from episode pans (`VGGT` / `COLMAP` commercial-safe path replacing NC `MASt3R`), composited with foreground interactive meshes (`door`, `fridge`, `oven`, `table`, `samovar`), Rapier colliders, episode LUTs, SSS, rim light, shell fur, and `SAM2`-extracted (`Apache-2.0`) surface textures.
- **`character_models_rigs` (Fact / Estimate):** Distill multi-angle episode stills via `TRELLIS` / `TripoSG` (`MIT`, vs custom-licensed `Hunyuan3D 2.0`) into stylized base sculpts baked into Meshopt `.glb` with Mixamo-named skeletons (`Estimate`: 2–4 person-weeks per hero rig cleanup).
- **`motion` (Fact / Estimate / Opinion):** Stage A mines 50–100 clean shots/character with 3D humanoid/quadruped trackers (`GVHMR`/`WHAM` research-only warning -> needs cleanroom commercial tracker or direct manual/IK curation; `ViTPose`/`DWPose` `Apache-2.0` + IK for Bear; `SMIRK` `MIT` + FLAME check / `EMOCA` NC warning for faces) into Motion Matching + Inertial Blending + cartoon anticipation/overshoot springs; Stage B explores `CAMDM` (`Apache-2.0` PyTorch) / `MoMask` (`MIT`, avoiding SMPL dependency in production).
- **`behavior_direction_llm` (Fact / Opinion):** Run `PySceneDetect` (`BSD-3-Clause`) / `TransNetV2` (`MIT`) + multimodal VLM (`Gemini` / `Qwen2.5-VL`) on 50–100 episodes to extract BeatScript comedy JSON (reaction pause timing, gag setups, camera cuts), then RAG-ground / LoRA-tune the Director LLM.
- **`rendering_realtime_vs_video_gen` (Fact / Estimate):** Primary interactive loop stays 60 fps deterministic Three.js + Spark 3DGS (`Estimate`: 0 GPU inference cost at playback); optional shareable HD clip export runs structure-locked V2V (`Wan2.1` `Apache-2.0` / `Kandinsky` / `Cosmos` + depth/normal/flow ControlNet + identity LoRA) (`Estimate`: `$0.05-$0.30` per 10s HD clip on rented H100/A100 spot GPU, high latency `30-120s`, not real-time).
- **`voice_tts_cloning` (Fact / Opinion):** P0 proposed Masha episode stem harvesting -> `CosyVoice 2` (`Apache-2.0`) / `Fish Speech` (`CC-BY-NC-SA`) / `F5-TTS` (`MIT`/`CC-BY-NC`) + Russian ASR (`GigaAM` `MIT`). Flagged non-compliant for child voice cloning; Bear/Wolves non-verbal 100-clip reaction library remains zero-TTS and core to P0 (requires IP clearance for verbatim show stems).
- **`lip_sync` (Fact):** Replace rule-based visemes with waveform-driven `NVIDIA/Audio2Face-3D-SDK` (`MIT` SDK / NVIDIA Open Model License) or ONNX `HuBERT -> 52 ARKit blendshapes` synced with `SMIRK`-mined blink/brow curves.
- **`sfx_ambience` & `music` (Fact):** Separate episode stems with `Demucs` (`MIT` code, check weights licence) / `Mel-Band Roformer` (`MIT`/`GPL-3.0` depending on repo/weights) to catalog and recreate synchronized foley cues and comedic musical stings (pizzicato, balalaika/accordion, bassoon).
- **`footage_data_extraction` & `training_finetuning` (Fact / Estimate):** Offline Video-to-Engine batch pipeline over show footage; outputs feed Director LoRA/RAG, Stage B motion adapter, licensed voice synthesis, and V2V LoRA. `Estimate`: `$300-$2,500` one-time cloud GPU cost for 50–100 episodes (offline batch inference + LoRA runs, no giant from-scratch video pretraining).

```json
{
  "core_bet": "Video-to-Engine Distillation mines episode comedy grammar, motion curves, audio stems, and Spark 3DGS backdrops into deterministic Three.js WebGL playback, plus optional geometry-locked V2V HD export and voice-first directing.",
  "rows": [
    {
      "area": "product_scope",
      "choice": "Voice-first Push-to-Talk RU kid directing into real-time 3D episodes, plus optional 1-click HD V2V export and 60s Horizon 2 live voice chat demo",
      "rejected": ["Prompt-to-pixel end-to-end video generation", "Text-only UI for 5-6 year old pre-readers"],
      "why": "Kids 5-9 invent stories aloud; deterministic 3D gives 60fps interactivity while V2V export and live chat cover shareability and Horizon 2.",
      "confidence": 82,
      "cost": "$0 incremental client UX; ASR $0.002-$0.01/min",
      "evidence": [
        "https://github.com/salute-developers/GigaAM",
        "file:///Users/ilya.baimetov/Projects/mabear/docs/SPEC.md"
      ],
      "kill_test": "Test PTT Russian voice prompt -> 3D BeatScript playback with 10 kids ages 5-7; drop if <70% complete an episode unaided in 2 minutes."
    },
    {
      "area": "world_and_assets",
      "choice": "Hybrid @sparkjsdev/spark 3DGS (.spz) forest/interior backdrops composited with interactive foreground Three.js meshes, Rapier colliders, SAM2 textures, and cartoon lookdev shaders",
      "rejected": ["Hand-modeling full 3D environment prop library", "Pure neural world video rendering"],
      "why": "Spark renders reconstructed episode pans at 60fps in WebGL without manual backdrop modeling, while foreground meshes keep Rapier physics and interaction exact.",
      "confidence": 75,
      "cost": "$100-$500 offline GPU photogrammetry + shader/lookdev dev time",
      "evidence": [
        "https://github.com/sparkjsdev/spark",
        "https://github.com/facebookresearch/vggt",
        "https://github.com/naver/mast3r",
        "https://github.com/facebookresearch/sam2"
      ],
      "kill_test": "Composite one Spark .spz yard backdrop behind Three.js foreground cabin/characters; drop if mobile/laptop frame time >20ms or parallax/occlusion seams break."
    },
    {
      "area": "character_models_rigs",
      "choice": "Multi-angle episode stills -> TRELLIS/TripoSG/Hunyuan3D-2 base sculpts baked into Meshopt .glb with Mixamo-named skeletons and cartoon lookdev",
      "rejected": ["Retaining ~370k-tri procedural stand-in silhouettes unchanged", "2D billboard sprites"],
      "why": "Episode multi-view sculpts fix silhouette gap faster than sculpting from scratch while preserving the existing Meshopt .glb rig pipeline.",
      "confidence": 65,
      "cost": "$50-$200 GPU generation + 2-4 weeks artist retopology/skinning",
      "evidence": [
        "https://github.com/microsoft/TRELLIS",
        "https://github.com/VAST-AI-Research/TripoSG",
        "https://github.com/Tencent-Hunyuan/Hunyuan3D-2",
        "file:///Users/ilya.baimetov/Projects/mabear/docs/STATUS.md"
      ],
      "kill_test": "Generate and skin one Masha sculpt into the Three.js rig; drop if automated retopology deforms elbows/skirt worse than current rig or fails commercial IP checks."
    },
    {
      "area": "motion",
      "choice": "Stage A 50-100 show-mined clip bank (GVHMR/TRAM/WHAM, ViTPose/DWPose + IK, SMIRK/EMOCA) via Motion Matching + Inertial Blending + cartoon springs; Stage B CAMDM/MoMask",
      "rejected": ["Pure procedural sin/cos math verbs", "Generic adult Mixamo motion library"],
      "why": "Adult Mixamo and pure math look stiff; blending 50-100 show clips with spring overshoot captures toddler bounce and Bear weight before generative motion.",
      "confidence": 72,
      "cost": "$150-$800 GPU extraction/training + 2-3 weeks TS blending engine",
      "evidence": [
        "https://github.com/zju3dv/GVHMR",
        "https://github.com/yohanshin/WHAM",
        "https://github.com/ViTAE-Transformer/ViTPose",
        "https://github.com/IDEA-Research/DWPose",
        "https://github.com/AIGAnimation/CAMDM",
        "https://github.com/EricGuo5513/momask-codes"
      ],
      "kill_test": "Extract 10 Masha run/jump/tiptoe clips and evaluate blind foot-slip (<5%) and style likeness; drop tracker if cartoon occlusion corrupts >40% of shots or NC licence blocks."
    },
    {
      "area": "behavior_direction_llm",
      "choice": "Mine BeatScript comedy grammar (shot cuts, pauses, reaction arcs) from 50-100 episodes with PySceneDetect/TransNetV2 + Gemini/Qwen2.5-VL; LoRA/RAG-ground Director LLM",
      "rejected": ["Unconditioned literal prompt-to-action mapping", "Hardcoded state machines per prompt"],
      "why": "Show identity lives in silent reaction pauses and comedic escalation; BeatScript RAG/LoRA turns one kid sentence into multi-beat gags with zero runtime GPU overhead.",
      "confidence": 88,
      "cost": "$50-$250 VLM API/GPU indexing + standard LLM inference",
      "evidence": [
        "https://github.com/Breakthrough/PySceneDetect",
        "https://github.com/soCzech/TransNetV2",
        "file:///Users/ilya.baimetov/Projects/mabear/docs/STATUS.md"
      ],
      "kill_test": "Compare VLM-RAG BeatScripts vs baseline Director on 20 kid prompts in blind rater test; drop if raters see <20% comedy/fidelity gain."
    },
    {
      "area": "rendering_realtime_vs_video_gen",
      "choice": "Real-time Three.js WebGL interactive engine + optional 1-click structure-locked V2V HD export (Wan2.1/Cosmos/Kandinsky + depth/normal/flow ControlNet + identity LoRA)",
      "rejected": ["Pure text-to-video runtime generation", "3D WebGL only with zero photoreal/studio-grade export option"],
      "why": "Real-time WebGL prevents continuity drift and server GPU blowup during iteration, while structure-locked V2V export adds studio-grade coat/fur polish on final share.",
      "confidence": 78,
      "cost": "$0 interactive render; $0.05-$0.30 per 10s HD V2V export",
      "evidence": [
        "https://github.com/Wan-Video/Wan2.1",
        "https://github.com/NVIDIA/cosmos",
        "https://github.com/ai-forever/Kandinsky-4",
        "file:///Users/ilya.baimetov/Projects/mabear/docs/SPEC.md"
      ],
      "kill_test": "Render 10s depth+normal conditioned Wan2.1 V2V pass over Three.js clip; drop V2V add-on if identity flickers across >20% of frames or latency exceeds 90s."
    },
    {
      "area": "voice_tts_cloning",
      "choice": "CONFLICTED-P0: Harvest episode vocals (Demucs+WhisperX+PyAnnote) to fine-tune CosyVoice2/FishSpeech/F5-TTS/SaluteSpeech for Masha (violates no-child-cloning rule); 100-clip non-verbal Bear/Wolves bank",
      "rejected": ["TTS generation for non-speaking Bear and Wolves", "Flat unemotional robotic TTS"],
      "why": "P0 aimed at studio Russian expressivity and zero-TTS Bear grunts, but Masha episode vocal cloning violates protocol anti-child-cloning policy and commercial NC weights trap.",
      "confidence": 20,
      "cost": "$50-$300 stem separation/training; TTS API/GPU ~$0.01-$0.05/clip",
      "evidence": [
        "https://github.com/QwenAudio/CosyVoice",
        "https://github.com/fishaudio/fish-speech",
        "https://github.com/SWivid/F5-TTS",
        "https://github.com/m-bain/whisperX",
        "https://github.com/pyannote/pyannote-audio"
      ],
      "kill_test": "Protocol violation forces immediate drop of Masha episode voice extraction before any dataset build; evaluate adult-voiced synthetic timbre replacement in P3."
    },
    {
      "area": "lip_sync",
      "choice": "Audio-driven waveform-to-blendshape lip-sync (Audio2Face-3D SDK or ONNX HuBERT -> 52 ARKit blendshapes) paired with SMIRK-mined blink/brow curves",
      "rejected": ["Text-to-viseme rule lookup table"],
      "why": "Waveform blendshapes capture Russian vowel coarticulation, giggles, and syllable emphasis accurately rather than mechanical text-letter timing.",
      "confidence": 80,
      "cost": "$0-$150 integration; negligible GPU or client ONNX CPU inference",
      "evidence": [
        "https://github.com/NVIDIA/Audio2Face-3D-SDK",
        "https://github.com/georgeretsi/smirk",
        "https://github.com/radekd91/emoca"
      ],
      "kill_test": "Feed 10 Russian expressive clips through ONNX HuBERT/Audio2Face onto Masha rig; drop if FPS falls below 30 or native Russian speakers rate sync <4/5."
    },
    {
      "area": "sfx_ambience",
      "choice": "Separate episode SFX stems via Demucs/Mel-Band Roformer to build beat-synced foley bank alongside physical collision triggers",
      "rejected": ["Generic stock foley packs only"],
      "why": "Cartoon-exaggerated footsteps, door thuds, and forest ambience from episode analysis anchor comedic punchlines far better than dry realistic stock SFX.",
      "confidence": 68,
      "cost": "$20-$100 offline Demucs batch extraction; zero runtime inference cost",
      "evidence": [
        "https://github.com/facebookresearch/demucs",
        "https://github.com/ZFTurbo/Music-Source-Separation-Training"
      ],
      "kill_test": "Verify clean stem SNR and IP clearance on 20 extracted cues; drop episode stems if music bleed > -15dB or studio bans stem reuse."
    },
    {
      "area": "music",
      "choice": "Extract/re-synthesize signature beat-locked rhythmic cues (pizzicato sneak, balalaika/accordion, bassoon fail) tied to BeatScript transitions",
      "rejected": ["Continuous unreactive background loop"],
      "why": "Timed Mickey-Mousing stings drive half the comedic pacing in slapstick scenes at near-zero runtime cost when triggered by BeatScript beats.",
      "confidence": 74,
      "cost": "$0-$200 MIDI/stem arrangement; zero runtime GPU inference cost",
      "evidence": [
        "https://github.com/facebookresearch/demucs",
        "https://github.com/ZFTurbo/Music-Source-Separation-Training"
      ],
      "kill_test": "A/B blind test 10 episodes with beat-triggered stings vs flat BGM; drop custom cue engine if kids/parents notice no comedic engagement lift."
    },
    {
      "area": "footage_data_extraction",
      "choice": "Multi-modal Video-to-Engine Distillation batch pipeline (PySceneDetect/TransNetV2, VLM JSON, VGGT/MASt3R, GVHMR/WHAM/ViTPose, SMIRK, Demucs, WhisperX+PyAnnote, SAM2)",
      "rejected": ["Single monolithic video diffusion fine-tuning on raw pixels"],
      "why": "Extracting structured comedy graphs, pose curves, stems, and 3D geometry scales indefinitely and keeps runtime interactive without relying on missing studio Maya files.",
      "confidence": 74,
      "cost": "$300-$2,500 one-time cloud GPU compute for 50-100 episodes",
      "evidence": [
        "https://github.com/Breakthrough/PySceneDetect",
        "https://github.com/facebookresearch/sam2",
        "https://github.com/m-bain/whisperX",
        "https://github.com/facebookresearch/vggt"
      ],
      "kill_test": "Run end-to-end extraction on 3 test episodes; drop if manual cleanup exceeds 4 hours per usable minute extracted."
    },
    {
      "area": "training_finetuning",
      "choice": "Targeted adapters: Director BeatScript LoRA/RAG, expressive TTS fine-tune (subject to P3 voice fix), Stage B CAMDM/MoMask motion adapter, optional V2V identity LoRA",
      "rejected": ["Training foundation video or 3D models from scratch"],
      "why": "Small task-specific LoRAs/adapters inject show style quickly and cheaply using mined structured datasets without catastrophic forgetting or millions in compute.",
      "confidence": 70,
      "cost": "$200-$1,500 cloud H100/A100 training jobs across adapters",
      "evidence": [
        "https://github.com/AIGAnimation/CAMDM",
        "https://github.com/EricGuo5513/momask-codes",
        "https://github.com/Wan-Video/Wan2.1"
      ],
      "kill_test": "Train Director BeatScript LoRA vs curated few-shot RAG on 50 episodes; drop LoRA if JSON schema error rate stays >5% or gains <10% over RAG."
    },
    {
      "area": "hosting_serving_cost",
      "choice": "SILENT",
      "rejected": ["Not specified in P0"],
      "why": "P0 omitted unit economics and server topology beyond noting client-side WebGL playback and zero extra GPU cost for comedy grammar.",
      "confidence": 0,
      "cost": "unknown",
      "evidence": [
        "file:///Users/ilya.baimetov/Projects/mabear/council/p0/B-proposal.md"
      ],
      "kill_test": "Deferred to P3 after reviewing council latency, GPU queue, and Cloudflare budget proposals."
    },
    {
      "area": "kids_safety_compliance",
      "choice": "SILENT",
      "rejected": ["Not specified in P0"],
      "why": "P0 focused on creative pipeline and demo features without specifying moderation guardrails, PII/voice retention rules, or COPPA/152-FZ compliance.",
      "confidence": 0,
      "cost": "unknown",
      "evidence": [
        "file:///Users/ilya.baimetov/Projects/mabear/council/p0/B-proposal.md"
      ],
      "kill_test": "Deferred to P3; must enforce child-voice non-cloning and strict input/output safety gates."
    },
    {
      "area": "ip_licensing",
      "choice": "SILENT",
      "rejected": ["Not specified in P0"],
      "why": "P0 bypassed Animaccord ownership, 2026 court status, and non-commercial ML weight restrictions (GVHMR/WHAM/MASt3R/EMOCA/Fish/F5) in favor of technical distillation.",
      "confidence": 0,
      "cost": "unknown",
      "evidence": [
        "file:///Users/ilya.baimetov/Projects/mabear/council/p0/B-proposal.md"
      ],
      "kill_test": "Deferred to P3; requires formal rights holder clearance before any episode-mined asset ships commercially."
    },
    {
      "area": "roadmap_first_90_days",
      "choice": "SILENT",
      "rejected": ["Not specified in P0"],
      "why": "P0 gave an un-dated priority sequence (Director/voice -> Motion -> Lookdev/Spark -> V2V export) without sprints, staffing, or go/no-go dates.",
      "confidence": 0,
      "cost": "unknown",
      "evidence": [
        "file:///Users/ilya.baimetov/Projects/mabear/council/p0/B-proposal.md"
      ],
      "kill_test": "Deferred to P3; will anchor a gated 90-day plan aligned with prototype QA gates."
    }
  ]
}
```
