from pathlib import Path
import json
from PIL import Image,ImageDraw,ImageFont,ImageOps
root=Path(__file__).resolve().parents[1]/'out';out=root/'alignment';font=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf',24);small=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf',18)
def render(run,name='0077.jpg'):
 frames=json.loads((run/'manifest.json').read_text())['frames'];idx=next(i for i,f in enumerate(frames) if f['name']==name);im=Image.open(run/f'view-{idx:03d}.jpg');w=im.width//3;return im.crop((0,0,w,im.height)),im.crop((w,0,2*w,im.height))
orig,sparse=render(out/'fit-sparse');_,dense=render(out/'fit-dense')
can=Image.new('RGB',(1536,1004),'#f0f2ed');draw=ImageDraw.Draw(can)
items=[('Original frame · 19.92 seconds',orig),('Earlier 160-frame fit',Image.open(out/'full-baseline-first.jpg')),('Aligned 30 frames · sparse seeds',sparse),('Same cameras · depth-assisted seeds',dense)]
for i,(title,im) in enumerate(items):
 x=i%2*768;y=i//2*480;draw.text((x+16,y+12),title,font=font,fill='#17211b');im=ImageOps.contain(im,(768,432));can.paste(im,(x+(768-im.width)//2,y+44))
draw.text((16,966),'Same source viewpoint; included in fitting. Cropping/resolution and frame selections differ. This is not an unseen-view benchmark.',font=small,fill='#38483e');can.save(out/'before-after.jpg')
print('Written before-after.jpg')
