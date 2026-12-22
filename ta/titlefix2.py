import re,glob
R='/home/user/tw-site/papers/'; n=0
K=r'((?:"(?:title|plainTitle|subtitle)"|\b(?:title|plainTitle|subtitle))\s*:\s*"[^"\n]*?'
L=[(K+r'情[境景]运用)（[^（）"\n]*(?:1:1|原卷)[^（）"\n]*）([^"\n]*")',r'\1（看图写句子）\2'),
(K+r')（[^（）"\n]*看图补全对话[^（）"\n]*原卷[^（）"\n]*）([^"\n]*")',r'\1（看图补全对话）\2'),
(K+r')（含第7题1:1原卷篇章结构图辨析）([^"\n]*")',r'\1\2'),
(K+r')（配有5幅1:1原卷原图）([^"\n]*")',r'\1\2')]
for f in sorted(glob.glob(R+'*.js')):
    s=open(f,encoding='utf-8').read(); t=s
    for a,b in L:
        t,k=re.subn(a,b,t); n+=k
    if t!=s: open(f,'w',encoding='utf-8').write(t); print(f.split('/')[-1])
print(n)
