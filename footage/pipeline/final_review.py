"""Package the reviewed alignment result; never launches cloud work."""
from pathlib import Path
import json, shutil, hashlib
from datetime import datetime, timezone
from PIL import Image, ImageDraw, ImageFont, ImageOps
root=Path(__file__).resolve().parents[1]
out=root/'out'; final=out/'alignment-plus/fit-precision'
load=lambda p: json.loads(p.read_text())
eval=load(final/'evaluation.json'); masks=load(final/'mask-change.json'); frames=load(final/'manifest.json')['frames']
mean=lambda rows: sum(x['psnr_db'] for x in rows)/len(rows)
billing=load(out/'alignment-plus/billing-final.json'); earlier=load(out/'alignment-plus/billing-earlier-workspace.json')
apps=load(out/'alignment-plus/apps-final.json'); containers=load(out/'alignment-plus/containers-final.json')
assert not containers and all(a['state']=='stopped' for a in apps)
font=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf',24)
small=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf',17)
def panels(run,idx):
 im=Image.open(run/f'view-{idx:03d}.jpg');w=im.width//3
 return [im.crop((j*w,0,(j+1)*w,im.height)) for j in range(3)]
orig,refined,_=panels(final,19)
coarse=panels(out/'alignment-plus/fit-learned-fit',19)[1]
can=Image.new('RGB',(1536,1004),'#eef2ed'); d=ImageDraw.Draw(can)
items=[('Source frame · 19.92 seconds',orig),('Earlier 160-frame reconstruction',Image.open(out/'alignment/full-baseline-first.jpg')),('54 aligned views · coarse masks',coarse),('54 aligned views · refined masks + longer fit',refined)]
for i,(title,im) in enumerate(items):
 x=i%2*768;y=i//2*480;d.text((x+16,y+12),title,font=font,fill='#17211b');im=ImageOps.contain(im,(768,432));can.paste(im,(x+(768-im.width)//2,y+44))
d.text((16,966),'Same training viewpoint. Frame selections and resolution differ; this is not an unseen-view benchmark.',font=small,fill='#38483e')
can.save(out/'alignment-final-comparison.jpg',quality=92)
can=Image.new('RGB',(1536,4*480+44),'#eef2ed');d=ImageDraw.Draw(can)
for row,(idx,label) in enumerate([(7,'Garden'),(38,'Approach'),(44,'Wide front yard'),(49,'Angled facade — remaining ghosting')]):
 for col,im in enumerate(panels(final,idx)[:2]):
  x=col*768;y=row*480;d.text((x+16,y+12),f'{label} · '+('source' if col==0 else 'reconstruction'),font=font,fill='#17211b');can.paste(im.resize((768,432)),(x,y+44))
d.text((16,4*480+8),'Selected training views. Soft foliage, floating surfaces and doubled edges remain.',font=small,fill='#38483e')
can.save(out/'alignment-coverage.jpg',quality=90)
summary={
 'recorded_at':datetime.now(timezone.utc).isoformat(), 'status':'partial_yard_improved_not_complete',
 'chosen_artifact':'alignment-plus/fit-precision/scene.ply', 'registered_frames':len(frames),
 'shots':len({(f['episode'],f['shot']) for f in frames}), 'episodes':len({f['episode'] for f in frames}),
 'splats':eval['splats'],'total_steps':eval['steps_completed'], 'render_resolution':[768,432],
 'appearance_holdout_psnr_same_pixels_before':mean(eval['initial_holdouts']),
 'appearance_holdout_psnr_same_pixels_after':mean(eval['final_holdouts']),
 'mask_change':masks, 'geometry':load(final/'geometry-report.json'),
 'fragment_merge':load(out/'alignment-plus/lightglue/shared-camera-alignment.json'),
 'billing':{'workspace':'ilya-baimetov','reported_metered_cost_usd':float(billing['metered_cost']),
 'earlier_workspace_metered_cost_usd':float(earlier['metered_cost']),
 'combined_reported_metered_cost_usd':float(billing['metered_cost'])+float(earlier['metered_cost']),
 'reported_billed_usd':float(billing['billed_cost'])+float(earlier['billed_cost']),
 'provisional':True,'retained_workspace_cap_usd':24},
 'all_apps_stopped':True,'active_containers':0,
 'limitations':['Not a complete or clean whole-yard reconstruction','Original six overhead frames remain unregistered','Secondary elevated-view reconstruction failed similarity alignment','SfM used all evaluation frames; appearance holdouts are not independent geometry validation','Remaining ghosts, occlusion holes and soft foliage','No collision mesh, metric scale or free-roam validation'],
 'visual_review':{'status':'reviewed_with_remaining_artifacts','views':[7,19,38,44,49,53]}}
(out/'alignment-run-summary.json').write_text(json.dumps(summary,indent=2)+'\n')
# Record actual final mask hashes separately: inherited manifest records selection masks.
(final/'mask-provenance.json').write_text(json.dumps({'note':'manifest.json preserves original selection-mask metadata; these are the refined fitting-mask hashes. Evaluation uses intersection masks.', 'files':{p.name:hashlib.sha256(p.read_bytes()).hexdigest() for p in sorted((final/'masks').glob('*')) if p.is_file()}},indent=2)+'\n')
print(json.dumps({k:summary[k] for k in ['registered_frames','shots','episodes','billing']},indent=2))
