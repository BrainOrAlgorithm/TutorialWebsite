/* 生成交接说明书：node docs/handoff/build.js   （需要 docx、playwright，本机起着网站：python3 -m http.server 8123）
   读 src/*.md，把 @@ 开头的行换成网站上真实的成品，输出 交接说明书.md、交接说明书.docx、交接说明书.pdf
   @@ex 试卷 题号 [大题 id]        一道题的原题和精讲数据（svg 省略，写 +svg 时照原样输出）
   @@tr 试卷 大题 从 到            逐句翻译的几句      @@sec 试卷 大题 字段[,字段]   大题里的某个字段
   @@cn 试卷 大题 字段             analysis 里 s["大题"] 的字段      @@img 文件 说明       @@file 路径       一份规范全文 */
const fs = require("fs"), path = require("path"), vm = require("vm"), ROOT = path.join(__dirname, "..", ".."), OUT = __dirname, rd = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const cache = {};
function load(id) {
  if (cache[id]) return cache[id];
  const w = {}; w.window = w; w.document = {}; w.localStorage = { getItem() {}, setItem() {} }; vm.createContext(w);
  const file = fs.existsSync(path.join(ROOT, `papers/${id}.js`)) ? `papers/${id}.js` : "papers/" + fs.readdirSync(path.join(ROOT, "papers")).find((f) => new RegExp(`"?id"?:\\s*"${id}"`).test(rd("papers/" + f)));
  for (const f of [file, "paper-core.js", `analysis/${id}.js`, `data/en/${id}.js`]) if (fs.existsSync(path.join(ROOT, f))) vm.runInContext(rd(f), w);
  const demo = `docs/handoff/samples/${id}.js`; if (!(w.QC_ANA || {})[id] && fs.existsSync(path.join(ROOT, demo))) vm.runInContext(rd(demo), w); // 示范
  const P = w.JINAN_PAPERS.find((p) => p.id === id); w.QCCore.normalizePaper(P);
  return (cache[id] = { P, file, demo: !fs.existsSync(path.join(ROOT, `analysis/${id}.js`)) && fs.existsSync(path.join(ROOT, demo)), A: (w.QC_ANA || {})[id], E: (w.QC_EN || {})[id] });
}
const J = (v) => JSON.stringify(v).replace(/","/g, '", "').replace(/\],\[/g, "], [");
const K = (k) => (/^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k));
const noSvg = (o, keep) => JSON.parse(JSON.stringify(o, (k, v) => (!keep && k === "svg" ? `<svg …>（共 ${String(v).length} 个字符，这里省略）` : v)));
// 对象写成一行一个字段、一行一个条目，读起来和源文件一样
function fmt(o, pad = "", deep = 0) {
  if (o === null || typeof o !== "object") return J(o);
  if (Array.isArray(o)) return o.length && typeof o[0] === "object" && J(o).length > 90 ? `[\n${o.map((x) => pad + "  " + (!Array.isArray(x) && J(x).length > 420 ? fmt(x, pad + "  ", deep + 1) : flat(x))).join(",\n")}\n${pad}]` : flat(o);
  return `{\n${Object.entries(o).map(([k, v]) => `${pad}  ${K(k)}: ${v && typeof v === "object" && J(v).length > 110 ? fmt(v, pad + "  ", deep + 1) : flat(v)}`).join(",\n")}\n${pad}}`;
}
const flat = (x) => (x && typeof x === "object" ? (Array.isArray(x) ? `[${x.map(flat).join(", ")}]` : `{ ${Object.entries(x).map(([k, v]) => `${K(k)}: ${flat(v)}`).join(", ")} }`) : JSON.stringify(x));
const plain = (t) => String(t == null ? "" : t).replace(/<br\s*\/?>/g, "\n").replace(/<u>/g, "〔画线〕").replace(/<\/u>/g, "〔/画线〕").replace(/<\/?[a-zA-Z][^<>]*>/g, "").trim();
const quote = (t) => plain(t).split("\n").filter((x) => x.trim()).map((x) => "> " + x.trim()).join("\n>\n");
const code = (s, lang = "js") => "```" + lang + "\n" + s + "\n```";
function find(id, num, sid) { const { P } = load(id); for (const s of P.sections) if (!sid || s.id === sid) for (const q of s.questions || []) if (String(q.num) === num) return { s, q }; throw new Error(`没有 ${id} ${num}`); }
function ex(id, num, sid, svg) {
  const { P, A, E, file, demo } = load(id), { s, q } = find(id, num, sid), o = [], en = P.subject === "英语";
  o.push(`**原题**　${P.title}　${plain(s.title).replace(/（(共|本|每|第|满分).*$/, "")}　第 ${num} 题`, "", quote(q.stem) || "> （题干见文章里的空格）"); if (q.stemZh) o.push(">", "> 中文：" + plain(q.stemZh).replace(/\n/g, " / "));
  const im = q.visual || q.imageId || q.visualId; if (im) o.push(">", `> （配图编号 ${im}，图在 data/vis/${id}.js 登记的文件里）`);
  const opts = q.options && q.options.length ? q.options : [], bank = !opts.length && (s.sharedOptions || []).length ? s.sharedOptions : null;
  if (opts.length) o.push(">", opts.map((x) => { const t = plain(typeof x === "object" ? `${x.key}. ${x.text}` : x), z = (q.optionsZh || {})[t[0]]; return "> " + t + (z ? `（${z}）` : ""); }).join("\n>\n"));
  if (bank) o.push(">", "> 选项库：", ">", bank.map((x) => `> ${x.key}. ${plain(x.text)}（${plain(x.zh)}）`).join("\n>\n"));
  if (/^sit|draw|self/.test(q.mode || "") || !opts.length) o.push(">", "> 原卷答案：" + plain(q.answer).slice(0, 600).replace(/\n/g, " / ")); else o.push(">", "> 原卷答案：" + plain(q.answer));
  const d = E && E[num], a = A && A.q && (A.q[`${s.id}|${num}`] || A.q[num]) || q.solution;
  if (en && d) {
    const n = new Set(); (d.m || []).forEach((m) => { n.add(+m[2]); const x = String(m[0]).match(/^(\d+)\|/); if (x) n.add(+x[1]); }); (s.translation || []).forEach((t, i) => { if (t.en.includes(`[[${num}|`)) n.add(i + 1); });
    const L = [...n].sort((x, y) => x - y).map((i) => `> ${i}. ${s.translation[i - 1].en}\n>\n> 　　${s.translation[i - 1].zh}`); if (L.length) o.push("", "**精讲里用到的句子**（前面是句子编号，由资料包给出）", "", L.join("\n>\n"));
    o.push("", `**写好的精讲**（\`data/en/${id}.js\`）`, "", code(`"${num}": ${fmt(d)}`));
  } else if (q.sit) o.push("", `**写好的讲解**（\`${file}\` 里这道题的 \`sit\` 字段）`, "", code(`sit: ${fmt(q.sit)}`));
  else if (a && demo) o.push("", `**精讲示范**（写这套卷子时放进 \`analysis/${id}.js\`）`, "", code(`"${num}": ${fmt(noSvg(a, svg))}`));
  else if (a) o.push("", `**写好的精讲**（\`${A && A.q && (A.q[num] || A.q[`${s.id}|${num}`]) ? `analysis/${id}.js` : `papers/${id}.js\` 里这道题的 \`solution\` 字段`}${A && A.q && (A.q[num] || A.q[`${s.id}|${num}`]) ? "`" : ""}）`, "", code(`"${num}": ${fmt(noSvg(a, svg))}`));
  else o.push("", "**现有解析**", "", code(`answer: ${flat(q.answer)},\nknowledgePoint: ${flat(q.knowledgePoint)},\nanalysis: ${flat(q.analysis)}`));
  return o.join("\n");
}
function expand(t) {
  return t.split("\n").map((ln) => {
    const m = ln.match(/^@@(\w+)\s+(.*)$/); if (!m) return ln; const a = m[2].trim().split(/\s+/);
    if (m[1] === "ex") return ex(a[0], a[1], a.find((x, i) => i > 1 && x[0] !== "+"), a.includes("+svg"));
    if (m[1] === "tr") { const s = load(a[0]).P.sections.find((x) => x.id === a[1]); return code(s.translation.slice(+a[2] - 1, +a[3]).map((x) => flat(x)).join(",\n")); }
    if (m[1] === "sec") { const s = load(a[0]).P.sections.find((x) => x.id === a[1]); return code(a[2].split(",").map((k) => `${k}: ${fmt(noSvg(s[k]))}`).join(",\n")); }
    if (m[1] === "cn") { const s = load(a[0]).A.s[a[1]]; return code(a[2].split(",").map((k) => `${k}: ${fmt(s[k])}`).join(",\n")); }
    if (m[1] === "img") return `![${a.slice(1).join(" ")}](img/${a[0]})`;
    if (m[1] === "file") return rd(a[0]).trim().replace(/^(#+) /gm, (x, h, i, all) => (all.slice(0, i).split("```").length % 2 ? "#".repeat(Math.min(6, h.length + 1)) + " " : x));
    throw new Error("不认识 " + ln);
  }).join("\n");
}
const md = fs.readdirSync(path.join(OUT, "src")).filter((f) => f.endsWith(".md")).sort().map((f) => { try { return expand(fs.readFileSync(path.join(OUT, "src", f), "utf8")).trim(); } catch (e) { throw new Error(f + "：" + e.message); } }).join("\n\n") + "\n";
fs.writeFileSync(path.join(OUT, "交接说明书.md"), md); console.log("Markdown", Math.round(Buffer.byteLength(md) / 1024), "KB");

