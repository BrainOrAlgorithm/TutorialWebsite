#!/bin/bash
while pgrep -f "gen_audio.py|verify.py" >/dev/null; do sleep 10; done
exec ./run_all.sh
