#!/bin/bash
# 按 sources.env 里写死的提交号取出：~/site 录音程序，~/old 旧版录音程序（只用来证明这台机器能录出和原版一样的声音），~/papers 试卷
set -euo pipefail
H=$(cd "$(dirname "$0")" && pwd); . "$H/sources.env"; U=https://github.com/${GITHUB_REPOSITORY}
get() { # dir sha paths...
  local d=$1 s=$2; shift 2; git init -q "$d"; cd "$d"; git remote add origin "$U"; git config extensions.partialClone origin
  git sparse-checkout set --no-cone "$@"
  for i in 1 2 3 4 5 6; do git fetch -q --depth 1 --filter=blob:none origin "$s" && git checkout -q FETCH_HEAD && return 0; sleep $((i * 15)); done; return 1; }
get "$HOME/site" "$TTS_SHA" /tools/tts/
get "$HOME/old" "$OLD_SHA" /tools/tts/*.py /tools/tts/*.js /tools/tts/selftest/
get "$HOME/papers" "$PAPERS_SHA" /papers/ /data/en/
