# S5 — Voice, Lip Sync, SFX, and Music

**Owner:** Member B (elected by majority vote in [TALLY.md](../p4/TALLY.md))  
**Scope:** Russian-first (`EN` second) voice generation, strict prohibition on child-actor voice cloning, Draft vs. Final speech latency/licences, waveform lip sync (`BAKE-OFF`), and decided SFX (`A`) & Music (`B`) pipelines.  
**Labels:** **Fact**, **Estimate**, **Opinion**, and **Owner constraint**.

---

## 1. Current Baseline & Child-Voice Red Lines
- **Fact (Current Baseline):** Story playback uses **MiniMax Speech 2.8 HD** (`Lively_Girl`) generated via the Cloudflare Worker/Durable Object cache (~$0.0001/character estimated in [voice-integration/README.md](../../docs/voice-integration/README.md), not invoiced; 66 pre-recorded lines + dynamic generation capped at `$2`). However, [speech.ts](../../src/shared/speech.ts#L48) hardcodes `emotion: 'happy'`, [dialogue.ts](../../src/compiler/dialogue.ts#L48-L65) spreads text-derived visemes uniformly across `(dur - 0.3s)`, and Bear/Wolves currently use synthesized audio only.
- **Fact & Policy (Child Performers & Privacy):** Masha was originally voiced by children (Alina Kukushkina, then Varvara Sarantseva, [RBTH](https://www.rbth.com/lifestyle/332622-who-are-voices-behind-masha-and-the-bear)). Under [PROTOCOL.md](../PROTOCOL.md), **Masha's real child voice actors must never be cloned**, and no episode vocal audio may train voice models. Additionally, Russian **152-FZ Article 11** regulates physiological data **used by the operator to establish an individual's identity** ([ConsultantPlus Art. 11](https://www.consultant.ru/document/cons_doc_LAW_61801/7336c78762a98b5f4f698b8c3800dca1111acc16/)), and public voice-cloning bills/guidance treat recorded speech with strict consent scrutiny ([RTVI](https://rtvi.com/news/v-kabmine-ne-podderzhali-zakonoproekt-o-zashhite-golosa-ot-nejroseti-i-moshennikov/)). Even when interactive ASR audio is not used for biometric identification, MaBear policy requires **guardian authorization**, immediate transcription cleanup (`GigaAM` `MIT`), and **zero retained raw child audio**.
- **Fact (Provider Terms):** ElevenLabs Professional Voice Cloning requires the actual voice owner to record and verify their own voice on their own account ([ElevenLabs Docs](https://elevenlabs.io/docs/help-center/product/voices/voice-cloning/can-i-create-a-professional-voice-clone-of-someone-elses-voice)), blocking third-party show-audio uploads.

---

## 2. Voice Architecture, RU+EN Support & Licence Audit (`BAKE-OFF`)

| Candidate / Role | Languages & Latency | Exact Licence & Restriction | Adoption Status |
|---|---|---|---|
| **Qwen3-TTS** ([GitHub](https://github.com/QwenLM/Qwen3-TTS)) | **RU + EN** (10 langs), ~**97 ms** first-packet TTFA (author spec) | **Apache-2.0** (code + open weights, natural-language voice design) | **Primary Final candidate** + cached Draft bake-off arm |
| **Commissioned Adult Female Performer** (`A` default + talent recording) | **RU primary, EN second**; studio-clean emotion & inflection | Explicit work-for-hire / performer talent contract (`$500–$1,500` est.) | **Parallel Final candidate** (gold human acting or Qwen3-TTS target with consent) |
| **MiniMax Speech 2.8 HD** ([fal API](https://fal.ai/models/fal-ai/minimax/speech-2.8-hd/api)) | **RU + EN**, cloud HTTP latency (~$0.045/min est.) | Commercial API (external US-routed endpoint; verify `emotion` API variants & sanctions eligibility) | **Control baseline** for non-Russia tests & Finals fallback |
| **GigaAM** ([GitHub](https://github.com/salute-developers/GigaAM)) | **Russian** Push-to-Talk ASR | **MIT License** | **Draft voice-input path** (for pre-readers ages 5–7; post-consent gate) |
| **Fish Audio S2-Pro** ([arXiv:2603.08823](https://arxiv.org/abs/2603.08823), [Licence](https://huggingface.co/fishaudio/s2-pro/blob/main/LICENSE.md)) | **2.400% RU WER** vs MiniMax 4.281% & ElevenLabs 3.878% | **Fish Audio Research License** ("No commercial rights granted"; older branch has <$500k cap / app terms) | **Disqualified** for commercial launch without paid deal |
| **F5-TTS / Seed-VC / Piper `ru_RU` `irina`** | RU/EN | `F5` weights **CC-BY-NC** ([GitHub](https://github.com/SWivid/F5-TTS)); `Seed-VC` **GPL-3.0** archived ([LICENSE](https://raw.githubusercontent.com/Plachtaa/seed-vc/main/LICENSE)); `Piper irina` **63.2 MB ONNX** with **"Unknown" dataset licence** ([Model Card](https://huggingface.co/rhasspy/piper-voices/blob/v1.0.0/ru/ru_RU/irina/medium/MODEL_CARD)) | **Excluded** to avoid NC weights, GPL complexity, or unclear dataset provenance |
| **Human Performer Bear & Wolves Soundbank** | Non-verbal grunts, sighs, laughs, howls | Custom studio/talent recording (`0` runtime inference cost) | **Committed Final & Draft path** |

### Two Empirical `voice_tts_cloning` Bake-Offs (Weeks 1–3)
1. **Under-7 Draft UX Test (Intelligible Speech vs. Babble):** Remove hardcoded `emotion: 'happy'` in [speech.ts](../../src/shared/speech.ts#L48). Compare **cached low-cost `Qwen3-TTS` RU speech** vs **Animalese-style character babble + captions** ([animalese.js](https://github.com/Acedio/animalese.js), `MIT`) across 20 parent-child pairs (ages <7). *Pass threshold:* Select the cheaper mode that keeps `>=75%` of under-7 testers watching through episode completion; switch default Draft to intelligible cached RU speech if babble triggers >25–30% early drop-off.
2. **RU-First Acting & Pronunciation Test:** Evaluate `20` Russian lines (impatient shout, whisper, questioning, negation, Russian palatalization/stress) + `10` English regression lines across designed `Qwen3-TTS`, commissioned adult performer, and `MiniMax` baseline before native Russian human reviewers. *Pass threshold:* `>=4.0/5` pronunciation and acting rating with zero dropped/mispronounced words (`>=4/5` required for `Qwen3-TTS` designed voice, else commit to commissioned adult performer).

---

## 3. Lip Sync & Facial Alignment (`BAKE-OFF`)
- **Fact (Current Defect):** `visemesFor` in [dialogue.ts](../../src/compiler/dialogue.ts#L48-L65) assigns visemes evenly across the string length rather than matching actual MP3 phoneme timestamps, causing audible bilabials (`/п/`, `/б/`, `/м/`, `p`, `b`, `m`) and pauses to desync visually.
- **Step 1 (Immediate Baseline Fix):** Replace uniform text spread with **actual generated-audio phoneme alignment** (forced aligner / TTS timestamp extraction outputting bilabial closures and vowel sustains), evaluated on the updated Masha face rig (`S4`). *Baseline target:* `<=100 ms` p95 audible-closure timing error and `>=4.0/5` native RU review.
- **Step 2 (`lip_sync` Gated Upgrade):** Evaluate **NVIDIA `Audio2Face-3D` v3.0** (`MIT` SDK + **NVIDIA Open Model License**, permitting commercial use: [SDK](https://github.com/NVIDIA/Audio2Face-3D-SDK), [Model Card](https://huggingface.co/nvidia/Audio2Face-3D-v3.0)) strictly **server-side / offline during Premiere Final generation** (it is a C++/CUDA pipeline, not a lightweight browser WebAssembly dependency). *Promotion gate:* Adopt `Audio2Face-3D` into Premiere Finals **only** if blind RU/EN review on matched clips scores `>= +0.5/5` above timed phoneme visemes; otherwise keep aligned phoneme visemes alone.

---

## 4. SFX, Ambience & Music (Both **DECIDED** in P4)
1. **SFX & Ambience — `DECIDED (Option A)`:**
   - Trigger footstep, door, teacup, samovar, and prop foley directly from **Rapier contact impulses and animation contact frames** ([audioCues.ts](../../src/compiler/audioCues.ts)) paired with original/licensed cartoon foley and Bear's recorded vocal bank.
   - **Prohibited:** Shipping `Demucs`-extracted episode stems ([Demucs](https://github.com/facebookresearch/demucs) separates `vocals/drums/bass/other` rather than SFX, and episode recordings belong to the show's rights holders). Optional video-to-audio (`HunyuanVideo-Foley`, [arXiv:2508.16930](https://arxiv.org/html/2508.16930v1)) may only run experimentally on the optional `Magic` layer (`S3`).
   - *Engineering acceptance check:* `0%` contact-frame desynchronization or duplicated impact cues across seek and playback speed changes in 10 physical scenes.
2. **Music — `DECIDED (Option B)`:**
   - Compose/license **original mood stems** (sneaky pizzicato-style, playful folk, slapstick comedy) **paired with BeatScript-triggered comedic stings**, automatically **ducked `>=-12 dB` under RU/EN speech** ([music.ts](../../src/engine/audio/music.ts)). Adaptively steered streaming (`Lyria RealTime`, [Magenta](https://magenta.tensorflow.org/lyria-realtime)) remains a post-90-day experiment.
   - **Prohibited:** Extracting, sampling, or melodically imitating *Masha and the Bear* series themes, which carry independent composer/score copyrights (`S2`).
