#!/bin/bash
# 重录有问题的片段：先证明这台机器能录出一模一样的声音，再一份一份领 redo/ 里的清单。
# 每段最多换 $SEEDS 个种子，三道检查（两个识别模型 + 逐音素核对）都过的才停，否则取最好的一个。结果在 claude/audio-out 的 redo/<份>/。
set -uo pipefail
H=$(cd "$(dirname "$0")" && pwd); W=$1; TOKEN=$GITHUB_RUN_ID; T0=$(date +%s); SEEDS=${SEEDS:-8}; [ -f "$H/redo/env" ] && . "$H/redo/env"
export HF_HOME=$HOME/tts-env/hf HF_HUB_OFFLINE=1 QC_ROOT=$HOME/papers; PY=$HOME/tts-env/venv/bin/python; T=$HOME/site/tools/tts; O=$HOME/out; G=$HOME/gen; L=/tmp/logs; mkdir -p $L $G/audio $G/rec
CPU=$(grep -m1 "model name" /proc/cpuinfo | cut -d: -f2 | xargs); echo "worker $W CPU: $CPU"
case "$CPU" in *6975P*|*6973P*|*8573C*) ;; *) echo "this model does not reproduce the original audio: it records nothing"; exit 0;; esac      # 省时间：已知不合格的型号直接退出
git clone -q --depth 1 --single-branch -b claude/audio-out "${OUT_URL:-https://x-access-token:${GH_TOKEN}@github.com/${GITHUB_REPOSITORY}}" "$O" || exit 1
cd "$O"; git config user.name "audio-runner"; git config user.email "audio-runner@users.noreply.github.com"
sync() { git fetch -q --depth 1 origin claude/audio-out && git reset -q --hard FETCH_HEAD; }
save() { git add -A; git diff --cached --quiet && return 0; git commit -q -m "$1"
  for i in $(seq 1 60); do git push -q origin HEAD:claude/audio-out 2>/dev/null && return 0
    git fetch -q origin claude/audio-out; git rebase -q FETCH_HEAD >/dev/null 2>&1 || { git rebase --abort; echo "CONFLICT $1"; return 1; }; sleep $((RANDOM % 6 + 1)); done; return 1; }
{ "$PY" "$H/check/check.py" "$HOME/old/tools/tts/gen_audio.py"; b=$?; [ $b = 0 ] && "$PY" $T/selftest.py; a=$?; } > $L/check.txt 2>&1; tail -4 $L/check.txt
mkdir -p machines; { echo "$CPU"; grep -E "SELFTEST|CHECK|FAIL" $L/check.txt | cut -c1-200; } > "machines/$TOKEN-R-$W.txt"; save "machine R-$W: selftest $a check $b"
[ "$a$b" = 00 ] || { echo "this machine does not reproduce the original audio: it records nothing"; exit 0; }
claim() { for i in $(seq 1 60); do sync || { sleep 5; continue; }
    local id="" f; for f in $(ls $H/redo/*.js | xargs -n1 basename | sed 's/.js$//'); do [ -f "done/$f" ] && continue; grep -qs "^$TOKEN " "claim/$f" && continue; id=$f; break; done
    [ -z "$id" ] && return 0
    mkdir -p claim; echo "$TOKEN worker $W $(date -u +%T)" > "claim/$id"; git add -A; git commit -q -m "claim $id (worker $W)"
    git push -q origin HEAD:claude/audio-out 2>/dev/null && { echo "$id"; return 0; }; sleep $((RANDOM % 4 + 1)); done; }
lane() { while [ $(( $(date +%s) - T0 )) -lt 10800 ]; do
    id=$( (flock 9; cd "$O"; claim) 9>/tmp/out.lock ); [ -z "$id" ] && break
    s=$(date +%s); r=ok; A=(--audio-root $G/audio --records-dir $G/rec --paper-file "$H/redo/$id.js")
    "$PY" $T/gen_audio.py "$id" "${A[@]}" > "$L/$id.gen.log" 2>&1 </dev/null || r="GEN FAIL"
    [ "$r" = ok ] && { "$PY" $T/listen.py "$id" "${A[@]}" --seeds $SEEDS --leads ${LEADS:-4} > "$L/$id.listen.log" 2>&1 </dev/null || r="LISTEN FAIL"; }
    ( flock 9; cd "$O"; sync; mkdir -p log fail done "redo/$id/w" "redo/$id/s"; cp $L/$id.*.log log/
      if [ "$r" = ok ]; then
        "$PY" -c "import json,sys; print('\n'.join(sorted({i['file'] for i in json.load(open(sys.argv[1]))['items']})))" $G/rec/$id.items.json | while read -r f; do cp "$G/$f" "redo/$id/$( [[ $f == audio/w/* ]] && echo w || echo s )/"; done
        cp $G/rec/$id.items.json $G/rec/$id.listen.json "redo/$id/"
        echo "$TOKEN worker $W $(( $(date +%s) - s ))s $(grep -h '^LISTEN' "$L/$id.listen.log") | $CPU" > "done/$id"
      else echo "$TOKEN $r" > "fail/$id"; fi
      save "$id: $r (worker $W)" || echo "SAVE FAILED $id" ) 9>/tmp/out.lock
    echo "$(date -u +%T) $id $r $(( $(date +%s) - s ))s"
  done; }
lane & lane & wait
