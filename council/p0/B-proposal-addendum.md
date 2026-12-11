# P0 Proposal Addendum — Member B

**Fact:** Authored on 2026-12-11 before finalizing P3 (`../p3/B-revision.md`), per the owner's update and [C-owner-constraints.md](file:///Users/ilya.baimetov/Projects/mabear/council/C-owner-constraints.md), to revise [B-proposal.md](file:///Users/ilya.baimetov/Projects/mabear/council/p0/B-proposal.md) without altering the frozen original file. Checked `council/C-RESTART*`: none present.

## 1. Revised Architecture Under Owner Constraints
1. **Product Economics & Two-Speed Modes (`$2–5/month` owner target; owner constraint):**
   - Replace P0's unpriced continuous workflow with two execution speeds plus version-pinned episode data:
     - **Free Real-Time Draft (`~$0.001–$0.004/min`, Estimate):** Client Three.js WebGL playback using reusable approved/cached beats (`no LLM re-call on replay`), Russian Push-to-Talk ASR (`GigaAM`, `MIT`, `https://github.com/salute-developers/GigaAM`), and low-cost draft speech vs babble (to be settled by A/B bake-off).
     - **Included Premiere Final (`~$0.05/min`, Estimate):** Reuses exact approved Draft BeatScript without re-directing; adds expressive Russian/English TTS (`Qwen3-TTS` `Apache-2.0` / consented adult voice actor, never cloning real child actors), audio-aligned lip-sync, and higher-quality fur/cloth/shadow passes (client offline or cloud RunPod L4 at `$0.44–$0.69/h`, `https://www.runpod.io/gpu-models/l4`).
     - **Credit-Priced Magic Final (`~$0.30–$1.20/min`, Estimate):** Optional credit-paid stylized V2V pass (`Wan2.2-Animate-2-14B` `Apache-2.0` / `Kandinsky 5.0` `MIT`, `https://huggingface.co/Wan-AI/Wan2.2-Animate-2-14B`, `https://github.com/kandinskylab/kandinsky-5`) gated by Weeks 1–2 continuity/cost bake-off.
     - **Community Library -> Games:** Kids share Finals only (post-moderation); episodes are stored as replayable BeatScript + audio + seed data rather than video files (`Cloudflare R2` `$0.015 -> $0.0185/GB-month` Jan/Mar 2027, `https://developers.cloudflare.com/r2/pricing/`), keeping community replay near `$0` and reusable as future game scenes.

2. **Language Priority (Owner constraint: Russian primary, English second):**
   - Russian (`RU`) becomes the default across Push-to-Talk ASR (`GigaAM` `MIT`), Director prompts/BeatScripts, expressive dialogue TTS (`Qwen3-TTS` `Apache-2.0`, ~97 ms TTFA, `https://github.com/QwenLM/Qwen3-TTS`), and Russian bilabial/vowel lip-sync (`EN` supported secondarily).

3. **Russia Director (`GigaChat` or cheap open-weight multilingual model; owner constraint):**
   - **Fact:** Anthropic services are unsupported in Russia effective 12 Nov 2026 (`https://www.anthropic.com/supported-countries`), and SaluteDevices closed direct corporate GigaChat onboarding after 30 Nov 2026 (`https://developers.sber.ru/docs/ru/gigachat/tariffs/legal-tariffs`).
   - **Opinion:** Deploy self-hosted **GigaChat 3.1 Lightning** (`MIT`, `https://huggingface.co/ai-sage/GigaChat3.1-10B-A1.8B`, 10B total / 1.8B active, RU+EN, function calling) or managed `cloud.ru` GigaChat for Russia, keeping Haiku 5.5 (`$0.10/$0.50` per M tokens) strictly for non-Russian/eligible regions. Informal free Sber API access (`09:57` owner note) is treated strictly as temporary pilot upside, not production baseline, alongside an OFAC SDN legal gate (`https://ofac.treasury.gov/recent-actions/20220406`).

4. **Strict Ban on Training/Distilling From Opus, GPT, or Gemini Outputs (Owner constraint + vendor ToS):**
   - **Fact:** P0's `Gemini` + episode mining and C's `Opus` teacher distillation violate Anthropic D.4 (`https://www.anthropic.com/legal/commercial-terms`) and Gemini competing-model prohibitions (`https://aistudio.google.com/docs/terms`).
   - **Revision:** Zero fine-tuning, LoRA training, or student distillation using **Opus (Claude), GPT (OpenAI), or Gemini (Google)** outputs. Use `PySceneDetect` (`BSD-3-Clause`) / `TransNetV2` (`MIT`) + commercial-clean open `Qwen3-VL` (`Apache-2.0`, `https://github.com/QwenLM/Qwen3-VL`) -> ~200 hand-corrected BeatScript gold scenes strictly as a **private internal RAG reference**; if post-retrieval adapters are ever needed later, train exclusively on hand-authored / Sber-permitted / Apache-MIT open supervision.

5. **IP, Non-Cloning & Clean-Room Replacements (Fact / Opinion):**
   - Withdraw P0's child-actor Masha vocal stem extraction (`PROTOCOL.md`, `152-FZ` Art. 11 biometric rule), withdraw shipping episode-reconstructed `3DGS` backdrops / `Demucs` stems / show score cues (`2026 Kuzovkov vs Animaccord` dispute), replace non-commercial `GVHMR`/`WHAM`/`EMOCA`/`MASt3R`/`Fish S2-Pro` and GPL `Seed-VC` with artist-first hero rigs (`Masha`+`Bear`), `MIT UniRig`/`MoCapAnything`, `Apache ViTPose/DWPose`, and `IP-agnostic character packs`.
