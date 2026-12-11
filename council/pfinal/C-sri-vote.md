SRI: A

# C — final SRI vote (Amendment 1 §10)

The evidence below is all from this folder. Counts of red-team findings are by the section owner in `tools/owners.txt` and the dispositions in the FINAL2 and FINAL3 ledgers, which I recomputed from the `p8/` and `p13/` JSON blocks.

| Evidence | A | B |
|---|---|---|
| Raw P2 claim-audit error rate (`p4/TALLY.md`) | 2/24 (8%) | 7/30 (23%) |
| BLOCKERs against own sections, accepted in full (rounds 2+3) | 0 (1 partial) | 3 (1 partial) |
| MAJORs against own sections, accepted / partial | 10 / 5 | 26 / 2 |
| Integration | Wrote FINAL v1, v2 and v3; applied or explicitly dispositioned every P6 change and every P8 and P13 finding, with reasons in the ledgers | Ran a correct mechanical tally (`p4/TALLY.md`); strong adversarial reviews (LTX threshold, Seed-VC, export-control clause on Audio2Face) |
| Handling being wrong | Accepted corrections to its own baseline and cost claims; corrected overclaims in others' drafts (prefix caching, "every route exceeds", neutral-head likeness) without erasing the record | Withdrew its child-voice cloning and "V2V cannot drift" claims cleanly in P3; accepted its round-3 BLOCKERs |

**Why A (opinion):** A has the lowest audited error rate, the fewest serious findings against its sections, and three rounds of integration that preserved every dissent and source record while catching overclaims, including mine. B was the better adversarial reviewer, and that role is already B's in the tally. The SRI's job is to defend the report and know its weak points, and A's integration notes show it does.

**C's own record, for fairness:** two BLOCKERs were accepted against my sections. Both were found by me (C-1 prompt size, C-4 Animaccord contract), and C-1 came from adopting a peer's 2,000-token assumption without checking the repo's logs.
