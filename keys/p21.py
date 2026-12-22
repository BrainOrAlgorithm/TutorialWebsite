p='/tmp/claude-0/s/505180673132/scratchpad/mr/fix.js'; s=open(p,encoding='utf8').read()
a="|| '（没有）'}。\n"; assert s.count(a)==1
s=s.replace(a,"|| '（没有）'}${p.exam ? `；原卷配图 ${p.exam.map((n) => `/tmp/claude-0/s/505180673132/scratchpad/roll/${p.id}/fig_${n}.png`).join('、')}` : ''}。\n${p.exam ? '　这套精讲现在一张图解都没有：照写作要求里“必须配图”的规定，给几何、函数压轴、动点、折叠、作图、统计等题补画 figures（先看原卷配图，位置和字母要和原图一致），画完按写作要求里的办法看一遍图再交。\\n' : ''}")
open(p,'w',encoding='utf8').write(s)
