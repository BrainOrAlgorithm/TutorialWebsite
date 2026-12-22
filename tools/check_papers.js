/* 检查 papers/*.js 的题面：题干和输入提示里有没有把答案写出来，有没有口号式用语。
   用法：node tools/check_papers.js */
const fs = require("fs"), path = require("path"), vm = require("vm"), DIR = path.join(__dirname, "..", "papers");
const clean = (t) => String(t).replace(/<\/?[a-zA-Z][\w-]*(?:\s+[\w:-]+(?:="[^"]*")?)*\s*\/?>/g, "").replace(/[\s_*$（）()\[\]，。、；：“”"'？！,;:?!]/g, "").toLowerCase();
let bad = 0; const say = (...a) => { bad++; console.log(...a); };
for (const f of fs.readdirSync(DIR).filter((x) => x.endsWith(".js"))) {
  const src = fs.readFileSync(path.join(DIR, f), "utf8"), ctx = { window: { JINAN_PAPERS: [] }, console }; vm.createContext(ctx); vm.runInContext(src, ctx);
  const w = src.match(/.{0,10}(?:名师|秒杀|绝杀|满分模板|双色矢量|超清).{0,10}/); if (w) say("用语", f, w[0]);
  if (/^\s*"?placeholder"?:/m.test(src)) say("提示", f, "不要写 placeholder，输入提示由程序按空的个数生成");
  for (const p of ctx.window.JINAN_PAPERS) for (const s of p.sections || []) for (const q of s.questions || []) {
    const stem = String(q.stem || ""), ans = [].concat(q.answer || [], q.accept || []).join("|").split("|").map(clean).filter((x) => x.length > 1);
    const first = clean(String([].concat(q.answer || "")[0]).split("|")[0]);
    for (const x of stem.match(/如\s?[^，。；如\n]{1,60}?(?=[）)。；\n，]|$)/g) || []) { const e = clean(x.slice(1)); if (e && (ans.includes(e) || (/^[a-e]{2,3}$/.test(first) && e === first))) say("泄露答案", p.id, q.num, x); }
  }
}
console.log(bad ? `${bad} 处要改` : "题面检查通过"); process.exit(bad ? 1 : 0);
