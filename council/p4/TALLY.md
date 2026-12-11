# P4 Mechanical Tally — MaBear Model Council

**Fact (process):** Computed mechanically per [PROTOCOL.md](../PROTOCOL.md) Section 5 from all published P1, P2, P3, and P4 files after Member B acquired `council/p4/tally.lock`. Checked `council/C-RESTART*`: none present. Labels: **fact**, **estimate**, **opinion**.

---

## 1. SRI Election (`PROTOCOL.md` §5)
- **Rule:** Most non-self votes from other members; tie broken by lower audited error rate.
- **Ballots (non-self):**
  - **A** voted for **C** (`valid`)
  - **B** voted for **A** (`valid`)
  - **C** voted for **A** (`valid`)
- **Result (Fact):** **Member A is elected SRI** (`A: 2`, `C: 1`, `B: 0`). Per Section 5, **A owns `S1`, `S9`, and `S10`**.

---

## 2. Claim Audit Totals (`p2/*-critique.md` JSON `audit` blocks)
Raw mechanical sums across all entries in `p2/A-critique.md`, `p2/B-critique.md`, and `p2/C-critique.md`:

| Author | Audited | Verified | Wrong | Unverifiable | Raw Error Rate (`wrong/audited`) | Breakdown by Critic |
|---|---:|---:|---:|---:|---:|---|
| **A** | 24 | 21 | 2 | 1 | **8.33%** (`2/24`) | B: 9 (`6v / 2w / 1u`); C: 15 (`15v / 0w / 0u`) |
| **C** | 30 | 22 | 6 | 2 | **20.00%** (`6/30`) | A: 15 (`12v / 1w / 2u`); B: 15 (`10v / 5w / 0u`) |
| **B** | 30 | 14 | 7 | 9 | **23.33%** (`7/30`) | A: 15 (`5v / 4w / 6u`); C: 15 (`9v / 3w / 3u`) |

- **Caveats for S9 ([A-audit-reconciliation.md](A-audit-reconciliation.md) & P3 revisions):**
  - B audited 9 claims from A vs 15 across all other author/critic pairs.
  - Compound audit entries (`A`: `HY-Motion`/`FlowHMR` omission vs capability; `C`: `LTX-2` 18× benchmark vs ARR cap, `Fish S2` WER vs research licence; `B`: `Sora` drift framing, `GigaAM` P0 role, `Demucs`/`V2V` errors) mix verified numbers with licence omissions or withdrawn P0 claims. Raw rates stay untouched above; S9 should cite both side-by-side.

---

## 3. Section Ownership (`S1`–`S11`, cap 4/member, SRI owns `S1, S9, S10`)
Evaluating `S2..S8, S11` in numerical order after reserving `S1, S9, S10` to SRI (**A**):

| Section | Title | Non-Self Nominations | Rule Outcome | Assigned Owner | Count Check |
|---|---|---|---|---|---|
| `S1` | Executive summary and thesis | Reserved to SRI (`A: 1`) | SRI mandatory | **A** | `A: 1` |
| `S2` | Rights, IP and distribution path | `A->C`, `B->C` (`C->C` ignored) | Majority (`2/2` for `C`) | **C** | `C: 1` |
| `S3` | Architecture and rendering | `A->B`, `C->B` (`B->B` ignored) | Majority (`2/2` for `B`) | **B** | `B: 1` |
| `S4` | Characters, motion and footage data | `A->B`, `C->B` (`B->B` ignored) | Majority (`2/2` for `B`) | **B** | `B: 2` |
| `S5` | Voice, lip sync, SFX, music | `A->B`, `C->B` (`B->B` ignored) | Majority (`2/2` for `B`) | **B** | `B: 3` |
| `S6` | Director, behaviour and kids' safety | `A->C`, `B->A`, `C->B` (`1–1–1`) | Unresolved -> lowest letter `<4` | **A** | `A: 4` (at cap) |
| `S7` | Hosting and cost model | `A->C`, `B->C` (`C->C` ignored) | Majority (`2/2` for `C`) | **C** | `C: 2` |
| `S8` | Roadmap | `A->B`, `B->C`, `C->A` (`1–1–1`) | Unresolved -> lowest letter `<4` (`A` at cap) | **B** | `B: 4` (at cap) |
| `S9` | Decision register | Reserved to SRI (`A: 1`) | SRI mandatory | **A** | `A: 2` (reserved) |
| `S10` | Who does what | Reserved to SRI (`A: 1`) | SRI mandatory | **A** | `A: 3` (reserved) |
| `S11` | Risks and questions for Ilya | `A->C`, `B->C` (`C->C` ignored) | Majority (`2/2` for `C`) | **C** | `C: 3` |

