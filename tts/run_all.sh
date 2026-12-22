#!/bin/bash
# Generate + verify audio for every English paper in ids_todo.txt. Pipelined: verify paper N while generating N+1.
cd /tmp/claude-0/s/505180673132/scratchpad/tts
PY=../ttsenv/bin/python
export HF_HUB_OFFLINE=1
vpid=""
for id in $(cat ids_todo.txt); do
  if [ -f out/$id.verify.json ] && [ out/$id.verify.json -nt out/$id.items.json ]; then continue; fi
  s=$(date +%s)
  TTS_THREADS=2 nice -n 5 $PY gen_audio.py $id > logs/$id.gen.log 2>&1 || echo "GEN FAIL $id" >> logs/_status.txt
  echo "$(date +%T) gen $id $(( $(date +%s)-s ))s $(grep -c '^[WS] ' logs/$id.gen.log) clips" >> logs/_status.txt
  [ -n "$vpid" ] && wait $vpid
  ( s2=$(date +%s); ASR_THREADS=2 nice -n 5 $PY verify.py $id > logs/$id.verify.log 2>&1 || echo "VERIFY FAIL $id" >> logs/_status.txt
    echo "$(date +%T) verify $id $(( $(date +%s)-s2 ))s" >> logs/_status.txt ) &
  vpid=$!
done
[ -n "$vpid" ] && wait $vpid
echo "ALL DONE $(date +%T)" >> logs/_status.txt
