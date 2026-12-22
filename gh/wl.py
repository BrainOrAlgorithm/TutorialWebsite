import sys;sys.path.insert(0,'/tmp/claude-0/s/505180673132/scratchpad/gh')
import grp2 as g,re
for id,c in g.L:
    if c['kind']=='w': print(c['key'],'|',c['text'][:60],'|',c['ps'][:70],'|',' / '.join(re.sub(r'^\W*next word\b\W*','',h,flags=re.I) for h in c['asr'])[:100],'|',c['by'],' '.join(c['bad']))
