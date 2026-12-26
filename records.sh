#!/bin/bash
# 全部录完以后：把所有音频放到一起，逐套试卷重新列一遍要读的每一段，写出每套试卷的记录。这一步不录音；缺一段都会报出来。
set -uo pipefail
H=$(cd "$(dirname "$0")" && pwd); K=$1; N=$2; export HF_HOME=$HOME/tts-env/hf HF_HUB_OFFLINE=1 QC_ROOT=$HOME/papers; PY=$HOME/tts-env/venv/bin/python; T=$HOME/site/tools/tts; O=$HOME/out
git clone -q --depth 1 --single-branch -b claude/audio-out "${OUT_URL:-https://x-access-token:${GH_TOKEN}@github.com/${GITHUB_REPOSITORY}}" "$O" || exit 1
cd "$O"; git config user.name "audio-runner"; git config user.email "audio-runner@users.noreply.github.com"; mkdir -p records missing
. "$H/sources.env"; git init -q $HOME/have; ( cd $HOME/have; git remote add origin "https://github.com/${GITHUB_REPOSITORY}"; git config extensions.partialClone origin          # 网站上已有的录音
  git sparse-checkout set --no-cone /audio/w/ $(sed 's#.*#/audio/s/&/#' "$H/all.txt")
  for i in 1 2 3 4 5 6; do git fetch -q --depth 1 --filter=blob:none origin "$PAPERS_SHA" && git checkout -q FETCH_HEAD && exit 0; sleep $((i * 15)); done; exit 1 ) || exit 1
one() { for id in $(awk -v k=$K -v n=$N -v l=$1 'NR%(n*2)==(k-1)*2+l' "$H/all.txt"); do
    mkdir -p /tmp/a$1; [ -e /tmp/a$1/audio ] || { cp -r $HOME/have/audio /tmp/a$1/audio; cp -r "$O/audio/." /tmp/a$1/audio/; }
    "$PY" $T/gen_audio.py "$id" --audio-root /tmp/a$1/audio --records-dir "$O/records" > /tmp/$id.log 2>&1 || echo "FAIL" >> /tmp/$id.log
    if grep -qE '^[WS] |^FAIL' /tmp/$id.log; then grep -E '^[WS] |^FAIL' /tmp/$id.log > "missing/$id"; fi; echo "$id $(tail -1 /tmp/$id.log)"; done; }
one 0 & one 1 & wait
git add -A; git commit -q -m "records $K/$N"; for i in $(seq 1 40); do git push -q origin HEAD:claude/audio-out 2>/dev/null && exit 0; git fetch -q origin claude/audio-out; git rebase -q FETCH_HEAD || exit 1; sleep $((RANDOM % 6 + 1)); done; exit 1
