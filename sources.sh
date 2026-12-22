#!/bin/bash
# 按 sources.env 里写死的提交号取出录音脚本、已有音频（claude/english-analysis）和试卷（claude/site-polish）。
set -euo pipefail
H=$(cd "$(dirname "$0")" && pwd); . "$H/sources.env"; U=https://github.com/${GITHUB_REPOSITORY}
get() { # dir sha paths...
  local d=$1 s=$2; shift 2; git init -q "$d"; cd "$d"; git remote add origin "$U"; git config extensions.partialClone origin
  git sparse-checkout set --no-cone "$@"
  for i in 1 2 3 4 5 6; do git fetch -q --depth 1 --filter=blob:none origin "$s" && git checkout -q FETCH_HEAD && return 0; sleep $((i * 15)); done; return 1; }
get "$HOME/site" "$AUDIO_SHA" /tools/tts/ /audio/
get "$HOME/papers" "$PAPERS_SHA" /papers/ /data/en/
# 时间戳：旧录音早于上一次校对，这样“只听新录的”才判断得对
cd "$HOME/site"; find audio -name '*.mp3' -print0 | xargs -0 touch -d 2020-01-01; find tools/tts/records -name '*.json' -print0 | xargs -0 touch -d 2021-01-01
echo "clips: $(find audio -name '*.mp3' | wc -l), papers: $(ls "$HOME/papers/papers" | wc -l)"
