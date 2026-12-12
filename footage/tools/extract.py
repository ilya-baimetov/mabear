"""Shot detection + frame extraction for the downloaded episodes.

For each episode: detect shots (PySceneDetect ContentDetector), sample frames at 1 fps per shot,
estimate camera motion inside the shot (global phase-correlation shift + ORB similarity scale between
consecutive 1 fps samples), and add 3 fps samples for shots with camera motion.
Writes frames to frames/<episode>/ and a manifest frames/manifest.jsonl.
"""
import json, sys
from pathlib import Path
import cv2
import numpy as np
from scenedetect import detect, ContentDetector

ROOT = Path(__file__).resolve().parents[1]
RAW, OUT = ROOT / "raw", ROOT / "frames"


def global_motion(a, b):
    """Return (shift_frac, scale_change) between two BGR frames, using downscaled grayscale."""
    ga = cv2.cvtColor(cv2.resize(a, (480, 270)), cv2.COLOR_BGR2GRAY).astype(np.float32)
    gb = cv2.cvtColor(cv2.resize(b, (480, 270)), cv2.COLOR_BGR2GRAY).astype(np.float32)
    win = cv2.createHanningWindow(ga.shape[::-1], cv2.CV_32F)
    (dx, dy), resp = cv2.phaseCorrelate(ga, gb, win)
    shift = float(np.hypot(dx, dy) / 480.0) if resp > 0.05 else 0.0
    orb = cv2.ORB_create(800)
    ka, da = orb.detectAndCompute(ga.astype(np.uint8), None)
    kb, db = orb.detectAndCompute(gb.astype(np.uint8), None)
    scale = 0.0
    if da is not None and db is not None and len(ka) > 20 and len(kb) > 20:
        m = cv2.BFMatcher(cv2.NORM_HAMMING, crossCheck=True).match(da, db)
        if len(m) > 20:
            pa = np.float32([ka[x.queryIdx].pt for x in m]); pb = np.float32([kb[x.trainIdx].pt for x in m])
            M, inl = cv2.estimateAffinePartial2D(pa, pb, method=cv2.RANSAC, ransacReprojThreshold=3)
            if M is not None and inl is not None and inl.sum() > 15:
                s = float(np.hypot(M[0, 0], M[1, 0]))
                scale = abs(s - 1.0)
                shift = max(shift, float(np.hypot(M[0, 2], M[1, 2]) / 480.0))
    return shift, scale


def grab(cap, t):
    cap.set(cv2.CAP_PROP_POS_MSEC, t * 1000.0)
    ok, f = cap.read()
    return f if ok else None


def main(ids):
    OUT.mkdir(exist_ok=True)
    man = open(OUT / "manifest.jsonl", "a")
    for vid in ids:
        path = RAW / f"{vid}.mp4"
        scenes = detect(str(path), ContentDetector(threshold=27.0, min_scene_len=10))
        cap = cv2.VideoCapture(str(path))
        dur = cap.get(cv2.CAP_PROP_FRAME_COUNT) / cap.get(cv2.CAP_PROP_FPS)
        if not scenes:
            scenes = [(None, None)]
        (OUT / vid).mkdir(exist_ok=True)
        n_motion = 0
        for si, (s, e) in enumerate(scenes):
            t0 = s.get_seconds() if s else 0.0
            t1 = e.get_seconds() if e else dur
            if t1 - t0 < 0.4:
                continue
            ts = list(np.arange(t0 + 0.2, t1 - 0.1, 1.0)) or [(t0 + t1) / 2]
            frames = [(t, grab(cap, t)) for t in ts]
            frames = [(t, f) for t, f in frames if f is not None]
            motion = 0.0
            for (_, a), (_, b) in zip(frames, frames[1:]):
                sh, sc = global_motion(a, b)
                motion = max(motion, sh, sc * 3)
            moving = motion > 0.03
            if moving:
                n_motion += 1
                extra = [t for t in np.arange(t0 + 0.2, t1 - 0.1, 1 / 3.0) if all(abs(t - u) > 0.1 for u in ts)]
                frames += [(t, f) for t, f in ((t, grab(cap, t)) for t in extra) if f is not None]
            for t, f in sorted(frames, key=lambda x: x[0]):
                name = f"{vid}_s{si:03d}_t{t:07.2f}.jpg"
                cv2.imwrite(str(OUT / vid / name), cv2.resize(f, (960, 540)), [cv2.IMWRITE_JPEG_QUALITY, 90])
                man.write(json.dumps({"episode": vid, "shot": si, "t": round(float(t), 2), "file": f"{vid}/{name}",
                                      "shot_start": round(t0, 2), "shot_end": round(t1, 2),
                                      "camera_motion": bool(moving), "motion_score": round(motion, 4)}) + "\n")
        print(vid, "shots", len(scenes), "moving", n_motion, flush=True)
    man.close()


if __name__ == "__main__":
    main(sys.argv[1:])
