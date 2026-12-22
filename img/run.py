# 全站 PNG 无损压缩：每张压完解码对比，像素完全一样才替换；先写临时文件再换名
import os,io,sys,time,oxipng
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
R='/home/user/tw-site/assets';LOG='/tmp/claude-0/s/505180673132/scratchpad/img/done.txt'
def go(p):
    try:
        b=open(p,'rb').read();o=oxipng.optimize_from_memory(b,level=4,strip=oxipng.StripChunks.safe())
        if len(o)>=len(b)*0.98: return p,len(b),len(b),'keep'
        A=Image.open(io.BytesIO(b));B=Image.open(io.BytesIO(o))
        if A.size!=B.size or A.convert('RGBA').tobytes()!=B.convert('RGBA').tobytes() or A.info.get('dpi')!=B.info.get('dpi'): return p,len(b),len(b),'DIFF'
        t=p+'.tmp';open(t,'wb').write(o);os.replace(t,p);return p,len(b),len(o),'ok'
    except Exception as e: return p,0,0,'ERR '+repr(e)[:80]
if __name__=='__main__':
    done=set(l.split('\t')[0] for l in open(LOG)) if os.path.exists(LOG) else set()
    L=[os.path.join(d,f) for d,_,fs in os.walk(R) for f in fs if f.endswith('.png')];L=[x for x in L if x not in done];L.sort(key=os.path.getsize,reverse=True)
    with ProcessPoolExecutor(int(sys.argv[1])) as e,open(LOG,'a') as g:
        for r in e.map(go,L,chunksize=4): g.write('\t'.join(map(str,r))+'\n');g.flush()
    print('done')
