// 用法 node dump.js <文件> : 打印试卷的结构（题面、选项、答案、图）
const fs=require('fs');global.window=global;const f=process.argv[2];
const reg=[];global.QuanchengPapers={register:p=>reg.push(p)};global.registerPaper=p=>reg.push(p);
try{eval(fs.readFileSync(f,'utf8'))}catch(e){console.log('ERR',e.message)}
let p=reg[0];if(!p){for(const k of Object.keys(global)){const v=global[k];if(v&&typeof v==='object'&&(v.sections||Object.values(v).some(x=>x&&x.sections))){p=v.sections?v:Object.values(v).find(x=>x&&x.sections);}}}
if(!p){console.log('no paper');process.exit()}
console.log(p.id,p.title,Object.keys(p).join(','));
for(const s of p.sections){console.log('\n##',s.id,'|',s.title,'|',Object.keys(s).join(','));if(s.passage)console.log('PASSAGE:',String(s.passage).slice(0,+process.argv[3]||3000));for(const q of s.questions||[])console.log('-',q.num,'|',q.stem,'|',JSON.stringify(q.options||''),'|答',JSON.stringify(q.answer),'|图',JSON.stringify(q.image||q.images||q.figure||''),'|',Object.keys(q).join(','))}
