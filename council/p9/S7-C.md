# S7 — Hosting and cost model (v2)

**Owner:** C. Revised from FINAL v1 S7. **Fixes:** C-1, C-2, C-3, C-10, B-2, B-3, B-9, A-9 (cost-consistency part); answers GAP questions 2 and 3 of `p8/C-redteam.md`, plus B's GAPs on the 37B fallback and the domestic GPU quote. Labels: **fact**, **estimate**, **opinion**. The owner's $2-5/month target is a constraint, not evidence. [Owner constraints](../C-owner-constraints.md)

## 1. What a director call really contains (fact; C-1)

The deployed director sends a cached system prefix (bible, grammar, rules) plus the paragraph. Measured on the kitchen-bench runs (Opus 5.5): **19,576 cached prefix tokens, 784-815 uncached input tokens, 528-938 output tokens per paragraph** ([summary.json](../../docs/kitchen-bench/director/summary.json)); a Haiku smoke run wrote a 17,653-token prefix ([director-smoke.json](../../docs/expansion/director-smoke.json)). v1 assumed 2,000 input tokens, so v1 understated draft cost about eightfold on any route that doesn't discount the cached prefix. Measured cost per paragraph with caching: Opus $0.0203, Haiku $0.00093 ([STATUS](../../docs/STATUS.md)). Tokenizers differ (Russian may tokenise differently on GigaChat), so the token counts below are estimates for GigaChat.

## 2. Unit prices

