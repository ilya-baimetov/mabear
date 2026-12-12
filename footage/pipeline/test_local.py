"""CPU checks for projection and masking before spending GPU credits."""
import ast
import json
import hashlib
import unittest
from pathlib import Path
import numpy as np
import torch
import torch.nn.functional as F
from worker.geometry import normalize_geometry, project, validate_cameras

ROOT = Path(__file__).resolve().parent
module = ast.parse((ROOT / 'worker/splat_stage.py').read_text())
function = next(n for n in module.body if isinstance(n, ast.FunctionDef) and n.name == 'ssim_loss')
namespace = {'torch': torch, 'F': F}
exec(compile(ast.Module(body=[function], type_ignores=[]), '<masked-ssim>', 'exec'), namespace)
ssim_loss = namespace['ssim_loss']

class Checks(unittest.TestCase):
    def test_masked_pixels_have_no_loss_or_gradient(self):
        target = torch.rand(1, 32, 32, 3)
        prediction = target.clone()
        prediction[:, 12:20, 12:20] = 50
        prediction.requires_grad_()
        keep = torch.ones(1, 32, 32, 1)
        keep[:, 12:20, 12:20] = 0
        loss = ((prediction-target).abs()*keep).sum()/(3*keep.sum()) + ssim_loss(prediction,target,keep)
        loss.backward()
        self.assertLess(abs(float(loss.detach())), 1e-6)
        self.assertEqual(float(prediction.grad[:, 12:20, 12:20].abs().sum()), 0)
    def test_normalization_preserves_projection(self):
        cameras=np.eye(4)[None]; cameras[0,:3,3]=[1,2,-3]
        K=np.array([[[100.,0,50],[0,100,40],[0,0,1]]])
        points=np.array([[2.,3,1],[4,2,2],[5,3,4]])
        validate_cameras(cameras,K,100,80)
        before,_=project(points,cameras[0],K[0])
        points2,cameras2,_,_=normalize_geometry(points,cameras)
        after,_=project(points2,cameras2[0],K[0])
        np.testing.assert_allclose(before,after)
    def test_reviewed_upload_sets(self):
        for name,count in [('smoke',10),('full',160)]:
            root=ROOT/'payload'/name
            frames=json.loads((root/'selection.json').read_text())
            self.assertEqual(len(frames),count)
            self.assertEqual({p.name for p in (root/'images').iterdir()},{f['name'] for f in frames})
            for f in frames:
                p=root/'images'/f['name']
                self.assertFalse(p.is_symlink())
                self.assertEqual(hashlib.sha256(p.read_bytes()).hexdigest(),f['sha256'])

if __name__=='__main__': unittest.main()
