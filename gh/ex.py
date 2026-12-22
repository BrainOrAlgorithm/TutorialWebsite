import sys,importlib.util
sp=importlib.util.spec_from_file_location('g','/tmp/claude-0/s/505180673132/scratchpad/gh/grp.py');g=importlib.util.module_from_spec(sp);sp.loader.exec_module(g)
for w in sys.argv[1:]:
    print('==',w)
    for id,c in g.L:
        if c['kind']=='s' and any(e==w for e,h in g.diffs(c['text'],c['asr'][-1])): print('  ',c['text'][:110],'|',c['asr'][-1][:110],'|',c['key'])
