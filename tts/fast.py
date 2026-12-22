"""G2P-only pass: what each clip would say under the current rules, compared with the record it was made from."""
import sys, os, json, re, textwrap, subprocess, warnings
warnings.filterwarnings("ignore")
R="/home/user/tutorialwebsite"; T=R+"/tools/tts"; S="/tmp/claude-0/s/505180673132/scratchpad/tts"
sys.path.insert(0,T); os.environ["PIN_LOG"]="1"
import gen_audio as G, torch
torch.set_num_threads(1)
from kokoro import KPipeline
pipe=KPipeline(lang_code="a",model=False,repo_id="hexgrad/Kokoro-82M")
src=open(T+"/gen_audio.py").read()
i=src.index("    from pinyin import"); j=src.index("    def synth_tokens(")
ns=dict(G.__dict__); ns.update(pipe=pipe); exec(textwrap.dedent(src[i:j]),ns)
ph=ns["phonemize"]; unk=ns["unknown"]
for pid in sys.argv[1:]:
    ef=f"{S}/ext/{pid}.json"
    if not os.path.exists(ef):
        open(ef,"w").write(subprocess.run(["node",T+"/extract.js",pid],capture_output=True,text=True,check=True).stdout)
    data=json.load(open(ef)); prev={}
    for it in json.load(open(f"{T}/records/{pid}.items.json"))["items"]: prev[it["file"]]=it
    unk.clear(); out=[]
    old={it.get("w"):it for it in prev.values() if it["kind"]=="w"}
    for wd in data["words"]:
        t=G.speech_text_word(wd["w"])
        if not re.search(r"[A-Za-z]",t) or wd["w"] not in old: continue
        o=old[wd["w"]]
        ps=" ".join(x.phonemes or "" for x in ph("Say the word. "+t)[4:])
        if o["key"].endswith(("_n","_v","_adj")) and t==o["text"]: ps=o["ps"]
        out.append(("w",o["key"],o["text"],o["ps"],t,ps))
    for st in data["sentences"]:
        t=G.speech_text_sentence(st["en"])
        if not re.search(r"[A-Za-z]{2,}",t): continue
        k=G.fnv8(G.norm_sentence(st["en"])); o=prev.get(f"audio/s/{pid}/{k}.mp3") or {"text":None,"ps":None}
        out.append(("s",k,o["text"],o["ps"],t," ".join((x.phonemes or "") for x in ph(t))))
    json.dump({"items":out,"unknown":sorted(set(unk))},open(f"{S}/fast/{pid}.json","w"),ensure_ascii=False)
