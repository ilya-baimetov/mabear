# Round 4: Ballot and tests

{{RULES}}

Below are the three revised ledgers, labelled A, B and C, side by side by area. This is the last round: do not argue
further, decide.

For each area, vote for the option (A, B or C) you would actually build with, or `NONE` with your own alternative.
You may vote for any letter, including your own; self-votes are tallied separately. Then, for each area you rate
`settle_by: "test"`, specify a bake-off that can be run in at most one working day, with a pass/fail threshold
fixed in advance.

Then assign work. For each task type below, say which analyst's demonstrated output (letter) in this debate is best
evidence of ability for it, or `"bakeoff"` if the debate gave no real evidence. Task types: {{TASKS}}

Reply with ONE fenced ```json block:

```json
{
  "votes": [
    {"area": "<key>", "vote": "A|B|C|NONE", "alternative": "", "confidence": 0-100,
     "settle_by": "agreed|test|human", "bakeoff": {"task": "", "metric": "", "pass": ""}}
  ],
  "assignments": [{"task": "<task type>", "who": "A|B|C|bakeoff", "evidence": "what in the debate shows it"}],
  "biggest_risk": "one sentence"
}
```

---
{{MATRIX}}
