"""Build splat inputs from bundle-adjusted cameras; optionally densify with pose-conditioned MapAnything."""
import argparse,json,time
from pathlib import Path
import numpy as np
from PIL import Image
import pycolmap as pc
from geometry import normalize_geometry

def main():
 p=argparse.ArgumentParser();p.add_argument('--input',type=Path,required=True);p.add_argument('--output',type=Path,required=True);p.add_argument('--dense',action='store_true');p.add_argument('--model-root',type=Path);p.add_argument('--rank',type=int,default=0);a=p.parse_args();a.output.mkdir(exist_ok=True)
 model_root=a.model_root or a.input/'output';report=json.loads((model_root/'alignment-report.json').read_text());best=report['models'][a.rank]
 if best['registered']<10 or best['mean_reprojection_error_px']>2:raise RuntimeError('SfM alignment failed quality gate')
 model=None;model_path=None
 for path in (model_root/'sfm').iterdir():
  candidate=pc.Reconstruction(str(path))
  names=sorted(im.name for im in candidate.images.values() if im.registered)
  if names==best['frames']:model=candidate;model_path=str(path);break
 if model is None:raise RuntimeError('No persisted SfM model matches selected registered images')
 ratios=[cam.focal_length_x/cam.focal_length_y for cam in model.cameras.values()]
 if not all(.8<r<1.25 for r in ratios):raise RuntimeError('Rejecting implausible pixel aspect ratio')
 source=json.loads((a.input/'manifest.json').read_text());byname={f['name']:f for f in source['frames']};ims=sorted([im for im in model.images.values() if im.registered],key=lambda im:(byname[im.name]['episode'],byname[im.name]['shot'],byname[im.name]['t']))
 frames=[byname[im.name] for im in ims];heldout=np.array([i for i in range(len(ims)) if i%8==2]);train=np.array([i for i in range(len(ims)) if i not in heldout]);trainids={ims[i].image_id for i in train}
 points=[];colors=[];observed_ids=[]
 native={im.image_id:np.asarray(Image.open(a.input/'images'/im.name).convert('RGB')) for im in ims}
 for point in model.points3D.values():
  obs=[e for e in point.track.elements if e.image_id in trainids]
  if len(obs)<2 or point.error>2:continue
  cs=[]
  for e in obs:
   xy=model.images[e.image_id].points2D[e.point2D_idx].xy;rgb=native[e.image_id];x,y=np.round(xy).astype(int)
   if 0<=y<rgb.shape[0] and 0<=x<rgb.shape[1]:cs.append(rgb[y,x]/255.)
  if cs:
   points.append(point.xyz);colors.append(np.median(cs,axis=0));observed_ids.append({e.image_id for e in point.track.elements})
 if len(points)<500:raise RuntimeError('Too few training-only tracks')
 c2w=[];Ks=[];images=[];keeps=[];originalK=[]
 for im in ims:
  T=np.eye(4);T[:3]=im.cam_from_world.inverse().matrix();c2w.append(T);camera=model.cameras[im.camera_id];K=camera.calibration_matrix();originalK.append(K)
  rgb=Image.fromarray(native[im.image_id]);w,h=rgb.size;size=(768,round(h*768/w));K=K.copy();K[0]*=size[0]/w;K[1]*=size[1]/h;Ks.append(K)
  images.append(np.asarray(rgb.resize(size,Image.Resampling.LANCZOS)));m=Image.open(a.input/'masks'/(im.name+'.png')).resize(size,Image.Resampling.BILINEAR);keeps.append(np.asarray(m)>254)
 points=np.array(points);colors=np.array(colors);c2w=np.array(c2w)
 points,c2w,center,scale=normalize_geometry(points,c2w)
 sparse_count=len(points);dense_stats={}
 if a.dense:
  import torch
  from huggingface_hub import snapshot_download
  from mapanything.models import MapAnything
  from mapanything.utils.image import preprocess_inputs
  from mapanything.utils.cropping import crop_resize_if_necessary
  v=json.loads(Path('/opt/experiment/versions.json').read_text());ck=snapshot_download(v['checkpoint'],revision=v['checkpoint_revision']);net=MapAnything.from_pretrained(ck).cuda().eval()
  inputs=[{'img':native[im.image_id],'intrinsics':originalK[i].astype('float32'),'camera_poses':c2w[i].astype('float32')} for i,im in enumerate(ims)]
  views=preprocess_inputs(inputs,norm_type=net.encoder.data_norm_type)
  with torch.inference_mode():preds=net.infer(views,memory_efficient_inference=True,minibatch_size=1,use_amp=True,amp_dtype='bf16',apply_mask=True,mask_edges=True)
  depths=[];valids=[];PK=[];rgbs=[]
  for im,pred in zip(ims,preds):
   rgb=pred['img_no_norm'][0].float().cpu().numpy();dep=pred['depth_z'][0].float().cpu().numpy().squeeze();mask=pred['mask'][0].cpu().numpy().squeeze().astype(bool)
   m=crop_resize_if_necessary(Image.open(a.input/'masks'/(im.name+'.png')).convert('RGB'),resolution=(rgb.shape[1],rgb.shape[0]))[0]
   depths.append(dep);valids.append(mask&(np.asarray(m)[:,:,0]>254)&np.isfinite(dep)&(dep>0));PK.append(pred['intrinsics'][0].float().cpu().numpy());rgbs.append(rgb)
  # Fix cameras to SfM; calibrate each predicted depth scale using robust sparse-track ratios.
  scale_checks=[]
  for i,im in enumerate(ims):
   P=points@c2w[i,:3,:3]+(-c2w[i,:3,:3].T@c2w[i,:3,3]);q=P@PK[i].T;uv=np.round(q[:,:2]/q[:,2:]).astype(int);h,w=depths[i].shape
   ok=np.array([im.image_id in ids for ids in observed_ids])&(P[:,2]>0)&(uv[:,0]>=0)&(uv[:,0]<w)&(uv[:,1]>=0)&(uv[:,1]<h)
   idx=np.flatnonzero(ok);idx=idx[valids[i][uv[idx,1],uv[idx,0]]]
   ratio=P[idx,2]/depths[i][uv[idx,1],uv[idx,0]];ratio=ratio[np.isfinite(ratio)&(ratio>.05)&(ratio<20)]
   factor=float(np.median(ratio)) if len(ratio)>50 else 1.;depths[i]*=factor;scale_checks.append({'image':im.name,'depth_scale':factor,'support':len(ratio)})
  denseP=[];denseC=[];rng=np.random.default_rng(42);proposed=0;accepted=0
  centers=c2w[:,:3,3]
  for i in train:
   h,w=depths[i].shape;ys,xs=np.where(valids[i]);sel=rng.choice(len(xs),min(len(xs),15000),replace=False);xs=xs[sel];ys=ys[sel]
   ray=np.stack([xs,ys,np.ones(len(xs))],axis=1)@np.linalg.inv(PK[i]).T;cam=ray*depths[i][ys,xs,None];world=cam@c2w[i,:3,:3].T+c2w[i,:3,3]
   support=np.zeros(len(world),dtype=int);proposed+=len(world)
   neighbors=[int(j) for j in np.argsort(np.linalg.norm(centers-centers[i],axis=1)) if j!=i][:8]
   for j in neighbors:
    pcj=(world-c2w[j,:3,3])@c2w[j,:3,:3];proj=pcj@PK[j].T;uv=np.round(proj[:,:2]/np.maximum(proj[:,2:],1e-8)).astype(int);hh,ww=depths[j].shape
    ok=(pcj[:,2]>.01)&(uv[:,0]>=0)&(uv[:,0]<ww)&(uv[:,1]>=0)&(uv[:,1]<hh);ids=np.flatnonzero(ok);u,vv=uv[ids,0],uv[ids,1];dz=depths[j][vv,u]
    good=valids[j][vv,u]&(np.abs(dz-pcj[ids,2])<.04*np.maximum(dz,1e-5));support[ids[good]]+=1
   keep=(support>=2)&(np.linalg.norm(world,axis=1)<8);accepted+=int(keep.sum());denseP.append(world[keep]);denseC.append(rgbs[i][ys[keep],xs[keep]])
  points=np.concatenate([points]+denseP);colors=np.concatenate([colors]+denseC)
  dense_stats={'candidate_points':proposed,'cross_view_accepted':accepted,'depth_scale_checks':scale_checks,'consistency':'At least two neighboring views, <=4% relative depth difference, keep mask valid','network_peak_gib':torch.cuda.max_memory_allocated()/1024**3}
 _,unique=np.unique(np.floor(points/.002).astype(np.int64),axis=0,return_index=True)
 if len(unique)>160000:unique=np.random.default_rng(42).choice(unique,160000,replace=False)
 points=points[unique].astype('float32');colors=colors[unique].astype('float32')
 np.savez_compressed(a.output/'geometry.npz',points=points,colors=colors,c2w=c2w.astype('float32'),K=np.array(Ks,dtype='float32'),images=np.array(images),keep=np.array(keeps),train=train,heldout=heldout)
 for i,f in enumerate(frames):f['split']='train' if i in train else 'appearance_holdout'
 (a.output/'manifest.json').write_text(json.dumps({'frames':frames,'evaluation':source['evaluation']},indent=2))
 (a.output/'cameras.json').write_text(json.dumps({'coordinate_convention':'OpenCV camera-to-world; arbitrary SfM scale normalized for splat fitting','resolution':list(size),'frames':[f['name'] for f in frames],'c2w':c2w.tolist(),'intrinsics':np.array(Ks).tolist()},indent=2))
 import trimesh
 trimesh.points.PointCloud(points,colors=np.uint8(colors.clip(0,1)*255)).export(str(a.output/'initial-points.ply'))
 (a.output/'geometry-report.json').write_text(json.dumps({'method':'SfM+pose-conditioned MapAnything' if a.dense else 'SfM sparse tracks','persisted_sfm_model':model_path,'registered_frames':len(ims),'sparse_training_points':sparse_count,'initial_points':len(points),'image_size':list(size),'mean_reprojection_error_px':best['mean_reprojection_error_px'],'normalization':{'center':center.tolist(),'scale':scale},'dense':dense_stats,'holdout_limit':'All frames used for SfM and optional depth inference; heldout colors excluded from seeds and fitting.'},indent=2))
 print('GEOMETRY READY',len(ims),len(points),flush=True)
if __name__=='__main__':main()
