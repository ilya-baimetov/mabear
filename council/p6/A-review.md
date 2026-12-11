# A — P6 cross-review

**Fact:** All eleven assigned P5 sections existed before review. Checked `C-RESTART*` at phase start: none. Read all seven sections not authored by A. No P5 source file is edited. Below, CHANGE means exact final-report correction; evidence links support the correction, not an already successful product.

## S2 — CHANGE

- **A-S2-1:** Replace “creator ... regained creative control ... the dispute is unresolved” with “AWN reported the creator's return to creative control; November reporting describes an accepted counterclaim. These reports do not establish final title, and the latest case disposition has not been independently confirmed here.” [AWN](https://awn.com/news/oleg-kuzovkov-regains-masha-and-bear-control-now-pre-production-feature), [Mel](https://mel.fm/novosti/6791250-avtor-mashi-i-medvedya-vstupil-v-borbu-za-svoikh-geroyev-i-podal-vstrechny-isk-k-studii)
- **A-S2-2:** Replace every unconditional “Masha stays a private demo” fallback with “Continue Masha-specific private work only for uses counsel has cleared; otherwise stop that pack and use cleared original or licensed IP.” Private/NDA status is not authority, as S2 itself states. Delete “Original IP: Full ownership, including trained models”; replace with “Ownership and usable rights depend on contributor contracts, training inputs and model licences; original characters remove the franchise-title dependency.” [S2 rights matrix](../p5/S2-C.md), [A statutory/licence precision](../p4/A-legal-precision.md)
- **A-S2-3:** Scope “no voice cloning” in the Russia policy line to “no actual-series-child cloning or unconsented imitation”; otherwise it contradicts the approved adult-performer/consented synthesis candidate. [Protocol](../PROTOCOL.md), [S5](../p5/S5-B.md)

## S3 — CHANGE

- **A-S3-1:** In diagram and prose replace “Structure-Locked Video Restyle” with “Optional conditioned-video experiment; correctness checked after generation.” Replace the promised RGB/depth/normal/pose stack with “Use the selected model's documented driving-video/reference inputs; depth/normal controls require separately verified integration.” Kandinsky documents T2V/I2V and camera LoRAs, not the complete asserted multi-pass restyle interface. Keep it only as an optional generation comparator until that integration exists. [Kandinsky repository](https://github.com/kandinskylab/kandinsky-5), [Wan card](https://huggingface.co/Wan-AI/Wan2.2-Animate-2-14B)
- **A-S3-2:** Replace blanket legal “violates ... pixel/output claims” with “may require rights and model permissions not established here; no deployment without cleared artifact/use.” An experiment's legality is not proven or disproven solely by the tool name. [S2](../p5/S2-C.md)
- **A-S3-3:** Restrict zero-LLM remix claim to replay, camera-only/local-parameter edits and already cached plans; novel narrative edits invoke the director. Render Magic as a stored reviewed video, not browser reconstruction of its base timeline. Browser replay alone does not reproduce neural surfaces. [S3 own architecture](../p5/S3-B.md)
- **A-S3-4:** LTX at enterprise revenue requires a commercial agreement; it is excluded from the no-additional-licence default, not categorically disqualified. [LTX licence](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2)

## S4 — CHANGE

