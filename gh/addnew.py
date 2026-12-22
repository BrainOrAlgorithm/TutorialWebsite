"""clips recorded for the first time (R4, R5: words found missing by the per-paper check) -> final/rec/W-late.*.json + final/audio/w"""
import json,glob,shutil,os
F='final/';have=set()
for f in glob.glob(F+'rec/*.listen.json'):
    if 'W-late' in f: continue
    for c in json.load(open(f))['clips']: have.add((c['kind'],c['key']))
C=[];I=[];A={}
for f in sorted(glob.glob(F+'redo/R[45]-*/*.listen.json')):
    d=json.load(open(f));r=os.path.dirname(f)
    for c in d['clips']:
        assert c['kind']=='w'
        if ('w',c['key']) in have: print('already',c['key']);continue
        C.append(c);shutil.copyfile(f"{r}/w/{c['key']}.opus",f"{F}audio/w/{c['key']}.opus")
        if 'w:'+c['key'] in d['alt']: A['w:'+c['key']]=d['alt']['w:'+c['key']]
        if not c['ok']: print('NOT OK',c['key'],c['text'],c['asr'],c['said'],c['diff'],c['bad'])
    I+=[i for i in json.load(open(f.replace('.listen.','.items.')))['items'] if ('w',i['key']) not in have]
json.dump({"id":"W-late","clips":C,"alt":A},open(F+'rec/W-late.listen.json','w'),ensure_ascii=False,indent=0)
json.dump({"id":"W-late","unknown":[],"items":I},open(F+'rec/W-late.items.json','w'),ensure_ascii=False,indent=1);print(len(C),len(I),A)
