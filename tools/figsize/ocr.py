# 量每张配图里的字有多高（换算成字号，单位：原图像素），再量四周白边。用法：figocr.py <清单> <第几份> <一共几份> <输出.jsonl> [最多几张]
import sys,json,os,time,re,cv2,numpy as np
cv2.setNumThreads(1)
from rapidocr_onnxruntime import RapidOCR
lst,part,parts,out=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]; lim=int(sys.argv[5]) if len(sys.argv)>5 else 10**9
fs=[x for i,x in enumerate(open(lst).read().split('\n')) if x and i%parts==part][:lim]
done=set(json.loads(l)['f'] for l in open(out)) if os.path.exists(out) else set()
import onnxruntime as ort
_S=ort.InferenceSession
def S1(*a,**k):
    o=ort.SessionOptions(); o.intra_op_num_threads=1; o.inter_op_num_threads=1; o.log_severity_level=3
    if len(a)>1: a=(a[0],o)+a[2:]
    else: k['sess_options']=o
    return _S(*a,**k)
ort.InferenceSession=S1
import rapidocr_onnxruntime.utils as U
if hasattr(U,'InferenceSession'): U.InferenceSession=S1
ocr=RapidOCR()
han=re.compile('[\u4e00-\u9fff]'); tall=re.compile('[A-Z0-9bdfhklt]')
def em(g,b,t):
    x0,y0=np.min(b,0); x1,y1=np.max(b,0); x0,y0,x1,y1=max(0,int(x0)),max(0,int(y0)),int(x1)+1,int(y1)+1
    if y1-y0>1.6*(x1-x0) and len(t)>1: # 竖排
        w=x1-x0; return w/1.25
    c=g[y0:y1,x0:x1]
    if c.size<16: return None
    lo,hi=np.percentile(c,2),np.percentile(c,98)
    if hi-lo<40: return None
    dark=c<(lo+hi)/2
    if dark.mean()>.5: dark=~dark
    # 去掉贯穿整格的线
    rows=dark.mean(1); dark[rows>.9]=False
    r=np.where(dark.sum(1)>0)[0]
    if len(r)<4: return None
    # 取最长的连续墨迹段
    seg=[];s=r[0];p=r[0]
    for v in r[1:]:
        if v-p>max(2,.12*(y1-y0)): seg.append((s,p)); s=v
        p=v
    seg.append((s,p)); h=sum(b-a+1 for a,b in seg if b-a+1>.12*(y1-y0)) if han.search(t) else max(b-a+1 for a,b in seg)
    if han.search(t): h=max(r[-1]-r[0]+1,1)
    return h/(.92 if han.search(t) else .74 if tall.search(t) else .55)
t0=time.time()
with open(out,'a') as o:
    for f in fs:
        if f in done: continue
        im=cv2.imdecode(np.fromfile(f,np.uint8),cv2.IMREAD_UNCHANGED)
        if im is None: o.write(json.dumps({'f':f,'err':1})+'\n'); continue
        if im.ndim==3 and im.shape[2]==4:
            a=im[:,:,3:4]/255.; im=(im[:,:,:3]*a+255*(1-a)).astype(np.uint8)
        if im.ndim==2: im=cv2.cvtColor(im,cv2.COLOR_GRAY2BGR)
        H,W=im.shape[:2]; g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY)
        ink=g<235; ys=np.where(ink.sum(1)>0)[0]; xs=np.where(ink.sum(0)>0)[0]
        box=[int(xs[0]),int(ys[0]),int(xs[-1])+1,int(ys[-1])+1] if len(xs) and len(ys) else [0,0,W,H]
        hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV); photo=float(((g>40)&(g<225)).mean())
        # 太小的图先放大，太大的图先缩小，识别才稳
        k=1.0; m=max(H,W)
        if m<700: k=min(3,700/m)
        elif m>1600: k=1600/m
        im2=cv2.resize(im,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC if k>1 else cv2.INTER_AREA) if k!=1 else im
        pad=24; im2=cv2.copyMakeBorder(im2,pad,pad,pad,pad,cv2.BORDER_CONSTANT,value=(255,255,255))
        try: r,_=ocr(im2)
        except Exception as e: r=None
        L=[]
        for b,t,c in (r or []):
            if float(c)<.5 or not t.strip(): continue
            bb=(np.array(b)-pad)/k; e=em(g,bb,t)
            if e: L.append([t[:24],round(e,1),round(float(c),2)]+[int(v) for v in (*bb.min(0),*bb.max(0))])
        o.write(json.dumps({'f':f,'w':W,'h':H,'box':box,'ph':round(photo,3),'t':L},ensure_ascii=False)+'\n'); o.flush()
print(part,len(fs),round(time.time()-t0,1))
