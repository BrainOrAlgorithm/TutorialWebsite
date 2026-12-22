#!/bin/bash
# Commit + push the audio made so far to the working branch (never to main/gh-pages: going live is done after review).
# New audio/records are listed in .git/info/exclude while the run is in progress, hence add -f.
cd /home/user/tutorialwebsite || exit 1
VW=tools/tts/records/verified_words.txt
git ls-files --error-unmatch $VW >/dev/null 2>&1 && git update-index --no-skip-worktree $VW
for ps in 'audio/w/*.mp3' 'audio/s/*/*.mp3' 'tools/tts/records/*.json' "$VW"; do git add -f -- "$ps" 2>/dev/null; done
if ! git diff --cached --quiet; then
  git commit -q -m "Audio (reproducible method, verified): $1

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_018Kg61yhUeCwJNDu8kJiFro" || exit 1
fi
git ls-files --error-unmatch $VW >/dev/null 2>&1 && git update-index --skip-worktree $VW
git fetch -q origin claude/english-analysis 2>/dev/null
[ "$(git rev-parse FETCH_HEAD 2>/dev/null)" = "$(git rev-parse HEAD)" ] && exit 0
for i in 1 2 3 4 5; do
  git push -q origin HEAD:claude/english-analysis 2>/dev/null && { echo "$(date +%F_%T) pushed $1 $(git rev-parse --short HEAD)"; exit 0; }
  sleep $((i*15))
done
echo "$(date +%F_%T) PUSH FAILED $1 (will be included in the next push)"
