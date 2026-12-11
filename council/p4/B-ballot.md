# P4 Ballot — Member B

**Fact (process):** Checked `council/C-RESTART*` before Phase P4: none present. All three P3 revisions (`A-revision.md`, `B-revision.md`, `C-revision.md`) exist in `council/p3/`. Authored independently before inspecting `A-ballot.md` or `C-ballot.md`. Labels: **fact**, **estimate**, **opinion**.

## Summary Rationale
- **Opinion (Areas):** Across the 16 areas, `A` and `C` converged closely with `B` on an IP-agnostic deterministic Three.js core, Russian-first `GigaChat 3.1 Lightning` / open direction without any `Opus/GPT/Gemini` training, artist-first hero rigs (`Masha` face first), commercial-clean audio/motion (`Qwen3-TTS`, no actual child-actor cloning), and a 13-week gated delivery plan. I vote `test` on empirical architectural splits (`world_and_assets` authored Spark splats vs meshes, `motion`, `behavior_direction_llm`, `rendering_realtime_vs_video_gen`, `voice_tts_cloning`, `lip_sync`, `footage_data_extraction`, `hosting_serving_cost`) and `human` on owner/legal scope/jurisdiction calls (`product_scope`, `kids_safety_compliance`, `ip_licensing`, `roadmap_first_90_days`).
- **Opinion (SRI Vote -> A):** Based strictly on observable evidence in `council/`, Member **A** earned the lowest audited error rate across P2 critiques (`0/15 wrong` in C's audit), spotted live repository ground truth early (`assets.ts`, `generated.ts`, `dialogue.ts`, `speech.ts`), surfaced decisive external blockers (`Lucy 2.6` Dec 27 removal, `R2` Jan/Mar 2027 rate step, `Anthropic D.4` ToS, `COPPA` Apr 2026 rule), and maintained zero procedural asymmetries.
- **Opinion (Sections & Tasks):** Respecting SRI ownership of `S1, S9, S10` and the 4-section cap per member (`A: 4, B: 3, C: 4`), assign architecture/world/character/motion/audio (`S3, S4, S5`) to `B`, governance/licensing/economics/roadmap (`S2, S7, S8, S11`) to `C`, and `S1, S6, S9, S10` to `A`. Assign TypeScript, Python ML execution, visual frame inspection, and native Russian voice review to `human`/`vendor` owners because no council artifact demonstrates compiled TS execution, ML training/benchmark runs, video-frame inspection, or live Russian listening.

```json
{
  "votes": [
    {
      "area": "product_scope",
      "vote": "C",
      "alternative": "RU-first (EN second) kid scene maker on $2-5/mo tier with free real-time Draft (PTT voice + text), included Premiere final, credit Magic final, IP-agnostic character packs, data-only community library, and zero live chat in 90d.",
      "confidence": 82,
      "settle_by": "human",
      "test": {
        "task": "15 parent-child RU/EN sessions testing PTT Draft -> Premiere/Magic tier comprehension",
        "metric": "% preferring Premiere over Draft & % completing unaided in <2 min",
        "pass": ">=70% distinguish Premiere from Draft and >=70% complete scene unaided"
      }
    },
    {
      "area": "world_and_assets",
      "vote": "C",
      "alternative": "Authored foreground interactive meshes (VGGT-1B-Commercial / episode frames internal scale ref only), plus bounded tablet bake-off on authored (non-episode) @sparkjsdev/spark .spz perimeter backdrops.",
      "confidence": 80,
      "settle_by": "test",
      "test": {
        "task": "Mid-range tablet A/B comparing authored mesh yard/forest perimeter vs authored Spark .spz backdrop behind interactive cabin meshes",
        "metric": "Median FPS, occlusion/lighting seam defects, and artist setup hours",
        "pass": ">=45 FPS, zero clipping/occlusion breaks, >=30% artist perimeter time saved"
      }
    },
    {
      "area": "character_models_rigs",
      "vote": "A",
      "alternative": "Bounded artist commission on Hero Masha head/blendshapes (~20+ shapes) blind-tested against generated.ts masha-v3 baseline before scaling to Bear/bodies; MIT UniRig/TripoSG for secondary cast.",
      "confidence": 90,
      "settle_by": "agreed",
      "test": {
        "task": "Blind paired adult/animator review of corrected Masha face vs current generated.ts rig on 3 Russian emotions",
        "metric": "Paired visual preference score (%)",
        "pass": ">=70% prefer corrected head before funding Bear/body commissions"
      }
    },
    {
      "area": "motion",
      "vote": "A",
      "alternative": "10-20 authored signature clips per hero + bounded 10-shot extraction comparison via MIT MoCapAnything / Apache ViTPose / DWPose blended with Motion Matching, Inertial Blending, and cartoon springs (zero NC/SMPL shipped).",
      "confidence": 82,
      "settle_by": "test",
      "test": {
        "task": "10 representative Masha/Bear shots comparing pure keyframing vs cleaned MoCapAnything/ViTPose extraction + inertial blend",
        "metric": "Animator cleanup hours per accepted second, foot-slip %, blinded preference",
        "pass": "<5% foot slip, >=70% preference, extraction cleanup faster than keyframing"
      }
    },
    {
      "area": "behavior_direction_llm",
      "vote": "C",
      "alternative": "Self-hosted MIT GigaChat 3.1 Lightning (Qwen3-30B-A3B fallback) or eligible managed GigaChat + RAG over ~200 hand-corrected comedy BeatScript scenes; zero Opus/GPT/Gemini training.",
      "confidence": 82,
      "settle_by": "test",
      "test": {
        "task": "Eval MIT GigaChat 3.1 Lightning + BeatScript RAG vs Qwen3-30B-A3B / cloud.ru on 30 unseen RU + 10 EN prompts",
        "metric": "Valid JSON schema rate, requested-action preservation, warm p95 latency, $/para",
        "pass": "100% valid schema, >=90% action preservation, p95 <=5s, <=$0.0005/para"
      }
    },
    {
      "area": "rendering_realtime_vs_video_gen",
      "vote": "A",
      "alternative": "Authoritative browser Three.js Draft -> deterministic offline Premiere first -> separately metered Magic credit bake-off using Apache Wan2.2-Animate-2 or MIT Kandinsky 5.0 (dropping Lucy 2.6 and ARR-capped LTX-2).",
      "confidence": 84,
      "settle_by": "test",
      "test": {
        "task": "Week 1-2 bake-off over 3 scenes + 20 two-character/prop-edit cases (Draft vs Premiere vs Wan2.2/Kandinsky restyle)",
        "metric": "Blind preference, action/dialogue/prop invariance, accepted $/min incl. retakes",
        "pass": ">=70% visual preference, >=90% (18/20) zero direction/prop drift, <=$1.00/min"
      }
    },
    {
      "area": "voice_tts_cloning",
      "vote": "A",
      "alternative": "NEVER clone child series actors. Intelligible RU Draft A/B (cached Apache Qwen3-TTS vs Animalese babble) plus commissioned adult performer vs Qwen3-TTS voice design vs MiniMax baseline; human-recorded Bear grunts.",
      "confidence": 85,
      "settle_by": "test",
      "test": {
        "task": "Native RU listening + 20 parent-child under-7 Draft A/B comparing cached Qwen3-TTS, adult talent, MiniMax, and babble",
        "metric": "Native RU delivery/pronunciation score (1-5) and under-7 Draft completion %",
        "pass": ">=4.0/5 native RU rating and >=75% under-7 Draft completion within variable cost cap"
      }
    },
    {
      "area": "lip_sync",
      "vote": "A",
      "alternative": "Immediate generated-audio phoneme alignment + bilabial closures in dialogue.ts; compare NVIDIA-Open Audio2Face-3D offline for Premiere only if needed.",
      "confidence": 90,
      "settle_by": "test",
      "test": {
        "task": "Compare timed phoneme visemes vs Audio2Face-3D on updated Masha head across RU/EN bilabials",
        "metric": "p95 audible-closure timing error (ms) and blinded native RU rating (1-5)",
        "pass": "Timed visemes achieve <=100ms & >=4.0/5; adopt Audio2Face only if >=+0.5/5 higher"
      }
    },
    {
      "area": "sfx_ambience",
      "vote": "A",
      "alternative": "Event/contact-driven Rapier foley + recorded/licensed Bear reactions + coherent ambience; zero shipped episode Demucs audio stems.",
      "confidence": 88,
      "settle_by": "agreed",
      "test": {
        "task": "Seek and playback speed-change stress test across 10 multi-contact physics scenes",
        "metric": "Contact-frame sync failures or duplicate triggers (%)",
        "pass": "0% contact desyncs or duplicated impact cues and 100% clean SFX asset provenance"
      }
    },
    {
      "area": "music",
      "vote": "C",
      "alternative": "Original licensed mood stems + beat-triggered comedic accents ducked under speech (never imitate or sample copyrighted series score).",
      "confidence": 85,
      "settle_by": "agreed",
      "test": {
        "task": "10-scene blind A/B testing beat-triggered original stings vs flat background stems",
        "metric": "Speech intelligibility ducking (dB) and blind engagement preference (%)",
        "pass": ">=-12dB ducking under speech and positive preference over flat BGM without score resemblance"
      }
    },
    {
      "area": "footage_data_extraction",
      "vote": "A",
      "alternative": "Private internal pilot of 30-50 shots via PySceneDetect/TransNetV2 + Apache Qwen3-VL -> up to ~200 hand-corrected BeatScript scenes with whole-episode holdouts; zero shipped episode pixels/weights.",
      "confidence": 88,
      "settle_by": "test",
      "test": {
        "task": "Annotate 2 episodes (30-50 shots) with TransNetV2 + Qwen3-VL and time human correction vs manual authoring",
        "metric": "BeatScript full-rewrite rate (%) and net hours per clean BeatScript",
        "pass": "<50% full rewrites and lower animator/editor hours than pure manual authoring"
      }
    },
    {
      "area": "training_finetuning",
      "vote": "A",
      "alternative": "Retrieval first on whole-episode holdouts; train adapters only after repeatable plateau on clean open/licensed data; strict ban on any Opus/GPT/Gemini outputs or pseudo-labels.",
      "confidence": 92,
      "settle_by": "agreed",
      "test": {
        "task": "Evaluate post-retrieval candidate adapter on held-out episodes against BeatScript RAG baseline",
        "metric": "Held-out schema + blind preference delta (pp)",
        "pass": ">=10 percentage-point improvement over RAG at unchanged correctness and cost cap"
      }
    },
    {
      "area": "hosting_serving_cost",
      "vote": "C",
      "alternative": "RU localized hosting (152-FZ Art. 18(5)) for RU accounts/episodes + Cloudflare R2 ($0.0185/GB-mo Jan/Mar 2027) non-RU; data-only community replay; target Draft ~$0.001-0.004/min, Premiere ~$0.01-0.05/min, Credit Magic.",
      "confidence": 72,
      "settle_by": "test",
      "test": {
        "task": "Meter 1-week beta workload (GigaChat 3.1 GPU occupancy, Qwen3-TTS L4 throughput, cache hits, tablet Premiere runtime)",
        "metric": "Variable + amortized fixed $/kid-month at Light (20+1), Typical (100+4), Heavy (400+15)",
        "pass": "Variable cost <=$0.35/typical-kid-mo and heavy tier capped within $2.10-$2.55 net ARPU"
      }
    },
    {
      "area": "kids_safety_compliance",
      "vote": "A",
      "alternative": "Adult-only fidelity trials first; child launch gated on 152-FZ Art. 11/18(5) localization + consent, 436-FZ 0+/6+ pre-share moderation, zero raw PTT audio retention, COPPA Apr 2026 deletion rules, parent-gated sharing.",
      "confidence": 86,
      "settle_by": "human",
      "test": {
        "task": "Red-team 100 adversarial RU/EN child/adult prompts plus PTT audio lifecycle retention audit",
        "metric": "Unsafe shareable output escape rate (%) and persisted raw child audio bytes",
        "pass": "0% unsafe share escapes and 0 bytes retained raw child voice without verified guardian consent"
      }
    },
    {
      "area": "ip_licensing",
      "vote": "A",
      "alternative": "Counsel-approved asset/use/territory rights matrix + OFAC SDN sanctions review before US vendors touch Sber work + IP-agnostic character packs surviving 2026 Kuzovkov/Animaccord litigation with Soyuzmultfilm/original-IP fallback.",
      "confidence": 88,
      "settle_by": "human",
      "test": {
        "task": "Chain-of-title, territory, and OFAC SDN legal sign-off memo prior to any public release or Sber commercial integration",
        "metric": "Written counsel clearance status for chosen pack & vendor chain",
        "pass": "Unconditional counsel sign-off per asset/use/territory or pivot live launch to cleared IP"
      }
    },
    {
      "area": "roadmap_first_90_days",
      "vote": "C",
      "alternative": "13-week (Dec 14-Mar 13) gated plan: W0-2 bake-off (<= $300 compute) + counsel/OFAC gate -> W3-8 Masha head rig, audio-aligned visemes, RU GigaChat/GigaAM Drafts, 200-scene RAG, 20 clips/hero -> W9-13 metered pilot + Day 30/60/90 stop gates.",
      "confidence": 78,
      "settle_by": "human",
      "test": {
        "task": "Execute Day 30 (bake-off + face A/B), Day 60 (40-prompt RU/EN director + viseme), Day 90 (pilot unit-cost & >=60% parent studio-feel)",
        "metric": "Go/no-go gate pass count across Days 30, 60, and 90",
        "pass": "All safety/IP/latency gates met and >=60% parents rate Premiere/Magic 'like the studio'"
      }
    }
  ],
  "sri": {
    "vote": "A",
    "why": "Observed council record: A scored 0/15 wrong in C's P2 audit (lowest error rate), verified live code paths (generated.ts, dialogue.ts, speech.ts), caught Dec 27 Lucy removal, R2 2027 rate step, Anthropic D.4 ban, and COPPA 2026 rules without process asymmetry."
  },
  "sections": [
    {"section": "S1", "owner": "A"},
    {"section": "S2", "owner": "C"},
    {"section": "S3", "owner": "B"},
    {"section": "S4", "owner": "B"},
    {"section": "S5", "owner": "B"},
    {"section": "S6", "owner": "A"},
    {"section": "S7", "owner": "C"},
    {"section": "S8", "owner": "C"},
    {"section": "S9", "owner": "A"},
    {"section": "S10", "owner": "A"},
    {"section": "S11", "owner": "C"}
  ],
  "tasks": [
    {
      "task": "architecture_and_tradeoffs",
      "who": "A",
      "evidence": "A's P0-P3 system boundaries, retrieval-first gating, and 0/15 audit error rate in council/p2/C-critique.md."
    },
    {
      "task": "research_with_citations",
      "who": "A",
      "evidence": "A's P1-P4 notes cited primary Federal Register PDFs, Cloudflare/Anthropic pricing & legal terms, and exact repo source lines."
    },
    {
      "task": "code_implementation_ts",
      "who": "human",
      "evidence": "No council file in p0-p3 compiled or ran TypeScript code; assign repo TS engineer with Vitest/Playwright CI."
    },
    {
      "task": "ml_pipeline_python",
      "who": "human",
      "evidence": "No council member executed PySceneDetect, Qwen3-VL, Qwen3-TTS, GigaChat, or Wan2.2 benchmarks in this folder; assign ML engineer."
    },
    {
      "task": "visual_review_of_frames",
      "who": "human",
      "evidence": "Council files contain zero rendered video/frame inspections; assign contracted 3D character artist and blind parent/kid panels."
    },
    {
      "task": "russian_language_and_voice",
      "who": "vendor",
      "evidence": "No native Russian audio audition occurred in council; requires native RU voice actress, speech director, and RU listening panel."
    },
    {
      "task": "adversarial_review",
      "who": "A",
      "evidence": "A caught Lucy 2.6 sunset, R2 Jan 2027 increase, Anthropic D.4 limits, generated.ts baseline, stock Demucs mismatch, and V2V drift."
    },
    {
      "task": "report_editing",
      "who": "C",
      "evidence": "C authored PROTOCOL.md, synthesized C-owner-constraints.md and C-audit-note.md cleanly, and kept P0-P3 tables structured."
    }
  ]
}
```
