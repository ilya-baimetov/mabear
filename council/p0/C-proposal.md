# MaBear fidelity strategy

(Converted from an HTML page; styling and the diagram drawing are omitted, and the diagram is described in words.)

## Render the characters, mine the footage, generate only the polish

Your Sber deck already has the right core: a 3D engine that stages scenes from approved characters, places and actions. **Hours of episodes can't stand in for rigs, but they're excellent data for behaviour, timing and motion.** Make video generation an optional "Make it a movie" layer on top of the engine. The bigger risk isn't technical: since 30 November 2026, who owns Masha and the Bear has been in front of a Moscow court.

**Pipeline diagram (described):** Child's words (text, voice, storyboard) → Director (Claude: shot list) → Beat script (checked vs bible) → Compiler (paths, camera, cues) → 3D engine (rigs, motion, physics, 60 fps) → **Live preview** (instant, ~$0.10/min). Audio comes from the same timeline: Voices (TTS + visemes) and Foley + music (event cues, stems). An optional, dashed **Movie restyle** step (style LoRA, 1–2 min) takes RGB, depth and pose passes from the engine → **Movie to share** (after moderation). A data layer "mined from footage" feeds the system: Behaviour corpus (beats + camera grammar) → Director few-shots; Voice design refs (no cloning) → Voices timbre; Motion clips + look refs (signature gaits, proportions) → 3D engine. Note on the data layer: "Private prototype only; licensed sources for a product." Caption: Keep the engine as the source of truth. Footage feeds the data layer, never the shipped pixels. The dashed box is the only generated-video step, and it's optional.

