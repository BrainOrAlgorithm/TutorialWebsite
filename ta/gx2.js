const {load,missing}=require('./lib.js');const X=load('jn-9-eng-b-gaoxin-ym1-2026');for(let n=66;n<=75;n++)console.log(n,X.A[n]&&X.A[n].z,'|',JSON.stringify(X.A[n].m.map(m=>[m[0],m[2],m[3],m[5],m[6]])).slice(0,260));console.log(missing(X).map(m=>m.k+' '+m.en).join('\n'));
const s=X.P.sections.find(s=>s.id==='sec-grammar-fill');console.log(JSON.stringify(s.questions[0]).slice(0,500));
const Y=load('jn-9-zhongkao-eng-2025');const t=Y.P.sections.find(s=>s.id==='sec-grammar-fill'||/填空/.test(s.title));console.log(t.id,JSON.stringify(t.passage).slice(0,300));console.log(JSON.stringify(t.translation[2].en),JSON.stringify(t.questions[0]).slice(0,300));console.log(missing(Y).length);
for(const i of ['jn-9-eng-a-lixia-fin-2026','jn-9-eng-b-licheng-ym1-2026'])console.log(i,missing(load(i)).map(m=>m.k+' '+m.en).join('\n   '));
console.log(missing(Y).map(m=>m.k+' '+m.en).join('\n   '));
