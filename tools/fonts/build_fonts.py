"""把开源字体切成按使用频率排列的小片（woff2 + unicode-range），浏览器只下载页面真正用到的片。
用法：python3 tools/fonts/build_fonts.py <字体源目录>     （需要 fonttools、brotli）
源字体都来自 npm，全部是 SIL OFL 1.1 许可：
  @expo-google-fonts/noto-sans-sc   思源黑体  400 / 600      -> QC Sans
  @expo-google-fonts/noto-serif-sc  思源宋体  500 / 700      -> QC Song
  lxgw-wenkai-gb-web                霞鹜文楷 GB 常规         -> QC Kai（npm 包已是切片，这里重新按频率合并切片）
  @fontsource-variable/source-serif-4、@fontsource-variable/inter  英文字体，直接复制
字表 = GB2312 全部汉字 + 全站试卷里出现过的字；切片顺序 = 出现在多少份试卷里（常用字集中在前几片）。"""
import glob, os, re, shutil, subprocess, sys
from collections import Counter
from concurrent.futures import ProcessPoolExecutor
from fontTools.ttLib import TTFont
from fontTools import subset
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
OUT = os.path.join(ROOT, "assets", "fonts")
SRC = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else ""

def charset():
    df = Counter()
    for f in glob.glob(os.path.join(ROOT, "papers", "*.js")):
        t = open(f, encoding="utf-8").read()
        df.update(set(re.sub(r"\\u([0-9a-fA-F]{4})", lambda m: chr(int(m.group(1), 16)), t)))
    ui = "".join(open(os.path.join(ROOT, f), encoding="utf-8").read() for f in ("index.html", "app.js", "exam-engine.js", "vocab-book.js") if os.path.exists(os.path.join(ROOT, f)))
    for c in set(ui): df[c] += 400
    gb = set()
    for hi in range(0xA1, 0xF8):
        for lo in range(0xA1, 0xFF):
            try: gb.add(bytes([hi, lo]).decode("gb2312"))
            except UnicodeDecodeError: pass
    chars = {c for c in gb | set(df) if ord(c) > 0x2000 and not 0xE000 <= ord(c) <= 0xF8FF and not 0xFE00 <= ord(c) <= 0xFE0F and ord(c) < 0x1F000 or c in "·×÷±°²³"}
    return sorted(chars, key=lambda c: (-df[c], ord(c)))

def slices(chars):
    sizes = [260, 260, 300, 300, 340]          # 最常用的 1460 字分 5 片，其余每 300 字一片
    out, i = [], 0
    while i < len(chars):
        n = sizes[len(out)] if len(out) < len(sizes) else 300
        out.append(chars[i:i + n]); i += n
    return out

def rng(cs):
    v = sorted(ord(c) for c in cs); r = []
    for x in v:
        if r and x == r[-1][1] + 1: r[-1][1] = x
        else: r.append([x, x])
    return ",".join(f"U+{a:x}" if a == b else f"U+{a:x}-{b:x}" for a, b in r)

def one(job):
    src, cs, dst = job
    f = TTFont(src); have = f.getBestCmap(); cs = [c for c in cs if ord(c) in have]
    if not cs: return None
    o = subset.Options(); o.flavor = "woff2"; o.layout_features = ["kern", "liga", "locl", "vert", "palt", "calt", "ccmp"]; o.hinting = False; o.desubroutinize = True; o.name_IDs = [1, 2, 13, 14]
    s = subset.Subsetter(o); s.populate(unicodes=[ord(c) for c in cs]); s.subset(f); f.flavor = "woff2"; f.save(dst)
    return cs, os.path.getsize(dst)

