# P6 Cross-Review — Member B

**Fact (process):** Checked `council/C-RESTART*`: none present. Reviewed [TALLY.md](../p4/TALLY.md) and all seven P5 sections not authored by B (`S1-A`, `S2-C`, `S6-A`, `S7-C`, `S9-A`, `S10-A`, `S11-C`). Labels: **fact**, **estimate**, **opinion**.

---

## 1. Verification of `council/p4/TALLY.md`
- **Fact (Math & Rule Audit):** Independently checked SRI election (`A: 2, C: 1`), raw P2 audit denominators (`A: 2/24 = 8.33%`, `C: 6/30 = 20.00%`, `B: 7/30 = 23.33%`), section ownership (`A: S1,S6,S9,S10`; `B: S3,S4,S5,S8`; `C: S2,S7,S11`), 8 task winners, 16 area statuses, and sycophancy flags. **Mechanical totals stand with no ownership changes.**
- **Minor `TALLY.md` Wording Fixes for P7 Integration:**
  1. **`music` (`DECIDED B`) ducking inequality:** Change `>=-12dB` to **`at least 12 dB attenuation` (`<= -12 dB` relative gain under speech)** (also applies to [S5-B.md](../p5/S5-B.md)), matching [S9-A.md](../p5/S9-A.md) row `music`.
  2. **`hosting_serving_cost` (`BAKE-OFF`) pass threshold:** Resolve the range `<= $0.35–$0.55/mo` into a single pass criterion matching [S7-C.md](../p5/S7-C.md) and [S11-C.md](../p5/S11-C.md): **`<= $0.55/typical-kid-month` hard variable ceiling (`<= $0.35` target) and `<= $1.50/heavy-kid-month`**, after capping daily newly directed drafts.

---

## 2. Section-by-Section Verdicts (All Non-B Sections)

### `S1` ([S1-A.md](../p5/S1-A.md)) — **`CHANGE`**
- **Fix 1 (Infrastructure cost reconciliation):** Line 19 lists `$200–900 experiments/pilot infrastructure` inside the 90-day `$7,000–$37,000` cash envelope, whereas [S7-C.md](../p5/S7-C.md) §5 projects `~$320–$500/month` (`$960–$1,500` over 3 months) if the TTS L4 GPU runs always-on. Clarify in `S1` that `$200–900` assumes **on-demand / serverless or Weeks 7–13-only** TTS GPU allocation rather than 90 days of 24/7 dedicated L4 hosting.
- **Fix 2 (Stage 1 bake-off alignment):** Explicitly reference the Week 0–2 fidelity bake-off (`<= $300` compute) and Day 14 counsel/sanctions gate capping pre-Day-30 cash exposure at `~$5,000` (aligning `S1` with [S8-B.md](../p5/S8-B.md) and [S11-C.md](../p5/S11-C.md)).

