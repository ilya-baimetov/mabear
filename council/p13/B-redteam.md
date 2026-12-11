# P13 Red Team (Round 3 — Rotated ML, Data & Generation Quality Lens) — Member B

**Rotated Lens ([PROTOCOL-AMENDMENT-1.md](../PROTOCOL-AMENDMENT-1.md) §8):** **ML, data, and generation quality (technical first)** auditing [FINAL2/ROADMAP-REPORT.md](../FINAL2/ROADMAP-REPORT.md) v2 and [FINAL2/SRI-BRIEF.md](../FINAL2/SRI-BRIEF.md), paired with a **December 2027 pre-mortem** covering rights and kids' safety. Checked `council/C-RESTART*`: none present. Labels: **fact**, **estimate**, **opinion**.

---

## 1. December 2027 Pre-Mortem: Why MaBear Failed (Opinion)
1. **Single-Reference Voice Flattened Masha's Acting (`S5`, `B3-1`):** `C-15` locked `Qwen3-TTS 1.7B-Base` onto a single fixed synthetic reference clip from `VoiceDesign`; because `Base` lacks natural-language emotion instruction wrappers, Masha spoke screams, whispers, and pouts in one flat cadence, missing `>= 4/5` native RU expressivity and forcing unbudgeted adult-actor buyouts.
2. **4k Prompt Compaction Broke the 1.8B Director (`S6`/`S7`, `B3-6`):** Shrinking a `~19.6k`-token canon prompt to `<= 4k` tokens stripped negative/canon rules on a `1.8B`-active MoE (`GigaChat3-10B`), causing logic regressions and forcing fallback to `37B` (`$1.06/100 min`), blowing up `$2–5/mo` unit economics.
3. **Speech-First vs. Physics-Bake Reversal (`S3`, `B3-7`):** Baking Rapier collisions at Draft durations before running slower Final TTS broke door/table sync when Final dialogue expanded (`S3` §2 retiming bug).
4. **Two-Character Neural Restyle Artifacts (`S3`, `B3-3`):** Testing single-subject human-centric `Wan2.2-Animate-2-14B` on two-character chibi+Bear clips triggered anatomy bleed and exceeded hardware ceilings (`2×–8× A800`).
5. **Rights & Child-Safety Lockout (`S2`/`S6`):** Ilya's Animaccord contract barred external Sber demos at Day 14, or rushed pre-reader voice tests bypassed `152-FZ` Art. 9/11/22 consent and Roskomnadzor notification gates.

---

## 2. Mandatory ML / Data / Model Verification Log (Never `"Not found"`)
Re-opened sources across v2 sections naming tools, data, and benchmarks on `2026-12-11`:
- **S1 / S6 / S7 Director & Data:** `docs/kitchen-bench/director/summary.json` (`19,576`-token prefix + `784–815` input + `528–938` output); `Cloud.ru` `GigaChat3-10B-A1.8B` (`12.20 RUB/M`) vs `GigaChat4 37B` (`45.01 / 185.06 RUB/M`); `Qwen3-VL-8B-Instruct` (`Apache-2.0`); `TransNetV2` (`MIT`). **ML Gaps (`B3-5`, `B3-6`, `B3-9`):** Coarsely subsampled video frames miss slapstick timing; `<= 4k` compaction degrades canon adherence on small MoEs; `GigaAM` has unmeasured child-speech ASR accuracy.
- **S3 Rendering & Replay:** `Wan2.2-Animate-2-14B` (`Apache-2.0`, `8×` or `2× A800 80GB`); `FinalManifest` `<= 1 cm` / `<= 1` frame targets (`kinematics.ts`, `audioCues.ts`). **ML/Data Gaps (`B3-3`, `B3-7`):** Single-subject `Wan-Animate-2` architecture mismatch on 2-actor cartoon scenes; Draft-baked physics collides with lengthened Final speech.
- **S4 Characters & Motion:** `MoCapAnything V2` (`MIT` code/weights, `BRIA RMBG-1.4` & `Truebones` excluded); `GVHMR`/`WHAM`/`SMPL` barred commercially; foot-slip `< 5%` defined. **Data Gap (`B3-4`):** No open replacement specified for `BRIA RMBG-1.4` foreground masking (`Apache SAM 2` needed) or cut-boundary camera jumps.
- **S5 Voice & Lip-Sync:** `Qwen3-TTS` (`Apache-2.0`, `VoiceDesign` `1.7B`-only vs `Base` `0.6B/1.7B`); `MontrealCorpusTools/russian_mfa` (`CC-BY-4.0`); `speech.ts` `256 kbit/s` (`1.92 MB/min`). **ML Gaps (`B3-1`, `B3-2`):** `Base` zero-shot cloning strips natural-language emotion control; neutral `russian_mfa` degrades on emotional cartoon shouts and Russian OOV exclamations (`"ой-ё-ёй"`).
- **S9 Statistics:** `20 scenes × 3 raters`, `>= 14/20` (`70%`) preference gate, `50`-prompt breadth, `20` RU lines. **Statistical Gap (`B3-8`):** `14/20` fails `p < 0.05` two-sided (`p = 0.058` one-sided under `0.5` null) and conflates adult visual approval with child UX.

