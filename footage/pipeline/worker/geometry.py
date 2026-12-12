"""Geometry boundary checks shared by the CPU tests and GPU worker."""
import numpy as np


def validate_cameras(c2w, intrinsics, width, height):
    if c2w.ndim != 3 or c2w.shape[1:] != (4, 4):
        raise ValueError("Expected OpenCV camera-to-world matrices [N,4,4].")
    if intrinsics.shape != (len(c2w), 3, 3):
        raise ValueError("Intrinsics count/shape does not match cameras.")
    if not np.isfinite(c2w).all() or not np.isfinite(intrinsics).all():
        raise ValueError("Nonfinite camera parameters.")
    if not np.allclose(c2w[:, 3], [0, 0, 0, 1], atol=1e-4):
        raise ValueError("Invalid homogeneous camera matrices.")
    rotation = c2w[:, :3, :3]
    if not np.allclose(rotation.transpose(0, 2, 1) @ rotation, np.eye(3), atol=2e-2):
        raise ValueError("Camera rotations are not orthonormal.")
    if not np.allclose(np.linalg.det(rotation), 1, atol=2e-2):
        raise ValueError("Camera rotations have invalid handedness.")
    if np.any(intrinsics[:, (0, 1), (0, 1)] <= 0):
        raise ValueError("Nonpositive focal length.")
    if width < 1 or height < 1:
        raise ValueError("Invalid image dimensions.")


def normalize_geometry(points, c2w):
    center = np.median(points, axis=0)
    scale = float(np.percentile(np.linalg.norm(points - center, axis=1), 80))
    if not np.isfinite(scale) or scale < 1e-6:
        raise ValueError("Degenerate reconstruction extent.")
    cameras = c2w.copy()
    cameras[:, :3, 3] = (cameras[:, :3, 3] - center) / scale
    return (points - center) / scale, cameras, center, scale


def project(points, c2w, intrinsics):
    camera_points = (points - c2w[:3, 3]) @ c2w[:3, :3]
    pixels = camera_points @ intrinsics.T
    return pixels[:, :2] / pixels[:, 2:3], camera_points[:, 2]
