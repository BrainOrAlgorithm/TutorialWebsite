import json,os,re
D='/tmp/claude-0/s/505180673132/scratchpad/tts/x3/';A='/home/user/tutorialwebsite/audio/'
src=open('/home/user/tutorialwebsite/tools/tts/gen_audio.py').read()
i=src.index('def norm_sentence');j=src.index('# ---------------------------------------------------------------- text for speech')
ns={'re':re};exec(src[src.rfind('\ndef ',0,src.index('def fnv8'))+1 if False else src.index('def norm_sentence'):j],ns)
W=set();n=0;ch=0;wch=0;rows=[]
have=set(os.listdir(A+'w'))
for f in sorted(os.listdir(D)):
    d=json.load(open(D+f));pid=f[:-5];sd=set(os.listdir(A+'s/'+pid)) if os.path.isdir(A+'s/'+pid) else set()
    k=[s['en'] for s in d['sentences'] if ns['fnv8'](ns['norm_sentence'](s['en']))+'.mp3' not in sd]
    w=[x for x in d['words'] if ns['word_key'](x['w'])+'.mp3' not in have and ns['word_key'](x['w'])+('_'+ns['pos_class'](x['pos']) if ns['pos_class'](x['pos']) else '')+'.mp3' not in have]
    for x in w:W.add(ns['word_key'](x['w']))
    n+=len(k);ch+=sum(map(len,k));rows.append((pid,len(k),len(w)))
print(len(rows),'papers; new sentences',n,'chars',ch,'new words',len(W))
print(rows[:6],rows[-6:])
