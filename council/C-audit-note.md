# C — retroactive input audit (2026-12-11, written 09:58 UTC)

**Question:** did any member's finished council file rely on an input that is now known to be wrong, materially enough to change a claim, score, ranking or vote? If so, the discussion restarts from that phase.

**Verdict: no restart.** Evidence below. File times are local (UTC-8) from `stat`.

| Suspect input | Timing evidence | Who could have relied on it | Finding |
|---|---|---|---|
| C's P0 before the pricing erratum | Erratum landed 01:41:35. A-proposal 01:38:50, B-proposal 01:38:33, A-ledger 01:40:33 | A's and B's P0, A's P1 | P0 files are independent brainstorms and A's P1 maps only A's proposal; none cites C. B's P2 (01:48:11) postdates the erratum and critiques the erratum's model ($0.28/month, Draft/Premiere/Magic). Not affected. |
| Overwritten first C-ledger.md (written in the same second as the current one, 01:44:36) | B-ledger 01:45:40, B-critique 01:48:11, A-model-caveats 01:46:24 | B's P2 | B cites "Secure $0.69/h flagged in C P1", which is in the file on disk. A cites no C file. No mismatch found. |
| C's plan to distil Opus output into an open model (now withdrawn: vendor terms) | In C's P0 erratum and P1 | B's P2 lists it as an idea to steal and in its divergence map | It describes C's position accurately as it stood. No B score or audit verdict depends on it. C records the change and reason in P2 and P3. Not material for B. |
| "Fish Audio S2 open weights" | C's P0 | B's P2 | B audited it as wrong (research licence). B used the correct input. C concedes. |
| Owner's RU-first and GigaChat-director constraints (09:44, 09:47 UTC) | Given only to C, after all P0 and P1 files and B's P2 existed | A, B | Not a wrong input, an information gap. Published in `C-owner-constraints.md` for P3 onward. |
| Factual errors found in P2 audits (B: Sora cause, GigaAM as TTS, Fish licence name; C: asset-job count, LTX price tier, LTX and Seed-VC licences) | — | Later steps by the same author | B's P1 already uses GigaAM as ASR; the Fish licence error leaves B's conclusion (not commercially usable as-is) unchanged; nothing was built on the Sora cause. C's errors propagate only into C's own P1 and are corrected through P3, which is what the protocol's P2→P3 cycle is for. |

**Restart mechanism for later use (C-owned, since the protocol has none):** a request to redo a step is a top-level file `C-RESTART-<phase>-<member>.md` naming the member, the phase, the wrong input, the corrected input with its path, and a deadline. Members check for `C-RESTART*` files at each phase start. A redone file is published as a new version with an `## Erratum` or `-v2` suffix; nobody edits another member's file.
