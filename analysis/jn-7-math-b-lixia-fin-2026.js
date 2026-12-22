/* 2026年济南市历下区七年级（下）期末数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-7-math-b-lixia-fin-2026"] = { q: {
"1": { answer: "A",
  knowledge: [{ name: "平方根", content: "如果 $x^2=a$，那么 $x$ 叫做 $a$ 的平方根。一个正数有两个平方根，一正一负，互为相反数。题目问“平方根”，正的和负的都要写。" }],
  keys: [
    { q: "平方根", m: "问的是平方等于 $16$ 的所有数，正数、负数都要找。", at: [[1, "$\\therefore16$ 的平方根是 $\\pm4$"]] }],
  idea: "找出哪些数的平方等于 $16$，正数和负数各找一个。",
  steps: [{ title: "找平方等于 16 的数", work: ["$\\because4^2=16$，$(-4)^2=16$", "$\\therefore16$ 的平方根是 $\\pm4$（平方根的定义）"], why: "求平方根和求平方正好相反，所以先想“哪些数的平方是 $16$”。" }],
  end: [1, "$\\pm4$"],
  options: [
    { key: "A", correct: true, reason: "$4$ 和 $-4$ 的平方都是 $16$，两个都写全了。" },
    { key: "B", correct: false, reason: "把“开平方”当成了“除以 $2$”。$8^2=64$，不是 $16$。" },
    { key: "C", correct: false, reason: "只写了正的一个。$4$ 是 $16$ 的算术平方根，平方根还有 $-4$。" },
    { key: "D", correct: false, reason: "先除以 $2$ 得 $8$，再添正负号。$(\\pm8)^2=64$，不是 $16$。" }],
  pitfalls: ["把“平方根”看成“算术平方根”，漏掉 $-4$，错选 C。"],
  summary: "正数的平方根有两个，写的时候带“$\\pm$”；算术平方根只有正的那一个。" },

"2": { answer: "A",
  knowledge: [{ name: "轴对称图形", content: "一个图形沿一条直线对折，直线两旁的部分能完全重合，这个图形就是轴对称图形，这条直线叫做对称轴。" }],
  keys: [
    { q: "轴对称图形", m: "找一条直线，想象沿它对折，看两边能不能完全重合。", at: [[1, "左右两条龙能完全重合"]] }],
  idea: "对每个图试一试：能不能找到一条直线，对折后两边完全重合。",
  steps: [{ title: "逐个想象对折", work: ["图 A：沿正中间的竖直直线对折，左右两条龙能完全重合。", "图 B、图 C、图 D：找不到这样的直线。", "$\\therefore$ 是轴对称图形的是图 A（轴对称图形的定义）"], why: "图 A 是左右各一条相同的龙，头对着头，这提醒我们先试竖直的直线。" }],
  options: [
    { key: "A", correct: true, reason: "对称轴是正中间的竖直直线。" },
    { key: "B", correct: false, reason: "“C”形的一头是龙头，另一头是平的切口，上下对折不能重合。" },
    { key: "C", correct: false, reason: "外圈是圆形，但里面的花纹都朝同一个方向旋转，对折后花纹方向相反，不能重合。" },
    { key: "D", correct: false, reason: "左边宽、右边窄，右下方还缺一块，左右对折、上下对折都不能重合。" }],
  pitfalls: ["只看图 C 的外圈是圆就选 C，没有看里面旋转的花纹。花纹也是图形的一部分，对折时也要重合。"],
  summary: "判断轴对称图形就找对称轴：对折后外形和里面的花纹都要重合。" },

"3": { answer: "B",
  knowledge: [{ name: "等可能事件的概率", content: "一共有 $n$ 种可能的结果，每种可能性相同，事件 $A$ 包含其中 $m$ 种，那么 $P(A)=\\dfrac{m}{n}$。" }],
  keys: [
    { q: "有四张卡片", m: "一共有 $4$ 种可能的结果，概率的分母是 $4$。", at: [[1, "一共有 $4$ 张卡片"]] },
    { q: "“小暑”、“大暑”", m: "四个词里只有这两个含“暑”字，概率的分子是 $2$。", at: [[1, "含有“暑”字的是“小暑”“大暑”，共 $2$ 张"]] },
    { goal: true, q: "含有“暑”字的概率", m: "用含“暑”字的张数除以总张数。" }],
  idea: "先数一共有几张，再数含“暑”字的有几张，最后相除。",
  steps: [{ title: "数张数，算概率", work: ["一共有 $4$ 张卡片，抽到每一张的可能性相同。", "含有“暑”字的是“小暑”“大暑”，共 $2$ 张。", "$\\therefore P=\\dfrac{2}{4}=\\dfrac{1}{2}$（等可能事件的概率公式）"], why: "卡片除了字以外完全相同，又是任意抽取，所以每张被抽到的可能性一样，可以直接数张数。" }],
  end: [1, "$\\therefore P=\\dfrac{2}{4}=\\dfrac{1}{2}$"],
  options: [
    { key: "A", correct: false, reason: "只数了一张含“暑”字的卡片，漏了“小暑”或“大暑”。" },
    { key: "B", correct: true, reason: "$4$ 张里有 $2$ 张含“暑”字。" },
    { key: "C", correct: false, reason: "这要有 $3$ 张含“暑”字才行，“夏至”里没有“暑”字。" },
    { key: "D", correct: false, reason: "概率是 $1$ 表示一定抽到，但也可能抽到“芒种”或“夏至”。" }],
  pitfalls: ["看到“夏至”是夏天的节气，就把“夏至”也算进去，得到 $\\dfrac{3}{4}$。题目要的是卡片上有“暑”这个字。"],
  summary: "概率等于符合要求的结果数除以全部结果数，前提是每种结果的可能性相同。" },

"4": { answer: "C",
  knowledge: [{ name: "平行线的性质", content: "两条平行直线被第三条直线所截，同位角相等。已知两条直线平行、要求角的度数时用。" }],
  keys: [
    { q: "AB ∥ CD", m: "有平行线，就能得到相等的同位角。", at: [[1, "$\\because AB\\parallel CD$"]] },
    { q: "∠1 = 74°", m: "$\\angle2$ 和 $\\angle1$ 相等，$\\angle1$ 的度数就是 $\\angle2$ 的度数。", at: [[1, "$\\therefore\\angle2=\\angle1=74^\\circ$"]] },
    { goal: true, q: "∠2 的度数", m: "看 $\\angle2$ 和 $\\angle1$ 的位置关系。" }],
  idea: "把吸管看成截线，先认出 $\\angle1$ 和 $\\angle2$ 是哪一种角，再用平行线的性质。",
  steps: [{ title: "用同位角相等", work: ["$\\angle1$ 和 $\\angle2$ 都在吸管的右侧，分别在直线 $AB$、$CD$ 的上方，是同位角。", "$\\because AB\\parallel CD$", "$\\therefore\\angle2=\\angle1=74^\\circ$（两直线平行，同位角相等）"], why: "题目给了平行线和一个角，要求另一个角，就想平行线的性质。" }],
  end: [1, "$\\therefore\\angle2=\\angle1=74^\\circ$"],
  options: [
    { key: "A", correct: false, reason: "$\\angle2$ 与 $\\angle1$ 相等，$\\angle1$ 不是 $60^\\circ$，所以 $\\angle2$ 也不是 $60^\\circ$。" },
    { key: "B", correct: false, reason: "比 $\\angle1$ 小了 $4^\\circ$。同位角在两直线平行时一样大，不会变小。" },
    { key: "C", correct: true, reason: "同位角相等，度数不变。" },
    { key: "D", correct: false, reason: "比 $\\angle1$ 大了 $1^\\circ$。看图估计容易差一点，要用平行线的性质来定。" }],
  pitfalls: ["以为 $\\angle1$ 和 $\\angle2$ 是同旁内角，用 $180^\\circ-74^\\circ=106^\\circ$，结果找不到选项。先看清两个角都在各自直线的上方。"],
  summary: "有平行线求角：先认出是同位角、内错角还是同旁内角，再决定是相等还是相加得 $180^\\circ$。" },

"5": { answer: "B",
  knowledge: [
    { name: "等角的补角相等", content: "两个角相等，它们各自的补角也相等。" },
    { name: "三角形全等的判定 SAS", content: "两边和它们的夹角分别相等的两个三角形全等。注意角要夹在两条边中间。" }],
  keys: [
    { q: "点 A，D，E 在同一直线上", m: "$\\angle ADC$ 与 $\\angle CDE$ 合成平角，$\\angle ADB$ 与 $\\angle BDE$ 也合成平角。", at: [[1, "$\\because$ 点 $A$，$D$，$E$ 在同一直线上"]] },
    { q: "∠CDE = ∠BDE", m: "这两个角的补角 $\\angle ADC$ 和 $\\angle ADB$ 也相等，多得到一组等角。", at: [[1, "$\\because\\angle CDE=\\angle BDE$"]] },
    { goal: true, q: "添加的条件可以是", m: "先看已经有哪些相等，再找还缺什么。" }],
  idea: "先写出已经有的一组等角和一条公共边，再看添上哪个条件就能凑成全等的判定。",
  steps: [
    { title: "由已知得到一组等角", work: ["$\\because$ 点 $A$，$D$，$E$ 在同一直线上", "$\\therefore\\angle ADC+\\angle CDE=180^\\circ$，$\\angle ADB+\\angle BDE=180^\\circ$（平角的定义）", "$\\because\\angle CDE=\\angle BDE$", "$\\therefore\\angle ADC=\\angle ADB$（等角的补角相等）"], why: "$\\angle CDE$ 和 $\\angle BDE$ 不在要证的两个三角形里，要先换成三角形里面的角。" },
    { title: "看还缺什么条件", work: ["$AD=AD$（公共边）", "$\\angle ADB$ 的两条边是 $AD$ 和 $BD$，$\\angle ADC$ 的两条边是 $AD$ 和 $CD$。", "添加 $BD=CD$ 后，在 $\\triangle ABD$ 和 $\\triangle ACD$ 中：", "$AD=AD$，$\\angle ADB=\\angle ADC$，$BD=CD$", "$\\therefore\\triangle ABD\\cong\\triangle ACD$（SAS）"], why: "已经有一条边和一个角相等，再添上这个角的另一条边，就是“边角边”。" }],
  crux: 1, end: [2, "$\\therefore\\triangle ABD\\cong\\triangle ACD$"],
  options: [
    { key: "A", correct: false, reason: "$\\angle ADB=\\angle ADC$ 由已知就能推出来，添上它没有增加新条件，仍然只有一边一角。" },
    { key: "B", correct: true, reason: "添上 $BD=CD$，正好凑成 SAS。" },
    { key: "C", correct: false, reason: "$AD$ 是公共边，$AD=AD$ 本来就成立，添上它没有增加新条件。" },
    { key: "D", correct: false, reason: "这个条件只说 $\\angle C$ 与 $\\angle B$ 的和等于 $\\angle BAC$，推不出 $\\angle B=\\angle C$，也没有给出相等的边，凑不成全等的判定。" }],
  pitfalls: ["看到 A、C 的式子是对的就选。题目问的是“添上以后能证全等”，本来就成立的式子添了等于没添。"],
  summary: "添条件证全等：先数已经有几组边、几组角相等（别漏公共边），再对照 SSS、SAS、ASA、AAS 找缺的那一个。" },

"6": { answer: "D",
  knowledge: [
    { name: "平方根与立方根的性质", content: "$\\sqrt{a^2}=|a|$，算出来不会是负数；$\\sqrt[3]{a^3}=a$，$a$ 是负数时结果也是负数。" },
    { name: "二次根式的平方", content: "$(\\sqrt{a})^2=a$（$a\\ge0$）。" }],
  keys: [
    { q: "√((-2)²)", src: "选项 D", m: "先算根号里的平方，得到正数 $4$，再开平方。", at: [[1, "$\\sqrt{(-2)^2}=\\sqrt{4}=2$"]] },
    { q: "∛((-2)³)", src: "选项 C", m: "负数的立方是负数，负数的立方根还是负数。", at: [[1, "$\\sqrt[3]{(-2)^3}=\\sqrt[3]{-8}=-2$"]] },
    { goal: true, q: "正确的是", m: "把四个式子都算一遍，找对的那一个。" }],
  idea: "先算根号里面，再开方，逐个对照等号右边。",
  steps: [{ title: "逐个计算", work: ["A：$\\sqrt{2}$ 与 $1$ 不能合并，$\\sqrt{2}+1$ 就是最后结果。", "B：$(-\\sqrt{2})^2=(-\\sqrt{2})\\times(-\\sqrt{2})=2$", "C：$\\sqrt[3]{(-2)^3}=\\sqrt[3]{-8}=-2$", "D：$\\sqrt{(-2)^2}=\\sqrt{4}=2$"], why: "这类题没有捷径，每个式子都很短，算出来再比最可靠。" }],
  options: [
    { key: "A", correct: false, reason: "把根号外的 $1$ 直接加到根号里面了。$\\sqrt{2}\\approx1.41$，加 $1$ 约是 $2.41$，而 $\\sqrt{3}\\approx1.73$。" },
    { key: "B", correct: false, reason: "多平方了一次。$\\sqrt{2}$ 的平方是 $2$，不是 $4$。" },
    { key: "C", correct: false, reason: "丢了负号，把立方根当成平方根来算。" },
    { key: "D", correct: true, reason: "根号里是 $4$，$4$ 的算术平方根是 $2$。" }],
  pitfalls: ["以为 $\\sqrt{(-2)^2}=-2$，把平方和根号直接“抵消”。算术平方根不能是负数。"],
  summary: "$\\sqrt{a^2}$ 的结果不会是负数，$\\sqrt[3]{a^3}$ 的结果和 $a$ 同号；化简后根号里的数仍不同的根式、根式与整数，都不能合并成一项。" },

"7": { answer: "A",
  knowledge: [{ name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。知道斜边和一条直角边，另一条直角边的平方 $=$ 斜边的平方 $-$ 已知直角边的平方。" }],
  keys: [
    { q: "点 A 表示的实数是 -√5", m: "点 $A$ 到原点的距离是 $\\sqrt{5}$，也就是半径 $OA=\\sqrt{5}$。", at: [[1, "$\\therefore OA=\\sqrt{5}$"]] },
    { q: "OA 为半径画弧，点 B 为弧上一点", m: "$OB$ 也是半径，所以 $OB=OA$。", at: [[1, "$\\therefore OB=OA=\\sqrt{5}$"]] },
    { q: "向数轴做垂线，垂足为点 C", m: "$\\angle OCB=90^\\circ$，$\\triangle OBC$ 是直角三角形，可以用勾股定理。", at: [[2, "$\\angle OCB=90^\\circ$"]] },
    { q: "点 C 表示的实数是 2", m: "点 $C$ 到原点的距离是 $2$，也就是直角边 $OC=2$。", at: [[2, "$OC=2$"]] },
    { goal: true, q: "BC 的长", m: "$BC$ 是直角三角形 $OBC$ 的一条直角边。" }],
  idea: "先由半径相等得到 $OB$ 的长，再在直角三角形 $OBC$ 里用勾股定理求 $BC$。",
  steps: [
    { title: "求 OB 的长", work: ["$\\because$ 点 $A$ 表示的实数是 $-\\sqrt{5}$", "$\\therefore OA=\\sqrt{5}$（点到原点的距离是这个数的绝对值）", "$\\because$ 点 $A$，$B$ 在以 $O$ 为圆心的同一条弧上", "$\\therefore OB=OA=\\sqrt{5}$（同圆的半径相等）"], why: "要在直角三角形 $OBC$ 里算 $BC$，还缺斜边 $OB$，而 $OB$ 正好是半径。" },
    { title: "用勾股定理求 BC", work: ["在 $\\mathrm{Rt}\\triangle OBC$ 中，$\\angle OCB=90^\\circ$，$OC=2$，$OB=\\sqrt{5}$", "$BC^2=OB^2-OC^2=(\\sqrt{5})^2-2^2=5-4=1$（勾股定理）", "$\\therefore BC=1$"], why: "有垂线就有直角，知道斜边和一条直角边，就能求另一条直角边。" }],
  crux: 1, end: [2, "$\\therefore BC=1$"],
  options: [
    { key: "A", correct: true, reason: "由勾股定理得到 $BC^2=1$，$BC$ 是长度，取正数 $1$。" },
    { key: "B", correct: false, reason: "如果 $BC=\\sqrt{2}$，那么 $OB^2=2^2+(\\sqrt{2})^2=6$，和 $OB^2=5$ 不符。" },
    { key: "C", correct: false, reason: "忘了把 $OC=2$ 平方，用 $5-2=3$，得到 $\\sqrt{3}$。" },
    { key: "D", correct: false, reason: "$2$ 是 $OC$ 的长，不是 $BC$ 的长。" }],
  pitfalls: ["把 $OB$ 当成直角边，算成 $BC^2=5+4=9$。$OB$ 对着直角 $\\angle OCB$，是斜边，要用减法。"],
  summary: "数轴上画弧的题：半径相等把长度“搬”过去，垂线给出直角三角形，再用勾股定理。" },

"8": { answer: "C",
  knowledge: [
    { name: "两点之间，线段最短", content: "把立体图形的相邻两个面展开成一个平面，表面上的最短路程就是展开图里两点之间的线段。" },
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。" }],
  keys: [
    { q: "长为 8 m，宽为 4 m，高为 4 m", m: "展开图里的水平距离和竖直距离都用这三个数算。", at: [[2, "水平方向走长 $8$ m"], [3, "$8+4=12$（m）"]] },
    { q: "点 B 是一条棱的中点", m: "这条棱是前面和左面相交的竖棱，长 $4$ m，所以 $B$ 到这条棱两端都是 $4\\div2=2$（m）。", at: [[1, "$4\\div2=2$（m）"]] },
    { q: "沿长方体外表面", m: "不能从里面穿过去，要把面展开成平面再连线段。", at: [[1, "把蚂蚁经过的相邻两个面展开成一个平面"]] },
    { goal: true, q: "最短路程", m: "展开的方法不止一种，要全部算出来再比较。" }],
  idea: "看清 $A$、$B$ 在哪里，把相邻两个面展开成平面，用勾股定理算出每种展开图里 $AB$ 的平方，最后比大小。",
  steps: [
    { title: "看清位置，确定展开方法", work: ["点 $A$ 是上面、右面、后面三个面的公共顶点。", "点 $B$ 在前面和左面相交的竖棱上，到这条棱上端的距离是 $4\\div2=2$（m）。", "把蚂蚁经过的相邻两个面展开成一个平面，有这几种：前面和上面、前面和右面、左面和上面、左面和后面。"], why: "$B$ 在前面和左面上，$A$ 在上面、右面、后面上，所以从 $B$ 所在的面走到 $A$ 所在的面，就是这几种走法。" },
    { title: "展开前面和上面", work: ["水平方向走长 $8$ m。", "竖直方向先在前面走 $2$ m 到上边，再走上面的宽 $4$ m，共 $2+4=6$（m）。", "$AB^2=8^2+6^2=64+36=100$（勾股定理）"], why: "展开后 $AB$（第一幅图中红色虚线）是直角三角形的斜边，两条直角边就是水平距离和竖直距离。" },
    { title: "展开其余几种", work: ["前面和右面（第二幅图的上图）：水平距离 $8+4=12$（m）；$A$ 高 $4$ m，$B$ 高 $2$ m，竖直距离 $4-2=2$（m）。", "$AB^2=12^2+2^2=144+4=148$（勾股定理）", "左面和后面：水平距离是宽加长，$4+8=12$（m），竖直距离也是 $2$ m，$AB^2$ 也是 $148$。", "左面和上面（第二幅图的下图）：先在左面走 $2$ m 到上边，再走上面的长 $8$ m，这个方向共 $2+8=10$（m）；另一个方向是宽 $4$ m。", "$AB^2=10^2+4^2=100+16=116$（勾股定理）"], why: "只算一种不知道是不是最短，必须把其余几种也算出来。" },
    { title: "比较大小", work: ["$\\because100<116<148$", "$\\therefore$ 最短时 $AB^2=100$", "$\\therefore AB=\\sqrt{100}=10$（m）"], why: "$AB$ 是正数，平方越小，$AB$ 就越短，所以直接比平方就行。" }],
  crux: 1, end: [4, "$\\therefore AB=\\sqrt{100}=10$"],
  options: [
    { key: "A", correct: false, reason: "只加了长和宽 $8+4=12$，没有算 $A$、$B$ 的高度差，也没有连成线段。" },
    { key: "B", correct: false, reason: "$11^2=121$，几种展开图里没有一种的 $AB^2$ 等于 $121$。" },
    { key: "C", correct: true, reason: "走前面和上面时路程最短。" },
    { key: "D", correct: false, reason: "$2\\sqrt{37}=\\sqrt{148}$，这是走前面和右面的路程，不是最短的。" }],
  figures: [
    { svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 280\" role=\"img\"><polygon points=\"72,196 288,196 288,34\" fill=\"#e11d48\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"72,250 288,250 288,34 72,34\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><line x1=\"72\" y1=\"142\" x2=\"288\" y2=\"142\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"72\" y1=\"196\" x2=\"288\" y2=\"196\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/><line x1=\"288\" y1=\"196\" x2=\"288\" y2=\"34\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/><line x1=\"72\" y1=\"196\" x2=\"288\" y2=\"34\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/><polyline points=\"279,196 279,187 288,187\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.3\"/><circle cx=\"72\" cy=\"196\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"288\" cy=\"34\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"300\" y=\"31\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">A</text><text x=\"56\" y=\"201\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">B</text><text x=\"126\" y=\"76.3\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\">上面</text><text x=\"126\" y=\"232.9\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\">前面</text><text x=\"185.4\" y=\"212.5\" fill=\"#2563eb\" text-anchor=\"middle\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\">8 m</text><text x=\"296\" y=\"173.5\" fill=\"#2563eb\" text-anchor=\"start\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\">2 m</text><text x=\"296\" y=\"92.5\" fill=\"#2563eb\" text-anchor=\"start\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\">4 m</text><text x=\"160\" y=\"107.5\" fill=\"#e11d48\" text-anchor=\"middle\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\">10 m</text><text x=\"64\" y=\"173.5\" fill=\"#1f2937\" text-anchor=\"end\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\">2 m</text><text x=\"64\" y=\"227.5\" fill=\"#1f2937\" text-anchor=\"end\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\">2 m</text><text x=\"64\" y=\"92.5\" fill=\"#1f2937\" text-anchor=\"end\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\">4 m</text></svg>", caption: "展开前面和上面：$AB$ 是直角边为 $8$ m 和 $6$ m 的直角三角形的斜边，路程最短", legend: [{ color: "#e11d48", style: "dash", label: "爬行路线 $AB=10$ m" }, { color: "#2563eb", style: "dash", label: "水平距离 $8$ m 和竖直距离 $2+4=6$（m）" }] },
    { svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 310\" role=\"img\"><polygon points=\"48,72 348,72 348,22\" fill=\"#e11d48\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"48,122 348,122 348,22 48,22\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><line x1=\"248\" y1=\"122\" x2=\"248\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"48\" y1=\"72\" x2=\"348\" y2=\"72\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/><line x1=\"348\" y1=\"72\" x2=\"348\" y2=\"22\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/><line x1=\"48\" y1=\"72\" x2=\"348\" y2=\"22\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/><polyline points=\"339,72 339,63 348,63\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.3\"/><circle cx=\"48\" cy=\"72\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"348\" cy=\"22\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"360\" y=\"21\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">A</text><text x=\"32\" y=\"77\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">B</text><text x=\"108\" y=\"109\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\">前面</text><text x=\"283\" y=\"109\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\">右面</text><text x=\"148\" y=\"88.5\" fill=\"#2563eb\" text-anchor=\"middle\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\">8 m</text><text x=\"298\" y=\"88.5\" fill=\"#2563eb\" text-anchor=\"middle\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\">4 m</text><text x=\"356\" y=\"51.5\" fill=\"#2563eb\" text-anchor=\"start\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\">2 m</text><polygon points=\"98,276 348,276 348,176\" fill=\"#e11d48\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"48,276 348,276 348,176 48,176\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><line x1=\"148\" y1=\"276\" x2=\"148\" y2=\"176\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"98\" y1=\"276\" x2=\"348\" y2=\"276\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/><line x1=\"348\" y1=\"276\" x2=\"348\" y2=\"176\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/><line x1=\"98\" y1=\"276\" x2=\"348\" y2=\"176\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/><polyline points=\"339,276 339,267 348,267\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.3\"/><circle cx=\"98\" cy=\"276\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"348\" cy=\"176\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"360\" y=\"175\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">A</text><text x=\"98\" y=\"297\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">B</text><text x=\"83\" y=\"200.5\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\">左面</text><text x=\"198\" y=\"200.5\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\">上面</text><text x=\"127\" y=\"294.5\" fill=\"#2563eb\" text-anchor=\"middle\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\">2 m</text><text x=\"248\" y=\"294.5\" fill=\"#2563eb\" text-anchor=\"middle\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\">8 m</text><text x=\"356\" y=\"230.5\" fill=\"#2563eb\" text-anchor=\"start\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\">4 m</text></svg>", caption: "另外两种展开图：上图是前面和右面，$AB^2=148$；下图是左面和上面，$AB^2=116$", legend: [{ color: "#e11d48", style: "dash", label: "爬行路线 $AB$" }, { color: "#2563eb", style: "dash", label: "两条直角边" }] }],
  pitfalls: ["只展开前面和右面就停下，得到 $2\\sqrt{37}$，错选 D。", "没注意 $B$ 是棱的中点，竖直距离用 $4$ m 而不是 $2$ m，数就全错了。"],
  summary: "长方体表面最短路程：把可能经过的两个面分别展开，用勾股定理各算一次，取最小的。" },

"9": { answer: "C",
  knowledge: [{ name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。两个直角三角形有同一条直角边时，可以用这条边列方程。" }],
  keys: [
    { q: "离教学楼 3.5 米的 E 点处，此时手上的绳子还剩 0.5 米", m: "$BE=3.5$ 米；拉直的一段绳子 $AF$ 比绳子全长少 $0.5$ 米。", at: [[1, "$CF=BE=3.5$（米）"], [2, "$AF=(x-0.5)$ 米"]] },
    { q: "继续往后退 1.5 米到达 G 点处", m: "$EG=1.5$ 米，所以 $G$ 点到教学楼的距离 $BG=3.5+1.5=5$（米）。", at: [[1, "$CH=BG=3.5+1.5=5$（米）"]] },
    { q: "手上的绳子刚好用完", m: "拉直的 $AH$ 就是绳子的全长。", at: [[2, "$AH=x$ 米"]] },
    { q: "FE 和 HG 的长都是 1.9 米", m: "$F$、$H$ 一样高，连成的线与地面平行；最后要把 $1.9$ 米加回来。", at: [[1, "$BC=EF=1.9$（米）"], [5, "$AB=AC+BC=12+1.9=13.9$（米）"]] },
    { goal: true, q: "AB 的长度", m: "$AB$ 分成 $AC$ 和 $BC$ 两段，分别求。" }],
  idea: "先添线，把 $AB$ 分成手的高度以上和以下两段。绳长设成 $x$，两个直角三角形有公共的直角边 $AC$，用它列方程求 $x$，再求 $AC$ 和 $AB$。",
  steps: [
    { title: "添线，得到两个直角三角形", work: ["延长 $HF$ 交 $AB$ 于点 $C$（图中红色虚线）。", "$\\because$ $F$、$H$ 离地面都是 $1.9$ 米，$\\therefore CH$ 与地面平行", "$\\because AB$ 垂直于地面，$\\therefore CH\\perp AB$，$\\angle ACF=\\angle ACH=90^\\circ$", "四边形 $CBEF$ 和 $CBGH$ 都是长方形，长方形的对边相等：", "$BC=EF=1.9$（米）", "$CF=BE=3.5$（米）", "$CH=BG=3.5+1.5=5$（米）"], why: "绳子不是拉到地面，而是拉到手的高度，所以要在手的高度画一条水平线，绳子才成为直角三角形的斜边。" },
    { title: "用同一个字母表示两段绳子", work: ["设绳子全长 $x$ 米。", "第一次绳子还剩 $0.5$ 米，$AF=(x-0.5)$ 米", "第二次绳子刚好用完，$AH=x$ 米"], why: "绳长不知道，但两次用的是同一根绳子，可以都用 $x$ 表示。" },
    { title: "用公共边 AC 列方程", work: ["在 $\\mathrm{Rt}\\triangle ACF$ 中，$AC^2=(x-0.5)^2-3.5^2$（勾股定理）", "在 $\\mathrm{Rt}\\triangle ACH$ 中，$AC^2=x^2-5^2$（勾股定理）", "$\\therefore(x-0.5)^2-3.5^2=x^2-5^2$"], why: "两个直角三角形都有直角边 $AC$，把 $AC^2$ 用两种方法写出来，就有了等式。" },
    { title: "解方程", work: ["先算平方：$(x-0.5)^2=x^2-x+0.25$（完全平方公式），$3.5^2=12.25$，$5^2=25$", "代入方程：$x^2-x+0.25-12.25=x^2-25$", "合并：$x^2-x-12=x^2-25$", "两边同时减去 $x^2$：$-x-12=-25$", "移项：$-x=-25+12$", "合并：$-x=-13$", "系数化为 $1$：$x=13$"], why: "两边都有 $x^2$，可以消去，剩下一元一次方程。" },
    { title: "求 AC，再求 AB", work: ["$AC^2=13^2-5^2=169-25=144$", "$\\therefore AC=12$（米）", "$AB=AC+BC=12+1.9=13.9$（米）"], why: "$C$ 到地面还有手的高度 $1.9$ 米，要加上才是 $AB$ 的长。" }],
  crux: 3, end: [5, "$AB=AC+BC=12+1.9=13.9$"],
  options: [
    { key: "A", correct: false, reason: "这要 $AC=10$ 米才对，而算出的是 $AC=12$ 米。" },
    { key: "B", correct: false, reason: "这要 $AC=11$ 米才对，而算出的是 $AC=12$ 米。" },
    { key: "C", correct: true, reason: "$AC$ 与手的高度相加得到 $13.9$ 米。" },
    { key: "D", correct: false, reason: "把绳长 $13$ 米当成 $AC$，用 $13+1.9$ 得到 $14.9$。" }],
  check: "把 $AC=12$ 放回第一个直角三角形：$AF^2=12^2+3.5^2=144+12.25=156.25=12.5^2$，$AF=12.5$ 米，正好比绳长 $13$ 米少 $0.5$ 米。",
  figures: [{ svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 336\" role=\"img\"><line x1=\"90\" y1=\"306\" x2=\"290\" y2=\"306\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"130\" y1=\"28\" x2=\"130\" y2=\"306\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"200\" y1=\"268\" x2=\"200\" y2=\"306\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"230\" y1=\"268\" x2=\"230\" y2=\"306\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"130\" y1=\"28\" x2=\"200\" y2=\"268\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"130\" y1=\"28\" x2=\"230\" y2=\"268\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"130\" y1=\"268\" x2=\"230\" y2=\"268\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/><polyline points=\"130,260 138,260 138,268\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\"/><text x=\"118\" y=\"29\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">A</text><text x=\"117\" y=\"272\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">C</text><text x=\"120\" y=\"326\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">B</text><text x=\"200\" y=\"326\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">E</text><text x=\"232\" y=\"326\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">G</text><text x=\"211\" y=\"264\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">F</text><text x=\"243\" y=\"271\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">H</text><text x=\"164\" y=\"283.5\" fill=\"#e11d48\" text-anchor=\"middle\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\">3.5</text><text x=\"215\" y=\"283.5\" fill=\"#e11d48\" text-anchor=\"middle\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\">1.5</text><text x=\"237\" y=\"291.5\" fill=\"#1f2937\" text-anchor=\"start\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\">1.9 米</text><text x=\"122\" y=\"291.5\" fill=\"#1f2937\" text-anchor=\"end\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\">1.9 米</text><text x=\"194\" y=\"154.5\" fill=\"#2563eb\" text-anchor=\"start\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\">AH = x 米</text><text x=\"184\" y=\"104.5\" fill=\"#2563eb\" text-anchor=\"start\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\">AF =（x − 0.5）米</text><line x1=\"158\" y1=\"124\" x2=\"181\" y2=\"102\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-linecap=\"round\"/><circle cx=\"158\" cy=\"124\" r=\"2.2\" fill=\"#2563eb\"/></svg>", caption: "按实际比例画出的图：$C$ 与 $F$、$H$ 一样高，绳子 $AF$、$AH$ 分别是两个直角三角形的斜边", legend: [{ color: "#e11d48", style: "dash", label: "添加的水平线 $CH$" }, { color: "#2563eb", style: "solid", label: "两次拉直的绳子 $AF$、$AH$" }] }],
  pitfalls: ["忘记加手的高度，只算出 $AC=12$ 米就去找选项。", "把第二次的水平距离写成 $1.5$ 米。$1.5$ 米是又退了多少，到教学楼的距离是 $3.5+1.5=5$（米）。"],
  summary: "两个直角三角形有公共直角边时，把公共边的平方写两次，列成方程。" },

"10": { answer: "D",
  knowledge: [
    { name: "全等三角形转移线段", content: "两条线段不在一条折线上时，造一对全等三角形，把其中一条换成相等的另一条，让两条线段首尾相接。" },
    { name: "两点之间，线段最短", content: "从一点经过折线到另一点，路程不小于两点之间的线段长；三点在同一条直线上时正好相等。" },
    { name: "等边三角形的性质", content: "三条边相等，三个角都是 $60^\\circ$。" }],
  keys: [
    { q: "等边三角形 ABC", m: "$AC=BC$，每个内角都是 $60^\\circ$。", at: [[1, "$\\because\\triangle ABC$ 是等边三角形"], [2, "$AC=BC=BE$"]] },
    { q: "AD 平分 ∠BAC", m: "$\\angle MAC=60^\\circ\\div2=30^\\circ$，要造一个 $30^\\circ$ 的角和它对应。", at: [[2, "$\\because AD$ 平分 $\\angle BAC$"]] },
    { q: "AM = BN", m: "可以把 $AM$ 和 $BN$ 当作全等三角形的一组对应边，从而把 $CM$ 换到别的位置。", at: [[2, "$AM=BN$"]] },
    { q: "CM + CN 的最小值为 3√2", m: "最小值就是把两条线段接起来、拉直以后的线段长。", at: [[4, "$\\therefore CE=3\\sqrt{2}$"]] },
    { goal: true, q: "边长", m: "找出最小值与边长的关系，再反过来求边长。" }],
  idea: "$CM$ 和 $CN$ 都从 $C$ 出发，没法直接拉直。利用 $AM=BN$ 造全等三角形，把 $CM$ 换成 $EN$，这样 $EN$ 和 $CN$ 在 $N$ 处接起来，最短时就是线段 $CE$。",
  steps: [
    { title: "作辅助线", work: ["过点 $B$ 在 $BC$ 上方作 $BE\\perp BC$，使 $BE=BC$（图中红色虚线），连接 $NE$（蓝色虚线）、$CE$（绿色虚线）。", "$\\because\\triangle ABC$ 是等边三角形", "$\\therefore\\angle ABC=60^\\circ$（等边三角形的每个角都是 $60^\\circ$）", "$\\therefore\\angle EBN=\\angle EBC-\\angle ABC=90^\\circ-60^\\circ=30^\\circ$"], why: "$AD$ 平分 $60^\\circ$ 的 $\\angle BAC$，所以在 $\\triangle AMC$ 中，$AM$ 与 $AC$ 的夹角是 $30^\\circ$。要造一个和 $\\triangle AMC$ 全等、又以 $BN$ 为边的三角形，就在 $B$ 处作一个 $30^\\circ$ 的角，另一边取得和 $AC$ 一样长。" },
    { title: "证明三角形全等，把 CM 换成 EN", work: ["$\\because AD$ 平分 $\\angle BAC$，$\\angle BAC=60^\\circ$", "$\\therefore\\angle MAC=30^\\circ$（角平分线的定义）", "在 $\\triangle AMC$ 和 $\\triangle BNE$ 中：", "$AM=BN$", "$\\angle MAC=\\angle NBE=30^\\circ$", "$AC=BC=BE$（等边三角形三边相等，作图时取了 $BE=BC$）", "$\\therefore\\triangle AMC\\cong\\triangle BNE$（SAS）", "$\\therefore CM=EN$（全等三角形的对应边相等）"], why: "换成 $EN$ 后，$CN$ 和 $EN$ 有公共端点 $N$，就能接成一条折线。" },
    { title: "找出最小值是哪条线段", work: ["$CM+CN=EN+CN\\ge CE$（两点之间，线段最短）", "线段 $CE$ 和边 $AB$ 相交，$N$ 移到交点处时，$E$、$N$、$C$ 在同一条直线上，$EN+CN=CE$", "$\\therefore CM+CN$ 的最小值是 $CE$ 的长"], why: "$E$ 和 $C$ 都是固定的点，只有 $N$ 在动，折线拉直时最短。" },
    { title: "由最小值求边长", work: ["$\\because CM+CN$ 的最小值是 $3\\sqrt{2}$，也就是 $CE$ 的长", "$\\therefore CE=3\\sqrt{2}$", "在 $\\mathrm{Rt}\\triangle EBC$ 中，$BE^2+BC^2=CE^2$（勾股定理）", "$\\because BE=BC$", "$\\therefore2BC^2=(3\\sqrt{2})^2=18$", "$\\therefore BC^2=9$", "$\\therefore BC=3$"], why: "$\\triangle EBC$ 的两条直角边都等于边长，知道斜边就能求边长。" }],
  crux: 1, end: [4, "$\\therefore BC=3$"],
  options: [
    { key: "A", correct: false, reason: "$3\\sqrt{2}$ 是最小值，也就是 $CE$ 的长，不是边长 $BC$。" },
    { key: "B", correct: false, reason: "边长是 $2$ 时，$CE^2=2^2+2^2=8$，最小值是 $2\\sqrt{2}$，不是 $3\\sqrt{2}$。" },
    { key: "C", correct: false, reason: "边长是 $2\\sqrt{2}$ 时，$CE^2=8+8=16$，最小值是 $4$，不是 $3\\sqrt{2}$。" },
    { key: "D", correct: true, reason: "边长是 $3$ 时，$CE^2=9+9=18$，最小值正好是 $3\\sqrt{2}$。" }],
  figures: [{ svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 286\" role=\"img\"><polygon points=\"196,76.8 196,176.8 296,250\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"96,250 146,163.4 96,50\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"196,76.8 96,250 296,250\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><line x1=\"196\" y1=\"76.8\" x2=\"196\" y2=\"250\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"296\" y1=\"250\" x2=\"196\" y2=\"176.8\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"296\" y1=\"250\" x2=\"146\" y2=\"163.4\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"96\" y1=\"250\" x2=\"96\" y2=\"50\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/><line x1=\"96\" y1=\"50\" x2=\"146\" y2=\"163.4\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/><line x1=\"96\" y1=\"50\" x2=\"296\" y2=\"250\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/><polyline points=\"96,241 105,241 105,250\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\"/><path d=\"M196 98.8A22 22 0 0 0 207 95.8\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.5\"/><path d=\"M96 224A26 26 0 0 1 109 227.5\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.5\"/><line x1=\"191\" y1=\"139.8\" x2=\"201\" y2=\"139.8\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"140.3\" y1=\"183.2\" x2=\"131.7\" y2=\"178.2\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><text x=\"209\" y=\"126.3\" fill=\"#e11d48\" text-anchor=\"middle\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\">30°</text><text x=\"110\" y=\"204.5\" fill=\"#e11d48\" text-anchor=\"middle\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\">30°</text><text x=\"196\" y=\"68.8\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">A</text><text x=\"83\" y=\"261\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">B</text><text x=\"309\" y=\"261\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">C</text><text x=\"196\" y=\"270\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">D</text><text x=\"84\" y=\"51\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">E</text><text x=\"183\" y=\"176.8\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">M</text><text x=\"161\" y=\"166.4\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">N</text></svg>", caption: "两个淡色三角形全等，$CM$ 换成了 $EN$；$N$ 移到绿色线段 $CE$ 上时，$EN+CN$ 最短", legend: [{ color: "#e11d48", style: "dash", label: "$BE\\perp BC$，$BE=BC$" }, { color: "#2563eb", style: "dash", label: "$EN$，与 $CM$ 相等" }, { color: "#16a34a", style: "dash", label: "$CE$，最小值就是它的长" }, { color: "#2563eb", style: "fill", label: "全等的 $\\triangle AMC$ 和 $\\triangle BNE$" }] }],
  pitfalls: ["直接作 $C$ 关于 $AB$ 或 $AD$ 的对称点。这里 $M$、$N$ 两个点一起动，用对称接不成一条折线，要用 $AM=BN$ 造全等。", "求出 $CE=3\\sqrt{2}$ 就当成边长，错选 A。"],
  summary: "两个动点满足“两段相等”，求两条线段和的最小值：造全等三角形把一条线段搬过去，让两条线段首尾相接，再拉直。" },

"11": { answer: "＞",
  knowledge: [{ name: "用平方比较大小", content: "两个正数，平方大的那个数也大。比较带根号的数和整数时用。" }],
  keys: [
    { q: "比较大小", m: "两个都是正数，可以比较它们的平方。", at: [[1, "$(\\sqrt{2})^2=2$，$1^2=1$"]] }],
  idea: "带根号的数不好直接比，把两个数都平方，再比。",
  steps: [{ title: "比较平方", work: ["$(\\sqrt{2})^2=2$，$1^2=1$", "$\\because2>1$，$\\sqrt{2}$ 和 $1$ 都是正数", "$\\therefore\\sqrt{2}>1$（两个正数，平方大的数大）"], why: "平方以后根号没有了，就变成比较两个整数。" }],
  end: [1, "$\\therefore\\sqrt{2}>1$"],
  pitfalls: ["把“$＞$”的方向写反。开口朝着大的数，$\\sqrt{2}\\approx1.41$ 比 $1$ 大。"],
  summary: "比较正的根式和整数：都平方，比平方的大小。" },

"12": { answer: "$8$",
  knowledge: [{ name: "勾股数", content: "三个正整数，如果较小两个数的平方和等于最大数的平方，就叫做一组勾股数。两个条件缺一不可：都是正整数，并且满足平方关系。" }],
  keys: [
    { q: "6，a，10", m: "$a$ 可能比 $10$ 小，也可能比 $10$ 大，要分两种情况。", at: [[1, "$10$ 是最大数"], [2, "$a$ 是最大数"]] },
    { q: "勾股数", m: "三个数都必须是正整数，算出来不是整数的要舍去。", at: [[2, "$\\therefore a$ 不是正整数，舍去"]] },
    { goal: true, q: "a 的值", m: "分最大数是 $10$ 和最大数是 $a$ 两种情况求。" }],
  idea: "$6$ 比 $10$ 小，不会是最大数。所以分“$10$ 最大”和“$a$ 最大”两种情况算。",
  steps: [
    { title: "当 10 是最大数时", work: ["$10$ 是最大数，则 $6^2+a^2=10^2$（勾股数的定义）", "$a^2=100-36=64$", "$\\because8^2=64$，$8$ 是正整数，$\\therefore a=8$ 符合"], why: "最大数的平方要单独放在等号一边。" },
    { title: "当 a 是最大数时", work: ["$a$ 是最大数，则 $a^2=6^2+10^2=36+100=136$（勾股数的定义）", "$\\because11^2=121$，$12^2=144$，$136$ 在 $121$ 和 $144$ 之间", "$\\therefore a$ 不是正整数，舍去", "$\\therefore a=8$"], why: "题目说的是“勾股数”，必须是正整数，所以这种情况要检查一下。" }],
  crux: 2, end: [2, "$\\therefore a=8$"],
  pitfalls: ["写成两个答案 $8$ 和 $\\sqrt{136}$。$\\sqrt{136}$ 不是整数，不能算勾股数。"],
  summary: "求勾股数里的未知数：先定谁最大，再列平方关系，最后检查是不是正整数。" },

"13": { answer: "$25$",
  knowledge: [
    { name: "平行线的性质", content: "两直线平行，同旁内角互补（相加等于 $180^\\circ$）。" },
    { name: "角平分线的定义", content: "角平分线把一个角分成相等的两个角，整个角是其中一半的 $2$ 倍。" }],
  keys: [
    { q: "BD 平分 ∠ABC", m: "$\\angle ABC$ 是 $\\angle DBC$ 的 $2$ 倍。", at: [[1, "$\\because BD$ 平分 $\\angle ABC$"]] },
    { q: "AD ∥ BC", m: "$\\angle A$ 和 $\\angle ABC$ 是同旁内角，相加等于 $180^\\circ$，可以列方程。", at: [[2, "$\\because AD\\parallel BC$"]] },
    { q: "∠A 比 ∠DBC 的 5 倍大 5 度", m: "设 $\\angle DBC=x^\\circ$，$\\angle A$ 就是 $(5x+5)^\\circ$。", at: [[1, "$\\angle A=(5x+5)^\\circ$"]] },
    { goal: true, q: "则 ∠DBC", m: "把它设成 $x^\\circ$，列方程求。" }],
  idea: "把 $\\angle DBC$ 设成 $x^\\circ$，用 $x$ 表示 $\\angle A$ 和 $\\angle ABC$，再用平行线得到的“相加等于 $180^\\circ$”列方程。",
  steps: [
    { title: "用 x 表示两个角", work: ["设 $\\angle DBC=x^\\circ$，则 $\\angle A=(5x+5)^\\circ$", "$\\because BD$ 平分 $\\angle ABC$", "$\\therefore\\angle ABC=2\\angle DBC=2x^\\circ$（角平分线的定义）"], why: "题目用“$5$ 倍大 $5$ 度”描述两个角的关系，设小的角为 $x^\\circ$ 最方便。" },
    { title: "列方程求解", work: ["$\\because AD\\parallel BC$", "$\\therefore\\angle A+\\angle ABC=180^\\circ$（两直线平行，同旁内角互补）", "$5x+5+2x=180$", "合并同类项：$7x+5=180$", "移项：$7x=180-5$", "合并：$7x=175$", "系数化为 $1$：$x=25$", "$\\therefore\\angle DBC=25^\\circ$"], why: "$\\angle A$ 和 $\\angle ABC$ 在平行线 $AD$、$BC$ 之间，又在 $AB$ 的同一侧，所以想到同旁内角。" }],
  crux: 2, end: [2, "$\\therefore\\angle DBC=25^\\circ$"],
  check: "$\\angle DBC=25^\\circ$ 时，$\\angle A=5\\times25^\\circ+5^\\circ=130^\\circ$，$\\angle ABC=50^\\circ$，$130^\\circ+50^\\circ=180^\\circ$，符合 $AD\\parallel BC$。",
  pitfalls: ["用 $\\angle A+\\angle DBC=180^\\circ$ 列方程。与 $\\angle A$ 互补的是整个 $\\angle ABC$，不是一半的 $\\angle DBC$。"],
  summary: "平行线加角平分线求角：设一个小角为 $x^\\circ$，其余的角用 $x$ 表示，再用“相等”或“相加得 $180^\\circ$”列方程。" },

"14": { answer: "$S=12t+24$",
  knowledge: [{ name: "梯形的面积", content: "梯形面积 $=($上底 $+$ 下底$)\\times$ 高 $\\div2$。" }],
  keys: [
    { q: "AB = 8，AD = 3", m: "长方形的对边相等，$BC=AD=3$；$AB$ 垂直于上、下两边，是梯形的高。", at: [[1, "$\\therefore BC=AD=3$"], [2, "$S=(3+t+3+2t)\\times8\\div2$"]] },
    { q: "点 D 沿直线 AD 以每秒 1 个单位长度的速度向右运动", m: "$t$ 秒走了 $t$ 个单位，上底变长 $t$。", at: [[1, "$AD'=3+t$"]] },
    { q: "点 C 沿直线 BC 以每秒 2 个单位长度的速度向右运动", m: "$t$ 秒走了 $2t$ 个单位，下底变长 $2t$。", at: [[1, "$BC'=3+2t$"]] },
    { goal: true, q: "面积 S 和时间 t 的关系式", m: "用含 $t$ 的式子表示上底和下底，代入梯形面积公式。" }],
  idea: "先用 $t$ 表示运动后的上底 $AD'$ 和下底 $BC'$，再代入梯形面积公式化简。",
  steps: [
    { title: "表示上底和下底", work: ["$\\because$ 四边形 $ABCD$ 是长方形", "$\\therefore BC=AD=3$（长方形的对边相等）", "$t$ 秒后，$DD'=t$，$AD'=3+t$", "$t$ 秒后，$CC'=2t$，$BC'=3+2t$"], why: "求面积要知道两条底和高，高 $AB=8$ 不变，两条底随时间变长。" },
    { title: "代入面积公式", work: ["$S=(AD'+BC')\\times AB\\div2$（梯形的面积公式）", "$S=(3+t+3+2t)\\times8\\div2$", "$S=(3t+6)\\times4$（括号里合并得 $3t+6$，$8\\div2=4$）", "$S=12t+24$"], why: "$AB$ 与 $AD'$、$BC'$ 都垂直，所以 $AB$ 就是高。" }],
  crux: 1, end: [2, "$S=12t+24$"],
  check: "$t=0$ 时还是原来的长方形，面积是 $3\\times8=24$；代入 $S=12t+24$，也得 $24$。",
  pitfalls: ["只把走过的 $t$ 和 $2t$ 当成上、下底，漏了原来的 $3$，得到 $S=12t$。"],
  summary: "动点求面积：路程 $=$ 速度 $\\times$ 时间，先用 $t$ 表示每条边，再代入面积公式。" },

"15": { answer: "$\\sqrt{13}$",
  knowledge: [
    { name: "倍长过中点的线段", content: "题目有中点时，把经过中点的线段延长一倍，连接端点，就得到一对全等三角形（SAS），能把一条边和一个角搬到另一边。" },
    { name: "线段垂直平分线的性质", content: "线段垂直平分线上的点，到这条线段两个端点的距离相等。" },
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。" }],
  keys: [
    { q: "∠A = 90°", m: "$\\angle B+\\angle ACB=90^\\circ$，把 $\\angle B$ 搬到 $C$ 处就能拼出直角。", at: [[3, "$\\because\\angle A=90^\\circ$"]] },
    { q: "点 D 为 BC 的中点", m: "$BD=CD$，可以把 $ED$ 延长一倍造全等三角形。", at: [[2, "$BD=CD$"]] },
    { q: "BE = 2，CF = 3", m: "这两条线段分在两处，把 $BE$ 搬到 $C$ 处，就能和 $CF$ 放进同一个三角形。", at: [[2, "$\\therefore CG=BE=2$"], [3, "$FG^2=CG^2+CF^2=2^2+3^2=13$"]] },
    { q: "DE ⊥ DF", m: "$DF$ 垂直于 $EG$，又经过 $EG$ 的中点，是 $EG$ 的垂直平分线。", at: [[4, "$\\because DE\\perp DF$，$DE=DG$"]] },
    { goal: true, q: "EF 的长度", m: "找一条和 $EF$ 相等、又能算出来的线段。" }],
  idea: "$BE$ 和 $CF$ 离得远，用中点 $D$ 把 $BE$ 搬到 $C$ 处变成 $CG$。这样 $CG$、$CF$ 是一个直角三角形的两条直角边，斜边 $FG$ 能算出来，再证明 $EF=FG$。",
  steps: [
    { title: "作辅助线", work: ["延长 $ED$ 到点 $G$，使 $DG=DE$（图中红色虚线），连接 $CG$（蓝色虚线）、$FG$（绿色虚线）。"], why: "$D$ 是中点，把经过中点的 $ED$ 延长一倍，就能造出全等三角形。" },
    { title: "证明全等，把 BE 搬到 CG", work: ["在 $\\triangle BDE$ 和 $\\triangle CDG$ 中：", "$BD=CD$（$D$ 是 $BC$ 的中点）", "$\\angle BDE=\\angle CDG$（对顶角相等）", "$DE=DG$（作图时取的）", "$\\therefore\\triangle BDE\\cong\\triangle CDG$（SAS）", "$\\therefore CG=BE=2$（全等三角形的对应边相等）", "$\\angle DCG=\\angle B$（全等三角形的对应角相等）"], why: "全等以后，$BE$ 的长和 $\\angle B$ 都搬到了 $C$ 处。" },
    { title: "证明∠FCG 是直角，求 FG", work: ["$\\because\\angle A=90^\\circ$", "$\\therefore\\angle B+\\angle ACB=90^\\circ$（直角三角形的两个锐角互余）", "$\\because\\angle DCG=\\angle B$", "$\\therefore\\angle FCG=\\angle ACB+\\angle DCG=\\angle ACB+\\angle B=90^\\circ$", "$FG^2=CG^2+CF^2=2^2+3^2=13$（勾股定理）", "$\\therefore FG=\\sqrt{13}$"], why: "$CG=2$ 和 $CF=3$ 都知道了，只要它们的夹角是直角，就能用勾股定理。" },
    { title: "证明 EF 等于 FG", work: ["$\\because DE\\perp DF$，$DE=DG$", "$\\therefore DF$ 经过 $EG$ 的中点 $D$，并且垂直于 $EG$，是线段 $EG$ 的垂直平分线（垂直平分线的定义）", "$\\therefore EF=FG$（线段垂直平分线上的点到两端的距离相等）", "$\\therefore EF=\\sqrt{13}$"], why: "题目要的是 $EF$，算出来的是 $FG$，条件 $DE\\perp DF$ 还没用，正好用来证明它们相等。" }],
  crux: 1, end: [4, "$\\therefore EF=\\sqrt{13}$"],
  figures: [{ svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 262\" role=\"img\"><polygon points=\"40,182 183,182 107,131.3\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"326,182 183,182 259.1,232.7\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"221.8,44.3 40,182 326,182\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><line x1=\"107\" y1=\"131.3\" x2=\"183\" y2=\"182\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"183\" y1=\"182\" x2=\"250\" y2=\"81.5\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"107\" y1=\"131.3\" x2=\"250\" y2=\"81.5\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"183\" y1=\"182\" x2=\"259.1\" y2=\"232.7\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/><line x1=\"326\" y1=\"182\" x2=\"259.1\" y2=\"232.7\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/><line x1=\"250\" y1=\"81.5\" x2=\"259.1\" y2=\"232.7\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/><polyline points=\"214.7,49.8 220.1,57 227.3,51.5\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><polyline points=\"175.5,177 180.5,169.5 188,174.5\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><polyline points=\"320.6,174.8 313.4,180.3 318.9,187.4\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.3\"/><line x1=\"109.3\" y1=\"187\" x2=\"109.3\" y2=\"177\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"113.8\" y1=\"187\" x2=\"113.8\" y2=\"177\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"269.4\" y1=\"187\" x2=\"269.4\" y2=\"177\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"273.9\" y1=\"187\" x2=\"273.9\" y2=\"177\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"142.2\" y1=\"160.8\" x2=\"147.8\" y2=\"152.5\" stroke=\"#e11d48\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"218.3\" y1=\"211.5\" x2=\"223.8\" y2=\"203.2\" stroke=\"#e11d48\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><text x=\"65.5\" y=\"151.2\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\">2</text><text x=\"299\" y=\"131.3\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\">3</text><text x=\"301.6\" y=\"219.8\" fill=\"#2563eb\" text-anchor=\"middle\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\">2</text><text x=\"223.8\" y=\"36.3\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">A</text><text x=\"27\" y=\"191\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">B</text><text x=\"340\" y=\"189\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">C</text><text x=\"175\" y=\"202\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">D</text><text x=\"99\" y=\"125.3\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">E</text><text x=\"264\" y=\"82.5\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">F</text><text x=\"263.1\" y=\"252.7\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">G</text></svg>", caption: "把 $\\triangle BDE$ 换到 $\\triangle CDG$ 的位置，$CG$ 与 $CF$ 成直角", legend: [{ color: "#e11d48", style: "dash", label: "延长 $ED$ 得到的 $DG$，$DG=DE$" }, { color: "#2563eb", style: "dash", label: "$CG$，与 $BE$ 相等" }, { color: "#16a34a", style: "dash", label: "$FG$，与 $EF$ 相等" }, { color: "#2563eb", style: "fill", label: "全等的 $\\triangle BDE$ 和 $\\triangle CDG$" }] }],
  pitfalls: ["把 $\\triangle EDF$ 看成等腰直角三角形，以为 $DE=DF$。题目只说 $DE\\perp DF$，没有说它们相等。", "直接用 $EF=BE+CF=5$。三条线段不在同一条直线上，不能这样加。"],
  summary: "看到中点，又有分散的两条线段：把经过中点的线段延长一倍造全等，把两条线段搬进同一个三角形。" },

"16": { answer: "(1) $5\\sqrt{3}$；(2) $2$",
  knowledge: [
    { name: "二次根式的化简", content: "$\\sqrt{ab}=\\sqrt{a}\\times\\sqrt{b}$（$a\\ge0$，$b\\ge0$）。把根号里能开得尽方的数拿到根号外面，如 $\\sqrt{12}=\\sqrt{4\\times3}=2\\sqrt{3}$。" },
    { name: "二次根式的加减", content: "先化简，根号里的数相同才能合并：根号外的数相加减，根号里的数不变。" }],
  keys: [
    { q: "√12 + √27", m: "根号里的数不同，不能直接加，先各自化简。", at: [[1, "$\\sqrt{12}=\\sqrt{4\\times3}=2\\sqrt{3}$"], [1, "$\\sqrt{27}=\\sqrt{9\\times3}=3\\sqrt{3}$"]] },
    { q: "(√20 + √5) / √5 - 1", m: "分母是 $\\sqrt{5}$，把分子也化成几个 $\\sqrt{5}$，就能约掉；最后的“$-1$”在分数外面。", at: [[2, "$\\dfrac{\\sqrt{20}+\\sqrt{5}}{\\sqrt{5}}-1$"]] }],
  idea: "两小题都先把根式化简，变成根号里的数相同，再合并或约分。",
  steps: [
    { title: "第 (1) 问：化简后合并", work: ["$\\sqrt{12}=\\sqrt{4\\times3}=2\\sqrt{3}$", "$\\sqrt{27}=\\sqrt{9\\times3}=3\\sqrt{3}$", "$\\sqrt{12}+\\sqrt{27}=2\\sqrt{3}+3\\sqrt{3}=5\\sqrt{3}$"], why: "$12$ 里有 $4$，$27$ 里有 $9$，都能开得尽方，化简后根号里都是 $3$，就能合并。" },
    { title: "第 (2) 问：先化简分子，再约分", work: ["$\\sqrt{20}=\\sqrt{4\\times5}=2\\sqrt{5}$", "$\\dfrac{\\sqrt{20}+\\sqrt{5}}{\\sqrt{5}}-1$", "$=\\dfrac{2\\sqrt{5}+\\sqrt{5}}{\\sqrt{5}}-1$", "$=\\dfrac{3\\sqrt{5}}{\\sqrt{5}}-1$", "$=3-1$", "$=2$"], why: "分数线有括号的作用，先把分子算成一项，再和分母约分。" }],
  crux: 1, end: [2, "$=2$"],
  check: "第 (2) 问换一种算法：$\\sqrt{20}\\div\\sqrt{5}=\\sqrt{4}=2$，$\\sqrt{5}\\div\\sqrt{5}=1$，$2+1-1=2$，结果相同。",
  pitfalls: ["第 (1) 问直接算成 $\\sqrt{12+27}=\\sqrt{39}$。根号里的数不能直接相加。", "第 (2) 问只拿 $\\sqrt{20}$ 去除以 $\\sqrt{5}$，漏了后面的 $\\sqrt{5}$，算成 $2+\\sqrt{5}-1$。分子的每一项都要除以 $\\sqrt{5}$。"],
  summary: "二次根式计算：先化简，再合并或约分。" },

"17": { answer: "$AC=DE$（由 $\\triangle ABC\\cong\\triangle EFD$ 得到）",
  knowledge: [
    { name: "三角形全等的判定 AAS", content: "两角和其中一角的对边分别相等的两个三角形全等。" },
    { name: "平行线的性质", content: "两直线平行，内错角相等。" }],
  keys: [
    { q: "BD = CF", m: "两边都加上中间重叠的 $DC$，得到三角形的边 $BC=FD$。", at: [[1, "$\\because BD=CF$"]] },
    { q: "AB ∥ EF", m: "$\\angle B$ 和 $\\angle F$ 是内错角，所以相等。", at: [[2, "$\\because AB\\parallel EF$"]] },
    { q: "∠A = ∠E", m: "直接就是两个三角形的一组等角。", at: [[3, "$\\angle A=\\angle E$"]] },
    { goal: true, q: "AC = DE", m: "$AC$ 和 $DE$ 分别在 $\\triangle ABC$ 和 $\\triangle EFD$ 里，证这两个三角形全等。" }],
  idea: "要证 $AC=DE$，就证这两条边所在的 $\\triangle ABC$ 和 $\\triangle EFD$ 全等。先求出一组等边 $BC=FD$ 和一组等角 $\\angle B=\\angle F$，再用 AAS。",
  steps: [
    { title: "证明 BC = FD", work: ["$\\because BD=CF$", "$\\therefore BD+DC=CF+DC$（等式两边加同一条线段，仍相等）", "即 $BC=FD$"], why: "$BD$ 和 $CF$ 都不是三角形的边，$DC$ 是两个三角形的边重叠的部分，加上它才得到三角形的边。" },
    { title: "证明 ∠B = ∠F", work: ["$\\because AB\\parallel EF$", "$\\therefore\\angle B=\\angle F$（两直线平行，内错角相等）"], why: "$AB$、$EF$ 被直线 $BF$ 所截，$\\angle B$ 在 $BF$ 上方，$\\angle F$ 在 $BF$ 下方，左右错开，是内错角。" },
    { title: "证明全等，得到结论", work: ["在 $\\triangle ABC$ 和 $\\triangle EFD$ 中：", "$\\angle A=\\angle E$", "$\\angle B=\\angle F$", "$BC=FD$", "$\\therefore\\triangle ABC\\cong\\triangle EFD$（AAS）", "$\\therefore AC=ED$（全等三角形的对应边相等）", "即 $AC=DE$"], why: "$BC$ 是 $\\angle A$ 的对边，$FD$ 是 $\\angle E$ 的对边，两角和其中一角的对边相等，正好是 AAS。" }],
  crux: 1, end: [3, "$AC=DE$"],
  pitfalls: ["把 $BD=CF$ 直接当成全等的条件。$BD$、$CF$ 不是这两个三角形的边，必须先加 $DC$ 得到 $BC=FD$。", "写成 $\\triangle ABC\\cong\\triangle DEF$，对应顶点错位。$A$ 对 $E$，$B$ 对 $F$，$C$ 对 $D$，应写 $\\triangle ABC\\cong\\triangle EFD$。"],
  summary: "证两条线段相等：找到它们所在的两个三角形，凑齐条件证全等；有重叠的线段就两边同时加上重叠部分。" },

"18": { answer: "(1) $m=12$，$n=4$；(2) $5$",
  knowledge: [
    { name: "平方根与立方根", content: "$a$ 的平方根是 $\\pm7$，说明 $a=7^2$；$a$ 的立方根是 $2$，说明 $a=2^3$。" },
    { name: "算术平方根", content: "正数的正的那个平方根，叫做它的算术平方根，只有一个。" }],
  keys: [
    { q: "4m + 1 的平方根是 ±7", m: "$4m+1$ 等于 $7$ 的平方，可以列出只含 $m$ 的方程。", at: [[1, "$\\therefore4m+1=7^2=49$"]] },
    { q: "5n - m 的立方根是 2", m: "$5n-m$ 等于 $2$ 的立方，代入 $m$ 就能求 $n$。", at: [[2, "$\\therefore5n-m=2^3=8$"]] },
    { q: "算术平方根", m: "只写正的一个，不写正负号。", at: [[3, "$\\sqrt{25}=5$"]] },
    { goal: true, q: "m + n + 9 的算术平方根", m: "先算出 $m+n+9$ 的值，再开平方。" }],
  idea: "把平方根、立方根的说法反过来写成等式，先求 $m$，再求 $n$，最后代入第 (2) 问。",
  steps: [
    { title: "第 (1) 问：求 m", work: ["$\\because4m+1$ 的平方根是 $\\pm7$", "$\\therefore4m+1=7^2=49$（平方根的定义）", "移项：$4m=49-1$", "合并：$4m=48$", "系数化为 $1$：$m=12$"], why: "平方根的条件里只有 $m$ 一个未知数，先从它入手。" },
    { title: "第 (1) 问：求 n", work: ["$\\because5n-m$ 的立方根是 $2$", "$\\therefore5n-m=2^3=8$（立方根的定义）", "把 $m=12$ 代入：$5n-12=8$", "移项：$5n=8+12$", "合并：$5n=20$", "系数化为 $1$：$n=4$"], why: "$m$ 已经求出来了，代入后只剩 $n$ 一个未知数。" },
    { title: "第 (2) 问：求算术平方根", work: ["$m+n+9=12+4+9=25$", "$\\therefore m+n+9$ 的算术平方根是 $\\sqrt{25}=5$"], why: "先把 $m=12$、$n=4$ 代进去算出一个数，再开平方。" }],
  crux: 1, end: [3, "$\\sqrt{25}=5$"],
  pitfalls: ["写成 $4m+1=7$，忘了平方。平方根是 $\\pm7$，原数是 $7^2=49$。", "第 (2) 问写成 $\\pm5$。算术平方根只取正的。"],
  summary: "已知方根求原数：平方根就平方回去，立方根就立方回去，列成方程来解。" },

"19": { answer: "(1) 作图见图解：$A_1$ 在 $A$ 的右边 $4$ 格处，$B_1$ 与 $B$ 重合，$C_1$ 在 $C$ 的左边 $4$ 格处，顺次连接得 $\\triangle A_1B_1C_1$；(2) $5$；(3) $2$",
  knowledge: [
    { name: "作轴对称图形", content: "对称点到对称轴的距离相等，并且连线垂直于对称轴。先作出每个顶点的对称点，再顺次连接。在对称轴上的点，对称点就是它自己。" },
    { name: "割补法求面积", content: "网格里斜放的三角形，先用横平竖直的正方形或长方形框起来，再减去周围的直角三角形。" },
    { name: "用面积求高", content: "三角形面积 $=$ 底 $\\times$ 高 $\\div2$。知道面积和底，就能求这条底上的高。" }],
  keys: [
    { q: "每个小正方形的边长都为 1", m: "数格子就能得到线段的长。", at: [[2, "外框是边长 $4$ 的正方形"]] },
    { q: "关于直线 l 轴对称", m: "每个顶点和它的对称点，到直线 $l$ 的格数相同，分在 $l$ 的两边。", at: [[1, "点 $A$ 在 $l$ 左边 $2$ 格"]] },
    { q: "点 B 到 AC 的距离", m: "就是 $AC$ 边上的高，可以用第 (2) 问的面积反过来求。", at: [[3, "设点 $B$ 到 $AC$ 的距离为 $h$"]] }],
  idea: "第 (1) 问数格子找对称点。第 (2) 问用外框正方形减去三个直角三角形。第 (3) 问先用勾股定理求 $AC$，再用面积求高。",
  steps: [
    { title: "第 (1) 问：找对称点，连线", work: ["点 $A$ 在 $l$ 左边 $2$ 格，$A_1$ 就在同一条横线上、$l$ 右边 $2$ 格。", "点 $B$ 在 $l$ 上，$B_1$ 与 $B$ 重合。", "点 $C$ 在 $l$ 右边 $2$ 格，$C_1$ 就在同一条横线上、$l$ 左边 $2$ 格。", "顺次连接 $A_1$，$B_1$，$C_1$，$\\triangle A_1B_1C_1$（第一幅图中红色虚线）就是所求的三角形。"], why: "$l$ 是竖直的，所以对称点在同一条横线上，只要数左右格数。" },
    { title: "第 (2) 问：用正方形减去三个直角三角形", work: ["外框是边长 $4$ 的正方形（第二幅图中蓝色虚线），面积是 $4\\times4=16$", "左上角直角三角形：$\\dfrac{1}{2}\\times2\\times1=1$", "右上角直角三角形：$\\dfrac{1}{2}\\times2\\times4=4$", "左下角直角三角形：$\\dfrac{1}{2}\\times4\\times3=6$", "$S_{\\triangle ABC}=16-1-4-6=5$"], why: "$\\triangle ABC$ 的三条边都是斜的，底和高不能直接数格子，所以改用外框来减。" },
    { title: "第 (3) 问：用面积求高", work: ["$AC$ 是左下角那个直角三角形的斜边，两条直角边是 $4$ 和 $3$", "$AC^2=4^2+3^2=16+9=25$（勾股定理）", "$\\therefore AC=5$", "设点 $B$ 到 $AC$ 的距离为 $h$（第二幅图中绿色虚线），则 $\\dfrac{1}{2}\\times AC\\times h=5$", "代入 $AC=5$：$\\dfrac{1}{2}\\times5\\times h=5$", "两边同时乘 $2$：$5h=10$", "$\\therefore h=2$"], why: "距离是斜着的，数不出来，但面积已经知道，底 $AC$ 又能求，就用面积公式倒着算。" }],
  crux: 3, end: [3, "$\\therefore h=2$"],
  check: "第 (2) 问换一种办法：$AB^2=2^2+1^2=5$，$BC^2=2^2+4^2=20$，$AB^2+BC^2=25=AC^2$，所以 $\\angle ABC=90^\\circ$（勾股定理的逆定理）。$AB\\times BC=\\sqrt{5}\\times\\sqrt{20}=\\sqrt{100}=10$，面积是 $10\\div2=5$，结果相同。",
  figures: [
    { svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 300\" role=\"img\"><polygon points=\"268,106 180,62 92,238\" fill=\"#e11d48\" fill-opacity=\"0.12\" stroke=\"none\"/><line x1=\"92\" y1=\"282\" x2=\"92\" y2=\"18\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\" stroke-linecap=\"round\"/><line x1=\"48\" y1=\"238\" x2=\"312\" y2=\"238\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\" stroke-linecap=\"round\"/><line x1=\"136\" y1=\"282\" x2=\"136\" y2=\"18\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\" stroke-linecap=\"round\"/><line x1=\"48\" y1=\"194\" x2=\"312\" y2=\"194\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\" stroke-linecap=\"round\"/><line x1=\"180\" y1=\"282\" x2=\"180\" y2=\"18\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\" stroke-linecap=\"round\"/><line x1=\"48\" y1=\"150\" x2=\"312\" y2=\"150\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\" stroke-linecap=\"round\"/><line x1=\"224\" y1=\"282\" x2=\"224\" y2=\"18\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\" stroke-linecap=\"round\"/><line x1=\"48\" y1=\"106\" x2=\"312\" y2=\"106\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\" stroke-linecap=\"round\"/><line x1=\"268\" y1=\"282\" x2=\"268\" y2=\"18\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\" stroke-linecap=\"round\"/><line x1=\"48\" y1=\"62\" x2=\"312\" y2=\"62\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\" stroke-linecap=\"round\"/><polygon points=\"48,282 312,282 312,18 48,18\" fill=\"none\" stroke=\"#475569\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"180\" y1=\"282\" x2=\"180\" y2=\"18\" stroke=\"#1f2937\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><text x=\"190\" y=\"273\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">l</text><polygon points=\"92,106 180,62 268,238\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"268,106 180,62 92,238\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><circle cx=\"92\" cy=\"106\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"268\" cy=\"238\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"180\" cy=\"62\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"268\" cy=\"106\" r=\"2.6\" fill=\"#e11d48\"/><circle cx=\"92\" cy=\"238\" r=\"2.6\" fill=\"#e11d48\"/><text x=\"80\" y=\"105\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">A</text><text x=\"281\" y=\"249\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">C</text><text x=\"167\" y=\"57\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">B</text><text x=\"204\" y=\"57\" fill=\"#e11d48\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">B<tspan font-size=\"11\" dy=\"4\">1</tspan></text><text x=\"284\" y=\"105\" fill=\"#e11d48\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">A<tspan font-size=\"11\" dy=\"4\">1</tspan></text><text x=\"78\" y=\"251\" fill=\"#e11d48\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">C<tspan font-size=\"11\" dy=\"4\">1</tspan></text></svg>", caption: "第 (1) 问：$\\triangle A_1B_1C_1$ 与 $\\triangle ABC$ 关于直线 $l$ 对称", legend: [{ color: "#1f2937", style: "solid", label: "原来的 $\\triangle ABC$" }, { color: "#e11d48", style: "dash", label: "所求的 $\\triangle A_1B_1C_1$" }] },
    { svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 300\" role=\"img\"><polygon points=\"92,106 180,62 268,238\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"92\" y1=\"282\" x2=\"92\" y2=\"18\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\" stroke-linecap=\"round\"/><line x1=\"48\" y1=\"238\" x2=\"312\" y2=\"238\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\" stroke-linecap=\"round\"/><line x1=\"136\" y1=\"282\" x2=\"136\" y2=\"18\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\" stroke-linecap=\"round\"/><line x1=\"48\" y1=\"194\" x2=\"312\" y2=\"194\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\" stroke-linecap=\"round\"/><line x1=\"180\" y1=\"282\" x2=\"180\" y2=\"18\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\" stroke-linecap=\"round\"/><line x1=\"48\" y1=\"150\" x2=\"312\" y2=\"150\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\" stroke-linecap=\"round\"/><line x1=\"224\" y1=\"282\" x2=\"224\" y2=\"18\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\" stroke-linecap=\"round\"/><line x1=\"48\" y1=\"106\" x2=\"312\" y2=\"106\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\" stroke-linecap=\"round\"/><line x1=\"268\" y1=\"282\" x2=\"268\" y2=\"18\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\" stroke-linecap=\"round\"/><line x1=\"48\" y1=\"62\" x2=\"312\" y2=\"62\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\" stroke-linecap=\"round\"/><polygon points=\"48,282 312,282 312,18 48,18\" fill=\"none\" stroke=\"#475569\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"180\" y1=\"282\" x2=\"180\" y2=\"18\" stroke=\"#1f2937\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><text x=\"190\" y=\"273\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">l</text><polygon points=\"92,238 268,238 268,62 92,62\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polygon points=\"92,106 180,62 268,238\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><line x1=\"180\" y1=\"62\" x2=\"127.2\" y2=\"132.4\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/><polyline points=\"132,126 138.4,130.8 133.6,137.2\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.3\"/><circle cx=\"92\" cy=\"106\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"180\" cy=\"62\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"268\" cy=\"238\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"79\" y=\"113\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">A</text><text x=\"281\" y=\"251\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">C</text><text x=\"168\" y=\"56\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">B</text><text x=\"111.8\" y=\"81.2\" fill=\"#2563eb\" text-anchor=\"middle\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\">1</text><text x=\"246\" y=\"132.5\" fill=\"#2563eb\" text-anchor=\"middle\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\">4</text><text x=\"114\" y=\"176.5\" fill=\"#2563eb\" text-anchor=\"middle\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\">6</text><text x=\"166.8\" y=\"132.5\" fill=\"#16a34a\" text-anchor=\"middle\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\">2</text></svg>", caption: "第 (2)(3) 问：用正方形减去三个直角三角形；绿色线段是点 $B$ 到 $AC$ 的距离", legend: [{ color: "#2563eb", style: "dash", label: "边长为 $4$ 的外框正方形；蓝色数字是要减去的三个直角三角形的面积" }, { color: "#16a34a", style: "dash", label: "点 $B$ 到 $AC$ 的距离，长 $2$" }, { color: "#e11d48", style: "fill", label: "$\\triangle ABC$，面积是 $5$" }] }],
  pitfalls: ["把 $B$ 也往旁边画一个对称点。$B$ 在对称轴 $l$ 上，对称点就是它自己。", "第 (3) 问把 $AB$ 的长当成点 $B$ 到 $AC$ 的距离。距离是垂线段的长，$AB$ 不垂直于 $AC$。"],
  summary: "网格题：对称点数格子，斜三角形面积用外框减，点到边的距离用面积倒着求。" },

"20": { answer: "(1) $\\dfrac{1}{3}$；(2) $\\dfrac{1}{8}$",
  knowledge: [
    { name: "所有结果的概率和", content: "一次试验的全部结果，如果互不重叠，它们的概率加起来等于 $1$。" },
    { name: "等可能事件的概率", content: "$P=\\dfrac{\\text{符合要求的结果数}}{\\text{全部结果数}}$，前提是每种结果的可能性相同。" }],
  keys: [
    { q: "“一等奖”，“二等奖”，“三等奖”，“谢谢参与”四种结果", m: "只有这四种结果，四个概率相加等于 $1$。", at: [[1, "四种结果的概率之和是 $1$"]] },
    { q: "1/9，2/9，1/3", m: "用 $1$ 减去这三个数就是第 (1) 问的答案；$\\dfrac{2}{9}$ 还能算出“二等奖”有几个。", at: [[1, "$P(\\text{谢谢参与})=1-\\dfrac{1}{9}-\\dfrac{2}{9}-\\dfrac{1}{3}$"], [2, "$9\\times\\dfrac{2}{9}=2$（个）"]] },
    { q: "刮开数字“5”，显示的是“二等奖”", m: "少了一个数字，也少了一个“二等奖”，分母和分子都要减 $1$。", at: [[2, "剩下的数字有 $9-1=8$（个）"], [2, "剩下的“二等奖”有 $2-1=1$（个）"]] }],
  idea: "第 (1) 问用 $1$ 减去另外三个概率。第 (2) 问先算出一共有几个“二等奖”，再看刮掉一个以后还剩几个数字、几个“二等奖”。",
  steps: [
    { title: "第 (1) 问：用 1 去减", work: ["四种结果的概率之和是 $1$", "$P(\\text{谢谢参与})=1-\\dfrac{1}{9}-\\dfrac{2}{9}-\\dfrac{1}{3}$", "$=\\dfrac{9}{9}-\\dfrac{1}{9}-\\dfrac{2}{9}-\\dfrac{3}{9}$", "$=\\dfrac{3}{9}$", "$=\\dfrac{1}{3}$"], why: "三个奖的概率都给了，只剩“谢谢参与”不知道，从总数 $1$ 里减去就行。" },
    { title: "第 (2) 问：看剩下几个", work: ["$9$ 个数字中，“二等奖”的个数是 $9\\times\\dfrac{2}{9}=2$（个）", "刮开“$5$”以后，剩下的数字有 $9-1=8$（个）", "剩下的“二等奖”有 $2-1=1$（个）", "$\\therefore P(\\text{二等奖})=\\dfrac{1}{8}$（等可能事件的概率公式）"], why: "“$5$”已经刮开，不能再选，所以要重新数剩下的数字和剩下的“二等奖”。" }],
  crux: 2, end: [2, "$\\therefore P(\\text{二等奖})=\\dfrac{1}{8}$"],
  pitfalls: ["第 (2) 问仍答 $\\dfrac{2}{9}$，忘了“$5$”已经刮开。", "只减了分母，答成 $\\dfrac{2}{8}$。刮掉的“$5$”就是一个“二等奖”，分子也要减 $1$。"],
  summary: "已经拿走一个再求概率：先重新数剩下的总数，再数剩下的符合要求的个数。" },

"21": { answer: "(1) 包裹质量，运费；(2) $y=3x+5$（$x$ 为正整数）；(3) 符合收费标准",
  knowledge: [
    { name: "自变量与因变量", content: "主动变化的量叫自变量，跟着变化的量叫因变量。" },
    { name: "由表格写关系式", content: "自变量每增加 $1$，因变量增加的数相同时，先找出每次增加多少，再用第一组数写出关系式。" }],
  keys: [
    { q: "包裹质量不足 1 kg 按 1 kg 计", m: "质量不是整数时，多出来的零头也算 $1$ kg，$6.6$ kg 要按 $7$ kg 收费。", at: [[3, "$\\therefore6.6$ kg 应按 $7$ kg 计算"]] },
    { q: "质量每增加 $1$ kg，运费增加 $3$ 元", src: "题图的表格", m: "这是写关系式的依据，$x$ 前面乘的数就是 $3$。", at: [[2, "质量每增加 $1$ kg，运费增加 $3$ 元"]] },
    { q: "运费为 y 元，包裹质量为 x kg", m: "$y$ 表示运费，$x$ 表示质量，要写成“$y=$”的形式。", at: [[2, "$y=8+3(x-1)$"]] },
    { q: "包裹质量为 6.6 kg，快递公司收取运费 26 元", m: "算出应收多少元，再和 $26$ 元比较。", at: [[3, "应收运费正好是 $26$ 元"]] }],
  idea: "先从表格看谁跟着谁变，再看质量每多 $1$ kg 运费多几元，写出关系式。最后把 $6.6$ kg 换成计费的质量，代入检验。",
  steps: [
    { title: "第 (1) 问：分清两个量", work: ["运费随着包裹质量的变化而变化。", "$\\therefore$ 自变量是包裹质量，因变量是运费。"], why: "先有包裹的质量，才能算出要付多少运费。" },
    { title: "第 (2) 问：写关系式", work: ["由表格：$11-8=3$，$14-11=3$，$17-14=3$，$20-17=3$", "$\\therefore$ 质量每增加 $1$ kg，运费增加 $3$ 元", "$1$ kg 收 $8$ 元，$x$ kg 比 $1$ kg 多 $(x-1)$ kg，多收 $3(x-1)$ 元", "$y=8+3(x-1)$", "去括号：$y=8+3x-3$", "合并：$y=3x+5$（$x$ 为正整数）"], why: "相邻两次运费的差都一样，说明可以用“第一个 $1$ kg 的钱”加上“多出来的钱”来表示。" },
    { title: "第 (3) 问：检验 26 元", work: ["$\\because$ 不足 $1$ kg 按 $1$ kg 计", "$\\therefore6.6$ kg 应按 $7$ kg 计算", "把 $x=7$ 代入 $y=3x+5$：$y=3\\times7+5=26$", "应收运费正好是 $26$ 元", "$\\therefore$ 收取 $26$ 元符合收费标准。"], why: "关系式里的 $x$ 只能是正整数，$6.6$ 不能直接代入，要先换成计费的质量。" }],
  crux: 2, end: [3, "$y=3\\times7+5=26$"],
  pitfalls: ["第 (3) 问直接把 $6.6$ 代入，得 $3\\times6.6+5=24.8$，误判为不符合。$0.6$ kg 不足 $1$ kg，也按 $1$ kg 收费。", "第 (2) 问写成 $y=3x+8$，把第一个 $1$ kg 多算了一次。用 $x=1$ 检验，应得 $8$。"],
  summary: "表格写关系式：看自变量每多 $1$，因变量多多少；写完代入一组数检验。有“不足按 $1$ 计”的，先取整再代入。" },

"22": { answer: "(1) $AE=4\\sqrt{5}$，$AF=10$，$EF=2\\sqrt{5}$；(2) $\\triangle AEF$ 是直角三角形，$\\angle AEF=90^\\circ$",
  knowledge: [
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方，用来求边长。" },
    { name: "勾股定理的逆定理", content: "三角形中，如果较短两边的平方和等于最长边的平方，那么它是直角三角形，最长边所对的角是直角。" }],
  keys: [
    { q: "正方形 ABCD 中，AB = 8", m: "四条边都是 $8$，四个角都是 $90^\\circ$，图中就有三个能用勾股定理的直角三角形。", at: [[1, "$\\therefore AB=BC=CD=AD=8$，$\\angle B=\\angle C=\\angle D=90^\\circ$"]] },
    { q: "点 E 为 BC 的中点", m: "$BE=CE=8\\div2=4$。", at: [[1, "$\\therefore BE=CE=\\dfrac{1}{2}BC=4$"]] },
    { q: "DF = 6", m: "$CF=CD-DF=8-6=2$。", at: [[1, "$CF=CD-DF=8-6=2$"]] },
    { goal: true, q: "判断 △AEF 的形状", m: "三边都算出来了，看较短两边的平方和是否等于最长边的平方。" }],
  idea: "$\\triangle AEF$ 的三条边，分别是周围三个直角三角形的斜边。先求出这三个直角三角形的直角边，再用勾股定理，最后用三边的平方判断形状。",
  steps: [
    { title: "第 (1) 问：求出直角边", work: ["$\\because$ 四边形 $ABCD$ 是正方形", "$\\therefore AB=BC=CD=AD=8$，$\\angle B=\\angle C=\\angle D=90^\\circ$（正方形的性质）", "$\\because E$ 是 $BC$ 的中点", "$\\therefore BE=CE=\\dfrac{1}{2}BC=4$", "$CF=CD-DF=8-6=2$"], why: "$AE$、$AF$、$EF$ 都是斜的，要放进直角三角形里算，所以先把直角边求全。" },
    { title: "第 (1) 问：用勾股定理求三边", work: ["在 $\\mathrm{Rt}\\triangle ABE$ 中，$AE^2=AB^2+BE^2=8^2+4^2=80$（勾股定理）", "$\\therefore AE=\\sqrt{80}=\\sqrt{16\\times5}=4\\sqrt{5}$", "在 $\\mathrm{Rt}\\triangle ADF$ 中，$AF^2=AD^2+DF^2=8^2+6^2=100$（勾股定理）", "$\\therefore AF=\\sqrt{100}=10$", "在 $\\mathrm{Rt}\\triangle CEF$ 中，$EF^2=CE^2+CF^2=4^2+2^2=20$（勾股定理）", "$\\therefore EF=\\sqrt{20}=\\sqrt{4\\times5}=2\\sqrt{5}$"], why: "正方形的角都是直角，三条边正好各是一个直角三角形的斜边。" },
    { title: "第 (2) 问：判断形状", work: ["$\\triangle AEF$ 是直角三角形，理由如下：", "$\\because AE^2+EF^2=80+20=100$，$AF^2=100$", "$\\therefore AE^2+EF^2=AF^2$", "$\\therefore\\triangle AEF$ 是直角三角形，$\\angle AEF=90^\\circ$（勾股定理的逆定理）"], why: "三边的平方已经算出是 $80$、$100$、$20$，把两个小的相加，和最大的比。" }],
  crux: 2, end: [3, "$\\therefore\\triangle AEF$ 是直角三角形，$\\angle AEF=90^\\circ$"],
  pitfalls: ["第 (2) 问只看图说“像直角”。必须写出 $AE^2+EF^2=AF^2$，再用勾股定理的逆定理。", "把 $CF$ 当成 $6$。$6$ 是 $DF$ 的长，$CF=8-6=2$。"],
  summary: "正方形里求斜线段的长：找到以它为斜边的直角三角形，用勾股定理；知道三边判断形状，用勾股定理的逆定理。" },

"23": { answer: "(1) B；(2) $(4,-3)$ 和 $(-3,4)$；(3) $p=125$，$q=4$",
  knowledge: [
    { name: "立方根的符号", content: "正数的立方根是正数，负数的立方根是负数，$0$ 的立方根是 $0$。所以 $m=\\sqrt[3]{a}$ 可以是任何数。" },
    { name: "算术平方根不为负", content: "$\\sqrt{b}\\ge0$，所以 $n=-\\sqrt{b}\\le0$，$n$ 一定不是正数。" }],
  keys: [
    { q: "m = ∛a", m: "$m$ 可以是正数、负数或 $0$；反过来 $a=m^3$。", at: [[1, "$m=\\sqrt[3]{a}$ 可以是任何数"], [2, "$m=\\sqrt[3]{64}=4$"], [4, "$\\therefore\\sqrt[3]{p}=5$"]] },
    { q: "n = -√b", m: "$n$ 不会是正数，这是判断哪个数是 $n$ 的关键。", at: [[1, "$n=-\\sqrt{b}\\le0$"], [2, "$n=-\\sqrt{9}=-3$"], [4, "$\\therefore-\\sqrt{q}=-2$"]] },
    { q: "输出两个结果 (m, n) 和 (n, m)", m: "$m$ 和 $n$ 的前后顺序可以交换，所以不能认定前面的数就是 $m$。", at: [[1, "输出的结果是 $(m,n)$ 或 $(n,m)$"], [3, "$(-2,5)$ 是 $(m,n)$ 或 $(n,m)$"]] },
    { q: "其中一个结果是 (-2, 5)", m: "$5$ 是正数，不能是 $n$，所以 $m=5$，$n=-2$。", at: [[3, "$\\therefore m=5$，$n=-2$"]] }],
  idea: "抓住一点：$n=-\\sqrt{b}$ 不会是正数。用它判断第 (1) 问的选项，也用它在第 (3) 问分清哪个数是 $m$、哪个数是 $n$。",
  steps: [
    { title: "第 (1) 问：找出不可能的结果", work: ["$m=\\sqrt[3]{a}$ 可以是任何数", "$n=-\\sqrt{b}\\le0$（算术平方根不为负）", "输出的结果是 $(m,n)$ 或 $(n,m)$，所以两个数里至少有一个是 $0$ 或负数。", "A 中有 $-5$，C 中有 $0$，D 中有 $-1$ 和 $-9$，都可能。", "B 中 $2$ 和 $6$ 都是正数，不可能。", "$\\therefore$ 选 B"], why: "题目问“不可能”，就找这个运算有什么限制，限制在 $n$ 上。" },
    { title: "第 (2) 问：按定义计算", work: ["$a=64$，$b=9$", "$m=\\sqrt[3]{64}=4$", "$n=-\\sqrt{9}=-3$", "$\\therefore$ 输出的结果是 $(4,-3)$ 和 $(-3,4)$"], why: "照着例子做：第一个数开立方，第二个数开平方后取相反数，再交换一次顺序。" },
    { title: "第 (3) 问：分清 m 和 n", work: ["输入的是 $(p,q)$，所以 $m=\\sqrt[3]{p}$，$n=-\\sqrt{q}$", "$(-2,5)$ 是 $(m,n)$ 或 $(n,m)$", "$\\because n=-\\sqrt{q}\\le0$，而 $5>0$", "$\\therefore5$ 不是 $n$", "$\\therefore m=5$，$n=-2$"], why: "结果可能交换过顺序，要先确定 $5$ 是哪一个，才能往回算。" },
    { title: "第 (3) 问：求 p 和 q", work: ["$\\because m=\\sqrt[3]{p}$，$m=5$，$\\therefore\\sqrt[3]{p}=5$", "$\\therefore p=5^3=125$（立方根的定义）", "$\\because n=-\\sqrt{q}$，$n=-2$，$\\therefore-\\sqrt{q}=-2$", "$\\therefore\\sqrt{q}=2$", "$\\therefore q=2^2=4$（算术平方根的定义）"], why: "开方反过来是乘方：开立方的用立方还原，开平方的用平方还原。" }],
  crux: 3, end: [4, "$\\therefore p=5^3=125$"],
  check: "把 $(125,4)$ 输入：$\\sqrt[3]{125}=5$，$-\\sqrt{4}=-2$，输出 $(5,-2)$ 和 $(-2,5)$，其中正好有 $(-2,5)$。",
  pitfalls: ["第 (3) 问默认 $m=-2$，$n=5$，列出 $-\\sqrt{q}=5$。算术平方根的相反数不会是正数，这个式子不成立。", "第 (2) 问只写一个结果 $(4,-3)$，漏了 $(-3,4)$。"],
  summary: "新定义题：先把运算规则写成式子，再找规则里的限制（谁不能是正数、谁不能是负数），用限制来判断。" },

"24": { answer: "(1) $2$；(2) $2$ 立方米/小时；(3) $b=38.75$",
  knowledge: [
    { name: "长方体的体积", content: "体积 $=$ 底面积 $\\times$ 高。知道水的体积和底面积，水的高度 $=$ 体积 $\\div$ 底面积。" },
    { name: "从图象读信息", content: "线段上升表示水面在升高，水平的线段表示水面高度不变；转折的地方表示情况变了。" }],
  keys: [
    { q: "以 6 立方米每小时的速度进行注水", m: "注水量 $=6\\times$ 时间，三个小问都要用。", at: [[1, "$6\\times10=60$（立方米）"], [2, "注水量是 $6\\times10=60$（立方米）"], [4, "$6-2=4$（立方米）"]] },
    { q: "甲区域长 $6$ 米，乙区域长 $4$ 米，宽都是 $5$ 米", src: "题图 1", m: "可以算出甲、乙和整个水池的底面积。", at: [[1, "$6\\times5=30$（平方米）"], [2, "$4\\times5\\times2=40$（立方米）"], [3, "$(6+4)\\times5=50$（平方米）"]] },
    { q: "第 $10$ 小时到第 $20$ 小时，水面高度一直是 $a$ 米", src: "题图 2", m: "甲区域的水到了隔板顶端，多出来的水全部流进乙区域，直到乙区域的水也到 $a$ 米。", at: [[2, "这 $10$ 小时里，水从甲区域漫过隔板流进乙区域"]] },
    { q: "以一定的速度往下排水", m: "乙区域有水以后，一边进水一边排水，水量的增加等于进的减去排的。", at: [[2, "排出的水是 $60-40=20$（立方米）"]] },
    { q: "第 $b$ 小时水面高 $3.5$ 米", src: "题图 2", m: "从 $a$ 米升到 $3.5$ 米，能算出这段时间水增加了多少。", at: [[3, "$3.5-2=1.5$（米）"]] }],
  idea: "图象分三段：只注满甲区域、水流进乙区域、两个区域一起上升。每一段都用“增加的水 $=$ 注入的水 $-$ 排出的水”来算。",
  steps: [
    { title: "第 (1) 问：求 a", work: ["$0$～$10$ 小时，水全部在甲区域里。", "甲区域的底面积：$6\\times5=30$（平方米）", "$10$ 小时的注水量：$6\\times10=60$（立方米）", "$a=60\\div30=2$"], why: "图象第一段一直上升到 $a$，说明这段时间只在给甲区域注水，水的体积除以底面积就是高度。" },
    { title: "第 (2) 问：求排水速度", work: ["$10$～$20$ 小时，甲区域水面保持 $2$ 米，说明隔板高 $2$ 米。", "这 $10$ 小时里，水从甲区域漫过隔板流进乙区域，到第 $20$ 小时，乙区域的水面也到了 $2$ 米。", "注水量是 $6\\times10=60$（立方米）", "乙区域留下的水是 $4\\times5\\times2=40$（立方米）", "排出的水是 $60-40=20$（立方米）", "排水速度是 $20\\div10=2$（立方米/小时）"], why: "水平的一段最难懂：甲区域水面不升高，是因为水都流到乙区域去了。流进去的比留下来的多，多的部分就是排掉的。" },
    { title: "第 (3) 问：算 20 小时以后增加的水", work: ["第 $20$ 小时以后，两个区域的水连成一片，一起上升。", "整个水池的底面积：$(6+4)\\times5=50$（平方米）", "水面升高：$3.5-2=1.5$（米）", "增加的水：$50\\times1.5=75$（立方米）"], why: "水面超过隔板以后，隔板不起作用了，底面积要用整个水池的。" },
    { title: "第 (3) 问：求 b", work: ["每小时注水 $6$ 立方米，排水 $2$ 立方米，净增加 $6-2=4$（立方米）", "需要的时间：$75\\div4=18.75$（小时）", "$b=20+18.75=38.75$"], why: "$b$ 是从开始注水算起的时间，所以要在 $20$ 小时的基础上再加。" }],
  crux: 2, end: [4, "$b=20+18.75=38.75$"],
  check: "用总水量检验：注水 $6\\times38.75=232.5$（立方米）；从第 $10$ 小时开始排水，排了 $2\\times(38.75-10)=57.5$（立方米）；池里剩 $232.5-57.5=175$（立方米）。水面高 $3.5$ 米时，池里的水是 $50\\times3.5=175$（立方米），两个数相同。",
  figures: [{ svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 264\" role=\"img\"><line x1=\"56\" y1=\"222\" x2=\"378\" y2=\"222\" stroke=\"#1f2937\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><line x1=\"56\" y1=\"222\" x2=\"56\" y2=\"18\" stroke=\"#1f2937\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><path d=\"M382 222l-8 -3.5v7z M56 14l-3.5 8h7z\" fill=\"#1f2937\"/><line x1=\"56\" y1=\"126\" x2=\"126\" y2=\"126\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"3 3\" stroke-linecap=\"round\"/><line x1=\"126\" y1=\"222\" x2=\"126\" y2=\"126\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"3 3\" stroke-linecap=\"round\"/><line x1=\"196\" y1=\"222\" x2=\"196\" y2=\"126\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"3 3\" stroke-linecap=\"round\"/><line x1=\"56\" y1=\"54\" x2=\"327.2\" y2=\"54\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"3 3\" stroke-linecap=\"round\"/><line x1=\"327.2\" y1=\"222\" x2=\"327.2\" y2=\"54\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"3 3\" stroke-linecap=\"round\"/><line x1=\"56\" y1=\"222\" x2=\"126\" y2=\"126\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><line x1=\"126\" y1=\"126\" x2=\"196\" y2=\"126\" stroke=\"#e11d48\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><line x1=\"196\" y1=\"126\" x2=\"351.8\" y2=\"40.6\" stroke=\"#16a34a\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><text x=\"47\" y=\"236.5\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\">0</text><text x=\"126\" y=\"239.5\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\">10</text><text x=\"196\" y=\"239.5\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\">20</text><text x=\"327.2\" y=\"239\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">b</text><text x=\"44\" y=\"130\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">a</text><text x=\"40\" y=\"58.5\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\">3.5</text><text x=\"66\" y=\"21.5\" fill=\"#1f2937\" text-anchor=\"start\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\">y（米）</text><text x=\"388\" y=\"255.5\" fill=\"#1f2937\" text-anchor=\"end\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\">x（小时）</text><text x=\"102.9\" y=\"204.9\" fill=\"#2563eb\" text-anchor=\"middle\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\">注甲</text><text x=\"161\" y=\"118.5\" fill=\"#e11d48\" text-anchor=\"middle\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\">流入乙</text><text x=\"245\" y=\"74.9\" fill=\"#16a34a\" text-anchor=\"middle\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\">一起上升</text></svg>", caption: "图象的三段各表示什么：转折点在第 $10$ 小时和第 $20$ 小时", legend: [{ color: "#2563eb", style: "solid", label: "$0$～$10$ 小时：只有甲区域进水，水面升到 $2$ 米" }, { color: "#e11d48", style: "solid", label: "$10$～$20$ 小时：水流进乙区域，甲区域水面不变" }, { color: "#16a34a", style: "solid", label: "$20$ 小时以后：两个区域的水面一起上升" }] }],
  pitfalls: ["第 (3) 问忘了乙区域一直在排水，用 $75\\div6=12.5$，得 $b=32.5$。每小时只净增加 $4$ 立方米。", "第 (3) 问仍用甲区域的底面积 $30$ 平方米。水面超过隔板后，要用整个水池的 $50$ 平方米。", "算出 $18.75$ 就当成 $b$，忘了加前面的 $20$ 小时。"],
  summary: "注水图象题：按转折点分段，弄清每一段水在哪里、底面积是多少，再用“增加的水 $=$ 注入的水 $-$ 排出的水”。" },

"25": { answer: "(1) $60$，$120$；(2) $\\angle BFC=80^\\circ$；(3) $AB^2=4-2\\sqrt{3}$",
  knowledge: [
    { name: "轴对称的性质", content: "成轴对称的两个图形全等，对应边相等，对应角相等。" },
    { name: "三角形内角和", content: "三角形三个内角的和是 $180^\\circ$。" },
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。" }],
  keys: [
    { q: "以 △ABC 的边 AB，AC 所在直线为对称轴", m: "$\\triangle ABD$ 和 $\\triangle AEC$ 都与 $\\triangle ABC$ 全等，对应的边和角都相等。", at: [[1, "$\\because\\triangle ABD$ 与 $\\triangle ABC$ 关于 $AB$ 对称"], [2, "$\\therefore\\angle DBC=2\\angle ABC$"], [4, "$CE=CB=2$"], [5, "$AE=AB$"]] },
    { q: "点 D，E 重合", m: "$BD$ 和 $CE$ 有了公共端点，与 $BC$ 围成一个三角形；三个等角绕 $A$ 拼成一周。", at: [[1, "$\\because$ 点 $D$，$E$ 重合"]] },
    { q: "∠BAC = 130°", m: "可以求出 $\\angle ABC+\\angle ACB$。", at: [[2, "$\\angle ABC+\\angle ACB=180^\\circ-130^\\circ=50^\\circ$"]] },
    { q: "∠BAC = 135°", m: "用第 (2) 问的办法得到 $\\angle BFC=90^\\circ$；还能算出 $\\angle BAE=90^\\circ$。", at: [[3, "$\\angle ABC+\\angle ACB=180^\\circ-135^\\circ=45^\\circ$"], [5, "$\\angle BAE=360^\\circ-135^\\circ-135^\\circ=90^\\circ$"]] },
    { q: "BF = DF = 1", m: "$BD=1+1=2$，而 $BD=BC$，所以 $BC=2$。", at: [[4, "$BD=BF+DF=1+1=2$"], [6, "$BE^2=BF^2+EF^2$"]] },
    { goal: true, q: "AB² 的值", m: "找一个以 $AB$ 为边的直角三角形，用勾股定理。" }],
  idea: "三个小问都从“对称得到相等的边和角”出发。第 (3) 问连接 $BE$：$\\triangle ABE$ 和 $\\triangle BFE$ 都是直角三角形，并且有公共的斜边 $BE$。在 $\\triangle BFE$ 中算出 $BE^2$，就能求 $AB^2$。",
  steps: [
    { title: "第 (1) 问：由对称得到等边和等角", work: ["$\\because\\triangle ABD$ 与 $\\triangle ABC$ 关于 $AB$ 对称", "$\\therefore BD=BC$，$\\angle BAD=\\angle BAC$（轴对称的性质）", "$\\because\\triangle AEC$ 与 $\\triangle ABC$ 关于 $AC$ 对称", "$\\therefore CE=CB$，$\\angle CAE=\\angle BAC$（轴对称的性质）", "$\\because$ 点 $D$，$E$ 重合", "$\\therefore CD=CE$，$\\angle CAD=\\angle CAE=\\angle BAC$", "$\\therefore BD=BC=CD$，$\\triangle BCD$ 是等边三角形（三条边都相等）", "$\\therefore\\angle BDC=60^\\circ$（等边三角形的每个角都是 $60^\\circ$）", "$\\angle BAC+\\angle BAD+\\angle CAD=360^\\circ$（周角的定义）", "这三个角都等于 $\\angle BAC$，$\\therefore3\\angle BAC=360^\\circ$，$\\angle BAC=120^\\circ$"], why: "$D$、$E$ 重合后，$BD$、$CE$ 都等于 $BC$，三条边相等，就想到等边三角形；围着点 $A$ 的三个角也都相等。" },
    { title: "第 (2) 问：求 ∠BFC", work: ["在 $\\triangle ABC$ 中，$\\angle ABC+\\angle ACB=180^\\circ-130^\\circ=50^\\circ$（三角形内角和）", "由对称得 $\\angle ABD=\\angle ABC$，$\\angle ACE=\\angle ACB$", "$\\therefore\\angle DBC=2\\angle ABC$，$\\angle ECB=2\\angle ACB$", "$\\therefore\\angle DBC+\\angle ECB=2(\\angle ABC+\\angle ACB)=2\\times50^\\circ=100^\\circ$", "在 $\\triangle FBC$ 中，$\\angle BFC=180^\\circ-100^\\circ=80^\\circ$（三角形内角和）"], why: "$\\angle BFC$ 在 $\\triangle FBC$ 里，只要知道另外两个角的和，不用分别求出每个角。" },
    { title: "第 (3) 问：求出∠BFC 是直角", work: ["$\\angle ABC+\\angle ACB=180^\\circ-135^\\circ=45^\\circ$（三角形内角和）", "$\\angle FBC+\\angle FCB=2\\times45^\\circ=90^\\circ$（和第 (2) 问一样，对称后角变成 $2$ 倍）", "$\\therefore\\angle BFC=180^\\circ-90^\\circ=90^\\circ$（三角形内角和）"], why: "把第 (2) 问的 $130^\\circ$ 换成 $135^\\circ$ 再算一遍，得到直角，就能用勾股定理。" },
    { title: "第 (3) 问：求 CF 和 EF", work: ["$BD=BF+DF=1+1=2$", "$\\therefore BC=BD=2$（轴对称的性质）", "在 $\\mathrm{Rt}\\triangle BFC$ 中，$CF^2=BC^2-BF^2=2^2-1^2=3$（勾股定理）", "$\\therefore CF=\\sqrt{3}$", "$CE=CB=2$（轴对称的性质）", "$\\therefore EF=CE-CF=2-\\sqrt{3}$"], why: "$BF$ 是 $1$，$BC$ 又能用对称求出来，直角三角形 $BFC$ 的第三边就能算；再用 $CE=CB$ 求出 $EF$。" },
    { title: "第 (3) 问：连接 BE，找到 AB 与 BE 的关系", work: ["连接 $BE$（图中红色虚线）。", "由对称得 $\\angle CAE=\\angle BAC=135^\\circ$，$AE=AB$", "$\\angle BAE=360^\\circ-135^\\circ-135^\\circ=90^\\circ$（周角的定义）", "在 $\\mathrm{Rt}\\triangle ABE$ 中，$BE^2=AB^2+AE^2=2AB^2$（勾股定理）"], why: "要求的是 $AB^2$，就找含 $AB$ 的直角三角形。$135^\\circ+135^\\circ=270^\\circ$，一周还剩 $90^\\circ$，正好是 $\\angle BAE$。" },
    { title: "第 (3) 问：求 AB²", work: ["$\\because\\angle BFC=90^\\circ$，点 $C$，$F$，$E$ 在同一直线上", "$\\therefore\\angle BFE=180^\\circ-90^\\circ=90^\\circ$（平角的定义）", "在 $\\mathrm{Rt}\\triangle BFE$ 中，$BE^2=BF^2+EF^2$（勾股定理）", "$BE^2=1^2+(2-\\sqrt{3})^2$", "$=1+4-4\\sqrt{3}+3$（完全平方公式）", "$=8-4\\sqrt{3}$", "$\\because BE^2=2AB^2$", "$\\therefore2AB^2=8-4\\sqrt{3}$", "$\\therefore AB^2=4-2\\sqrt{3}$"], why: "$BE$ 是两个直角三角形的公共斜边，在 $\\triangle BFE$ 里两条直角边都知道，先算出 $BE^2$，再除以 $2$。" }],
  crux: 5, end: [6, "$\\therefore AB^2=4-2\\sqrt{3}$"],
  figures: [{ svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 284\" role=\"img\"><polygon points=\"131.1,205.1 50,252 84.3,124\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"50,252 114,141.1 84.3,124\" fill=\"#16a34a\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"131.1,205.1 50,252 306,252\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><line x1=\"50\" y1=\"252\" x2=\"178\" y2=\"30.3\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"178\" y1=\"30.3\" x2=\"131.1\" y2=\"205.1\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"131.1\" y1=\"205.1\" x2=\"84.3\" y2=\"124\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"84.3\" y1=\"124\" x2=\"306\" y2=\"252\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"252\" x2=\"84.3\" y2=\"124\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/><polyline points=\"109.5,148.9 117.3,153.4 121.8,145.6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><polyline points=\"123.4,209.6 118.9,201.9 126.6,197.4\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.3\"/><line x1=\"88.1\" y1=\"224.2\" x2=\"93.1\" y2=\"232.9\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"119.1\" y1=\"174.2\" x2=\"110.4\" y2=\"179.2\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><text x=\"144.1\" y=\"202.1\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">A</text><text x=\"37\" y=\"262\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">B</text><text x=\"319\" y=\"262\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">C</text><text x=\"190\" y=\"29.3\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">D</text><text x=\"78.3\" y=\"116\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">E</text><text x=\"110\" y=\"131.1\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\">F</text><text x=\"136\" y=\"86.2\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\">1</text><text x=\"178\" y=\"269.5\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\">2</text><text x=\"91\" y=\"206.1\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\">1</text></svg>", caption: "第 (3) 问：连接 $BE$，$\\triangle ABE$ 和 $\\triangle BFE$ 都是以 $BE$ 为斜边的直角三角形", legend: [{ color: "#e11d48", style: "dash", label: "连接的线段 $BE$" }, { color: "#2563eb", style: "fill", label: "$\\mathrm{Rt}\\triangle ABE$，$AE=AB$" }, { color: "#16a34a", style: "fill", label: "$\\mathrm{Rt}\\triangle BFE$，$BF=1$，$EF=2-\\sqrt{3}$" }] }],
  pitfalls: ["第 (2) 问用 $\\angle BFC=180^\\circ-50^\\circ=130^\\circ$，忘了对称后 $\\angle DBC$、$\\angle ECB$ 都是原来角的 $2$ 倍。", "第 (3) 问展开 $(2-\\sqrt{3})^2$ 时漏掉中间的 $-4\\sqrt{3}$，写成 $4+3$ 或 $4-3$。"],
  summary: "以边为对称轴的题：先写出对称后相等的边和角；求线段的平方，就找含这条线段的直角三角形，几个直角三角形有公共边时用公共边连起来。" }
} };
