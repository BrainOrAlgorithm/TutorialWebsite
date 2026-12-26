# 补量：图里只有零星字母（几何图的 A、B、C）时，文字识别常常漏掉，用连通块找大小相近的单个字母
import sys,json,cv2,numpy as np
cv2.setNumThreads(1)
def load(f):
    im=cv2.imdecode(np.fromfile(f,np.uint8),cv2.IMREAD_UNCHANGED)
    if im is None: return None
    if im.ndim==3 and im.shape[2]==4:
        a=im[:,:,3:4]/255.; im=(im[:,:,:3]*a+255*(1-a)).astype(np.uint8)
    return im if im.ndim==2 else cv2.cvtColor(im,cv2.COLOR_BGR2GRAY)
def letters(f):
    g=load(f)
    if g is None: return None
    H,W=g.shape; up=1
    if max(H,W)<500: up=2; g=cv2.resize(g,None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC); H,W=g.shape
    b=(g<150).astype(np.uint8)
    n,lab,st,_=cv2.connectedComponentsWithStats(b,connectivity=8)
    c=[]
    for x,y,w,h,a in st[1:]:
        if h<12*up/ (1 if up>1 else 1) and h<14: continue
        if h>.2*H and h>90: continue
        if not(.3<=w/h<=1.5): continue
        d=a/(w*h)
        if not(.1<=d<=.62): continue
        c.append((x,y,w,h,d))
    if not c: return []
    # 单独站着：四周一圈是空白
    ok=[]
    for x,y,w,h,d in c:
        m=max(2,int(.1*h)); x0,y0,x1,y1=max(0,x-m),max(0,y-m),min(W,x+w+m),min(H,y+h+m)
        ring=b[y0:y1,x0:x1].sum()-b[y:y+h,x:x+w].sum()
        if ring<=.12*(x1-x0): ok.append(h)
    ok.sort()
    # 最大的一群高度相近（±14%）的
    best=[]
    for i,h in enumerate(ok):
        k=[v for v in ok[i:] if v<=h*1.28]
        if len(k)>len(best): best=k
    if len(best)<3: return []
    return [round(float(np.median(best))/up/.71,1),len(best)]
if __name__=='__main__':
    lst,part,parts,out=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
    with open(out,'w') as o:
        for i,f in enumerate(open(lst).read().split('\n')):
            if f and i%parts==part: o.write(json.dumps([f,letters(f)])+'\n')
