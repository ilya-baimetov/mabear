"""Export the already filtered, normalized geometry without Open3D resampling."""
import argparse
import json
from pathlib import Path
import numpy as np


def export(output, manifest):
    from mapanything.utils.colmap_export import build_colmap_reconstruction
    data = np.load(output / 'geometry.npz', allow_pickle=False)
    h, w = data['images'].shape[1:3]
    reconstruction = build_colmap_reconstruction(points_3d=data['points'],
        points_rgb=np.uint8(np.clip(data['colors'], 0, 1) * 255),
        extrinsics=np.linalg.inv(data['c2w'])[:, :3], intrinsics=data['K'],
        image_width=w, image_height=h, image_names=[f['name'] for f in manifest['frames']],
        skip_point2d=True)
    target = output / 'colmap' / 'sparse' / '0'
    target.mkdir(parents=True, exist_ok=True)
    reconstruction.write(str(target))
    (output / 'colmap-export-error.txt').unlink(missing_ok=True)


if __name__ == '__main__':
    p = argparse.ArgumentParser()
    p.add_argument('--input', type=Path, required=True)
    p.add_argument('--output', type=Path, required=True)
    args = p.parse_args()
    export(args.output, json.loads((args.input / 'manifest.json').read_text()))
