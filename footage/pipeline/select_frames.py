"""Pick the yard frames to send to the GPU (runs locally on the Mac).

Takes hand-labelled yard frames (labels/yard_frames.json), restricted to the final five episodes,
and prefers frames from moving-camera shots and frames with fewer characters. Copies them to
pipeline/payload/<set>/images/ with sequential names plus a selection.json for traceability.
Usage: select_frames.py smoke|full [N]
"""
import json, shutil, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TOP5 = {"qBp1rCz_yQU", "1BmcE6OFRyE", "EH9QL_SiNkk", "p84nSJl2iNI", "X6Hur8jbfNo"}
mode = sys.argv[1] if len(sys.argv) > 1 else "smoke"
N = int(sys.argv[2]) if len(sys.argv) > 2 else (10 if mode == "smoke" else 160)

frames = [f for f in json.load(open(ROOT / "labels/yard_frames.json")) if f["episode"] in TOP5]
# score: moving-camera shots first, then emptier frames; at most 6 frames per shot to keep variety
frames.sort(key=lambda f: (not f["camera_motion"], -f["p_empty"]))
per_shot, pick = {}, []
for f in frames:
    k = (f["episode"], f["shot"])
    if per_shot.get(k, 0) >= (3 if mode == "smoke" else 6):
        continue
    per_shot[k] = per_shot.get(k, 0) + 1
    pick.append(f)
    if len(pick) >= N:
        break
if mode == "smoke":  # smoke test: one moving shot's frames so poses are recoverable
    from collections import Counter
    cnt = Counter((f["episode"], f["shot"]) for f in frames if f["camera_motion"])
    # Laundry Day shot 3 (6.7-36.6 s): 30 s camera move across the house front and yard (picked by eye)
    best = ("X6Hur8jbfNo", 3) if ("X6Hur8jbfNo", 3) in cnt else max(cnt, key=lambda k: cnt[k])
    pick = [f for f in frames if (f["episode"], f["shot"]) == best]
    step = max(1, len(pick) // N)
    pick = sorted(pick, key=lambda f: f["t"])[::step][:N]
out = ROOT / "pipeline/payload" / mode / "images"
if out.parent.exists():
    shutil.rmtree(out.parent)
out.mkdir(parents=True)
sel = []
for i, f in enumerate(sorted(pick, key=lambda f: (f["episode"], f["t"]))):
    name = f"{i:04d}.jpg"
    shutil.copy(ROOT / "frames" / f["file"], out / name)
    sel.append({"name": name, **{k: f[k] for k in ("episode", "shot", "t", "file", "camera_motion", "p_empty")}})
json.dump(sel, open(out.parent / "selection.json", "w"), indent=0)
print(mode, len(sel), "frames from", len({(s['episode'], s['shot']) for s in sel}), "shots ->", out)
