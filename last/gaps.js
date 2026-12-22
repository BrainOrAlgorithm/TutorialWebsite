const fs=require('fs'),vm=require('vm');const w={JINAN_PAPERS:[]};w.window=w;w.document={};w.localStorage={getItem(){},setItem(){}};vm.createContext(w);
for(const f of fs.readdirSync('papers'))if(/\.js$/.test(f)){try{vm.runInContext(fs.readFileSync('papers/'+f,'utf8'),w)}catch(e){console.log('坏',f,e.message)}}
for(const f of fs.readdirSync('data/en'))vm.runInContext(fs.readFileSync('data/en/'+f,'utf8'),w);for(const f of fs.readdirSync('analysis'))if(/\.js$/.test(f))try{vm.runInContext(fs.readFileSync('analysis/'+f,'utf8'),w)}catch(e){}
vm.runInContext(fs.readFileSync('paper-core.js','utf8'),w);let n=0;const L=[];
for(const p of w.JINAN_PAPERS){if(p.subject!=='英语')continue;w.QCCore.normalizePaper(p);const E=w.QC_EN[p.id]||{};for(const s of p.sections){if(/听力|listen/i.test(s.title+s.id))continue;const wr=s.type==='writing'||/作文|书面表达/.test(s.title||'');if(wr){if(!s.writingGuide&&!(s.questions||[]).some(q=>q.writingGuide))L.push([p.id,s.id,'缺作文指导',(s.modelEssay||'').length,String(s.passage||'').slice(0,60)].join(' | '));continue}
for(const q of s.questions||[]){if(q.num==null)continue;if(!q.solution&&!E[q.num]&&!(q.sit))L.push([p.id,s.id,q.num,s.type,'缺精讲',String(q.stem||q.text||'').slice(0,50),'=>'+String(q.answer).slice(0,40),(q.analysis||'').length].join(' | '))}}}
console.log(L.length);console.log(L.join('\n'));
