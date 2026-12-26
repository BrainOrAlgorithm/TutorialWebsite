// 译文核对的公共部分：把一套英语卷里所有“英文—中文”列出来，每条有固定编号
const fs=require('fs'),vm=require('vm'),path=require('path');const R=path.join(__dirname,'..','..')+'/';
const file=(id)=>R+'papers/'+(fs.existsSync(R+'papers/'+id+'.js')?id:id.replace(/^(jn-\d+)-en-/,'$1-'))+'.js';
exports.R=R;exports.file=file;
exports.load=(id)=>{const f=file(id),src=fs.readFileSync(f,'utf8'),w={};w.window=w;vm.runInNewContext(src,w);const P=(w.JINAN_PAPERS||w.EXAM_PAPERS).find((p)=>p.id===id);let A=null;const D=R+'data/en/'+id+'.js';if(fs.existsSync(D)){const x={};x.window=x;vm.runInNewContext(fs.readFileSync(D,'utf8'),x);A=x.QC_EN[id];}return{f,src,P,A,D};};
// 每条：k 编号，en 英文，zh 中文，o/p 所在对象和键
exports.items=({P,A})=>{const L=[];const add=(sec,k,en,o,p,kind)=>{if(o&&typeof o[p]==='string'&&o[p])L.push({sec,k,en,o,p,kind});};
  for(const s of P.sections){const S=s.id;(s.translation||[]).forEach((t,i)=>{add(S,`${S}/${i+1}`,t.en,t,'zh','句');(t.words||[]).forEach((x,j)=>add(S,`${S}/${i+1}/w${j+1}`,x.w,x,'zh','词'));});
    (s.sharedOptions||[]).forEach((o)=>add(S,`${S}/o${o.key}`,o.text,o,'zh','项'));
    for(const q of s.questions||[]){const n=q.num||q.id;add(S,`${S}/q${n}`,q.stem,q,'stemZh','题');const oz=q.optionsZh||{};for(const x of q.options||[]){const k=typeof x==='object'?x.key:String(x).trim()[0],t=typeof x==='object'?x.text:String(x).replace(/^\s*[A-G]\s*[.．、:]?\s*/,'');add(S,`${S}/q${n}${k}`,t,oz,k,'项');}
      if(q.handout){}}
    const g=s.writingGuide;if(g){(g.keyVocab||[]).forEach((x,i)=>add(S,`${S}/kv${i+1}`,`${x.w}　范文里：${x.inEssay||''}`,x,'zh','词'));(g.keySentences||[]).forEach((x,i)=>add(S,`${S}/ks${i+1}`,x.en,x,'zh','句'));}}
  if(A)for(const n of Object.keys(A)){const w=A[n]&&A[n].w;if(!w||n==='zw')continue;for(const k of Object.keys(w))if(Array.isArray(w[k]))add('例句',`例句/${n}${k}`,w[k][2],w[k],3,'例');}
  return L;};

// 还没有中文的题目和选项（听力、语音、作文除外）
const enw=(t)=>/[A-Za-z]{2,}/.test(String(t||'').replace(/<[^>]+>|https?:\S+/g,'').replace(/（[^）]*）/g,''));
exports.missing=({P})=>{const L=[];for(const s of P.sections){if((/语音|音标|字母/.test(s.title||'')&&!(s.translation||[]).length)||(/听力/.test(s.title||'')&&!/对话/.test(s.title||''))||(/听力/.test(s.title||'')&&!(s.translation||[]).length)||s.type==='listening'||s.type==='writing'||s.type==='essay'||s.modelEssay||s.writingGuide||!(s.questions||[]).length)continue;const shared=(s.sharedOptions||[]).length>0;for(const o of s.sharedOptions||[])if(!o.zh&&enw(o.text))L.push({sec:s.id,k:`${s.id}/o${o.key}`,en:o.text,set:(z)=>{o.zh=z;}});
  for(const q of s.questions){const n=q.num||q.id,st=String(q.stem||'');if(!q.stemZh&&enw(st.replace(/^\s*第\s*\d+\s*空\s*[：:]?/,''))&&!/^\s*(请选择|选出|补全第)/.test(st))L.push({sec:s.id,k:`${s.id}/q${n}`,en:st,ans:q.answer,set:(z)=>{q.stemZh=z;}});
    if(!shared)for(const x of q.options||[]){const k=typeof x==='object'?x.key:String(x).trim()[0],t=typeof x==='object'?x.text:String(x).replace(/^\s*[A-G]\s*[.．、:]?\s*/,'');if(enw(t)&&!(q.optionsZh||{})[k])L.push({sec:s.id,k:`${s.id}/q${n}${k}`,en:t,set:(z)=>{(q.optionsZh=q.optionsZh||{})[k]=z;}});}}}return L;};
