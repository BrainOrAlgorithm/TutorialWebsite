import sys,json; sys.path.insert(0,'/tmp/claude-0/s/505180673132/scratchpad/tts')
import newtext as n
L=dict.fromkeys(n.g['speech_text_sentence'](en) for en in n.S)
W=dict.fromkeys(n.g['speech_text_word'](w) for w,_ in n.W)
D='/tmp/claude-0/s/505180673132/scratchpad/tts/'
json.dump([x for x in L if x.strip()],open(D+'d_s.json','w'),ensure_ascii=False); json.dump([x for x in W if x.strip()],open(D+'d_w.json','w'),ensure_ascii=False)
print(len(L),len(W)); 
a=[x for x in L if x.strip()]; k=(len(a)+2)//3
for i in range(3): open(D+f'd_in{i}.txt','w').write('\n'.join(a[i*k:(i+1)*k])+'\n')
open(D+'d_in3.txt','w').write('\n'.join(x for x in W if x.strip())+'\n')
