#!/bin/bash
# 把工作脚本存到单独的分支 claude/work-files（不影响网站）
S=/tmp/claude-0/s/505180673132/scratchpad; W=$S/auto/work; cd /home/user/tw-site || exit 1
for p in en roll mr ta site tts img keys; do for f in $S/$p/*.js $S/$p/*.sh $S/$p/*.py $S/$p/*.md $S/$p/hand.json $S/$p/ids3.txt $S/$p/msg*.txt $S/$p/m18.txt $S/$p/*.ids; do [ -f "$f" ] && [ "$(basename $f)" != engine.before.js ] && [ $(stat -c %s "$f") -lt 400000 ] && mkdir -p $W/$p && cp "$f" $W/$p/; done; done
cp $S/auto/*.sh $W/
export GIT_INDEX_FILE=$S/auto/work.index
G=$(git rev-parse --git-common-dir)
git --git-dir=$G --work-tree=$W add -A -- . ':!site/engine.before.js'
T=$(git --git-dir=$G write-tree); P=$(git ls-remote origin refs/heads/claude/work-files | cut -f1)
[ -n "$P" ] && git fetch -q origin claude/work-files && [ "$(git rev-parse $P^{tree})" = "$T" ] && { echo "工作脚本 没有变化"; exit 0; }
C=$(printf '工作脚本和清单备份\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_018Kg61yhUeCwJNDu8kJiFro\n' | git commit-tree $T ${P:+-p $P})
git push -q origin $C:refs/heads/claude/work-files 2>&1 | grep -v "^remote"
[ "$(git ls-remote origin refs/heads/claude/work-files | cut -f1)" = "$C" ] && echo "工作脚本 已备份 ${C:0:8}（$(git ls-tree -r $C --name-only | wc -l) 个文件）"
