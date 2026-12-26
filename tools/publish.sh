#!/bin/bash
# bash tools/publish.sh "这次改了什么"
# 把当前提交推到 main（源码备份），再把网站文件（去掉 backups、docs、tools、交接文件.md）推到 gh-pages（线上网站）。不强推。
# 前提：改动已经全部提交，git status 是干净的；本机有这个仓库的写权限。
set -e; cd "$(dirname "$0")/.."; [ -n "$1" ] || { echo "要写一句说明"; exit 1; }
[ -z "$(git status --short)" ] || { echo "还有没提交的改动，先 git add、git commit"; exit 1; }
git fetch -q origin main; git merge-base --is-ancestor FETCH_HEAD HEAD || { echo "main 上有别人的新提交，先 git rebase origin/main"; exit 1; }
git push -q origin HEAD:main
git fetch -q origin gh-pages; P=$(git rev-parse FETCH_HEAD); I=$(mktemp -u); export GIT_INDEX_FILE=$I
git read-tree HEAD; git rm -r -q --cached --sparse --ignore-unmatch backups docs tools 交接文件.md; T=$(git write-tree); unset GIT_INDEX_FILE; rm -f "$I"
git --no-pager diff --stat "$P" "$T" | tail -15
git ls-tree -r -l "$T" | awk '{s+=$4} END{printf "网站总大小 %d MB（GitHub Pages 上限 1000 MB）\n", s/1e6}'
C=$(git commit-tree "$T" -p "$P" -m "$1"); git push -q origin "$C:gh-pages" && echo "已推到 gh-pages，2～3 分钟后生效。接着运行：bash tools/live.sh '<index.html 里新的版本号，如 index.js?v=30>'"
