# S7 — Hosting and cost model (v3)

**Owner:** C. v3 starts from FINAL2 S7 (A's integrated text, kept except where marked). **Round-2 fixes:** C-1/C-2/C-3/C-10, B-2/B-3/B-9, A-9. **Round-3 fixes:** C-26 (token budget per component), C-27 (repair rate), C-28 (domestic backend line), A-21 (capacity labelling), A-19 (cost denominators, adopted here as well as in S9). All figures below are scenario calculations, not an executed Russia workload. Prices are facts at cited sources; performance/capacity and utilization are unmeasured. Final costs are incremental to existing approved drafts; new-session drafting is added.

## Prompt size invalidated the earlier cheap-draft forecast

**Fact:** The [kitchen-bench logs](../../docs/kitchen-bench/director/summary.json) show a 19,576-token prefix plus 784–815 input and 528–938 output tokens under the historical tokenizer. A [smoke run](../../docs/expansion/director-smoke.json) used a 17,653-token prefix. Those are historical measurements, not GigaChat token counts. Managed GigaChat tariff rows do not advertise a cache-read discount; confirm actual billing before assuming one. v1's 2,000-input arithmetic was correct but unrepresentative of this existing prompt.

|Price input (fact)|Rate|Source / boundary|
|---|---|---|
|Managed GigaChat3-10B-A1.8B|12.20 RUB/M input and output, VAT included|[Tariff items153–154](https://cdn.cloud.ru/docs/legal/tariffs/evolution/current-version/foundation-models.pdf); managed3 is not proven identical to open3.1|
|Managed GigaChat4 37B|45.01 RUB/M input;185.06 output|Same tariff items566–567|
|Managed GigaChat3 Pro|73.0292 input;176.3876 output RUB/M|Same tariff items293–294|
|Cloud.ru Whisper|0.0061 RUB/audio second|[Tariff](https://cloud.ru/documents/tariffs/evolution/foundation-models)|
|Conversion|82.7717 RUB/USD, Dec11,2026|[CBR](https://www.cbr.ru/currency_base/daily/?UniDbQuery.Posted=True&UniDbQuery.To=11.12.2026); not future FX|
|L4 reference, non-Russia only|$0.44/h Community; $0.69/h Secure|[RunPod](https://www.runpod.io/gpu-models/l4); no domestic eligibility/price inference|
|Workers/R2, non-Russia reference|$5 Workers minimum; R2 $0.015/GB-month, $0.0185 new subscriptions Jan1, existing Mar15,2027; operations extra|[Workers](https://developers.cloudflare.com/workers/platform/pricing/), [R2](https://developers.cloudflare.com/r2/pricing/)|

**Opinion:** Supplier/operator ownership, model licence chain, applicable sanctions, data flow and payment eligibility must pass S2 review before purchase. An open-weight candidate on other infrastructure is not automatic exemption. Model/tariff changes require rechecking; no unconfirmed free Sber access in the base case.

## Comparable direction scenarios

**Estimate:** Three paragraphs per newly directed minute; current proxy 20,400 input+700 output; compact target **4,000 total input+600 output**, including schema, system, context and request. The P9-C draft used 4,000 prefix+800 request; this synthesis uses total input consistently. Compaction must retain quality and safety. Output maxima/reservation costs differ from these means.

|Route|Scenario tokens in/out|USD/paragraph|USD/new minute, director only|
|---|---:|---:|---:|
|Managed10B current proxy|20,400 /700|0.003110|0.009330|
|Managed10B compact target|4,000 /600|0.000678|0.002034|
|Managed37B current proxy|20,400 /700|0.012658|0.037975|
|Managed37B compact target|4,000 /600|0.003517|0.010550|

**Opinion:** Test prompt compaction first. Self-hosted prefix caching may save repeated prefill work; it does not erase decoding, attention/KV memory, cold misses or idle GPU costs. Measure hit rate, queue latency and bill before choosing it. No self-hosted per-minute forecast is claimed. Exact quality and capacity equivalence between routes is unproven.

**Opinion — token budget per component (C-26), proposed:** schema and safety rules ≤1,500; characters, places and actions the request touches ≤1,000; retrieved reviewed beats ≤1,000; the child's request and recent context ≤500 (total ≤4,000). The compact-prompt probe (S8) counts each part on the chosen tokenizer. If three retrieved examples don't fit, retrieve one example or a short summary; never drop safety rules to make room.

**Estimate — repair and retry rate (C-27):** the per-paragraph figures above assume one call. Effective draft director cost = (1 + measured repair rate + measured retry rate) × call cost. At a 20% repair rate [illustrative, unmeasured] the compact 10B director rises from $0.002034 to about $0.00244 per new minute. The metered week reports both rates.

**Opinion — what "per minute" divides by (A-19):** record three durations separately: *attempted* seconds (everything generated, including rejected or repaired output), *accepted playable* seconds (unique seconds a user kept in a draft), and *published* seconds (unique seconds in parent-approved finals). Cost per accepted minute = all expense for the session, including failed and repaired calls ÷ accepted playable minutes. Report incremental Final cost separately from full creation-session cost. Replays add no accepted minutes; user debits and supplier expense are reported separately.

## Modes and monthly sensitivity

|Mode|Variable scenario USD/min (estimate)|Limits|
|---|---:|---|
|New Draft, compact10B|0.003–0.005 planning allowance|Director alone0.002034; room for a mix of novel/cached speech, repairs and optional ASR is unmeasured. Text-only baseline; 20s ASR adds0.001474 when enabled|
|New Draft, current prompt|0.010–0.012|Full prompt cost; already fails typical target before fixed costs|
|Incremental ordinary Final|0.002–0.01 Qwen scenario;0.01–0.05 premium voice allowance|Unmeasured TTS throughput/yield; device final picture; existing draft reused|
|Offloaded engine export|0.04–0.35 [unsourced planning allowance]|Only separately priced credits after measured accepted output/queue cost|
|Neural final|0.25–1.00 [unsourced planning allowance]|A target/screening envelope, not a demonstrated Wan price; rejects and retakes included|
|Replay/watch|No new generation|Storage, delivery, operations and moderation remain costs|

**Opinion:** Use1.7B-VoiceDesign for initial reference creation and test1.7B-Base for ongoing reference-conditioned speech (C-15);0.6B variants are separate candidates. The unmeasured price allowance must be rechecked on the actual serving checkpoint. Measure throughput, memory, cold/warm queues and accept rate; no free co-hosted ASR assumption. [Model family](https://github.com/QwenLM/Qwen3-TTS).

|Monthly workload|Draft/final minutes|Current-prompt variable total|Compact-target variable total|
|---|---:|---:|---:|
|Light|20 /1|$0.202–0.250|$0.062–0.110|
|Typical|100 /4|$1.008–1.240|$0.308–0.540|
|Heavy|400 /15|$4.030–4.950|$1.230–2.150|

**Estimate:** These totals are draft range×minutes + incremental Qwen final range×minutes. Fixed reserved capacity is reconciled separately below. No claim a real workload has this speech/cache mix. A compact37B fallback costs **$1.055 for direction alone** over100 minutes; with20s ASR/min it reaches $1.202 before draft voice/final/retry costs. The fallback therefore breaks the $0.55 typical variable ceiling at that usage. Re-price and cap or choose another tested route; never silently fail over to expensive generation.

**Opinion:** Proposed ceiling typical≤$0.55, heavy≤$1.50 variable with positive full margin. Heavy's lower compact scenario passes, upper fails; neither unlimited inference nor a generic ten-minute daily cap is justified. Formula: allowed new draft minutes ≤floor((available monthly variable budget − final allowance − other variable charges)/measured marginal draft rate), with per-day smoothing and server reservations. Example: $1.50 minus15 finals×$0.01 leaves $1.35; at$0.005/min, **270** new minutes/month before any other variable charge. Actual caps use measured tails and fully loaded budget, not this illustration.

## Fixed capacity, payments and storage

**Estimate:** One reserved reference L4 costs730×$0.44–0.69=$321.20–503.70/month. This replaces its already-counted busy-time TTS allocation, never adds to it twice. On-demand uses billed usage instead. Domestic Russian GPU, app and storage quotes remain a Week1–2 requirement; no such quote was obtained here.

|Paying users|Reference L4 allocation/user-month, replacing its usage allocation|
|---|---:|
|100|$3.21–5.04|
|1,000|$0.321–0.504|
|10,000|$0.032–0.050|

**Opinion — capacity, not division (A-21):** the per-user rows above divide one reference card's bill by a user count. They aren't a capacity forecast. Required replicas depend on peak concurrent synthesis, per-replica throughput and memory, and the queue latency allowed. Measure per-replica real-time factor and memory under concurrency, and model arrival bursts with a bounded queue, before claiming any per-user cost at scale. RunPod is a non-Russia reference, not a domestic quote.

**Estimate — domestic backend (C-28):** a Russia-region pilot needs its own application hosting, database, object storage, secrets and monitoring (S3 §3). No quote exists; obtain one by Day 14 alongside the GPU quote. The $200-900 infrastructure line in S1 and S8 excludes this backend, and S8 must budget its build hours if Ilya chooses a Russian pilot region (S11 decision 5).

**Estimate [unsourced]:** At a hypothetical $1,500–2,200 monthly self-hosted director bill, price-only crossover with10B's flat rate is roughly10.2–14.9B billed tokens/month; compact4,600-token calls imply about2.2–3.2M paragraphs. This is not a throughput or profitable-scale forecast: operations, idle/caching behavior and equivalent quality are unproved. No H100 reservation in the pilot.

**Fact / estimate:** The source speech setting is256kbit/s, implying1.92MB/min before container overhead. One million one-minute audio tracks≈1.92TB; at$0.0185/GB-month≈$35.52/month, excluding scene/video, replicas and operations. [Source setting](../../src/shared/speech.ts), [R2](https://developers.cloudflare.com/r2/pricing/). Re-encoding must pass listening tests; storage savings are not assumed without measured encoded files.

**Fact:** Google Play billing is paused for users in Russia, with changed billing-policy applicability. [Google](https://support.google.com/googleplay/android-developer/answer/11950272?hl=en). **Opinion:** Obtain an actual Russian payment-rail quote (channel billing, acquiring or another eligible rail); the council chose none. The 15–30% store deduction is only an unsourced non-Russia illustration, not a Russian fee. Licensing, refunds, taxes, moderation/review, support, backups, payment and fixed app costs remain outside the AI subtotal. No positive full margin has been demonstrated.

**Gate:** Measure exact-token compact/long quality first, then a representative metered week of tokens, speech seconds, retries/rejects, cache misses, capacity, moderation and stored/delivered bytes. Reconcile usage against bills; publish uncertainty and 37B fallback sensitivity. The compact scenario becomes forecast only after it works. Otherwise narrow scope/allowance or stop; cheap token prices alone do not make the subscription viable.