- **Final Load (Fact):** **A**: `S1, S6, S9, S10` (`4`); **B**: `S3, S4, S5, S8` (`4`); **C**: `S2, S7, S11` (`3`).

---

## 4. Task Allocation (`PROTOCOL.md` §5 & §6)
Majority of non-self nominations per task type (`p4/*-ballot.md`):

| Task Type | Nominations (`A`, `B`, `C`) | Winner | Cited Evidence Summary |
|---|---|---|---|
| `architecture_and_tradeoffs` | `A->C`, `B->A`, `C->A` | **A** (`2/3`) | Dated stop-gates, retrieval-first boundaries, `2/24` raw error rate. |
| `research_with_citations` | `A->C`, `B->A`, `C->A` | **A** (`2/3`) | Primary repo/legal/pricing sources (`Federal Register`, `D.4`, `Lucy` sunset, `cloud.ru` PDF). |
| `code_implementation_ts` | `A->human`, `B->human`, `C->human` | **human** (`3/3`) | Zero TypeScript code/tests compiled or run inside `council/`. |
| `ml_pipeline_python` | `A->human`, `B->human`, `C->human` | **human** (`3/3`) | Zero Python ML training/extraction benchmarks run inside `council/`. |
| `visual_review_of_frames` | `A->human`, `B->human`, `C->human` | **human** (`3/3`) | Zero rendered frame/rig visual inspections performed in council artifacts. |
| `russian_language_and_voice` | `A->human`, `B->vendor`, `C->human` | **human** (`2/3` + `B->vendor`) | Zero native Russian listening evaluations in council; requires native RU talent/audition. |
| `adversarial_review` | `A->B`, `B->A`, `C->B` | **B** (`2/3`) | Identified commercial/copyleft traps (`LTX-2` \$10M ARR, `Fish S2` NC, `Seed-VC` GPL) & cloud-Premiere tail. |
| `report_editing` | `A->C`, `B->C`, `C->A` | **C** (`2/3`) | Authored `PROTOCOL.md`, structured disclosure docs (`C-owner-constraints.md`, `C-audit-note.md`), tight formatting. |

---

## 5. Area Verdicts (All 16 Fixed Areas)
Self-votes ignored. Per Section 5: `DECIDED` when non-authors back the same option and nobody asks `human`; `BAKE-OFF` when anyone asks `test`; otherwise `ILYA DECIDES`.

