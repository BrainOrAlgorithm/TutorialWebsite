# bash prep.sh <id…>：生成核对清单
cd /tmp/claude-0/s/505180673132/scratchpad/ta
for i in "$@"; do mkdir -p $i; node view.js $i > $i/view.txt && node view.js $i short > $i/view2.txt; echo "$i $(wc -m < $i/view.txt) $(wc -m < $i/view2.txt) 待补 $(sed -n '/【待补】/,$p' $i/view.txt | grep -c '^[qo]')"; done
