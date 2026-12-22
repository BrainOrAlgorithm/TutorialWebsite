import sys,json,importlib.util,collections,re
sp=importlib.util.spec_from_file_location('g','/tmp/claude-0/s/505180673132/scratchpad/gh/grp.py');g=importlib.util.module_from_spec(sp);sp.loader.exec_module(g)
for w in sys.argv[1:]:
    print('==',w);n=0
    for id,c in g.L:
        if c['kind']=='s' and re.search(r'\b'+w+r'\b',c['text'],re.I):
            print('  ',c['text'][:80],'|',c['ps'][:120],'|',c['asr'][-1][:60]);n+=1
            if n>=2:break
