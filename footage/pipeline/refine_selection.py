"""Locally repair the reviewed frame selections; never reads or uploads episodes."""
import hashlib
import json
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "out"
BACKUP = OUT / "selection-original"
BACKUP.mkdir(exist_ok=True)


def main():
    original = {}
    for name in ("smoke", "full"):
        saved = BACKUP / f"{name}.json"
        if not saved.exists():
            shutil.copy2(ROOT / f"pipeline/payload/{name}/selection.json", saved)
        original[name] = json.loads(saved.read_text())
    frames = json.loads((ROOT / "labels/yard_frames.json").read_text())
    candidates = sorted((f for f in frames if f["episode"] == "X6Hur8jbfNo"
                         and f["shot"] == 3 and 19.9 <= f["t"] <= 26), key=lambda f: f["t"])
    if len(candidates) < 10:
        raise ValueError("Missing reviewed Laundry Day frames")
    smoke = [candidates[round(i * (len(candidates) - 1) / 9)] for i in range(10)]
    # These IDs refer to the ORIGINAL selection, retained above for reproducibility.
    rejected = {0: "title overlay", 1: "title overlay", 75: "title overlay",
                134: "black frame", 138: "fade to black", 139: "fade to black", 140: "fade to black"}
    full = [f for i, f in enumerate(original["full"]) if i not in rejected]
    existing = {f["file"] for f in full}
    replacements = [f for f in candidates if f["file"] not in existing][:len(rejected)]
    full += replacements
    if len(full) != 160 or len({f["file"] for f in full}) != 160:
        raise ValueError("Full selection must contain 160 unique frames")
    reports = {}
    for name, chosen in (("smoke", smoke), ("full", full)):
        directory = ROOT / f"pipeline/payload/{name}"
        records = []
        for i, frame in enumerate(sorted(chosen, key=lambda f: (f["episode"], f["t"]))):
            source = ROOT / "frames" / frame["file"]
            filename = f"{i:04d}.jpg"
            content = source.read_bytes()
            (directory / "images" / filename).write_bytes(content)
            records.append({"name": filename, **{key: frame[key] for key in
                            ("episode", "shot", "t", "file", "camera_motion", "p_empty")},
                            "sha256": hashlib.sha256(content).hexdigest()})
        (directory / "selection.json").write_text(json.dumps(records, indent=2) + "\n")
        reports[name] = {"frames": len(records), "shots": len({(f["episode"], f["shot"]) for f in records}),
                         "bytes": sum((directory / "images" / f["name"]).stat().st_size for f in records)}
    report = {"selection": reports,
              "smoke": "Laundry Day X6Hur8jbfNo shot 3, 19.92–25.92 seconds; house-front pullback into yard",
              "reason": "Original shot detection merged title, Bear's house, Masha's house and a dissolve. Restrict the smoke test to one coherent moving-camera view.",
              "full_rejected_original_indices": rejected,
              "full_replacements": [{k: f[k] for k in ("episode", "shot", "t", "file")} for f in replacements],
              "full_limit": "Multi-shot/multi-episode stress test; geometric consistency and connected overlap are not established."}
    (OUT / "selection-review.json").write_text(json.dumps(report, indent=2) + "\n")
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()
