# Yard alignment and masking: improved partial reconstruction

11 December 2026 · Modal workspace `ilya-baimetov` · all jobs stopped.

**Result:** 54 aligned views from 10 shots across 5 episodes now connect the house facade, garden and approach substantially better than the original mixed 160-frame fit. This is still **not a clean reconstruction of the whole yard**. Door/laundry occlusions, doubled edges and soft foliage remain; elevated and overhead coverage has not joined reliably.

Start with the [visual review](alignment-review.html), [before/after comparison](alignment-final-comparison.jpg), [coverage comparison](alignment-coverage.jpg), or [six-second camera-path video](alignment-plus/fit-precision/camera-path.mp4). Machine-readable results: [alignment-run-summary.json](alignment-run-summary.json).

| Experiment | Outcome | Interpretation |
|---|---|---|
| Masked SIFT + COLMAP, 76 selected frames | Largest reconstruction: 30 cameras; mean reprojection error 0.347 px | Masking before feature extraction and bundle adjustment improved camera consistency |
| Sparse vs pose-conditioned MapAnything depth, same 30 cameras | Mean appearance-holdout PSNR 19.19 vs 19.07 dB | Dense depth did not improve this bounded test; retain sparse tracks |
| LoFTR cross-shot bridges | Largest reconstruction remained 30 cameras | Pair matches alone did not form enough consistent multi-view tracks |
| Ten targeted extra frames + square-pixel cameras | Largest reconstruction 31 cameras, separate 19-view fragment | More coverage and constrained intrinsics helped, but fragments remained |
| LightGlue on persistent SIFT keypoints | 54 cameras, 12,799 points; mean reprojection error 0.519 px | Stable feature identities across shots were the biggest alignment improvement |
| GroundingDINO + SAM2.1 masks, reviewed corrections, another 7,000 gsplat steps | Masked area 32.1% → 12.4%; fixed-pixel holdout PSNR 20.06 → 20.92 dB | More real background contributed to fitting; garden detail recovered |

These are sequential experiments, not a controlled model leaderboard. Different rows use different camera subsets and masks. Only the last row's before/after scores use exactly the same seven holdout views and the same evaluation pixels (intersection of old and new keep masks). That row changes both masks and fitting duration; the gain cannot be attributed to masking alone.

## What changed

1. Selected overlapping yard shots rather than treating every yard-labelled frame as one coherent camera sequence. Initial selection contained 76 frames; targeted expansion brought the candidate set to 86 frames. Only selected JPEGs, masks and manifests were uploaded, never full episodes or audio.
2. Excluded characters and moving props before SIFT extraction. Verified correspondences geometrically and optimized camera poses with COLMAP bundle adjustment. Rejected implausible camera calibration and constrained subsequent cameras to square pixels.
3. Tried LoFTR bridges, then LightGlue matching on the **existing SIFT keypoint identities**. LightGlue tested 988 candidate pairs; 416 had at least 40 learned matches before geometric verification. Keeping feature identity made multi-view tracks connect more successfully.
4. Replaced overly broad exclusion rectangles with GroundingDINO/SAM2.1 segmentation, reviewed overlays and corrected false detections on flower boxes and missed moving-door/Bear regions. Conservative masks used for alignment remain separate from refined masks used for appearance fitting.
5. Resumed the selected 54-view gsplat fit with precise masks. Final output has **552,330 splats**, **14,000 total steps**, and **768 × 432** review renders. Camera poses stayed fixed during splat fitting.

Code lives in `../pipeline/`: `alignment_prepare.py`, `alignment_app.py`, `prepare_expansion.py`, `expansion_app.py`, and their `worker/` stages. `final_review.py` packages local evidence without launching jobs. The original selection manifest preserves original mask metadata; [mask-provenance.json](alignment-plus/fit-precision/mask-provenance.json) records the final masks separately.

## Why the whole yard remains unresolved

The 54-view reconstruction and a secondary 21-view reconstruction share 16 camera observations. After a similarity alignment, median camera-centre disagreement is **12.5% of the shared-camera span**, with **14.1° median rotation disagreement**. This fails the conservative merge gate, so they were **not merged**. The secondary fragment includes five elevated hill views; the six original overhead frames (`0062`–`0067`) registered in neither accepted fragment. [Alignment evidence](alignment-plus/lightglue/shared-camera-alignment.json).

Rendered training views show sharper timber, windows and garden structure, but still show floating surfaces where occluders hid the background, ghosting around laundry and angled-door views, and soft foliage. A low reprojection error measures agreement of selected feature tracks; it does not prove globally correct yard geometry.

All frames, including appearance holdouts, participated in camera/geometry estimation. Holdout RGB was excluded from splat colour seeds and fitting. These are adjacent-frame appearance checks, **not an independent novel-view or 360° geometry benchmark**. The result has arbitrary SfM scale, no collision mesh, no verified free-roam navigation and no integration into the animated characters' environment.

## Cost and stopping state

The final snapshots report **$1.56499157 metered in `ilya-baimetov`**, plus **$0.01042832 in the earlier `mabear` workspace**: **$1.57541989 combined, $0 billed**. These are workspace billing-period snapshots including earlier experiments, not an isolated invoice for this follow-up. Usage is provisional and may settle later. The previously verified $24 workspace cap was retained; no further jobs are running.

Evidence: [current workspace billing](alignment-plus/billing-final.json), [earlier workspace billing](alignment-plus/billing-earlier-workspace.json), [stopped apps](alignment-plus/apps-final.json), [empty container list](alignment-plus/containers-final.json). The selected result and cached checkpoints remain in the Modal `mabear-yard` volume; downloaded outputs are local under `alignment-plus/fit-precision/`.

## Recommendation

Use the result to evaluate a bounded front-yard camera route and as a modelling reference. **Do not replace the playable yard with it yet.** For a whole-yard reconstruction, the next useful step is to find views that continuously bridge the facade, garden and overhead layout, then constrain a few verified static landmarks across those views and re-run bundle adjustment. Separate episode/set variants if those constraints conflict. Spending the remaining credits on longer splat fitting alone would not fix incorrect camera alignment or reveal unseen surfaces.

Technical references: [COLMAP](https://colmap.github.io/), [Kornia feature matching](https://kornia.readthedocs.io/en/v0.8.2/feature.html), [MapAnything](https://github.com/facebookresearch/map-anything), [gsplat](https://docs.gsplat.studio/). These describe the tools; the measurements above come from this experiment.
