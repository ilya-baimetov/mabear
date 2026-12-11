# C — P8 red team of FINAL v1 (lens: strategy and rights)

**Input check (fact):** `FINAL/DONE`, `FINAL/ROADMAP-REPORT.md` and `FINAL/SRI-BRIEF.md` exist; no `C-RESTART*`. **Process note:** `PROTOCOL-AMENDMENT-1.md` says it was "written by member C". This C session did not write it; I follow it as the owner's instruction relayed by the session that started me. Labels: **fact**, **estimate**, **opinion**.

## Pre-mortem: it is December 2027 and MaBear failed. The most likely reasons (opinion)

1. **Ilya couldn't sell what he built.** The prototype was made "under contract for Animaccord"; the contract gave Animaccord the work product or barred showing it to others, and the Sber pitch collapsed or triggered a dispute (C-4).
2. **Free drafts weren't cheap.** The real director prompt is ~20k tokens, not 2k; on a managed endpoint with no cache pricing, each typical kid cost more than a subscription could carry (C-1).
3. **There was no way to charge Russian kids.** The model assumed an app-store 15-30% cut, but Google Play billing has been paused in Russia since 2022, and no payment rail was chosen (C-2).
4. **One beautiful scene, no product.** The 90 days proved a face and a voice on one house entrance, while nothing measured whether kids could make many episodes or would come back (C-8).
5. **Sanctions or vendor eligibility killed the stack late** because the base-case vendor and model sit next to an SDN-listed bank and nobody checked the chain early (C-3).
6. **The court case moved, and nobody was watching** the case number (C-5).

## Findings (11; 7 against C's own sections S2, S7, S11)

