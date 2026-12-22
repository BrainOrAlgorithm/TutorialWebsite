"""重建 audio/manifest.js（README §9）：网站靠这份清单知道哪些单词/句子有自制发音。

Usage: python3 tools/tts/build_manifest.py [audio 目录] [过关记录目录] [每套试卷的记录目录]
       默认：audio/、tools/tts/rec/、tools/tts/records/（claude/audio-out 分支里的 audio/、rec/、records/ 就是这三个）
只收 listen.py 判为过关（ok）的片段，加上 approved.json 里人工核对过的片段。
最后按每套试卷的记录核对一遍：试卷里要读的每一段都要在清单里，缺的逐条打印出来。
"""
import glob, json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
AUD, REC, RECORDS = [os.path.abspath(a) for a in (sys.argv[1:] + [os.path.join(ROOT, "audio"), os.path.join(HERE, "rec"), os.path.join(HERE, "records")][len(sys.argv) - 1:])]
ap = os.path.join(HERE, "approved.json")
approved = set(json.load(open(ap, encoding="utf-8"))) if os.path.exists(ap) else set()      # "audio/w/x.opus", "audio/s/<id>/y.opus"

w, s, bad = set(), {}, []
for f in sorted(glob.glob(os.path.join(REC, "*.listen.json"))):
    d = json.load(open(f, encoding="utf-8"))
    for c in d["clips"]:
        rel = f"audio/w/{c['key']}.opus" if c["kind"] == "w" else f"audio/s/{d['id']}/{c['key']}.opus"
        if not (c["ok"] or rel in approved):
            bad.append(rel); continue
        if os.path.getsize(os.path.join(os.path.dirname(AUD), rel)) < 300:
            bad.append(rel); continue
        if c["kind"] == "w": w.add(c["key"])
        else: s.setdefault(d["id"], set()).add(c["key"])
data = {"x": "opus", "w": " ".join(sorted(w)), "s": {pid: " ".join(sorted(ks)) for pid, ks in sorted(s.items()) if ks}}
js = "// 本站自制发音清单（由生成脚本自动写入，勿手改）\nwindow.QC_AUDIO = " + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n"
open(os.path.join(AUD, "manifest.js"), "w", encoding="utf-8").write(js)
print("manifest:", len(w), "words,", sum(len(v) for v in s.values()), "sentences in", len(data["s"]), "papers;", len(js), "bytes; not included:", len(bad))
for b in bad: print("NOT INCLUDED", b)
n = 0
for f in sorted(glob.glob(os.path.join(RECORDS, "*.items.json"))):
    pid = os.path.basename(f)[:-11]
    for i in json.load(open(f, encoding="utf-8"))["items"]:
        n += 1
        if not (i["key"] in w if i["kind"] == "w" else i["key"] in s.get(pid, ())): print("MISSING", pid, i["file"], "|", i["text"])
print("checked", n, "readings in", len(glob.glob(os.path.join(RECORDS, "*.items.json"))), "papers")
