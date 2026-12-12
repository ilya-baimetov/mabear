# Yard reconstruction experiment release

The new `/reconstruction/` page presents the completed alignment/masking experiment behind Storybook's existing password gate. It includes a source/baseline/refinement comparison, a rendered camera-path video, six selectable review views, segmentation overlays and machine-readable measurements. It explicitly identifies the output as a partial reconstruction with unresolved overhead coverage and ghosts.

The playable animation environment is unchanged. This release does not load a Gaussian renderer, replace scenery, create collision geometry or make a full-yard quality claim. Source footage remains local; only curated review derivatives are runtime assets. Full episodes, raw frames, masks, databases, model weights, checkpoints and the 48 MB Gaussian PLY are not committed or deployed.

| Area | Source |
|---|---|
| Experiment code | `footage/pipeline/` and `footage/tools/` |
| Experiment report | [RESULTS-astra-alignment.md](../../footage/out/RESULTS-astra-alignment.md) |
| Measured result | [alignment-run-summary.json](../../footage/out/alignment-run-summary.json) |
| Runtime page and media | `public/reconstruction/` |
| Packaging | `footage/pipeline/final_review.py`, `footage/pipeline/publish_review.py` |
| Browser verification | `scripts/checkReconstructionReview.mjs` |

The runtime assets are committed so `npm run build` reproduces the deployment without requiring footage, Python, GPU jobs or downloading models. Regenerating the media package requires the local experiment outputs under `footage/out/`. No new runtime dependency or cloud resource was added.

Validation: production build and application/Worker typecheck; Wrangler deployment dry run; existing bridge/access-control tests; Google Chrome review at desktop and mobile widths, all six view selections, video metadata/playback and zero page/asset errors. See `validation/` and the deployment record for exact results.

Published review data is a snapshot: combined reported Modal usage $1.57541989, $0 billed, including earlier experiments; billing may settle later. All experiment apps were stopped and no containers remained. The $24 workspace cap was retained. No additional Modal work was launched for publishing.

Published: [live review](https://mabear-storybook.ilya-baimetov.workers.dev/reconstruction/), using the existing Storybook session. [Deployment record](deployment.json) identifies the release commit, live version and checks.
