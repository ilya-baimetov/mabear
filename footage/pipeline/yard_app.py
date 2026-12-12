"""Bounded reconstruction: only reviewed JPEGs and manifests are uploaded.
MODAL_PROFILE=ilya-baimetov modal run yard_app.py --set smoke --steps 2000
Use --stages masks,mapanything,splat (or a subset) to resume without repeating work.
"""
from pathlib import Path
import json
import modal
HERE = Path(__file__).resolve().parent
VERSIONS = json.loads((HERE / 'versions.json' if modal.is_local() else Path('/opt/experiment/versions.json')).read_text())
app = modal.App('mabear-yard')
vol = modal.Volume.from_name('mabear-yard', create_if_missing=True)
base_image = (
    modal.Image.from_registry(VERSIONS['cuda_image'], add_python='3.11')
    .env({'TORCH_CUDA_ARCH_LIST': '8.9', 'MAX_JOBS': '4', 'PYTHONUNBUFFERED': '1',
          'HF_HOME': '/vol/cache/huggingface', 'TORCH_EXTENSIONS_DIR': '/vol/cache/torch_extensions',
          'MPLBACKEND': 'Agg', 'PYTORCH_CUDA_ALLOC_CONF': 'expandable_segments:True'})
    .apt_install('build-essential', 'ffmpeg', 'libgl1', 'libglib2.0-0')
    .pip_install('pip==25.1.1', 'setuptools==80.9.0', 'wheel==0.45.1', 'packaging', 'ninja')
    .pip_install('torch==2.7.1', 'torchvision==0.22.1', index_url='https://download.pytorch.org/whl/cu126')
    .pip_install('numpy<2', 'scipy', 'pillow', 'imageio[ffmpeg]', 'plyfile', 'scikit-learn',
                 'transformers==4.57.3', 'accelerate', 'pycolmap==3.10.0')
    .pip_install(f"https://github.com/facebookresearch/map-anything/archive/{VERSIONS['mapanything_revision']}.tar.gz",
                 'torch==2.7.1', 'torchvision==0.22.1', 'torchaudio==2.7.1', 'numpy==2.2.6')
    .pip_install('gsplat==1.5.3', extra_options='--no-build-isolation')
)
image = (
    base_image
    .add_local_dir(HERE / 'worker', '/opt/experiment', ignore=['__pycache__', '*.pyc'])
    .add_local_file(HERE / 'versions.json', '/opt/experiment/versions.json')
)

@app.function(image=image, gpu='L40S', cpu=4, memory=32768, timeout=2700,
              retries=0, max_containers=1, scaledown_window=2, volumes={'/vol': vol})
def stage(set_name: str, kind: str, steps: int):
    import subprocess, time, os, zipfile
    if set_name not in ('smoke', 'full') or kind not in ('masks', 'mapanything', 'splat', 'export', 'render', 'refine'):
        raise ValueError('Unknown set/stage')
    if not 100 <= steps <= 7000:
        raise ValueError('Invalid step limit')
    root = Path('/vol') / set_name
    output = root / 'output'
    output.mkdir(exist_ok=True)
    os.environ['TORCH_HOME'] = '/vol/cache/torch'
    (output / 'packages.txt').write_text(subprocess.check_output(['python', '-m', 'pip', 'freeze'], text=True))
    (output / 'gpu.txt').write_text(subprocess.check_output(['nvidia-smi'], text=True))
    script = {'masks': 'mask_stage.py', 'mapanything': 'map_stage.py', 'splat': 'splat_stage.py', 'export': 'export_geometry.py', 'render': 'splat_stage.py', 'refine': 'splat_stage.py'}[kind]
    command = ['python', f'/opt/experiment/{script}', '--input', str(root), '--output', str(output)]
    if kind in ('splat', 'render', 'refine'): command += ['--steps', str(steps)]
    if kind == 'render': command += ['--resume-render']
    if kind == 'refine': command += ['--resume-train']
    start = time.monotonic()
    status = {'stage': kind, 'state': 'running', 'versions': VERSIONS}
    status_file = output / f'{kind}-status.json'
    status_file.write_text(json.dumps(status, indent=2)); vol.commit()
    try:
        with (output / f'{kind}.log').open('w') as log:
            result = subprocess.run(command, stdout=log, stderr=subprocess.STDOUT, timeout=2500)
        status.update(state='ok' if result.returncode == 0 else 'failed', returncode=result.returncode)
    except Exception as error:
        status.update(state='failed', error=f'{type(error).__name__}: {error}')
    finally:
        status['seconds'] = round(time.monotonic() - start, 2)
        status_file.write_text(json.dumps(status, indent=2))
        with zipfile.ZipFile(root / 'review.zip', 'w', zipfile.ZIP_DEFLATED, compresslevel=1) as archive:
            for path in output.rglob('*'):
                if path.is_file() and path.suffix not in ('.npz', '.pt'):
                    archive.write(path, str(path.relative_to(output)))
        vol.commit()
    print((output / f'{kind}.log').read_text()[-12000:], flush=True)
    return status

