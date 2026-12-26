#!/bin/bash
# 一台机器：先证明能录出一模一样的声音，再一份一份领：录音 → 过关检查（听两遍、查杂声，不过关的换种子重录）→ 存到 claude/audio-out
set -uo pipefail
H=$(cd "$(dirname "$0")" && pwd); W=$1; ROUND=${ROUND:-1}; TOKEN=$GITHUB_RUN_ID-$ROUND; T0=$(date +%s)
export HF_HOME=$HOME/tts-env/hf HF_HUB_OFFLINE=1 QC_ROOT=$HOME/papers; PY=$HOME/tts-env/venv/bin/python; T=$HOME/site/tools/tts; O=$HOME/out; G=$HOME/gen; L=/tmp/logs; mkdir -p $L; [ -f "$H/units/env" ] && . "$H/units/env"
CPU=$(grep -m1 "model name" /proc/cpuinfo | cut -d: -f2 | xargs); echo "worker $W round $ROUND CPU: $CPU"
git clone -q --depth 1 --single-branch -b claude/audio-out "${OUT_URL:-https://x-access-token:${GH_TOKEN}@github.com/${GITHUB_REPOSITORY}}" "$O" || exit 1
cd "$O"; git config user.name "audio-runner"; git config user.email "audio-runner@users.noreply.github.com"
sync() { git fetch -q --depth 1 origin claude/audio-out && git reset -q --hard FETCH_HEAD; }   # 取最新状态（在锁里调用）
save() { # save <message>：提交并推上去；别的机器先推了就重新合并
  git add -A; git diff --cached --quiet && return 0; git commit -q -m "$1"
  for i in $(seq 1 60); do git push -q origin HEAD:claude/audio-out 2>/dev/null && return 0
    git fetch -q origin claude/audio-out; git rebase -q FETCH_HEAD >/dev/null 2>&1 || { git status --short | head; git rebase --abort; echo "CONFLICT $1"; return 1; }; sleep $((RANDOM % 6 + 1)); done; return 1; }
{ "$PY" "$H/check/check.py" "$HOME/old/tools/tts/gen_audio.py"; b=$?; [ $b = 0 ] && "$PY" $T/selftest.py; a=$?; } > $L/check.txt 2>&1; tail -4 $L/check.txt
mkdir -p machines; { echo "$CPU"; grep -E "SELFTEST|CHECK|FAIL" $L/check.txt | cut -c1-200; } > "machines/$TOKEN-$W.txt"
save "machine $W: selftest $a check $b"
[ "$a$b" = 00 ] || { echo "this machine does not reproduce the original audio: it records nothing"; exit 0; }
[ -f "$H/PROBE" ] && exit 0                             # 只试机器，不录音
claim() { # 打印领到的一份；没有了就什么也不打印
  for i in $(seq 1 60); do sync || { sleep 5; continue; }
    local id="" f; for x in $(cat "$H/units/order.txt"); do f=${x%%|*}; [ -f "done/$f" ] && continue; grep -qs "^$TOKEN " "claim/$f" && continue; id=$x; break; done
    [ -z "$id" ] && return 0
    mkdir -p claim; echo "$TOKEN worker $W $(date -u +%T)" > "claim/${id%%|*}"; git add -A; git commit -q -m "claim ${id%%|*} (worker $W)"
    git push -q origin HEAD:claude/audio-out 2>/dev/null && { echo "$id"; return 0; }; sleep $((RANDOM % 4 + 1)); done; }
lane() { while [ $(( $(date +%s) - T0 )) -lt 14400 ]; do
    u=$( (flock 9; cd "$O"; claim) 9>/tmp/out.lock ); [ -z "$u" ] && break
    s=$(date +%s); r=ok; pid=${u#*|}; id=${u%%|*}; A=(--paper-file "$H/units/$id.js" --audio-root $G/$id/audio --records-dir $G/$id/rec); mkdir -p $G/$id/audio $G/$id/rec   # id：这一份的名字；pid：试卷
    if [ "$pid" = "$id" ]; then A+=(--words-only); D=audio/w; else A+=(--sentences-only); D=audio/s/$pid; fi
    "$PY" $T/gen_audio.py "$pid" "${A[@]}" > "$L/$id.gen.log" 2>&1 || r="GEN FAIL"
    [ "$r" = ok ] && { "$PY" $T/listen.py "$pid" "${A[@]}" --seeds ${SEEDS:-8} --leads ${LEADS:-4} > "$L/$id.listen.log" 2>&1 || r="LISTEN FAIL"; }
    ( flock 9; cd "$O"; sync; mkdir -p log fail done rec "$D"; cp $L/$id.*.log log/
      if [ "$r" = ok ]; then
        "$PY" -c "import json,sys; print('\n'.join(sorted({i['file'] for i in json.load(open(sys.argv[1]))['items']})))" $G/$id/rec/$pid.items.json | while read -r f; do cp "$G/$id/$f" "$f"; done
        cp $G/$id/rec/$pid.items.json rec/$id.items.json; cp $G/$id/rec/$pid.listen.json rec/$id.listen.json
        echo "$TOKEN worker $W $(( $(date +%s) - s ))s $(grep -h '^LISTEN' "$L/$id.listen.log") | $CPU" > "done/$id"
      else echo "$TOKEN $r" > "fail/$id"; fi
      save "$id: $r (worker $W)" || echo "SAVE FAILED $id" ) 9>/tmp/out.lock
    echo "$(date -u +%T) $id $r $(( $(date +%s) - s ))s"
  done; }
lane & lane & wait
