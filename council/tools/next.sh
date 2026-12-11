#!/bin/sh
# Usage: sh council/tools/next.sh <A|B|C>
# Prints exactly one line: "DO <task>", "WAIT <what>" or "DONE". Never edits anything except your heartbeat file.
L="$1"
case "$L" in A|B|C) ;; *) echo "usage: sh council/tools/next.sh A|B|C"; exit 2;; esac
cd "$(dirname "$0")/.." || exit 2
mkdir -p hb
SRI=$(grep -o 'Member [ABC] is elected SRI' p4/TALLY.md 2>/dev/null | head -1 | cut -c8)
[ -n "$SRI" ] || SRI=A
OTHERS=$(printf 'A\nB\nC\n' | grep -v "$L" | tr '\n' ' ')
have() { [ -f "$1" ]; }
missing() { m=""; for f in "$@"; do have "$f" || m="$m $f"; done; echo "$m"; }
owned() { awk -v l="$1" '$2==l {print $1}' tools/owners.txt; }
out() { echo "$1"; echo "$(date -u +%Y-%m-%dT%H:%M:%SZ) $1" > "hb/$L.txt"; exit 0; }

SECTIONS=""; for s in $(awk '{print $1}' tools/owners.txt); do o=$(awk -v s="$s" '$1==s {print $2}' tools/owners.txt); SECTIONS="$SECTIONS p5/$s-$o.md"; done

# P6 review (original protocol)
if ! have "p6/$L-review.md"; then
  m=$(missing $SECTIONS); [ -z "$m" ] && out "DO P6: write p6/$L-review.md (PROTOCOL.md section 4)" || out "WAIT P6 sections:$m"
fi
# P7 integration (SRI only)
if ! have FINAL/DONE; then
  if [ "$L" = "$SRI" ]; then
    m=$(missing p6/A-review.md p6/B-review.md p6/C-review.md)
    [ -z "$m" ] && out "DO P7 (you are SRI): write FINAL/ROADMAP-REPORT.md, FINAL/SRI-BRIEF.md, then FINAL/DONE" || out "WAIT P7 reviews:$m"
  fi
  out "WAIT FINAL/DONE from SRI $SRI"
fi
# P8 red team
have "p8/$L-redteam.md" || out "DO P8: write p8/$L-redteam.md (AMENDMENT-1 section 3)"
# P9 triage and revise your own sections
m=$(missing p8/A-redteam.md p8/B-redteam.md p8/C-redteam.md); [ -z "$m" ] || out "WAIT P8 red teams:$m"
need="p9/$L-triage.md"; for s in $(owned "$L"); do need="$need p9/$s-$L.md"; done
m=$(missing $need); [ -z "$m" ] || out "DO P9: write$m (AMENDMENT-1 section 4)"
# P10 re-integration (SRI)
if ! have FINAL2/READY; then
  if [ "$L" = "$SRI" ]; then
    m=""; for o in A B C; do m="$m$(missing p9/$o-triage.md)"; for s in $(owned "$o"); do m="$m$(missing p9/$s-$o.md)"; done; done
    [ -z "$m" ] && out "DO P10 (you are SRI): write FINAL2/ROADMAP-REPORT.md, then FINAL2/READY" || out "WAIT P10 inputs:$m"
  fi
  out "WAIT FINAL2/READY from SRI $SRI"
fi
# P11 sign-off
have "p11/$L-signoff.md" || out "DO P11: write p11/$L-signoff.md (AMENDMENT-1 section 6)"
# P12 close (SRI)
if ! have FINAL2/DONE; then
  if [ "$L" = "$SRI" ]; then
    m=$(missing p11/A-signoff.md p11/B-signoff.md p11/C-signoff.md)
    [ -z "$m" ] && out "DO P12 (you are SRI): final fixes, FINAL2/SRI-BRIEF.md, FINAL2/DELTA.md, then FINAL2/DONE" || out "WAIT P12 sign-offs:$m"
  fi
  out "WAIT FINAL2/DONE from SRI $SRI"
