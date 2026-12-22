cd /tmp/claude-0/s/505180673132/scratchpad/site
for i in $(seq 0 23); do nice -n 5 timeout 400 node docall.js $i 24 > dall_$i.txt 2>&1; done
cat dall_*.txt | grep -c "^done"; cat dall_*.txt | grep -v "^done"
