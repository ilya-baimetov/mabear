# S4 — Characters, Motion, and Footage Data

**Owner:** Member B (elected by majority vote in [TALLY.md](../p4/TALLY.md))  
**Scope:** Current character/rig baseline vs. artist work, motion synthesis vs. extraction (`BAKE-OFF`), and bounded episode footage distillation (`BAKE-OFF`) under strict licence/legal boundaries.  
**Labels:** **Fact**, **Estimate**, **Opinion**, and **Owner constraint**.

---

## 1. Character Models & Rigs (`BAKE-OFF` -> Commission)
- **Fact (Verified Code Baseline):** MaBear's active repository currently ships `7` Meshy v7.1 generated characters (`masha`, `bear`, `lady_bear`, `hare`, `rosie`, `squirrel`, `rival_bear` in [assets.ts](../../src/engine/assets.ts#L56)), plus procedural Wolf A/B builders ([STATUS.md](../../docs/STATUS.md)). Twelve fal jobs totaling `~$15.80` produced 6 new characters, 5 yard/prop GLBs, and 1 rejected Rosie ([ASSETS.md](../../docs/expansion/ASSETS.md#L3-L25)). Crucially, [assets.ts](../../src/engine/assets.ts#L226) and [generated.ts](../../src/engine/characters/generated.ts) **already enable** `mashaPerformance` (`masha-v3`) and `animalPerformance` (`animal-v1`) facial modules.
- **Fact (Measured Quality Ceiling):** Despite working code hooks, [face.md](../../docs/masha-animation-v3/face.md) documents that underlying generated topology restricts expressive deformations, cloth/kerchief meshes are rigid, and [STATUS.md](../../docs/STATUS.md) measures ~9% Masha / ~20% Bear foot slip.
- **Adopted Strategy (Artist-First Hero Gate):**
  - Do **not** rely on image-to-3D (`TRELLIS`, `TripoSG`, `Hunyuan3D-2`) as the quality ceiling for Hero Masha or Bear. Keep `UniRig` (`MIT`, [GitHub](https://github.com/VAST-AI-Research/UniRig)) and `TripoSG` (`MIT`, [GitHub](https://github.com/VAST-AI-Research/TripoSG)) solely as helpers for secondary props/cast.
  - **Commission Step 1 (Bounded `BAKE-OFF` Gate):** Hire a character technical artist (`Estimate: 40–80 hours` for Masha face/deformation trial inside `$3,000–$8,000` hero art envelope) to rebuild Masha's head/face topology with **~20+ explicit blendshapes**, eyes/brows, and clean kerchief/skirt weighting.
  - **Pass Gate:** Blind paired adult evaluation comparing the corrected Masha face against the existing `generated.ts` `masha-v3` rig on 3 Russian emotions (`>=70%` preference) before committing follow-on budget to Bear's articulated face/fur rig and full-body commissions.

---

## 2. Character Motion (`BAKE-OFF`)
- **Opinion:** Generic human locomotion (Mixamo, adult motion datasets) looks stiff for a chibi 4-year-old cartoon (where head height is roughly one-third body height) and a bipedal 300 kg cartoon Bear. However, wholesale automated extraction across hundreds of episodes fails on cartoon occlusion, camera cuts, and non-commercial weight licences.
- **Fact (Disqualified Motion Licences for Production):**
  - `GVHMR` ([LICENSE](https://raw.githubusercontent.com/zju3dv/GVHMR/main/LICENSE)) and `WHAM` ([GitHub](https://github.com/yohanshin/WHAM)) are strictly **non-commercial research** and depend on `SMPL`/`SMPL-X`, whose licence prohibits commercial use and training commercial networks ([SMPL License](https://smpl.is.tue.mpg.de/modellicense.html)). `FlowHMR` weights are likewise non-commercial ([GitHub](https://github.com/flowhmr/flowhmr)).
  - `HY-Motion 1.0` ([License.txt](https://raw.githubusercontent.com/Tencent-Hunyuan/HY-Motion-1.0/master/License.txt)) prohibits commercial deployment above 1M MAU without a separate licence and excludes the EU, UK, and South Korea.
- **Adopted Commercial-Clean Pipeline:**
  1. **Structured Performance Vocabulary (`A` + `B` convergence):** Define each reusable motion entry cleanly with **entry pose, exit pose, gaze target, emotional intensity, prop contact events, anticipation frames, and squash/overshoot spring parameters**, blended via **Motion Matching + Inertial Blending** in TypeScript, plus offline foot-locking in Premiere.
  2. **Commercial-Safe Extraction Candidates:** Evaluate **10–20 artist-authored signature clips per hero** (e.g., Masha eager run, tiptoe sneak, stomp/pout, bounce-wait; Bear heavy walk, reluctant sigh, facepalm, startled jump) against **10 shots** extracted using **MIT** `MoCapAnything` ([GitHub](https://github.com/phongdaot/MocapAnything), filtering out any non-commercial auxiliary weights) and **Apache-2.0** `ViTPose` ([GitHub](https://github.com/ViTAE-Transformer/ViTPose)) / `DWPose` ([GitHub](https://github.com/IDEA-Research/DWPose)) + inverse kinematics, optionally testing synthetic renders of MaBear's own Masha rig (`A` idea) to reduce tracker proportion mismatch.
  - **Stage B (Post-Gate Only):** Explore real-time trajectory-conditioned neural motion (`CAMDM`, `Apache-2.0` PyTorch core, avoiding `GPL-3.0` Unity wrapper, [GitHub](https://github.com/AIGAnimation/CAMDM)) strictly on clean licensed motion clips *after* hero clips prove value.
  - **`motion` Pass Gate:** On 10 matched Masha/Bear shots, extraction + cleanup must save `>=25%` animator hours versus manual keyframing at equal blinded contact/style quality (`<5%` foot slip, `>=70%` visual preference); otherwise **author the 10–20 signature clips directly**.

---

## 3. Footage Data Extraction & Lineage (`BAKE-OFF` + `Owner Constraint`)

| Data Asset Type | Permissible Tools & Licences | Scale & Handling Rule | What Must NEVER Ship |
|---|---|---|---|
| **Shot boundaries & cuts** | `PySceneDetect` (`BSD-3`, [GitHub](https://github.com/Breakthrough/PySceneDetect)), `TransNetV2` (`MIT`, [GitHub](https://github.com/soCzech/TransNetV2)) | Automated shot index on 20–30 episodes (`30–50` shot pilot first) | Raw episode video clips or frame dumps |
| **Comedy grammar & BeatScripts** | Open **Apache-2.0** `Qwen3-VL` ([Model Card](https://huggingface.co/Qwen/Qwen3-VL-8B-Instruct)) + human correction | Hand-correct ~200 gold BeatScript scenes (`observed` vs `inferred` labels separated; **whole episodes held out** for eval) | Any labels, pseudo-labels, or outputs from **Opus, GPT, or Gemini** used to train models |
| **Visual/scale turnarounds** | Commercial `VGGT-1B-Commercial` ([GitHub](https://github.com/facebookresearch/vggt)) or artist measurement | Internal layout/proportion reference only (no `DA3-Large`/`MASt3R` NC models) | Reconstructed 3DGS episode splats or extracted show textures |
| **Motion reference** | `MoCapAnything` (`MIT`), `ViTPose`/`DWPose` (`Apache-2.0`) | Clean 10-shot pilot; never train commercial models on uncorrected pseudo-labels | Non-commercial `SMPL`/`GVHMR`/`WHAM` weights or outputs in product |

### Why Footage Volume Is Bounded & Retrieval Comes First
- **Fact:** Existing episodes are edited 2D renders of 3D scenes with frequent cuts, moving cameras, and limb occlusions; `1` hour of video does not equal `1` hour of clean 3D training truth. Furthermore, Google Gemini API ([Terms](https://aistudio.google.com/docs/terms)) and Anthropic Commercial Terms D.4 ([Terms](https://www.anthropic.com/legal/commercial-terms)) prohibit using outputs to train competing models, and the owner explicitly banned training on **Opus, GPT, or Gemini outputs** (`Owner constraint`).
- **`footage_data_extraction` Pilot Gate (Weeks 2–4):** Annotate `30–50` rights-reviewed shots with `TransNetV2` + `Qwen3-VL`. Require **all** records cleared under counsel's rights matrix (`S2`), `<50%` full BeatScript rewrites (`B`), and `>=25%` net time savings versus direct human authoring (`A`); otherwise drop automated extraction and author `100–200` gold comedy scenes manually for **RAG-only retrieval**.
- **`training_finetuning` Gate:** Keep BeatScript **RAG retrieval** as the runtime baseline on held-out episodes; permit adapter training (on strictly clean human/MIT-teacher data) **only** if retrieval hits a repeatable plateau and fine-tuning delivers `>=10 percentage-point` improvement at unchanged correctness and within cost targets.
