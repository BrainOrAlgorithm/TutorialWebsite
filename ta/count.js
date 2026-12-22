const fs=require('fs'),path=require('path'),vm=require('vm');
const dir='/home/user/tw-site/papers';
let tot=0,rows=0,chars=0,none=[];
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.js'))){
  const src=fs.readFileSync(path.join(dir,f),'utf8');
  if(!/translation/.test(src)&&!/英语/.test(src.slice(0,1500))) continue;
  const w={};w.window=w;w.EXAM_PAPERS=[];w.registerPaper=(p)=>{w.P=p};
  const ctx=vm.createContext(w);
  try{vm.runInContext(src,ctx)}catch(e){console.log('ERR',f,e.message);continue}
  const ps=[];if(w.P)ps.push(w.P);for(const k of Object.keys(w)){const v=w[k];if(k==='P'||v===w)continue;if(Array.isArray(v))v.forEach(x=>x&&x.sections&&ps.push(x));else if(v&&typeof v==='object'){if(v.sections)ps.push(v);else Object.values(v).forEach(x=>x&&x.sections&&ps.push(x));}}
  for(const p of ps){ if(p.subject&&!/英语/.test(p.subject))continue;
    let r=0,c=0,q=0,o=0;const walk=(s)=>{(s.translation||[]).forEach(t=>{r++;c+=(t.en||'').length+(t.zh||'').length;});(s.questions||[]).forEach(x=>{if(x.stemZh)q++;if(x.optionsZh)o++;});(s.sections||s.parts||s.groups||[]).forEach(walk)};
    p.sections.forEach(walk);
    if(!r)none.push(p.id||f);else{tot++;rows+=r;chars+=c;console.log((p.id||f).padEnd(40),'rows',r,'stemZh',q,'optZh',o,'chars',c, f)}
  }}
console.log('papers',tot,'rows',rows,'chars',chars);console.log('none',none.length,none.join(' '));
