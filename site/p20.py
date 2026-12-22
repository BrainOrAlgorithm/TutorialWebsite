R='/home/user/tw-site/'
def ed(f,rs):
    s=open(R+f,encoding='utf8').read()
    for a,b in rs: print(f[-34:],s.count(a),a[:30]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf8').write(s)
for f in ('papers/','data/en/'): ed(f+'jn-9-eng-b-tianqiao-mock2-2026.js',[('二手电动车','二手电动自行车'),('下了很大工夫','费了很大的力气')])
ed('papers/jn-9-eng-b-gaoxin-mock2-2026.js',[('9:00 a.m..','9:00 a.m.')])
for f in ('papers/','data/en/'): ed(f+'jn-9-eng-b-huaiyin-mock2-2026.js',[('you need both to be great','You need both to be great')])
