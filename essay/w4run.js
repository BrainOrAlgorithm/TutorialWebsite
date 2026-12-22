const fs=require('fs'),vm=require('vm');const W=require('./w4.js'),R='/home/user/tw-site/papers/';let bad=[];const c=s=>s.trim().split(/\s+/).filter(x=>/[A-Za-z0-9]/.test(x)).length;
for(const id in W){const o=W[id],T=o.T,t=i=>T[i][1],g=o.g(t);const f=R+id+'.js',src=fs.readFileSync(f,'utf8');const w={JINAN_PAPERS:[]};w.window=w;vm.runInNewContext(src,w);const P=w.JINAN_PAPERS[0];const i=src.indexOf('window.JINAN_PAPERS.push(');const head=src.slice(0,i);const same=(head+'window.JINAN_PAPERS.push('+JSON.stringify(P,null,2)+');').trim()===src.trim();
const s=P.sections.find(s=>s.id===o.sec);const nos=[...new Set(T.map(x=>x[0]))];const ps=nos.map(p=>T.filter(x=>x[0]===p).map(x=>x[1]));
s.modelEssay=ps.map((p,k)=>o.heading&&k===0?'**'+p[0]+'**':p[0]==='Yours,'?p.join('\n'):p.join(' ')).join('\n\n');
const cnt=T.slice(o.from).reduce((a,x)=>a+c(x[1]),0);const has=x=>[].concat(x).forEach(y=>{if(!s.modelEssay.includes(y))bad.push(id+' 范文里没有：'+y)});
g.task.points.forEach(p=>has(p.quote));g.steps.forEach(p=>p.write&&has(p.write));g.keyVocab.forEach(v=>{has(v.inEssay);if(!T.some(x=>x[1].includes(v.inEssay)&&x[2].includes(v.inEssayZh)))bad.push(id+' 译文里没有：'+v.inEssayZh)});g.keySentences.forEach(v=>{has(v.en);const z=T.find(x=>x[1]===v.en)[2];const {en,pattern,note}=v;Object.keys(v).forEach(k=>delete v[k]);Object.assign(v,{en,zh:z,pattern,note})});
if(cnt<o.limit[0]||cnt>o.limit[1]||!g.wordCount.includes(' '+cnt+' '))bad.push(id+' 词数 '+cnt);
s.translation=T.map(x=>({para:x[0],...(o.heading&&x[0]===0?{heading:true}:{}),en:x[1],zh:x[2],words:x[3]?x[3].split(';').map(y=>{const a=y.split('|');if(a.length!==3)bad.push(y);return{w:a[0],pos:a[1],zh:a[2]}}):[],...(x[4]?{grammar:x[4].map(a=>{for(const y of a[1].split(/\s*…,?\s*/))if(y&&!x[1].includes(y))bad.push(id+' 语法引文：'+y);return{g:a[0],part:a[1],note:a[2]}})}:{})}));
s.writingGuide=g;(s.questions||[]).forEach(q=>{if(q.answer)q.answer=s.modelEssay});if(id==='jn-9-eng-b-jiyang-mock2-2026')delete s.handout;
console.log(id,'可还原',same,'词数',cnt,'各段',ps.map(p=>c(p.join(' '))),'句',ps.map(p=>p.length));
if(process.argv[2]==='write'&&!bad.length&&same)fs.writeFileSync(f,head+'window.JINAN_PAPERS.push('+JSON.stringify(P,null,2)+');\n')}
console.log(bad.length?'✗ '+bad.join('\n✗ '):'✓');
