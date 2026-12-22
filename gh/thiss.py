import sys,json,glob;sys.path.insert(0,'/home/user/tutorialwebsite/tools/tts');import phones as P
I={}
for f in glob.glob('final/rec/*.listen.json'):
    d=json.load(open(f))
    for c in d['clips']: I[c['key']]=(f"final/audio/{c['kind']}/"+(f"{c['key']}.opus" if c['kind']=='w' else f"{d['id']}/{c['key']}.opus"),c['ps'],c['kind'],c['text'])
for f in glob.glob('final/redo/R-*/*.listen.json'):
    for c in json.load(open(f))['clips']: I[c['key']]=(f"final/redo/{f.split('/')[2]}/{c['kind']}/{c['key']}.opus",c['ps'],c['kind'],c['text'])
K=sys.argv[1:] or '108a0441 408d4832 1422a349 0997fbd9 f7a5b8c5 14d690d5 50f124da 407ef4b0 7203c56a e40fe6a9 5cb445e7 03133288 shell bend chess cotton'.split()
for k in K:
    p,ps,t,x=I[k];one=t=='w' or len(x.split())==1;P.compare(p,ps,one);print(k,x[:50],P.hiss(p,ps))
