p='/home/user/tw-site/tools/check_analysis.js'; s=open(p,encoding='utf8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a); s=s.replace(a,b)
r('不相符|不合理|不准确|不能|不可能|不适合/.test','不相符|不合理|不准确|不能|不可能|不适合|无法|不一定|不成立|不匹配|不构成|(?<!但)不是|无关|不受|不做功|算错/.test')
r('不可能[^，。；]{0,24}|不适合[^，。；]{0,30}|不当)','(?:不可能|不适合|无法|不属于|不符合)[^，。；]{0,30}|(?:不一定|不构成|不受|(?<!但)不是)[^，。；]{0,16}|不成立|不匹配|无关|不做功的过程|不当)')
open(p,'w',encoding='utf8').write(s)
