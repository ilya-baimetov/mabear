# Handoff: Bear's yard footage pass (step 1 of the 3D rebuild test)

**Workspace location (owner correction, 2026-12-11):** `/Users/ilya.baimetov/Projects/mabear/footage`. The entire former sibling workspace was moved here, including footage, environments, pipeline and results. Run relative commands below from this directory.

**Goal.** Rebuild the Bear's yard from *Masha and the Bear* in 3D (camera poses, point cloud, Gaussian splats, then clean props) using frames from the most popular episodes. This step only prepares and labels footage, on this Mac; nothing has left the machine. The GPU reconstruction (step 2) hasn't run.

**Reviewer instructions.** Write only `REVIEW-A.md` in this folder. Change nothing else.

## Inputs

- Episode list, sources and the EN/RU check: `episodes.md`. Videos: `raw/` (EN, 1080p/25 fps) and `raw-ru/` (RU, same picture).
- Channel listings with view counts: `list_en.tsv`, `list_ru.tsv` (from `yt-dlp --flat-playlist`).

## What was run, in order

```bash
brew install yt-dlp                       # 2026.12.06
yt-dlp --flat-playlist --print "%(view_count)s\t%(duration)s\t%(id)s\t%(title)s" https://www.youtube.com/@MashaBearEN/videos > list_en.tsv
yt-dlp --flat-playlist --print "..." https://www.youtube.com/channel/UCRv76wLBC73jiP7LX4C3l8Q/videos > list_ru.tsv
yt-dlp -f "bv*[height<=1080][ext=mp4]+ba[ext=m4a]/b[height<=1080]" --merge-output-format mp4 -o "raw/%(id)s.%(ext)s" <7 EN ids>
(same into raw-ru/ for the 7 RU ids)
uv venv --python /opt/homebrew/bin/python3.15 .venv && uv pip install torch torchvision open_clip_torch "scenedetect[opencv]" scikit-learn pillow numpy
.venv/bin/python tools/extract.py <6 ids>        # then once more for X6Hur8jbfNo (manifest in append mode)
.venv/bin/python tools/cluster.py 40             # first pass: FAILED (see below); wrote clusters/embeddings.npy
.venv/bin/python tools/recluster.py 45           # second pass: KMeans on shot means; still groups by character
.venv/bin/python tools/locate.py                 # CLIP zero-shot location prompts; too few yard hits (15 shots)
(rank-by-seed-similarity one-off: clusters/rank_*.jpg; dominated by Bear close-ups)
(per-shot review sheets clusters/review/r00-r23.jpg; every shot labelled by eye -> tools/labels.py)
.venv/bin/python tools/labels.py                 # writes labels/shot_labels.json
.venv/bin/python tools/yard_stats.py             # writes labels/yard_frames.json, labels/yard_stats.json, clusters/label_*.jpg
```

## Frame extraction (`tools/extract.py`)

PySceneDetect `ContentDetector(threshold=27, min_scene_len=10)` finds the shots. Frames are taken at 1 fps per shot, saved as 960×540 JPEG under `frames/<episode>/`. Camera motion per shot is the maximum over consecutive 1 fps pairs of: global phase-correlation shift, ORB partial-affine translation, and 3×|scale−1|. A shot counts as "moving" if that exceeds 0.03 of the frame width; moving shots get extra samples at 3 fps. The manifest is `frames/manifest.jsonl` (episode, shot, t, file, shot bounds, camera_motion, motion_score). Totals: 7 episodes, 1,095 shots, 5,585 frames.

## How clustering was done, and why it failed

