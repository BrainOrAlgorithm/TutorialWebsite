#!/bin/bash
# 每 10 分钟把两个工作目录的改动提交并推送到各自的工作分支（不碰 main / gh-pages）
S=/tmp/claude-0/s/505180673132/scratchpad
for n in $(seq 1 11); do
  cd /home/user/tw-site || exit 1
  if [ ! -e "$(git rev-parse --git-dir)/index.lock" ]; then
    git add -A -- . ':!*.tmp' 2>/dev/null
    git diff --cached --quiet || git commit -q -F $S/keys/msg8.txt
    for i in 1 2 3 4; do git push -q origin HEAD:claude/site-polish 2>/dev/null && break; sleep $((i*4)); done
    a=$(git rev-parse HEAD); b=$(git ls-remote origin refs/heads/claude/site-polish | cut -f1)
    [ "$a" = "$b" ] && echo "$(date +%T) 试卷 已备份 ${a:0:8}" || echo "$(date +%T) 试卷 没对上 $a $b"
  fi
  bash $S/tts/bg_commit.sh "new option words, examples and picture sentences (in progress)"
  sleep 600
done
