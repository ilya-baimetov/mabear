# S2 — Rights, IP and distribution path

**Owner:** C (per [TALLY.md](../p4/TALLY.md) §3). Labels: **fact** (sourced), **estimate**, **opinion**. Nothing here is legal advice; every "must not" below is a product rule pending counsel.

## 1. Where the rights stand (December 2026)

- **Fact:** a licence the parties signed in 2010 expired in 2025, and a Moscow district court set the suit for hearing on 19 October 2026. [Kommersant, 29 Aug 2026](https://www.kommersant.ru/doc/8921424)
- **Fact:** the Animaccord-owned company "Маша и Медведь" announced a suit to have its exclusive rights to the characters recognised; at the time the court database showed no record of it. That is the company's claim, not a judgment. [RBC, 13 May 2026](https://amp.rbc.ru/rbcnews/technology_and_media/13/05/2026/6a04244a9a794749efd513a1)
- **Fact:** creator Oleg Kuzovkov regained creative control, runs Studio MiM, and filed a counter-claim over copyright in the 3D series that a Moscow court accepted; the dispute is unresolved. [AWN](https://awn.com/news/oleg-kuzovkov-regains-masha-and-bear-control-now-pre-production-feature), [Mel, 30 Nov 2026](https://mel.fm/novosti/6791250-avtor-mashi-i-medvedya-vstupil-v-borbu-za-svoikh-geroyev-i-podal-vstrechny-isk-k-studii)
- **Fact:** Ukraine sanctioned Animaccord and five people on 20 August 2026; UK politicians asked streamers to drop the show in July. [Meduza](https://meduza.io/en/news/2026/08/21/after-zelensky-bans-masha-and-the-bear-children-s-show-moscow-accuses-kyiv-of-starting-a-war-on-cartoons)
- **Fact:** Sberbank has been on OFAC's SDN list since 6 April 2022. [OFAC](https://ofac.treasury.gov/recent-actions/20220406)
- **Fact:** the repo's own working conventions describe MaBear as a prototype "under contract for Animaccord". [CLAUDE.md](../../CLAUDE.md) **Opinion:** the counterparty's own power to grant character rights is the thing in dispute.

## 2. Who can grant what (opinion, to be confirmed by counsel)

| Right needed | Likely holder(s) | Status |
|---|---|---|
| Characters (Masha, Bear) for an interactive adaptation | Contested between the Animaccord side and Kuzovkov / Studio MiM | Unresolved in court |
| Episode footage, 3D assets, rigs, scripts | Producing studio (Animaccord side), subject to the copyright counter-claim | Unconfirmed |
| Voice performances in episodes | Performers (and, for minors, their legal representatives) plus the phonogram owner | Separate from character rights |
| Series music and themes | Composer or publisher, separately from the series | Separate licence |
| Soyuzmultfilm characters (via Sber) | Soyuzmultfilm | Proves the pipeline, not Masha fidelity |

## 3. Paths

| Path | What it proves | Main risk |
|---|---|---|
| Private prototype on the current Masha pack (now) | Fidelity and cost, under NDA | Research or NDA use is not a clearance; any model trained on episodes becomes a liability later |
| License one claimant | Real rigs, audio, scripts; the series-quality gate becomes reachable | The other claimant contests |
| Platform with character packs | An engine any owner can license (Soyuzmultfilm via Sber, Studio MiM, Animaccord) | Less fan pull than one famous show |
| Original IP | Full ownership, including trained models | No built-in audience |

**Opinion (recommendation):** build the platform and keep Masha as a private demo pack. A character pack is rig, performance library, behaviour corpus, voice recipe, bible and a provenance ledger. Ship Masha only under a licence from whoever the court or a settlement backs, after counsel reviews a per-asset, per-use, per-territory rights matrix (A's proposal, adopted by all three members in P3).

## 4. What must not be trained or shipped (product rules)

1. **No cloning of the series' child voice actors**, in any form, including fine-tuning on episode audio. (Protocol rule; all members agree.)
2. **No shipped episode pixels or audio:** no splats reconstructed from episodes, no separated episode stems, no lifted grunts or stings. Footage is internal reference only, and only where counsel confirms that analysis use is permitted.
3. **No model weights trained on episodes** ship without a licence covering that training.
4. **No training on Claude, GPT or Gemini outputs** (owner rule). Anthropic's terms bar using the services "to build a competing product or service, including to train competing AI models"; Gemini's terms bar developing competing models. [Anthropic D.4](https://www.anthropic.com/legal/commercial-terms), [Gemini](https://aistudio.google.com/docs/terms)
5. **No non-commercial or restricted model artifacts in the product path** without a commercial licence. Examples: SMPL-based motion estimators ([SMPL licence](https://smpl.is.tue.mpg.de/modellicense.html)), Depth Anything 3 Large/Giant (CC BY-NC) ([card](https://huggingface.co/depth-anything/DA3-GIANT)), Fish S2 Pro (research licence) ([licence](https://huggingface.co/fishaudio/s2-pro/blob/main/LICENSE.md)), LTX-2 above $10M annual revenue ([LICENSE-2](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2)), and HY-Motion's territory and 1M-MAU clauses ([licence](https://raw.githubusercontent.com/Tencent-Hunyuan/HY-Motion-1.0/master/License.txt)). Keep a per-artifact licence register pinned to exact versions, since terms differ even within one family (A's note).
6. **No imitation of the series' score.**

## 5. Russia-specific distribution conditions

- **Fact:** 152-FZ art. 18(5) bars recording, storing and retrieving Russian citizens' personal data using databases outside Russia, with listed exceptions. [КонсультантПлюс](https://www.consultant.ru/document/cons_doc_LAW_61801/cbf4e15b7c330f9372e876cdf2bc928bad7950ef/) **Opinion:** accounts and kid-made episodes for Russian users live on Russian hosting; the current Cloudflare deployment serves only a non-Russia variant.
- **Fact:** art. 11's biometric provisions cover data the operator uses to establish identity. The government has said that recording a citizen's voice is biometric processing needing consent. [Art. 11](https://www.consultant.ru/document/cons_doc_LAW_61801/7336c78762a98b5f4f698b8c3800dca1111acc16/), [RTVI](https://rtvi.com/news/v-kabmine-ne-podderzhali-zakonoproekt-o-zashhite-golosa-ot-nejroseti-i-moshennikov/) **Opinion:** counsel classifies each audio workflow (push-to-talk ASR, voice design, a consenting actor); product policy is guardian authorisation, transcribe-and-delete, and no voice cloning.
- **Fact:** Claude is not offered in Russia. [Supported regions](https://www.anthropic.com/supported-countries) **Opinion:** the Russian variant runs on GigaChat or open models from day one (owner constraint), and sanctions counsel clears any US vendor's role before it touches Sber work. Cloud.ru resells some US models; that listing is not evidence the use is permitted.

## 6. Kill test

By Day 14 (S8): a counsel memo on chain of title and sanctions. If neither claimant can grant interactive-adaptation rights in 2027, the public pilot pack switches to Soyuzmultfilm or original IP, and Masha stays a private demo.
