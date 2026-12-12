"""Create a self-contained review and a curated, password-gated site asset set."""
from pathlib import Path
import shutil,json
root=Path(__file__).resolve().parents[1];out=root/'out';dest=root.parent/'public/reconstruction';dest.mkdir(parents=True,exist_ok=True)
final=out/'alignment-plus/fit-precision'
for name,source in {
 'comparison.jpg':out/'alignment-final-comparison.jpg','coverage.jpg':out/'alignment-coverage.jpg',
 'camera-path.mp4':final/'camera-path.mp4','results.md':out/'RESULTS-astra-alignment.md',
}.items():shutil.copy2(source,dest/name)
# A portable summary avoids broken links to unpublished local intermediates.
s=json.loads((out/'alignment-run-summary.json').read_text())
public_summary={k:s[k] for k in ['status','registered_frames','shots','episodes','splats','total_steps','render_resolution','appearance_holdout_psnr_same_pixels_before','appearance_holdout_psnr_same_pixels_after','mask_change','billing','all_apps_stopped','active_containers','limitations']}
(dest/'summary.json').write_text(json.dumps(public_summary,indent=2)+'\n')
views=[(19,'House facade'),(7,'Garden'),(38,'Approach'),(44,'Wide front yard'),(49,'Angled facade'),(53,'Clear facade')]
for idx,_ in views: shutil.copy2(final/f'view-{idx:03d}.jpg',dest/f'view-{idx:03d}.jpg')
shutil.copy2(out/'alignment-plus/precision-review-0.jpg',dest/'mask-review.jpg')
page='''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bear’s yard — alignment experiment</title>
<style>
:root{font:17px/1.6 system-ui,sans-serif;color:#19332c;background:#f1f4ee}*{box-sizing:border-box}body{margin:0}main{max-width:1180px;padding:32px 24px 64px;margin:auto}a{color:#22634c}header{max-width:840px;padding:20px 0}h1{font-size:clamp(2rem,5vw,3.6rem);letter-spacing:-.035em;line-height:1.08;margin:18px 0}h2{font-size:1.55rem;margin:0 0 14px}p{margin:12px 0}.eyebrow{font-size:.8rem;text-transform:uppercase;letter-spacing:.12em}.badge{display:inline-block;background:#dfe8ce;color:#314522;padding:5px 12px;border-radius:30px}.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:20px 0 32px}.card,section{background:#fff;border:1px solid #d9e1d7;border-radius:16px;padding:24px}.card strong{display:block;font-size:1.7rem}section{margin:22px 0}figure{margin:14px 0 0}img,video{display:block;width:100%;height:auto;border-radius:8px;background:#182720}figcaption,.muted{font-size:.9rem;color:#51645b;margin-top:10px}select{font:inherit;max-width:100%;padding:9px 16px;margin:8px 0;border:1px solid #819d8c;border-radius:6px;background:white;color:#19332c}.note{padding:12px 18px;border-left:4px solid #ab6c32;background:#faf2e4}.table-wrap{overflow:auto}table{border-collapse:collapse;width:100%;text-align:left}th,td{padding:12px;border-bottom:1px solid #dce4dc;vertical-align:top}footer{margin-top:30px;font-size:.9rem}@media(max-width:640px){main{padding:20px 12px}.cards{grid-template-columns:1fr}.card,section{padding:16px}th,td{padding:8px}}
</style></head><body><main>
<header><a href="/">← Storybook</a><p class="eyebrow">Reconstruction experiment · 11 December 2026</p><span class="badge">Improved partial yard</span><h1>A clearer yard.<br>Still an incomplete world.</h1><p>Camera alignment now connects the house facade, garden and approach. More precise masks recover background detail. Overhead views still fail to join reliably, and ghosts remain around occluded areas.</p></header>
<div class="cards"><div class="card"><strong>54 views</strong>10 shots · 5 episodes</div><div class="card"><strong>20.06 → 20.92 dB</strong>Same-pixel appearance holdouts</div><div class="card"><strong>$1.58 reported</strong>$0 billed · provisional · all jobs stopped</div></div>
<section><h2>Same viewpoint, clearer structure</h2><figure><img src="comparison.jpg" alt="Source, earlier blurred reconstruction, aligned coarse-mask fit, and refined fit with sharper facade but remaining foreground ghosts"><figcaption>Source viewpoint included in fitting. The earlier run used a different frame set and resolution. This visual comparison is not an unseen-view benchmark.</figcaption></figure></section>
<section><h2>Watch the reconstructed camera path</h2><video controls playsinline preload="metadata" src="camera-path.mp4"></video><p class="muted">Six-second rendered path through the fitted cameras. This is a video review, not a free-roam 3D viewer or proof of complete yard coverage.</p></section>
<section><h2>Inspect the views</h2><label for="view">View</label><br><select id="view">OPTIONS</select><figure><img id="view-image" src="view-019.jpg" alt="House facade: source, reconstruction, and the masked training image"><figcaption>Left: source. Centre: reconstruction. Right: image after masking. These are selected training viewpoints; inspect the angled facade for remaining doubled edges.</figcaption></figure></section>
<section><h2>What helped — and what did not</h2><div class="table-wrap"><table><thead><tr><th>Change</th><th>Observed outcome</th></tr></thead><tbody><tr><td>Masked COLMAP + bundle adjustment</td><td>30 cameras formed a coherent first fragment.</td></tr><tr><td>LightGlue on persistent SIFT features</td><td>54 cameras joined the largest fragment.</td></tr><tr><td>Precise masks + another 7,000 fitting steps</td><td>Excluded area fell from 32.1% to 12.4%; garden detail recovered.</td></tr><tr><td>MapAnything dense seeds</td><td>No improvement over sparse seeds in the matched 30-camera test.</td></tr><tr><td>Merge elevated views</td><td>Rejected: 12.5% median camera-centre disagreement and 14.1° rotation disagreement.</td></tr></tbody></table></div><p class="note">Not ready to replace the playable yard. Floating surfaces, doubled edges, soft foliage and missing coverage remain. The original six overhead frames are unregistered.</p></section>
<section><h2>Coverage and remaining artifacts</h2><img loading="lazy" src="coverage.jpg" alt="Garden, approach, wide yard and angled facade: source alongside reconstruction"><details><summary>Inspect segmentation overlays</summary><img loading="lazy" src="mask-review.jpg" alt="Reviewed segmentation overlays showing detected actors and props"></details></section>
<footer><p>All evaluation frames participated in camera estimation; holdout colours were excluded from splat seeds and fitting. Scores are appearance checks, not independent geometry validation. Both masks and fitting duration changed in the final pass.</p><p>The $1.58 figure combines the latest reported usage in both Modal workspaces, including earlier experiments. Billing may settle later. The $24 workspace cap remains in place.</p><p><a href="summary.json">Download measured results (JSON)</a> · LOCAL_LINKS</p></footer>
</main><script src="review.js"></script></body></html>'''
options=''.join(f'<option value="{idx:03d}">{label}</option>' for idx,label in views)
page=page.replace('OPTIONS',options)
js="""const select=document.getElementById('view');const image=document.getElementById('view-image');select.addEventListener('change',()=>{image.src='view-'+select.value+'.jpg';image.alt=select.selectedOptions[0].text+': source, reconstruction, and masked training image';});\n"""
(dest/'review.js').write_text(js)
(dest/'index.html').write_text(page.replace('LOCAL_LINKS','<a href="/">Return to Storybook</a>'))
# Local review reuses the exact publication and adds local artifact/report links.
local=page.replace('LOCAL_LINKS','<a href="RESULTS-astra-alignment.md">Technical report</a> · <a href="alignment-plus/fit-precision/scene.ply">Gaussian PLY</a> · <a href="alignment-plus/fit-precision/cameras.json">Cameras</a>')
for name in ['comparison.jpg','coverage.jpg','camera-path.mp4','mask-review.jpg','summary.json','review.js']+[f'view-{i:03d}.jpg' for i,_ in views]:
 local=local.replace('"'+name+'"','"../../public/reconstruction/'+name+'"')
# The script builds image URLs relative to the document; use a local copy with its prefix.
(out/'alignment-review.js').write_text(js.replace("'view-'","'../../public/reconstruction/view-'"))
local=local.replace('../../public/reconstruction/review.js','alignment-review.js')
(out/'alignment-review.html').write_text(local)
# Do not publish a report whose local artifact links cannot resolve on the deployed site.
(dest/'results.md').unlink()
old=out/'RESULTS-astra.md';text=old.read_text()
banner='> **Latest follow-up:** [54-view alignment and precise-mask results](RESULTS-astra-alignment.md) · [visual review](alignment-review.html). The report below preserves the original experiment.\n\n'
if not text.startswith('> **Latest follow-up:'):old.write_text(banner+text)
old=out/'experiment-review.html';text=old.read_text()
if 'alignment-review.html' not in text:
 text=text.replace('<body>','<body><p><strong>Latest follow-up:</strong> <a href="alignment-review.html">54-view alignment and precise-mask results</a>.</p>',1)
 old.write_text(text)
print('Packaged',len(list(dest.iterdir())),'runtime assets')
