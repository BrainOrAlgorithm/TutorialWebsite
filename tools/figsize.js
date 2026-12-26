/* 配图显示多宽：让图里的字和题目的字差不多大，不用点开就看得清，也不会大得占满一屏。
   tools/figsize.json 是量好的数据（量法见 tools/figsize/README.md）：{ 图片路径: [宽, 高, 图里的字号, 最小的字号, 灰度比例, 上, 右, 下, 左的白边] }，
   单位是原图的像素；没有字的图字号是 0；四周没有多余白边的不写后四个数。
   build_index.js 调用 withSize，把算好的宽度写成 data-fk（几个字宽），页面按正文字号换算，学生调大字号时图跟着变大。
   多余的白边写成 data-cr（上、右、下、左各占百分之几），页面显示时裁掉，原图不动。
   新加的图没有量过也能用，页面会按图的形状估一个宽度；量过才准。 */
const fs = require("fs"), path = require("path");
const F = path.join(__dirname, "figsize.json"), D = fs.existsSync(F) ? JSON.parse(fs.readFileSync(F, "utf8")) : {};
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), r1 = (x) => Math.round(x * 10) / 10;

// w、h：图的宽高；em：图里大多数字的字号；min：最小的字号；gray：灰度多的是照片
function width(w, h, em, min, gray) {
  const r = w / h;
  if (!em) return { k: clamp((gray > 0.2 ? 19 : 15) * Math.sqrt(r), 9, Math.min(46, Math.max(10, w / 9))), nt: 1 };
  const at = (t) => (w / em) * t;                         // 图里的字显示成正文的 t 倍时，图有多宽
  let k = at(0.92);
  if (k > 40) k = Math.max(40, at(0.82));                 // 本来就很宽的图，字略小一点
  if (min && (k / w) * min < 0.62) k = Math.min(k * 1.25, (0.62 / min) * w);   // 最小的字也不能太小
  k = Math.max(k, Math.min(13 * Math.sqrt(r), at(1.15))); // 太小的图放大一点，字不超过正文的 1.15 倍
  k = Math.min(k, Math.max(29 * r, 12));                  // 不能太高：一屏看得全
  return { k: clamp(k, 8, 60) };
}
function svgWidth(html) {
  const v = html.match(/viewBox="[\d.\s-]*?([\d.]+)\s+([\d.]+)"/); if (!v) return null;
  const css = {}; for (const m of html.matchAll(/\.([\w-]+)\s*\{[^}]*?font(?:-size)?\s*:\s*(?:[^;}]*?\s)?([\d.]+)px/g)) css[m[1]] = +m[2];
  const L = [];
  for (const m of html.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const a = m[1], n = m[2].replace(/<[^>]+>/g, "").trim(); if (!n) continue;
    const s = a.match(/font-size\s*[=:]\s*"?\s*([\d.]+)/), c = a.match(/class="([^"]+)"/), f = a.match(/font\s*:\s*[^;"]*?([\d.]+)px/);
    L.push(s ? +s[1] : f ? +f[1] : c && c[1].split(/\s+/).map((x) => css[x]).find(Boolean) || +((html.match(/<(?:svg|g)\b[^>]*?font-size\s*[=:]\s*"?\s*([\d.]+)/) || [])[1] || 16));
  }
  L.sort((a, b) => a - b);
  return width(+v[1], +v[2], L.length ? L[Math.floor(L.length * 0.35)] : 0, L.length ? L[Math.floor(L.length * 0.1)] : 0, 0);
}
const attr = (x) => ` data-fk="${r1(x.k)}"${x.nt ? ' data-nt="1"' : ""}${x.cr ? ` data-cr="${x.cr}"` : ""}`;
const imgWidth = (src) => {
  const d = D[src.split("?")[0]]; if (!d) return null;
  const [w, h, em, min, gray, t = 0, r = 0, b = 0, l = 0] = d, x = width(w - l - r, h - t - b, em, min, gray);
  if (t + r + b + l) x.cr = [t / h, r / w, b / h, l / w].map((v) => r1(v * 100)).join(" ");
  return x;
};

function withSize(html) {
  const imgs = [...html.matchAll(/<img\b[^>]*?src="([^"]+)"[^>]*>/g)], svgs = html.match(/<svg\b/g) || [];
  if (/^\s*<img/.test(html) && imgs.length === 1) { const x = imgWidth(imgs[0][1]); return x ? html.replace("<img", "<img" + attr(x)) : html; }
  if (/^\s*<svg/.test(html) && svgs.length === 1 && !imgs.length) { const x = svgWidth(html); return x ? html.replace("<svg", "<svg" + attr(x)).replace(/(<svg\b[^>]*style="[^"]*?)max-width\s*:\s*\d+px;?/, "$1") : html; }
  // 外面包了一层、里面只有一张图的：宽度听图的，去掉外层写死的上限
  if (imgs.length + svgs.length === 1) { const x = imgs.length ? imgWidth(imgs[0][1]) : svgWidth(html); return x ? html.replace(/^(\s*<\w+)/, `$1${attr({ k: Math.min(60, x.k * (imgs.length ? 1.05 : 1) + 1.4), nt: x.nt })}`).replace(/^(\s*<\w+[^>]*style="[^"]*?)max-width\s*:\s*\d+px;?/, "$1") : html; }
  // 几张图拼在一起的：每张各记各的宽度，怎么排由页面决定（exam-engine.js 的 figLay）
  if (imgs.length + svgs.length > 1) return html.replace(/<img\b[^>]*?src="([^"]+)"[^>]*>/g, (m, u) => { const x = imgWidth(u); return x ? m.replace("<img", "<img" + attr({ k: x.k, nt: x.nt })) : m; })
    .replace(/<svg\b[\s\S]*?<\/svg>/g, (m) => { const x = svgWidth(m); return x ? m.replace("<svg", "<svg" + attr(x)) : m; });
  return html;
}
module.exports = { withSize, width, svgWidth, data: D };
