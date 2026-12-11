# S5 — Voice, Lip Sync, SFX, and Music (v3)

**Owner:** Member B (P14 Round 3 revised; addresses **A-14, A-15, A-22, B3-1, B3-2** alongside v2 fixes `A-12, B-1, B-2, B-7, C-15, C-18`).  
**Labels:** **Fact**, **Estimate**, **Opinion**, **Owner constraint**.

---

## 1. Current Baseline & Child-Voice Red Lines
- **Fact (Code Baseline):** Playback uses **MiniMax Speech 2.8 HD** (`Lively_Girl`) via Cloudflare Worker/Durable Object cache (~$0.0001/char non-invoiced repo estimate; `10,000` char runtime allowance = `~$1`; historical total voice budget cap = `$2`, [voice-integration/README.md](../../docs/voice-integration/README.md)). However, [speech.ts](../../src/shared/speech.ts#L48) hardcodes `emotion: 'happy'`, [dialogue.ts](../../src/compiler/dialogue.ts#L48-L65) distributes text-derived visemes uniformly over `(dur - 0.3s)`, and Bear/Wolves use synthesized cues only.
- **Product Rules (Never Waived):** **Never clone actual series child performers** (Alina Kukushkina, Varvara Sarantseva, [RBTH](https://www.rbth.com/lifestyle/332622-who-are-voices-behind-masha-and-the-bear)) or train speech models on episode vocal audio ([PROTOCOL.md](../PROTOCOL.md)). Commissioned adult or designed synthetic RU/EN speech is the baseline candidate, subject to permissions; recruiting any new child performer remains gated on specialized minor-talent contracts, the age/capacity and representative-authority assessment in `S6`, and full `S6` compliance clearance.
- **Fact (Terms):** ElevenLabs Professional Voice Cloning requires speaker biometric verification ([ElevenLabs](https://elevenlabs.io/docs/help-center/product/voices/voice-cloning/can-i-create-a-professional-voice-clone-of-someone-elses-voice)), barring episode audio cloning.

---

## 2. Russian-First Voice Synthesis & Emotion Conditioning Fix (`Fixes A-14, A-22, B3-1`)

| Candidate / Component | Exact Architecture, Checkpoint & Limits | Exact Licence Audit | Role & Boundary |
|---|---|---|---|
| **Qwen3-TTS (`1.7B VoiceDesign`, `CustomVoice`, `Base`)** ([GitHub](https://github.com/QwenLM/Qwen3-TTS), [1.7B Card](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign)) | **Fact (`A-14`/`B3-1`):** `VoiceDesign` exists **only at `1.7B`**. `Base` (`0.6B`/`1.7B`) is a zero-shot cloning/fine-tuning foundation model **with NO `instruct` emotion-control wrapper** (`instruct` prosody prompts belong to `VoiceDesign`/`CustomVoice`). Author `~97 ms` TTFA is not MaBear latency; single-GPU throughput/memory under load is unmeasured. | **Apache-2.0** (code + open weights, RU + EN) | **Emotion-Anchor Fix (`B3-1`):** Do **not** condition `Base` on a single fixed clip. Compare (a) `Base` conditioned on **`5–6` distinct emotion-tagged `1.7B-VoiceDesign` reference anchors** (`happy`, `calling`, `impatient`, `whisper`, `pout`), vs. (b) `CustomVoice` presets, vs. (c) commissioned adult talent. Drop `Base` if emotion separation fails `>= 4/5` (`Spike 1`). **Zero free co-hosted `GigaAM` ASR assumed (`B-2`).** |
| **Commissioned Adult Performer (`B-7`)** | Studio recording of RU expressions (`happy`, `calling`, `impatient`, `whisper`, `pout`, `sleepy`). | Work-for-hire + synthetic-use & adaptation clause (`S2`) | **`$500–$1,500` `[unsourced]` covers initial RU audition + pilot bank ONLY.** Bilingual `EN`, pickups, and perpetual commercial synthetic-adaptation rights require separate quoted lines. |
| **MiniMax Speech 2.8 HD** ([fal API](https://fal.ai/models/fal-ai/minimax/speech-2.8-hd/api)) | Cloud MP3 (`256 kbit/s` -> **`~1.92 MB/min`** audio storage per `speech.ts` & `C-10`). | Commercial API; eligibility & data route require `S2`/`S6` clearance. | Eligible non-Russia baseline control only; re-encode cached finals to tested lower bitrate (`64–96 kbps`) only after listening approval. |
| **GigaAM ASR** ([GitHub](https://github.com/salute-developers/GigaAM)) | Russian Push-to-Talk ASR (`MIT`); accuracy on 5–7 yr disfluent child speech unmeasured (`B3-9`). | **MIT License** | Deferred post-core/consent (`S8`); raw audio deleted immediately post-transcription (`S6`). |
| **Animalese Babble (`Fixes A-22`)** | Optional pre-reader babble mode post-S6 clearance. | `animalese.js` code is **MIT**, while bundled `animalese.wav` carries **CC BY 4.0** ([LICENSE.md](https://raw.githubusercontent.com/Acedio/animalese.js/master/LICENSE.md)). | Record code vs. audio attribution obligations separately, or synthesize independently cleared original babble. |
| **Excluded Models** | `Fish S2-Pro` (Research Licence, [Card](https://huggingface.co/fishaudio/s2-pro/blob/main/LICENSE.md)); `F5-TTS` (`CC-BY-NC` weights); `Piper ru_RU irina` (`63.2 MB`, `Unknown` dataset licence); `Seed-VC` (`GPL-3.0`, archived). | NC weights, unknown dataset provenance, or GPL complexity. | Excluded from simple default dependency chain (`S2`). |
| **Human Bear & Wolves Soundbank** | Custom recorded grunts, sighs, hums, snores, howls. | Original studio recording (`$0` runtime GPU). | Committed Final & Draft vocal layer (`0` TTS cost). |

### Stratified Identity vs. Acting Evaluation Gate (`Fixes A-14, B3-1`, `Answers A GAP #1 / B GAP #1`)
- Evaluate **voice identity consistency** and **emotional acting distinctness** **separately** across `10–30` RU sentences covering **`ё`/stress/OOV words (`C-18`)** in **three explicit styles (`neutral`, `excited_call`, `whisper`)** plus `10` EN regressions on identical text (`native RU panel >= 4.0/5` on **both** identity and acting in **every** style, zero altered words). Failure on any style disqualifies arbitrary expressive synthesis on `Base` and locks either commissioned adult talent or a finite cleared phrase bank.

---

## 3. Lip Sync, Stratified Aligner Interface & Export Screening (`Fixes A-15, B3-2`, `B-1`, `A-12`)
- **Fact (`B-1 BLOCKER` Retained):** Exclude `NVIDIA Audio2Face-3D` (`NVIDIA Open Model License`, [License](https://www.nvidia.com/en-us/agreements/enterprise-software/nvidia-open-model-license/)) from Sber/Russian default paths due to US BIS export-control/sanctions terms and `Audio2Emotion` limits unless trade counsel clears applicability in writing.
- **Concrete Audio-to-Rig Interface (`Fixes A-12`, `S3` Order Lock `B3-7`):**
  1. `AudioManifest` runs **before** `FinalManifest` physics baking (`S3`), locking decoded PCM/MP3 clock durations onto `60 Hz` `CompiledScene` integer ticks (`VisemeTrack[]`: `tick`, `visemeId`: `rest|MBP|FV|AI|E|O|U|wide`, weighted blendshape map onto `generated.ts` / `S4` head targets with zero orphan channels).
  2. **Pinned Russian MFA Aligner + G2P OOV Dict (`Fixes A-15, B3-2`, `Answers A GAP #2 / B GAP #2`):** Pin `MontrealCorpusTools/russian_mfa` (`CC-BY-4.0`, [HF Card](https://huggingface.co/MontrealCorpusTools/russian_mfa), [MFA Docs](https://montreal-forced-aligner.readthedocs.io/en/latest/user_guide/workflows/alignment.html)). Because `russian_mfa` explicitly warns that adult read-corpus training degrades on child/high-pitched expressive acoustics and maps OOVs to `<unk>`, pair MFA with a **Russian G2P OOV lexicon + explicit stress/`ё` markers** covering cartoon interjections (`"ой-ё-ёй"`, `"мяу"`, `"бух"`).
  3. **Stratified `1`-Day Pass Gate (`Never Pooled`):** Evaluate `20` approved synthetic RU lines **stratified by style** (`neutral`, `excited_call`, `whisper`) against manual bilabial closure timestamps: require **`p95` closure error `<= 100 ms`, `< 5%` `<unk>` OOV drops, and zero missed closures in EVERY style**. Failure in any style routes cleanly to the **finite manually phoneme-timed line bank**—never uniform text timing (`dialogue.ts:50`).

---

## 4. SFX, Ambience & Music (Both **DECIDED** in P4)
- **SFX & Ambience — `DECIDED A`:** Baked `FinalManifest` contact ticks + Draft collision cues + human Bear/Wolves reactions ([audioCues.ts](../../src/compiler/audioCues.ts)); `0` seek/speed desyncs. Stock `Demucs` separates only `vocals/drums/bass/other` and grants no audio reuse rights.
- **Music — `DECIDED B`:** Original composed/licensed stems and beat accents ([music.ts](../../src/engine/audio/music.ts)), starting at `~12 dB` ducking under speech (verified by native intelligibility review); zero imitation of series score (`S2`).
