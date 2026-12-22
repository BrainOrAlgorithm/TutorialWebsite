const fs=require('fs');const {load}=require('./lib.js');
const J=[['jn-8-lixia-mid-2026','77',/bottle of flowers/]];
for(const [id,n,re] of J){const X=load(id);for(const s of X.P.sections)for(const q of s.questions||[]){if(String(q.num||q.id)!==n||!Array.isArray(q.accept))continue;const a=q.accept.length;q.accept=q.accept.filter(x=>!re.test(x));console.log(id,n,'删',a-q.accept.length,JSON.stringify(q.sit&&q.sit.also||'').match(re)?'also 有':'')}
const at=X.src.search(/window\.(?:JINAN|EXAM)_PAPERS\.push\(/);fs.writeFileSync(X.f,X.src.slice(0,at)+'window.JINAN_PAPERS.push('+JSON.stringify(X.P,null,2)+');\n')}
