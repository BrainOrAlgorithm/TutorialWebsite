# bash pack.sh review|pack <试卷…>：两套一组并行整理资料
m=$1; shift; cd /home/user/tw-site
for p in "$@"; do d=/tmp/claude-0/s/505180673132/scratchpad/$([ $m = review ] && echo mr || echo roll)/$p; mkdir -p $d; (timeout 100 node tools/analysis_kit.js $m $p $d 2>&1 | sed "s#^#$p: #" | cut -c1-420) & while [ $(jobs -r | wc -l) -ge 3 ]; do sleep 1; done; done; wait
