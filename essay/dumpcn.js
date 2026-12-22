const fs=require('fs'),vm=require('vm');const w={JINAN_PAPERS:[]};w.window=w;w.document={};w.localStorage={getItem(){},setItem(){}};vm.createContext(w);
for(const d of ['papers','analysis'])for(const f of fs.readdirSync(d))if(/\.js$/.test(f))try{vm.runInContext(fs.readFileSync(d+'/'+f,'utf8'),w)}catch(e){}
vm.runInContext(fs.readFileSync('paper-core.js','utf8'),w);const o=[];let i=0;
for(const p of w.JINAN_PAPERS){if(p.subject!=='语文')continue;w.QCCore.normalizePaper(p);for(const s of p.sections)if(s.modelEssay){i++;o.push(`\n######## ${i} ${p.id} | ${s.title}\n【题】${String(s.passage||s.prompt||'').replace(/\n+/g,' ').slice(0,900)}\n【范文】${s.modelEssay}\n【另有】handout ${s.handout?Object.keys(s.handout).join():'无'} guide ${s.writingGuide?Object.keys(s.writingGuide).join():'无'} essay ${s.essay?Object.keys(s.essay).join():'无'}`)}}
fs.writeFileSync(__dirname+'/cn.txt',o.join('\n'));console.log(i,o.join('').length);
