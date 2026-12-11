# C — P9 triage (sections S2, S7, S11)

**Input check (fact):** all three P8 files exist; no `C-RESTART*`. I triaged every finding in `p8/A-redteam.md`, `p8/B-redteam.md` and `p8/C-redteam.md` whose section is S2, S7 or S11. A's red team has none for those sections. Revised full texts: `p9/S2-C.md`, `p9/S7-C.md`, `p9/S11-C.md`.

| Finding | Severity | Disposition | Where fixed / why |
|---|---|---|---|
| C-1 (S7) director prompt is ~20k tokens, not 2k | BLOCKER | **ACCEPT** | S7 §1, §3, §5: re-priced from measured token counts; Phase 1 prompt compaction to ≤4k; prefix-caching route compared; typical passes only with compaction; heavy needs a daily cap |
| C-2 (S7) store fee doesn't apply to Russia | MAJOR | **ACCEPT** | S7 §6: Google Play billing paused; rail fee to be quoted; store cut kept only for non-Russia, marked unsourced |
| C-3 (S7/S2) sanctions qualifier for Cloud.ru and GigaChat | MAJOR | **ACCEPT** | S2 §4 (GAP Q4 answered); S7 §2 note; fallback Qwen3-30B-A3B on non-Sber infrastructure |
| C-4 (S2) Ilya's own Animaccord contract | BLOCKER | **ACCEPT** | S2 §1 (GAP Q1 answered); S2 §6 gate item 1; S11 risk 1 and decision 1 |
| C-5 (S2) case number and status check | MAJOR | **ACCEPT** | S2 §2: case No. 02-7637/2026, Day 1 and monthly check |
| C-6 (S11) missing risks and decisions | MAJOR | **ACCEPT** | S11 risks 1, 3-6; decisions 1, 3, 5 |
| C-7 (S11) Sber workshop guidance | MAJOR | **ACCEPT** | S11 §2 |
| C-10 (S7) audio size | MINOR | **ACCEPT** | S7 §7: ~1.9 MB/min at 256 kbit/s; re-encode option |
| B-2 (S7) Qwen3-TTS VoiceDesign is 1.7B; throughput unmeasured | MAJOR | **ACCEPT** | S7 §4: exact checkpoint named, real-time factor to be measured under concurrency, ASR priced separately |
| B-3 (S7) 37B fallback sensitivity | MAJOR | **ACCEPT** | S7 §3 (37B rows) and §5: typical ~$1.25 with a compacted 37B prompt; decide cap before promising "free" |
| B-9 (S7) domestic Russian GPU quote | MINOR | **ACCEPT** | S7 §7: Week 1-2 deliverable. I tried Cloud.ru's ML-inference tariff page; it returned 404 today, so no quote is included |
| A-9 (S1, cost consistency) | MAJOR | **PARTIAL (S7 side only)** | S7 §8 states the single forecast S1 should use. Editing S1 is the SRI's job |

**Findings in other sections, for their owners or the SRI (not mine to fix):** C-8 (S8, breadth and engagement gates) → B; C-9 (S6, operator notification and representative consent) → A; C-11 (S9, hosting row inherits C-1) → A. In P10 the SRI should propagate C-1's corrected numbers into S1 and S9.

**GAP questions in my sections, now answered:** Q1 who owns the code (S2 §1); Q2 real cost per kid (S7 §5); Q3 how Russian kids pay (S7 §6); Q4 sanctions with Sber and Cloud.ru (S2 §4); B's GAP on the 37B fallback (S7 §5); B's GAP on the domestic GPU quote (S7 §7, still open as a Week 1-2 deliverable, with the reason).

**Erratum to `p8/C-redteam.md`:** the JSON evidence URL for C-3 spells the ruwiki article "(компании)" where the prose correctly has "(компания)". The correct link is the one in the prose and in `p9/S2-C.md` §4.

**Process note (fact):** C-1 is a self-correction. The 2,000-token figure was A's assumption, which I adopted in P5 S7 without checking it against the repo's own director logs. The logs were in the repo the whole time.