def kai_ttf():
    """文楷 GB 的 npm 包是切片，合并成一个字体文件再重新切。"""
    p = os.path.join(SRC, "_kai.ttf")
    if not os.path.exists(p):
        from fontTools.merge import Merger
        parts = []
        for i, w in enumerate(sorted(glob.glob(os.path.join(SRC, "lxgw-wenkai-gb-web/lxgwwenkaigb-regular/*.woff2")))):
            t = TTFont(w); t.flavor = None
            for tag in ("GSUB", "GPOS", "GDEF", "vhea", "vmtx", "VORG", "BASE"):
                if tag in t: del t[tag]
            q = os.path.join(SRC, f"_kai_{i}.ttf"); t.save(q); parts.append(q)
        Merger().merge(parts).save(p)
        for q in parts: os.remove(q)
    return p

# 标点单独成片：同一段文字里的标点都来自同一个文件，浏览器才能把“”，“（ 之类相邻标点之间多余的半格空白收掉
PUNC = "，。、；：？！“”‘’（）《》〈〉【】「」『』〔〕…—·"
def punct(src, dst):
    """切出标点，按字形的墨迹在左半格还是右半格，写入 halt（半格）和 chws（相邻标点收紧）两个特性"""
    from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
    from fontTools.pens.boundsPen import BoundsPen
    f = TTFont(src); o = subset.Options(); o.layout_features = ["locl"]; o.hinting = False; o.desubroutinize = True; o.glyph_names = True
    s = subset.Subsetter(o); s.populate(unicodes=[ord(c) for c in PUNC] + [0x4e00]); s.subset(f)
    gs, cm, em = f.getGlyphSet(), f.getBestCmap(), f["head"].unitsPerEm; h = em // 2; L, R = [], []
    for c in PUNC:
        g = cm.get(ord(c)); p = BoundsPen(gs)
        if not g or f["hmtx"][g][0] != em: continue
        gs[g].draw(p); x0, _, x1, _ = p.bounds
        (L if x1 <= h * 1.04 else R if x0 >= h * .96 else []).append(g)
    j = " ".join
    addOpenTypeFeaturesFromString(f, f"""languagesystem DFLT dflt; languagesystem hani dflt; languagesystem latn dflt;
@L=[{j(L)}]; @R=[{j(R)}];
feature halt {{ pos @L <0 0 {-h} 0>; pos @R <{-h} 0 {-h} 0>; }} halt;
feature chws {{ pos @L' <0 0 {-h} 0> [@L @R]; pos @R @R' <{-h} 0 {-h} 0>; }} chws;""", tables=["GPOS"])
    f.flavor = "woff2"; f.save(dst); print(os.path.basename(dst), "左", len(L), "右", len(R), "/", len(PUNC))

def punct_css(ex):
    css = ["/* punct */"]
    r = rng([c for c in PUNC])
    for tag, src, fams in (("p-sans4", ex("noto-sans-sc", "400Regular", "*.ttf"), [("QC Punct", "100 500"), ("QC Sans", "400")]), ("p-sans6", ex("noto-sans-sc", "600SemiBold", "*.ttf"), [("QC Punct", "600 900"), ("QC Sans", "600 700")]),
                           ("p-song5", ex("noto-serif-sc", "500Medium", "*.ttf"), [("QC Song", "400 500")]), ("p-song7", ex("noto-serif-sc", "700Bold", "*.ttf"), [("QC Song", "600 700")]),
                           ("p-song4", ex("noto-serif-sc", "400Regular", "*.ttf"), [("QC Kai", "400 700")])):
        punct(src, os.path.join(OUT, tag + ".woff2"))
        css += [f'@font-face{{font-family:"{n}";font-weight:{w};font-display:swap;src:url({tag}.woff2) format("woff2");unicode-range:{r}}}' for n, w in fams]
    return css

