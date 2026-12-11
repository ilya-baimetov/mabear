# S2 — Rights, IP and distribution path (v3)

**Owner:** C. v3 starts from FINAL2 S2 (A's integrated text, kept verbatim except where marked). **Round-2 fixes:** C-4, C-5, C-3. **Round-3 fixes:** C-29 (workshop timing), C-30 and C-20 (pilot region). Labels: **fact**, **estimate**, **opinion**. Not legal advice.

## 1. Ilya's own contract comes first (new; C-4)

**Fact:** the repo describes MaBear as a "Confidential prototype built under contract for Animaccord. Not for public release." ([CLAUDE.md](../../CLAUDE.md)) The client deck pitches the same prototype to Sber as a Sber product ([C's P0 summary](../p0/C-proposal.md)).

**Opinion:** before any rights question about the characters, counsel must read Ilya's contract with Animaccord and answer:
1. Who owns the MaBear code, generated assets and documentation (work-for-hire or assignment, or Ilya)?
2. Do confidentiality, exclusivity or non-compete terms bar showing or licensing MaBear to Sber, Studio MiM or anyone else?
3. Did Animaccord grant any rights to use the characters, footage or audio in this prototype, and for which uses?

**GAP answer (Q1, "who owns the code?"):** the council can't know; it depends on that contract. Until counsel answers, treat MaBear's code and assets as possibly Animaccord's work product. Show no Masha content and no Animaccord-funded code in any third-party demo, Sber included. If Animaccord owns the work product, the platform strategy below needs a clean-room rebuild or a licence back.

## 2. Where the character rights stand

**Fact — reported, not independently adjudicated here:** the cited reporting describes a licence signed in 2010 expiring in 2025; the Animaccord-owned studio "Маша и Медведь" sued creator Oleg Kuzovkov for exclusive rights to the characters at Moscow's Kuzminsky district court, case No. 02-7637/2026, set for 19 October 2026 ([Pravo.ru](https://pravo.ru/news/265581/), [Kommersant](https://www.kommersant.ru/doc/8921424)). Kuzovkov's counter-claim over copyright in the 3D series was accepted ([Mel](https://mel.fm/novosti/6791250-avtor-mashi-i-medvedya-vstupil-v-borbu-za-svoikh-geroyev-i-podal-vstrechny-isk-k-studii)). AWN reported his return to creative control via Studio MiM, a claim the studio contests ([AWN](https://awn.com/news/oleg-kuzovkov-regains-masha-and-bear-control-now-pre-production-feature), [RBC](https://amp.rbc.ru/rbcnews/technology_and_media/13/05/2026/6a04244a9a794749efd513a1)). These are reports and party assertions, not a title determination.

**Opinion (C-5):** Day 1 task: check the court's case card for No. 02-7637/2026 and record the outcome and next hearing date; re-check monthly.

| Required right | Potential grantor, to verify (opinion) | Required evidence |
|---|---|---|
| Characters and interactive adaptation | Contested between the studio and Kuzovkov / Studio MiM | Chain of title, intended interactive uses, territories, term |
| Footage, rigs, scripts and derivatives | Producing studio and other rights holders | Asset-specific permission for analysis, training, adaptation, distribution |
| Voice and recordings | Performer (with legal representatives for minors) plus phonogram owner | Performance, synthetic-use and recording permissions; revocation terms |
| Music | Composers, publishers, recording owners | Composition and recording licences for the intended use |
| Another franchise or original pack | Its rights holders and contributors | Equivalent contracts; original IP doesn't automatically clear model or data inputs |

**Opinion:** build an IP-agnostic character-pack boundary (rig, performance library, behaviour corpus, voice recipe, bible, provenance ledger). Continue a private Masha pack only for uses counsel has cleared; NDA or private status alone isn't enough. If clearance fails, stop that pack and use a cleared licensed or original pack. A Soyuzmultfilm pilot proves the pipeline, not Masha fidelity. A court win or settlement doesn't by itself grant every asset, audio and territory permission the service needs.

## 3. What must not be trained or shipped (product rules)

Never clone the series' child performers; no episode audio trains a voice model. No shipped episode pixels, separated stems or episode-trained weights without explicit clearance for that use. No training on Claude, GPT or Gemini outputs, pseudo-labels or derived datasets ([Anthropic D.4](https://www.anthropic.com/legal/commercial-terms), [Gemini terms](https://aistudio.google.com/docs/terms), owner rule). No copying of the series' score. A future, explicitly licensed studio-asset workflow stays possible.

Code, weights, datasets and dependencies get separate, version-pinned entries in a licence register. GVHMR's research terms, HY-Motion's territory, training and MAU clauses, Fish S2 Pro's research licence and LTX-2's revenue threshold are different rules; LTX enterprise use may be available under a paid licence; GPL isn't a blanket ban on every hosted service. [GVHMR](https://raw.githubusercontent.com/zju3dv/GVHMR/main/LICENSE), [HY-Motion](https://raw.githubusercontent.com/Tencent-Hunyuan/HY-Motion-1.0/master/License.txt), [Fish S2 Pro](https://huggingface.co/fishaudio/s2-pro/blob/main/LICENSE.md), [LTX-2](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2), [GPL text](https://raw.githubusercontent.com/Plachtaa/seed-vc/main/LICENSE)

## 4. Sanctions and vendors (C-3; GAP Q4)

**Fact:** Sberbank has been on OFAC's SDN list since 2022 ([OFAC](https://ofac.treasury.gov/recent-actions/20220406)); Claude isn't offered in Russia ([supported regions](https://www.anthropic.com/supported-countries)); the GigaChat models are published by Sber's team ([ai-sage](https://huggingface.co/ai-sage)); Cloud.ru was SberCloud, and reporting says Sber left its founders in May 2022 ([ruwiki, secondary source](https://ru.ruwiki.ru/wiki/%D0%9E%D0%B1%D0%BB%D0%B0%D1%87%D0%BD%D1%8B%D0%B5_%D1%82%D0%B5%D1%85%D0%BD%D0%BE%D0%BB%D0%BE%D0%B3%D0%B8%D0%B8_(%D0%BA%D0%BE%D0%BC%D0%BF%D0%B0%D0%BD%D0%B8%D1%8F))).

**GAP answer (Q4, "can I use Sber's models and Cloud.ru?"):** it depends on facts the council doesn't have: who the operating company is, whether any US person is involved, and Cloud.ru's current ownership. **Opinion:** sanctions counsel answers it in the Day 14 memo, before money moves to Cloud.ru or Sber and before any US vendor touches Sber work. Consider a separately eligible fallback if the first routes fail: Qwen3-30B-A3B (Apache-2.0), self-hosted on reviewed non-Sber infrastructure; this does not itself establish sanctions clearance or affordable capacity ([card](https://huggingface.co/Qwen/Qwen3-30B-A3B)). Cloud.ru also resells US models; that listing is not evidence the use is permitted.

## 5. Russian data rules

**Fact:** 152-FZ art. 18(5) restricts specified database operations during collection of Russian citizens' personal data using databases outside Russia, with listed exceptions ([art. 18](https://www.consultant.ru/document/cons_doc_LAW_61801/cbf4e15b7c330f9372e876cdf2bc928bad7950ef/)); art. 22 requires the operator to notify the regulator before processing personal data, with listed exceptions ([art. 22](https://www.consultant.ru/document/cons_doc_LAW_61801/d996966e22e1320c9de1ab82d9f6be12c3d9d765/)). Art. 11's biometric provisions cover data used to establish identity ([art. 11](https://www.consultant.ru/document/cons_doc_LAW_61801/7336c78762a98b5f4f698b8c3800dca1111acc16/)). Details and child-data controls are in S6. A Russian provider isn't automatic legal clearance.

**Opinion (C-20, C-30):** these rules make the pilot region an architecture decision, not a hosting detail. If the 90-day pilot serves Russian users, accounts, prompts, audio and episodes need a Russian backend (S3, S7). If it runs on the current stack, testers must be non-Russian adults using non-personal scripts, and counsel confirms that scope in the Day 14 memo. Ilya chooses (S11 decision 5).

## 6. Gate

**Day 14 written memo**, in this order: (1) Ilya's Animaccord contract; (2) chain of title and case status; (3) sanctions and vendor eligibility; (4) data-processing and operator duties. If neither claimant can grant interactive-adaptation rights in 2027, stop all uncleared Masha uses; a different pack and platform code may be shown only after their own permissions are confirmed. Private Masha research also requires clearance. No child release or uncleared training proceeds because a technical trial passed.

**Workshop timing (C-29):** if the Sber workshop comes before the Day 14 memo, show slides and pre-recorded material without Masha and without running MaBear code, or postpone the demo (S11 §2).
