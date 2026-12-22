/* 给 analysis/<试卷 id>.js 里已经写好的精讲补上读题标色。
   用法：node tools/add_keys.js <试卷 id> <补充.js>     补充文件：module.exports = { "8": { keys: [...], crux: 2, end: [3, "…"] }, … }
   只在每道题开头插入 keys、crux、end；这道题已有 keys 时换成新的。别的内容一个字也不动。 */
const fs = require("fs"), path = require("path"), vm = require("vm"), ROOT = path.join(__dirname, ".."), [, , id, file] = process.argv;
const f = path.join(ROOT, "analysis", `${id}.js`), P = require(path.resolve(file)); let t = fs.readFileSync(f, "utf8"), n = 0;
const load = (x) => { const c = { window: {} }; vm.createContext(c); vm.runInContext(x, c); return c.window.QC_ANA[id]; }, before = load(t);
for (const [k, v] of Object.entries(P)) {
  if (!before.q[k]) throw new Error(`没有这道题：${k}`);
  const esc = k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), re = new RegExp(`(^|[\\n,{])(\\s*)"${esc}":\\s*\\{[ \\t]*`, "g"), hit = [...t.matchAll(re)].filter((m) => /^\s*(?:\/\*k\*\/|\s*(?:answer|stemIssue|knowledge|idea)\s*:)/.test(t.slice(m.index + m[0].length, m.index + m[0].length + 40)));
  if (hit.length !== 1) throw new Error(`${k} 在文件里找到 ${hit.length} 处`);
  const at = hit[0].index + hit[0][0].length; let rest = t.slice(at); if (rest.startsWith("/*k*/")) rest = rest.slice(rest.indexOf("/*/k*/") + 6);
  const body = ["keys", "crux", "end"].filter((x) => v[x] !== undefined).map((x) => `${x}: ${JSON.stringify(v[x])}`).join(", ");
  t = `${t.slice(0, at)}/*k*/${body},/*/k*/ ${rest.trimStart()}`; n++;
}
const after = load(t); for (const k of Object.keys(before.q)) { const a = { ...before.q[k] }, b = { ...after.q[k] }; ["keys", "crux", "end"].forEach((x) => { delete a[x]; delete b[x]; }); if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${k} 的其他内容变了`); }
fs.writeFileSync(f, t); console.log(`${id}：补了 ${n} 道题`);
