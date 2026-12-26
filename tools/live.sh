#!/bin/bash
# bash tools/live.sh 'index.js?v=30' ：等线上网站更新到新版本，再把这次发布改过的文件逐个下载下来，和本机逐字节比对
# 引号里是 index.html 里这次新改的版本号。显示 not live yet 就过一分钟再运行。
U=https://brainoralgorithm.github.io/TutorialWebsite; cd "$(dirname "$0")/.."
for i in 1 2 3 4 5 6; do curl -s "$U/?t=$RANDOM" | grep -qF "$1" && L=1 && break; sleep 9; done; [ -z "$L" ] && { echo "not live yet"; exit 0; }
git fetch -q origin gh-pages 2>/dev/null; git -c core.quotePath=false diff --name-only --diff-filter=d FETCH_HEAD~1 FETCH_HEAD | grep -v '^\.' | xargs -P 8 -I{} sh -c 'curl -s "'$U'/{}?x='$RANDOM'" | cmp -s - "{}" && echo ok || echo "DIFF {}"' | sort | uniq -c
