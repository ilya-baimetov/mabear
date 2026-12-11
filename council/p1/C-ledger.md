# C — P1 ledger (C's proposal mapped onto the 16 areas)

**Fact:** This maps `../p0/C-proposal.md` as it stands, including its `## Erratum` section (the 09:37 UTC pricing follow-up: free real-time draft, Premiere final, Magic final, episodes stored as data). It does not improve the proposal; where the proposal is thin or I already see a problem, I say so below instead of fixing it silently. All six P0 files existed when this was written. [Source](../p0/)

**Fact:** This file was written by a replacement session of member C after the first C session stopped at the P0/P1 boundary. Only council files count as evidence of C's work. [Source](../PROTOCOL.md)

**Opinion (core bet):** Keep the deterministic 3D engine as the source of truth. Mine episode footage for behaviour, timing and motion, not for shipped pixels. Sell two speeds: a free real-time draft and a paid final that upgrades fidelity without re-directing. Treat rights as the critical path and make the engine IP-agnostic.

## Spot checks done while mapping (sources reopened today, 2026-12-11)

- **Fact:** Haiku 5.5 is listed at $0.10 / $0.50 per M input/output tokens and $0.01 cache hits for prompts up to 100k tokens; Opus 5.5 at $4 / $20; the Batch API halves both, so Opus batch is $2 / $10. [Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- **Fact:** Russia is not on the supported-regions list ("Any country or region not listed is unsupported", effective 12 Nov 2026). [Supported regions](https://www.anthropic.com/supported-countries)
- **Fact:** Lucy 2.6 realtime lists $0.02 per second, i.e. $1.20/min. [fal](https://fal.ai/models/decart/lucy-2-6/realtime/llms.txt)
- **Fact, and a correction to watch:** the L4 rate C quoted ($0.44/h) is the Community Cloud on-demand price; Secure Cloud is $0.69/h. [RunPod](https://www.runpod.io/gpu-models/l4) Cloud Premiere cost should carry the higher rate as its upper bound.
- **Fact, and a gap:** the MiniMax model page C cited shows no price. C's ~$0.0001 per character comes from the repo's own voice ledger: 66 recordings, 1,041 characters, $0.10410 estimated, "not verified invoice debits". [Repo ledger](../../docs/voice-integration/README.md), [model page](https://fal.ai/models/fal-ai/minimax/speech-2.8-hd/api). Treat it as an estimate until a pricing page or invoice confirms it.
- **Fact:** measured director cost per paragraph on the deployed eval: Opus 5.5 $0.0203 (warm cache), Haiku 5.5 $0.00093, both 6/6. [STATUS M7](../../docs/STATUS.md)

## Where C's proposal is weakest (opinion, flagged now so P2 critics need not dig)

1. **kids_safety_compliance** leans on the client deck's design (child ID, no child-to-child chat, parent-approved sharing) and adds only "after moderation". No moderation stack, no retention policy, no jurisdiction analysis. A community library of kid-made episodes makes this the largest gap in C's plan.
2. **Magic restyle cost** ($0.25–1.20/min) has a well-sourced top (Lucy list price) and an unmeasured bottom (self-hosted LTX-2, one take, my estimate). The earlier ~$0.75/min three-take figure has no benchmark behind it.
3. **Premiere on-device render** assumes kids' tablets can render offline with fur, cloth and soft shadows in reasonable time. Not measured.
4. **Distilling the director** for a Russian launch (~50k pairs, $500–1,000) is an estimate of teacher cost only; student quality is untested.

```json
{
  "core_bet": "Opinion: the deterministic 3D engine stays authoritative; episode footage becomes a private data layer for behaviour, timing and motion; the product is free real-time drafts plus paid finals that upgrade fidelity without re-directing; rights are the critical path, so the engine is IP-agnostic.",
  "rows": [
    {
      "area": "product_scope",
      "choice": "Kid scene maker with two speeds: free real-time Draft, then a Premiere final (included minutes) or Magic final (credits). Kids share only finals; community episodes stored as replayable data; games later. Engine sold as a platform with swappable character packs.",
      "rejected": ["Pure text-to-video product", "Real-time diffusion as the default view", "Masha-only product before a licence"],
      "why": "Opinion: drafts must be free for non-stop use on a $2-5/month plan; finals keep the shared library good-looking; a pack format survives whoever wins the rights case.",
      "confidence": 75,
      "cost": "Estimate: product work inside the 16-week plan; no separate figure in P0",
      "evidence": ["../p0/C-proposal.md", "../../docs/STATUS.md"],
      "kill_test": "Blind test with ~10 parent-child pairs: if children cannot tell a Premiere final from its Draft, or will not wait 1-2 minutes for a Magic final, drop the paid-final tiers."
    },
    {
      "area": "world_and_assets",
      "choice": "Rebuild recurring locations as authored meshes, using frame reconstruction (Depth Anything 3) only as an internal layout and scale reference; never ship the show's pixels.",
      "rejected": ["Shipping reconstructed episode imagery or splats", "Waiting for studio sets before any work"],
      "why": "Opinion: footage gives correct scale and layout; shipped geometry must be clean, interactive and free of the rights holder's pixels.",
      "confidence": 65,
      "cost": "Estimate: artist time per location, not quoted in P0",
      "evidence": ["https://arxiv.org/html/2511.10647v1", "../p0/C-proposal.md"],
      "kill_test": "Reconstruct one location (Bear's yard) from 20 frames; if layout error versus the episode exceeds what an artist eyeballs in an hour, drop the reconstruction step."
    },
    {
      "area": "character_models_rigs",
      "choice": "Artist-made Masha and Bear with clean topology and facial blendshapes; automatic rigging (UniRig) for the secondary cast. Footage supplies turnarounds, colours and proportions.",
      "rejected": ["Image-to-3D heroes as the ceiling", "Recovering rigs from footage"],
      "why": "Fact: current heroes are image-to-3D with auto-rigs and no facial rig. Opinion: two heroes carry most screen time, so an artist rig is the highest-return spend.",
      "confidence": 85,
      "cost": "SILENT in P0 (artist rates not quoted)",
      "evidence": ["https://arxiv.org/html/2504.12451", "../../docs/STATUS.md", "../p0/C-proposal.md"],
      "kill_test": "Blind-compare the same line and expression on current versus artist-rigged Masha; stop rig spend if parents show no preference."
    },
    {
      "area": "motion",
      "choice": "Signature-clip library (about 20 clips each for Masha and Bear) from rig-conditioned video capture (MoCapAnything) plus hand cleanup; HY-Motion 1.0 for generic text-to-motion; foot-locking solved offline in Premiere.",
      "rejected": ["Extracting 'all motion' from episodes", "Generic clips unchanged", "Human pose models on Masha's proportions without cleanup"],
      "why": "Fact: capture methods assume a known skeleton and fixed camera; the series cuts often with a moving camera. Opinion: budget tens of clean clips, not hours.",
      "confidence": 70,
      "cost": "Estimate: cleanup labour dominates; not quoted in P0",
      "evidence": ["https://arxiv.org/html/2512.10881v1", "https://arxiv.org/html/2512.23464", "https://arxiv.org/html/2507.10437v1"],
      "kill_test": "Capture 5 Masha runs; if an animator needs longer to clean each than to keyframe it, switch to authored clips."
    },
    {
      "area": "behavior_direction_llm",
      "choice": "Opus 5.5 director plus retrieval of 3-5 annotated episode scenes per prompt (video-model annotation, ~200 hand-corrected scenes). Drafts on Haiku 5.5 with compact output, called only for new or edited text. For a Russian launch, distil Opus into a hosted open model or use GigaChat.",
      "rejected": ["Prompt-only director", "Fine-tuning before retrieval", "Claude as the runtime director in Russia"],
      "why": "Fact: Opus and Haiku both pass 6/6; Claude is not offered in Russia. Opinion: retrieval adds show behaviour cheaply; distillation removes the region block and cost.",
      "confidence": 75,
      "cost": "Fact: $0.0203 per paragraph Opus warm, $0.00093 Haiku (measured). Estimate: distillation teacher data ~$500-1,000 at batch prices.",
      "evidence": ["../../docs/STATUS.md", "https://platform.claude.com/docs/en/about-claude/pricing", "https://www.anthropic.com/supported-countries", "https://ai.google.dev/gemini-api/docs/video-understanding"],
      "kill_test": "Blind-rate prompt-only versus retrieval plans on 20 unseen prompts; drop retrieval if in-character rating does not rise by at least 15 points."
    },
    {
      "area": "rendering_realtime_vs_video_gen",
      "choice": "Engine renders everything. Draft: real time on the child's device. Premiere: offline on-device (supersampling, AO, motion blur, fur, cloth), cloud GPU for weak tablets. Magic: AI restyle of the engine's RGB, depth and pose passes (self-hosted LTX-2 one take; Lucy 2.6 fallback).",
      "rejected": ["Text-to-video as the product", "Real-time diffusion as the base view", "World models"],
      "why": "Opinion: only the engine supports edits, continuity and deterministic replay; restyle keeps the layout locked; real-time diffusion costs over 10x more and drifts.",
      "confidence": 75,
      "cost": "Fact: Lucy $1.20/min list. Estimate: cloud Premiere ~$0.03-0.35/min on an L4 at $0.44-0.69/h; self-hosted restyle $0.25+/min unmeasured.",
      "evidence": ["https://fal.ai/models/decart/lucy-2-6/realtime/llms.txt", "https://huggingface.co/lightricks/ltx-2", "https://huggingface.co/Wan-AI/Wan-Animate-2-14B", "https://www.runpod.io/gpu-models/l4"],
      "kill_test": "Weeks 0-2 bake-off: three scenes, four renders each, blind-rated; drop Magic if restyle does not beat the engine on 'looks like the show' without losing 'that's what I wrote'."
    },
    {
      "area": "voice_tts_cloning",
      "choice": "Draft: captions plus character babble; on-device Piper RU/EN for non-readers. Finals: MiniMax 2.8 HD now, trial self-hosted Qwen3-TTS or Fish S2. Masha-like voice designed from a description or from a consenting child actor via voice conversion; never clone the show's actors. Bear: human performer grunts.",
      "rejected": ["Cloning Masha's actors", "Premium TTS on every draft"],
      "why": "Fact: voice is ~42% of today's per-minute cost; voice recordings are treated as biometric data in Russia. Opinion: free babble keeps drafts free; consent keeps Masha's voice legal.",
      "confidence": 70,
      "cost": "Estimate: ~$0.0001/character (repo ledger, not invoiced), ~$0.045/min; self-hosted ~2.5x cheaper (estimate).",
      "evidence": ["../../docs/voice-integration/README.md", "https://github.com/QwenLM/Qwen3-TTS", "https://arxiv.org/html/2603.08823v1", "https://huggingface.co/rhasspy/piper-voices/tree/v1.0.0/ru/ru_RU", "https://rtvi.com/news/v-kabmine-ne-podderzhali-zakonoproekt-o-zashhite-golosa-ot-nejroseti-i-moshennikov/"],
      "kill_test": "Ten kids under 7 watch drafts with babble versus Piper: if babble drafts lose most kids before the final, put a cheap real voice in drafts."
    },
    {
      "area": "lip_sync",
      "choice": "Visemes from TTS timing now; Audio2Face-3D tuned to the cartoon face for expressive finals; mouth shapes per phoneme measured from close-ups.",
      "rejected": ["Video lip-sync models trained on humans"],
      "why": "Opinion: timing from the actual audio fixes the visible gap cheaply; Audio2Face is open with a training framework, so it can be adapted.",
      "confidence": 70,
      "cost": "Estimate: engineering time only for visemes; GPU time for Audio2Face not estimated",
      "evidence": ["https://developer.nvidia.com/blog/nvidia-open-sources-audio2face-animation-model", "../../docs/STATUS.md"],
      "kill_test": "Compare RU/EN lines with bilabials; drop Audio2Face if it does not beat timed visemes in blind review."
    },
    {
      "area": "sfx_ambience",
      "choice": "Keep event-driven foley (the engine knows every collision); use video-to-audio (HunyuanVideo-Foley) only on the Magic layer.",
      "rejected": ["Video-to-audio as the main SFX path"],
      "why": "Opinion: event timing is exact for free; video-to-audio solves a problem the engine does not have.",
      "confidence": 75,
      "cost": "Estimate: ~$0 runtime",
      "evidence": ["https://arxiv.org/html/2508.16930v1", "../p0/C-proposal.md"],
      "kill_test": "If blind raters prefer video-to-audio foley on 3 of 3 bake-off scenes, add it to Premiere."
    },
    {
      "area": "music",
      "choice": "Pre-generated stems per mood; adaptive score (Lyria RealTime) later; never imitate the series' themes.",
      "rejected": ["Imitating the show's score"],
      "why": "Opinion: stems are cheap and controllable; the score is separately protected.",
      "confidence": 65,
      "cost": "SILENT in P0",
      "evidence": ["https://magenta.tensorflow.org/lyria-realtime"],
      "kill_test": "If parents rate stem scoring below today's synthesized music in the bake-off, drop the stems work."
    },
    {
      "area": "footage_data_extraction",
      "choice": "Annotate 20-30 episodes into the beat grammar with a video-understanding model, hand-correct a gold set of ~200 scenes; extract ~20 signature motion clips per hero; measure look references. Private prototype only.",
      "rejected": ["Footage as shipped pixels", "Automatic labels used uncorrected"],
      "why": "Opinion: footage shows what happened, not why; automatic labels will be noisy, so a hand-corrected gold set is the asset.",
      "confidence": 75,
      "cost": "Estimate: annotation API cost small; ~200 scenes of human correction is the main cost (not quoted in P0)",
      "evidence": ["https://ai.google.dev/gemini-api/docs/video-understanding", "../p0/C-proposal.md"],
      "kill_test": "Annotate one episode automatically; if more than half of beats need rewriting, switch to fully manual annotation of fewer scenes."
    },
    {
      "area": "training_finetuning",
      "choice": "Private style LoRA for the Magic restyle only; distil the director into a small open model for drafts and region-proofing. Never ship weights trained on episodes without a licence.",
      "rejected": ["Fine-tuned text-to-video as the product", "Training on the child actors' voices"],
      "why": "Fact: a LoRA on LTX-2 trains in under an hour (vendor claim). Opinion: episode-trained weights are a liability in any rights deal.",
      "confidence": 65,
      "cost": "Estimate: LoRA a few GPU-hours; distillation data ~$500-1,000",
      "evidence": ["https://huggingface.co/lightricks/ltx-2", "https://platform.claude.com/docs/en/about-claude/pricing"],
      "kill_test": "If a distilled 7-8B director scores under 5/6 on the existing eval, keep a hosted API model for drafts."
    },
    {
      "area": "hosting_serving_cost",
      "choice": "Per finished minute: Draft ~$0.001 (Haiku, no calls on replays, babble/on-device voice), Premiere ~$0.05 (premium voice, beats reused, render on device), Magic $0.25-1.20 (restyle). Community viewing ~$0: episodes stored as script, audio and seed and re-rendered in the viewer's browser.",
      "rejected": ["~$0.10/min for every minute (today)", "Serving community episodes as video"],
      "why": "Fact: today's ~$0.106/min is 58% director and 42% voice, 0% rendering. Estimate: typical kid ~$0.28/month, heavy ~$1.09/month against $2.10-2.55 net of store fees.",
      "confidence": 65,
      "cost": "Estimate: $0.28-1.09 per kid-month; Magic paid by credits",
      "evidence": ["../../docs/STATUS.md", "../../docs/voice-integration/README.md", "https://platform.claude.com/docs/en/about-claude/pricing", "https://developers.cloudflare.com/r2/pricing/", "https://fal.ai/models/decart/lucy-2-6/realtime/llms.txt"],
      "kill_test": "Instrument a week of real drafts: if Haiku calls per finished minute exceed 10, or edits defeat the replay cache, Draft cost misses $0.001 and the free tier needs a daily cap."
    },
    {
      "area": "kids_safety_compliance",
      "choice": "Adopt the deck's design: child account (ages 6-13), no chat between children, sharing only with parent-approved people, moderation before any share; kids post finals only. No detailed moderation or data plan in P0.",
      "rejected": ["Open public feed for children", "Child-to-child messaging"],
      "why": "Opinion: closed sharing is the right default for a kid product; P0 does not specify moderation tooling, retention or jurisdiction.",
      "confidence": 45,
      "cost": "SILENT in P0",
      "evidence": ["../p0/C-proposal.md"],
      "kill_test": "Red-team 100 adversarial kid prompts through director and restyle; if any unsafe output reaches a shareable final, block sharing until moderation passes."
    },
    {
      "area": "ip_licensing",
      "choice": "Rights are the critical path: prototype privately; make the engine IP-agnostic (character pack = rig, motion, behaviour corpus, voice recipe, bible); pitch the platform to both claimants and other owners; ship Masha only under a licence from whoever the court backs; never ship episode-trained weights.",
      "rejected": ["Shipping on the assumption that footage grants rights", "Betting on one claimant", "Soyuzmultfilm pilot as proof of Masha fidelity"],
      "why": "Fact: the creator and the studio both claim the characters in a Moscow court (Nov 2026); Ukraine sanctioned the studio. Opinion: a pack format survives either outcome.",
      "confidence": 80,
      "cost": "SILENT in P0 (counsel and licence fees not estimated)",
      "evidence": ["https://mel.fm/novosti/6791250-avtor-mashi-i-medvedya-vstupil-v-borbu-za-svoikh-geroyev-i-podal-vstrechny-isk-k-studii", "https://awn.com/news/oleg-kuzovkov-regains-masha-and-bear-control-now-pre-production-feature", "https://meduza.io/en/news/2026/08/21/after-zelensky-bans-masha-and-the-bear-children-s-show-moscow-accuses-kyiv-of-starting-a-war-on-cartoons"],
      "kill_test": "If counsel says neither claimant can grant interactive-adaptation rights in 2027, pivot the demo pack to a licensable or original IP."
    },
    {
      "area": "roadmap_first_90_days",
      "choice": "Weeks 0-2 fidelity bake-off (3 scenes x 4 renders, blind-rated, <=$150); weeks 2-8 behaviour and motion from footage (gold set, retrieval, 20 clips per hero, visemes); weeks 8-16 two speeds (live draft + 1-2 min final, labelled as generated). Licence-gated studio-source phase after.",
      "rejected": ["Start with a large fine-tune", "Build real-time diffusion first"],
      "why": "Opinion: one cheap bake-off decides whether restyle earns its cost before any build; gates are measurable.",
      "confidence": 70,
      "cost": "Fact (P0 figure): bake-off <=$150. Later phases not budgeted in P0.",
      "evidence": ["../p0/C-proposal.md"],
      "kill_test": "Bake-off gate: restyle must beat the engine on 'looks like the show' without losing 'that's what I wrote'; if not, weeks 8-16 drop Magic and spend on rigs and voice."
    }
  ]
}
```

## Erratum (appended 2026-12-11 ~10:05 UTC, after P2; rows above unchanged, corrected rows go in P3)

- **world_and_assets:** Depth Anything 3 Large and Giant are CC BY-NC 4.0 ("Non-commercial use only due to CC BY-NC 4.0 license") ([DA3-GIANT](https://huggingface.co/depth-anything/DA3-GIANT), [DA3-LARGE](https://huggingface.co/depth-anything/DA3-LARGE)). Even as an internal reference in a commercial project it needs a commercial-safe substitute (e.g. VGGT-1B-Commercial, gated) or a licence.
- **behavior_direction_llm / training_finetuning:** the plan to distil Opus-written pairs into an open model is withdrawn. Anthropic Commercial Terms D.4(a) bar using the services "to build a competing product or service, including to train competing AI models" ([terms](https://www.anthropic.com/legal/commercial-terms)); Gemini API terms bar developing competing models ([terms](https://aistudio.google.com/docs/terms)), so Gemini annotations must not train a model either.
- **voice_tts_cloning:** Fish Audio S2 Pro weights are under the Fish Audio Research License, non-commercial ([licence](https://huggingface.co/fishaudio/s2-pro/blob/main/LICENSE.md)), not "open weights". Seed-VC is GPL-3.0 and archived ([repo](https://github.com/Plachtaa/seed-vc)). Piper ru_RU irina medium is 63.2 MB and its dataset licence is "Unknown" ([model card](https://huggingface.co/rhasspy/piper-voices/blob/v1.0.0/ru/ru_RU/irina/medium/MODEL_CARD)).
- **rendering_realtime_vs_video_gen:** LTX-2 weights need a paid licence for entities with annual revenue of at least $10M, affiliates aggregated ([LICENSE-2](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2)); a Sber deployment is far above that, so self-hosted Magic is not free of licence cost.
- **character_models_rigs (P0 detail):** the $15.80 Meshy spend covered 12 accepted jobs (6 characters, 5 set/prop models, 1 rejected candidate); Masha came from an earlier trial ([ASSETS.md](../../docs/expansion/ASSETS.md)). C's "seven ... about $16" conflated them.
