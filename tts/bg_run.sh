#!/bin/bash
# Background audio run: 2 lanes x 2 threads (4 cores), each paper: generate -> Whisper verify -> commit+push to the branch.
R=/home/user/tutorialwebsite; T=$R/tools/tts; S=/tmp/claude-0/s/505180673132/scratchpad/tts; B=$S/bg
export HF_HUB_OFFLINE=1
PY=$T/.venv/bin/python; Q=$B/queue.txt; ST=$B/_status.txt
worker() {
  local lane=$1 id s
  while true; do
    [ -n "${DEADLINE:-}" ] && [ "$(date +%s)" -ge "$DEADLINE" ] && break
    id=$(flock "$B/q.lock" bash -c "head -1 '$Q'; sed -i 1d '$Q'")
    [ -z "$id" ] && break
    s=$(date +%s)
    if ! "$PY" "$T/gen_audio.py" "$id" > "$B/$id.gen.log" 2>&1; then echo "$(date +%F_%T) L$lane GEN FAIL $id" >> "$ST"; continue; fi
    if ! "$PY" "$T/verify.py" "$id" > "$B/$id.verify.log" 2>&1; then echo "$(date +%F_%T) L$lane VERIFY FAIL $id" >> "$ST"; continue; fi
    echo "$(date +%F_%T) L$lane done $id $(( $(date +%s)-s ))s new=$(grep -c '^[WS] ' "$B/$id.gen.log") flagged=$(grep -c 'wer=' "$B/$id.verify.log")" >> "$ST"
    flock "$B/git.lock" bash "$S/bg_commit.sh" "$id" >> "$B/git.log" 2>&1
  done
}
echo "$(date +%F_%T) START $(grep -c . "$Q") papers" >> "$ST"
worker 1 & sleep 20; worker 2 &
wait
if [ "$(grep -c . "$Q")" -gt 0 ]; then
  echo "$(date +%F_%T) WINDOW END, $(grep -c . "$Q") papers left" >> "$ST"; exit 0
fi
"$PY" "$S/triage.py" > "$B/review.txt" 2>&1
flock "$B/git.lock" bash "$S/bg_commit.sh" "final records" >> "$B/git.log" 2>&1
echo "$(date +%F_%T) ALL DONE $(head -1 "$B/review.txt")" >> "$ST"
