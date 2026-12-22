# apply the current rules to every recorded item; show what changes against the recorded text
import sys,json,glob,re,importlib.util,types
sys.argv=['x','none']
T='/home/user/tutorialwebsite/tools/tts/'
src=open(T+'gen_audio.py',encoding='utf-8').read().split('# ---------------------------------------------------------------- audio helpers')[0]
g={'__file__':T+'gen_audio.py','__name__':'g'}
exec(compile(src,'gen','exec'),g)
S,W={},{}
for f in sorted(glob.glob(T+'records/*.items.json')):
    p=f.split('/')[-1][:-11]
    for i in json.load(open(f))['items']:
        if i['kind']=='s': S.setdefault(i['en'],(p,i['key'],i['text']))
        else: W.setdefault((i['w'],i['pos']),(p,i['key'],i['text']))
if __name__=='__main__':
    n=0
    for en,(p,k,t) in S.items():
        x=g['speech_text_sentence'](en)
        if x!=t: n+=1; print(p,k,'\n   -',t[:260],'\n   +',x[:260])
    print(n,'sentences change of',len(S))
    m=0
    for (w,pos),(p,k,t) in W.items():
        x=g['speech_text_word'](w)
        if x!=t: m+=1; print('W',w,'|',t,'=>',x)
    print(m,'words change of',len(W))
