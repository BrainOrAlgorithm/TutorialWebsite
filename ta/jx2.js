const {load}=require('./lib.js');const X=load('jn-9-eng-a-jiaxuan-mid-2026');
for(const n of [41,42,43,44,45,46,47,48,49,50]){const a={...X.A[n]};delete a.m;console.log(n,JSON.stringify(a))}
const s=require('fs').readFileSync(X.D,'utf8');const i=s.indexOf('41: {');console.log(s.slice(i,i+700));
