# Password gate boundary

The `mabear-storybook` Worker serves `/login` and `/logout` through the shared handlers in `worker/index.ts`. The login renderer and signed session cookie are defined in `worker/auth.ts`.

The runtime in `worker/bridge.ts` validates the host-only session cookie before serving app assets, director requests, or speech. The local browser tests use that same entry point with test credentials.
