#!/bin/bash
# Usage: deploy_audio.sh "<msg>"  — commit audio for every paper whose verify finished (and the word clips verified so far),
# rebuild audio/manifest.js from exactly those files, bump its cache-buster, push branch + main + gh-pages.
set -e
T=/tmp/claude-0/s/505180673132/scratchpad/tts
REPO=/home/user/tutorialwebsite; GH=/home/user/tw-ghpages
MSG="$1"
cd $REPO
python3 - <<'PY'
import os, json
T="/tmp/claude-0/s/505180673132/scratchpad/tts"; R="/home/user/tutorialwebsite"
ok=[f[:-12] for f in os.listdir(T+"/out") if f.endswith(".verify.json")]
words=sorted({l.strip() for l in open(T+"/out/verified_words.txt") if l.strip() and os.path.exists(R+"/"+l.strip())})
s={}
for pid in sorted(ok):
    d=R+"/audio/s/"+pid
    if os.path.isdir(d):
        ks=sorted(f[:-4] for f in os.listdir(d) if f.endswith(".mp3"))
        if ks: s[pid]=" ".join(ks)
w=" ".join(os.path.basename(p)[:-4] for p in words)
js="// 本站自制发音清单（由生成脚本自动写入，勿手改）\nwindow.QC_AUDIO = "+json.dumps({"w":w,"s":s},ensure_ascii=False,separators=(",",":"))+";\n"
open(R+"/audio/manifest.js","w").write(js)
open(T+"/_commit_list.txt","w").write("\n".join(["audio/manifest.js"]+words+["audio/s/"+p for p in s])+"\n")
print("manifest:",len(words),"words,",sum(len(v.split()) for v in s.values()),"sentences in",len(s),"papers")
PY
cur=$(grep -o 'audio/manifest.js?v=[0-9]*' index.html | sed 's/.*v=//'); sed -i "s#audio/manifest.js?v=$cur\"#audio/manifest.js?v=$((cur+1))\"#" index.html
xargs -a $T/_commit_list.txt git add -- index.html
git commit -q -m "$MSG

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_018Kg61yhUeCwJNDu8kJiFro"
TRAILER="Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_018Kg61yhUeCwJNDu8kJiFro"
push_retry() {
  local i out
  for i in 1 2 3 4; do
    if out=$(git push origin "$1" 2>&1); then return 0; fi
    if echo "$out" | grep -qiE "rejected|non-fast-forward|fetch first"; then echo "$out" | grep -v '^remote:' >&2; return 1; fi
    sleep $((i*5))
  done
  echo "$out" >&2; return 1
}
for attempt in 1 2 3; do
  git fetch -q origin main
  if ! git merge-base --is-ancestor FETCH_HEAD HEAD; then
    echo "origin/main has new commits; merging them first" >&2
    git merge -q --no-ff FETCH_HEAD -m "Merge origin/main into claude/english-analysis

$TRAILER" || { echo "MERGE CONFLICT — resolve by hand" >&2; exit 1; }
  fi
  if push_retry claude/english-analysis && push_retry HEAD:main; then break; fi
  [ $attempt = 3 ] && { echo "PUSH TO MAIN FAILED" >&2; exit 1; }
done
H=$(git rev-parse --short HEAD)
cd $GH
for attempt in 1 2 3; do
  git fetch -q origin gh-pages
  git reset -q --hard FETCH_HEAD
  git checkout $H -- index.html audio
  git add -A audio index.html
  git commit -q -m "deploy: $MSG (from main $H)

$TRAILER" || true
  if push_retry HEAD:gh-pages; then break; fi
  [ $attempt = 3 ] && { echo "PUSH TO GH-PAGES FAILED" >&2; exit 1; }
done
R=$(git ls-remote origin gh-pages | cut -c1-7); L=$(git rev-parse --short=7 HEAD)
[ "$R" = "$L" ] && echo "OK deployed: main $H, gh-pages $L" || { echo "MISMATCH gh-pages remote=$R local=$L" >&2; exit 1; }