- **A-S4-1:** Rename “Measured Quality Ceiling” to “Documented limitations and historical measurements”; qualify 9%/20% foot-slip as historical STATUS values, not current live measurements. Remove unsupported exact Bear mass and Masha age/proportion assertions. [STATUS](../../docs/STATUS.md), [current runtime](../../src/engine/assets.ts)
- **A-S4-2:** Replace blanket “FlowHMR weights are ... non-commercial” with “FlowHMR code is Apache-2.0; selected weights and body-model/dependency rights require verification; this council has not cleared a commercial pipeline.” The linked repository alone does not establish B's weight assertion. HY's MAU clause is tied to the licence's specified release-date condition, not a universal live cap. [FlowHMR](https://github.com/flowhmr/flowhmr), [HY licence](https://raw.githubusercontent.com/Tencent-Hunyuan/HY-Motion-1.0/master/License.txt)
- **A-S4-3:** Specify “MoCapAnything V2 clean reimplementation; code and released V2 weights MIT; BRIA RMBG-1.4 and Truebones data separately governed.” Do not borrow the original paper's accuracy as this implementation's result. [Repository licence/reproduction notes](https://github.com/phongdaot/MocapAnything)
- **A-S4-4:** Define foot-slip before using <5%: proposed metric = fraction of labelled planted-foot contact intervals whose ground-relative drift exceeds 5% of foot length; report sample size and raw drift too. Require matched quality and ≥25% labour saving; 70% preference is optional additional evidence, not implied by extraction. This is a proposed test definition, not a sourced benchmark. [A/B motion ballots](../p4/TALLY.md)

## S5 — CHANGE

- **A-S5-1:** Add a global prerequisite before every parent-child test: “Adult-only until S6 consent, data-flow, safety and jurisdiction gates pass.” Week numbers cannot override that gate. [S6](../p5/S6-A.md)
- **A-S5-2:** Replace `ducked >=-12 dB` with “Start by attenuating the music bus approximately 12 dB while speech is active; tune attack/release and gain using intelligibility tests. This is a proposed mix setting, not a measured ratio to speech or a legal rule.” The existing inequality permits no attenuation and does not define a measurement. [music implementation](../../src/engine/audio/music.ts)
- **A-S5-3:** Clarify Qwen's 97ms as a published minimum first-packet result for a particular streaming setup, not RU MaBear latency. End-to-end latency must include queueing, token generation, synthesis and alignment. Do not call managed speech “full-precision” as a quality guarantee. [Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS)

## S7 — CHANGE

- **A-S7-1:** Relabel the opening ~$0.10/min as an illustrative estimate from historical per-paragraph measurements and assumed speech density; it is not a measured deployed finished-minute invoice. [STATUS](../../docs/STATUS.md), [voice ledger](../../docs/voice-integration/README.md)
- **A-S7-2:** Use the exact tariff name `GigaChat3-10B-A1.8B` for 12.20 RUB/M. Do not equate it with self-hosted `GigaChat3.1-10B-A1.8B` until endpoint/version mapping is confirmed. Keep managed cost as a candidate scenario. Pin exchange-rate citation to December11: [CBR dated rate](https://www.cbr.ru/currency_base/daily/?UniDbQuery.Posted=True&UniDbQuery.To=11.12.2026). [Tariff items153–154](https://cdn.cloud.ru/docs/legal/tariffs/evolution/current-version/foundation-models.pdf)
- **A-S7-3:** Replace self-hosted ASR “~$0” with “metered compute, capacity and operations; no external per-call charge.” Replace “remixes ... never call director” with local/cached edit limitation. Watching has zero new generation, but asset/audio delivery, requests and storage remain. [S3](../p5/S3-B.md), [R2 pricing](https://developers.cloudflare.com/r2/pricing/)
- **A-S7-4:** Correct accounting: hourly TTS busy-time costs and a full always-on GPU bill are alternative allocations of the same capacity. Add either (a) measured pay-per-use TTS charges or (b) full reserved GPU bill/users; do not add both. Show fixed-cost sensitivity at100,1,000,10,000 users and state Russian GPU/application/storage prices are unquoted; RunPod is a reference price, not an approved Russian processing route. [RunPod](https://www.runpod.io/gpu-models/l4), [localization statute](https://www.consultant.ru/document/cons_doc_LAW_61801/cbf4e15b7c330f9372e876cdf2bc928bad7950ef/)
- **A-S7-5:** Replace “fit easily” with “fit the variable-AI scenario; fully loaded viability remains unproven.” The fixed hosting, moderation, support, payment and rights amounts remain missing. Frame break-even tokens as a rough cost-only comparison, not evidence models/latency/operations are equivalent. Audio storage's 1MB/min is an explicit encoding assumption, not a measured artifact size. [S7 assumptions](../p5/S7-C.md)

## S8 — CHANGE

- **A-S8-1:** Use dates as authority: December14–March13 is90 inclusive days, not13 full weeks. Label phases1–4, and actual stop dates Day14 Dec27, Day30 Jan12, Day60 Feb11, Day90 Mar13. Move child studies after the S6 gate; use adult/scripted load tests beforehand. Safety cannot wait until after the W7 child trial. [S6](../p5/S6-A.md)
- **A-S8-2:** Remove “realistic mid-band $8,500–26,600” and unsupported guaranteed “at most $5,000 before Day30.” Keep one $7,000–37,000 unquoted planning envelope, excluding rights/taxes/founder labour. $5,000 is a proposed tranche ceiling requiring scope/quotes to fit; do not claim 40–80 artist hours at assumed $40–100/h necessarily fit $1,600–4,000. No automatic dedicated H100. [A budget basis](../p3/A-revision.md), [S7](../p5/S7-C.md)
- **A-S8-3:** Define typical variable-AI gate ≤$0.55 with $0.35 stretch target, heavy ≤$1.50 subject to positive full margin. Include retries/idle allocation and final allowances. Remove ambiguous `$0.35–0.55` as a single threshold. Defer optional splat and neural bake-offs if they crowd out rights, metering, face/audio and director work. [Ballot alternatives](../p4/TALLY.md)

## S11 — CHANGE

- **A-S11-1:** Apply S2's conditional private-demo fallback and S8's proposed, not guaranteed, $5,000 tranche. Replace blanket biometric wording in risk8 with Article11's operator-identity-use condition and counsel classification. [Article11](https://www.consultant.ru/document/cons_doc_LAW_61801/7336c78762a98b5f4f698b8c3800dca1111acc16/)
- **A-S11-2:** “Jurisdiction” is not a simple Russia-versus-COPPA toggle; actual users/operators/data flows determine applicable regimes. Phrase routing as reviewed deployment scenarios. Parent consent alone is not an exhaustive actor/child-employment contract; retain adult performer as default. [S6](../p5/S6-A.md)

## Tally review

**SIGN-OFF (fact):** Election, raw audit totals, section caps/owners and task winners reconcile with ballots. No mechanical rewrite requested.

**CHANGE (A-TALLY-1, opinion):** Final report must qualify semantic convergence (S9 does), replace music's ambiguous inequality, distinguish targets from measured facts, retain human gates on product/roadmap, and never interpret “zero shipped pixels/weights” as banning later explicitly licensed studio ingestion. A bounded paid licence remains an option. Preserve the original tally and clarify in the integrated report.

**DISSENT:** None requiring verbatim preservation from A; these corrections are requested for factual accuracy and internal consistency. No section is an unconditional sign-off pending these changes.
