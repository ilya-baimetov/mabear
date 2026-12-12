"""Re-cluster saved embeddings with KMeans (shot-averaged) and redraw contact sheets.

Frames are grouped per shot first (mean embedding), shots are clustered, and every frame inherits
its shot's cluster. This stops one location splitting by character pose and stops one long shot
dominating. Usage: recluster.py K
"""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from sklearn.cluster import KMeans

ROOT = Path(__file__).resolve().parents[1]
FR, CL = ROOT / "frames", ROOT / "clusters"
K = int(sys.argv[1]) if len(sys.argv) > 1 else 50
rows = [json.loads(l) for l in open(FR / "manifest.jsonl")]
X = np.load(CL / "embeddings.npy")
keys = sorted({(r["episode"], r["shot"]) for r in rows})
kidx = {k: i for i, k in enumerate(keys)}
S = np.zeros((len(keys), X.shape[1])); n = np.zeros(len(keys))
for i, r in enumerate(rows):
    j = kidx[(r["episode"], r["shot"])]; S[j] += X[i]; n[j] += 1
S /= n[:, None]; S /= np.linalg.norm(S, axis=1, keepdims=True)
shot_lab = KMeans(n_clusters=K, n_init=20, random_state=0).fit_predict(S)
labels = np.array([shot_lab[kidx[(r["episode"], r["shot"])]] for r in rows])
for old in CL.glob("cluster_*.jpg"):
    old.unlink()
out = []
for c in sorted(set(labels), key=lambda c: -(labels == c).sum()):
    idx = np.where(labels == c)[0]
    # one frame per shot first (diversity), then fill
    seen, pick = set(), []
    for j in idx:
        k = (rows[j]["episode"], rows[j]["shot"])
        if k not in seen:
            seen.add(k); pick.append(j)
    pick = [pick[i] for i in np.linspace(0, len(pick) - 1, min(24, len(pick))).astype(int)]
    W, H = 240, 135
    sheet = Image.new("RGB", (W * 6, H * 4 + 20), "white")
    for k, j in enumerate(pick):
        sheet.paste(Image.open(FR / rows[j]["file"]).convert("RGB").resize((W, H)), ((k % 6) * W, 20 + (k // 6) * H))
    eps = sorted({rows[j]["episode"] for j in idx})
    name = f"cluster_{c:02d}.jpg"
    ImageDraw.Draw(sheet).text((4, 4), f"cluster {c}  frames {len(idx)}  shots {len(seen)}  episodes {len(eps)}", fill="black")
    sheet.save(CL / name, quality=85)
    out.append({"cluster": int(c), "sheet": name, "frames": int(len(idx)), "shots": len(seen), "episodes": eps,
                "moving_shots": len({(rows[j]["episode"], rows[j]["shot"]) for j in idx if rows[j]["camera_motion"]})})
json.dump({"assignments": [int(l) for l in labels], "clusters": out}, open(CL / "clusters.json", "w"), indent=1)
for o in out:
    print(o["cluster"], o["frames"], o["shots"], len(o["episodes"]), o["moving_shots"])
