# A — P8 architecture and integration red team

**Fact:** Read v1 report and brief, current schema/director/speech ledger/auth and audio boundaries. No code execution benchmark, paid API or device test. No restart file at phase start. This review follows the updated technical-first amendment.

**Opinion:** Engine-first thesis survives. Thirteen MAJOR findings: integration fixes/spikes, not demonstrated impossibility. Seven address my own sections S1/S6/S9/S10. Twelve concern technical architecture/evaluation/capacity; A-11 concerns staffing and interface accountability. Thresholds below are proposed, not measured.

## Coverage and surviving choices

|Section|Checked / conclusion|
|---|---|
|S1|Constraints and staging hold; scenario mismatch A-9|
|S2|Separate asset/weight rights and conditional private use hold; no new title determination; B/C legal/tool audit remains needed|
|S3|Engine authority and optional neural finishing hold; contracts/device/export A-1/5/6/7|
|S4|Generated faces acknowledged; matched cleanup-versus-authoring is appropriate, yield unmeasured|
|S5|Actual-audio timing appropriate; missing adapter A-12|
|S6|RU-first and training ban hold; missing enforcement A-2/3/4/13|
|S7|Arithmetic checked with stated assumptions; reserved-vs-usage distinction correct. A did not reverify every tariff in P8; latest PDF open failed, B owns price audit|
|S8|Dates and conditional launch hold; WBS missing A-10|
|S9|16 keys/tally preserved; sampling A-8|
|S10|No unearned coding/listening ability claimed; staffing A-11|
|S11|Uncertainty/owner decisions retained; no legal outcome assumed|

