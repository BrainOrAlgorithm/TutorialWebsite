#!/bin/bash
export HF_HUB_OFFLINE=1 OMP_NUM_THREADS=1; T=/home/user/tutorialwebsite/tools/tts; D=/tmp/claude-0/s/505180673132/scratchpad/tts
xargs -P4 -I{} sh -c "$T/.venv/bin/python $T/gen_audio.py {} --dry > $D/dry/{}.log 2>$D/dry/{}.err || echo FAIL {} >> $D/dry/_fail" < $D/ids.txt
echo finished $(ls $D/dry/*.log | wc -l) papers, failures: $(cat $D/dry/_fail 2>/dev/null | wc -l)
