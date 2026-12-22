#!/bin/bash
# Regenerate only the clips whose reading changed, listen to them again, commit each paper. One lane, 2 threads.
R=/home/user/tutorialwebsite; T=$R/tools/tts; S=/tmp/claude-0/s/505180673132/scratchpad/tts; B=$S/bg
export HF_HUB_OFFLINE=1; PY=$T/.venv/bin/python; ST=$B/_regen.txt
touch $B/_regen_done.txt
for id in $(python3 -c "import json;print('\n'.join(sorted({c[0] for c in json.load(open('$S/fast/_changes.json'))}|{'jn-8-eng-b-licheng-mid-2026'})))"); do
  grep -qx "$id" $B/_regen_done.txt && continue
  s=$(date +%s)
  "$PY" $T/gen_audio.py $id --changed > $B/$id.regen.log 2>&1 || { echo "GEN FAIL $id" >> $ST; continue; }
  "$PY" $T/verify.py $id --changed > $B/$id.reverify.log 2>&1 || { echo "VERIFY FAIL $id" >> $ST; continue; }
  echo "$id" >> $B/_regen_done.txt
  echo "$(date +%T) done $id $(( $(date +%s)-s ))s new=$(grep -c '^[WS] ' $B/$id.regen.log)" >> $ST
done
echo "$(date +%T) REGEN DONE" >> $ST; tail -3 $ST; grep -c FAIL $ST
