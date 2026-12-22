// 检查完形逐词精讲：node tools/check_en.js [试卷 id …]
const fs = require("fs"), path = require("path"), vm = require("vm"), ROOT = path.resolve(__dirname, "..");
const ids = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync(path.join(ROOT, "data/en")).map((f) => f.replace(/\.js$/, ""));
const POS = /^(n|v|vt|vi|adj|adv|prep|conj|pron|num|art|int|aux|modal v|link v|(?:v|n|adj|adv|prep|conj) ?\.? ?phr|phr)\.(?: ?\/ ?(n|v|adj|adv|prep|conj|pron)\.)*$/;
let fail = 0;
for (const id of ids) {
  const w = {}; w.window = w; vm.createContext(w); const E = [];
  const f = path.join(ROOT, "papers", id + ".js"); vm.runInContext(fs.readFileSync(f, "utf8"), w); vm.runInContext(fs.readFileSync(path.join(ROOT, "data/en", id + ".js"), "utf8"), w);
  const P = w.JINAN_PAPERS.find((p) => p.id === id), D = w.QC_EN[id], ex = new Map(); let n = 0;
  const N = (s) => String(s).replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").toLowerCase(), has = (s, x) => new RegExp("(?<![a-z])" + N(x).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![a-z])").test(N(s));
  for (const s of P.sections.filter((s) => /完形/.test(s.title || "") && (s.translation || []).length)) {
    const T = s.translation, plain = (t) => t.en.replace(/\[\[\d+\|([^\]]*)\]\]/g, "$1").replace(/\*\*/g, "");
    let pn = 0, lp; const para = T.map((t) => { if (t.heading) return 0; if (t.para !== lp) { pn++; lp = t.para; } return pn; });
    s.questions.forEach((q, qi) => {
      const no = String(q.num || (String(q.stem || "").match(/第\s*(\d+)\s*空/) || [])[1] || (String(q.id || "").match(/(\d+)$/) || [])[1]), d = D[no], e = (m) => E.push(`${no}：${m}`), bi = T.findIndex((t) => new RegExp(`\\[\\[${no}\\|`).test(t.en));
      n++; if (!d) return e("没有写"); if (bi < 0) return e("逐句翻译里找不到这一空");
      const own = plain(T[bi]), opts = (q.options || []).map((o) => (typeof o === "object" ? [o.key, o.text] : [String(o).trim()[0], String(o).replace(/^\s*[A-G]\s*[.．、:]?\s*/, "")])), ans = (opts.find((o) => o[0] === String(q.answer).trim()) || [])[1] || "";
      if (!Array.isArray(d.m) || d.m.length < 1 || d.m.length > 4) e("线索要有 1～3 条");
      (d.m || []).forEach(([a, rel, k, b, t], i) => {
        const L = `线索${i + 1} `, x = T[k - 1]; if (!x) return e(L + `没有第 ${k} 句`);
        if (a !== "____" && !has(own, a)) e(L + `“${a}”不在本句里`); if (!has(plain(x), b)) e(L + `“${b}”不在第 ${k} 句里`);
        if (!rel || rel.length > 8) e(L + "关系词要 2～6 个字"); if (String(t || "").length < 18) e(L + "说明太短");
        const dist = k - 1 - bi; if (dist !== -1 && /(^|[^再])上一句(?:说|里|的)/.test(t) && !d.m.some((y) => y[2] - 1 === bi - 1)) e(L + "写了“上一句”，但线索不在上一句"); if (dist !== 1 && /(^|[^再])下一句(?:说|里|的|开头)/.test(t) && !d.m.some((y) => y[2] - 1 === bi + 1)) e(L + "写了“下一句”，但线索不在下一句");
        if (dist === 0 && /^(?:上|下)一句/.test(t)) e(L + "线索在本句，却写了上一句或下一句");
        const pm = t.match(/第 ?(\d+) ?段/); if (pm && !d.m.some((y) => para[y[2] - 1] === +pm[1]) && para[bi] !== +pm[1]) e(L + `写了第 ${pm[1]} 段，线索在第 ${para[k - 1]} 段`);
      });
      if (!d.l || !/[。]$/.test(d.l) || !has(d.l, ans)) e("结论要写出答案这个词，并以句号结尾"); if (!d.r || d.r.length < 14) e("词的作用和变形太短");
      [d.l, d.r, ...(d.m || []).map((x) => x[4])].join("。").split(/[。！？；]/).forEach((x) => { if (x.replace(/[A-Za-z’' ,.?!"“”]/g, "").length > 62) e("句子太长：" + x.slice(0, 30)); });
      opts.forEach(([k, word]) => {
        const v = (d.w || {})[k], L = `${k} ${word} `; if (!Array.isArray(v) || v.length !== 5 || v.some((x) => !x)) return e(L + "五项没写全");
        const [pos, use, en, zh, why] = v; if (!POS.test(pos)) e(L + `词性写法不对：${pos}`); if (!has(en, word.replace(/\s*\/.*$/, "").replace(/\.$/, ""))) e(L + "例句里没有这个词形"); if (!/^[A-Z"“].*[.!?]["”]?$/.test(en)) e(L + "例句的大小写或标点不对");
        const c = en.split(/\s+/).length; if (c < 5 || c > 18) e(L + `例句 ${c} 个词`); if (!/[\u4e00-\u9fff].*[。！？”]$/.test(zh)) e(L + "例句翻译不完整"); if (ex.has(N(en))) e(L + "例句重复"); ex.set(N(en), 1); if (T.some((t) => N(plain(t)) === N(en))) e(L + "例句照抄了原文");
        if (why.length < 10 || /^(?:不合|不符合|与)?(?:语境|文意|题意)(?:不符|无关)?。?$/.test(why)) e(L + "理由太笼统"); if (!/[A-Za-z]/.test(use) && !/[\u4e00-\u9fff]/.test(use)) e(L + "用法没写");
      });
    });
  }
  if (!n) E.push("没有带逐句翻译的完形");
  const txt = JSON.stringify(D).match(/上义词|复现|逻辑衔接|显然|不难看出|——|与文意不符|不合语境/g); if (txt) E.push("不要用的说法：" + [...new Set(txt)].join("、"));
  console.log(`${E.length ? "✗" : "✓"} ${id}（${n} 空）`); E.forEach((x) => console.log("  " + x)); if (E.length) fail = 1;
}
process.exit(fail);
