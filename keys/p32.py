import re
p='papers/jn-9-math-a-gaoxin-dec-2026.js'; s=open(p,encoding='utf-8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(a,s.count(a)); s=s.replace(a,b)
r('点 P(xP, yP) 是该函数图象上一点，当 0 ≤ xP ≤ 4 时，yP ≤ -3，','点 $P(x_P,\\\\,y_P)$ 是该函数图象上一点，当 $0\\\\le x_P\\\\le 4$ 时，$y_P\\\\le -3$，')
r('"q": "当 0 ≤ xP ≤ 4 时，yP ≤ -3"','"q": "当 $0\\\\le x_P\\\\le 4$ 时，$y_P\\\\le -3$"')
L=s.split('\n')
for i,l in enumerate(L):
    if 'xP' in l and '"analysis"' in l:
        l=l.replace('mxP²','m·x²').replace('4m²xP','4m²x').replace('mxP(xP - 4m)','mx(x - 4m)').replace('任意 xP ∈ [0, 4]','任意 0 ≤ x ≤ 4').replace('当 xP = 0','当 x = 0').replace('由 yP ≤','由 y ≤').replace('m·x²','mx²')
        l=l.replace('xP','x').replace('yP','y')
        assert 'xP' not in l and 'yP' not in l,l; L[i]=l
s='\n'.join(L); open(p,'w',encoding='utf-8').write(s)
p='papers/jn-8-phy-a-lixia-fin-2026.js'; s=open(p,encoding='utf-8').read()
s=re.sub(r'(?<![A-Za-z])m1(?![0-9A-Za-z])','m₁',s); s=re.sub(r'(?<![A-Za-z])m2(?![0-9A-Za-z])','m₂',s)
s=s.replace('偏大；m₁",','偏大；m₁", "偏大；m1",')
open(p,'w',encoding='utf-8').write(s)
