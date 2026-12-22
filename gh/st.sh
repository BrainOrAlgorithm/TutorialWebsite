#!/bin/bash
# state of the recording run
R=repos/BrainOrAlgorithm/TutorialWebsite; ID=${1:-51063049566}
gh api "$R/actions/runs/$ID" --jq '[.status,.conclusion,.updated_at]|@tsv'
gh api "$R/actions/runs/$ID/jobs?per_page=100" --jq '.jobs[]|[.name,.status,.conclusion,([.steps[]?|select(.status=="in_progress")|.name]|first)]|@tsv' | awk -F'\t' '{split($1,a," ");k=a[1]" "$2" "$3" "$4;n[k]++}END{for(k in n)print n[k],k}' | sort -k2
D=/tmp/claude-0/s/505180673132/scratchpad/gh/out; [ -d $D ] || git clone -q --filter=blob:none --no-checkout -b claude/audio-out https://github.com/BrainOrAlgorithm/TutorialWebsite.git $D
cd $D; git fetch -q origin claude/audio-out; for d in claim done fail machines; do echo "$d $(git ls-tree --name-only FETCH_HEAD $d/ 2>/dev/null | wc -l)"; done; git log -5 --format='%h %cd %s' --date=format:%T FETCH_HEAD; date -u +%T
