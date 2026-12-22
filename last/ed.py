import re
def ed(p,L):
    s=open(p,encoding='utf8').read()
    for q,a,b in L:
        i=s.index(f"\n[{q}, '");m=re.search(r"[,\s]k: ['\"]",s[i:]);j=i+m.start();seg=s[i:j]
        assert seg.count(f"'{a}'")==1,(q,a,seg.count(f"'{a}'"));s=s[:i]+seg.replace(f"'{a}'",f"'{b}@{a}'")+s[j:]
    open(p,'w',encoding='utf8').write(s)
ed('c1.js',[(31,'electronic pickled vegetables',4),(41,'the children',5),(42,'Rao says',9)])
ed('c2.js',[(48,'Yes',7),(51,'my mum',3),(52,'some flowers',6),(60,'flowers',25),(65,'day',36),(65,'unusual',36),(67,'to the piano',9),(69,'sing a song',11),(71,'sang',14),(72,'good',15),(74,'can',20)])
s=open('c4.js',encoding='utf8').read();s=s.replace('全文 109 词','全文 110 词').replace('约 56 词','约 57 词');open('c4.js','w',encoding='utf8').write(s)
