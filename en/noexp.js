const fs=require('fs'),vm=require('vm');const T='/home/user/tw-site/';const E={window:{}};
for(const f of fs.readdirSync(T+'data/en'))vm.runInNewContext(fs.readFileSync(T+'data/en/'+f,'utf8'),E);
const EN=E.window.QC_EN||{};let tot=0;
for(const f of fs.readdirSync(T+'papers').filter(f=>f.endsWith('.js'))){const w={JINAN_PAPERS:[],EXAM_PAPERS:[]};try{vm.runInNewContext(fs.readFileSync(T+'papers/'+f,'utf8'),{window:w})}catch(e){continue}
for(const P of w.JINAN_PAPERS){if(!/英语/.test(P.subject||''))continue;const en=EN[P.id];const Q=en&&(en.q||en.questions||en);
for(const s of P.sections){if(/听力/.test(s.title||'')&&!/对话/.test(s.title||'')||s.writingGuide||s.modelEssay||s.type==='writing')continue;const miss=(s.questions||[]).filter(q=>{const n=String(q.num||q.id);return !(Q&&Q[n])&&!q.sit&&!q.solution});
if(miss.length&&(en||process.argv[2]==='all')){tot+=miss.length;console.log(P.id,'|',s.id,'|',s.title.slice(0,40),'|',miss.map(q=>q.num||q.id).join(','),'|',String(miss[0].stem||'').replace(/\n/g,' ⏎ ').slice(0,90),'→',String(miss[0].answer).slice(0,50))}}}}
console.log('共',tot);
