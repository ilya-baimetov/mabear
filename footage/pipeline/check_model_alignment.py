from pathlib import Path
import struct,json
import numpy as np
from scipy.spatial.transform import Rotation
root=Path(__file__).resolve().parents[1]/'out/alignment-plus/lightglue'
def cameras(path):
 out={}
 with path.open('rb') as f:
  n=struct.unpack('<Q',f.read(8))[0]
  for _ in range(n):
   iid=struct.unpack('<i',f.read(4))[0];q=np.array(struct.unpack('<dddd',f.read(32)));t=np.array(struct.unpack('<ddd',f.read(24)));cid=struct.unpack('<i',f.read(4))[0];name=b''
   while True:
    c=f.read(1)
    if c==b'\0':break
    name+=c
   count=struct.unpack('<Q',f.read(8))[0];f.seek(count*24,1);R=Rotation.from_quat(q[[1,2,3,0]]).as_matrix().T;out[name.decode()]={'center':-R@t,'R':R}
 return out
A=cameras(root/'sfm/0/images.bin');B=cameras(root/'sfm/1/images.bin');common=sorted(set(A)&set(B));X=np.array([B[n]['center'] for n in common]);Y=np.array([A[n]['center'] for n in common]);xm=X.mean(0);ym=Y.mean(0);xx=X-xm;yy=Y-ym;U,S,V=np.linalg.svd(yy.T@xx/len(X));D=np.eye(3);D[2,2]=np.linalg.det(U@V);R=U@D@V;scale=np.sum(S*np.diag(D))/np.mean(np.sum(xx*xx,axis=1));t=ym-scale*R@xm;res=np.linalg.norm(scale*X@R.T+t-Y,axis=1);span=np.percentile(np.linalg.norm(Y-ym,axis=1),80);angles=[float(np.rad2deg(Rotation.from_matrix((R@B[n]['R']).T@A[n]['R']).magnitude())) for n in common]
report={'shared_cameras':len(common),'scale':float(scale),'R':R.tolist(),'t':t.tolist(),'reference_camera_span':float(span),'median_center_error_relative_to_span':float(np.median(res)/span),'max_center_error_relative_to_span':float(max(res)/span),'median_rotation_error_degrees':float(np.median(angles)),'max_rotation_error_degrees':max(angles),'per_camera':[{'name':n,'center_error_relative_to_span':float(e/span),'rotation_error_degrees':ang} for n,e,ang in zip(common,res,angles)],'passes_conservative_similarity_gate':bool(np.median(res)/span<.05 and np.median(angles)<3 and max(res)/span<.15)}
(root/'shared-camera-alignment.json').write_text(json.dumps(report,indent=2));print(json.dumps({k:v for k,v in report.items() if k not in ('R','t','per_camera')},indent=2))
