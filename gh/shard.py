"""all/redo.json -> run/redo/R-###.js (synthetic papers, ~N clips each)"""
import json,glob,os,sys,collections
N=int(sys.argv[1]) if len(sys.argv)>1 else 20
W={i['key']:i for i in json.load(open('all/allw.items.json'))['items']};S={i['key']:i for i in json.load(open('all/alls.items.json'))['items']}
R=[r[:2] for r in json.load(open('all/redo.json'))]
w=[k for t,k in R if t=='w'];s=[k for t,k in R if t=='s'];m=[k for k in w if k not in W]+[k for k in s if k not in S];assert not m,m
tot=sum(5 for _ in w)+sum(6 for _ in s);n=max(1,round((len(w)+len(s))/N));old=glob.glob('run/redo/*.js');assert not old,'run/redo must be empty'
os.makedirs('run/redo',exist_ok=True)
for a in range(n):
    id=f'R-{a+1:03d}';tr=[{"en":"","words":[{"w":W[k]['w'],"pos":W[k]['pos']} for k in w[a::n]]}]+[{"en":S[k]['en'],"words":[]} for k in s[a::n]]
    open(f'run/redo/{id}.js','w').write('window.JINAN_PAPERS = '+json.dumps([{"id":id,"title":id,"sections":[{"id":"x","translation":tr}]}],ensure_ascii=False)+';\n')
print(len(w),'words',len(s),'sentences in',n,'shards')
