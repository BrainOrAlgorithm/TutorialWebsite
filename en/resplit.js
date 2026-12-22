// 把“几句挤一行”的译文拆成一句一行：node resplit.js list|apply <id…>
// list：两边句数对不上的，写进 split_todo.txt；apply：读 split_map.js 里 {"<id>|<大题>|<行>": [每句英文对应的中文…]}，改试卷，并把 data/en 里的句序号一起改
const fs=require('fs'),vm=require('vm'),path=require('path'),S=require('./sent.js');const R='/home/user/tw-site/',[,,mode,...ids]=process.argv;
const MF=path.join(__dirname,'split_map.js');const MAP=fs.existsSync(MF)?require(MF):{};const N=(s)=>String(s||'').replace(/[’‘ʼ]/g,"'").replace(/[“”]/g,'"').replace(/<\/?u>|\*\*/g,'').replace(/\[\[\d+\|([^\]]*)\]\]/g,'$1').replace(/\s+/g,' ').toLowerCase();
const todo=[];
for(const id of ids){const f=R+'papers/'+id+'.js',src=fs.readFileSync(f,'utf8');const w={JINAN_PAPERS:[]};w.window=w;vm.runInNewContext(src,w);const P=w.JINAN_PAPERS[0];const at={};let rows=0,add=0,bad=0;
  for(const s of P.sections){if(!s.translation||/对话/.test(s.title.replace(/（.*$/,'')))continue;const out=[],m=at[s.id]=[];s.translation.forEach((t,i)=>{const E=S.en(t.en);let Z=S.zh(t.zh);const k=`${id}|${s.id}|${i+1}`;if(E.length<2){m.push([out.length+1]);out.push(t);return;}rows++;
      if(MAP[k])Z=MAP[k];if(Z.length!==E.length){bad++;todo.push(k+'\n'+E.map((x,j)=>`  英${j+1} ${x}`).join('\n')+'\n'+'  中 '+t.zh);m.push([out.length+1]);out.push(t);return;}
      const g=(z)=>String(z).replace(/\s+/g,'');if(MAP[k]&&g(Z.join(''))!==g(t.zh))console.log('  译文和原来不一样',k);
      const L=E.map((en,j)=>({para:t.para,...(t.heading&&j===0?{heading:true}:{}),en,zh:Z[j],words:[]}));
      const find=(x)=>{const a=N(x);let j=E.findIndex((e)=>N(e).includes(a));if(j<0){const p=a.split(/[^a-z']+/).filter((y)=>y.length>2&&!/^(sth|sb|the|one|and|for|doing|with)$/.test(y));let best=0;E.forEach((e,q)=>{const c=p.filter((y)=>N(e).includes(y.slice(0,Math.max(3,Math.min(y.length-1,5))))).length;if(c>best){best=c;j=q;}});}return j;};
      for(const x of t.words||[]){let j=find(x.w);if(j<0){j=Math.max(0,Z.findIndex((z)=>x.zh.split(/[；，、（）]/).some((y)=>y&&z.includes(y))));console.log('  生词靠译文定位',k,x.w,'→',E[j].slice(0,50));}L[j].words.push(x);}
      for(const x of t.grammar||[]){const j=Math.max(0,find(x.part||''));(L[j].grammar=L[j].grammar||[]).push(x);}
      m.push(L.map((_,j)=>out.length+1+j));out.push(...L);add+=L.length-1;});s._new=out;}
  console.log(id,'挤在一起',rows,'行；多出',add,'行；要人工对',bad);if(mode!=='apply'||bad){if(mode==='apply')console.log('  还有对不上的，没有改');continue;}
  const D=R+'data/en/'+id+'.js';if(fs.existsSync(D)){const w2={};w2.window=w2;vm.runInNewContext(fs.readFileSync(D,'utf8'),w2);const A=w2.QC_EN[id];let miss=0;
    for(const s of P.sections){if(!at[s.id])continue;const pick=(i,en,zh)=>{const c=at[s.id][i-1];if(!c)return i;if(c.length===1)return c[0];const ok=c.filter((r)=>N(s._new[r-1].en).includes(N(en)));if(ok.length===1)return ok[0];const z=String(zh||'').replace(/#\d$/,'');const o2=(ok.length?ok:c).filter((r)=>z&&s._new[r-1].zh.includes(z));if(o2.length)return o2[0];if(ok.length)return ok[0];miss++;console.log('  找不到',s.id,i,en,zh);return c[0];};
      for(const q of s.questions||[]){const d=A[q.num]||A[q.id];if(!d)continue;for(const v of d.m||[]){const l=String(v[0]).match(/^(\d+)\|(.*)$/);if(l)v[0]=pick(+l[1],l[2],v[5])+'|'+l[2];v[2]=pick(v[2],v[3],v[6]);const fix=(z,r)=>{if(!z||!/#\d$/.test(z))return z;const b=z.replace(/#\d$/,'');return s._new[r-1].zh.split(b).length<=+z.slice(-1)?b:z;};v[6]=fix(v[6],v[2]);}}
      for(const k of Object.keys(A.zw||{})){const [a,i,x]=k.split('|');if(a!==s.id)continue;const c=at[s.id][i-1];if(!c||(c.length===1&&c[0]===+i))continue;const r=c.find((r)=>s._new[r-1].words.some((y)=>y.w===x))||c[0];const v=A.zw[k];delete A.zw[k];(A._z=A._z||{})[`${a}|${r}|${x}`]=v;}}
    if(A._z){Object.assign(A.zw,A._z);delete A._z;}
    const J=(v,d)=>JSON.stringify(v,null,1);fs.writeFileSync(D,`(window.QC_EN = window.QC_EN || {})["${id}"] = ${J(A)};\n`);console.log('  精讲句号已改，找不到',miss);}
  for(const s of P.sections)if(s._new){s.translation=s._new;delete s._new;}
  const head=src.slice(0,src.indexOf('window.JINAN_PAPERS.push('));fs.writeFileSync(f,head+'window.JINAN_PAPERS.push('+JSON.stringify(P,null,2)+');\n');}
if(mode==='list'){fs.writeFileSync(path.join(__dirname,'split_todo.txt'),todo.join('\n\n')+'\n');console.log('要人工对的',todo.length,'行 → split_todo.txt',fs.statSync(path.join(__dirname,'split_todo.txt')).size,'字节');}
