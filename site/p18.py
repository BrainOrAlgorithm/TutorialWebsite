f='/home/user/tw-site/qc-data.js'; s=open(f,encoding='utf8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a); s=s.replace(a,b)
r(' [/原词(?:复现)?(?:或|与|和|、)同义(?:词)?复现/g, "相同或意思相近的词"],','')
r('    [/同义或原词复现|','    [/原词、同义词或反义词复现/g, "同一个词、意思相近或相反的词"], [/原词(?:复现)?(?:或|与|和|、)同义(?:词)?复现/g, "相同或意思相近的词"], [/([两二三四多几\\d])次原词复现/g, "同一个词出现$1次，"],\n    [/同义或原词复现|')
open(f,'w',encoding='utf8').write(s)
f='/home/user/tw-site/qc-docx.js'; s=open(f,encoding='utf8').read()
r('opt: [{ hang: 1320, tabs: [980] }','opt: [{ hang: 1420, tabs: [980] }'); r('optc: [{ hang: 0, ind: 1320 }','optc: [{ hang: 0, ind: 1420 }')
open(f,'w',encoding='utf8').write(s)
