p='/tmp/claude-0/s/505180673132/scratchpad/essay/w4.js';s=open(p,encoding='utf8').read()
for a,b,n in [("今年夏天，你在找一个又凉快又好玩的地方吗？","今年夏天，你在找一个凉爽又好玩的地方吗？",1),("'在找一个又凉快又好玩的地方'","'在找一个凉爽又好玩的地方'",1),("我很愿意陪你一起练。","我很愿意陪你一起练习。",1),("'我很愿意陪你一起练'","'我很愿意陪你一起练习'",1)]:
    assert s.count(a)==n,(a,s.count(a));s=s.replace(a,b)
open(p,'w',encoding='utf8').write(s)
