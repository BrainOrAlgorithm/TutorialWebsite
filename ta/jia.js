const fs=require('fs'),vm=require('vm');
for(const f of fs.readdirSync('papers')){const t=fs.readFileSync('papers/'+f,'utf8');if(!/假命题/.test(t))continue;const w={JINAN_PAPERS:[]};w.window=w;vm.runInNewContext(t,w);
for(const P of w.JINAN_PAPERS)for(const s of P.sections)for(const q of s.questions||[]){if(!/假命题/.test(q.stem||''))continue;const x=q.solution;console.log(P.id,q.num,String(q.stem).slice(0,60),'ans',q.answer,x&&x.options?x.options.map(o=>o.key+(o.correct?'✓':'✗')).join(''):'-');if(P.id==='jn-8-math-a-huaiyin-fin-2026')x.options.forEach(o=>console.log('   ',o.key,o.reason));}}
