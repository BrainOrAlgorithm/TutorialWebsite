import os,sys,re
for k,v in {"ATEN_CPU_CAPABILITY":"avx2","MKL_CBWR":"AVX2,STRICT","ONEDNN_MAX_CPU_ISA":"AVX2"}.items(): os.environ[k]=v
sys.path.insert(0,'/home/user/tutorialwebsite/tools/tts');import gen_audio as g,numpy as np,torch;torch.set_num_threads(2)
from kokoro import KModel,KPipeline
mp=g.model_paths();m=KModel(repo_id=g.MODEL_REPO,config=mp["config.json"],model=mp["kokoro-v1_0.pth"]).eval();p=KPipeline(lang_code="a",repo_id=g.MODEL_REPO,model=m);pack=p.load_voice(mp["voices/af_heart.pt"])
T=["Since many poems tell stories, you can also learn a lot about Chinese culture.","She stops to share a sandwich with six friends.","Walking along the river, we felt the cool wind and watched the yellow water rushing east.","It suddenly started snowing so hard that the school bus stopped.","We are waiting for you, so pack your bag and come!","Say the word. Strengths."]
for i,t in enumerate(T):
    torch.manual_seed(1);_,tk=p.g2p(t);a=np.concatenate([KPipeline.infer(m,ps,pack,0.95).audio.numpy() for _,ps,_ in p.en_tokenize(tk)]);np.save(f'/tmp/claude-0/s/505180673132/scratchpad/gh/raw{i}.npy',g.trim(a,pad_s=(0.05,0.15)))
