# S4 — Characters, Motion, and Footage Data (v3)

**Owner:** Member B (P14 Round 3 revised; addresses **A-16, B3-4, B3-5, C-25** alongside v2 fixes `B-6, C-12, C-13, C-14`).  
**Labels:** **Fact**, **Estimate**, **Opinion**, **Owner constraint**.

---

## 1. Character Models & Rigs (`BAKE-OFF` Gate Decoupled From Director, `Fixes C-25`)
- **Fact (Code Baseline):** Current repo loads `7` generated Meshy v7.1 GLBs ([assets.ts](../../src/engine/assets.ts)) with procedural Wolf A/B stand-ins, already enabling `mashaPerformance` (`masha-v3`) and `animalPerformance` (`animal-v1`) facial modules ([generated.ts](../../src/engine/characters/generated.ts)). Topology limits ([face.md](../../docs/masha-animation-v3/face.md)), rigid cloth, and historical foot slip ([STATUS.md](../../docs/STATUS.md)) remain quality constraints.
- **Bounded Face Commission (`Fixes B-6, C-24, C-25`):**
  - Contract the character artist during **Days 1–14** (`Dec 14–27`) on an **IP-neutral Masha-like proportion test head** (`~20` clean facial shapes) under a **`<= $2,700` fixed vendor quote** (avoiding Russian Jan 1–8 holiday delays and Day-14 IP memo dependency, `C-24`). Broad `40–80h × $40–100/h = $1,600–$8,000` [unsourced assumption] expands into Bear/full-body rigs **only after** Day-40 gates pass.
  - Pair art directly with **`16–32 hours`** of founder TS engineering (`S8` WP3) to wire morph targets into `generated.ts` and `dialogue.ts`.
  - **Director-Decoupled Face Gate (`Fixes C-25`):** Evaluate on **`20` fixed, pre-scripted scenes** (`3` independent adult raters, side-randomized, zero ties as wins) — completely independent of the RU director — requiring majority visual preference (`>= 14/20` / `70%`; recommend **`>= 15/20` (`75%`, exact binomial `p = 0.021`)** per `B3-8` in `S9`) alongside separate **reference-anchored character likeness scoring** (`C-12`). Secondary-cast automated tools stay deferred.

---

## 2. Character Motion (`BAKE-OFF` & Licence/Masking Precision, `Fixes A-16, B3-4`)
- **Fact (Pinned Tool & Dependency Licences, `Fixes A-16`):**
  - `GVHMR` ([LICENSE](https://raw.githubusercontent.com/zju3dv/GVHMR/main/LICENSE)) weights/code carry non-commercial research restrictions. `WHAM` source code is **MIT** ([LICENSE](https://raw.githubusercontent.com/yohanshin/WHAM/main/LICENSE)), while its checkpoints and third-party dependencies (`SMPL`/`SMPL-X`) carry separate restrictions; `SMPL` research downloads are non-commercial while Max Planck offers a **negotiated commercial licensing route** ([SMPL License](https://smpl.is.tue.mpg.de/modellicense.html)). `FlowHMR` weights restrict inference to non-commercial research ([HF Card](https://huggingface.co/fafsaf1/flowhmr-0.46B)). `HY-Motion 1.0` ([License.txt](https://raw.githubusercontent.com/Tencent-Hunyuan/HY-Motion-1.0/master/License.txt)) adds territory (`EU/UK/KR`) and `>1M MAU` conditions. None of these is an unqualified default unless every layer in the chain clears `S2`'s licence register.
  - **`MoCapAnything V2` + `Apache-2.0 SAM 2` (`Fixes B3-4`, `Answers B GAP #6`):** `MoCapAnything V2` ([GitHub](https://github.com/phongdaot/MocapAnything)) supplies MIT code/V2 weights. Because its default masking (`BRIA RMBG-1.4`) and sample datasets (`Truebones`) have separate non-default terms that must stay excluded, swap segmentation explicitly to **Apache-2.0 `SAM 2`** (`facebookresearch/sam2`, [GitHub](https://github.com/facebookresearch/sam2)) isolated per `TransNetV2` shot boundary!
- **Adopted Motion Pipeline:**
  1. **Core Bank:** Author **`10–20` signature clips** per hero (explicit entry/exit poses, gaze, contact frame markers, anticipation, settle curves) with inertial blending and `AudioManifest`-first `FinalManifest` baking (`S3`). Baking preserves reviewed contacts cleanly but cannot fix bad raw keyframe contacts.
  2. **10-Shot Cleared Extraction Test (`BAKE-OFF`):** On `10` representative Masha/Bear shots (`SAM 2` masked -> `MoCapAnything V2` + cleanup vs pure keyframing), measure accepted seconds per animator hour and the **exact planted-foot drift metric** (`fraction of labelled planted-foot intervals with ground-relative drift > 5% of foot length; target < 5%`). Extraction survives **only** if it saves **`>= 25%` animator labour** at matched blinded style/contact rubric across all 10 pairs (`<= 1d` 5-shot occlusion spike first, `B3-4`).

---

## 3. Footage Data Extraction & Training Provenance (`Fixes B3-5`, `C-13`, `C-14`)

| Pipeline Stage | Permitted Tools (Version-Pinned) | Guardrails & Temporal Sampling (`B3-5`) | Gate & Strict Prohibitions |
|---|---|---|---|
| **Shot Indexing** | `TransNetV2` (`MIT`, [GitHub](https://github.com/soCzech/TransNetV2)) / manual cut log | `30–50` rights-cleared shots (`no archive ingest in baseline`) | Zero shipped episode pixels, frames, or splats. |
| **Cut-Windowed VLM Annotation (`Fixes B3-5`)** | Open `Apache-2.0` `Qwen3-VL-8B` ([HF Card](https://huggingface.co/Qwen/Qwen3-VL-8B-Instruct)) + human curation | Feed **cut-bounded windows sampled at `>= 4 fps` + contact keyframes** (avoiding ~1–2 fps blur of `0.15–1.0s` beats); separate `observed` vs `inferred`; whole-episode holdouts | **STRICT BAN:** Zero Opus, GPT, or Gemini outputs/pseudo-labels; ambiguous weights/dataset permissions halt ingestion (`C-13`). |
| **Gold Retrieval -> Deferred Tuning** | Cleaned BeatScript RAG (grows only for observed breadth failures; `100–200` cap ceiling) | Retrieval-only runtime (`<= 4k` total budget split per `C-26`) | No fine-tuning in 90-day baseline; later tuning needs cleared lineage + **`>= 10pp`** held-out gain (`C-13`). |

- **Pilot Gate (`C-14` Integrated):** On the `30–50`-shot cleared sample, measure full-rewrite rate (`< 50%`), **mean timing error**, **missed-event rate**, **action-label accuracy**, and net total hours (`>= 25%` labour savings vs manual authoring). Failure triggers immediate fallback to manual gold-scene authoring (`zero wasted extraction sunk cost`).
