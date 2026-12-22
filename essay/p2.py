p='/tmp/claude-0/s/505180673132/scratchpad/essay/w5.js';s=open(p,encoding='utf8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a));s=s.replace(a,b)
r("""['沿着河边走着，我们享受着清新的空气和美丽的风景。','走在河边，我们吹着凉爽的风，看着黄色的河水向东奔流。'],
""","""['沿着河边走着，我们享受着清新的空气和美丽的风景。','走在河边，我们吹着凉爽的风，看着黄色的河水向东奔流。'],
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
""")
r("""['east','adv.','向东']]}},
};""","""['east','adv.','向东']]},extra:s=>{const g=s.writingGuide,V=g.keyVocab,i=V.findIndex(v=>v.w==='fresh air'),j=V.findIndex(v=>v.w==='scenery');V[i]={w:'watch sth. doing',pos:'phr.',zh:'看着……正在做某事',inEssay:'watched the yellow water rushing east',inEssayZh:'看着黄色的河水向东奔流'};V[j]={w:'rush',pos:'v.',zh:'奔流；冲',inEssay:'rushing east',inEssayZh:'向东奔流'};s.translation.find(t=>t.en.startsWith('Walking along the river')).grammar.push({g:'感官动词·watch sth. doing',part:'watched the yellow water rushing east',note:'watch 后面用 rushing，表示看着河水正在奔流。felt 和 watched 是两个并列的谓语，都用过去式。'})}},
};""")
r("""一眼就能看清三个要点'],""","""一眼就能看清三个要点'],['正文续写控制在 100–120 词（示范文正文恰为 116 词）','正文按 90 到 110 词写（范文正文 110 词）'],""")
r("""最后对着图看一遍最保险。'})}},""","""最后对着图看一遍最保险。'})},extra:s=>{const T=s.translation;if(!T.some(t=>t.en==='Yours,')){const n=Math.max(...T.map(t=>t.para))+1;T.push({para:n,en:'Yours,',zh:'你的朋友，',words:[]},{para:n,en:'Li Hua',zh:'李华',words:[]})}}},""")
r("""['正文 116 词（不含已给开头）','正文 110 词（不含题目已给出的开头）'],""","""['正文 116 词（不含已给开头）','正文 110 词（不含题目已给出的开头）'],['正文写 100–120 词最佳（范文正文 116 词）','正文按 90 到 110 词写（范文正文 110 词）'],['内容要点 · 全面闭环（一档满分基准）','内容要点 · 一条不少'],""")
open(p,'w',encoding='utf8').write(s)
p='/tmp/claude-0/s/505180673132/scratchpad/essay/w4.js';s=open(p,encoding='utf8').read()
r("再自己补一条，比如山里的风景或者农家饭。'","再自己补一条，比如山里的风景或者农家饭。例如：Zhujiayu Village has a history of over 600 years, and the houses, roads and bridges there are all made of stone.（朱家峪村有六百多年的历史，那里的房子、路和桥都是用石头建的。）'")
open(p,'w',encoding='utf8').write(s)
p='/tmp/claude-0/s/505180673132/scratchpad/essay/w4run.js';s=open(p,encoding='utf8').read()
r("delete s.handout;","if(id==='jn-9-eng-b-jiyang-mock2-2026')delete s.handout;")
open(p,'w',encoding='utf8').write(s)
