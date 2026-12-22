exec(open('/tmp/claude-0/s/505180673132/scratchpad/gh/kk.py').read())
for w,key in [("online.","online"),("make up.","make-up"),("extract.","extract"),("take off.","take-off"),("opportunity.","opportunity"),("accept.","accept"),("library.","library")]:
    a,te,ts,ps=full(w,key=key);r=np.sqrt((a[:len(a)//240*240].reshape(-1,240)**2).mean(1))+1e-9;db=20*np.log10(r/r.max());c=int((te+ts)/2*100)
    print(f"{w:13s} 引导句结束 {te:.2f} 单词开始 {ts:.2f} 总长 {len(a)/24000:.2f} | {ps}");print('   ',' '.join(f"{'|' if i==c else ''}{int(v)}" for i,v in list(enumerate(db))[max(0,c-32):c+40]))
