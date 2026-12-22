from PIL import Image,ImageDraw,ImageFont
import os
B='/tmp/claude-0/s/505180673132/scratchpad/draw/'
L=[l.rstrip('\n').split('\t') for l in open(B+'rest.txt')]
seen={};U=[]
for l in L:
    if l[3] in seen: continue
    seen[l[3]]=1;U.append(l)
print(len(U));n=0
F=ImageFont.load_default(size=15)
for i in range(0,len(U),54):
    sh=Image.new('RGB',(9*172,6*172),'white');d=ImageDraw.Draw(sh)
    for j,l in enumerate(U[i:i+54]):
        im=Image.open(l[3]).convert('RGBA');bg=Image.new('RGBA',im.size,'white');bg.alpha_composite(im);im=bg.convert('RGB');im.thumbnail((164,150));x,y=(j%9)*172,(j//9)*172
        sh.paste(im,(x+4,y+18));d.text((x+4,y),l[0],fill='red',font=F)
    sh.save(f'{B}r{n:02d}.png');n+=1
print(n)
