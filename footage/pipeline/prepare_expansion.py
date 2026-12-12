from pathlib import Path
import json,shutil,hashlib
from PIL import Image,ImageDraw,ImageFont
import numpy as np
root=Path(__file__).resolve().parents[1];src=root/'pipeline/payload/alignment';dst=root/'pipeline/payload/alignment-plus';dst.mkdir(exist_ok=True)
for d in ('images','masks'):shutil.copytree(src/d,dst/d,dirs_exist_ok=True)
manifest=json.loads((src/'manifest.json').read_text());allf=json.loads((root/'labels/yard_frames.json').read_text());added=[]
for prefix,shot in [('1Bmc',70),('p84',14),('xRA',155),('qBp',56)]:
 fs=[x for x in allf if x['episode'].startswith(prefix) and x['shot']==shot]
 for f in fs:
  name=f'extra-{len(added):02d}.jpg';im=Image.open(root/'frames'/f['file']);m=Image.new('L',im.size,255);draw=ImageDraw.Draw(m);rs=[]
  if prefix=='1Bmc':rs=[(.8,.1,1,.8),(.3,.65,.5,.95)]
  if prefix=='p84':
   boxes=[(0,.25,.3,1),(.25,.4,.58,.9),(.5,.5,.8,.9),(.5,.5,.85,.9),(.5,.5,.85,.9)]
   rs=[boxes[fs.index(f)]]
  if prefix=='qBp' and fs.index(f)==0:rs=[(.5,.15,.85,1)]
  for x,y,xx,yy in rs:draw.rectangle((int(x*im.width),int(y*im.height),int(xx*im.width),int(yy*im.height)),fill=0)
  shutil.copy2(root/'frames'/f['file'],dst/'images'/name);m.save(dst/'masks'/(name+'.png'))
  rec={**f,'name':name,'sha256':hashlib.sha256((dst/'images'/name).read_bytes()).hexdigest(),'mask_sha256':hashlib.sha256((dst/'masks'/(name+'.png')).read_bytes()).hexdigest(),'manual_exclusion_rectangles_normalized':rs,'masked_fraction':float((np.array(m)<128).mean())};added.append(rec)
manifest['frames']+=added;(dst/'manifest.json').write_text(json.dumps(manifest,indent=2))
out=root/'out/alignment-plus';out.mkdir(exist_ok=True);(out/'selection.json').write_text(json.dumps(manifest,indent=2))
canvas=Image.new('RGB',(1200,640),'#222');dr=ImageDraw.Draw(canvas);font=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf',16)
for i,f in enumerate(added):
 im=Image.open(dst/'images'/f['name']);im.thumbnail((300,169));x=i%4*300;y=i//4*200;canvas.paste(im,(x,y));dr.text((x+4,y+170),f"{f['name']} {f['episode'][:4]} s{f['shot']} {f['t']}",font=font,fill='white')
canvas.save(out/'new-shots.jpg');print('Added',len(added),'frames; total',len(manifest['frames']))
