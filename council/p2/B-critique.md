# P2 Cross-Critique — Member B

## Protocol & Conflict-of-Interest Audit (Authored by C)
- **Fact (Bias Check):** [PROTOCOL.md](file:///Users/ilya.baimetov/Projects/mabear/council/PROTOCOL.md) blocks self-votes on SRI and section owners cleanly; section tie-breaking (`lowest letter`) favors **A**, not **C**.
- **Fact (COI / Procedural Breach):** [C-proposal.md](file:///Users/ilya.baimetov/Projects/mabear/council/p0/C-proposal.md#L153-L192) appends a post-P0 pricing erratum **and** modifies two lines earlier in the body ("Two lines elsewhere on the page changed with it"), violating Section 1's append-only erratum rule while eliminating C's `hosting_serving_cost` silence relative to A and B. C's session also claims sole post-`DONE` GitHub snapshotting ([C-env.md](file:///Users/ilya.baimetov/Projects/mabear/council/p0/C-env.md#L7)) and embeds C's 2026 court framing and child-voice prohibition directly into `PROTOCOL.md` (though those guardrails themselves are valid and bind all members).

---

## Critique of Member A

### Steelman (Opinion)
A rightly warns that finished TV episodes are 2D edited renders, not clean 3D supervision, making an artist-built Masha/Bear facial and movement rig plus a structured acting vocabulary the core product moat. Keeping the persistent browser Three.js scene authoritative while bounding neural rendering and fine-tuning behind retrieval baselines avoids catastrophic continuity drift and unverified GPU burn.

### Factual Errors & Licence Traps (Fact)
- **Silent Commercial Licence Traps in P0 Candidates:** A's [P0 proposal](file:///Users/ilya.baimetov/Projects/mabear/council/p0/A-proposal.md#L82-L87) recommends `HY-Motion 1.0`, `FlowHMR`, and `GVHMR` without flagging restrictions (only partially noted as "require review" in [A-ledger.md](file:///Users/ilya.baimetov/Projects/mabear/council/p1/A-ledger.md#L11)): `HY-Motion-1.0` excludes **EU, UK, and South Korea** and gates commercial >1M MAU (`https://github.com/Tencent-Hunyuan/HY-Motion-1.0`); `FlowHMR` weights are **non-commercial only** (output animations exempt, `https://github.com/flowhmr/flowhmr`); `GVHMR` is **non-commercial research** + MPI SMPL (`https://github.com/zju3dv/GVHMR`).
- **Verified Claims:** A's repo defects (`assets.ts:226` `mashaPerformance`, `dialogue.ts:50` text-viseme spread, `speech.ts:48` fixed `emotion: 'happy'`), `ElevenLabs` PVC owner-verification rule, `EdenLive` 24+ FPS RTX 5090 / 80 GB install note, and `A-source-notes.md` Cloudflare R2 `$0.015 -> $0.0185/GB-month` Jan/Mar 2027 change are verified.

### Three Weakest Bets & Kill Tests (Opinion)
1. **Single 15–20s Scene Scope (`product_scope`):** Polishing one entrance dialogue before building voice-first UX delays testing pre-readers (ages 5–7). *Kill test:* A/B voice-triggered multi-beat scenes vs one deep scene across 10 children; drop single-scene gating if kids demand new locations/props within 90 seconds.
2. **Omitting VLM Comedy Mining in Core Loop (`behavior_direction_llm`):** Relying on small hand-authored performance retrieval misses TV pacing patterns (reaction cuts, beat timing). *Kill test:* Compare hand-authored retrieval vs 200-scene VLM-extracted BeatScripts on 15 child prompts in blind parent scoring; drop manual-only library if VLM retrieval wins >=20%.
3. **Zero Cost/Compliance Architecture (`hosting_serving_cost`, `kids_safety_compliance`):** Full `SILENT` status leaves unit economics and COPPA/152-FZ exposure unaddressed. *Kill test:* Block pilot approval until per-child unit cost fits <\$0.55/month and child-safety gates pass red-teaming.

### Ideas to Steal (Opinion)
- **Retrieval-before-fine-tuning** with episode-level held-out evaluation (never splitting adjacent frames).
- **Audio-aligned TTS visemes** as the fast baseline A/B against Audio2Face-3D.
- **Synthetic rig renders** to fine-tune Masha pose trackers across cartoon proportions.

---

## Critique of Member C

### Steelman (Opinion)
C anchors the strategy in hard commercial reality: the May–Nov 2026 Kuzovkov vs Animaccord dispute, Ukraine's Aug 2026 sanctions, Anthropic's Nov 2026 Russia ban, and a store-feasible **\$0.28/month** free-Draft / credit-Final economic model where episodes store replayable BeatScript data instead of video. Making the engine IP-agnostic with swappable character packs de-risks Sber's pilot regardless of court outcomes.

### Factual Errors & Unpriced Constraints (Fact)
- **Miscounted Fal/Meshy Jobs:** C claims *"Seven are Meshy v7.1 image-to-3D GLBs with 24-joint auto-rigs (about \$16 of jobs)"* ([C-proposal.md](file:///Users/ilya.baimetov/Projects/mabear/council/p0/C-proposal.md#L24)). Repo truth ([ASSETS.md](file:///Users/ilya.baimetov/Projects/mabear/docs/expansion/ASSETS.md#L3-L25)): **\$15.80** covered **12 accepted fal jobs** spanning **6 generated characters** (`bear`, `lady_bear`, `hare`, `squirrel`, `rival_bear`, `rosie`), **5 environment/prop GLBs**, and 1 rejected Rosie; Masha was reused from an earlier trial (7 generated characters total in `assets.ts:56`).
- **Copyleft & Non-Commercial Traps Ignored in Sber Product Picks:**
  - `Seed-VC` (`https://github.com/Plachtaa/seed-vc`) is **GPL-3.0**, creating copyleft contamination for proprietary voice pipelines.
  - `Fish Audio S2` (`arXiv:2603.08823`, WER **2.400%** vs MiniMax **4.281%** vs ElevenLabs **3.878%** verified on Table 3) uses the **Fish Audio Research License (non-commercial)** requiring a paid commercial agreement.
  - `LTX-2` weights (`https://github.com/Lightricks/LTX-2`) allow royalty-free commercial use **only <\$10M ARR**; Sber scale (`>=\$10M ARR`) requires commercial licensing, contradicting free self-hosted `Magic`.
- **Mixed Video Resolution & Unpriced Russia/Cloud Economics:**
  - `LTX-2.3 Fast API` `\$0.04/s` is the **1080p** price (`720p` is `\$0.03/s` on fal.ai), mixed alongside `Veo 3.1 Fast (720p)` (`\$0.10/s`).
  - C notes Claude is banned in Russia (`Nov 2026`), yet puts `Haiku 5.5` into the `\$0.001/min` Draft budget while omitting GPU inference costs for the proposed Russian distilled model, ignoring `~63 MB` per-voice browser download for `ru_RU` `Piper` ONNX, and letting worst-case Cloud Premiere on RunPod L4 (`\$0.69/h` Secure vs `\$0.44/h` Community; `\$0.35/min` top estimate × 15 heavy min = **\$5.25/mo**) wipe out `\$2.10–2.55` net ARPU.

### Three Weakest Bets & Kill Tests (Opinion)
1. **Silent "Babble" + 63 MB Piper Drafts (`voice_tts_cloning`):** Pre-readers ages 5–7 lose magic fast if free Drafts squawk Animalese or block on 63 MB downloads. *Kill test:* 20 parent-child A/B sessions comparing babble vs fast Russian speech; drop babble if >30% disengage before Premiere.
2. **Untested Mobile Premiere + Cost-Capped LTX-2 Magic (`rendering_realtime_vs_video_gen`):** Offline tablet shader/fur rendering latency and LTX-2 single-take restyle quality are unmeasured (`\$0.25/min` assumes zero retakes). *Kill test:* Benchmark WebGL offline pass on mid-range Android tablet + 10-clip LTX-2/Wan2.1 depth-locked retake rate; drop Magic if latency >120s or retakes exceed 1.5x.
3. **Thin Child Safety Plan for Community Sharing (`kids_safety_compliance`):** Deferred moderation stack leaves 152-FZ / COPPA exposure. *Kill test:* Red-team 100 adversarial prompts and block community sharing until automated classifier + parent-gate blocks 100% of unsafe outputs.

### Ideas to Steal (Opinion)
- **IP-agnostic character pack** & **episodes saved as data (script + audio + seed)** at ~\$0 community playback cost.
- **Free Draft -> Premiere/Magic credit separation** where finals never re-direct user beats.
- **Qwen3-TTS (`Apache-2.0`, ~97 ms TTFA, RU)** / adult performer recipe (replacing B's non-compliant P0 child-cloning idea).
- **Russian launch readiness** (`GigaChat` / distilled 7–8B director avoiding Anthropic region ban).

---

## Divergence Map (16 Areas)
| Area | Class | Split Summary |
|---|---|---|
| `product_scope` | `values` | A: 1 deep 20s benchmark; B: voice-first + chat + V2V; C: Draft/Premiere/Magic tiers + pack platform. |
| `world_and_assets` | `empirical` | B: Spark `.spz` 3DGS backdrops + meshes; A/C: authored meshes only (depth/images internal). |
| `character_models_rigs` | `empirical` | A/C: artist-built hero Masha/Bear rigs first; B: TRELLIS/TripoSG multi-view sculpts -> retopo. |
| `motion` | `empirical` | B: 50–100 show-mined clips + Motion Matching; C: ~20 MoCapAnything clips + HY-Motion; A: small authored set + bounded capture. |
| `behavior_direction_llm` | `empirical` | B: 50–100 ep BeatScript RAG/LoRA; A: curated retrieval first; C: 200-scene gold set RAG -> Haiku/distilled GigaChat for RU. |
| `rendering_realtime_vs_video_gen` | `empirical` | A: WebGL core + EdenLive test; B: WebGL+Spark + Wan2.1 V2V export; C: WebGL Draft + offline Premiere + LTX-2/Kandinsky Magic. |
| `voice_tts_cloning` | `wrong:B` | **B's P0 episode child-voice cloning violates protocol**; A/C keep stock/Qwen3-TTS/consented adult; C splits Draft babble (`empirical`). |
| `lip_sync` | `empirical` | A/C: audio-aligned phoneme visemes first, Audio2Face optional; B: Audio2Face-3D/HuBERT + SMIRK directly. |
| `sfx_ambience` | `empirical` | B: Demucs episode SFX stem bank (IP risk); A/C: event-driven physics foley + human Bear grunts. |
| `music` | `values` | B: extract/recreate show stings (copyright risk); C/A: original mood stems / Lyria RealTime avoiding score imitation. |
| `footage_data_extraction` | `values` | B: large multi-modal batch pipeline; A/C: small private gold set (~200 scenes), never ship episode weights. |
| `training_finetuning` | `empirical` | A: delay until retrieval fails; B: BeatScript + motion + V2V LoRAs; C: Opus->open RU director + private style LoRA. |
| `hosting_serving_cost` | `empirical` | A/B silent in P0; C gives Draft/Premiere/Magic model needing RU inference & L4 tail corrections. |
| `kids_safety_compliance` | `values` | A/B silent in P0; C sketches closed sharing without moderation/COPPA/152-FZ architecture. |
| `ip_licensing` | `values` | B silent in P0; A notes partnership dependency; C designs around 2026 Kuzovkov/Animaccord court split + sanctions. |
| `roadmap_first_90_days` | `values` | B undated; A single-scene variation ladder; C 2-week bake-off -> 6-wk gold-set/motion -> 8-wk two speeds. |

```json
{
  "audit": [
    {"author": "A", "claim": "improved facial rig is also enabled in the current asset loader (src/engine/assets.ts:226)", "verdict": "verified", "source": "file:///Users/ilya.baimetov/Projects/mabear/src/engine/assets.ts#L226", "note": "mashaPerformance: id === 'masha' passed to generatedRig."},
    {"author": "A", "claim": "dialogue.ts:50 distributes text-derived mouth shapes across the line's duration", "verdict": "verified", "source": "file:///Users/ilya.baimetov/Projects/mabear/src/compiler/dialogue.ts#L48-L65", "note": "visemesFor evenly spaces downsampled tokens over total - 0.3s."},
    {"author": "A", "claim": "speech.ts:48 fixes delivery to emotion: 'happy'", "verdict": "verified", "source": "file:///Users/ilya.baimetov/Projects/mabear/src/shared/speech.ts#L48", "note": "Hardcoded voice_setting.emotion = 'happy'."},
    {"author": "A", "claim": "EdenLive authors report 24+ FPS on an RTX 5090, and repository lists an 80 GB NVIDIA environment", "verdict": "verified", "source": "https://github.com/VAST-AI-Research/EdenLive", "note": "Verified >24 FPS 720p on RTX 5090 for 5B model + 80 GB setup docs."},
    {"author": "A", "claim": "ElevenLabs professional cloning requires the voice owner to create and verify their clone", "verdict": "verified", "source": "https://elevenlabs.io/docs/help-center/product/voices/voice-cloning/can-i-create-a-professional-voice-clone-of-someone-elses-voice", "note": "Confirmed voice owner biometric verification prevents cloning third parties even with consent."},
    {"author": "A", "claim": "HY-Motion 1.0 useful experiment without commercial/region caveats in P0", "verdict": "wrong", "source": "https://github.com/Tencent-Hunyuan/HY-Motion-1.0", "note": "Custom Tencent-Hunyuan license excludes EU, UK, and South Korea and caps free commercial at 1M MAU."},
    {"author": "A", "claim": "FlowHMR / GVHMR usable for Masha motion recovery without P0 non-commercial warning", "verdict": "wrong", "source": "https://github.com/flowhmr/flowhmr", "note": "Both FlowHMR weights and GVHMR code/weights are non-commercial research only (FlowHMR exempts output animations; GVHMR binds SMPL)."},
    {"author": "A", "claim": "R2 Standard storage changes $0.015 to $0.0185/GB-month from Jan 1, 2027 (existing Mar 15, 2027)", "verdict": "verified", "source": "https://developers.cloudflare.com/r2/pricing/", "note": "Confirmed exact scheduled R2 pricing change and zero egress."},
    {"author": "A", "claim": "RBC May 13, 2026 & Kommersant Aug 29, 2026 Animaccord/Kuzovkov dispute (Oct 19 hearing, 2010 license expired 2025)", "verdict": "unverifiable", "source": "https://awn.com/news/oleg-kuzovkov-regains-masha-and-bear-control-now-pre-production-feature", "note": "May/Nov 2026 Moscow dispute confirmed independently via AWN/Mediabaza; specific Aug/Oct dates rely on paywalled Kommersant snippet."},
    {"author": "C", "claim": "Seven are Meshy v7.1 image-to-3D GLBs with 24-joint auto-rigs (about $16 of jobs)", "verdict": "wrong", "source": "file:///Users/ilya.baimetov/Projects/mabear/docs/expansion/ASSETS.md#L3-L25", "note": "$15.80 covered 12 fal jobs (6 characters + 5 set/prop GLBs + 1 rejected Rosie); Masha came from an earlier trial (7 generated chars in assets.ts)."},
    {"author": "C", "claim": "Sora closed and $1B Disney deal collapsed confirmed 24 Mar 2026", "verdict": "verified", "source": "https://petapixel.com/2026/03/24/openai-kills-sora-and-loses-disneys-1b-investment/", "note": "Matches Sber deck Slide 2 and March 2026 reports."},
    {"author": "C", "claim": "Creator Oleg Kuzovkov and Animaccord in Moscow court Nov 2026 (counter-claim) & Studio MiM feature by end of 2028", "verdict": "verified", "source": "https://awn.com/news/oleg-kuzovkov-regains-masha-and-bear-control-now-pre-production-feature", "note": "May 2026 Studio MiM launch + Animaccord suit and Kuzovkov Nov 2026 counter-claim verified."},
    {"author": "C", "claim": "Ukraine sanctioned Animaccord on 20 August 2026", "verdict": "verified", "source": "https://meduza.io/en/news/2026/08/21/after-zelensky-bans-masha-and-the-bear-children-s-show-moscow-accuses-kyiv-of-starting-a-war-on-cartoons", "note": "Verified Zelensky sanctions decree targeting Animaccord and 5 individuals."},
    {"author": "C", "claim": "Lucy 2.6 realtime costs $0.02/s ($1.20/min) on fal", "verdict": "verified", "source": "https://fal.ai/models/decart/lucy-2-6/realtime/llms.txt", "note": "Verified list price of $0.02/s."},
    {"author": "C", "claim": "Krea Realtime 14B runs at ~11 fps on a B200", "verdict": "verified", "source": "https://huggingface.co/krea/krea-realtime-video", "note": "Verified 11 fps 4-step inference benchmark on single B200."},
    {"author": "C", "claim": "Veo 3.1 Fast $0.10/s (720p) and Veo 3.1 Standard $0.40/s", "verdict": "verified", "source": "https://www.digitalapplied.com/blog/ai-video-cost-per-finished-second-reference", "note": "Verified official Vertex/Gemini API per-second pricing."},
    {"author": "C", "claim": "LTX-2.3 Fast API $0.04/s (comparing 3 takes = $7.20/min alongside 720p Veo)", "verdict": "wrong", "source": "https://fal.ai/models/fal-ai/ltx-2.3/fast", "note": "$0.04/s is LTX-2.3 Fast 1080p on fal; 720p is $0.03/s ($5.40/min at 3 takes)."},
    {"author": "C", "claim": "LTX-2 runs ~18x faster per step than Wan 2.2-14B and LoRA trains under an hour; viable for self-hosted Sber Magic tier", "verdict": "wrong", "source": "https://github.com/Lightricks/LTX-2", "note": "Speedup/hour claims check out, but LTX-2 Community License limits free commercial use to <$10M ARR; enterprise/Sber requires paid deal."},
    {"author": "C", "claim": "Claude Haiku 5.5 $0.10/$0.50 per M (cache $0.01) & Opus 5.5 $4/$20; Claude unsupported in Russia Nov 12, 2026", "verdict": "verified", "source": "https://www.anthropic.com/supported-countries", "note": "All token prices, Haiku <=100k tier, and Nov 12, 2026 Russia ban verified."},
    {"author": "C", "claim": "Fish Audio S2: Russian WER 2.40 vs MiniMax 4.28 and ElevenLabs 3.88; candidate for self-hosted commercial Finals", "verdict": "wrong", "source": "https://arxiv.org/abs/2603.08823", "note": "Table 3 Russian WER 2.400/4.281/3.878 is verified, but Fish Audio Research License is non-commercial without a paid licence."},
    {"author": "C", "claim": "Qwen3-TTS Apache-2.0, Russian support, voice design, ~97 ms TTFA", "verdict": "verified", "source": "https://github.com/QwenLM/Qwen3-TTS", "note": "Apache-2.0, 10 languages including RU, and ~97 ms streaming TTFA verified."},
    {"author": "C", "claim": "Seed-VC candidate for consented voice conversion", "verdict": "wrong", "source": "https://github.com/Plachtaa/seed-vc", "note": "GPL-3.0 copyleft license omitted; conflicts with proprietary service deployment unless decoupled/open-sourced."},
    {"author": "C", "claim": "RunPod L4 $0.44/h; Piper ru_RU free on-device draft option", "verdict": "verified", "source": "https://www.runpod.io/gpu-models/l4", "note": "L4 Community $0.44/h (Secure $0.69/h flagged in C P1) and MIT Piper ru_RU (~63 MB ONNX) verified, though 63 MB browser weight unbudgeted."},
    {"author": "C", "claim": "Opus 5.5 $0.0203 & Haiku 5.5 $0.00093 (6/6 eval) and MiniMax ~$0.0001/char (~$0.045/min)", "verdict": "verified", "source": "file:///Users/ilya.baimetov/Projects/mabear/docs/STATUS.md", "note": "Matches STATUS.md & voice-integration/README.md (noted as estimated fal rate, not invoiced)."}
  ]
}
```
