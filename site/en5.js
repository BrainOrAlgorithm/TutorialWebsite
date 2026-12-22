// 全部英语卷：新版精讲有没有丢字、依据卡片有没有、原文标没标上。node en5.js <part> <parts>
const {chromium}=require('playwright');const [,,A,N]=process.argv;
(async()=>{const b=await chromium.launch();const T={q:0,card:0,noev:0,miss:0,mark:0,unmark:0,err:0,opt:0,plain:0};const S={miss:[],unmark:[],noev:[],err:[]};let p,ids;const open=async()=>{if(p)await p.close();p=await b.newPage();p.on('pageerror',e=>{T.err++;S.err.push(e.message.slice(0,120))});await p.goto('http://127.0.0.1:8123/index.html');await p.waitForFunction(()=>window.QCData&&window.QCEn)};await open();
ids=(await p.evaluate(()=>QCData.index.papers.filter(x=>x.subject==='英语').map(x=>x.id))).filter((_,i)=>i%N==A);let c=0;
for(const id of ids){if(++c%12===0)await open();const r=await p.evaluate(async id=>{const P=await QCData.load(id),out=[];const han=t=>String(t).replace(/<[^>]+>/g,'').replace(/&[a-z#0-9]+;/g,'').replace(/[^\u4e00-\u9fff]/g,'');
 const E=QuanchengExamEngine,H={rich:E.renderRichText,t:x=>String(QCCore.typo(x)).replace(/&/g,'&amp;').replace(/</g,'&lt;'),check:'',cross:''};
 for(const s of P.sections||[]){const el=document.createElement('div');el.innerHTML=E.renderRichText(Array.isArray(s.passage)?s.passage.join('\n'):s.passage||'');const want=new Map();
  for(const q of s.questions||[]){if(!q.analysis||q.solution)continue;let h;try{h=QCEn.render(s,q,H)}catch(e){out.push(['err',q.num,e.message]);continue}
   const t=han(h.replace(/<button[\s\S]*?<\/button>/g,''));const full=QCEn.split(q.analysis);const bad=[];if(!q.cz)for(const x of full){const src=(/定位|线索|空格位置/.test(x.k)?x.t.replace(/([”"`])\s*[（(](?:[^（）()]|[（(][^（）()]*[）)])*[）)]/g,'$1').replace(/第\s*\d+[^。；，：“”]*?[段句行]/g,''):x.t).replace(/(?:官方|参考|原卷)?答案\s*[：:]\s*[A-G]+/g,'').replace(/只有\s*[A-G][^。；]*[。]?\s*$/,'');for(const y of src.split(/[。；，、：:\n“”"（）()——→=＝]|[A-Za-z]+/)){const k=han(y);const k2=k.replace(/^项/,'').replace(/故选$/,'');if(k2.length>=5&&!t.includes(k2)&&!t.includes(k2.replace(/^[第段末首句]+/,'')))bad.push(k2)}}
   const u=s.passage?QCEn.used(s,q):[];u.forEach(i=>want.set(i,new Set([q.num])));
   out.push(['q',q.num,/en-ev/.test(h),bad.slice(0,3),/ms-opts/.test(h),full.length,s.type,Boolean((s.translation||[]).length)&&Boolean(s.passage)]);}
  if(want.size&&s.passage){const n=QCEn.paint(el,s,want);out.push(['m',s.id,n,want.size,s.type])}}
 return out},id);
 for(const x of r){if(x[0]==='err'){T.err++;S.err.push(id+' '+x[1]+' '+x[2])}else if(x[0]==='m'){T.mark+=x[2];T.unmark+=x[3]-x[2];if(x[3]>x[2])S.unmark.push(id+' '+x[1]+' '+x[2]+'/'+x[3]+' '+x[4])}else{T.q++;if(x[2])T.card++;else if(x[7]){T.noev++;S.noev.push(id+' '+x[1]+' '+x[6])}if(x[4])T.opt++;if(x[3].length){T.miss++;S.miss.push(id+' '+x[1]+' '+x[3].join('|'))}}}}
console.log(JSON.stringify(T));for(const k in S)if(S[k].length)console.log(k,S[k].length,'\n  '+S[k].filter((_,i)=>i%Math.ceil(S[k].length/14)===0).map(x=>x.slice(0,150)).join('\n  '));await b.close()})()