---

## 3. Findings (9 Total; 8 Technical; 5 Against B's Own Sections `S3, S4, S5, S8`)

1. **`B3-1` [`BLOCKER`, `S5` — B's own section, Technical]:** `C-15` in v2 `S5`/`P12` switches Masha to *"design once with VoiceDesign -> fixed synthetic reference into Qwen3-TTS-Base"*. However, `Qwen3-TTS-Base` is a raw voice-cloning/fine-tuning base checkpoint **without natural-language emotion/style instruction wrappers** (`instruct=` prosody steering lives in `VoiceDesign`/`CustomVoice`). Conditioning `Base` on one fixed neutral clip risks collapsing shouts, whispers, and pouts back into monotonous prosody (repeating the `speech.ts:48` single-emotion defect).
2. **`B3-2` [`MAJOR`, `S5` — B's own section, Technical]:** `S5` relies on `MontrealCorpusTools/russian_mfa` (`CC-BY-4.0`) for `p95 <= 100 ms` RU mouth closures. Standard `russian_mfa` acoustic models are trained on neutral read corpora and skip dictionary OOVs (`<unk>`): on extreme cartoon F0 swings, shouting/crying, unstressed vowel reduction without `ё`/stress tags, and kid interjections (`"ой-ё-ёй"`, `"мяу"`), alignment boundaries widen and `<unk>` tokens collapse adjacent phonemes unless G2P + domain adaptation (`mfa adapt`) or manual closure banks cover expressive lines.
3. **`B3-3` [`BLOCKER`, `S3` — B's own section, Technical]:** `C-17` & `S3` screen `Wan-AI/Wan2.2-Animate-2-14B` on **multi-character (`>= 10s`)** scenes. Official `Wan2.2-Animate-2` documentation assumes a **single humanoid subject** in reference/driving frames; multi-character cartoon frames combining chibi Masha and a 300 kg Bear either latch onto one figure or suffer severe non-human skeletal/silhouette distortion. Keeping `Wan2.2-Animate-2` as the multi-character neural restyle candidate contradicts its single-person architecture.
4. **`B3-4` [`MAJOR`, `S4` — B's own section, Technical]:** `S4` keeps `MoCapAnything V2` (`MIT`) while excluding non-commercial `BRIA RMBG-1.4` and `Truebones`, yet specifies **no commercial-clean replacement mask extractor** or camera-cut stabilizer. Running `MoCapAnything` on multi-angle cartoon shots without `Apache-2.0 SAM 2` character isolation and shot-cut segmentation corrupts root trajectories whenever Masha/Bear occlude each other.
5. **`B3-5` [`MAJOR`, `S4` — B's own section, Technical]:** `S4` feeds `TransNetV2` shots to `Qwen3-VL-8B-Instruct` without locking frame sampling cadence. Default sparse VLM video sampling (`~1–2 fps`) blurs short cartoon anticipation (`0.15–0.3s`), deadpan reaction beats (`~1.0s`), and exact prop-contact frames, driving automated BeatScript timing error rates up.
6. **`B3-6` [`BLOCKER`, `S6`/`S7`, Technical]:** Compressing the `~19,576`-token director prompt by **`~80%` (`<= 4,000` total input tokens)** on a `1.8B`-active MoE (`GigaChat3-10B-A1.8B`) is treated as cost rescue before testing whether compact prompts keep **both `>= 90%` intent AND `0` canonical rule regression (`rule_hits`)** on complex Russian multi-clause negations. If compaction drops safety/canon compliance or causes multi-turn repairs, effective token cost spikes back above `$0.55/mo`.
7. **`B3-7` [`MAJOR`, `S3` — B's own section, Technical]:** `S3` §2 allows Draft physics simulation first and then handles *"longer Final speech"* by extending beats inside baked `FinalManifest`. If `FinalManifest` bakes Rapier physics transforms at Draft duration *before* Final TTS audio arrives, extending a dialogue track misaligns ongoing physics trajectories (`door`, `ball`, `bench` impacts) unless `AudioManifest` synthesis and alignment **strictly precede** deterministic physics baking (`AudioManifest -> FinalPhysicsBake -> FinalManifest`).
8. **`B3-8` [`MAJOR`, `S9`, Statistical/Eval]:** `S9` (`A-8`) treats `>= 14/20` (`70%`) adult paired preference as the face/final progression threshold. Under a fair `0.5` coin-flip null with `N = 20`, `>= 14/20` yields exact one-sided binomial `p = 0.058` (fails `p < 0.05`; requires **`>= 15/20` (`75%`, `p = 0.021`)** or `N = 25` scenes). Moreover, adult aesthetic scores on `1` house scene do not calibrate 5–7-year-old comprehension (`S9` should distinguish adult likeness screening from child UX comprehension).
9. **`B3-9` [`MINOR`, `S6`/`S5`, Technical]:** `GigaAM` (`MIT`) accuracy benchmarks reflect adult Russian speech; young children (ages 5–7) exhibit disfluencies, lisping, and playful filler words that increase ASR WER. PTT voice input must test child-like phoneme perturbations during `S8` Phase 3 before assuming `<= 1` repair latency.

---

## 4. Five `<= 1`-Working-Day Technical Spikes (Fixed Pass/Fail Gates)
1. **`Qwen3-TTS` Multi-Emotion Anchor Spike (`<= 1d`):** Test `1.7B-Base` conditioned on **`5` emotion-tagged `1.7B-VoiceDesign` reference anchors** (`happy`, `calling`, `impatient`, `whisper`, `pout`) vs single-reference `Base` and `VoiceDesign` direct on `30` RU lines (with `ё`/stress/interjections). **Pass:** Native RU raters score speaker identity consistency `>= 4.0/5` AND emotion distinctness `>= 4.0/5` across emotions; failure drops `Base` in favor of adult performer (`$500–$1.5k` + buyout) or multi-clip `VoiceDesign` caching.
2. **`russian_mfa` Expressive & OOV Spike (`<= 1d`):** Run pinned `russian_mfa` (`CC-BY-4.0`) + Russian G2P pronunciation expansion on `20` shouted/whispered/OOV cartoon lines vs manual closure ground truth. **Pass:** `< 5%` `<unk>` token drops and `p95` bilabial error `<= 100 ms`; failure triggers immediate fallback to the manually phoneme-timed line bank (`S5`).
3. **`Qwen3-VL` Cut-Windowed Annotation & `SAM 2` Mask Spike (`<= 1d`):** Feed `TransNetV2` cut windows sampled at `>= 4 fps` (keyframes around cuts/contacts) into `Qwen3-VL-8B`, and swap `BRIA RMBG` with `Apache SAM 2` before `MoCapAnything V2` on `5` multi-cut shots. **Pass:** `< 50%` BeatScript timing rewrites & `>= 25%` motion cleanup savings; failure drops extraction cleanly to human authoring.
4. **`<= 4k` Compact Director `rule_hits` vs. Cost Spike (`<= 1d`):** Test compacted `<= 4,000`-token RU BeatScript prompt against `~20k` full baseline on `30` unseen RU prompts (including canon/negation traps) via `GigaChat3-10B` & `Lightning`. **Pass:** `>= 27/30` (`90%`) intent preserved, `100%` valid JSON (max 1 repair), and `0` regression in canon `rule_hits` vs full baseline; failure requires `37B`/larger model repricing + tighter daily caps.
5. **`AudioManifest`-First Physics-Bake Ordering Spike (`<= 1d`):** Recompile `5` multi-actor physics scenes where Final TTS is `1.5×` Draft length using strict **`AudioManifest -> Rapier FinalBake -> FinalManifest`**. **Pass:** `<= 1 cm` spatial drift and `<= 1` frame A/V/collision error across `10` seeks without dropped actions or overlapping desyncs.

---

## 5. Ten Hardest Technical Questions Ilya Is Likely To Ask

| # | Question | Status | Section / Note |
|---|---|---|---|
| 1 | If `Qwen3-TTS-Base` strips natural-language emotion control from `VoiceDesign`, doesn't single-clip cloning make Masha monotone again? | **`GAP`** | `S5` (`B3-1`): requires multi-emotion reference anchors or adult talent. |
| 2 | Does `russian_mfa` actually hold `<= 100 ms` lip-sync on screamed Russian cartoon OOVs (`"ой-ё-ёй"`) without domain adaptation? | **`GAP`** | `S5` (`B3-2`): G2P/OOV & pitch-swing test missing. |
| 3 | Can single-subject `Wan2.2-Animate-2-14B` animate two cartoon characters (Masha + Bear) in one shot without anatomy bleed? | **`GAP`** | `S3` (`B3-3`): single-person pipeline mismatch vs `C-17` 2-char gate. |
| 4 | When Final speech runs longer than Draft, how do we keep baked physics impacts (`door`/`ball`) synced to the new audio length? | **`GAP`** | `S3` (`B3-7`): must run `AudioManifest` *before* deterministic physics bake. |
| 5 | Does shrinking the director prompt from `20k` to `<= 4k` tokens silently break Russian negations or canon safety rules on a `1.8B` MoE? | **`GAP`** | `S6`/`S7` (`B3-6`): `rule_hits` under compaction unmeasured. |
| 6 | If we drop `BRIA RMBG` from `MoCapAnything`, what clean commercial tool isolates Masha from Bear in cluttered frames? | **`GAP`** | `S4` (`B3-4`): `Apache-2.0 SAM 2` replacement missing from v2 table. |
| 7 | Is `14/20` (`70%`) paired scenes even statistically significant (`p < 0.05`) vs random chance? | **`GAP`** | `S9` (`B3-8`): exact binomial `p = 0.058` (`>= 15/20` hits `p = 0.021`). |
| 8 | Why not train a LoRA on `Opus`, `GPT`, or `Gemini` labels or series episodes to fix quality fast? | **`ANSWERED`** | `S2`/`S4`/`S6`: prohibited by vendor ToS (`D.4`/Gemini), owner mandate, and contested 2026 IP litigation. |
| 9 | How are Draft vs. Premiere vs. Replay artifacts versioned so edits don't scramble approved audio? | **`ANSWERED`** | `S3` §2 (`IntentPlan -> BeatScript -> CompiledScene -> AudioManifest -> FinalManifest`). |
| 10 | If `10B` compact direction fails and `37B` breaks `$0.55/mo`, what prevents runaway subscription losses? | **`ANSWERED`** | `S7` §4 (`allowances` formula capping new daily Draft minutes; unlimited replays). |

```json
{
  "findings": [
    {
      "id": "B3-1",
      "section": "S5",
      "component": "Qwen3-TTS VoiceDesign-to-Base emotion control",
      "severity": "BLOCKER",
      "quote": "C-15 | MAJOR | ACCEPT | S5 fixed synthetic reference plus documented Base conditioning",
      "problem": "Qwen3-TTS-Base is a raw cloning/fine-tuning model lacking natural-language emotion instruction control (instruct prompting lives in VoiceDesign/CustomVoice). Conditioning Base on one fixed synthetic clip risks monotone speech across emotions (repeating speech.ts:48).",
      "evidence": [
        "https://github.com/QwenLM/Qwen3-TTS",
        "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign"
      ],
      "fix": "Condition Base using a pinned multi-emotion bank of 5-6 VoiceDesign reference anchors (one 3-10s clip per emotion tag: happy, calling, impatient, whisper, pout), or revert to adult performer / CustomVoice if Base prosody transfer fails Spike 1."
    },
    {
      "id": "B3-2",
      "section": "S5",
      "component": "russian_mfa OOV & expressive speech alignment",
      "severity": "MAJOR",
      "quote": "Montreal Forced Aligner with the published Russian MFA acoustic/dictionary package ... p95 closure error <= 100 ms",
      "problem": "Standard russian_mfa acoustic models target neutral read speech and map OOVs to <unk>. High cartoon pitch swings, shouts, missing lexical stress marks, and kid exclamations distort phoneme boundaries and drop adjacent alignments.",
      "evidence": [
        "https://huggingface.co/MontrealCorpusTools/russian_mfa",
        "https://montreal-forced-aligner.readthedocs.io/en/latest/user_guide/workflows/alignment.html"
      ],
      "fix": "Pair russian_mfa with G2P OOV expansion covering kid exclamations and explicit stress marks, verified in Spike 2 (<5% <unk>, p95 <=100ms), or fall back directly to the manually phoneme-timed line bank."
    },
    {
      "id": "B3-3",
      "section": "S3",
      "component": "Wan2.2-Animate-2-14B multi-character mismatch",
      "severity": "BLOCKER",
      "quote": "Wan2.2-Animate-2-14B ... C-17 | MAJOR | ACCEPT | S3 two-character >=10s boundary/identity cases",
      "problem": "Wan2.2-Animate-2-14B enforces a single-subject human paradigm in driving/reference frames; running it on two-character chibi Masha + Bear shots causes subject latch failures and Bear non-human anatomy distortion.",
      "evidence": [
        "https://huggingface.co/Wan-AI/Wan2.2-Animate-2-14B",
        "https://github.com/Wan-Video/Wan-Animate-2"
      ],
      "fix": "Disqualify single-subject Wan2.2-Animate-2-14B from multi-character scenes; require masked per-actor compositing (SAM 2) or swap the optional neural candidate to a documented multi-character V2V ControlNet model (depth/canny) in S3/S8."
    },
    {
      "id": "B3-4",
      "section": "S4",
      "component": "MoCapAnything V2 segmentation dependency",
      "severity": "MAJOR",
      "quote": "MoCapAnything V2's repository describes a clean reimplementation ... BRIA RMBG-1.4 and Truebones motion data follow separate terms that must remain excluded",
      "problem": "Excluding non-commercial BRIA RMBG-1.4 leaves multi-character cartoon occlusion masking unspecified in the S4 extraction pipeline.",
      "evidence": [
        "https://github.com/phongdaot/MocapAnything",
        "https://github.com/facebookresearch/sam2"
      ],
      "fix": "Specify Apache-2.0 SAM 2 (facebookresearch/sam2) for isolated single-character silhouette masking and require TransNetV2 shot boundaries before MoCapAnything in Spike 3."
    },
    {
      "id": "B3-5",
      "section": "S4",
      "component": "Qwen3-VL temporal sampling on slapstick beats",
      "severity": "MAJOR",
      "quote": "Shot Indexing | TransNetV2 ... BeatScript Annotation | Open Apache-2.0 Qwen3-VL",
      "problem": "Default sparse video frame sampling (~1-2 fps) misses fast cartoon anticipation (0.15-0.3s), reaction pauses, and exact contact ticks, increasing BeatScript timing corrections.",
      "evidence": [
        "https://huggingface.co/Qwen/Qwen3-VL-8B-Instruct",
        "https://github.com/soCzech/TransNetV2"
      ],
      "fix": "Pass TransNetV2 shot boundaries + high-rate (>=4 fps / contact-keyframe) frame windows into Qwen3-VL-8B during the 30-50 shot pilot; abort automated pass if timing rewrites exceed 50%."
    },
    {
      "id": "B3-6",
      "section": "S6",
      "component": "4k prompt compaction on 1.8B-active MoE director",
      "severity": "BLOCKER",
      "quote": "Compact total input toward <=4,000 tokens ... Managed GigaChat3-10B-A1.8B ... $0.308-0.540",
      "problem": "An ~80% reduction from ~19.6k tokens on a 1.8B-active MoE is unvalidated; dropping canon rules risks silent Russian negation drops, increased rule_hits, and repair retries that break the <=$0.55 variable ceiling.",
      "evidence": [
        "../../docs/kitchen-bench/director/summary.json",
        "https://huggingface.co/ai-sage/GigaChat3.1-10B-A1.8B"
      ],
      "fix": "Elevate compaction quality to an explicit Spike 4 gate requiring >=90% intent AND 0 regression in canon rule_hits vs ~20k baseline before relying on <=4k pricing in S7."
    },
    {
      "id": "B3-7",
      "section": "S3",
      "component": "AudioManifest vs deterministic physics baking order",
      "severity": "MAJOR",
      "quote": "FinalManifest keyframes ... Handling longer Final speech: Retiming is a constrained recompilation",
      "problem": "Baking Rapier physics trajectories at Draft duration before Final speech synthesis desynchronizes collision/prop impacts whenever Final audio lengthens a beat.",
      "evidence": [
        "../../src/engine/player/kinematics.ts",
        "../../src/compiler/audioCues.ts"
      ],
      "fix": "Enforce strict AudioManifest-before-FinalPhysicsBake dependency in S3: generate/align Final TTS audio first, adjust integer ticks, and then run the deterministic Final physics bake (verified in Spike 5)."
    },
    {
      "id": "B3-8",
      "section": "S9",
      "component": "A-8 / C-12 preference statistical power",
      "severity": "MAJOR",
      "quote": "20 distinct unseen scenes x 3 independent adult raters ... >=14/20 scenes receive majority preference",
      "problem": "At N=20 independent scenes under a 50% coin-flip null, >=14/20 yields one-sided exact binomial p=0.058 (>0.05 threshold), and adult visual votes do not validate pre-reader UX comprehension.",
      "evidence": [
        "../FINAL2/ROADMAP-REPORT.md"
      ],
      "fix": "Raise preference threshold to >=15/20 scenes (75%, exact one-sided p=0.021) or N=25 scenes, and keep adult studio-likeness distinct from child UX comprehension metrics."
    },
    {
      "id": "B3-9",
      "section": "S6",
      "component": "GigaAM child speech acoustic robustness",
      "severity": "MINOR",
      "quote": "Push-to-Talk speech recognition ... GigaAM Russian ASR",
      "problem": "GigaAM is trained predominantly on adult speech; 5-7 year old disfluencies and consonant slurring can raise WER and inflate director repair calls once PTT activates.",
      "evidence": [
        "https://github.com/salute-developers/GigaAM"
      ],
      "fix": "Add noisy/child-like phonetic test prompts to post-core PTT evaluation before enabling unlimited voice retries."
    }
  ],
  "spikes": [
    {
      "choice": "Qwen3-TTS multi-emotion anchor prosody retention",
      "experiment": "<=1 working day: run 1.7B-Base with 5-6 emotion-tagged 1.7B-VoiceDesign anchors vs single-clip Base and CustomVoice across 30 expressive RU lines (stress, e-yo, interjections).",
      "pass": "Native RU panel scores speaker identity >=4.0/5 AND emotion separation >=4.0/5 across emotions; otherwise drop single-clip Base for adult performer / CustomVoice."
    },
    {
      "choice": "russian_mfa expressive cartoon alignment",
      "experiment": "<=1 working day: run pinned russian_mfa + G2P OOV lexicon on 20 shouted/whispered/OOV cartoon lines vs manual bilabial closures.",
      "pass": "<5% <unk> OOV drops and p95 bilabial closure error <=100ms; otherwise switch directly to manually phoneme-timed line bank."
    },
    {
      "choice": "SAM 2 + cut-windowed Qwen3-VL motion/behavior extraction",
      "experiment": "<=1 working day: TransNetV2 >=4fps cut windows -> Qwen3-VL-8B + Apache SAM 2 masks -> MoCapAnything V2 on 5 multi-cut Masha/Bear shots.",
      "pass": "<50% BeatScript timing rewrites and >=25% animator cleanup labour saved vs direct keyframing; otherwise drop extraction."
    },
    {
      "choice": "<=4k compacted director canon adherence",
      "experiment": "<=1 working day: evaluate <=4,000 total-input prompt vs ~20k full baseline on 30 unseen RU prompts (negation + canon rule traps) on GigaChat3-10B/Lightning.",
      "pass": ">=27/30 intent preserved, 100% valid JSON (max 1 repair), and 0 canon rule_hits regression vs long baseline."
    },
    {
      "choice": "AudioManifest-before-FinalPhysicsBake invariant",
      "experiment": "<=1 working day: recompile 5 interactive scenes where Final TTS is 1.5x Draft length using AudioManifest -> Rapier FinalBake -> FinalManifest.",
      "pass": "Zero dropped actions, <=1cm position drift, and <=1 frame A/V/collision sync error across 10 seeks."
    }
  ],
  "questions": [
    {"q": "If Qwen3-TTS-Base drops natural-language emotion control from VoiceDesign, doesn't single-clip cloning make Masha flat again?", "status": "GAP", "where": "S5"},
    {"q": "Does russian_mfa stay <=100ms on expressive cartoon screams and Russian OOV interjections?", "status": "GAP", "where": "S5"},
    {"q": "Can single-person Wan2.2-Animate-2-14B animate Masha and Bear together without anatomy bleed?", "status": "GAP", "where": "S3"},
    {"q": "How do baked Rapier collisions stay synced when Final speech expands beyond Draft duration?", "status": "GAP", "where": "S3"},
    {"q": "Does shrinking the director prompt from ~20k to <=4k break Russian negations or canon rules on a 1.8B MoE?", "status": "GAP", "where": "S6"},
    {"q": "Without BRIA RMBG-1.4, what clean open segmentation model separates Masha and Bear for motion capture?", "status": "GAP", "where": "S4"},
    {"q": "Is 14/20 paired scenes (p=0.058) statistically strong enough to unlock Tranche-2 budgets?", "status": "GAP", "where": "S9"},
    {"q": "Why can't we distill Opus, GPT, or Gemini outputs into our Russian model?", "status": "ANSWERED", "where": "S2/S6"},
    {"q": "What artifacts pin Draft vs Premiere Final edits deterministically?", "status": "ANSWERED", "where": "S3"},
    {"q": "How does the budget cap runaway Draft costs if 37B fallback triggers?", "status": "ANSWERED", "where": "S7"}
  ]
}
```
