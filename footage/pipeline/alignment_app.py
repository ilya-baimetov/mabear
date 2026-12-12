"""Bounded, isolated alignment experiments on selected JPEGs only."""
from pathlib import Path
import json,io,zipfile,hashlib
import modal
from yard_app import base_image, check_budget, vol
HERE=Path(__file__).resolve().parent
app=modal.App('mabear-yard-alignment')
image=(base_image.add_local_python_source("yard_app").add_local_dir(HERE/'worker','/opt/experiment',ignore=['__pycache__','*.pyc'])
       .add_local_file(HERE/'versions.json','/opt/experiment/versions.json'))
@app.function(image=image,cpu=8,memory=32768,timeout=1500,retries=0,max_containers=1,scaledown_window=2,volumes={'/vol':vol})
def align(mode='probe'):
 import subprocess,time
 if mode=='probe':
  import pycolmap as pc
  for name in ['extract_features','match_exhaustive','incremental_mapping','ImageReaderOptions','SiftExtractionOptions','SiftMatchingOptions','IncrementalPipelineOptions']:
   obj=getattr(pc,name);print(name,obj.__doc__)
   if name.endswith('Options'): print(obj().todict())
  return {'state':'ok'}
 root=Path('/vol/alignment');out=root/'output';out.mkdir(exist_ok=True)
 start=time.monotonic()
 with (out/f'{mode}.log').open('w') as log:
  if mode=='bridge_sfm':
   target=out/'bridge-sfm'
   r=subprocess.run(['python','/opt/experiment/integrate_bridges.py','--input',str(out),'--output',str(target)],stdout=log,stderr=subprocess.STDOUT,timeout=120)
   if r.returncode==0:r=subprocess.run(['python','/opt/experiment/alignment_stage.py','--input',str(root),'--output',str(target),'--mode','remap'],stdout=log,stderr=subprocess.STDOUT,timeout=1200)
  else:
   r=subprocess.run(['python',f'/opt/experiment/alignment_stage.py','--input',str(root),'--output',str(out),'--mode',mode],stdout=log,stderr=subprocess.STDOUT,timeout=1350)
 status={'state':'ok' if r.returncode==0 else 'failed','seconds':time.monotonic()-start}
 (out/f'{mode}-status.json').write_text(json.dumps(status))
 with zipfile.ZipFile(root/'review.zip','w',zipfile.ZIP_DEFLATED,compresslevel=1) as z:
  for p in out.rglob('*'):
   if p.is_file() and p.suffix not in ('.npz','.pt','.db'): z.write(p,str(p.relative_to(out)))
 vol.commit();print((out/f'{mode}.log').read_text()[-14000:]);return status
@app.function(image=image,gpu='L40S',cpu=4,memory=32768,timeout=2400,retries=0,max_containers=1,scaledown_window=2,volumes={'/vol':vol})
def fit(mode):
 import subprocess,time,os
 assert mode in ('sparse','dense')
 root=Path('/vol/alignment');out=root/'output'/('fit-'+mode);out.mkdir(exist_ok=True)
 os.environ['TORCH_HOME']='/vol/cache/torch'
 start=time.monotonic();state='ok'
 commands=[['python','/opt/experiment/aligned_geometry.py','--input',str(root),'--output',str(out)]+(['--dense'] if mode=='dense' else []),['python','/opt/experiment/aligned_splat.py','--input',str(root),'--output',str(out),'--steps','7000']]
 with (out/'run.log').open('w') as log:
  for cmd in commands:
   r=subprocess.run(cmd,stdout=log,stderr=subprocess.STDOUT,timeout=1800)
   if r.returncode:state='failed';break
 status={'state':state,'seconds':time.monotonic()-start}
 (out/'status.json').write_text(json.dumps(status))
 with zipfile.ZipFile(root/f'review-fit-{mode}.zip','w',zipfile.ZIP_DEFLATED,compresslevel=1) as z:
  for p in (root/'output').rglob('*'):
   if p.is_file() and p.suffix not in ('.npz','.pt','.db'):z.write(p,str(p.relative_to(root/'output')))
 vol.commit();print((out/'run.log').read_text()[-12000:]);return status
bridge_image=(base_image.pip_install('kornia==0.8.2').add_local_python_source('yard_app').add_local_dir(HERE/'worker','/opt/experiment',ignore=['__pycache__','*.pyc']).add_local_file(HERE/'versions.json','/opt/experiment/versions.json'))
@app.function(image=bridge_image,gpu='L40S',cpu=4,memory=16384,timeout=900,retries=0,max_containers=1,scaledown_window=2,volumes={'/vol':vol})
def bridges():
 import subprocess,os,time
 root=Path('/vol/alignment');out=root/'output';os.environ['TORCH_HOME']='/vol/cache/torch'
 start=time.monotonic()
 with (out/'bridge.log').open('w') as log:
  r=subprocess.run(['python','/opt/experiment/bridge_stage.py','--input',str(root),'--output',str(out)],stdout=log,stderr=subprocess.STDOUT,timeout=800)
 status={'state':'ok' if r.returncode==0 else 'failed','seconds':time.monotonic()-start}
 (out/'bridge-status.json').write_text(json.dumps(status))
 with zipfile.ZipFile(root/'review.zip','w',zipfile.ZIP_DEFLATED,compresslevel=1) as z:
  for p in out.rglob('*'):
   if p.is_file() and p.suffix not in ('.npz','.pt','.db'):z.write(p,str(p.relative_to(out)))
 vol.commit();print((out/'bridge.log').read_text()[-12000:]);return status
@app.local_entrypoint()
def main(mode:str='probe'):
 before=check_budget(reserve=3)
 payload=HERE/'payload/alignment';out=HERE.parent/'out/alignment';out.mkdir(exist_ok=True)
 (out/'billing-before.json').write_text(json.dumps(before,indent=2))
 if mode!='probe':
  manifest=json.loads((payload/'manifest.json').read_text())
  with vol.batch_upload(force=True) as batch:
   for f in manifest['frames']:
    p=payload/'images'/f['name'];mask=payload/'masks'/(f['name']+'.png')
    assert not p.is_symlink() and hashlib.sha256(p.read_bytes()).hexdigest()==f['sha256']
    assert not mask.is_symlink() and hashlib.sha256(mask.read_bytes()).hexdigest()==f['mask_sha256']
    batch.put_file(p,f'/alignment/images/{f["name"]}');batch.put_file(mask,f'/alignment/masks/{f["name"]}.png')
   batch.put_file(payload/'manifest.json','/alignment/manifest.json')
 result=bridges.remote() if mode=="bridge" else (fit.remote(mode) if mode in ("sparse","dense") else align.remote(mode))
 if mode!='probe':
  with zipfile.ZipFile(io.BytesIO(b''.join(vol.read_file(f'/alignment/review-fit-{mode}.zip' if mode in ('sparse','dense') else '/alignment/review.zip')))) as z:
   assert all((out/i.filename).resolve().is_relative_to(out.resolve()) for i in z.infolist());z.extractall(out)
 (out/'billing-after.json').write_text(json.dumps(check_budget(reserve=0),indent=2))
 if result['state']!='ok':raise RuntimeError(result)
