// 三篇在原文上改：[旧,新]，对整个作文大题里的每个字符串替换；每条必须至少命中一次
const fs=require('fs'),vm=require('vm');const R='/home/user/tw-site/papers/';let bad=[];
const c=s=>s.trim().split(/\s+/).filter(x=>/[A-Za-z0-9]/.test(x)).length;
const W={
'jn-9-eng-b-changqing-mock2-2025':{limit:[90,110],from:2,n:110,rep:[
['Saving resources plays a key role in protecting nature and building a greener campus.','Saving resources plays a key role in protecting nature.'],
['节约资源在保护自然和建设更绿色的校园方面起着关键作用。','节约资源对保护自然起着关键作用。'],
['Doing sth. plays a key role in doing A and doing B.','Doing sth. plays a key role in doing sth.'],
['Therefore, I call on everyone to take action now.','Therefore, I call on everyone to take action.'],['I call on everyone to take action now','I call on everyone to take action'],
['因此，我号召大家现在就行动起来。','因此，我号召大家行动起来。'],['我号召大家立刻行动起来','我号召大家行动起来'],
['Second, take only what we can eat so no food is wasted.','Second, take only what you can eat so that no food is wasted.'],
['take only what we can eat so no food is wasted，含 what 宾语从句与被动','take only what you can eat so that no food is wasted，what 引导的从句作 take 的宾语，so that 说明目的'],
['take only what we can eat so ...','take only what you can eat so that ...'],['what we can eat','what you can eat'],
['其次，只拿我们吃得完的食物，这样就不会浪费任何食物。','其次，只拿你吃得完的食物，这样就不会有食物被浪费。'],
['Besides, write on both sides of paper.','Besides, write on both sides of the paper.'],['write on both sides of paper','write on both sides of the paper'],
["Let's start with small things and build a thrifty campus together!","Let's start small and build a thrifty campus together!"],
['按 100–120 词把握最稳妥','按 90 到 110 词写最稳妥'],['（3 句，34 词）','（3 句，29 词）'],['（5 句，49 词）','（5 句，48 词）'],
['说明节约对护自然、建绿色校园的关键作用','说明节约对保护自然的关键作用'],['（传统美德 + 保护自然、建设绿色校园）','（传统美德 + 保护自然）'],['（中华传统美德、保护自然、建绿色校园）','（中华传统美德、保护自然）'],
['不含已给开头共 116 词，恰处“100 词左右”的黄金高分区间；格式为标准英文倡议书，未出现真实人名、校名。','不含题目给出的开头，正文 110 词，符合“100 词左右”；格式是标准的英文倡议书，没有出现真实人名、校名。'],
['原卷参考答案写作部分标注为“略”，并附完整 25 分五档官方评分细则。本范文严格对照第一档（21–25 分）标准撰写，不含已给开头共 116 词，全面涵盖浪费现象、危害、重要性、具体做法四大要点，并自然运用全部两个参考词汇（thrifty、virtue）。','这篇范文是我们自己写的，原卷答案里没有范文（只写了“略”）。浪费现象、危害、重要性、具体做法四个要点都写到了，两个参考词 thrifty 和 virtue 都用上了，正文 110 词。'],
['正文 116 词（不含已给开头）','正文 110 词（不含题目已给出的开头）'],['正文写 100–120 词最佳（范文正文 116 词）','正文按 90 到 110 词写（范文正文 110 词）'],['内容要点 · 全面闭环（一档满分基准）','内容要点 · 一条不少'],
['参考词用得恰到好处；动名词主语 + not only ... but also + play a key role in 尽显一档文采。','两个参考词都自然地用上了；句子也有变化：有 not only ... but also ...，有动名词作主语，还有 play a key role in。'],
['一举融合题目全部两个参考词 thrifty 和 virtue，简洁高级。','一句话用上题目给的两个参考词 thrifty 和 virtue，简洁又准确。'],
['动名词作主语 + play a key role in doing，是说明“重要性”的万能高分句型。','动名词作主语 + play a key role in doing，说明“为什么重要”时很好用。换一个说法：Reading plays a key role in learning English.（阅读对学英语起着关键作用。）'],
],words:{"Let's start small and build a thrifty campus together!":[['start small','phr.','从小事做起'],['campus','n.','校园']],'Second, take only what you can eat so that no food is wasted.':[['so that','phr.','以便；这样就'],['waste','v.','浪费']],'Besides, write on both sides of the paper.':[['besides','adv.','此外；而且'],['both sides','phr.','两面']]}},
'jn-9-eng-b-changqing-mock2-2026':{limit:[90,110],from:2,n:110,joinPara:true,rep:[
['we enjoy colorful outdoor activities instead of sitting at our desks all day.','we enjoy colorful outdoor activities instead of sitting at our desks.'],['instead of sitting at our desks all day','instead of sitting at our desks'],['instead of sit at our desks all day','instead of sit at our desks'],
['我们享受丰富多彩的户外活动，而不是整天坐在课桌前。','我们可以参加丰富多彩的户外活动，而不是坐在课桌前不动。'],['而不是整天坐在课桌前','而不是坐在课桌前不动'],
['During short breaks, I often chat with classmates, stretch my body, or look at green trees to rest my eyes.','During short breaks, I chat with classmates, stretch my body, or look at trees to rest my eyes.'],['look at green trees to rest my eyes','look at trees to rest my eyes'],
['小课间时，我常常和同学聊聊天、伸展身体，或者看看绿树放松眼睛。','小课间，我会和同学聊聊天，伸展一下身体，或者看看树，让眼睛休息一下。'],['眺望绿树放松眼睛','看看树，让眼睛休息一下'],
['During the long break, we run together on the playground, jump rope, or play basketball.','During the long break, we run on the playground, jump rope, or play basketball.'],
['大课间时，我们一起在操场上跑步、跳绳或者打篮球。','大课间，我们在操场上跑步、跳绳或者打篮球。'],['跳绳或打篮球','跳绳或者打篮球'],
['Personally, these longer breaks bring me great joy and energy.','Personally, these longer breaks bring me joy and energy.'],
['就我个人而言，这些变长的课间给我带来了极大的快乐和活力。','就我个人来说，课间变长了，我更快乐，也更有精神。'],
['正文续写控制在 100–120 词最佳','正文按 90 到 110 词写最稳妥'],['（多彩活动，51 词）','（多彩活动，47 词）'],['（真切感受，31 词）','（真切感受，30 词）'],
['词数恰当（正文 116 词）','词数恰当（正文 110 词）'],['正文 116 词（不含已给开头与落款）','正文 110 词（不含题目已给出的开头和落款）'],
['结尾祭出中考一档杀手锏——Not only 置于句首的部分倒装句','结尾用 Not only 放在句首的倒装句'],['一举涵盖身体健康、人际情感与学习专注三重收获，语言高级零硬伤。','一句话写出三种收获：身体好，朋友亲，上课专心。'],
['一档高分句型，一举总结健康、友谊与学习三大益处。','一句话总结健康、友谊、学习三个好处。Not only 放在句首时，助动词 do 要提到 they 前面。'],
['语法地道且档次瞬间拉高','语法准确，也说明这些变化已经实现了'],['阅卷老师扫一眼即可给满要点分','阅卷老师一眼就能看清三个要点'],['正文续写控制在 100–120 词（示范文正文恰为 116 词）','正文按 90 到 110 词写（范文正文 110 词）'],['完美收束全文','收住全文'],['现在完成时被动语态，精准高级地呈现政策落地的成果。','用现在完成时的被动语态，说明这些变化已经实现了。'],
],words:{'Thanks to the "Double Reduction" Policy, our break time has changed a lot.':[['thanks to','phr.','多亏了；由于'],['policy','n.','政策'],['break','n.','课间休息']],'Personally, these longer breaks bring me joy and energy.':[['personally','adv.','就个人而言'],['joy','n.','快乐'],['energy','n.','精力；活力']]},
steps:g=>{g.steps.push({title:'第 4 步：交卷前对照导图查一遍',detail:'① Changes 里两个数字都写了吗：from 10 to 15 minutes 和 a 30-minute long break；② Activities 里小课间和大课间都写了吗；③ Feelings 写了吗；④ breaks 是复数，前面用 have been；a long break 是一个，前面用 has been；⑤ 有没有写真实的姓名和校名。',why:'这道题的要点全在导图上，漏一个分支就少一个要点的分。最后对着图看一遍最保险。'})},extra:s=>{const T=s.translation;if(!T.some(t=>t.en==='Yours,')){const n=Math.max(...T.map(t=>t.para))+1;T.push({para:n,en:'Yours,',zh:'你的朋友，',words:[]},{para:n,en:'Li Hua',zh:'李华',words:[]})}}},
'jn-9-eng-b-licheng-mock2-2025':{limit:[90,110],from:1,n:104,rep:[
['Walking along the river, we enjoyed the fresh air and beautiful scenery.','Walking along the river, we felt the cool wind and watched the yellow water rushing east.'],
['沿着河边走着，我们享受着清新的空气和美丽的风景。','走在河边，我们吹着凉爽的风，看着黄色的河水向东奔流。'],
['set off, enjoyed, told','set off, felt, watched, told'],['直接作标题，不计入词数；正文 100 词','直接作标题，不计入词数；正文 104 词'],['沿河的空气和风景','河边的风、向东奔流的河水'],['（4 句，约 55 词）','（4 句，60 词）'],
['途中所见（Walking along the river, … fresh air and beautiful scenery）','途中所见（Walking along the river, … the yellow water rushing east）'],
['然后写看到、感受到的：the fresh air and beautiful scenery。scenery 是不可数名词，不能加 -s。','然后写感觉到什么、看到什么：the cool wind（凉爽的风）和 the yellow water（黄色的河水）。watch 后面用 rushing，说明河水正在奔流。黄河的水是黄的，向东流，这两点一写，读者就知道是黄河，不是别的河。'],
['分词作状语让句子紧凑，是九年级作文的语言亮点；写景细节让“徒步黄河”有画面感。','分词作状语让句子紧凑。只写 beautiful scenery（美丽的风景），放在哪条河上都行；写出“黄色的河水向东奔流”，才是黄河。'],
['③ 词数：正文 100 词（标题不计入）','③ 词数：正文 104 词（标题不计入）'],['scenery 不加 -s，tiring','watched 后面用 rushing，tiring'],
['所见（fresh air and beautiful scenery）','所见（the yellow water rushing east）'],['正文 100 词（标题不计入），符合','正文 104 词（标题不计入），符合'],
['Walking along the river, the scenery was very beautiful.','Walking along the river, the wind felt cool.'],['Walking along the river, we enjoyed the beautiful scenery.','Walking along the river, we felt the cool wind.'],['是“我们”在走，不是“风景”在走','是“我们”在走，不是“风”在走'],
['We enjoyed the fresh air and beautiful sceneries.','We watched the yellow water rushed east.'],['We enjoyed the fresh air and beautiful scenery.','We watched the yellow water rushing east.'],['scenery 是不可数名词，不能加 -s；可数的“景色”用 view / views。','watch sth. doing 是“看着……正在做某事”，后面用 rushing，不能用过去式 rushed。'],
['本范文按“开头—经过—感受”三段写：经过按出发→途中所见所闻→坚持走完的顺序，感受分三层，正文 100 词。','这篇范文是我们自己写的，按“开头、经过、感受”三段写，正文 104 词。'],['正文 100 词（不含题目已给出的部分）','正文 104 词（不含标题）'],
['易错点：scenery 不可数；','易错点：'],['fresh air 清新的空气','watch sth. doing 看着……正在做某事'],['scenery 风景','rush 奔流'],
],words:{'Walking along the river, we felt the cool wind and watched the yellow water rushing east.':[['cool','adj.','凉爽的'],['wind','n.','风'],['watch sb. / sth. doing','phr.','看着……正在做某事'],['rush','v.','奔流；冲'],['east','adv.','向东']]},extra:s=>{const g=s.writingGuide,V=g.keyVocab,i=V.findIndex(v=>v.w==='fresh air'),j=V.findIndex(v=>v.w==='scenery');V[i]={w:'watch sth. doing',pos:'phr.',zh:'看着……正在做某事',inEssay:'watched the yellow water rushing east',inEssayZh:'看着黄色的河水向东奔流'};V[j]={w:'rush',pos:'v.',zh:'奔流；冲',inEssay:'rushing east',inEssayZh:'向东奔流'};s.translation.find(t=>t.en.startsWith('Walking along the river')).grammar.push({g:'感官动词·watch sth. doing',part:'watched the yellow water rushing east',note:'watch 后面用 rushing，表示看着河水正在奔流。felt 和 watched 是两个并列的谓语，都用过去式。'})}},
};
module.exports=W;
if(require.main===module)for(const id in W){const o=W[id];const f=R+id+'.js',src=fs.readFileSync(f,'utf8');const w={JINAN_PAPERS:[]};w.window=w;vm.runInNewContext(src,w);const P=w.JINAN_PAPERS[0];const i=src.indexOf('window.JINAN_PAPERS.push(');const head=src.slice(0,i);const same=(head+'window.JINAN_PAPERS.push('+JSON.stringify(P,null,2)+');').trim()===src.trim();
const s=P.sections.find(s=>s.modelEssay&&s.writingGuide);const hit=o.rep.map(()=>0);
const walk=x=>{if(typeof x==='string'){o.rep.forEach(([a,b],k)=>{if(x.includes(a)&&!(b.includes(a)&&x.includes(b))){hit[k]+=x.split(a).length-1;x=x.split(a).join(b)}});return x}if(Array.isArray(x))return x.map(walk);if(x&&typeof x==='object'){for(const k in x)x[k]=walk(x[k]);return x}return x};
walk(s);hit.forEach((h,k)=>{if(!h)bad.push(id+' 没命中：'+o.rep[k][0].slice(0,60))});
for(const en in o.words||{}){const r=s.translation.find(t=>t.en===en);if(!r){bad.push(id+' 无此句 '+en);continue}r.words=o.words[en].map(a=>({w:a[0],pos:a[1],zh:a[2]}))}
if(o.steps)o.steps(s.writingGuide);if(o.extra)o.extra(s);s.writingGuide.task.limit=o.limit;
const g=s.writingGuide.task.given;let body=s.modelEssay;for(const x of g)body=body.replace(x,'');const n=c(body);if(n!==o.n)bad.push(id+' 词数 '+n);
console.log(id,'可还原',same,'词数',n,'命中',hit.join(','));o.out=JSON.stringify(s);
if(process.argv[2]==='write'&&!bad.length&&same)fs.writeFileSync(f,head+'window.JINAN_PAPERS.push('+JSON.stringify(P,null,2)+');\n');
if(process.argv[2]==='show')console.log(s.modelEssay,'\n',[...new Set(o.out.match(/[^"]{0,50}(?:fresh air|scenery|greener campus|all day|together on the|116|small things|everyone to take action now)[^"]{0,50}/g)||[])].join('\n '))}
if(require.main===module)console.log(bad.length?'✗ '+bad.join('\n✗ '):'✓');
