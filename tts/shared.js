// for every word entry of every English paper: new key, old slug
const fs=require('fs'),cp=require('child_process');const R='/home/user/tutorialwebsite';
const ids=fs.readdirSync(R+'/tools/tts/records').filter(f=>f.endsWith('.items.json')).map(f=>f.slice(0,-11)).concat('jn-9-zhongkao-2026');
const o=[];for(const id of ids){const d=JSON.parse(cp.execFileSync('node',[R+'/tools/tts/extract.js',id],{maxBuffer:1e9}));for(const w of d.words)o.push([id,w.w,w.pos||''])}
fs.writeFileSync('/tmp/claude-0/s/505180673132/scratchpad/tts/entries.json',JSON.stringify(o));console.log(ids.length,o.length)
