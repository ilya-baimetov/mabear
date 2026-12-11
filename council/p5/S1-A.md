# S1 — Executive summary and thesis

**Opinion — recommendation:** Build a Russian-first scene director on the existing editable 3D engine. Improve the performances children see and hear: Masha's facial expression, character-specific movement, delivery, gaze, reaction timing and synchronized sound. Use episode footage as a rights-cleared reference and evaluation collection; do not presume it recovers production rigs or grants training permission. This is the strongest next prototype bet, not a promise of series-level fidelity.

**Owner requirements:** Russian primary, English second; GigaChat or an economical open-weight director for Russia; free real-time drafts and noticeably better finals on a $2–5/month product with allowances/credits; only finals may enter the community library. No training on Opus/GPT/Gemini outputs, including derived labels. Actual series child performers must never be cloned. [Constraints](../C-owner-constraints.md), [A addendum](../p0/A-proposal-addendum.md), [protocol](../PROTOCOL.md)

| Order | Build (opinion) | Evidence of success: proposed gate |
|---|---|---|
| 1 | One house-entrance scene with existing assets as control; meters and rights/data boundaries | Baseline recorded; each input/model/asset has a permitted-use record |
| 2 | Bounded Masha face commission, actual-audio mouth timing, expressive RU voice and reviewed acting clips | At least 70% paired adult preference for the improved face/performance; native RU delivery at least 4/5 |
| 3 | GigaChat/open director plus reviewed comedy-beat retrieval; text and consent-gated push-to-talk | 30 unseen RU prompts plus 10 EN regressions: all plans schema-valid, at least 90% requested-action preservation; warm p95 first playable beat target ≤5 seconds |
| 4 | Free budgeted Draft and deterministic Final sharing the same approved timeline | Final visibly preferred without changing action/dialogue/state; all new inference and retries metered |
| 5 | Optional neural finishing and closed-pilot readiness | Neural clips pass at least 18/20 correctness cases and visual preference/cost gates; launch also requires rights and child-data approval |

**Fact — current baseline:** The repository already enables generated character performance; it is not a blank procedural prototype. Two concrete gaps remain visible in source: uniformly distributed text-derived visemes and a fixed happy TTS emotion. [Asset loader](../../src/engine/assets.ts), [visemes](../../src/compiler/dialogue.ts), [speech request](../../src/shared/speech.ts)

**Opinion — rendering:** Keep world state and approved direction in the engine. Store a versioned timeline with pinned assets/compiler/engine and recorded audio. A final upgrades presentation; it must not invent new direction. Neural finishing is a bake-off, not a dependency. Geometry-conditioned generation is not a guarantee of correct limbs, contacts or continuity. [Wan technical description](https://arxiv.org/html/2509.14055v1)

**Estimate — spending:** A staged 90-day planning envelope is **$7,000–37,000 cash**, excluding rights fees, taxes and founder engineering. Basis: 120–240 artist hours, 16–40 sound/performer hours, 8–20 counsel hours, and $200–900 experiments/pilot infrastructure, at explicitly assumed rates; none is a vendor quote. Founder engineering is an additional 320–480-hour workload. Stop after the bounded trials if they fail. [Assumptions](../p3/A-revision.md)

**Estimate — economics:** Initial variable-AI targets are $0.001/new draft minute and $0.01–0.05/ordinary final minute, not achieved prices or full service costs. Typical 100 draft + 4 final minutes implies $0.14–0.30 before fixed capacity, moderation, storage, support, payments and licensing. Heavy 400+15 implies $0.55–1.15. These estimates require metering and free-inference/paid-final limits; “free drafts” cannot mean unlimited paid inference. S7 must retain all three workload levels and fixed-cost allocation. [A assumptions](../p0/A-proposal-addendum.md)

**Opinion:** Compare an eligible managed GigaChat route with self-hosting before reserving a GPU. Current Cloud.ru pricing provides a real alternative; possible free Sber access remains upside only. [Current tariff evidence](../p4/A-current-api-price.md)

**Opinion — outcome by March 13, 2027:** A defensible fidelity/cost decision and, only if all gates pass, closed-pilot readiness. Public child launch, full episodes, companion memory and games are later decisions. The council elected **A as SRI**; **B** reviews adversarially and **C** edits the report. Technical execution and native listening assignments remain conditional on actual work evidence. [Tally](../p4/TALLY.md)
