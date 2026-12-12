import argparse,json,shutil
from pathlib import Path
import numpy as np
from PIL import Image,ImageDraw
p=argparse.ArgumentParser();p.add_argument('--root',type=Path,required=True);a=p.parse_args();base=a.root/'output/fit-learned-fit';out=a.root/'output/fit-precision'
if out.exists():raise RuntimeError('Refusing to overwrite refinement')
shutil.copytree(base,out);frames=json.loads((base/'manifest.json').read_text())['frames'];data=dict(np.load(base/'geometry.npz',allow_pickle=False));h,w=data['images'].shape[1:3];new=[]
reports={r['name']:r for r in json.loads((a.root/'output/precise-masks/report.json').read_text())};(out/'masks').mkdir(exist_ok=True)
for f in frames:
 m=Image.open(a.root/'output/precise-masks'/(f['name']+'.png')).convert('L');dr=ImageDraw.Draw(m)
 if f['name'] in ('0156.jpg','0157.jpg','0158.jpg','0159.jpg','extra-07.jpg'):
  for box,label in zip(reports[f['name']]['boxes'],reports[f['name']]['labels']):
   if label=='basket':dr.rectangle((max(0,int(box[0])-6),max(0,int(box[1])-6),min(m.width,int(box[2])+6),min(m.height,int(box[3])+6)),fill=255)
 if f['name'] in ('0158.jpg','0159.jpg'):
  x0,x1=(.40,.64) if f['name']=='0158.jpg' else (.35,.60)
  dr.rectangle((int(x0*m.width),int(.20*m.height),int(x1*m.width),int(.85*m.height)),fill=0)
 m.save(out/'masks'/(f['name']+'.png'));m=m.resize((w,h),Image.Resampling.BILINEAR);new.append(np.asarray(m)>254)
new=np.array(new);data['eval_keep']=data['keep']&new;stats={'previous_masked_fraction':float(1-data['keep'].mean()),'new_masked_fraction':float(1-new.mean()),'newly_included_background_fraction':float((new&~data['keep']).mean()),'comparison':'Initial and final holdout scores use the same intersection of old and new keep masks.'};data['keep']=new;np.savez_compressed(out/'geometry.npz',**data);(out/'mask-change.json').write_text(json.dumps(stats,indent=2));print(stats,flush=True)
