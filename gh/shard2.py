"""round 2: keys on stdin or a json list [[kind,key]] -> <outdir>/<PFX>-###.js : shard2.py list.json outdir PFX per"""
import json,sys,os
L=json.load(open(sys.argv[1]));O,P,N=sys.argv[2],sys.argv[3],int(sys.argv[4])
W={i['key']:i for i in json.load(open('all/allw.items.json'))['items']};S={i['key']:i for i in json.load(open('all/alls.items.json'))['items']}
n=max(1,-(-len(L)//N));os.makedirs(O,exist_ok=True)
for a in range(n):
    c=L[a::n];id=f'{P}-{a+1:03d}';tr=[{"en":"","words":[{"w":W[k]['w'],"pos":W[k]['pos']} for t,k,*_ in c if t=='w']}]+[{"en":S[k]['en'],"words":[]} for t,k,*_ in c if t=='s']
    open(f'{O}/{id}.js','w').write('window.JINAN_PAPERS = '+json.dumps([{"id":id,"title":id,"sections":[{"id":"x","translation":tr}]}],ensure_ascii=False)+';\n')
print(len(L),'clips',n,'lists')
