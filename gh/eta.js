// cost of each unit in the order the machines take them: sentences = letters, words = entries
const fs=require('fs'),cp=require('child_process');
const g=(...a)=>cp.execFileSync('git',['-C','out',...a]).toString();
const done={};for(const f of g('ls-tree','--name-only','FETCH_HEAD','done/').trim().split('\n').filter(Boolean)){const m=g('show','FETCH_HEAD:'+f).match(/ (\d+)s LISTEN .*?clips (\d+)/);done[f.slice(5)]=m?[+m[1],+m[2]]:[0,0];}
const o=fs.readFileSync('h/units/order.txt','utf8').trim().split('\n');let n=0,s=0,w=0,rest=[];
console.log('order: first',o.slice(0,2).join(' '),' at',o.findIndex(x=>/W-/.test(x)),'first word unit; last',o.slice(-1)[0]);
const len=u=>{const id=u.replace(/^.:/,'');if(/^W-/.test(id))return null;const d=JSON.parse(cp.execFileSync('node',['h/site/tools/tts/extract.js',id],{env:{...process.env,QC_ROOT:'h/papers'},maxBuffer:1e8}));return d.sentences.reduce((a,x)=>a+x.en.length,0)};
let dl=0,ds=0,rl=0,rn=0,wn=0;for(const u of o){const id=u.replace(/^.:/,''),l=len(u);if(l===null){wn++;if(done[id])console.log('word unit',id,done[id]);continue}if(done[id]){dl+=l;ds+=done[id][0]}else{rl+=l;rn++}}
console.log('sentence units done',Object.keys(done).length,'letters',dl,'seconds',ds,'per 1000 letters',(ds/dl*1000).toFixed(1));
console.log('sentence units left',rn,'letters',rl,'slot-hours',(rl*ds/dl/3600).toFixed(1),'word units',wn);