def main():
    os.makedirs(OUT, exist_ok=True)
    for f in glob.glob(os.path.join(OUT, "*")): os.remove(f)
    sl = slices(charset())
    ex = lambda n, w, f: glob.glob(os.path.join(SRC, f"*expo-google-fonts*{n}", w, f))[0]
    fams = [("QC Sans", "400", "sans4", ex("noto-sans-sc", "400Regular", "*.ttf")), ("QC Sans", "600 700", "sans6", ex("noto-sans-sc", "600SemiBold", "*.ttf")),
            ("QC Song", "400 500", "song5", ex("noto-serif-sc", "500Medium", "*.ttf")), ("QC Song", "600 700", "song7", ex("noto-serif-sc", "700Bold", "*.ttf")),
            ("QC Kai", "400 700", "kai", kai_ttf())]
    jobs, meta = [], []
    for fam, w, tag, src in fams:
        for i, cs in enumerate(sl):
            jobs.append((src, cs, os.path.join(OUT, f"{tag}-{i}.woff2"))); meta.append((fam, w, f"{tag}-{i}.woff2"))
    css, tot = ["/* 由 tools/fonts/build_fonts.py 生成，请勿手改 */"], Counter()
    with ProcessPoolExecutor(int(os.environ.get("JOBS", "2"))) as ex2:
        for (fam, w, name), r in zip(meta, ex2.map(one, jobs)):
            if not r: continue
            cs, size = r; tot[fam] += size
            css.append(f'@font-face{{font-family:"{fam}";font-weight:{w};font-display:swap;src:url({name}) format("woff2");unicode-range:{rng(cs)}}}')
    LETTERS = "U+27,U+2d,U+41-5a,U+61-7a,U+c0-24f,U+250-2af,U+2c8,U+2cc,U+2d0"
    for pk, stem, short in (("source-serif-4", "source-serif-4", "serif"), ("inter", "inter", "inter")):
        d = glob.glob(os.path.join(SRC, f"*fontsource-variable*{pk}", "files"))[0]
        for sub in ("latin", "latin-ext"):
            for st in ("normal", "italic"):
                f = os.path.join(d, f"{stem}-{sub}-wght-{st}.woff2")
                if not os.path.exists(f) or (pk == "inter" and st == "italic"): continue
                n = f"{short}-{sub}-{st}.woff2"; shutil.copy(f, os.path.join(OUT, n))
                src = open(glob.glob(os.path.join(os.path.dirname(d), "index.css" if st == "normal" else "wght-italic.css"))[0]).read()
                m = re.search(rf"{sub}-wght-{st}\.woff2.*?unicode-range:\s*([^;}}]+)", src, re.S); ur = re.sub(r"\s+", "", m.group(1))
                if pk == "inter":      # 界面里的引号、省略号、破折号用中文字体的全角形式
                    ur = ",".join(x for x in ur.split(",") if not re.match(r"U\+20(0|1|2)", x, re.I)) + (",U+2010-2013,U+2212" if sub == "latin" else "")
                    css.append(f'@font-face{{font-family:"QC Inter";font-weight:100 900;font-display:swap;src:url({n}) format("woff2");unicode-range:{ur}}}')
                else:
                    css.append(f'@font-face{{font-family:"QC Serif";font-style:{st};font-weight:200 900;font-display:swap;src:url({n}) format("woff2");unicode-range:{ur}}}')
                    if sub == "latin": css.append(f'@font-face{{font-family:"QC Serif Word";font-style:{st};font-weight:200 900;font-display:swap;src:url({n}) format("woff2");unicode-range:{LETTERS}}}')
    css += punct_css(ex)       # 放在最后，覆盖前面切片里的标点；文楷的弯引号是窄的，标点统一用宋体的全角字形
    open(os.path.join(OUT, "fonts.css"), "w", encoding="utf-8").write("\n".join(css) + "\n")
    print({k: round(v / 1e6, 2) for k, v in tot.items()}, "MB;", len(sl), "slices")

if __name__ == "__main__":
    if "--punct" in sys.argv:      # 只重做标点
        ex = lambda n, w, f: glob.glob(os.path.join(SRC, f"*expo-google-fonts*{n}", w, f))[0]
        p = os.path.join(OUT, "fonts.css"); old = re.split(r"/\* (?:quotes|punct) \*/", open(p, encoding="utf-8").read())[0].rstrip()
        open(p, "w", encoding="utf-8").write("\n".join([old] + punct_css(ex)) + "\n")
    else: main()
