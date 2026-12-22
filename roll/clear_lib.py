import sys
def run(pid, text):
    p=f"/home/user/tw-site/analysis/{pid}.js"; s=open(p,encoding="utf8").read(); L=[l for l in text.strip("\n").split("\n") if l.strip()]
    assert len(L)%2==0, len(L)
    bad=0; E=[]
    for a,b in zip(L[::2],L[1::2]):
        assert a[:2]=="- " and b[:2]=="+ ", (a[:40],b[:40])
        o,n=a[2:].replace("\\","\\\\"),b[2:].replace("\\","\\\\"); c=s.count(o)
        if c!=1: bad+=1; print(f"出现 {c} 次：{a[2:80]}")
        E.append((o,n))
    if bad: sys.exit(f"{pid} 有 {bad} 条对不上，没有写文件")
    for o,n in E:
        if s.count(o)!=1: sys.exit(f"改的过程中对不上：{o[:60]}")
        s=s.replace(o,n)
    open(p,"w",encoding="utf8").write(s); print(pid,"改了",len(E),"处")
