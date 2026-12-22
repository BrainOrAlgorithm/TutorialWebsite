#!/bin/bash
# one short hourly report of the recording on GitHub
cd "$(dirname "$0")"; R=repos/BrainOrAlgorithm/TutorialWebsite
[ -d out ] || git clone -q --filter=blob:none --no-checkout -b claude/audio-out https://github.com/BrainOrAlgorithm/TutorialWebsite.git out
gh api "$R/actions/runs?branch=claude/audio-run&per_page=1" --jq '.workflow_runs[]|"run \(.id) \(.status) \(.conclusion // "") started \(.created_at)"'
python3 rep.py left | cut -c1-260 | awk '/^[ws] /{n++; if(n>40) next}{print}END{if(n>40) print "... and " n-40 " more not passed"}'
cd out; T=$(git ls-tree --name-only FETCH_HEAD done/ | wc -l); echo "DONE $T of 192, claimed $(git ls-tree --name-only FETCH_HEAD claim/ | wc -l), good machines $(git grep -l 'SELFTEST PASSED' FETCH_HEAD -- machines/ 2>/dev/null | wc -l), now $(date -u +%T)"
for f in $(git ls-tree --name-only FETCH_HEAD fail/ missing/); do echo "PROBLEM $f: $(git show FETCH_HEAD:$f | head -3)"; done
git log -400 --format='%ct %s' FETCH_HEAD | grep -E ': ok \(worker' | awk 'NR==1{b=$1}{a=$1;n++}END{if(n>1&&b>a) printf "speed %.0f units/hour over the last %d units\n",(n-1)*3600/(b-a),n}'
