const {execFileSync}=require('child_process'),fs=require('fs');const ids=fs.readFileSync(process.argv[2],'utf8').trim().split(/\s+/);const W=new Map();
for(const id of ids){const d=JSON.parse(execFileSync('node',['/home/user/tutorialwebsite/tools/tts/extract.js',id],{env:{...process.env,QC_ROOT:'/home/user/tw-site'},maxBuffer:1e8}));for(const w of d.words){const k=JSON.stringify([w.w,w.key,w.pos||'',w.zh||'']);W.set(k,(W.get(k)||new Set()).add(id))}}
fs.writeFileSync(process.argv[3],[...W].map(([k,s])=>k+'\t'+[...s].slice(0,3).join(',')).join('\n'));console.log(W.size)
