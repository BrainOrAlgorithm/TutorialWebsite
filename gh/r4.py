import json,os
M=json.load(open('all/miss.json'));per=6;n=-(-len(M)//per)
for a in range(n):
    c=M[a::n];id=f'R4-{a+1:03d}';assert all(k[0]=='w' for k,*_ in c)
    open(f'run/redo/{id}.js','w').write('window.JINAN_PAPERS = '+json.dumps([{"id":id,"title":id,"sections":[{"id":"x","translation":[{"en":"","words":[{"w":w,"pos":p or ''} for k,w,p,_ in c]}]}]}],ensure_ascii=False)+';\n')
print(len(M),n)
