"""Masked SfM alignment with verified correspondences and bundle adjustment."""
import argparse,json,sqlite3,time
from pathlib import Path
import numpy as np
import pycolmap as pc

def main():
 p=argparse.ArgumentParser();p.add_argument('--input',type=Path,required=True);p.add_argument('--output',type=Path,required=True);p.add_argument('--mode',default='sfm');a=p.parse_args()
 a.output.mkdir(exist_ok=True);db=a.output/'features.db';frames=json.loads((a.input/'manifest.json').read_text())['frames'];start=time.monotonic()
 if a.mode=='expand':
  conn=sqlite3.connect(db);existing={x[0] for x in conn.execute('select name from images')};conn.close()
  pc.extract_features(str(db),str(a.input/'images'),image_list=[f['name'] for f in frames if f['name'] not in existing],camera_mode=pc.CameraMode.PER_IMAGE,camera_model='SIMPLE_PINHOLE',reader_options={'mask_path':str(a.input/'masks')},sift_options={'num_threads':8,'max_image_size':1280,'max_num_features':6000},device=pc.Device.cpu)
  pc.match_exhaustive(str(db),sift_options={'num_threads':8,'guided_matching':True,'max_ratio':.8},verification_options={'min_num_inliers':30},device=pc.Device.cpu)
 if a.mode=='sfm':
  if db.exists():raise RuntimeError('Refusing to overwrite existing feature database')
  pc.extract_features(str(db),str(a.input/'images'),image_list=[f['name'] for f in frames],camera_mode=pc.CameraMode.PER_IMAGE,camera_model='PINHOLE',reader_options={'mask_path':str(a.input/'masks')},sift_options={'num_threads':8,'max_image_size':1280,'max_num_features':6000},device=pc.Device.cpu)
  pc.match_exhaustive(str(db),sift_options={'num_threads':8,'guided_matching':True,'max_ratio':0.8},verification_options={'min_num_inliers':30},device=pc.Device.cpu)
 conn=sqlite3.connect(db);id_names=dict(conn.execute('select image_id,name from images'));edges=[];parent={i:i for i in id_names}
 def find(i):
  while parent[i]!=i:parent[i]=parent[parent[i]];i=parent[i]
  return i
 for pair,n,config in conn.execute('select pair_id,rows,config from two_view_geometries'):
  j=pair%2147483647;i=(pair-j)//2147483647
  if n>=40:
   edges.append({'a':id_names[i],'b':id_names[j],'inliers':n,'configuration':config});parent[find(i)]=find(j)
 comps={}
 for i in id_names:comps.setdefault(find(i),[]).append(id_names[i])
 (a.output/'overlap-graph.json').write_text(json.dumps({'edges':edges,'components':sorted(comps.values(),key=len,reverse=True),'note':'Verified image matches alone do not prove a rigid 3D merge; inspect registered models and reprojection error.'},indent=2))
 opts=pc.IncrementalPipelineOptions();opts.num_threads=8;opts.min_model_size=8;opts.max_num_models=8;opts.min_num_matches=30;opts.init_num_trials=60
 opts.ba_refine_extra_params=False;opts.mapper.init_min_tri_angle=4;opts.mapper.init_min_num_inliers=60;opts.mapper.abs_pose_max_error=4;opts.mapper.abs_pose_min_num_inliers=40;opts.mapper.filter_max_reproj_error=2.5
 opts.min_focal_length_ratio=.3;opts.max_focal_length_ratio=4
 modeldir=a.output/'sfm';modeldir.mkdir(exist_ok=True)
 models=pc.incremental_mapping(str(db),str(a.input/'images'),str(modeldir),options=opts)
 report=[]
 for idx,model in models.items():
  names=sorted(im.name for im in model.images.values() if im.registered)
  points=[p for p in model.points3D.values()]
  model.export_PLY(str(a.output/f'model-{idx}.ply'))
  record={'model_id':idx,'registered':len(names),'frames':names,'points':len(points),'mean_reprojection_error_px':model.compute_mean_reprojection_error(),'mean_track_length':model.compute_mean_track_length()}
  report.append(record)
 (a.output/'alignment-report.json').write_text(json.dumps({'models':sorted(report,key=lambda r:r['registered'],reverse=True),'selected':len(frames),'seconds':time.monotonic()-start,'features_masked':True,'bundle_adjusted':True,'model':('SIMPLE_PINHOLE; square pixels' if a.mode=='expand' else 'PINHOLE per image, no distortion; focal refined'),'verified_edges':len(edges),'components':[len(c) for c in sorted(comps.values(),key=len,reverse=True)]},indent=2))
 print(json.dumps(report,indent=2),flush=True)
if __name__=='__main__':main()
