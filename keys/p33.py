p='/home/user/tw-site/papers/jn-9-math-a-gaoxin-dec-2026.js'; s=open(p,encoding='utf-8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a)); s=s.replace(a,b)
X='x<sub>P</sub>'; Y='y<sub>P</sub>'
r('点 $P(x_P,\\\\,y_P)$ 是该函数图象上一点，当 $0\\\\le x_P\\\\le 4$ 时，$y_P\\\\le -3$，',f'点 P({X}, {Y}) 是该函数图象上一点，当 0 ≤ {X} ≤ 4 时，{Y} ≤ -3，')
r('"q": "当 $0\\\\le x_P\\\\le 4$ 时，$y_P\\\\le -3$"',f'"q": "当 0 ≤ {X} ≤ 4 时，{Y} ≤ -3"')
open(p,'w',encoding='utf-8').write(s)