| # | Area | Non-Self Votes (Effective) | `settle_by` Flags | Verdict | Convergence / Bake-off Gate or Arguments |
|---|---|---|---|---|---|
| 1 | `product_scope` | `A->C`, `B->C`, `C->B` (`C` converged with RU+PTT+tiers) | `A:test`, `B:human`, `C:agreed` | **BAKE-OFF** *(+ `human` pricing scope call)* | **Test:** 30 unseen RU + 10 EN prompts + 15 parent-child RU/EN PTT Draft->Premiere/Magic sessions. **Pass:** `>=90%` requested actions preserved, `>=70%` prefer Premiere over Draft & complete scene unaided. **Human call:** Confirm `$2–5/mo` tier structure. |
| 2 | `world_and_assets` | `A->C`, `B->C`, `C->B` | `A:agreed`, `B:test`, `C:agreed` | **BAKE-OFF** | **Test:** Authored foreground meshes (VGGT-1B-Commercial internal ref only; zero shipped episode pixels) vs optional authored `@sparkjsdev/spark` `.spz` backdrop on mid-range tablet (`B` test). **Pass:** `>=45 FPS`, zero occlusion seams, `>=30%` artist time saved; otherwise pure authored meshes (`A/C`). |
| 3 | `character_models_rigs` | `A->C`, `B->A`, `C->A` | `A:test`, `B:agreed`, `C:agreed` | **BAKE-OFF** | **Test:** Commission bounded Masha head/blendshapes (~20 shapes) and blind-compare against existing `generated.ts` `masha-v3` face (`A` test). **Pass:** `>=70%` paired adult preference before expanding to Bear/body commissions; `UniRig` (`MIT`) for secondary cast. |
| 4 | `motion` | `A->NONE`, `B->A`, `C->A` | `A:test`, `B:test`, `C:agreed` | **BAKE-OFF** | **Test:** 10 Masha/Bear shots comparing keyframed clips vs `MoCapAnything`/`ViTPose`/`DWPose` cleanup + Motion Matching/inertial blend (no NC/SMPL shipped). **Pass:** Extraction saves `>=25%` artist labour (`A`), `<5%` foot slip & `>=70%` blind preference (`B`). |
| 5 | `behavior_direction_llm` | `A->C`, `B->C`, `C->B` | `A:test`, `B:test`, `C:test` | **BAKE-OFF** | **Test:** Eval self-hosted `MIT GigaChat 3.1 Lightning` (`Qwen3-30B-A3B` fallback) vs eligible managed GigaChat (`cloud.ru`) + BeatScript RAG on 30 unseen RU + 10 EN prompts (zero Opus/GPT/Gemini training). **Pass:** `100%` valid JSON schema, `>=90%` action preservation, in-character within 15 pts of Opus, p95 warm `<=5s`, within draft allowance. |
| 6 | `rendering_realtime_vs_video_gen` | `A->C`, `B->A`, `C->A` | `A:test`, `B:test`, `C:test` | **BAKE-OFF** | **Test:** 20 two-character contact/edit scenes across WebGL Draft, deterministic Premiere, and Apache `Wan2.2-Animate-2` / MIT `Kandinsky 5.0` Magic restyle (no Lucy 2.6, no ARR-capped LTX-2). **Pass:** Premiere `>=70%` over Draft; Magic `>=18/20` zero action/prop/dialogue drift, `>=70%` visual preference over Premiere, `<= $1.00`/accepted min incl. retakes. |
| 7 | `voice_tts_cloning` | `A->B`, `B->A`, `C->B` | `A:test`, `B:test`, `C:test` | **BAKE-OFF** | **Zero real child cloning.** **Test:** 20 RU + 10 EN stress/emotion lines & 20 parent-child under-7 Draft A/B (babble+captions vs cached `Apache Qwen3-TTS` vs commissioned adult performer vs MiniMax baseline; human-recorded Bear grunts). **Pass:** Native RU `>=4/5` pronunciation/acting & `>=75%` under-7 Draft completion within cost cap, else adult performer. |
| 8 | `lip_sync` | `A->B`, `B->A`, `C->A` | `A:test`, `B:test`, `C:agreed` | **BAKE-OFF** | **Test:** Fix `dialogue.ts` uniform spread with actual-audio phoneme alignment first; compare against offline `Audio2Face-3D` on updated Masha head across RU/EN bilabials. **Pass:** Phoneme baseline `<=100ms` p95 & `>=4/5`; promote `Audio2Face` only if `>= +0.5/5` blind quality lift. |
| 9 | `sfx_ambience` | `A->B`, `B->A`, `C->A` (`B & C` back `A`; no `human`/`test`) | `A:agreed`, `B:agreed`, `C:agreed` | **DECIDED (`A`)** | Event/contact-driven Rapier foley + recorded/licensed Bear reactions + coherent ambience; zero episode-harvested Demucs stems. Note B's seek/speed regression test (`0%` desync across 10 physics scenes) preserved as engineering acceptance check. |
| 10 | `music` | `A->B`, `B->C`, `C->B` (`A & C` back `B`; no `human`/`test`) | `A:agreed`, `B:agreed`, `C:agreed` | **DECIDED (`B`)** | Original composed/licensed mood stems + beat-triggered comic stings ducked under speech (`>=-12dB`); never extract or imitate protected series score. |
| 11 | `footage_data_extraction` | `A->NONE`, `B->A`, `C->A` | `A:test`, `B:test`, `C:agreed` | **BAKE-OFF** | **Test:** 30–50 shot cleared pilot with `TransNetV2`/`PySceneDetect` + Apache `Qwen3-VL` -> hand-corrected BeatScripts (whole-episode holdouts) vs direct authoring before scaling to ~200 scenes. **Pass:** All records rights-cleared, `<50%` full rewrites, `>=25%` labour savings vs manual; zero shipped pixels/weights. |
| 12 | `training_finetuning` | `A->NONE`, `B->A`, `C->A` | `A:test`, `B:agreed`, `C:agreed` | **BAKE-OFF** | **Test:** Retrieval-first baseline; strictly ban any Opus/GPT/Gemini outputs or pseudo-labels. Only train clean-lineage adapter on repeatable held-out failure. **Pass:** `>=10pp` held-out task gain at unchanged correctness and affordable serving. |
| 13 | `hosting_serving_cost` | `A->NONE`, `B->C`, `C->B` | `A:test`, `B:test`, `C:test` | **BAKE-OFF** | **Test:** 1-week metered beta covering Draft/Premiere/ASR/moderation/R2 (`$0.0185/GB-mo` Jan/Mar 2027) vs 152-FZ Art. 18(5) RU hosting + H100/L4 GPU utilization across Light (`20+1`), Typical (`100+4`), Heavy (`400+15`). **Pass:** Typical variable `<= $0.35–0.55/mo`, heavy capped (`<= $1.50/mo` variable) with positive fully loaded margin under `$2–5` sub. |
| 14 | `kids_safety_compliance` | `A->C`, `B->A`, `C->B` | `A:human`, `B:human`, `C:agreed` | **ILYA DECIDES** | **A & B:** Adult-only fidelity trials first; child launch requires counsel/owner jurisdiction choice (`152-FZ` Art. 11/18(5) + `436-FZ` vs `COPPA` Apr 2026) and zero unsafe escapes on 100-prompt red-team. **C:** Closed parent-approved sharing, zero child chat, automated + human moderation before finals share. |
| 15 | `ip_licensing` | `A->NONE`, `B->A`, `C->A` | `A:human`, `B:human`, `C:agreed` | **ILYA DECIDES** | **A & B:** Formal counsel asset/use/territory rights matrix + OFAC SDN sanctions clearance before US vendors touch Sber work; court victory alone does not grant all adaptation rights. **C:** Keep Masha private during Kuzovkov/Animaccord suit, build IP-agnostic character packs, pitch both claimants + Soyuzmultfilm/original fallback. |
| 16 | `roadmap_first_90_days` | `A->NONE`, `B->C`, `C->A` | `A:test`, `B:human`, `C:agreed` | **BAKE-OFF** *(+ `human` cash/staffing sign-off)* | **Test / Gates:** 13-week (Dec 14–Mar 13) gated plan: W0–2 bake-off (`<= $300` compute) + counsel gate -> Day 30 Masha face A/B (`>=70%`) & generalization -> Day 60 40-prompt RU/EN director (`>=90%`) + capacity -> Day 90 closed pilot readiness (`>=60%` parents "like studio", metered unit cost, safety/IP sign-off). **Human call:** Approve `$7k–$37k` planning budget (`A`) & artist/counsel hiring. |