/* ---------- Markdown → 块 ---------- */
const lines = md.split("\n"), B = []; let i = 0;
while (i < lines.length) {
  const l = lines[i]; let m;
  if (/^```/.test(l)) { const lang = l.slice(3), b = []; i++; while (!/^```\s*$/.test(lines[i])) b.push(lines[i++]); i++; B.push({ k: "code", lang, t: b }); continue; }
  if (!l.trim()) { i++; continue; }
  if ((m = l.match(/^(#{1,6}) (.*)$/))) { B.push({ k: "h", n: m[1].length, t: m[2] }); i++; continue; }
  if ((m = l.match(/^!\[(.*?)\]\((.*?)\)$/))) { B.push({ k: "img", f: m[2], t: m[1] }); i++; continue; }
  if (/^\|/.test(l)) { const r = []; while (i < lines.length && /^\|/.test(lines[i])) r.push(lines[i++].replace(/^\||\|\s*$/g, "").split(/(?<!\\)\|/).map((x) => x.trim().replace(/\\\|/g, "|"))); if (r[1] && r[1].every((x) => /^:?-+:?$/.test(x))) r.splice(1, 1); const n = Math.max(...r.map((x) => x.length)); r.forEach((x) => { while (x.length < n) x.push(""); }); B.push({ k: "table", r }); continue; }
  if (/^>/.test(l)) { const b = []; while (i < lines.length && /^>/.test(lines[i])) { const x = lines[i++].replace(/^>\s?/, ""); if (x.trim()) b.push(x); } B.push({ k: "quote", t: b }); continue; }
  if ((m = l.match(/^(\s*)([-*]|\d+\.)\s+(.*)$/))) { const it = []; while (i < lines.length) { const y = lines[i].match(/^(\s*)([-*]|\d+\.)\s+(.*)$/); if (y) { it.push({ d: y[1].length >= 2 ? 1 : 0, no: /\d/.test(y[2]) ? y[2] : "", t: y[3] }); i++; } else if (/^\s{2,}\S/.test(lines[i]) && it.length) { it[it.length - 1].t += (/[\u4e00-\u9fff，。；：]$/.test(it[it.length - 1].t) ? "" : " ") + lines[i].trim(); i++; } else break; } B.push({ k: "list", it }); continue; }
  let p = l; i++; while (i < lines.length && lines[i].trim() && !/^(#|>|\||```|!\[|\s*[-*]\s|\s*\d+\.\s)/.test(lines[i])) p += (/[\u4e00-\u9fff，。；：、）”]$/.test(p) ? "" : " ") + lines[i++].trim(); B.push({ k: "p", t: p });
}
// 行内：**加粗**、`代码`
const inl = (t) => { const o = []; let r = String(t); while (r) { const m = r.match(/\*\*(?=\S)((?:`[^`]*`|(?!\*\*)[^`])+?)\*\*|``(.+?)``|`([^`]+)`|(\$[^$\n]{1,120}\$)/); if (!m) { o.push({ t: r }); break; } if (m.index) o.push({ t: r.slice(0, m.index) }); if (m[1]) inl(m[1]).forEach((x) => o.push({ ...x, b: true })); else o.push({ t: (m[2] || m[3] || m[4]), c: true }); r = r.slice(m.index + m[0].length); } return o; };
const keyOf = (l) => l.match(/^(\s*(?:\{ )?)("?[\w$()（）①-⑨.|\-\u4e00-\u9fff]{1,40}"?)(:)(?=\s|$)/);
module.exports = { B, inl, keyOf, OUT, ROOT };
if (require.main === module) (async () => { await require("./to_pdf.js")(); await require("./to_docx.js")(); })();
