"""Separate DA3 comparison. NC outputs are evaluation-only and ignored by source control."""
from pathlib import Path
import json
import modal
from yard_app import base_image, vol, VERSIONS, HERE, check_budget
app = modal.App('mabear-yard-da3')
image = (
    base_image
    .pip_install('xformers==0.0.31.post1', 'open3d==0.19.0', 'e3nn', 'evo', 'fastapi',
                 'uvicorn', 'moviepy==1.0.3', 'typer>=0.9', 'omegaconf', 'numpy<2')
    .pip_install(f"https://github.com/ByteDance-Seed/Depth-Anything-3/archive/{VERSIONS['da3_revision']}.tar.gz", extra_options='--no-deps')
    .pip_install('matplotlib==3.8.4')
    .add_local_file(HERE / 'versions.json', '/opt/experiment/versions.json')
    .add_local_python_source('yard_app')
)

@app.function(image=image,gpu='L40S',cpu=4,memory=32768,timeout=1800,retries=0,
              max_containers=1,scaledown_window=2,volumes={'/vol':vol})
def compare(set_name: str, model_name: str):
    import time, traceback, torch, zipfile
    from huggingface_hub import snapshot_download
    from depth_anything_3.api import DepthAnything3
    if set_name not in ('smoke','full') or model_name not in ('DA3-BASE','DA3NESTED-GIANT-LARGE-1.1'):
        raise ValueError('Unknown set/model')
    mid='depth-anything/'+model_name
    root=Path('/vol')/set_name
    manifest=json.loads((root/'manifest.json').read_text())
    imgs=[str(root/'images'/f['name']) for f in manifest['frames']]
    out=root/'da3-internal'/model_name
    out.mkdir(parents=True,exist_ok=True)
    versions=json.loads(Path('/opt/experiment/versions.json').read_text())
    start=time.monotonic();status={'model':mid,'set':set_name,'frames':len(imgs),'state':'running',
        'revision':versions['model_revisions'][mid], 'license':'CC BY-NC 4.0; internal only' if 'GIANT' in mid else 'Apache-2.0'}
    try:
        checkpoint=snapshot_download(mid,revision=status['revision'])
        model=DepthAnything3.from_pretrained(checkpoint).to('cuda').eval()
        gs='GIANT' in mid
        prediction=model.inference(imgs,process_res=504,export_dir=str(out),
            export_format='mini_npz-glb-gs_ply-gs_video' if gs else 'mini_npz-glb',infer_gs=gs)
        status.update(state='ok',feedforward_splats=gs,depth_shape=list(prediction.depth.shape),
                      peak_gpu_memory_gib=torch.cuda.max_memory_allocated()/1024**3)
    except Exception as error:
        status.update(state='failed',error=f'{type(error).__name__}: {error}')
        (out/'traceback.txt').write_text(traceback.format_exc())
    finally:
        status['seconds']=time.monotonic()-start
        (out/'status.json').write_text(json.dumps(status,indent=2))
        with zipfile.ZipFile(out.parent / (model_name + '.zip'), 'w', zipfile.ZIP_DEFLATED, compresslevel=1) as archive:
            for path in out.rglob('*'):
                if path.is_file():archive.write(path, str(path.relative_to(out)))
        vol.commit()
    return status

@app.local_entrypoint()
def main(set: str='smoke', model: str='DA3-BASE'):
    import io, zipfile
    check_budget(reserve=2)
    status=compare.remote(set,model);print(json.dumps(status,indent=2))
    out=HERE.parent/'out'/'da3-internal'/set/model
    out.mkdir(parents=True,exist_ok=True)
    bundle=io.BytesIO(b''.join(vol.read_file(f'/{set}/da3-internal/{model}.zip')))
    with zipfile.ZipFile(bundle) as archive:
        if any(not (out / f.filename).resolve().is_relative_to(out.resolve()) for f in archive.infolist()):
            raise ValueError('Unsafe artifact path')
        archive.extractall(out)
    (out/'billing-after.json').write_text(json.dumps(check_budget(reserve=0),indent=2))
    if status['state']!='ok':raise RuntimeError('DA3 evaluation failed; diagnostics saved')