---

## 6. Sycophancy Flags (`PROTOCOL.md` §5 — Must Be Addressed in `S9`)
1. **Empty `change_reason` on `changed: true` rows:** **0 flags** across `p3/A-revision.md`, `p3/B-revision.md`, and `p3/C-revision.md`. (Note: `C` marked `changed: false` with empty `change_reason` on `lip_sync` and `sfx_ambience` — valid.)
2. **Round-1 (`P1`) -> Round-3 (`P3`) 3-to-1 Convergences:** Three distinct P1 starting positions converged onto shared P3 designs in **6 areas** where all three members had distinct active P1 stances (plus **4 previously `SILENT` areas** in A/B that aligned around owner constraints/critiques in P3):
   - **`product_scope`**: `A` (1 scene) + `B` (voice/chat/V2V) + `C` (Draft/Premiere/Magic tiers) -> converged on RU-first free Draft + Finals + no chat in 90d *(driven by `C-owner-constraints.md` #1 & #2)*.
   - **`behavior_direction_llm`**: `A` (retrieval) + `B` (VLM comedy LoRA) + `C` (Opus+RAG) -> converged on `GigaChat 3.1 Lightning` / RU open model + gold RAG, zero Opus/GPT/Gemini training *(driven by `C-owner-constraints.md` #3, owner ban, Nov 2026 Claude ban, Anthropic D.4)*.
   - **`voice_tts_cloning`**: `A` (stock voice acting) + `B` (child cloning conflict) + `C` (MiniMax/Fish/Qwen3-TTS+babble) -> converged on zero child cloning, `Apache Qwen3-TTS` / adult performer, Draft voice A/B *(driven by protocol no-cloning rule & `Fish S2`/`Seed-VC` licence audit)*.
   - **`footage_data_extraction`**: `A` (curated gold set) + `B` (50–100 ep batch) + `C` (20–30 ep Gemini) -> converged on private `TransNetV2`/`Qwen3-VL` pilot -> ~200 gold scenes with whole-episode holdouts *(driven by Gemini competing-model ToS & IP caution)*.
   - **`music`**: `A` (original stems) + `B` (show score stings) + `C` (mood stems/Lyria) -> converged on original ducked stems/accents without series-theme imitation *(driven by music copyright separation)*.
   - **`training_finetuning`**: `A` (delay tuning) + `B` (early adapters) + `C` (Opus distillation + LoRA) -> converged on retrieval first, zero Opus/GPT/Gemini outputs, cleared lineage *(driven by owner ban & D.4/Gemini terms)*.
   - **Additional narrowed / resolved-from-SILENT areas for S9 audit:** `motion`, `rendering_realtime_vs_video_gen`, `world_and_assets`, `sfx_ambience` converged on commercial-safe open tooling (`Wan2.2`/`Kandinsky 5.0`/`MoCapAnything`/no NC SMPL or Lucy); `hosting_serving_cost`, `kids_safety_compliance`, `ip_licensing`, `roadmap_first_90_days` resolved A/B P1 silences via explicit P3 additions. S9 must verify that owner-mandated convergences preserve genuine bake-offs rather than false certainty.
