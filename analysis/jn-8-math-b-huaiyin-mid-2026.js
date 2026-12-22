/* 2026年4月济南市槐荫区八年级（下）期中数学 · 逐题精讲 */
(function () {
const R = "#e11d48", B = "#2563eb", G = "#16a34a", GRAY = "#9ca3af", AMBER = "#f59e0b";
const FIG = {
  q16: `<svg viewBox="0 0 380 240" xmlns="http://www.w3.org/2000/svg"><polygon points="42,208 142,208 107.0,95.4" fill="#2563eb" fill-opacity="0.14"/><polygon points="92.0,121.4 142,208 222.0,121.4" fill="#e11d48" fill-opacity="0.14"/><line x1="142" y1="34.8" x2="242" y2="208" stroke="#9ca3af" stroke-width="1.4" stroke-dasharray="4 4"/><line x1="142" y1="34.8" x2="42" y2="208" stroke="#1f2937" stroke-width="1.6"/><line x1="42" y1="208" x2="242" y2="208" stroke="#1f2937" stroke-width="1.6"/><line x1="242" y1="208" x2="342" y2="34.8" stroke="#1f2937" stroke-width="1.6"/><line x1="342" y1="34.8" x2="142" y2="34.8" stroke="#1f2937" stroke-width="1.6"/><line x1="142" y1="208" x2="107.0" y2="95.4" stroke="#1f2937" stroke-width="1.6"/><line x1="107.0" y1="95.4" x2="222.0" y2="121.4" stroke="#1f2937" stroke-width="1.6"/><line x1="222.0" y1="121.4" x2="142" y2="208" stroke="#1f2937" stroke-width="1.6"/><line x1="222.0" y1="121.4" x2="242" y2="208" stroke="#1f2937" stroke-width="1.6"/><line x1="142" y1="208" x2="92.0" y2="121.4" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="92.0" y1="121.4" x2="292.0" y2="121.4" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="242" y1="208" x2="92.0" y2="121.4" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 4"/><circle cx="92.0" cy="121.4" r="2.8" fill="#e11d48"/><circle cx="292.0" cy="121.4" r="2.8" fill="#e11d48"/><circle cx="107.0" cy="95.4" r="2.8" fill="#1f2937"/><circle cx="222.0" cy="121.4" r="2.8" fill="#1f2937"/><circle cx="142" cy="208" r="2.8" fill="#1f2937"/><text x="136" y="27.8" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><text x="30" y="220" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><text x="248" y="226" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><text x="354" y="31.8" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D</text><text x="142" y="227" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">E</text><text x="94.0" y="97.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">F</text><text x="228.0" y="112.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">G</text><text x="77.0" y="127.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#e11d48">M</text><text x="306.0" y="126.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#e11d48">N</text></svg>`,
  q23: `<svg viewBox="0 0 400 74" xmlns="http://www.w3.org/2000/svg"><line x1="20.8" y1="40" x2="376" y2="40" stroke="#1f2937" stroke-width="1.6"/><polygon points="376.0,40.0 367.0,43.5 367.0,36.5" fill="#1f2937"/><line x1="20.8" y1="28.0" x2="280" y2="28.0" stroke="#e11d48" stroke-width="2"/><line x1="280" y1="40" x2="280" y2="28.0" stroke="#e11d48" stroke-width="2"/><polygon points="13.8,28.0 23.8,24.0 23.8,32.0" fill="#e11d48"/><line x1="40" y1="40" x2="40" y2="35.2" stroke="#1f2937" stroke-width="1.6"/><text x="40" y="61" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" fill="#1f2937">0</text><line x1="120" y1="40" x2="120" y2="35.2" stroke="#1f2937" stroke-width="1.6"/><text x="120" y="61" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" fill="#1f2937">5</text><line x1="200" y1="40" x2="200" y2="35.2" stroke="#1f2937" stroke-width="1.6"/><text x="200" y="61" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" fill="#1f2937">10</text><line x1="280" y1="40" x2="280" y2="35.2" stroke="#1f2937" stroke-width="1.6"/><text x="280" y="61" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" fill="#1f2937">15</text><line x1="360" y1="40" x2="360" y2="35.2" stroke="#1f2937" stroke-width="1.6"/><text x="360" y="61" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" fill="#1f2937">20</text><circle cx="280" cy="40" r="4.5" fill="#e11d48"/><text x="384" y="60" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">a</text></svg>`,
  q25: `<svg viewBox="0 0 430 250" xmlns="http://www.w3.org/2000/svg"><polygon points="130,100 298,100 214,156" fill="#f59e0b" fill-opacity="0.18"/><line x1="18" y1="212" x2="418.4" y2="212" stroke="#1f2937" stroke-width="1.6"/><polygon points="418.4,212.0 409.4,215.5 409.4,208.5" fill="#1f2937"/><line x1="130" y1="240" x2="130" y2="16" stroke="#1f2937" stroke-width="1.6"/><polygon points="130.0,16.0 133.5,25.0 126.5,25.0" fill="#1f2937"/><line x1="130" y1="100" x2="46" y2="212" stroke="#1f2937" stroke-width="1.6"/><line x1="130" y1="100" x2="298" y2="100" stroke="#1f2937" stroke-width="1.6"/><line x1="298" y1="100" x2="214" y2="212" stroke="#1f2937" stroke-width="1.6"/><line x1="130" y1="212" x2="298" y2="100" stroke="#1f2937" stroke-width="1.6"/><line x1="130" y1="100" x2="331.6" y2="234.4" stroke="#1f2937" stroke-width="1.6"/><line x1="130" y1="100" x2="214" y2="44" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="214" y1="44" x2="298" y2="100" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="130" y1="100" x2="46" y2="156" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="46" y1="156" x2="214" y2="156" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="214" y1="156" x2="382" y2="156" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="298" y1="100" x2="382" y2="156" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="6 4"/><circle cx="214" cy="44" r="3.6" fill="#e11d48"/><circle cx="46" cy="156" r="3.6" fill="#2563eb"/><circle cx="382" cy="156" r="3.6" fill="#16a34a"/><circle cx="130" cy="100" r="2.8" fill="#1f2937"/><circle cx="298" cy="100" r="2.8" fill="#1f2937"/><circle cx="214" cy="156" r="2.8" fill="#1f2937"/><text x="118" y="95" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><text x="309" y="95" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D</text><text x="46" y="230" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><text x="214" y="230" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><text x="296" y="230" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">E</text><text x="120" y="229" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">O</text><text x="214" y="176" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">F</text><text x="228" y="40" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#e11d48">G<tspan font-size="11" dy="4" font-style="normal">1</tspan></text><text x="32" y="158" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#2563eb">G<tspan font-size="11" dy="4" font-style="normal">2</tspan></text><text x="398" y="158" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#16a34a">G<tspan font-size="11" dy="4" font-style="normal">3</tspan></text><text x="415.4" y="230" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">x</text><text x="118" y="24" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">y</text></svg>`,
  q26: `<svg viewBox="0 0 440 215" xmlns="http://www.w3.org/2000/svg"><polygon points="116,32.5 32,178 261.5,116.5" fill="#2563eb" fill-opacity="0.14"/><polygon points="261.5,116.5 334.2,158.5 376.2,85.8" fill="#e11d48" fill-opacity="0.18"/><line x1="116" y1="32.5" x2="32" y2="178" stroke="#1f2937" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="32" y1="178" x2="155.0" y2="178" stroke="#1f2937" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="116" y1="32.5" x2="407.0" y2="32.5" stroke="#1f2937" stroke-width="1.6"/><line x1="407.0" y1="32.5" x2="323.0" y2="178" stroke="#1f2937" stroke-width="1.6"/><line x1="323.0" y1="178" x2="155.0" y2="178" stroke="#1f2937" stroke-width="1.6"/><line x1="116" y1="32.5" x2="155.0" y2="178" stroke="#1f2937" stroke-width="1.6"/><line x1="155.0" y1="178" x2="261.5" y2="116.5" stroke="#1f2937" stroke-width="1.6"/><line x1="116" y1="32.5" x2="261.5" y2="116.5" stroke="#1f2937" stroke-width="1.6"/><line x1="32" y1="178" x2="376.2" y2="85.8" stroke="#1f2937" stroke-width="1.6"/><line x1="261.5" y1="116.5" x2="334.2" y2="158.5" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="6 4"/><polyline points="111.5,40.3 119.3,44.8 123.8,37.0" fill="none" stroke="#2563eb" stroke-width="1.4"/><polyline points="327.3,154.5 331.3,147.6 338.2,151.6" fill="none" stroke="#e11d48" stroke-width="1.4"/><path d="M43.0 158.9 A22 22 0 0 1 53.3 172.3" fill="none" stroke="#16a34a" stroke-width="1.6"/><path d="M356.9 91.0 A20 20 0 0 0 366.2 103.1" fill="none" stroke="#16a34a" stroke-width="1.6"/><circle cx="261.5" cy="116.5" r="2.8" fill="#1f2937"/><circle cx="376.2" cy="85.8" r="2.8" fill="#1f2937"/><circle cx="155.0" cy="178" r="2.8" fill="#1f2937"/><circle cx="334.2" cy="158.5" r="2.8" fill="#e11d48"/><text x="106" y="27.5" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><text x="418.0" y="29.5" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><text x="320.0" y="197" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><text x="20" y="186" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D</text><text x="155.0" y="197" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">E</text><text x="390.2" y="90.8" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">H</text><text x="350.2" y="167.5" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#e11d48">M</text><text x="265.5" y="105.5" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D<tspan font-size="11" dy="4" font-style="normal">1</tspan></text></svg>` };
(window.QC_ANA = window.QC_ANA || {})["jn-8-math-b-huaiyin-mid-2026"] = { q: {
"1": {
  answer: "A",
  knowledge: [{ name: "因式分解", content: "把一个多项式化成几个整式的**乘积**，叫做因式分解。判断一个式子是不是因式分解，看两点：等号右边最后是乘法；把右边乘开，和左边相等。" }],
  keys: [
    { q: "从左到右的变形", m: "只看左边怎样变成右边，方向不能反过来看。", at: [["C", "从左到右"], ["D", "从左到右"]] },
    { goal: true, q: "因式分解", m: "找右边是几个整式相乘、乘开后又和左边相等的一项。" }],
  idea: "先看每一项的右边是不是几个整式相乘，再把右边乘开，看和左边是否相等。",
  steps: [{ title: "看 A 的右边是不是乘积，再乘开检验", work: ["A 的右边是 $2a$ 与 $(a-3b)$ 相乘，是乘积", "乘开：$2a(a-3b)=2a\\cdot a-2a\\cdot 3b=2a^2-6ab$，和 A 的左边相等"], why: "因式分解的结果必须是乘积，所以第一眼看右边最后一步是乘法还是加减法。" }],
  options: [
    { key: "A", correct: true, reason: "左边是多项式，右边是 $2a$ 与 $(a-3b)$ 的乘积，左右也相等，是因式分解。" },
    { key: "B", correct: false, reason: "右边 $a(a+1)+1$ 最后一步是加 $1$，整个式子是和，不是乘积。" },
    { key: "C", correct: false, reason: "从左到右是把乘积 $(a+b)(a-b)$ 乘开成 $a^2-b^2$，这是整式乘法，方向正好相反。" },
    { key: "D", correct: false, reason: "从左到右是把乘积 $a(a+b)$ 乘开成 $a^2+ab$，这也是整式乘法。" }],
  pitfalls: ["看到 B 的右边有括号就选 B。B 的左边分解因式应是 $a^2+2a+1=(a+1)^2$，这样整个右边才是乘积。"],
  summary: "判断因式分解：右边是乘积，乘开又等于左边，两条都满足才算。" },
"2": {
  answer: "B",
  knowledge: [{ name: "分式有意义的条件", content: "分式的分母不能等于 $0$。求字母的范围时，只要令分母 $\\ne 0$，与分子无关。" }],
  keys: [
    { q: "有意义", m: "分式有意义，就是分母不等于 $0$。", at: [[1, "$\\because$ 分式 $\\dfrac{3}{x-3}$ 有意义"]] },
    { goal: true, q: "x 应满足的条件", m: "由“分母不等于 $0$”求出 $x$ 不能取哪个数。" }],
  idea: "找到分母 $x-3$，让它不等于 $0$，再求 $x$。",
  steps: [{ title: "令分母不等于 0", work: ["$\\because$ 分式 $\\dfrac{3}{x-3}$ 有意义", "$\\therefore x-3\\ne 0$（分母不能为 $0$）", "$\\therefore x\\ne 3$"], why: "看到“有意义”三个字，就去看分母。" }],
  options: [
    { key: "A", correct: false, reason: "只取 $x>3$ 会漏掉很多数，例如 $x=0$ 时分母是 $-3$，分式也有意义。" },
    { key: "B", correct: true, reason: "只有 $x=3$ 时分母为 $0$，其他的数都可以取。" },
    { key: "C", correct: false, reason: "$x=3$ 时分母 $3-3=0$，分式没有意义。" },
    { key: "D", correct: false, reason: "只取 $x<3$ 会漏掉很多数，例如 $x=4$ 时分母是 $1$，分式也有意义。" }],
  pitfalls: ["把“分母不等于 $0$”记成“分母大于 $0$”，就会错选 A。分母是负数时分式也有意义。"],
  summary: "分式有意义，令分母不等于 $0$。" },
"3": {
  answer: "C",
  knowledge: [{ name: "公因式的找法", content: "公因式是多项式的每一项都有的因式。找公因式时，系数取各项系数的最大公因数；字母取每一项都有的字母，次数取这个字母在各项中最低的次数。把这两部分乘起来，就是应提取的公因式。" }],
  keys: [
    { q: "2m² + 8mn", m: "这个多项式有两项：$2m^2$ 和 $8mn$，要找两项都有的部分。", at: [[1, "两项是 $2m^2$ 和 $8mn$"]] },
    { goal: true, q: "应提取的公因式", m: "要把两项都有的部分全部提出来，不能只提一部分。" }],
  idea: "先找系数的最大公因数，再找两项都有的字母，最后乘起来。",
  steps: [{ title: "分别看系数和字母", work: ["两项是 $2m^2$ 和 $8mn$", "系数：$2$ 和 $8$ 的最大公因数是 $2$", "字母：两项都有 $m$，$m$ 在 $2m^2$ 里是 $2$ 次，在 $8mn$ 里是 $1$ 次，取最低的 $1$ 次，就是 $m$", "$\\therefore$ 公因式是 $2m$"], why: "“应提取的公因式”要提得干净，所以系数和字母都要看。" }],
  options: [
    { key: "A", correct: false, reason: "只看了系数，漏了两项都有的字母 $m$。" },
    { key: "B", correct: false, reason: "只看了字母，漏了系数的最大公因数 $2$。" },
    { key: "C", correct: true, reason: "提出 $2m$ 后得 $2m(m+4n)$，括号里的 $m$ 与 $4n$ 不再有公因式。" },
    { key: "D", correct: false, reason: "第一项 $2m^2$ 里没有字母 $n$，$n$ 不能提出来。" }],
  pitfalls: ["提完以后不检查括号里还有没有公因式，就会只提出 $2$ 或只提出 $m$。"],
  summary: "找公因式：系数取最大公因数，相同字母取最低次数。" },
"4": {
  answer: "A",
  knowledge: [{ name: "分式的基本性质", content: "分式的分子和分母同时**乘（或除以）同一个不等于 0 的整式**，分式的值不变。同时加上或减去同一个数，分式的值一般会变。" }],
  keys: [
    { q: "一定相等", m: "字母取什么数都要相等。只要能举出一组数不相等，这一项就不能选。", at: [["B", "不能说一定相等"], ["C", "$a=2$，$b=1$，$c=1$"], ["D", "$a=3$，$b=2$，$c=1$"]] }],
  idea: "看每一项是由 $\\dfrac{b}{a}$ 的分子、分母同时做了什么运算得到的，再用分式的基本性质判断。",
  steps: [{ title: "把 A 约分", work: ["$\\dfrac{2b}{2a}=\\dfrac{2b\\div 2}{2a\\div 2}=\\dfrac{b}{a}$（分子、分母同时除以 $2$，$2$ 不等于 $0$）"], why: "分式变形只允许同乘、同除，而且乘或除以的数不能是 $0$，所以先看是不是乘除，再看会不会是 $0$。" }],
  options: [
    { key: "A", correct: true, reason: "分子、分母都乘了 $2$，$2$ 一定不是 $0$，所以一定相等。" },
    { key: "B", correct: false, reason: "分子、分母都乘了 $c$，题目没有说 $c\\ne 0$。$c=0$ 时分母 $ac=0$，这个分式没有意义，不能说一定相等。" },
    { key: "C", correct: false, reason: "分子、分母都加了 $c$。取 $a=2$，$b=1$，$c=1$：$\\dfrac{b}{a}=\\dfrac{1}{2}$，而 $\\dfrac{b+c}{a+c}=\\dfrac{2}{3}$，不相等。" },
    { key: "D", correct: false, reason: "分子、分母都减了 $c$。取 $a=3$，$b=2$，$c=1$：$\\dfrac{b}{a}=\\dfrac{2}{3}$，而 $\\dfrac{b-c}{a-c}=\\dfrac{1}{2}$，不相等。" }],
  pitfalls: ["选 B 时没有想到 $c$ 可能等于 $0$。看到同乘一个字母，要先问这个字母能不能是 $0$。"],
  summary: "分式变形只能同乘、同除，而且乘或除以的式子不能为 $0$。" },
"5": {
  answer: "D",
  knowledge: [
    { name: "等腰梯形的性质", content: "两腰相等的梯形是等腰梯形，等腰梯形同一底边上的两个角相等。" },
    { name: "平行线的性质", content: "两直线平行，同旁内角互补（两个角的和是 $180^\\circ$）。" }],
  keys: [
    { q: "AB = DC", m: "两腰相等，梯形 $ABCD$ 是等腰梯形，下底 $BC$ 上的 $\\angle B$ 与 $\\angle C$ 相等。", at: [[1, "$\\because$ 梯形 $ABCD$ 中 $AB=DC$"]] },
    { q: "∠B = 60°", m: "由它得到 $\\angle C$ 的度数。", at: [[1, "$\\therefore\\angle C=\\angle B=60^\\circ$"]] },
    { q: "AD ∥ BC", m: "$\\angle D$ 与 $\\angle C$ 是同旁内角，和是 $180^\\circ$。", at: [[2, "$\\because AD\\parallel BC$"]] },
    { goal: true, q: "∠D 的度数", m: "先求出 $\\angle C$，再用 $180^\\circ$ 减去 $\\angle C$。" }],
  idea: "先用等腰梯形求出 $\\angle C$，再用平行线求 $\\angle D$。",
  steps: [
    { title: "求 $\\angle C$", work: ["$\\because$ 梯形 $ABCD$ 中 $AB=DC$", "$\\therefore$ 梯形 $ABCD$ 是等腰梯形", "$\\therefore\\angle C=\\angle B=60^\\circ$（等腰梯形同一底边上的两个角相等）"], why: "已知的 $\\angle B$ 和要求的 $\\angle D$ 不挨着，中间要用 $\\angle C$ 连起来。" },
    { title: "求 $\\angle D$", work: ["$\\because AD\\parallel BC$", "$\\therefore\\angle D+\\angle C=180^\\circ$（两直线平行，同旁内角互补）", "$\\therefore\\angle D=180^\\circ-60^\\circ=120^\\circ$"], why: "$\\angle D$ 和 $\\angle C$ 在腰 $DC$ 的两端，夹在平行线 $AD$、$BC$ 之间，正好是同旁内角。" }],
  crux: 1, end: [2, "$\\therefore\\angle D=180^\\circ-60^\\circ=120^\\circ$"],
  options: [
    { key: "A", correct: false, reason: "$60^\\circ$ 是 $\\angle C$ 的度数，不是 $\\angle D$ 的度数。" },
    { key: "B", correct: false, reason: "$80^\\circ+60^\\circ=140^\\circ$，不是 $180^\\circ$，$\\angle D$ 与 $\\angle C$ 就不互补了。" },
    { key: "C", correct: false, reason: "$100^\\circ+60^\\circ=160^\\circ$，不是 $180^\\circ$，$\\angle D$ 与 $\\angle C$ 就不互补了。" },
    { key: "D", correct: true, reason: "$120^\\circ+60^\\circ=180^\\circ$，$\\angle D$ 与 $\\angle C$ 互补。" }],
  pitfalls: ["看到 $\\angle D$ 与 $\\angle B$ 是对角，就以为 $\\angle D=\\angle B=60^\\circ$，错选 A。对角相等是平行四边形的性质，梯形没有。"],
  summary: "等腰梯形求角：同一底边上的角相等，同一条腰两端的角互补。" },
"6": {
  answer: "D",
  knowledge: [
    { name: "平行四边形的性质", content: "平行四边形的对边平行且相等。" },
    { name: "等角对等边", content: "一个三角形里如果有两个角相等，那么这两个角所对的边也相等。" }],
  keys: [
    { q: "平行四边形 ABCD", m: "$AD\\parallel BC$，能得到相等的内错角；$BC=AD$，能求出 $BC$。", at: [[1, "$\\because AD\\parallel BC$（平行四边形的对边平行）"], [2, "$\\because BC=AD=4$（平行四边形的对边相等）"]] },
    { q: "∠BAD 的平分线交 BC 于点 E", m: "$AE$ 把 $\\angle BAD$ 分成相等的两个角：$\\angle BAE=\\angle DAE$。", at: [[1, "$\\because AE$ 平分 $\\angle BAD$"]] },
    { q: "AB = 3，AD = 4", m: "$AB$ 用来得到 $BE$，$AD$ 用来得到 $BC$。", at: [[1, "$\\therefore BE=AB=3$（在 $\\triangle ABE$ 中，等角对等边）"], [2, "$\\because BC=AD=4$（平行四边形的对边相等）"]] },
    { goal: true, q: "EC 的长", m: "$EC=BC-BE$，要先求出 $BC$ 和 $BE$。" }],
  idea: "$EC$ 是 $BC$ 去掉 $BE$ 剩下的一段。先用角平分线和平行线求出 $BE$，再用 $BC$ 减去 $BE$。",
  steps: [
    { title: "证明 $BE=AB$", work: ["$\\because AE$ 平分 $\\angle BAD$", "$\\therefore\\angle BAE=\\angle DAE$（角平分线的定义）", "$\\because AD\\parallel BC$（平行四边形的对边平行）", "$\\therefore\\angle DAE=\\angle BEA$（两直线平行，内错角相等）", "$\\therefore\\angle BAE=\\angle BEA$（都等于 $\\angle DAE$）", "$\\therefore BE=AB=3$（在 $\\triangle ABE$ 中，等角对等边）"], why: "角平分线和平行线同时出现，常常能得到一个等腰三角形，这里是 $\\triangle ABE$。" },
    { title: "求 $EC$", work: ["$\\because BC=AD=4$（平行四边形的对边相等）", "$\\therefore EC=BC-BE=4-3=1$"], why: "点 $E$ 在线段 $BC$ 上，所以 $BC=BE+EC$。" }],
  crux: 1, end: [2, "$\\therefore EC=BC-BE=4-3=1$"],
  options: [
    { key: "A", correct: false, reason: "$4$ 是整条 $BC$ 的长，没有减去 $BE$。" },
    { key: "B", correct: false, reason: "$3$ 是 $BE$ 的长，不是 $EC$ 的长。" },
    { key: "C", correct: false, reason: "把点 $E$ 当成了 $BC$ 的中点，算成 $4\\div 2=2$。题目没有说 $E$ 是中点。" },
    { key: "D", correct: true, reason: "$BC=4$，$BE=3$，相差 $1$。" }],
  pitfalls: ["找错相等的边，写成 $AE=AB$。在 $\\triangle ABE$ 里，$\\angle BEA$ 对的边是 $AB$，$\\angle BAE$ 对的边是 $BE$，所以相等的是 $AB$ 和 $BE$。"],
  summary: "平行四边形里有角平分线，就去找等腰三角形。" },
"7": {
  answer: "C",
  knowledge: [{ name: "菱形的性质", content: "菱形的四条边相等；对角线互相垂直平分；菱形是轴对称图形，对称轴是两条对角线所在的直线。对角线相等是矩形的性质。" }],
  keys: [
    { q: "菱形", m: "想一想菱形的边、对角线、对称性各有什么性质。", at: [["A", "菱形的四条边"], ["B", "菱形的对角线"], ["D", "菱形是轴对称图形"]] },
    { q: "不一定具有", m: "要找的是：有些菱形有、有些菱形没有的性质。", at: [["C", "不是所有菱形都有"]] }],
  idea: "把四个选项和菱形的性质逐条对照，找出不是每个菱形都有的一条。",
  steps: [{ title: "举一个对角线不相等的菱形", work: ["画一个边长为 $2$、有一个角是 $60^\\circ$ 的菱形", "短对角线把菱形分成两个等边三角形，所以短对角线长 $2$", "两条对角线互相垂直平分，短对角线的一半是 $2\\div 2=1$，边长 $2$ 是斜边，所以长对角线的一半是 $\\sqrt{2^2-1^2}=\\sqrt{3}$（勾股定理），长对角线长 $2\\sqrt{3}$", "$2\\ne 2\\sqrt{3}$，这个菱形的对角线不相等"], why: "要说明“不一定”，举出一个没有这条性质的菱形就够了。" }],
  options: [
    { key: "A", correct: true, reason: "菱形的四条边都相等，每个菱形都有这条性质。" },
    { key: "B", correct: true, reason: "菱形的对角线互相垂直，每个菱形都有这条性质。" },
    { key: "C", correct: false, reason: "不是所有菱形都有。只有四个角都是直角的菱形（正方形），对角线才相等。" },
    { key: "D", correct: true, reason: "菱形是轴对称图形，沿任意一条对角线对折都能重合。" }],
  pitfalls: ["把菱形和矩形的对角线性质记混：菱形的对角线垂直，矩形的对角线相等。"],
  summary: "菱形看“边相等、对角线垂直”，矩形看“角是直角、对角线相等”。" },
"8": {
  answer: "B",
  knowledge: [{ name: "三角形的中位线定理", content: "连接三角形两边中点的线段叫中位线。中位线平行于第三边，并且等于第三边的一半。" }],
  keys: [
    { q: "点 D、E、F 分别是 AB、AC、BC 的中点", m: "$DE$、$EF$ 都是 $\\triangle ABC$ 的中位线；$DB$、$BF$ 分别是 $AB$、$BC$ 的一半。", at: [[1, "$\\because D$、$F$ 分别是 $AB$、$BC$ 的中点"], [2, "$\\because D$、$E$ 分别是 $AB$、$AC$ 的中点"], [2, "$\\because E$、$F$ 分别是 $AC$、$BC$ 的中点"]] },
    { q: "AB = 10", m: "它的一半是 $5$，用来求 $DB$ 和 $EF$。", at: [[1, "$\\therefore DB=\\dfrac{1}{2}AB=\\dfrac{1}{2}\\times 10=5$"], [2, "$\\therefore EF=\\dfrac{1}{2}AB=\\dfrac{1}{2}\\times 10=5$（中位线定理）"]] },
    { q: "BC = 9", m: "它的一半是 $4.5$，用来求 $BF$ 和 $DE$。", at: [[1, "$BF=\\dfrac{1}{2}BC=\\dfrac{1}{2}\\times 9=4.5$"], [2, "$\\therefore DE=\\dfrac{1}{2}BC=\\dfrac{1}{2}\\times 9=4.5$（中位线定理）"]] },
    { goal: true, q: "四边形 DBFE 的周长", m: "四条边是 $DB$、$BF$、$FE$、$ED$，把四条边加起来。" }],
  idea: "四边形 $DBFE$ 的四条边里，$DB$、$BF$ 是边的一半，$DE$、$EF$ 是中位线。分别求出来再相加。",
  steps: [
    { title: "求 $DB$ 和 $BF$", work: ["$\\because D$、$F$ 分别是 $AB$、$BC$ 的中点", "$\\therefore DB=\\dfrac{1}{2}AB=\\dfrac{1}{2}\\times 10=5$", "$BF=\\dfrac{1}{2}BC=\\dfrac{1}{2}\\times 9=4.5$"], why: "这两条边在三角形的边上，用中点直接求。" },
    { title: "求 $DE$ 和 $EF$", work: ["$\\because D$、$E$ 分别是 $AB$、$AC$ 的中点", "$\\therefore DE=\\dfrac{1}{2}BC=\\dfrac{1}{2}\\times 9=4.5$（中位线定理）", "$\\because E$、$F$ 分别是 $AC$、$BC$ 的中点", "$\\therefore EF=\\dfrac{1}{2}AB=\\dfrac{1}{2}\\times 10=5$（中位线定理）"], why: "一条线段的两端都是中点，就想到中位线。中位线等于没有碰到的那条边的一半。" },
    { title: "求周长", work: ["$DB+BF+FE+ED=5+4.5+5+4.5=19$"], why: "周长就是四条边的和。" }],
  crux: 2, end: [3, "$DB+BF+FE+ED=5+4.5+5+4.5=19$"],
  options: [
    { key: "A", correct: false, reason: "把四条边都当成 $4.5$，得到 $4.5\\times 4=18$。实际上 $DB$ 和 $EF$ 是 $5$。" },
    { key: "B", correct: true, reason: "$DB$ 与 $EF$ 合起来等于 $AB$，$BF$ 与 $DE$ 合起来等于 $BC$，周长就是 $10+9=19$。" },
    { key: "C", correct: false, reason: "把四条边都当成 $5$，得到 $5\\times 4=20$。实际上 $BF$ 和 $DE$ 是 $4.5$。" },
    { key: "D", correct: false, reason: "周长应等于 $AB+BC$，$21$ 比 $10+9$ 多了 $2$。" }],
  pitfalls: ["弄错中位线对应哪条边，把 $DE$ 写成 $AB$ 的一半。$DE$ 的两端在 $AB$、$AC$ 上，它等于第三边 $BC$ 的一半。"],
  summary: "看到两个中点相连，就用中位线定理求长度。" },
"9": {
  answer: "A",
  knowledge: [
    { name: "除式的求法", content: "被除式（除号前面的式子）$\\div$ 除式（除号后面的式子）$=$ 商（除得的结果），所以除式 $=$ 被除式 $\\div$ 商。" },
    { name: "分式的除法", content: "除以一个分式，等于乘这个分式的倒数（分子、分母交换位置）。乘之前先分解因式，再约分。" }],
  keys: [
    { q: "除号后面的式子污染", m: "被污染的是除式，除式等于被除式除以商。", at: [[1, "被污染的式子 $=\\dfrac{4-x^2}{3x^2-2xy}\\div\\dfrac{x+2}{3x-2y}$"]] },
    { q: "答案为 (x + 2) / (3x - 2y)", m: "这是除法的结果，也就是商。", at: [[1, "被污染的式子 $=\\dfrac{4-x^2}{3x^2-2xy}\\div\\dfrac{x+2}{3x-2y}$"]] },
    { goal: true, q: "被污染的式子为", m: "列出除法算式，再化成最简。" }],
  idea: "用“除式 $=$ 被除式 $\\div$ 商”列式，再把除法变成乘法，分解因式后约分。",
  steps: [
    { title: "列出求除式的算式", work: ["被污染的式子 $=\\dfrac{4-x^2}{3x^2-2xy}\\div\\dfrac{x+2}{3x-2y}$"], why: "和整数除法一样：$6\\div 2=3$，要求除数 $2$，就用 $6\\div 3$。" },
    { title: "变成乘法，分解因式", work: ["$=\\dfrac{4-x^2}{3x^2-2xy}\\cdot\\dfrac{3x-2y}{x+2}$（除以一个分式，等于乘它的倒数）", "$=\\dfrac{(2+x)(2-x)}{x(3x-2y)}\\cdot\\dfrac{3x-2y}{x+2}$（分子用平方差公式，分母提公因式 $x$）"], why: "约分只能约去相乘的因式，所以要先把分子、分母都写成乘积。" },
    { title: "约分", work: ["$=\\dfrac{2-x}{x}$（约去 $x+2$ 和 $3x-2y$）"], why: "$2+x$ 就是 $x+2$（加法交换位置，和不变），所以能约去。" }],
  crux: 1, end: [3, "$=\\dfrac{2-x}{x}$（约去 $x+2$ 和 $3x-2y$）"],
  options: [
    { key: "A", correct: true, reason: "取 $x=1$，$y=1$ 检验：被除式是 $3$，商是 $3$，除式应是 $1$；$\\dfrac{2-x}{x}=1$，对得上。" },
    { key: "B", correct: false, reason: "把 $4-x^2$ 错分解成 $(x+2)(x-2)$，符号反了。$(x+2)(x-2)$ 等于 $x^2-4$。" },
    { key: "C", correct: false, reason: "取 $x=1$，$y=1$ 时，除式应是 $1$，而 $\\dfrac{2}{x+2}=\\dfrac{2}{3}$，对不上。" },
    { key: "D", correct: false, reason: "取 $x=1$，$y=1$ 时，除式应是 $1$，而 $\\dfrac{x+1}{2x-1}=2$，对不上。" }],
  pitfalls: ["把被除式和商相乘。求除式要用除法，只有求被除式时才用“商乘除式”。", "第 2 步把 $\\div$ 改成了乘号，却忘了把除号后面的分式上下颠倒。改乘号和颠倒要同时做。"],
  summary: "求除式，用被除式除以商；分式乘除先分解因式，再约分。" },
"10": {
  answer: "D",
  knowledge: [
    { name: "同角的余角相等", content: "两个角都和同一个角相加得 $90^\\circ$，那么这两个角相等。图中直角多时常用它找相等的角。" },
    { name: "全等三角形的判定（AAS）", content: "两个角和其中一个角的对边分别相等的两个三角形全等。全等三角形的对应边相等。" },
    { name: "勾股定理", content: "直角三角形中，两条直角边的平方和等于斜边的平方。" }],
  keys: [
    { q: "∠DBC = 45°", m: "$\\triangle BDE$ 是等腰直角三角形，$BE=DE$。", at: [[2, "$\\because\\angle DBC=45^\\circ$，$\\angle BED=90^\\circ$"], [3, "$\\therefore\\angle ADB=\\angle DBC=45^\\circ$（两直线平行，内错角相等）"]] },
    { q: "DE ⊥ BC 于点 E", m: "$\\angle BED=\\angle DEC=90^\\circ$。", at: [[1, "$\\because DE\\perp BC$"], [2, "$\\angle BEH=\\angle DEC=90^\\circ$"]] },
    { q: "BF ⊥ CD 于点 F", m: "$\\angle BFC=90^\\circ$；又因为 $AB\\parallel CD$，所以 $BF$ 也垂直于 $AB$。", at: [[1, "$\\because BF\\perp CD$"], [4, "$\\because AB\\parallel CD$，$BF\\perp CD$"]] },
    { q: "平行四边形 ABCD", m: "对角相等、对边平行且相等，$\\angle A$ 和 $AB$ 都能换到 $\\triangle DEC$ 里去。", at: [[1, "$\\because\\angle A=\\angle C$（平行四边形的对角相等）"], [2, "$\\because AB=DC$（平行四边形的对边相等）"]] },
    { goal: true, q: "其中正确的结论是", m: "四个结论逐个判断，每个都要有理由。" }],
  idea: "先用两个垂直证明 $\\angle BHE=\\angle C$，得到①。再证明 $\\triangle BEH\\cong\\triangle DEC$，得到②。然后算③里两个角的大小，最后用②和勾股定理判断④。",
  steps: [
    { title: "判断①：$\\angle A=\\angle BHE$", work: ["$\\because DE\\perp BC$", "$\\therefore\\angle BHE+\\angle HBE=90^\\circ$（点 $H$ 在 $DE$ 上，所以 $\\triangle BHE$ 是直角三角形，两个锐角互余）", "$\\because BF\\perp CD$", "$\\therefore\\angle C+\\angle FBC=90^\\circ$（$\\triangle BCF$ 是直角三角形，两个锐角互余）", "$\\because\\angle HBE$ 与 $\\angle FBC$ 是同一个角", "$\\therefore\\angle BHE=\\angle C$（同角的余角相等）", "$\\because\\angle A=\\angle C$（平行四边形的对角相等）", "$\\therefore\\angle A=\\angle BHE$，①正确"], why: "$\\angle A$ 和 $\\angle BHE$ 离得远，先把 $\\angle A$ 换成 $\\angle C$，$\\angle C$ 和 $\\angle BHE$ 都在直角三角形里。" },
    { title: "判断②：$AB=BH$", work: ["$\\because\\angle DBC=45^\\circ$，$\\angle BED=90^\\circ$", "$\\therefore\\angle BDE=180^\\circ-90^\\circ-45^\\circ=45^\\circ$（三角形内角和）", "$\\therefore BE=DE$（等角对等边）", "在 $\\triangle BEH$ 和 $\\triangle DEC$ 中", "$\\angle BHE=\\angle C$（第 1 步已证）", "$\\angle BEH=\\angle DEC=90^\\circ$", "$BE=DE$", "$\\therefore\\triangle BEH\\cong\\triangle DEC$（AAS）", "$\\therefore BH=DC$（全等三角形的对应边相等）", "$\\because AB=DC$（平行四边形的对边相等）", "$\\therefore AB=BH$，②正确"], why: "$AB$ 和 $BH$ 不在同一个三角形里。把 $AB$ 换成 $DC$ 后，$DC$ 和 $BH$ 分别在 $\\triangle DEC$ 和 $\\triangle BEH$ 里，证明全等就行。" },
    { title: "判断③：$\\angle BHD=\\angle BDG$", work: ["$\\because AD\\parallel BC$（平行四边形的对边平行）", "$\\therefore\\angle ADB=\\angle DBC=45^\\circ$（两直线平行，内错角相等）", "$\\therefore\\angle BDG=180^\\circ-45^\\circ=135^\\circ$（点 $A$、$D$、$G$ 在一条直线上）", "$\\angle BHD=\\angle BED+\\angle HBE=90^\\circ+\\angle HBE$（$\\angle BHD$ 是 $\\triangle BEH$ 的外角，等于和 $\\angle BHD$ 不相邻的两个内角的和）", "$\\because BF$ 在 $\\angle DBC$ 的内部", "$\\therefore\\angle HBE<45^\\circ$", "$\\therefore\\angle BHD<135^\\circ$，$\\angle BHD\\ne\\angle BDG$，③错误"], why: "由 $45^\\circ$ 能算出 $\\angle BDG=135^\\circ$，只要再看 $\\angle BHD$ 能不能等于 $135^\\circ$。" },
    { title: "判断④：$BH^2+BG^2=AG^2$", work: ["$\\because AB\\parallel CD$，$BF\\perp CD$", "$\\therefore BF\\perp AB$（一条直线垂直于两条平行线中的一条，也垂直于另一条）", "$\\therefore\\angle ABG=90^\\circ$（点 $G$ 在射线 $BF$ 上）", "$\\therefore AB^2+BG^2=AG^2$（在 $\\triangle ABG$ 中用勾股定理）", "$\\because AB=BH$（第 2 步已证）", "$\\therefore BH^2+BG^2=AG^2$，④正确", "正确的是①②④"], why: "式子里有三个平方，想到勾股定理。$BG$、$AG$ 都在 $\\triangle ABG$ 里，$BH$ 可以换成 $AB$。" }],
  crux: 2, end: [4, "正确的是①②④"],
  options: [
    { key: "A", correct: false, reason: "③错误，不能选进来；④正确，漏掉了。" },
    { key: "B", correct: false, reason: "③错误，不能选进来；①正确，漏掉了。" },
    { key: "C", correct: false, reason: "③错误，不能选进来；②正确，漏掉了。" },
    { key: "D", correct: true, reason: "①②④都能证明，只有③不成立。" }],
  pitfalls: ["看图觉得 $\\angle BHD$ 与 $\\angle BDG$ 差不多大，就认为③正确。角相等必须能证明，或者能算出度数。", "图的上下左右和平常不同：$BC$ 在上，$AD$ 在下。找内错角时要按字母找，不能按平常的位置猜。"],
  summary: "判断多个结论时按顺序做，前面证出的结论可以直接用来判断后面的。" },
"11": {
  answer: "$(x+2)(x-2)$",
  knowledge: [{ name: "平方差公式", content: "$a^2-b^2=(a+b)(a-b)$。一个式子只有两项、两项都是平方、中间是减号时用它。" }],
  keys: [
    { q: "x² - 4", m: "$4$ 可以写成 $2^2$，这样就是两个平方相减。", at: [[1, "$x^2-4=x^2-2^2$"]] },
    { goal: true, q: "因式分解", m: "结果要写成乘积。" }],
  idea: "没有公因式，又是两个平方相减，用平方差公式。",
  steps: [{ title: "写成平方差，再套公式", work: ["$x^2-4=x^2-2^2$", "$=(x+2)(x-2)$（平方差公式，公式里的 $a$ 是 $x$，$b$ 是 $2$）"], why: "只有两项，中间是减号，两项都能写成平方，这正是平方差公式的样子。" }],
  end: [1, "$=(x+2)(x-2)$（平方差公式，公式里的 $a$ 是 $x$，$b$ 是 $2$）"],
  pitfalls: ["写成 $(x-2)^2$。$(x-2)^2$ 乘开是 $x^2-4x+4$，和 $x^2-4$ 不相等。"],
  summary: "两个平方相减，分解成“和”乘“差”。" },
"12": {
  answer: "$\\dfrac{m-2}{m+3}$",
  knowledge: [{ name: "同分母分式的加减", content: "分母相同的分式相加减，**分母不变，分子相加减**。" }],
  keys: [
    { q: "m / (m + 3) - 2 / (m + 3)", m: "两个分式的分母都是 $m+3$，不用通分。", at: [[1, "$\\dfrac{m}{m+3}-\\dfrac{2}{m+3}=\\dfrac{m-2}{m+3}$（分母不变，分子相减）"]] }],
  idea: "分母相同，直接把分子相减。",
  steps: [{ title: "分母不变，分子相减", work: ["$\\dfrac{m}{m+3}-\\dfrac{2}{m+3}=\\dfrac{m-2}{m+3}$（分母不变，分子相减）", "分子 $m-2$ 与分母 $m+3$ 没有公因式，已经是最简分式"], why: "先看分母：相同就直接算分子，不相同才需要通分。" }],
  end: [1, "$\\dfrac{m}{m+3}-\\dfrac{2}{m+3}=\\dfrac{m-2}{m+3}$（分母不变，分子相减）"],
  pitfalls: ["把 $\\dfrac{m-2}{m+3}$ 里的 $m$ 约掉。$m$ 是加减式子里的一项，不是相乘的因式，不能约。"],
  summary: "同分母分式加减：分母照抄，分子加减，最后看能不能约分。" },
"13": {
  answer: "$135$",
  knowledge: [{ name: "多边形的内角和", content: "$n$ 边形的内角和是 $(n-2)\\times 180^\\circ$。正多边形的每个内角都相等，所以每个内角等于内角和除以 $n$。" }],
  keys: [
    { q: "正八边形", m: "有 $8$ 条边，$8$ 个内角都相等。", at: [[1, "$(8-2)\\times 180^\\circ=1080^\\circ$"], [2, "$1080^\\circ\\div 8=135^\\circ$（正八边形的 $8$ 个内角相等）"]] },
    { goal: true, q: "其中一个内角度数", m: "先求 $8$ 个内角的和，再除以 $8$。" }],
  idea: "先用公式求内角和，再平均分成 $8$ 份。",
  steps: [
    { title: "求正八边形的内角和", work: ["把 $n=8$ 代入 $(n-2)\\times 180^\\circ$：", "$(8-2)\\times 180^\\circ=1080^\\circ$"], why: "求多边形的角，先想到内角和公式。" },
    { title: "求一个内角", work: ["$1080^\\circ\\div 8=135^\\circ$（正八边形的 $8$ 个内角相等）"], why: "题目问的是一个内角，所以要除以内角的个数。" }],
  crux: 1, end: [2, "$1080^\\circ\\div 8=135^\\circ$（正八边形的 $8$ 个内角相等）"],
  check: "用外角验：多边形的外角和是 $360^\\circ$，正八边形的一个外角是 $360^\\circ\\div 8=45^\\circ$，一个内角是 $180^\\circ-45^\\circ=135^\\circ$，结果相同。",
  pitfalls: ["公式里忘了减 $2$，算成 $8\\times 180^\\circ\\div 8=180^\\circ$。内角是 $180^\\circ$ 就成了一条直线，不可能。"],
  summary: "正多边形求内角：内角和除以边数，或用 $180^\\circ$ 减去一个外角。" },
"14": {
  answer: "$2$",
  knowledge: [{ name: "异分母分式的加减", content: "分母不同的分式相加减，先通分，化成分母相同的分式，再把分子相加减。" }],
  keys: [
    { q: "m - n = 2mn", m: "通分后分子正好是 $m-n$，可以整个换成 $2mn$。", at: [[2, "$\\because m-n=2mn$"]] },
    { goal: true, q: "1/n - 1/m 的值", m: "先通分，再把已知条件整体代入。" }],
  idea: "不用求出 $m$ 和 $n$。先把 $\\dfrac{1}{n}-\\dfrac{1}{m}$ 通分，再把分子整个换掉。",
  steps: [
    { title: "通分", work: ["$\\dfrac{1}{n}-\\dfrac{1}{m}=\\dfrac{m}{mn}-\\dfrac{n}{mn}$（公分母是 $mn$）", "$=\\dfrac{m-n}{mn}$"], why: "两个分母 $n$ 和 $m$ 不同，要先通分。通分后分子出现了 $m-n$，正好是条件的左边。" },
    { title: "整体代入", work: ["$\\because m-n=2mn$", "$\\therefore\\dfrac{m-n}{mn}=\\dfrac{2mn}{mn}=2$（约去 $mn$）"], why: "一个条件求不出 $m$、$n$ 两个数，但可以把 $m-n$ 当成一个整体来换。" }],
  crux: 1, end: [2, "$\\therefore\\dfrac{m-n}{mn}=\\dfrac{2mn}{mn}=2$（约去 $mn$）"],
  check: "取 $m=-1$，$n=1$：$m-n=-2$，$2mn=-2$，满足条件。这时 $\\dfrac{1}{n}-\\dfrac{1}{m}=1-(-1)=2$，结果相同。",
  pitfalls: ["通分时把分子写反，写成 $\\dfrac{n-m}{mn}$，得到 $-2$。$\\dfrac{1}{n}$ 的分子、分母要同乘 $m$，变成 $\\dfrac{m}{mn}$，所以 $m$ 在前面。"],
  summary: "已知一个关系式求分式的值：先通分，再整体代入。" },
"15": {
  answer: "$120$",
  knowledge: [
    { name: "菱形的对角线", content: "菱形的对角线互相垂直平分，所以两条对角线把菱形分成四个直角三角形，可以用勾股定理。" },
    { name: "菱形的面积", content: "菱形的面积等于两条对角线乘积的一半。" }],
  keys: [
    { q: "边长为 13cm 的菱形", m: "菱形的边 $AB=13$ 是直角三角形的斜边。", at: [[1, "$AC\\perp BD$，$BE=\\dfrac{1}{2}BD=\\dfrac{1}{2}\\times 10=5$（菱形的对角线互相垂直平分）"], [2, "$\\because AB=13$，$BE=5$"]] },
    { q: "对角线 BD 长 10cm", m: "一半是 $5$，作直角三角形的一条直角边。", at: [[1, "$AC\\perp BD$，$BE=\\dfrac{1}{2}BD=\\dfrac{1}{2}\\times 10=5$（菱形的对角线互相垂直平分）"], [3, "$\\therefore S=\\dfrac{1}{2}\\cdot AC\\cdot BD=\\dfrac{1}{2}\\times 24\\times 10=120$"]] },
    { goal: true, q: "菱形 ABCD 的面积", m: "还缺另一条对角线 $AC$，先求 $AC$。" }],
  idea: "面积等于对角线乘积的一半，现在只知道 $BD$。先用勾股定理求出 $AC$ 的一半，再求面积。单位是 $\\text{cm}$，计算时省略不写。",
  steps: [
    { title: "求 $BE$", work: ["$\\because$ 四边形 $ABCD$ 是菱形，对角线 $AC$、$BD$ 相交于点 $E$（题图）", "$AC\\perp BD$，$BE=\\dfrac{1}{2}BD=\\dfrac{1}{2}\\times 10=5$（菱形的对角线互相垂直平分）"], why: "菱形的对角线互相垂直，图中就有直角三角形 $ABE$。" },
    { title: "求 $AC$", work: ["$\\because AB=13$，$BE=5$", "$\\therefore AE=\\sqrt{AB^2-BE^2}=\\sqrt{13^2-5^2}=\\sqrt{144}=12$（在 $\\triangle ABE$ 中用勾股定理）", "$\\therefore AC=2AE=2\\times 12=24$（菱形的对角线互相平分）"], why: "直角三角形 $ABE$ 里已经知道斜边和一条直角边，可以求另一条直角边。" },
    { title: "求面积", work: ["$\\therefore S=\\dfrac{1}{2}\\cdot AC\\cdot BD=\\dfrac{1}{2}\\times 24\\times 10=120$"], why: "两条对角线都知道了，直接用面积公式。" }],
  crux: 2, end: [3, "$\\therefore S=\\dfrac{1}{2}\\cdot AC\\cdot BD=\\dfrac{1}{2}\\times 24\\times 10=120$"],
  check: "两条对角线把菱形分成 $4$ 个同样的直角三角形，每个的面积是 $\\dfrac{1}{2}\\times 5\\times 12=30$，$4$ 个一共 $30\\times 4=120$，结果相同。",
  pitfalls: ["求出 $AE=12$ 就当成对角线，算成 $\\dfrac{1}{2}\\times 12\\times 10=60$。$AE$ 只是 $AC$ 的一半。", "忘记乘 $\\dfrac{1}{2}$，算成 $24\\times 10=240$。"],
  summary: "菱形求面积：用“边、两条对角线的一半”组成的直角三角形求出另一条对角线。" },
"16": {
  answer: "$\\sqrt{3}$",
  knowledge: [
    { name: "等边三角形的判定", content: "有一个角是 $60^\\circ$ 的等腰三角形是等边三角形。" },
    { name: "全等三角形的判定（SAS）", content: "两边和它们的夹角分别相等的两个三角形全等。有公共顶点的两个等边三角形，常能用它找出一对全等三角形。" },
    { name: "点到直线的距离", content: "从直线外一点 $C$ 向直线作垂线，垂线与直线的交点叫垂足。直线上的点离垂足越远，到点 $C$ 的距离越大。" }],
  keys: [
    { q: "边长为 2，∠B = 60°", m: "有 $60^\\circ$ 角，容易造出等边三角形。", at: [[1, "$\\because\\angle B=60^\\circ$，$BE=BM$"], [4, "$\\because AB=BC=2$，$\\angle B=60^\\circ$"]] },
    { q: "点 E 为 BC 边的中点", m: "$BE$ 是 $BC$ 的一半，等于 $1$。", at: [[1, "$\\because E$ 是 $BC$ 的中点"]] },
    { q: "点 F 为 AB 边上一动点", m: "$F$ 从 $B$ 走到 $A$，$BF$ 从 $0$ 变到 $2$，点 $G$ 也跟着动。", at: [[3, "点 $F$ 从 $B$ 走到 $A$，$BF$ 从 $0$ 变到 $2$，所以 $MG$ 也从 $0$ 变到 $2$"]] },
    { q: "等边 △EFG", m: "$EF=EG$，$\\angle FEG=60^\\circ$，用来证明全等。", at: [[2, "$\\because\\triangle EFG$ 是等边三角形"]] },
    { goal: true, q: "CG 的最大值", m: "先弄清点 $G$ 在哪条线段上动，再找离 $C$ 最远的位置。" }],
  idea: "点 $G$ 跟着点 $F$ 动，先找出 $G$ 走的路线。取 $AB$ 的中点 $M$，用全等证明 $G$ 只在过 $M$ 且平行于 $BC$ 的一条线段上动。离点 $C$ 最远的位置一定在这条线段的端点。",
  steps: [
    { title: "取 $AB$ 的中点 $M$，得到等边三角形 $BEM$", work: ["取 $AB$ 的中点 $M$，连接 $EM$（图中绿色虚线）", "$\\because E$ 是 $BC$ 的中点", "$\\therefore BE=\\dfrac{1}{2}BC=\\dfrac{1}{2}\\times 2=1$", "$\\because M$ 是 $AB$ 的中点", "$\\therefore BM=\\dfrac{1}{2}AB=\\dfrac{1}{2}\\times 2=1$", "$\\because\\angle B=60^\\circ$，$BE=BM$", "$\\therefore\\triangle BEM$ 是等边三角形（有一个角是 $60^\\circ$ 的等腰三角形是等边三角形）", "$\\therefore EB=EM$，$\\angle BEM=60^\\circ$"], why: "已经有一个以 $E$ 为顶点的等边三角形 $EFG$，再造一个以 $E$ 为顶点的等边三角形，就能找到全等。" },
    { title: "证明 $\\triangle BEF\\cong\\triangle MEG$", work: ["$\\because\\triangle EFG$ 是等边三角形", "$\\therefore EF=EG$，$\\angle FEG=60^\\circ$", "$\\therefore\\angle BEM=\\angle FEG$（都是 $60^\\circ$）", "图中点 $F$ 在 $M$、$A$ 之间，$\\angle BEF=\\angle BEM+\\angle MEF$，$\\angle MEG=\\angle FEG+\\angle MEF$", "$\\therefore\\angle BEF=\\angle MEG$（点 $F$ 在 $B$、$M$ 之间时，把两个“加”都改成“减”，结论一样）", "在 $\\triangle BEF$ 和 $\\triangle MEG$ 中，$EB=EM$，$\\angle BEF=\\angle MEG$，$EF=EG$", "$\\therefore\\triangle BEF\\cong\\triangle MEG$（SAS）", "$\\therefore BF=MG$，$\\angle EMG=\\angle B=60^\\circ$（全等三角形的对应边、对应角相等）"], why: "要知道 $G$ 怎样动，就要把 $G$ 和 $F$ 联系起来。全等把 $BF$ 换成了 $MG$。" },
    { title: "找出点 $G$ 走的路线", work: ["$\\because\\angle EMG=60^\\circ$，$\\angle BEM=60^\\circ$", "$\\therefore\\angle EMG=\\angle BEM$", "$\\therefore MG\\parallel BC$（内错角相等，两直线平行）", "点 $F$ 从 $B$ 走到 $A$，$BF$ 从 $0$ 变到 $2$，所以 $MG$ 也从 $0$ 变到 $2$", "点 $F$ 在点 $B$ 时，等边三角形 $EFG$ 就是 $\\triangle EBM$，所以这时点 $G$ 就在点 $M$", "$\\therefore$ 点 $G$ 从 $M$ 出发，沿平行于 $BC$ 的方向向右走到 $N$，$MN=2$（图中红色虚线）"], why: "$MG$ 的方向不变，只有长度在变，所以 $G$ 走的是一条线段。" },
    { title: "比较线段 $MN$ 的两个端点到 $C$ 的距离", work: ["从点 $C$ 向 $MN$ 作垂线，$G$ 离垂足越远，$CG$ 越长，所以 $CG$ 最长时 $G$ 在端点 $M$ 或 $N$", "连接 $AC$（图中灰色虚线）、$CM$（图中蓝色虚线）", "$\\because AB=BC=2$，$\\angle B=60^\\circ$", "$\\therefore\\triangle ABC$ 是等边三角形", "$\\because M$ 是 $AB$ 的中点", "$\\therefore CM\\perp AB$（等边三角形一边上的中线也是这边上的高）", "$\\therefore CM=\\sqrt{BC^2-BM^2}=\\sqrt{2^2-1^2}=\\sqrt{3}$（在 $\\triangle BCM$ 中用勾股定理）", "$\\because MN\\parallel BC$，$MN=BC=2$", "$\\therefore$ 四边形 $BCNM$ 是平行四边形（一组对边平行且相等）", "$\\therefore CN=BM=1$（平行四边形的对边相等）", "$\\because\\sqrt{3}>1$", "$\\therefore CG$ 的最大值是 $\\sqrt{3}$，这时 $G$ 在点 $M$，$F$ 在点 $B$"], why: "线段上离一个点最远的位置在端点，所以只要算两个端点，再比大小。" }],
  crux: 3, end: [4, "$\\therefore CG$ 的最大值是 $\\sqrt{3}$，这时 $G$ 在点 $M$，$F$ 在点 $B$"],
  figures: [{ svg: FIG.q16, caption: "点 F 在 AB 上动时，点 G 在线段 MN 上动", legend: [
    { color: G, style: "dash", label: "连接 $EM$，$\\triangle BEM$ 是等边三角形" },
    { color: R, style: "dash", label: "线段 $MN$：点 $G$ 走的路线，平行于 $BC$" },
    { color: B, style: "dash", label: "$CM$：$CG$ 最长时的位置" },
    { color: GRAY, style: "dash", label: "连接 $AC$，$\\triangle ABC$ 是等边三角形" },
    { color: B, style: "fill", label: "$\\triangle BEF$，与红色的 $\\triangle MEG$ 全等" }] }],
  pitfalls: ["只看图中 $G$ 的位置，以为 $F$ 走到 $A$ 时 $CG$ 最长。这时 $CG=1$，反而比 $F$ 在 $B$ 时短。", "把最大值求成最小值：从 $C$ 向 $MN$ 作垂线，得到的垂线段长是最小值，不是最大值。"],
  summary: "一个点跟着另一个点动，先用全等找出它走的路线，再在路线上找最远或最近的位置。" },
"17": {
  answer: "$a(x-3)^2$",
  knowledge: [
    { name: "提公因式法", content: "各项都有的因式先提出来。因式分解的第一步总是先看有没有公因式。" },
    { name: "完全平方公式", content: "$a^2-2ab+b^2=(a-b)^2$。式子有三项、首尾两项是平方、中间一项是首尾两数乘积的 $2$ 倍时用它。" }],
  keys: [
    { q: "ax² - 6ax + 9a", m: "三项都有字母 $a$，先把 $a$ 提出来。", at: [[1, "$ax^2-6ax+9a=a(x^2-6x+9)$"]] },
    { goal: true, q: "因式分解", m: "分解到每个因式都不能再分为止。" }],
  idea: "先提公因式 $a$，再看括号里能不能用公式。",
  steps: [
    { title: "提公因式 $a$", work: ["$ax^2-6ax+9a=a(x^2-6x+9)$"], why: "三项 $ax^2$、$-6ax$、$9a$ 都含有 $a$。" },
    { title: "用完全平方公式", work: ["$x^2-6x+9=x^2-2\\cdot x\\cdot 3+3^2=(x-3)^2$（完全平方公式，公式里的 $a$ 换成 $x$，$b$ 换成 $3$，和题目里的字母 $a$ 无关）", "$\\therefore$ 原式 $=a(x-3)^2$"], why: "括号里有三项，$9$ 是 $3$ 的平方，$6x$ 正好是 $x$ 与 $3$ 乘积的 $2$ 倍。" }],
  crux: 1, end: [2, "$\\therefore$ 原式 $=a(x-3)^2$"],
  pitfalls: ["只提出 $a$ 就停下，写成 $a(x^2-6x+9)$。括号里还能分解，没有分解完会扣分。", "写成 $(x-3)^2$，把提出来的 $a$ 丢了。"],
  summary: "因式分解：先提公因式，再用公式，最后检查还能不能再分。" },
"18": {
  answer: "$x=-\\dfrac{1}{2}$",
  knowledge: [{ name: "分式方程的解法", content: "方程两边同乘最简公分母（能把每个分母都约掉的最简单的式子），化成整式方程（分母里没有未知数的方程），解出 $x$。最后**必须检验**：把 $x$ 代入最简公分母，不等于 $0$ 才是原方程的解。" }],
  keys: [
    { q: "1 / (x + 1) + 1 = 3 / [2(x + 1)]", m: "分母是 $x+1$ 和 $2(x+1)$，最简公分母是 $2(x+1)$。", at: [[1, "方程两边同乘最简公分母 $2(x+1)$"]] },
    { goal: true, q: "解方程", m: "分式方程求出 $x$ 后还要检验。" }],
  idea: "先去分母，变成一元一次方程，解出 $x$，再检验。",
  steps: [
    { title: "去分母", work: ["方程两边同乘最简公分母 $2(x+1)$", "左边两项：$\\dfrac{1}{x+1}\\times 2(x+1)=2$，$1\\times 2(x+1)=2(x+1)$", "右边：$\\dfrac{3}{2(x+1)}\\times 2(x+1)=3$", "$\\therefore 2+2(x+1)=3$"], why: "左边的 $1$ 没有分母，也要乘 $2(x+1)$，方程两边才仍然相等。" },
    { title: "解整式方程", work: ["去括号：$2+2x+2=3$", "移项：$2x=3-2-2$", "合并：$2x=-1$", "系数化为 $1$：$x=-\\dfrac{1}{2}$"], why: "去掉分母后就是一元一次方程，按平常的步骤解。" },
    { title: "检验", work: ["当 $x=-\\dfrac{1}{2}$ 时，$x+1=-\\dfrac{1}{2}+1=\\dfrac{1}{2}$，$2(x+1)=2\\times\\dfrac{1}{2}=1\\ne 0$", "$\\therefore$ 原方程的解是 $x=-\\dfrac{1}{2}$"], why: "去分母时乘的 $2(x+1)$ 如果是 $0$，求出的 $x$ 就不能用，所以一定要检验。" }],
  crux: 1, end: [3, "$\\therefore$ 原方程的解是 $x=-\\dfrac{1}{2}$"],
  check: "代回原方程，这时 $x+1=\\dfrac{1}{2}$：左边 $=\\dfrac{1}{x+1}+1=2+1=3$，右边 $=\\dfrac{3}{2(x+1)}=\\dfrac{3}{1}=3$，左右相等。",
  pitfalls: ["去分母时单独的 $1$ 忘了乘，写成 $2+1=3$。每一项都要乘 $2(x+1)$。", "没有写检验就结束，会丢步骤分。"],
  summary: "解分式方程：去分母（每一项都乘），解整式方程，检验。" },
"19": {
  answer: "$\\dfrac{a+5}{a-2}$，当 $a=1$ 时，原式 $=-6$",
  knowledge: [
    { name: "分式的混合运算", content: "先算乘除，再算加减。除以一个整式，等于乘这个整式的倒数。" },
    { name: "约分", content: "先把分子、分母分解因式，再约去相同的因式。" }],
  keys: [
    { q: "÷ (a + 2)", m: "除以 $a+2$，等于乘 $\\dfrac{1}{a+2}$。", at: [[1, "$\\dfrac{3a+6}{a-2}\\div(a+2)=\\dfrac{3(a+2)}{a-2}\\cdot\\dfrac{1}{a+2}$"]] },
    { q: "(a² - 4) / (a² - 4a + 4)", m: "分子是平方差，分母是完全平方，分解后可以约分。", at: [[2, "$\\dfrac{a^2-4}{a^2-4a+4}=\\dfrac{(a+2)(a-2)}{(a-2)^2}$"]] },
    { q: "a = 1", m: "化简完再代入，计算最简单。", at: [[4, "当 $a=1$ 时"]] },
    { goal: true, q: "先化简，再求值", m: "要先写出化简的过程，再代入。" }],
  idea: "先算除法，再把后面的分式约分，两部分的分母正好都是 $a-2$，直接相加，最后代入 $a=1$。",
  steps: [
    { title: "算前面的除法", work: ["$\\dfrac{3a+6}{a-2}\\div(a+2)=\\dfrac{3(a+2)}{a-2}\\cdot\\dfrac{1}{a+2}$", "$=\\dfrac{3}{a-2}$（约去 $a+2$）"], why: "式子里有除法和加法，先算除法。$3a+6$ 提出 $3$ 后有 $a+2$，正好能约去。" },
    { title: "把后面的分式约分", work: ["$\\dfrac{a^2-4}{a^2-4a+4}=\\dfrac{(a+2)(a-2)}{(a-2)^2}$", "$=\\dfrac{a+2}{a-2}$（约去一个 $a-2$）"], why: "分子、分母都能用公式分解，先约分再相加，会简单很多。" },
    { title: "相加", work: ["原式 $=\\dfrac{3}{a-2}+\\dfrac{a+2}{a-2}$", "$=\\dfrac{3+a+2}{a-2}$（分母相同，分子相加）", "$=\\dfrac{a+5}{a-2}$"], why: "两个分式的分母已经相同，不用通分。" },
    { title: "代入求值", work: ["当 $a=1$ 时", "原式 $=\\dfrac{1+5}{1-2}=\\dfrac{6}{-1}=-6$"], why: "$a=1$ 时 $a-2$ 和 $a+2$ 都不是 $0$，可以代入。" }],
  crux: 2, end: [4, "原式 $=\\dfrac{1+5}{1-2}=\\dfrac{6}{-1}=-6$"],
  check: "把 $a=1$ 直接代入原式：$\\dfrac{9}{-1}\\div 3+\\dfrac{-3}{1}=-3-3=-6$，结果相同。",
  pitfalls: ["先算加法再算除法。没有括号时，要先算除法。", "把 $a^2-4a+4$ 分解成 $(a+2)(a-2)$。它有三项，是完全平方 $(a-2)^2$。"],
  summary: "化简求值：先分解因式，先乘除后加减，化到最简再代入。" },
"20": {
  answer: "四边形 $ABCD$ 是平行四边形（证明见步骤）",
  knowledge: [
    { name: "平行线的判定", content: "内错角相等，两直线平行。" },
    { name: "平行四边形的定义", content: "两组对边分别平行的四边形是平行四边形。" }],
  keys: [
    { q: "∠1 = ∠2", m: "$\\angle 1$ 是 $\\angle BAC$，$\\angle 2$ 是 $\\angle ACD$，是一对内错角，由它得到 $AB\\parallel CD$。", at: [[1, "$\\because\\angle 1=\\angle 2$"]] },
    { q: "AD ∥ BC", m: "一组对边已经平行，只差另一组。", at: [[2, "$\\because AD\\parallel BC$，$AB\\parallel CD$"]] },
    { goal: true, q: "求证：四边形 ABCD 是平行四边形", m: "再证明 $AB\\parallel CD$ 就够了。" }],
  idea: "已经有 $AD\\parallel BC$，用 $\\angle 1=\\angle 2$ 证明另一组对边 $AB\\parallel CD$，再用定义。",
  steps: [
    { title: "证明 $AB\\parallel CD$", work: ["$\\because\\angle 1=\\angle 2$", "$\\therefore AB\\parallel CD$（内错角相等，两直线平行）"], why: "看图：$\\angle 1$ 在 $AB$ 与 $AC$ 之间，$\\angle 2$ 在 $CD$ 与 $AC$ 之间，它们是直线 $AB$、$CD$ 被 $AC$ 所截的内错角。" },
    { title: "用定义得出结论", work: ["$\\because AD\\parallel BC$，$AB\\parallel CD$", "$\\therefore$ 四边形 $ABCD$ 是平行四边形（两组对边分别平行的四边形是平行四边形）"], why: "两组对边都平行了，正好符合定义。" }],
  crux: 1, end: [2, "$\\therefore$ 四边形 $ABCD$ 是平行四边形（两组对边分别平行的四边形是平行四边形）"],
  pitfalls: ["由 $\\angle 1=\\angle 2$ 写成 $AD\\parallel BC$。要看 $\\angle 1$、$\\angle 2$ 的两边：除了公共的 $AC$，另外两条边是 $AB$ 和 $CD$，所以平行的是 $AB$ 和 $CD$。"],
  summary: "证平行四边形，已有一组对边平行时，再证另一组平行，或证这一组相等。" },
"21": {
  answer: "$DE=DF$（证明见步骤）",
  knowledge: [
    { name: "菱形的性质", content: "菱形的四条边相等，对角相等。" },
    { name: "全等三角形的判定（SAS）", content: "两边和它们的夹角分别相等的两个三角形全等。全等三角形的对应边相等，常用来证明两条线段相等。" }],
  keys: [
    { q: "菱形 ABCD", m: "四条边相等，$\\angle A=\\angle C$。", at: [[1, "$\\therefore AB=BC$，$AD=CD$，$\\angle A=\\angle C$（菱形的四条边相等，对角相等）"]] },
    { q: "E、F 分别是边 AB、BC 的中点", m: "$AE$ 是 $AB$ 的一半，$CF$ 是 $BC$ 的一半，所以 $AE=CF$。", at: [[1, "$\\because E$、$F$ 分别是 $AB$、$BC$ 的中点"]] },
    { goal: true, q: "求证：DE = DF", m: "$DE$ 在 $\\triangle ADE$ 里，$DF$ 在 $\\triangle CDF$ 里，证明这两个三角形全等。" }],
  idea: "要证的 $DE$、$DF$ 分别在 $\\triangle ADE$ 和 $\\triangle CDF$ 里。先找出三组相等的条件，再证全等。",
  steps: [
    { title: "找出相等的边和角", work: ["$\\because$ 四边形 $ABCD$ 是菱形", "$\\therefore AB=BC$，$AD=CD$，$\\angle A=\\angle C$（菱形的四条边相等，对角相等）", "$\\because E$、$F$ 分别是 $AB$、$BC$ 的中点", "$\\therefore AE=\\dfrac{1}{2}AB$，$CF=\\dfrac{1}{2}BC$", "$\\therefore AE=CF$（$AB=BC$，两条相等的边的一半也相等）"], why: "菱形直接给出了 $AD=CD$ 和 $\\angle A=\\angle C$，证全等还差一组边，就用两个中点去找 $AE=CF$。" },
    { title: "证明全等", work: ["在 $\\triangle ADE$ 和 $\\triangle CDF$ 中", "$AD=CD$", "$\\angle A=\\angle C$", "$AE=CF$", "$\\therefore\\triangle ADE\\cong\\triangle CDF$（SAS）", "$\\therefore DE=DF$（全等三角形的对应边相等）"], why: "$\\angle A$ 夹在 $AD$、$AE$ 之间，$\\angle C$ 夹在 $CD$、$CF$ 之间，正好是“两边和夹角”。" }],
  crux: 1, end: [2, "$\\therefore DE=DF$（全等三角形的对应边相等）"],
  pitfalls: ["直接写 $AE=CF$，不说明理由，会扣分。要先写 $AB=BC$，再写它们的一半相等。"],
  summary: "证明两条线段相等，先看它们在哪两个三角形里，再证这两个三角形全等。" },
"22": {
  answer: "$AD=4$，$BD=6$",
  knowledge: [
    { name: "平行四边形的对角线", content: "平行四边形的对角线互相平分，对角线的交点是每条对角线的中点。" },
    { name: "三角形的中位线定理", content: "连接三角形两边中点的线段平行于第三边，并且等于第三边的一半。" },
    { name: "勾股定理", content: "直角三角形中，两条直角边的平方和等于斜边的平方。" }],
  keys: [
    { q: "对角线 AC 与 BD 相交于点 O", m: "点 $O$ 是 $AC$ 的中点，也是 $BD$ 的中点。", at: [[1, "$\\therefore O$ 是 $BD$ 的中点（平行四边形的对角线互相平分）"], [2, "$\\therefore AO=\\dfrac{1}{2}AC=\\dfrac{1}{2}\\times 10=5$（平行四边形的对角线互相平分）"], [3, "$\\therefore BD=2DO=2\\times 3=6$（$O$ 是 $BD$ 的中点）"]] },
    { q: "点 E 为线段 AB 的中点", m: "$E$、$O$ 都是中点，$OE$ 是 $\\triangle ABD$ 的中位线。", at: [[1, "$\\because E$ 是 $AB$ 的中点"]] },
    { q: "OE = 2", m: "中位线是 $AD$ 的一半，所以 $AD$ 是 $OE$ 的 $2$ 倍。", at: [[1, "$\\therefore AD=2OE=2\\times 2=4$"]] },
    { q: "AC = 10", m: "一半 $AO=5$，是直角三角形 $ADO$ 的斜边。", at: [[2, "$\\therefore AO=\\dfrac{1}{2}AC=\\dfrac{1}{2}\\times 10=5$（平行四边形的对角线互相平分）"]] },
    { q: "∠ADB = 90°", m: "$\\triangle ADO$ 是直角三角形，可以用勾股定理。", at: [[3, "$\\because\\angle ADB=90^\\circ$，点 $O$ 在 $BD$ 上"]] },
    { goal: true, q: "求 AD 和 BD 的长度", m: "先用中位线求 $AD$，再在 $\\triangle ADO$ 里求 $DO$，$BD$ 是 $DO$ 的 $2$ 倍。" }],
  idea: "先用中位线由 $OE$ 求出 $AD$。再在直角三角形 $ADO$ 里用勾股定理求 $DO$，$BD$ 就是 $DO$ 的 $2$ 倍。",
  steps: [
    { title: "用中位线求 $AD$", work: ["$\\because$ 四边形 $ABCD$ 是平行四边形", "$\\therefore O$ 是 $BD$ 的中点（平行四边形的对角线互相平分）", "$\\because E$ 是 $AB$ 的中点", "$\\therefore OE$ 是 $\\triangle ABD$ 的中位线", "$\\therefore OE=\\dfrac{1}{2}AD$（三角形的中位线定理）", "$\\therefore AD=2OE=2\\times 2=4$"], why: "$O$ 和 $E$ 都是中点，它们分别在 $\\triangle ABD$ 的两条边 $BD$、$AB$ 上，就想到中位线。" },
    { title: "求 $AO$", work: ["$\\because$ 四边形 $ABCD$ 是平行四边形", "$\\therefore AO=\\dfrac{1}{2}AC=\\dfrac{1}{2}\\times 10=5$（平行四边形的对角线互相平分）"], why: "$AC$ 整条不在直角三角形里，它的一半 $AO$ 是 $\\triangle ADO$ 的斜边。" },
    { title: "用勾股定理求 $BD$", work: ["$\\because\\angle ADB=90^\\circ$，点 $O$ 在 $BD$ 上", "$\\therefore\\triangle ADO$ 是直角三角形，$\\angle ADO=90^\\circ$", "$\\therefore DO=\\sqrt{AO^2-AD^2}=\\sqrt{5^2-4^2}=\\sqrt{9}=3$（勾股定理）", "$\\therefore BD=2DO=2\\times 3=6$（$O$ 是 $BD$ 的中点）"], why: "直角三角形 $ADO$ 里已经知道斜边 $AO$ 和直角边 $AD$，可以求 $DO$。" }],
  crux: 1, end: [3, "$\\therefore BD=2DO=2\\times 3=6$（$O$ 是 $BD$ 的中点）"],
  pitfalls: ["在 $\\triangle ADO$ 里把 $AC=10$ 当斜边。斜边是 $AO=5$，不是整条 $AC$。", "求出 $DO=3$ 就当成 $BD$，忘了乘 $2$。"],
  summary: "平行四边形里又有一个中点，常和对角线的交点连成中位线。" },
"23": {
  answer: "（1）A 型机器人模型单价为 $500$ 元，B 型机器人模型单价为 $300$ 元；（2）购买 A 型机器人模型 $15$ 台，B 型机器人模型 $25$ 台",
  knowledge: [
    { name: "列分式方程解应用题", content: "数量 $=$ 总价 $\\div$ 单价。题目说两种东西数量相同，就用两个“总价 $\\div$ 单价”列等式。解出后要检验。" },
    { name: "列不等式解应用题", content: "“不超过”就是“小于或等于”，用 $\\le$。求出范围后，再按实际意义取整数。" }],
  keys: [
    { q: "单价多 200 元", m: "设 B 型单价为 $x$ 元，A 型单价就是 $(x+200)$ 元。", at: [[1, "设 B 型机器人模型的单价是 $x$ 元，则 A 型机器人模型的单价是 $(x+200)$ 元"]] },
    { q: "用 2000 元购买 A 型机器人模型和用 1200 元购买 B 型机器人模型的数量相同", m: "这是列方程的等量关系：两种机器人模型的台数相等。", at: [[1, "$\\dfrac{2000}{x+200}=\\dfrac{1200}{x}$"]] },
    { q: "共 40 台", m: "设 A 型买 $a$ 台，B 型就是 $(40-a)$ 台。", at: [[3, "设购买 A 型机器人模型 $a$ 台，则购买 B 型机器人模型 $(40-a)$ 台"]] },
    { q: "总费用预算不超过 15000 元", m: "总费用 $\\le 15000$，用来列不等式。", at: [[3, "$500a+300(40-a)\\le 15000$"]] },
    { q: "A 型机器人模型尽可能的多", m: "在允许的范围里，$a$ 取最大的整数。", at: [[4, "$\\because a$ 是整数，并且要尽可能大"]] },
    { goal: true, q: "求满足条件的购买方案", m: "要写出 A 型、B 型各买几台。" }],
  idea: "第（1）问用“数量相同”列分式方程。第（2）问用“总费用不超过 $15000$ 元”列不等式，求出 A 型最多能买几台。",
  steps: [
    { title: "（1）设未知数，列方程", work: ["设 B 型机器人模型的单价是 $x$ 元，则 A 型机器人模型的单价是 $(x+200)$ 元", "$2000$ 元能买 A 型 $\\dfrac{2000}{x+200}$ 台，$1200$ 元能买 B 型 $\\dfrac{1200}{x}$ 台", "数量相同，所以 $\\dfrac{2000}{x+200}=\\dfrac{1200}{x}$"], why: "题目给了总价，又说数量相同，就把两种的数量都用“总价 $\\div$ 单价”表示出来。" },
    { title: "（1）解方程并检验", work: ["两边同乘 $x(x+200)$：$2000x=1200(x+200)$", "去括号：$2000x=1200x+240000$", "移项：$2000x-1200x=240000$", "合并：$800x=240000$", "系数化为 $1$：$x=300$", "检验：当 $x=300$ 时，$x(x+200)\\ne 0$，所以 $x=300$ 是原方程的解", "A 型的单价：$300+200=500$（元）", "答：A 型机器人模型的单价是 $500$ 元，B 型机器人模型的单价是 $300$ 元"], why: "分式方程必须检验。设的是 B 型，最后别忘了把 A 型的单价也求出来。" },
    { title: "（2）设未知数，列不等式", work: ["设购买 A 型机器人模型 $a$ 台，则购买 B 型机器人模型 $(40-a)$ 台", "总费用不超过 $15000$ 元，所以 $500a+300(40-a)\\le 15000$"], why: "$500a$ 是买 A 型的钱，$300(40-a)$ 是买 B 型的钱，加起来不能超过 $15000$ 元。" },
    { title: "（2）解不等式，取最大整数", work: ["去括号：$500a+12000-300a\\le 15000$", "移项：$500a-300a\\le 15000-12000$", "合并：$200a\\le 3000$", "系数化为 $1$：$a\\le 15$", "$\\because a$ 是整数，并且要尽可能大", "$\\therefore a=15$（图中红色实心点）", "B 型：$40-15=25$（台）", "答：购买 A 型机器人模型 $15$ 台，B 型机器人模型 $25$ 台"], why: "$a\\le 15$ 包含 $15$，所以最多可以买 $15$ 台 A 型。" }],
  crux: 1, end: [4, "答：购买 A 型机器人模型 $15$ 台，B 型机器人模型 $25$ 台"],
  check: "第（2）问：买 $15$ 台 A 型、$25$ 台 B 型，要 $500\\times 15+300\\times 25=15000$ 元，刚好够。多买一台 A 型，要 $500\\times 16+300\\times 24=15200$ 元，超过了预算。",
  figures: [{ svg: FIG.q23, caption: "第（2）问：a ≤ 15 在数轴上的表示", legend: [{ color: R, style: "solid", label: "$a\\le 15$：实心点表示能取到 $15$，$a$ 最大是 $15$" }] }],
  pitfalls: ["把“多 $200$ 元”加错对象，设 B 型为 $x$ 后把 A 型写成 $x-200$。A 型更贵，应该加 $200$。", "第（2）问只写 $a\\le 15$ 就结束。题目问的是方案，要写清 A 型、B 型各几台。"],
  summary: "“数量相同”列分式方程，“不超过”列不等式，最后按实际意义写答案。" },
"24": {
  answer: "（1）① 否；② 是；（2）$n=\\dfrac{7}{9}$；（3）$m=-2$ 或 $m=-3$",
  knowledge: [
    { name: "新定义题的做法", content: "先读懂定义，再把题目给的数或式子代进定义里。本题的定义是：方程 $\\dfrac{a}{x}+1=b$ 的解正好是 $x=\\dfrac{1}{a+b}$。" },
    { name: "方程的解", content: "使方程左右两边相等的未知数的值。已经知道方程的解时，可以把这个解代回方程，求方程里的其他字母。" },
    { name: "分式的值为整数", content: "把分式写成“整式 $+\\dfrac{\\text{常数}}{\\text{分母}}$”，分母必须能整除这个常数。" }],
  keys: [
    { q: "的解是 x = 1 / (a + b) 成立", m: "这是定义的核心：把 $x=\\dfrac{1}{a+b}$ 代回方程，方程要成立。", at: [[2, "$\\dfrac{1}{a+b}=\\dfrac{1}{3+(-5)}=-\\dfrac{1}{2}$，和求出的解相同"], [3, "$\\therefore$ 方程的解是 $x=\\dfrac{1}{a+b}=\\dfrac{1}{8}$"], [4, "$\\therefore$ 方程的解是 $x=\\dfrac{1}{a+b}=\\dfrac{1}{m}$"]] },
    { q: "数对 [n，8 - n]", m: "$a=n$，$b=8-n$，相加时 $n$ 消掉了，和是 $8$。", at: [[3, "$a=n$，$b=8-n$，$a+b=n+8-n=8$"]] },
    { q: "数对 [m - k，k]", m: "$a=m-k$，$b=k$，相加时 $k$ 消掉了，和是 $m$。", at: [[4, "$a=m-k$，$b=k$，$a+b=m-k+k=m$"]] },
    { q: "m ≠ -1 且 m ≠ 0，k ≠ 1", m: "$m\\ne -1$ 保证 $m+1$ 不是 $0$，可以作除数；求出 $m$ 以后，再用 $m\\ne 0$ 和 $k\\ne 1$ 去掉不能取的值。", at: [[4, "$\\because m\\ne -1$"], [6, "$\\because m\\ne 0$"], [6, "$\\because k\\ne 1$"]] },
    { q: "当 k 为整数时，求整数 m 的值", m: "$k$ 和 $m$ 都是整数，$\\dfrac{2}{m+1}$ 也要是整数。", at: [[5, "$\\because k$、$m$ 都是整数"]] }],
  idea: "三个小问都用同一个办法：先求 $a+b$，得到解 $x=\\dfrac{1}{a+b}$，再代回方程。第（3）问代入后把 $k$ 用 $m$ 表示，再由“$k$ 是整数”找 $m$。",
  steps: [
    { title: "（1）① 判断 $[1,1]$", work: ["把 $a=1$，$b=1$ 代入方程：$\\dfrac{1}{x}+1=1$", "移项：$\\dfrac{1}{x}=1-1=0$", "分子是 $1$，分式的值不可能是 $0$，所以方程无解", "$\\therefore[1,1]$ 不是“关联数对”，填“否”"], why: "按定义，方程要有解，而且解要等于 $\\dfrac{1}{a+b}$。先解方程看有没有解。" },
    { title: "（1）② 判断 $[3,-5]$", work: ["把 $a=3$，$b=-5$ 代入方程：$\\dfrac{3}{x}+1=-5$", "移项：$\\dfrac{3}{x}=-5-1=-6$", "两边同乘 $x$：$3=-6x$", "$\\therefore x=-\\dfrac{1}{2}$（$x\\ne 0$，是原方程的解）", "$\\dfrac{1}{a+b}=\\dfrac{1}{3+(-5)}=-\\dfrac{1}{2}$，和求出的解相同", "$\\therefore[3,-5]$ 是“关联数对”，填“是”"], why: "先解方程求出 $x$，再算 $\\dfrac{1}{a+b}$，比较两个结果。" },
    { title: "（2）求 $n$", work: ["$a=n$，$b=8-n$，$a+b=n+8-n=8$", "$\\therefore$ 方程的解是 $x=\\dfrac{1}{a+b}=\\dfrac{1}{8}$", "把 $a=n$，$b=8-n$，$x=\\dfrac{1}{8}$ 代入 $\\dfrac{a}{x}+1=b$", "$\\because n\\div\\dfrac{1}{8}=8n$", "$\\therefore 8n+1=8-n$", "移项：$8n+n=8-1$", "合并：$9n=7$", "系数化为 $1$：$n=\\dfrac{7}{9}$"], why: "已经知道数对是“关联数对”，就可以直接写出解 $x=\\dfrac{1}{8}$，代回方程求 $n$。" },
    { title: "（3）用 $m$ 表示 $k$", work: ["$a=m-k$，$b=k$，$a+b=m-k+k=m$", "$\\therefore$ 方程的解是 $x=\\dfrac{1}{a+b}=\\dfrac{1}{m}$", "把 $a=m-k$，$b=k$，$x=\\dfrac{1}{m}$ 代入 $\\dfrac{a}{x}+1=b$", "$m(m-k)+1=k$（除以 $\\dfrac{1}{m}$，等于乘 $m$）", "去括号：$m^2-mk+1=k$", "移项：$m^2+1=mk+k$", "右边提公因式 $k$：$m^2+1=k(m+1)$", "$\\because m\\ne -1$", "$\\therefore m+1\\ne 0$，两边同除以 $m+1$：$k=\\dfrac{m^2+1}{m+1}$"], why: "条件是“$k$ 为整数”，所以要把 $k$ 单独放在等号一边，才能看出 $m$ 取什么数时 $k$ 是整数。" },
    { title: "（3）由 $k$ 是整数求 $m$", work: ["$m^2+1=(m^2-1)+2=(m+1)(m-1)+2$", "$\\therefore k=\\dfrac{(m+1)(m-1)+2}{m+1}=m-1+\\dfrac{2}{m+1}$", "$\\because k$、$m$ 都是整数", "$\\therefore\\dfrac{2}{m+1}=k-(m-1)$ 也是整数（整数减整数，结果还是整数）", "$\\therefore m+1$ 只能是 $1$、$-1$、$2$、$-2$（$2$ 只能被这四个整数整除）", "$\\therefore m=0$ 或 $m=-2$ 或 $m=1$ 或 $m=-3$"], why: "分子、分母都有 $m$，看不出何时是整数。把分子凑出 $m+1$，分出一个整式，剩下的 $\\dfrac{2}{m+1}$ 就好判断了。" },
    { title: "（3）去掉不符合条件的值", work: ["$\\because m\\ne 0$", "$\\therefore m=0$ 不能要", "当 $m=1$ 时，$k=\\dfrac{1^2+1}{1+1}=1$", "$\\because k\\ne 1$", "$\\therefore m=1$ 不能要", "当 $m=-2$ 时，$k=\\dfrac{(-2)^2+1}{-2+1}=-5$，符合条件", "当 $m=-3$ 时，$k=\\dfrac{(-3)^2+1}{-3+1}=-5$，符合条件", "$\\therefore m=-2$ 或 $m=-3$"], why: "题目在括号里给了三个“不等于”，求出的每个 $m$ 都要检查，还要把对应的 $k$ 算出来看。" }],
  crux: 4, end: [6, "$\\therefore m=-2$ 或 $m=-3$"],
  check: "第（3）问：$m=-2$，$k=-5$ 时，数对 $[m-k,k]$ 是 $[3,-5]$；$m=-3$，$k=-5$ 时，数对是 $[2,-5]$。这正好是题目里出现过的两个“关联数对”。",
  pitfalls: ["第（1）问 ① 没有解方程，只算出 $\\dfrac{1}{1+1}=\\dfrac{1}{2}$ 就填“是”。要看这个数是不是方程的解。", "第（3）问忘了负的情况，只写 $m+1=1$ 或 $2$，就把两个正确答案都丢了。", "第（3）问没有检查 $k\\ne 1$，多写了 $m=1$。"],
  summary: "新定义题：把定义写成等式再代入；求分式的整数值，先分出整式部分。" },
"25": {
  answer: "（1）$D(6,4)$，$E(6,0)$；（2）$y=-\\dfrac{2}{3}x+4$；（3）存在，点 $G$ 的坐标为 $(3,6)$ 或 $(-3,2)$ 或 $(9,2)$",
  knowledge: [
    { name: "待定系数法", content: "设直线的表达式为 $y=kx+b$，把直线上两个点的坐标代入，求出 $k$ 和 $b$。" },
    { name: "两条直线的交点", content: "交点同时在两条直线上，把两个表达式联立成方程组，方程组的解就是交点坐标。" },
    { name: "平行四边形的性质", content: "对边平行且相等；对角线互相平分（交点是两条对角线的中点）。已知三个顶点找第四个顶点时，按已知的一条线段是边还是对角线来分类。" }],
  keys: [
    { q: "OA = 4", m: "点 $A$ 在 $y$ 轴的正半轴上，$A(0,4)$。", at: [[1, "$\\because OA=4$"], [3, "把 $A(0,4)$ 代入：$b=4$"]] },
    { q: "AD = 6", m: "$AD$ 平行于 $x$ 轴，点 $D$ 在点 $A$ 右边 $6$ 个单位；$BC$ 也等于 $6$。", at: [[1, "$\\because AD\\parallel BC$，$AD=6$"], [2, "$\\therefore BC=AD=6$（平行四边形的对边相等）"], [6, "$\\therefore FG\\parallel AD$，$FG=AD=6$（平行四边形的对边平行且相等）"]] },
    { q: "OB = 3", m: "$OC=BC-OB$，用来求点 $C$。", at: [[2, "$\\therefore OC=BC-OB=6-3=3$（点 $O$ 在线段 $BC$ 上）"]] },
    { q: "点 C 是线段 OE 的中点", m: "$OE$ 是 $OC$ 的 $2$ 倍，用来求点 $E$。", at: [[2, "$\\therefore OE=2OC=2\\times 3=6$（$C$ 是 $OE$ 的中点）"]] },
    { q: "直线 AE 交线段 OD 于点 F", m: "点 $F$ 是直线 $AE$ 和直线 $OD$ 的交点，联立求坐标。", at: [[4, "点 $F$ 是直线 $AE$ 与直线 $OD$ 的交点"]] },
    { q: "以 A、D、F、G 为顶点的四边形", m: "没有说四个顶点的顺序，所以 $AD$ 可能是对角线，也可能是边，要分类。", at: [[5, "当 $AD$ 是对角线时"], [6, "当 $AD$ 是边时"]] }],
  idea: "第（1）问由线段长写坐标。第（2）问用 $A$、$E$ 两点求表达式。第（3）问先求出点 $F$，再按“$AD$ 是对角线”和“$AD$ 是边”分两类找 $G$。",
  steps: [
    { title: "（1）求点 $D$", work: ["$\\because OA=4$", "$\\therefore A(0,4)$（点 $A$ 在 $y$ 轴的正半轴上）", "$\\because AD\\parallel BC$，$AD=6$", "$\\therefore$ 点 $D$ 与点 $A$ 一样高，在点 $A$ 右边 $6$ 个单位", "$\\therefore D(6,4)$"], why: "$BC$ 在 $x$ 轴上，$AD$ 平行于 $BC$，所以 $AD$ 平行于 $x$ 轴，$A$、$D$ 的纵坐标相同。" },
    { title: "（1）求点 $E$", work: ["$\\because$ 四边形 $ABCD$ 是平行四边形", "$\\therefore BC=AD=6$（平行四边形的对边相等）", "$\\therefore OC=BC-OB=6-3=3$（点 $O$ 在线段 $BC$ 上）", "$\\therefore OE=2OC=2\\times 3=6$（$C$ 是 $OE$ 的中点）", "$\\therefore E(6,0)$（点 $E$ 在原点右边）"], why: "点 $E$ 在 $x$ 轴上，求出 $OE$ 的长就知道坐标。$OE$ 要靠 $OC$，$OC$ 要靠 $BC$。" },
    { title: "（2）求直线 $AE$ 的表达式", work: ["设直线 $AE$ 的表达式为 $y=kx+b$", "把 $A(0,4)$ 代入：$b=4$", "把 $E(6,0)$ 代入：$6k+4=0$", "移项：$6k=-4$", "系数化为 $1$：$k=-\\dfrac{2}{3}$", "$\\therefore$ 直线 $AE$ 的表达式为 $y=-\\dfrac{2}{3}x+4$"], why: "知道直线上两个点的坐标，就用待定系数法。" },
    { title: "（3）求点 $F$", work: ["设直线 $OD$ 的表达式为 $y=mx$（直线过原点）", "把 $D(6,4)$ 代入：$6m=4$，$m=\\dfrac{2}{3}$", "$\\therefore$ 直线 $OD$ 的表达式为 $y=\\dfrac{2}{3}x$", "点 $F$ 是直线 $AE$ 与直线 $OD$ 的交点", "$\\therefore\\dfrac{2}{3}x=-\\dfrac{2}{3}x+4$", "移项：$\\dfrac{2}{3}x+\\dfrac{2}{3}x=4$", "合并：$\\dfrac{4}{3}x=4$", "系数化为 $1$：$x=3$", "把 $x=3$ 代入 $y=\\dfrac{2}{3}x$：$y=2$", "$\\therefore F(3,2)$"], why: "$A$、$D$ 的坐标已经知道，还差点 $F$。三个点都知道了，才能找第四个点 $G$。" },
    { title: "（3）第一类：$AD$ 是对角线", work: ["当 $AD$ 是对角线时，另一条对角线是 $FG$", "$AD$ 的中点是 $(3,4)$（$A(0,4)$、$D(6,4)$ 的正中间）", "$\\therefore FG$ 的中点也是 $(3,4)$（平行四边形的对角线互相平分）", "$F(3,2)$ 在 $(3,4)$ 的正下方 $2$ 个单位", "$\\therefore G$ 在 $(3,4)$ 的正上方 $2$ 个单位", "$\\therefore G(3,6)$（图中红色的 $G_1$）"], why: "对角线互相平分，所以 $F$ 和 $G$ 到中点 $(3,4)$ 的距离相等，方向相反。" },
    { title: "（3）第二类：$AD$ 是边", work: ["当 $AD$ 是边时，$FG$ 是 $AD$ 的对边", "$\\therefore FG\\parallel AD$，$FG=AD=6$（平行四边形的对边平行且相等）", "$\\therefore$ 点 $G$ 和 $F(3,2)$ 一样高，纵坐标是 $2$", "$G$ 在 $F$ 左边 $6$ 个单位：$3-6=-3$，$G(-3,2)$（图中蓝色的 $G_2$）", "$G$ 在 $F$ 右边 $6$ 个单位：$3+6=9$，$G(9,2)$（图中绿色的 $G_3$）", "$\\therefore$ 存在，点 $G$ 的坐标为 $(3,6)$ 或 $(-3,2)$ 或 $(9,2)$"], why: "$AD$ 平行于 $x$ 轴，所以把点 $F$ 向左、向右各平移 $6$ 个单位，就得到 $G$。" }],
  crux: 5, end: [6, "$\\therefore$ 存在，点 $G$ 的坐标为 $(3,6)$ 或 $(-3,2)$ 或 $(9,2)$"],
  figures: [{ svg: FIG.q25, caption: "第（3）问：以 A、D、F 为三个顶点，第四个顶点 G 有三个位置", legend: [
    { color: R, style: "dash", label: "$AD$ 是对角线：平行四边形 $AFDG_1$，$G_1(3,6)$" },
    { color: B, style: "dash", label: "$AD$ 是边，$G$ 在 $F$ 左边：平行四边形 $ADFG_2$，$G_2(-3,2)$" },
    { color: G, style: "dash", label: "$AD$ 是边，$G$ 在 $F$ 右边：平行四边形 $ADG_3F$，$G_3(9,2)$" },
    { color: AMBER, style: "fill", label: "$\\triangle ADF$：三个已知顶点" }] }],
  pitfalls: ["第（3）问只找到一个 $G$ 就停下。题目没有规定顶点的顺序，$AD$ 可以是边，也可以是对角线，一共有三个点。", "第（1）问把 $OC$ 当成 $6$。$6$ 是 $BC$ 的长，$BC$ 有一段 $OB$ 在原点左边。"],
  summary: "已知三个顶点找平行四边形的第四个顶点：选一条线段，分“是对角线”和“是边”两类，一共三个点。" },
"26": {
  answer: "（1）$60$；（2）$BG=2AG$；（3）$D_1H=2\\sqrt{2}$",
  knowledge: [
    { name: "折叠的性质", content: "折叠前后的两个三角形全等，对应边相等，对应角相等。" },
    { name: "平行四边形的性质和判定", content: "平行四边形的对边平行且相等，对角相等。两组对边分别平行的四边形是平行四边形。" },
    { name: "等腰直角三角形", content: "两个锐角都是 $45^\\circ$，两条直角边相等，斜边是直角边的 $\\sqrt{2}$ 倍。" }],
  keys: [
    { q: "将 △ADE 沿 AE 折叠", m: "$AD=AD_1$，$DE=D_1E$，$\\angle DAE=\\angle D_1AE$，$\\angle AED=\\angle AED_1$，$\\angle D=\\angle AD_1E$。", at: [[1, "$\\therefore\\angle DAE=\\angle D_1AE$，$\\angle AD_1E=\\angle D=60^\\circ$（折叠前后对应角相等）"], [2, "$\\because D_1E=DE$，$\\angle AED_1=\\angle AED$（折叠前后对应边、对应角相等）"], [4, "$\\because AD_1=AD=4$，$\\angle D_1AE=\\angle DAE=45^\\circ$（折叠前后对应边、对应角相等）"]] },
    { q: "∠ABC = 60°", m: "平行四边形的对角相等，$\\angle D$ 也是 $60^\\circ$；邻角互补，$\\angle DAB=120^\\circ$。这两个角用在第（1）问；第（3）问算 $D_1H$ 时用不到 $60^\\circ$。", at: [[1, "$\\therefore\\angle D=\\angle ABC=60^\\circ$（平行四边形的对角相等）"]] },
    { q: "点 D₁ 恰好落在 AB 边上", m: "$\\angle DAE$ 与 $\\angle D_1AE$ 合起来正好是 $\\angle DAB$。", at: [[1, "$\\because$ 点 $D_1$ 在 $AB$ 上"]] },
    { q: "点 E、F 为 CD 边的三等分点", m: "$DE=EF=FC$，每段都是 $CD$ 的三分之一。", at: [[2, "$\\because E$、$F$ 是 $CD$ 的三等分点"], [3, "$\\because EF=\\dfrac{1}{3}CD$，$CD=AB$"]] },
    { q: "∠DAE = 45°", m: "折叠后又有一个 $45^\\circ$，合起来 $\\angle DAD_1=90^\\circ$。", at: [[4, "$\\because AD_1=AD=4$，$\\angle D_1AE=\\angle DAE=45^\\circ$（折叠前后对应边、对应角相等）"]] },
    { q: "平行四边形 ABCD 的面积为 24，AD = 4", m: "面积除以底边，得到 $AD$ 与 $BC$ 之间的距离是 $6$。", at: [[5, "$\\therefore AM=24\\div 4=6$（平行四边形的面积 $=$ 底 $\\times$ 高）"]] },
    { goal: true, q: "请直接写出线段 D₁H 的长", m: "把 $D_1H$ 放进一个直角三角形里求。" }],
  idea: "三个小问都从折叠得到相等的边和角。第（2）问先证明 $AE\\parallel FG$，得到平行四边形 $AEFG$。第（3）问延长 $AD_1$ 交 $BC$ 于点 $M$，在直角三角形 $D_1MH$ 里求 $D_1H$。",
  steps: [
    { title: "（1）求 $\\angle AED_1$", work: ["$\\because$ 四边形 $ABCD$ 是平行四边形，$\\angle ABC=60^\\circ$", "$\\therefore\\angle D=\\angle ABC=60^\\circ$（平行四边形的对角相等）", "$\\angle DAB=180^\\circ-60^\\circ=120^\\circ$（$AD\\parallel BC$，同旁内角互补）", "$\\because\\triangle ADE$ 沿 $AE$ 折叠得到 $\\triangle AD_1E$", "$\\therefore\\angle DAE=\\angle D_1AE$，$\\angle AD_1E=\\angle D=60^\\circ$（折叠前后对应角相等）", "$\\because$ 点 $D_1$ 在 $AB$ 上", "$\\therefore\\angle D_1AE=\\dfrac{1}{2}\\angle DAB=\\dfrac{1}{2}\\times 120^\\circ=60^\\circ$", "$\\therefore\\angle AED_1=180^\\circ-60^\\circ-60^\\circ=60^\\circ$（$\\triangle AD_1E$ 的内角和是 $180^\\circ$）"], why: "$\\angle AED_1$ 在 $\\triangle AD_1E$ 里，求出另外两个角就行。" },
    { title: "（2）证明 $AE\\parallel FG$", work: ["$\\because E$、$F$ 是 $CD$ 的三等分点", "$\\therefore DE=EF=FC$", "$\\because D_1E=DE$，$\\angle AED_1=\\angle AED$（折叠前后对应边、对应角相等）", "$\\therefore D_1E=EF$", "$\\therefore\\angle EFD_1=\\angle ED_1F$（在 $\\triangle D_1EF$ 中，等边对等角）", "$\\because\\angle DED_1=\\angle EFD_1+\\angle ED_1F$（$\\angle DED_1$ 是 $\\triangle D_1EF$ 的外角）", "$\\therefore\\angle DED_1=2\\angle EFD_1$", "$\\because\\angle DED_1=\\angle AED+\\angle AED_1=2\\angle AED$", "$\\therefore\\angle AED=\\angle EFD_1$（两个角的 $2$ 倍都等于 $\\angle DED_1$）", "$\\therefore AE\\parallel FG$（同位角相等，两直线平行）"], why: "$\\angle DED_1$ 有两种算法：从折叠看是 $2\\angle AED$，从外角看是 $2\\angle EFD_1$。两种结果相等，就得到一对同位角相等。" },
    { title: "（2）求 $AG$ 与 $BG$ 的关系", work: ["$\\because AB\\parallel CD$（平行四边形的对边平行），$AE\\parallel FG$", "$\\therefore$ 四边形 $AEFG$ 是平行四边形（两组对边分别平行）", "$\\therefore AG=EF$（平行四边形的对边相等）", "$\\because EF=\\dfrac{1}{3}CD$，$CD=AB$", "$\\therefore AG=\\dfrac{1}{3}AB$", "$\\therefore BG=AB-AG=\\dfrac{2}{3}AB$", "$\\therefore BG=2AG$"], why: "$AG$ 在 $AB$ 上，$EF$ 在 $CD$ 上。平行四边形把 $AG$ 换成 $EF$，三等分点的条件就能用了。" },
    { title: "（3）证明 $\\angle DAD_1=90^\\circ$", work: ["$\\because AD_1=AD=4$，$\\angle D_1AE=\\angle DAE=45^\\circ$（折叠前后对应边、对应角相等）", "$\\therefore\\angle DAD_1=45^\\circ+45^\\circ=90^\\circ$", "$\\therefore\\triangle ADD_1$ 是等腰直角三角形", "$\\therefore\\angle ADD_1=45^\\circ$（图中左边的绿色小弧）"], why: "看到 $45^\\circ$ 又有折叠，就把两个 $45^\\circ$ 合起来，得到直角。" },
    { title: "（3）延长 $AD_1$ 交 $BC$ 于点 $M$，求 $D_1M$", work: ["延长 $AD_1$ 交 $BC$ 于点 $M$（图中红色虚线是 $D_1M$）", "$\\because\\angle DAD_1=90^\\circ$（第 4 步已证），点 $M$ 在 $AD_1$ 的延长线上", "$\\therefore AM\\perp AD$", "$\\because AD\\parallel BC$", "$\\therefore AM\\perp BC$（一条直线垂直于两条平行线中的一条，也垂直于另一条）", "$\\therefore AM$ 是平行四边形 $ABCD$ 的边 $AD$ 上的高", "$\\therefore AM=24\\div 4=6$（平行四边形的面积 $=$ 底 $\\times$ 高）", "$\\therefore D_1M=AM-AD_1=6-4=2$"], why: "面积和 $AD$ 都知道，就能求高。$AD_1$ 正好垂直于 $AD$，延长 $AD_1$ 到 $BC$，$AM$ 就是高。" },
    { title: "（3）在 $\\triangle D_1MH$ 中求 $D_1H$", work: ["$\\because AD\\parallel BC$", "$\\therefore\\angle D_1HM=\\angle ADD_1=45^\\circ$（两直线平行，内错角相等；图中右边的绿色小弧）", "$\\because\\angle D_1MH=90^\\circ$（$AM\\perp BC$）", "$\\therefore\\angle HD_1M=180^\\circ-90^\\circ-45^\\circ=45^\\circ$（三角形内角和）", "$\\therefore MH=D_1M=2$（等角对等边）", "$\\therefore D_1H=\\sqrt{D_1M^2+MH^2}=\\sqrt{2^2+2^2}=2\\sqrt{2}$（勾股定理）"], why: "$\\triangle D_1MH$ 有一个直角和一个 $45^\\circ$ 的角，知道一条直角边就能求斜边。" }],
  crux: 5, end: [6, "$\\therefore D_1H=\\sqrt{D_1M^2+MH^2}=\\sqrt{2^2+2^2}=2\\sqrt{2}$（勾股定理）"],
  figures: [{ svg: FIG.q26, caption: "第（3）问：延长 AD₁ 交 BC 于点 M", legend: [
    { color: R, style: "dash", label: "$D_1M$：$AD_1$ 的延长线，$AM\\perp BC$" },
    { color: B, style: "fill", label: "$\\triangle ADD_1$：等腰直角三角形，直角边长 $4$" },
    { color: R, style: "fill", label: "$\\triangle D_1MH$：等腰直角三角形，直角边长 $2$" },
    { color: G, style: "mark", label: "$\\angle ADD_1$ 和 $\\angle D_1HM$ 都是 $45^\\circ$" }] }],
  pitfalls: ["第（2）问只写结论 $BG=2AG$，没有证明 $AE\\parallel FG$，会丢说理的分。", "第（3）问把 $24\\div 4=6$ 当成 $AB$ 的长。$6$ 是 $AD$ 与 $BC$ 之间的距离，不是边长。"],
  summary: "折叠题先写出相等的边和角；求线段长时，把它放进直角三角形里。" },
} };
})();
