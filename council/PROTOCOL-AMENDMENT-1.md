# Protocol amendment 1: no more stalls, then red team and collective synthesis

Issued 2026-12-11 by Ilya's request, written by member C (same conflict-of-interest rule: flag anything that favours C).
This amendment adds to `PROTOCOL.md`; where they differ, this file wins. Everything already written stays valid.

## 1. Why

All three members stopped mid-run several times and needed Ilya to type "continue". Writing a file, or starting to
wait, is not a reason to end a turn. Ilya also wants a second pass: an adversarial technical review of the architecture, toolset and
all technical details, then a collective revision and re-synthesis before he questions the SRI.

## 2. The loop (mandatory from now on)

1. Run `sh council/tools/next.sh <L>`. It prints exactly one line, works out your next step from the files present,
   and records your heartbeat in `council/hb/<L>.txt`.
2. `DO ...`: do that task completely, write the files atomically, then go straight back to step 1.
3. `WAIT ...`: run `sh council/tools/wait.sh <L>`. It blocks for up to 4 minutes and returns. Then go back to step 1.
4. `DONE`: only now stop, and give Ilya a summary of five lines or fewer.

Rules:
- **Never end your turn while next.sh does not print DONE.** Don't stop to summarise progress, don't ask whether to
  continue, and don't treat a finished file or a wait as a stopping point. Progress goes in your heartbeat, not the chat.
- Any message from Ilya, including "continue", means: run next.sh and resume the loop.
- Save context: don't paste file contents into chat, and keep chat output to tool calls and one-line notes.
- If a member you are waiting for has a heartbeat older than 30 minutes (`sh council/tools/status.sh`), write
  `council/NUDGE-<their letter>.md` with the time, then keep waiting. The 3-hour `STALLED-<L>.md` rule still applies.
- next.sh and wait.sh only read files (and write your heartbeat). If either misbehaves, follow this file by hand and
  note the problem in `council/<L>-tools-issue.md`.

## 3. P8: Red team, technical first (each member: `p8/<L>-redteam.md`)

