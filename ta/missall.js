const L=require('./lib.js');const fs=require('fs');const vm=require('vm');
const R='/home/user/tw-site/papers/';let n=0;
for(const f of fs.readdirSync(R).filter(f=>f.endsWith('.js'))){const w={JINAN_PAPERS:[],EXAM_PAPERS:[]};try{vm.runInNewContext(fs.readFileSync(R+f,'utf8'),{window:w})}catch(e){continue}
for(const P of [...w.JINAN_PAPERS,...w.EXAM_PAPERS]){if(!/英语|english/i.test(P.subject||''))continue;const m=L.missing({P});if(m.length){n+=m.length;console.log(P.id,m.length,m.slice(0,30).map(x=>x.k+' '+String(x.en).slice(0,60)).join(' | '))}}}
console.log('共',n);
