"""Assemble human-readable comparison sheets from completed GPU artifacts."""
import argparse,json
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont

ROOT=Path(__file__).resolve().parents[1]
p=argparse.ArgumentParser();p.add_argument('set',choices=['smoke','full','full-baseline']);args=p.parse_args()
font=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf',16)
folder=ROOT/'out'/args.set
report=json.loads((folder/'evaluation.json').read_text())
frames=report['final_holdouts']
# For the full set, show all measured holdouts across several manageable pages.
for page in range((len(frames)+5)//6):
 rows=frames[page*6:(page+1)*6]
 sheet=Image.new('RGB',(1050,40+len(rows)*225),'#181818');draw=ImageDraw.Draw(sheet)
 for col,title in enumerate(['Source','Before this fitting pass','After this fitting pass']):
  draw.text((col*350+10,10),title,fill='white',font=font)
 for row,record in enumerate(rows):
  i=record['frame_index'];initial=Image.open(folder/f'initial-holdout-{i:03d}.jpg');final=Image.open(folder/f'final-holdout-{i:03d}.jpg')
  w=initial.width//3;h=initial.height
  for col,panel in enumerate([initial.crop((0,0,w,h)),initial.crop((w,0,2*w,h)),final.crop((w,0,2*w,h))]):
   panel.thumbnail((345,195));sheet.paste(panel,(col*350,row*225+40))
  draw.text((10,row*225+238),f"Frame {i:03d} | masked PSNR {record['psnr_db']:.2f} dB",fill='white',font=font)
 sheet.save(folder/f'comparison-{page}.jpg',quality=92)
print(json.dumps({'set':args.set,'steps':report['steps_completed'],'splats':report['splats'],
 'initial_psnr_db':sum(x['psnr_db'] for x in report['initial_holdouts'])/len(frames),
 'final_psnr_db':sum(x['psnr_db'] for x in frames)/len(frames)},indent=2))
