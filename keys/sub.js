// find lost subscripts / superscripts in stems and options
const fs=require('fs'),vm=require('vm');const w={};const ctx=vm.createContext({window:w,console});
const R=[/(?<![A-Za-z\\{_])[xyk][A-Z](?![A-Za-z])/g,/(?<![A-Za-z\\{_^])[xyabcmnkFPUIRWQSVGtρvlLhABCDMNPQO][0-9](?![0-9A-Za-z.])/g,/[a-z)][²³]?\^[0-9]/g];
let tot=0;for(const f of fs.readdirSync('papers')){if(!/math|phy|shuxue|wuli|che/.test(f)&&!/数学|物理|化学/.test(fs.readFileSync('papers/'+f,'utf8').slice(0,1500)))continue;w.JINAN_PAPERS=[];w.EXAM_PAPERS=[];try{vm.runInContext(fs.readFileSync('papers/'+f,'utf8'),ctx)}catch(e){continue}
for(const P of [].concat(w.JINAN_PAPERS,w.EXAM_PAPERS))for(const s of P.sections||[])for(const q of s.questions||[]){const T=[q.stem,...Object.values(q.options||{}).map(o=>typeof o==='string'?o:o&&o.text||'')].join(' ¦ ');const bare=T.replace(/\$[^$]*\$/g,' ').replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<[^>]*>/g,' ');const hits=[];for(const r of R){let m;r.lastIndex=0;while((m=r.exec(bare)))hits.push(bare.slice(Math.max(0,m.index-8),m.index+10).replace(/\n/g,' '))}if(hits.length){tot++;console.log(P.id,q.num||q.id,hits.length,'｜',hits.slice(0,3).join(' ‖ '))}}}
console.log('共',tot);
