import re
D='/home/user/tutorialwebsite/tools/tts/'
pb=open('/tmp/claude-0/s/505180673132/scratchpad/gh/pb.py',encoding='utf8').read()
tables=pb[pb.index("DIPH={"):pb.index("def syms(w):")]
p=D+'phones.py';s=open(p,encoding='utf8').read()
s=s.replace('''_m = {}
def model():''','''# 下面的表：哪些差别是正常的（弱读、连读、同一个音的不同写法），不算读错
'''+tables+'''PAIRS2 = {"ɑɹ", "ɔɹ", "ʊɹ", "ɛɹ", "ɪɹ", "əɹ", "ɜɹ", "ᵊl"}
def symbols(w):
    """[(symbol, stress mark in front of it)] in the same order as expected()"""
    s = re.sub(r"[^A-Za-zæɑɔəɐʌᵊᵻɜɪʊɛɡʤʧŋɹɾʃʒθðʔˈˌ]", "", w); c = re.sub("[ˈˌ]", "", s); marks = {}; n = i = 0; o = []
    for ch in s:
        if ch in "ˈˌ": marks[n] = ch
        else: n += 1
    while i < len(c):
        t = c[i:i + 2]; nx = c[i + 2:i + 3]
        if not (t in PAIRS2 and not (t[1] == "ɹ" and nx in VOWEL and nx and t not in ("ɜɹ", "əɹ"))): t = c[i]
        o.append((t, marks.get(i, ""))); i += len(t)
    return o
def differences(ps, weak, extra, thr=-4.0):
    """真正的差别：该有的辅音或重读元音没听到，或者多出一个音。[(词的音标, 第几个音素, 应有的音, 听到的音, 得分)]"""
    ws = ps.split(); o = []; V = VOWEL
    if weak and weak[0] == ["short"]: return [("short", 0, "", "", -99)]
    sy = [symbols(w) for w in ws]
    after = lambda wi, ki: sy[wi][ki + 1][0] if ki + 1 < len(sy[wi]) else next((x[0][0] for x in sy[wi + 1:] if x), None)
    before = lambda wi, ki: sy[wi][ki - 1][0] if ki else next((x[-1][0] for x in reversed(sy[:wi]) if x), None)
    for wi, ki, sym, p, *alt in weak:
        if p >= thr: continue
        w = ws[wi]; a = alt[0][0] if alt and alt[0][1] > -2.5 else "-"; al = [x[0] for x in alt if x[1] > -2.0]; nxt, prv = after(wi, ki), before(wi, ki); st = sy[wi][ki][1]
        if re.sub("[ˈˌ]", "", w) in FUNC and "ˈ" not in w: continue                           # to, of, and ...: weak forms
        if sym[0] in V:
            if st != "ˈ":
                if not any(x in DIPH and x[0] != (nxt or " ")[0] for x in al[:1]) or a in NEARV.get(sym, ()): continue
            elif any(x in NEARV.get(sym, ()) for x in al): continue
        else:
            if any(x in NEARC.get(sym, ()) for x in al): continue
            if sym in "tdT" and ((nxt and nxt[0] not in V) or (prv and prv[0] not in V)): continue   # last test, want to, twenty
            if sym == "h" and st == "" and p > -6: continue
            if sym in ("l", "j", "w", "ɹ") and (a in SCH or a in ("-", "ɔː")): continue
        o.append((w, ki, sym, a, p))
    for wi, ki, e, p in extra:
        if wi < 0: o.append(("^", 0, "+", e, p)); continue
        s, nx = sy[wi][ki][0], after(wi, ki); end = ki == len(sy[wi]) - 1; near = s + (nx or "")
        if e in ("ɹ", "ɚ", "ɜː") and ("ɹ" in near or "ɜ" in near) or e in ("w", "uː", "ʊ", "oʊ", "l", "əl") and re.search("[uOWʊwl]", near) or e in ("j", "i", "iː", "ɪ") and re.search("[iIAYjɪ]", near): continue
        if e in SCH and not (end and s[0] not in V and (nx is None or nx[0] not in V)): continue      # tips -> "tipsa" is wrong, a schwa between two consonants is not
        if e in ("p", "b", "k", "ɡ", "h") and not end or e in ("t", "d", "ɾ", "ʔ"): continue
        if any(e in T.get(x, ()) for T in (NEARC, NEARV) for x in (s, nx or "")): continue
        o.append((ws[wi], ki, "+", e, p))
    return o
_m = {}
def model():''')
s=s.replace('SCH={','SCH = {',1).replace('DIPH={','DIPH = {',1).replace('NEARV={','NEARV = {',1).replace('NEARC={','NEARC = {',1).replace('FUNC=set','FUNC = set',1)
open(p,'w',encoding='utf8').write(s)
p=D+'listen.py';s=open(p,encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:70],s.count(a));s=s.replace(a,b)
r('''Usage: listen.py <id> [--paper-file F] [--audio-root DIR] [--records-dir DIR] [--sentences-only|--words-only]
''','''Usage: listen.py <id> [--paper-file F] [--audio-root DIR] [--records-dir DIR] [--sentences-only|--words-only] [--seeds N]
''')
r('''  声音：开头结尾要安静，没有爆音、长停顿，长度正常。不过关的换 1、2、3 号种子重录，第一个过关的采用，记在 alt_seeds。
''','''  再逐个音素核对（phones.py，不认识单词，不会把读错的词“自动听对”）：该有的音一个不能少、不能多。
  声音：开头结尾要安静，没有爆音、长停顿，长度正常。不过关的换 1～N 号种子（默认 3）重录，第一个过关的采用，记在 alt_seeds。
  识别模型没听对、但逐个音素全部正确的（riding / writing，人名地名），by = "phones"：各个种子里没有更好的就算过关。
''')
r('''HERE = os.path.dirname(os.path.abspath(__file__))
src''','''HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import phones as phon
src''')
r('REC = _arg("--records-dir", os.path.join(HERE, "records")); PF = _arg("--paper-file", None); pid = sys.argv[1]','REC = _arg("--records-dir", os.path.join(HERE, "records")); PF = _arg("--paper-file", None); pid = sys.argv[1]; SEEDS = int(sys.argv[sys.argv.index("--seeds") + 1]) if "--seeds" in sys.argv else 3')
a=s.index('''    return {"kind": it["kind"], "key": it["key"]''');b=s.index('items = {(i["kind"], i["key"]): i')
s=s[:a]+'''    _, said, weak, extra = phon.compare(path, it["ps"]); df = phon.differences(it["ps"], weak, extra); few = phon.differences(it["ps"], weak, extra, -2.5)
    if not ok and not df: by = "phones"
    return {"kind": it["kind"], "key": it["key"], "text": it["text"], "ps": it["ps"], "ok": bool(ok and not df and not bad), "heard": bool(ok), "by": by, "near": near, "asr": hs, "said": said, "diff": df,
            "weak": round(-sum(x[4] for x in few), 1), "bad": bad, **m}
'''+s[b:]
r('''rank = lambda r: (r["ok"], r["heard"], not r["bad"], {"both": 2, "medium": 1, "small": 1}.get(r["by"], 0), -r["near"])''',
  '''rank = lambda r: (not r["bad"], r["ok"], not r["diff"], r["heard"], {"both": 2, "medium": 1, "small": 1}.get(r["by"], 0), -r["weak"], -r["near"])''')
r('for n in (1, 2, 3):','for n in range(1, SEEDS + 1):')
r('''left = [r for r in res.values() if not r["ok"]]
''','''for r in res.values(): r["ok"] = r["ok"] or (r["by"] == "phones" and not r["bad"])
left = [r for r in res.values() if not r["ok"]]
''')
r('''"|", " / ".join(r["asr"]), "|", r["near"], r["bad"], flush=True)''','''"|", " / ".join(r["asr"]), "|", r["said"], "|", r["diff"], r["near"], r["bad"], flush=True)''')
open(p,'w',encoding='utf8').write(s)
