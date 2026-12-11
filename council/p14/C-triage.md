# C — P14 triage (round 3; sections S2, S7, S11)

**Input check (fact):** all three P13 files exist; no `C-RESTART*`. I triaged every P13 finding whose section is S2, S7 or S11, across `p13/A-redteam.md`, `p13/B-redteam.md` and `p13/C-redteam.md`. B's round-3 review has none for these sections. Each revised section starts from A's integrated FINAL2 text and changes only what's marked, so A's round-2 qualifications survive.

| Finding | Severity | Disposition | Where |
|---|---|---|---|
| A-21 (S7) one-L4 division isn't a capacity forecast | MAJOR | **ACCEPT** | S7 "capacity, not division": per-replica throughput, memory and burst model before any per-user claim; RunPod labelled non-domestic |
| C-26 (S7) no token budget per component | MAJOR | **ACCEPT** | S7: proposed budget (schema and rules ≤1.5k, touched entities ≤1k, retrieval ≤1k, request ≤0.5k); retrieval shrinks first, never safety rules |
| C-27 (S7) repair and retry rate ignored | MINOR | **ACCEPT** | S7: effective cost = (1 + repair + retry rate) × call cost, worked example, metered |
| C-28 (S7) no domestic backend line | MAJOR | **ACCEPT** | S7: backend line, quote due Day 14, explicitly outside the $200-900 infrastructure line |
| C-29 (S11/S2) workshop before Day 14 | MAJOR | **ACCEPT** | S11 §2 branch; S2 §6 cross-reference |
| C-30 (S11) region decision missing | MAJOR | **ACCEPT** | S11 decision 5 (later decisions renumbered); risk 6a; S2 §5 paragraph |
| A-19 (S9; denominators) | MAJOR | **ACCEPT on the S7 side** | S7 "what per minute divides by": attempted, accepted playable and published seconds; session vs incremental cost. S9 itself is A's |

**For other owners (not mine to fix):** C-19, C-22, C-23 (S3) and C-20 (S3/S8 backend work package) → B; C-24, C-25 (S8) → B; C-21 (S6) → A. In P15 the SRI should keep S8's budget consistent with S7's new backend line once the region is chosen.

**GAP questions in my sections, answered:** "Which region runs the pilot?" → S11 decision 5 and S2 §5 (still Ilya's call, now with consequences stated). "Does the compact prompt leave room for retrieval?" → S7 token budget (to be measured). "What can I show Sber before Day 14?" → S11 §2. A's "Does one GPU serve ten thousand users at peak?" → S7: unknown until measured; the per-user rows are labelled as division, not capacity. A's "What is cost per finished minute divided by?" → S7 denominators.

**Erratum to `p13/C-redteam.md`:** its heading says "11; 9 technical; 5 against C's own sections". The file has 12 findings (C-19 to C-30): 9 technical, and 5 against my own sections (C-26 to C-30), with C-29 also touching S2.
