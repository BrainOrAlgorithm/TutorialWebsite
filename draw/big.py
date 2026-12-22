import sys
from PIL import Image,ImageDraw,ImageFont
B='/tmp/claude-0/s/505180673132/scratchpad/draw/'
L={l.split('\t')[0]:l.rstrip('\n').split('\t') for fn in('list.txt','rest.txt') for l in open(B+fn) if l.strip()}
ids=sys.argv[2].split(',');F=ImageFont.load_default(size=16);W=300
sh=Image.new('RGB',(5*W,((len(ids)+4)//5)*W),'white');d=ImageDraw.Draw(sh)
for j,i in enumerate(ids):
    im=Image.open(L[i][3]).convert('RGBA');bg=Image.new('RGBA',im.size,'white');bg.alpha_composite(im);im=bg.convert('RGB');im=im.resize((int(im.width*min(290/im.width,255/im.height)),int(im.height*min(290/im.width,255/im.height))))
    x,y=(j%5)*W,(j//5)*W;sh.paste(im,(x+5,y+40));d.text((x+5,y+2),i,fill='red',font=F);d.text((x+48,y+2),L[i][4][:34],fill='black',font=F);d.text((x+48,y+20),L[i][4][34:68],fill='black',font=F)
sh.save(B+sys.argv[1])
