// 把 c1～c4 拼成整卷和逐题精讲：node build2.js [write]
const fs=require('fs'),vm=require('vm');const D='/tmp/claude-0/s/505180673132/scratchpad/last/',R='/home/user/tw-site/';const w={EXAM_PAPERS:[]};w.window=w;vm.runInNewContext(fs.readFileSync(D+'old.js','utf8'),w);const O=w.EXAM_PAPERS[0];const flat=O.sections.flatMap(s=>s.questions);const old=n=>flat.find(x=>String(x.num)===String(n));
const bad=[],EN={};const K='ABCDEFG';const plain=x=>x.replace(/\[\[\d+\|([^\]]*)\]\]/g,'$1');
const words=s=>s?s.split(';').map(x=>{const a=x.split('|');if(a.length!==3||a.some(y=>!y))bad.push('生词格式 '+x);return{w:a[0],pos:a[1],zh:a[2]}}):[];
function mk(s){
 const T=s.S.map(x=>{const h=typeof x[0]==='string';if(x.length!==4)bad.push(s.id+' 句子不是 4 项：'+x[1]);return{para:h?+x[0].slice(1):x[0],...(h?{heading:true}:{}),en:x[1],zh:x[2],words:words(x[3])}});
 const blank=t=>t.replace(/\[\[(\d+)\|([^\]]*)\]\]/g,(m,n)=>`____${n}____`+(s.hint&&s.hint[n]?` (${s.hint[n]})`:''));
 const P=[];let cur=null;s.S.forEach((x,i)=>{if(typeof x[0]==='string'){if(i)P.push('**'+x[1]+'**');cur=null;return}if(cur!==x[0]){P.push(blank(x[1]));cur=x[0]}else P[P.length-1]+=' '+blank(x[1])});
 let pas=P;if(s.U){const n=P.filter(p=>p.includes(s.U[0])).length;if(n!==1)bad.push('画线词找不到');pas=P.map(p=>p.replace(s.U[0],s.U[1]))}
 const norm=x=>plain(x).toLowerCase();const find=(b,L)=>{const g=b.match(/^(\d+)@(.*)$/);if(g){if(!norm(s.S[g[1]-1][1]).includes(g[2].toLowerCase()))bad.push(L+' 第'+g[1]+'句没有'+g[2]);return+g[1]}const h=s.S.map((x,i)=>norm(x[1]).includes(b.toLowerCase())?i+1:0).filter(Boolean);if(h.length!==1)bad.push(`${L} 线索“${b}”出现在 ${h.length} 句：${h}`);return h[0]||1};
 const secO={id:s.id,title:s.title,subtitle:s.subtitle,type:s.type,passageTitle:s.passageTitle,passage:pas};
 if(s.O)secO.sharedOptions=s.O.map(o=>({key:o[0],text:o[1],zh:o[2]}));
 secO.questions=s.Q.map(([n,zh,oz,e])=>{const o=old(n),L=n+'';const q={id:String(n)};const bi=s.S.findIndex(x=>x[1].includes(`[[${n}|`));
  if(s.type==='gap75')q.stem=`请选择填入第 ${n} 空的最佳句子：`;else if(s.dlg)q.stem=`补全第 ${n} 处对话：`;else if(s.type==='cloze')q.stem=`${n}.`;
  else if(s.type==='fill'){const b=s.S[bi];const one=b[1].replace(/\[\[(\d+)\|([^\]]*)\]\]/g,(m,k,a)=>(k==n?'______':`____${k}____`)+(s.hint[k]?` (${s.hint[k]})`:''));q.stem=one;const hz=(t,k,z,l)=>{const i=t.indexOf(z);return i<0?t:t.slice(0,i)+l+(s.hint[k]?` (${s.hint[k]})`:'')+t.slice(i+z.length)};let tz=b[2];const oth=[...b[1].matchAll(/\[\[(\d+)\|/g)].map(m=>m[1]).filter(k=>k!=n);tz=hz(tz,n,e.z,'______');for(const k of oth)tz=hz(tz,k,s.Q.find(x=>String(x[0])===k)[3].z,`____${k}____`);q.stemZh=tz;if(!b[2].includes(e.z))bad.push(L+' z 不在译文')}
  else{q.stem=o.text.replace(/^（[^）]*）/,'');q.stemZh=zh.replace(/^（[^）]*）/,'')}
  if(o.type==='choice'){q.options=o.options.map(t=>({key:t[0],text:t.slice(3)}));if(oz.length!==4)bad.push(L+' 选项译文不够');q.optionsZh=Object.fromEntries(oz.map((t,i)=>[K[i],t]))}
  q.answer=o.type==='choice'||s.type==='gap75'?o.answer:o.answer;if(s.type==='fill'){q.accept=[o.answer]}
  if(bi>=0){const g=s.S[bi][1].match(new RegExp(`\\[\\[${n}\\|([^\\]]*)\\]\\]`))[1];const want=s.type==='gap75'?s.O.find(x=>x[0]===o.answer)[1]:o.type==='choice'?q.options.find(x=>x.key===o.answer).text:o.answer;if(g.toLowerCase()!==want.toLowerCase())bad.push(`${L} 空里填的“${g}”和答案“${want}”不同`);if(!s.S[bi][2].includes(e.z))bad.push(L+' z 不在译文：'+e.z)}
  else if(/gap75|cloze|fill/.test(s.type)||s.dlg)bad.push(L+' 短文里没有这个空');
  if(s.id==='sec-read-a'&&n===22)q.visual='jn-7-eng-b-huaiyin-fin-2026-q22';
  q.score=s.score;q.knowledgePoint=e.k;q.analysis=e.l;
  const E={};if(e.ask)E.ask=e.ask;if(e.z!==undefined)E.z=e.z;E.m=e.m.map(v=>{if(v.length!==6)bad.push(L+' 线索要 6 项：'+v[2]);return[v[0],v[1],find(v[2],L),v[2].replace(/^\d+@/,''),v[3],v[4],v[5]]});E.l=e.l;if(e.r)E.r=e.r;if(e.w)E.w=Array.isArray(e.w)?Object.fromEntries(e.w.map((x,i)=>[K[i],x])):e.w;E.k=e.k;E.e=e.e;EN[n]=E;return q});
 secO.translation=T;return secO}
