"""Tighter appearance masks after conservative feature alignment."""
import argparse,json
from pathlib import Path
import numpy as np,torch
from PIL import Image,ImageFilter,ImageDraw
from transformers import AutoProcessor,AutoModelForZeroShotObjectDetection,Sam2Processor,Sam2Model
p=argparse.ArgumentParser();p.add_argument('--input',type=Path,required=True);p.add_argument('--output',type=Path,required=True);a=p.parse_args();out=a.output/'precise-masks';out.mkdir(exist_ok=True)
frames=json.loads((a.output/'fit-learned-fit/manifest.json').read_text())['frames'];versions=json.loads(Path('/opt/experiment/versions.json').read_text())['model_revisions'];d='IDEA-Research/grounding-dino-base';s='facebook/sam2.1-hiera-large';dp=AutoProcessor.from_pretrained(d,revision=versions[d]);dm=AutoModelForZeroShotObjectDetection.from_pretrained(d,revision=versions[d]).cuda().eval();sp=Sam2Processor.from_pretrained(s,revision=versions[s]);sm=Sam2Model.from_pretrained(s,revision=versions[s]).cuda().eval();rows=[]
for f in frames:
 im=Image.open(a.input/'images'/f['name']).convert('RGB');prompt='girl. bear. person. baby stroller. basket. basin.'
 if f['episode']=='X6Hur8jbfNo':prompt+=' hanging laundry. towel. cloth. bedsheet.'
 if f['shot']==86 or (f['episode']=='1BmcE6OFRyE' and f['shot'] in (8,45)):prompt+=' open door.'
 inp=dp(images=im,text=prompt,return_tensors='pt').to('cuda')
 with torch.inference_mode():pred=dm(**inp)
 det=dp.post_process_grounded_object_detection(pred,inp.input_ids,threshold=.20,text_threshold=.20,target_sizes=[im.size[::-1]])[0];boxes=det['boxes'].tolist();keep=np.ones((im.height,im.width),dtype=bool)
 if boxes:
  si=sp(images=im,input_boxes=[boxes],return_tensors='pt').to('cuda')
  with torch.inference_mode():res=sm(**si,multimask_output=False)
  masks=sp.post_process_masks(res.pred_masks.cpu(),si['original_sizes'].cpu())[0];keep &= ~masks.reshape(-1,im.height,im.width).numpy().astype(bool).any(0)
 m=Image.fromarray(np.uint8(keep)*255).filter(ImageFilter.MinFilter(11));dr=ImageDraw.Draw(m)
 # Tiny actor missed by photo-trained detectors: retain the closed door above her.
 if f['name'] in ('0156.jpg','0157.jpg'):dr.rectangle((int(.49*im.width),int(.78*im.height),int(.62*im.width),im.height),fill=0)
 m.save(out/(f['name']+'.png'));excluded=np.array(m)<128;overlay=np.array(im).copy();overlay[excluded]=(overlay[excluded]*.35+np.array([255,0,90])*.65).astype('uint8');Image.fromarray(overlay).save(out/(f['name']+'-overlay.jpg'))
 rows.append({'name':f['name'],'boxes':boxes,'labels':det.get('text_labels',det.get('labels')),'masked_fraction':float(excluded.mean())});print(rows[-1],flush=True)
(out/'report.json').write_text(json.dumps(rows,indent=2,default=str))
