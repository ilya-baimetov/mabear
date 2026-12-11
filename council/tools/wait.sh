#!/bin/sh
# Usage: sh council/tools/wait.sh <A|B|C> [seconds, default 240]
# Blocks until your next step is no longer WAIT, or the time is up. Then prints next.sh's line.
# It never ends your job: after it returns, run next.sh again (or act on the DO line it printed).
L="$1"; T="${2:-240}"; D="$(dirname "$0")"; end=$(( $(date +%s) + T ))
while :; do
  n=$(sh "$D/next.sh" "$L")
  case "$n" in WAIT*) ;; *) echo "$n"; exit 0;; esac
  [ "$(date +%s)" -ge "$end" ] && { echo "$n  (still waiting: run wait.sh again now; do not stop)"; exit 0; }
  sleep 30
done
