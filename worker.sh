#!/bin/bash
# 一台机器：先证明能录出一模一样的声音，再一套一套领试卷：录音 → 识别校对 → 可疑的换更强的模型再听 → 存到 claude/audio-out
set -uo pipefail
H=$(cd "$(dirname "$0")" && pwd); W=$1; ROUND=${ROUND:-1}; TOKEN=$GITHUB_RUN_ID-$ROUND; T0=$(date +%s)
export HF_HOME=$HOME/tts-env/hf HF_HUB_OFFLINE=1 QC_ROOT=$HOME/papers; PY=$HOME/tts-env/venv/bin/python; T=$HOME/site/tools/tts; O=$HOME/out; L=/tmp/logs; mkdir -p $L
CPU=$(grep -m1 "model name" /proc/cpuinfo | cut -d: -f2 | xargs); echo "worker $W round $ROUND CPU: $CPU"
git clone -q --depth 1 --single-branch -b claude/audio-out "https://x-access-token:${GH_TOKEN}@github.com/${GITHUB_REPOSITORY}" "$O" || exit 1
cd "$O"; git config user.name "audio-runner"; git config user.email "audio-runner@users.noreply.github.com"
sync() { # 在锁里调用：取最新状态，放弃没推上去的内容
  git fetch -q --depth 1 origin claude/audio-out && git reset -q --hard FETCH_HEAD; }
save() { # save <message>：提交并推上去；别的机器先推了就重新合并
  git add -A; git diff --cached --quiet && return 0; git commit -q -m "$1"
  for i in $(seq 1 40); do git push -q origin HEAD:claude/audio-out 2>/dev/null && return 0
    git fetch -q origin claude/audio-out; git rebase -q FETCH_HEAD >/dev/null 2>&1 || { git status --short | head; git rebase --abort; echo "CONFLICT $1"; return 1; }; sleep $((RANDOM % 6 + 1)); done; return 1; }
{ "$PY" $T/selftest.py; a=$?; "$PY" "$H/check/check.py" $T/gen_audio.py; b=$?; } > $L/check.txt 2>&1; tail -4 $L/check.txt
mkdir -p machines; { echo "$CPU"; grep -E "SELFTEST|CHECK|FAIL" $L/check.txt; } > "machines/$TOKEN-$W.txt"
save "machine $W: selftest $a check $b"
[ "$a$b" = 00 ] || { echo "this machine does not reproduce the original audio: it records nothing"; exit 0; }
[ -f "$H/PROBE" ] && exit 0                             # 只试机器，不录音
claim() { # 打印领到的试卷 id；没有了就什么也不打印
  for i in $(seq 1 60); do sync || { sleep 5; continue; }
    local id=""; for x in $(cat "$H/ids.txt"); do [ -f "done/$x" ] && continue; grep -qs "^$TOKEN " "claim/$x" && continue; id=$x; break; done
    [ -z "$id" ] && return 0
    mkdir -p claim; echo "$TOKEN worker $W $(date -u +%T)" > "claim/$id"; git add -A; git commit -q -m "claim $id (worker $W)"
    git push -q origin HEAD:claude/audio-out 2>/dev/null && { echo "$id"; return 0; }; sleep $((RANDOM % 4 + 1)); done; }
lane() { while [ $(( $(date +%s) - T0 )) -lt 15600 ]; do
    id=$( (flock 9; cd "$O"; claim) 9>/tmp/out.lock ); [ -z "$id" ] && break
    s=$(date +%s); r=ok
    (cd "$HOME/site" && "$PY" $T/gen_audio.py "$id" --changed) > "$L/$id.gen.log" 2>&1 || r="GEN FAIL"
    [ "$r" = ok ] && { (cd "$HOME/site" && "$PY" $T/verify.py "$id" --changed) > "$L/$id.ver.log" 2>&1 || r="VERIFY FAIL"; }
    [ "$r" = ok ] && { (cd "$HOME/site" && "$PY" "$H/second.py" "$id" "$L/$id.gen.log" "$L/$id.second.json") > "$L/$id.second.log" 2>&1 || r="SECOND FAIL"; }
    ( flock 9; cd "$O"; sync; mkdir -p log fail done second tools/tts/records audio/w "audio/s/$id"; cp $L/$id.*.log log/
      if [ "$r" = ok ]; then
        grep -E '^W ' "$L/$id.gen.log" | awk '{print $2}' | while read -r k; do cp "$HOME/site/audio/w/$k.mp3" audio/w/; done
        grep -E '^S ' "$L/$id.gen.log" | awk '{print $2}' | while read -r k; do cp "$HOME/site/audio/s/$id/$k.mp3" "audio/s/$id/"; done
        cp $T/records/$id.items.json $T/records/$id.verify.json tools/tts/records/; cp "$L/$id.second.json" "second/$id.json"
        echo "$TOKEN worker $W $(( $(date +%s) - s ))s new=$(grep -cE '^[WS] ' "$L/$id.gen.log") | $CPU" > "done/$id"
      else echo "$r"; echo "$TOKEN $r" > "fail/$id"; fi
      save "$id: $r (worker $W)" || echo "SAVE FAILED $id" ) 9>/tmp/out.lock
    echo "$(date -u +%T) $id $r $(( $(date +%s) - s ))s"
  done; }
lane & lane & wait
