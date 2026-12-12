from pathlib import Path
import json
from PIL import Image, ImageDraw, ImageFont
root=Path(__file__).resolve().parents[1]
frames=json.loads((root/'pipeline/payload/full/selection.json').read_text())
out=root/'out/alignment';out.mkdir(exist_ok=True)
font=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf',15)
for page in range(4):
 canvas=Image.new('RGB',(1200,1280),'#222222');draw=ImageDraw.Draw(canvas)
 for j,f in enumerate(frames[page*40:(page+1)*40]):
  im=Image.open(root/'pipeline/payload/full/images'/f['name']);im.thumbnail((240,135))
  x=(j%5)*240;y=(j//5)*160;canvas.paste(im,(x,y))
  draw.text((x+3,y+137),f"{page*40+j:03d} {f['episode'][:4]} s{f['shot']} {f['t']:.2f}",font=font,fill='white')
 canvas.save(out/f'current-{page}.jpg')
print('Contact sheets written')
import hashlib, shutil, numpy as np
from PIL import ImageFilter
selected=list(range(4,6))+list(range(9,18))+list(range(52,68))+list(range(75,85))+list(range(94,100))+list(range(101,105))+list(range(112,120))+list(range(121,127))+list(range(133,138))+list(range(156,160))
payload=root/'pipeline/payload/alignment';(payload/'images').mkdir(parents=True,exist_ok=True);(payload/'masks').mkdir(exist_ok=True)
records=[]
def rects(i):
 r=[]
 if i in [4,5]:r+=[(.50,.27,.80,1)]
 if 9<=i<=11:r+=[(.12,.4,.50,1),(.75,0,1,1)]
 if 12<=i<=16:r+=[(0,.35,.57,1)]
 if 52<=i<=55:r+=[(0,.52,.62,1)]
 if 56<=i<=61:r+=[(.49,.05,1,1),(0,.35,.18,1)]
 if 75<=i<=84:r+=[(.46,.12,1,.87)]
 if 94<=i<=99:r+=[(.5,.0,1,1),(0,.38,.25,1)]
 if 101<=i<=104:r+=[(.15,.32,.55,1)]
 if 114<=i<=119:r+=[(.27,.38,.68,1)]
 if 133<=i<=137:r+=[(.12,.30,.46,1)]
 if 156<=i<=159:r+=[(.36,.37,.66,1)]
 return r
for i in selected:
 f=frames[i];name=f['name'];im=Image.open(root/'pipeline/payload/full/images'/name)
 m=Image.open(root/'out/full/masks'/f'{i:04d}.png').convert('L').filter(ImageFilter.MinFilter(11))
 dr=ImageDraw.Draw(m);rs=rects(i)
 for x0,y0,x1,y1 in rs:dr.rectangle((int(x0*im.width),int(y0*im.height),int(x1*im.width),int(y1*im.height)),fill=0)
 shutil.copy2(root/'pipeline/payload/full/images'/name,payload/'images'/name);m.save(payload/'masks'/(name+'.png'))
 records.append({**f,'original_full_index':i,'manual_exclusion_rectangles_normalized':rs,'mask_sha256':hashlib.sha256((payload/'masks'/(name+'.png')).read_bytes()).hexdigest(),'masked_fraction':float((np.asarray(m)<128).mean())})
# Add the wider end of the already-reviewed continuous pullback.
smoke=json.loads((root/'pipeline/payload/smoke/selection.json').read_text())
for i,f in enumerate(smoke):
 if f['file'] in {r['file'] for r in records}:continue
 name=f'smoke-{i:02d}.jpg';im=Image.open(root/'pipeline/payload/smoke/images'/f['name']);m=Image.new('L',im.size,255);dr=ImageDraw.Draw(m)
 # Laundry shrinks as the camera pulls back; conservative small regions include moving cloth.
 boxes={4:(.38,.32,.82,.83),5:(.35,.35,.76,.76),6:(.29,.38,.67,.72),7:(.25,.40,.61,.67),8:(.22,.40,.56,.63),9:(.2,.40,.52,.62)}
 rs=[boxes[i]] if i in boxes else [(.46,.12,1,.87)]
 for x0,y0,x1,y1 in rs:dr.rectangle((int(x0*im.width),int(y0*im.height),int(x1*im.width),int(y1*im.height)),fill=0)
 shutil.copy2(root/'pipeline/payload/smoke/images'/f['name'],payload/'images'/name);m.save(payload/'masks'/(name+'.png'))
 records.append({**f,'name':name,'manual_exclusion_rectangles_normalized':rs,'mask_sha256':hashlib.sha256((payload/'masks'/(name+'.png')).read_bytes()).hexdigest(),'masked_fraction':float((np.asarray(m)<128).mean())})
manifest={'frames':records,'scope':'Existing reviewed yard frames only. Conservative manual exclusions plus expanded SAM2 masks; no inpainting. Feature extraction and fitting both use masks.','evaluation':'Appearance holdout pixels excluded from fitting; SfM uses all images for camera estimation and tracks.'}
(payload/'manifest.json').write_text(json.dumps(manifest,indent=2));(out/'selection.json').write_text(json.dumps(manifest,indent=2))
for page in range((len(records)+29)//30):
 canvas=Image.new('RGB',(1200,960),'#222222');draw=ImageDraw.Draw(canvas)
 for j,f in enumerate(records[page*30:(page+1)*30]):
  im=np.asarray(Image.open(payload/'images'/f['name'])).copy();m=np.asarray(Image.open(payload/'masks'/(f['name']+'.png')))<128
  im[m]=(im[m]*.3+np.array([255,0,90])*.7).astype('uint8');im=Image.fromarray(im);im.thumbnail((240,135));x=j%5*240;y=j//5*160;canvas.paste(im,(x,y));draw.text((x+3,y+137),f"{f['name']} masked {f['masked_fraction']:.0%}",font=font,fill='white')
 canvas.save(out/f'masks-{page}.jpg')
print(f'{len(records)} selected reviewed JPEGs and conservative masks prepared')
