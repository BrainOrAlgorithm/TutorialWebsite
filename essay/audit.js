const fs=require('fs'),vm=require('vm'),path=require('path');const D='/home/user/tw-site/papers/';const only=process.argv.slice(2);
const c=s=>s.trim().split(/\s+/).filter(x=>/[A-Za-z0-9]/.test(x)).length;const norm=s=>String(s).replace(/\*\*/g,'').replace(/\s+/g,' ').trim();
let n=0,bad=0;
for(const f of fs.readdirSync(D).filter(f=>/\.js$/.test(f))){const w={};w.window=w;try{vm.runInNewContext(fs.readFileSync(D+f,'utf8'),w)}catch(e){continue}
for(const P of w.JINAN_PAPERS||[]){if(only.length&&!only.includes(P.id))continue;if(P.subject&&/语文|chinese/i.test(P.subject))continue;for(const s of P.sections||[]){const g=s.writingGuide;if(!s.modelEssay||/[\u4e00-\u9fa5]{20}/.test(s.modelEssay))continue;n++;const e=[];const M=norm(s.modelEssay);
if(!g){console.log(P.id,s.id,'没有指导');bad++;continue}
const T=s.translation||[];if(!T.length)e.push('没有译文');
const tx=norm(T.map(t=>t.en).join(' '));if(tx!==M)e.push('译文英文与范文不同');
if(T.some(t=>!t.zh))e.push('译文缺中文');
const pts=g.task&&g.task.points||[];if(!pts.length||pts.some(p=>typeof p==='string'||!p.quote))e.push('要点无引文');
if((g.steps||[]).length<4)e.push('步骤'+(g.steps||[]).length);if((g.outline||[]).some(o=>!o.purpose)||!(g.outline||[]).length)e.push('提纲缺目的');
if((g.keyVocab||[]).length<8)e.push('词汇'+(g.keyVocab||[]).length);if((g.keySentences||[]).length<3)e.push('句型'+(g.keySentences||[]).length);if((g.fullMarks||[]).length<3)e.push('满分理由'+(g.fullMarks||[]).length);if((g.pitfalls||[]).length<3)e.push('失分点'+(g.pitfalls||[]).length);
const has=(q,k)=>[].concat(q||[]).forEach(x=>{for(const y of norm(x).split(/\s*(?:…|\.\.\.)\s*/))if(y&&!M.includes(y))e.push(k+'不在范文：'+y.slice(0,60))});
pts.forEach(p=>p.quote&&has(p.quote,'要点'));(g.steps||[]).forEach(p=>has(p.write,'步骤'));(g.keyVocab||[]).forEach(v=>v.inEssay&&has(v.inEssay,'词汇'));(g.keySentences||[]).forEach(v=>has(v.en,'句型'));
if((g.keyVocab||[]).some(v=>!v.inEssay))e.push('词汇缺例');
const q=(s.questions||[])[0];if(q&&q.answer&&/[A-Za-z]{3}/.test(q.answer)&&norm(q.answer)!==M&&!norm(q.answer).includes(M)&&!M.includes(norm(q.answer)))e.push('题目答案与范文不同');
if(e.length){bad++;console.log(P.id,s.id,e.join(' | '))}}}}
console.log('共',n,'有问题',bad)
