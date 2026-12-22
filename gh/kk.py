import os,sys,re
for k,v in {"ATEN_CPU_CAPABILITY":"avx2","MKL_CBWR":"AVX2,STRICT","ONEDNN_MAX_CPU_ISA":"AVX2","OMP_NUM_THREADS":"2","MKL_NUM_THREADS":"2","HF_HUB_OFFLINE":"1"}.items(): os.environ[k]=v
sys.path.insert(0,'/home/user/tutorialwebsite/tools/tts');import gen_audio as g,numpy as np,torch;torch.set_num_threads(2)
from kokoro import KModel,KPipeline
mp=g.model_paths();m=KModel(repo_id=g.MODEL_REPO,config=mp["config.json"],model=mp["kokoro-v1_0.pth"]).eval();p=KPipeline(lang_code="a",repo_id=g.MODEL_REPO,model=m);pack=p.load_voice(mp["voices/af_heart.pt"])
LEAD="Say the word.";ln=len(p.g2p(LEAD)[1])
def full(text,lead=LEAD,seed=None,key=None,speed=0.95):
    n=len(p.g2p(lead)[1]);_,tk=p.g2p(lead+" "+text);torch.manual_seed(g.clip_seed("w",key) if key else 1)
    ch=[c for c in p.en_tokenize(tk) if c[1]];gs,ps,t=ch[0];o=KPipeline.infer(m,ps[:510],pack,speed);KPipeline.join_timestamps(t,o.pred_dur)
    return o.audio.numpy(),t[n-1].end_ts,t[n].start_ts,ps
