// 各大题的格式范例：每种大题取一份，第一题、前两句译文给全文，其余省略
const fs=require('fs'),vm=require('vm');const get=f=>{const w={JINAN_PAPERS:[]};w.window=w;vm.runInNewContext(fs.readFileSync('/home/user/tw-site/papers/'+f,'utf8'),w);return w.JINAN_PAPERS[0]};
const A=get('jn-7-eng-b-lixia-fin-2026.js'),B=get('jn-7-yuying-zuoye3-2026.js');
console.log('// 卷头',JSON.stringify(Object.fromEntries(Object.entries(A).filter(([k])=>k!=='sections')),null,1));
const one=(P,id)=>{const s=P.sections.find(x=>x.id===id);const c=JSON.parse(JSON.stringify(s));if(c.questions)c.questions=c.questions.slice(0,1);if(c.translation)c.translation=c.translation.slice(0,4);console.log('\n// ==== '+P.id+' '+id+'（共 '+(s.questions||[]).length+' 题'+(s.translation?'，译文 '+s.translation.length+' 句':'')+'）\n'+JSON.stringify(c,null,1))};
console.log(A.sections.map(s=>s.id+':'+s.type).join(' '));for(const s of A.sections)if(!/read-[bcd]/.test(s.id))one(A,s.id);one(B,'sec-dialogue');
