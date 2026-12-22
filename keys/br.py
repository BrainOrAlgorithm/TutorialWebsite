import re,glob
R='/home/user/tw-site/papers/'
def join(m):
    L=[x.strip() for x in re.split(r'\\n\s*',m.group(0))]
    L=[re.sub(r'^\{\s*','',x) for x in L]; tail=''
    k=re.search(r'[。；，]$',L[-1])
    if k: tail=k.group(0); L[-1]=L[-1][:-1]
    L=[re.sub(r'\s*[，,；;]\s*$','',x) for x in L]; L=[re.sub(r'\s+([①②③])',r' \1',x) for x in L]
    if tail=='，' : tail='，'
    return '{ '+'，'.join(L)+' }'+tail
n=0
for f in ['jn-8-math-a-shizhong-mid-2025.js','jn-9-math-b-changqing-ym2-2025.js']:
    s=open(R+f,encoding='utf8').read()
    s,k=re.subn(r'\{ [^{}"\\]+(?:\\n\s*\{ [^{}"\\]+)+',join,s); n+=k
    for a,b in [('已知 { x = 1，y = 2 是','已知 { x = 1，y = 2 } 是'),('{ x + y = 100，2(x - 10) = y + 10','{ x + y = 100，2(x - 10) = y + 10 }'),('{ x + y = 100，2(x + 10) = y - 10','{ x + y = 100，2(x + 10) = y - 10 }'),('{ x + y = 100，x - 10 = 2(y + 10)','{ x + y = 100，x - 10 = 2(y + 10) }'),('{ x + y = 100，x + 10 = 2(y - 10)','{ x + y = 100，x + 10 = 2(y - 10) }'),('{ y = x + 3，y = mx + n 的','{ y = x + 3，y = mx + n } 的'),('{ x = -1，y = 2','{ x = -1，y = 2 }'),('{ x = x₀，y = y₀ 一','{ x = x₀，y = y₀ } 一'),('{ x = 3，y = -6','{ x = 3，y = -6 }'),('(1 + x)/2 ≥ 2x/3，并写','(1 + x)/2 ≥ 2x/3 }，并写')]:
        if re.search(re.escape(a)+r'(?! *\})',s): s=re.sub(re.escape(a)+r'(?! *\})',lambda m:b,s); n+=1
    open(R+f,'w',encoding='utf8').write(s)
print(n)
