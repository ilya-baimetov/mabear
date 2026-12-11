# Round 1: Decision ledger (your own proposal)

{{RULES}}

Below is **your** proposal (Proposal {{SELF}}). Convert it into a decision ledger so it can be compared row by row
with two other proposals. Do not improve it; record what it actually says. If it is silent on an area, write
`"choice": "SILENT"`.

Use exactly these areas (keys): {{AREAS}}

Reply with a short paragraph summarising the proposal's core bet, then ONE fenced ```json block:

```json
{
  "core_bet": "one sentence",
  "rows": [
    {
      "area": "<one of the keys>",
      "choice": "specific tool/model/service/approach",
      "rejected": ["alternatives considered and rejected"],
      "why": "<= 40 words",
      "confidence": 0-100,
      "cost": "rough cost or effort, with range",
      "evidence": ["urls"],
      "kill_test": "the cheapest experiment whose failure would make you drop this choice"
    }
  ]
}
```

---
## Proposal {{SELF}} (yours)

{{OWN_PROPOSAL}}
