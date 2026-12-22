B='/home/user/tw-site/'
def ed(f,L):
    s=open(B+f,encoding='utf8').read()
    for a,b,n in L:
        assert s.count(a)==n,(f,s.count(a),a); s=s.replace(a,b)
    open(B+f,'w',encoding='utf8').write(s)
ed('data/en/jn-9-eng-a-huaiyin-fin-2026.js',[('意思和标题一致。","不只是","不止是领导者"]','意思和标题一致。","不只","不止是领导者"]',1)])
ed('papers/jn-9-eng-a-tianqiao-fin-2026.js',[('顾景舟，一位中国紫砂艺术大师，','顾景舟，中国紫砂艺术的一位杰出大师，',1),('我们越喜欢某样东西，它就会没完没了地给我们推送越多类似的话题。','我们越喜欢某样东西，它就越会没完没了地给我们推送类似的话题。',1),('因为你总是局限于少数几个让你感兴趣的话题。','因为你总是局限于少数几个特定的、让你感兴趣的话题。',1)])