Key figures:
- **~$0.10/min**: MaBear today: Opus director ~$0.02 per paragraph plus MiniMax voice; rendering is on the child's GPU.
- **$1.20/min**: Real-time AI restyle of a live stream, [Decart Lucy 2.6 on fal](https://fal.ai/models/decart/lucy-2-6/realtime/llms.txt).
- **$18–72/min**: Veo 3.1 Fast to Standard, at [3 takes per kept shot](https://www.digitalapplied.com/blog/ai-video-cost-per-finished-second-reference).
- **2 claimants**: Animaccord's studio and creator Oleg Kuzovkov both claim the characters ([Nov 2026](https://mel.fm/novosti/6791250-avtor-mashi-i-medvedya-vstupil-v-borbu-za-svoikh-geroyev-i-podal-vstrechny-isk-k-studii)).

## MaBear already does the hard part: control

Read from the repo (main, 11 Dec 2026: STATUS, NOTES, voice and asset ledgers). The brief I was handed said voices are browser TTS. That's out of date: story playback now uses generated MiniMax recordings.

| Layer | Today | Ceiling you'll hit |
|---|---|---|
| Director | Claude Opus 5.5 turns a paragraph into beat JSON in a fixed grammar, validated against a character bible. Eval 6/6, P50 6.9 s, ~$0.02 per paragraph warm. Haiku 5.5: 3.1 s, ~$0.001. | Knows the bible, not the show. Behaviour is only as deep as the prompt. |
| Characters | 9 actors. Seven are Meshy v7.1 image-to-3D GLBs with 24-joint auto-rigs (about $16 of jobs). Masha has blink and lip deformation only. | Your deck's own words: "similar, but not the one". No facial rig, rigid cloth. |
| Motion | Deterministic skeletal system with procedural verbs and generic clips; Rapier physics in a worker for carrots, ball, bench, doors. | No IK (foot slip), no signature gaits. Everyone moves the same way. |
| Voice | MiniMax Speech 2.8 HD "Lively_Girl" for Masha in EN and RU, generated on demand and cached in a Durable Object (~$0.0001 per character). | A stock voice acting young. Bear and Wolves have synthesized vocals only. |
| Sound | Synthesized foley and music cued from events; collision foley from physics. | Sounds procedural. |
| Product | Script editor, storyboard, paragraph versions, EN/RU, Behind-the-scenes labels, password gate. | No voice input, parent mode or sharing, which the deck promises. |

## The attached HTML is your own Sber pitch, not a competitor

"ГенИИальные мульт-истории от Сбера" is a 12-slide confidential concept deck ("Ставка 1") that proposes MaBear itself as the product. Its prototype screenshot is the MaBear editor.

| Slide | What it claims |
|---|---|
| Why now | Diffusion failed even for OpenAI and Disney: Sora closed and the $1B Disney deal collapsed (confirmed, [24 Mar 2026](https://petapixel.com/2026/03/24/openai-kills-sora-and-loses-disneys-1b-investment/)). Only a studio can supply 3D sources of characters that move like the series. |
| Product | Child invents by voice or text, gets a script and storyboard from approved characters, places and actions, watches a cartoon with voices, sound and music, shares it with family after moderation. |
| Prototype | 9 characters, 12 actions, 22 places. Gap table "prototype vs on studio sources" for look, motion, behaviour, voice. |
| Control | "We generate only the staging; the picture is a render of studio models." Studio animators are the quality gate. |
| Safety | Child Sber ID (ages 6–13), no chat between children, sharing only with parent-approved people. |
| Why Sber | GigaChat and Kandinsky, the SberKids channel, Soyuzmultfilm sources for a quality pilot. |
| Market | 24.7M children aged 0–14 in Russia; core 8.6M aged 5–9 (Rosstat). |
| Horizons | Create scenes, then live in the world with AI Masha and Bear who hear and remember the child, then build games by description. |
| Gates | Animators accept ≥9 of 10 scenes; ≥60% of parents in a blind test say "like the studio". |

**Where I'd push back on the deck, and on you**
- **Your new thesis contradicts slide 4.** "Fine-tune generators on footage" and "generate only the staging" are opposite bets. Pick one story before the 90-minute workshop. I'd keep the deck's and add footage as the data layer.
- **The pilot proves the wrong thing.** Soyuzmultfilm owns neither Masha nor Bear. A Soyuzmultfilm pilot proves the pipeline, not Masha fidelity. Say which one you're proving.
- **"МиМ" now has a second meaning.** Studio MiM is the creator's new company. Decide which rights holder the technical test runs with (see Rights).
- **The gates are good.** "≥60% of parents say like the studio" is a measurable bar. Run it on yourself first: Phase 0 below.

## Six assumptions to drop before you build

| You assume | What's true in Dec 2026 | So |
|---|---|---|
| Hours of footage substitute for rigs | Footage is pixels of a 3D render. You can recover look, proportions, timing, camera grammar and approximate joint motion. You can't cheaply recover topology, skin weights, a facial rig or cloth. The best rig-conditioned capture, [MoCapAnything](https://arxiv.org/html/2512.10881v1), still assumes a known skeleton and a fixed camera; the series cuts every few seconds with a moving camera. | Build or license the rigs. Use footage to drive and judge them. |
| Pose recovery will work on Masha and Bear | Human models assume human proportions; Masha's head is about a third of her height. Animal methods fit quadruped templates ([4D-Animal](https://arxiv.org/html/2507.10437v1) uses dog SMAL) or optimise per video ([~13 min each](https://huggingface.co/papers/2607.00157.md), weak on self-occlusion and head turns). A bipedal cartoon bear fits neither. Squash and stretch is lost. | Plan per-clip cleanup. Budget tens of signature clips, not "all motion". |
| Fine-tuning gives near-original fidelity | A likeness or style LoRA is cheap: Lightricks says [under an hour](https://huggingface.co/lightricks/ltx-2) for LTX-2. But text-to-video is weakest exactly where your product lives: 2–4 characters interacting, prop state across shots, re-rendering one paragraph, deterministic replay. Each shot is a dead clip. | Use generation as a restyle over your render, so you keep the control. |
| It must be real time | A child needs a few seconds to first frame, then smooth playback. Your engine already runs above 50 fps on your laptop. Real-time diffusion costs $1.20/min (Lucy 2.6) or a B200 for [~11 fps](https://huggingface.co/krea/krea-realtime-video) (Krea 14B), and still drifts over minutes. | Two speeds: instant live preview, then a 1–2 minute "movie". |
| Kids need studio fidelity | My judgment, not measured: children forgive stylisation but not a wrong voice, a slow start or a joke that doesn't land. Studios and parents judge fidelity, and your deck already gates on them. | Spend on voice, timing and faces first, texture last. Test it. |
| We know everything about the world | You know what happened on screen, not why. No scripts or storyboards; the Bear never speaks; the comedy is timing. Automatic labels of episodes will be noisy. | Annotate with a video model, then hand-correct a gold set. |

## Rights decide what you can ship, so treat them as the critical path

### What changed in 2026
- Creator Oleg Kuzovkov's exclusive licence to Animaccord expired. He regained creative control and runs Studio MiM (Los Angeles and Moscow), with a feature due by end of 2028 ([AWN, 14 May](https://awn.com/news/oleg-kuzovkov-regains-masha-and-bear-control-now-pre-production-feature)).
- The Animaccord-linked studio sued for exclusive character rights; Kuzovkov counter-claimed copyright over the 3D series, and a Moscow court accepted the counter-claim. Unresolved ([Mel, 30 Nov](https://mel.fm/novosti/6791250-avtor-mashi-i-medvedya-vstupil-v-borbu-za-svoikh-geroyev-i-podal-vstrechny-isk-k-studii)).
- Ukraine sanctioned Animaccord and five people on 20 August; UK politicians asked streamers to drop the show in July ([Meduza](https://meduza.io/en/news/2026/08/21/after-zelensky-bans-masha-and-the-bear-children-s-show-moscow-accuses-kyiv-of-starting-a-war-on-cartoons)). Western distribution carries reputational risk.
- Studio suits against AI firms target outputs that recreate characters ([Disney and Universal v. Midjourney](https://www.deeplearning.ai/the-batch/disney-and-universal-sue-midjourney-alleging-the-image-generator-violates-their-intellectual-property-rights)). The UK Getty v Stability ruling covered model weights, not character outputs ([DLA Piper](https://www.dlapiper.com/en-ae/insights/publications/2025/11/getty-images-v-stability-ai-the-uk-high-court-decision-offers-guidance-but-critical-questions-on-ai)).
- Masha has always been voiced by children: Alina Kukushkina 2007–15, then Varvara Sarantseva from age 8 ([RBTH](https://www.rbth.com/lifestyle/332622-who-are-voices-behind-masha-and-the-bear)). Russia's government treats a voice recording as biometric data that needs consent, plus phonogram rights ([RTVI](https://rtvi.com/news/v-kabmine-ne-podderzhali-zakonoproekt-o-zashhite-golosa-ot-nejroseti-i-moshennikov/)). Cloning her voice without consent is off the table.
- Your repo's CLAUDE.md says the prototype is under contract for Animaccord. If that's current, your counterparty's power to grant character rights is itself contested.

### Four paths

| Path | Risk | Upside |
|---|---|---|
| Private prototype (now) | Low if never distributed. Weights trained on episodes become a liability in any later deal. | Fastest proof; fine for an NDA demo. |
| License one party | The other claimant may contest. Animaccord likely holds episodes, audio and 3D assets; Studio MiM claims the characters. | Real rigs, audio and scripts. The deck's quality gate becomes reachable. |
| Platform, not IP | Less fan pull than one famous show. | Sell the engine plus a "character pack" format to any owner: Soyuzmultfilm via Sber, Studio MiM, Animaccord. Survives whoever wins. |
| Original IP | No built-in audience. | You own everything, including trained models. |

**Do now:** make the engine IP-agnostic. A character pack is rig, motion library, behaviour corpus, voice recipe and bible. Keep Masha as the private demo pack, keep the provenance ledger you already keep for assets, and never ship weights trained on episodes.

## Pipelines compared: the hybrid beats pure generation on everything but raw look

Ratings are my judgment from the sources and your build. "Solo" means one builder with your current stack and a modest cloud budget.

| Approach | Look | Behaviour and motion | Control and continuity | First frame | Per finished min | Data needs | Solo | Verdict |
|---|---|---|---|---|---|---|---|---|
| A. Engine today (3D + LLM director) | Medium | Medium: smart staging, generic motion | Excellent: editable, deterministic, physics | 3–7 s | ~$0.10 | Bible, assets | Proven | **Keep as core** |
| B. Engine + footage-mined data | Medium to high with better rigs | High: signature clips, in-character beats | Excellent | 3–7 s | ~$0.10 | 20–50 annotated episodes | Yes, 1–3 months | **Do next** |
| C. Fine-tuned text-to-video (LoRA on LTX-2, Wan 2.2, Kandinsky 5) | High per shot | Low to medium: drift, weak multi-character | Poor: clips, no partial edits | 0.5–3 min | ~$1–7 | Hundreds of captioned clips per character | Demo yes, product no | Demo only |
| D1. Hybrid offline: engine render → restyle (Wan-Animate-2, LTX-2 control) | High | Inherits the engine | Good: layout locked, surface generated | 1–2 min | ~$0.75 est. | Style LoRA set, engine passes | Yes, 2–4 weeks | **Best wow per effort** |
| D2. Hybrid real time: engine stream → Lucy 2.6 or Krea Realtime | Medium to high, drifts | Inherits the engine | Good, but replay isn't deterministic | ~1 s | $1.30 | Reference image | Easy to try | Watch |
| E. Closed text-to-video APIs (Veo 3.1, Kling 3, Seedance) | High | Low: no character fine-tuning | Poor | 1–3 min | $18–72 | Reference images | Easy | No |
| F. World models (Genie 3, Project Genie) | Medium | Low | Poor | Real time | No public API | n/a | No | Horizon 2 watch |

Notes: LTX-2 runs ~18× faster per step than Wan 2.2-14B on an H100 and generates audio with video ([paper](https://arxiv.org/html/2601.03233)). Wan-Animate-2 (Apache-2.0, Aug 2026) animates a reference image from a driving video ([model card](https://huggingface.co/Wan-AI/Wan-Animate-2-14B)). Wan 3.0 has no confirmed release ([community tracker](https://huggingface.co/blog/ResterChed/wan-3-0)). Kandinsky 5 is Sber's open video family with the best Russian-prompt understanding it claims ([paper](https://arxiv.org/html/2511.14993v2)), a political fit for the pitch. Project Genie is an experiment for US Ultra subscribers ([Google](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/project-genie/)).

## The engine costs about a tenth of live AI restyle, and under 1% of Veo

Cost per finished minute (shown on a log-scale bar chart). API text-to-video assumes 3 takes per kept shot, the illustrative default in [Digital Applied's price index](https://www.digitalapplied.com/blog/ai-video-cost-per-finished-second-reference) (Aug 2026). Live restyle has no retakes. My estimates are marked.

| Option | Basis | Per finished min |
|---|---|---|
| MaBear engine today | director + voice; GPU is the child's | ~$0.10 |
| Engine + self-hosted LTX-2 restyle | my estimate, 3 takes | ~$0.75 |
| Engine + Lucy 2.6 live restyle | $1.20 list + engine | $1.30 |
| LTX-2.3 Fast API, text-to-video | $0.04/s × 3 takes | $7.20 |
| Veo 3.1 Fast, 720p | $0.10/s × 3 takes | $18 |
| Veo 3.1 Standard | $0.40/s × 3 takes | $72 |

Engine: ~3 paragraphs per minute × $0.02 (Opus, measured) + ~400–600 spoken characters × $0.0001 (MiniMax, from your voice ledger). Self-hosted LTX-2: my estimate, assuming an H100 at ~$2.50/h, the 8-step distilled model at 720p with tiled upscaling, 3 takes. Lucy 2.6: $0.02/s list price plus the engine feeding it.

## Component picks for the next build

| Component | Pick now | Why | What footage contributes |
|---|---|---|---|
| Director | Claude Opus 5.5 plus retrieval of annotated episode beats | Already 6/6 on your eval at ~$0.02 per paragraph; Haiku 5.5 as the cheap fallback. | The biggest win. Annotate episodes into your beat grammar with a video model that returns timestamped descriptions ([Gemini video understanding](https://ai.google.dev/gemini-api/docs/video-understanding)), hand-correct ~200 scenes, retrieve 3–5 similar scenes per prompt. |
| Characters | Artist-made Masha and Bear (clean topology, face blendshapes); [UniRig](https://arxiv.org/html/2504.12451) for the secondary cast | Image-to-3D is your current ceiling. Two heroes carry most screen time. | Turnarounds, colours and proportions measured from frames. |
| Body motion | Signature-clip library from rig-conditioned capture plus cleanup; [HY-Motion 1.0](https://arxiv.org/html/2512.23464) as generic text-to-motion | MoCapAnything targets any rig. HY-Motion is open, 1B parameters, 3,000 h of pretraining data, human skeleton. | The clips themselves, and an eval set: does our run look like hers? |
| Face and lips | Visemes from TTS timing now; [Audio2Face-3D](https://developer.nvidia.com/blog/nvidia-open-sources-audio2face-animation-model) for expressive faces | Open-sourced Sept 2025 with a training framework, so it can be tuned to a cartoon face. | Mouth shapes per phoneme from close-ups. |
| Voice | Keep MiniMax 2.8 HD; trial [Fish Audio S2](https://arxiv.org/html/2603.08823v1) and [Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS) | S2: Russian WER 2.40 vs MiniMax 4.28 and ElevenLabs 3.88, inline [laugh] tags, open weights. Qwen3-TTS: Apache-2.0, Russian, voice design, ~97 ms. | Design a Masha-like voice from a description, or record a consenting child actor with parents' consent and convert with [Seed-VC](https://arxiv.org/html/2411.09943v1). Don't clone the show. |
| Bear vocals | Grunts and sighs from a human performer, pitched and layered | The Bear's character lives in non-verbal sound. | Timing reference only. |
| Foley | Keep event-driven sound: you know every collision | Video-to-audio ([HunyuanVideo-Foley](https://arxiv.org/html/2508.16930v1)) is for when you don't have events; use it only on the movie layer. | None needed. |
| Music | Pre-generated stems per mood; [Lyria RealTime](https://magenta.tensorflow.org/lyria-realtime) later for adaptive score | Streams and steers live. | Don't imitate the series' themes; the score is separately protected. |
| Movie layer | LTX-2 or Wan-Animate-2 with a private style LoRA; Kandinsky 5 if Sber wants its own stack | Restyle keeps your blocking, continuity and edits. | Style LoRA training set, private only. |
| Sets | Rebuild locations as meshes using frame reconstruction ([Depth Anything 3](https://arxiv.org/html/2511.10647v1)) as layout reference | Gets scale and layout right without shipping the show's pixels. | Internal reference only. |

## Roadmap: one bake-off decides the direction, then two speeds

- **Weeks 0–2, Fidelity bake-off.** Three scenes ("Masha runs to Bear's house shouting 'Bear, come out to play'", the nap, pancakes), four renders each: engine today, engine plus offline restyle, engine plus Lucy live, pure text-to-video. Blind-rate with ~10 parents and their kids. Budget ≤ $150. **Gate:** restyle beats the engine on "looks like the show" without losing "that's what I wrote".
- **Weeks 2–8, Behaviour and motion from footage.** Annotate 20–30 episodes, hand-correct 200 scenes, add retrieval few-shots and an "in character" score to the eval. 20 signature clips each for Masha and Bear. Viseme lip sync. **Gate:** ≥ 80% in-character on the eval; an animator accepts the clips.
- **Weeks 8–16, Two speeds.** Instant live preview plus "Make it a movie" in 1–2 minutes, cached and labelled as generated in Behind the scenes. Emotion tags in voices, Bear vocals, mood stems. Voice input for under-6s. **Gate:** the deck's ≥ 60% of parents say "like the studio" on movie output.
- **Licence-gated, Studio sources.** Train on licensed rigs, audio and scripts. Parent mode, moderation, sharing. Then Horizon 2: characters who remember the child. **Gate:** animators accept ≥ 9 of 10 scenes.

## My call

1. **Your deck is right and your new thesis is half right.** Footage is the best data you have for behaviour and motion, and a poor substitute for rigs. The engine is your moat: it alone supports edits, continuity, storyboards, safety rules and ~$0.10 per minute.
2. **The next impressive demo is two speeds.** The child sees the scene instantly, then taps "Make it a movie" and gets a clip that looks like the show a minute or two later. That's restyle over what you've built, not a new generator.
3. **The highest-return work isn't ML.** An artist-made face rig for Masha and Bear and a better Masha voice will sell "it's really her" faster than any LoRA.
4. **Don't build on real-time diffusion yet.** It costs over 10× your engine per minute, drifts, and breaks deterministic replay. Revisit when it's a commodity.
5. **Rights are the critical path.** Prototype privately, design for any character pack, and pitch the platform to both claimants. A Masha product ships only with a licence from whoever the court backs, and the Soyuzmultfilm route through Sber may be the cleaner first deal.

## Sources

- **Repo:** ilya-baimetov/mabear main: docs/STATUS.md, NOTES.md, voice-integration, expansion/ASSETS.md.
- **Market and rights:** [PetaPixel, Sora shutdown](https://petapixel.com/2026/03/24/openai-kills-sora-and-loses-disneys-1b-investment/) · [AWN, Kuzovkov](https://awn.com/news/oleg-kuzovkov-regains-masha-and-bear-control-now-pre-production-feature) · [Mel, counter-suit](https://mel.fm/novosti/6791250-avtor-mashi-i-medvedya-vstupil-v-borbu-za-svoikh-geroyev-i-podal-vstrechny-isk-k-studii) · [Meduza, sanctions](https://meduza.io/en/news/2026/08/21/after-zelensky-bans-masha-and-the-bear-children-s-show-moscow-accuses-kyiv-of-starting-a-war-on-cartoons) · [Disney v. Midjourney](https://www.deeplearning.ai/the-batch/disney-and-universal-sue-midjourney-alleging-the-image-generator-violates-their-intellectual-property-rights) · [Getty v Stability](https://www.dlapiper.com/en-ae/insights/publications/2025/11/getty-images-v-stability-ai-the-uk-high-court-decision-offers-guidance-but-critical-questions-on-ai) · [RBTH, voices](https://www.rbth.com/lifestyle/332622-who-are-voices-behind-masha-and-the-bear) · [RTVI, voice law](https://rtvi.com/news/v-kabmine-ne-podderzhali-zakonoproekt-o-zashhite-golosa-ot-nejroseti-i-moshennikov/) · [AdIndex, Sber × Soyuzmultfilm GigaChat art](https://adindex.ru/news/design/2026/09/30/349398.phtml)
- **Video:** [LTX-2 paper](https://arxiv.org/html/2601.03233) · [LTX-2 card](https://huggingface.co/lightricks/ltx-2) · [Wan-Animate-2](https://huggingface.co/Wan-AI/Wan-Animate-2-14B) · [Wan-Animate](https://arxiv.org/html/2509.14055v1) · [Wan 3.0 tracker](https://huggingface.co/blog/ResterChed/wan-3-0) · [Kandinsky 5](https://arxiv.org/html/2511.14993v2) · [Lucy 2.5](https://decart.ai/publications/lucy-2-5-raising-the-bar-for-live-ai) · [Lucy 2.6 pricing](https://fal.ai/models/decart/lucy-2-6/realtime/llms.txt) · [Krea Realtime](https://huggingface.co/krea/krea-realtime-video) · [StreamDiffusionV2](https://arxiv.org/abs/2511.07399) (58 fps on 4×H100) · [price index](https://www.digitalapplied.com/blog/ai-video-cost-per-finished-second-reference) · [Project Genie](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/project-genie/)
- **Motion and 3D:** [MoCapAnything](https://arxiv.org/html/2512.10881v1) · [4D-Animal](https://arxiv.org/html/2507.10437v1) · [progressive 4D animal](https://huggingface.co/papers/2607.00157.md) · [HY-Motion 1.0](https://arxiv.org/html/2512.23464) · [UniRig](https://arxiv.org/html/2504.12451) · [Depth Anything 3](https://arxiv.org/html/2511.10647v1) · [Meshy v7.1](https://fal.ai/models/meshy/v7.1/image-to-3d)
- **Audio and faces:** [Fish Audio S2](https://arxiv.org/html/2603.08823v1) · [Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS) · [MiniMax 2.8 HD](https://fal.ai/models/fal-ai/minimax/speech-2.8-hd/api) · [Seed-VC](https://arxiv.org/html/2411.09943v1) · [Audio2Face open source](https://developer.nvidia.com/blog/nvidia-open-sources-audio2face-animation-model) · [sync lipsync](https://sync.so/docs/models/lipsync) (video lip sync, human-trained) · [HunyuanVideo-Foley](https://arxiv.org/html/2508.16930v1) · [Lyria RealTime](https://magenta.tensorflow.org/lyria-realtime) · [Gemini video understanding](https://ai.google.dev/gemini-api/docs/video-understanding)

## Erratum (appended 2026-12-11 after P0 closed): pricing follow-up from the same conversation

At 09:33 UTC Ilya replied to this proposal: ~$0.10 per minute is too high, because kids will use it non-stop on a $2–5/month subscription. He asked for a free real-time "draft" mode and a final render mode that uses credits and produces noticeably better quality; kids post only finals, building a library of community episodes and eventually games. At 09:37 UTC the same page gained the section below. It is reproduced here (converted to markdown) so the council debates C's current cost model. Nothing above this heading was changed. Two lines elsewhere on the page changed with it: the headline figure "~$0.10/min" became "~$0.001/min free draft target, down from ~$0.10 today", and "My call" gained the item "Price it as free drafts and paid finals. Drafts at ~$0.001 a minute are free to give away; Premiere minutes ride the subscription; Magic is the credit product. Kids post only finals, which keeps the community library looking good."

### Free drafts, paid finals: about $0.28 a month for a typical kid

Today's ~$0.10 per minute isn't the 3D. Rendering already runs free on the child's device. The money goes to two API calls, and both can move.

| Where today's ~$0.106/min goes | Basis | $/min | Share |
|---|---|---|---|
| Director (Opus 5.5) | 3 paragraphs × $0.02 (measured, warm cache) | 0.061 | 58% |
| Voice (MiniMax 2.8 HD) | ~450 characters × $0.0001 (voice ledger) | 0.045 | 42% |
| 3D rendering | runs on the child's GPU | 0 | 0% |

**Four modes, priced**

| Mode | Director | Voice | Picture | Per minute | Paid by |
|---|---|---|---|---|---|
| Draft (free, real time) | Haiku 5.5 with a compact output format, called only for new or edited text. Replays, remixes and taps never call it. Offline parser once a free daily budget is spent. | Captions plus character babble, like [Animalese](https://github.com/Acedio/animalese.js). Non-readers get an on-device [Piper](https://huggingface.co/rhasspy/piper-voices/tree/v1.0.0/ru/ru_RU) RU/EN voice. | Real time on the device, as now | ~$0.001 | Subscription |
| Premiere final | None: reuses the beats the child approved, so the movie matches the draft | Premium voice (MiniMax today; self-hosted [Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS) or Fish S2 later) | Offline on the device: supersampling, soft shadows and AO, motion blur, depth of field, Bear fur, cloth and foot-locking solved offline. Cloud render for weak tablets (L4 at [$0.44/h](https://www.runpod.io/gpu-models/l4), ~$0.03–0.35/min est.). | ~$0.05 | Included minutes |
| Magic final | Same | Same | Premiere render plus AI restyle (LTX-2 self-hosted, one take since the layout is locked; Lucy 2.6 as fallback) | $0.25–1.20 | Credits |
| Watching the community | None | Stored audio | Re-rendered from the stored script in the viewer's browser; only Magic episodes stream as video ([R2](https://developers.cloudflare.com/r2/pricing/): $0.015/GB-month, free egress) | ~$0 | n/a |

**Per kid per month**

| Persona | Draft min | Final min | Today | Proposed | Self-hosted voice |
|---|---|---|---|---|---|
| Typical | 100 | 4 | ~$11 | ~$0.28 | ~$0.11 |
| Heavy, "non-stop" | 400 | 15 | ~$44 | ~$1.09 | ~$0.44 |

At $3 a month, a 15–30% store fee leaves $2.10–2.55. Keeping AI costs under a quarter of that (~$0.55) works for typical kids right away, and for heavy kids once voice is self-hosted or Premiere minutes are capped (say 10 included, more with credits). Magic stays on credits that parents buy.

Assumptions, all estimates: a paragraph plays ~20 s (the Sber deck's 2 scenes in 0:39); ~450 spoken characters per minute; MiniMax at ~$0.0001 per character from the voice ledger; Haiku 5.5 at [$0.10/$0.50 per M tokens, cache reads $0.01](https://platform.claude.com/docs/en/about-claude/pricing), measured $0.00093 per paragraph on the eval, ~$0.0003 effective with compact output and no calls on replays; self-hosted TTS on an L4 at ~10× real time.

**Three things that matter more than the model price**
- **The final must not re-direct.** The child approves the draft; the final upgrades fidelity, not content. That removes the expensive call and the "that's not what I made" complaint.
- **Episodes are data, not video.** Store the script, audio and seed. A community library with millions of plays costs almost nothing to serve, and the same data later becomes game levels.
- **Claude isn't offered in Russia** ([supported regions](https://www.anthropic.com/supported-countries)). For a Sber launch the runtime director must be GigaChat or an open model you host. Use Opus as the teacher: ~50k paragraph-to-beats pairs at batch prices ($2/$10 per M) is roughly $500–1,000 (estimate), then fine-tune a small open model for drafts. Cheaper and region-proof.

Honest limit: the Premiere render is visibly better (real voices, fur, cloth, clean feet, cinematic blur) but it won't look like the series. The jump to "looks like the show" needs Magic or studio assets, which is why Magic carries the price.
