# 整理八年级物理、语文和还没写精讲的数学卷：bash pack8.sh <正则>
cd /home/user/tw-site; D=/tmp/claude-0/s/505180673132/scratchpad/roll
for id in $(ls papers | sed 's/\.js//' | grep -E "$1"); do [ -f analysis/$id.js ] && continue; [ -f $D/$id/exam.txt ] && continue; node tools/analysis_kit.js pack $id $D/$id > $D/$id.log 2>&1 && echo "ok $id $(ls $D/$id | grep -c '^fig_') 图 $(wc -m < $D/$id/exam.txt) 字" || echo "FAIL $id"; done