1. **First pass:** OpenCLIP ViT-L-14 (laion2b) embeddings with average-linkage agglomerative clustering, 40 clusters. One cluster swallowed 3,407 of 4,762 frames; unusable.
2. **Second pass:** KMeans (k=45) on per-shot mean embeddings (`clusters/cluster_*.jpg`). The clusters followed **characters** (Bear close-ups, Masha close-ups, Panda, wolves), not places, because characters fill most frames.
3. **Zero-shot location prompts** (`clusters/loc_*.jpg`): only 15 yard shots found, with high precision and poor recall.
4. **What was used:** a manual pass. Every shot was shown once (middle frame) on numbered review sheets (`clusters/review/r00-r23.jpg`, global shot index `g`, map in `clusters/review/index.json`) and labelled by eye. The labels live in `tools/labels.py` as ranges of `g`: Y = Bear's yard (summer, daylight), I = Bear's interior, I_w = Bear's interior decorated for winter, M = Masha's house and yard, W = winter exterior, O = everything else (forest, pond, wolves' van, sunset field, titles, credits, end card).

Label sheets: `clusters/label_yard_00..10.jpg` (one frame per shot, sorted by CLIP "no characters" score), `label_bear_interior_*`, `label_bear_interior_winter_*`, `label_masha_house_*`, `label_winter_exterior_*`.

## Yard stats (`labels/yard_stats.json`)

| Set | Frames | Shots | Shots with camera motion | Frames in moving shots | Frames likely showing a character |
|---|---|---|---|---|---|
| Final five episodes | 1,138 | 245 | 70 | 795 | 916 (80%) |
| Plus reserve (Surprise!) | 1,151 | 251 | 71 | 799 | 923 |

"Likely showing a character" is a CLIP zero-shot estimate (character prompts vs an empty-yard prompt, softmax > 0.5). It's rough and probably undercounts small figures in wide shots. Most of the yard's usable geometry is in Jam Day and Laundry Day (74 + 119 shots).

## Known weak spots

- Shot labels come from one middle frame per shot. A shot that cuts between yard and interior through a whip-pan or a door could be partly wrong.
- Nightfall yard shots (Jam Day tea scene, g 256-282) are labelled O, not Y, because the lighting differs.
- The end-card aerial view of the yard ("AniMation" screen, e.g. g 142, 284, 551, 1093) is labelled O. It shows the whole yard layout from above, but inside a UI frame.
- Character coverage is high (≈80%), so masking matters for step 2.

## Review questions (answer each in REVIEW-A.md)

1. Which label sheets contain mislabelled shots? Give the sheet name, the tile id and the correct label.
2. Are any Bear's-yard shots missing from Y, sitting in O, I or M? Check `clusters/review/r00-r23.jpg` against `tools/labels.py`.
3. Are the moving-camera yard shots (`camera_motion: true` in `labels/yard_frames.json`) the right ones for reconstruction? Flag shots that are zooms, character-tracking pans with little parallax, or that cut mid-shot, and name the 10-20 best shots for camera-pose recovery.
4. Would masking prompts like "girl", "bear", "animal", "person", "pig", "hare", "squirrel", "hedgehog", "wolf" catch every character and moving prop in yard frames? List the misses (e.g. the pig in a pram, butterflies, laundry blowing in the wind, jars, baskets being carried).
5. If a sheet or label group is mixed (e.g. yard and forest path, or Bear's yard and Masha's yard), what would you try: different embedding features (DINOv2 on character-masked frames), per-shot multi-frame voting, a camera-overlap test with feature matching, or splitting by episode?

## Step 2 (GPU reconstruction): status for whoever picks this up

**Owner update and active run (11 Dec 2026):** use `MODAL_PROFILE=ilya-baimetov`; the owner explicitly switched back to that workspace because it has a payment method. Its verified credits were $30 and the usage cap was lowered to $24. Astra's repaired smoke set is Laundry Day 19.92–25.92 s; full remains 160 frames after seven contaminated frames were replaced. `pipeline/yard_app.py` now uses a direct MapAnything → gsplat adapter, real loss masks and bounded resumable stages. See `out/RESULTS-astra.md` for the final report; the older handoff notes below are historical.

**Handed over to another agent on 11 Dec 2026, 23:05 UTC. C has stopped and runs nothing further on Modal.**

- **Code:** `pipeline/yard_app.py` is one Modal app ("mabear-yard") with functions `masks`, `mapanything`, `da3` and `train_splat`. `pipeline/select_frames.py` builds `pipeline/payload/smoke` (10 frames of Laundry Day shot 3, 6.7-36.6 s, house front) and `pipeline/payload/full` (160 yard frames from 38 shots). The venv with `modal` is `pipeline/.venv`. Licences are in `out/LICENCES.md`; DA3 Nested-Giant is CC BY-NC, internal yardstick only.
- **Modal:** workspace **mabear**; run with `MODAL_PROFILE=mabear` (both profiles, `mabear` and `ilya-baimetov`, are in ~/.modal.toml). Run: `MODAL_PROFILE=mabear modal run yard_app.py --set smoke --steps 2000`, then `--set full`. Pull results: `MODAL_PROFILE=mabear modal volume get mabear-yard smoke ../out/smoke`. Open links in Chrome only, never Edge.
- **What ran:**
  - First attempt (22:57 UTC) went to workspace ilya-baimetov by mistake and was stopped within about a minute, during image building.
  - Second attempt in mabear (23:01-23:04 UTC) also only reached image building: three images built (`im-TQZWZ7gPAsBZ4dMUGrYVOG` 86 s, `im-rzJq8nh8phz77eEPRY4JLp` 10 s, `im-zTbILsO959X91j19KRXHSa` 48 s). The fourth (`im-DSKG5F3Ix8T0OHpRmvlOie`, installing torch 2.5.1/cu124) was cancelled mid-download when the run was stopped. Log: `out/smoke_run.log`.
  - No GPU function ran. **No frames were uploaded**: the volume `mabear-yard` exists in mabear but is empty, because the upload happens in the local entrypoint after the image builds.
  - App `ap-FASz0wtBs02s2eQQLOWGAM` is stopped, and `modal container list` shows no active containers.
- **Errors seen so far:** none from the pipeline itself. The cancellation is the only interruption. The MapAnything `scripts/demo_colmap.py` flags, the DA3 install and the gsplat 1.3.0 build are still untested.
- **Spend:** image-build time only, a few minutes of CPU across both workspaces; estimated well under $0.50 total, not yet checked against the Modal dashboard. Budget: stop and report before $25.
- **Rules:** upload only the selected yard frames, never full episodes. Nothing from NC models goes into the repo or shipped assets.
- **Not built:** TRELLIS.2 props; side-by-side renders against held-out frames beyond gsplat's own eval images.
