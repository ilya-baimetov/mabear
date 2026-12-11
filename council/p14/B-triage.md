# P14 Round-3 Finding Triage — Member B

**Scope:** Member B owns **S3, S4, S5, and S8** ([owners.txt](../tools/owners.txt)). Checked `council/C-RESTART*`: none present. Triages **every** Round-3 finding from [A-redteam.md](../p13/A-redteam.md), [B-redteam.md](../p13/B-redteam.md), and [C-redteam.md](../p13/C-redteam.md) touching `S3, S4, S5, S8`, plus routing notes for `S1, S2, S6, S7, S9, S10, S11`.

---

## 1. Triage of Findings Touching `S3, S4, S5, S8`

| Finding ID | Section(s) | Author & Severity | Verdict | Where Fixed & Rationale |
|---|---|---|---|---|
| **A-14** | `S5` | A (`MAJOR`) | **ACCEPT** | [S5-B.md](S5-B.md) §2 stops presuming natural-language `instruct` on `Qwen3-TTS-Base`, decoupling voice identity from emotional acting across `CustomVoice`, multi-emotion reference anchors, and adult performer banks (`Spike B-1`/`A-1`). |
| **A-15** | `S5` | A (`MAJOR`) | **ACCEPT** | [S5-B.md](S5-B.md) §3 requires stratified evaluation across neutral, excited calls, and whispers (`<= 100 ms` p95 & missing-event count **per speech style**, never pooled), plus G2P OOV/stress coverage and manual phrase-bank fallback. |
| **A-16** | `S4` | A (`MINOR`) | **ACCEPT** | [S4-B.md](S4-B.md) §2 corrects `WHAM` wording: code is `MIT` ([LICENSE](https://raw.githubusercontent.com/yohanshin/WHAM/main/LICENSE)) while weights/dependencies require separate review, and `SMPL` ([Terms](https://smpl.is.tue.mpg.de/modellicense.html)) offers a paid commercial licensing path rather than zero commercial options; keeps `WHAM` excluded by default pending full-chain clearance. |
| **A-17** | `S3` | A (`MAJOR`) | **ACCEPT** | [S3-B.md](S3-B.md) §3 removes the unsupported *"single 80GB A800 heavy CPU offload"* claim, cites only tested `Wan2.2-Animate-2-14B` `8× A800` (`720p`) / `2× A800` (`480p`) configs ([HF Card](https://huggingface.co/Wan-AI/Wan2.2-Animate-2-14B)) and matching Animate-2 paper (`arXiv:2608.06009`), and refuses Lite assumptions. |
| **A-22** | `S5` | A (`MINOR`) | **ACCEPT** | [S5-B.md](S5-B.md) §2 separates `animalese.js` `MIT` code licence from its **CC BY 4.0** `animalese.wav` asset ([LICENSE.md](https://raw.githubusercontent.com/Acedio/animalese.js/master/LICENSE.md)), requiring attribution or original babble synthesis if tested. |
| **B3-1** | `S5` | B (`BLOCKER`) | **ACCEPT** | [S5-B.md](S5-B.md) §2 resolves `C-15` Base flatness risk: `Qwen3-TTS-Base` has no `instruct` wrapper; requires multi-emotion `VoiceDesign` anchors (`happy`, `calling`, `impatient`, `whisper`, `pout`), `CustomVoice`, or adult talent (`>= 4.0/5` on BOTH identity consistency AND emotion separation). |
| **B3-2** | `S5` | B (`MAJOR`) | **ACCEPT** | [S5-B.md](S5-B.md) §3 adds G2P pronunciation expansion for Russian kid interjections (`"ой-ё-ёй"`), explicit `ё`/stress dictionaries, and `< 5%` `<unk>` drop ceiling before manual fallback. |
| **B3-3** | `S3` | B (`BLOCKER`) | **ACCEPT** | [S3-B.md](S3-B.md) §3 disqualifies single-subject human-centric `Wan2.2-Animate-2-14B` from multi-character (`Masha + Bear`) restyle (`C-17`); optional post-core neural tests require either `SAM 2` per-actor isolation or a verified multi-subject conditioning pipeline. |
| **B3-4** | `S4` | B (`MAJOR`) | **ACCEPT** | [S4-B.md](S4-B.md) §2 explicitly specifies **Apache-2.0 `SAM 2`** (`facebookresearch/sam2`) + `TransNetV2` cut boundaries to replace omitted `BRIA RMBG-1.4` masking inside `MoCapAnything V2` spikes. |
| **B3-5** | `S4` | B (`MAJOR`) | **ACCEPT** | [S4-B.md](S4-B.md) §3 enforces cut-windowed **`>= 4 fps`** + contact-keyframe sampling for `Qwen3-VL-8B` beat annotation instead of default ~1–2 fps subsampling. |
| **B3-7** | `S3` | B (`MAJOR`) | **ACCEPT** | [S3-B.md](S3-B.md) §2 fixes synthesis/bake ordering: **all `AudioManifest` generation and viseme alignment execute strictly BEFORE deterministic `FinalPhysicsBake -> FinalManifest`**, eliminating longer-speech physics desyncs. |
| **C-19** | `S3` | C (`MAJOR`) | **ACCEPT** | [S3-B.md](S3-B.md) §2 keeps `BeatScript` (`src/shared/schema.ts`, frozen post-M1 additive rule in `CLAUDE.md`) strictly in **seconds**, restricting integer `60 Hz` ticks (`startTick`, `durationTicks`) to NEW additive downstream artifacts (`CompiledScene`, `FinalManifest`). |
| **C-20** | `S3` & `S8` | C (`MAJOR`) | **ACCEPT** | [S3-B.md](S3-B.md) §3 and [S8-B.md](S8-B.md) §§1, 3 elevate Day-1 **Region Selection**: Option R (RU domestic pilot adds a scoped `40–80h` [unsourced] domestic backend skeleton WBS package + C's Spike 4, deferring secondary breadth/polish) vs. Option E (non-personal adult Cloudflare prototype first, deferring RU backend to child pilot). |
| **C-22** | `S3` | C (`MAJOR`) | **ACCEPT** | [S3-B.md](S3-B.md) §2 assigns baking to the **client** (preserving the Worker no-Three.js/React boundary in `CLAUDE.md`) and requires a **server-side render-free kinematic/event validator** (`FinalManifest` vs `BeatScript` speed/prop/hash checks) before parent approval/publication. |
| **C-23** | `S3` | C (`MAJOR`) | **ACCEPT** | [S3-B.md](S3-B.md) §2 adds cross-version replay policy: host a bounded window of immutable runtime bundles (`vN`, `vN-1`) side-by-side plus automated event-sequence diff re-bake on upgrade, falling back to stored audio + rendered video if the diff fails. |
| **C-24** | `S8` | C (`MAJOR`) | **ACCEPT** | [S8-B.md](S8-B.md) §1 adjusts for Russian Labour Code Art. 112 holidays (Jan 1–8, Feb 23, Mar 8): contracts the technical artist during **Days 1–14** on an **IP-neutral test head**, moves the Face/Director gate from `Jan 12` to **`Jan 22` (`Day 40`)** (`Jan 12` stays Phase-1/contract checkpoint), and aligns Phase 3 (`Jan 23–Feb 20`) & Phase 4 (`Feb 21–Mar 13`). |
| **C-25** | `S8` & `S4` | C (`MAJOR`) | **ACCEPT** | [S4-B.md](S4-B.md) §1 and [S8-B.md](S8-B.md) §1 decouple Face & Director evaluation cleanly by running the `20`-scene blind Face Gate strictly on **fixed pre-scripted scenes**, eliminating circular director dependency. |

---

## 2. Whole-Report / Other-Section Dependencies Routed to `A` and `C`
- **`A` (`S1, S6, S9, S10`):** `A-18, A-19, A-20, B3-6, B3-8, B3-9, C-21`. (`S8-B.md` integrates `A-18`, `A-20`, `B3-6`, and `C-21` spikes into Phase 1/2 discovery boxes and mirrors `B3-8` statistical-power note `>= 15/20` pending S9 triage.)
- **`C` (`S2, S7, S11`):** `A-21, C-26, C-27, C-28, C-29, C-30` (plus `C-20` S11 decision linkage). (`S8-B.md` explicitly puts `C-26` component token split, `C-28` Day-14 domestic backend quote, `C-29` pre-Day-14 workshop guard, and `C-30` Day-1 region decision into Phase 1.)
