/* 2026年11月济南市槐荫区七年级（上）期中数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-7-math-a-huaiyin-mid-2026"] = { q: {
"1": { answer: "C",
  keys: [
    { q: "-2026", m: "这是一个负数，负数的相反数是正数。", at: [[1, "$-(-2026)=2026$"]] },
    { q: "相反数", m: "只改符号，数字部分 $2026$ 不变，不要和“倒数”弄混。", at: [[1, "只改符号，不改数字"]] }],
  knowledge: [{ name: "相反数", content: "只有符号不同的两个数互为相反数。求一个数的相反数，就在这个数前面加一个“$-$”号：$a$ 的相反数是 $-a$。" }],
  idea: "在 $-2026$ 前面加一个“$-$”号，再化简。",
  steps: [{ title: "求相反数", work: ["$-(-2026)=2026$"], why: "看到“相反数”就想到只改符号，不改数字。" }],
  end: [1, "$-(-2026)=2026$"],
  options: [
    { key: "A", correct: false, reason: "$\\dfrac{1}{2026}$ 是 $2026$ 的倒数。求相反数不用把数写成分数。" },
    { key: "B", correct: false, reason: "$-\\dfrac{1}{2026}$ 是 $-2026$ 的倒数，把“相反数”看成了“倒数”。" },
    { key: "C", correct: true, reason: "$2026$ 和 $-2026$ 只有符号不同，互为相反数。" },
    { key: "D", correct: false, reason: "$-2026$ 是原来的数，符号没有改。" }],
  check: "互为相反数的两个数相加得 $0$：$-2026+2026=0$，正确。",
  pitfalls: ["把相反数和倒数弄混，会错选 B。相反数改符号，倒数是把分子、分母交换位置。"],
  summary: "求相反数只改符号；求倒数只交换分子、分母，不改符号。" },

"2": { answer: "A",
  keys: [
    { q: "把雨看成线", m: "一滴雨很小，可以看成一个点；这个点落下来经过的路线就是一条线。", at: [[1, "雨滴落下的路线 → 线"]] },
    { goal: true, q: "说明", m: "分清是谁在动，动出来的是什么。" }],
  knowledge: [{ name: "点、线、面、体的关系", content: "点动成线，线动成面，面动成体；面与面相交得到线，线与线相交得到点。" }],
  idea: "先想运动的是什么，再想它经过的地方变成了什么。",
  steps: [{ title: "找出谁在动、动成了什么", work: ["一滴雨 → 点", "雨滴落下的路线 → 线", "所以是点动成线"], why: "“像细丝”说的是一滴雨落下时留下的样子，所以从一滴雨开始想。" }],
  options: [
    { key: "A", correct: true, reason: "雨滴是点，落下时形成一条线，正是点动成线。" },
    { key: "B", correct: false, reason: "线动成面要有一条线在移动，例如汽车的雨刷扫过玻璃。这里在动的是雨滴，不是线。" },
    { key: "C", correct: false, reason: "面动成体要有一个面在移动，例如长方形绕一条边转一圈得到圆柱。雨滴不是面。" },
    { key: "D", correct: false, reason: "面面相交成线说的是两个面碰在一起，例如两面墙相交的地方是一条线。这里没有两个面相交。" }],
  pitfalls: ["只看到“线”字就选 B。B 说的是线在移动，而题目里线是最后得到的结果。"],
  summary: "先问“谁在动”，再问“动出来的是什么”，就能分清点动成线、线动成面、面动成体。" },

"3": { answer: "B",
  keys: [
    { q: "数据 1060000", m: "把小数点移到 $1$ 的后面，得到 $1.06$。", at: [[1, "$1060000\\rightarrow1.06$"]] },
    { q: "用科学记数法表示", m: "要写成 $a\\times10^{n}$，其中 $a$ 大于或等于 $1$ 且小于 $10$。", at: [[2, "$1060000=1.06\\times10^{6}$"], ["C", "$0.106$ 小于 $1$"], ["D", "$10.6$ 大于 $10$"]] }],
  knowledge: [{ name: "科学记数法", content: "把一个大于 $10$ 的数写成 $a\\times10^{n}$，其中 $1\\leqslant a<10$，$n$ 是正整数。小数点向左移动几位，$n$ 就是几。" }],
  idea: "先定 $a$，再数小数点移动了几位，得到 $n$。",
  steps: [
    { title: "确定 $a$", work: ["$1060000\\rightarrow1.06$"], why: "$a$ 的整数部分只能有一位，而且不是 $0$，所以小数点放在 $1$ 的后面。" },
    { title: "数移动的位数，确定 $n$", work: ["小数点从 $1060000$ 的末尾向左移到 $1$ 的后面，一共移动 $6$ 位，所以 $n=6$", "$1060000=1.06\\times10^{6}$"], why: "小数点移动几位，就要乘几个 $10$ 才能变回原来的数。" }],
  crux: 2, end: [2, "$1060000=1.06\\times10^{6}$"],
  options: [
    { key: "A", correct: false, reason: "$1.06\\times10^{4}=10600$，比原数小。这是把末尾 $4$ 个 $0$ 的个数当成了 $n$。" },
    { key: "B", correct: true, reason: "$a=1.06$，$n=6$，都符合要求。" },
    { key: "C", correct: false, reason: "大小虽然等于原数，但 $0.106$ 小于 $1$，不能当 $a$。" },
    { key: "D", correct: false, reason: "大小虽然等于原数，但 $10.6$ 大于 $10$，不能当 $a$。" }],
  check: "$1060000$ 是七位数，$n$ 比整数的位数少 $1$，$7-1=6$，对得上。",
  pitfalls: ["只数末尾有几个 $0$ 来定 $n$，会错选 A。应该数小数点移动的位数。"],
  summary: "大数的科学记数法：$a$ 的整数部分只留一位，$n$ 等于原数的整数位数减 $1$。" },

"4": { answer: "D",
  keys: [
    { q: "截面形状可能是圆", m: "圆的边是弯的，只有切到曲面才能得到弯的边。", at: [[1, "圆的边是曲线"]] }],
  knowledge: [{ name: "截一个几何体", content: "用平面去截几何体，截面的边是平面和几何体各个面的交线。平面与平的面相交得到直的线段；平面与曲面相交可以得到曲线。" }],
  idea: "看哪个几何体有曲面，再想怎样切能切出圆。",
  steps: [{ title: "看每个几何体有没有曲面", work: ["圆的边是曲线，所以几何体必须有曲面", "A 正方体、B 三棱柱、C 三棱锥的面全是平的，截面的边都是直的", "D 圆柱的侧面是曲面，用平行于底面的平面去截，截面是圆"], why: "“圆”没有直的边，所以先找有曲面的几何体。" }],
  options: [
    { key: "A", correct: false, reason: "正方体有 $6$ 个平的面，截面只能是三角形、四边形、五边形或六边形。" },
    { key: "B", correct: false, reason: "三棱柱有 $5$ 个平的面，截面只能是三角形、四边形或五边形。" },
    { key: "C", correct: false, reason: "三棱锥有 $4$ 个平的面，截面只能是三角形或四边形。" },
    { key: "D", correct: true, reason: "圆柱横着切（平行于底面），截面是和底面一样大的圆。" }],
  pitfalls: ["只记得圆柱竖着切得到长方形，就以为圆柱切不出圆。题目问的是“可能”，有一种切法得到圆就行。"],
  summary: "截面可能是圆的几何体，一定有曲面，例如圆柱、圆锥、球；棱柱和棱锥切不出圆。" },

"5": { answer: "C",
  keys: [
    { q: "成人票每张 40 元", m: "成人的总价要用 $40$ 去乘成人的人数。", at: [[1, "$40x$"]] },
    { q: "学生票每张 20 元", m: "学生的总价要用 $20$ 去乘学生的人数。", at: [[1, "$20y$"]] },
    { q: "成人 x 名、学生 y 名", m: "$x$ 是成人的人数，$y$ 是学生的人数，不能弄反。", at: [[1, "$40x$"], [1, "$20y$"]] },
    { goal: true, q: "门票的价格", m: "成人的总价和学生的总价要加起来。" }],
  knowledge: [{ name: "列代数式", content: "总价 $=$ 单价 $\\times$ 数量。有几种票，就分别算出每种票的总价，再相加。" }],
  idea: "先分别算成人和学生各付多少元，再相加。",
  steps: [
    { title: "分别算两种票的总价", work: ["成人 $x$ 名，要买 $x$ 张成人票，每张 $40$ 元，共 $40x$ 元", "学生 $y$ 名，要买 $y$ 张学生票，每张 $20$ 元，共 $20y$ 元"], why: "两种票的单价不同，不能放在一起乘。" },
    { title: "相加", work: ["门票一共 $(40x+20y)$ 元"], why: "$40x$ 和 $20y$ 的字母不同，不是同类项，不能再合并。" }],
  crux: 1, end: [2, "$(40x+20y)$"],
  options: [
    { key: "A", correct: false, reason: "把两个单价相加，又把两个人数相乘，算出来不是总价。" },
    { key: "B", correct: false, reason: "$xy$ 表示两个人数相乘，但买票要用单价乘人数。" },
    { key: "C", correct: true, reason: "成人票总价加学生票总价，正确。" },
    { key: "D", correct: false, reason: "把两种票价弄反了：成人票应是 $40$ 元，这里写成了 $20$ 元。" }],
  check: "设 $x=2$，$y=1$：$2$ 张成人票 $80$ 元，$1$ 张学生票 $20$ 元，共 $100$ 元。代入四个选项，A 得 $120$，B 得 $40$，C 得 $100$，D 得 $80$，只有 C 对。",
  pitfalls: ["把 $40x+20y$ 合并成 $60xy$。字母不同的两项不是同类项，不能合并。"],
  summary: "单价不同的东西要分开算总价，最后再相加。" },

"6": { answer: "C",
  keys: [
    { q: "计算正确", m: "四个式子都是加减法，先看两项是不是同类项，再看系数算得对不对。", at: [["idea", "先判断两项是不是同类项"]] },
    { q: "5xy - 2xy", src: "选项 C", m: "两项都是 $xy$，是同类项，可以合并。", at: [[1, "$5xy-2xy=(5-2)xy=3xy$"]] },
    { q: "x² + x³", src: "选项 B", m: "$x$ 的指数一个是 $2$，一个是 $3$，不是同类项。", at: [[2, "$x^{2}$ 与 $x^{3}$"]] },
    { q: "4a²b - 2a²", src: "选项 D", m: "一项有字母 $b$，另一项没有，不是同类项。", at: [[2, "$4a^{2}b$ 与 $2a^{2}$"]] }],
  knowledge: [
    { name: "同类项", content: "所含字母相同，并且相同字母的指数也相同的项叫同类项。只有同类项才能合并。" },
    { name: "合并同类项", content: "把系数相加减，字母和字母的指数不变。" }],
  idea: "每个选项都先判断两项是不是同类项，是同类项的再算系数。",
  steps: [
    { title: "是同类项的，合并系数", work: ["A：$-y^{2}-y^{2}=(-1-1)y^{2}=-2y^{2}$", "C：$5xy-2xy=(5-2)xy=3xy$"], why: "A、C 里两项的字母和指数都相同，可以合并。" },
    { title: "不是同类项的，不能合并", work: ["B：$x^{2}$ 与 $x^{3}$ 的指数不同，不能合并", "D：$4a^{2}b$ 与 $2a^{2}$ 的字母不同，不能合并"], why: "选项 B、D 的等号右边都只剩一项，说明这两个选项把左边的两项合并了，所以要检查能不能合并。" }],
  crux: 2, end: [1, "$5xy-2xy=(5-2)xy=3xy$"],
  options: [
    { key: "A", correct: false, reason: "把第二项前面的“$-$”看成了“$+$”，才会得到 $0$。" },
    { key: "B", correct: false, reason: "把指数 $2$ 和 $3$ 相加了，加法里不能这样算。" },
    { key: "C", correct: true, reason: "系数相减，字母部分 $xy$ 不变。" },
    { key: "D", correct: false, reason: "把 $4$ 减 $2$、又把 $a^{2}$ 去掉了，但这两项不能合并。" }],
  pitfalls: ["算 $x^{2}+x^{3}$ 时把指数相加，得到 $x^{5}$。取 $x=1$ 检验：左边是 $1+1=2$，右边是 $1$，不相等。"],
  summary: "合并同类项：先看字母和指数是不是都相同，再把系数相加减，字母和指数照抄。" },

"7": { answer: "B",
  keys: [
    { q: "输入 x 的值为 -2", m: "从 $-2$ 开始，按箭头的方向一步一步算。", at: [[1, "$-2+5=3$"]] },
    { q: "+5", src: "题图第一个运算框", m: "先加 $5$。", at: [[1, "$-2+5=3$"]] },
    { q: "×(-2)", src: "题图第二个运算框", m: "再用上一步的结果去乘 $-2$。", at: [[2, "$3\\times(-2)=-6$"]] }],
  knowledge: [
    { name: "有理数的加法", content: "异号两数相加，取绝对值较大的数的符号，并用较大的绝对值减去较小的绝对值。" },
    { name: "有理数的乘法", content: "两数相乘，同号得正，异号得负，并把绝对值相乘。" }],
  idea: "照着箭头的顺序，先加后乘。",
  steps: [
    { title: "先加 $5$", work: ["$-2+5=3$"], why: "箭头先指向“$+5$”的框。" },
    { title: "再乘 $-2$", work: ["$3\\times(-2)=-6$"], why: "箭头接着指向“$\\times(-2)$”的框，乘的是上一步算出的 $3$。" }],
  crux: 1, end: [2, "$3\\times(-2)=-6$"],
  options: [
    { key: "A", correct: false, reason: "漏了负号。一正一负相乘，结果是负数。" },
    { key: "B", correct: true, reason: "按箭头顺序先加后乘，得到 $-6$。" },
    { key: "C", correct: false, reason: "漏了括号，写成 $-2+5\\times(-2)$，就先算了乘法，得到 $-12$。应该先算 $-2+5$。" },
    { key: "D", correct: false, reason: "把输入的 $-2$ 当成了 $2$，算成了 $(2+5)\\times(-2)=-14$。" }],
  pitfalls: ["不看箭头，先乘后加，算成 $-2\\times(-2)+5=9$。箭头先指向哪个框，就先算哪个框。"],
  summary: "运算程序题按箭头一步一步算；列综合算式时，先算的加法要加括号。" },

"8": { answer: "B",
  keys: [
    { q: "错误", m: "要找的是说错了的那一句，说得对的不选。", at: [["idea", "找出说错的一句"]] },
    { q: "(m²n)/5 不是整式", src: "选项 B", m: "分母 $5$ 是数字，不是字母，所以这个式子可以写成 $\\dfrac{1}{5}$ 乘 $m^{2}n$。", at: [[1, "$\\dfrac{m^{2}n}{5}=\\dfrac{1}{5}m^{2}n$"]] }],
  knowledge: [
    { name: "单项式", content: "数与字母的乘积叫单项式，单独一个数或一个字母也是单项式。所有字母的指数和叫单项式的次数。" },
    { name: "多项式", content: "几个单项式的和叫多项式。有几个单项式就是几项式，次数最高的项的次数就是多项式的次数。" },
    { name: "整式", content: "单项式和多项式统称整式。分母里有字母的式子不是整式；分母只是数字的，可以是整式。" }],
  idea: "用单项式、多项式、整式的定义逐项判断，找出说错的一句。",
  steps: [{ title: "判断 $\\dfrac{m^{2}n}{5}$ 是不是整式", work: ["$\\dfrac{m^{2}n}{5}=\\dfrac{1}{5}m^{2}n$", "$\\dfrac{1}{5}m^{2}n$ 是数 $\\dfrac{1}{5}$ 与字母的乘积，是单项式；单项式都是整式，所以 $\\dfrac{m^{2}n}{5}$ 是整式"], why: "除以 $5$ 就是乘 $\\dfrac{1}{5}$，改写以后就能看出 $\\dfrac{m^{2}n}{5}$ 是单项式。" }],
  options: [
    { key: "A", correct: true, reason: "$7y^{2}$ 是数 $7$ 与字母 $y$、$y$ 的乘积，是单项式，说得对。" },
    { key: "B", correct: false, reason: "看到分数线就以为不是整式，说错了。要看分母里有没有字母。" },
    { key: "C", correct: true, reason: "$x$ 的指数是 $1$，$y$ 的指数是 $2$，$1+2=3$，次数是 $3$，说得对。" },
    { key: "D", correct: true, reason: "有 $1$、$a^{2}$、$ab$ 三项，$a^{2}$ 和 $ab$ 的次数都是 $2$，所以是二次三项式，说得对。" }],
  pitfalls: ["算 $4xy^{2}$ 的次数时漏掉 $x$ 的指数 $1$，会以为次数是 $2$，误选 C。字母没写指数时，指数是 $1$。"],
  summary: "判断整式看分母：分母里有字母的不是整式，分母只是数字的不影响。" },

"9": { answer: "D",
  keys: [
    { q: "数轴上对应点的位置", m: "从图上读出：$a$ 在 $-4$ 和 $-3$ 之间，$b$ 在 $0$ 和 $1$ 之间，$c$ 在 $2$ 和 $3$ 之间。", at: [[1, "$-4<a<-3$"], [1, "$0<b<1$"], [1, "$2<c<3$"]] },
    { q: "-a > c", src: "选项 D", m: "$-a$ 是 $a$ 的相反数，在原点右边，到原点的距离和 $a$ 一样。", at: [[2, "$3<-a<4$"]] }],
  knowledge: [
    { name: "用数轴比较大小", content: "数轴上右边的点表示的数，总比左边的点表示的数大。" },
    { name: "相反数在数轴上的位置", content: "互为相反数的两个数，在原点的两边，到原点的距离相等。" }],
  idea: "先读出三个数各在哪两个整数之间，再把 $-a$ 标到数轴上，与 $c$ 比较。",
  steps: [
    { title: "读出三个数的范围", work: ["$-4<a<-3$", "$0<b<1$", "$2<c<3$"], why: "选项都在比大小或判断正负，知道每个数的大概位置就够了。" },
    { title: "找出 $-a$ 的位置，与 $c$ 比较", work: ["$a$ 到原点的距离在 $3$ 和 $4$ 之间，所以 $3<-a<4$（图中红点）", "$c$ 小于 $3$，$-a$ 大于 $3$，所以 $-a>c$"], why: "选项 D 里有 $-a$，把 $-a$ 画到数轴上，左右位置一看就知道。" }],
  crux: 2, end: [2, "$-a>c$"],
  options: [
    { key: "A", correct: false, reason: "$a$ 在 $-3$ 的左边，所以 $a<-3$。" },
    { key: "B", correct: false, reason: "$a$ 在 $b$ 的左边，所以 $a<b$。" },
    { key: "C", correct: false, reason: "$a$ 是负数，$b$ 是正数，异号两数相乘得负，所以 $ab<0$。" },
    { key: "D", correct: true, reason: "$-a$ 在 $c$ 的右边，所以 $-a$ 更大。" }],
  figures: [{ svg: '<svg viewBox="0 0 400 112" xmlns="http://www.w3.org/2000/svg"><line x1="14" y1="84" x2="388" y2="84" stroke="#1f2937" stroke-width="1.6"/><path d="M380 80 L390 84 L380 88" fill="none" stroke="#1f2937" stroke-width="1.6"/><line x1="30" y1="79" x2="30" y2="84" stroke="#1f2937" stroke-width="1.6"/><text x="30" y="103" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="14" text-anchor="middle" fill="#1f2937">−5</text><line x1="64" y1="79" x2="64" y2="84" stroke="#1f2937" stroke-width="1.6"/><text x="64" y="103" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="14" text-anchor="middle" fill="#1f2937">−4</text><line x1="98" y1="79" x2="98" y2="84" stroke="#1f2937" stroke-width="1.6"/><text x="98" y="103" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="14" text-anchor="middle" fill="#1f2937">−3</text><line x1="132" y1="79" x2="132" y2="84" stroke="#1f2937" stroke-width="1.6"/><text x="132" y="103" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="14" text-anchor="middle" fill="#1f2937">−2</text><line x1="166" y1="79" x2="166" y2="84" stroke="#1f2937" stroke-width="1.6"/><text x="166" y="103" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="14" text-anchor="middle" fill="#1f2937">−1</text><line x1="200" y1="79" x2="200" y2="84" stroke="#1f2937" stroke-width="1.6"/><text x="200" y="103" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="14" text-anchor="middle" fill="#1f2937">0</text><line x1="234" y1="79" x2="234" y2="84" stroke="#1f2937" stroke-width="1.6"/><text x="234" y="103" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="14" text-anchor="middle" fill="#1f2937">1</text><line x1="268" y1="79" x2="268" y2="84" stroke="#1f2937" stroke-width="1.6"/><text x="268" y="103" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="14" text-anchor="middle" fill="#1f2937">2</text><line x1="302" y1="79" x2="302" y2="84" stroke="#1f2937" stroke-width="1.6"/><text x="302" y="103" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="14" text-anchor="middle" fill="#1f2937">3</text><line x1="336" y1="79" x2="336" y2="84" stroke="#1f2937" stroke-width="1.6"/><text x="336" y="103" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="14" text-anchor="middle" fill="#1f2937">4</text><line x1="370" y1="79" x2="370" y2="84" stroke="#1f2937" stroke-width="1.6"/><text x="370" y="103" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="14" text-anchor="middle" fill="#1f2937">5</text><circle cx="77.6" cy="84" r="4" fill="#1f2937"/><text x="77.6" y="72" font-family="Times New Roman, serif" font-style="italic" font-size="16" text-anchor="middle" fill="#1f2937">a</text><circle cx="215.3" cy="84" r="4" fill="#1f2937"/><text x="215.3" y="72" font-family="Times New Roman, serif" font-style="italic" font-size="16" text-anchor="middle" fill="#1f2937">b</text><circle cx="291.8" cy="84" r="4" fill="#1f2937"/><text x="291.8" y="72" font-family="Times New Roman, serif" font-style="italic" font-size="16" text-anchor="middle" fill="#1f2937">c</text><circle cx="322.4" cy="84" r="4" fill="#e11d48"/><text x="322.4" y="72" font-family="Times New Roman, serif" font-style="italic" font-size="16" text-anchor="middle" fill="#e11d48">−a</text><line x1="77.6" y1="48" x2="200" y2="48" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="200" y1="48" x2="322.4" y2="48" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="77.6" y1="42" x2="77.6" y2="54" stroke="#e11d48" stroke-width="1.6"/><line x1="200" y1="42" x2="200" y2="54" stroke="#e11d48" stroke-width="1.6"/><line x1="322.4" y1="42" x2="322.4" y2="54" stroke="#e11d48" stroke-width="1.6"/><text x="138.8" y="34" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="13" text-anchor="middle" fill="#e11d48">距离相等</text><text x="261.2" y="34" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="13" text-anchor="middle" fill="#e11d48">距离相等</text></svg>', caption: "把 $-a$ 标在数轴上，$-a$ 在 $c$ 的右边", legend: [{ color: "#e11d48", style: "dash", label: "$a$ 与 $-a$ 到原点 $0$ 的距离相等，红点表示 $-a$" }] }],
  pitfalls: ["看到 $-a$ 前面有负号，就以为 $-a$ 是负数。$a$ 本身是负数，所以 $-a$ 是正数。"],
  summary: "比较带负号的字母，先用“到原点距离相等”把它标到数轴上，再看谁在右边。" },

"10": { answer: "A",
  keys: [
    { q: "用 0、1、2、3 分别代表立正、向右转、向后转、向左转", m: "把字母左边和上边的数字换成口令，算出结果，再换回数字。", at: [[1, "$0$ 立正，$1$ 向右转，$2$ 向后转，$3$ 向左转"]] },
    { q: "向右转 + 向左转 = 立正", m: "$1$ 和 $3$ 合起来得 $0$，正好用来求 $a$。", at: [[2, "所以 $a=0$"]] },
    { q: "向左转 + 向后转 = 向右转", m: "$3$ 和 $2$ 合起来得 $1$，正好用来求 $b$ 和 $c$。", at: [[3, "所以 $b=1$"], [3, "所以 $c=1$"]] },
    { q: "说法错误", m: "要选的是写错了的那一个。", at: [["idea", "找出写错的一个"]] }],
  knowledge: [{ name: "读懂新的规定", content: "题目给出新的“加法”时，按题目规定的意思算，不能按普通加法算。这里的“$+$”表示连续做两个口令。" }],
  idea: "看每个字母在表里的哪一行、哪一列，把这一行最左边的数字和这一列最上边的数字换成口令，连续做一遍，找出写错的一个。",
  steps: [
    { title: "弄清数字代表的口令", work: ["$0$ 立正，$1$ 向右转，$2$ 向后转，$3$ 向左转"], why: "表里只有数字，换成口令才知道怎样相加。" },
    { title: "求 $a$", work: ["$a$ 所在的行，最左边写着 $3$；$a$ 所在的列，最上边写着 $1$，所以 $a$ 表示向左转 $+$ 向右转", "先向左转，再向右转，回到原来的方向，就是立正，所以 $a=0$"], why: "题目已经告诉我们“向右转 + 向左转 = 立正”，两个口令交换先后，结果一样。" },
    { title: "求 $b$、$c$、$d$", work: ["$b$ 在“$3$”行“$2$”列：向左转 $+$ 向后转 $=$ 向右转（题目给的例子），所以 $b=1$", "$c$ 在“$2$”行“$3$”列：向后转 $+$ 向左转 $=$ 向右转（和 $b$ 的两个口令一样，只是交换了先后），所以 $c=1$", "$d$ 在“$2$”行“$1$”列：向后转 $+$ 向右转。向后转等于向右转 $2$ 次，再向右转 $1$ 次，一共向右转 $3$ 次，和向左转 $1$ 次朝的方向相同，所以 $d=3$"], why: "用同样的办法把另外三个也算出来，确认只有一个写错。" }],
  crux: 2, end: [2, "所以 $a=0$"],
  options: [
    { key: "A", correct: false, reason: "$a$ 应该是 $0$。写成 $2$ 就变成“向后转”了。" },
    { key: "B", correct: true, reason: "$b$ 代表向右转，数字是 $1$，说得对。" },
    { key: "C", correct: true, reason: "$c$ 也代表向右转，数字是 $1$，说得对。" },
    { key: "D", correct: true, reason: "$d$ 代表向左转，数字是 $3$，说得对。" }],
  check: "把每个数字看成向右转了几个 $90^\\circ$，转满 $4$ 个就回到原位。$a$：$3+1=4$，减去 $4$ 得 $0$。$b$ 和 $c$：$3+2=5$，减去 $4$ 得 $1$。$d$：$2+1=3$。结果一样。",
  pitfalls: ["按普通加法算出 $3+1=4$，发现没有 $4$ 就乱猜。转满 $4$ 次 $90^\\circ$ 等于没有转，$4$ 要当成 $0$。"],
  summary: "新规定的运算，先把符号换成题目说的意思，一步一步做，再换回符号。" },

"11": { answer: "$>$",
  keys: [
    { q: "-1", m: "$-1$ 的绝对值是 $1$。", at: [[1, "$|-1|=1$"]] },
    { q: "-4", m: "$-4$ 的绝对值是 $4$。", at: [[1, "$|-4|=4$"]] }],
  knowledge: [{ name: "两个负数比较大小", content: "两个负数，绝对值大的反而小。" }],
  idea: "先求两个数的绝对值，绝对值大的那个负数更小。",
  steps: [{ title: "比较绝对值", work: ["$|-1|=1$，$|-4|=4$", "$1<4$", "所以 $-1>-4$（两个负数，绝对值大的反而小）"], why: "两个都是负数，不能直接看数字大小，要先看绝对值。" }],
  end: [1, "$-1>-4$"],
  check: "在数轴上，$-1$ 在 $-4$ 的右边，右边的数大，所以 $-1>-4$。",
  pitfalls: ["只看数字 $4$ 比 $1$ 大，就填“$<$”。负数的大小和绝对值的大小正好相反。"],
  summary: "两个负数比大小，先比绝对值，再把方向反过来。" },

"12": { answer: "四",
  keys: [
    { q: "8 个顶点", m: "棱柱的顶点一半在上底面，一半在下底面。", at: [[1, "$8\\div2=4$"]] },
    { goal: true, q: "这个棱柱是", m: "底面是几边形，就叫几棱柱。" }],
  knowledge: [{ name: "棱柱的顶点数", content: "$n$ 棱柱的上、下两个底面都是 $n$ 边形，各有 $n$ 个顶点，一共有 $2n$ 个顶点。" }],
  idea: "先求一个底面有几个顶点，就知道底面是几边形。",
  steps: [{ title: "求一个底面的顶点数", work: ["$8\\div2=4$", "底面有 $4$ 个顶点，是四边形，所以是四棱柱"], why: "上、下两个底面一模一样，所以把 $8$ 个顶点平均分成两份。" }],
  check: "长方体就是一种四棱柱，数一数正好有 $8$ 个顶点。",
  pitfalls: ["看到 $8$ 个顶点就填“八”。八棱柱有 $2\\times8=16$ 个顶点。"],
  summary: "$n$ 棱柱有 $2n$ 个顶点、$3n$ 条棱、$(n+2)$ 个面，知道一个就能求出 $n$。" },

"13": { answer: "$1$",
  keys: [
    { q: "|a + 2| + |b - 1| = 0", m: "绝对值不会是负数，两个绝对值加起来是 $0$，每一个都只能是 $0$。", at: [[1, "$|a+2|=0$，$|b-1|=0$"]] },
    { q: "(a + b)²⁰²⁶", m: "$2026$ 是偶数，$-1$ 的偶数次方是 $1$。", at: [[3, "$(a+b)^{2026}=(-1)^{2026}=1$"]] }],
  knowledge: [
    { name: "绝对值的非负性", content: "任何数的绝对值都大于或等于 $0$。几个绝对值的和是 $0$ 时，每个绝对值都是 $0$。" },
    { name: "$-1$ 的乘方", content: "$-1$ 的偶数次方是 $1$，$-1$ 的奇数次方是 $-1$。" }],
  idea: "先由两个绝对值都是 $0$ 求出 $a$ 和 $b$，再代入计算。",
  steps: [
    { title: "两个绝对值都等于 $0$", work: ["$|a+2|=0$，$|b-1|=0$"], why: "如果有一个绝对值大于 $0$，另一个就要是负数，和才会是 $0$，但绝对值不可能是负数。" },
    { title: "求 $a$ 和 $b$", work: ["$a+2=0$，所以 $a=-2$", "$b-1=0$，所以 $b=1$"], why: "只有 $0$ 的绝对值是 $0$，所以绝对值里面的式子等于 $0$。" },
    { title: "代入计算", work: ["$a+b=-2+1=-1$", "$(a+b)^{2026}=(-1)^{2026}=1$"], why: "先算括号里的和，再看指数是奇数还是偶数。" }],
  crux: 1, end: [3, "$(a+b)^{2026}=(-1)^{2026}=1$"],
  pitfalls: ["由 $a+2=0$ 错写成 $a=2$，后面全错。代回去检验：$2+2=4$，不是 $0$。", "把 $(-1)^{2026}$ 写成 $-1$。$2026$ 个 $-1$ 相乘，负号两两抵消，结果是 $1$。"],
  summary: "几个绝对值的和是 $0$，就让每个绝对值里面的式子等于 $0$。" },

"14": { answer: "顺",
  keys: [
    { q: "展开图", m: "展开图里，同一行中间隔一个面的两个面，折起来以后相对。", at: [[1, "“祝”和“考”相对"], [1, "“试”和“利”相对"]] },
    { goal: true, q: "“你”相对面上的汉字", m: "正方体有 $3$ 对相对的面，先找出另外两对，剩下的一对就是答案。" }],
  knowledge: [{ name: "正方体展开图中的相对面", content: "正方体有 $6$ 个面，两两相对，共 $3$ 对。展开图里，同一行（或同一列）中间隔一个面的两个面是相对的面。" }],
  idea: "先找出“隔一个面”的两对，剩下的两个面就是一对。",
  steps: [
    { title: "找出中间隔一个面的两对", work: ["上面一行是“祝、你、考”，“祝”和“考”中间隔着“你”，所以“祝”和“考”相对", "下面一行是“试、顺、利”，“试”和“利”中间隔着“顺”，所以“试”和“利”相对"], why: "“你”的同一行里没有和它隔一个面的字，不能直接找，所以先找别的两对。" },
    { title: "剩下的两个面相对", work: ["六个面里只剩“你”和“顺”，所以“你”和“顺”相对"], why: "相对的面一共只有 $3$ 对，去掉两对，剩下的一定是第三对。" }],
  crux: 1, end: [2, "“你”和“顺”相对"],
  pitfalls: ["以为挨着的面是相对面，填成“祝”或“考”。展开图里挨着的两个面折起来还是挨着，不会相对。"],
  summary: "找相对面：同一行隔一个就是相对；找不到时，先把另外两对找出来，用排除法。" },

"15": { answer: "$-4$",
  keys: [
    { q: "当 x = 1 时，2ax² + bx 的值为 3", m: "把 $x=1$ 代入，得到 $2a+b$ 的值。", at: [[1, "$2a+b=3$"]] },
    { q: "当 x = 2 时，ax² + bx - 10", m: "把 $x=2$ 代入，再想办法凑出 $2a+b$。", at: [[2, "$a\\times2^{2}+b\\times2-10=4a+2b-10$"]] }],
  knowledge: [
    { name: "求代数式的值", content: "把字母换成给定的数，再按运算顺序计算。" },
    { name: "整体代入", content: "求不出单个字母的值时，把一个式子（例如 $2a+b$）当成一个整体，用这个式子的值代入。" }],
  idea: "$a$ 和 $b$ 各是多少求不出来，只能求出 $2a+b$，所以把要求的式子也变成含有 $2a+b$ 的样子。",
  steps: [
    { title: "代入 $x=1$", work: ["$2a\\times1^{2}+b\\times1=3$", "$2a+b=3$"], why: "题目给了 $x=1$ 时的值，代进去就能得到 $a$ 和 $b$ 的关系。" },
    { title: "代入 $x=2$", work: ["$a\\times2^{2}+b\\times2-10=4a+2b-10$"], why: "要求的是 $x=2$ 时的值，所以先代入，看看式子长什么样。" },
    { title: "凑出 $2a+b$，整体代入", work: ["$4a+2b-10=2(2a+b)-10$", "把 $2a+b=3$ 代入：$2\\times3-10=-4$"], why: "$4a+2b$ 正好是 $2a+b$ 的 $2$ 倍，提出 $2$ 就能用上第 1 步的结果。" }],
  crux: 3, end: [3, "$2\\times3-10=-4$"],
  check: "找一组符合条件的数：$a=1$，$b=1$ 时 $2a+b=3$。这时 $x=2$，$1\\times2^{2}+1\\times2-10=-4$，结果一样。",
  pitfalls: ["以为 $x=2$ 时的值就是 $3$ 减 $10$。两次的 $x$ 不同，要重新代入。"],
  summary: "单个字母求不出来时，先看要求的式子是已知式子的几倍，再整体代入。" },

"16": { answer: "$85$",
  keys: [
    { q: "三个数之间均具有相同的规律", m: "先用前三个三角形找规律，再用到最后一个三角形。", at: [[1, "$1^{2}+2^{2}=5$"], [1, "$2^{2}+3^{2}=13$"], [1, "$3^{2}+4^{2}=25$"]] },
    { q: "左边的数是 6", src: "题图中最后一个三角形", m: "右边的数总比左边的数大 $1$，所以右边的数是 $7$。", at: [[2, "$6+1=7$"]] }],
  knowledge: [{ name: "找数字规律", content: "先看同一个图形里几个数之间的关系，再用另外几个图形检验，都成立才是规律。" }],
  idea: "先找出左、右两个数的关系，再找出下面的数怎样由左、右两个数算出来。",
  steps: [
    { title: "找规律", work: ["右边的数比左边的数大 $1$", "第一个三角形：$1^{2}+2^{2}=5$", "第二个三角形：$2^{2}+3^{2}=13$", "第三个三角形：$3^{2}+4^{2}=25$", "规律：左边的数的平方，加上右边的数的平方，等于下面的数"], why: "看第三个三角形：$25$ 是 $9$ 与 $16$ 的和，$9$ 是 $3$ 的平方，$16$ 是 $4$ 的平方，由此想到把左、右两个数分别平方，再相加。" },
    { title: "用到最后一个三角形", work: ["右边的数：$6+1=7$", "$y=6^{2}+7^{2}=36+49=85$"], why: "右边的数没有写出来，要先按规律补上。" }],
  crux: 1, end: [2, "$y=6^{2}+7^{2}=36+49=85$"],
  check: "换一个规律验证：前三个三角形里，下面的数也等于左右两数乘积的 $2$ 倍加 $1$，如 $2\\times3\\times4+1=25$。最后一个是 $2\\times6\\times7+1=85$，结果一样。",
  pitfalls: ["只用第一个三角形猜规律。例如 $1+2\\times2=5$ 对第一个成立，但第二个 $2+3\\times2=8$ 不是 $13$，所以这个规律不对。"],
  summary: "图形里的数字规律，至少用三个图形检验，都成立后再用来求未知数。" },

"17": { answer: "（1）在数轴上 $-\\dfrac{9}{2}$（即 $-4.5$）、$-2$、$0$、$2.5$ 处描点并标上原数，见图解；（2）$2.5>0>-2>-\\dfrac{9}{2}$",
  keys: [
    { q: "-9/2", m: "先化成小数 $-4.5$，才容易在数轴上找到位置。", at: [[1, "$-\\dfrac{9}{2}=-4.5$"]] },
    { q: "2.5", m: "在 $2$ 和 $3$ 的正中间。", at: [[2, "$2.5$ 在 $2$ 和 $3$ 的正中间"]] },
    { q: "用“>”连接", m: "要从大到小写，也就是从数轴的右边往左边读。", at: [[3, "$2.5>0>-2>-\\dfrac{9}{2}$"]] }],
  knowledge: [
    { name: "数轴", content: "规定了原点、正方向和单位长度的直线叫数轴。正数在原点右边，负数在原点左边。" },
    { name: "用数轴比较大小", content: "数轴上右边的点表示的数，总比左边的点表示的数大。" }],
  idea: "先把分数化成小数，描出四个点，再从右往左写出来。",
  steps: [
    { title: "把分数化成小数", work: ["$-\\dfrac{9}{2}=-4.5$"], why: "数轴上只标了整数，化成小数就知道它在哪两个整数之间。" },
    { title: "第（1）问：在数轴上描点", work: ["$-\\dfrac{9}{2}$ 在 $-5$ 和 $-4$ 的正中间", "$-2$ 和 $0$ 正好在刻度上", "$2.5$ 在 $2$ 和 $3$ 的正中间", "描出实心点，在点的上方写上原来的数（图中红点）"], why: "图上要能看清每个点代表哪个数，所以标的是题目原来给的数。" },
    { title: "第（2）问：从右往左排列", work: ["$2.5>0>-2>-\\dfrac{9}{2}$（数轴上右边的数总比左边的数大）"], why: "“$>$”要求从大到小，大的数在右边，所以从右往左读。" }],
  crux: 1, end: [3, "$2.5>0>-2>-\\dfrac{9}{2}$"],
  figures: [{ svg: '<svg viewBox="0 0 400 112" xmlns="http://www.w3.org/2000/svg"><line x1="14" y1="84" x2="388" y2="84" stroke="#1f2937" stroke-width="1.6"/><path d="M380 80 L390 84 L380 88" fill="none" stroke="#1f2937" stroke-width="1.6"/><line x1="30" y1="79" x2="30" y2="84" stroke="#1f2937" stroke-width="1.6"/><text x="30" y="103" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="14" text-anchor="middle" fill="#1f2937">−5</text><line x1="64" y1="79" x2="64" y2="84" stroke="#1f2937" stroke-width="1.6"/><text x="64" y="103" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="14" text-anchor="middle" fill="#1f2937">−4</text><line x1="98" y1="79" x2="98" y2="84" stroke="#1f2937" stroke-width="1.6"/><text x="98" y="103" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="14" text-anchor="middle" fill="#1f2937">−3</text><line x1="132" y1="79" x2="132" y2="84" stroke="#1f2937" stroke-width="1.6"/><text x="132" y="103" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="14" text-anchor="middle" fill="#1f2937">−2</text><line x1="166" y1="79" x2="166" y2="84" stroke="#1f2937" stroke-width="1.6"/><text x="166" y="103" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="14" text-anchor="middle" fill="#1f2937">−1</text><line x1="200" y1="79" x2="200" y2="84" stroke="#1f2937" stroke-width="1.6"/><text x="200" y="103" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="14" text-anchor="middle" fill="#1f2937">0</text><line x1="234" y1="79" x2="234" y2="84" stroke="#1f2937" stroke-width="1.6"/><text x="234" y="103" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="14" text-anchor="middle" fill="#1f2937">1</text><line x1="268" y1="79" x2="268" y2="84" stroke="#1f2937" stroke-width="1.6"/><text x="268" y="103" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="14" text-anchor="middle" fill="#1f2937">2</text><line x1="302" y1="79" x2="302" y2="84" stroke="#1f2937" stroke-width="1.6"/><text x="302" y="103" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="14" text-anchor="middle" fill="#1f2937">3</text><line x1="336" y1="79" x2="336" y2="84" stroke="#1f2937" stroke-width="1.6"/><text x="336" y="103" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="14" text-anchor="middle" fill="#1f2937">4</text><line x1="370" y1="79" x2="370" y2="84" stroke="#1f2937" stroke-width="1.6"/><text x="370" y="103" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="14" text-anchor="middle" fill="#1f2937">5</text><circle cx="132" cy="84" r="4" fill="#e11d48"/><text x="132" y="70" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="16" text-anchor="middle" fill="#e11d48">−2</text><circle cx="200" cy="84" r="4" fill="#e11d48"/><text x="200" y="70" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="16" text-anchor="middle" fill="#e11d48">0</text><circle cx="285" cy="84" r="4" fill="#e11d48"/><text x="285" y="70" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="16" text-anchor="middle" fill="#e11d48">2.5</text><circle cx="47" cy="84" r="4" fill="#e11d48"/><text x="47" y="50" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="16" text-anchor="middle" fill="#e11d48">9</text><line x1="40" y1="55" x2="54" y2="55" stroke="#e11d48" stroke-width="1.4"/><text x="47" y="71" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="16" text-anchor="middle" fill="#e11d48">2</text><text x="33" y="60" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="16" text-anchor="middle" fill="#e11d48">−</text></svg>', caption: "第（1）问的作图", legend: [{ color: "#e11d48", style: "mark", label: "题目给出的四个数" }] }],
  pitfalls: ["把 $-\\dfrac{9}{2}$ 描在 $-4$ 和 $-3$ 之间。$-4.5$ 比 $-4$ 小，应在 $-4$ 的左边。", "把四个数从小到大写，却用“$>$”连接，符号就全反了。"],
  summary: "分数先化成小数再描点；用“$>$”连接时从右往左读，用“$<$”连接时从左往右读。" },

"18": { answer: "（1）$14$；（2）$-10$",
  keys: [
    { q: "9 - (-5)", m: "减去一个负数，等于加上它的相反数。", at: [[1, "$9-(-5)=9+5$"]] },
    { q: "(-3)²", m: "底数是 $-3$，表示两个 $-3$ 相乘。", at: [[2, "$(-3)^{2}=(-3)\\times(-3)=9$"]] },
    { q: "8 + (-3)² × (-2)", m: "有加法、乘方、乘法，按“先乘方，再乘除，最后加减”的顺序算。", at: [[2, "$8+(-3)^{2}\\times(-2)=8+9\\times(-2)$"], [3, "$8+9\\times(-2)=8+(-18)$"]] }],
  knowledge: [
    { name: "有理数的减法", content: "减去一个数，等于加上这个数的相反数：$a-b=a+(-b)$。" },
    { name: "有理数的混合运算顺序", content: "先算乘方，再算乘除，最后算加减；有括号的先算括号里面的。" }],
  idea: "第（1）问把减法变成加法。第（2）问按运算顺序，先算乘方，再算乘法，最后算加法。",
  steps: [
    { title: "第（1）问", work: ["$9-(-5)=9+5$（减去一个数，等于加上这个数的相反数）", "$9+5=14$"], why: "看到“$-(-5)$”，就想到减法变加法，$-5$ 变成 $5$。" },
    { title: "第（2）问：先算乘方", work: ["$(-3)^{2}=(-3)\\times(-3)=9$", "$8+(-3)^{2}\\times(-2)=8+9\\times(-2)$"], why: "乘方是最先要算的。" },
    { title: "再算乘法，最后算加法", work: ["$9\\times(-2)=-18$", "$8+9\\times(-2)=8+(-18)$", "$8+(-18)=-10$"], why: "乘法比加法先算，所以不能先算 $8+9$。" }],
  crux: 2, end: [3, "$8+(-18)=-10$"],
  pitfalls: ["把 $(-3)^{2}$ 算成 $-9$，第（2）问就会错得 $26$。两个负数相乘得正数 $9$。", "先算 $8+9=17$ 再乘 $-2$，错得 $-34$。乘法要在加法前面算。"],
  summary: "混合运算先看有哪些运算，按“乘方、乘除、加减”的顺序，每一步只算一种。" },

"19": { answer: "$3b^{2}-2ab$",
  keys: [
    { q: "3(b² - 2ab)", m: "括号外的 $3$ 要乘括号里的每一项。", at: [[1, "$3(b^{2}-2ab)=3b^{2}-6ab$"]] },
    { q: "- 2(a² - 2ab)", m: "括号外是 $-2$，去括号后两项的符号都要改变。", at: [[1, "$-2(a^{2}-2ab)=-2a^{2}+4ab$"]] },
    { goal: true, q: "化简", m: "去括号，再合并同类项，直到没有同类项为止。" }],
  knowledge: [
    { name: "去括号", content: "用括号外的数乘括号里的每一项。括号外的数是负数时，括号里每一项的符号都要改变。" },
    { name: "合并同类项", content: "把同类项的系数相加减，字母和字母的指数不变。" }],
  idea: "先去掉两个括号，再合并 $a^{2}$ 的项和 $ab$ 的项。",
  steps: [
    { title: "去括号", work: ["$3(b^{2}-2ab)=3b^{2}-6ab$", "$-2(a^{2}-2ab)=-2a^{2}+4ab$", "原式 $=2a^{2}+3b^{2}-6ab-2a^{2}+4ab$"], why: "括号里没有同类项，不能先算括号里面，所以先去括号。" },
    { title: "合并同类项", work: ["$2a^{2}-2a^{2}=0$", "$-6ab+4ab=-2ab$", "原式 $=3b^{2}-2ab$"], why: "$2a^{2}$ 和 $-2a^{2}$ 是同类项，$-6ab$ 和 $4ab$ 是同类项，$3b^{2}$ 没有同类项，照抄。" }],
  crux: 1, end: [2, "$=3b^{2}-2ab$"],
  check: "取 $a=1$，$b=2$。原式：$2\\times1+3\\times(4-4)-2\\times(1-4)=2+0+6=8$。化简后：$3\\times4-2\\times1\\times2=8$。两边相等。",
  pitfalls: ["$-2$ 乘 $-2ab$ 时忘了变号，写成 $-4ab$，最后错得 $3b^{2}-10ab$。负负得正，应是 $+4ab$。", "$3$ 只乘 $b^{2}$，漏乘 $-2ab$。括号里每一项都要乘。"],
  summary: "整式化简就两步：去括号，合并同类项。去括号时每一项都要乘，负数在外要变号。" },

"20": { answer: "（1）从正面看：从左到右 $3$ 列，分别有 $2$、$1$、$1$ 个小正方形；从左面看：从左到右 $2$ 列，分别有 $2$、$1$ 个小正方形，见图解；（2）$9$",
  keys: [
    { q: "从正面、左面观察", m: "只看每一列最高有几层，前后挡住的不重复画。", at: [[1, "从左到右三列，最高分别是 $2$、$1$、$1$ 层"], [2, "左边一列画 $2$ 个，右边一列画 $1$ 个"]] },
    { q: "从上面看", src: "20 题图 2 的第三个图", m: "从上面看到几个正方形，最底层就有几个位置放了小正方体。", at: [[3, "一共 $6$ 个位置"]] },
    { q: "从左面看", src: "20 题图 2 的第二个图", m: "从左到右依次是后排、中排、前排，最高分别是 $1$、$1$、$3$ 层。", at: [[4, "后排、中排最高都是 $1$ 层"]] },
    { q: "从正面看", src: "20 题图 2 的第一个图", m: "从左到右三列，最高分别是 $3$、$1$、$2$ 层。", at: [[5, "左列最高 $3$ 层"], [5, "右列最高 $2$ 层"]] }],
  knowledge: [
    { name: "从三个方向看几何体", content: "从左到右数叫列，从前到后数叫排。从正面看能知道每一列最高几层；从左面看能知道每一排最高几层；从上面看能知道最底层哪些位置有小正方体。" },
    { name: "由三个图求小正方体的个数", content: "在从上面看到的图里，给每个位置写上这个位置叠了几个小正方体，再把这些数相加。" }],
  idea: "第（1）问数每一列最高几层，照着画。第（2）问在“从上面看”的图里，给每个位置填上层数，最后相加。",
  steps: [
    { title: "第（1）问：从正面看", work: ["从左到右三列，最高分别是 $2$、$1$、$1$ 层", "所以依次画 $2$ 个、$1$ 个、$1$ 个小正方形，底边对齐"], why: "前面多出来的一个小正方体在中间一列，中间一列还是 $1$ 层高，所以不多画。" },
    { title: "第（1）问：从左面看", work: ["几何体有前、后两排，后排最高 $2$ 层，前排最高 $1$ 层", "左边一列画 $2$ 个，右边一列画 $1$ 个"], why: "站在左边看，后排在自己的左手边，前排在自己的右手边。" },
    { title: "第（2）问：看最底层有几个位置", work: ["在“从上面看”的图里，最上面一行是后排，中间一行是中排，最下面一行是前排", "后排只有右列 $1$ 个位置", "中排有左列、右列 $2$ 个位置", "前排有左、中、右 $3$ 个位置", "一共 $6$ 个位置"], why: "每个位置上至少有 $1$ 个小正方体，先把位置找全，才不会漏数。" },
    { title: "用“从左面看”填后排和中排", work: ["后排、中排最高都是 $1$ 层，所以后排的 $1$ 个位置和中排的 $2$ 个位置都填 $1$"], why: "最高只有 $1$ 层，这些位置就只能是 $1$，马上能定下来。" },
    { title: "用“从正面看”填前排", work: ["左列最高 $3$ 层，左列的中排是 $1$，所以左列的前排填 $3$", "中列最高 $1$ 层，中列只有前排，填 $1$", "右列最高 $2$ 层，右列的后排、中排都是 $1$，所以右列的前排填 $2$"], why: "每一列的最高层数一定出现在这一列的某个位置，后排和中排都不够高，就只能是前排。" },
    { title: "相加", work: ["后排 $1$，中排 $1+1=2$，前排 $3+1+2=6$", "$1+2+6=9$，所以有 $9$ 个小正方体"], why: "每个位置上的数就是那里叠了几个，加起来就是总数。" }],
  crux: 4, end: [6, "$1+2+6=9$"],
  figures: [
    { svg: '<svg viewBox="0 0 400 168" xmlns="http://www.w3.org/2000/svg"><line x1="25" y1="12" x2="25" y2="132" stroke="#9ca3af" stroke-width="1" stroke-dasharray="4 3"/><line x1="55" y1="12" x2="55" y2="132" stroke="#9ca3af" stroke-width="1" stroke-dasharray="4 3"/><line x1="85" y1="12" x2="85" y2="132" stroke="#9ca3af" stroke-width="1" stroke-dasharray="4 3"/><line x1="115" y1="12" x2="115" y2="132" stroke="#9ca3af" stroke-width="1" stroke-dasharray="4 3"/><line x1="145" y1="12" x2="145" y2="132" stroke="#9ca3af" stroke-width="1" stroke-dasharray="4 3"/><line x1="175" y1="12" x2="175" y2="132" stroke="#9ca3af" stroke-width="1" stroke-dasharray="4 3"/><line x1="25" y1="12" x2="175" y2="12" stroke="#9ca3af" stroke-width="1" stroke-dasharray="4 3"/><line x1="25" y1="42" x2="175" y2="42" stroke="#9ca3af" stroke-width="1" stroke-dasharray="4 3"/><line x1="25" y1="72" x2="175" y2="72" stroke="#9ca3af" stroke-width="1" stroke-dasharray="4 3"/><line x1="25" y1="102" x2="175" y2="102" stroke="#9ca3af" stroke-width="1" stroke-dasharray="4 3"/><line x1="25" y1="132" x2="175" y2="132" stroke="#9ca3af" stroke-width="1" stroke-dasharray="4 3"/><rect x="55" y="102" width="30" height="30" stroke="#1f2937" stroke-width="2" fill="#2563eb" fill-opacity="0.16"/><rect x="55" y="72" width="30" height="30" stroke="#1f2937" stroke-width="2" fill="#2563eb" fill-opacity="0.16"/><rect x="85" y="102" width="30" height="30" stroke="#1f2937" stroke-width="2" fill="#2563eb" fill-opacity="0.16"/><rect x="115" y="102" width="30" height="30" stroke="#1f2937" stroke-width="2" fill="#2563eb" fill-opacity="0.16"/><line x1="225" y1="12" x2="225" y2="132" stroke="#9ca3af" stroke-width="1" stroke-dasharray="4 3"/><line x1="255" y1="12" x2="255" y2="132" stroke="#9ca3af" stroke-width="1" stroke-dasharray="4 3"/><line x1="285" y1="12" x2="285" y2="132" stroke="#9ca3af" stroke-width="1" stroke-dasharray="4 3"/><line x1="315" y1="12" x2="315" y2="132" stroke="#9ca3af" stroke-width="1" stroke-dasharray="4 3"/><line x1="345" y1="12" x2="345" y2="132" stroke="#9ca3af" stroke-width="1" stroke-dasharray="4 3"/><line x1="375" y1="12" x2="375" y2="132" stroke="#9ca3af" stroke-width="1" stroke-dasharray="4 3"/><line x1="225" y1="12" x2="375" y2="12" stroke="#9ca3af" stroke-width="1" stroke-dasharray="4 3"/><line x1="225" y1="42" x2="375" y2="42" stroke="#9ca3af" stroke-width="1" stroke-dasharray="4 3"/><line x1="225" y1="72" x2="375" y2="72" stroke="#9ca3af" stroke-width="1" stroke-dasharray="4 3"/><line x1="225" y1="102" x2="375" y2="102" stroke="#9ca3af" stroke-width="1" stroke-dasharray="4 3"/><line x1="225" y1="132" x2="375" y2="132" stroke="#9ca3af" stroke-width="1" stroke-dasharray="4 3"/><rect x="255" y="102" width="30" height="30" stroke="#1f2937" stroke-width="2" fill="#2563eb" fill-opacity="0.16"/><rect x="255" y="72" width="30" height="30" stroke="#1f2937" stroke-width="2" fill="#2563eb" fill-opacity="0.16"/><rect x="285" y="102" width="30" height="30" stroke="#1f2937" stroke-width="2" fill="#2563eb" fill-opacity="0.16"/><text x="100" y="154" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="14" text-anchor="middle" fill="#1f2937">从正面看</text><text x="300" y="154" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="14" text-anchor="middle" fill="#1f2937">从左面看</text></svg>', caption: "第（1）问的作图", legend: [{ color: "#2563eb", style: "fill", label: "看到的小正方形" }] },
    { svg: '<svg viewBox="0 0 400 205" xmlns="http://www.w3.org/2000/svg"><rect x="218" y="40" width="44" height="44" stroke="#1f2937" stroke-width="1.6" fill="#e11d48" fill-opacity="0.13"/><text x="240" y="69" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="20" text-anchor="middle" fill="#e11d48" font-weight="700">1</text><rect x="130" y="84" width="44" height="44" stroke="#1f2937" stroke-width="1.6" fill="#e11d48" fill-opacity="0.13"/><text x="152" y="113" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="20" text-anchor="middle" fill="#e11d48" font-weight="700">1</text><rect x="218" y="84" width="44" height="44" stroke="#1f2937" stroke-width="1.6" fill="#e11d48" fill-opacity="0.13"/><text x="240" y="113" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="20" text-anchor="middle" fill="#e11d48" font-weight="700">1</text><rect x="130" y="128" width="44" height="44" stroke="#1f2937" stroke-width="1.6" fill="#e11d48" fill-opacity="0.13"/><text x="152" y="157" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="20" text-anchor="middle" fill="#e11d48" font-weight="700">3</text><rect x="174" y="128" width="44" height="44" stroke="#1f2937" stroke-width="1.6" fill="#e11d48" fill-opacity="0.13"/><text x="196" y="157" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="20" text-anchor="middle" fill="#e11d48" font-weight="700">1</text><rect x="218" y="128" width="44" height="44" stroke="#1f2937" stroke-width="1.6" fill="#e11d48" fill-opacity="0.13"/><text x="240" y="157" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="20" text-anchor="middle" fill="#e11d48" font-weight="700">2</text><text x="152" y="196" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="17" text-anchor="middle" fill="#2563eb" font-weight="700">3</text><text x="196" y="196" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="17" text-anchor="middle" fill="#2563eb" font-weight="700">1</text><text x="240" y="196" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="17" text-anchor="middle" fill="#2563eb" font-weight="700">2</text><text x="284" y="68" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="17" text-anchor="middle" fill="#16a34a" font-weight="700">1</text><text x="284" y="112" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="17" text-anchor="middle" fill="#16a34a" font-weight="700">1</text><text x="284" y="156" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="17" text-anchor="middle" fill="#16a34a" font-weight="700">3</text><text x="118" y="196" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="13" text-anchor="end" fill="#2563eb">每列最高几层</text><text x="284" y="26" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="13" text-anchor="middle" fill="#16a34a">每排最高几层</text><text x="304" y="67" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="13" text-anchor="start" fill="#6b7280">后排</text><text x="304" y="111" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="13" text-anchor="start" fill="#6b7280">中排</text><text x="304" y="155" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="13" text-anchor="start" fill="#6b7280">前排</text></svg>', caption: "第（2）问：在“从上面看”的图里填上每个位置叠了几个", legend: [{ color: "#e11d48", style: "fill", label: "红色数字：这个位置叠了几个小正方体" }, { color: "#2563eb", style: "mark", label: "蓝色数字：从正面看，每列最高几层" }, { color: "#16a34a", style: "mark", label: "绿色数字：从左面看，每排最高几层" }] }],
  pitfalls: ["从左面看时把左右画反，画成左 $1$ 右 $2$。记住：从左面看，后排在左边，前排在右边。", "第（2）问把三个图里的正方形个数直接相加。同一个小正方体会在几个图里重复出现，不能这样加。"],
  summary: "求小正方体的个数：在从上面看的图里填层数，先填最高只有 $1$ 层的排或列，再填其余的，最后相加。" },

"21": { answer: "（1）窗户的面积为 $\\left(4+\\dfrac{\\pi}{2}\\right)a^{2}\\ \\text{m}^{2}$，窗框的总长为 $(15+\\pi)a\\ \\text{m}$；（2）$(80+10\\pi)$ 元",
  keys: [
    { q: "上部是个半圆", m: "半圆的直径就是正方形的上边，长 $2a$，所以半径是 $a$。", at: [[1, "$\\dfrac{1}{2}\\times\\pi\\times a^{2}=\\dfrac{\\pi}{2}a^{2}$"], [3, "$\\dfrac{1}{2}\\times2\\pi a=\\pi a$"]] },
    { q: "边长相同的四个小正方形", m: "两个小正方形并排，大正方形的边长是 $2a$。", at: [[1, "$4\\times a^{2}=4a^{2}$"], [2, "$6\\times2a=12a$"]] },
    { q: "窗框（即图中实线部分）的总长", m: "图中每一条实线都要算，里面的线也要算，不只是外面一圈。", at: [[2, "横线 $3$ 条"], [2, "竖线 $3$ 条"], [3, "半圆里面有 $3$ 条半径"]] },
    { q: "a = 1/2", m: "代入第（1）问的面积公式。", at: [[4, "$\\left(4+\\dfrac{\\pi}{2}\\right)\\times\\left(\\dfrac{1}{2}\\right)^{2}$"]] },
    { q: "每平方米 80 元", m: "玻璃的花费等于面积乘 $80$。", at: [[5, "$80\\times\\left(1+\\dfrac{\\pi}{8}\\right)=80+10\\pi$"]] },
    { q: "结果保留 π", m: "不用把 $\\pi$ 换成 $3.14$。", at: [[5, "$80\\times\\left(1+\\dfrac{\\pi}{8}\\right)=80+10\\pi$"]] }],
  knowledge: [
    { name: "圆的面积和周长", content: "半径是 $r$ 的圆，面积是 $\\pi r^{2}$，周长是 $2\\pi r$。半圆的面积和弧长分别是它们的一半。" },
    { name: "求代数式的值", content: "把字母换成给定的数，再按运算顺序计算。代入分数并且要乘方时，分数要加括号。" }],
  idea: "面积等于四个小正方形加一个半圆。窗框总长把线分成三类来数：横线和竖线、半圆里的半径、弧线。",
  steps: [
    { title: "第（1）问：求窗户的面积", work: ["四个小正方形：$4\\times a^{2}=4a^{2}$", "半圆的半径是 $2a\\div2=a$，半圆的面积：$\\dfrac{1}{2}\\times\\pi\\times a^{2}=\\dfrac{\\pi}{2}a^{2}$", "窗户的面积：$4a^{2}+\\dfrac{\\pi}{2}a^{2}=\\left(4+\\dfrac{\\pi}{2}\\right)a^{2}$（$\\text{m}^{2}$）"], why: "窗户由两种会算面积的图形拼成，分开算再相加。" },
    { title: "第（1）问：数正方形部分的线", work: ["横线 $3$ 条（图解中的蓝线），竖线 $3$ 条（图解中的黑线），每条长 $2a$", "$6\\times2a=12a$"], why: "相邻小正方形共用一条边，按整条线来数，就不会重复。" },
    { title: "第（1）问：数半圆部分的线，再相加", work: ["半圆里面有 $3$ 条半径，每条长 $a$（图解中的绿线），共 $3a$", "半圆的弧长：$\\dfrac{1}{2}\\times2\\pi a=\\pi a$（图解中的红线）", "窗框的总长：$12a+3a+\\pi a=(15+\\pi)a$（$\\text{m}$）"], why: "半圆下面的直径就是正方形最上面的横线，上一步已经算过，这里不能再算。" },
    { title: "第（2）问：求玻璃的面积", work: ["把 $a=\\dfrac{1}{2}$ 代入：$\\left(4+\\dfrac{\\pi}{2}\\right)\\times\\left(\\dfrac{1}{2}\\right)^{2}$", "$=\\left(4+\\dfrac{\\pi}{2}\\right)\\times\\dfrac{1}{4}$", "$=4\\times\\dfrac{1}{4}+\\dfrac{\\pi}{2}\\times\\dfrac{1}{4}$", "$=1+\\dfrac{\\pi}{8}$（$\\text{m}^{2}$）"], why: "玻璃按平方米收费，所以用第（1）问的面积，不用窗框的长度。" },
    { title: "第（2）问：求花费", work: ["$80\\times\\left(1+\\dfrac{\\pi}{8}\\right)=80+10\\pi$（元）"], why: "单价乘面积就是总价。$80$ 要乘括号里的每一项：$80\\times1=80$，$80\\times\\dfrac{\\pi}{8}=10\\pi$。" }],
  crux: 3, end: [5, "$80\\times\\left(1+\\dfrac{\\pi}{8}\\right)=80+10\\pi$"],
  figures: [{ svg: '<svg viewBox="0 0 380 268" xmlns="http://www.w3.org/2000/svg"><line x1="118" y1="92" x2="118" y2="236" stroke="#1f2937" stroke-width="2.4"/><line x1="190" y1="92" x2="190" y2="236" stroke="#1f2937" stroke-width="2.4"/><line x1="262" y1="92" x2="262" y2="236" stroke="#1f2937" stroke-width="2.4"/><line x1="118" y1="92" x2="262" y2="92" stroke="#2563eb" stroke-width="2.4"/><line x1="118" y1="164" x2="262" y2="164" stroke="#2563eb" stroke-width="2.4"/><line x1="118" y1="236" x2="262" y2="236" stroke="#2563eb" stroke-width="2.4"/><line x1="190" y1="92" x2="240.9" y2="41.1" stroke="#16a34a" stroke-width="2.4"/><line x1="190" y1="92" x2="190" y2="20" stroke="#16a34a" stroke-width="2.4"/><line x1="190" y1="92" x2="139.1" y2="41.1" stroke="#16a34a" stroke-width="2.4"/><path d="M118 92 A72 72 0 0 1 262 92" fill="none" stroke="#e11d48" stroke-width="2.6"/><text x="278" y="133" font-family="Times New Roman, serif" font-style="italic" font-size="16" text-anchor="middle" fill="#1f2937">a</text><text x="278" y="205" font-family="Times New Roman, serif" font-style="italic" font-size="16" text-anchor="middle" fill="#1f2937">a</text><text x="154" y="256" font-family="Times New Roman, serif" font-style="italic" font-size="16" text-anchor="middle" fill="#1f2937">a</text><text x="226" y="256" font-family="Times New Roman, serif" font-style="italic" font-size="16" text-anchor="middle" fill="#1f2937">a</text><text x="200" y="50" font-family="Times New Roman, serif" font-style="italic" font-size="16" text-anchor="middle" fill="#16a34a">a</text></svg>', caption: "把窗框的线分类来数", legend: [{ color: "#2563eb", style: "solid", label: "横线 $3$ 条，每条 $2a$" }, { color: "#1f2937", style: "solid", label: "竖线 $3$ 条，每条 $2a$" }, { color: "#16a34a", style: "solid", label: "半圆里的半径 $3$ 条，每条 $a$" }, { color: "#e11d48", style: "solid", label: "半圆的弧，长 $\\pi a$" }] }],
  pitfalls: ["把半圆的直径又算一遍，总长多出 $2a$，错得 $(17+\\pi)a$。这条线就是正方形最上面的横线。", "把半圆的半径当成 $2a$。$2a$ 是直径，半径是 $a$。"],
  summary: "数图形里线的总长，先分类（横线、竖线、斜线、弧线），再逐类数，公共的线只算一次。" },

"22": { answer: "（1）停在起点基站北侧，距离起点 $29$ 米；（2）$3.42$ 度",
  keys: [
    { q: "向北为正方向、向南为负方向", m: "把七个数相加，结果是正数就在北侧，是负数就在南侧。", at: [[2, "$29>0$，所以机器人停在起点基站北侧"]] },
    { q: "测试结束时", m: "要把七个阶段的数据带着符号全部加起来。", at: [[1, "$(+28)+(-16)+(+42)+(-25)+(+18)+(-30)+(+12)$"]] },
    { q: "每移动 1 米耗电 0.02 度", m: "向北走、向南走都耗电，所以要用走过的总路程。", at: [[3, "$|+28|+|-16|+|+42|+|-25|+|+18|+|-30|+|+12|$"], [4, "$171\\times0.02=3.42$"]] }],
  knowledge: [
    { name: "正数和负数的意义", content: "正数和负数可以表示相反的方向。所有数据相加，得到最后的位置。" },
    { name: "绝对值与路程", content: "每次移动的路程是这次数据的绝对值。总路程等于各个数据的绝对值的和。" }],
  idea: "第（1）问求位置，把数据直接相加。第（2）问求总路程，把数据的绝对值相加，再乘 $0.02$。",
  steps: [
    { title: "第（1）问：把七个数据相加", work: ["$(+28)+(-16)+(+42)+(-25)+(+18)+(-30)+(+12)$", "$=28-16+42-25+18-30+12$（加上 $-16$ 就是减去 $16$，另外两个负数也这样写）", "$=(28+42+18+12)-(16+25+30)$", "$=100-71$", "$=29$"], why: "正数放一起，负数放一起，算起来简单，也不容易弄错符号。" },
    { title: "第（1）问：说明位置", work: ["$29>0$，所以机器人停在起点基站北侧，距离起点 $29$ 米"], why: "题目规定向北为正，结果的符号告诉我们方向，绝对值告诉我们距离。" },
    { title: "第（2）问：求总路程", work: ["$|+28|+|-16|+|+42|+|-25|+|+18|+|-30|+|+12|$", "$=28+16+42+25+18+30+12$", "$=171$（米）"], why: "往回走也要耗电，路程不会抵消，所以每个数都取绝对值。" },
    { title: "第（2）问：求耗电量", work: ["$171\\times0.02=3.42$（度）"], why: "每米耗电 $0.02$ 度，走了 $171$ 米，就用乘法。" }],
  crux: 3, end: [4, "$171\\times0.02=3.42$"],
  check: "用第（1）问分好的两组数验总路程：向北一共 $100$ 米，向南一共 $71$ 米，$100+71=171$，对得上。",
  pitfalls: ["第（2）问用 $29\\times0.02$，错得 $0.58$ 度。$29$ 米是最后离起点的距离，不是走过的总路程。"],
  summary: "问“最后在哪里”，直接相加；问“耗电、耗油、总路程”，先取绝对值再相加。" },

"23": { answer: "（1）$1$；（2）$-1$；（3）$0$ 或 $2$ 或 $-2$",
  keys: [
    { q: "当 a > 0 时，|a| = a", m: "正数的绝对值是它自己，所以 $a>0$ 时 $\\dfrac{a}{|a|}=1$。", at: [[1, "$|3|=3$"], [3, "$\\dfrac{a}{|a|}=\\dfrac{a}{a}=1$"]] },
    { q: "当 a < 0 时，|a| = -a", m: "负数的绝对值是它的相反数，所以 $a<0$ 时 $\\dfrac{a}{|a|}=-1$。", at: [[2, "$|-5|=5$"], [3, "$\\dfrac{a}{|a|}=\\dfrac{a}{-a}=-1$"]] },
    { q: "a、b 均不等于零", m: "$a$ 可能是正数或负数，$b$ 也可能是正数或负数，合起来有 $4$ 种情况。", at: [[4, "$a$ 有正、负两种，$b$ 有正、负两种，一共 $4$ 种情况"]] }],
  knowledge: [
    { name: "绝对值的性质", content: "正数的绝对值是它本身；负数的绝对值是它的相反数；$0$ 的绝对值是 $0$。" },
    { name: "分类讨论", content: "一个字母的正负不确定时，把每种可能都列出来，分别计算，最后合在一起写答案。" }],
  idea: "前两问直接代入。第（3）问先弄清一个字母是正、是负时各得多少，再把 $a$ 和 $b$ 的正负搭配成 $4$ 种情况。",
  steps: [
    { title: "第（1）问", work: ["$|3|=3$（正数的绝对值是它本身）", "$\\dfrac{|a|}{a}=\\dfrac{3}{3}=1$"], why: "$a$ 的值已经给出，先求 $|a|$ 再相除。" },
    { title: "第（2）问", work: ["$|-5|=5$（负数的绝对值是它的相反数）", "$\\dfrac{a}{|a|}=\\dfrac{-5}{5}=-1$"], why: "分子是 $a$ 本身，要保留负号；分母是绝对值，是正数。" },
    { title: "第（3）问：先看一个字母", work: ["当 $a>0$ 时，$\\dfrac{a}{|a|}=\\dfrac{a}{a}=1$", "当 $a<0$ 时，$\\dfrac{a}{|a|}=\\dfrac{a}{-a}=-1$", "当 $b>0$ 时，$\\dfrac{|b|}{b}=\\dfrac{b}{b}=1$", "当 $b<0$ 时，$\\dfrac{|b|}{b}=\\dfrac{-b}{b}=-1$"], why: "前两问的结果提醒我们：这样的分数只会等于 $1$ 或 $-1$，由字母的正负决定。" },
    { title: "第（3）问：分 $4$ 种情况计算", work: ["$a$ 有正、负两种，$b$ 有正、负两种，一共 $4$ 种情况", "① 当 $a>0$，$b>0$ 时，$\\dfrac{a}{|a|}-\\dfrac{|b|}{b}=1-1=0$", "② 当 $a>0$，$b<0$ 时，$\\dfrac{a}{|a|}-\\dfrac{|b|}{b}=1-(-1)=2$", "③ 当 $a<0$，$b>0$ 时，$\\dfrac{a}{|a|}-\\dfrac{|b|}{b}=-1-1=-2$", "④ 当 $a<0$，$b<0$ 时，$\\dfrac{a}{|a|}-\\dfrac{|b|}{b}=-1-(-1)=0$", "所以 $\\dfrac{a}{|a|}-\\dfrac{|b|}{b}$ 的值为 $0$ 或 $2$ 或 $-2$"], why: "题目没说 $a$、$b$ 是正还是负，每种搭配都有可能，所以都要算。" }],
  crux: 3, end: [4, "$0$ 或 $2$ 或 $-2$"],
  figures: [{ svg: '<svg viewBox="0 0 430 186" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="8" width="150" height="34" stroke="#9ca3af" stroke-width="1" fill="#2563eb" fill-opacity="0.12"/><text x="85" y="30" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937" font-weight="700">情况</text><rect x="160" y="8" width="75" height="34" stroke="#9ca3af" stroke-width="1" fill="#2563eb" fill-opacity="0.12"/><text x="197.5" y="30" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937" font-weight="700">a/|a|</text><rect x="235" y="8" width="75" height="34" stroke="#9ca3af" stroke-width="1" fill="#2563eb" fill-opacity="0.12"/><text x="272.5" y="30" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937" font-weight="700">|b|/b</text><rect x="310" y="8" width="110" height="34" stroke="#9ca3af" stroke-width="1" fill="#2563eb" fill-opacity="0.12"/><text x="365" y="30" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937" font-weight="700">相减</text><rect x="10" y="42" width="150" height="34" stroke="#9ca3af" stroke-width="1" fill="none"/><text x="85" y="64" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937"><tspan font-style="italic">a</tspan> &gt; 0，<tspan font-style="italic">b</tspan> &gt; 0</text><rect x="160" y="42" width="75" height="34" stroke="#9ca3af" stroke-width="1" fill="none"/><text x="197.5" y="64" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">1</text><rect x="235" y="42" width="75" height="34" stroke="#9ca3af" stroke-width="1" fill="none"/><text x="272.5" y="64" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">1</text><rect x="310" y="42" width="110" height="34" stroke="#9ca3af" stroke-width="1" fill="#e11d48" fill-opacity="0.1"/><text x="365" y="64" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">1−1=0</text><rect x="10" y="76" width="150" height="34" stroke="#9ca3af" stroke-width="1" fill="none"/><text x="85" y="98" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937"><tspan font-style="italic">a</tspan> &gt; 0，<tspan font-style="italic">b</tspan> &lt; 0</text><rect x="160" y="76" width="75" height="34" stroke="#9ca3af" stroke-width="1" fill="none"/><text x="197.5" y="98" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">1</text><rect x="235" y="76" width="75" height="34" stroke="#9ca3af" stroke-width="1" fill="none"/><text x="272.5" y="98" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">−1</text><rect x="310" y="76" width="110" height="34" stroke="#9ca3af" stroke-width="1" fill="#e11d48" fill-opacity="0.1"/><text x="365" y="98" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">1−(−1)=2</text><rect x="10" y="110" width="150" height="34" stroke="#9ca3af" stroke-width="1" fill="none"/><text x="85" y="132" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937"><tspan font-style="italic">a</tspan> &lt; 0，<tspan font-style="italic">b</tspan> &gt; 0</text><rect x="160" y="110" width="75" height="34" stroke="#9ca3af" stroke-width="1" fill="none"/><text x="197.5" y="132" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">−1</text><rect x="235" y="110" width="75" height="34" stroke="#9ca3af" stroke-width="1" fill="none"/><text x="272.5" y="132" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">1</text><rect x="310" y="110" width="110" height="34" stroke="#9ca3af" stroke-width="1" fill="#e11d48" fill-opacity="0.1"/><text x="365" y="132" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">−1−1=−2</text><rect x="10" y="144" width="150" height="34" stroke="#9ca3af" stroke-width="1" fill="none"/><text x="85" y="166" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937"><tspan font-style="italic">a</tspan> &lt; 0，<tspan font-style="italic">b</tspan> &lt; 0</text><rect x="160" y="144" width="75" height="34" stroke="#9ca3af" stroke-width="1" fill="none"/><text x="197.5" y="166" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">−1</text><rect x="235" y="144" width="75" height="34" stroke="#9ca3af" stroke-width="1" fill="none"/><text x="272.5" y="166" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">−1</text><rect x="310" y="144" width="110" height="34" stroke="#9ca3af" stroke-width="1" fill="#e11d48" fill-opacity="0.1"/><text x="365" y="166" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">−1−(−1)=0</text></svg>', caption: "第（3）问的四种情况，“相减”一列是 a/|a| − |b|/b 的值", legend: [{ color: "#e11d48", style: "fill", label: "每种情况的结果，有 $0$、$2$、$-2$ 三个不同的值" }] }],
  pitfalls: ["只讨论 $a$、$b$ 同号，漏掉一正一负的两种情况，就只得到 $0$。", "$1-(-1)$ 算成 $0$。减去 $-1$ 等于加 $1$，结果是 $2$。"],
  summary: "两个字母的正负都不确定时，列出“正正、正负、负正、负负”四种情况逐个算，相同的结果只写一次。" },

"24": { answer: "（1）C；（2）环；（3）① 四个角各剪去边长 $5$ cm 的正方形，裁剪线画实线，中间边长 $10$ cm 的正方形四条边画虚线，见图解；② $500\\ \\text{cm}^{3}$",
  keys: [
    { q: "无盖的正方体纸盒", m: "少了一个盖，只要 $5$ 个面，而且折起来不能重叠。", at: [[1, "$6-1=5$"]] },
    { q: "底面上的字", m: "底面没有相对的面，因为和底面相对的盖没有了。", at: [[2, "底面是“环”"]] },
    { q: "边长为 20 cm 的正方形", m: "原来的边长是 $20$ cm，剪掉两头后剩下的才是纸盒的底边。", at: [[4, "$20-5-5=10$"]] },
    { q: "四角各剪去一个边长为 5 cm 的小正方形", m: "剪去的正方形边长 $5$ cm 就是纸盒的高。", at: [[3, "沿两条边各量出 $5$ cm"], [4, "纸盒的高是 $5$ cm"]] },
    { q: "用实线表示裁剪线，虚线表示折痕", m: "剪开的地方画实线，折起来的地方画虚线，不能画反。", at: [[3, "画成实线"], [3, "画成虚线"]] }],
  knowledge: [
    { name: "正方体的展开图", content: "正方体有 $6$ 个面，无盖正方体有 $5$ 个面。展开图里有“田”字形，或者一行有 $5$ 个面，都折不成无盖正方体。" },
    { name: "长方体的体积", content: "长方体的体积 $=$ 长 $\\times$ 宽 $\\times$ 高。" }],
  idea: "前两问想象折起来的样子，先定哪个面做底面，再看其余四个面能不能围成一圈。第（3）问先求纸盒的长、宽、高，再求体积。",
  steps: [
    { title: "第（1）问：逐个判断", work: ["无盖正方体纸盒的面数：$6-1=5$", "A 有四个面拼成“田”字形，这四个面围着同一个点，而正方体的每个顶点处只有 $3$ 个面，所以折不成", "B 只有 $4$ 个面，少一个面", "D 有 $5$ 个面排成一行，折起来第 $5$ 个面和第 $1$ 个面重叠", "C 有 $5$ 个面，把图解中的 ② 当底面，折起来 ① 在左面，③ 在前面，④ 在右面，⑤ 在后面，正好围成一圈侧面，所以选 C"], why: "先看是不是正好 $5$ 个面，再看能不能折成盒子，两样都合格才行。" },
    { title: "第（2）问：找底面", work: ["“保、小、卫、士”排成一行，折起来围成一圈，是四个侧面", "只剩“环”，它连在“保”的上边，所以底面是“环”"], why: "$4$ 个面连成一行时正好围成一圈，剩下的一个面就是底面。" },
    { title: "第（3）问 ①：画裁剪线和折痕", work: ["从大正方形的每个顶点出发，沿两条边各量出 $5$ cm，在四个角各画一个边长 $5$ cm 的小正方形", "小正方形在纸里面的两条边要剪开，画成实线（图解中的红线）", "中间边长 $10$ cm 的正方形的四条边要折起来，画成虚线（图解中的蓝线）"], why: "剪掉四个角以后，四边剩下的长方形向上折，就是纸盒的四个侧面，折的地方是底面的四条边。" },
    { title: "第（3）问 ②：求体积", work: ["底面的边长：$20-5-5=10$（$\\text{cm}$）", "纸盒的高是 $5$ cm", "体积：$10\\times10\\times5=500$（$\\text{cm}^{3}$）"], why: "每条边的两头各剪去 $5$ cm，所以要减两次；折起来的部分宽 $5$ cm，所以高是 $5$ cm。" }],
  crux: 4, end: [4, "$10\\times10\\times5=500$"],
  figures: [
    { svg: '<svg viewBox="0 0 404 128" xmlns="http://www.w3.org/2000/svg"><rect x="22" y="14" width="40" height="40" stroke="#1f2937" stroke-width="1.6" fill="#2563eb" fill-opacity="0.1"/><text x="42" y="40" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="17" text-anchor="middle" fill="#1f2937">①</text><rect x="62" y="14" width="40" height="40" stroke="#1f2937" stroke-width="1.6" fill="#e11d48" fill-opacity="0.2"/><text x="82" y="40" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="17" text-anchor="middle" fill="#e11d48" font-weight="700">②</text><rect x="62" y="54" width="40" height="40" stroke="#1f2937" stroke-width="1.6" fill="#2563eb" fill-opacity="0.1"/><text x="82" y="80" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="17" text-anchor="middle" fill="#1f2937">③</text><rect x="102" y="54" width="40" height="40" stroke="#1f2937" stroke-width="1.6" fill="#2563eb" fill-opacity="0.1"/><text x="122" y="80" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="17" text-anchor="middle" fill="#1f2937">④</text><rect x="142" y="54" width="40" height="40" stroke="#1f2937" stroke-width="1.6" fill="#2563eb" fill-opacity="0.1"/><text x="162" y="80" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="17" text-anchor="middle" fill="#1f2937">⑤</text><rect x="222" y="14" width="40" height="40" stroke="#1f2937" stroke-width="1.6" fill="#e11d48" fill-opacity="0.2"/><text x="242" y="40" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="17" text-anchor="middle" fill="#e11d48" font-weight="700">环</text><rect x="222" y="54" width="40" height="40" stroke="#1f2937" stroke-width="1.6" fill="#2563eb" fill-opacity="0.1"/><text x="242" y="80" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="17" text-anchor="middle" fill="#1f2937">保</text><rect x="262" y="54" width="40" height="40" stroke="#1f2937" stroke-width="1.6" fill="#2563eb" fill-opacity="0.1"/><text x="282" y="80" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="17" text-anchor="middle" fill="#1f2937">小</text><rect x="302" y="54" width="40" height="40" stroke="#1f2937" stroke-width="1.6" fill="#2563eb" fill-opacity="0.1"/><text x="322" y="80" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="17" text-anchor="middle" fill="#1f2937">卫</text><rect x="342" y="54" width="40" height="40" stroke="#1f2937" stroke-width="1.6" fill="#2563eb" fill-opacity="0.1"/><text x="362" y="80" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="17" text-anchor="middle" fill="#1f2937">士</text><text x="102" y="118" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="14" text-anchor="middle" fill="#1f2937">第 (1) 问的 C</text><text x="302" y="118" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="14" text-anchor="middle" fill="#1f2937">第 (2) 问的图 1</text></svg>', caption: "第（1）（2）问：先定底面，再看四个侧面", legend: [{ color: "#e11d48", style: "fill", label: "底面" }, { color: "#2563eb", style: "fill", label: "折起来围成一圈的四个侧面" }] },
    { svg: '<svg viewBox="0 0 380 262" xmlns="http://www.w3.org/2000/svg"><rect x="85" y="34" width="52.5" height="52.5" stroke="none" stroke-width="0" fill="#e11d48" fill-opacity="0.12"/><rect x="242.5" y="34" width="52.5" height="52.5" stroke="none" stroke-width="0" fill="#e11d48" fill-opacity="0.12"/><rect x="85" y="191.5" width="52.5" height="52.5" stroke="none" stroke-width="0" fill="#e11d48" fill-opacity="0.12"/><rect x="242.5" y="191.5" width="52.5" height="52.5" stroke="none" stroke-width="0" fill="#e11d48" fill-opacity="0.12"/><rect x="85" y="34" width="210" height="210" stroke="#1f2937" stroke-width="1.6" fill="none"/><line x1="85" y1="86.5" x2="137.5" y2="86.5" stroke="#e11d48" stroke-width="2.2"/><line x1="137.5" y1="34" x2="137.5" y2="86.5" stroke="#e11d48" stroke-width="2.2"/><line x1="85" y1="191.5" x2="137.5" y2="191.5" stroke="#e11d48" stroke-width="2.2"/><line x1="242.5" y1="34" x2="242.5" y2="86.5" stroke="#e11d48" stroke-width="2.2"/><line x1="242.5" y1="86.5" x2="295" y2="86.5" stroke="#e11d48" stroke-width="2.2"/><line x1="137.5" y1="191.5" x2="137.5" y2="244" stroke="#e11d48" stroke-width="2.2"/><line x1="242.5" y1="191.5" x2="295" y2="191.5" stroke="#e11d48" stroke-width="2.2"/><line x1="242.5" y1="191.5" x2="242.5" y2="244" stroke="#e11d48" stroke-width="2.2"/><line x1="137.5" y1="86.5" x2="242.5" y2="86.5" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="137.5" y1="86.5" x2="137.5" y2="191.5" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="137.5" y1="191.5" x2="242.5" y2="191.5" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="242.5" y1="86.5" x2="242.5" y2="191.5" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 4"/><text x="111.2" y="24" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="14" text-anchor="middle" fill="#1f2937">5 cm</text><text x="190" y="24" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="14" text-anchor="middle" fill="#1f2937">10 cm</text><text x="268.8" y="24" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="14" text-anchor="middle" fill="#1f2937">5 cm</text><text x="303" y="65.2" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="14" text-anchor="start" fill="#1f2937">5 cm</text><text x="303" y="144" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="14" text-anchor="start" fill="#1f2937">10 cm</text><text x="303" y="222.8" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="14" text-anchor="start" fill="#1f2937">5 cm</text><text x="190" y="144" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#2563eb">底面</text><text x="111.2" y="65.2" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="13" text-anchor="middle" fill="#e11d48">剪掉</text><text x="268.8" y="65.2" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="13" text-anchor="middle" fill="#e11d48">剪掉</text><text x="111.2" y="222.8" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="13" text-anchor="middle" fill="#e11d48">剪掉</text><text x="268.8" y="222.8" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="13" text-anchor="middle" fill="#e11d48">剪掉</text></svg>', caption: "第（3）问 ① 的作图", legend: [{ color: "#e11d48", style: "solid", label: "裁剪线（实线），每段长 $5$ cm" }, { color: "#2563eb", style: "dash", label: "折痕（虚线），围成边长 $10$ cm 的正方形" }] }],
  pitfalls: ["底面边长只减一次 $5$，写成 $15$ cm。一条边的两头都剪了，要减两个 $5$。", "把裁剪线和折痕的实线、虚线画反。剪开用实线，折叠用虚线。"],
  summary: "正方形纸四角各剪去小正方形做无盖盒：底面边长 $=$ 原边长减去两个小正方形的边长，高 $=$ 小正方形的边长。" },

"25": { answer: "（1）得正，并把绝对值相加；得负，并用较大的绝对值减去较小的绝对值（绝对值相等时得 $0$）；仍得这个数；（2）① $30$，② $-8$；（3）$a+b=-200$",
  keys: [
    { q: "(-4) ※ (-6) = 10，(+9) ※ (+5) = 14", m: "第一个式子是两个负数，第二个式子是两个正数，结果都是正数，而且正好等于两个数的绝对值相加。", at: [[1, "$4+6=10$"], [1, "$9+5=14$"]] },
    { q: "(-2) ※ (+10) = -8，(-16) ※ (+7) = -9，(+23) ※ (-10) = -13", m: "每个式子里的两个数都是一正一负，结果都是负数，结果的绝对值等于较大的绝对值减去较小的绝对值。", at: [[2, "$10-2=8$，$16-7=9$，$23-10=13$"]] },
    { q: "0 ※ (-12) = -12，(+7) ※ 0 = 7", m: "和 $0$ 运算，结果还是另一个数。", at: [[3, "仍得这个数"]] },
    { q: "-1 ※ a = 100", m: "结果是正数，说明 $a$ 和 $-1$ 同号，$a$ 是负数。", at: [[5, "$1+|a|=100$"]] },
    { q: "1 ※ b = -100", m: "结果是负数，说明 $b$ 和 $1$ 异号，$b$ 是负数。", at: [[6, "$|b|-1=100$"]] }],
  knowledge: [
    { name: "归纳运算法则", content: "仿照有理数加法法则，从两方面总结：先看结果的符号，再看结果的绝对值怎样算。" },
    { name: "绝对值与原数", content: "绝对值是 $99$ 的数有两个：$99$ 和 $-99$。知道这个数是负数，就只能是 $-99$。" }],
  idea: "先从例子里总结法则，每一类都看符号和绝对值。第（3）问倒过来用法则：由结果的符号判断 $a$、$b$ 的正负，再求绝对值。",
  steps: [
    { title: "第（1）问：同号两数", work: ["$(-4)$ ※ $(-6)=10$，绝对值 $4+6=10$", "$(+9)$ ※ $(+5)=14$，绝对值 $9+5=14$", "法则：同号两数运算，得正，并把绝对值相加"], why: "题目提示从“符号”和“绝对值”两方面归纳，所以先看结果是正是负，再看数字怎样来。" },
    { title: "第（1）问：异号两数", work: ["三个例子的结果 $-8$、$-9$、$-13$ 都是负数", "绝对值：$10-2=8$，$16-7=9$，$23-10=13$", "法则：异号两数运算，得负，并用较大的绝对值减去较小的绝对值（绝对值相等时，相减得 $0$）"], why: "和加法不同，这里不管哪个数的绝对值大，结果都是负的，要和加法法则分清。" },
    { title: "第（1）问：含有 $0$", work: ["$0$ ※ $(-12)=-12$，$(+7)$ ※ $0=7$", "法则：$0$ 与任何数进行 ※ 运算，仍得这个数"], why: "两个例子里，结果都和不是 $0$ 的那个数一样。" },
    { title: "第（2）问：用法则计算", work: ["① $-8$ 和 $-22$ 同号，得正，绝对值相加：$(-8)$ ※ $(-22)=8+22=30$", "② 先算中括号里的：$0$ ※ $(-1)=-1$", "$+9$ 和 $-1$ 异号，得负，绝对值相减：$(+9)$ ※ $(-1)=-(9-1)=-8$"], why: "每次先判断是同号、异号还是含 $0$，再选对应的法则。" },
    { title: "第（3）问：求 $a$", work: ["$-1$ ※ $a=100$，结果是正数，所以 $a$ 与 $-1$ 同号，$a$ 是负数（同号得正）", "$1+|a|=100$（同号，把绝对值相加）", "$|a|=99$", "$a$ 是负数，所以 $a=-99$"], why: "异号得负或得 $0$，$-1$ 与 $0$ 运算得 $-1$，都不会得 $100$，只剩同号。" },
    { title: "第（3）问：求 $b$，再求和", work: ["$1$ ※ $b=-100$，结果是负数，所以 $b$ 与 $1$ 异号，$b$ 是负数（异号得负）", "$|b|-1=100$（异号，用较大的绝对值减去较小的绝对值）", "$|b|=101$", "$b$ 是负数，所以 $b=-101$", "$a+b=-99+(-101)=-200$"], why: "同号得正，$1$ 与 $0$ 运算得 $1$，都不会得 $-100$，只剩异号。$1$ 和 $b$ 的绝对值相差 $100$，而 $1$ 的绝对值只有 $1$，所以较大的是 $|b|$。最后的 $a+b$ 是普通加法。" }],
  crux: 5, end: [6, "$a+b=-99+(-101)=-200$"],
  check: "代回去验：$-1$ 与 $-99$ 同号，得 $1+99=100$；$1$ 与 $-101$ 异号，得 $-(101-1)=-100$。都和题目一样。",
  pitfalls: ["把 ※ 当成加法，算成 $(-8)$ ※ $(-22)=-30$。※ 运算同号得正。", "求出 $|a|=99$ 后写成 $a=99$。$99$ 与 $-1$ 异号，结果会是负数，不符合题目。"],
  summary: "新运算先归纳“符号”和“绝对值”两条规则；倒着求未知数时，先由结果的符号定正负，再由绝对值列式。" },

"26": { answer: "（1）$253$，$5$；（2）$x+24$，$x+27$，$x+3$；是定值，定值为 $-6$；（3）① $w=(-1)^{n}[8(m-1)+n]$；② 不是定值，方框左上角在奇数列和在偶数列时结果不同，而且结果随方框位置改变",
  keys: [
    { q: "如图 1 所示进行排列", m: "从图上数出每行有 $8$ 个数，下面一行的数比正上方的数大 $8$。", at: [[1, "$2021=8\\times252+5$"], [2, "$B=x+8\\times3=x+24$"]] },
    { q: "框住 16 个数", m: "方框是 $4$ 行 $4$ 列，从第一行到第四行要向下走 $3$ 行，从第一列到第四列要向右走 $3$ 列。", at: [[2, "$B=x+8\\times3=x+24$"], [2, "$D=x+3$"]] },
    { q: "是否为定值", m: "定值就是方框移到哪里，结果都是同一个数。化简后没有字母，就是定值。", at: [[3, "$=-6$"], [6, "不是定值"]] },
    { q: "奇数取其相反数，偶数不变", m: "奇数前面加负号，偶数照写，所以先要判断一个数是奇数还是偶数。", at: [[4, "$n$ 是奇数时，$8(m-1)+n$ 是奇数，要变成相反数"], [5, "$A=-x$"]] }],
  knowledge: [
    { name: "数表中的规律", content: "每行有 $8$ 个数时，第 $m$ 行第 $n$ 列的数是 $8(m-1)+n$：前面有 $(m-1)$ 整行，共 $8(m-1)$ 个数，再数 $n$ 个。" },
    { name: "用 $(-1)^{n}$ 表示符号", content: "$n$ 是奇数时 $(-1)^{n}=-1$，$n$ 是偶数时 $(-1)^{n}=1$。" },
    { name: "整式的加减", content: "减去一个多项式时要加括号；去括号时，括号里每一项的符号都要改变。" }],
  idea: "先弄清每行 $8$ 个数。前两问把 $B$、$C$、$D$ 都用 $x$ 表示再化简。第（3）问先看出奇数都在奇数列，再按左上角在奇数列还是偶数列分两种情况。",
  steps: [
    { title: "第（1）问：求 $2021$ 的位置", work: ["每行 $8$ 个数，用 $2021$ 除以 $8$，商是 $252$，余数是 $5$，即 $2021=8\\times252+5$", "前 $252$ 行排满，还多 $5$ 个数", "这 $5$ 个数排在下一行，$252+1=253$，所以 $2021$ 在第 $253$ 行第 $5$ 列"], why: "每 $8$ 个数换一行，所以用除法：商是排满的行数，余数是下一行的第几个。" },
    { title: "第（2）问：用 $x$ 表示 $B$、$C$、$D$", work: ["$B$ 在 $A$ 的下面 $3$ 行，每向下一行加 $8$：$B=x+8\\times3=x+24$", "$D$ 在 $A$ 的右边 $3$ 列，每向右一列加 $1$：$D=x+3$", "$C$ 在 $B$ 的右边 $3$ 列：$C=x+24+3=x+27$"], why: "$A$ 是起点，看另外三个角要从 $A$ 向下、向右走几格。" },
    { title: "第（2）问：化简 $A+B-C-D$", work: ["$A+B-C-D=x+(x+24)-(x+27)-(x+3)$", "$=x+x+24-x-27-x-3$", "$=(x+x-x-x)+(24-27-3)$", "$=-6$", "结果里没有 $x$，所以 $A+B-C-D$ 是定值，定值为 $-6$"], why: "是不是定值，就看化简后还有没有字母 $x$。" },
    { title: "第（3）问 ①：写出 $w$", work: ["取相反数以前，第 $m$ 行第 $n$ 列的数是 $8(m-1)+n$", "$8(m-1)$ 是偶数，所以 $8(m-1)+n$ 是奇数还是偶数，由 $n$ 决定", "$n$ 是奇数时，$8(m-1)+n$ 是奇数，要变成相反数：$w=-[8(m-1)+n]$", "$n$ 是偶数时，$8(m-1)+n$ 是偶数，不变：$w=8(m-1)+n$", "合成一个式子：$w=(-1)^{n}[8(m-1)+n]$"], why: "$n$ 是奇数时要乘 $-1$，$n$ 是偶数时要乘 $1$，正好可以用 $(-1)^{n}$ 表示。" },
    { title: "第（3）问 ②：左上角在奇数列", work: ["设取相反数以前，方框左上角的数是 $x$，另外三个角是 $x+24$、$x+27$、$x+3$", "$x$ 在奇数列，$x$ 是奇数，$x+24$ 也是奇数（奇数加偶数得奇数），都要变号：$A=-x$，$B=-(x+24)$", "$x+27$ 和 $x+3$ 是偶数（奇数加奇数得偶数），不变：$C=x+27$，$D=x+3$", "$A+B-C-D=-x-(x+24)-(x+27)-(x+3)$", "$=-x-x-24-x-27-x-3$", "$=-4x-54$"], why: "奇数要变号，偶数不变，所以要先知道四个角上的数是奇数还是偶数。" },
    { title: "第（3）问 ②：左上角在偶数列，再下结论", work: ["$x$ 在偶数列，$x$ 是偶数，$x+24$ 也是偶数（偶数加偶数得偶数），不变：$A=x$，$B=x+24$", "$x+27$ 和 $x+3$ 是奇数（偶数加奇数得奇数），都要变号：$C=-(x+27)$，$D=-(x+3)$", "$A+B-C-D=x+(x+24)-[-(x+27)]-[-(x+3)]$", "$=x+(x+24)+(x+27)+(x+3)$（减去一个数，等于加上这个数的相反数）", "$=4x+54$", "两种情况的结果里都有 $x$，$x$ 改变，结果也改变", "例如 $x=1$ 时结果是 $-4\\times1-54=-58$，$x=2$ 时结果是 $4\\times2+54=62$", "所以 $A+B-C-D$ 不是定值"], why: "化简后还有字母，说明结果跟方框的位置有关；再举两个不同的结果，理由就更清楚。" }],
  crux: 4, end: [6, "不是定值"],
  figures: [{ svg: '<svg viewBox="0 0 410 370" xmlns="http://www.w3.org/2000/svg"><text x="20" y="14" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="14" text-anchor="start" fill="#2563eb" font-weight="700">方框左上角在第 1 列（奇数列）</text><rect x="22" y="45" width="178" height="111" stroke="#2563eb" stroke-width="2.2" fill="none"/><rect x="24" y="48" width="36" height="22" stroke="none" stroke-width="0" fill="#2563eb" fill-opacity="0.18"/><text x="42" y="64" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">−1</text><text x="88" y="64" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">2</text><text x="134" y="64" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">−3</text><rect x="162" y="48" width="36" height="22" stroke="none" stroke-width="0" fill="#2563eb" fill-opacity="0.18"/><text x="180" y="64" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">4</text><text x="226" y="64" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">−5</text><text x="272" y="64" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">6</text><text x="318" y="64" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">−7</text><text x="364" y="64" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">8</text><text x="42" y="92" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">−9</text><text x="88" y="92" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">10</text><text x="134" y="92" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">−11</text><text x="180" y="92" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">12</text><text x="226" y="92" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">−13</text><text x="272" y="92" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">14</text><text x="318" y="92" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">−15</text><text x="364" y="92" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">16</text><text x="42" y="120" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">−17</text><text x="88" y="120" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">18</text><text x="134" y="120" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">−19</text><text x="180" y="120" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">20</text><text x="226" y="120" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">−21</text><text x="272" y="120" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">22</text><text x="318" y="120" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">−23</text><text x="364" y="120" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">24</text><rect x="24" y="132" width="36" height="22" stroke="none" stroke-width="0" fill="#2563eb" fill-opacity="0.18"/><text x="42" y="148" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">−25</text><text x="88" y="148" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">26</text><text x="134" y="148" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">−27</text><rect x="162" y="132" width="36" height="22" stroke="none" stroke-width="0" fill="#2563eb" fill-opacity="0.18"/><text x="180" y="148" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">28</text><text x="226" y="148" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">−29</text><text x="272" y="148" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">30</text><text x="318" y="148" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">−31</text><text x="364" y="148" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">32</text><text x="42" y="40" font-family="Times New Roman, serif" font-style="italic" font-size="16" text-anchor="middle" fill="#2563eb">A</text><text x="42" y="173" font-family="Times New Roman, serif" font-style="italic" font-size="16" text-anchor="middle" fill="#2563eb">B</text><text x="180" y="173" font-family="Times New Roman, serif" font-style="italic" font-size="16" text-anchor="middle" fill="#2563eb">C</text><text x="180" y="40" font-family="Times New Roman, serif" font-style="italic" font-size="16" text-anchor="middle" fill="#2563eb">D</text><text x="20" y="198" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="14" text-anchor="start" fill="#16a34a" font-weight="700">方框左上角在第 2 列（偶数列）</text><rect x="68" y="229" width="178" height="111" stroke="#16a34a" stroke-width="2.2" fill="none"/><text x="42" y="248" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">−1</text><rect x="70" y="232" width="36" height="22" stroke="none" stroke-width="0" fill="#16a34a" fill-opacity="0.18"/><text x="88" y="248" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">2</text><text x="134" y="248" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">−3</text><text x="180" y="248" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">4</text><rect x="208" y="232" width="36" height="22" stroke="none" stroke-width="0" fill="#16a34a" fill-opacity="0.18"/><text x="226" y="248" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">−5</text><text x="272" y="248" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">6</text><text x="318" y="248" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">−7</text><text x="364" y="248" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">8</text><text x="42" y="276" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">−9</text><text x="88" y="276" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">10</text><text x="134" y="276" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">−11</text><text x="180" y="276" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">12</text><text x="226" y="276" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">−13</text><text x="272" y="276" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">14</text><text x="318" y="276" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">−15</text><text x="364" y="276" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">16</text><text x="42" y="304" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">−17</text><text x="88" y="304" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">18</text><text x="134" y="304" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">−19</text><text x="180" y="304" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">20</text><text x="226" y="304" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">−21</text><text x="272" y="304" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">22</text><text x="318" y="304" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">−23</text><text x="364" y="304" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">24</text><text x="42" y="332" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">−25</text><rect x="70" y="316" width="36" height="22" stroke="none" stroke-width="0" fill="#16a34a" fill-opacity="0.18"/><text x="88" y="332" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">26</text><text x="134" y="332" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">−27</text><text x="180" y="332" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">28</text><rect x="208" y="316" width="36" height="22" stroke="none" stroke-width="0" fill="#16a34a" fill-opacity="0.18"/><text x="226" y="332" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">−29</text><text x="272" y="332" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">30</text><text x="318" y="332" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#e11d48">−31</text><text x="364" y="332" font-family="Times New Roman, Noto Sans CJK SC, Microsoft YaHei, sans-serif" font-size="15" text-anchor="middle" fill="#1f2937">32</text><text x="88" y="224" font-family="Times New Roman, serif" font-style="italic" font-size="16" text-anchor="middle" fill="#16a34a">A</text><text x="88" y="357" font-family="Times New Roman, serif" font-style="italic" font-size="16" text-anchor="middle" fill="#16a34a">B</text><text x="226" y="357" font-family="Times New Roman, serif" font-style="italic" font-size="16" text-anchor="middle" fill="#16a34a">C</text><text x="226" y="224" font-family="Times New Roman, serif" font-style="italic" font-size="16" text-anchor="middle" fill="#16a34a">D</text></svg>', caption: "第（3）问：奇数取相反数以后的前 $4$ 行，方框放在两个不同的位置", legend: [{ color: "#e11d48", style: "mark", label: "红色数字：奇数变成了相反数，都在奇数列" }, { color: "#2563eb", style: "solid", label: "左上角在第 $1$ 列：$A+B-C-D=-1-25-28-4=-58$" }, { color: "#16a34a", style: "solid", label: "左上角在第 $2$ 列：$A+B-C-D=2+26+29+5=62$" }] }],
  check: "用图 1 里的数验第（2）问：方框左上角放在 $1$ 时，$A=1$，$B=25$，$C=28$，$D=4$，$1+25-28-4=-6$，对得上。",
  pitfalls: ["把 $2021$ 写成在第 $252$ 行。$252$ 行已经排满，多出来的 $5$ 个数在下一行。", "$-(x+27)$ 去括号写成 $-x+27$，漏了变号，定值就算错。", "第（3）问 ② 直接用第（2）问的 $-6$。奇数变号以后，四个角上的数变了，要重新算。"],
  summary: "数表中的方框题：设左上角的数为 $x$，用“向下加 $8$、向右加 $1$”表示其他数，化简后没有 $x$ 就是定值。" }
} };
