# C — P6 review

**Input check (fact):** all 11 sections exist in `p5/`; no `C-RESTART*` file exists; no section relies on the overwritten C ledger, the withdrawn distillation plan or "Fish S2 open weights". Two inputs used in several sections need correcting (Kandinsky 5.0 as a restyle model; the pilot needing a dedicated H100); both are CHANGE items below, not restarts, because they change wording and a budget line, not any vote or verdict.

**New evidence used below (opened today):**
- Cloud.ru's current tariff (v261203) lists **managed GigaChat3-10B-A1.8B (Lightning) at 12.20 ₽ per M tokens incl. VAT, input and output alike**. [PDF items 153-154](https://cdn.cloud.ru/docs/legal/tariffs/evolution/current-version/foundation-models.pdf) At the Bank of Russia rate of 82.7717 ₽/$ ([CBR](https://www.cbr.ru/currency_base/daily/)), that is ~$0.00038 per 2,000-in/600-out paragraph (S7).
- Kandinsky 5.0's repo lists only T2V Lite, I2V Lite, T2I Lite and T2I Editing models, plus camera-control LoRAs. No video-to-video, depth or pose conditioning is listed, and the weights licence isn't stated on the repo page (code is MIT). [repo](https://github.com/kandinskylab/kandinsky-5)
- `phongdaot/MocapAnything` is MIT (code and V2 weights) but describes itself as "a clean reimplementation" of **MoCapAnything V2** (arXiv 2604.28130). It excepts RMBG-1.4 (BRIA) and Truebones Zoo data, which "follow their own terms". The V1 paper (arXiv 2512.10881) links no official code. [repo](https://github.com/phongdaot/MocapAnything), [V1](https://arxiv.org/abs/2512.10881)
- FlowHMR weights are non-commercial; motion outputs may be used commercially. [model card](https://huggingface.co/fafsaf1/flowhmr-0.46B)

## S1 (A) — CHANGE

1. In "Compare an eligible managed GigaChat route with self-hosting", add the cheapest concrete route: *"Cloud.ru lists managed GigaChat3-10B-A1.8B (Lightning) at 12.20 ₽/M tokens in and out (~$0.0004 per paragraph); a managed pilot needs no dedicated director GPU (S7)."* Source: [Cloud.ru PDF items 153-154](https://cdn.cloud.ru/docs/legal/tariffs/evolution/current-version/foundation-models.pdf).
2. Economics paragraph: after the final-minute range add *"$0.002-0.01 if self-hosted Qwen3-TTS passes the voice gate; $0.01-0.05 with a hosted premium voice (S7)."* Source: [S7](../p5/S7-C.md).

Otherwise SIGN-OFF.

## S3 (B) — CHANGE

1. Magic candidate stack: replace "Apache `Wan2.2-Animate-2-14B` or MIT `Kandinsky 5.0`" with *"Apache-2.0 `Wan2.2-Animate-2-14B`; Kandinsky 5.0 is not a candidate until a video-to-video or depth/pose-conditioned checkpoint is released (current releases: T2V, I2V, T2I, T2I editing; weights licence not stated)."* Same fix in the diagram node `MAG`. Source: [Kandinsky 5 repo](https://github.com/kandinskylab/kandinsky-5).
2. "disqualifying both for enterprise/Sber deployment" → *"Lucy is being removed; LTX-2 needs a paid licence for entities with ≥$10M annual revenue."* LTX-2 isn't barred, just priced. Source: [LICENSE-2](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2).
3. Premiere "~$0.01-0.05/min variable" → *"~$0.002-0.01 with self-hosted Qwen3-TTS, ~$0.01-0.05 with a hosted premium voice (S7)."*
4. Director node: add *"managed Lightning on Cloud.ru (12.20 ₽/M tokens) as the pilot base case"*. Source as S1.

## S4 (B) — CHANGE

1. Replace "**MIT** `MoCapAnything` ([GitHub](https://github.com/phongdaot/MocapAnything) …)" with *"`MoCapAnything V2` clean reimplementation (code and V2 weights MIT; RMBG-1.4 and Truebones Zoo data under their own terms, to be cleared in the licence register before any product use)"*, in §2 and in the §3 table. Source: [repo](https://github.com/phongdaot/MocapAnything).
2. "bipedal 300 kg cartoon Bear": mark `[unsourced]` or drop the number.

Otherwise SIGN-OFF.

## S5 (B) — CHANGE

1. "dynamic generation capped at `$2`" → *"a durable runtime allowance of 10,000 characters (~$1.00)"*. Source: [voice-integration README](../../docs/voice-integration/README.md) ("Maximum runtime allowance, 10,000 characters | $1.00000").
2. "public voice-cloning bills/guidance treat recorded speech with strict consent scrutiny" → *"the government stated that under current law recording a citizen's voice is biometric processing allowed only with consent (RTVI); counsel must classify each workflow under Art. 11's identification purpose (S6)."* Source: [RTVI](https://rtvi.com/news/v-kabmine-ne-podderzhali-zakonoproekt-o-zashhite-golosa-ot-nejroseti-i-moshennikov/), [Art. 11](https://www.consultant.ru/document/cons_doc_LAW_61801/7336c78762a98b5f4f698b8c3800dca1111acc16/).
3. Adult performer "$500-1,500 est." → add `[unsourced]`.

## S6 (A) — CHANGE

In the Fact paragraph that names the managed GigaChat 4 37B rates, add: *"The same tariff lists managed GigaChat3-10B-A1.8B (Lightning) at 12.20 ₽/M tokens in and out, about one-sixth of 37B's cost per paragraph."* In the selection paragraph, compare managed Lightning, managed 37B and self-hosted Lightning. Source: [Cloud.ru PDF items 153-154](https://cdn.cloud.ru/docs/legal/tariffs/evolution/current-version/foundation-models.pdf). Otherwise SIGN-OFF; the child-data boundary and safety gate are the strongest text in the report.

## S8 (B) — CHANGE

1. W0-2 bake-off: remove "`MIT Kandinsky 5.0` restyle" (same evidence as S3.1).
2. W7-10 cash column: replace "Pilot GPU (`H100`/`L4`): `$1,500-$2,200/mo`" with *"TTS GPU (one L4): ~$320-500/mo; director on managed Lightning, pay-per-token, no dedicated H100 in the pilot (S7)."* Source: [S7](../p5/S7-C.md), [RunPod L4](https://www.runpod.io/gpu-models/l4).
3. §2 budget risk: cite managed Lightning (12.20 ₽/M) alongside the 37B example.
4. W7-10 motion: "MIT MoCapAnything" → as S4.1.

## S9 (A) — CHANGE

1. Add a column **"Option both non-authors backed (P4)"** so each BAKE-OFF row shows which option it tests first: C for `product_scope`, `world_and_assets`, `behavior_direction_llm`; B for `voice_tts_cloning`; A for `character_models_rigs`, `motion`, `rendering_realtime_vs_video_gen`, `lip_sync`, `footage_data_extraction`, `training_finetuning`; none for `hosting_serving_cost` and `roadmap_first_90_days`. Source: the ballots in [p4/](../p4/), recomputed by me and matching [TALLY.md](../p4/TALLY.md).
2. `behavior_direction_llm` interim decision: add "managed Lightning (Cloud.ru, 12.20 ₽/M)" as a third arm. Source as S1.
3. `hosting_serving_cost` gate: S9 asks for one threshold. I propose **typical ≤$0.55 and heavy ≤$1.50 per kid-month variable**, as in my ballot and S7.
4. `training_finetuning` dissent cell: "C still proposes teacher/style adaptation earlier" is fair, but add that C's own kill test (p3/C-revision.md) stops adaptation unless it beats retrieval on the RU eval. In practice C is retrieval-first too.

## S10 (A) — SIGN-OFF

## TALLY.md — correct, one interpretation note

I recomputed every count from the ballots and P2 JSON blocks (audit rates, SRI, section assignment order, task winners). All match TALLY.md. **Interpretation note:** §5 of the protocol (which C wrote) doesn't say whether DECIDED takes precedence over BAKE-OFF when both non-authors back one option but someone asked for a test. B read "any test → BAKE-OFF". The other reading would make 10 more areas DECIDED, three of them in C's favour, so I don't ask for any verdict to change; S9.1 above records the vote leaders instead.

## DISSENT

None.

## Erratum (appended after reading p6/B-review.md): author response to CHANGEs on C's sections

As author of S2, S7 and S11, I accept every CHANGE in `p6/B-review.md` that targets them: S2 (attribute "regained creative control" as Kuzovkov's contested claim), S7 (label RunPod L4 a non-Russia reference rate, require a domestic GPU quote before Day 30, qualify GigaAM ~$0), and S11 (Art. 11 precision; new-child-actor consent obligations). B's evidence is correct and none of the fixes changes a number or a decision. The SRI can apply them as written.