def check_budget(reserve=3.0):
    import os, subprocess, sys
    if os.environ.get('MODAL_PROFILE') != 'ilya-baimetov':
        raise RuntimeError('This run is authorized only in profile ilya-baimetov')
    workspace = modal.Workspace.from_context()
    workspace.hydrate()
    if workspace.name != 'ilya-baimetov':
        raise RuntimeError('Credential overrides selected a different workspace')
    result = json.loads(subprocess.check_output(
        [sys.executable, '-m', 'modal', 'billing', 'summary', '--json'], text=True, timeout=30))
    spend = float(result['metered_cost'])
    if spend + reserve >= 22:
        raise RuntimeError(f'Budget guard: ${spend:.3f} usage + ${reserve:.2f} reserve exceeds admission threshold')
    return result

@app.local_entrypoint()
def main(set: str = 'smoke', steps: int = 2000, stages: str = 'masks,mapanything,splat'):
    import hashlib, io, zipfile
    if set not in ('smoke', 'full'): raise ValueError('Use smoke or full')
    requested = stages.split(',')
    if any(s not in ('masks', 'mapanything', 'splat', 'export', 'render', 'refine') for s in requested): raise ValueError('Unknown stages')
    payload = HERE / 'payload' / set
    selection = json.loads((payload / 'selection.json').read_text())
    if len(selection) != (10 if set == 'smoke' else 160): raise ValueError('Unexpected frame count')
    expected = {f'{i:04d}.jpg' for i in range(len(selection))}
    if {s['name'] for s in selection} != expected or {p.name for p in (payload / 'images').iterdir()} != expected:
        raise ValueError('Upload allowlist mismatch')
    for frame in selection:
        path = payload / 'images' / frame['name']
        if path.is_symlink() or hashlib.sha256(path.read_bytes()).hexdigest() != frame['sha256']:
            raise ValueError('Unreviewed or changed frame')
    out = HERE.parent / 'out' / set
    out.mkdir(exist_ok=True)
    (out / 'billing-before.json').write_text(json.dumps(check_budget(), indent=2))
    manifest = {'frames': [{**s, 'split': 'appearance_holdout' if i % (4 if set == 'smoke' else 8) == 2 else 'train'}
                           for i, s in enumerate(selection)],
                'evaluation': 'Holdout RGB excluded from Gaussian seeds/fitting, but MapAnything sees all images to estimate cameras. Not independent unseen-view validation.'}
    with vol.batch_upload(force=True) as batch:
        for frame in selection: batch.put_file(payload / 'images' / frame['name'], f"/{set}/images/{frame['name']}")
        batch.put_file(io.BytesIO(json.dumps(manifest).encode()), f'/{set}/manifest.json')
        batch.put_file(payload / 'selection.json', f'/{set}/selection.json')
    (out / 'upload-manifest.json').write_text(json.dumps(manifest, indent=2))
    outcomes = []
    for kind in requested:
        check_budget()
        result = stage.remote(set, kind, steps)
        outcomes.append(result)
        (out / 'stages.json').write_text(json.dumps(outcomes, indent=2))
        buffer = io.BytesIO(b''.join(vol.read_file(f'/{set}/review.zip')))
        with zipfile.ZipFile(buffer) as archive:
            for info in archive.infolist():
                if not (out / info.filename).resolve().is_relative_to(out.resolve()):
                    raise ValueError('Unsafe artifact path')
            archive.extractall(out)
        (out / 'billing-after.json').write_text(json.dumps(check_budget(reserve=0), indent=2))
        if result['state'] != 'ok': raise RuntimeError(f'{kind} failed; inspect {out}')
    print(f'Completed {set}; review artifacts in {out}')