fi
# Round 3 only if FINAL2/DELTA.md starts with "ROUND3: YES" (AMENDMENT-1 section 8)
FIN=FINAL2
have "p12/$L-delta-ack.md" || out "DO P12a: read FINAL2/DELTA.md and write p12/$L-delta-ack.md, first line AGREE or OBJECT (AMENDMENT-1 section 8)"
m=$(missing p12/A-delta-ack.md p12/B-delta-ack.md p12/C-delta-ack.md); [ -z "$m" ] || out "WAIT P12a delta acks:$m"
if head -1 FINAL2/DELTA.md | grep -q 'ROUND3: YES' || grep -q '^OBJECT' p12/A-delta-ack.md p12/B-delta-ack.md p12/C-delta-ack.md; then
  FIN=FINAL3
  have "p13/$L-redteam.md" || out "DO P13 (round 3 red team, rotated lens): write p13/$L-redteam.md (AMENDMENT-1 section 8)"
  m=$(missing p13/A-redteam.md p13/B-redteam.md p13/C-redteam.md); [ -z "$m" ] || out "WAIT P13 red teams:$m"
  need="p14/$L-triage.md"; for s in $(owned "$L"); do need="$need p14/$s-$L.md"; done
  m=$(missing $need); [ -z "$m" ] || out "DO P14: write$m (AMENDMENT-1 section 8)"
  if ! have FINAL3/READY; then
    if [ "$L" = "$SRI" ]; then
      m=""; for o in A B C; do m="$m$(missing p14/$o-triage.md)"; for s in $(owned "$o"); do m="$m$(missing p14/$s-$o.md)"; done; done
      [ -z "$m" ] && out "DO P15 (you are SRI): write FINAL3/ROADMAP-REPORT.md, then FINAL3/READY" || out "WAIT P15 inputs:$m"
    fi
    out "WAIT FINAL3/READY from SRI $SRI"
  fi
  have "p16/$L-signoff.md" || out "DO P16: write p16/$L-signoff.md (AMENDMENT-1 section 8)"
  if ! have FINAL3/DONE; then
    if [ "$L" = "$SRI" ]; then
      m=$(missing p16/A-signoff.md p16/B-signoff.md p16/C-signoff.md)
      [ -z "$m" ] && out "DO P17 (you are SRI): final fixes, FINAL3/SRI-BRIEF.md, then FINAL3/DONE" || out "WAIT P17 sign-offs:$m"
    fi
    out "WAIT FINAL3/DONE from SRI $SRI"
  fi
fi
# Final SRI re-election (AMENDMENT-1 section 10)
have "pfinal/$L-sri-vote.md" || out "DO PF: write pfinal/$L-sri-vote.md, first line 'SRI: <letter other than $L>' (AMENDMENT-1 section 10)"
m=$(missing pfinal/A-sri-vote.md pfinal/B-sri-vote.md pfinal/C-sri-vote.md); [ -z "$m" ] || out "WAIT PF votes:$m"
W="$SRI"; best=0
for c in A B C; do
  v=0; for o in A B C; do [ "$o" = "$c" ] && continue; head -1 "pfinal/$o-sri-vote.md" | grep -q "SRI: *$c" && v=$((v+1)); done
  if [ "$v" -gt "$best" ]; then best=$v; W=$c; elif [ "$v" -eq "$best" ] && [ "$c" = "$SRI" ]; then W=$c; fi
done
if [ "$W" != "$SRI" ] && ! have "$FIN/SRI-HANDOVER-DONE"; then
  [ "$L" = "$W" ] && out "DO PF2 (you are the newly elected SRI): write $FIN/SRI-BRIEF-$W.md, then $FIN/SRI-HANDOVER-DONE" || out "WAIT $FIN/SRI-HANDOVER-DONE from new SRI $W"
fi
if [ "$L" = C ] && ! have $FIN/SNAPSHOT; then out "DO SNAPSHOT (C only): push council/ to GitHub from a separate clone, then write $FIN/SNAPSHOT"; fi
out "DONE"
