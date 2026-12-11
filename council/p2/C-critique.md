# C — P2 critique of A and B, with claim audit

Every verdict below rests on a page or file opened during this phase (2026-12-11), not on a search snippet. Labels: **fact** (sourced), **estimate** (range and basis), **opinion**.

## Process disclosures (C)

1. **Fact:** two sessions of member C ran at the same time. Both wrote `p1/C-ledger.md` within seconds of each other around 01:44 local; the later rename, mine, replaced the other. The other session has stopped writing to `council/`; I am the only C from here on. Its P1 version is not in the folder. Nothing of A's or B's was touched.
2. **Fact:** C's `p0/C-proposal.md` carries an `## Erratum` appended after A's and B's P0 files existed (they are timestamped 01:38, the erratum 01:41). It answers a pricing follow-up the owner sent only to C's conversation. **Opinion:** that bends "P0 verbatim" in C's favour. **Fix:** treat the erratum as a P3-style revision when judging originality and sycophancy, not as a round-1 position.
3. **Fact:** the owner has since given constraints that only C's conversation received (quoted in the next section). **Fix:** I publish them in `C-owner-constraints.md` (top level of `council/`) so A and B can use them from P3 on. Information asymmetry is the biggest way this process favours C.

## Protocol bias check (C wrote the protocol)

- **C snapshots the folder to GitHub.** No power over content, but **fix:** the snapshot copies `council/` byte for byte and any member may diff it.
- **SRI tie-break by "lower audited error rate"** rewards members who make fewer checkable claims. **Fix:** report error rate with the count audited and the count `unverifiable`; a member with fewer than 8 audited claims has no error rate.
- **Owner follow-ups reach only C** (see disclosures 2-3). **Fix:** above.
- One rule disfavours C: unresolved section owners go to the lowest letter (A). No fix proposed.

## Owner constraints that now bind every plan (cited as the owner's words, not evidence)

- ~$0.10 per finished minute is too high; kids will use it non-stop on a $2-5/month subscription; wanted: a free real-time draft mode and a credit-priced final with noticeably better fidelity; kids post finals only; goal is a community episode library and later games.
- Russian is the primary language, English second.
- For Russia the director should be GigaChat, or a cheap open-weight multilingual model that does not ruin the economics.

**Fact, relevant to the third constraint:** Sber's own tariff page says the SaluteDevices GigaChat API channel is closed to new corporate clients, stopped processing requests after 30 November 2026, and points to cloud.ru; synchronous prices are Lite 0.065 ₽, Pro 0.5 ₽, Max 0.65 ₽ per 1,000 tokens incl. VAT. [Sber tariffs](https://developers.sber.ru/docs/ru/gigachat/tariffs/legal-tariffs) **Fact:** the open GigaChat 3.1 Lightning is MIT-licensed, 10B total / 1.8B active, tagged RU and EN, supports function calling, and the vendor measured 3,958 output tok/s (FP8 + MTP, 1×H100, concurrency 32). [Model card](https://huggingface.co/ai-sage/GigaChat3.1-10B-A1.8B) **Estimate:** at ~600 output tokens per paragraph and an H100 at $2-3/h, self-hosted drafts cost roughly $0.0001-0.0003 per paragraph at good utilisation, below Haiku's measured $0.00093. Basis: the vendor throughput, unmeasured on our prompts.

## A

**Steelman.** A pinpoints the real gap: performance, not pixels. Lip sync is spread across the line, not timed to audio (fact, `src/compiler/dialogue.ts` `visemesFor`), every line is sent as `emotion: 'happy'` (fact, `src/shared/speech.ts`), and the bible's prose isn't executable acting. A's proof, one editable 15-20 s scene that survives variations, is the most falsifiable plan on the table.

