# A — P2 critique and claim audit

**Fact:** Reviewed both P0 proposals and P1 ledgers, including C's pricing erratum. Sources below were opened; repository statements were checked against current source, not just historical STATUS. No generation, billing or child study was run.

**Opinion — audit method:** Both proposals exceed the protocol's 15-claim cap. I selected 15 material claims per author, prioritizing commercial feasibility, latency, cost and fidelity; this is not verification of every unselected assertion. “Verified” means the cited source supports the bounded statement, not independent reproduction. “Unverifiable” estimates are not counted as false. Repeated claims are counted once here.

## B

**Opinion — steelman:** B makes the archive useful as structured production data rather than expecting one video model to learn a complete animation studio. A deterministic engine plus reusable acting, timing and sound is a plausible way to improve identity without multiplying runtime inference costs.

**Fact — corrections:** B already identifies the actual-child-voice conflict in P1; that concession must become an implementation prohibition in P3. Its baseline misses generated assets and existing facial performance ([source](../../src/engine/assets.ts)); synthesized placeholder audio is not the current Masha path ([speech config](../../src/shared/speech.ts)). [GigaAM](https://github.com/salute-developers/GigaAM) is an ASR/emotion model, not the TTS candidate implied in P0. Stock Demucs is not a dialogue/music/SFX separator. The unconditional claim that V2V cannot hallucinate is false; the geometry remains a conditioning signal, not an output invariant ([Wan architecture](https://arxiv.org/html/2509.14055v1)).

**Fact — licences:** B's Fish family label is stale. [Current terms](https://raw.githubusercontent.com/fishaudio/fish-speech/main/LICENSE) include limited commercial permissions and a defined Hosted Service category with explicit game/app-character exceptions; exact checkpoint and use must be checked. This is neither a blanket permissive licence nor a blanket ban on every web app. B correctly distinguishes several research-only artifacts in P1.

| Weakest bet (opinion) | Cheapest kill test (proposed gate, not measured fact) |
|---|---|
| Episode pans yield inexpensive, reusable 3DGS sets | One licensed yard sequence; compare mesh reference against reconstruction from held-out camera views. Kill if holes/occlusion break any required shot or cleanup exceeds artist blockout effort. A pan alone does not establish useful translation/parallax. |
| Broad tracker pipeline produces series-like acting economically | Ten shots including occlusion, contact and camera movement; compare extraction plus correction against manual animation on the same rig. Kill if median cleanup time is not lower at equal blinded quality. Record accepted seconds per labour hour. |
| Cheap geometry-conditioned export preserves exact direction | Twenty short two-character/contact/edited-dialogue cases; reject any changed actor, prop state or requested action. Measure accepted-minute cost including reruns. Drop from launch if fewer than 90% pass or the product budget fails. |

**Opinion — steal:** Explicit comedy annotations (anticipation, held reaction, escalation) improve A's vague performance library. Push-to-talk is valuable after the core scene and child-data controls work. Keep B's artifact-level licence matrix; remove live companion chat and the extra Horizon 2 demo from the first fidelity milestone.

## C

**Opinion — steelman:** C connects fidelity work to product economics: preserve an editable scene, reuse its approved direction, and charge separately for expensive finishing. Artist-made heroes, a corrected behavior corpus and explicit rights planning are a stronger default than assuming extraction recovers production assets.

**Fact — corrections:** C's “No facial rig” and identical-movement baseline conflict with enabled performance modules and character motion styles ([generated runtime](../../src/engine/characters/generated.ts), [character bible](../../src/shared/bible/characters.ts)). Their quality needs evaluation; their existence does not. Lucy's listed price is supported, but its endpoint [announces removal on December 27](https://fal.ai/models/decart/lucy-2-6/realtime). Remove it as a 90-day fallback. R2 has an announced price change during the roadmap. A fixed script and seed alone are insufficient replay specifications: pin assets, engine/compiler versions, timing and external audio too.

**Fact — contractual boundary:** C's proposed teacher distillation must address [commercial terms D.4](https://www.anthropic.com/legal/commercial-terms), which restrict training competing models without approval, as well as [entity/territory eligibility](https://www.anthropic.com/legal/supported-regions). This does not establish that every distillation is forbidden; “region-proof” is unsupported. Hosting elsewhere does not resolve every eligibility condition.

**Opinion — rights:** “Private,” “NDA,” “derived rather than pixels,” or eventual support from one claimant are not sufficient clearance rules. C should replace these shortcuts with an asset/use/territory rights matrix approved by counsel. [November counterclaim reporting](https://mel.fm/novosti/6791250-avtor-mashi-i-medvedya-vstupil-v-borbu-za-svoikh-geroyev-i-podal-vstrechny-isk-k-studii) establishes a dispute, not a final chain of title. Do not infer universal biometric classification from [reporting on a rejected legislative proposal](https://rtvi.com/news/v-kabmine-ne-podderzhali-zakonoproekt-o-zashhite-golosa-ot-nejroseti-i-moshennikov/).

| Weakest bet (opinion) | Cheapest kill test (proposed gate) |
|---|---|
| Free drafts reach $0.001/min without losing direction | Replay 30 held-out prompts and amendments through measured full/compact directors; meter tokens, failures and retries. Reject compact path if fewer than 90% preserve requested actions or measured allowance exceeds the capped free budget. |
| Premiere is visibly better enough to pay for | Same approved scene and voice in ordinary and offline engine renders; blind paired preference from adult raters first. Proceed only if at least 70% prefer Premiere and no direction/state changes occur; small study is a screening gate, not a population claim. |
| Self-hosted voice and one-take Magic deliver monthly economics | Measure cold/warm GPU seconds, concurrency, idle capacity, failure yield and clip acceptance on RU/EN scenes. Reject one-take assumption whenever correctness requires retries; compute low/typical/heavy usage with separate fixed and variable costs. |

**Opinion — steal:** Approved direction must survive finalization; repeats should reuse the timeline and audio. Adopt C's artist-first heroes, IP-agnostic character packs and explicit free/final usage budgets, but not its untested prices as promises. Caption/babble-only previews may disadvantage pre-readers; test intelligible, appropriately licensed RU/EN draft speech. A commissioned adult performer is my simpler voice default; actual series child voices remain prohibited.

## Divergence map

**Opinion:** Classes describe the outstanding split, not a member's general competence. Agreement on an engine does not settle implementation.

| Area | Outstanding split | Class |
|---|---|---|
| product_scope | One convincing scene vs voice/chat expansion vs tiers | values |
| world_and_assets | Artist meshes vs episode-derived 3DGS | empirical |
| character_models_rigs | Artist-first vs generated-first; stale baseline | empirical; wrong:B/C baseline |
| motion | Curated library vs broad extraction investment | empirical |
| behavior_direction_llm | Small gold corpus vs many episodes and early LoRA | empirical |
| rendering_realtime_vs_video_gen | Optional test vs promised locked restyle | empirical; wrong:B guarantee |
| voice_tts_cloning | Source, performer and approved synthesis | values; wrong:B original child cloning |
| lip_sync | Timed phonemes vs learned facial solver first | empirical |
| sfx_ambience | Recreated cues vs direct stem harvest | empirical |
| music | Licensed cue design vs harvested/re-synthesized signature score | values |
| footage_data_extraction | Small validated corpus vs automated volume | empirical |
| training_finetuning | Baseline failure first vs adapters early | empirical |
| hosting_serving_cost | A/B omissions vs C's unmeasured tiers | empirical |
| kids_safety_compliance | A/B omissions vs C's parent-controlled product | values |
| ip_licensing | Scope and timing of rights clearance | values |
| roadmap_first_90_days | A/B omissions; C's 16 weeks exceeds requested window | values |

## Protocol review

**Opinion:** I find no explicit rule favoring C. Writing the protocol is not evidence for electing its author. The capped, selective audit produces incomparable error samples; report required rates, counts and caveats, and do not mistake them for calibrated capability scores. A paper benchmark counted as “verified” can still be irrelevant to this product.

**Opinion — ambiguity proposal:** The SRI rule's final tie says use the lower error rate after those rates already tied. If encountered, use the lowest letter temporarily and preserve Ilya's election decision. Section capacities need deterministic ordering after reserving SRI slots; use numerical section order. These are proposed simplest gap-fillers, not edits to the protocol. No council output yet demonstrates TS implementation, Python ML execution, visual frame evaluation or native Russian listening; assign human/vendor acceptance and small artifact trials rather than inventing member expertise.

**Opinion — A's own exposure:** My initial list also needs checkpoint-level restrictions and explicit costs, rights, child-data controls and a dated roadmap. I will address those in P3 with named evidence rather than treating convergence as validation.

```json
{
  "audit": [
    {
      "author": "B",
      "claim": "audio does ~50% of the heavy lifting",
      "verdict": "unverifiable",
      "source": "https://github.com/facebookresearch/demucs",
      "note": "No experiment supports this percentage; proposed perceptual hypothesis."
    },
    {
      "author": "B",
      "claim": "40–60 show-extracted core acting clips blended with physics & IK look dramatically closer to the TV show than any off-the-shelf text-to-motion model.",
      "verdict": "unverifiable",
      "source": "https://github.com/zju3dv/GVHMR",
      "note": "No comparative cartoon benchmark supplied; quantity alone cannot establish superiority."
    },
    {
      "author": "B",
      "claim": "Spark renders reconstructed episode pans at 60fps in WebGL without manual backdrop modeling",
      "verdict": "unverifiable",
      "source": "https://github.com/sparkjsdev/spark",
      "note": "Renderer exists; this footage, reconstruction yield and device throughput are untested."
    },
    {
      "author": "B",
      "claim": "$0.05-$0.30 per 10s HD V2V export",
      "verdict": "unverifiable",
      "source": "https://github.com/Wan-Video/Wan2.1",
      "note": "No measured GPU seconds, exact checkpoint, resolution, retries or acceptance yield."
    },
    {
      "author": "B",
      "claim": "$300-$2,500 one-time cloud GPU compute for 50-100 episodes",
      "verdict": "unverifiable",
      "source": "https://github.com/facebookresearch/vggt",
      "note": "Pipeline estimate without episode duration, hardware or job counts; excludes cleanup."
    },
    {
      "author": "B",
      "claim": "~2–3s director-to-play latency",
      "verdict": "unverifiable",
      "source": "file:///Users/ilya.baimetov/Projects/mabear/docs/STATUS.md",
      "note": "Historical director-only measurements are not this end-to-end path or current benchmark."
    },
    {
      "author": "B",
      "claim": "Fish Speech weights (CC-BY-NC-SA 4.0)",
      "verdict": "wrong",
      "source": "https://raw.githubusercontent.com/fishaudio/fish-speech/main/LICENSE",
      "note": "Current repository uses Fish Audio Community terms; S2 Pro has separate research terms. Pin artifact/version, not family label."
    },
    {
      "author": "B",
      "claim": "F5-TTS official weights (CC-BY-NC 4.0)",
      "verdict": "verified",
      "source": "https://github.com/SWivid/F5-TTS",
      "note": "Official weights NC; MIT code does not license those weights commercially."
    },
    {
      "author": "B",
      "claim": "GVHMR (non-commercial + MPI SMPL)",
      "verdict": "verified",
      "source": "https://raw.githubusercontent.com/zju3dv/GVHMR/main/LICENSE",
      "note": "Restricted educational/research/nonprofit usage; body-model dependencies require separate review."
    },
    {
      "author": "B",
      "claim": "VGGT restricts base checkpoints to NC, though VGGT-1B-Commercial checkpoint excludes only military use",
      "verdict": "verified",
      "source": "https://github.com/facebookresearch/vggt",
      "note": "Commercial checkpoint exists with approval and its own terms; do not interchange checkpoints."
    },
    {
      "author": "B",
      "claim": "CAMDM splits PyTorch training/inference (Apache-2.0) from Unity integration (GPL-3.0)",
      "verdict": "verified",
      "source": "https://github.com/AIGAnimation/CAMDM",
      "note": "Confirmed split in repository copyright section."
    },
    {
      "author": "B",
      "claim": "Audio2Face-3D-SDK (MIT code + NVIDIA Open Model License)",
      "verdict": "verified",
      "source": "https://huggingface.co/nvidia/Audio2Face-3D-v3.0",
      "note": "Code and weights differ as stated; this does not demonstrate client CPU inference."
    },
    {
      "author": "B",
      "claim": "Run Demucs / Mel-Band Roformer to separate (vocals, music, SFX).",
      "verdict": "wrong",
      "source": "https://github.com/facebookresearch/demucs",
      "note": "Stock Demucs separates vocals/drums/bass/other, not dialogue/music/SFX. A different specifically trained separator must be identified."
    },
    {
      "author": "B",
      "claim": "9 procedurally recreated characters",
      "verdict": "wrong",
      "source": "file:///Users/ilya.baimetov/Projects/mabear/src/engine/assets.ts",
      "note": "Current generated GLB branch enables Masha and animal performance; historical procedural baseline is stale."
    },
    {
      "author": "B",
      "claim": "V2V cannot hallucinate extra limbs or drift characters",
      "verdict": "wrong",
      "source": "https://arxiv.org/html/2509.14055v1",
      "note": "Conditioned diffusion is not a hard geometry invariant. Conditioning does not warrant this absolute guarantee."
    },
    {
      "author": "C",
      "claim": "$1.20/min: Real-time AI restyle of a live stream",
      "verdict": "verified",
      "source": "https://fal.ai/models/decart/lucy-2-6/realtime",
      "note": "Listed $0.02/s; page schedules removal December 27, 2026, so it is not a durable fallback."
    },
    {
      "author": "C",
      "claim": "L4 at $0.44/h",
      "verdict": "verified",
      "source": "https://www.runpod.io/gpu-models/l4",
      "note": "Community listing; secure listing $0.69/h. Region, availability and idle billing matter."
    },
    {
      "author": "C",
      "claim": "$0.10/$0.50 per M tokens, cache reads $0.01",
      "verdict": "verified",
      "source": "https://platform.claude.com/docs/en/about-claude/pricing",
      "note": "Haiku 5.5 pricing for prompts at or below 100k; not all context sizes."
    },
    {
      "author": "C",
      "claim": "$18–72/min: Veo 3.1 Fast to Standard",
      "verdict": "verified",
      "source": "https://cloud.google.com/model-garden/pricing",
      "note": "Arithmetic correct for specified audio-enabled Fast720p/Standard and three attempts; not minimum available API cost."
    },
    {
      "author": "C",
      "claim": "Russian WER 2.40 vs MiniMax 4.28 and ElevenLabs 3.88",
      "verdict": "verified",
      "source": "https://arxiv.org/html/2603.08823v1",
      "note": "Published comparison rounded correctly. WER is not expressiveness, likeness or service latency."
    },
    {
      "author": "C",
      "claim": "Qwen3-TTS: Apache-2.0, Russian, voice design, ~97 ms",
      "verdict": "verified",
      "source": "https://github.com/QwenLM/Qwen3-TTS",
      "note": "Author reports first packet as low as 97ms; not end-to-end MaBear latency or every model variant."
    },
    {
      "author": "C",
      "claim": "LTX-2 runs ~18× faster per step than Wan 2.2-14B on an H100",
      "verdict": "verified",
      "source": "https://arxiv.org/html/2601.03233",
      "note": "Paper per-step comparison, not total accepted-minute throughput."
    },
    {
      "author": "C",
      "claim": "Lightricks says under an hour for LTX-2",
      "verdict": "verified",
      "source": "https://huggingface.co/Lightricks/LTX-2",
      "note": "Qualified vendor claim: LoRA training can be less than an hour in many settings, not guaranteed fidelity."
    },
    {
      "author": "C",
      "claim": "~11 fps",
      "verdict": "verified",
      "source": "https://huggingface.co/krea/krea-realtime-video",
      "note": "Krea card reports four steps on one B200; different hardware/quality from web-engine playback."
    },
    {
      "author": "C",
      "claim": "Wan-Animate-2 (Apache-2.0, Aug 2026)",
      "verdict": "verified",
      "source": "https://huggingface.co/Wan-AI/Wan2.2-Animate-2-14B",
      "note": "Verified card; use this exact artifact URL, not abbreviated Wan-Animate-2-14B link."
    },
    {
      "author": "C",
      "claim": "$0.015/GB-month, free egress",
      "verdict": "verified",
      "source": "https://developers.cloudflare.com/r2/pricing/",
      "note": "Current R2 Standard rate; announced $0.0185 new subscriptions January 1, 2027, existing March 15. Operations also bill."
    },
    {
      "author": "C",
      "claim": "about $0.28 a month for a typical kid",
      "verdict": "unverifiable",
      "source": "file:///Users/ilya.baimetov/Projects/mabear/council/p0/C-proposal.md",
      "note": "Scenario estimate depends on unmeasured compact director, TTS utilization and final render assumptions; not total service cost."
    },
    {
      "author": "C",
      "claim": "Claude isn’t offered in Russia",
      "verdict": "verified",
      "source": "https://www.anthropic.com/legal/supported-regions",
      "note": "Unsupported geography; eligibility also covers certain entity incorporation, ownership and control, not only server placement."
    },
    {
      "author": "C",
      "claim": "No facial rig",
      "verdict": "wrong",
      "source": "file:///Users/ilya.baimetov/Projects/mabear/src/engine/characters/generated.ts",
      "note": "Current code creates Masha performance and generated faces; quality may be insufficient, but absence is false."
    },
    {
      "author": "C",
      "claim": "$0.25–1.20",
      "verdict": "unverifiable",
      "source": "file:///Users/ilya.baimetov/Projects/mabear/council/p0/C-proposal.md",
      "note": "Magic final range combines an unmeasured self-hosted estimate with listed Lucy usage; excludes measured rejection yield."
    }
  ]
}
```
