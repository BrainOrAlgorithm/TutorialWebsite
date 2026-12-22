#!/bin/bash
# 装好和参考机完全一样的录音环境（版本全部锁定），放在 ~/tts-env，装好后由 actions/cache 缓存。
set -euo pipefail
H=$(cd "$(dirname "$0")" && pwd); E=$HOME/tts-env; export HF_HOME=$E/hf
retry() { for i in 1 2 3 4 5 6 7 8; do "$@" && return 0; echo "retry $i: $1"; sleep $((i * 20)); done; return 1; }
retry sudo apt-get update -q
retry sudo apt-get install -y -q --allow-downgrades ffmpeg=7:6.1.1-3ubuntu5 libopus0=1.4-1build1
bash "$H/sources.sh"                                   # ~/site：录音脚本、已有音频、试卷
[ -f "$E/ok" ] && { echo "environment from cache"; exit 0; }
mkdir -p "$E"
python3 -m pip install -q --user --break-system-packages uv==0.11.32
export PATH=$HOME/.local/bin:$PATH
uv venv --python 3.12 "$E/venv"
retry uv pip install --python "$E/venv/bin/python" --no-deps --index-strategy unsafe-best-match -r "$HOME/site/tools/tts/requirements.lock.txt"
cd "$HOME/site"
retry "$E/venv/bin/python" tools/tts/gen_audio.py tts-selftest --paper-file tools/tts/selftest/paper.js --audio-root /tmp/t0/audio --records-dir /tmp/t0/rec
retry "$E/venv/bin/python" -c "
from faster_whisper.utils import download_model
print(download_model('Systran/faster-whisper-small.en', revision='d1d751a5f8271d482d14ca55d9e2deeebbae577f'))
print(download_model('Systran/faster-whisper-medium.en', revision='a29b04bd15381511a9af671baec01072039215e3'))"
retry "$E/venv/bin/python" -c "
from huggingface_hub import snapshot_download
print(snapshot_download('facebook/wav2vec2-lv-60-espeak-cv-ft', revision='ae45363bf3413b374fecd9dc8bc1df0e24c3b7f4', allow_patterns=['config.json', 'vocab.json', 'pytorch_model.bin']))"
touch "$E/ok"; du -sh "$E"
