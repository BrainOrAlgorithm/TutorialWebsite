import re
B='/home/user/tw-site/'
def ed(f,L):
    s=open(B+f,encoding='utf8').read()
    for a,b,n in L:
        assert s.count(a)==n,(f,s.count(a),a); s=s.replace(a,b)
    open(B+f,'w',encoding='utf8').write(s)
ed('papers/jn-9-eng-a-huaiyin-fin-2026.js',[('团队的成功取决于的不只是这一点。"','团队的成功不只取决于这一点。"',2)])
ed('data/en/jn-9-eng-a-huaiyin-fin-2026.js',[('团队的成功取决于的不只是这一点','团队的成功不只取决于这一点',1)])
ed('papers/jn-9-eng-a-licheng-fin-2026.js',[('"如果你又累又饿，就更难集中注意力了。"','"如果你累了或者饿了，就更难集中注意力了。"',1),('买外套，突然发现钱包不见了。"','买外套，发现钱包不见了。"',1)])
ed('papers/jn-9-eng-a-shizhong-fin-2026.js',[('每个周末都有大约五十生在那里训练','每个周末都有大约五十名师生在那里训练',1)])
