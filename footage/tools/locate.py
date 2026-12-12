"""Zero-shot location labels per shot (CLIP text prompts against stored image embeddings).

Shot-averaged embeddings are scored against location prompts; each shot takes the best label if
its margin is clear, else 'unsure'. Writes clusters/locations.json and one contact sheet per
location under clusters/loc_<name>_<page>.jpg (24 shots per sheet, one frame each).
"""
import json
from pathlib import Path
import numpy as np
import torch, open_clip
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
FR, CL = ROOT / "frames", ROOT / "clusters"
rows = [json.loads(l) for l in open(FR / "manifest.jsonl")]
X = np.load(CL / "embeddings.npy")
PROMPTS = {
    "bear_yard": ["outside a wooden log house in a sunny green yard with a path, a fence and a vegetable garden, cartoon",
                  "a wooden log cabin with a porch and steps in a forest clearing, summer, cartoon"],
    "bear_interior": ["inside a cozy wooden log cabin room with bookshelves, curtains and a stove, cartoon",
                      "a rustic wooden kitchen interior with pots and a table, cartoon"],
    "masha_house": ["inside a small pink house full of toys, cartoon", "outside a small house by a railway, cartoon"],
    "forest": ["a green forest with tall trees and no house, cartoon", "a forest river or pond with trees, cartoon"],
    "winter": ["a snowy winter forest, cartoon", "a snowy yard in winter with a log house, cartoon"],
    "plain": ["a plain white background", "a title card or logo"],
    "closeup": ["an extreme close-up of a cartoon character's face filling the frame"],
}
dev = "mps" if torch.backends.mps.is_available() else "cpu"
model, _, _ = open_clip.create_model_and_transforms("ViT-L-14", pretrained="laion2b_s32b_b82k", device=dev)
tok = open_clip.get_tokenizer("ViT-L-14")
names, T = [], []
with torch.no_grad():
    for k, ps in PROMPTS.items():
        t = torch.nn.functional.normalize(model.encode_text(tok(ps).to(dev)), dim=-1).mean(0)
        T.append(torch.nn.functional.normalize(t, dim=0).float().cpu().numpy()); names.append(k)
T = np.stack(T)

shots = {}
for i, r in enumerate(rows):
    shots.setdefault((r["episode"], r["shot"]), []).append(i)
res = {}
for key, idx in shots.items():
    e = X[idx].mean(0); e /= np.linalg.norm(e)
    s = e @ T.T
    o = np.argsort(-s)
    lab = names[o[0]] if s[o[0]] - s[o[1]] > 0.01 else "unsure"
    res[f"{key[0]}:{key[1]}"] = {"label": lab, "scores": {n: round(float(v), 3) for n, v in zip(names, s)},
                                 "frames": [rows[i]["file"] for i in idx],
                                 "camera_motion": rows[idx[0]]["camera_motion"]}
json.dump(res, open(CL / "locations.json", "w"), indent=1)
for old in CL.glob("loc_*.jpg"):
    old.unlink()
for lab in names + ["unsure"]:
    ks = [k for k, v in res.items() if v["label"] == lab]
    for p in range(0, len(ks), 24):
        W, H = 240, 135
        sheet = Image.new("RGB", (W * 6, H * 4 + 20), "white")
        for n, k in enumerate(ks[p:p + 24]):
            f = res[k]["frames"][len(res[k]["frames"]) // 2]
            sheet.paste(Image.open(FR / f).convert("RGB").resize((W, H)), ((n % 6) * W, 20 + (n // 6) * H))
            ImageDraw.Draw(sheet).text(((n % 6) * W + 3, 22 + (n // 6) * H), k, fill="yellow")
        ImageDraw.Draw(sheet).text((4, 4), f"{lab}  shots {p + 1}-{min(p + 24, len(ks))} of {len(ks)}", fill="black")
        sheet.save(CL / f"loc_{lab}_{p // 24:02d}.jpg", quality=85)
    print(lab, len(ks), sum(len(res[k]["frames"]) for k in ks))
