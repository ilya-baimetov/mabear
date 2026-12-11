# P8 Red Team (Evidence Lens) — Member B

**Primary Lens:** Re-open primary sources for every number, price, benchmark, licence, and release date in **S5, S7, S8, and S9** of [FINAL/ROADMAP-REPORT.md](../FINAL/ROADMAP-REPORT.md) and [FINAL/SRI-BRIEF.md](../FINAL/SRI-BRIEF.md), plus self-critique across B's own sections (`S3`, `S4`, `S5`, `S8`). Labels: **fact**, **estimate**, **opinion**.

## Protocol Amendment-1 Conflict-of-Interest Audit (Authored by C)
- **Fact & Opinion:** [PROTOCOL-AMENDMENT-1.md](../PROTOCOL-AMENDMENT-1.md) distributes P8 lenses symmetrically (A: execution, B: evidence on S5/S7/S8/S9, C: strategy/IP), preserves SRI (`A`) integration and sign-off vetoes (`REJECT` only on unresolved `BLOCKER`), and restricts C to post-`FINAL2/DONE` clean-clone snapshotting. No biased rule detected.

---

## Mandatory Primary-Source Verification Log (`S5, S7, S8, S9`)
Everything below was re-opened against repo files or primary web sources on `2026-12-11` (`"Not found"` omitted per rule):
- **S5 Verified:** `src/shared/speech.ts` (`emotion: 'happy'`); `src/compiler/dialogue.ts` (`visemesFor` `(dur - 0.3s)` uniform spread); `docs/voice-integration/README.md` (`10,000` chars `/ $1` runtime allowance, `$2` historical cap, `$1.21057` total planned); `QwenLM/Qwen3-TTS` (`Apache-2.0`, RU+EN, author-claimed `97 ms` TTFA); `salute-developers/GigaAM` (`MIT`, ASR); `fishaudio/s2-pro` (`Fish Audio Research License`, no commercial rights); `SWivid/F5-TTS` (`CC-BY-NC` official weights); `rhasspy/piper-voices` `ru_RU` `irina` (`63.2 MB`, `Dataset License: Unknown`); `Plachtaa/seed-vc` (`GPL-3.0`, archived); `facebookresearch/demucs` (`vocals/drums/bass/other` only). **Gap found (`B-1`, `B-2`, `B-7`):** `Audio2Face-3D` US BIS export/sanctions clause unflagged (`NVIDIA Open Model License`), `Qwen3-TTS VoiceDesign` exists **only at `1.7B`** (`4.54 GB` BF16 / `8–12+ GB` VRAM), and performer budget excludes bilingual/synthetic-use buyout.
- **S7 Verified:** `Cloud.ru` Evolution tariff (`GigaChat3-10B-A1.8B` `12.20 RUB/M` incl. VAT = `10 + 2.20`; `GigaChat4 37B` `45.01 / 185.06 RUB/M`; `GigaChat3 Pro` `73.0292 / 176.3876 RUB/M`; `Whisper` `0.0061 RUB/s`; unilateral price/model change disclaimer verified); CBR official `Dec 11, 2026` rate = `82.7717 RUB/USD`; arithmetic `2,600 × 12.20 / 1e6 / 82.7717 = $0.000383/para` (`$0.00115/min`); `RunPod L4` `$0.44` Community / `$0.69` Secure (`730 × = $321.20–$503.70`); Cloudflare Workers `$5` min + R2 `$0.015 -> $0.0185/GB-mo` (`Jan 1 / Mar 15, 2027`). **Gap found (`B-3`, `B-9`):** `GigaChat4 37B` fallback pushes PTT Draft to `~$0.0095/min` (`$0.95/mo` Typical, breaching `$0.55` ceiling), and zero Russian domestic GPU quote exists yet.
- **S8 Verified:** Calendar span `Dec 14, 2026 – Mar 13, 2027` = exactly `90` inclusive calendar days (`18 + 31 + 28 + 13 = 90`); envelope arithmetic (`$4,800–$24,000 + $800–$4,000 + $1,200–$8,000 + $200–$900 = $7,000–$36,900`, rounded `$7k–$37k`). **Gap found (`B-4`, `B-5`):** `$5,000` first tranche collides mathematically with Phase 1–2 minimum/midpoint spend before `Day 30`, Phase 2/3 dates outrun `Day 30/60` gates by 10–12 ungated days, and `Wan2.2-Animate-2-14B` requires `2×–8× A800 (80GB)` or CPU offload unbudgeted in W0–2.
- **S9 Verified:** `TALLY.md` status totals (`2 DECIDED, 12 BAKE-OFF, 2 ILYA DECIDES`), raw audit totals (`A 2/24 = 8.33%`, `B 7/30 = 23.33%`, `C 6/30 = 20.00%`), and all 14 P1->P3 convergence flags accounted for. **Gap found (`B-8`):** stale `motion` foot-slip criticism despite `S4` defining it, missing `Qwen3-30B-A3B` fallback, and column swap on `ip_licensing`.

