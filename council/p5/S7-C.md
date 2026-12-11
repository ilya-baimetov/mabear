# S7 — Hosting and cost model

**Owner:** C (per [TALLY.md](../p4/TALLY.md) §3). Labels: **fact** (sourced price or measurement), **estimate** (range and basis), **opinion**. Prices were opened on 2026-12-11. The owner's target, a $2-5/month subscription with free drafts and better paid finals, is a constraint, not evidence. [Owner constraints](../C-owner-constraints.md)

## 1. Where today's money goes (fact)

The deployed prototype costs about $0.10 per finished minute, and none of it is rendering, which runs on the viewer's device. Measured director cost is $0.0203 per paragraph on Opus 5.5 (warm cache) and $0.00093 on Haiku 5.5, both 6/6 on the eval ([STATUS](../../docs/STATUS.md)); voice is ~$0.0001 per character on MiniMax, a repo estimate that is not invoiced ([voice ledger](../../docs/voice-integration/README.md)). At ~3 paragraphs and ~450 spoken characters per minute: director ~$0.06, voice ~$0.045.

## 2. Unit prices used

| Item | Price | Source |
|---|---|---|
| Managed GigaChat3-10B-A1.8B (Lightning) on Cloud.ru | 12.20 ₽ per M tokens incl. VAT, input and output alike | [Cloud.ru tariff v261203, PDF item 153-154](https://cdn.cloud.ru/docs/legal/tariffs/evolution/current-version/foundation-models.pdf) |
| Managed GigaChat 4 37B | 45.01 ₽ in / 185.06 ₽ out per M | [A's note](../p4/A-current-api-price.md), same tariff |
| Managed GigaChat 3 Pro | 73.03 ₽ in / 176.39 ₽ out per M | Same PDF, items 293-294 |
| Whisper ASR on Cloud.ru | 0.0061 ₽ per audio second incl. VAT | [Cloud.ru tariff page](https://cloud.ru/documents/tariffs/evolution/foundation-models) |
| Exchange rate | 82.7717 ₽ per USD (Bank of Russia official) | [CBR](https://www.cbr.ru/currency_base/daily/) |
| L4 GPU (for TTS) | $0.44/h Community, $0.69/h Secure | [RunPod](https://www.runpod.io/gpu-models/l4) |
| Haiku 5.5 (non-Russia only) | $0.10 / $0.50 per M tokens | [Pricing](https://platform.claude.com/docs/en/about-claude/pricing) |
| R2 storage (non-Russia only) | $0.015 per GB-month, rising to $0.0185 for new subscriptions from 1 Jan 2027; free egress | [R2](https://developers.cloudflare.com/r2/pricing/) |
| Workers (non-Russia only) | $5/month minimum, 10M requests included | [Workers](https://developers.cloudflare.com/workers/platform/pricing/) |

**Fact, and a risk:** the Cloud.ru tariff says the provider may change models and prices unilaterally without notice. [Tariff page](https://cloud.ru/documents/tariffs/evolution/foundation-models)

## 3. Cost per finished minute, Russian stack (estimates)

Assumptions (estimates): 2,000 input and 600 output tokens per newly directed paragraph (A's basis); 3 paragraphs per minute; replays, remixes and final renders never call the director; ~20 s of child speech per newly directed minute when push-to-talk is used; Qwen3-TTS on an L4 at an assumed 10× real time (unmeasured).

| Mode | Director | Speech in | Voice out | Picture | Per minute |
|---|---|---|---|---|---|
| **Draft** (free, newly directed minutes only) | Managed Lightning: 2,600 tokens × 12.20 ₽/M = 0.032 ₽ = **$0.00038/paragraph**, ~$0.0012/min | Whisper ~$0.0015 if push-to-talk; ~$0 if GigaAM runs self-hosted | $0 (babble + captions) or ~$0.0007 (cached Qwen3-TTS), settled by the voice bake-off | Device, real time | **~$0.001-0.004** |
| **Premiere** (included minutes) | none, beats reused | none | Qwen3-TTS final takes, ~$0.001-0.003 | Device offline, $0 | **~$0.002-0.01** |
| Premiere, cloud render for weak tablets | none | none | as above | L4 render, $0.04-0.35/min (unmeasured) | **credits**, not included |
| **Magic** | none | none | as above | Apache-licensed Wan restyle, retakes counted (unmeasured) | **~$0.25-1.00, credits**; bake-off cap $1.00/accepted minute |
| Watching the community | none | none | stored audio | Re-rendered in the viewer's browser | **~$0** |

Comparisons: director on managed GigaChat 4 37B ≈ $0.0024/paragraph, on GigaChat 3 Pro ≈ $0.0030, on Haiku 5.5 (non-Russia) $0.00093 measured. Lightning is 2.5-8× cheaper than those, if it passes the director bake-off. Non-Russia Premiere with MiniMax voice is ~$0.045/min.

## 4. Per kid per month at three usage levels (variable AI cost, estimates)

| Persona | Newly directed draft min | Final min | Russian stack | Non-Russia stack (Haiku + MiniMax) |
|---|---|---|---|---|
| Light | 20 | 1 | **$0.02-0.09** | ~$0.10 |
| Typical | 100 | 4 | **$0.11-0.44** | ~$0.46 |
| Heavy, "non-stop" | 400 | 15 | **$0.43-1.75** | ~$1.80 |

**Margin check (estimate):** a $3 subscription minus a 15-30% store fee [unsourced] leaves ~$2.10-2.55. Light and typical users fit easily. Heavy users fit only with a daily cap on newly directed minutes (replays stay unlimited) once metering shows the upper end. That matches the tally's hosting bake-off gate: typical ≤$0.55, heavy ≤$1.50 per kid-month variable.

**Consistency with S1:** A's targets ($0.001 per draft minute, $0.01-0.05 per final minute; typical $0.14-0.30, heavy $0.55-1.15) assume a hosted premium voice for finals. This section's lower final cost assumes self-hosted Qwen3-TTS passes the voice gate. If it fails and a premium voice is used, use A's final-minute range.

## 5. Fixed costs (estimates)

| Item | Monthly | Note |
|---|---|---|
| Director (managed Lightning) | $0 fixed | Pay per token; no idle GPU |
| TTS GPU, one always-on L4 | ~$320-500 | 730 h × $0.44-0.69; serverless or batch can cut it |
| Russian app hosting and storage | not priced | Required by 152-FZ art. 18(5) for Russian users' data ([art. 18](https://www.consultant.ru/document/cons_doc_LAW_61801/cbf4e15b7c330f9372e876cdf2bc928bad7950ef/)) |
| Non-Russia: Workers + R2 | ~$5 + storage | 1M one-minute finals ≈ 1 TB of audio ≈ $18.5/month at the 2027 rate |
| Moderation | classifier small; human review not priced | S6 |

At 1,000 paying kids the fixed TTS GPU adds ~$0.32-0.50 per kid; at 10,000 it adds ~$0.03-0.05.

## 6. Position change, with the evidence (C)

In P3 I proposed a self-hosted Lightning director on an always-on H100. The Cloud.ru tariff (A found the managed GigaChat rows; I opened the PDF and found managed Lightning at 12.20 ₽ per M tokens) makes the managed route the pilot base case: no fixed GPU and data stays in Russia. **Estimate:** self-hosting pays off only when managed spend exceeds a dedicated GPU's cost. At an assumed $1,500-2,200 per month for an H100 [unsourced rental assumption], that is ~10-15B tokens a month, or ~4-6M new paragraphs, far beyond a pilot. Free Sber access stays upside.

## 7. Kill test

Meter one pilot week (S8, W7-10) on the Russian stack: tokens per newly directed minute, replay cache hit rate, ASR seconds, TTS GPU utilisation. If typical variable cost exceeds $0.55 per kid-month or heavy exceeds $1.50, cap free newly directed minutes per day and re-run. If Lightning fails the director bake-off, re-price with GigaChat 4 37B (≈6× Lightning per paragraph) before deciding drafts can stay free.
