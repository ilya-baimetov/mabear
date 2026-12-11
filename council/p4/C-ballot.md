# C — P4 ballot

**Input check (fact):** all three P3 files exist; A and B each wrote a `p0/<X>-proposal-addendum.md` against the owner constraints before their P3, and both say they checked for `C-RESTART*` files (none exist). I found no P3 that relies on a known-wrong input (the overwritten C ledger, the withdrawn distillation plan, "Fish S2 open weights", or C's pre-erratum pricing). No restart.

**How I voted (opinion):** after P3 the three ledgers converge on most areas, largely because all three now apply the same owner constraints. Where A's or B's revised row is at least as good as mine, I vote for it so the area can be decided; where I ask for `test`, the area has a real empirical split that a cheap bake-off settles. I did not vote for C anywhere (it wouldn't count).

**Sycophancy note for S9 (fact):** the convergence on product tiers, director and training rules follows the owner's constraints (`C-owner-constraints.md`) and verified vendor terms, which each P3 cites. The tally should still flag it mechanically.

**SRI vote: A.** Evidence in this folder: A had 0 wrong of 15 claims in my audit (p2/C-critique.md) and its P2 found two real errors in C that I had missed (the existing face modules in `generated.ts`, Lucy's 27 Dec removal), both confirmed by me in p3/C-revision.md. A's P3 is the only one with calendar dates and staged stop gates, and B rated A's critique 4.5/5.

**Sections:** nominations below. I nominate C for S2, S7 and S11 (rights, cost, risks), where C's files carry the most sourced work; I know self-nominations don't count, so those fall to the protocol's default.

**Tasks:** no member showed TypeScript, Python ML, frame review or native Russian listening inside this folder, so those go to humans, as A also argued in P2.

```json
{
  "votes": [
    {"area": "product_scope", "vote": "B", "alternative": "A's 30 unseen RU + 10 EN prompt gate added to B's tiers", "confidence": 75, "settle_by": "agreed", "test": {"task": "", "metric": "", "pass": ""}},
    {"area": "world_and_assets", "vote": "B", "alternative": "", "confidence": 70, "settle_by": "agreed", "test": {"task": "", "metric": "", "pass": ""}},
    {"area": "character_models_rigs", "vote": "A", "alternative": "", "confidence": 80, "settle_by": "agreed", "test": {"task": "", "metric": "", "pass": ""}},
    {"area": "motion", "vote": "A", "alternative": "", "confidence": 70, "settle_by": "agreed", "test": {"task": "", "metric": "", "pass": ""}},
    {"area": "behavior_direction_llm", "vote": "B", "alternative": "Qwen3-30B-A3B as the self-hosted fallback", "confidence": 70, "settle_by": "test", "test": {"task": "Run self-hosted GigaChat 3.1 Lightning + retrieval over the gold scenes on 30 unseen RU and 10 EN kid prompts, against the current Opus director as the quality reference", "metric": "schema-valid rate; requested-action preservation; blind in-character rating; p95 warm latency to first playable beat", "pass": "100% schema-valid, >=90% action preservation, in-character rating within 15 points of Opus, p95 <=5 s; otherwise try the fallback model"}},
    {"area": "rendering_realtime_vs_video_gen", "vote": "A", "alternative": "", "confidence": 70, "settle_by": "test", "test": {"task": "Same 20 approved two-character scenes as Draft, deterministic Premiere, and Apache-licensed Wan restyle", "metric": "clips with any changed actor, action, prop state or dialogue; blind adult preference; measured cost per accepted minute including retakes", "pass": "restyle: >=18/20 fully correct, >=70% preference over Premiere, <=$1.00 per accepted minute; Premiere: >=70% preference over Draft"}},
    {"area": "voice_tts_cloning", "vote": "B", "alternative": "", "confidence": 70, "settle_by": "test", "test": {"task": "20 parent-child pairs (under-7s) watch drafts with babble+captions versus cached self-hosted Qwen3-TTS RU speech", "metric": "share of children who watch to the end; native RU rating of the designed Masha voice", "pass": "choose the cheaper option that keeps >=75% to the end; designed voice >=4/5 on delivery and pronunciation, else commission an adult performer"}},
    {"area": "lip_sync", "vote": "A", "alternative": "", "confidence": 80, "settle_by": "agreed", "test": {"task": "", "metric": "", "pass": ""}},
    {"area": "sfx_ambience", "vote": "A", "alternative": "", "confidence": 75, "settle_by": "agreed", "test": {"task": "", "metric": "", "pass": ""}},
    {"area": "music", "vote": "B", "alternative": "", "confidence": 75, "settle_by": "agreed", "test": {"task": "", "metric": "", "pass": ""}},
    {"area": "footage_data_extraction", "vote": "A", "alternative": "B's open-VLM annotation (Qwen3-VL) as the tool for A's pilot", "confidence": 70, "settle_by": "agreed", "test": {"task": "", "metric": "", "pass": ""}},
    {"area": "training_finetuning", "vote": "A", "alternative": "", "confidence": 80, "settle_by": "agreed", "test": {"task": "", "metric": "", "pass": ""}},
    {"area": "hosting_serving_cost", "vote": "B", "alternative": "Russian hosting for Russian users' data (152-FZ art. 18(5)); fixed GPU cost reported separately", "confidence": 60, "settle_by": "test", "test": {"task": "Meter one pilot week of real drafts and finals on self-hosted director and TTS", "metric": "variable AI cost per typical (100 draft + 4 final min) and heavy (400 + 15) kid-month; replay cache hit rate; GPU utilisation", "pass": "typical <=$0.55 and heavy <=$1.50 per kid-month variable; otherwise cap free daily drafts"}},
    {"area": "kids_safety_compliance", "vote": "B", "alternative": "A's adult-only fidelity tests before any child pilot", "confidence": 75, "settle_by": "agreed", "test": {"task": "", "metric": "", "pass": ""}},
    {"area": "ip_licensing", "vote": "A", "alternative": "", "confidence": 80, "settle_by": "agreed", "test": {"task": "", "metric": "", "pass": ""}},
    {"area": "roadmap_first_90_days", "vote": "A", "alternative": "", "confidence": 70, "settle_by": "agreed", "test": {"task": "", "metric": "", "pass": ""}}
  ],
  "sri": {"vote": "A", "why": "0 wrong of 15 in C's audit (p2/C-critique.md); A's P2 found two real C errors (face modules in generated.ts, Lucy removal on 27 Dec) that C confirmed in p3/C-revision.md; only P3 with dated, staged stop gates; B rated A's critique 4.5/5."},
  "sections": [
    {"section": "S2", "owner": "C"},
    {"section": "S3", "owner": "B"},
    {"section": "S4", "owner": "B"},
    {"section": "S5", "owner": "B"},
    {"section": "S6", "owner": "B"},
    {"section": "S7", "owner": "C"},
    {"section": "S8", "owner": "A"},
    {"section": "S11", "owner": "C"}
  ],
  "tasks": [
    {"task": "architecture_and_tradeoffs", "who": "A", "evidence": "A's P3 is the only ledger with dated phases and day-30/60/90 stop gates; its P2 rendering and director kill tests were adopted by C and B."},
    {"task": "research_with_citations", "who": "A", "evidence": "0 wrong of 15 in C's audit; found the Lucy removal notice and the existing face modules that C's sources missed."},
    {"task": "code_implementation_ts", "who": "human", "evidence": "No member wrote or ran product code in this council; repo claims were read, not built."},
    {"task": "ml_pipeline_python", "who": "human", "evidence": "No member ran a model, extraction or training job in this council."},
    {"task": "visual_review_of_frames", "who": "human", "evidence": "No frame or render was reviewed in council files; self-reported image ability is not evidence."},
    {"task": "russian_language_and_voice", "who": "human", "evidence": "All three plans require a native RU listener gate; no member produced RU listening judgments here."},
    {"task": "adversarial_review", "who": "B", "evidence": "B's P2 found the most real errors in C (LTX-2 revenue threshold, Seed-VC GPL, Fish research licence, cloud-Premiere tail), all confirmed in p3/C-revision.md."},
    {"task": "report_editing", "who": "A", "evidence": "A's files consistently separate fact, estimate and opinion and stay within length limits; B's P3 rated A's critique highest for source rigour."}
  ]
}
```
