"""Append reviewed-background learned correspondences without replacing original SIFT indices."""
import argparse,json,sqlite3,shutil
from pathlib import Path
import numpy as np
from scipy.spatial import cKDTree
import pycolmap as pc
p=argparse.ArgumentParser();p.add_argument('--input',type=Path,required=True);p.add_argument('--output',type=Path,required=True);a=p.parse_args()
a.output.mkdir(exist_ok=True);db=a.output/'features.db'
if db.exists():raise RuntimeError('Refusing to overwrite bridge database')
shutil.copy2(a.input/'features.db',db);conn=sqlite3.connect(db);names=dict(conn.execute('select name,image_id from images'));kps={}
for iid,rows,cols,data in conn.execute('select image_id,rows,cols,data from keypoints'):kps[iid]=np.frombuffer(data,dtype=np.float32).reshape(rows,cols).copy()
rows=json.loads((a.input/'bridges/report.json').read_text())['pairs'];pairs=[];audit=[]
def indexes(iid,pts):
 old=kps[iid];d,idx=cKDTree(old[:,:2]).query(pts);new=[];out=[]
 for xy,dist,j in zip(pts,d,idx):
  if dist<=2:out.append(int(j));continue
  if new:
   ds=np.linalg.norm(np.array(new)[:,:2]-xy,axis=1);jj=int(ds.argmin())
   if ds[jj]<=2:out.append(len(old)+jj);continue
  row=np.zeros(old.shape[1],dtype='float32');row[:2]=xy
  if len(row)==4:row[2]=1
  elif len(row)==6:row[2:]=[1,0,0,1]
  out.append(len(old)+len(new));new.append(row)
 if new:kps[iid]=np.concatenate([old,np.array(new)])
 return np.array(out,dtype='uint32'),int((d<=2).sum())
for row in rows:
 if not row['candidate_bridge']:continue
 x,y=row['a'],row['b'];u=names[x];v=names[y];data=np.load(a.input/'bridges'/f'{x}-{y}.npz')
 i,ni=indexes(u,data['a']+.5);j,nj=indexes(v,data['b']+.5);matches=np.stack([i,j],axis=1)
 if u>v:u,v=v,u;matches=matches[:,::-1]
 pid=2147483647*u+v;old=conn.execute('select rows,data from two_view_geometries where pair_id=?',(pid,)).fetchone()
 if old and old[0]:matches=np.concatenate([np.frombuffer(old[1],dtype=np.uint32).reshape(-1,2),matches])
 unique=[];aa=set();bb=set()
 for l,r in matches:
  if int(l) in aa or int(r) in bb:continue
  unique.append((l,r));aa.add(int(l));bb.add(int(r))
 matches=np.array(unique,dtype='uint32').reshape(-1,2)
 conn.execute('insert or replace into matches(pair_id,rows,cols,data) values (?,?,?,?)',(pid,len(matches),2,matches.tobytes()))
 conn.execute('delete from two_view_geometries where pair_id=?',(pid,));pairs.append(f'{x} {y}')
 audit.append({**row,'matched_existing_keypoints_a':ni,'matched_existing_keypoints_b':nj,'final_pair_matches':len(matches)})
for iid,kp in kps.items():
 conn.execute('update keypoints set rows=?,cols=?,data=? where image_id=?',(len(kp),kp.shape[1],kp.astype('float32').tobytes(),iid))
 row=conn.execute('select rows,cols,data from descriptors where image_id=?',(iid,)).fetchone()
 if row and row[0]<len(kp):
  desc=np.frombuffer(row[2],dtype=np.uint8).reshape(row[0],row[1]);desc=np.concatenate([desc,np.zeros((len(kp)-len(desc),row[1]),dtype='uint8')]);conn.execute('update descriptors set rows=?,data=? where image_id=?',(len(kp),desc.tobytes(),iid))
conn.commit();conn.close();pairfile=a.output/'bridge-pairs.txt';pairfile.write_text('\n'.join(pairs)+'\n')
pc.verify_matches(str(db),str(pairfile),options={'min_num_inliers':30,'ransac':{'max_error':2.5}})
(a.output/'bridge-import.json').write_text(json.dumps(audit,indent=2));print('Imported and verified',len(pairs),'candidate background bridges')
