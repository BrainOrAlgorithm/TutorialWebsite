import os,random,io,time,oxipng
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
R='/home/user/tw-site/assets'
L=[os.path.join(d,f) for d,_,fs in os.walk(R) for f in fs if f.endswith('.png')]
random.seed(3);S=random.sample(L,48)
def go(p):
    b=open(p,'rb').read();o=oxipng.optimize_from_memory(b,level=3,strip=oxipng.StripChunks.safe())
    im=Image.open(io.BytesIO(b));same=im.convert('RGBA').tobytes()==Image.open(io.BytesIO(o)).convert('RGBA').tobytes()
    w=io.BytesIO();im.convert('RGBA' if 'A' in im.mode or 'transparency' in im.info else 'RGB').save(w,'webp',lossless=True,quality=70,method=4)
    return len(b),len(o),len(w.getvalue()),same,im.mode,im.size
if __name__=='__main__':
    t=time.time()
    with ProcessPoolExecutor(3) as e: r=list(e.map(go,S))
    print(len(L),'files',sum(os.path.getsize(x) for x in L)/1e6,'MB; sample',sum(x[0] for x in r)/1e6,'oxipng',sum(x[1] for x in r)/sum(x[0] for x in r),'webp',sum(x[2] for x in r)/sum(x[0] for x in r),'same',all(x[3] for x in r),time.time()-t)
    print(max(x[5][0] for x in r),sorted(x[5][0] for x in r)[24]); from collections import Counter;print(Counter(x[4] for x in r))
