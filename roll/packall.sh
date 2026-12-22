cd /home/user/tw-site; D=/tmp/claude-0/s/505180673132/scratchpad/roll
for id in $(ls papers | grep -E '^jn-9.*(cn|phy|chi)' | sed 's/\.js//'); do [ -f analysis/$id.js ] && continue; [ -f $D/$id/exam.txt ] && continue; node tools/analysis_kit.js pack $id $D/$id > $D/$id.log 2>&1 || echo "FAIL $id"; done; echo packed $(ls -d $D/*/exam.txt | wc -l)
