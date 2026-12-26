# 把 ocr.py、letters.py 量出来的合成 tools/figsize.json。用法：python tools/figsize/merge.py <放 o*.jsonl 和 cc*.jsonl 的目录>
# 已经在 figsize.json 里、这次没有重新量的图，原样保留
import json,glob,os,sys,numpy as np
S=sys.argv[1].rstrip('/')+'/'; OUT=os.path.join(os.path.dirname(__file__),'..','figsize.json')
cc={}
for f in sorted(glob.glob(S+'cc*.jsonl')):
  for l in open(f):
    try: a=json.loads(l); cc[a[0]]=a[1]
    except Exception: pass
D=json.load(open(OUT)) if os.path.exists(OUT) else {}
def summ(w,h,t,c):
    L=[]
    for x in t:
        txt,e,cf=x[0],x[1],x[2]
        if e<6 or e>.45*max(h,1): continue
        if not any(ch.isalnum() for ch in txt): continue
        n=1 if len(txt)<8 else 2 if len(txt)<20 else 3
        L+= [e]*n
    if c:
        L+=[c[0]]*max(1,min(6,c[1]//2))
    if not L: return 0,0
    L=np.sort(np.array(L,float)); m=np.median(L); L=L[(L>.45*m)&(L<2.2*m)]
    return round(float(np.percentile(L,35)),1),round(float(np.percentile(L,8)),1)
for f in sorted(glob.glob(S+'o*.jsonl')):
    for l in open(f):
        try: a=json.loads(l)
        except: continue
        if a.get('err'): print('读不了',a['f']); continue
        e,m=summ(a['w'],a['h'],a['t'],cc.get(a['f']))
        W,H=a['w'],a['h']; x0,y0,x1,y1=a['box']; q=round(max(4,.012*max(W,H))); cr=[max(0,y0-q),max(0,W-x1-q),max(0,H-y1-q),max(0,x0-q)]
        if max(cr[0]/H,cr[2]/H,cr[1]/W,cr[3]/W)<.025 or (x1-x0)*(y1-y0)<.05*W*H: cr=[]
        D[a['f']]=[W,H,e,m,round(a['ph'],2)]+cr
with open(OUT,'w') as o: o.write('{\n'+',\n'.join(json.dumps(k,ensure_ascii=False)+':'+json.dumps(D[k],separators=(',',':')) for k in sorted(D))+'\n}\n')
print(len(D),'有字',sum(1 for v in D.values() if v[2]))
