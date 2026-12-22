import re
def run(pid, pairs):
    base='/tmp/claude-0/s/505180673132/scratchpad/roll/'+pid
    path='/home/user/tw-site/analysis/'+pid+'.js'
    s=open(path,encoding='utf-8').read(); bad=0
    src=open(base+'/review.txt',encoding='utf-8').read()
    # 只留原题部分用来核对引文
    keep=[];on=True
    for l in src.split('\n'):
        if l.startswith('===='): on=True
        elif re.match(r'【\d',l): on=True
        elif l.startswith('官方答案') or l.startswith('▶') or l.startswith('范文《'): on=False
        if on: keep.append(l)
    t=re.sub(r'<sup>.*?</sup>','','\n'.join(keep)); t=re.sub(r'<[^>]+>|_|\s','',t)
    for o,n in pairs:
        c=s.count(o)
        if c!=1: bad+=1; print('次数',c,o[:60])
    if bad: print('未写入',bad); return
    for o,n in pairs:
        for q in re.findall(r'“([^“”]*)”',n):
            k=re.sub(r'\*|\s','',q)
            if len(k)>=4 and k not in t and '“'+q+'”' not in o: print('引文不在原题:',q)
        s=s.replace(o,n)
    open(path,'w',encoding='utf-8').write(s); print(pid,'改',len(pairs))