| Price input | Rate | Source / limit |
|---|---|---|
| Managed GigaChat3-10B-A1.8B (Cloud.ru) | 12.20 ₽/M input and output, VAT incl.; **no cache-read price listed** for GigaChat rows | [Tariff PDF items 153-154](https://cdn.cloud.ru/docs/legal/tariffs/evolution/current-version/foundation-models.pdf); mapping to open 3.1 Lightning unconfirmed |
| Managed GigaChat 4 37B | 45.01 ₽/M in, 185.06 ₽/M out | Same tariff, items 566-567 |
| Managed GigaChat 3 Pro | 73.03 ₽/M in, 176.39 ₽/M out | Same tariff, items 293-294 |
| Cloud.ru Whisper ASR | 0.0061 ₽ per audio second | [Tariff page](https://cloud.ru/documents/tariffs/evolution/foundation-models) |
| USD conversion | 82.7717 ₽/USD, 11 Dec 2026 | [CBR](https://www.cbr.ru/currency_base/daily/?UniDbQuery.Posted=True&UniDbQuery.To=11.12.2026); not a forecast |
| L4 GPU, **non-Russia reference only** | $0.44/h Community, $0.69/h Secure | [RunPod](https://www.runpod.io/gpu-models/l4); not an approved Russian processing route |
| Haiku 5.5 (non-Russia) | $0.10/$0.50 per M; cache reads $0.01 | [Pricing](https://platform.claude.com/docs/en/about-claude/pricing) |
| Workers, R2 (non-Russia) | $5/month minimum; R2 $0.015/GB-month, $0.0185 for new subscriptions from 1 Jan 2027 | [Workers](https://developers.cloudflare.com/workers/platform/pricing/), [R2](https://developers.cloudflare.com/r2/pricing/) |

**Fact, and a risk:** Cloud.ru may change models and prices unilaterally ([tariff page](https://cloud.ru/documents/tariffs/evolution/foundation-models)). **Opinion (C-3):** every Cloud.ru and GigaChat line is subject to the sanctions check in S2 §4; the fallback route is Qwen3-30B-A3B self-hosted on non-Sber infrastructure.

## 3. Director cost per newly directed minute (estimates; 3 paragraphs per minute)

| Route | Tokens per paragraph | $ per paragraph | $ per new minute |
|---|---|---|---|
| Managed 10B, **current prompt** (no cache discount) | ~19,600 + 800 in, 700 out | ~$0.0031 | **~$0.009** |
| Managed 10B, **prompt compacted to a 4k-token prefix** | ~4,800 in, 700 out | ~$0.0008 | **~$0.0024** |
| Managed 37B, compacted | ~4,800 in, 700 out | ~$0.0042 | ~$0.0125 |
| Managed 37B, current prompt (B-3) | ~20,400 in, 700 out | ~$0.0126 | ~$0.038 |
| Self-hosted 10B with automatic prefix caching | prefix reused; ~800 in, 700 out computed | depends on utilisation | ~$0.001-0.002 variable, plus a fixed GPU |
| Haiku 5.5, non-Russia (measured, cached) | as measured | $0.00093 | $0.0028 |

**Opinion:** prompt compaction is now on the cost critical path. Phase 1 task: a compact director prompt (only the characters, places, actions and rules a request touches; target ≤4k tokens) that still passes the director bake-off. If quality needs the long prompt, use a route that caches the prefix.

## 4. Cost per finished minute by mode (estimates)

| Mode | Director | Speech in | Voice out | Picture | Per minute |
|---|---|---|---|---|---|
| Draft (newly directed only; replays free) | $0.0024 compacted / $0.009 current | Whisper ~$0.0015 when push-to-talk is used | $0 babble, or cached Qwen3-TTS (unmeasured) | Device | **~$0.003-0.005 compacted; ~$0.010-0.012 current** |
| Premiere (included) | none, beats reused | none | Qwen3-TTS final takes, ~$0.002-0.01 if 10× real time holds (unmeasured) | Device, offline | **~$0.002-0.01**; $0.01-0.05 with a hosted premium voice |
| Cloud render for weak tablets | none | none | as above | $0.04-0.35/min [unsourced planning range] | credits |
| Magic | none | none | as above | Wan restyle, retakes counted [unsourced planning range] | $0.25-1.00, credits |
| Watching | none | none | stored audio | viewer's browser | no new generation; storage and delivery still cost |

**B-2:** Qwen3-TTS's voice-design model is published at 1.7B parameters (only Base and CustomVoice exist at 0.6B), per B's review ([repo](https://github.com/QwenLM/Qwen3-TTS), [VoiceDesign card](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign)). Name the exact checkpoint, measure the real-time factor on one GPU under concurrency, and price ASR separately unless spare headroom is measured.

## 5. Per kid per month, variable AI only (GAP Q2)

| Persona | New draft min | Final min | Russian stack, current prompt | Russian stack, compacted prompt | Non-Russia (Haiku + MiniMax) |
|---|---|---|---|---|---|
| Light | 20 | 1 | ~$0.20-0.25 | **~$0.06-0.11** | ~$0.10 |
| Typical | 100 | 4 | ~$1.0-1.2 | **~$0.31-0.54** | ~$0.46 |
| Heavy | 400 | 15 | ~$4.0-4.9 | **~$1.2-2.2** | ~$1.80 |

Basis: §3-4. **Opinion:** the typical ceiling (≤$0.55) is reachable only with a compacted prompt or a prefix-caching route. Heavy users exceed the $1.50 ceiling on every route, so free drafts need a daily cap on newly directed minutes (e.g. ~10 a day ≈ 300 a month; replays stay unlimited). **If 10B fails and 37B is needed (B-3):** a compacted 37B prompt puts typical drafts near $1.25 a month, so drafts would need a much tighter cap or a cheaper director. Decide that before promising "free".

## 6. Revenue side (GAP Q3; C-2)

**Fact:** Google Play paused billing for users in Russia on 10 March 2022, and since 2 August 2022 its billing requirement doesn't apply to apps accepting payments from users in Russia ([Play Console help](https://support.google.com/googleplay/android-developer/answer/11950272?hl=en)). **Opinion:** a Russian subscription runs on another rail (Sber channel billing, RuStore or card acquiring). Its fee must be quoted; the council has no source for it. For a non-Russia variant, an app-store cut of 15-30% is a placeholder [unsourced]. At $3 that leaves ~$2.10-2.55 before all other costs.

## 7. Fixed costs (estimates)

| Item | Monthly | Note |
|---|---|---|
| Managed director | $0 fixed | Pay per token |
| TTS GPU | non-Russia reference: one L4 = 730 × $0.44-0.69 = $321-504 | **Domestic Russian GPU quote is a Week 1-2 deliverable (B-9)**; use either reserved capacity or metered usage, never both |
| Self-hosted director (only if chosen) | ~$1,500-2,200 for a dedicated H100 [unsourced rental assumption] | Pays off against the managed compacted route only at very large volume |
| Russian app hosting and storage | not quoted | Required for Russian users' data (152-FZ art. 18(5), S2 §5) |
| Storage of finals | ~1.9 MB per audio minute at the current 256 kbit/s MP3 setting ([speech.ts](../../src/shared/speech.ts)); 1M one-minute finals ≈ 1.9 TB ≈ $35/month at the 2027 R2 rate (non-Russia) | Re-encode stored finals at a speech bitrate to halve it (C-10) |
| Moderation, support, payments, rights fees | not quoted | S6, S11 |

At 1,000 paying kids one reserved L4 adds ~$0.32-0.50 per kid; at 10,000, ~$0.03-0.05.

## 8. Consistency with S1 (A-9)

S1's "$0.001 per new draft minute" is a target that fails at the current prompt size. The forecast used everywhere is §4: ~$0.003-0.005 per new draft minute with a compacted prompt. Final-minute cost is incremental to an already approved draft; retries count.

## 9. Gate

Phase 1: measure the compacted prompt's token count and its director bake-off score. Phase 3: meter one representative week (tokens, ASR seconds, TTS GPU seconds, retries, rejected output, cache hits, idle capacity, moderation, storage). Pass: typical ≤$0.55 and heavy ≤$1.50 variable per kid-month, with the daily cap applied, and a positive fully loaded margin once the payment-rail fee is quoted. Otherwise tighten the cap or change the director route, and re-run.
