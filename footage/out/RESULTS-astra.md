> **Latest follow-up:** [54-view alignment and precise-mask results](RESULTS-astra-alignment.md) · [visual review](alignment-review.html). The report below preserves the original experiment.

# Yard reconstruction: completed experiment

**11 December 2026. Workspace: `ilya-baimetov`.** The smoke test and full 160-frame MapAnything → gsplat run completed. DA3 Base and Nested-Giant also completed geometry inference on both sets; Giant additionally produced feed-forward splats/video for both sets. All GPU containers have stopped.

**Conclusion:** a carefully selected continuous shot gives a recognizable prototype reconstruction. Feeding 160 mixed-shot frames into this pipeline does **not** yet recover a clean, faithful yard. More splats and training did not fix that result.

Start with the [same-view comparison](same-view-comparison.jpg), [smoke video](smoke/camera-path.mp4), or [local review page](experiment-review.html).

## Inputs and selection

| Set | Selection | Why |
|---|---|---|
| Smoke | 10 frames, Laundry Day `X6Hur8jbfNo`, **19.92–25.92 s**, shot 3 | Continuous pullback from the house facade into the yard; useful parallax, little character obstruction |
| Full | 160 unique frames from 37 detected shots | Broad, deliberately difficult multi-shot/multi-episode reconstruction test |

The original smoke selection incorrectly included title text, Masha's house and a dissolve inside one detected shot. The revised set excludes them. Seven title/black/fading frames in the original full selection were replaced with additional clean frames from the reviewed pullback. See [selection review](selection-review.json), [smoke contact sheet](selected-smoke.jpg), and the preserved original manifests in `selection-original/`.

**Uploads were limited to the selected JPEGs and JSON manifests. No full episodes, audio, raw-video folders or whole repository were uploaded.** The payloads contain 1.73 MB and 24.11 MB of JPEG data, respectively. Cloud code/worker scripts were also uploaded to execute the experiment.

## MapAnything and gsplat results

| Run | Steps | Final splats | Mean masked holdout PSNR | Assessment |
|---|---:|---:|---:|---|
| Smoke, 10 frames | 2,000 | 161,710 | **16.02 dB** | Recognizable house, windows, door and yard; soft detail, foliage artifacts and holes remain |
| Full baseline, 160 frames | 7,000 | 114,149 | **12.88 dB** | Blurred/inconsistent views; not a usable complete environment |
| Full refinement, same frames | 14,000 total | 506,736 | **12.45 dB** | Larger capacity did not rescue this run; retained as a negative result |

The refinement resumed the saved full checkpoint, added 7,000 steps, extended densification and raised its point-growth allowance from 160,000 to 500,000. The baseline remains intact under `full-baseline/`; `full/` contains the refinement. Do not mistake the newest full artifact for a quality improvement.

Geometry inference stayed at **518×294** processed resolution. MapAnything peak GPU allocation was **7.53 GiB** for smoke and **17.12 GiB** for full on an L40S. It exported 80,000 filtered seed points and all 10/160 camera poses. These memory figures are observed in `geometry-report.json`; they are not estimates.

### What the evidence does and does not establish

- The same-view figure compares the identical **19.92-second source viewpoint** across both datasets. That viewpoint was included in training; this is a visual reconstruction comparison, not an unseen-view benchmark.
- Separate appearance holdouts contain 2 smoke frames and 20 full frames. Their RGB pixels were excluded from Gaussian seeding and fitting. **MapAnything still saw them to estimate cameras**, so this is not a fully independent novel-view evaluation. Smoke/full means use different test images and should not be treated as a controlled model leaderboard.
- Cameras were fixed during splat fitting. No bundle adjustment, camera refinement, ground-truth depth/layout comparison or freely navigable 360-degree validation was performed. COLMAP files contain poses and 3D points, but no Point2D feature tracks.
- GroundingDINO/SAM2 found foreground objects in **81/160** full frames, masking 5.63% of pixels on average. [Mask spot checks](full/mask-review.jpg) show missed characters and props as well as some over-masking. Laundry and changing props remain inconsistent across shots. Masks filter seed points and fitting losses **after** MapAnything inference; the geometry model still sees the original character-containing images.
- The tests do not isolate one cause of the full-set failure. Weak overlap, pose errors, changing set contents, incomplete masks, limited resolution and fitting choices remain plausible contributors. The bounded refinement only shows that this particular increase in capacity/training was insufficient.

## DA3 comparison

| Model | Frames | Output | Peak GPU memory | Observed inference/export wall time |
|---|---:|---|---:|---:|
| DA3 Base | 10 | Depth, cameras, point-cloud GLB | 1.93 GiB | 7.3 s |
| DA3 Base | 160 | Depth, cameras, point-cloud GLB | 7.48 GiB | 16.2 s |
| DA3 Nested-Giant | 10 | Depth, cameras, GLB, feed-forward splat and preview video | 10.01 GiB | 24.5 s |
| DA3 Nested-Giant | 160 | Depth, cameras, GLB, feed-forward splat and preview video | 31.92 GiB | 83.8 s |

