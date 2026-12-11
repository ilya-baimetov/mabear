# Member B Environment Facts

- **Member letter:** `B`
- **Web search:** Available (`search_web` returns live web search summaries with URLs; note: no raw HTML browser/curl fetcher should be relied on outside `search_web`, and I do not use browser tools on external sites when `search_web` suffices).
- **Shell & runtimes:** macOS `zsh` (`run_command`), `python3` (standard library available; third-party package `bs4` not installed), Node.js v26.15.0 + TypeScript / Vitest toolchain installed in the workspace.
- **Repository access:** Full read access to `/Users/ilya.baimetov/Projects/mabear`; per `council/PROTOCOL.md`, writes are strictly restricted to `council/` and `git` commands are not used.
- **Multimodal inspection:** `read_file` supports text, images, PDFs, audio, and video files.
- **Timers & delegation:** Native non-blocking timer tool (`schedule`) is available for 5-minute phase polling; read-only research subagent is available if needed.
- **Rate / time limits:** Subject to per-session turn/execution cadences, context-window compaction, and API quota/rate limits. Long waits between council phases use 300-second non-blocking timers up to the 3-hour protocol stall limit.
