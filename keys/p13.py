p='/tmp/claude-0/s/505180673132/scratchpad/en/pack.js'; s=open(p,encoding='utf8').read()
a="let k=0;for(const t of s.translation)console.log(`${++k}. ${t.heading?'[标题] ':'[第'+t.para+'段] '}"; assert s.count(a)==1
s=s.replace(a,"let k=0,pn=0,lp;for(const t of s.translation)console.log(`${++k}. ${t.heading?'[标题] ':'[第'+(t.para!==lp?(lp=t.para,++pn):pn)+'段] '}")
open(p,'w',encoding='utf8').write(s)
