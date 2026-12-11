# Three-model strategy debate

A blind, evidence-first debate between Opus, Astra and Neon (or any N models) that ends in a decision record, not a
chat log. Dependency-free Node script; each model runs headless through its CLI, or by copy/paste if it only has an app.

## Why not just let them talk

Free-form multi-agent chat converges on agreement, not on truth:

| Failure | Evidence | Countermeasure here |
|---|---|---|
| Models switch from right to wrong answers after reading peers | Debate lowered accuracy on MMLU and CommonSenseQA ([Wynn et al., 2025](https://arxiv.org/abs/2509.05396)) | Independent first drafts already exist; changing a position requires a named reason; unexplained flips are flagged |
| Disagreement collapses within a few rounds; worse each round | Collapse rates up to 86%; authors advise capping at 2 to 3 exchanges ([AWS AI Labs, 2025](https://arxiv.org/abs/2509.23055)) | Exactly one critique and one rebuttal round, then a ballot |
| Models rate their own output higher, and can recognise it | Self-recognition correlates with self-preference ([Panickssery et al., NeurIPS 2024](https://arxiv.org/abs/2404.13076)) | Proposals are anonymised as A/B/C; self-votes and self-grades are shown but not counted |
| "We know our strengths" | No model has observed the others; self-descriptions echo vendor marketing | Task assignment comes from blind bake-offs with fixed rubrics, graded by peers and you |

## Protocol

```mermaid
flowchart LR
  P[3 independent proposals] --> R1[R1 ledger: each model maps its own proposal onto 16 fixed areas]
  R1 --> R2[R2 blind critique: errors with sources, steelman, divergence type]
  R2 --> R3[R3 rebuttal: concessions with reasons, revised ledger]
  R3 --> R4[R4 ballot: vote per area, bake-off specs, task assignment]
  R4 --> D[DECISIONS.md: self-votes excluded, flags]
  D -->|empirical split| B[Bake-offs: same task, blind peer grading]
  D -->|value trade-off| H[You decide]
  B --> H
```

The fixed areas (`product_scope` through `roadmap_first_90_days`, listed in `run.mjs`) are what make three very
different proposals comparable row by row. Most disagreement then sorts into three kinds: **empirical** (run a test),
**values** (you decide: e.g. fidelity vs. licence risk vs. cost), or **someone is wrong** (a sourced error).

## Run it

```bash
cp debate/debate.config.example.json debate/debate.config.json   # set each model's CLI command or "manual"
# Put each model's original brainstorm, verbatim, in debate/proposals/<name>.md (names must match the config)
node debate/run.mjs init          # creates debate/runs/<id>/ with a hidden letter key
node debate/run.mjs round 1       # repeat for 2, 3, 4; manual models: paste the .prompt.md, save the reply as <name>.md, re-run
node debate/run.mjs decide        # writes debate/runs/<id>/DECISIONS.md
node debate/run.mjs bakeoff debate/bakeoffs/ru-kid-voice-research.md
node debate/run.mjs grade   debate/bakeoffs/ru-kid-voice-research.md   # writes SCORES.md
```

Every step is resumable: a saved reply is never regenerated, so a failed or slow model costs only its own rerun.
Models get all inputs inline and are told not to touch files; still give each CLI read-only permissions.

## What stays with you

- Every area marked `human tie-break`, and every values trade-off. Three models agreeing is not a licence to skip this.
- Rows flagged `converged from full split` or `unexplained flip`: read the change reasons; this is where sycophancy hides.
- Your own blind score on bake-offs. Model graders share blind spots, especially on Russian voice quality and visual likeness.
- IP: Animaccord owns the characters, voices and footage. No consensus on a training approach changes that.

## Proposals on file

| Model | File | Original |
|---|---|---|
| opus | `proposals/opus.md` | [MaBear fidelity strategy](https://claude.ai/artifact/R2tjnuqqaYLAi5uLNBm8YZ), 2026-12-11 (vendor-identifying header removed to keep the debate blind) |
| astra | `proposals/astra.md` | to add |
| neon | `proposals/neon.md` | to add |
