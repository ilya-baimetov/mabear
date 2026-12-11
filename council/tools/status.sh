#!/bin/sh
# Usage: sh council/tools/status.sh   (for Ilya or any member) shows each member's last heartbeat and next step
D="$(dirname "$0")"; now=$(date +%s)
for L in A B C; do
  hb="$D/../hb/$L.txt"
  if [ -f "$hb" ]; then line=$(cat "$hb"); else line="(no heartbeat yet)"; fi
  echo "$L | last heartbeat: $line"
done
