"""Bounded gsplat fitting with held-out appearance diagnostics and review artifacts.

Uses gsplat's published rasterizer, densification strategy and PLY exporter.
Camera poses stay fixed in this first experiment: a bad pose should be visible,
not hidden by unconstrained per-view appearance fitting.
"""
import argparse
import json
import time
from pathlib import Path

import imageio.v2 as imageio
import numpy as np
import torch
import torch.nn.functional as F
from PIL import Image
from scipy.spatial import cKDTree
from scipy.spatial.transform import Rotation, Slerp
from gsplat import rasterization, export_splats
from gsplat.strategy import DefaultStrategy


def ssim_loss(prediction, target, keep):
    a, b = prediction.permute(0, 3, 1, 2), target.permute(0, 3, 1, 2)
    mean_a, mean_b = F.avg_pool2d(a, 7, 1), F.avg_pool2d(b, 7, 1)
    var_a = (F.avg_pool2d(a * a, 7, 1) - mean_a.square()).clamp_min(0)
    var_b = (F.avg_pool2d(b * b, 7, 1) - mean_b.square()).clamp_min(0)
    cov = F.avg_pool2d(a * b, 7, 1) - mean_a * mean_b
    ssim = ((2 * mean_a * mean_b + 0.01**2) * (2 * cov + 0.03**2)) / (
        (mean_a.square() + mean_b.square() + 0.01**2) * (var_a + var_b + 0.03**2))
    valid_windows = F.avg_pool2d(keep.permute(0, 3, 1, 2), 7, 1) >= 0.999
    return ((1 - ssim) * valid_windows).sum() / (valid_windows.sum() * 3).clamp_min(1)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--input", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--steps", type=int, default=1500)
    parser.add_argument("--resume-render", action="store_true")
    parser.add_argument("--resume-train", action="store_true")
    args = parser.parse_args()
    prior_steps = 0
    if args.resume_train:
        prior_steps = json.loads((args.output / 'evaluation.json').read_text())['steps_completed']
    if not 100 <= args.steps <= 7000:
        raise ValueError("Step budget exceeded.")
    torch.manual_seed(42)
    rng = np.random.default_rng(42)
    data = np.load(args.output / "geometry.npz", allow_pickle=False)
    points, colors = data["points"], data["colors"]
    images = torch.tensor(data["images"], device="cuda", dtype=torch.float32) / 255
    keeps = torch.tensor(data["keep"], device="cuda", dtype=torch.float32)[..., None]
    eval_keeps = torch.tensor(data["eval_keep"] if "eval_keep" in data.files else data["keep"], device="cuda", dtype=torch.float32)[..., None]
    c2w = torch.tensor(data["c2w"], device="cuda")
    intrinsics = torch.tensor(data["K"], device="cuda")
    train, heldout = data["train"], data["heldout"]
    _, height, width, _ = images.shape
    distances, _ = cKDTree(points).query(points, k=4)
    initial_scale = np.sqrt(np.mean(distances[:, 1:] ** 2, axis=1)).clip(1e-4, 0.1)
    n = len(points)
    # Degree 1 SH, initially DC only; simpler and cheaper than the full trainer.
    params = torch.nn.ParameterDict({
        "means": torch.nn.Parameter(torch.tensor(points, device="cuda")),
        "scales": torch.nn.Parameter(torch.tensor(np.log(initial_scale), device="cuda", dtype=torch.float32)[:, None].repeat(1, 3)),
        "quats": torch.nn.Parameter(torch.tensor([1., 0., 0., 0.], device="cuda").repeat(n, 1)),
        "opacities": torch.nn.Parameter(torch.full((n,), -2.1972246, device="cuda")),
        "sh0": torch.nn.Parameter((torch.tensor(colors, device="cuda")[:, None] - 0.5) / 0.28209479177387814),
        "shN": torch.nn.Parameter(torch.zeros((n, 3, 3), device="cuda")),
    })
    if args.resume_train:
        saved = torch.load(args.output / 'splats.pt', map_location='cuda', weights_only=True)
        params = torch.nn.ParameterDict({k: torch.nn.Parameter(v) for k, v in saved.items()})
    rates = {"means": 1.6e-4, "scales": 5e-3, "quats": 1e-3,
             "opacities": 5e-2, "sh0": 2.5e-3, "shN": 1.25e-4}
    optimizers = {name: torch.optim.Adam([value], lr=rates[name], eps=1e-15)
                  for name, value in params.items()}
    refinement_limit = 6000 if args.resume_train else 4000
    point_limit = 500_000 if args.resume_train else 400_000
    strategy = DefaultStrategy(refine_start_iter=200, refine_stop_iter=min(args.steps - 100, refinement_limit),
                               refine_every=100, reset_every=3000, verbose=False)
    strategy.check_sanity(params, optimizers)
    state = strategy.initialize_state(scene_scale=1.0)

    def render(camera, K, degree=1):
        return rasterization(means=params["means"], quats=params["quats"],
                             scales=params["scales"].exp(), opacities=params["opacities"].sigmoid(),
                             colors=torch.cat([params["sh0"], params["shN"]], dim=1),
                             viewmats=torch.linalg.inv(camera)[None], Ks=K[None],
                             width=width, height=height, sh_degree=degree, packed=False,
                             near_plane=0.01, far_plane=100.0)

    def evaluate(label):
        scores = []
        with torch.no_grad():
            for index in heldout:
                prediction, alpha, _ = render(c2w[index], intrinsics[index])
                prediction = prediction[0].clamp(0, 1)
                target = images[index]
                keep = eval_keeps[index]
                mse = (((prediction - target).square() * keep).sum() / (keep.sum() * 3).clamp_min(1)).clamp_min(1e-10)
                scores.append({"frame_index": int(index), "psnr_db": float(-10 * torch.log10(mse)),
                               "mean_alpha": float(alpha.mean())})
                error = ((prediction - target).abs() * 3).clamp(0, 1)
                panel = torch.cat([target, prediction, error], dim=1)
                Image.fromarray((panel.cpu().numpy() * 255).astype("uint8")).save(
                    args.output / f"{label}-holdout-{index:03d}.jpg")
        return scores

    initial = evaluate("initial")
    if args.resume_render:
        saved = torch.load(args.output / 'splats.pt', map_location='cuda', weights_only=True)
        params = torch.nn.ParameterDict({k: torch.nn.Parameter(v) for k, v in saved.items()})
    started = time.monotonic()
    stop_reason = "step_budget"
    completed = args.steps if args.resume_render else 0
    if args.resume_render:
        stop_reason = 'render_only_resume_saved_checkpoint'
    for step in range(0 if args.resume_render else args.steps):
        if time.monotonic() - started > 1500:
            stop_reason = "25_minute_training_budget"
            break
        if len(params["means"]) > point_limit:
            strategy.refine_stop_iter = 0
        if len(params["means"]) > point_limit * 2:
            stop_reason = "point_budget"
            break
        index = int(rng.choice(train))
        prediction, _, info = render(c2w[index], intrinsics[index], degree=int(step >= 300))
        strategy.step_pre_backward(params, optimizers, state, step, info)
        target = images[index:index + 1]
        keep = keeps[index:index + 1]
        loss = 0.8 * ((prediction - target).abs() * keep).sum() / (keep.sum() * 3).clamp_min(1) + 0.2 * ssim_loss(prediction, target, keep)
        if not torch.isfinite(loss):
            raise RuntimeError("Nonfinite loss; rejecting this reconstruction.")
        loss.backward()
        for optimizer in optimizers.values():
            optimizer.step()
            optimizer.zero_grad(set_to_none=True)
        strategy.step_post_backward(params, optimizers, state, step, info, packed=False)
        completed = step + 1
        if step % 100 == 0:
            print(f"step={step} loss={float(loss.detach()):.6f} splats={len(params['means'])}", flush=True)
    if any(not torch.isfinite(parameter).all() for parameter in params.values()):
        raise RuntimeError("Nonfinite splat parameters; refusing export.")
    final = evaluate("final")
    with torch.no_grad():
        for index in range(len(images)):
            prediction, _, _ = render(c2w[index], intrinsics[index])
            target = images[index]; keep = keeps[index]
            panel = torch.cat([target, prediction[0].clamp(0,1), target*keep], dim=1)
            Image.fromarray((panel.cpu().numpy()*255).astype("uint8")).save(args.output/f"view-{index:03d}.jpg")
    export_splats(means=params["means"], scales=params["scales"], quats=params["quats"],
                  opacities=params["opacities"], sh0=params["sh0"], shN=params["shN"],
                  format="ply", save_to=str(args.output / "scene.ply"))
    torch.save({key: value.detach().cpu() for key, value in params.items()}, args.output / "splats.pt")
    # Interpolate between observed poses only. Do not imply an unseen 360-degree world.
    # For the heterogeneous full set, preview the coherent Laundry Day pullback.
    manifest = json.loads((args.output / "manifest.json").read_text())
    preview_indices = [i for i, f in enumerate(manifest["frames"]) if f["episode"] == "X6Hur8jbfNo" and f["shot"] == 3 and 19.9 <= f["t"] <= 26]
    if len(preview_indices) < 2:
        preview_indices = list(range(min(10, len(c2w))))
    poses = data["c2w"][preview_indices]
    preview_K = data["K"][preview_indices]
    key_times = np.arange(len(poses))
    rotations = Slerp(key_times, Rotation.from_matrix(poses[:, :3, :3]))
    with imageio.get_writer(str(args.output / "camera-path.mp4"), fps=12, macro_block_size=1) as video:
        with torch.no_grad():
            for t in np.linspace(0, len(poses) - 1, 72):
                left = min(int(t), len(poses) - 2)
                fraction = t - left
                pose = np.eye(4, dtype="float32")
                pose[:3, :3] = rotations(t).as_matrix()
                pose[:3, 3] = (1 - fraction) * poses[left, :3, 3] + fraction * poses[left + 1, :3, 3]
                K = (1 - fraction) * preview_K[left] + fraction * preview_K[left + 1]
                rgb, _, _ = render(torch.tensor(pose, device="cuda", dtype=torch.float32), torch.tensor(K, device="cuda", dtype=torch.float32))
                video.append_data(np.uint8(rgb[0].clamp(0, 1).cpu().numpy() * 255))
    delta = float(np.mean([s["psnr_db"] for s in final]) - np.mean([s["psnr_db"] for s in initial]))
    report = {"status": "NEEDS_VISUAL_REVIEW", "evaluation_mask": "fixed intersection of original and precision masks" if "eval_keep" in data.files else "current keep mask", "steps_completed": completed + prior_steps,
              "steps_this_pass": completed, "resumed_from_steps": prior_steps,
              "point_growth_limit": point_limit,
              "stop_reason": stop_reason, "splats": len(params["means"]),
              "elapsed_seconds": time.monotonic() - started, "initial_holdouts": initial,
              "final_holdouts": final, "mean_psnr_change_db": delta,
              "heldout_appearance_improved": delta > 0,
              "cameras_optimized": "SfM bundle adjustment before fitting; fixed during splat training", "moving_objects_masked": "detected characters/selected props only; visual review required",
              "evaluation_limit": "SfM and optional MapAnything saw all frames for geometry/camera estimation. Holdout RGB excluded from splat seeds and fitting. Adjacent-frame results are not independent novel-view validation.",
              "visual_checks": ["Door, windows, roof and path align in holdout panels",
                                "No doubled edges or floating surfaces along camera-path.mp4",
                                "Character ghosts and holes are recorded, not hidden",
                                "Viewer performance and interactive geometry still untested"]}
    (args.output / "evaluation.json").write_text(json.dumps(report, indent=2))
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()
