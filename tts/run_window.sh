#!/bin/bash
# One window (~80 min of new work) of the audio run. Start it with the Bash tool's run_in_background
# (timeout 7200000) so the harness keeps the machine awake; it re-invokes Claude when it exits.
S=/tmp/claude-0/s/505180673132/scratchpad/tts; B=$S/bg; REC=/home/user/tutorialwebsite/tools/tts/records
grep -q "ALL DONE" $B/_status.txt 2>/dev/null && { echo "ALL DONE already"; exit 0; }
pgrep -f bg_run.sh >/dev/null && { echo "already running"; exit 0; }
find /home/user/tutorialwebsite/audio -name '*.part' -delete
: > $B/queue.txt
while read -r id; do
  [ -z "$id" ] && continue
  if [ -f "$REC/$id.verify.json" ] && [ "$REC/$id.verify.json" -nt "$REC/$id.items.json" ]; then continue; fi
  echo "$id" >> $B/queue.txt
done < $B/queue_all.txt
echo "$(date +%F_%T) WINDOW START, $(grep -c . $B/queue.txt) papers left" >> $B/_status.txt
export DEADLINE=$(( $(date +%s) + ${1:-4800} ))
bash $S/bg_run.sh
tail -3 $B/_status.txt
