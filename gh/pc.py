# phones.differences() must give the same answers as the trial version
import sys;sys.path.insert(0,'/home/user/tutorialwebsite/tools/tts')
from pa import *;import pb,phones
C=load();n=0
for id,it,k in C:
    a=[tuple(x) for x in pb.real(it,k,-4)];b=[tuple(x) for x in phones.differences(it['ps'],k[4],k[5])]
    if a!=b: n+=1; print(it['text'][:50],a,b) if n<9 else None
print(len(C),'different',n)
