cd /tmp/claude-0/s/505180673132/scratchpad/gh/out; git fetch -q origin claude/audio-out; R=${1:-51063049566}
for f in $(git ls-tree --name-only FETCH_HEAD machines/ | grep $R); do echo "$(basename $f .txt | cut -d- -f2-): $(git show FETCH_HEAD:$f | tr '\n' ' ' | sed 's/Processor//;s/— this.*//' | cut -c1-170)"; done
echo "claimed $(git ls-tree --name-only FETCH_HEAD claim/ | wc -l) done $(git ls-tree --name-only FETCH_HEAD done/ | wc -l) of 192 fail $(git ls-tree --name-only FETCH_HEAD fail/ | wc -l)"; date -u +%T
