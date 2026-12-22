B='/home/user/tw-site/'
def ed(p,L):
    s=open(B+p,encoding='utf8').read()
    for a,b,n in L:
        assert s.count(a)>=1 if n is None else s.count(a)==n,(p,s.count(a),a); s=s.replace(a,b)
    open(B+p,'w',encoding='utf8').write(s)
ed('papers/jn-9-cn-b-licheng-ym1-2026.js',[('小迁旌节','小迂旌节',None),('中冷','中泠',None),('小移旌节登上凌风亭','稍稍绕道、登上凌风亭',None)])
ed('analysis/jn-9-cn-b-licheng-ym1-2026.js',[('把“中冷水”译成“中等冷的水”，没有看注释⑧。','把“泠”（líng，两点水旁加“令”）看成“冷”，写成“中冷泉”。',1),('小迁旌节','小迂旌节',None),('中冷','中泠',None),
 ('不妨让仪仗稍稍移动，登上高处，迎着风远望。','不妨让车马稍稍绕个道，登上凌风亭，迎着风远望。',1),
 ('{ w: "迁", zh: "移动" }','{ w: "迂", zh: "yū，绕道，绕远路" }',1),
 ('这里指陆游一行" }','这里指陆游一行" }, { w: "凌风", zh: "指凌风亭，在福建，诗人在那里做官时修的" }',1),
 ('“上凌风”是登高迎风，很洒脱。','“上凌风”是登上凌风亭，迎着风远望，很洒脱。',1),
 ('“上凌风”，登高迎着风，眼前很开阔。','“上凌风”，登上凌风亭，迎着风远望，眼前很开阔。',1)])
s=open(B+'illustrations-hd-overrides.js',encoding='utf8').read()
a='第5题选项B：围棋子非对称摆放图形'; assert s.count(a)==1; s=s.replace(a,'第5题选项B：围棋子中心对称摆放图形'); open(B+'illustrations-hd-overrides.js','w',encoding='utf8').write(s)
