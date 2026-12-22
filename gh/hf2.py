import glob,re,collections,sys,numpy as np
R=[]
for f in glob.glob('hf?.txt'):
    for l in open(f):
        c=l.rstrip('\n').split('\t')
        if len(c)<9: continue
        t,k=c[0].split(' ',1);R.append((t,k,c[1],c[2],float(c[3]),float(c[4]),int(c[5]),float(c[6]),int(c[7]),c[8]))
V=set('iuæɑɔəɐʌɜɪʊɛAIOWYnmlɹŋT')-{'T'}
E=[r for r in R if r[2] in V]
for t in 'sw':
    x=np.array([r[4] for r in E if r[0]==t])
    if len(x): print(t,len(x),'end hiss dB percentiles',np.percentile(x,[5,25,50,75,90,95,98,99]).round(1))
known=dict.fromkeys('e40fe6a9 60683706 a64d2713 1949d336 9258ba86 ae4905fa'.split())
for r in E:
    if r[1] in known: print('KNOWN',r)
E.sort(key=lambda r:-r[4])
for r in E[:int(sys.argv[1])]: print(*r)
