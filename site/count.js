// 数一数写完的卷：英语看 data/en，数学看题里的精讲有没有读题标色，其他看 analysis
const fs=require('fs'),vm=require('vm');const R='/home/user/tw-site/';const L={},D={};let n=0;
const run=(process.argv[2]||'').split(',').filter(Boolean);
for(const f of fs.readdirSync(R+'papers')){if(!f.endsWith('.js'))continue;const w={JINAN_PAPERS:[],EXAM_PAPERS:[]};w.window=w;try{vm.runInNewContext(fs.readFileSync(R+'papers/'+f,'utf8'),w)}catch(e){console.log('bad',f);continue}
for(const P of [...w.JINAN_PAPERS,...w.EXAM_PAPERS]){n++;const g=P.id.match(/^jn-(\d+)/)?.[1]||'?';const qs=P.sections.flatMap(s=>s.questions||[]);let ok;
if(/英语/.test(P.subject))ok=fs.existsSync(R+'data/en/'+P.id+'.js');
else if(fs.existsSync(R+'analysis/'+P.id+'.js'))ok=true;
else ok=qs.length&&qs.filter(q=>q.solution).length===qs.length&&qs.some(q=>q.solution&&(q.solution.keys||[]).length);
if(run.includes(P.id))ok=false;
const k=g+P.subject;(ok?D:L)[k]=(ok?D:L)[k]||[];(ok?D:L)[k].push(P.id);}}
const c=o=>Object.values(o).reduce((a,b)=>a+b.length,0);console.log(n,'done',c(D),'left',c(L));for(const k in L)console.log(k,L[k].length,L[k].join(' '));
