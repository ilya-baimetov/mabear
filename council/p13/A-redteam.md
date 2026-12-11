# A — P13 final technical red team: models, services and costs

**Fact:** Read amendment/owner constraints, checked root: no C-RESTART. Nine findings, at least six technical, three directly against own S6/S9/S10. IDs continue after A-13. No executed inference, deployment or child study. **Opinion:** no new blocker; conditional experiments must not masquerade as available capabilities.

## Reopened source / number audit

Availability means public artifact/docs, not eligible supplier, quota, clearance or measured RU quality. Acceptance counts, latency ceilings, budget and effort figures are proposed gates/estimates, not vendor measurements.

|Section/tools|Checked result and limits|
|---|---|
|S1/S6/S7 GigaChat|[Cloud.ru tariff](https://cloud.ru/documents/tariffs/evolution/foundation-models) v261203 effective Dec3:10B12.20 RUB/M in/out;37B45.01/185.06;3Pro73.0292/176.3876;Whisper.0061 RUB/audio-second. [CBR Dec11](https://www.cbr.ru/currency_base/daily/?UniDbQuery.Posted=True&UniDbQuery.To=11.12.2026) USD82.7717. Compact4000+600 gives$0.000678/call,$0.002034 for3/min. Exact tokenizer/quality/eligibility unknown; open3.1 is not managed3-10B.|
|S3 infrastructure|[Workers](https://developers.cloudflare.com/workers/platform/limits/)128MB/6 outgoing connections; [paid plan](https://developers.cloudflare.com/workers/platform/pricing/)min$5 excludes other services. [DO](https://developers.cloudflare.com/durable-objects/platform/limits/) is not media compute. [Spark](https://github.com/sparkjsdev/spark) MIT; mobile frame/export numbers unmeasured.|
|S3 video|[Wan](https://huggingface.co/Wan-AI/Wan2.2-Animate-2-14B) Apache; tested8×A800720p/2×A800480p, single-card assertion unsupported. [Lucy](https://fal.ai/models/decart/lucy-2-6/realtime) Dec27 removal holds. [EdenLive](https://huggingface.co/VAST-AI/EdenLive) mixed dependencies; [LTX](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2) annual-revenue threshold, not ARR. [Kandinsky](https://github.com/kandinskylab/kandinsky-5) does not establish faithful driving-video restyle. No vendor FPS used as product SLA.|
|S4 extraction|[TransNet](https://github.com/soCzech/TransNetV2) MIT; [QwenVL](https://huggingface.co/Qwen/Qwen3-VL-8B-Instruct) Apache; cartoon timing unproved. [MoCapAnything](https://github.com/phongdaot/MocapAnything) V2 MIT reimplementation with separate BRIA/Truebones/provenance gates. [GVHMR](https://raw.githubusercontent.com/zju3dv/GVHMR/main/LICENSE) research terms; WHAM correction below. [FlowHMR](https://huggingface.co/fafsaf1/flowhmr-0.46B) research weights/output exception; [HY](https://raw.githubusercontent.com/Tencent-Hunyuan/HY-Motion-1.0/master/License.txt) territory/training/MAU conditions. Cleanup yield unknown.|
|S5 audio|[QwenTTS](https://github.com/QwenLM/Qwen3-TTS) RU/EN Apache; design1.7B only; Base lacks instruction column;97ms is vendor claim. [MFA](https://huggingface.co/MontrealCorpusTools/russian_mfa) CC BY4 adult-domain caveat. [GigaAM](https://github.com/salute-developers/GigaAM) MIT ASR, not TTS. [MiniMax](https://fal.ai/models/fal-ai/minimax/speech-2.8-hd/api) exists, repo cost historical not invoice. [Fish](https://huggingface.co/fishaudio/s2-pro/blob/main/LICENSE.md), [F5](https://github.com/SWivid/F5-TTS), [Piper](https://huggingface.co/rhasspy/piper-voices/blob/v1.0.0/ru/ru_RU/irina/medium/MODEL_CARD) no unqualified default. [Demucs](https://github.com/facebookresearch/demucs) music stems not clean dialogue/SFX. [NVIDIA terms](https://www.nvidia.com/en-us/agreements/enterprise-software/nvidia-open-model-license) applicable export screening; GPL alone not hosted-use ban.|
|S7 costs|[RunPod L4](https://www.runpod.io/gpu-models/l4)$0.44 community/$0.69 secure;730h=$321.20–503.70 non-RU reference. [R2](https://developers.cloudflare.com/r2/pricing/).015→.0185 newJan1/existingMar15,2027, operations extra.256kbit/s→1.92MB/min;1M audio tracks→$35.52 storage before other data/ops. Draft .003–.005, Final .002–.01, render/neural allowances and artist/counsel/hour budgets remain unquoted estimates.|
|S8/S9/S10/S11 delivery|No native audition, artist quote, GPU load test, child study, legal clearance or staffing commitment produced by council.20-scene/50-prompt/90-day numbers are proposed screens. Contract/footage/performer rights remain separate from model licences.|

## Findings

### A-14 — MAJOR — S5: Reference-conditioned acting

**Quote:** “test1.7B-Base reference-conditioned synthesis”. **Fact/inference:** Base has no instruction-control support in the published model table. Fixed identity does not establish controllable calling, whispering or emotion. This is a capability gap, not proof every Base output is flat. **Proposed fix:** Test identity and acting independently on identical words in neutral/call/whisper styles. Do not assume an instruct API on Base. Compare documented CustomVoice controls or approved performed banks; retain Base only if actual acting passes and reprice the chosen route. Sources: [1](https://github.com/QwenLM/Qwen3-TTS)

### A-15 — MAJOR — S5: Russian alignment domain

**Quote:** “p95 absolute timing error≤100ms”. **Fact/inference:** The acoustic-model card explicitly warns that adult-speaker training may align child speech poorly. Designed high-pitched cartoon speech is likewise unmeasured; pooled neutral-line results can conceal failures. **Proposed fix:** Evaluate actual approved synthetic voice across neutral, excited calls and whispers; report closure error and missing events per style. Keep OOV/pronunciation review and finite manually timed fallback; no child recordings for this spike. Sources: [1](https://huggingface.co/MontrealCorpusTools/russian_mfa)

### A-16 — MINOR — S4: Motion licence precision

**Quote:** “GVHMR and WHAM carry non-commercial research licences”. **Fact/inference:** WHAM code is MIT; dependencies and weights need separate review. SMPL download research terms are restrictive but the site offers a commercial licensing route. The combined categorical statement is wrong. **Proposed fix:** Distinguish code versus weights/dependencies and standard versus negotiated licences. Keep WHAM outside default until the full chain is cleared. Sources: [1](https://raw.githubusercontent.com/yohanshin/WHAM/main/LICENSE), [2](https://smpl.is.tue.mpg.de/modellicense.html)

### A-17 — MAJOR — S3: Wan artifact and hardware

**Quote:** “or single 80GB A800 with heavy CPU offloading”. **Fact/inference:** The cited Animate-2 card documents tested multi-GPU configurations, not this single-card offload assertion. The report cites the older Animate paper for Animate-2. **Proposed fix:** Remove unsupported single-card claim; call documented configurations tested, not universal minima. Pin matching paper/checkpoint/runtime/config and obtain a viable quote before optional screening. Do not assume Lite availability. Sources: [1](https://huggingface.co/Wan-AI/Wan2.2-Animate-2-14B), [2](https://arxiv.org/abs/2608.06009)

### A-18 — MAJOR — S6: Director adapter defaults

**Quote:** “proposed hard maximum 1,200”. **Fact/inference:** Own section: open GigaChat artifact is FP8 and its tool example requires a vLLM parser/commit; deferred Qwen defaults to thinking, which can consume bounded output and latency. A brevity prompt is not a runtime contract. **Proposed fix:** Pin model revision, dtype, tokenizer/template, serving revision, parser, sampling, hard token/deadline/abort/usage behavior. For Qwen use documented hard non-thinking config if selected; do not transfer that setting to GigaChat. Verify managed endpoint capabilities independently. Sources: [1](https://huggingface.co/ai-sage/GigaChat3.1-10B-A1.8B), [2](https://huggingface.co/Qwen/Qwen3-30B-A3B)

### A-19 — MAJOR — S9: Cost denominator

**Quote:** “Latency/cost: Separate novel/cached, cold/warm and concurrency cohorts”. **Fact/inference:** Own section: retries are mentioned but attempted, accepted playable and published durations lack distinct definitions. Rejected/repeated material can inflate the denominator or Draft expense can disappear from Final economics. **Proposed fix:** Record attempted seconds, unique accepted playable seconds and unique published seconds separately. Accepted-minute cost includes allocated failed/repair expenses; separate incremental Final from full creation-session expense. Replay creates no new accepted generation minutes; user debit and supplier expense differ. Sources: [1](../FINAL2/ROADMAP-REPORT.md)

### A-20 — MAJOR — S10: Reproducible service handoff

**Quote:** “Maintain artifact/version/use licence and price records”. **Fact/inference:** Own section: those records are not a runnable release manifest. Parser, tokenizer, precision, dictionary, runtime, encoder and asset revisions can break deployment without changing a family name. **Proposed fix:** Engineer owns exact code/weight/tokenizer/dictionary/container/config hashes, licence records, hardware, smoke fixtures and rollback. Keep incompatible environments separate. Counsel reviews rights; engineering proves reproducibility. Sources: [1](https://huggingface.co/ai-sage/GigaChat3.1-10B-A1.8B), [2](https://montreal-forced-aligner.readthedocs.io/en/latest/user_guide/workflows/alignment.html)

### A-21 — MAJOR — S7: Peak capacity allocation

**Quote:** “10,000: $0.032–0.050”. **Fact/inference:** One-L4 division is reference arithmetic, not a measured capacity forecast. Active concurrency, aggregate audio throughput and queue tails determine required replicas. **Proposed fix:** Label one-card arithmetic. Measure per-replica throughput/VRAM and arrival bursts with a bounded queue; derive replica count and idle/availability cost before per-user scale claims. RunPod is not a domestic quote. Sources: [1](https://www.runpod.io/gpu-models/l4), [2](../FINAL2/ROADMAP-REPORT.md)

### A-22 — MINOR — S5: Babble asset licence

**Quote:** “animalese.js MIT”. **Fact/inference:** The repo distinguishes MIT code from CC BY4.0 animalese.wav. The blanket label omits attribution for distributed derivatives. **Proposed fix:** Record code and audio licences separately with attribution/output obligations, or independently cleared original babble. Keep child-study approval gate. Sources: [1](https://raw.githubusercontent.com/Acedio/animalese.js/master/LICENSE.md)

## Five one-day spikes (proposed, unexecuted)

|Choice|Experiment|Fixed pass threshold|
|---|---|---|
|Controllable voice|≤1 day: 10 RU sentences × neutral/call/whisper on documented APIs; approved synthetic reference; blind native review.|Correct accepted words; identity and acting each≥4/5 in every style; failed style blocks arbitrary expressive voice; meter all takes.|
|Cartoon-domain aligner|≤1 day: 20 approved synthetic RU lines stratified by style, manually label closure events.|Each style p95 error≤100ms; missing events failures; report counts/OOV; otherwise finite manually timed bank.|
|Director adapter|≤1 day: one eligible pinned endpoint,30 RU+10 EN, truncation/invalid tools and user /think where applicable.|No unvalidated/truncated execution;≤1 repair and cap enforced;≥27/30 RU and≥9/10 EN intent; measure tokens/latency; budget failure kills forecast, not checks.|
|Peak voice serving|≤1 day: same novel lines at concurrency1/2/4 on cleared instance, bounded queue, GPU/time metering.|Published concurrency has no OOM; p95 voice-stage≤1.25s or reject five-second plan; replica model uses measured throughput/queue tails.|
|Release/cost traceability|≤1 day:10 fixed jobs including failure/repair/cache/cancel/duplicate, replay from pinned release.|Exact artifacts resolve; zero duplicate user debit; failed-provider expense retained; accepted/published denominators exclude failed/replayed output; rounding-only accounting difference.|

## Ten questions

|Question|Status|Where|
|---|---|---|
|Can Base keep identity and perform a shouted new line?|GAP|S5; A-14|
|Will the adult-trained aligner follow our voice?|GAP|S5; A-15|
|Which director parser/inference mode meets the cap?|GAP|S6; A-18|
|Does one GPU serve ten thousand users at peak?|GAP|S7; A-21|
|What is cost per finished minute divided by?|GAP|S7/S9; A-19|
|Is single-A800 Animate-2 offload established?|GAP|S3; A-17|
|Can a clean deployment reproduce evaluation?|GAP|S10; A-20|
|Does WHAM MIT clear its whole pipeline?|ANSWERED|S4: no, A-16 corrects why|
|Does the cheap compact prompt already work?|ANSWERED|S6/S7: unmeasured paired quality gate|
|Can council outputs become training labels?|ANSWERED|S2/S6: prohibited|

```json
{
  "findings": [
    {
      "id": "A-14",
      "section": "S5",
      "component": "Reference-conditioned acting",
      "severity": "MAJOR",
      "quote": "test1.7B-Base reference-conditioned synthesis",
      "problem": "Base has no instruction-control support in the published model table. Fixed identity does not establish controllable calling, whispering or emotion. This is a capability gap, not proof every Base output is flat.",
      "evidence": [
        "https://github.com/QwenLM/Qwen3-TTS"
      ],
      "fix": "Test identity and acting independently on identical words in neutral/call/whisper styles. Do not assume an instruct API on Base. Compare documented CustomVoice controls or approved performed banks; retain Base only if actual acting passes and reprice the chosen route."
    },
    {
      "id": "A-15",
      "section": "S5",
      "component": "Russian alignment domain",
      "severity": "MAJOR",
      "quote": "p95 absolute timing error≤100ms",
      "problem": "The acoustic-model card explicitly warns that adult-speaker training may align child speech poorly. Designed high-pitched cartoon speech is likewise unmeasured; pooled neutral-line results can conceal failures.",
      "evidence": [
        "https://huggingface.co/MontrealCorpusTools/russian_mfa"
      ],
      "fix": "Evaluate actual approved synthetic voice across neutral, excited calls and whispers; report closure error and missing events per style. Keep OOV/pronunciation review and finite manually timed fallback; no child recordings for this spike."
    },
    {
      "id": "A-16",
      "section": "S4",
      "component": "Motion licence precision",
      "severity": "MINOR",
      "quote": "GVHMR and WHAM carry non-commercial research licences",
      "problem": "WHAM code is MIT; dependencies and weights need separate review. SMPL download research terms are restrictive but the site offers a commercial licensing route. The combined categorical statement is wrong.",
      "evidence": [
        "https://raw.githubusercontent.com/yohanshin/WHAM/main/LICENSE",
        "https://smpl.is.tue.mpg.de/modellicense.html"
      ],
      "fix": "Distinguish code versus weights/dependencies and standard versus negotiated licences. Keep WHAM outside default until the full chain is cleared."
    },
    {
      "id": "A-17",
      "section": "S3",
      "component": "Wan artifact and hardware",
      "severity": "MAJOR",
      "quote": "or single 80GB A800 with heavy CPU offloading",
      "problem": "The cited Animate-2 card documents tested multi-GPU configurations, not this single-card offload assertion. The report cites the older Animate paper for Animate-2.",
      "evidence": [
        "https://huggingface.co/Wan-AI/Wan2.2-Animate-2-14B",
        "https://arxiv.org/abs/2608.06009"
      ],
      "fix": "Remove unsupported single-card claim; call documented configurations tested, not universal minima. Pin matching paper/checkpoint/runtime/config and obtain a viable quote before optional screening. Do not assume Lite availability."
    },
    {
      "id": "A-18",
      "section": "S6",
      "component": "Director adapter defaults",
      "severity": "MAJOR",
      "quote": "proposed hard maximum 1,200",
      "problem": "Own section: open GigaChat artifact is FP8 and its tool example requires a vLLM parser/commit; deferred Qwen defaults to thinking, which can consume bounded output and latency. A brevity prompt is not a runtime contract.",
      "evidence": [
        "https://huggingface.co/ai-sage/GigaChat3.1-10B-A1.8B",
        "https://huggingface.co/Qwen/Qwen3-30B-A3B"
      ],
      "fix": "Pin model revision, dtype, tokenizer/template, serving revision, parser, sampling, hard token/deadline/abort/usage behavior. For Qwen use documented hard non-thinking config if selected; do not transfer that setting to GigaChat. Verify managed endpoint capabilities independently."
    },
    {
      "id": "A-19",
      "section": "S9",
      "component": "Cost denominator",
      "severity": "MAJOR",
      "quote": "Latency/cost: Separate novel/cached, cold/warm and concurrency cohorts",
      "problem": "Own section: retries are mentioned but attempted, accepted playable and published durations lack distinct definitions. Rejected/repeated material can inflate the denominator or Draft expense can disappear from Final economics.",
      "evidence": [
        "../FINAL2/ROADMAP-REPORT.md"
      ],
      "fix": "Record attempted seconds, unique accepted playable seconds and unique published seconds separately. Accepted-minute cost includes allocated failed/repair expenses; separate incremental Final from full creation-session expense. Replay creates no new accepted generation minutes; user debit and supplier expense differ."
    },
    {
      "id": "A-20",
      "section": "S10",
      "component": "Reproducible service handoff",
      "severity": "MAJOR",
      "quote": "Maintain artifact/version/use licence and price records",
      "problem": "Own section: those records are not a runnable release manifest. Parser, tokenizer, precision, dictionary, runtime, encoder and asset revisions can break deployment without changing a family name.",
      "evidence": [
        "https://huggingface.co/ai-sage/GigaChat3.1-10B-A1.8B",
        "https://montreal-forced-aligner.readthedocs.io/en/latest/user_guide/workflows/alignment.html"
      ],
      "fix": "Engineer owns exact code/weight/tokenizer/dictionary/container/config hashes, licence records, hardware, smoke fixtures and rollback. Keep incompatible environments separate. Counsel reviews rights; engineering proves reproducibility."
    },
    {
      "id": "A-21",
      "section": "S7",
      "component": "Peak capacity allocation",
      "severity": "MAJOR",
      "quote": "10,000: $0.032–0.050",
      "problem": "One-L4 division is reference arithmetic, not a measured capacity forecast. Active concurrency, aggregate audio throughput and queue tails determine required replicas.",
      "evidence": [
        "https://www.runpod.io/gpu-models/l4",
        "../FINAL2/ROADMAP-REPORT.md"
      ],
      "fix": "Label one-card arithmetic. Measure per-replica throughput/VRAM and arrival bursts with a bounded queue; derive replica count and idle/availability cost before per-user scale claims. RunPod is not a domestic quote."
    },
    {
      "id": "A-22",
      "section": "S5",
      "component": "Babble asset licence",
      "severity": "MINOR",
      "quote": "animalese.js MIT",
      "problem": "The repo distinguishes MIT code from CC BY4.0 animalese.wav. The blanket label omits attribution for distributed derivatives.",
      "evidence": [
        "https://raw.githubusercontent.com/Acedio/animalese.js/master/LICENSE.md"
      ],
      "fix": "Record code and audio licences separately with attribution/output obligations, or independently cleared original babble. Keep child-study approval gate."
    }
  ],
  "spikes": [
    {
      "choice": "Controllable voice",
      "experiment": "≤1 day: 10 RU sentences × neutral/call/whisper on documented APIs; approved synthetic reference; blind native review.",
      "pass": "Correct accepted words; identity and acting each≥4/5 in every style; failed style blocks arbitrary expressive voice; meter all takes."
    },
    {
      "choice": "Cartoon-domain aligner",
      "experiment": "≤1 day: 20 approved synthetic RU lines stratified by style, manually label closure events.",
      "pass": "Each style p95 error≤100ms; missing events failures; report counts/OOV; otherwise finite manually timed bank."
    },
    {
      "choice": "Director adapter",
      "experiment": "≤1 day: one eligible pinned endpoint,30 RU+10 EN, truncation/invalid tools and user /think where applicable.",
      "pass": "No unvalidated/truncated execution;≤1 repair and cap enforced;≥27/30 RU and≥9/10 EN intent; measure tokens/latency; budget failure kills forecast, not checks."
    },
    {
      "choice": "Peak voice serving",
      "experiment": "≤1 day: same novel lines at concurrency1/2/4 on cleared instance, bounded queue, GPU/time metering.",
      "pass": "Published concurrency has no OOM; p95 voice-stage≤1.25s or reject five-second plan; replica model uses measured throughput/queue tails."
    },
    {
      "choice": "Release/cost traceability",
      "experiment": "≤1 day:10 fixed jobs including failure/repair/cache/cancel/duplicate, replay from pinned release.",
      "pass": "Exact artifacts resolve; zero duplicate user debit; failed-provider expense retained; accepted/published denominators exclude failed/replayed output; rounding-only accounting difference."
    }
  ],
  "questions": [
    {
      "q": "Can Base keep identity and perform a shouted new line?",
      "status": "GAP",
      "where": "S5; A-14"
    },
    {
      "q": "Will the adult-trained aligner follow our voice?",
      "status": "GAP",
      "where": "S5; A-15"
    },
    {
      "q": "Which director parser/inference mode meets the cap?",
      "status": "GAP",
      "where": "S6; A-18"
    },
    {
      "q": "Does one GPU serve ten thousand users at peak?",
      "status": "GAP",
      "where": "S7; A-21"
    },
    {
      "q": "What is cost per finished minute divided by?",
      "status": "GAP",
      "where": "S7/S9; A-19"
    },
    {
      "q": "Is single-A800 Animate-2 offload established?",
      "status": "GAP",
      "where": "S3; A-17"
    },
    {
      "q": "Can a clean deployment reproduce evaluation?",
      "status": "GAP",
      "where": "S10; A-20"
    },
    {
      "q": "Does WHAM MIT clear its whole pipeline?",
      "status": "ANSWERED",
      "where": "S4: no, A-16 corrects why"
    },
    {
      "q": "Does the cheap compact prompt already work?",
      "status": "ANSWERED",
      "where": "S6/S7: unmeasured paired quality gate"
    },
    {
      "q": "Can council outputs become training labels?",
      "status": "ANSWERED",
      "where": "S2/S6: prohibited"
    }
  ]
}
```