---

## Findings (9 Total; 5 Against B's Own Sections `S3, S4, S5, S8`)

1. **`B-1` [`BLOCKER`, `S5` — B's section]:** `Audio2Face-3D` (`NVIDIA Open Model License`) incorporates strict US BIS export-control & sanctions compliance (barring transfer/use by SDN-listed Sberbank/restricted Russian entities without legal exemption), plus `Audio2Emotion` restricts use strictly inside Audio2Face. S5 lists it as a candidate without screening it against OFAC/Sber deployment (`S2`/`S6`).
2. **`B-2` [`MAJOR`, `S5` / `S7` — touches B's `S5`]:** `Qwen3-TTS` `VoiceDesign` exists **only at `1.7B`** (`Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign`: ~`4.54 GB` weights, `8–12+ GB` VRAM under load; only `Base`/`CustomVoice` exist at `0.6B`), yet `S7` assumes unmeasured `10×` real-time single-L4 throughput *while* suggesting `GigaAM` shares the same GPU headroom without concurrency/OOM verification.
3. **`B-3` [`MAJOR`, `S7`]:** `S7` prices only `GigaChat3-10B-A1.8B` (`12.20 RUB/M`) into Table 229 (`Typical $0.108–$0.44`). If `10B` fails schema/acting and drops to `GigaChat4 37B` (`45.01 / 185.06 RUB/M` = `$0.00243/para × 3 = $0.00729/min`) plus Cloud.ru `Whisper` (`0.0061 RUB/s × 20s = $0.00147/min`) + `Qwen3-TTS` (`~$0.0007/min`), PTT Draft hits **`~$0.0095/min`** (`~$0.95/mo` Typical — **nearly 2× above** the `$0.55` variable gate before fixed GPU or moderation).
4. **`B-4` [`BLOCKER`, `S8` — B's section]:** Phase 1–2 (`Dec 14–Jan 24`) scopes Day 14 Counsel (`$1,200–$8,000`), Compute (`$300`), Masha Face Trial (`40–80h = $1,600–$8,000` per `S4`), AND RU voice/stems (`$800–$4,000`) — **`$3,900` absolute floor, `$12,600` midpoint, `$20,300` max** — making `S8`'s **`$5,000` pre-Day-30 tranche** mathematically insolvent at realistic contractor rates; additionally `Day30 Jan 12` precedes Phase 2's end (`Jan 24`) by 12 days and `Day60 Feb 11` precedes Phase 3's end (`Feb 21`) by 10 days, leaving work un-gated.
5. **`B-5` [`MAJOR`, `S3` / `S8` — B's sections]:** `S3` & `S8` budget `Wan2.2-Animate-2-14B` testing inside `W0–2 <= $300` and cap Magic at `<= $1.00/accepted minute`, omitting that `Wan-AI/Wan2.2-Animate-2-14B` defaults to **`8 × A800 (80GB)`** (`720p`) or **`2 × A800 (80GB)`** (`480p`), or single 80GB with heavy CPU offloading — unverified on Sber/RunPod cost tables and likely incompatible with cheap single-L4 inference.
6. **`B-6` [`MAJOR`, `S4` — B's section]:** `S4` budgets artist hours (`40–80h`, unsourced `$40–100/h`) for ~20 facial blendshapes while omitting the TypeScript/WebGL engineering hours required to bind those morph targets into `generated.ts` and `dialogue.ts`, understating real Day-30 critical-path labour.
7. **`B-7` [`MAJOR`, `S5` — B's section]:** `S5` puts `$500–$1,500` `[unsourced]` for a native Russian adult voice session without pricing bilingual `EN+RU` fluency, ongoing Phase 3–4 script pickups, or commercial **synthetic-clone / derivative adaptation buyout** rights required under `S2`.
8. **`B-8` [`MAJOR`, `S9`]:** Three cross-section drifts inside `S9`: (a) row `motion` still demands `"define foot-slip metric before claimed <5%"` even though `S4` line 120 already defines that exact metric; (b) row `behavior_direction_llm` omits the `Qwen3-30B-A3B` self-hosted fallback adopted in `S6`/`S11`/`TALLY.md`; (c) row `ip_licensing` puts `human gate` in column 2 (`Option backed by both non-authors`) instead of clean `A` vs `status` column.
9. **`B-9` [`MINOR`, `S7`]:** Cloud.ru tariff terms expressly allow unilateral rate/model changes without notice and provide zero domestic Russian GPU (`L4`/`A100`/`T4` VM) quote in `S7`, making domestic self-hosted `Qwen3-TTS` / `GigaAM` fixed costs an unverified gap (`$321–$504` relies solely on US/global RunPod L4).

---

## 10 Hardest Questions Ilya Is Likely To Ask

| # | Question | Status | Where / Missing Evidence |
|---|---|---|---|
| 1 | If `GigaChat3-10B-A1.8B` (`1.8B` active) fails BeatScript acting and we fall back to `GigaChat4 37B`, do free `$2–5/mo` Drafts still survive? | **`GAP`** | `S7` calculates `37B` at `$0.00243/para` (`3×` = `$0.0073/min`), omitted from `Table 229`; breaks `$0.55/mo` gate without aggressive daily Draft caps. |
| 2 | Can you legally use `Audio2Face-3D` inside a Sberbank-distributed Russian pipeline? | **`GAP`** | `S5` omits NVIDIA Open Model License US BIS export-control/sanctions restriction vs `OFAC SDN` status (`S2`). |
| 3 | What does hosting `Qwen3-TTS` + `GigaAM` actually cost inside Russia (`cloud.ru` / Yandex Cloud GPU VM, not US RunPod)? | **`GAP`** | `S7` notes RunPod L4 is non-Russia reference only and explicitly leaves domestic GPU VM + RU app hosting unquoted. |
| 4 | Does `$5,000` actually pay for Phase 1–2 (`Day 14` counsel + `Masha` head + RU voice) before `Day 30`? | **`GAP`** | `S8` ranges sum `$3,900–$20,300` (`~$12.6k` mid), exceeding `$5,000` unless scope/quotes are trimmed explicitly. |
| 5 | Does `Wan2.2-Animate-2-14B` run under `<= $1.00/accepted min` when its default config asks for `2×–8× A800 (80GB)`? | **`GAP`** | `S3`/`S8` cite `Wan2.2` without verifying quantized/single-GPU 480p latency and retake cost. |
| 6 | If Kuzovkov/Studio MiM and Animaccord are still litigating `Masha` in March 2027, what can we legally ship? | **`ANSWERED`** | `S2` §3 & `S11` Decision #1 (private Masha pack + IP-agnostic engine pivoted to Soyuzmultfilm or original IP). |
| 7 | Are we legally barred from cloning Masha's child actors or training on Opus/GPT/Gemini outputs? | **`ANSWERED`** | `S1`, `S2` §4, `S5`, `S6`, `S11` #6 (strictly prohibited by `PROTOCOL.md`, vendor ToS D.4/Gemini, and owner constraints). |
| 8 | What happens to a `$3/mo` subscription if heavy kids generate `400` Draft min + `15` Final min every month? | **`ANSWERED`** | `S7` §4 (`$0.43–$1.75` variable vs `$2.10–$2.55` net after store cut -> daily newly-directed Draft cap, unlimited free replays). |
| 9 | Why keep the Three.js WebGL engine instead of switching to Sora/Veo or real-time Lucy 2.6 diffusion? | **`ANSWERED`** | `S3` §1–2 (`Lucy` shuts down `Dec 27, 2026`; `LTX-2` caps free commercial `<$10M` ARR; diffusion costs `>$1.20–$72/min` and cannot preserve edits/props). |
| 10 | Which exact task is NOT yet proven by the AI council and requires human/vendor ownership first? | **`ANSWERED`** | `S10` (TypeScript patches, Python ML runs, visual frame inspection, native RU voice evaluation, and legal/sanctions counsel). |

```json
{
  "findings": [
    {
      "id": "B-1",
      "section": "S5",
      "severity": "BLOCKER",
      "quote": "Audio2Face3D | NVIDIA Open Model weights and separate SDK terms; server/offline pipeline. | Optional learned facial solver after aligned-viseme baseline",
      "problem": "NVIDIA Open Model License enforces US BIS export control and economic sanctions compliance, colliding with OFAC SDN-listed Sberbank/restricted Russian pipelines; Audio2Emotion companion component also forbids general reuse.",
      "evidence": [
        "https://huggingface.co/nvidia/Audio2Face-3D-v3.0",
        "https://www.nvidia.com/en-us/agreements/enterprise-software/nvidia-open-model-license/",
        "https://ofac.treasury.gov/recent-actions/20220406"
      ],
      "fix": "Flag Audio2Face-3D as subject to export-control/sanctions legal review alongside MiniMax before any Sber/Russia integration; keep actual-audio phoneme visemes as the clean commercial-safe default."
    },
    {
      "id": "B-2",
      "section": "S7",
      "severity": "MAJOR",
      "quote": "Ordinary Final, Qwen scenario | $0.002–0.01/min | Assumes 10x real-time TTS throughput ... self-hosted ASR has compute cost",
      "problem": "Qwen3-TTS VoiceDesign is published only at 1.7B parameters (~4.54 GB weights, 8-12+ GB VRAM under load; only Base/CustomVoice exist at 0.6B). Single-L4 10x throughput and co-hosting GigaAM ASR on the same GPU are unmeasured and risk VRAM/latency contention.",
      "evidence": [
        "https://github.com/QwenLM/Qwen3-TTS",
        "https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign"
      ],
      "fix": "Specify exact 1.7B VoiceDesign vs 0.6B CustomVoice checkpoint in S5/S7, benchmark single-L4 real-time factor at concurrency, and price GigaAM ASR separately unless co-hosted headroom is verified."
    },
    {
      "id": "B-3",
      "section": "S7",
      "severity": "MAJOR",
      "quote": "Managed10B arithmetic: ... $0.00115/new minute. Managed37B ≈ $0.00243/paragraph ... Typical | 100 | 4 | $0.108–0.44",
      "problem": "Table 229 models Typical ($0.108-$0.44) using only GigaChat3-10B ($0.00115/min) + Whisper ($0.00147/min at 0.0061 RUB/s x 20s) + Qwen Draft. If 10B fails intent/schema and falls back to GigaChat4 37B ($0.00729/min), PTT Draft hits ~$0.0095/min (~$0.95/mo Typical), breaching the $0.55 variable ceiling before fixed costs.",
      "evidence": [
        "https://cdn.cloud.ru/docs/legal/tariffs/evolution/current-version/foundation-models.pdf",
        "https://cloud.ru/documents/tariffs/evolution/foundation-models",
        "https://www.cbr.ru/currency_base/daily/?UniDbQuery.Posted=True&UniDbQuery.To=11.12.2026"
      ],
      "fix": "Add a Managed GigaChat4 37B fallback sensitivity row to S7 Usage Table showing ~$0.95-$1.25/Typical-mo and explicitly tightening daily Draft minutes if 10B fails."
    },
    {
      "id": "B-4",
      "section": "S8",
      "severity": "BLOCKER",
      "quote": "1: Dec14-27 ... 2: Dec28-Jan24 ... Day30 Jan12 ... Propose a $5,000 first tranche, including the $300 compute allowance.",
      "problem": "Phase 1-2 scopes Day14 counsel ($1,200-$8,000), $300 compute, Masha face trial ($1,600-$8,000 per S4), and RU performer/audio ($800-$4,000), totaling $3,900 min / ~$12,600 midpoint / $20,300 max -- breaking the $5,000 tranche. Also Day30 (Jan 12) and Day60 (Feb 11) stop gates fall 10-12 days BEFORE Phase 2 (Jan 24) and Phase 3 (Feb 21) finish.",
      "evidence": [
        "file:///Users/ilya.baimetov/Projects/mabear/council/FINAL/ROADMAP-REPORT.md#L107",
        "file:///Users/ilya.baimetov/Projects/mabear/council/FINAL/ROADMAP-REPORT.md#L265-L274"
      ],
      "fix": "Re-scope pre-Day-30 tranche work explicitly to Counsel Memo (<= $2,000) + $300 Compute + narrow Masha Head Pilot (<= $2,700 fixed quote) = <=$5,000, deferring full performer/stems past Day 30, and align Phase 2/3 end dates with Jan 12 / Feb 11 or add Jan 24 / Feb 21 exit gates."
    },
    {
      "id": "B-5",
      "section": "S3",
      "severity": "MAJOR",
      "quote": "Test Wan's documented driving-video/reference inputs ... fit a proposed $1/accepted-minute cap including retries ... Up to $300 compute allowance",
      "problem": "Wan-AI/Wan2.2-Animate-2-14B default distributed configs specify 8x A800 80GB (720p) or 2x A800 80GB (480p), or single 80GB A800 with heavy offloading. Multi-take retakes across 20 two-character clips risk exceeding the $1/accepted-minute target and $300 W0-2 budget unless 480p/distilled single-GPU cost is bounded first.",
      "evidence": [
        "https://huggingface.co/Wan-AI/Wan2.2-Animate-2-14B",
        "https://github.com/Wan-Video/Wan-Animate-2"
      ],
      "fix": "Bound the Week 0-2 Wan2.2-Animate-2 bake-off explicitly to 480p distillation/offloaded single-80GB A800/H100 testing on 5 screening clips (~$40-$80) before running all 20 held-out clips."
    },
    {
      "id": "B-6",
      "section": "S4",
      "severity": "MAJOR",
      "quote": "A 40-80-hour trial at assumed $40-100/h spans $1,600-8,000 ... Approximately 20 controllable expressions",
      "problem": "Quotes only artist hours (from unsourced $40-100/h planning assumptions) and omits TypeScript/Three.js engineering time needed to bind ~20+ new morph targets into generated.ts and dialogue.ts.",
      "evidence": [
        "file:///Users/ilya.baimetov/Projects/mabear/src/engine/characters/generated.ts",
        "file:///Users/ilya.baimetov/Projects/mabear/src/compiler/dialogue.ts"
      ],
      "fix": "Pair the 40-80h artist face trial in S4 with an explicit 16-32h TS runtime morph-target/lip-sync integration allocation from the founder engineering budget before Day 30 evaluation."
    },
    {
      "id": "B-7",
      "section": "S5",
      "severity": "MAJOR",
      "quote": "Adult performer | Explicit performance/synthetic-use contract; $500-1,500 session allowance is unquoted [unsourced]",
      "problem": "Single session allowance omits bilingual EN+RU delivery coverage, Phase 3-4 pickup revisions, and commercial synthetic-adaptation/perpetual rights buyout fees needed to satisfy S2 line 48.",
      "evidence": [
        "file:///Users/ilya.baimetov/Projects/mabear/council/FINAL/ROADMAP-REPORT.md#L48",
        "file:///Users/ilya.baimetov/Projects/mabear/council/FINAL/ROADMAP-REPORT.md#L136"
      ],
      "fix": "Label $500-$1,500 strictly as RU-only prototype audition/initial session fee and budget separate synthetic-use buyout + pickup contingency before broader rollouts."
    },
    {
      "id": "B-8",
      "section": "S9",
      "severity": "MAJOR",
      "quote": "define foot-slip metric before claimed <5% ... Managed GigaChat3-10B tariff candidate, managed37B and open3.1 Lightning ... ip_licensing | A (human gate)",
      "problem": "Three cross-section mismatches inside S9: S4 line 120 already defines the foot-slip metric; behavior_direction_llm omits the Qwen3-30B-A3B fallback listed in S6/S11; ip_licensing places 'human gate' in column 2 ('Option backed by both non-authors') rather than keeping column 2 clean.",
      "evidence": [
        "file:///Users/ilya.baimetov/Projects/mabear/council/FINAL/ROADMAP-REPORT.md#L120",
        "file:///Users/ilya.baimetov/Projects/mabear/council/FINAL/ROADMAP-REPORT.md#L292-L303"
      ],
      "fix": "Sync S9 motion gate with S4's defined metric, add Qwen3-30B-A3B fallback to behavior_direction_llm, and clean ip_licensing column 2 to 'A'."
    },
    {
      "id": "B-9",
      "section": "S7",
      "severity": "MINOR",
      "quote": "L4 reference only | $0.44/hour Community; $0.69 Secure | RunPod; not an approved Russian processing route",
      "problem": "S7 prices TTS GPU exclusively using non-Russian RunPod L4 ($321-$504/mo) and notes Cloud.ru allows unilateral price/model changes, leaving domestic Russian GPU rental pricing completely unquoted.",
      "evidence": [
        "https://www.runpod.io/gpu-models/l4",
        "https://cloud.ru/documents/tariffs/evolution/foundation-models"
      ],
      "fix": "Require an explicit domestic Russian GPU VM quote (e.g., Cloud.ru / Yandex Cloud L4/T4/A100 equivalents) as a Week 1-2 deliverable alongside the managed LLM comparison."
    }
  ],
  "questions": [
    {
      "q": "If managed GigaChat3-10B-A1.8B fails quality and we fall back to GigaChat4 37B, do free Drafts still fit a $2-5/mo subscription?",
      "status": "GAP",
      "where": "S7"
    },
    {
      "q": "Does NVIDIA Open Model License's US BIS export-control/sanctions clause block Audio2Face-3D in a Sberbank-affiliated Russian pipeline?",
      "status": "GAP",
      "where": "S5"
    },
    {
      "q": "What is the real domestic Russian GPU VM quote (Cloud.ru / Yandex Cloud) for serving 1.7B Qwen3-TTS VoiceDesign and GigaAM?",
      "status": "GAP",
      "where": "S7"
    },
    {
      "q": "Can the $5,000 pre-Day-30 cash tranche actually cover Day 14 counsel, $300 compute, Masha's face trial, and Phase 2 RU audio work?",
      "status": "GAP",
      "where": "S8"
    },
    {
      "q": "Does Wan2.2-Animate-2-14B achieve <= $1.00/accepted min (incl. retakes) outside an 8x A800 80GB cluster?",
      "status": "GAP",
      "where": "S3"
    },
    {
      "q": "If Kuzovkov/Studio MiM and Animaccord are still litigating Masha title in March 2027, what can legally ship?",
      "status": "ANSWERED",
      "where": "S2"
    },
    {
      "q": "Are cloning series child actors or training on Opus/GPT/Gemini outputs strictly prohibited everywhere?",
      "status": "ANSWERED",
      "where": "S6"
    },
    {
      "q": "How do we stop heavy users (400 draft + 15 final min) from making $3/mo subscriptions unprofitable?",
      "status": "ANSWERED",
      "where": "S7"
    },
    {
      "q": "Why keep Three.js WebGL instead of switching to Veo 3.1, Sora-style T2V, or live Lucy 2.6 diffusion?",
      "status": "ANSWERED",
      "where": "S3"
    },
    {
      "q": "Which execution tasks remain unverified by this AI council and require human or vendor sign-off first?",
      "status": "ANSWERED",
      "where": "S10"
    }
  ]
}
```
