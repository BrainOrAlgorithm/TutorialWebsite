import subprocess,random,glob,hashlib,concurrent.futures as cf,os
random.seed(11);R='/home/user/tw-site/';U='https://brainoralgorithm.github.io/TutorialWebsite/'
A=random.sample(glob.glob(R+'audio/w/*.opus'),150)+random.sample(glob.glob(R+'audio/s/*/*.opus'),250)
O=[R+x for x in subprocess.run(['git','-C',R,'ls-files','papers','analysis','data','p','vendor','assets'],capture_output=True,text=True).stdout.split('\n') if x and '"' not in x];O=random.sample(O,250)+[R+x for x in ('index.html','app.js','exam-engine.js','paper-core.js','qc-audio.js','site.css','audio/manifest.js','qc-docx.js','vocab-book.js','qc-en.js','ui.js','sitemap.xml')]
def f(p):
    r=subprocess.run(['curl','-s','-f',U+p[len(R):]],capture_output=True);return p[len(R):],r.returncode,r.stdout==open(p,'rb').read()
with cf.ThreadPoolExecutor(12) as x: L=list(x.map(f,A+O))
print(len(L),'same',sum(l[2] for l in L));[print(l) for l in L if not l[2]][:10]
