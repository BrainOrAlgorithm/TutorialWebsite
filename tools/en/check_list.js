// node tools/en/check_list.js <试卷 id> [short] → 核对用的清单
const {load,items,missing}=require('./lib.js');const id=process.argv[2],short=process.argv[3]==='short',X=load(id),L=items(X);const out=[];let sec;const T=Object.fromEntries(X.P.sections.map((s)=>[s.id,s]));const pos=(it)=>it.o.pos?` ${it.o.pos}`:'';
const cl=(s)=>String(s||'').replace(/\n+/g,' / ').replace(/\[\[(\d+)\|([^\]]*)\]\]/g,'[$2]');let lastPara;
for(const it of L){if(short&&(it.kind==='词'||it.kind==='例'))continue;if(it.sec!==sec){sec=it.sec;lastPara=null;out.push(`\n## ${sec} ${T[sec]?T[sec].title:'（逐题讲解里每个选项词的例句，{ } 是和单词对应的字）'}`);}
  if(it.kind==='句'&&/\/\d+$/.test(it.k)){if(it.o.para!==lastPara){lastPara=it.o.para;out.push('');}out.push(`${it.k.slice(sec.length+1)}${it.o.heading?'[标题]':''} ${cl(it.en)}\n　→ ${it.o[it.p]}`);}
  else if(it.kind==='词'&&/\/w\d+$/.test(it.k))out.push(`　　${it.k.split('/').pop()} ${it.en}${pos(it)} ${it.o[it.p]}`);
  else if(it.kind==='题'){const q=T[sec].questions.find((q)=>q.stemZh===it.o.stemZh&&q===it.o);out.push(`\n${it.k.slice(sec.length+1)}（答案 ${q&&q.answer||''}） ${cl(it.en)}\n　→ ${it.o[it.p]}`);}
  else out.push(`${it.k.slice(sec.length+1)} ${cl(it.en)} → ${it.o[it.p]}`);}
const M=missing(X);if(M.length){out.push('\n\n######## 【待补】下面这些还没有中文，要补译');let c;for(const m of M){if(m.sec!==c){c=m.sec;out.push('\n## '+c+' '+T[c].title);}out.push(`${m.k.slice(c.length+1)} ${cl(m.en)}${m.ans&&!/^[A-G]$/.test(m.ans)?'　（答案 '+cl(m.ans).slice(0,90)+'）':''}`);}}
console.log(out.join('\n'));
