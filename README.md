# MaBear — Storybook edition

Live: https://mabear-storybook.ilya-baimetov.workers.dev (demo password required).

The **12 December 2026** release (Pacific time) adds [editable Plan cards](#edit-the-plan). See the [deployment and verification record](docs/plan/deployment.json) for source commit `95955c1`.

Earlier release: **22 November 2026**, Worker version `eba1d7c0-5b93-46df-8e07-84fa2b22178d`, release source commit `884b620`. Masha can carry an individually identified carrot from the garden into a bowl; Bear retrieves that same carrot and deposits it in the pot. She can also place a ball on the bench, nudge it off and retrieve it at its physical landing. Physics preparation runs in a Worker while timestamp-based playback, seeking and edits remain deterministic. Unsupported stories, hugs and shoulder rides retain animation fallback; existing door, cupboard and garden interactions remain available. See the [recordings and validation](docs/kitchen-bench/REPORT.md), [deployment record](docs/kitchen-bench/deployment/deployment.json), and [repository contents](docs/REPOSITORY.md).

A private, live 3D story playground based on the prototype in `../claude`. Write a short scene, press Play, and watch nine actors perform it: Masha, Bear, the Wolves, Lady Bear, Hare, Rosie, Squirrel, and Rival Bear. EN/RU, editable examples, paragraph versions, local camera/light/music remixes, character reactions, and the pitch inspector are preserved. Start with **Examples → Garden visitors** to see the expanded cast.

## Run locally

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 5178
```

### Rehearse a script locally

Open [the local writing preview](http://127.0.0.1:5178/?studio=direct) on that Vite server. This development mode uses the offline director, bundled recordings and captions for new dialogue. Drafts live in a separate browser storage entry. Use the same host and port to reopen them.

Try this scene and press **Посмотреть** or **⌘ Enter**.

> Камера следом. Маша весело бежит к домику Медведя и кричит: «Мишка, выходи играть!»

Change «и кричит» to «а потом кричит» to move the line after arrival. Replace «Камера следом» with «Крупный план» to change framing. Keep camera directions in their own sentences or on separate lines. Speaker lines such as «Маша: Ты здесь?» also work on their own line. Click outside the text editor and press **Shift+B** to inspect the read-only plan under **За кадром**.

### Edit the plan

Play a scene, then open **План / Plan**. Tap a character card to change the action, destination, mood or words. Expand **Камера, звук и пауза** to adjust the shot, sound or timing. Use the arrows to move an action, or add and remove cards.

Tap **Вместе / Together** between cards to put different characters in the same group. Tap **Разделить / Split** inside the green frame to separate them. The next group waits for everyone to finish. A pause can delay an action, and a busy character finishes a movement before starting another.

**Готово / Done** saves the current plan. **Смотреть / Play** saves it and plays the scene. Closing with **×** discards unsaved card edits. The original script stays as written. Use Undo to reverse a save. Changing the script replaces that scene’s plan on the next preview. Saved plan edits stay local and never enter the director cache. The regular studio may request speech for a new line.

### Run with the Worker

The included examples work without a backend. For custom AI scenes, Vite proxies `/api` to a local Worker on port 8787. A local mock can be started with:

```sh
npm run build
npx wrangler dev --config wrangler.test.toml --port 8787 --var MOCK_DIRECTOR:1 --var DEMO_PASSWORD:local-demo --var SESSION_SECRET:local-demo-only
```

Open `/login` on the local app and use the test-only password above. Production credentials are never needed for the automated suite.

To use the real story director locally (Gemma 4 on Cloudflare Workers AI, the same model as the live app), run the Worker with the main config. Workers AI always runs on Cloudflare, so `wrangler dev` sends director calls to the account you are logged in to (`npx wrangler login` once); local and live share that account's free 10,000 Neurons/day (about 180 paragraphs with Gemma):

```sh
npm run build
npx wrangler dev --port 8787 --var DEMO_PASSWORD:local-demo --var SESSION_SECRET:local-demo-only
```

`DIRECTOR_MODEL` (or the model buttons in Behind the scenes) switches to `qwen3.8-27b`, `glm-4.7-flash`, or the Claude models (`claude-opus-5-5` needs `ANTHROPIC_API_KEY` and is paid per token).

## Verify

```sh
npm run typecheck
npm test
npm run e2e
npm run build
```

The browser suite uses installed Google Chrome with SwiftShader and its own local mock Worker. It verifies functional behavior, not target-device GPU performance. `tools/stage.html` and `tools/likeness.html` are development-only inspection pages.

## Deploy

Deployment is a separate, explicitly requested step. Implement and validate locally; publish only when the user says to deploy.

Every deployment includes a GitHub check-in: validate, commit and push the release to the private `ilya-baimetov/mabear` repository, then deploy. Record the deployed version, source commit and verification results, and commit/push that record afterward. A commit or push alone never authorizes deployment. See [project instructions](AGENTS.md).

```sh
npm run build
npm run deploy
```

`wrangler.toml` deploys **mabear-storybook** with the app, demo sign-in, AI director, and speech generation. Configure `DEMO_PASSWORD`, `SESSION_SECRET`, `ANTHROPIC_API_KEY`, and `FAL_KEY` as Worker secrets. Changing either sign-in secret expires existing sessions. The Worker requires authentication for app assets and marks responses noindex. The `MashaSpeech` Durable Object keeps the speech cache and generation allowance.

## What changed

- Redesigned paper-and-sage editor, larger scene, cast focus, accessible timeline and full player fullscreen.
- Seven textured, skeletal GLB characters, including the earlier Masha trial, with calibrated retargeting and a repaired dress.
- Generated hollow-tree house, orchard trees, beehives, carrots and daisies, integrated into the existing forest and functional yard.
- Five new story actors throughout EN/RU parsing, the AI bible, validation, motion, audio, cameras, saves and cast controls.
- Revised lighting, higher rendering ceiling, closer opening composition.
- Adversarial fixes for draft loss on language switch, accidental AI calls on remix, camera reset/focus, timeline bounds, fullscreen controls and van routing.

See the [current asset and budget ledger](docs/expansion/ASSETS.md), [adversarial review and fixes](docs/expansion/adversarial-review.md), [earlier upgrade report](docs/upgrade/REVIEW.md), and the original [technical spec](docs/SPEC.md).

These are newly recreated prototype assets, not supplied production models. Character facial animation and contacts remain approximations. No production likeness approval is implied.
