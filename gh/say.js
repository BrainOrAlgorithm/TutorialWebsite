// every speaker button on every English paper: does it have its own recording? say.js [k n]
const {chromium}=require('playwright'),fs=require('fs');
(async()=>{const [k,n]=[+process.argv[2]||0,+process.argv[3]||1];const ids=fs.readFileSync('/tmp/claude-0/s/505180673132/scratchpad/gh/run/all.txt','utf8').trim().split(/\s+/).filter((_,i)=>i%n===k);
const b=await chromium.launch();const p=await b.newPage();let W=0,S=0,miss=[];
await p.goto('http://127.0.0.1:8123/');
for(const id of ids){await p.goto('http://127.0.0.1:8123/?'+id+'#/p/'+id);await p.waitForTimeout(1500);
 const n=await p.evaluate(()=>document.querySelectorAll('[data-say-w],[data-say-s]').length);
 await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(b=>/展开全部解析/.test(b.textContent));b&&b.click()});await p.waitForTimeout(700);
 const r=await p.evaluate(()=>{const w=[...document.querySelectorAll('[data-say-w]')].map(b=>[b.dataset.sayW,b.dataset.sayPos]),s=[...document.querySelectorAll('[data-say-s]')].map(b=>[b.dataset.sayS,b.dataset.sayP]);return{w:w.length,s:s.length,m:[...w.filter(x=>!QCAudio.wordUrl(...x)).map(x=>['w',...x]),...s.filter(x=>!QCAudio.sentenceUrl(...x)).map(x=>['s',...x])]}});
 W+=r.w;S+=r.s;const u=[...new Set(r.m.map(x=>x.join(' | ')))];console.log(id,'before',n,'words',r.w,'sentences',r.s,'missing',u.length);u.slice(0,12).forEach(x=>console.log('   ',x))}
console.log('TOTAL',W,S);await b.close()})();
