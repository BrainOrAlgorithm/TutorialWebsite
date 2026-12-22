import json,glob,random,subprocess,os
random.seed(7);T='/home/user/tutorialwebsite/tools/tts/';alt=json.load(open(T+'alt_seeds.json'))
fs=random.sample(sorted(glob.glob('final/records/*.items.json')),5)+[f'final/records/{p}.items.json' for p in ('jn-9-eng-b-gaoxin-mock2-2026',)]
for f in fs:
    pid=os.path.basename(f)[:-11];it=json.load(open(f))['items'];k=sorted({i['kind']+':'+i['key'] for i in it});a=[x for x in k if x in alt];s=random.sample(k,5)+random.sample(a,min(4,len(a)))+[x for x in k if 'E' in str(alt.get(x))]
    os.makedirs('repro',exist_ok=True);json.dump(s,open('repro/only.json','w'))
    r=subprocess.run([T+'.venv/bin/python',T+'gen_audio.py',pid,'--only','repro/only.json','--audio-root','repro/audio','--records-dir','repro/rec','--force'],capture_output=True,text=True,env={**os.environ,'HF_HUB_OFFLINE':'1','QC_ROOT':'/home/user/tw-site'})
    F={i['kind']+':'+i['key']:i['file'] for i in it};same=[open('final/'+F[x],'rb').read()==open('repro/'+F[x],'rb').read() for x in s]
    print(pid,sum(same),'/',len(s),[ (x,alt.get(x)) for x,q in zip(s,same) if not q],r.stderr[-200:] if r.returncode else '')
