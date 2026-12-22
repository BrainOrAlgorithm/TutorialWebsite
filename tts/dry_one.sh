#!/bin/bash
# dry-run one paper: list clips whose text/phonemes change under the current rules
cd /home/user/tutorialwebsite
PIN_LOG=1 HF_HUB_OFFLINE=1 tools/tts/.venv/bin/python tools/tts/gen_audio.py "$1" --dry > /tmp/claude-0/s/505180673132/scratchpad/tts/dry/$1.out 2> /tmp/claude-0/s/505180673132/scratchpad/tts/dry/$1.err
