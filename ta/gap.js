// 查缺：译文、题目选项译文、词性、作文指导
const fs=require('fs');const {R,load}=require('./lib.js');const vm=require('vm');const ids=[];for(const f of fs.readdirSync(R+'papers')){if(!/\.js$/.test(f))continue;const t=fs.readFileSync(R+'papers/'+f,'utf8');if(!/"?translation"?\s*:/.test(t))continue;const w={};w.window=w;try{vm.runInNewContext(t,w);}catch(e){continue;}for(const p of w.JINAN_PAPERS||[])if(/英语/.test(p.subject||p.title||''))ids.push(p.id);}
const en=(s)=>/[A-Za-z]{2,}/.test(String(s||'').replace(/<[^>]+>|https?:\S+/g,''));let tp=0;
for(const id of ids){let X;try{X=load(id)}catch(e){console.log('ERR',id,e.message);continue}const P=X.P,o={句:[],题:[],项:[],词性:0,库:[],作文:0,rows:0};
  for(const s of P.sections){(s.translation||[]).forEach((t,i)=>{o.rows++;if(!/[\u4e00-\u9fff]/.test(t.zh||'')&&en(t.en))o.句.push(s.id+'/'+(i+1)+' '+t.en.slice(0,30)+'→'+(t.zh||''));(t.words||[]).forEach((x)=>{if(!x.pos)o.词性++;});});
    if(/听/.test(s.title||'')||s.type==='listening')continue;if(s.type==='writing'){if(!s.writingGuide)o.作文++;continue;}
    const bank=s.optionBank&&s.optionBank.length;if(bank&&!(s.sharedOptions||[]).some((x)=>x.zh)&&s.optionBank.some((x)=>en(x.text||x)))o.库.push(s.id);
    for(const q of s.questions||[]){const n=q.num||q.id;if(en(q.stem)&&!q.stemZh&&!/^\s*(第\s*)?\d+\s*空?[：:.]?\s*$/.test(q.stem))o.题.push(n);if(!bank)for(const x of q.options||[]){const k=typeof x==='object'?x.key:String(x).trim()[0],t=typeof x==='object'?x.text:String(x).slice(1);if(en(t)&&!(q.optionsZh||{})[k])o.项.push(n+k);}}}
  if(!o.rows)continue;tp+=o.词性;const m=[];if(o.句.length)m.push('句 '+o.句.join('；'));if(o.题.length)m.push('题 '+o.题.length+'：'+o.题.join(','));if(o.项.length)m.push('项 '+o.项.length+'：'+o.项.slice(0,12).join(','));if(o.词性)m.push('缺词性 '+o.词性);if(o.库.length)m.push('选项库 '+o.库);if(o.作文)m.push('缺作文指导');if(m.length)console.log(id,'｜',m.join('｜'));}
console.log('共',ids.length,'缺词性',tp);