### `S2` ([S2-C.md](../p5/S2-C.md)) — **`CHANGE`**
- **Fix 1 (Neutral attribution of contested control):** Line 9 reads *"creator Oleg Kuzovkov regained creative control, runs Studio MiM, and filed a counter-claim..."* As written, "regained creative control" states a disputing party's press assertion as settled legal fact despite Animaccord's active contest reported by [RBC, 13 May 2026](https://amp.rbc.ru/rbcnews/technology_and_media/13/05/2026/6a04244a9a794749efd513a1) and [AWN, 14 May 2026](https://awn.com/news/oleg-kuzovkov-regains-masha-and-bear-control-now-pre-production-feature). Amend to: *"creator Oleg Kuzovkov announced he had regained creative control via Studio MiM (a claim contested by Animaccord) and filed a counter-claim..."*

### `S6` ([S6-A.md](../p5/S6-A.md)) — **`SIGN-OFF`**
- **Opinion:** Accurate statutory wording on `152-FZ` Art. 11/18(5) and `436-FZ` Art. 6, explicit `COPPA` Apr 22, 2026 scope, clean `GigaChat` managed vs. self-hosted comparison, firm ban on Opus/GPT/Gemini training, and testable `100`-case red-team gate.

### `S7` ([S7-C.md](../p5/S7-C.md)) — **`CHANGE`**
- **Fix 1 (Line 56 — `RunPod L4` jurisdiction/localization note):** Listing US/global RunPod L4 (`$0.44–$0.69/h`, `~$320–$500/mo`, [RunPod](https://www.runpod.io/gpu-models/l4)) for Russian `Qwen3-TTS` serving without qualification conflicts with [S2-C.md](../p5/S2-C.md) §5 (`152-FZ` Art. 18(5) Russian data-localization, [Art. 18](https://www.consultant.ru/document/cons_doc_LAW_61801/cbf4e15b7c330f9372e876cdf2bc928bad7950ef/)) and US vendor `OFAC` screening ([OFAC](https://ofac.treasury.gov/recent-actions/20220406)) if child voice requests/audio route outside Russia. Label RunPod L4 explicitly as a **non-Russia reference rate** and require an itemized Russian domestic GPU quote (e.g., `cloud.ru` / Yandex Cloud) before Day 30.
- **Fix 2 (Line 31 — `GigaAM ~$0` clarification):** Clarify that `~$0` ASR assumes `GigaAM` shares spare GPU/CPU headroom with `Qwen3-TTS` (or runs client-side/on-device); standalone server ASR must otherwise be metered cleanly.

### `S9` ([S9-A.md](../p5/S9-A.md)) — **`CHANGE`**
- **Fix 1 (Line 21 — `hosting_serving_cost` synchronization):** Update the Interim decision / Alternative / Kill test to incorporate `S7-C`'s verified `cloud.ru` managed Lightning switch (`12.20 ₽/M`, `$0` fixed director GPU, [Cloud.ru PDF](https://cdn.cloud.ru/docs/legal/tariffs/evolution/current-version/foundation-models.pdf)) and resolve the single numeric threshold to **`<= $0.55` typical (`$0.35` target) and `<= $1.50` heavy variable per kid-month**, rather than leaving `$0.35 or $0.55` unresolved in P7.
- **Fix 2 (Line 18 — `music` ducking wording):** Apply the `>= 12 dB attenuation` (`<= -12 dB` relative gain) fix directly in the final `S9` register row.

### `S10` ([S10-A.md](../p5/S10-A.md)) — **`SIGN-OFF`**
- **Opinion:** Cleanly enforces evidence-based task assignment (assigning TS, Python ML, frame review, and native Russian listening to human/vendor owners pending actual benchmark trials) and matches [TALLY.md](../p4/TALLY.md).

### `S11` ([S11-C.md](../p5/S11-C.md)) — **`CHANGE`**
- **Fix 1 (Line 16 — Risk #8 `152-FZ` Art. 11 precision):** Amend *"voice recording is treated as biometric processing needing consent"* to match `S2-C.md` §5 and [A-legal-precision.md](../p4/A-legal-precision.md): *"under 152-FZ Article 11 ([ConsultantPlus](https://www.consultant.ru/document/cons_doc_LAW_61801/7336c78762a98b5f4f698b8c3800dca1111acc16/)), biometric rules depend on operator identity-establishment use (and government commentary cited by [RTVI](https://rtvi.com/news/v-kabmine-ne-podderzhali-zakonoproekt-o-zashhite-golosa-ot-nejroseti-i-moshennikov/) scrutinizes voice recordings), so product policy requires guardian consent and bans child-actor cloning regardless."*
- **Fix 2 (Line 28 — Decision #6 risk flag):** Add one clause noting that commissioning a **new consenting child actor** introduces ongoing guardian-consent revocation and minor-data obligations that A's/B's default (designed synthetic `Qwen3-TTS` or commissioned adult performer) avoids.
