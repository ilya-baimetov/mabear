"""Embed frames with OpenCLIP on MPS, cluster into locations, write contact sheets.

Also scores each frame with zero-shot prompts for character presence and a few location hints,
to help label clusters. Outputs clusters/cluster_XX.jpg sheets and clusters/clusters.json.
"""
import json, sys
from pathlib import Path
import numpy as np
import torch, open_clip
from PIL import Image, ImageDraw
from sklearn.cluster import AgglomerativeClustering

ROOT = Path(__file__).resolve().parents[1]
FR, CL = ROOT / "frames", ROOT / "clusters"
N_CLUSTERS = int(sys.argv[1]) if len(sys.argv) > 1 else 40

dev = "mps" if torch.backends.mps.is_available() else "cpu"
model, _, pre = open_clip.create_model_and_transforms("ViT-L-14", pretrained="laion2b_s32b_b82k", device=dev)
tok = open_clip.get_tokenizer("ViT-L-14")
model.eval()

rows = [json.loads(l) for l in open(FR / "manifest.jsonl")]
feats = []
with torch.no_grad():
    for i in range(0, len(rows), 64):
        ims = torch.stack([pre(Image.open(FR / r["file"]).convert("RGB")) for r in rows[i:i + 64]]).to(dev)
        f = model.encode_image(ims)
        feats.append(torch.nn.functional.normalize(f, dim=-1).float().cpu().numpy())
        print(i, flush=True) if i % 640 == 0 else None
X = np.concatenate(feats)
np.save(CL / "embeddings.npy", X)

prompts = {
    "girl": "a cartoon little girl in a pink headscarf",
    "bear": "a big brown cartoon bear",
    "no_char": "an empty cartoon background with no characters",
    "yard": "the outside of a wooden log house with a porch and a yard in a forest, cartoon",
    "bear_interior": "inside a wooden log cabin with a kitchen and a stove, cartoon",
    "masha_house": "inside a little girl's house with pink and red decor, cartoon",
    "forest": "a forest clearing with trees and a path, cartoon",
    "winter": "a snowy winter landscape, cartoon",
}
with torch.no_grad():
    T = model.encode_text(tok(list(prompts.values())).to(dev))
    T = torch.nn.functional.normalize(T, dim=-1).float().cpu().numpy()
S = X @ T.T  # cosine similarity per prompt

labels = AgglomerativeClustering(n_clusters=N_CLUSTERS, metric="cosine", linkage="average").fit_predict(X)
CL.mkdir(exist_ok=True)
for old in CL.glob("cluster_*.jpg"):
    old.unlink()
out = []
for c in sorted(set(labels), key=lambda c: -(labels == c).sum()):
    idx = np.where(labels == c)[0]
    sel = idx[np.linspace(0, len(idx) - 1, min(24, len(idx))).astype(int)]
    W, H = 240, 135
    sheet = Image.new("RGB", (W * 6, H * 4 + 20), "white")
    for k, j in enumerate(sel):
        im = Image.open(FR / rows[j]["file"]).convert("RGB").resize((W, H))
        sheet.paste(im, ((k % 6) * W, 20 + (k // 6) * H))
    eps = sorted({rows[j]["episode"] for j in idx})
    ImageDraw.Draw(sheet).text((4, 4), f"cluster {c}  frames {len(idx)}  episodes {len(eps)}", fill="black")
    name = f"cluster_{c:02d}.jpg"
    sheet.save(CL / name, quality=85)
    mean = S[idx].mean(0)
    out.append({"cluster": int(c), "sheet": name, "frames": int(len(idx)), "episodes": eps,
                "shots": len({(rows[j]["episode"], rows[j]["shot"]) for j in idx}),
                "scores": {k: round(float(v), 3) for k, v in zip(prompts, mean)}})
json.dump({"assignments": [int(l) for l in labels], "clusters": out}, open(CL / "clusters.json", "w"), indent=1)
for o in out:
    print(o["cluster"], o["frames"], o["shots"], len(o["episodes"]),
          max((k for k in ("yard", "bear_interior", "masha_house", "forest", "winter")), key=lambda k: o["scores"][k]))
