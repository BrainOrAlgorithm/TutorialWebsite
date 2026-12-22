def r(p,L):
    s=open(p,encoding='utf8').read()
    for a,b in L:
        assert s.count(a)==1,(s.count(a),a);s=s.replace(a,b)
    open(p,'w',encoding='utf8').write(s)
r('c1.js',[
("皮皮是“一天”来的，见第 3 段开头。第二天来的是一只鸟，所以鸟紧跟在皮皮后面。","皮皮来过以后，第二天来的是一只鸟。所以鸟紧跟在皮皮后面。"),
(", ['A|stop working', '意思相反', 'I will continue', 'A 选项说他想停止工作。他说的是“我会继续”。', '停止工作', '我会继续']",""),
("['C|Most children in my class', '指的是', 'Their grandparents care for them', '后面的 Their（他们的）和 them（他们）要有前面的人可以指。C 里的 Most children（大多数孩子）就是这些人。', '我班上的大多数孩子'","['C|Most children', '指的是', 'Their grandparents care for them', '后面的 Their（他们的）和 them（他们）要有前面的人可以指。C 里的 Most children（大多数孩子）就是这些人。', '大多数孩子'"),
])
r('c2.js',[
("[1, 'My friend Ollie came to my house, and I wanted to make a card [[51|for]] my mum.', '我的朋友奥利来到我家，我想给我妈妈做一张贺卡。', 'card|n.|贺卡'],\n[1, 'Ollie made one for his mum, too.', '奥利也给他的妈妈做了一张。', ''],\n[1, 'The cards were beautiful, but we also wanted to find a gift to [[52|go]] with it.', '贺卡很漂亮，但是我们还想找一份礼物来搭配它。', 'gift|n.|礼物;go with|phr.|和……搭配'],",
"[1, 'My friend Ollie came to my house in the morning.', '早上，我的朋友奥利来到我家。', ''],\n[1, 'I wanted to make a card [[51|for]] my mum, and Ollie wanted to do the same.', '我想给我妈妈做一张贺卡，奥利也想这样做。', 'card|n.|贺卡;do the same|phr.|做同样的事'],\n[1, 'My card was beautiful, but I also wanted to find a gift to [[52|go]] with it.', '我的贺卡很漂亮，但是我还想找一份礼物来搭配它。', 'beautiful|adj.|漂亮的;gift|n.|礼物;go with|phr.|和……搭配'],"),
("['____', '做给谁', '3@my mum'","['____', '做给谁', '4@my mum'"),
("['____', '同样的说法', 'made one for his mum', '下一句说奥利也给他的妈妈做了一张，用的就是 for。one（一张）指的是贺卡。', '', '给他的妈妈做了一张']","['____', '说明送给谁', \"the day before Mother's Day\", '这一天是母亲节的前一天。母亲节是给妈妈过的节日，所以贺卡是做来送给妈妈的。', '', '母亲节的前一天']"),
("他们想找一份礼物，和贺卡一起送，go with it","他想找一份礼物，和贺卡一起送，go with it"),
("['我是莉莉。', '这里是莉莉。', '那是莉莉。', '我是莉莉。']","['我是莉莉。', '这里是莉莉。', '那是莉莉。', '这是莉莉。']"),
("'莉莉回答很热，说的是天气。'","'莉莉回答很热，说的是天气。所以妈妈问的也是天气。'"),
("k: \"问天气：How's the weather in …?\"","k: \"问天气：How's the weather?\""),
("['A|three times a week', '回答这个问题', 'How often do you exercise', 'How often 问的是“多久一次”，要回答多长时间里有几次。three times a week 是“每周三次”。', '每周锻炼三次'","['A|three times', '回答这个问题', 'How often do you exercise', 'How often 问的是“多久一次”，要回答次数。three times 是“三次”，说的就是次数。', '三次'"),
("['A|three times', '正好是三天', 'Monday, Wednesday and Friday', '莉莉接着说，她星期一、星期三和星期五去跑步。一周里正好是三次。', '三次'","['A|a week', '一周里这三天', 'Monday, Wednesday and Friday', '莉莉接着说，她星期一、星期三和星期五去跑步。a week 是“每周”，一周里正好有三次。', '每周'"),
("'猫不会种花。'","'猫不会种花。它们嘴里都是花，说明是在吃。'"),
("'猫正在吃花，所以枝条上的花变少了。'","'前面说猫正在吃花。花被吃掉了很多，所以枝条上剩下的很少。'"),
("k: \"代词：to one's surprise 令某人吃惊的是\"","k: \"their 他们的，后面跟名词\""),
])
