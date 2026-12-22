from PIL import Image,ImageDraw,ImageFont
f='/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc'
F=ImageFont.truetype(f,30);G=ImageFont.truetype(f,23);D='/home/user/tw-site/assets/exams/'
L=[('eng8a-hy-fin-2026','q76','八上槐荫期末 第76题','She went to the park with her grandparents.'),('eng8a-hy-fin-2026','q77','八上槐荫期末 第77题','Could you please sweep the floor?'),('eng8a-hy-fin-2026','q78','八上槐荫期末 第78题','We should cut up the tomatoes.'),('eng8a-hy-fin-2026','q80','八上槐荫期末 第80题','What will the future be like?'),('eng8b-hy-mid-2026','q76','八下槐荫期中 第76题','I like to go skiing.'),('eng8b-hy-mid-2026','q80','八下槐荫期中 第80题','I argued with my friends.'),('eng8b-gx-fin-2026','q77','八下高新期末 第77题','I can sort waste.')]
W=560;H=770;sh=Image.new('RGB',(4*W+30,2*H+20),'white');d=ImageDraw.Draw(sh)
for i,(a,q,t,ans) in enumerate(L):
    x=20+(i%4)*W;y=16+(i//4)*H
    d.text((x+14,y+4),t,font=F,fill='#222');d.text((x+14,y+46),'答案：'+ans,font=G,fill='#1f6f8b')
    o=Image.open(D+a+'/'+q+'.png').convert('RGB');o.thumbnail((150,150));n=Image.open(D+f'{a}/{q}_redraw.png').convert('RGB').resize((510,510),Image.LANCZOS)
    sh.paste(n,(x+14,y+86));sh.paste(o,(x+374,y+604));d.text((x+190,y+666),'原来的图 →',font=G,fill='#888')
sh.save('/tmp/claude-0/s/505180673132/scratchpad/draw/重画的7张图.png')
