p='/tmp/claude-0/s/505180673132/scratchpad/essay/w4.js';s=open(p,encoding='utf8').read()
for a,b,n in [("What's more, you can take a boat ride, taste local snacks in the old streets, and enjoy the lantern shows at night.","What's more, you can take a boat ride, taste local snacks, and enjoy the lantern shows at night.",1),
("而且，你可以坐船游一圈，在老街上尝尝当地的小吃，晚上再看看花灯表演。","而且，你可以坐船游一圈，尝尝当地的小吃，晚上再看看花灯表演。",1),
("'taste local snacks in the old streets','在老街上尝尝当地的小吃'","'taste local snacks','尝尝当地的小吃'",1),
("6 句，81 词","6 句，79 词",1),("3 句，19 词","3 句，20 词",1),("正文 128 词","正文 127 词",3)]:
    assert s.count(a)==n,(a,s.count(a));s=s.replace(a,b)
open(p,'w',encoding='utf8').write(s)
