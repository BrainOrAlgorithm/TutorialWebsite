global.window={};const fs=require('fs');eval(fs.readFileSync('/home/user/tw-site/papers/jn-9-zhongkao-cn-2026.js','utf8'));
const s=JSON.stringify(window,(k,v)=>k==='answer'||k==='analysis'||k==='explanation'||k==='solution'?undefined:v,1);
fs.writeFileSync('/tmp/claude-0/s/505180673132/scratchpad/roll/cn26_noans.txt',s);
fs.writeFileSync('/tmp/claude-0/s/505180673132/scratchpad/roll/cn26_all.txt',JSON.stringify(window,null,1));
console.log(s.length);