const c4=require(D+'c4.js');const wr={...c4.sec};{const T=c4.S;const ps=[...new Set(T.map(x=>x[0]))].map(p=>T.filter(x=>x[0]===p).map(x=>x[1]).join(' '));wr.modelEssay=ps.join('\n\n');const g=wr.writingGuide;const has=x=>[].concat(x).forEach(y=>{if(!wr.modelEssay.includes(y))bad.push('范文里没有：'+y)});g.task.points.forEach(p=>has(p.quote));g.steps.forEach(p=>p.write&&has(p.write));g.keyVocab.forEach(v=>{has(v.inEssay);if(!T.some(t=>t[2].includes(v.inEssayZh)))bad.push('范文译文里没有：'+v.inEssayZh)});g.keySentences.forEach(v=>has(v.en));wr.translation=T.map(x=>({para:x[0],en:x[1],zh:x[2],words:words(x[3])}));const n=ps.map(p=>p.split(/\s+/).length);console.log('范文词数',n,n.reduce((a,b)=>a+b))}
const L=O.sections[0];const listen={id:'sec-listening',title:'第一部分 听力',subtitle:'共20小题，满分30分。录音没有收录，这一部分只给题目和答案。',type:'mcq',questions:L.questions.map(q=>({id:String(q.num),stem:q.text,options:q.options.map(o=>({key:o[0],text:o.slice(3)})),answer:q.answer,score:1.5}))};
const secs=[listen,...require(D+'c1.js').map(mk),...require(D+'c2.js').map(mk),...require(D+'c3.js'),wr];
const seen=new Set(secs.flatMap(s=>(s.questions||[]).map(q=>q.id)));flat.forEach(o=>{if(o.num!==81&&!seen.has(String(o.num)))bad.push('缺第 '+o.num+' 题')});
for(const s of require(D+'c3.js'))for(const q of s.questions){const o=old(q.id).answer;console.log(q.id,'原答案',o,'｜',q.answer)}
console.log(bad.length?'✗ '+bad.join('\n✗ '):'✓ 结构检查通过',seen.size,'题');
if(process.argv[2]==='write'&&!bad.length){const P={id:O.id,title:'2026年6月济南市槐荫区七年级下学期期末英语试题',shortTitle:'26.6槐荫七下期末英语',stage:'zhongkao',stageLabel:'济南中考 · 初中',grade:'七年级',term:'下册期末',subject:'英语',year:'2026',schoolYear:'2025-2026学年第二学期（2026.6）',district:'槐荫区',sourceOrg:'济南市槐荫区教研室',examDate:'2026年6月25日 · 七年级下学期期末',examType:'区期末统考',totalScore:150,duration:120,summary:'济南市槐荫区七年级下学期期末英语试题，题目、选项和答案来自原卷。这套卷子没有收录短文原文，阅读、七选五、对话、完形和短文填空的短文是按题目和答案补写的，每一篇前面都写明了，和原卷文字不一样。听力没有录音，只给题目和答案。',sections:secs};
fs.writeFileSync(R+'papers/'+O.id+'.js','// 2026年6月济南市槐荫区七年级下学期期末英语试题（题目、选项、答案来自原卷；短文按题目和答案补写，卷面已注明）\nwindow.JINAN_PAPERS = window.JINAN_PAPERS || [];\nwindow.JINAN_PAPERS.push('+JSON.stringify(P,null,2)+');\n');
const zw=fs.existsSync(D+'zw.json')?JSON.parse(fs.readFileSync(D+'zw.json','utf8')):{};const ks=Object.keys(EN).sort((a,b)=>a-b);fs.writeFileSync(R+'data/en/'+O.id+'.js','(window.QC_EN = window.QC_EN || {})["'+O.id+'"] = {\n'+ks.map(k=>JSON.stringify(k)+': '+JSON.stringify(EN[k])).join(',\n')+',\n"zw": '+JSON.stringify(zw)+'\n};\n');console.log('已写')}
