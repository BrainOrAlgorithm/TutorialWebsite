const fs=require('fs'),vm=require('vm'),R='/home/user/tw-site/';const w={};w.window=w;w.document={};w.localStorage={getItem(){},setItem(){}};vm.createContext(w);
for(const f of fs.readdirSync(R+'papers')){try{vm.runInContext(fs.readFileSync(R+'papers/'+f,'utf8'),w)}catch(e){}}
const P=(w.JINAN_PAPERS||[]).filter(p=>p.subject==='英语');const T={},fmt={};let q0=0,ex={};
for(const p of P){let tr=0,an=0,n=0;for(const s of p.sections||[]){const t=(s.translation||[]).filter(x=>x&&x.en).length;const Q=s.questions||[];if(Q.length){const k=s.type+(t?'+译':'')+(s.passage?'+文':'');T[k]=T[k]||[0,0,0];T[k][0]++;T[k][1]+=Q.length;}
for(const q of Q){n++;const a=String(q.analysis||'');const f=/① 读题|①\s*\*\*读题/.test(a)?'①读题':/定位/.test(a)?'有定位':a.length>30?'其他':a?'短':'无';const k=s.type+' '+(t?'译':'-')+' '+f;fmt[k]=(fmt[k]||0)+1;(ex[k]=ex[k]||[]).push([p.id,s.title.slice(0,20),q.num,a.slice(0,260)])}}}
console.log(P.length);console.log(T);console.log(fmt);
for(const k in ex)if(/其他|短/.test(k)&&ex[k].length>30)console.log('\n##',k,JSON.stringify(ex[k][Math.floor(ex[k].length/2)]));
fs.writeFileSync('/tmp/claude-0/s/505180673132/scratchpad/site/en1.json',JSON.stringify(Object.fromEntries(Object.entries(ex).map(([k,v])=>[k,v.map(x=>x.slice(0,3))]))));
console.log('=====SAMPLES');
const pick=(id,n)=>{const p=P.find(x=>x.id===id);let c=0;for(const s of p.sections)for(const q of s.questions||[]){if(!s.passage)continue;c++;if(n.includes(c))console.log('\n#',id,s.type,s.title.slice(0,30),'Q'+(q.num||q.id),'\nSTEM',q.stem,JSON.stringify(q.options),'ANS',q.answer,'KEYS',Object.keys(q).join(','),'\n'+q.analysis,'\nKP',q.keyPoint,'| TRAP',q.trap,'| CORE',q.core,'| H',JSON.stringify(q.handout||'').slice(0,200),'| zh',q.stemZh,JSON.stringify(q.optionsZh||''))}};
pick('jn-9-zhongkao-2026',[3,12,18,30]);pick('jn-8-eng-b-lixia-fin-2026',[7]);pick('jn-9-eng-a-changqing-mid-2025',[8,20]);
const s0=P.find(x=>x.id==='jn-9-zhongkao-2026').sections.find(s=>s.translation&&s.translation.length>20);console.log(JSON.stringify(s0.translation.slice(0,4)).slice(0,1200));console.log(new Set(P.flatMap(p=>p.sections.flatMap(s=>(s.translation||[]).flatMap(t=>t?Object.keys(t):[])))));
