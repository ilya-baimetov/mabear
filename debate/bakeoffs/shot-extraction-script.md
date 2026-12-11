# Bake-off: footage to dataset script

## Task

Write a single runnable Python 3.11 script `extract_shots.py <episode.mp4> <out_dir>` that splits an episode into
shots, saves the middle frame of each shot as PNG, and writes `manifest.json` with start/end timecodes, duration and
a mean-colour palette per shot. Use only pip-installable dependencies (list them in a comment at the top). Include a
`--max-shots` flag and handle a missing or corrupt file with a clear error. Output the script only, in one code block.

## Rubric

- Runs first time on a real episode file (the human runs it and records the result)
- Shot boundaries are sensible on a hand-checked one-minute sample
- Error handling and flags work as specified
- Code is small, readable, and has no unused dependencies
