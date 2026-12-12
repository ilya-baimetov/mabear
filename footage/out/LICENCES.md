# Licences of everything the yard test uses

Rule: nothing from a non-commercial (NC) model goes into the mabear repo or any shipped asset. NC outputs are an internal quality yardstick only.

| Component | Use here | Licence | Commercial use |
|---|---|---|---|
| yt-dlp | download episodes | Unlicense | n/a (tool) |
| PySceneDetect | shot detection | BSD-3-Clause | yes |
| OpenCLIP ViT-L-14 (laion2b_s32b_b82k) | frame embeddings for labelling | MIT (code); weights per LAION/OpenCLIP model card | analysis only, not shipped |
| GroundingDINO base (IDEA-Research/grounding-dino-base) | character boxes | Apache-2.0 (per HF card; recheck before use) | yes |
| SAM 2.1 (facebook/sam2.1-hiera-large) | character masks | Apache-2.0 | yes |
| MapAnything, Apache checkpoint (facebook/map-anything-apache) | cameras, points, COLMAP | Apache-2.0 (code and these weights) | yes |
| Depth Anything 3 Base (depth-anything/DA3-BASE) | cameras, depth, point cloud | Apache-2.0 | yes |
| Depth Anything 3 Nested-Giant-Large-1.1 | quality yardstick, feed-forward splats | **CC BY-NC 4.0** | **no; internal evaluation only** |
| gsplat 1.5.3 (actual experiment version) | splat optimisation | Apache-2.0 | yes |
| TRELLIS.2 (props, later stage) | image-to-3D props | to verify before use | to verify |
| Episode frames | input data | © rights holders; internal use under Ilya's Animaccord contract (owner's OK, 11 Dec 2026) | no shipping of footage-derived pixels without explicit clearance |

Sources: MapAnything README (Apache code; facebook/map-anything is CC-BY-NC 4.0, facebook/map-anything-apache is Apache 2.0); DA3 README model table; gsplat LICENSE file.
