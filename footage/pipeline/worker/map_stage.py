"""MapAnything Apache -> explicit numpy geometry, avoiding incompatible COLMAP readers."""
import argparse
import json
import time
from pathlib import Path

import numpy as np
import torch
from huggingface_hub import snapshot_download
from PIL import Image
from plyfile import PlyData, PlyElement
from mapanything.models import MapAnything
from mapanything.utils.image import load_images
from mapanything.utils.cropping import crop_resize_if_necessary

from geometry import normalize_geometry, validate_cameras


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--input", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args()
    started = time.monotonic()
    versions = json.loads(Path("/opt/experiment/versions.json").read_text())
    if torch.__version__.split("+")[0] != versions["torch_version"]:
        raise RuntimeError("Dependency resolution changed the pinned PyTorch version.")
    if not torch.cuda.is_available():
        raise RuntimeError("This job requires CUDA.")
    torch.manual_seed(42)
    manifest = json.loads((args.input / "manifest.json").read_text())
    frames = manifest["frames"]
    checkpoint = snapshot_download(repo_id=versions["checkpoint"], revision=versions["checkpoint_revision"])
    model = MapAnything.from_pretrained(checkpoint).to("cuda").eval()
    views = load_images([str(args.input / "images" / f["name"]) for f in frames],
                        norm_type=model.encoder.data_norm_type)
    with torch.inference_mode():
        predictions = model.infer(views, memory_efficient_inference=True, minibatch_size=1,
                                  use_amp=True, amp_dtype="bf16", apply_mask=True, mask_edges=True)
    arrays, points, colors, keeps = [], [], [], []
    cameras, intrinsics = [], []
    processed = args.output / "processed"
    processed.mkdir(exist_ok=True)
    shapes = set()
    for frame, prediction in zip(frames, predictions, strict=True):
        rgb = prediction["img_no_norm"][0].float().cpu().numpy()
        xyz = prediction["pts3d"][0].float().cpu().numpy()
        depth = prediction["depth_z"][0].float().cpu().numpy().squeeze(-1)
        mask = prediction["mask"][0].cpu().numpy().squeeze(-1).astype(bool)
        valid = mask & (depth > 0) & np.isfinite(xyz).all(axis=-1)
        source_mask = Image.open(args.output / "masks" / (Path(frame["name"]).stem + ".png")).convert("RGB")
        transformed_mask = crop_resize_if_necessary(source_mask, resolution=(rgb.shape[1], rgb.shape[0]))[0]
        keep_pixels = np.asarray(transformed_mask)[:, :, 0] > 254
        valid &= keep_pixels
        keeps.append(keep_pixels)
        # Use the same exclusion in optional COLMAP export.
        prediction["mask"] = prediction["mask"].bool() & torch.tensor(keep_pixels, device=prediction["mask"].device)[None, ..., None]
        if not np.isfinite(rgb).all() or rgb.min() < -0.01 or rgb.max() > 1.01:
            raise ValueError("Unexpected MapAnything RGB range.")
        rgb8 = np.uint8(np.clip(rgb, 0, 1) * 255)
        Image.fromarray(rgb8).save(processed / frame["name"])
        shapes.add(rgb8.shape)
        arrays.append(rgb8)
        cameras.append(prediction["camera_poses"][0].float().cpu().numpy())
        intrinsics.append(prediction["intrinsics"][0].float().cpu().numpy())
        # Holdout pixels never initialize Gaussians, nor supply their colors.
        if frame["split"] == "train":
            positions = np.flatnonzero(valid)
            if len(positions) > 20000:
                positions = np.random.default_rng(len(points)).choice(positions, 20000, replace=False)
            points.append(xyz.reshape(-1, 3)[positions])
            colors.append(rgb.reshape(-1, 3)[positions])
    if len(shapes) != 1:
        raise ValueError("Processed dimensions differ; use one consistent source shot.")
    height, width, _ = next(iter(shapes))
    cameras, intrinsics = np.stack(cameras), np.stack(intrinsics)
    validate_cameras(cameras, intrinsics, width, height)
    points, colors = np.concatenate(points), np.concatenate(colors)
    if len(points) < 1000:
        raise ValueError("Too few reliable points for the splat experiment.")
    points, cameras, center, scale = normalize_geometry(points, cameras)
    # Bound memory and remove distant predicted outliers; record this choice.
    keep = np.linalg.norm(points, axis=1) < 8
    points, colors = points[keep], colors[keep]
    _, keep = np.unique(np.floor(points / 0.003).astype(np.int64), axis=0, return_index=True)
    if len(keep) > 80_000:
        keep = np.random.default_rng(42).choice(keep, 80_000, replace=False)
    points, colors = points[keep].astype("float32"), colors[keep].astype("float32")
    if len(points) < 1000:
        raise ValueError("Point filtering left insufficient geometry.")
    train = np.array([i for i, f in enumerate(frames) if f["split"] == "train"])
    heldout = np.array([i for i, f in enumerate(frames) if f["split"] != "train"])
    np.savez_compressed(args.output / "geometry.npz", points=points, colors=colors,
                        c2w=cameras.astype("float32"), K=intrinsics.astype("float32"),
                        images=np.stack(arrays), keep=np.stack(keeps), train=train, heldout=heldout)
    vertices = np.empty(len(points), dtype=[("x", "f4"), ("y", "f4"), ("z", "f4"),
                                           ("red", "u1"), ("green", "u1"), ("blue", "u1")])
    for index, name in enumerate(("x", "y", "z")):
        vertices[name] = points[:, index]
    for index, name in enumerate(("red", "green", "blue")):
        vertices[name] = np.uint8(np.clip(colors[:, index], 0, 1) * 255)
    PlyData([PlyElement.describe(vertices, "vertex")]).write(args.output / "initial-points.ply")
    import trimesh
    trimesh.Scene(trimesh.points.PointCloud(points, colors=np.uint8(np.clip(colors, 0, 1) * 255))).export(
        str(args.output / "point-cloud.glb"))
    report = {"checkpoint": versions["checkpoint"], "checkpoint_revision": versions["checkpoint_revision"],
              "width": width, "height": height, "initial_points": len(points),
              "normalization": {"center": center.tolist(), "scale": scale},
              "coordinate_convention": "OpenCV: X right, Y down, Z forward; camera-to-world",
              "c2w": cameras.tolist(), "intrinsics": intrinsics.tolist(),
              "elapsed_seconds": time.monotonic() - started,
              "evaluation_limit": manifest["evaluation"],
              "scope": "Processed model-resolution proof; detected character masks exclude points and loss pixels. Not all moving props are detected.",
              "peak_gpu_memory_gib": torch.cuda.max_memory_allocated() / 1024**3}
    (args.output / "geometry-report.json").write_text(json.dumps(report, indent=2))
    # Standard COLMAP output is supplementary; splat fitting uses the explicit adapter.
    try:
        from export_geometry import export
        export(args.output, manifest)
    except Exception as error:
        (args.output / "colmap-export-error.txt").write_text(f"{type(error).__name__}: {error}")
    print(f"Exported {len(points)} points and {len(cameras)} cameras at {width}x{height}.")


if __name__ == "__main__":
    main()