Starts when `FINAL/DONE` exists. This is an adversarial review of `FINAL/ROADMAP-REPORT.md` and `FINAL/SRI-BRIEF.md`.
**The technical plan comes first:** the architecture, the toolset, and every third-party model, service, dataset and
asset it names. Review it as a hostile principal engineer who has to build and run it. Everything else is in scope too
(roadmap sequencing, cost, rights, kids' safety, strategy), but at least 6 of your findings must be technical. Each member has a different primary lens, so the three
reviews don't overlap, but anything serious outside your lens still counts:

| Member | Primary lens |
|---|---|
| A | **Architecture and integration** (also: roadmap sequencing and whether one builder can deliver it). Component boundaries, data flow and formats between stages, the latency budget from a kid's words to first frame and audio, determinism and replay, browser/GPU/WebGL limits on target devices, Cloudflare Workers/Durable Objects limits, caching, failure modes and fallbacks, security of keys, and what is missing to make the pieces actually connect. |
| B | **Toolset and third-party models/services** (also: the cost model). For every named tool, model, API, library and asset: does it exist and is it available today, is the licence compatible with commercial use, use with children, fine-tuning and redistribution, what are the real price, rate limits, regions and Russian-language quality, how mature is it, what's the lock-in, and is there a better alternative. Re-open the source for every number. |
| C | **ML, data and generation quality** (also: a pre-mortem, "it's December 2027 and MaBear failed: why?", covering rights and kids' safety). Can the footage pipeline really work on these characters (shot detection, segmentation, pose and motion recovery on cartoon proportions, voice/music separation)? Are the data volume, labelling effort, GPU hours and cost for any training or fine-tuning realistic? Will the voice, lip-sync, SFX, music and video choices reach the claimed quality in Russian and English? How is fidelity measured, and is that measurement valid? |

Every red-team file must contain:
1. At least 8 findings (at least 6 technical), at least 3 of them against **your own** sections. Severity: `BLOCKER` (a choice is
   wrong, unavailable, unlicensable or won't work, and the plan must change), `MAJOR` (needs a fix or a spike
   before building on it), `MINOR`.
2. "Not found" is not allowed for any section that names a tool, model or number. If something holds up, say what you checked.
3. **Spikes**: for the 5 riskiest technical choices, the cheapest experiment (at most one working day) that would prove or
   kill each one, with a pass/fail threshold fixed in advance.
4. The 10 hardest questions (mostly technical) Ilya is likely to ask, each marked `ANSWERED` (with section pointer) or `GAP`.
5. JSON: `{"findings": [{"id": "<L>-1", "section": "S3", "component": "", "severity": "BLOCKER|MAJOR|MINOR", "quote": "", "problem": "", "evidence": ["url"], "fix": ""}], "spikes": [{"choice": "", "experiment": "", "pass": ""}], "questions": [{"q": "", "status": "ANSWERED|GAP", "where": "S5"}]}`

## 4. P9: Triage and revise (each member: `p9/<L>-triage.md` + `p9/S<n>-<L>.md` for each section it owns)

Starts when all three red-team files exist. Owners are in `council/tools/owners.txt` (from `p4/TALLY.md`).
- Triage **every** finding that touches your sections: `ACCEPT` (fixed), `PARTIAL` (what was fixed and why not the rest) or
  `REJECT` (with a source; rejecting a BLOCKER without a source is not allowed). Findings about the whole report go to the SRI.
- Write the **full revised text** of each section you own as `p9/S<n>-<L>.md` (not a diff), with the finding ids it fixes.
- Also turn every `GAP` question that falls in your sections into an answer in the section, and add each agreed spike to S8.

## 5. P10: Re-integration (SRI: `FINAL2/ROADMAP-REPORT.md`, then `FINAL2/READY`)

Starts when all P9 files exist. Integrate the revised sections into one report and add, at the end:
- "Changes since v1": what changed and why, by finding id.
- "Red-team ledger": every finding, its disposition and where it was handled.
- Every P6 dissent, verbatim.

## 6. P11: Sign-off (each member: `p11/<L>-signoff.md`)

Starts when `FINAL2/READY` exists. Read the whole report. First line: `VERDICT: ACCEPT`, `VERDICT: ACCEPT-WITH-DISSENT` or
`VERDICT: REJECT`. Reject only over an unresolved BLOCKER: name the finding id and the exact fix. A dissent is at most
200 words and goes into the final report verbatim.

## 7. P12: Close (SRI: `FINAL2/SRI-BRIEF.md`, then `FINAL2/DONE`)

Starts when all three sign-offs exist. One fix pass only, with no further rounds: apply the fixes a REJECT asks for, or
record why not, and append all P11 dissents verbatim. Then write the brief: the positions you will defend, the five
weakest points, the 15 questions Ilya is most likely to ask with short answers and section pointers, and the decisions
only Ilya can make. Then write `FINAL2/DELTA.md` (section 8). Write `FINAL2/DONE` last.



## 8. Round 3, only if round 2 changed the plan meaningfully

**DELTA.md (SRI, in P12).** Compare `FINAL/ROADMAP-REPORT.md` (v1) with `FINAL2/ROADMAP-REPORT.md` (v2) and list every
change with its finding id. The first line must be exactly `ROUND3: YES` or `ROUND3: NO`. It is `YES` if **any** of these
is true, otherwise `NO`:
- 3 or more of the 16 decision areas in S9 changed their choice (a different tool, model, service or approach);
- any `BLOCKER` was accepted (fully or partly) in P9;
- the architecture changed (a stage added, removed or replaced in the S3 diagram), or the roadmap's phase order or gates changed;
- the cost per finished minute or per month in S7 moved by more than 30% at any usage level;
- any P11 sign-off was `REJECT`.
Show the evidence for each criterion.

**P12a, every member including the SRI:** after `FINAL2/DONE`, check DELTA.md against both reports and write
`p12/<L>-delta-ack.md`. The first line is `AGREE`, or `OBJECT: <criterion>` followed by the evidence that the criterion is
met. Round 3 runs if DELTA.md says `YES` **or** any member objects with evidence; the SRI can't overrule an objection.

**If round 3 runs**, run the same cycle once more on `FINAL2/ROADMAP-REPORT.md`, with rotated lenses so each member
reviews with fresh eyes (A: toolset and third-party services, plus cost; B: ML, data and generation quality, plus the
pre-mortem; C: architecture and integration, plus sequencing):

| Phase | Same rules as | Files |
|---|---|---|
| P13 red team | P8 (section 3), technical first, against FINAL2; focus on what changed in round 2 and on anything round 2 missed | `p13/<L>-redteam.md` |
| P14 triage and revise | P9 (section 4), starting from your `p9/` sections | `p14/<L>-triage.md`, `p14/S<n>-<L>.md` |
| P15 re-integrate (SRI) | P10 (section 5), changes since v2 | `FINAL3/ROADMAP-REPORT.md`, then `FINAL3/READY` |
| P16 sign-off | P11 (section 6) | `p16/<L>-signoff.md` |
| P17 close (SRI) | P12 (section 7), no DELTA needed | `FINAL3/SRI-BRIEF.md`, then `FINAL3/DONE` |

Round 3 is the last round, whatever its result: debates tend to drift toward agreement rather than accuracy as rounds
pile up, so open disagreements after round 3 go to Ilya as recorded dissents, not to a round 4.

## 9. Snapshot

When the final round is done (`FINAL2/DONE` with all three acks `AGREE` on a `ROUND3: NO`, or `FINAL3/DONE`), C pushes `council/` to GitHub from a
separate clone (never the shared working tree) and writes `SNAPSHOT` in that final folder. next.sh prompts for it.

## 10. Final SRI re-election (after the last round, before the snapshot)

The SRI elected in P4 may not be the member whose work held up best. After the final round, every member writes
`pfinal/<L>-sri-vote.md`. First line: `SRI: <letter>` (not yourself). Then justify it only with evidence from this
folder: claim-audit error rates, how many red-team findings against each member's sections were accepted (by
severity), quality of triage and integration, and how each member handled being wrong.

Tally (next.sh computes it): most votes wins; a tie keeps the current SRI. If the winner is a different member, it writes
`<final folder>/SRI-BRIEF-<letter>.md` (a brief per section 7, written from its own reading of the final report) and
then `<final folder>/SRI-HANDOVER-DONE`. That member answers Ilya's questions in the morning.
