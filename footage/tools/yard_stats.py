"""Yard statistics and labelled contact sheets from hand labels + CLIP character scores."""
import json
from pathlib import Path
import numpy as np, torch, open_clip
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parents[1]; FR=ROOT/'frames'; CL=ROOT/'clusters'
TOP5={'qBp1rCz_yQU','1BmcE6OFRyE','EH9QL_SiNkk','p84nSJl2iNI','X6Hur8jbfNo'}
rows=[json.loads(l) for l in open(FR/'manifest.jsonl')]
lab={(s['episode'],s['shot']):s['label'] for s in json.load(open(ROOT/'labels/shot_labels.json'))}
X=np.load(CL/'embeddings.npy') if len(np.load(CL/'embeddings.npy'))==len(rows) else None
dev='mps'
model,_,pre=open_clip.create_model_and_transforms('ViT-L-14',pretrained='laion2b_s32b_b82k',device=dev); tok=open_clip.get_tokenizer('ViT-L-14')
yi=[i for i,r in enumerate(rows) if lab.get((r['episode'],r['shot']))=='Y']
with torch.no_grad():
    if X is None or True:
        feats=[]
        for k in range(0,len(yi),64):
            ims=torch.stack([pre(Image.open(FR/rows[i]['file']).convert('RGB')) for i in yi[k:k+64]]).to(dev)
            feats.append(torch.nn.functional.normalize(model.encode_image(ims),dim=-1).float().cpu().numpy())
        F=np.concatenate(feats)
    T=torch.nn.functional.normalize(model.encode_text(tok([
        'a cartoon brown bear character','a cartoon little girl in a headscarf','a cartoon pig or animal character',
        'an empty cartoon yard with a log house, a fence and a path, no characters']).to(dev)),dim=-1).float().cpu().numpy()
P=np.exp(100*F@T.T); P/=P.sum(1,keepdims=True)
char=P[:,:3].sum(1)>0.5
info=[]
for n,i in enumerate(yi):
    r=rows[i]; info.append(dict(r,character_likely=bool(char[n]),p_empty=round(float(P[n,3]),3)))
json.dump(info,open(ROOT/'labels/yard_frames.json','w'),indent=0)
def stats(sel):
    s=[x for x in info if sel(x)]
    shots={(x['episode'],x['shot']) for x in s}; mov={(x['episode'],x['shot']) for x in s if x['camera_motion']}
    return dict(frames=len(s),shots=len(shots),moving_shots=len(mov),frames_in_moving_shots=sum(x['camera_motion'] for x in s),
                char_frames=sum(x['character_likely'] for x in s),episodes=sorted({x['episode'] for x in s}))
st={'top5':stats(lambda x:x['episode'] in TOP5),'all_labelled':stats(lambda x:True)}
json.dump(st,open(ROOT/'labels/yard_stats.json','w'),indent=1); print(json.dumps(st,indent=1))
# sheets: yard (one frame per shot, empties first), interior, masha
for old in CL.glob('label_*.jpg'): old.unlink()
def sheets(name,keys,pickfn):
    for p in range(0,len(keys),24):
        W,H=240,135; sh=Image.new('RGB',(W*6,H*4+20),'white'); d=ImageDraw.Draw(sh)
        for n,k in enumerate(keys[p:p+24]):
            f=pickfn(k); sh.paste(Image.open(FR/f).convert('RGB').resize((W,H)),((n%6)*W,20+(n//6)*H)); d.text(((n%6)*W+3,22+(n//6)*H),f"{k[0][:6]}:{k[1]}",fill='yellow')
        d.text((4,4),f"{name}  shots {p+1}-{min(p+24,len(keys))} of {len(keys)}",fill='black'); sh.save(CL/f'label_{name}_{p//24:02d}.jpg',quality=85)
byshot={}
for r in rows: byshot.setdefault((r['episode'],r['shot']),[]).append(r)
for name,code in (('yard','Y'),('bear_interior','I'),('bear_interior_winter','I_w'),('masha_house','M'),('winter_exterior','W')):
    keys=[k for k in byshot if lab.get(k)==code]
    if code=='Y':
        pe={}
        for x in info: pe[(x['episode'],x['shot'])]=max(pe.get((x['episode'],x['shot']),0),x['p_empty'])
        keys.sort(key=lambda k:-pe[k])
    sheets(name,keys,lambda k: byshot[k][len(byshot[k])//2]['file'] if code!='Y' else max((x for x in info if (x['episode'],x['shot'])==k),key=lambda x:x['p_empty'])['file'])
print(sorted(p.name for p in CL.glob('label_*.jpg')))
