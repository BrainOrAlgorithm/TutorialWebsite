R='/home/user/tw-site/'
def ed(f,rs):
    s=open(R+f,encoding='utf8').read()
    for a,b in rs:
        assert s.count(a)==1,(f,s.count(a),a[:70]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf8').write(s)
s=open(R+'assets/fonts/fonts.css',encoding='utf8').read()
if 'QC Inter Quote' not in s:
    s=s.rstrip('\n')+'\n/* 英文句子里的弯引号、撇号、省略号：用窄的西文字形 */\n@font-face{font-family:"QC Inter Quote";font-weight:100 900;font-display:swap;src:url(inter-latin-normal.woff2) format("woff2");unicode-range:U+2018-201D,U+2026}\n'
    open(R+'assets/fonts/fonts.css','w',encoding='utf8').write(s)
ed('site.css',[
('--body: var(--en); --ana: var(--en-in); } .exam-workspace[data-subject="英语"][data-font="sans"] { --body: var(--ui); --ana: var(--ui); }',
 '--body: var(--en); --ana: var(--en-in); --only: var(--en); } .exam-workspace[data-subject="英语"][data-font="sans"] { --body: "QC Inter Quote", var(--ui); --ana: var(--ui); --only: "QC Inter Quote", var(--ui); }\n.exam-workspace[data-subject="英语"] :is(.x-ana, .x-ans) [lang="en"] { font-family: var(--only); }'),
('.x-ans .en-ansx, .x-ans .en-ansx > * {','.x-ans .en-ansx, .x-ans .en-ansx > :not([lang="en"]) {')])
