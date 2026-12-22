const {load}=require('./lib.js');const X=load('jn-9-eng-a-jiaxuan-mid-2026');
for(const s of X.P.sections)if(/75|dialogue/.test(s.id)){console.log('##',s.id);(s.translation||[]).forEach((t,i)=>console.log(i+1,t.en,'\n   ',t.zh));for(const q of s.questions)console.log(q.num||q.id,q.answer)}
for(const n of [41,42,43,44,45,46,47,48,49,50])console.log(n,JSON.stringify((X.A[n]||{}).m));
