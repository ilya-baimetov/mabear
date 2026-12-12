"""Learned cross-component matching diagnostic; only masked background correspondences."""
import argparse,json,itertools,time,hashlib
from pathlib import Path
import numpy as np
from PIL import Image,ImageDraw
import torch,cv2
from kornia.feature import LoFTR

def main():
 p=argparse.ArgumentParser();p.add_argument('--input',type=Path,required=True);p.add_argument('--output',type=Path,required=True);a=p.parse_args();out=a.output/'bridges';out.mkdir(exist_ok=True)
 frames=json.loads((a.input/'manifest.json').read_text())['frames'];byname={f['name']:f for f in frames};graph=json.loads((a.output/'overlap-graph.json').read_text());comp={n:i for i,c in enumerate(graph['components']) for n in c}
 groups={}
 for f in frames:groups.setdefault((f['episode'],f['shot']),[]).append(f)
 reps=[]
 for fs in groups.values():
  fs.sort(key=lambda f:f['t']);reps.append(fs[0]['name'])
  if len(fs)>3:reps.append(fs[-1]['name'])
 pairs=[(x,y) for x,y in itertools.combinations(reps,2) if comp[x]!=comp[y]]
 # Bound work; prioritize aerial links, then pairs with less foreground exclusion.
 pairs.sort(key=lambda p:(0 if any(byname[n]['shot']==95 and byname[n]['episode'].startswith('EH9') for n in p) else 1,sum(byname[n]['masked_fraction'] for n in p)))
 pairs=pairs[:400]
 model=LoFTR(pretrained='outdoor').cuda().eval();cache={}
 for name in reps:
  im=Image.open(a.input/'images'/name).convert('RGB');rgb=np.asarray(im.resize((640,360)));gray=cv2.cvtColor(rgb,cv2.COLOR_RGB2GRAY);mask=np.asarray(Image.open(a.input/'masks'/(name+'.png')).resize((640,360),Image.Resampling.NEAREST))>254
  cache[name]=(torch.tensor(gray,device='cuda',dtype=torch.float32)[None,None]/255,mask,rgb)
 rows=[];started=time.monotonic()
 for k,(x,y) in enumerate(pairs):
  if time.monotonic()-started>650:break
  im0,m0,rgb0=cache[x];im1,m1,rgb1=cache[y]
  with torch.inference_mode():res=model({'image0':im0,'image1':im1})
  u=res['keypoints0'].cpu().numpy();v=res['keypoints1'].cpu().numpy();c=res['confidence'].cpu().numpy();u0=np.rint(u).astype(int);v0=np.rint(v).astype(int)
  valid=(c>.7)&(u0[:,0]>=0)&(u0[:,0]<640)&(u0[:,1]>=0)&(u0[:,1]<360)&(v0[:,0]>=0)&(v0[:,0]<640)&(v0[:,1]>=0)&(v0[:,1]<360)
  ids=np.flatnonzero(valid);ids=ids[m0[u0[ids,1],u0[ids,0]]&m1[v0[ids,1],v0[ids,0]]];u,v=u[ids],v[ids]
  n=0;cells=0;inlier=np.zeros(len(u),dtype=bool)
  if len(u)>=15:
   F,ms=cv2.findFundamentalMat(u,v,cv2.USAC_MAGSAC,1.5,.999,10000)
   if ms is not None:
    inlier=ms.ravel().astype(bool);n=int(inlier.sum());cells=len(set(map(tuple,np.floor(u[inlier]/80).astype(int))))
  row={'a':x,'b':y,'confident_unmasked_matches':len(u),'fundamental_inliers':n,'source_grid_cells':cells,'candidate_bridge':bool(n>=40 and cells>=5)};rows.append(row)
  if row['candidate_bridge']:
   np.savez_compressed(out/f'{x}-{y}.npz',a=u[inlier]*1.5,b=v[inlier]*1.5)
   can=Image.fromarray(np.concatenate([rgb0,rgb1],axis=1));dr=ImageDraw.Draw(can)
   for ii in np.flatnonzero(inlier)[::max(1,n//50)]:dr.line((float(u[ii,0]),float(u[ii,1]),float(v[ii,0]+640),float(v[ii,1])),fill=(255,40,180),width=1)
   can.save(out/f'{x}-{y}.jpg')
  print(k,row,flush=True)
 (out/'report.json').write_text(json.dumps({'model':'kornia 0.8.2 LoFTR outdoor','tested':len(rows),'requested':len(pairs),'seconds':time.monotonic()-started,'pairs':rows,'note':'Pairwise fundamental-matrix inliers are candidates, not proof of rigid global alignment. Masks checked at both endpoints.'},indent=2))
if __name__=='__main__':main()
