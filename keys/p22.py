p='/tmp/claude-0/s/505180673132/scratchpad/mr/fix.js'; s=open(p,encoding='utf8').read()
a="图没问题就不写 figures。\n"; assert s.count(a)==1
s=s.replace(a,"图没问题就不写 figures。改过或新画的图都要看一遍：node ${D}/figs.js ${D}/${p.id}/patch.js ${D}/${p.id}/new.png，再读这张图，看字母压不压线、位置对不对、有没有出画布。\n"); open(p,'w',encoding='utf8').write(s)
