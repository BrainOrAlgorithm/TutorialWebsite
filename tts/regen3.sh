#!/bin/bash
# regen2.sh <lane 0|1>: regenerate every clip whose name, text or sound changed, listen to it again, one paper at a time (2 threads)
T=/home/user/tutorialwebsite/tools/tts; D=/tmp/claude-0/s/505180673132/scratchpad/tts; B=$D/bg3; mkdir -p $B; PY=$T/.venv/bin/python
export HF_HUB_OFFLINE=1 QC_ROOT=/home/user/tw-site; L=$1; ST=$B/status$L.txt
for id in $(awk -v l=$L 'NR%2==l' $D/ids3.txt); do
  grep -qx "$id" $B/done.txt 2>/dev/null && continue
  s=$(date +%s)
  "$PY" $T/gen_audio.py $id --changed > $B/$id.gen.log 2>&1 || { echo "GEN FAIL $id" >> $ST; continue; }
  "$PY" $T/verify.py $id --changed > $B/$id.ver.log 2>&1 || { echo "VERIFY FAIL $id" >> $ST; continue; }
  echo "$id" >> $B/done.txt
  echo "$(date +%T) done $id $(( $(date +%s)-s ))s new=$(grep -c '^[WS] ' $B/$id.gen.log)" >> $ST
done
echo "lane $L finished: $(grep -c ' done ' $ST) papers, failures: $(cat $ST | grep -c FAIL)"
exit 0