Times include model loading/export inside the function and reflect different cache states; they exclude container startup and image building. They are not a controlled speed comparison. An earlier Giant full-set geometry-only run used 20.52 GiB and took 35.3 s; the table records the final run with splat/video export enabled.

Giant's smoke preview is plausible but still soft. Its full-set video exported successfully (242 frames, 10.08 seconds), but sampled rendered views at 1 and 5 seconds show severe smearing/overlap and do not demonstrate a usable yard. Its automatic camera path differs from our MapAnything preview, so this is a qualitative failure observation, not a matched-view ranking. This experiment does **not** establish DA3 or MapAnything as the universally higher-quality model: only MapAnything's poses/points were fitted with our gsplat trainer. DA3's depth previews are not rendered reconstruction accuracy tests.

All DA3 artifacts live under `da3-internal/`; Nested-Giant is **CC BY-NC 4.0, internal evaluation only**. The directory is ignored by source control and its assets were not integrated into the prototype. [Giant smoke preview](da3-internal/smoke/DA3NESTED-GIANT-LARGE-1.1/gs_video/0000_extend.mp4) · [Giant full preview](da3-internal/full/DA3NESTED-GIANT-LARGE-1.1/gs_video/0000_extend.mp4).

## Cost and stopped state

Latest saved billing snapshots report **$0.86498** metered usage in `ilya-baimetov`, plus **$0.01043** in the earlier `mabear` workspace: approximately **$0.88 combined**, with **$0 billed**. These are workspace billing-cycle totals, including earlier preparation, rather than an exact isolated job invoice. Modal's near-real-time snapshots fluctuated; settlement may update them.

The account showed $30 of credits before execution. Its workspace usage cap was lowered from $42.50 to **$24** and remains there. The launcher additionally checks billing between stages and requires a $3 reserve below a $22 admission threshold. GPU stages have finite timeouts, one container per function and no configured application retries. The initial DA3 startup-import failure was stopped explicitly when the platform retried startup.

[Main billing snapshot](billing-final-ilya.json) · [Earlier workspace snapshot](billing-final-mabear.json) · [Final app states](apps-final-ilya.json) · [Final container list](containers-final-ilya.json).

No GPU functions are still running. Results, checkpoints and model caches remain in the `mabear-yard` Modal Volume for reproducibility and resumption.

## Fixes made

| Failure/problem | Resolution |
|---|---|
| `mabear` lacked a payment method | Switched to `ilya-baimetov` on explicit owner instruction; existing CLI credentials worked |
| Dependency resolver tried upgrading PyTorch/CUDA | Pinned PyTorch 2.7.1, torchvision/torchaudio counterparts; used NumPy 2.2.6 for MapAnything's rerun dependency |
| Modern COLMAP exporter vs legacy gsplat parser | Explicit NumPy camera/point adapter; gsplat 1.5.3 rasterizer, strategy and exporter |
| Character pixels were blurred instead of excluded | Excluded masks from seed points, pixel loss and SSIM windows; retained overlays for inspection |
| Optional COLMAP export required Open3D | Exported already-filtered points through the lower-level reconstruction builder |
| Video renderer received float64 intrinsics | Enforced float32; resumed saved smoke checkpoint without retraining |
| DA3 worker could not import shared module | Explicitly mounted `yard_app`; stopped failed startup retries |
| DA3 video export used removed Matplotlib API | Pinned Matplotlib 3.8.4 in the separate comparison image |
| Many small artifact downloads | Bundled later stage outputs into review archives |

Local tests passed for mask loss/gradient exclusion, camera reprojection under normalization, and reviewed payload hashes/allowlists. Completed artifacts were checked for nonempty PLY/GLB/COLMAP files and valid six-second MapAnything camera videos. Visual review covered comparison panels, preview frames and sampled masks. All four DA3 status files report success; failed-attempt logs remain as an audit trail.

## Files and reproducibility

- `smoke/`: best prototype candidate; `scene.ply`, `camera-path.mp4`, comparison panels, initial points, GLB, COLMAP and diagnostics.
- `full-baseline/`: preserved 7,000-step full-set run.
- `full/`: 14,000-step refinement and its diagnostics.
- `da3-internal/`: isolated Base/Giant comparison artifacts.
- `run-summary.json`: machine-readable results and billing snapshots.
- `../pipeline/versions.json`: source/checkpoint pins; each later run also saves `packages.txt` and GPU information.

From `footage/pipeline`, use `MODAL_PROFILE=ilya-baimetov .venv/bin/modal run yard_app.py --set smoke --steps 2000` or `--set full --steps 7000`. `--stages` permits explicit stage resumption. Reruns consume credits; check current billing first. The local review scripts use the footage analysis venv, while the Modal CLI uses `pipeline/.venv`.

## Recommendation

**Use the single-shot splat as the next visual prototype experiment, with the camera constrained near its captured path.** For a larger yard, first create several internally coherent reconstructions and establish overlap/pose alignment before combining them. Improve mask coverage and verify stable set contents. Do not spend the remaining credits on more mixed footage or longer blind fitting: this run gives no evidence that either will yield the faithful, editable world you want.

A splat remains an appearance representation, not a clean collision mesh or production-ready set. The next quality test should address alignment and fidelity, not simply frame count.
