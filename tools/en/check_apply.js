// node tools/en/check_apply.js <试卷 id> [dry] [fix2.json]：读 work/check/<id>/fix.json（后来又查出来的写成 fix2.json，再运行一次） [{k, old, new}]（k 编号带大题 id，如 sec-read-a/5、sec-read-a/5/w1、sec-read-a/q21B、例句/51A；old 是现在译文里的一段，new 是换成的字；改词性写 {k, pos:"adj."}；删生词写 {k, del:true}；加生词写 {k:"sec-read-a/5", add:["词","词性","中文"]}）
const fs=require('fs'),path=require('path');const {load,items,missing}=require('./lib.js');const [,,id,...rest]=process.argv,dry=rest.includes('dry'),file=rest.find((x)=>/\.json$/.test(x))||'fix.json';const X=load(id),L=items(X),by=Object.fromEntries(L.map((x)=>[x.k,x]));const F=JSON.parse(fs.readFileSync(path.join(__dirname,'..','..','work','check',id,file),'utf8'));
const MS=Object.fromEntries(missing(X).map((x)=>[x.k,x]));let bad=0,enCh=0,pCh=0;const dels=[];
for(const f of F){if(f.zh!=null){const m=MS[f.k];if(!m){console.log('✗ 这一条已经有中文，或者没有这一条，用 old/new 改',f.k);bad++;continue;}if(!/[\u4e00-\u9fff]/.test(f.zh)&&/[a-z]{3}/.test(m.en)){console.log('✗ 没有中文',f.k,f.zh);bad++;continue;}if(/_{3,}/.test(m.en)&&!/_{3,}/.test(f.zh)){console.log('✗ 题目有空格，译文也要留 ______',f.k,f.zh);bad++;continue;}m.set(f.zh);delete MS[f.k];pCh++;continue;}const it=by[f.k];if(!it){console.log('✗ 没有这一条',f.k);bad++;continue;}const ex=it.k.startsWith('例句/');
  if(f.add){(it.o.words=it.o.words||[]).push({w:f.add[0],pos:f.add[1],zh:f.add[2]});pCh++;continue;}
  if(f.del){dels.push(it.k);pCh++;continue;}
  if(f.pos){it.o.pos=f.pos;pCh++;if(f.new==null)continue;}
  const v=it.o[it.p],n=v.split(f.old).length-1;if(!f.old||n!==1){console.log(`✗ ${f.k} old 在译文里出现 ${n} 次：${f.old}　现在是：${v}`);bad++;continue;}
  it.o[it.p]=v.replace(f.old,()=>f.new);ex?enCh++:pCh++;}
for(const k of dels.sort().reverse()){const m=k.match(/^(.*)\/(\d+)\/w(\d+)$/),s=X.P.sections.find((s)=>s.id===m[1]);s.translation[m[2]-1].words.splice(m[3]-1,1);}
const left=Object.keys(MS);if(left.length){console.log('✗ 还没有补译：'+left.join('、'));bad++;}
if(bad){console.log('有错，没有写入');process.exit(1);}
if(dry){console.log('可以改',pCh,enCh);process.exit(0);}
if(pCh){const at=X.src.search(/window\.(?:JINAN|EXAM)_PAPERS\.push\(/);if(at<0){console.log('✗ 试卷文件格式不认识');process.exit(1);}fs.writeFileSync(X.f,X.src.slice(0,at)+'window.JINAN_PAPERS.push('+JSON.stringify(X.P,null,2)+');\n');}
if(enCh){let t=fs.readFileSync(X.D,'utf8');for(const f of F)if(f.k.startsWith('例句/')){const it=by[f.k],nw=JSON.stringify(it.o[it.p]),i=t.indexOf(JSON.stringify(it.en));const old=nw.replace(JSON.stringify(f.new).slice(1,-1),()=>JSON.stringify(f.old).slice(1,-1));const j=t.indexOf(old,i);if(i<0||j<0||j-i>it.en.length+60){console.log('✗ 例句没找到',f.k);process.exit(1);}t=t.slice(0,j)+nw+t.slice(j+old.length);}fs.writeFileSync(X.D,t);}
console.log('✓',id,'改了',pCh,'处译文或生词，',enCh,'处例句');
