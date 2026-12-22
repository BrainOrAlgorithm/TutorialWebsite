const fs=require('fs'),vm=require('vm'),path=require('path');const R='/home/user/tutorialwebsite';
const ids=fs.readdirSync(R+'/tools/tts/records').filter(f=>f.endsWith('.items.json')).map(f=>f.slice(0,-11));
const out={};
const split=(str)=>{const t=String(str||'').trim();const m=t.match(/^(.*?)(?:\s+((?:n|v|vt|vi|adj|adv|prep|conj|pron|num|phr|art|int|aux)\.(?:\s*[&/]\s*(?:n|v|adj|adv)\.)?))?\s*([\u3000-\u9fff（(【].*)$/);return m&&/[A-Za-z]/.test(m[1]||'')?{w:m[1].trim(),pos:(m[2]||'').trim(),zh:m[3]}:null};
for(const id of ids){const c={window:{},console};vm.createContext(c);let f=R+'/papers/'+id+'.js';if(!fs.existsSync(f))f=R+'/papers/'+id.replace(/^(jn-\d+)-en-/,'$1-')+'.js';vm.runInContext(fs.readFileSync(f,'utf8'),c);
let p=null;for(const L of [c.window.JINAN_PAPERS,c.window.EXAM_PAPERS].filter(Boolean))p=(Array.isArray(L)?L:Object.values(L)).find(x=>x&&x.id===id)||p;
const add=(w,pos,zh)=>{if(!w)return;const k=w.trim()+'|'+(pos||'');(out[k]=out[k]||new Set()).add(String(zh||'').slice(0,24))};
(p.sections||[]).forEach(s=>{(Array.isArray(s.translation)?s.translation:[]).forEach(t=>(t.words||[]).forEach(x=>add(x.w,x.pos,x.zh)));((s.handout||{}).vocabulary||[]).forEach(v=>{const q=split(v);if(q)add(q.w,q.pos,q.zh)});((s.writingGuide||{}).keyVocab||[]).forEach(k=>add(k.w,k.pos,k.zh))})}
const o={};for(const k in out)o[k]=[...out[k]].slice(0,4);fs.writeFileSync('/tmp/claude-0/s/505180673132/scratchpad/tts/zh.json',JSON.stringify(o));console.log(Object.keys(o).length)
