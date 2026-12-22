#!/bin/bash
# Restart the background audio run after a container restart: queue = all papers minus those already verified.
S=/tmp/claude-0/s/505180673132/scratchpad/tts; B=$S/bg; REC=/home/user/tutorialwebsite/tools/tts/records
pgrep -f bg_run.sh >/dev/null && { echo "already running"; exit 0; }
: > $B/queue.txt
while read -r id; do
  [ -z "$id" ] && continue
  if [ -f "$REC/$id.verify.json" ] && [ "$REC/$id.verify.json" -nt "$REC/$id.items.json" ]; then continue; fi
  echo "$id" >> $B/queue.txt
done < $B/queue_all.txt
echo "$(date +%F_%T) RESUME with $(grep -c . $B/queue.txt) papers left" >> $B/_status.txt
find /home/user/tutorialwebsite/audio -name '*.part' -delete
setsid nohup bash $S/bg_run.sh > $B/run.out 2>&1 < /dev/null & disown
echo started
