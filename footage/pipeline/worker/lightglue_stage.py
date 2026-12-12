"""Fixed-keypoint learned matching: preserve multi-view SIFT track identity."""
import argparse,json,sqlite3,shutil,time,itertools
from pathlib import Path
import numpy as np
import torch
from kornia.feature import LightGlue
import pycolmap as pc
p=argparse.ArgumentParser();p.add_argument('--input',type=Path,required=True);p.add_argument('--output',type=Path,required=True);a=p.parse_args();out=a.output/'lightglue';out.mkdir(exist_ok=True);db=out/'features.db'
if db.exists():raise RuntimeError('Refusing to overwrite learned match database')
shutil.copy2(a.output/'features.db',db);conn=sqlite3.connect(db);names=dict(conn.execute('select image_id,name from images'));features={};rng=np.random.default_rng(42)
for iid,name in names.items():
 n,c,blob=conn.execute('select rows,cols,data from keypoints where image_id=?',(iid,)).fetchone();kp=np.frombuffer(blob,np.float32).reshape(n,c).copy();n,c,blob=conn.execute('select rows,cols,data from descriptors where image_id=?',(iid,)).fetchone();desc=np.frombuffer(blob,np.uint8).reshape(n,c).astype('float32');norm=np.linalg.norm(desc,axis=1);ids=np.flatnonzero(norm>0)
 if len(ids)>3072:ids=np.sort(rng.choice(ids,3072,replace=False))
 desc=desc[ids]/norm[ids,None];k=kp[ids];scale=np.sqrt(np.abs(k[:,2]*k[:,5]-k[:,3]*k[:,4])) if k.shape[1]==6 else k[:,2];ori=(np.arctan2(k[:,4],k[:,2]) if k.shape[1]==6 else k[:,3])%(2*np.pi)
 size=conn.execute('select width,height from cameras where camera_id=(select camera_id from images where image_id=?)',(iid,)).fetchone()
 features[iid]=({'keypoints':torch.tensor(k[:,:2],device='cuda')[None],'descriptors':torch.tensor(desc,device='cuda')[None],'scales':torch.tensor(scale,device='cuda')[None],'oris':torch.tensor(ori,device='cuda')[None],'image_size':torch.tensor([size],device='cuda')},ids)
frames=json.loads((a.input/'manifest.json').read_text())['frames'];byname={f['name']:f for f in frames};groups={}
for iid,name in names.items():f=byname[name];groups.setdefault((f['episode'],f['shot']),[]).append(iid)
reps=[];pairs=set()
for ids in groups.values():
 ids.sort(key=lambda i:byname[names[i]]['t']);reps.extend([ids[0],ids[-1]]);pairs.update(tuple(sorted(x)) for x in itertools.combinations(ids,2))
pairs.update(tuple(sorted(x)) for x in itertools.combinations(set(reps),2))
for pid,n in conn.execute('select pair_id,rows from two_view_geometries'):
 if n>=40:
  j=pid%2147483647;i=(pid-j)//2147483647;pairs.add((i,j))
pairs=sorted(pairs);assert len(pairs)<1400
matcher=LightGlue('sift',depth_confidence=.95,width_confidence=.99).cuda().eval();rows=[];pairtext=[];started=time.monotonic()
for k,(i,j) in enumerate(pairs):
 if time.monotonic()-started>650:break
 with torch.inference_mode():r=matcher({'image0':features[i][0],'image1':features[j][0]})
 m=r['matches'][0].cpu().numpy();scores=r['scores'][0].cpu().numpy();m=m[scores>.2];m=np.stack([features[i][1][m[:,0]],features[j][1][m[:,1]]],axis=1).astype('uint32')
 if len(m)>=20:
  pid=2147483647*i+j;old=conn.execute('select rows,data from two_view_geometries where pair_id=?',(pid,)).fetchone()
  oldm=np.frombuffer(old[1],np.uint32).reshape(-1,2) if old and old[0] else np.empty((0,2),dtype='uint32');merged=[];aa=set();bb=set()
  for x,y in np.concatenate([m,oldm]):
   if int(x) not in aa and int(y) not in bb:merged.append((x,y));aa.add(int(x));bb.add(int(y))
  mm=np.array(merged,dtype='uint32');conn.execute('insert or replace into matches(pair_id,rows,cols,data) values (?,?,?,?)',(pid,len(mm),2,mm.tobytes()));conn.execute('delete from two_view_geometries where pair_id=?',(pid,));pairtext.append(f'{names[i]} {names[j]}')
 rows.append({'a':names[i],'b':names[j],'learned_matches':len(m)})
 if k%50==0:conn.commit();print(k,'/',len(pairs),'elapsed',time.monotonic()-started,'pairs with >=20',len(pairtext),flush=True)
conn.commit();conn.close();pf=out/'pairs.txt';pf.write_text('\n'.join(pairtext)+'\n');pc.verify_matches(str(db),str(pf),options={'min_num_inliers':30,'ransac':{'max_error':2.5}})
(out/'matching-report.json').write_text(json.dumps({'model':'Kornia 0.8.2 LightGlue SIFT; existing RootSIFT descriptors normalized to unit length','fixed_track_identity':True,'requested_pairs':len(pairs),'tested_pairs':len(rows),'seconds':time.monotonic()-started,'pairs':rows},indent=2))
