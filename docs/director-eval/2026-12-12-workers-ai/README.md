# Director bake-off on Workers AI — 2026-12-12

**Decision:** Gemma 4 26B-A4B (`@cf/google/gemma-4-26b-a4b-it`) is the default director. Qwen 3.8 27B and GLM 4.7 Flash stay selectable; Claude Opus/Haiku stay as paid overrides.

## Setup

- 16 paragraphs, 8 RU + 8 EN: the 7 golden prompts (`tests/golden/prompts.json`) + the first paragraph of every fixture episode (minus `pancake_morning.ru`, a few-shot example in the full prompt). Initial world state, no previous paragraphs.
- Compact system prompt (`src/director/promptCompact.ts`, 13.6k chars, **~4.6k tokens** measured) instead of the full prompt (44.4k chars, ~12k+ tokens).
- Same request the Worker sends (`worker/workersAi.ts`): JSON-schema constrained output with enums, `max_completion_tokens` 3000, thinking off, no temperature.
- Run through the Cloudflare API on the owner's account, 16 calls in parallel per model. Raw replies: `*-compact.raw.json`. Scored with `npx tsx scripts/workersAiEval.ts score <pack> <raw>…` (schema, post-validator with its own fixes, ≥ 3 beats, only Masha speaks, lines and summary in the requested language, Wolves staged, the child's quotes kept verbatim, agreement with the hand-written fixture).
- Qwen: 14 of 16 (two calls lost to the API tool's 60 s limit). The run used up the day's 10,000 free Neurons (the account is on Workers Free: Cloudflare answered `4006 daily free allocation used`, nothing was billed).

## Results

| Model | Automated pass | RU pass | Validator fixes / reply | Beats | Output tokens | Neurons / call | Free paragraphs / day | P50 latency (16 parallel) | RU staging, read by hand |
|---|---|---|---|---|---|---|---|---|---|
| **Gemma 4 26B-A4B** | **16/16** | **8/8** | 0.1 | 7.1 | 466 | **55** | **~180** | 19.9 s | Good: faithful, quotes verbatim, natural Russian; small slips (a wrong sfx on a snore) |
| Qwen 3.8 27B | 14/14 | 7/7 | 0.1 | 7.7 | 871 | 438 | ~22 | 21.3 s | Good, slightly warmer story arcs (apology → hug); same faithfulness; 8× the cost |
| GLM 4.7 Flash | 14/16 | 7/8 | 0.4 | 8.6 | 684 | 49 | ~200 | 21.1 s | Weak: adds characters nobody asked for (Lady Bear, Rival Bear), English inside Russian lines ("Splash!"), wrong summaries ("Медведь завтракает на закате"), fleeing Wolves "yawn" |

Fixture agreement (actor recall 100 % for all three; verb overlap with the hand-written fixture 44–50 %) does not separate the models: the fixtures are one valid staging among many.

Latency: under 16 parallel calls P50 is ~20 s; the first-scheduled calls finished in 4–10 s, so a single paragraph should take ~5–10 s. The Worker allows Workers AI 45 s (Claude keeps 20 s).

## Example (RU): «Маша пробирается в огород и ворует морковку. Медведь видит её и вздыхает.»

- **Gemma:** tiptoe_to garden ~giggle → take carrot → eat carrot «Ням-ням! Какая вкусная морковка!» → Bear walk_to Masha ~gasp → look_at ∥ → sigh → Masha look_at Bear ~gasp ∥ → laugh «Ой! Поймал!»
- **Qwen:** tiptoe_to garden → take carrot «Тсс... Морковка моя!» → eat !munch → Bear walk_to garden ∥ → look_at ~gasp → Masha surprised ∥ → Bear sigh → give carrot «Прости, Мишка!» → hug ~chuckle → laugh ∥
- **GLM:** tiptoe_to garden → look_at garden ∥ → take carrot_9 → eat «Хрум-хрум! Какая сладкая!» → Bear walk_to ∥ → shrug ~sigh → give «На, Мишка, попробуй!» → Bear eat carrot_9 ∥

## Not done / caveats

- Full prompt vs compact prompt on the same model was not compared (the day's allowance ran out). Gemma passed everything on the compact prompt, which is 3× cheaper per call.
- Thinking was off for all three; turning it on costs output Neurons and latency.
- `@cf/qwen/qwen3-30b-a3b-fp8` is deprecated on Workers AI (HTTP 410); `qwen3.8-27b` is the only current general Qwen.
- The free allowance is per account and shared by the live app, `wrangler dev` and any eval.
