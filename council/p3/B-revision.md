# P3 Revision — Member B

## Owner Constraints Integrated ([C-owner-constraints.md](file:///Users/ilya.baimetov/Projects/mabear/council/C-owner-constraints.md) & [B-proposal-addendum.md](file:///Users/ilya.baimetov/Projects/mabear/council/p0/B-proposal-addendum.md))
- **Owner inputs (not external evidence):** Target `$2–5/month` child subscription (`~$0.10/min` too expensive); free real-time **Draft** + credit/included **Final** with clearly better look; community episodes stored for replay and future games; **Russian** primary, English second; Russia director uses **GigaChat** or cheap open multilingual model (informal Sber free API = pilot upside only); **zero training/distillation on Opus, GPT, or Gemini outputs** (formalized prior to P3 in [B-proposal-addendum.md](file:///Users/ilya.baimetov/Projects/mabear/council/p0/B-proposal-addendum.md)).
- **Fact (process):** Checked `council/C-RESTART*`: none present.

---

## Concessions (With Evidence & Argument)
1. **Permanent Ban on Masha Child-Voice Cloning & Biometric Exposure:** Per `PROTOCOL.md`, `152-FZ` Art. 11 (minors' voiceprints require written legal-representative consent), and A/C critiques, episode Masha vocal extraction is **deleted** from the pipeline. Replacement: consented adult voice performer or synthetic design via `Qwen3-TTS` (`Apache-2.0`, ~97 ms TTFA, RU+EN, `https://github.com/QwenLM/Qwen3-TTS`) + human-recorded Bear/Wolves non-verbal grunts.
2. **Zero Episode-Derived Pixels, Audio Stems, or Shipped Weights:** Given active Moscow litigation (Kuzovkov / Studio MiM vs Animaccord, Nov 2026) and Aug 2026 Ukraine sanctions, C rightly proved shipping reconstructed 3DGS episode pans, Demucs SFX/music stems, or episode-trained LoRAs creates legal liability. Episode footage narrows to a **private internal ~20–30 episode / ~200 scene reference set**; product adopts C's **IP-agnostic character pack** (`rig + performance clips + beat corpus + voice recipe + bible + provenance`).
3. **Corrections to B's Factual Errors:**
   - **Sora shutdown (Mar 2026):** Attributed in reporting to OpenAI refocusing on enterprise/IPO demand, not video "drift" (`PetaPixel/WSJ`).
   - **Audio separation & TTS:** Stock `Demucs` splits `vocals/drums/bass/other` (not dialogue/music/SFX); `Fish Speech` uses Fish Audio Community License (<\$500k cap) and `S2-Pro` uses non-commercial Fish Research terms; `GigaAM` (`MIT`) is ASR only (fixed in P1).
   - **Repo & V2V claims:** Current code already enables `mashaPerformance`/`animalPerformance` across 7 generated GLBs (`src/engine/assets.ts:56,226`) and MiniMax speech (`src/shared/speech.ts`); I withdraw the absolute claim that structure-locked V2V cannot drift or hallucinate limbs (`Wan-Animate-2` / `Cosmos`).
4. **Commercial-Clean Tooling & Terms Fixes:** Drop NC `GVHMR`, `WHAM`, `EMOCA`, `MASt3R`, `DA3-Large`, `Fish S2-Pro`, GPL `Seed-VC`, ARR-capped `LTX-2` (<\$10M ARR), territory-restricted `HY-Motion 1.0`, retiring `Lucy 2.6` (Dec 27, 2026), and any training/distillation on **Opus, GPT, or Gemini outputs** (`Anthropic D.4` / `Gemini` competing-model prohibitions; `OFAC` SDN counsel gate for Sberbank). Replace with `GigaChat 3.1 Lightning` (`MIT`, `ai-sage/GigaChat3.1-10B-A1.8B`), `Qwen3-VL` (`Apache-2.0`), `Kandinsky 5.0` (`MIT`), `Wan2.2-Animate-2-14B` (`Apache-2.0`), `UniRig`/`TripoSG` (`MIT` secondary cast).
5. **Artist-First Hero Rigs & Retrieval Discipline:** Concede A/C's case that artist-built Masha face blendshapes and Bear topology outperform image-to-3D sculpts for heroes; gate fine-tuning behind retrieval + episode-level holdouts (`A`), and adopt two-speed **version-pinned script+audio+seed** episode storage (`A`, `C`).

---

## Held Positions (Avoided Sycophancy)
1. **Voice-First RU Push-to-Talk in 90 Days (`GigaAM` MIT):** Pre-readers (core SAM `8.6M` ages 5–9) cannot type prompts; waiting until post-90d delays validating the primary child UX.
2. **Intelligible RU Draft Speech Tested vs Babble:** C's Animalese babble risks toddler churn, while `Piper ru_RU` `irina` loads ~63 MB ONNX with an "Unknown" dataset licence. Keep an empirical A/B bake-off (cheap intelligible RU speech vs babble).
3. **Structured Comedy-Beat Grammar & Motion Matching:** `PySceneDetect`/`TransNetV2` + open `Qwen3-VL` comedy timing (pauses, reaction cuts) plus Motion Matching / Inertial Blending / cartoon springs remain stronger than manual-only clips.
4. **Authored `@sparkjsdev/spark` (`MIT`) 3DGS Option & Waveform Lip-Sync Test:** Keep **authored** (not episode-reconstructed) splats and `Audio2Face-3D` (`MIT`+NVIDIA Open Model) vs immediate phoneme-aligned `dialogue.ts` visemes as explicit Week 1–2 / Week 4–6 empirical tests rather than guessing.

---

## Critique Review & Ratings (Opinion)
- **Erratum on Critiques of B:** Both critiques were rigorous. Note: my P1 ledger already fixed `GigaAM` as ASR, flagged Masha child-voice cloning as a protocol conflict (`confidence=20`), and flagged most NC traps before P2; A rightly added stock Demucs track limits, `Fish` community vs S2 split, current repo `generated.ts` baseline, and `V2V` non-invariance.
- **Rating of A's critique (`4.5/5`):** Strongest repo-source rigor (`assets.ts`, `generated.ts`, `D.4` terms, `Lucy` Dec 27 shutdown, `R2` 2027 rate, exact unverified-estimate pushback).
- **Rating of C's critique (`4.5/5`):** Strongest legal/sanctions/business audit (withdrawing C's own `Opus`/`Fish S2`/`LTX-2` traps, flagging OFAC SDN, disclosing P0/P1 asymmetry cleanly via `C-owner-constraints.md`), slightly softened only on unmeasured Draft/Premiere costs.

```json
{
  "core_bet": "Opinion: keep deterministic Three.js playback as the IP-agnostic source of truth, store community episodes as version-pinned script+audio+seed data, deliver free RU/EN real-time Drafts (GigaChat 3.1 Lightning + GigaAM PTT) plus Premiere/Magic Finals built on artist hero rigs, private episode-mined BeatScripts/Motion Matching, and full 152-FZ/436-FZ/COPPA safety.",
  "rows": [
    {
      "area": "product_scope",
      "choice": "RU-first (EN second) kid scene maker on $2-5/mo tier: free real-time Draft (PTT GigaAM voice + text/storyboard), included Premiere final, credit Magic share export; IP-agnostic character packs; drop live Horizon 2 chat from 90d scope",
      "rejected": ["Text-to-video runtime product", "Single-scene non-voice scope in 90d", "Live companion chat before core fidelity"],
      "why": "Owner constraint: $2-5/mo free draft + credit final + community data library; voice PTT unlocks 5-7 pre-readers without risking live-chat moderation.",
      "confidence": 85,
      "cost": "Included in 90d engineering scope",
      "evidence": ["https://github.com/salute-developers/GigaAM", "../C-owner-constraints.md"],
      "kill_test": "Test PTT RU Draft vs Premiere/Magic finals with 15 parent-child pairs; drop Premiere tier if <70% distinguish Draft from Premiere, or drop babble if >30% churn.",
      "changed": true,
      "change_reason": "Adopted owner free-draft/paid-final split, RU priority, C's IP-agnostic pack, and A's removal of Horizon 2 live chat from first 90 days."
    },
    {
      "area": "world_and_assets",
      "choice": "Author interactive foreground meshes cleanly (episode frames internal scale ref only) plus cartoon lookdev LUTs/rim/fur; run bounded bake-off on authored (non-episode) @sparkjsdev/spark .spz perimeter backdrops",
      "rejected": ["Shipping episode-reconstructed 3DGS sets (MASt3R NC / IP violation)", "ByteDance DA3-Large NC checkpoints"],
      "why": "Fact: episode pans violate IP and suffer occlusion holes; authored foreground + MIT Spark authored-backdrop test protects 60fps Rapier physics cleanly.",
      "confidence": 82,
      "cost": "$200-$800 artist lookdev + internal shader/splat test",
      "evidence": ["https://github.com/sparkjsdev/spark", "https://github.com/facebookresearch/sam2"],
      "kill_test": "Compare authored mesh forest perimeter vs authored Spark .spz on mid-range tablet; drop Spark if FPS <45 or lighting mismatch fails blind review.",
      "changed": true,
      "change_reason": "Removed episode-derived 3DGS/MASt3R pixels (IP + NC traps caught by A/C); retained MIT Spark solely for authored splat bake-off."
    },
    {
      "area": "character_models_rigs",
      "choice": "Commission clean artist topology + ~20+ facial blendshapes and cloth/hair rigs for Hero Masha and Bear first; use MIT UniRig/TripoSG only to assist secondary cast and props",
      "rejected": ["Image-to-3D sculpts as hero ceiling", "Shipping raw automated retopology on hero faces"],
      "why": "Fact: current 7 generated GLBs lack clean facial/cloth deformation (docs/masha-animation-v3/face.md); artist hero rigs solve expressivity directly.",
      "confidence": 88,
      "cost": "$3,000-$8,000 contracted 3D character technical artist (2 heroes)",
      "evidence": ["../../docs/masha-animation-v3/face.md", "https://github.com/VAST-AI-Research/UniRig", "https://github.com/VAST-AI-Research/TripoSG"],
      "kill_test": "Blind parent/animator A/B of updated Masha head+blendshapes vs current GLB across 3 emotions; pause secondary rigs if likeness fails to beat baseline.",
      "changed": true,
      "change_reason": "Conceded A and C's artist-first hero rig priority over TRELLIS/TripoSG sculpts while keeping MIT UniRig/TripoSG for secondary props/cast."
    },
    {
      "area": "motion",
      "choice": "Artist-cleaned 20-30 signature clip bank per hero (entry/exit poses, gaze, contacts) extracted internally using Apache ViTPose/DWPose + MIT MoCapAnything, driven by Motion Matching, Inertial Blending, and cartoon springs",
      "rejected": ["GVHMR/WHAM/FlowHMR/SMPL NC dependency in shipped pipeline", "HY-Motion 1.0 (EU/UK/KR exclusion + 1M MAU limit)"],
      "why": "Fact: SMPL-based trackers and HY-Motion carry non-commercial/scale bans; 20-30 cleaned MIT/Apache-guided hero clips blended with springs preserve bounce and foot lock.",
      "confidence": 80,
      "cost": "$1,500-$4,000 animator cleanup + $100 compute",
      "evidence": ["https://github.com/phongdaot/MocapAnything", "https://github.com/ViTAE-Transformer/ViTPose", "https://github.com/IDEA-Research/DWPose"],
      "kill_test": "Clean 10 Masha/Bear shots via MoCapAnything/ViTPose; switch to pure keyframing if median cleanup exceeds manual keyframe hours or foot slip >5%.",
      "changed": true,
      "change_reason": "Replaced NC/SMPL trackers (GVHMR/WHAM) and HY-Motion with MIT MoCapAnything + Apache ViTPose/DWPose and lowered target to 20-30 cleaned hero clips."
    },
    {
      "area": "behavior_direction_llm",
      "choice": "RU primary director: self-hosted MIT GigaChat 3.1 Lightning (10B/1.8B MoE) or cloud.ru GigaChat, using Haiku 5.5 non-RU only outside Russia; RAG over ~200 hand-corrected BeatScript scenes annotated by open Qwen3-VL; zero training on Opus/GPT/Gemini outputs",
      "rejected": ["Anthropic Opus/Haiku in Russia (banned Nov 2026)", "Training or distilling from Opus, GPT, or Gemini outputs"],
      "why": "Owner constraint + legal facts: Claude banned in Russia and ToS/owner rules forbid Opus/GPT/Gemini training; MIT GigaChat 3.1 + Qwen3-VL RAG gives show comedy cleanly.",
      "confidence": 84,
      "cost": "$50-$200 Qwen3-VL GPU pass + ~$0.0002-$0.0009 per paragraph RU/EN",
      "evidence": ["https://huggingface.co/ai-sage/GigaChat3.1-10B-A1.8B", "https://github.com/QwenLM/Qwen3-VL", "https://www.anthropic.com/legal/commercial-terms", "../p0/B-proposal-addendum.md"],
      "kill_test": "Eval GigaChat 3.1 Lightning + 200-scene RAG on 30 unseen RU/EN kid prompts; if BeatScript schema/intent <90%, fallback to managed API model or cloud.ru.",
      "changed": true,
      "change_reason": "Switched to MIT GigaChat 3.1 Lightning + open Qwen3-VL RAG to satisfy Russia availability, owner GigaChat mandate, and strict ban on Opus/GPT/Gemini training."
    },
    {
      "area": "rendering_realtime_vs_video_gen",
      "choice": "Two-speed deterministic engine: real-time WebGL Draft; offline high-quality Premiere (fur/cloth/AO/DOF) on device or cloud L4; optional credit Magic restyle over RGB/depth/pose passes using Apache Wan2.2-Animate-2 or MIT Kandinsky 5.0",
      "rejected": ["Lucy 2.6 (shutting down Dec 27, 2026)", "LTX-2 (<$10M ARR cap at Sber scale)", "Claims of zero V2V hallucination"],
      "why": "Fact: deterministic WebGL preserves continuity; MIT Kandinsky 5.0 / Apache Wan2.2-Animate-2 avoid Lucy sunset and LTX-2 ARR caps while bounding restyle latency.",
      "confidence": 80,
      "cost": "$0 Draft client GPU; ~$0.03-$0.35/min Cloud Premiere; ~$0.30-$1.20/min Magic est.",
      "evidence": ["https://huggingface.co/Wan-AI/Wan2.2-Animate-2-14B", "https://github.com/kandinskylab/kandinsky-5", "https://fal.ai/models/decart/lucy-2-6/realtime"],
      "kill_test": "Week 1-2 bake-off (3 scenes x Draft vs Premiere vs Kandinsky/Wan restyle): drop Magic if >10% edit/continuity drift across retakes or cost >$1.00/min.",
      "changed": true,
      "change_reason": "Adopted two-speed Premiere/Magic architecture; removed Lucy 2.6, LTX-2 ARR-capped weights, and unconditional zero-hallucination V2V claim."
    },
    {
      "area": "voice_tts_cloning",
      "choice": "NEVER clone real child actors. Masha: commissioned adult performer or Apache Qwen3-TTS (~97ms RU/EN voice design) / MiniMax baseline; Bear/Wolves: recorded human grunts. Test cheap intelligible RU Draft voice vs babble",
      "rejected": ["Child episode voice cloning", "NC Fish S2-Pro weights & GPL Seed-VC", "Blindly shipping 63MB Unknown-dataset Piper irina"],
      "why": "Fact: Qwen3-TTS is Apache-2.0 (~97ms RU/EN) avoiding Fish S2 research terms and GPL Seed-VC; A/B settles whether Drafts need live speech vs babble.",
      "confidence": 86,
      "cost": "$500-$1,500 adult talent session; ~$0.015-$0.045/min cached Qwen3-TTS / MiniMax",
      "evidence": ["https://github.com/QwenLM/Qwen3-TTS", "https://arxiv.org/abs/2603.08823", "https://github.com/Plachtaa/seed-vc"],
      "kill_test": "20 parent-child pairs A/B Draft babble vs Qwen3-TTS cached speech; pick lowest-cost option that retains >=75% of under-7 testers through episode end.",
      "changed": true,
      "change_reason": "Eliminated P0 child cloning, Fish S2-Pro NC, GPL Seed-VC, and Piper dataset uncertainty; added Apache Qwen3-TTS + adult talent + Draft A/B test."
    },
    {
      "area": "lip_sync",
      "choice": "Fix dialogue.ts immediately with generated-audio phoneme alignment + bilabial closures; benchmark MIT/NVIDIA-Open Audio2Face-3D on updated hero rig for Finals",
      "rejected": ["Even text-to-viseme spread (dialogue.ts:50)", "NC EMOCA facial extractor"],
      "why": "Fact: fixing uniform spread in dialogue.ts resolves obvious mismatch first; gated Audio2Face-3D test prevents wasted complexity on weak rigs.",
      "confidence": 89,
      "cost": "$0 phoneme alignment; ~$200 GPU calibration if Audio2Face wins",
      "evidence": ["../../src/compiler/dialogue.ts", "https://github.com/NVIDIA/Audio2Face-3D-SDK", "https://huggingface.co/nvidia/Audio2Face-3D-v3.0"],
      "kill_test": "Blind RU/EN comparison of bilabial/plosive speech on new Masha rig; keep timed visemes alone unless Audio2Face scores >=0.5/5 higher without <30fps drop.",
      "changed": true,
      "change_reason": "Adopted A's immediate timed-viseme baseline before Audio2Face-3D bake-off and removed NC EMOCA."
    },
    {
      "area": "sfx_ambience",
      "choice": "Keep collision/contact-driven Rapier foley plus recorded/licensed cartoon prop SFX and ambience beds; test video-to-audio only inside optional Magic restyle",
      "rejected": ["Shipping Demucs episode SFX stems (IP + track-split error)"],
      "why": "Fact: stock Demucs outputs vocals/drums/bass/other and lifting show stems carries copyright risk; contact-event triggers guarantee zero-latency sync.",
      "confidence": 86,
      "cost": "$200-$600 original/licensed foley pack; $0 runtime inference",
      "evidence": ["../../src/compiler/audioCues.ts", "https://github.com/facebookresearch/demucs"],
      "kill_test": "Seek/speed-change across 10 physical scenes; require 100% contact-frame audio lock and clean counsel sign-off on every shipped SFX file.",
      "changed": true,
      "change_reason": "Dropped episode Demucs SFX harvesting due to IP risk and stock Demucs track mismatch; aligned with engine contact foley."
    },
    {
      "area": "music",
      "choice": "Original composed or commercially licensed mood stems (playful, sneaky, slapstick) ducked under speech via BeatScript triggers; never imitate or harvest series themes",
      "rejected": ["Extracting or mimicking copyrighted series musical score"],
      "why": "Opinion + IP fact: original stems deliver comedic Mickey-Mousing and speech clarity without infringing separate composer music copyrights.",
      "confidence": 88,
      "cost": "$300-$1,200 bespoke reusable stem pack; $0 runtime GPU",
      "evidence": ["../../src/engine/audio/music.ts", "https://magenta.tensorflow.org/lyria-realtime"],
      "kill_test": "Verify dialogue intelligibility (>-12dB ducking) and blind engagement uplift vs baseline; swap stems if RU speech clarity degrades.",
      "changed": true,
      "change_reason": "Dropped show-cue harvesting/re-synthesis due to music copyright exposure in favor of original ducked stems."
    },
    {
      "area": "footage_data_extraction",
      "choice": "Private internal reference corpus only: 20-30 episodes shot-split (PySceneDetect/TransNetV2) + open Apache Qwen3-VL annotation -> 200 hand-corrected BeatScript scenes + episode-level holdouts; never use Opus/GPT/Gemini outputs to train models",
      "rejected": ["Batch shipping weights trained on 50-100 unverified episodes", "Gemini/GPT/Opus API annotation to train or distil models"],
      "why": "Owner/C/A evidence: small curated gold set with Apache Qwen3-VL and episode holdouts avoids Opus/GPT/Gemini training bans, label noise, and IP poisoning.",
      "confidence": 86,
      "cost": "$150-$400 Qwen3-VL GPU batch + ~40-60h human gold correction",
      "evidence": ["https://github.com/soCzech/TransNetV2", "https://github.com/QwenLM/Qwen3-VL", "https://aistudio.google.com/docs/terms"],
      "kill_test": "Annotate 2 episodes with Qwen3-VL; drop automated pass and author 100 gold scenes manually if >50% of BeatScript timings require full rewrite.",
      "changed": true,
      "change_reason": "Bounded scope to 20-30 private episodes (~200 gold scenes), switched Gemini to Apache Qwen3-VL with zero Opus/GPT/Gemini training, and banned shipping episode weights."
    },
    {
      "area": "training_finetuning",
      "choice": "Delay model training until retrieval + authored assets hit measurable plateaus on held-out episodes; train ONLY on clean self/open/licensed data (NEVER Opus, GPT, or Gemini outputs, unconsented voices, or NC/SMPL data)",
      "rejected": ["Training or distilling on Opus, GPT, or Gemini API outputs", "Training on unconsented child speech or NC/SMPL motion"],
      "why": "Fact: owner update, vendor ToS, and IP rules bar Opus/GPT/Gemini distillation and unlicensed data; prove retrieval ceiling on held-out episodes first.",
      "confidence": 86,
      "cost": "$0 in Weeks 1-4; $200-$1,000 targeted GPU runs only post-gate",
      "evidence": ["https://huggingface.co/ai-sage/GigaChat3.1-10B-A1.8B", "https://www.anthropic.com/legal/commercial-terms", "../p0/B-proposal-addendum.md"],
      "kill_test": "Require >=15% blind preference or schema-accuracy gain over 200-scene RAG on held-out episodes before promoting any clean-room adapter.",
      "changed": true,
      "change_reason": "Deferred fine-tuning behind retrieval baselines, barred all training on Opus/GPT/Gemini outputs, and removed unlicensed episode training."
    },
    {
      "area": "hosting_serving_cost",
      "choice": "Hybrid unit economics under $2-5/mo ARPU (~$2.10-$2.55 net): version-pinned BeatScript+audio+seed replay in R2 ($0.0185/GB-mo from Jan/Mar 2027) / RU S3 + Workers ($5/mo base) or cloud.ru; GigaChat 3.1 Draft ~$0.001-$0.004/min; cached Finals ~$0.05/min; Credit Magic $0.30-$1.20/min",
      "rejected": ["Current ~$0.106/min always-on Opus+MiniMax", "Storing and streaming every replay as MP4 video"],
      "why": "Estimate: data-only replay keeps community serving near $0; self-hosted GigaChat 3.1 ($0.0001-$0.0003/para est.) + cached audio stays ~$0.25-$0.50/typical-kid-month.",
      "confidence": 72,
      "cost": "Estimate: $0.25-$0.50/typical-kid-mo (100 Draft + 4 Final min), $0.55-$1.30 heavy (cap Finale min); GPU reserve $150-$400/mo fixed",
      "evidence": ["https://developers.cloudflare.com/workers/platform/pricing/", "https://developers.cloudflare.com/r2/pricing/", "https://www.runpod.io/gpu-models/l4", "https://huggingface.co/ai-sage/GigaChat3.1-10B-A1.8B"],
      "kill_test": "Meter 1 week of Beta drafts (RU GigaAM+GigaChat+TTS cache hit rate) and Android Premiere compile time; cap free daily minutes if variable cost exceeds $0.45/mo.",
      "changed": true,
      "change_reason": "Resolved P1 SILENT gap using C-owner-constraints ($2-5/mo), 2027 R2 pricing, RunPod $0.44-$0.69/h L4, and RU GigaChat serving costs."
    },
    {
      "area": "kids_safety_compliance",
      "choice": "Dual-jurisdiction compliance: 152-FZ Art. 11 parental consent + RU data localization, 436-FZ 0+/6+ pre-share text/audio/video moderation classifier, closed parent-approved sharing (no child-to-child chat), zero voiceprint retention, and COPPA (Apr 22 2026 rule) deletion/non-monetization if US-launched",
      "rejected": ["Open public kid feed", "Retaining raw child PTT audio without verifiable guardian consent"],
      "why": "Legal facts: 152-FZ treats child voice/PII strictly, 436-FZ mandates safe kid outputs, and COPPA 2026 restricts retention and third-party sharing.",
      "confidence": 85,
      "cost": "$2,000-$5,000 compliance/moderation setup + ~$0.001/check classifier",
      "evidence": ["https://www.govinfo.gov/content/pkg/FR-2025-04-22/pdf/2025-05904.pdf", "https://developers.sber.ru/docs/ru/gigachat/tariffs/legal-tariffs"],
      "kill_test": "Red-team 100 adversarial RU/EN prompts + raw PTT audio lifecycle audit; block public or family sharing until 100% pass moderation and zero raw child audio persists.",
      "changed": true,
      "change_reason": "Resolved P1 SILENT gap with 152-FZ/436-FZ Russian localization + amended COPPA Apr 2026 controls and closed parent-gated sharing."
    },
    {
      "area": "ip_licensing",
      "choice": "IP-agnostic engine with strict character packs; private prototype only during 2026 Kuzovkov/Studio MiM vs Animaccord Moscow lawsuit & Aug 2026 Ukraine sanctions; OFAC SDN sanctions review before any Sberbank-tied vendor use; treat Soyuzmultfilm pilot strictly as pipeline proof",
      "rejected": ["Shipping Masha publicly before Moscow court/contract clearance", "Conflating Soyuzmultfilm pilot with Masha IP rights"],
      "why": "Legal facts: contested title (May-Nov 2026) and OFAC/Ukraine sanctions prohibit shipping Masha assets without bilateral counsel clearance.",
      "confidence": 88,
      "cost": "$3,000-$10,000 specialist IP & sanctions counsel pre-launch",
      "evidence": ["https://mel.fm/novosti/6791250-avtor-mashi-i-medvedya-vstupil-v-borbu-za-svoikh-geroyev-i-podal-vstrechny-isk-k-studii", "https://awn.com/news/oleg-kuzovkov-regains-masha-and-bear-control-now-pre-production-feature", "https://meduza.io/en/news/2026/08/21/after-zelensky-bans-masha-and-the-bear-children-s-show-moscow-accuses-kyiv-of-starting-a-war-on-cartoons", "https://ofac.treasury.gov/recent-actions/20220406"],
      "kill_test": "Counsel chain-of-title & sanctions memo by Week 2: if neither claimant clears Masha interactive pack rights, swap live commercial launch to Soyuzmultfilm or original IP.",
      "changed": true,
      "change_reason": "Resolved P1 SILENT gap incorporating Kuzovkov/Animaccord court split, Aug 2026 Ukraine sanctions, OFAC SDN Sberbank gate, and C's pack strategy."
    },
    {
      "area": "roadmap_first_90_days",
      "choice": "Weeks 1-2: Fidelity+Cost Bake-off (Draft/Premiere/Kandinsky-Wan2.2 Magic, Voice vs Babble, Spark vs Mesh, <=$250) + Counsel/OFAC Gate. Weeks 3-7: Artist Masha/Bear Face/Body Rigs, Timed Visemes, 200-scene RAG, GigaChat 3.1 RU+GigaAM PTT Drafts. Weeks 8-13: Motion Matching (20-30 clips), Moderation/152-FZ Gate, Closed Beta (>=60% 'like studio')",
      "rejected": ["16-week multi-month drift past 90-day scope", "Large training before bake-off"],
      "why": "Empirical gates in Weeks 1-2 settle Magic/Spark/Voice before hero rig spend and fit squarely inside the 90-day / 13-week delivery target.",
      "confidence": 82,
      "cost": "$7,500-$18,000 external talent/counsel + $500-$1,500 cloud/GPU budget",
      "evidence": ["../p0/C-proposal.md", "../../docs/STATUS.md"],
      "kill_test": "Week 2 gate: abort Magic restyle if fidelity/continuity loses blind parent vote or >$1/min; Week 7 gate: abort public RU launch if GigaChat 3.1 <90% BeatScript pass.",
      "changed": true,
      "change_reason": "Resolved P1 SILENT gap into a concrete 13-week (90-day) gated schedule integrating C's bake-off inside 90d and A's single-scene rig validation."
    }
  ]
}
```