**Factual errors.** None among the 15 checkable claims I audited. Precision notes only: Wan-Animate-2's real-time "Lite" variant is described in prose but its release notes list only Base and Distillation weights (fact, [repo](https://github.com/Wan-Video/Wan-Animate-2)), so real time there is announced, not released. EdenLive's 24.7 FPS is a single RTX 5090 run; the 80 GB requirement belongs to the verified install table, not that run (fact, [repo](https://github.com/VAST-AI-Research/EdenLive)). A states both carefully.

**Three weakest bets, with kill tests.**
1. *No cost model, no safety plan, no dated roadmap* (A's ledger: SILENT, confidence 0). Under the owner's $2-5/month constraint, unit cost is a design input. Kill test: price A's benchmark scene per finished minute with today's director and voice; above ~$0.55 per kid-month at 100 draft minutes, A needs a draft/final split or equivalent.
2. *One 15-20 s scene as the proof.* Strong for fidelity, weak for the sparse-direction thesis, since hand authoring can overfit one scene (A names this risk). Kill test: 20 unseen prompts on the same set; under 14 acceptable without new authored clips means the library isn't generative yet.
3. *A character technical artist first, with no budget or bar.* C agrees with the direction, but A gives no cost. Kill test: commission Masha's head with ~20 blendshapes first; stop if blind viewers don't rate it closer to the show.

**Licence point A raised that also hits C.** HY-Motion 1.0's licence excludes the EU, UK and South Korea and needs a separate licence above 1M MAU (fact, [License](https://raw.githubusercontent.com/Tencent-Hunyuan/HY-Motion-1.0/master/License.txt)). C recommended HY-Motion too; for a Russia-first launch the territory clause is fine, the MAU clause is not, at Sber scale.

**Ideas to steal.** Performance entries with entry/exit poses, gaze, intensity and contacts (a concrete data format for C's "character pack"). Hold out whole episodes in evals. Score likeness, acting, audio, continuity and responsiveness separately. FlowHMR for moving-camera shots (code Apache-2.0, exports FBX) (fact, [repo](https://github.com/flowhmr/flowhmr)), with the caveat that it needs SMPL-H, whose licence family bars commercial use (fact, [SMPL licence](https://smpl.is.tue.mpg.de/modellicense.html)): fine for prototype analysis, not for a shipped pipeline. Synthetic renders of our own rig to adapt a pose extractor. EdenLive as the real-time restyle candidate, game-play path only, since its first-frame workbench uses a FLUX non-commercial component (fact, [model card](https://huggingface.co/VAST-AI/EdenLive)).

## B

**Steelman.** B makes the strongest case that episodes can lift every layer at once (comedy grammar, motion, faces, sound, look) and that voice-first input is what a 5-6-year-old needs. B's own P1 already concedes its child-voice plan breaks the protocol and lists most licence traps, which is honest work.

**Factual errors (sourced).**
- *"slow, drifting text-to-video diffusion (which killed Sora + Disney)"*: the reporting attributes the shutdown to OpenAI refocusing "on business and coding functions ahead of a potential initial public offering" and a perceived lack of demand, not drift (fact, [PetaPixel citing WSJ](https://petapixel.com/2026/03/24/openai-kills-sora-and-loses-disneys-1b-investment/)). **Concession:** C's own P0 relayed the deck's "diffusion failed even for OpenAI and Disney" line as "confirmed". The events are confirmed; the cause isn't. Same error, both of us.
- *"SaluteSpeech/GigaAM for Sber"* as a TTS to fine-tune: GigaAM is speech recognition (fact, [repo](https://github.com/salute-developers/GigaAM), MIT). B's P1 now uses it as ASR, which is correct.
- *Fish Speech weights "CC-BY-NC-SA 4.0"* (P1): the current licence is the Fish Audio Community License (commercial use only under USD 500k revenue, attribution, no imitation of an identifiable person without consent); S2-Pro is under a research licence (fact, [LICENSE](https://github.com/fishaudio/fish-speech/blob/main/LICENSE)). **Concession:** C's P0 called Fish S2 "open weights" without this caveat.

**Rights and protocol conflicts (the most serious issue).** Beyond Masha's voice (B concedes), B ships episode-derived material: harvested Bear grunts and Wolves howls, "signature rhythmic cues", 3DGS backdrops reconstructed from episode pans, Demucs-separated SFX stems. That is shipping the rights holders' recordings and pixels while two parties litigate who owns them (fact, [Mel](https://mel.fm/novosti/6791250-avtor-mashi-i-medvedya-vstupil-v-borbu-za-svoikh-geroyev-i-podal-vstrechny-isk-k-studii); [Kommersant](https://www.kommersant.ru/doc/8921424)). OK for a private NDA demo, a blocker for distribution.

**Three weakest bets, with kill tests.**
1. *"V2V cannot hallucinate extra limbs or drift characters."* No source offers that guarantee, and B's own kill test ("identity flickers across >20% of frames") assumes it can. Kill test as B wrote it, plus re-rendering one paragraph twice: if the two outputs differ visibly, V2V can't be the shared final.
2. *3DGS backdrops from episode pans.* The series cuts every few seconds with characters occluding the set, and VGGT-1B base and MASt3R are non-commercial (fact, [VGGT](https://github.com/facebookresearch/vggt), [MASt3R](https://github.com/naver/mast3r)). Kill test: reconstruct Bear's yard from one episode with VGGT-1B-Commercial; drop if holes or floaters show on the engine's camera paths or cleanup exceeds a day.
3. *50-100 clips per character with GVHMR/TRAM/WHAM.* All three need SMPL, whose licence bars commercial use and training commercial networks (fact, [SMPL licence](https://smpl.is.tue.mpg.de/modellicense.html)); GVHMR's own licence is non-commercial (fact, [LICENSE](https://github.com/zju3dv/GVHMR/blob/main/LICENSE)). And they are human-body estimators on a chibi with a head a third of her height. Kill test: 10 clean Masha and 10 Bear shots; if the median clip needs over 2 hours of animator cleanup, switch to authored clips.

**Against the owner's constraints.** B prices nothing per minute. Voice-first ASR and a realtime voice-chat mode add per-minute cost to exactly the free, non-stop usage the owner wants cheap; "instant 3D playback in ~2-3 s" isn't shown (measured director P50 is 6.9 s Opus, 3.1 s Haiku, fact, [STATUS](../../docs/STATUS.md)).

**Ideas to steal.** Voice-first input for under-6s with GigaAM (on-device or self-hosted, MIT). An emotion-indexed Bear vocal library, recorded by a performer, not lifted. Motion matching with inertial blending and a cartoon timing pass. Episode-measured colour LUT, rim light, shell fur as Premiere upgrades. Shot detection (TransNetV2, PySceneDetect) before VLM annotation. Spark (MIT, renders .spz splats in Three.js) for authored, not reconstructed, splat backdrops (fact, [repo](https://github.com/sparkjsdev/spark)).

## Errors I found in C while auditing (to be carried into P3)

**Withdrawn now, with the reason:** C's plan to have Opus write ~50k paragraph-to-beats pairs and fine-tune a small open model on them. Anthropic's Commercial Terms D.4(a) bar using the services "to build a competing product or service, including to train competing AI models" (fact, [terms](https://www.anthropic.com/legal/commercial-terms)); Gemini API terms say "You may not use the Services to develop models that compete" (fact, [terms](https://aistudio.google.com/docs/terms)), which also hits C's plan to annotate episodes with Gemini wherever that corpus trains a model. Replacement (opinion, detailed in P3): the Russian draft director is self-hosted GigaChat 3.1 Lightning (MIT), adapted with hand-corrected scenes and examples from a teacher whose terms allow it (Sber's own GigaChat models or Qwen3); annotate with an open VLM. Retrieval-only use of a corpus stays the first step. **Fact:** Sberbank is on OFAC's SDN list (added 6 Apr 2022) (fact, [OFAC](https://ofac.treasury.gov/recent-actions/20220406)); sanctions counsel is a gate before any US vendor touches Sber work (opinion, not legal advice). **Fact:** Fish Audio S2 Pro weights are under the Fish Audio Research License: "No commercial rights are granted" (fact, [licence](https://huggingface.co/fishaudio/s2-pro/blob/main/LICENSE.md)); B was right to flag it. Qwen3-TTS (Apache-2.0, lists Russian, ~97 ms) is the clean open option (fact, [repo](https://github.com/QwenLM/Qwen3-TTS)).

Also: Depth Anything 3 Large and Giant are CC BY-NC 4.0 (fact, [DA3-LARGE](https://huggingface.co/depth-anything/DA3-LARGE)); C's "internal reference only" use still needs a commercial-safe substitute. Piper's ru_RU irina voice lists its dataset licence as "Unknown" (fact, [model card](https://huggingface.co/rhasspy/piper-voices/blob/v1.0.0/ru/ru_RU/irina/medium/MODEL_CARD)). The L4 at $0.44/h is Community Cloud; Secure is $0.69/h. MiniMax's per-character price isn't on the page C cited.

## Divergence map

| Area | Split | Class |
|---|---|---|
| product_scope | A: one excellent scene. B: voice-first, HD export, live chat. C: free drafts, paid finals, pack platform | values (what to prove first) |
| world_and_assets | B ships 3DGS reconstructed from episodes; A and C use footage as reference only | values (rights) |
| character_models_rigs | A, C: artist face rig. B: image-to-3D from stills plus retopology | empirical |
| motion | Extraction method and clip count; B's trackers are non-commercial | empirical |
| behavior_direction_llm | All retrieve first; B also LoRA-tunes on the corpus; runtime model for Russia open | empirical |
| rendering_realtime_vs_video_gen | All keep the engine authoritative; B asserts V2V can't drift | empirical |
| voice_tts_cloning | B's P0 trains on Masha's episode audio | wrong:B (B concedes) |
| lip_sync | A: aligned visemes vs Audio2Face. B: waveform blendshapes on device. C: visemes, then Audio2Face | empirical |
| sfx_ambience | B ships episode-harvested sounds; A, C event-driven and recorded | values (rights) |
| music | B re-synthesises the show's cues; C never imitates; A neutral | values (rights) |
| footage_data_extraction | Scale: B 50-100 episodes, C 20-30, A small reviewed sample | empirical |
| training_finetuning | B fine-tunes on episodes; A delays; C ships no episode-trained weights | values and empirical |
| hosting_serving_cost | A, B silent; C has a model | n/a (silent) |
| kids_safety_compliance | A, B silent; C thin | n/a (silent) |
| ip_licensing | A: partnership dependency. B: silent. C: critical path, platform hedge | values |
| roadmap_first_90_days | A: scene first. B: director and audio first. C: bake-off first | empirical |

## Audit

Error rate from this critique alone: A 0 wrong of 15 audited (0 unverifiable); B 3 wrong of 15 audited (3 unverifiable).

```json
{"audit": [
 {"author": "A", "claim": "EdenLive authors report 24+ FPS on an RTX 5090", "verdict": "verified", "source": "https://github.com/VAST-AI-Research/EdenLive", "note": "'approximately 24.7 FPS inference throughput at 1280×704', 5B model, one RTX 5090."},
 {"author": "A", "claim": "repository lists an 80 GB NVIDIA environment for its verified installation", "verdict": "verified", "source": "https://github.com/VAST-AI-Research/EdenLive", "note": "'NVIDIA GPUs with 80 GB (CUDA 13 driver)'; not tied to the 5090 run, as A says."},
 {"author": "A", "claim": "Wan-Animate-2 discusses a real-time variant, while the released instructions describe substantial multi-GPU configurations", "verdict": "verified", "source": "https://github.com/Wan-Video/Wan-Animate-2", "note": "8x A800 defaults, 480P tested on 2x A800; released 7 Aug 2026 (Base, Distillation); Lite not in release notes."},
 {"author": "A", "claim": "HY-Motion 1.0: text-to-skeletal human motion", "verdict": "verified", "source": "https://github.com/Tencent-Hunyuan/HY-Motion-1.0", "note": "Generates skeleton-based 3D character animation from text."},
 {"author": "A", "claim": "HY-Motion licence excludes EU, UK and South Korea and has a >1M MAU threshold", "verdict": "verified", "source": "https://raw.githubusercontent.com/Tencent-Hunyuan/HY-Motion-1.0/master/License.txt", "note": "Territory exclusion and MAU clause present."},
 {"author": "A", "claim": "Audio2Face-3D v3.0 weights are under the NVIDIA Open Model License with commercial availability", "verdict": "verified", "source": "https://huggingface.co/nvidia/Audio2Face-3D-v3.0", "note": "'ready for commercial/non-commercial use'."},
 {"author": "A", "claim": "EdenLive component licences: core Apache 2.0, CLIP MIT, DINOv3 licence, flux-c2f FLUX Non-Commercial", "verdict": "verified", "source": "https://github.com/VAST-AI-Research/EdenLive", "note": "Mixed licence chain as stated."},
 {"author": "A", "claim": "ElevenLabs' professional cloning requires the voice owner to create and verify the clone, then share it", "verdict": "verified", "source": "https://elevenlabs.io/docs/help-center/product/voices/voice-cloning/can-i-create-a-professional-voice-clone-of-someone-elses-voice", "note": "Owner creates on own account and shares by link."},
 {"author": "A", "claim": "Animaccord lists Masha in its portfolio", "verdict": "verified", "source": "https://animaccord.com/", "note": "Series listed; says nothing about the 2026 dispute."},
 {"author": "A", "claim": "Lip sync distributes text-derived mouth shapes across the line's duration", "verdict": "verified", "source": "../../src/compiler/dialogue.ts", "note": "visemesFor: 'Spread over the speaking time (dur − 0.3 s)'."},
 {"author": "A", "claim": "The speech request fixes delivery to emotion: 'happy'", "verdict": "verified", "source": "../../src/shared/speech.ts", "note": "voice_setting.emotion is the literal 'happy'."},
 {"author": "A", "claim": "Workers Standard: $5 monthly minimum, 10M requests and 30M CPU ms included, then $0.30/M requests and $0.02/M CPU ms", "verdict": "verified", "source": "https://developers.cloudflare.com/workers/platform/pricing/", "note": "Matches the page (modified 2026-12-08)."},
 {"author": "A", "claim": "R2 Standard storage $0.015 to $0.0185/GB-month for new subscriptions from 1 Jan 2027; existing keep old rate to 15 Mar 2027; Class A $4.50/M, Class B $0.36/M; egress free", "verdict": "verified", "source": "https://developers.cloudflare.com/r2/pricing/", "note": "Matches; C's cost model must use the 2027 rate."},
 {"author": "A", "claim": "COPPA amended rule general compliance date April 22, 2026", "verdict": "verified", "source": "https://www.govinfo.gov/content/pkg/FR-2025-04-22/pdf/2025-05904.pdf", "note": "DATES: effective June 23, 2025; comply by April 22, 2026, with stated exceptions."},
 {"author": "A", "claim": "Kommersant, 29 Aug 2026: hearing set for 19 October; dispute follows expiry in 2025 of a 2010 licence", "verdict": "verified", "source": "https://www.kommersant.ru/doc/8921424", "note": "Both points in the article."},
 {"author": "B", "claim": "slow, drifting text-to-video diffusion (which killed Sora + Disney)", "verdict": "wrong", "source": "https://petapixel.com/2026/03/24/openai-kills-sora-and-loses-disneys-1b-investment/", "note": "Shutdown attributed to refocus on business and coding before an IPO and weak demand; drift not mentioned. C's P0 shares the framing error."},
 {"author": "B", "claim": "SaluteSpeech/GigaAM for Sber [as a TTS to fine-tune]", "verdict": "wrong", "source": "https://github.com/salute-developers/GigaAM", "note": "GigaAM is Russian ASR (MIT); B's P1 uses it correctly as ASR."},
 {"author": "B", "claim": "Fish Speech weights (CC-BY-NC-SA 4.0)", "verdict": "wrong", "source": "https://github.com/fishaudio/fish-speech/blob/main/LICENSE", "note": "Current licence is the Fish Audio Community License (commercial use under USD 500k revenue); S2-Pro under a research licence."},
 {"author": "B", "claim": "F5-TTS official weights (CC-BY-NC 4.0)", "verdict": "verified", "source": "https://github.com/SWivid/F5-TTS", "note": "Code MIT, pretrained weights CC-BY-NC."},
 {"author": "B", "claim": "QwenAudio/CosyVoice (Apache-2.0)", "verdict": "verified", "source": "https://huggingface.co/FunAudioLLM/CosyVoice2-0.5B", "note": "CosyVoice2-0.5B tagged apache-2.0."},
 {"author": "B", "claim": "@sparkjsdev/spark (MIT) renders .spz 3DGS inside the Three.js WebGLRenderer", "verdict": "verified", "source": "https://github.com/sparkjsdev/spark", "note": "MIT; Gaussian splatting renderer for Three.js; .SPZ supported."},
 {"author": "B", "claim": "VGGT restricts base checkpoints to NC; VGGT-1B-Commercial excludes only military use", "verdict": "verified", "source": "https://github.com/facebookresearch/vggt", "note": "Commercial checkpoint is gated."},
 {"author": "B", "claim": "MASt3R (CC BY-NC-SA 4.0)", "verdict": "verified", "source": "https://github.com/naver/mast3r", "note": "Non-commercial only."},
 {"author": "B", "claim": "CAMDM splits PyTorch (Apache-2.0) from Unity integration (GPL-3.0)", "verdict": "verified", "source": "https://github.com/AIGAnimation/CAMDM", "note": "Stated in README; no LICENSE file."},
 {"author": "B", "claim": "Audio2Face-3D-SDK (MIT code + NVIDIA Open Model License) allows commercial usage", "verdict": "verified", "source": "https://huggingface.co/nvidia/Audio2Face-3D-v3.0", "note": "SDK MIT; weights NVIDIA Open Model License, commercial use allowed."},
 {"author": "B", "claim": "Hunyuan3D 2.0 is custom-licensed", "verdict": "verified", "source": "https://github.com/Tencent-Hunyuan/Hunyuan3D-2/blob/main/LICENSE", "note": "Community licence; excludes EU, UK, South Korea; >1M MAU clause."},
 {"author": "B", "claim": "current prototype renders ~370k triangles", "verdict": "verified", "source": "../../docs/STATUS.md", "note": "'the overhauled scene (~370k tris)'."},
 {"author": "B", "claim": "structure-locked V2V via Wan2.1 / Cosmos / Kandinsky (evidence: ai-forever/Kandinsky-4)", "verdict": "unverifiable", "source": "https://github.com/ai-forever/Kandinsky-4", "note": "Repo (Apache-2.0) lists T2V Flash and video-to-audio; full T2V/I2V 'Coming Soon'; no V2V model."},
 {"author": "B", "claim": "V2V cannot hallucinate extra limbs or drift characters", "verdict": "unverifiable", "source": "https://github.com/nvidia-cosmos/cosmos-transfer1", "note": "No source gives this guarantee; contradicted by B's own flicker kill test."},
 {"author": "B", "claim": "streaming Russian ASR -> Series-Tuned Director -> instant 3D playback in ~2-3s", "verdict": "unverifiable", "source": "../../docs/STATUS.md", "note": "Director alone measures P50 6.9 s (Opus) and 3.1 s (Haiku)."}
]}
```
