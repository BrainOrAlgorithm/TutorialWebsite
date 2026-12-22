#!/bin/bash
# 批量生成 + 过关检查（README §8）。Usage: tools/tts/run_all.sh <ids-file>   (ids-file: one paper id per line)
# Skips papers whose listen result is newer than their generation record. Logs go to tools/tts/logs/.
set -u
HERE=$(cd "$(dirname "$0")" && pwd)
PY="$HERE/.venv/bin/python"
REC="$HERE/records"; LOG="$HERE/logs"; mkdir -p "$REC" "$LOG"
for id in $(grep -v '^\s*#' "$1"); do
  if [ -f "$REC/$id.listen.json" ] && [ "$REC/$id.listen.json" -nt "$REC/$id.items.json" ]; then continue; fi
  "$PY" "$HERE/gen_audio.py" "$id" > "$LOG/$id.gen.log" 2>&1 || { echo "$(date +%T) GEN FAIL $id (see $LOG/$id.gen.log)"; continue; }
  "$PY" "$HERE/listen.py" "$id" > "$LOG/$id.listen.log" 2>&1 || { echo "$(date +%T) LISTEN FAIL $id (see $LOG/$id.listen.log)"; continue; }
  echo "$(date +%T) $id: $(grep -c '^[WS] ' "$LOG/$id.gen.log") new clips, $(grep -c '^LEFT' "$LOG/$id.listen.log") to look at"
done