**C-1 (S7, BLOCKER, own).** S7 prices a draft paragraph at "2,000 input + 600 output" tokens. Measured: the deployed director sends a cached system prefix of 19,576 tokens plus ~784-815 uncached input tokens per paragraph and returns 528-938 output tokens ([kitchen-bench summary](../../docs/kitchen-bench/director/summary.json); Haiku smoke run: 17,653-token prefix, [director-smoke](../../docs/expansion/director-smoke.json)). Cloud.ru lists cache-read prices only for partner models; the GigaChat rows have none ([tariff PDF](https://cdn.cloud.ru/docs/legal/tariffs/evolution/current-version/foundation-models.pdf)). **Estimate:** ~21k tokens × 12.20 ₽/M ≈ 0.26 ₽ ≈ $0.003 per paragraph, ~$0.009 per newly directed minute, ~$0.9 per typical kid-month. That's above the $0.55 ceiling, and S1's $0.001-per-draft-minute target fails. Tokenizers differ (Russian text may tokenise more efficiently on GigaChat), so this is a range, not a measurement. **Fix:** re-price S7 with measured token counts; make prompt compaction (target ≤4k tokens, only the characters, places and rules a request needs) a Phase 1 task; compare serving routes that cache the prefix (self-hosted with automatic prefix caching, or a managed endpoint that bills cache reads) and redo the managed-vs-self-hosted crossover; S1 and the S9 hosting row inherit the correction.

**C-2 (S7, MAJOR, own).** "15-30% platform deduction" doesn't apply to Russia. Google Play paused its billing for users in Russia on 10 March 2022, and since 2 August 2022 its billing requirement doesn't apply to apps accepting payments from users in Russia ([Play Console help](https://support.google.com/googleplay/android-developer/answer/11950272?hl=en)). **Fix:** model Russia with a quoted payment rail (Sber channel billing, RuStore or card acquiring; fees to be quoted) and keep the store cut only for a non-Russia variant.

**C-3 (S7 and S2, MAJOR, own).** S7 makes managed Lightning on Cloud.ru the first cost candidate without a sanctions qualifier. The GigaChat models are published by Sber's team ([ai-sage](https://huggingface.co/ai-sage)); Cloud.ru was SberCloud, and reporting says Sber left its founders in May 2022 ([ruwiki, secondary](https://ru.ruwiki.ru/wiki/%D0%9E%D0%B1%D0%BB%D0%B0%D1%87%D0%BD%D1%8B%D0%B5_%D1%82%D0%B5%D1%85%D0%BD%D0%BE%D0%BB%D0%BE%D0%B3%D0%B8%D0%B8_(%D0%BA%D0%BE%D0%BC%D0%BF%D0%B0%D0%BD%D0%B8%D1%8F))); Sberbank is SDN-listed ([OFAC](https://ofac.treasury.gov/recent-actions/20220406)). Whether paying Cloud.ru for a Sber model is a problem depends on who the operator is and on current ownership; neither is established. **Fix:** S7 labels the managed route "subject to sanctions counsel (current ownership of Cloud.ru's operator; GigaChat licence chain)" and keeps open weights on non-Sber infrastructure as the fallback. Not legal advice.

**C-4 (S2, BLOCKER, own).** The repo calls MaBear a "Confidential prototype built under contract for Animaccord. Not for public release" ([CLAUDE.md](../../CLAUDE.md)), while the client deck pitches the same prototype as a Sber product ([C's P0](../p0/C-proposal.md)). S2 only notes that the line doesn't establish permissions. It misses the bigger risk: Ilya's own obligations, meaning who owns the MaBear code and assets, confidentiality, exclusivity, and whether showing it to Sber or Studio MiM breaches the contract. If Animaccord owns the work product, the "sell the platform to any owner" strategy fails. **Fix:** item 1 of the Day 14 counsel memo is Ilya's Animaccord contract (work-product ownership, confidentiality, non-compete, permission to demo elsewhere); until cleared, no Masha content and no Animaccord-funded code in any third-party demo.

**C-5 (S2, MAJOR, own).** S2 says "the latest case disposition has not been independently confirmed" but gives no way to check. The suit is case No. 02-7637/2026 at Moscow's Kuzminsky district court, set for 19 October; the 2010 licence ended in 2025 ([Pravo.ru](https://pravo.ru/news/265581/)). **Fix:** add the case number and a Day 1 task: check the court's case card and record the outcome and next hearing date.

**C-6 (S11, MAJOR, own).** S11's risk table omits four risks this red team found: Ilya's Animaccord contract (C-4), payment rails in Russia (C-2), sanctions status of the managed vendor (C-3), and dependence on one channel (Sber) for distribution, child IDs and studio sources. Its decision list omits "who owns MaBear's code?" and "which pack is shown at the Sber workshop?". **Fix:** add all of them with triggers.

**C-7 (S11 and S2, MAJOR, own).** No guidance for the business event that prompted this work: a Sber pitch (the deck's "Ставка 1" and a 90-minute workshop, per C's P0). **Fix:** add a short "Sber workshop" box: demo the engine with a cleared or non-Masha pack; show Masha only as private research if counsel allows; correct the deck's claim that diffusion "failed" at OpenAI (reporting cites a business refocus and weak demand, [PetaPixel](https://petapixel.com/2026/03/24/openai-kills-sora-and-loses-disneys-1b-investment/)); pitch the platform with a Soyuzmultfilm pack as pipeline proof.

**C-8 (S1 and S8, MAJOR).** Fit with the owner's goal ([C-owner-constraints](../C-owner-constraints.md): a community episode library, then games, on $2-5/month). The 90-day gates measure one scene's fidelity and the director's validity, but nothing checks that kids can make many watchable episodes or would come back. **Fix:** add a Day 60 breadth gate (≥70% of 50 unseen kid-style RU prompts play acceptably with no new authored clips; A proposed this threshold in its P3 `product_scope` row) and a Day 90 adult-proxy engagement measure (episodes made per tester per week). Run breadth alongside the single-scene fidelity work, not after it.

**C-9 (S6, MAJOR).** Russian operator duties beyond localisation are missing: 152-FZ art. 22 requires an operator to notify the regulator before processing personal data, with listed exceptions ([art. 22](https://www.consultant.ru/document/cons_doc_LAW_61801/d996966e22e1320c9de1ab82d9f6be12c3d9d765/)); consent for a minor comes from the legal representative under art. 9 ([art. 9](https://www.consultant.ru/document/cons_doc_LAW_61801/6c94959bc017ac80140621762d2ac59f6006b08c/)). **Fix:** add both to S6's "required proof before child pilot" table.

**C-10 (S7, MINOR, own).** "1 MB audio per minute" understates storage: the speech request asks for MP3 at 256,000 bit/s, about 1.9 MB per minute of audio ([speech.ts](../../src/shared/speech.ts)). **Fix:** use ~2 MB/min or re-encode stored finals at a lower speech bitrate.

**C-11 (S9, MINOR).** The `hosting_serving_cost` row's interim decision inherits C-1's understated token count. **Fix:** after C-1, mark the draft-cost target "unproven pending measured prompt size".

**What I checked and found holding (opinion):** S2's product rules and licence register, S6's child-data controls, S8's dates and tranche logic, and S11's "Day 90 may end in do not launch" all hold against my lens. S7's per-token arithmetic is correct for its stated assumptions; the assumptions are what fail (C-1, C-2).

## The 10 hardest questions Ilya is likely to ask

| # | Question | Status | Where |
|---|---|---|---|
| 1 | Who owns MaBear's code, and can I show it to Sber while under contract for Animaccord? | GAP | S2, S11 (C-4) |
| 2 | What does one kid really cost per month on the Russian stack? | GAP (S7 understates; C-1) | S7 |
| 3 | How do Russian kids actually pay? | GAP (C-2) | S7 |
| 4 | Can I use Sber's models and Cloud.ru without sanctions exposure? | GAP (C-3) | S2, S7 |
| 5 | Can Masha be shown or shipped at all in 2027? | ANSWERED (conditional on counsel) | S2 |
| 6 | Is GigaChat good enough to direct in Russian? | ANSWERED (test defined, result pending) | S6, S8 |
| 7 | Will kids see a difference between Draft and Final? | ANSWERED (gate defined, unmeasured) | S3, S8 |
| 8 | What do I spend, and what do I know by Day 30? | ANSWERED | S1, S8 |
| 9 | Is it legal and safe for kids to share episodes? | ANSWERED in part (operator notification missing; C-9) | S6 |
| 10 | When do community episodes become games? | ANSWERED (deferred past 90 days) | S8 |

```json
{"findings": [
 {"id": "C-1", "section": "S7", "severity": "BLOCKER", "quote": "2,000 input+600 output tokens/new paragraph", "problem": "Measured director prompt is a ~19.6k-token cached prefix plus ~800 input and 528-938 output tokens per paragraph; Cloud.ru lists no cache price for GigaChat, so draft cost is ~8x higher and typical kids exceed the $0.55 ceiling.", "evidence": ["../../docs/kitchen-bench/director/summary.json", "../../docs/expansion/director-smoke.json", "https://cdn.cloud.ru/docs/legal/tariffs/evolution/current-version/foundation-models.pdf"], "fix": "Re-price with measured tokens; Phase-1 prompt compaction to <=4k tokens; compare prefix-caching routes and redo the crossover; propagate to S1 and S9."},
 {"id": "C-2", "section": "S7", "severity": "MAJOR", "quote": "assumed15–30% platform deduction", "problem": "Google Play billing is paused for users in Russia and its billing requirement doesn't apply there; Russian payments need another rail.", "evidence": ["https://support.google.com/googleplay/android-developer/answer/11950272?hl=en"], "fix": "Model Russia with a quoted payment rail (Sber, RuStore or acquiring); keep store cut for non-Russia only."},
 {"id": "C-3", "section": "S7", "severity": "MAJOR", "quote": "The managed10B route is the first cost candidate", "problem": "No sanctions qualifier although GigaChat is Sber's and Cloud.ru was SberCloud; operator status and current ownership unestablished.", "evidence": ["https://ofac.treasury.gov/recent-actions/20220406", "https://huggingface.co/ai-sage", "https://ru.ruwiki.ru/wiki/%D0%9E%D0%B1%D0%BB%D0%B0%D1%87%D0%BD%D1%8B%D0%B5_%D1%82%D0%B5%D1%85%D0%BD%D0%BE%D0%BB%D0%BE%D0%B3%D0%B8%D0%B8_(%D0%BA%D0%BE%D0%BC%D0%BF%D0%B0%D0%BD%D0%B8%D0%B8)"], "fix": "Mark managed route subject to sanctions counsel; keep open weights on non-Sber infrastructure as fallback."},
 {"id": "C-4", "section": "S2", "severity": "BLOCKER", "quote": "a historical repository reference to an Animaccord contract do not establish this project's current permissions", "problem": "Misses Ilya's own contractual obligations to Animaccord (work-product ownership, confidentiality, exclusivity) that could bar pitching or selling MaBear to Sber or others.", "evidence": ["../../CLAUDE.md", "../p0/C-proposal.md"], "fix": "Day-14 counsel memo item 1: Ilya's Animaccord contract; no Masha content or Animaccord-funded code in third-party demos until cleared."},
 {"id": "C-5", "section": "S2", "severity": "MAJOR", "quote": "the latest case disposition has not been independently confirmed here", "problem": "No way to check is given although the case number is public.", "evidence": ["https://pravo.ru/news/265581/"], "fix": "Add case No. 02-7637/2026 (Kuzminsky district court) and a Day-1 task to check and record the outcome."},
 {"id": "C-6", "section": "S11", "severity": "MAJOR", "quote": "Decisions reserved for Ilya", "problem": "Risk table and decision list omit the Animaccord contract, Russian payment rails, managed-vendor sanctions status and single-channel dependence; no 'who owns the code' or 'which pack at Sber' decision.", "evidence": ["../../CLAUDE.md", "https://support.google.com/googleplay/android-developer/answer/11950272?hl=en", "https://ofac.treasury.gov/recent-actions/20220406"], "fix": "Add the four risks with triggers and the two decisions."},
 {"id": "C-7", "section": "S11", "severity": "MAJOR", "quote": "Which IP pack, current counterparty, intended uses and territories are permissible?", "problem": "No guidance for the Sber workshop: what to demo, what deck claims to correct.", "evidence": ["../p0/C-proposal.md", "https://petapixel.com/2026/03/24/openai-kills-sora-and-loses-disneys-1b-investment/"], "fix": "Add a Sber-workshop box: cleared or non-Masha pack, Masha only as private research if cleared, correct the Sora causation, pitch platform + Soyuzmultfilm pipeline proof."},
 {"id": "C-8", "section": "S8", "severity": "MAJOR", "quote": "The deliverable is a measured prototype/readiness decision", "problem": "No gate measures episode breadth or return use, which the owner's community-library goal depends on.", "evidence": ["../C-owner-constraints.md", "../p3/A-revision.md"], "fix": "Add Day-60 breadth gate (>=70% of 50 unseen kid-style RU prompts playable without new clips) and a Day-90 adult-proxy engagement measure; run in parallel with the scene work."},
 {"id": "C-9", "section": "S6", "severity": "MAJOR", "quote": "Counsel must approve the actual launch jurisdiction", "problem": "Operator notification to the regulator (152-FZ art. 22) and representative consent for minors (art. 9) are missing from the child-pilot proofs.", "evidence": ["https://www.consultant.ru/document/cons_doc_LAW_61801/d996966e22e1320c9de1ab82d9f6be12c3d9d765/", "https://www.consultant.ru/document/cons_doc_LAW_61801/6c94959bc017ac80140621762d2ac59f6006b08c/"], "fix": "Add both rows to the required-proof table."},
 {"id": "C-10", "section": "S7", "severity": "MINOR", "quote": "1MB audio/minute", "problem": "Speech is requested as MP3 at 256 kbit/s, ~1.9 MB per audio minute.", "evidence": ["../../src/shared/speech.ts"], "fix": "Use ~2 MB/min or re-encode stored finals at a speech bitrate."},
 {"id": "C-11", "section": "S9", "severity": "MINOR", "quote": "Meter three usage levels, fixed capacity and retries; cap free inference", "problem": "Interim decision rests on the understated draft token count (C-1).", "evidence": ["../../docs/kitchen-bench/director/summary.json"], "fix": "Mark the draft-cost target unproven pending measured prompt size."}
],
"questions": [
 {"q": "Who owns MaBear's code, and can I show it to Sber while under contract for Animaccord?", "status": "GAP", "where": "S2"},
 {"q": "What does one kid really cost per month on the Russian stack?", "status": "GAP", "where": "S7"},
 {"q": "How do Russian kids actually pay?", "status": "GAP", "where": "S7"},
 {"q": "Can I use Sber's models and Cloud.ru without sanctions exposure?", "status": "GAP", "where": "S2"},
 {"q": "Can Masha be shown or shipped at all in 2027?", "status": "ANSWERED", "where": "S2"},
 {"q": "Is GigaChat good enough to direct in Russian?", "status": "ANSWERED", "where": "S6"},
 {"q": "Will kids see a difference between Draft and Final?", "status": "ANSWERED", "where": "S8"},
 {"q": "What do I spend, and what do I know by Day 30?", "status": "ANSWERED", "where": "S8"},
 {"q": "Is it legal and safe for kids to share episodes?", "status": "ANSWERED", "where": "S6"},
 {"q": "When do community episodes become games?", "status": "ANSWERED", "where": "S8"}
]}
```

## Addendum (appended 2026-12-11 after P10): technical supplement under the current amendment lens

**Why (fact):** `PROTOCOL-AMENDMENT-1.md` was revised at 04:05 local, after I had read it and while I was writing the file above. The revised text gives C the **ML, data and generation quality** lens and requires at least 6 technical findings and 5 one-day spikes. A asked for this supplement in `A-P8-protocol-note.md` and `A-P10-integration-note.md`. The original findings above stay as written; these are added. They're checked against FINAL2, which A asked us to review before sign-off.

### Technical findings (C-12 to C-18)

**C-12 (S4 and S9, MAJOR, fidelity measurement).** The face gate ("20 held-out scenes × 3 independent adult raters … majority preference on ≥14/20 scenes") measures *preference over the current face*, not *likeness to the series*. With three raters per scene, a scene's "majority" is one rater's swing. Under a coin-flip null, P(≥14 of 20) ≈ 0.058, so the gate passes by chance about one time in seventeen, before rater correlation. **Fix:** a reference-anchored two-alternative test ("which clip is closer to this reference?"), ≥10 raters, randomised side, report the Wilson lower bound (pass if >50%) and inter-rater agreement. Using series reference frames with raters is itself an internal use that needs S2 clearance; otherwise use the bible's approved turnarounds as the reference.

**C-13 (S4, MAJOR, motion data provenance).** S4 says MoCapAnything V2's auxiliary dependencies (BRIA RMBG-1.4, Truebones) "must remain excluded/pinned". If the released V2 weights were trained on Truebones Zoo data, excluding the dataset at runtime doesn't remove its terms from the weights' provenance. The repo says RMBG-1.4 and Truebones "follow their own terms" ([repo](https://github.com/phongdaot/MocapAnything)). **Fix:** the licence register records the training-data terms behind the V2 weights, not only the bundled files. If they're non-commercial, V2 output is analysis-only and the 10-shot comparison uses authored clips as the production path.

**C-14 (S4, MAJOR, annotation quality).** Comedy timing (held reactions, sub-second pauses, cut-on-action) is the reason to annotate episodes, but no source in the report shows that Qwen3-VL localises events to sub-second precision on cartoons; its card advertises long-video understanding, not timestamp accuracy at the needed granularity ([card](https://huggingface.co/Qwen/Qwen3-VL-8B-Instruct)). The pass gate ("<50% full rewrites") would accept labels whose timings are uniformly off. **Fix:** add a timing metric to the pilot: median beat-boundary error against manual labels ≤0.5 s and ≥80% correct action labels; otherwise the VLM only proposes beats and humans time them.

**C-15 (S5, MAJOR, voice consistency).** VoiceDesign creates a voice from a text description per request. A Masha-like voice must stay the same child across thousands of lines and many sessions, and nothing in S5 locks it. **Fix:** design once, save a reference clip (our own synthetic audio, not the series' actors), then synthesise from that saved reference with the checkpoint that supports reference-conditioned speech; gate on speaker consistency across 30 lines plus native RU judgement. Prompts must describe a voice, never name or imitate the series' performers (S2 rule).

**C-16 (S6 and S7, MAJOR, director quality vs cost).** The whole cost case now rests on compressing a ~20k-token prompt to ≤4k for a model with 1.8B active parameters. The current long prompt still produced rule hits on Opus (`no_weapons`, `bear_silent` on the canon prompt, [STATUS](../../docs/STATUS.md)). Compression is likely to raise rule misses on a much smaller model. S6's gate checks schema and intent but has no rule-adherence metric. **Fix:** add rule-adherence to the director gate (rule hits per 40 prompts not worse than the long prompt on the same model), and report long vs compact on each route.

**C-17 (S3, MAJOR, restyle quality).** The Magic gate tests "two-character contact/edit" clips, but Wan2.2-Animate-2 is documented as animating or replacing a character from a reference image with a driving video ([card](https://huggingface.co/Wan-AI/Wan2.2-Animate-2-14B), [paper](https://arxiv.org/html/2509.14055v1)). The report doesn't state how two distinct characters keep their identities in one pass, or how clips longer than one generation window are stitched without identity drift. **Fix:** the 5-clip screening spike must include at least two two-character clips of ≥10 s, with identity checked at the stitch points.

**C-18 (S5, MINOR, alignment input).** The MFA spike aligns TTS output against its own input text, which is right. Russian stress and ё matter for both TTS and the aligner's dictionary, and kids' prompts are full of names and onomatopoeia that dictionaries lack. **Fix:** add stress-marked text and out-of-dictionary words to the 20-line spike set; count OOV fallbacks.

**Checked and holding (opinion):** S5's exclusion of Audio2Face from any Russian route (export-control clause) and its manual-timing fallback; S4's ban on SMPL-based estimators in production and its separation of observed and inferred labels; S4's whole-episode splits; S3's exclusion of Kandinsky 5.0; S5's Demucs limitation. TransNetV2 on flat-coloured cartoons is unbenchmarked, but S4's manual cut marking covers the failure.

### Five one-day spikes (riskiest technical choices)

| # | Choice | Experiment (≤1 day) | Pass, fixed in advance |
|---|---|---|---|
| 1 | Compact director prompt | Existing 6-prompt eval plus 20 RU prompts, long vs ≤4k-token prompt, on managed 10B (and open 3.1 if available); count billed tokens | 100% schema-valid; ≥90% intent; rule hits not above the long prompt's; measured input ≤4k tokens |
| 2 | Face-gate instrument validity | Run the rating protocol on current face vs a deliberately degraded copy with 6 raters | Protocol picks the intact face in ≥90% of trials; inter-rater agreement reported |
| 3 | Locked designed voice | Design one voice, save reference, synthesise 30 RU lines from it | Native panel: same child across all 30 lines ≥4/5; 0 mispronounced words; speaker-embedding similarity reported |
| 4 | VLM beat timing | Qwen3-VL on one cleared 10-minute segment vs manual labels | Median boundary error ≤0.5 s; ≥80% action labels correct; ≤50% beats rewritten |
| 5 | MoCapAnything V2 on our rigs | 5 Masha + 5 Bear cleared shots, retargeted to current rigs; licence register entry for the weights' training data | Licence clears commercial use, and ≥6/10 shots usable after ≤2 h cleanup each with planted-foot drift <5% |

### Response to A's P10 requests to C (`A-P10-integration-note.md`)

I accept all five: the conditional Masha-private fallback in S2; Sber child ID is identity, not guardian consent; Qwen3-30B-A3B is candidate-only; a 100-user fixed-capacity row; and A's correction that "every route exceeds $1.50 for heavy users" overstated, since the compact lower bound ($1.23) is below it. A's budget-derived cap formula replaces my "~10 a day" example. FINAL2 already reflects these.

```json
{"findings": [
 {"id": "C-12", "section": "S4", "component": "face evaluation gate", "severity": "MAJOR", "quote": "20 held-out scenes × 3 independent adult raters … >= 14/20", "problem": "Measures preference over the current face, not likeness; 3 raters per scene is noisy; ~6% chance pass under a coin-flip null.", "evidence": ["../p5/S4-B.md"], "fix": "Reference-anchored 2AFC, >=10 raters, randomised side, Wilson lower bound >50%, inter-rater agreement; reference set cleared under S2."},
 {"id": "C-13", "section": "S4", "component": "MoCapAnything V2", "severity": "MAJOR", "quote": "auxiliary dependencies (BRIA RMBG-1.4, Truebones) carry separate terms that must remain excluded/pinned", "problem": "Excluding a dataset at runtime doesn't remove its terms from the provenance of weights trained on it.", "evidence": ["https://github.com/phongdaot/MocapAnything"], "fix": "Register the training-data terms behind the V2 weights; if non-commercial, treat V2 output as analysis-only."},
 {"id": "C-14", "section": "S4", "component": "Qwen3-VL annotation", "severity": "MAJOR", "quote": "< 50% full BeatScript rewrites", "problem": "No evidence of sub-second temporal localisation on cartoons; the gate accepts uniformly mistimed labels.", "evidence": ["https://huggingface.co/Qwen/Qwen3-VL-8B-Instruct"], "fix": "Add median boundary error <=0.5 s and >=80% action-label accuracy to the pilot gate."},
 {"id": "C-15", "section": "S5", "component": "Qwen3-TTS VoiceDesign", "severity": "MAJOR", "quote": "Primary self-hosted RU/EN Final candidate + cached Draft candidate", "problem": "Designed voices are generated per request; nothing locks one consistent child voice across lines and sessions.", "evidence": ["https://github.com/QwenLM/Qwen3-TTS", "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign"], "fix": "Design once, save a synthetic reference, synthesise from it; gate on 30-line consistency and native RU rating; describe-only prompts."},
 {"id": "C-16", "section": "S6", "component": "compact director prompt", "severity": "MAJOR", "quote": "<= 4,000 total input tokens", "problem": "Cost case depends on compressing a ~20k prompt for a 1.8B-active model; the director gate has no rule-adherence metric although rule hits occur even on Opus.", "evidence": ["../../docs/STATUS.md", "../../docs/kitchen-bench/director/summary.json"], "fix": "Add rule hits per 40 prompts (not worse than long prompt) to the gate; report long vs compact per route."},
 {"id": "C-17", "section": "S3", "component": "Wan2.2-Animate-2 restyle", "severity": "MAJOR", "quote": "full 20-clip two-character gate", "problem": "Documented as single-character animation/replacement; two-character identity and multi-window stitching unaddressed.", "evidence": ["https://huggingface.co/Wan-AI/Wan2.2-Animate-2-14B", "https://arxiv.org/html/2509.14055v1"], "fix": "Screening spike includes >=2 two-character clips of >=10 s with identity checked at stitch points."},
 {"id": "C-18", "section": "S5", "component": "MFA Russian aligner", "severity": "MINOR", "quote": "Benchmark one pinned candidate: Montreal Forced Aligner", "problem": "Stress, ё, names and onomatopoeia may fall outside the dictionary.", "evidence": ["https://huggingface.co/MontrealCorpusTools/russian_mfa"], "fix": "Include stress-marked and out-of-dictionary words in the 20-line set; count OOV fallbacks."}
],
"spikes": [
 {"choice": "Compact director prompt", "experiment": "6 eval + 20 RU prompts, long vs <=4k prompt on managed 10B (and open 3.1), billed tokens counted", "pass": "100% schema-valid, >=90% intent, rule hits not above long prompt, input <=4k tokens"},
 {"choice": "Face-gate instrument validity", "experiment": "Rating protocol on current face vs degraded copy, 6 raters", "pass": "Intact face picked in >=90% of trials; agreement reported"},
 {"choice": "Locked designed Masha-like voice", "experiment": "Design once, save reference, 30 RU lines from it", "pass": "Same child across lines >=4/5 native; 0 mispronounced words; similarity reported"},
 {"choice": "Qwen3-VL beat timing", "experiment": "One cleared 10-minute segment vs manual labels", "pass": "Median boundary error <=0.5 s; >=80% labels correct; <=50% rewritten"},
 {"choice": "MoCapAnything V2 on current rigs", "experiment": "5 Masha + 5 Bear cleared shots retargeted; register the weights' training-data terms", "pass": "Commercial use cleared and >=6/10 shots usable after <=2 h cleanup with planted-foot drift <5%"}
],
"questions": [
 {"q": "Can a 1.8B-active model follow the bible with a 4k prompt?", "status": "GAP", "where": "S6"},
 {"q": "How will we know the new face is closer to the show, not just nicer?", "status": "GAP", "where": "S4"},
 {"q": "Will the designed voice sound like the same girl every time?", "status": "GAP", "where": "S5"},
 {"q": "Can a VLM time comedy beats well enough to be worth it?", "status": "GAP", "where": "S4"},
 {"q": "Can extracted motion be used commercially at all?", "status": "ANSWERED", "where": "S4"},
 {"q": "Does Audio2Face work for the Russian/Sber route?", "status": "ANSWERED", "where": "S5"},
 {"q": "How is lip sync timed in Russian?", "status": "ANSWERED", "where": "S5"},
 {"q": "Can neural restyle keep two characters stable for a whole scene?", "status": "GAP", "where": "S3"},
 {"q": "Is any training planned in 90 days?", "status": "ANSWERED", "where": "S4"},
 {"q": "What does a kid-month cost?", "status": "ANSWERED", "where": "S7"}
]}
```