**Fact:** Workers docs specify 128MB isolate memory and six simultaneous outgoing connections; DO inherits Workers limits and has additional storage/body limits. This supports orchestration/media separation, not rejection of Cloudflare. MDN documents low-level encoding APIs and autoplay restrictions; audio requires a deliberate unlock path. [Workers](https://developers.cloudflare.com/workers/platform/limits/), [DO](https://developers.cloudflare.com/durable-objects/platform/limits/), [WebCodecs](https://developer.mozilla.org/en-US/docs/Web/API/WebCodecs_API), [autoplay](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay).

## Findings

### A-1 — MAJOR — S3 / Versioned interchange contracts

**Quote:** Store timeline, asset hashes, pack/compiler/engine versions, seeds, explicit cue times and audio IDs.

**Opinion/problem:** No units, clock, immutable revision, preconditions, mutation invalidation or unsupported-action response. Current BeatScript is bounded; a new director cannot invent executable actions.

**Fix:** Define IntentPlan → BeatScript → CompiledScene → AudioManifest → FinalManifest with integer ticks and versions; reject unsupported actions before charging. Show one running/shouting example and migration policy.

**Evidence:** [source 1](../../src/shared/schema.ts), [source 2](../../src/shared/worldState.ts)

### A-2 — MAJOR — S6 / Latency/fallback; own section

**Quote:** target warm p95 ≤5 seconds to first playable beat

**Opinion/problem:** Gate could pass on silent idle; planning, loading and audio readiness have no allocated deadlines; cache-hit and novel cohorts mixed.

**Fix:** Measure submit-to-directed-motion and submit-to-first-intelligible-line separately; allocate 5s warm text budget, one repair within total deadline, audio unlock and explicit template fallback.

**Evidence:** [source 1](../../worker/direct.ts), [source 2](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay)

### A-3 — MAJOR — S6 / Durable quota/job states; own section

**Quote:** Per-account inference quota and parent-controlled final credits survive replay/retry/concurrency

**Opinion/problem:** No atomic reservations, idempotency, cancellation or unknown-result reconciliation; current single-demo speech ledger is not product multi-account credit authority.

**Fix:** Account+intent-revision key; reserve bounded maximum before upstream submission; persist job states; never blindly retry lost acknowledgments; reconcile before releasing holds; never double-debit user.

**Evidence:** [source 1](../../worker/speech.ts), [source 2](../../worker/rateLimit.ts)

### A-4 — MAJOR — S6 / Cache/publication security; own section

**Quote:** Private drafts; parent-approved finals; no child chat/open feed

**Opinion/problem:** Content hashes do not authorize access. Missing cross-account cache, revoked pack, stale parent approval and secret boundaries.

**Fix:** Account-scoped private artifacts; authorize every fetch; approval binds exact final hash and expires on edit; allowlist provider URLs; keys server-only; redact logs; revoke on deletion and test cross-account requests.

**Evidence:** [source 1](../../worker/auth.ts), [source 2](../../worker/speech.ts)

### A-5 — MAJOR — S3 / Media compute/backend boundary

**Quote:** Deterministic Final

**Opinion/problem:** No chosen export topology or queue/storage mapping. Worker orchestration is not unrestricted media compute; playing a scene does not prove export.

**Fix:** Separate API/job metadata from GPU/encoder; stream blobs into object storage; one eligible region/backend; persistent status/cancel; local replay fallback; no cloud export promise without quote and test.

**Evidence:** [source 1](https://developers.cloudflare.com/workers/platform/limits/), [source 2](https://developers.cloudflare.com/durable-objects/platform/limits/), [source 3](https://developer.mozilla.org/en-US/docs/Web/API/WebCodecs_API)

### A-6 — MAJOR — S3 / Replay authority

**Quote:** version pinning alone does not prove identical physics everywhere

**Opinion/problem:** Correct caveat, but no authoritative replay choice. Live physics, longer final speech and seek-triggered cues can diverge.

**Fix:** Bake final transforms/events/timing or store reviewed video. Draft may simulate; final does not rerun unconstrained physics. Define tolerances and retiming/approval contract; pixel identity not required.

**Evidence:** [source 1](../../src/engine/player/kinematics.ts), [source 2](../../src/compiler/audioCues.ts)

### A-7 — MAJOR — S3 / Target devices

**Quote:** Target ≥45fps on the chosen tablet

**Opinion/problem:** No tablet chosen, no core-frame/load budget, and optional splats have a stronger gate than main product; export/autoplay/backgrounding untested.

**Fix:** Record exact available iPad/Safari, lower-end Android/Chrome and desktop; provisional 30fps core scene floor; p95 intervals, bytes, thermal/context-loss tests and 720p export. Unsupported export retains replay and clearly declines export.

**Evidence:** [source 1](https://developer.mozilla.org/en-US/docs/Web/API/WebCodecs_API), [source 2](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay)

### A-8 — MAJOR — S9 / Evaluation design; own section

**Quote:** at least 70% paired adult preference

**Opinion/problem:** No scene unit, raters, ties, randomization or language denominators. Repeat ratings of one easy clip could pass.

**Fix:** Preregister 20 held-out scenes × 3 independent adult raters, side randomized, ties not wins; ≥14/20 scenes majority preference, no critical errors; raw RU/EN denominators, development disjoint; screening not population proof.

**Evidence:** [source 1](../FINAL/ROADMAP-REPORT.md), [source 2](../p4/TALLY.md)

### A-9 — MAJOR — S1 / Cost scenario consistency; own section

**Quote:** Typical 100 draft + 4 final minutes implies $0.14–0.30

**Opinion/problem:** S1 draft target $0.001 differs from S7 scenario $0.001–0.004. Whether final cost includes prior drafting unclear.

**Fix:** Use S7 forecast consistently in S1; distinguish target; final incremental to existing approved draft, all retries counted; new-session cost separate.

**Evidence:** [source 1](../FINAL/ROADMAP-REPORT.md)

### A-10 — MAJOR — S8 / Single-builder critical path

**Quote:** Founder engineering adds320–480 hours.

**Opinion/problem:** No WBS for director migration, job ledger, alignment, export, localization and safety; optional models/two regions can consume builder.

**Fix:** Hours by work package with explicit ceiling and contingency/dependencies. Baseline RU text, one set, adult demo, one eligible region. Defer PTT, second region, neural finishing, splats and training unless core passes with spare capacity.

**Evidence:** [source 1](../FINAL/ROADMAP-REPORT.md), [source 2](../p3/A-revision.md)

### A-11 — MAJOR — S10 / Integration staffing; own section

**Quote:** One engineer must own the runtime and cost instrumentation

**Opinion/problem:** Roles are not staffed capacity; no clear receiver for face rig channels, clips and speech integration.

**Fix:** Deliverable/accountable human/receiver/evidence/availability table. Engineer owns rig/audio integration; Ilya confirms people and quotes before dates. Missing artist/native reviewer blocks fidelity claim.

**Evidence:** [source 1](../p4/TALLY.md)

### A-12 — MAJOR — S5 / Audio alignment adapter

**Quote:** Align mouth shapes to actual generated audio.

**Opinion/problem:** No selected aligner/fallback, sample clock, phoneme inventory or rig-channel map; RU support is not a viseme adapter.

**Fix:** One-day pinned lawful aligner spike on 20 RU lines; manual closure labels, canonical sample clock and viseme/blendshape map; p95≤100ms. Failure uses manually timed cleared line bank, not uniform text timing.

**Evidence:** [source 1](../../src/compiler/dialogue.ts), [source 2](../../src/engine/characters/generated.ts), [source 3](https://huggingface.co/nvidia/Audio2Face-3D-v3.0)

### A-13 — MAJOR — S6 / Moderation outage; own section

**Quote:** ambiguous/failed checks cannot publish

**Opinion/problem:** Child private playback could expose harmful content before publication; no outage/region contract or final-artifact check path.

**Fix:** Before child playback require approved input/plan/dialogue; uncertain response returns safe template; final artifact separately approved. Test provider outage, stale approval, malicious retrieval and delete/revoke; metadata-only incident logs.

**Evidence:** [source 1](../FINAL/ROADMAP-REPORT.md), [source 2](../../worker/direct.ts)

## Five ≤one-day spikes (proposals, not authorized execution)

|Choice|Experiment|Pass/fail|
|---|---|---|
|Director-to-player contract/latency|≤1 engineer-day: one eligible endpoint or fixtures to schema; 30 RU cases with spans, bad plans and timeouts. Fixtures cannot prove provider latency.|All executable plans valid; ≥27/30 intent; no unsupported execution; warm live p95 motion≤5s, speech separately. Failure narrows to explicit templates.|
|Device playback/export|≤1 day: same 60s scene on available named devices; seek/background/resume, 720p export.|Every targeted device median≥30fps, p95 frame interval≤50ms, no context loss or missing cues. Export≤3× duration and A/V drift≤100ms or explicitly unsupported; no extrapolation.|
|Audio-to-rig mapping|≤1 day: 20 short RU lines, lawful pinned aligner, manual closure labels and current rig; manual bank if setup exceeds day.|Unchanged words; p95 closure≤100ms; no invalid channels. Native acting separate. Failure to manually timed bank.|
|Durable jobs/access|≤1 day with provider stub: 100 duplicate submits, lost acknowledgment, restart, cancel, two accounts and stale approval.|At most one logical upstream submit/key, one user debit, zero cross-account fetch/stale publish; unknown submission held for reconciliation.|
|Final replay authority|≤1 day: bake scene with contact/carry/speech; desktop/tablet comparison at ticks and ten seeks.|Same event/prop/dialogue sequence; position error≤1cm, cue≤1 frame at chosen rate; dynamic object baked or excluded if failure. No pixel equality.|

## Ten hardest questions

|Question|Status|Where|
|---|---|---|
|Which artifacts connect director, rig, speech and renderer?|GAP|S3/S5|
|Does five seconds mean movement or intelligible speech?|GAP|S6|
|Can retries/two tabs double-charge?|GAP|S6|
|What if provider acceptance acknowledgment is lost?|GAP|S6|
|Can another account guess a hash and get private dialogue?|GAP|S6|
|Which tablet exports a minute without failure?|GAP|S3|
|How does Final handle a longer speech take?|GAP|S3|
|Why not everything as video?|ANSWERED|S3 persistent editable state|
|Can council/premium outputs train Russia director?|ANSWERED|S2/S6 prohibited|
|What fits one builder and first $5,000?|GAP|S1/S8/S10|

```json
{
  "findings": [
    {
      "id": "A-1",
      "section": "S3",
      "component": "Versioned interchange contracts",
      "severity": "MAJOR",
      "quote": "Store timeline, asset hashes, pack/compiler/engine versions, seeds, explicit cue times and audio IDs.",
      "problem": "No units, clock, immutable revision, preconditions, mutation invalidation or unsupported-action response. Current BeatScript is bounded; a new director cannot invent executable actions.",
      "evidence": [
        "../../src/shared/schema.ts",
        "../../src/shared/worldState.ts"
      ],
      "fix": "Define IntentPlan → BeatScript → CompiledScene → AudioManifest → FinalManifest with integer ticks and versions; reject unsupported actions before charging. Show one running/shouting example and migration policy."
    },
    {
      "id": "A-2",
      "section": "S6",
      "component": "Latency/fallback; own section",
      "severity": "MAJOR",
      "quote": "target warm p95 ≤5 seconds to first playable beat",
      "problem": "Gate could pass on silent idle; planning, loading and audio readiness have no allocated deadlines; cache-hit and novel cohorts mixed.",
      "evidence": [
        "../../worker/direct.ts",
        "https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay"
      ],
      "fix": "Measure submit-to-directed-motion and submit-to-first-intelligible-line separately; allocate 5s warm text budget, one repair within total deadline, audio unlock and explicit template fallback."
    },
    {
      "id": "A-3",
      "section": "S6",
      "component": "Durable quota/job states; own section",
      "severity": "MAJOR",
      "quote": "Per-account inference quota and parent-controlled final credits survive replay/retry/concurrency",
      "problem": "No atomic reservations, idempotency, cancellation or unknown-result reconciliation; current single-demo speech ledger is not product multi-account credit authority.",
      "evidence": [
        "../../worker/speech.ts",
        "../../worker/rateLimit.ts"
      ],
      "fix": "Account+intent-revision key; reserve bounded maximum before upstream submission; persist job states; never blindly retry lost acknowledgments; reconcile before releasing holds; never double-debit user."
    },
    {
      "id": "A-4",
      "section": "S6",
      "component": "Cache/publication security; own section",
      "severity": "MAJOR",
      "quote": "Private drafts; parent-approved finals; no child chat/open feed",
      "problem": "Content hashes do not authorize access. Missing cross-account cache, revoked pack, stale parent approval and secret boundaries.",
      "evidence": [
        "../../worker/auth.ts",
        "../../worker/speech.ts"
      ],
      "fix": "Account-scoped private artifacts; authorize every fetch; approval binds exact final hash and expires on edit; allowlist provider URLs; keys server-only; redact logs; revoke on deletion and test cross-account requests."
    },
    {
      "id": "A-5",
      "section": "S3",
      "component": "Media compute/backend boundary",
      "severity": "MAJOR",
      "quote": "Deterministic Final",
      "problem": "No chosen export topology or queue/storage mapping. Worker orchestration is not unrestricted media compute; playing a scene does not prove export.",
      "evidence": [
        "https://developers.cloudflare.com/workers/platform/limits/",
        "https://developers.cloudflare.com/durable-objects/platform/limits/",
        "https://developer.mozilla.org/en-US/docs/Web/API/WebCodecs_API"
      ],
      "fix": "Separate API/job metadata from GPU/encoder; stream blobs into object storage; one eligible region/backend; persistent status/cancel; local replay fallback; no cloud export promise without quote and test."
    },
    {
      "id": "A-6",
      "section": "S3",
      "component": "Replay authority",
      "severity": "MAJOR",
      "quote": "version pinning alone does not prove identical physics everywhere",
      "problem": "Correct caveat, but no authoritative replay choice. Live physics, longer final speech and seek-triggered cues can diverge.",
      "evidence": [
        "../../src/engine/player/kinematics.ts",
        "../../src/compiler/audioCues.ts"
      ],
      "fix": "Bake final transforms/events/timing or store reviewed video. Draft may simulate; final does not rerun unconstrained physics. Define tolerances and retiming/approval contract; pixel identity not required."
    },
    {
      "id": "A-7",
      "section": "S3",
      "component": "Target devices",
      "severity": "MAJOR",
      "quote": "Target ≥45fps on the chosen tablet",
      "problem": "No tablet chosen, no core-frame/load budget, and optional splats have a stronger gate than main product; export/autoplay/backgrounding untested.",
      "evidence": [
        "https://developer.mozilla.org/en-US/docs/Web/API/WebCodecs_API",
        "https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay"
      ],
      "fix": "Record exact available iPad/Safari, lower-end Android/Chrome and desktop; provisional 30fps core scene floor; p95 intervals, bytes, thermal/context-loss tests and 720p export. Unsupported export retains replay and clearly declines export."
    },
    {
      "id": "A-8",
      "section": "S9",
      "component": "Evaluation design; own section",
      "severity": "MAJOR",
      "quote": "at least 70% paired adult preference",
      "problem": "No scene unit, raters, ties, randomization or language denominators. Repeat ratings of one easy clip could pass.",
      "evidence": [
        "../FINAL/ROADMAP-REPORT.md",
        "../p4/TALLY.md"
      ],
      "fix": "Preregister 20 held-out scenes × 3 independent adult raters, side randomized, ties not wins; ≥14/20 scenes majority preference, no critical errors; raw RU/EN denominators, development disjoint; screening not population proof."
    },
    {
      "id": "A-9",
      "section": "S1",
      "component": "Cost scenario consistency; own section",
      "severity": "MAJOR",
      "quote": "Typical 100 draft + 4 final minutes implies $0.14–0.30",
      "problem": "S1 draft target $0.001 differs from S7 scenario $0.001–0.004. Whether final cost includes prior drafting unclear.",
      "evidence": [
        "../FINAL/ROADMAP-REPORT.md"
      ],
      "fix": "Use S7 forecast consistently in S1; distinguish target; final incremental to existing approved draft, all retries counted; new-session cost separate."
    },
    {
      "id": "A-10",
      "section": "S8",
      "component": "Single-builder critical path",
      "severity": "MAJOR",
      "quote": "Founder engineering adds320–480 hours.",
      "problem": "No WBS for director migration, job ledger, alignment, export, localization and safety; optional models/two regions can consume builder.",
      "evidence": [
        "../FINAL/ROADMAP-REPORT.md",
        "../p3/A-revision.md"
      ],
      "fix": "Hours by work package with explicit ceiling and contingency/dependencies. Baseline RU text, one set, adult demo, one eligible region. Defer PTT, second region, neural finishing, splats and training unless core passes with spare capacity."
    },
    {
      "id": "A-11",
      "section": "S10",
      "component": "Integration staffing; own section",
      "severity": "MAJOR",
      "quote": "One engineer must own the runtime and cost instrumentation",
      "problem": "Roles are not staffed capacity; no clear receiver for face rig channels, clips and speech integration.",
      "evidence": [
        "../p4/TALLY.md"
      ],
      "fix": "Deliverable/accountable human/receiver/evidence/availability table. Engineer owns rig/audio integration; Ilya confirms people and quotes before dates. Missing artist/native reviewer blocks fidelity claim."
    },
    {
      "id": "A-12",
      "section": "S5",
      "component": "Audio alignment adapter",
      "severity": "MAJOR",
      "quote": "Align mouth shapes to actual generated audio.",
      "problem": "No selected aligner/fallback, sample clock, phoneme inventory or rig-channel map; RU support is not a viseme adapter.",
      "evidence": [
        "../../src/compiler/dialogue.ts",
        "../../src/engine/characters/generated.ts",
        "https://huggingface.co/nvidia/Audio2Face-3D-v3.0"
      ],
      "fix": "One-day pinned lawful aligner spike on 20 RU lines; manual closure labels, canonical sample clock and viseme/blendshape map; p95≤100ms. Failure uses manually timed cleared line bank, not uniform text timing."
    },
    {
      "id": "A-13",
      "section": "S6",
      "component": "Moderation outage; own section",
      "severity": "MAJOR",
      "quote": "ambiguous/failed checks cannot publish",
      "problem": "Child private playback could expose harmful content before publication; no outage/region contract or final-artifact check path.",
      "evidence": [
        "../FINAL/ROADMAP-REPORT.md",
        "../../worker/direct.ts"
      ],
      "fix": "Before child playback require approved input/plan/dialogue; uncertain response returns safe template; final artifact separately approved. Test provider outage, stale approval, malicious retrieval and delete/revoke; metadata-only incident logs."
    }
  ],
  "spikes": [
    {
      "choice": "Director-to-player contract/latency",
      "experiment": "≤1 engineer-day: one eligible endpoint or fixtures to schema; 30 RU cases with spans, bad plans and timeouts. Fixtures cannot prove provider latency.",
      "pass": "All executable plans valid; ≥27/30 intent; no unsupported execution; warm live p95 motion≤5s, speech separately. Failure narrows to explicit templates."
    },
    {
      "choice": "Device playback/export",
      "experiment": "≤1 day: same 60s scene on available named devices; seek/background/resume, 720p export.",
      "pass": "Every targeted device median≥30fps, p95 frame interval≤50ms, no context loss or missing cues. Export≤3× duration and A/V drift≤100ms or explicitly unsupported; no extrapolation."
    },
    {
      "choice": "Audio-to-rig mapping",
      "experiment": "≤1 day: 20 short RU lines, lawful pinned aligner, manual closure labels and current rig; manual bank if setup exceeds day.",
      "pass": "Unchanged words; p95 closure≤100ms; no invalid channels. Native acting separate. Failure to manually timed bank."
    },
    {
      "choice": "Durable jobs/access",
      "experiment": "≤1 day with provider stub: 100 duplicate submits, lost acknowledgment, restart, cancel, two accounts and stale approval.",
      "pass": "At most one logical upstream submit/key, one user debit, zero cross-account fetch/stale publish; unknown submission held for reconciliation."
    },
    {
      "choice": "Final replay authority",
      "experiment": "≤1 day: bake scene with contact/carry/speech; desktop/tablet comparison at ticks and ten seeks.",
      "pass": "Same event/prop/dialogue sequence; position error≤1cm, cue≤1 frame at chosen rate; dynamic object baked or excluded if failure. No pixel equality."
    }
  ],
  "questions": [
    {
      "q": "Which artifacts connect director, rig, speech and renderer?",
      "status": "GAP",
      "where": "S3/S5"
    },
    {
      "q": "Does five seconds mean movement or intelligible speech?",
      "status": "GAP",
      "where": "S6"
    },
    {
      "q": "Can retries/two tabs double-charge?",
      "status": "GAP",
      "where": "S6"
    },
    {
      "q": "What if provider acceptance acknowledgment is lost?",
      "status": "GAP",
      "where": "S6"
    },
    {
      "q": "Can another account guess a hash and get private dialogue?",
      "status": "GAP",
      "where": "S6"
    },
    {
      "q": "Which tablet exports a minute without failure?",
      "status": "GAP",
      "where": "S3"
    },
    {
      "q": "How does Final handle a longer speech take?",
      "status": "GAP",
      "where": "S3"
    },
    {
      "q": "Why not everything as video?",
      "status": "ANSWERED",
      "where": "S3 persistent editable state"
    },
    {
      "q": "Can council/premium outputs train Russia director?",
      "status": "ANSWERED",
      "where": "S2/S6 prohibited"
    },
    {
      "q": "What fits one builder and first $5,000?",
      "status": "GAP",
      "where": "S1/S8/S10"
    }
  ]
}
```
