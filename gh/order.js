// 还要录的试卷，按要新录的字数从多到少排
const fs=require('fs'),cp=require('child_process');const T='/home/user/tutorialwebsite/tools/tts/';const S='/tmp/claude-0/s/505180673132/scratchpad/';
const done=new Set(fs.readFileSync(S+'tts/bg3/done.txt','utf8').split('\n'));const ids=fs.readFileSync(S+'tts/ids3.txt','utf8').split('\n').filter(Boolean).filter(x=>!done.has(x));
let R=[];for(const id of ids){let d;try{d=JSON.parse(cp.execFileSync('node',[T+'extract.js',id],{env:{...process.env,QC_ROOT:'/home/user/tw-site'},maxBuffer:1e8}))}catch(e){console.log('ERR',id,String(e).slice(0,100));continue}
let P=new Set();try{for(const i of JSON.parse(fs.readFileSync(T+'records/'+id+'.items.json')).items)P.add(i.kind+(i.en||i.w)+(i.kind=='w'?i.pos:''))}catch(e){}
const s=d.sentences.filter(x=>!P.has('s'+x.en)),w=d.words.filter(x=>!P.has('w'+x.w+x.pos));R.push([id,s.reduce((a,x)=>a+x.en.length,0)+w.length*25,s.length,w.length])}
R.sort((a,b)=>b[1]-a[1]);fs.writeFileSync(S+'gh/run/ids.txt',R.map(x=>x[0]).join('\n')+'\n');console.log(R.length,'套; 句',R.reduce((a,x)=>a+x[2],0),'词',R.reduce((a,x)=>a+x[3],0),R.slice(0,3),R.slice(-3));
const w={};w.window=w;require('vm').runInNewContext(fs.readFileSync('/home/user/tw-site/data/index.js','utf8'),w);const en=w.QC_INDEX.papers.filter(p=>p.subject==='英语').map(p=>p.id);fs.writeFileSync(S+'gh/run/all.txt',en.join('\n')+'\n');const all=new Set([...ids,...done]);console.log('英语',en.length,'不在补录清单里的',en.filter(x=>!all.has(x)))
