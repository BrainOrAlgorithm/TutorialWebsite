#!/bin/bash
# 重录进度（每小时看一次）：已完成几份、过关几段、机器情况
cd /tmp/claude-0/s/505180673132/scratchpad/gh/final || exit 1
git fetch -q --depth 1 origin claude/audio-out; N=$(ls ../run/redo/*.js | wc -l)
D=$(git ls-tree --name-only FETCH_HEAD done/ | grep -c "done/${2:-R}-"); X=$(git ls-tree --name-only FETCH_HEAD fail/ 2>/dev/null | grep "fail/${2:-R}-" | tr '\n' ' ')
echo "$(date -u +%T) 重录 $D / $N 份；出错：${X:-无}"
for f in $(git ls-tree --name-only FETCH_HEAD done/ | grep "done/${2:-R}-"); do git show FETCH_HEAD:$f; done | awk '{for(i=1;i<=NF;i++){if($i=="clips")c+=$(i+1);if($i=="first")f+=$(i+1);if($i=="left")l+=$(i+1)}} {s+=$4} END{print "片段",c+0,"一次过",f+0,"还没过",l+0,"平均每份秒",(NR?int(s/NR):0)}'
git ls-tree --name-only FETCH_HEAD machines/ | grep -- "${1:-51120057487}-R-" | while read -r f; do git show FETCH_HEAD:"$f" | tr '\n' ' ' | cut -c1-150; echo; done | awk '/CHECK same 81.*PASSED/{g++;next}NF{b++} END{print "能用的机器",g+0,"不能用",b+0}'
gh api "repos/BrainOrAlgorithm/TutorialWebsite/actions/runs/${1:-51120057487}" --jq '"运行：\(.status) \(.conclusion // "")"'
gh api "repos/BrainOrAlgorithm/TutorialWebsite/actions/runs/${1:-51120057487}/jobs?per_page=60" --jq '[.jobs[]|.status+" "+(.conclusion//"")]|group_by(.)|map("\(.[0]) \(length)")|join("；")'
