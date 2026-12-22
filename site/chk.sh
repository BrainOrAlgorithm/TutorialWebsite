# bash chk.sh <脚本输出名> <ids 文件>：网页检查（390 宽）和 Word 检查，各分 2 份并行
S=/tmp/claude-0/s/505180673132/scratchpad/site; cd $S; R="^($(paste -sd'|' $2))$"
for k in 0 1; do timeout 540 node all.js 390 "$R" $k 2 > $1.p$k.txt 2>&1 & timeout 560 node docall.js $k 2 $2 > $1.d$k.txt 2>&1 & done; wait
head -40 $1.p0.txt $1.p1.txt; for k in 0 1; do echo "== word $k"; head -c 2500 $1.d$k.txt; done
