# S5 — Voice, Lip Sync, SFX, and Music

**Owner:** Member B (P9 revised; addresses red-team findings **A-12, B-1, B-2, B-7** and completes **A GAP #1 / B GAP #2**).  
**Labels:** **Fact**, **Estimate**, **Opinion**, **Owner constraint**.

---

## 1. Current Baseline & Child-Voice Red Lines
- **Fact (Code Baseline):** Playback uses **MiniMax Speech 2.8 HD** (`Lively_Girl`) via Cloudflare Worker/Durable Object cache (~$0.0001/char non-invoiced repo estimate; `10,000` char runtime allowance = `~$1`; historical total voice budget cap = `$2`, [voice-integration/README.md](../../docs/voice-integration/README.md)). However, [speech.ts](../../src/shared/speech.ts#L48) hardcodes `emotion: 'happy'`, [dialogue.ts](../../src/compiler/dialogue.ts#L48-L65) distributes text-derived visemes uniformly over `(dur - 0.3s)`, and Bear/Wolves use synthesized cues only.
- **Product Rules (Never Waived):** **Never clone actual series child performers** (Alina Kukushkina, Varvara Sarantseva, [RBTH](https://www.rbth.com/lifestyle/332622-who-are-voices-behind-masha-and-the-bear)) or train speech models on episode vocal audio ([PROTOCOL.md](../PROTOCOL.md)). Commissioned adult or designed synthetic RU/EN speech is the clean baseline; recruiting any new child performer remains gated on specialized minor-talent contracts, verifiable guardian consent under **152-FZ Art. 9**, and full `S6` compliance clearance.
- **Fact (Terms):** ElevenLabs Professional Voice Cloning requires speaker-owned biometric voice verification ([ElevenLabs](https://elevenlabs.io/docs/help-center/product/voices/voice-cloning/can-i-create-a-professional-voice-clone-of-someone-elses-voice)), barring episode audio cloning.

---

## 2. Russian-First Voice Synthesis & Licence Controls (`Fixes B-2, B-7`)

| Candidate / Component | Exact Checkpoint, VRAM & Spec | Exact Licence & Restriction Audit | Role & Boundary |
|---|---|---|---|
| **Qwen3-TTS (`1.7B VoiceDesign` vs `0.6B`)** ([GitHub](https://github.com/QwenLM/Qwen3-TTS), [1.7B Card](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign)) | **Fact:** Natural-language `VoiceDesign` exists **only at `1.7B` params** (~`4.54 GB` weights, `8–12+ GB` VRAM under load; `0.6B` covers `Base`/`CustomVoice` only). Author-claimed `~97 ms` TTFA is not measured MaBear latency. | **Apache-2.0** (code + open weights, RU + EN) | Primary self-hosted RU/EN Final candidate + cached Draft candidate. **S7/S8 Gate (`B-2`):** Measure single-L4 throughput at concurrency; **do NOT assume free co-hosted `GigaAM` ASR on the same GPU** without verified VRAM/latency headroom. |
| **Commissioned Adult Performer (`Fixes B-7`)** | Studio recording of RU expressions (`happy`, `calling`, `impatient`, `whisper`, `pout`, `sleepy`). | Work-for-hire + synthetic-use & adaptation clause (`S2`) | **`$500–$1,500` `[unsourced]` covers initial RU audition + pilot line bank ONLY.** Bilingual `EN` sessions, Phase 3–4 pickups, and perpetual commercial synthetic-adaptation rights require separate budgeted line items. |
| **MiniMax Speech 2.8 HD** ([fal API](https://fal.ai/models/fal-ai/minimax/speech-2.8-hd/api)) | Cloud HTTP MP3 (`256 kbit/s` -> **`~1.9 MB/min`** audio storage per `speech.ts` & `C-10`). | Commercial API; US/global routing conflicts with RU localization (`S6`) and requires sanctions check (`S2`). | Eligible non-Russia baseline control only; re-encode cached stored finals to speech bitrate (`64–96 kbps`) to curb R2/storage growth. |
| **GigaAM ASR** ([GitHub](https://github.com/salute-developers/GigaAM)) | Russian Push-to-Talk speech recognition for pre-readers. | **MIT License** | Consent-gated PTT input post-core milestones (`S8`); raw audio deleted post-transcription (`S6`). |
| **Disqualified / Deferred Audio Models** | `Fish Audio S2-Pro` (`Fish Audio Research License`, no commercial rights, [Card](https://huggingface.co/fishaudio/s2-pro/blob/main/LICENSE.md)); `F5-TTS` (`CC-BY-NC` official weights, [Repo](https://github.com/SWivid/F5-TTS)); `Piper ru_RU irina` (`63.2 MB`, Dataset License: `Unknown`, [Card](https://huggingface.co/rhasspy/piper-voices/blob/v1.0.0/ru/ru_RU/irina/medium/MODEL_CARD)); `Seed-VC` (`GPL-3.0`, archived, [LICENSE](https://raw.githubusercontent.com/Plachtaa/seed-vc/main/LICENSE)). | NC weights, `Unknown` training provenance, or GPL complexity. | Excluded from simple default dependency chain (`S2`). |
| **Human Bear & Wolves Soundbank** | Custom recorded grunts, sighs, hums, snores, howls. | Original studio recording (`$0` runtime GPU). | Committed Final & Draft vocal layer (`0` TTS cost). |

### Voice Screening Gates
1. **Native RU Pronunciation & Acting Gate:** Blind native-RU panel scores `20` Russian lines (calling, whisper, negation, palatalization/stress) + `10` English lines. Pass: **`>= 4.0/5` pronunciation & acting, `0` dropped/mispronounced words** (`Qwen3-TTS 1.7B VoiceDesign` must hit `>= 4/5` under measured L4 capacity, else commit to commissioned adult performer).
2. **Draft Voice vs. Babble UX Gate (Post-Guardian Approval):** Test `20` parent-child pairs (<7s) comparing **cached `Qwen3-TTS` RU speech** vs. **character babble ([animalese.js](https://github.com/Acedio/animalese.js) MIT) + captions**; select the cheaper option sustaining `>= 75%` scene completion.

---

## 3. Lip Sync, Aligner Interface & Export-Control Screening (`Fixes A-12, B-1`)
- **Fact (`B-1 BLOCKER` on `Audio2Face-3D`):** NVIDIA `Audio2Face-3D-v3.0` weights carry the **NVIDIA Open Model License** ([HF Card](https://huggingface.co/nvidia/Audio2Face-3D-v3.0), [License](https://www.nvidia.com/en-us/agreements/enterprise-software/nvidia-open-model-license/)), which mandates full compliance with **US BIS export controls and economic sanctions** (blocking restricted entities such as OFAC SDN-listed Sberbank unless cleared by trade counsel), while `Audio2Emotion` restricts usage solely inside Audio2Face. **Decision:** Exclude `Audio2Face-3D` from any Sber/Russian default pipeline unless trade/sanctions counsel clears export applicability in writing; rely on clean **actual-audio phoneme alignment** instead.
- **Concrete Audio-to-Rig Adapter Contract (`Fixes A-12`, `Completes A GAP #1`):**
  1. **Canonical Clock & Artifact (`AudioManifest -> CompiledScene`):** Lock audio sample clock (`44.1 kHz` PCM/decoded MP3 buffer duration) to BeatScript integer ticks (`60 Hz`), emitting a typed `VisemeTrack[]` (`tick`, `visemeId`: `rest|MBP|FV|AI|E|O|U|wide`, `weight 0..1`).
  2. **Blendshape Channel Map:** Map `VisemeTrack` one-to-one onto Masha's artist rig blendshapes (`S4`, fallback to existing `masha-v3` mouth targets in [generated.ts](../../src/engine/characters/generated.ts)) with zero unmapped channel IDs.
  3. **One-Day Lawful Aligner Spike (`S8` Phase 2):** Benchmark one commercial-clean aligner (e.g., MFA-Russian-free forced phoneme extraction or lightweight acoustic bilabial/energy detector) on `20` Russian lines against manual bilabial closure timestamps: require **`0` altered words, `0` invalid rig channels, and `p95` closure error `<= 100 ms`** (`>= 4.0/5` native sync). **Clean Fallback:** If automated RU aligner setup exceeds 1 engineering day or misses `<= 100 ms`, serve a **manually phoneme-timed cleared line bank** for core phrases—**never** revert to uniform text spreading in [dialogue.ts](../../src/compiler/dialogue.ts#L50).

---

## 4. SFX, Ambience & Music (Both **DECIDED** in P4)
- **SFX & Ambience — `DECIDED A`:** Trigger footsteps, door thuds, table props, and Bear/Wolves non-verbal vocal cues directly from baked `FinalManifest` contact ticks and Draft Rapier collisions ([audioCues.ts](../../src/compiler/audioCues.ts)). Require `0` desynchronized or duplicated cues across pause, seek, and speed-change tests. Stock [Demucs](https://github.com/facebookresearch/demucs) splits `vocals/drums/bass/other` only and cannot lawfully isolate episode SFX.
- **Music — `DECIDED B`:** Original composed/licensed mood stems and beat-triggered comedic accents ([music.ts](../../src/engine/audio/music.ts)), starting around **`12 dB` music-bus attenuation** under speech (verified and adjusted by native intelligibility tests). Never extract, sample, or imitate *Masha and the Bear* series score themes (`S2`).
