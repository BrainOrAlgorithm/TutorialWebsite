#!/bin/bash
# 第 K 份（共 N 份）：逐个音素核对，结果存到 claude/audio-out 的 ph2/<份>.ph.json.gz
set -uo pipefail
K=$1; N=$2; export HF_HOME=$HOME/tts-env/hf HF_HUB_OFFLINE=1; PY=$HOME/tts-env/venv/bin/python; T=$HOME/site/tools/tts; O=$HOME/out; P=/tmp/ph; mkdir -p $P
git clone -q --depth 1 --single-branch -b claude/audio-out "${OUT_URL:-https://x-access-token:${GH_TOKEN}@github.com/${GITHUB_REPOSITORY}}" "$O" || exit 1
cd "$O"; git config user.name "audio-runner"; git config user.email "audio-runner@users.noreply.github.com"
lane() { ls rec/*.items.json | xargs -n1 basename | sed 's/.items.json//' | awk -v k=$K -v n=$N -v l=$1 'NR%(n*2)==(k-1)*2+l' | while read -r u; do [ -f "ph2/$u.ph.json.gz" ] || "$PY" $T/phones.py "$u" --audio-root "$O/audio" --records-dir "$O/rec" --out $P </dev/null 2>/tmp/$u.err || { echo "PHONES FAIL $u"; tail -3 /tmp/$u.err; echo "$u" >> $P/fail.txt; }; done; }
lane 0 & lane 1 & wait
mkdir -p ph2; for f in $P/*.ph.json; do gzip -9nc "$f" > "ph2/$(basename "$f").gz"; done; [ -f $P/fail.txt ] && cp $P/fail.txt "ph2/fail-$K.txt"
git add -A; git commit -q -m "phones $K/$N"; for i in $(seq 1 60); do git push -q origin HEAD:claude/audio-out 2>/dev/null && exit 0; git fetch -q origin claude/audio-out; git rebase -q FETCH_HEAD || exit 1; sleep $((RANDOM % 6 + 1)); done; exit 1
