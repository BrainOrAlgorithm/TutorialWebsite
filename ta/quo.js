const fs=require('fs');const {load}=require('./lib.js');const X=load('jn-8-eng-b-zhangqiu-mid-2026');const T=X.P.sections.find(s=>s.id==='sec-cloze').translation;
const f=(i,a,b)=>{if(!T[i-1].en.endsWith(a))throw i;T[i-1].en=T[i-1].en.slice(0,-a.length)+b};f(13,'it?"','it?');f(14,'going.','going."');f(15,'us."','us.');
const at=X.src.search(/window\.(?:JINAN|EXAM)_PAPERS\.push\(/);fs.writeFileSync(X.f,X.src.slice(0,at)+'window.JINAN_PAPERS.push('+JSON.stringify(X.P,null,2)+');\n');console.log('ok');
