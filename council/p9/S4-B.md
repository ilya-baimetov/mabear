# S4 — Characters, Motion, and Footage Data

**Owner:** Member B (P9 revised; addresses red-team finding **B-6** and integrates `S8`/`S10` engineering alignment).  
**Labels:** **Fact**, **Estimate**, **Opinion**, **Owner constraint**.

---

## 1. Character Models & Rigs (`BAKE-OFF` Gate + Runtime Wiring Fix)
- **Fact (Verified Code Baseline):** Current source already loads `7` generated Meshy v7.1 GLBs (`assets.ts:56`) with procedural Wolf A/B stand-ins, enabling `mashaPerformance` (`masha-v3`) and `animalPerformance` (`animal-v1`) facial modules ([assets.ts](../../src/engine/assets.ts), [generated.ts](../../src/engine/characters/generated.ts)). Existing docs note topology constraints ([face.md](../../docs/masha-animation-v3/face.md)), rigid cloth, and historical foot slip ([STATUS.md](../../docs/STATUS.md)).
- **Bounded Face Commission (`Fixes B-6`):**
  - Commission a **narrowed Masha Head / Facial Blendshape Pilot** (~20 controllable shapes, eye/brow/jaw topology clean enough for Russian bilabials/expressions) sized to **`<= $2,700` fixed vendor quote** (`~35–45h` artist scope if `$60–75/h`; broad `40–80h × $40–100/h = $1,600–$8,000` [unsourced assumption] expands into Bear/full-body rigs **only after** the Day-30 preference gate passes).
  - **Explicit Engineering Integration Receiver (`Fixes B-6`, aligning `A-11`/`S8`):** Budget **`16–32 hours`** inside the founder engineering WBS (`S8`) specifically to bind the artist's morph-target names into [generated.ts](../../src/engine/characters/generated.ts), wire viseme weight blending in [dialogue.ts](../../src/compiler/dialogue.ts), and pass automated snapshot/unit checks *before* the blinded comparison runs.
- **Secondary Cast:** `UniRig` (`MIT`, [GitHub](https://github.com/VAST-AI-Research/UniRig)) / `TripoSG` (`MIT`, [GitHub](https://github.com/VAST-AI-Research/TripoSG)) remain helper tools only for props/secondary cast; never hero quality targets.
- **Face Evaluation Gate (`A-8` calibrated):** Across `20` held-out scenes × `3` independent adult raters (side-randomized, ties counted non-wins), corrected Masha head must win majority preference on **`>= 14/20` (`70%`) scenes with zero critical deformation/rig failures** before unlocking Bear or body commissions.

---

## 2. Character Motion (`BAKE-OFF` vs. Authored Clips)
- **Fact (Strict Commercial Licence Boundary):**
  - `GVHMR` ([LICENSE](https://raw.githubusercontent.com/zju3dv/GVHMR/main/LICENSE)) and `WHAM` ([GitHub](https://github.com/yohanshin/WHAM)) carry non-commercial research licences and depend on `SMPL`/`SMPL-X`, whose licence prohibits commercial deployment and training commercial networks ([SMPL License](https://smpl.is.tue.mpg.de/modellicense.html)). `FlowHMR` pretrained weights ([HF Card](https://huggingface.co/fafsaf1/flowhmr-0.46B)) forbid commercial inference (though allowing commercial output motion subject to third-party terms). `HY-Motion 1.0` ([License.txt](https://raw.githubusercontent.com/Tencent-Hunyuan/HY-Motion-1.0/master/License.txt)) excludes EU/UK/South Korea and restricts MAU scale. None of these is an unqualified default.
  - `MoCapAnything` V2 ([GitHub](https://github.com/phongdaot/MocapAnything)) offers clean MIT code and released V2 weights while auxiliary dependencies (`BRIA RMBG-1.4`, `Truebones`) carry separate terms that must remain excluded/pinned in the licence register (`S2`).
- **Adopted Strategy:**
  1. **Core Signature Bank:** Author **`10–20` core performance clips** per hero defining explicit entry pose, exit pose, gaze target, emotional intensity, contact frame timestamps, anticipation, and settle curves, blended via runtime inertial blending + baked into `FinalManifest` (`S3`) to guarantee foot contact stability.
  2. **10-Shot Extraction Comparison (`BAKE-OFF`):** Compare pure animator authoring against cleared extraction (`MoCapAnything` / `Apache-2.0` `ViTPose` / `DWPose`) + cleanup on `10` representative Masha/Bear shots (tracking **accepted seconds per animator hour**).
  3. **Defined Foot-Slip Metric (Aligned with `S9`):** Measure the **fraction of labelled planted-foot intervals whose ground-relative drift exceeds `5%` of foot length**, targeting **`< 5%` of planted intervals** (reporting raw drift distribution and interval count). Extraction survives **only** if it saves **`>= 25%` animator labour** at matched blinded contact/style quality (`>= 14/20` no regression); otherwise author signature clips directly.

---

## 3. Footage Data Extraction & Training Boundary (`BAKE-OFF`)

| Asset / Pipeline Stage | Permitted Tools (Version-Pinned) | Pilot Scope & Guardrails | Gate & Prohibited Uses |
|---|---|---|---|
| **Shot Indexing** | `TransNetV2` (`MIT`, [GitHub](https://github.com/soCzech/TransNetV2)), `PySceneDetect` (`BSD-3`) | `30–50` rights-cleared shots first (`20–30` eps upper cap only post-pass) | **No** shipping raw episode frames, meshes, or splats |
| **BeatScript Annotation** | Open `Apache-2.0` `Qwen3-VL` ([HF Card](https://huggingface.co/Qwen/Qwen3-VL-8B-Instruct)) + human curation | Separate `observed` kinematics from `inferred` comedy motivation; **whole-episode holdouts** (zero frame leakage) | **STRICT BAN:** Zero training, pseudo-labels, or preference pairs from **Opus, GPT, or Gemini** ([constraints](../p0/A-proposal-addendum.md)) |
| **Retrieval -> Tuning** | Gold BeatScript RAG (`<= ~200` scenes) | Default runtime retrieval grounded in Character Pack bible (`<= 4k` token budget in `S8`/`S7`) | Training deferred post-90d unless retrieval plateaus and cleared fine-tune beats baseline by **`>= 10pp`** at constant correctness |

- **Footage Extraction Pass Gate:** Drop automated VLM pre-annotation and author `100–200` gold comedy scripts manually unless the `30–50`-shot pilot maintains `100%` counsel-cleared provenance, requires **`< 50%` full BeatScript rewrites**, and saves **`>= 25%` total curation hours** compared to direct authoring.
