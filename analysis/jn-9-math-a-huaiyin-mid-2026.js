/* 2026年11月济南市槐荫区九年级（上）期中数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-huaiyin-mid-2026"] = { q: {
"1": {
  answer: "B",
  knowledge: [
    { name: "比例的基本性质", content: "如果 $\\dfrac{a}{b}=\\dfrac{c}{d}$（$b$、$d$ 都不等于 0），那么 $ad=bc$。左边的分子乘右边的分母，等于左边的分母乘右边的分子。要把比例式改写成乘法等式时用它。" }],
  keys: [
    { q: "x/y = 3/2", m: "两个分数相等，可以交叉相乘，变成乘法等式。", at: [[1, "$\\because\\dfrac{x}{y}=\\dfrac{3}{2}$"]] },
    { goal: true, q: "正确的是", m: "找出由这个比例式一定能推出来的那个式子。" }],
  idea: "选项 A、B 都是乘法等式，所以先把题目的比例式交叉相乘，再和选项比。",
  steps: [
    { title: "交叉相乘", work: ["$\\because\\dfrac{x}{y}=\\dfrac{3}{2}$", "$\\therefore x\\times2=y\\times3$（比例的基本性质）", "即 $2x=3y$"], why: "$x$ 是左边的分子，要乘右边的分母 $2$；$y$ 是左边的分母，要乘右边的分子 $3$。" }],
  end: [1, "$2x=3y$"],
  options: [
    { key: "A", correct: false, reason: "把上面的 $x$ 和上面的 $3$ 乘在了一起。$3x=2y$ 变回比例是 $\\dfrac{x}{y}=\\dfrac{2}{3}$，和题目正好颠倒。" },
    { key: "B", correct: true, reason: "交叉相乘得到的就是 $2x=3y$。" },
    { key: "C", correct: false, reason: "把 $x$ 当成 $3$、$y$ 当成 $2$ 才会得到 $6$。取 $x=6$、$y=4$，比值也是 $\\dfrac{3}{2}$，但是 $xy=24$。" },
    { key: "D", correct: false, reason: "比值是 $\\dfrac{3}{2}$ 的数有很多对，例如 $x=6$、$y=4$，所以 $x$ 不一定是 $3$，$y$ 不一定是 $2$。" }],
  check: "取 $x=6$、$y=4$，它们的比是 $\\dfrac{3}{2}$。这时 $2x=12$，$3y=12$，两边相等。",
  pitfalls: ["乘的时候没有交叉，把分子乘分子、分母乘分母，就会错选 A。"],
  summary: "看到两个分数相等，先交叉相乘，再和选项比较；拿不准时，取一组符合条件的数代进去试。" },

"2": {
  answer: "A",
  knowledge: [
    { name: "勾股定理", content: "直角三角形中，两条直角边的平方和等于斜边的平方。知道两条边，求第三条边时用。" },
    { name: "余弦的定义", content: "在直角三角形中，锐角 $A$ 的余弦 $\\cos A=\\dfrac{\\angle A\\text{ 的邻边}}{\\text{斜边}}$。邻边是夹着 $\\angle A$ 的那条直角边。" }],
  keys: [
    { q: "∠C = 90°", m: "说明 $\\triangle ABC$ 是直角三角形，$90^\\circ$ 角对着的边 $AB$ 是斜边。", at: [[1, "$\\because\\angle C=90^\\circ$"]] },
    { q: "AC = 5，BC = 12", m: "这是两条直角边，用勾股定理能求出斜边 $AB$。", at: [[1, "$\\because AC=5$，$BC=12$"]] },
    { goal: true, q: "cos A 的值", m: "要找 $\\angle A$ 的邻边 $AC$ 与斜边 $AB$ 的比。" }],
  idea: "求 $\\cos A$ 要用斜边 $AB$，题目没有给，所以先求 $AB$，再求比值。",
  steps: [
    { title: "用勾股定理求斜边 $AB$", work: ["$\\because\\angle C=90^\\circ$", "$\\therefore AB^2=AC^2+BC^2$（勾股定理）", "$\\because AC=5$，$BC=12$", "$\\therefore AB^2=5^2+12^2=169$（代入）", "$\\therefore AB=\\sqrt{169}=13$（边长是正数）"], why: "余弦的分母是斜边，斜边不知道就写不出余弦。" },
    { title: "写出 $\\cos A$", work: ["$\\because\\angle A$ 的邻边是 $AC$，斜边是 $AB$", "$\\therefore\\cos A=\\dfrac{AC}{AB}=\\dfrac{5}{13}$（余弦的定义）"], why: "$\\angle A$ 由 $AC$ 和 $AB$ 两条边夹成，$AB$ 是斜边，所以 $AC$ 是邻边。" }],
  crux: 1,
  end: [2, "$\\therefore\\cos A=\\dfrac{AC}{AB}=\\dfrac{5}{13}$"],
  options: [
    { key: "A", correct: true, reason: "邻边 $AC$ 是 $5$，斜边 $AB$ 是 $13$。" },
    { key: "B", correct: false, reason: "用了 $\\angle A$ 的对边 $BC=12$ 除以斜边，求出的是 $\\sin A$。" },
    { key: "C", correct: false, reason: "用了 $\\angle A$ 的对边 $BC$ 除以邻边 $AC$，求出的是 $\\tan A$。" },
    { key: "D", correct: false, reason: "用了 $AC$ 除以 $BC$，求出的是 $\\tan B$，没有用到斜边。" }],
  pitfalls: ["把邻边和对边弄反，会把 $\\cos A$ 算成 $\\dfrac{12}{13}$。先找出斜边，再看哪条直角边夹着 $\\angle A$。"],
  summary: "求锐角的三角函数值：先用勾股定理把三条边补齐，再按“正弦对比斜、余弦邻比斜、正切对比邻”写比值。" },

"3": {
  answer: "B",
  knowledge: [
    { name: "相似三角形的周长比和面积比", content: "相似三角形的周长比等于相似比，面积比等于相似比的平方。知道面积比，先开平方得到相似比，再得周长比。" }],
  keys: [
    { q: "△ABC ∽ △DEF", m: "两个三角形相似，才能用“面积比等于相似比的平方”。", at: [[1, "$\\because\\triangle ABC\\sim\\triangle DEF$"]] },
    { q: "面积比为 4 : 9", m: "这是相似比平方以后的结果，要开平方才能回到相似比。", at: [[1, "面积比为 $4:9$"]] },
    { goal: true, q: "周长比", m: "周长比等于相似比，求出相似比就行。" }],
  idea: "先由面积比开平方得到相似比，相似比就是周长比。",
  steps: [
    { title: "由面积比求周长比", work: ["设 $\\triangle ABC$ 与 $\\triangle DEF$ 的相似比为 $k$（对应边的比，$k>0$）", "$\\because\\triangle ABC\\sim\\triangle DEF$，面积比为 $4:9$", "$\\therefore k^2=\\dfrac{4}{9}$（相似三角形的面积比等于相似比的平方）", "$\\therefore k=\\dfrac{2}{3}$（$k$ 是正数，两边开平方）", "$\\therefore$ 周长比为 $2:3$（相似三角形的周长比等于相似比）"], why: "周长和边长一样是长度，面积是长度乘长度，所以面积比要开平方才变成周长比。" }],
  end: [1, "周长比为 $2:3$"],
  options: [
    { key: "A", correct: false, reason: "把面积比直接当成了周长比，没有开平方。" },
    { key: "B", correct: true, reason: "$4$ 和 $9$ 都开平方，得到 $2:3$。" },
    { key: "C", correct: false, reason: "顺序写反了。$3:2$ 是 $\\triangle DEF$ 与 $\\triangle ABC$ 的周长比。" },
    { key: "D", correct: false, reason: "只把 $9$ 开平方得 $3$，忘了把 $4$ 也开平方。" }],
  pitfalls: ["看到面积比 $4:9$ 就直接写周长比 $4:9$，会错选 A。"],
  summary: "相似图形中，长度的比（边、高、周长）等于相似比，面积的比等于相似比的平方。" },

"4": {
  answer: "D",
  knowledge: [
    { name: "平行线分线段成比例的推论", content: "平行于三角形一边的直线截其他两边，所得的对应线段成比例。图中 $DE\\parallel BC$，就有 $\\dfrac{AD}{DB}=\\dfrac{AE}{EC}$。" }],
  keys: [
    { q: "DE ∥ BC", m: "有平行线，$AB$ 和 $AC$ 两条边就被分成相同的比。", at: [[1, "$\\because DE\\parallel BC$"]] },
    { q: "AD/DB = 3/2", m: "右边的 $AE$ 与 $EC$ 的比也是 $\\dfrac{3}{2}$。", at: [[1, "$\\because\\dfrac{AD}{DB}=\\dfrac{3}{2}$"]] },
    { q: "AE = 18", m: "知道比值和 $AE$，就能求出 $EC$。", at: [[1, "$AE=18$"]] },
    { goal: true, q: "EC 的长", m: "$EC$ 与 $AE$ 都在 $AC$ 上，用两段的比来求。" }],
  idea: "由平行线得到 $AE$ 与 $EC$ 的比，代入 $AE=18$ 解方程。",
  steps: [
    { title: "写出比例式并代入", work: ["$\\because DE\\parallel BC$", "$\\therefore\\dfrac{AD}{DB}=\\dfrac{AE}{EC}$（平行于三角形一边的直线截其他两边，所得的对应线段成比例）", "$\\because\\dfrac{AD}{DB}=\\dfrac{3}{2}$，$AE=18$", "$\\therefore\\dfrac{3}{2}=\\dfrac{18}{EC}$（代入）"], why: "$AD$ 和 $AE$ 都是靠近顶点 $A$ 的一段，写在分子；$DB$ 和 $EC$ 都是靠近 $BC$ 的一段，写在分母。" },
    { title: "解方程求 $EC$", work: ["交叉相乘，得 $3EC=36$（$2\\times18=36$）", "两边除以 $3$，得 $EC=12$"], why: "未知的 $EC$ 在分母里，交叉相乘以后就没有分母了。" }],
  crux: 1,
  end: [2, "$EC=12$"],
  options: [
    { key: "A", correct: false, reason: "$AE$ 占 $3$ 份，$EC$ 占 $2$ 份，所以 $EC$ 一定比 $AE=18$ 短，不可能是 $25$。" },
    { key: "B", correct: false, reason: "$22.5$ 比 $AE=18$ 大，而 $EC$ 应该比 $AE$ 短。" },
    { key: "C", correct: false, reason: "$18\\div3=6$ 只是 $1$ 份的长，$EC$ 占 $2$ 份。" },
    { key: "D", correct: true, reason: "$AE$ 与 $EC$ 的比是 $18:12$，约分后就是 $3:2$。" }],
  pitfalls: ["只算出 $1$ 份是 $6$ 就停下来，会错选 C。"],
  summary: "三角形里有一条边的平行线，就写“左边上段比下段等于右边上段比下段”，再代入求未知的一段。" },

"5": {
  answer: "C",
  knowledge: [
    { name: "二次函数的顶点式", content: "$y=a(x-h)^2+k$（$a\\neq0$）的顶点是 $(h,k)$，对称轴是直线 $x=h$。$a>0$ 时开口向上，对称轴左边 $y$ 随 $x$ 的增大而减小，右边 $y$ 随 $x$ 的增大而增大；$a<0$ 时相反。" }],
  keys: [
    { q: "y = 5(x - 1)² + 2", m: "这是顶点式，可以直接读出开口方向、顶点和对称轴。", at: [[1, "把 $y=5(x-1)^2+2$ 与 $y=a(x-h)^2+k$ 对照"]] },
    { goal: true, q: "不正确的是", m: "要选说错的那一项，三个说对的都不选。" }],
  idea: "先从顶点式读出 $a$、$h$、$k$，再用它们判断每一句话。",
  steps: [
    { title: "读出 $a$、$h$、$k$", work: ["把 $y=5(x-1)^2+2$ 与 $y=a(x-h)^2+k$ 对照", "得 $a=5$，$h=1$，$k=2$"], why: "括号里是 $x-1$，和 $x-h$ 对照，$h$ 是 $1$，不是 $-1$。" },
    { title: "判断开口方向", work: ["$\\because a=5>0$", "$\\therefore$ 抛物线开口向上（$a>0$ 时开口向上）", "$\\therefore$ “开口向下”是错的，选 C"], why: "开口方向只由 $a$ 的正负决定。" }],
  crux: 2,
  end: [2, "“开口向下”是错的，选 C"],
  options: [
    { key: "A", correct: false, reason: "这句话是对的，不选。顶点是 $(h,k)$，也就是 $(1,2)$。" },
    { key: "B", correct: false, reason: "这句话是对的，不选。对称轴是直线 $x=h$，也就是直线 $x=1$。" },
    { key: "C", correct: true, reason: "这句话是错的，题目要选错的，所以选它。" },
    { key: "D", correct: false, reason: "这句话是对的，不选。$x<1$ 是对称轴的左边，开口向上时，左边的图象从左到右往下走。" }],
  pitfalls: ["没有看到“不正确”，看见 A 说得对就选了 A。", "把顶点横坐标的符号读反，写成 $(-1,2)$，会误以为 A 是错的。"],
  summary: "遇到顶点式，先写出 $a$、$h$、$k$，再依次看开口、顶点、对称轴、增减性。" },

"6": {
  answer: "A",
  knowledge: [
    { name: "正弦的定义", content: "在直角三角形中，锐角 $\\alpha$ 的正弦 $\\sin\\alpha=\\dfrac{\\alpha\\text{ 的对边}}{\\text{斜边}}$。知道斜边，求对边时用正弦。" }],
  keys: [
    { q: "倾斜角为 α", m: "$\\alpha$ 是斜坡 $AB$ 与水平线的夹角，也就是题图中 $B$ 处的角。", at: [[1, "$\\therefore\\sin\\alpha=\\dfrac{AC}{AB}$（正弦的定义：$\\alpha$ 的对边 $AC$ 比斜边 $AB$）"]] },
    { q: "AB = 300 米", m: "斜坡 $AB$ 对着直角，是斜边。", at: [[1, "$\\because AB=300$"]] },
    { goal: true, q: "下降的高度", m: "就是题图中从 $A$ 竖直向下的虚线的长，它是 $\\alpha$ 的对边。" }],
  idea: "斜坡、水平线、竖直的虚线围成一个直角三角形。知道斜边，要求 $\\alpha$ 的对边，用正弦。",
  steps: [
    { title: "用正弦求高度", work: ["把题图中竖直虚线的下端点记为 $C$，则 $\\angle ACB=90^\\circ$，下降的高度是 $AC$", "$\\therefore\\sin\\alpha=\\dfrac{AC}{AB}$（正弦的定义：$\\alpha$ 的对边 $AC$ 比斜边 $AB$）", "$\\because AB=300$", "$\\therefore AC=AB\\cdot\\sin\\alpha=300\\sin\\alpha$（两边同乘 $AB$，再代入）"], why: "已知的是斜边，要求的是对边，三个三角函数里只有正弦同时含有这两条边。" }],
  end: [1, "$\\therefore AC=AB\\cdot\\sin\\alpha=300\\sin\\alpha$"],
  options: [
    { key: "A", correct: true, reason: "高度是 $\\alpha$ 的对边，等于斜边乘 $\\sin\\alpha$。" },
    { key: "B", correct: false, reason: "$300\\cos\\alpha$ 是 $\\alpha$ 的邻边的长，也就是水平方向移动的距离，不是下降的高度。" },
    { key: "C", correct: false, reason: "正切是对边比邻边，要乘水平距离，不能乘斜边 $300$。" },
    { key: "D", correct: false, reason: "用对边除以 $\\tan\\alpha$ 得到的是邻边，而 $300$ 是斜边，不能这样除。" }],
  pitfalls: ["没有分清 $300$ 米是斜坡的长还是水平距离，就会错用正切。"],
  summary: "先画出直角三角形，标出已知边和要求的边，再选同时含有这两条边的三角函数。" },

"7": {
  answer: "A",
  knowledge: [
    { name: "$y=ax^2$ 的图象", content: "顶点在原点。$a>0$ 时开口向上，$a<0$ 时开口向下。" },
    { name: "一次函数 $y=kx+b$ 的图象", content: "$k>0$ 时从左到右上升，$k<0$ 时从左到右下降；与 $y$ 轴交于 $(0,b)$，$b>0$ 时交点在原点上方，$b<0$ 时交点在原点下方。" }],
  keys: [
    { q: "y = ax²", m: "$a$ 的正负决定抛物线的开口方向。", at: [[1, "$y=ax^2$ 的图象开口向上"], [2, "$y=ax^2$ 的图象开口向下"]] },
    { q: "y = ax + a", m: "$x$ 前面的数和后面的常数是同一个 $a$，所以直线是上升还是下降、直线与 $y$ 轴的交点在哪里，都由 $a$ 决定。", at: [[1, "直线 $y=ax+a$ 从左到右上升，与 $y$ 轴的交点 $(0,a)$ 在原点上方"], [2, "直线 $y=ax+a$ 从左到右下降，与 $y$ 轴的交点 $(0,a)$ 在原点下方"]] },
    { goal: true, q: "在同一坐标系中可能是", m: "两个式子里的 $a$ 是同一个数，所以由两个图象看出的 $a$ 的正负必须一致。" }],
  idea: "$a$ 是正是负没有说，所以分 $a>0$ 和 $a<0$ 两种情况，看两个图象各是什么样子。",
  steps: [
    { title: "看 $a>0$ 时", work: ["$y=ax^2$ 的图象开口向上", "直线 $y=ax+a$ 从左到右上升，与 $y$ 轴的交点 $(0,a)$ 在原点上方", "图 A 正是这样，所以选 A"], why: "开口、升降、交点位置三样都要和 $a>0$ 相符。图解左图就是这种情况。" },
    { title: "看 $a<0$ 时", work: ["$y=ax^2$ 的图象开口向下", "直线 $y=ax+a$ 从左到右下降，与 $y$ 轴的交点 $(0,a)$ 在原点下方", "图 C 的直线上升，图 D 的直线与 $y$ 轴的交点在原点上方，都不符合"], why: "开口向下的图还有 C 和 D，要再检查它们的直线。图解右图是 $a<0$ 时正确的样子。" }],
  crux: 1,
  end: [1, "图 A 正是这样，所以选 A"],
  options: [
    { key: "A", correct: true, reason: "抛物线开口向上，直线上升，直线与 $y$ 轴的交点在原点上方，三样都说明 $a>0$。" },
    { key: "B", correct: false, reason: "抛物线开口向上，说明 $a>0$；直线下降，说明 $a<0$，互相矛盾。" },
    { key: "C", correct: false, reason: "抛物线开口向下，说明 $a<0$；直线上升，说明 $a>0$，互相矛盾。" },
    { key: "D", correct: false, reason: "抛物线开口向下，说明 $a<0$；直线与 $y$ 轴的交点在原点上方，说明 $a>0$，互相矛盾。" }],
  figures: [
    { svg: "<svg viewBox=\"0 0 440 245\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"16.4\" y1=\"165\" x2=\"207.2\" y2=\"165\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M207.2 165L199.2 161.8L199.2 168.2Z\" fill=\"#1f2937\"/><line x1=\"110\" y1=\"210\" x2=\"110\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M110 24L106.8 32L113.2 32Z\" fill=\"#1f2937\"/><text x=\"205.2\" y=\"181\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">x</text><text x=\"98\" y=\"32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">y</text><path d=\"M36.2 38.9L38.7 47.2L41.1 55.2L43.6 62.9L46 70.3L48.5 77.4L51 84.3L53.4 90.9L55.9 97.2L58.3 103.2L60.8 109L63.3 114.4L65.7 119.6L68.2 124.5L70.6 129.1L73.1 133.5L75.6 137.5L78 141.3L80.5 144.8L82.9 148L85.4 151L87.9 153.7L90.3 156L92.8 158.1L95.2 160L97.7 161.5L100.2 162.8L102.6 163.7L105.1 164.4L107.5 164.9L110 165L112.5 164.9L114.9 164.4L117.4 163.7L119.8 162.8L122.3 161.5L124.8 160L127.2 158.1L129.7 156L132.1 153.7L134.6 151L137.1 148L139.5 144.8L142 141.3L144.4 137.5L146.9 133.5L149.4 129.1L151.8 124.5L154.3 119.6L156.7 114.4L159.2 109L161.7 103.2L164.1 97.2L166.6 90.9L169 84.3L171.5 77.4L174 70.3L176.4 62.9L178.9 55.2L181.3 47.2L183.8 38.9\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><line x1=\"41.6\" y1=\"192\" x2=\"189.2\" y2=\"69\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><text x=\"100\" y=\"180\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">O</text><circle cx=\"110\" cy=\"135\" r=\"3\" fill=\"#e11d48\"/><text x=\"101\" y=\"135\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">a</text><circle cx=\"74\" cy=\"165\" r=\"3\" fill=\"#e11d48\"/><text x=\"68\" y=\"159\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">−1</text><text x=\"110\" y=\"237\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">a > 0</text><line x1=\"236.4\" y1=\"75\" x2=\"427.2\" y2=\"75\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M427.2 75L419.2 71.8L419.2 78.2Z\" fill=\"#1f2937\"/><line x1=\"330\" y1=\"216\" x2=\"330\" y2=\"18\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M330 18L326.8 26L333.2 26Z\" fill=\"#1f2937\"/><text x=\"425.2\" y=\"91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">x</text><text x=\"318\" y=\"26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">y</text><path d=\"M256.2 201.1L258.7 192.8L261.1 184.8L263.6 177.1L266 169.7L268.5 162.6L271 155.7L273.4 149.1L275.9 142.8L278.3 136.8L280.8 131L283.3 125.6L285.7 120.4L288.2 115.5L290.6 110.9L293.1 106.5L295.6 102.5L298 98.7L300.5 95.2L302.9 92L305.4 89L307.9 86.3L310.3 84L312.8 81.9L315.2 80L317.7 78.5L320.2 77.2L322.6 76.3L325.1 75.6L327.5 75.1L330 75L332.5 75.1L334.9 75.6L337.4 76.3L339.8 77.2L342.3 78.5L344.8 80L347.2 81.9L349.7 84L352.1 86.3L354.6 89L357.1 92L359.5 95.2L362 98.7L364.4 102.5L366.9 106.5L369.4 110.9L371.8 115.5L374.3 120.4L376.7 125.6L379.2 131L381.7 136.8L384.1 142.8L386.6 149.1L389 155.7L391.5 162.6L394 169.7L396.4 177.1L398.9 184.8L401.3 192.8L403.8 201.1\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><line x1=\"261.6\" y1=\"48\" x2=\"409.2\" y2=\"171\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><text x=\"320\" y=\"70\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">O</text><circle cx=\"330\" cy=\"105\" r=\"3\" fill=\"#e11d48\"/><text x=\"339\" y=\"107\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">a</text><circle cx=\"294\" cy=\"75\" r=\"3\" fill=\"#e11d48\"/><text x=\"290\" y=\"90\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">−1</text><text x=\"330\" y=\"237\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">a < 0</text></svg>", caption: "左图是 $a>0$ 的情况，右图是 $a<0$ 的情况。直线都经过点 $(-1,0)$，因为 $x=-1$ 时 $-a+a=0$。", legend: [{ color: "#1f2937", style: "solid", label: "抛物线 $y=ax^2$" }, { color: "#e11d48", style: "solid", label: "直线 $y=ax+a$" }] }],
  pitfalls: ["只看直线的升降，没有看直线与 $y$ 轴的交点，会把图 D 当成对的。"],
  summary: "两个函数含同一个字母时，先由一个图象判断字母的正负，再看另一个图象是否相符。" },

"8": {
  answer: "D",
  knowledge: [
    { name: "同角的余角相等", content: "如果 $\\angle1+\\angle3=90^\\circ$，$\\angle2+\\angle3=90^\\circ$，那么 $\\angle1=\\angle2$。图中有好几个直角时，常用它找相等的角。" },
    { name: "相似三角形的判定（两角）", content: "两角分别相等的两个三角形相似。相似以后，对应边成比例。" }],
  keys: [
    { q: "矩形 ABCD", m: "矩形的四个角都是 $90^\\circ$，对边相等。", at: [[1, "$\\because$ 四边形 $ABCD$ 是矩形"], [2, "$\\because$ 矩形的对边相等"]] },
    { q: "AB = 6，AD = 8", m: "对边 $CD=AB=6$，$BC=AD=8$。", at: [[2, "$\\therefore CD=AB=6$，$BC=AD=8$"]] },
    { q: "CE ⊥ BD", m: "$\\triangle CDF$ 是直角三角形，由此能找到一对相等的角。", at: [[1, "$\\because CE\\perp BD$，垂足为 $F$"]] },
    { goal: true, q: "AE 的长", m: "$AE=AD-DE$，所以先求 $DE$。" }],
  idea: "先证明 $\\triangle CDE$ 与 $\\triangle BCD$ 相似，求出 $DE$，再用 $AD$ 减去 $DE$。",
  steps: [
    { title: "证明 $\\triangle CDE\\sim\\triangle BCD$", work: ["$\\because$ 四边形 $ABCD$ 是矩形", "$\\therefore\\angle CDE=\\angle BCD=90^\\circ$（矩形的四个角都是直角）", "$\\therefore\\angle CBD+\\angle CDB=90^\\circ$（直角三角形的两个锐角互余）", "$\\because CE\\perp BD$，垂足为 $F$（题图中 $CE$ 与 $BD$ 的交点）", "$\\therefore\\angle DCE+\\angle CDB=90^\\circ$（在 $\\triangle CDF$ 中，直角三角形的两个锐角互余）", "$\\therefore\\angle DCE=\\angle CBD$（同角的余角相等）", "$\\therefore\\triangle CDE\\sim\\triangle BCD$（两角分别相等的两个三角形相似）"], why: "$DE$ 是 $\\triangle CDE$ 的边，$\\triangle BCD$ 的两条直角边都知道，所以把这两个三角形联系起来。" },
    { title: "求 $DE$", work: ["$\\because$ 矩形的对边相等", "$\\therefore CD=AB=6$，$BC=AD=8$", "$\\because\\triangle CDE\\sim\\triangle BCD$", "$\\therefore\\dfrac{DE}{CD}=\\dfrac{CD}{BC}$（相似三角形的对应边成比例）", "$\\therefore\\dfrac{DE}{6}=\\dfrac{6}{8}$（代入）", "$\\therefore DE=\\dfrac{9}{2}$（两边同乘 $6$）"], why: "$DE$ 对着 $\\angle DCE$，$CD$ 对着 $\\angle CBD$，这两个角相等，所以 $DE$ 与 $CD$ 是对应边。" },
    { title: "求 $AE$", work: ["$AE=AD-DE=8-\\dfrac{9}{2}=\\dfrac{7}{2}$"], why: "点 $E$ 在 $AD$ 上，$AE$ 与 $DE$ 合起来就是 $AD$。" }],
  crux: 1,
  end: [3, "$AE=AD-DE=8-\\dfrac{9}{2}=\\dfrac{7}{2}$"],
  options: [
    { key: "A", correct: false, reason: "$CE\\perp BD$ 时，$\\dfrac{DE}{CD}=\\dfrac{CD}{BC}=\\dfrac{3}{4}$。如果 $AE=3$，那么 $DE=5$，$\\dfrac{DE}{CD}=\\dfrac{5}{6}$，不等于 $\\dfrac{3}{4}$。" },
    { key: "B", correct: false, reason: "这是把 $E$ 当成了 $AD$ 的中点。题目没有说 $E$ 是中点。" },
    { key: "C", correct: false, reason: "$2\\sqrt3\\approx3.46$，和正确结果很接近，但是不相等。不能看图估计，要用比例式算。" },
    { key: "D", correct: true, reason: "由相似求出 $DE=\\dfrac{9}{2}$，再用 $8$ 去减。" }],
  pitfalls: ["求出 $DE=\\dfrac{9}{2}$ 就当成答案，忘了题目问的是 $AE$。"],
  summary: "矩形中遇到两条线垂直，先用“同角的余角相等”找等角，再证相似、列比例。" },

"9": {
  answer: "C",
  knowledge: [
    { name: "黄金分割", content: "点 $C$ 把线段 $AB$ 分成 $AC$、$BC$ 两段（$AC>BC$），如果 $\\dfrac{AC}{AB}=\\dfrac{BC}{AC}$，就说点 $C$ 是 $AB$ 的黄金分割点。记法：长段比全长，等于短段比长段。" }],
  keys: [
    { q: "AC/AB = BC/AC", m: "说明 $C$ 是 $AB$ 的黄金分割点，$AC$ 是长段，$BC$ 是短段。", at: [[1, "$\\because\\dfrac{AC}{AB}=\\dfrac{BC}{AC}$"], [3, "$\\because\\dfrac{AC}{AB}=\\dfrac{BC}{AC}$"]] },
    { q: "五角星", m: "题图是正五角星，五条长线段相等，而且每一条都被分成同样的三段。", at: [[2, "$\\because$ 正五角星的五条长线段 $AB$、$AG$、$KG$、$KE$、$BE$ 相等，被交点分成的三段也对应相等"]] },
    { goal: true, q: "错误的是", m: "四个式子里有三个成立，要选不成立的那一个。" }],
  idea: "先把 $AB$ 上的黄金分割用到其他长线段上，判断 A、B、D；再单独看 C 需要什么条件才成立。",
  steps: [
    { title: "看懂题目给的比例式", work: ["$\\because\\dfrac{AC}{AB}=\\dfrac{BC}{AC}$", "$\\therefore$ 点 $C$ 是 $AB$ 的黄金分割点，$AC$ 是长段，$BC$ 是短段（黄金分割的定义）"], why: "“长段比全长，等于短段比长段”就是黄金分割的样子。" },
    { title: "用到其他长线段上", work: ["$\\because$ 正五角星的五条长线段 $AB$、$AG$、$KG$、$KE$、$BE$ 相等，被交点分成的三段也对应相等（每条长线段靠两端的两段一样长）", "$\\therefore$ 点 $D$ 是 $AG$ 的黄金分割点，$DG$ 是长段，$AD$ 是短段（$AG$ 的分法与 $AB$ 相同）", "$\\therefore$ 点 $L$ 是 $AB$ 的黄金分割点，$BL$ 是长段，$AL$ 是短段（$AL=BC$，所以 $BL=AC$）", "$\\therefore$ 点 $C$ 是 $KG$ 的黄金分割点，$CG$ 是长段，$CK$ 是短段（$KG$ 的分法与 $AB$ 相同）"], why: "选项里的线段在 $AG$、$AB$、$KG$ 上，这三条长线段的分法都一样。" },
    { title: "判断选项 C", work: ["$\\dfrac{AD}{AF}$ 与 $\\dfrac{DF}{AF}$ 的分母都是 $AF$，要相等，必须 $AD=DF$", "$AD$ 是 $AG$ 上靠端点的一段，和 $AL$、$BC$ 一样长，设为 $m$；$DF$ 是 $AG$ 的中间一段，和 $LC$ 一样长，设为 $n$", "这样 $AC=m+n$，$AB=2m+n$", "$\\because\\dfrac{AC}{AB}=\\dfrac{BC}{AC}$", "$\\therefore AC^2=AB\\cdot BC$（比例的基本性质）", "$\\therefore(m+n)^2=(2m+n)m$（代入）", "去括号，得 $m^2+2mn+n^2=2m^2+mn$", "移项、合并，得 $m^2-n^2=mn$", "$\\because mn>0$", "$\\therefore m^2>n^2$，$m>n$（$m$、$n$ 都是正数）", "$\\therefore AD>DF$，选项 C 的式子不成立"], why: "C 的两个分数分母相同，只要比较分子 $AD$ 和 $DF$ 就能判断。" }],
  crux: 3,
  end: [3, "$\\therefore AD>DF$，选项 C 的式子不成立"],
  options: [
    { key: "A", correct: false, reason: "这个式子成立，不选。在 $AG$ 上，短段 $AD$ 比长段 $DG$，等于长段 $DG$ 比全长 $AG$。" },
    { key: "B", correct: false, reason: "这个式子成立，不选。左边 $\\dfrac{AC}{AB}$ 是长段比全长，右边 $\\dfrac{AL}{BL}$ 是短段比长段，这两个比相等。" },
    { key: "C", correct: true, reason: "这个式子不成立，题目要选错误的，所以选它。要让这个式子成立，必须 $AD=DF$，但是靠端点的 $AD$ 比中间的 $DF$ 长。" },
    { key: "D", correct: false, reason: "这个式子成立，不选。在 $KG$ 上，短段 $CK$ 比长段 $CG$，等于长段 $CG$ 比全长 $KG$。" }],
  pitfalls: ["看到四个式子都像黄金分割，就不去看分子分母是哪条线段。C 的两个分母都是 $AF$，和“短比长等于长比全长”的样子不同。"],
  summary: "判断黄金分割的比例式，先在图上找出全长、长段、短段，再看是不是“短段比长段等于长段比全长”。" },

"10": {
  answer: "C",
  knowledge: [
    { name: "$a$、$b$、$c$ 与抛物线", content: "$a$ 看开口方向；$b$ 由对称轴 $x=-\\dfrac{b}{2a}$ 得到；$c$ 看图象与 $y$ 轴的交点 $(0,c)$；$b^2-4ac$ 看与 $x$ 轴的交点个数，有两个交点时 $b^2-4ac>0$。" },
    { name: "用图象解不等式", content: "要解“抛物线的式子 $>$ 直线的式子”，就找抛物线在直线上方的那一段，写出这一段的 $x$ 的范围。" }],
  keys: [
    { q: "一个交点为 (4, 0)", m: "由 $(4,0)$ 和对称轴能求出另一个交点；结论④的直线也经过 $(4,0)$。", at: [[1, "一个交点是 $(4,0)$"], [5, "抛物线也经过 $(4,0)$"]] },
    { q: "对称轴为直线 x = 1", m: "能得到 $b$ 与 $a$ 的关系，也能求出另一个交点。", at: [[1, "对称轴是直线 $x=1$"], [2, "$\\because$ 对称轴是直线 $x=1$，即 $-\\dfrac{b}{2a}=1$"]] },
    { q: "其部分图象如图所示", m: "从图上看出开口向下，与 $y$ 轴的交点在原点上方。", at: [[2, "$\\because$ 抛物线开口向下"], [2, "$\\because$ 抛物线与 $y$ 轴的交点 $(0,c)$ 在原点上方"]] },
    { q: "经过点 (0, c)", m: "$(0,c)$ 也是抛物线与 $y$ 轴的交点，所以直线与抛物线都过这一点。", at: [[5, "题目又说直线经过 $(0,c)$"]] },
    { goal: true, q: "其中正确的是", m: "四个结论要一个一个判断，再选组合。" }],
  idea: "先求出抛物线与 $x$ 轴的另一个交点，再依次判断四个结论。结论④把不等式变成“抛物线在直线上方”，看图写范围。",
  steps: [
    { title: "求抛物线与 $x$ 轴的另一个交点", work: ["$\\because$ 抛物线与 $x$ 轴的一个交点是 $(4,0)$，对称轴是直线 $x=1$", "$\\therefore$ 另一个交点的横坐标是 $1-(4-1)=-2$（两个交点关于对称轴对称）", "$\\therefore$ 另一个交点是 $(-2,0)$"], why: "$(4,0)$ 在对称轴右边 $3$ 个单位，另一个交点就在对称轴左边 $3$ 个单位。" },
    { title: "判断①：$abc<0$", work: ["$\\because$ 抛物线开口向下（看题图）", "$\\therefore a<0$", "$\\because$ 对称轴是直线 $x=1$，即 $-\\dfrac{b}{2a}=1$", "$\\therefore b=-2a>0$（两边同乘 $-2a$；$a$ 是负数，$-2a$ 是正数）", "$\\because$ 抛物线与 $y$ 轴的交点 $(0,c)$ 在原点上方（看题图）", "$\\therefore c>0$", "$\\therefore abc<0$（负数乘正数再乘正数，积是负数），①正确"], why: "要判断乘积的正负，就把 $a$、$b$、$c$ 的正负逐个看出来。" },
    { title: "判断②：$b^2-4ac<0$", work: ["$\\because$ 抛物线与 $x$ 轴有 $(-2,0)$、$(4,0)$ 两个交点", "$\\therefore b^2-4ac>0$（抛物线与 $x$ 轴有两个交点时，$b^2-4ac>0$），②错误"], why: "$b^2-4ac$ 的正负由抛物线与 $x$ 轴的交点个数决定。" },
    { title: "判断③：$8a+c=0$", work: ["$\\because$ 点 $(-2,0)$ 在抛物线上", "$\\therefore4a-2b+c=0$（把 $x=-2$，$y=0$ 代入 $y=ax^2+bx+c$）", "$\\because b=-2a$（第 2 步求出）", "$\\therefore4a+4a+c=0$（把 $b$ 换成 $-2a$）", "即 $8a+c=0$，③正确"], why: "式子里只有 $a$ 和 $c$，没有 $b$，所以要用 $b=-2a$ 把 $b$ 换掉。" },
    { title: "判断④：解不等式", work: ["把 $ax^2+(b-k)x+c+4k>0$ 去括号，得 $ax^2+bx-kx+c+4k>0$", "移项，得 $ax^2+bx+c>kx-4k$", "当 $x=4$ 时，$kx-4k=4k-4k=0$，所以直线 $y=kx-4k$ 经过 $(4,0)$", "题目又说直线经过 $(0,c)$", "抛物线也经过 $(4,0)$ 和 $(0,c)$，所以这两点是直线与抛物线的交点", "看图解：$x$ 在 $0$ 和 $4$ 之间时，抛物线在直线上方（绿色区域）；$x<0$ 或 $x>4$ 时，抛物线在直线下方", "$\\therefore$ 解集是 $0<x<4$，④正确"], why: "不等式里的 $k$ 都来自直线 $y=kx-4k$，把含 $k$ 的项移到右边，就变成抛物线与直线比高低。" }],
  crux: 5,
  end: [5, "解集是 $0<x<4$，④正确"],
  options: [
    { key: "A", correct: false, reason: "漏掉了④。把④的不等式变形后看图，可以知道④也是正确的。" },
    { key: "B", correct: false, reason: "②是错的，抛物线与 $x$ 轴有两个交点；而且漏掉了③。" },
    { key: "C", correct: true, reason: "①、③、④正确，②错误。" },
    { key: "D", correct: false, reason: "②是错的；而且漏掉了①。" }],
  figures: [
    { svg: "<svg viewBox=\"0 0 400 270\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"140,64 143.8,61 147.6,58.3 151.4,56 155.2,53.9 159,52.2 162.8,50.8 166.6,49.7 170.4,48.9 174.2,48.4 178,48.2 181.8,48.4 185.6,48.9 189.4,49.7 193.2,50.8 197,52.2 200.8,53.9 204.6,56 208.4,58.3 212.2,61 216,64 219.8,67.3 223.6,70.9 227.4,74.9 231.2,79.1 235,83.7 238.8,88.6 242.6,93.8 246.4,99.3 250.2,105.1 254,111.2 257.8,117.7 261.6,124.5 265.4,131.6 269.2,139 273,146.7 276.8,154.7 280.6,163.1 284.4,171.7 288.2,180.7 292,190\" fill=\"#16a34a\" fill-opacity=\"0.16\"/><line x1=\"14.6\" y1=\"190\" x2=\"375.6\" y2=\"190\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M375.6 190L367.6 186.8L367.6 193.2Z\" fill=\"#1f2937\"/><line x1=\"140\" y1=\"253\" x2=\"140\" y2=\"13.6\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M140 13.6L136.8 21.6L143.2 21.6Z\" fill=\"#1f2937\"/><text x=\"373.6\" y=\"206\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">x</text><text x=\"128\" y=\"21.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">y</text><line x1=\"178\" y1=\"248.8\" x2=\"178\" y2=\"22\" stroke=\"#9ca3af\" stroke-width=\"1.2\" stroke-dasharray=\"5 4\"/><path d=\"M37.4 263.9L42.1 249.7L46.8 236.1L51.5 222.9L56.1 210.2L60.8 198L65.5 186.2L70.2 175L74.9 164.2L79.6 153.9L84.3 144.1L89 134.7L93.6 125.9L98.3 117.5L103 109.6L107.7 102.2L112.4 95.2L117.1 88.7L121.8 82.7L126.4 77.2L131.1 72.2L135.8 67.7L140.5 63.6L145.2 60L149.9 56.9L154.6 54.2L159.3 52.1L163.9 50.4L168.6 49.2L173.3 48.5L178 48.2L182.7 48.5L187.4 49.2L192.1 50.4L196.7 52.1L201.4 54.2L206.1 56.9L210.8 60L215.5 63.6L220.2 67.7L224.9 72.2L229.6 77.2L234.2 82.7L238.9 88.7L243.6 95.2L248.3 102.2L253 109.6L257.7 117.5L262.4 125.9L267 134.7L271.7 144.1L276.4 153.9L281.1 164.2L285.8 175L290.5 186.2L295.2 198L299.9 210.2L304.5 222.9L309.2 236.1L313.9 249.7L318.6 263.9\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><line x1=\"94.4\" y1=\"26.2\" x2=\"352.8\" y2=\"240.4\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"140\" y1=\"190\" x2=\"292\" y2=\"190\" stroke=\"#16a34a\" stroke-width=\"4\"/><circle cx=\"140\" cy=\"64\" r=\"3\" fill=\"#1f2937\"/><circle cx=\"292\" cy=\"190\" r=\"3\" fill=\"#1f2937\"/><circle cx=\"64\" cy=\"190\" r=\"3\" fill=\"#1f2937\"/><text x=\"123\" y=\"69\" font-family=\"Times New Roman, serif\" font-size=\"14\" text-anchor=\"end\" fill=\"#1f2937\">(0, <tspan font-style=\"italic\">c</tspan>)</text><text x=\"297\" y=\"182\" font-family=\"Times New Roman, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">4</text><text x=\"55\" y=\"184\" font-family=\"Times New Roman, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">−2</text><text x=\"130\" y=\"205\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">O</text><text x=\"202\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#9ca3af\">x = 1</text></svg>", caption: "直线与抛物线交于 $(0,c)$ 和 $(4,0)$。在这两点之间，抛物线在直线上方。", legend: [{ color: "#1f2937", style: "solid", label: "抛物线 $y=ax^2+bx+c$" }, { color: "#e11d48", style: "dash", label: "直线 $y=kx-4k$" }, { color: "#16a34a", style: "fill", label: "抛物线在直线上方的部分，对应 $x$ 轴上的绿色粗线 $0<x<4$" }] }],
  pitfalls: ["看到④的式子长就跳过不判断，会错选 A。", "由 $-\\dfrac{b}{2a}=1$ 推 $b$ 时丢掉负号，写成 $b=2a$，①和③就都会判断错。"],
  summary: "看图判断二次函数的结论：先看开口、对称轴、与两轴的交点；遇到含直线的不等式，移项后比较两个图象的高低。" },

"11": {
  answer: "$(0,2)$",
  knowledge: [
    { name: "图象与 $y$ 轴的交点", content: "$y$ 轴上的点横坐标都是 $0$。求图象与 $y$ 轴的交点，就把 $x=0$ 代入，算出 $y$。" }],
  keys: [
    { q: "y = x² - x + 2", m: "把 $x=0$ 代入这个式子，就能算出 $y$。", at: [[1, "把 $x=0$ 代入 $y=x^2-x+2$，得 $y=0-0+2=2$"]] },
    { q: "与 y 轴的交点", m: "$y$ 轴上的点横坐标是 $0$，所以令 $x=0$。", at: [[1, "$\\because$ 交点在 $y$ 轴上"]] },
    { goal: true, q: "坐标", m: "要写成点的坐标，不能只写一个数。" }],
  idea: "令 $x=0$，算出 $y$，再写成坐标。",
  steps: [
    { title: "令 $x=0$，求 $y$", work: ["$\\because$ 交点在 $y$ 轴上", "$\\therefore$ 交点的横坐标 $x=0$（$y$ 轴上的点横坐标是 $0$）", "把 $x=0$ 代入 $y=x^2-x+2$，得 $y=0-0+2=2$", "$\\therefore$ 交点坐标是 $(0,2)$"], why: "“与 $y$ 轴的交点”告诉了我们横坐标，只差纵坐标。" }],
  end: [1, "交点坐标是 $(0,2)$"],
  pitfalls: ["令 $y=0$ 去解方程，那是求与 $x$ 轴的交点。", "只写 $2$，或者把坐标写成 $(2,0)$，都不得分。"],
  summary: "求与 $y$ 轴的交点令 $x=0$，求与 $x$ 轴的交点令 $y=0$。" },

"12": {
  answer: "40",
  knowledge: [
    { name: "相似三角形的对应角相等", content: "相似符号两边的字母按顺序一一对应，对应的角相等。" },
    { name: "三角形内角和", content: "三角形三个内角的和是 $180^\\circ$。" }],
  keys: [
    { q: "△ABC ∽ △ACD", m: "按字母顺序，$A$ 对 $A$，$B$ 对 $C$，$C$ 对 $D$，所以 $\\angle ACB$ 与 $\\angle ADC$ 是对应角。", at: [[1, "$\\because\\triangle ABC\\sim\\triangle ACD$"]] },
    { q: "∠A = 80°", m: "$\\angle A$ 是 $\\triangle ABC$ 的一个内角，再求出一个内角，就能求 $\\angle B$。", at: [[2, "$\\because\\angle A=80^\\circ$，$\\angle ACB=60^\\circ$"]] },
    { q: "∠ADC = 60°", m: "由对应角相等，能知道 $\\angle ACB$ 的度数。", at: [[1, "$\\therefore\\angle ACB=\\angle ADC=60^\\circ$（相似三角形的对应角相等）"]] },
    { goal: true, q: "∠B", m: "$\\angle B$ 是 $\\triangle ABC$ 的内角，用内角和来求。" }],
  idea: "先用相似求出 $\\angle ACB$，再在 $\\triangle ABC$ 中用内角和求 $\\angle B$。",
  steps: [
    { title: "求 $\\angle ACB$", work: ["$\\because\\triangle ABC\\sim\\triangle ACD$", "$\\therefore\\angle ACB=\\angle ADC=60^\\circ$（相似三角形的对应角相等）"], why: "$\\triangle ABC$ 的第三个字母 $C$ 对着 $\\triangle ACD$ 的第三个字母 $D$，所以这两个顶点处的角相等。" },
    { title: "求 $\\angle B$", work: ["$\\because\\angle A=80^\\circ$，$\\angle ACB=60^\\circ$", "$\\therefore\\angle B=180^\\circ-80^\\circ-60^\\circ=40^\\circ$（三角形内角和是 $180^\\circ$）"], why: "$\\triangle ABC$ 的三个内角已经知道两个。" }],
  crux: 1,
  end: [2, "$\\therefore\\angle B=180^\\circ-80^\\circ-60^\\circ=40^\\circ$"],
  pitfalls: ["把 $\\angle ADC$ 和 $\\angle B$ 当成对应角，会错填 $60$。要按相似符号两边的字母顺序找对应角。"],
  summary: "用相似求角度，先按字母顺序写出对应角，再用内角和。" },

"13": {
  answer: "$1$",
  knowledge: [
    { name: "正切的定义", content: "在直角三角形中，锐角 $B$ 的正切 $\\tan B=\\dfrac{\\angle B\\text{ 的对边}}{\\angle B\\text{ 的邻边}}$。图中没有直角三角形时，要先作垂线。" }],
  keys: [
    { q: "正方形网格中的格点", m: "横线与竖线垂直，可以沿格线作垂线，边长可以数格子。", at: [[1, "过点 $A$ 作 $AD\\perp BC$，交 $BC$ 的延长线于点 $D$（图中红色虚线）"], [1, "数格子，得 $AD=4$，$BD=4$（小正方形的边长看作 $1$）"]] },
    { goal: true, q: "tan B 的值", m: "要找一个含 $\\angle B$ 的直角三角形，用对边比邻边。" }],
  idea: "$\\triangle ABC$ 不是直角三角形，先沿格线作出直角三角形，再数格子求比值。",
  steps: [
    { title: "作垂线，数格子", work: ["过点 $A$ 作 $AD\\perp BC$，交 $BC$ 的延长线于点 $D$（图中红色虚线）", "数格子，得 $AD=4$，$BD=4$（小正方形的边长看作 $1$）"], why: "正切要在直角三角形里用。网格的竖线与横线垂直，沿格线作垂线最方便。" },
    { title: "求 $\\tan B$", work: ["在 $\\text{Rt}\\triangle ABD$ 中，$\\angle ADB=90^\\circ$", "$\\therefore\\tan B=\\dfrac{AD}{BD}=\\dfrac{4}{4}=1$（正切的定义：对边比邻边）"], why: "在 $\\triangle ABD$ 中，$\\angle B$ 的对边是 $AD$，邻边是 $BD$。" }],
  crux: 1,
  end: [2, "$\\therefore\\tan B=\\dfrac{AD}{BD}=\\dfrac{4}{4}=1$"],
  figures: [
    { svg: "<svg viewBox=\"0 0 360 290\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"40\" y1=\"250\" x2=\"40\" y2=\"10\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"40\" y1=\"250\" x2=\"280\" y2=\"250\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"80\" y1=\"250\" x2=\"80\" y2=\"10\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"40\" y1=\"210\" x2=\"280\" y2=\"210\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"120\" y1=\"250\" x2=\"120\" y2=\"10\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"40\" y1=\"170\" x2=\"280\" y2=\"170\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"160\" y1=\"250\" x2=\"160\" y2=\"10\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"40\" y1=\"130\" x2=\"280\" y2=\"130\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"200\" y1=\"250\" x2=\"200\" y2=\"10\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"40\" y1=\"90\" x2=\"280\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"240\" y1=\"250\" x2=\"240\" y2=\"10\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"40\" y1=\"50\" x2=\"280\" y2=\"50\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"280\" y1=\"250\" x2=\"280\" y2=\"10\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"40\" y1=\"10\" x2=\"280\" y2=\"10\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><polygon points=\"240,50 80,210 160,210\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><line x1=\"240\" y1=\"50\" x2=\"240\" y2=\"210\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"160\" y1=\"210\" x2=\"240\" y2=\"210\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M240 201L231 201L231 210\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\"/><path d=\"M104 210A24 24 0 0 0 97 193\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><text x=\"250\" y=\"45\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"70\" y=\"224\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"160\" y=\"227\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"252\" y=\"222\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">D</text><text x=\"262\" y=\"135\" font-family=\"Times New Roman, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">4 格</text><line x1=\"80\" y1=\"233.2\" x2=\"240\" y2=\"233.2\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><line x1=\"80\" y1=\"228.4\" x2=\"80\" y2=\"238\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><line x1=\"240\" y1=\"228.4\" x2=\"240\" y2=\"238\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><text x=\"160\" y=\"250.2\" font-family=\"Times New Roman, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#2563eb\">4 格</text></svg>", caption: "$D$ 在 $BC$ 的延长线上，$AD$ 与 $BD$ 都是 $4$ 格。", legend: [{ color: "#e11d48", style: "dash", label: "新作的垂线 $AD$ 和延长线 $CD$" }, { color: "#2563eb", style: "mark", label: "$\\angle B$ 和它的邻边 $BD$ 的长" }] }],
  pitfalls: ["用 $BC=2$ 当邻边，算成 $\\dfrac{4}{2}=2$。邻边必须是直角三角形的直角边 $BD$，不是 $BC$。"],
  summary: "网格中求三角函数值：过格点沿格线作垂线，把角放进直角三角形，再数格子。" },

"14": {
  answer: "$2$",
  knowledge: [
    { name: "一元二次方程根与系数的关系", content: "如果 $ax^2+bx+c=0$（$a\\neq0$）有两个实数根 $x_1$、$x_2$，那么 $x_1+x_2=-\\dfrac{b}{a}$。只要求两根的和，不用解方程。" }],
  keys: [
    { q: "图象如图所示", m: "图象与 $x$ 轴有两个交点，说明方程有两个不相等的实数根。", at: [[1, "$\\because$ 抛物线 $y=x^2-2x+c$ 与 $x$ 轴有两个交点"]] },
    { q: "x² - 2x + c = 0", m: "二次项系数是 $1$，一次项系数是 $-2$，求两根之和不需要知道 $c$。", at: [[1, "$\\because a=1$，$b=-2$"]] },
    { goal: true, q: "两根之和", m: "用根与系数的关系直接求。" }],
  idea: "$c$ 不知道，不能解方程。两根之和只和 $a$、$b$ 有关，用根与系数的关系。",
  steps: [
    { title: "用根与系数的关系", work: ["$\\because$ 抛物线 $y=x^2-2x+c$ 与 $x$ 轴有两个交点（看题图）", "$\\therefore$ 方程 $x^2-2x+c=0$ 有两个实数根，设为 $x_1$、$x_2$（交点的横坐标就是方程的根）", "$\\because a=1$，$b=-2$", "$\\therefore x_1+x_2=-\\dfrac{b}{a}=-\\dfrac{-2}{1}=2$（根与系数的关系）"], why: "题目只问两根的和，而且 $c$ 没有给出，这两点提醒我们不用解方程。" }],
  end: [1, "$\\therefore x_1+x_2=-\\dfrac{b}{a}=-\\dfrac{-2}{1}=2$"],
  check: "抛物线的对称轴是直线 $x=1$，两个交点关于直线 $x=1$ 对称，所以两根的平均数是 $1$，两根的和是 $2$。",
  pitfalls: ["忘记公式里的负号，写成 $\\dfrac{b}{a}=-2$。"],
  summary: "求二次方程两根之和：先确认有实数根，再用 $-\\dfrac{b}{a}$；也可以用“对称轴的横坐标乘 $2$”。" },

"15": {
  answer: "$\\dfrac{13}{3}$",
  knowledge: [
    { name: "一线三直角的相似", content: "图中 $B$、$E$、$C$ 在一条直线上，$\\angle B=\\angle AEF=\\angle C=90^\\circ$。这时用“同角的余角相等”可以证明 $\\triangle ABE\\sim\\triangle ECF$。" },
    { name: "二次函数的最大值", content: "把式子配方成 $y=a(x-h)^2+k$。$a<0$ 时，$x=h$ 处 $y$ 取最大值 $k$。" }],
  keys: [
    { q: "矩形 ABCD", m: "四个角都是 $90^\\circ$，$AD=BC=4$，$CD=AB=3$。", at: [[1, "$\\because$ 四边形 $ABCD$ 是矩形"], [4, "$\\because$ 四边形 $ABCD$ 是矩形"]] },
    { q: "AB = 3，BC = 4", m: "$BC$ 上的两段能写成 $x$ 和 $4-x$，再用 $AB=3$ 列比例。", at: [[2, "设 $BE=x$（$0<x<4$），则 $EC=4-x$"], [2, "$\\therefore\\dfrac{3}{4-x}=\\dfrac{x}{CF}$（代入 $AB=3$，$EC=4-x$，$BE=x$）"]] },
    { q: "EF ⊥ AE", m: "$\\angle AEF=90^\\circ$，和 $\\angle B$、$\\angle C$ 一起组成三个直角。", at: [[1, "$\\because EF\\perp AE$，即 $\\angle AEF=90^\\circ$"]] },
    { goal: true, q: "AF 的最小值", m: "$AF$ 是 $\\text{Rt}\\triangle ADF$ 的斜边，$AD=4$ 不变，所以 $DF$ 最小时 $AF$ 最小。" }],
  idea: "$AF$ 最小，就要 $DF$ 最小，也就是 $CF$ 最大。所以先用相似把 $CF$ 用 $BE$ 的长表示出来，再求 $CF$ 的最大值。",
  steps: [
    { title: "证明 $\\triangle ABE\\sim\\triangle ECF$", work: ["$\\because$ 四边形 $ABCD$ 是矩形", "$\\therefore\\angle B=\\angle C=90^\\circ$（矩形的四个角都是直角）", "$\\therefore\\angle BAE+\\angle AEB=90^\\circ$（直角三角形的两个锐角互余）", "$\\because EF\\perp AE$，即 $\\angle AEF=90^\\circ$", "$\\therefore\\angle FEC+\\angle AEB=180^\\circ-90^\\circ=90^\\circ$（$B$、$E$、$C$ 在一条直线上，平角是 $180^\\circ$）", "$\\therefore\\angle BAE=\\angle FEC$（同角的余角相等，图解中的红色小弧）", "$\\therefore\\triangle ABE\\sim\\triangle ECF$（两角分别相等的两个三角形相似）"], why: "$BC$ 这条直线上排着三个直角，这种图形一般都能找到一对相似三角形。" },
    { title: "用 $x$ 表示 $CF$", work: ["设 $BE=x$（$0<x<4$），则 $EC=4-x$", "$\\because\\triangle ABE\\sim\\triangle ECF$", "$\\therefore\\dfrac{AB}{EC}=\\dfrac{BE}{CF}$（相似三角形的对应边成比例）", "$\\therefore\\dfrac{3}{4-x}=\\dfrac{x}{CF}$（代入 $AB=3$，$EC=4-x$，$BE=x$）", "交叉相乘，得 $3CF=x(4-x)$", "去括号，得 $3CF=-x^2+4x$", "两边除以 $3$，得 $CF=-\\dfrac{1}{3}x^2+\\dfrac{4}{3}x$"], why: "点 $E$ 在动，$BE$ 的长在变，所以设 $BE=x$，把 $CF$ 写成 $x$ 的函数。" },
    { title: "求 $CF$ 的最大值", work: ["$CF=-\\dfrac{1}{3}(x^2-4x)$（提出 $-\\dfrac{1}{3}$）", "$=-\\dfrac{1}{3}(x^2-4x+4)+\\dfrac{4}{3}$（括号里加 $4$，相当于减了 $\\dfrac{4}{3}$，所以后面加 $\\dfrac{4}{3}$）", "$=-\\dfrac{1}{3}(x-2)^2+\\dfrac{4}{3}$", "$\\because-\\dfrac{1}{3}<0$，$x=2$ 在 $0<x<4$ 的范围内", "$\\therefore$ 当 $x=2$ 时，$CF$ 的最大值是 $\\dfrac{4}{3}$（二次函数的最大值）"], why: "$CF$ 是 $x$ 的二次函数，配方后就能看出最大值。" },
    { title: "求 $AF$ 的最小值", work: ["$\\because$ 四边形 $ABCD$ 是矩形", "$\\therefore CD=AB=3$，$AD=BC=4$，$\\angle D=90^\\circ$（矩形的对边相等，四个角是直角）", "$\\therefore DF=CD-CF=3-CF$，$CF$ 最大时 $DF$ 最小", "$DF$ 的最小值是 $3-\\dfrac{4}{3}=\\dfrac{5}{3}$", "$\\because AF^2=AD^2+DF^2$（勾股定理）", "$\\therefore AF^2$ 的最小值是 $4^2+\\left(\\dfrac{5}{3}\\right)^2=\\dfrac{169}{9}$", "$\\therefore AF$ 的最小值是 $\\sqrt{\\dfrac{169}{9}}=\\dfrac{13}{3}$（线段的长是正数）"], why: "$AD$ 的长不变，$AF$ 的大小只由 $DF$ 决定。" }],
  crux: 2,
  end: [4, "$\\therefore AF$ 的最小值是 $\\sqrt{\\dfrac{169}{9}}=\\dfrac{13}{3}$"],
  figures: [
    { svg: "<svg viewBox=\"0 0 400 300\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"40,25 40,265 200,265\" fill=\"#e11d48\" fill-opacity=\"0.13\"/><polygon points=\"200,265 360,265 360,158.3\" fill=\"#e11d48\" fill-opacity=\"0.13\"/><polygon points=\"40,25 40,265 360,265 360,25\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><line x1=\"40\" y1=\"25\" x2=\"200\" y2=\"265\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"200\" y1=\"265\" x2=\"360\" y2=\"158.3\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"40\" y1=\"25\" x2=\"360\" y2=\"158.3\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M40 51A26 26 0 0 0 54.4 46.6\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><path d=\"M226 265A26 26 0 0 0 221.6 250.6\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><path d=\"M195 257.5L202.5 252.5L207.5 260\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><path d=\"M40 256L49 256L49 265\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><path d=\"M351 265L351 256L360 256\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><text x=\"30\" y=\"21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"28\" y=\"277\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"372\" y=\"277\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"370\" y=\"21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"200\" y=\"284\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">E</text><text x=\"373\" y=\"163.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">F</text><text x=\"120\" y=\"282\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">x</text><text x=\"280\" y=\"282\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">4 − x</text><text x=\"29\" y=\"150\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">3</text><text x=\"200\" y=\"18\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">4</text></svg>", caption: "图中画的是 $x=2$，也就是 $E$ 在 $BC$ 中点时的位置，这时 $AF$ 最短。", legend: [{ color: "#e11d48", style: "fill", label: "相似的 $\\triangle ABE$ 与 $\\triangle ECF$" }, { color: "#e11d48", style: "mark", label: "相等的角：$\\angle BAE=\\angle FEC$" }, { color: "#2563eb", style: "solid", label: "要求最小值的 $AF$" }] }],
  pitfalls: ["求出 $CF$ 的最大值 $\\dfrac{4}{3}$ 后，把它直接当成 $DF$ 代入勾股定理。$DF$ 要用 $3$ 减去 $CF$。"],
  summary: "求动线段的最小值：先找出哪条边不变，把会变的边写成 $x$ 的二次函数，配方求最值，再回到要求的线段。" },

"16": {
  answer: "$2+\\sqrt2$",
  knowledge: [
    { name: "特殊角的三角函数值", content: "$\\sin30^\\circ=\\dfrac12$，$\\sin60^\\circ=\\dfrac{\\sqrt3}{2}$，$\\cos45^\\circ=\\dfrac{\\sqrt2}{2}$，$\\tan45^\\circ=1$，$\\tan60^\\circ=\\sqrt3$。计算题里遇到这些角，直接换成数。" }],
  keys: [
    { q: "tan²45°", m: "表示 $\\tan45^\\circ$ 的平方，先求 $\\tan45^\\circ$，再平方。", at: [[1, "$\\tan^245^\\circ=(\\tan45^\\circ)^2=1^2=1$"]] },
    { q: "sin 60° · tan 60°", m: "两个数相乘，$\\sqrt3\\times\\sqrt3=3$，根号会消去。", at: [[1, "$\\sin60^\\circ\\cdot\\tan60^\\circ=\\dfrac{\\sqrt3}{2}\\times\\sqrt3=\\dfrac{3}{2}$"]] },
    { q: "- sin 30°", m: "$\\sin30^\\circ=\\dfrac12$，前面是减号。", at: [[1, "$\\sin30^\\circ=\\dfrac{1}{2}$"]] },
    { q: "2cos 45°", m: "$2$ 与 $\\cos45^\\circ$ 相乘，分母 $2$ 会约去。", at: [[1, "$2\\cos45^\\circ=2\\times\\dfrac{\\sqrt2}{2}=\\sqrt2$"]] },
    { goal: true, q: "计算", m: "把每一项换成数，再加减。" }],
  idea: "先把四项分别算出来，再按顺序加减。",
  steps: [
    { title: "分别算出四项", work: ["$\\tan^245^\\circ=(\\tan45^\\circ)^2=1^2=1$", "$\\sin60^\\circ\\cdot\\tan60^\\circ=\\dfrac{\\sqrt3}{2}\\times\\sqrt3=\\dfrac{3}{2}$", "$\\sin30^\\circ=\\dfrac{1}{2}$", "$2\\cos45^\\circ=2\\times\\dfrac{\\sqrt2}{2}=\\sqrt2$"], why: "每一项单独算，不容易把符号和数写错。" },
    { title: "代入，再加减", work: ["原式 $=1+\\dfrac{3}{2}-\\dfrac{1}{2}+\\sqrt2$", "$=1+1+\\sqrt2$（$\\dfrac32-\\dfrac12=1$）", "$=2+\\sqrt2$"], why: "两个分数的分母相同，先把它们合并。$\\sqrt2$ 不能和整数合并，留在最后。" }],
  crux: 1,
  end: [2, "$=2+\\sqrt2$"],
  pitfalls: ["把 $\\tan60^\\circ$ 记成 $\\dfrac{\\sqrt3}{3}$，第二项就会算成 $\\dfrac12$。$\\dfrac{\\sqrt3}{3}$ 是 $\\tan30^\\circ$ 的值。", "把 $2+\\sqrt2$ 写成 $2\\sqrt2$。整数与根式不能这样合并。"],
  summary: "三角函数计算题：先逐项换成数，再算乘方和乘法，最后算加减。" },

"17": {
  answer: "$DE=1.5$",
  knowledge: [
    { name: "平行线的性质", content: "两直线平行，内错角相等。图中有平行线时，用它找相等的角。" },
    { name: "相似三角形", content: "两角分别相等的两个三角形相似；相似三角形的对应边成比例。知道三条边求第四条边时用。" }],
  keys: [
    { q: "AB ∥ DE", m: "有平行线就有相等的内错角，能证明 $\\triangle ABC$ 与 $\\triangle EDC$ 相似。", at: [[1, "$\\because AB\\parallel DE$"]] },
    { q: "AC = 5，AB = 3，CE = 2.5", m: "代入相似三角形的比例式，只剩 $DE$ 不知道。", at: [[2, "$\\because AC=5$，$AB=3$，$CE=2.5$"]] },
    { goal: true, q: "求 DE 的长", m: "$DE$ 是 $\\triangle EDC$ 的边，$DE$ 的对应边是 $\\triangle ABC$ 的边 $AB$。" }],
  idea: "先由平行证明 $\\triangle ABC\\sim\\triangle EDC$，再列比例式求 $DE$。",
  steps: [
    { title: "证明 $\\triangle ABC\\sim\\triangle EDC$", work: ["$\\because AB\\parallel DE$", "$\\therefore\\angle A=\\angle E$，$\\angle B=\\angle D$（两直线平行，内错角相等）", "$\\therefore\\triangle ABC\\sim\\triangle EDC$（两角分别相等的两个三角形相似）"], why: "题目给了平行，图形像字母 X，这种图形用内错角证明相似。" },
    { title: "列比例式，求 $DE$", work: ["$\\because\\triangle ABC\\sim\\triangle EDC$", "$\\therefore\\dfrac{AB}{ED}=\\dfrac{AC}{EC}$（相似三角形的对应边成比例）", "$\\because AC=5$，$AB=3$，$CE=2.5$", "$\\therefore\\dfrac{3}{DE}=\\dfrac{5}{2.5}$（代入）", "交叉相乘，得 $5DE=7.5$（$3\\times2.5=7.5$）", "两边除以 $5$，得 $DE=1.5$"], why: "$A$ 与 $E$ 对应，$B$ 与 $D$ 对应，$C$ 与 $C$ 对应，所以 $AB$ 对应 $ED$，$AC$ 对应 $EC$。" }],
  crux: 1,
  end: [2, "$DE=1.5$"],
  check: "$AC=5$ 是 $CE=2.5$ 的 $2$ 倍，所以 $AB=3$ 也应该是 $DE$ 的 $2$ 倍，$3\\div2=1.5$，相符。",
  pitfalls: ["把 $A$ 与 $D$ 当成对应点，写成 $\\triangle ABC\\sim\\triangle DEC$，比例式里的边就会配错。先写出相等的角，再写相似。"],
  summary: "两条线段交叉，并且两端的连线平行，就用内错角证相似，再列对应边的比例式。" },

"18": {
  answer: "（1）$y=(x-1)^2+2$，即 $y=x^2-2x+3$；（2）抛物线开口向上；对称轴是直线 $x=1$（答案不唯一）",
  knowledge: [
    { name: "用顶点式求解析式", content: "知道顶点 $(h,k)$，就设 $y=a(x-h)^2+k$（$a\\neq0$），再代入另一个点求 $a$。" },
    { name: "二次函数的性质", content: "$a>0$ 时，开口向上，有最小值 $k$；对称轴 $x=h$ 左边 $y$ 随 $x$ 的增大而减小，右边 $y$ 随 $x$ 的增大而增大。" }],
  keys: [
    { q: "顶点坐标是 (1, 2)", m: "知道顶点就设顶点式，$h=1$，$k=2$，只剩 $a$ 不知道。", at: [[1, "$\\because$ 顶点坐标是 $(1,2)$"]] },
    { q: "经过 (0, 3)", m: "把这个点代入解析式，能求出 $a$。", at: [[2, "$\\because$ 图象经过 $(0,3)$"]] },
    { q: "除顶点坐标以外", m: "第 (2) 问不能再写顶点坐标，要写别的性质。", at: [[3, "性质①：抛物线开口向上（$a=1>0$）"]] },
    { q: "两条性质", m: "写够两条就行，从开口、对称轴、最值、增减性里选。", at: [[3, "性质②：对称轴是直线 $x=1$（顶点的横坐标是 $1$）"]] },
    { goal: true, q: "求这个二次函数的解析式", m: "求出 $a$，写成完整的函数式。" }],
  idea: "先设顶点式，再代入点 $(0,3)$ 求 $a$，最后由解析式写两条性质。",
  steps: [
    { title: "第 (1) 问：设顶点式", work: ["$\\because$ 顶点坐标是 $(1,2)$", "$\\therefore$ 设解析式为 $y=a(x-1)^2+2$（$a\\neq0$）"], why: "题目给了顶点。设顶点式只有一个未知数 $a$，比设一般式简单。" },
    { title: "第 (1) 问：代入点求 $a$", work: ["$\\because$ 图象经过 $(0,3)$", "$\\therefore a(0-1)^2+2=3$（把 $x=0$，$y=3$ 代入）", "即 $a+2=3$（$(0-1)^2=1$）", "移项，得 $a=1$", "$\\therefore$ 解析式为 $y=(x-1)^2+2$", "展开，得 $y=x^2-2x+3$"], why: "图象上的点满足解析式，代入后就得到关于 $a$ 的方程。" },
    { title: "第 (2) 问：写两条性质", work: ["性质①：抛物线开口向上（$a=1>0$）", "性质②：对称轴是直线 $x=1$（顶点的横坐标是 $1$）"], why: "也可以写：当 $x=1$ 时，$y$ 有最小值 $2$；当 $x>1$ 时，$y$ 随 $x$ 的增大而增大。任选两条就行。" }],
  crux: 1,
  end: [2, "解析式为 $y=(x-1)^2+2$"],
  check: "把 $x=0$ 代入 $y=x^2-2x+3$，得 $y=3$，图象确实经过 $(0,3)$。",
  pitfalls: ["设成 $y=a(x+1)^2+2$，把顶点横坐标的符号写反。", "第 (2) 问写“对称轴是 $1$”。对称轴是一条直线，要写成“直线 $x=1$”。"],
  summary: "已知顶点和另一点求解析式：设顶点式，代入点求 $a$，写出解析式。" },

"19": {
  answer: "（1）$\\tan\\alpha=\\dfrac{1}{2}$；（2）$\\tan2\\alpha=\\dfrac{4}{3}$",
  knowledge: [
    { name: "正切的定义", content: "在直角三角形中，锐角的正切等于这个角的对边比邻边。坐标轴互相垂直，$\\triangle AOB$ 和 $\\triangle AOC$ 都是直角三角形。" },
    { name: "等边对等角", content: "等腰三角形中，两条相等的边所对的两个角相等。" },
    { name: "三角形的外角", content: "三角形的一个外角等于和它不相邻的两个内角的和。要找等于 $2\\alpha$ 的角时，常用这条性质。" }],
  keys: [
    { q: "y = -(1/2)x + 4", m: "分别令 $x=0$、$y=0$，能求出 $A$、$B$ 的坐标，得到 $OA$、$OB$ 的长。", at: [[1, "把 $x=0$ 代入 $y=-\\dfrac{1}{2}x+4$，得 $y=4$"], [1, "把 $y=0$ 代入 $y=-\\dfrac{1}{2}x+4$，得 $-\\dfrac{1}{2}x+4=0$"]] },
    { q: "∠ABC = α", m: "点 $C$ 在 $OB$ 上，所以 $\\angle ABC$ 就是 $\\angle ABO$，在 $\\text{Rt}\\triangle AOB$ 里能求出 $\\tan\\alpha$。", at: [[2, "在 $\\text{Rt}\\triangle AOB$ 中，$\\angle ABO=\\angle ABC=\\alpha$"], [4, "$\\therefore\\angle CAB=\\angle ABC=\\alpha$（等边对等角）"]] },
    { q: "BC = 5", m: "能求出 $OC$，再求出 $AC$，会发现 $AC=BC$。", at: [[3, "$\\because OB=8$，$BC=5$"]] },
    { goal: true, q: "求 tan 2α 的值", m: "先在图上找到一个等于 $2\\alpha$ 的角，并且这个角在直角三角形里。" }],
  idea: "第 (1) 问求出 $OA$、$OB$，直接写正切。第 (2) 问先证明 $AC=BC$，说明 $\\angle ACO=2\\alpha$，再在 $\\text{Rt}\\triangle AOC$ 中求正切。",
  steps: [
    { title: "第 (1) 问：求 $OA$、$OB$", work: ["把 $x=0$ 代入 $y=-\\dfrac{1}{2}x+4$，得 $y=4$", "$\\therefore A(0,4)$，$OA=4$（$A$ 在 $y$ 轴上）", "把 $y=0$ 代入 $y=-\\dfrac{1}{2}x+4$，得 $-\\dfrac{1}{2}x+4=0$", "移项，得 $-\\dfrac{1}{2}x=-4$", "两边乘 $-2$，得 $x=8$", "$\\therefore B(8,0)$，$OB=8$（$B$ 在 $x$ 轴上）"], why: "$\\alpha$ 在 $\\text{Rt}\\triangle AOB$ 中，求 $\\tan\\alpha$ 要用 $OA$ 和 $OB$。" },
    { title: "第 (1) 问：求 $\\tan\\alpha$", work: ["在 $\\text{Rt}\\triangle AOB$ 中，$\\angle ABO=\\angle ABC=\\alpha$", "$\\therefore\\tan\\alpha=\\dfrac{OA}{OB}=\\dfrac{4}{8}=\\dfrac{1}{2}$（正切的定义：对边比邻边）"], why: "$\\alpha$ 的对边是 $OA$，邻边是 $OB$。" },
    { title: "第 (2) 问：证明 $AC=BC$", work: ["$\\because OB=8$，$BC=5$", "$\\therefore OC=OB-BC=8-5=3$（$C$ 在线段 $OB$ 上）", "在 $\\text{Rt}\\triangle AOC$ 中，$AC^2=OA^2+OC^2=4^2+3^2=25$（勾股定理）", "$\\therefore AC=5$（线段的长是正数）", "$\\therefore AC=BC$（都等于 $5$）"], why: "题目专门给了 $BC=5$，所以先算 $AC$，看 $AC$ 和 $BC$ 是不是相等。" },
    { title: "第 (2) 问：找到等于 $2\\alpha$ 的角", work: ["$\\because AC=BC$", "$\\therefore\\angle CAB=\\angle ABC=\\alpha$（等边对等角）", "$\\because\\angle ACO$ 是 $\\triangle ABC$ 的外角", "$\\therefore\\angle ACO=\\angle CAB+\\angle ABC=2\\alpha$（三角形的外角等于和它不相邻的两个内角的和）"], why: "$\\alpha+\\alpha=2\\alpha$，两个 $\\alpha$ 都是 $\\triangle ABC$ 的内角，它们的和正好是外角 $\\angle ACO$。" },
    { title: "第 (2) 问：求 $\\tan2\\alpha$", work: ["在 $\\text{Rt}\\triangle AOC$ 中，$OA=4$，$OC=3$", "$\\therefore\\tan2\\alpha=\\tan\\angle ACO=\\dfrac{OA}{OC}=\\dfrac{4}{3}$（正切的定义：对边比邻边）"], why: "$\\angle ACO$ 在 $\\text{Rt}\\triangle AOC$ 中，对边 $OA$ 和邻边 $OC$ 都已经求出。" }],
  crux: 4,
  end: [5, "$\\therefore\\tan2\\alpha=\\tan\\angle ACO=\\dfrac{OA}{OC}=\\dfrac{4}{3}$"],
  pitfalls: ["以为 $\\tan2\\alpha=2\\tan\\alpha=1$。角变成 $2$ 倍，正切值不会跟着变成 $2$ 倍，必须先找到等于 $2\\alpha$ 的角。"],
  summary: "求 $2\\alpha$ 的三角函数值：找一个底角是 $\\alpha$ 的等腰三角形，顶角处的外角就是 $2\\alpha$，再把这个外角放进直角三角形求比值。" },

"20": {
  answer: "（1）图见图解，$B_1(-8,-4)$；（2）$10$；（3）$(-2x,-2y)$",
  knowledge: [
    { name: "以原点为位似中心的坐标变化", content: "相似比为 $k$ 时，点 $(x,y)$ 的对应点是 $(kx,ky)$ 或 $(-kx,-ky)$。两个图形在原点同侧用 $k$，在原点两侧用 $-k$。" },
    { name: "相似三角形的面积比", content: "面积比等于相似比的平方。边长变为 $2$ 倍，面积变为 $4$ 倍。" }],
  keys: [
    { q: "以原点 O 为位似中心", m: "对应点的坐标是把原坐标同乘 $2$ 或同乘 $-2$。", at: [[2, "位似中心是原点 $O$"]] },
    { q: "在 y 轴左侧", m: "$\\triangle ABC$ 在 $y$ 轴右侧，画出的图形在另一侧，所以乘 $-2$，不是乘 $2$。", at: [[2, "在 $y$ 轴左侧"]] },
    { q: "相似比为 2", m: "坐标乘的数的大小是 $2$；面积变为 $4$ 倍。", at: [[2, "相似比为 $2$"], [4, "$\\because\\triangle A_1B_1C_1$ 与 $\\triangle ABC$ 的相似比为 $2$"]] },
    { q: "点 M(x, y)", m: "三角形边上的点和顶点的变化规律一样，横、纵坐标都乘 $-2$。", at: [[5, "$M(x,y)$ 的横、纵坐标也都乘 $-2$"]] },
    { goal: true, q: "对应点 M₁ 的坐标", m: "用含 $x$、$y$ 的式子写出来。" }],
  idea: "先读出三个顶点的坐标，都乘 $-2$，描点画图。面积先算 $\\triangle ABC$ 的，再乘 $4$。",
  steps: [
    { title: "第 (1) 问：读出原来三个顶点的坐标", work: ["从题图读出 $A(1,3)$，$B(4,2)$，$C(2,1)$"], why: "对应点的坐标由原来的坐标算出，所以先读坐标。" },
    { title: "第 (1) 问：求对应点，画图", work: ["$\\because$ 位似中心是原点 $O$，相似比为 $2$，$\\triangle A_1B_1C_1$ 在 $y$ 轴左侧", "$\\therefore$ 每个点的横、纵坐标都乘 $-2$（以原点为位似中心的坐标变化）", "$A(1,3)$ 变为 $A_1(-2,-6)$", "$B(4,2)$ 变为 $B_1(-8,-4)$", "$C(2,1)$ 变为 $C_1(-4,-2)$", "描出 $A_1$、$B_1$、$C_1$，顺次连接，得到 $\\triangle A_1B_1C_1$（图中红色三角形）"], why: "$\\triangle ABC$ 在 $y$ 轴右侧，画出的三角形要在左侧，横坐标必须变成负数，所以乘 $-2$。" },
    { title: "第 (2) 问：求 $\\triangle ABC$ 的面积", work: ["用一个长方形框住 $\\triangle ABC$：横坐标从 $1$ 到 $4$，长是 $3$；纵坐标从 $1$ 到 $3$，宽是 $2$；面积是 $3\\times2=6$", "长方形里比 $\\triangle ABC$ 多出三个直角三角形，斜边分别是 $AB$、$AC$、$BC$", "这三个直角三角形的面积依次是 $\\dfrac12\\times3\\times1=1.5$，$\\dfrac12\\times1\\times2=1$，$\\dfrac12\\times2\\times1=1$", "$S_{\\triangle ABC}=6-1.5-1-1=2.5$"], why: "$\\triangle ABC$ 的三条边都是斜的，底和高不好数，所以用长方形减去多余的部分。" },
    { title: "第 (2) 问：求 $\\triangle A_1B_1C_1$ 的面积", work: ["$\\because\\triangle A_1B_1C_1$ 与 $\\triangle ABC$ 的相似比为 $2$", "$\\therefore$ 面积比为 $2^2=4$（相似三角形的面积比等于相似比的平方）", "$\\therefore S_{\\triangle A_1B_1C_1}=4\\times2.5=10$"], why: "用面积比来求，不用再数大三角形的格子。" },
    { title: "第 (3) 问：写出 $M_1$ 的坐标", work: ["$M(x,y)$ 的横、纵坐标也都乘 $-2$", "$\\therefore M_1(-2x,-2y)$（以原点为位似中心的坐标变化）"], why: "位似变换中，图形上每个点的变化规律都相同，和三个顶点一样。" }],
  crux: 2,
  end: [5, "$\\therefore M_1(-2x,-2y)$"],
  figures: [
    { svg: "<svg viewBox=\"0 0 400 330\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"24\" y1=\"306\" x2=\"24\" y2=\"20\" stroke=\"#d1d5db\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"50\" y1=\"306\" x2=\"50\" y2=\"20\" stroke=\"#d1d5db\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"76\" y1=\"306\" x2=\"76\" y2=\"20\" stroke=\"#d1d5db\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"102\" y1=\"306\" x2=\"102\" y2=\"20\" stroke=\"#d1d5db\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"128\" y1=\"306\" x2=\"128\" y2=\"20\" stroke=\"#d1d5db\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"154\" y1=\"306\" x2=\"154\" y2=\"20\" stroke=\"#d1d5db\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"180\" y1=\"306\" x2=\"180\" y2=\"20\" stroke=\"#d1d5db\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"206\" y1=\"306\" x2=\"206\" y2=\"20\" stroke=\"#d1d5db\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"232\" y1=\"306\" x2=\"232\" y2=\"20\" stroke=\"#d1d5db\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"258\" y1=\"306\" x2=\"258\" y2=\"20\" stroke=\"#d1d5db\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"284\" y1=\"306\" x2=\"284\" y2=\"20\" stroke=\"#d1d5db\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"310\" y1=\"306\" x2=\"310\" y2=\"20\" stroke=\"#d1d5db\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"336\" y1=\"306\" x2=\"336\" y2=\"20\" stroke=\"#d1d5db\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"362\" y1=\"306\" x2=\"362\" y2=\"20\" stroke=\"#d1d5db\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"24\" y1=\"306\" x2=\"362\" y2=\"306\" stroke=\"#d1d5db\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"24\" y1=\"280\" x2=\"362\" y2=\"280\" stroke=\"#d1d5db\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"24\" y1=\"254\" x2=\"362\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"24\" y1=\"228\" x2=\"362\" y2=\"228\" stroke=\"#d1d5db\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"24\" y1=\"202\" x2=\"362\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"24\" y1=\"176\" x2=\"362\" y2=\"176\" stroke=\"#d1d5db\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"24\" y1=\"150\" x2=\"362\" y2=\"150\" stroke=\"#d1d5db\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"24\" y1=\"124\" x2=\"362\" y2=\"124\" stroke=\"#d1d5db\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"24\" y1=\"98\" x2=\"362\" y2=\"98\" stroke=\"#d1d5db\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"24\" y1=\"72\" x2=\"362\" y2=\"72\" stroke=\"#d1d5db\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"24\" y1=\"46\" x2=\"362\" y2=\"46\" stroke=\"#d1d5db\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"24\" y1=\"20\" x2=\"362\" y2=\"20\" stroke=\"#d1d5db\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"8.4\" y1=\"150\" x2=\"382.8\" y2=\"150\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M382.8 150L374.8 146.8L374.8 153.2Z\" fill=\"#1f2937\"/><line x1=\"232\" y1=\"321.6\" x2=\"232\" y2=\"4.4\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M232 4.4L228.8 12.4L235.2 12.4Z\" fill=\"#1f2937\"/><text x=\"380.8\" y=\"166\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">x</text><text x=\"220\" y=\"12.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">y</text><line x1=\"258\" y1=\"72\" x2=\"180\" y2=\"306\" stroke=\"#2563eb\" stroke-width=\"1.2\" stroke-dasharray=\"5 4\"/><line x1=\"336\" y1=\"98\" x2=\"24\" y2=\"254\" stroke=\"#2563eb\" stroke-width=\"1.2\" stroke-dasharray=\"5 4\"/><polygon points=\"258,72 336,98 284,124\" fill=\"#1f2937\" fill-opacity=\"0.08\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"180,306 24,254 128,202\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"#e11d48\" stroke-width=\"2\" stroke-linejoin=\"round\"/><text x=\"24\" y=\"163\" font-family=\"Times New Roman, serif\" font-size=\"11\" text-anchor=\"middle\" fill=\"#6b7280\">−8</text><text x=\"76\" y=\"163\" font-family=\"Times New Roman, serif\" font-size=\"11\" text-anchor=\"middle\" fill=\"#6b7280\">−6</text><text x=\"128\" y=\"163\" font-family=\"Times New Roman, serif\" font-size=\"11\" text-anchor=\"middle\" fill=\"#6b7280\">−4</text><text x=\"180\" y=\"163\" font-family=\"Times New Roman, serif\" font-size=\"11\" text-anchor=\"middle\" fill=\"#6b7280\">−2</text><text x=\"284\" y=\"163\" font-family=\"Times New Roman, serif\" font-size=\"11\" text-anchor=\"middle\" fill=\"#6b7280\">2</text><text x=\"336\" y=\"163\" font-family=\"Times New Roman, serif\" font-size=\"11\" text-anchor=\"middle\" fill=\"#6b7280\">4</text><text x=\"236\" y=\"310\" font-family=\"Times New Roman, serif\" font-size=\"11\" text-anchor=\"start\" fill=\"#6b7280\">−6</text><text x=\"236\" y=\"258\" font-family=\"Times New Roman, serif\" font-size=\"11\" text-anchor=\"start\" fill=\"#6b7280\">−4</text><text x=\"236\" y=\"206\" font-family=\"Times New Roman, serif\" font-size=\"11\" text-anchor=\"start\" fill=\"#6b7280\">−2</text><text x=\"228\" y=\"102\" font-family=\"Times New Roman, serif\" font-size=\"11\" text-anchor=\"end\" fill=\"#6b7280\">2</text><text x=\"228\" y=\"50\" font-family=\"Times New Roman, serif\" font-size=\"11\" text-anchor=\"end\" fill=\"#6b7280\">4</text><text x=\"241\" y=\"164\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">O</text><text x=\"254\" y=\"66\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"344\" y=\"94\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"294\" y=\"137\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"194\" y=\"318\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">A<tspan font-size=\"10.9\" dy=\"4\" font-style=\"normal\">1</tspan></text><text x=\"22\" y=\"246\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">B<tspan font-size=\"10.9\" dy=\"4\" font-style=\"normal\">1</tspan></text><text x=\"130\" y=\"193\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">C<tspan font-size=\"10.9\" dy=\"4\" font-style=\"normal\">1</tspan></text></svg>", caption: "原来的点、原点 $O$、对应点在同一条直线上，对应点到 $O$ 的距离是原来的点到 $O$ 的距离的 $2$ 倍。$B$、$C$ 和 $O$ 恰好在同一条直线上，所以只看得到两条连线。", legend: [{ color: "#1f2937", style: "solid", label: "原来的 $\\triangle ABC$" }, { color: "#e11d48", style: "solid", label: "画出的 $\\triangle A_1B_1C_1$" }, { color: "#2563eb", style: "dash", label: "经过位似中心 $O$ 的连线" }] }],
  pitfalls: ["坐标都乘 $2$，得到 $B_1(8,4)$，三角形就画到了 $y$ 轴右侧。", "把面积也乘 $2$，得到 $5$。面积要乘相似比的平方 $4$。"],
  summary: "以原点为位似中心：同侧乘 $k$，异侧乘 $-k$；面积乘 $k^2$。" },

"21": {
  answer: "（1）约 $62\\text{ m}$；（2）约 $700\\text{ m}$",
  knowledge: [
    { name: "用正弦求边长", content: "在直角三角形中，$\\sin\\alpha=\\dfrac{\\text{对边}}{\\text{斜边}}$。已知斜边，对边 $=$ 斜边 $\\times\\sin\\alpha$；已知对边，斜边 $=$ 对边 $\\div\\sin\\alpha$。" }],
  keys: [
    { q: "先步行 200 m 到达 B 处", m: "斜坡 $AB=200\\text{ m}$，它是直角三角形的斜边。", at: [[2, "$\\because AB=200$"]] },
    { q: "坡角 α = 18°", m: "$\\alpha$ 是 $AB$ 与水平线的夹角，用它的正弦求上升的高度。", at: [[2, "$\\alpha=18^\\circ$"]] },
    { q: "夹角 β = 37°", m: "$\\beta$ 是 $BC$ 与水平线的夹角，用它的正弦求 $BC$。", at: [[4, "$\\because CF\\approx420$，$\\beta=37^\\circ$"]] },
    { q: "高度 CD = 482 m", m: "减去步行上升的高度，就是坐缆车上升的高度。", at: [[3, "$\\because CD=482$"]] },
    { goal: true, q: "求缆车的行驶路线 BC 的长", m: "$BC$ 是斜边，先求出 $\\beta$ 的对边，也就是坐缆车上升的高度。" }],
  idea: "把山的高度分成两段：步行上升的一段和坐缆车上升的一段。先在下面的直角三角形求第一段，用总高度减去第一段，得到第二段，再在上面的直角三角形求 $BC$。",
  steps: [
    { title: "作两条垂线", work: ["过点 $B$ 作 $BE\\perp AD$，垂足为 $E$（图中红色虚线）", "过点 $B$ 作 $BF\\perp CD$，垂足为 $F$（图中蓝色虚线）", "这样 $BE$ 是步行上升的高度，$\\angle CBF=\\beta$（$BF$ 是水平线，$\\beta$ 是 $BC$ 与水平面的夹角）"], why: "$\\alpha$ 和 $\\beta$ 要放进直角三角形才能用三角函数，图中没有现成的，所以过 $B$ 作垂线。" },
    { title: "第 (1) 问：求步行上升的高度 $BE$", work: ["在 $\\text{Rt}\\triangle ABE$ 中，$\\sin\\alpha=\\dfrac{BE}{AB}$（正弦的定义）", "$\\because AB=200$，$\\alpha=18^\\circ$", "$\\therefore BE=200\\times\\sin18^\\circ\\approx200\\times0.31=62$（两边同乘 $AB$，再代入）", "答：步行上升的垂直高度约为 $62\\text{ m}$。"], why: "已知斜边 $AB$，要求 $\\alpha$ 的对边 $BE$，用正弦。" },
    { title: "第 (2) 问：求坐缆车上升的高度 $CF$", work: ["$\\because BE\\perp AD$，$BF\\perp CD$，$CD\\perp AD$（题图中 $D$ 处是直角）", "$\\therefore$ 四边形 $BEDF$ 是矩形（三个角是直角的四边形是矩形）", "$\\therefore DF=BE\\approx62$（矩形的对边相等）", "$\\because CD=482$", "$\\therefore CF=CD-DF\\approx482-62=420$（$F$ 在 $CD$ 上）"], why: "$BC$ 所在的直角三角形需要知道 $CF$，而 $CF$ 是山高 $CD$ 的上面一段。" },
    { title: "第 (2) 问：求 $BC$", work: ["在 $\\text{Rt}\\triangle CBF$ 中，$\\sin\\beta=\\dfrac{CF}{BC}$（正弦的定义）", "$\\because CF\\approx420$，$\\beta=37^\\circ$", "$\\therefore BC=\\dfrac{CF}{\\sin37^\\circ}\\approx\\dfrac{420}{0.60}=700$（两边同乘 $BC$，再同除以 $\\sin37^\\circ$，然后代入）", "答：缆车的行驶路线 $BC$ 的长约为 $700\\text{ m}$。"], why: "已知 $\\beta$ 的对边 $CF$，要求斜边 $BC$，用正弦，这时是除以正弦。" }],
  crux: 1,
  end: [4, "$\\therefore BC=\\dfrac{CF}{\\sin37^\\circ}\\approx\\dfrac{420}{0.60}=700$"],
  figures: [
    { svg: "<svg viewBox=\"0 0 420 280\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"119.4,221.5 377,221.5 377,28.3\" fill=\"#2563eb\" fill-opacity=\"0.12\"/><polygon points=\"32,250 119.4,250 119.4,221.5\" fill=\"#e11d48\" fill-opacity=\"0.14\"/><line x1=\"32\" y1=\"250\" x2=\"119.4\" y2=\"221.5\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"119.4\" y1=\"221.5\" x2=\"377\" y2=\"28.3\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"377\" y1=\"28.3\" x2=\"377\" y2=\"250\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"32\" y1=\"250\" x2=\"377\" y2=\"250\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"119.4\" y1=\"221.5\" x2=\"119.4\" y2=\"250\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"119.4\" y1=\"221.5\" x2=\"377\" y2=\"221.5\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M110.4 250L110.4 241L119.4 241\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\"/><path d=\"M368 221.5L368 212.5L377 212.5\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.3\"/><path d=\"M368 250L368 241L377 241\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><path d=\"M62 250A30 30 0 0 0 60.5 240.7\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><path d=\"M145.4 221.5A26 26 0 0 0 140.2 205.9\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"22\" y=\"262\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"113.4\" y=\"212.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"387\" y=\"30.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"389\" y=\"262\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"119.4\" y=\"268\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">E</text><text x=\"389\" y=\"226.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#2563eb\">F</text><text x=\"74\" y=\"246\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">α</text><text x=\"155.4\" y=\"213.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">β</text><text x=\"351\" y=\"129.9\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#2563eb\">420 m</text><text x=\"141.4\" y=\"243.7\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">62 m</text></svg>", caption: "山高 $CD$ 被点 $F$ 分成两段：$DF=BE\\approx62\\text{ m}$，$CF\\approx420\\text{ m}$。", legend: [{ color: "#e11d48", style: "dash", label: "垂线 $BE$，步行上升的高度" }, { color: "#2563eb", style: "dash", label: "垂线 $BF$，$\\beta$ 所在的直角三角形的水平边" }] }],
  pitfalls: ["第 (2) 问直接用 $CD=482$ 除以 $\\sin37^\\circ$。$482\\text{ m}$ 是从山脚算起的总高度，坐缆车只上升了 $420\\text{ m}$。", "求斜边时写成 $420\\times0.60$。斜边比直角边长，结果应该比 $420$ 大。"],
  summary: "两段坡的登山题：过中间的点作水平线和竖直线，把总高度分成两段，分别在两个直角三角形里用正弦。" },

"22": {
  answer: "（1）$2$；（2）$y_1=-\\dfrac{2}{3}x+7$（$3\\le x\\le6$），$y_2=\\dfrac{1}{3}(x-6)^2+1$（$3\\le x\\le9$）；（3）$W=-\\dfrac{1}{3}x^2+\\dfrac{10}{3}x-6$（$3\\le x\\le6$），$5$ 月份出售时每千克的利润最大，最大利润是 $\\dfrac{7}{3}$ 元",
  knowledge: [
    { name: "待定系数法", content: "图象是线段，设 $y=kx+b$（$k\\neq0$），代入两个点；图象是抛物线，并且知道顶点 $(h,k)$，设 $y=a(x-h)^2+k$（$a\\neq0$），再代入一个点。" },
    { name: "用二次函数求最大利润", content: "先写出利润的函数式，配方成 $W=a(x-h)^2+k$。$a<0$，并且 $x=h$ 在取值范围内时，最大值是 $k$。" }],
  keys: [
    { q: "图 1 的图象是线段", m: "$y_1$ 是 $x$ 的一次函数。线段的两个端点是 $(3,5)$ 和 $(6,3)$。", at: [[2, "设 $y_1=kx+b$（$k\\neq0$）"], [2, "$\\because$ 线段的端点是 $(3,5)$ 和 $(6,3)$"]] },
    { q: "图 2 的图象是抛物线", m: "$y_2$ 是 $x$ 的二次函数，图上有点 $(3,4)$。", at: [[3, "$\\because$ 抛物线经过 $(3,4)$"]] },
    { q: "6 月份这种蔬菜的成本最低", m: "最低点就是抛物线的顶点，顶点是 $(6,1)$，所以设顶点式。", at: [[1, "从图 2 读出 $6$ 月份的成本是 $1$ 元"], [3, "$\\because$ $6$ 月份成本最低，是 $1$ 元"]] },
    { q: "利润 = 售价 - 成本", m: "每千克的利润是 $y_1-y_2$。", at: [[1, "$\\therefore$ 利润是 $3-1=2$（元）（利润 $=$ 售价 $-$ 成本）"], [4, "$W=y_1-y_2$"]] },
    { goal: true, q: "哪个月出售这种蔬菜时每千克的利润最大", m: "求 $W$ 的最大值和取最大值时的 $x$。" }],
  idea: "先从两个图上读出点的坐标，分别求 $y_1$、$y_2$。再用 $y_1$ 减 $y_2$ 得到 $W$，配方求最大值。",
  steps: [
    { title: "第 (1) 问：读图，求 $6$ 月份的利润", work: ["从图 1 读出 $6$ 月份的售价是 $3$ 元", "从图 2 读出 $6$ 月份的成本是 $1$ 元", "$\\therefore$ 利润是 $3-1=2$（元）（利润 $=$ 售价 $-$ 成本）"], why: "$6$ 月份就是 $x=6$，在两个图上分别找 $x=6$ 对应的高度。" },
    { title: "第 (2) 问：求 $y_1$", work: ["设 $y_1=kx+b$（$k\\neq0$）", "$\\because$ 线段的端点是 $(3,5)$ 和 $(6,3)$", "$\\therefore3k+b=5$，$6k+b=3$（把两个点代入）", "第二个式子减第一个式子，得 $3k=-2$", "两边除以 $3$，得 $k=-\\dfrac{2}{3}$", "把 $k=-\\dfrac{2}{3}$ 代入 $3k+b=5$，得 $-2+b=5$", "移项，得 $b=7$", "$\\therefore y_1=-\\dfrac{2}{3}x+7$（$3\\le x\\le6$）"], why: "图 1 是线段，所以设一次函数，用两个端点求 $k$ 和 $b$。" },
    { title: "第 (2) 问：求 $y_2$", work: ["$\\because$ $6$ 月份成本最低，是 $1$ 元", "$\\therefore$ 抛物线的顶点是 $(6,1)$（开口向上时，最低点是顶点）", "设 $y_2=a(x-6)^2+1$（$a\\neq0$）", "$\\because$ 抛物线经过 $(3,4)$", "$\\therefore a(3-6)^2+1=4$（把 $x=3$，$y=4$ 代入）", "即 $9a+1=4$", "移项、合并，得 $9a=3$", "两边除以 $9$，得 $a=\\dfrac{1}{3}$", "$\\therefore y_2=\\dfrac{1}{3}(x-6)^2+1$（$3\\le x\\le9$）"], why: "图 2 的右端点和左端点 $(3,4)$ 一样高，两点关于直线 $x=6$ 对称，所以右端点的横坐标是 $9$，$x$ 的范围是 $3$ 到 $9$。" },
    { title: "第 (3) 问：求 $W$ 与 $x$ 的函数关系式", work: ["$W=y_1-y_2$", "$=-\\dfrac{2}{3}x+7-\\left[\\dfrac{1}{3}(x-6)^2+1\\right]$（代入）", "$=-\\dfrac{2}{3}x+7-\\left(\\dfrac{1}{3}x^2-4x+13\\right)$（$\\dfrac{1}{3}(x-6)^2+1=\\dfrac{1}{3}x^2-4x+12+1$）", "$=-\\dfrac{2}{3}x+7-\\dfrac{1}{3}x^2+4x-13$（去括号，每一项都变号）", "$=-\\dfrac{1}{3}x^2+\\dfrac{10}{3}x-6$（合并同类项）", "$x$ 的范围是 $3\\le x\\le6$（$y_1$ 和 $y_2$ 都有值的月份）"], why: "利润要同时用到售价和成本，图 1 只给了 $3$ 月到 $6$ 月的售价，所以 $W$ 的范围是 $3\\le x\\le6$。" },
    { title: "第 (3) 问：配方求最大利润", work: ["$W=-\\dfrac{1}{3}(x^2-10x)-6$", "$=-\\dfrac{1}{3}(x^2-10x+25)+\\dfrac{25}{3}-6$（括号里加 $25$，相当于减了 $\\dfrac{25}{3}$，所以后面加 $\\dfrac{25}{3}$）", "$=-\\dfrac{1}{3}(x-5)^2+\\dfrac{7}{3}$", "$\\because-\\dfrac{1}{3}<0$，$x=5$ 在 $3\\le x\\le6$ 的范围内", "$\\therefore$ 当 $x=5$ 时，$W$ 的最大值是 $\\dfrac{7}{3}$（二次函数的最大值）", "答：$5$ 月份出售时每千克的利润最大，最大利润是 $\\dfrac{7}{3}$ 元。"], why: "$W$ 是 $x$ 的二次函数，开口向下，顶点就是最高点。" }],
  crux: 4,
  end: [5, "当 $x=5$ 时，$W$ 的最大值是 $\\dfrac{7}{3}$"],
  figures: [
    { svg: "<svg viewBox=\"0 0 420 290\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"31.2\" y1=\"250\" x2=\"404.9\" y2=\"250\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M404.9 250L396.9 246.8L396.9 253.2Z\" fill=\"#1f2937\"/><line x1=\"46\" y1=\"266\" x2=\"46\" y2=\"18\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M46 18L42.8 26L49.2 26Z\" fill=\"#1f2937\"/><text x=\"402.9\" y=\"266\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">x</text><text x=\"34\" y=\"26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">y</text><line x1=\"157\" y1=\"250\" x2=\"157\" y2=\"50\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"46\" y1=\"50\" x2=\"157\" y2=\"50\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"268\" y1=\"250\" x2=\"268\" y2=\"130\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"46\" y1=\"130\" x2=\"268\" y2=\"130\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"46\" y1=\"210\" x2=\"268\" y2=\"210\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"46\" y1=\"90\" x2=\"157\" y2=\"90\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"231\" y1=\"250\" x2=\"231\" y2=\"196.7\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"157\" y1=\"50\" x2=\"268\" y2=\"130\" stroke=\"#1f2937\" stroke-width=\"2\"/><path d=\"M157 90L160.7 97.9L164.4 105.5L168.1 112.8L171.8 119.9L175.5 126.7L179.2 133.2L182.9 139.5L186.6 145.5L190.3 151.2L194 156.7L197.7 161.9L201.4 166.8L205.1 171.5L208.8 175.9L212.5 180L216.2 183.9L219.9 187.5L223.6 190.8L227.3 193.9L231 196.7L234.7 199.2L238.4 201.5L242.1 203.5L245.8 205.2L249.5 206.7L253.2 207.9L256.9 208.8L260.6 209.5L264.3 209.9L268 210L271.7 209.9L275.4 209.5L279.1 208.8L282.8 207.9L286.5 206.7L290.2 205.2L293.9 203.5L297.6 201.5L301.3 199.2L305 196.7L308.7 193.9L312.4 190.8L316.1 187.5L319.8 183.9L323.5 180L327.2 175.9L330.9 171.5L334.6 166.8L338.3 161.9L342 156.7L345.7 151.2L349.4 145.5L353.1 139.5L356.8 133.2L360.5 126.7L364.2 119.9L367.9 112.8L371.6 105.5L375.3 97.9L379 90\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"231\" y1=\"196.7\" x2=\"231\" y2=\"103.3\" stroke=\"#e11d48\" stroke-width=\"2.6\"/><circle cx=\"231\" cy=\"103.3\" r=\"3\" fill=\"#e11d48\"/><circle cx=\"231\" cy=\"196.7\" r=\"3\" fill=\"#e11d48\"/><text x=\"37\" y=\"214\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">1</text><text x=\"37\" y=\"134\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">3</text><text x=\"37\" y=\"94\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">4</text><text x=\"37\" y=\"54\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">5</text><text x=\"157\" y=\"266\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">3</text><text x=\"231\" y=\"266\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">5</text><text x=\"268\" y=\"266\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">6</text><text x=\"379\" y=\"266\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">9</text><text x=\"36\" y=\"264\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">O</text><text x=\"202.3\" y=\"68\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">y<tspan font-size=\"10.9\" dy=\"4\" font-style=\"normal\">1</tspan></text><text x=\"337.1\" y=\"135.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#2563eb\">y<tspan font-size=\"10.9\" dy=\"4\" font-style=\"normal\">2</tspan></text><text x=\"218\" y=\"155\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">W</text></svg>", caption: "把两个图画在同一个坐标系里。同一个月份，售价比成本高出的一段就是利润 $W$，$x=5$ 时这一段最长。", legend: [{ color: "#1f2937", style: "solid", label: "售价 $y_1$" }, { color: "#2563eb", style: "solid", label: "成本 $y_2$" }, { color: "#e11d48", style: "solid", label: "$x=5$ 时的利润 $W=\\dfrac{7}{3}$" }] }],
  check: "逐月计算利润：$3$ 月是 $5-4=1$ 元，$4$ 月是 $\\dfrac{13}{3}-\\dfrac{7}{3}=2$ 元，$5$ 月是 $\\dfrac{11}{3}-\\dfrac{4}{3}=\\dfrac{7}{3}$ 元，$6$ 月是 $3-1=2$ 元，$5$ 月最大。",
  pitfalls: ["求 $W$ 时减去 $y_2$ 忘了加括号，后面的 $-4x$ 和 $+13$ 没有变号，$W$ 就算错了。", "以为成本最低的 $6$ 月利润最大。利润要看售价与成本的差，不能只看成本。"],
  summary: "看图求最大利润：从图上读点求两个函数式，相减得到利润，注意取值范围，再配方求最大值。" },

"23": {
  answer: "（1）由 $\\triangle ABD\\sim\\triangle DCB$，得 $\\angle ABD=\\angle C$；（2）由 $\\triangle CDE\\sim\\triangle CBD$，得 $CD^2=CE\\cdot BC$，与 $BD^2=AD\\cdot BC$ 相除，得 $\\dfrac{CD^2}{BD^2}=\\dfrac{CE}{AD}$",
  knowledge: [
    { name: "相似三角形的判定（两边一夹角）", content: "两边成比例且夹角相等的两个三角形相似。题目给了乘积式时，先把它改写成比例式再用。" },
    { name: "相似三角形的判定（两角）", content: "两角分别相等的两个三角形相似。相似以后，对应角相等，对应边成比例。" }],
  keys: [
    { q: "AD ∥ BC", m: "有平行线就有相等的内错角：$\\angle ADB=\\angle DBC$。", at: [[1, "$\\because AD\\parallel BC$"], [2, "$\\because\\angle ADB=\\angle DBC$（第 1 步已证）"]] },
    { q: "BD² = AD · BC", m: "改写成比例式，得到夹这两个等角的边成比例；第 (2) 问还要用它相除。", at: [[1, "$\\because BD^2=AD\\cdot BC$"], [3, "$\\because BD^2=AD\\cdot BC$"]] },
    { q: "∠CDE = ∠ADB", m: "和第 (1) 问的内错角连起来，得到 $\\angle CDE=\\angle DBC$。", at: [[2, "$\\because\\angle CDE=\\angle ADB$"]] },
    { goal: true, q: "求证：CD² / BD² = CE / AD", m: "$BD^2$ 已经有乘积式，只要再找一个 $CD^2$ 的乘积式。" }],
  idea: "第 (1) 问把乘积式改写成比例式，加上一对内错角，证明 $\\triangle ABD\\sim\\triangle DCB$。第 (2) 问证明 $\\triangle CDE\\sim\\triangle CBD$，得到 $CD^2$ 的乘积式，再和 $BD^2$ 的乘积式相除。",
  steps: [
    { title: "第 (1) 问：证明 $\\triangle ABD\\sim\\triangle DCB$", work: ["$\\because AD\\parallel BC$", "$\\therefore\\angle ADB=\\angle DBC$（两直线平行，内错角相等）", "$\\because BD^2=AD\\cdot BC$", "$\\therefore\\dfrac{AD}{DB}=\\dfrac{BD}{BC}$（两边同除以 $BD\\cdot BC$）", "$\\therefore\\triangle ABD\\sim\\triangle DCB$（两边成比例且夹角相等的两个三角形相似）", "$\\therefore\\angle ABD=\\angle C$（相似三角形的对应角相等）"], why: "$\\triangle ABD$ 中，$AD$、$BD$ 夹着 $\\angle ADB$；$\\triangle DCB$ 中，$DB$、$BC$ 夹着 $\\angle DBC$。比例式里正好是这两组边，所以用“两边成比例且夹角相等”。" },
    { title: "第 (2) 问：证明 $\\triangle CDE\\sim\\triangle CBD$", work: ["$\\because\\angle CDE=\\angle ADB$", "$\\because\\angle ADB=\\angle DBC$（第 1 步已证）", "$\\therefore\\angle CDE=\\angle DBC$（等量代换）", "$\\because\\angle C=\\angle C$（$\\angle C$ 是 $\\triangle CDE$ 和 $\\triangle CBD$ 的公共角）", "$\\therefore\\triangle CDE\\sim\\triangle CBD$（两角分别相等的两个三角形相似）", "$\\therefore\\dfrac{CD}{CB}=\\dfrac{CE}{CD}$（相似三角形的对应边成比例）", "$\\therefore CD^2=CE\\cdot BC$（比例的基本性质）"], why: "要证的式子里有 $CD^2$ 和 $CE$，它们都在 $\\triangle CDE$ 中。$CD$ 又是 $\\triangle CBD$ 的边，两个三角形共用 $\\angle C$。" },
    { title: "第 (2) 问：两个乘积式相除", work: ["$\\because BD^2=AD\\cdot BC$", "$\\therefore\\dfrac{CD^2}{BD^2}=\\dfrac{CE\\cdot BC}{AD\\cdot BC}$（把 $CD^2=CE\\cdot BC$ 和 $BD^2=AD\\cdot BC$ 代入）", "$\\therefore\\dfrac{CD^2}{BD^2}=\\dfrac{CE}{AD}$（分子、分母同时约去 $BC$）"], why: "两个乘积式里都有 $BC$，相除时可以约去，剩下的正好是要证的式子。" }],
  crux: 2,
  end: [3, "$\\therefore\\dfrac{CD^2}{BD^2}=\\dfrac{CE}{AD}$"],
  pitfalls: ["第 (1) 问写成 $\\triangle ABD\\sim\\triangle CDB$，字母没有对应，就推不出 $\\angle ABD=\\angle C$。应写 $A$ 对 $D$，$B$ 对 $C$，$D$ 对 $B$。", "由乘积式写比例式时，把 $BD$ 都写在分子上。$BD^2$ 的两个 $BD$ 要一个在分子，一个在分母。"],
  summary: "要证平方的比：给每个平方各找一对相似三角形，写成乘积式，再相除约去公共的边。" },

"24": {
  answer: "（1）$y=-x^2+2x+3$；（2）$\\dfrac{27}{8}$；（3）存在，点 $P$ 的坐标为 $\\left(1,-\\dfrac{2}{3}\\right)$ 或 $\\left(1,\\dfrac{8}{3}\\right)$ 或 $(1,1)$ 或 $(1,2)$",
  knowledge: [
    { name: "用竖直线段求三角形的面积", content: "过动点 $D$ 作 $y$ 轴的平行线，交 $BC$ 于 $E$，把三角形分成左右两个。面积 $=\\dfrac12\\times DE\\times$（$B$、$C$ 两点的水平距离）。" },
    { name: "坐标系中的勾股定理", content: "两点 $(x_1,y_1)$、$(x_2,y_2)$ 的距离的平方是 $(x_1-x_2)^2+(y_1-y_2)^2$。三角形中有两边的平方和等于第三边的平方，它就是直角三角形。" }],
  keys: [
    { q: "点 A(-1, 0)、点 B(3, 0)", m: "两点都在抛物线上，代入能求出 $b$ 和 $c$。", at: [[1, "$\\because$ 抛物线 $y=-x^2+bx+c$ 经过 $A(-1,0)$、$B(3,0)$"]] },
    { q: "抛物线上第一象限内的动点", m: "设点 $D$ 的横坐标是 $m$，纵坐标就能用 $m$ 表示；$D$ 在第一象限，所以 $0<m<3$。", at: [[3, "设 $D(m,-m^2+2m+3)$（$0<m<3$）"]] },
    { q: "抛物线的对称轴上", m: "$P$ 的横坐标是 $1$，只有纵坐标不知道，设为 $p$。", at: [[5, "$\\therefore$ 点 $P$ 在直线 $x=1$ 上，设 $P(1,p)$"]] },
    { q: "使 △ACP 为直角三角形", m: "没有说哪个角是直角，三个角都有可能，要分三种情况。", at: [[6, "**情况一**：$\\angle CAP=90^\\circ$，这时 $AC^2+AP^2=CP^2$"], [6, "**情况二**：$\\angle ACP=90^\\circ$，这时 $AC^2+CP^2=AP^2$"], [7, "**情况三**：$\\angle APC=90^\\circ$，这时 $AP^2+CP^2=AC^2$"]] },
    { goal: true, q: "请直接写出点 P 的坐标", m: "把所有符合条件的点都写出来，不能漏。" }],
  idea: "第 (1) 问代入两点。第 (2) 问作竖直线段 $DE$，把面积写成 $m$ 的二次函数。第 (3) 问设出 $P$ 的坐标，写出三边的平方，按哪个角是直角分三种情况列方程。",
  steps: [
    { title: "第 (1) 问：求解析式", work: ["$\\because$ 抛物线 $y=-x^2+bx+c$ 经过 $A(-1,0)$、$B(3,0)$", "$\\therefore-1-b+c=0$，$-9+3b+c=0$（把两个点代入）", "第二个式子减第一个式子，得 $-8+4b=0$", "$\\therefore b=2$（移项，再两边除以 $4$）", "把 $b=2$ 代入 $-1-b+c=0$，得 $c=3$", "$\\therefore y=-x^2+2x+3$"], why: "解析式里有 $b$、$c$ 两个未知数，正好有两个点。" },
    { title: "第 (2) 问：求直线 $BC$ 的解析式", work: ["把 $x=0$ 代入 $y=-x^2+2x+3$，得 $y=3$", "$\\therefore C(0,3)$（$C$ 在 $y$ 轴上）", "设直线 $BC$ 为 $y=kx+3$（$k\\neq0$，直线经过 $C(0,3)$）", "把 $B(3,0)$ 代入，得 $3k+3=0$", "$\\therefore k=-1$（移项，再两边除以 $3$）", "$\\therefore$ 直线 $BC$ 为 $y=-x+3$"], why: "下一步要写 $BC$ 上一点的坐标，所以先求 $BC$ 的解析式。" },
    { title: "第 (2) 问：作竖直线段 $DE$，表示 $DE$ 的长", work: ["过点 $D$ 作 $DE\\parallel y$ 轴，交 $BC$ 于点 $E$（图解一的红色虚线）", "设 $D(m,-m^2+2m+3)$（$0<m<3$）", "$\\therefore E(m,-m+3)$（$E$ 与 $D$ 的横坐标相同，$E$ 在直线 $BC$ 上）", "$\\therefore DE=(-m^2+2m+3)-(-m+3)$（$D$ 在 $E$ 上方，用 $D$ 的纵坐标减 $E$ 的纵坐标）", "$\\therefore DE=-m^2+3m$（去括号，合并同类项）"], why: "$\\triangle BCD$ 的三条边都是斜的，底和高不好求。用竖直线段 $DE$ 把 $\\triangle BCD$ 分成两个三角形，$DE$ 就是公共的底。" },
    { title: "第 (2) 问：求面积的最大值", work: ["$S_{\\triangle BCD}=S_{\\triangle CDE}+S_{\\triangle BDE}$", "$=\\dfrac{1}{2}DE\\cdot m+\\dfrac{1}{2}DE\\cdot(3-m)$（$C$ 到 $DE$ 的距离是 $m$，$B$ 到 $DE$ 的距离是 $3-m$）", "$=\\dfrac{3}{2}DE$（提出 $\\dfrac12DE$，$m+3-m=3$）", "$=-\\dfrac{3}{2}m^2+\\dfrac{9}{2}m$（代入 $DE=-m^2+3m$）", "$=-\\dfrac{3}{2}(m^2-3m)$（提出 $-\\dfrac{3}{2}$）", "$=-\\dfrac{3}{2}\\left(m^2-3m+\\dfrac{9}{4}\\right)+\\dfrac{27}{8}$（括号里加 $\\dfrac{9}{4}$，相当于减了 $\\dfrac{27}{8}$，所以后面加 $\\dfrac{27}{8}$）", "$=-\\dfrac{3}{2}\\left(m-\\dfrac{3}{2}\\right)^2+\\dfrac{27}{8}$", "$\\because-\\dfrac{3}{2}<0$，$m=\\dfrac{3}{2}$ 在 $0<m<3$ 的范围内", "$\\therefore$ 当 $m=\\dfrac{3}{2}$ 时，$\\triangle BCD$ 面积的最大值是 $\\dfrac{27}{8}$（二次函数的最大值）"], why: "面积写成 $m$ 的二次函数以后，配方就能求最大值。" },
    { title: "第 (3) 问：设点 $P$，写出三边的平方", work: ["对称轴是直线 $x=-\\dfrac{2}{2\\times(-1)}=1$（公式 $x=-\\dfrac{b}{2a}$，$a=-1$，$b=2$）", "$\\therefore$ 点 $P$ 在直线 $x=1$ 上，设 $P(1,p)$", "$\\because A(-1,0)$，$C(0,3)$", "$\\therefore AC^2=1^2+3^2=10$（$A$、$C$ 的横坐标相差 $1$，纵坐标相差 $3$，用勾股定理）", "$AP^2=2^2+p^2=p^2+4$（$A$、$P$ 的横坐标相差 $2$，纵坐标的差是 $p-0=p$，用勾股定理）", "$CP^2=1^2+(p-3)^2=p^2-6p+10$（$C$、$P$ 的横坐标相差 $1$，纵坐标的差是 $p-3$，用勾股定理）"], why: "判断直角三角形要比较三边的平方，所以先把三边的平方都写出来。" },
    { title: "第 (3) 问：$A$ 或 $C$ 处是直角", work: ["**情况一**：$\\angle CAP=90^\\circ$，这时 $AC^2+AP^2=CP^2$", "$\\therefore10+p^2+4=p^2-6p+10$（代入）", "移项、合并，得 $6p=-4$", "$\\therefore p=-\\dfrac{2}{3}$（两边除以 $6$），得 $P_1\\left(1,-\\dfrac{2}{3}\\right)$", "**情况二**：$\\angle ACP=90^\\circ$，这时 $AC^2+CP^2=AP^2$", "$\\therefore10+p^2-6p+10=p^2+4$（代入）", "移项、合并，得 $-6p=-16$", "$\\therefore p=\\dfrac{8}{3}$（两边除以 $-6$），得 $P_2\\left(1,\\dfrac{8}{3}\\right)$"], why: "直角对着的边是斜边，斜边的平方写在等号的右边。例如 $\\angle CAP=90^\\circ$ 时，斜边是 $CP$。" },
    { title: "第 (3) 问：$P$ 处是直角", work: ["**情况三**：$\\angle APC=90^\\circ$，这时 $AP^2+CP^2=AC^2$", "$\\therefore p^2+4+p^2-6p+10=10$（代入）", "移项、合并，得 $2p^2-6p+4=0$", "两边除以 $2$，得 $p^2-3p+2=0$", "因式分解，得 $(p-1)(p-2)=0$", "$\\therefore p=1$ 或 $p=2$（两个因式的积是 $0$，至少有一个是 $0$），得 $P_3(1,1)$、$P_4(1,2)$", "综上，点 $P$ 的坐标为 $\\left(1,-\\dfrac{2}{3}\\right)$ 或 $\\left(1,\\dfrac{8}{3}\\right)$ 或 $(1,1)$ 或 $(1,2)$"], why: "这一种情况得到的是一元二次方程，有两个解，所以有两个点。" }],
  crux: 3,
  end: [7, "点 $P$ 的坐标为 $\\left(1,-\\dfrac{2}{3}\\right)$ 或 $\\left(1,\\dfrac{8}{3}\\right)$ 或 $(1,1)$ 或 $(1,2)$"],
  figures: [
    { svg: "<svg viewBox=\"0 0 380 320\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"120,94 198,55 276,250\" fill=\"#e11d48\" fill-opacity=\"0.14\"/><line x1=\"21.2\" y1=\"250\" x2=\"359.2\" y2=\"250\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M359.2 250L351.2 246.8L351.2 253.2Z\" fill=\"#1f2937\"/><line x1=\"120\" y1=\"307.2\" x2=\"120\" y2=\"10.8\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M120 10.8L116.8 18.8L123.2 18.8Z\" fill=\"#1f2937\"/><text x=\"357.2\" y=\"266\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">x</text><text x=\"108\" y=\"18.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">y</text><path d=\"M56.6 298.3L60.4 281.5L64.3 265.2L68.1 249.6L72 234.5L75.8 220L79.6 206L83.5 192.6L87.3 179.8L91.2 167.6L95 155.9L98.9 144.8L102.7 134.3L106.6 124.3L110.4 114.9L114.3 106.1L118.1 97.8L122 90.1L125.8 83L129.7 76.5L133.5 70.5L137.4 65.1L141.2 60.2L145.1 56L148.9 52.3L152.8 49.1L156.6 46.6L160.5 44.6L164.3 43.1L168.2 42.3L172 42L175.8 42.3L179.7 43.1L183.5 44.6L187.4 46.6L191.2 49.1L195.1 52.3L198.9 56L202.8 60.2L206.6 65.1L210.5 70.5L214.3 76.5L218.2 83L222 90.1L225.9 97.8L229.7 106.1L233.6 114.9L237.4 124.3L241.3 134.3L245.1 144.8L249 155.9L252.8 167.6L256.7 179.8L260.5 192.6L264.4 206L268.2 220L272 234.5L275.9 249.6L279.7 265.2L283.6 281.5L287.4 298.3\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><line x1=\"120\" y1=\"94\" x2=\"276\" y2=\"250\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"120\" y1=\"94\" x2=\"198\" y2=\"55\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"198\" y1=\"55\" x2=\"276\" y2=\"250\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"198\" y1=\"55\" x2=\"198\" y2=\"172\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"198\" y1=\"250\" x2=\"198\" y2=\"172\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><circle cx=\"68\" cy=\"250\" r=\"3\" fill=\"#1f2937\"/><circle cx=\"276\" cy=\"250\" r=\"3\" fill=\"#1f2937\"/><circle cx=\"120\" cy=\"94\" r=\"3\" fill=\"#1f2937\"/><circle cx=\"198\" cy=\"55\" r=\"3\" fill=\"#e11d48\"/><circle cx=\"198\" cy=\"172\" r=\"3\" fill=\"#e11d48\"/><text x=\"58\" y=\"266\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"288\" y=\"266\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"108\" y=\"97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"206\" y=\"46\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">D</text><text x=\"189\" y=\"186\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">E</text><text x=\"110\" y=\"265\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">O</text><text x=\"198\" y=\"266\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#6b7280\">m</text></svg>", caption: "图解一：第 (2) 问。图中画的是 $m=\\dfrac32$ 时的位置，这时面积最大。", legend: [{ color: "#e11d48", style: "dash", label: "竖直线段 $DE$，两个小三角形的公共底" }, { color: "#2563eb", style: "dash", label: "连接的 $CD$、$BD$" }, { color: "#e11d48", style: "fill", label: "$\\triangle BCD$" }] },
    { svg: "<svg viewBox=\"0 0 460 260\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"5.3\" y1=\"205\" x2=\"143.9\" y2=\"205\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M143.9 205L135.9 201.8L135.9 208.2Z\" fill=\"#1f2937\"/><line x1=\"62\" y1=\"249.1\" x2=\"62\" y2=\"32.8\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M62 32.8L58.8 40.8L65.2 40.8Z\" fill=\"#1f2937\"/><text x=\"141.9\" y=\"221\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">x</text><text x=\"50\" y=\"40.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">y</text><line x1=\"104\" y1=\"247\" x2=\"104\" y2=\"41.2\" stroke=\"#9ca3af\" stroke-width=\"1.2\" stroke-dasharray=\"5 4\"/><polygon points=\"20,205 62,79 104,233\" fill=\"#e11d48\" fill-opacity=\"0.13\"/><line x1=\"20\" y1=\"205\" x2=\"62\" y2=\"79\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><line x1=\"20\" y1=\"205\" x2=\"104\" y2=\"233\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"62\" y1=\"79\" x2=\"104\" y2=\"233\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><circle cx=\"104\" cy=\"233\" r=\"3\" fill=\"#e11d48\"/><circle cx=\"20\" cy=\"205\" r=\"3\" fill=\"#1f2937\"/><circle cx=\"62\" cy=\"79\" r=\"3\" fill=\"#1f2937\"/><text x=\"12\" y=\"221\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"51\" y=\"81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"71\" y=\"201\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">O</text><path d=\"M22.8 196.5L31.4 199.3L28.5 207.8\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\"/><text x=\"117\" y=\"240\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">P<tspan font-size=\"10.2\" dy=\"4\" font-style=\"normal\">1</tspan></text><line x1=\"160.3\" y1=\"205\" x2=\"298.9\" y2=\"205\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M298.9 205L290.9 201.8L290.9 208.2Z\" fill=\"#1f2937\"/><line x1=\"217\" y1=\"249.1\" x2=\"217\" y2=\"32.8\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M217 32.8L213.8 40.8L220.2 40.8Z\" fill=\"#1f2937\"/><text x=\"296.9\" y=\"221\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">x</text><text x=\"205\" y=\"40.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">y</text><line x1=\"259\" y1=\"247\" x2=\"259\" y2=\"41.2\" stroke=\"#9ca3af\" stroke-width=\"1.2\" stroke-dasharray=\"5 4\"/><polygon points=\"175,205 217,79 259,93\" fill=\"#2563eb\" fill-opacity=\"0.13\"/><line x1=\"175\" y1=\"205\" x2=\"217\" y2=\"79\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><line x1=\"175\" y1=\"205\" x2=\"259\" y2=\"93\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"217\" y1=\"79\" x2=\"259\" y2=\"93\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><circle cx=\"259\" cy=\"93\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"175\" cy=\"205\" r=\"3\" fill=\"#1f2937\"/><circle cx=\"217\" cy=\"79\" r=\"3\" fill=\"#1f2937\"/><text x=\"167\" y=\"221\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"206\" y=\"81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"209\" y=\"220\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">O</text><path d=\"M214.2 87.5L222.7 90.4L225.5 81.8\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.3\"/><text x=\"273\" y=\"98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#2563eb\">P<tspan font-size=\"10.2\" dy=\"4\" font-style=\"normal\">2</tspan></text><line x1=\"315.3\" y1=\"205\" x2=\"453.9\" y2=\"205\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M453.9 205L445.9 201.8L445.9 208.2Z\" fill=\"#1f2937\"/><line x1=\"372\" y1=\"249.1\" x2=\"372\" y2=\"32.8\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M372 32.8L368.8 40.8L375.2 40.8Z\" fill=\"#1f2937\"/><text x=\"451.9\" y=\"221\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">x</text><text x=\"360\" y=\"40.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">y</text><line x1=\"414\" y1=\"247\" x2=\"414\" y2=\"41.2\" stroke=\"#9ca3af\" stroke-width=\"1.2\" stroke-dasharray=\"5 4\"/><polygon points=\"330,205 372,79 414,163\" fill=\"#16a34a\" fill-opacity=\"0.13\"/><polygon points=\"330,205 372,79 414,121\" fill=\"#16a34a\" fill-opacity=\"0.13\"/><line x1=\"330\" y1=\"205\" x2=\"372\" y2=\"79\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><line x1=\"330\" y1=\"205\" x2=\"414\" y2=\"163\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"372\" y1=\"79\" x2=\"414\" y2=\"163\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><circle cx=\"414\" cy=\"163\" r=\"3\" fill=\"#16a34a\"/><line x1=\"330\" y1=\"205\" x2=\"414\" y2=\"121\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"372\" y1=\"79\" x2=\"414\" y2=\"121\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><circle cx=\"414\" cy=\"121\" r=\"3\" fill=\"#16a34a\"/><circle cx=\"330\" cy=\"205\" r=\"3\" fill=\"#1f2937\"/><circle cx=\"372\" cy=\"79\" r=\"3\" fill=\"#1f2937\"/><text x=\"322\" y=\"221\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"361\" y=\"81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"364\" y=\"220\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">O</text><path d=\"M406.8 166.6L403.3 159.4L410.4 155.8\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.3\"/><text x=\"428\" y=\"169\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#16a34a\">P<tspan font-size=\"10.2\" dy=\"4\" font-style=\"normal\">3</tspan></text><path d=\"M408.3 126.7L402.7 121L408.3 115.3\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.3\"/><text x=\"428\" y=\"127\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#16a34a\">P<tspan font-size=\"10.2\" dy=\"4\" font-style=\"normal\">4</tspan></text></svg>", caption: "图解二：第 (3) 问的三种情况。灰色虚线是对称轴 $x=1$。", legend: [{ color: "#e11d48", style: "dash", label: "左图：$\\angle CAP=90^\\circ$，点 $P_1$" }, { color: "#2563eb", style: "dash", label: "中图：$\\angle ACP=90^\\circ$，点 $P_2$" }, { color: "#16a34a", style: "dash", label: "右图：$\\angle APC=90^\\circ$，点 $P_3$ 和 $P_4$" }] }],
  pitfalls: ["第 (3) 问只想到 $A$、$C$ 处是直角，漏掉 $P$ 处是直角的两个点。", "第 (2) 问求 $DE$ 时去括号没有变号，把 $-(-m+3)$ 写成 $-m-3$。"],
  summary: "抛物线上求三角形面积的最大值，作竖直线段，把面积写成二次函数；直角三角形的存在问题，按哪个角是直角分三种情况，用勾股定理列方程。" },

"25": {
  answer: "（1）由折叠和中点得 $DE=BE$，$DF=CF$，所以 $EF$ 是 $\\triangle ABC$ 的双等腰折痕；（2）$\\dfrac{EF}{BD}=\\dfrac{25}{32}$；（3）$AC=\\dfrac{39}{10}$",
  knowledge: [
    { name: "折叠的性质", content: "折叠前后的图形全等，对应边相等，对应角相等。本题中 $A$ 折到 $D$，所以 $AE=DE$，$AF=DF$，$\\angle EDF=\\angle A$。" },
    { name: "等腰三角形的性质", content: "等边对等角；底边上的高也是底边上的中线，所以高把底边分成相等的两段。" },
    { name: "菱形的判定和性质", content: "四条边相等的四边形是菱形。菱形的对边平行，对角线互相垂直平分。" }],
  keys: [
    { q: "顶点 A 的对应点落在 BC 边上的点 D 处", m: "折叠后 $AE=DE$，$AF=DF$，$\\angle EDF=\\angle A$，三问都要用。", at: [[1, "$\\therefore AE=DE$，$AF=DF$（折叠后对应边相等）"], [2, "折叠后 $DE=AE$"], [3, "$\\because\\angle EDF=\\angle A=90^\\circ$"], [5, "折叠后 $DE=AE$，$DF=AF$"]] },
    { q: "点 E、F 分别是 △ABC 的边 AB、AC 的中点", m: "得到 $AE=BE$，$AF=CF$，和折叠连起来就有等腰三角形。", at: [[1, "$\\because$ 点 $E$、$F$ 分别是 $AB$、$AC$ 的中点"]] },
    { q: "点 E 为 AB 的中点，若 AC = 3，AB = 4", m: "$AE=BE=2$，用勾股定理能求出 $BC$。", at: [[2, "点 $E$ 为 $AB$ 的中点"], [2, "在 $\\text{Rt}\\triangle ABC$ 中，$BC^2=AB^2+AC^2=4^2+3^2=25$（勾股定理）"]] },
    { q: "AE = AF，若 BD = BE", m: "由 $AE=AF$ 得到菱形；由 $BD=BE$ 得到相等的角，推出 $\\angle A=\\angle C$。", at: [[5, "又 $AE=AF$"], [7, "$\\because BD=BE$"]] },
    { q: "折痕 EF = 3，点 A 到折痕 EF 的距离为 2", m: "$EF$ 和 $AD$ 是菱形的对角线，由它们能求出菱形的边长。", at: [[5, "$\\therefore AO=2$（点 $A$ 到 $EF$ 的距离），$OE=\\dfrac{1}{2}EF=\\dfrac{3}{2}$（菱形的对角线互相垂直平分）"]] },
    { goal: true, q: "求出边 AC 的长", m: "把 $AC$ 分成能求的几段，再相加。" }],
  idea: "第 (1) 问用折叠和中点找相等的边。第 (2) 问先证明 $F$ 也是中点，求出 $EF$，再作高求 $BD$。第 (3) 问先证明菱形，再作两条垂线，把 $AC$ 分成三段来求。",
  steps: [
    { title: "第 (1) 问：证明两个三角形是等腰三角形", work: ["$\\because$ 沿 $EF$ 折叠，$A$ 的对应点是 $D$", "$\\therefore AE=DE$，$AF=DF$（折叠后对应边相等）", "$\\because$ 点 $E$、$F$ 分别是 $AB$、$AC$ 的中点", "$\\therefore AE=BE$，$AF=CF$（中点的定义）", "$\\therefore DE=BE$，$DF=CF$（等量代换）", "$\\therefore\\triangle BDE$ 与 $\\triangle CDF$ 都是等腰三角形（有两边相等的三角形是等腰三角形）", "$\\therefore$ 折痕 $EF$ 是 $\\triangle ABC$ 的双等腰折痕（双等腰折痕的定义）"], why: "要证明等腰，就找相等的边。折叠给出一组等边，中点又给出一组。" },
    { title: "第 (2) 问：求 $BC$ 和 $BE$、$DE$", work: ["在 $\\text{Rt}\\triangle ABC$ 中，$BC^2=AB^2+AC^2=4^2+3^2=25$（勾股定理）", "$\\therefore BC=5$（边长是正数）", "$\\because$ 折叠后 $DE=AE$，点 $E$ 为 $AB$ 的中点", "$\\therefore BE=DE=AE=\\dfrac{1}{2}AB=2$"], why: "要求 $EF$ 和 $BD$，先把能直接求出的边都求出来。" },
    { title: "第 (2) 问：证明 $F$ 是 $AC$ 的中点，求 $EF$", work: ["$\\because BE=DE$", "$\\therefore\\angle B=\\angle BDE$（等边对等角）", "$\\because\\angle EDF=\\angle A=90^\\circ$（折叠后对应角相等）", "$\\therefore\\angle BDE+\\angle CDF=180^\\circ-90^\\circ=90^\\circ$（$B$、$D$、$C$ 在一条直线上，平角是 $180^\\circ$）", "$\\because\\angle B+\\angle C=90^\\circ$（直角三角形的两个锐角互余）", "$\\therefore\\angle CDF=\\angle C$（等角的余角相等）", "$\\therefore DF=CF$（等角对等边）", "$\\because DF=AF$（折叠后对应边相等）", "$\\therefore AF=CF$，即点 $F$ 是 $AC$ 的中点", "$\\therefore EF=\\dfrac{1}{2}BC=\\dfrac{5}{2}$（三角形的中位线等于第三边的一半）"], why: "题目只说 $\\triangle CDF$ 是等腰三角形，没有说哪两边相等，所以要用角来证明 $DF=CF$。" },
    { title: "第 (2) 问：求 $BD$，再求比值", work: ["过点 $E$ 作 $EH\\perp BC$，垂足为 $H$（图解一的红色虚线）", "在 $\\text{Rt}\\triangle ABC$ 中，$\\cos B=\\dfrac{AB}{BC}=\\dfrac{4}{5}$（余弦的定义）", "$\\therefore BH=BE\\cdot\\cos B=2\\times\\dfrac{4}{5}=\\dfrac{8}{5}$（在 $\\text{Rt}\\triangle BEH$ 中用余弦）", "$\\because BE=DE$，$EH\\perp BD$", "$\\therefore BD=2BH=\\dfrac{16}{5}$（等腰三角形底边上的高平分底边）", "$\\therefore\\dfrac{EF}{BD}=\\dfrac{5}{2}\\div\\dfrac{16}{5}=\\dfrac{25}{32}$"], why: "$BD$ 是等腰三角形 $BDE$ 的底边，作底边上的高，求出一半再乘 $2$。" },
    { title: "第 (3) 问：证明菱形，求边长", work: ["连接 $AD$，交 $EF$ 于点 $O$（图解二的蓝色虚线）", "$\\because$ 折叠后 $DE=AE$，$DF=AF$，又 $AE=AF$", "$\\therefore AE=DE=DF=AF$（等量代换）", "$\\therefore$ 四边形 $AEDF$ 是菱形（四条边相等的四边形是菱形）", "$\\therefore AD\\perp EF$，$DE\\parallel AC$（菱形的对角线互相垂直，对边平行）", "$\\therefore AO=2$（点 $A$ 到 $EF$ 的距离），$OE=\\dfrac{1}{2}EF=\\dfrac{3}{2}$（菱形的对角线互相垂直平分）", "$\\therefore AE^2=AO^2+OE^2=2^2+\\left(\\dfrac{3}{2}\\right)^2=\\dfrac{25}{4}$（勾股定理）", "$\\therefore AE=DE=AF=\\dfrac{5}{2}$（边长是正数）"], why: "折叠给出两组等边，再加上 $AE=AF$，四条边就都相等。" },
    { title: "第 (3) 问：作 $EG\\perp AC$，求 $AG$", work: ["过点 $E$ 作 $EG\\perp AC$，垂足为 $G$（图解二的红色虚线）", "$S_{\\triangle AEF}=\\dfrac{1}{2}EF\\cdot AO=\\dfrac{1}{2}\\times3\\times2=3$（以 $EF$ 为底）", "$S_{\\triangle AEF}=\\dfrac{1}{2}AF\\cdot EG=\\dfrac{5}{4}EG$（以 $AF=\\dfrac52$ 为底）", "$\\therefore\\dfrac{5}{4}EG=3$（同一个三角形的面积相等）", "$\\therefore EG=\\dfrac{12}{5}$（两边乘 $\\dfrac{4}{5}$）", "$\\therefore AG^2=AE^2-EG^2=\\dfrac{25}{4}-\\dfrac{144}{25}=\\dfrac{49}{100}$（在 $\\text{Rt}\\triangle AEG$ 中用勾股定理）", "$\\therefore AG=\\dfrac{7}{10}$（线段的长是正数）"], why: "$AC$ 不能一次求出，所以在 $AC$ 上作垂线，先求靠近 $A$ 的一段。用两种底算同一个面积，能求出高 $EG$。" },
    { title: "第 (3) 问：作 $DM\\perp AC$，求 $AC$", work: ["过点 $D$ 作 $DM\\perp AC$，垂足为 $M$（图解二的红色虚线）", "$\\because BD=BE$", "$\\therefore\\angle BED=\\angle BDE$（等边对等角）", "$\\because DE\\parallel AC$", "$\\therefore\\angle BED=\\angle A$，$\\angle BDE=\\angle C$（两直线平行，同位角相等）", "$\\therefore\\angle A=\\angle C$（等量代换）", "$\\because EG\\perp AC$，$DM\\perp AC$", "$\\therefore EG\\parallel DM$（垂直于同一条直线的两条直线平行）", "$\\because DE\\parallel AC$", "$\\therefore$ 四边形 $EGMD$ 是平行四边形（两组对边分别平行）", "$\\because\\angle EGM=90^\\circ$", "$\\therefore$ 四边形 $EGMD$ 是矩形（有一个角是直角的平行四边形是矩形）", "$\\therefore DM=EG$，$GM=DE=\\dfrac{5}{2}$（矩形的对边相等）", "$\\because\\angle A=\\angle C$，$\\angle AGE=\\angle CMD=90^\\circ$，$EG=DM$", "$\\therefore\\triangle AGE\\cong\\triangle CMD$（两角和其中一角的对边分别相等，即 AAS）", "$\\therefore CM=AG=\\dfrac{7}{10}$（全等三角形的对应边相等）", "$\\therefore AC=AG+GM+CM=\\dfrac{7}{10}+\\dfrac{5}{2}+\\dfrac{7}{10}=\\dfrac{39}{10}$"], why: "$DE\\parallel AC$，从 $E$、$D$ 分别向 $AC$ 作垂线，$AC$ 就被分成三段，中间一段等于 $DE$，两边的两段相等。" }],
  crux: 5,
  end: [7, "$\\therefore AC=AG+GM+CM=\\dfrac{7}{10}+\\dfrac{5}{2}+\\dfrac{7}{10}=\\dfrac{39}{10}$"],
  figures: [
    { svg: "<svg viewBox=\"0 0 420 240\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"30,205 145.2,118.6 260.4,205\" fill=\"#e11d48\" fill-opacity=\"0.13\"/><line x1=\"145.2\" y1=\"118.6\" x2=\"260.4\" y2=\"32.2\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><line x1=\"325.2\" y1=\"118.6\" x2=\"260.4\" y2=\"32.2\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><line x1=\"30\" y1=\"205\" x2=\"390\" y2=\"205\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"30\" y1=\"205\" x2=\"145.2\" y2=\"118.6\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"390\" y1=\"205\" x2=\"325.2\" y2=\"118.6\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"145.2\" y1=\"118.6\" x2=\"325.2\" y2=\"118.6\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"145.2\" y1=\"118.6\" x2=\"260.4\" y2=\"205\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"325.2\" y1=\"118.6\" x2=\"260.4\" y2=\"205\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"145.2\" y1=\"118.6\" x2=\"145.2\" y2=\"205\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M145.2 196L154.2 196L154.2 205\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\"/><path d=\"M253.2 37.6L258.6 44.8L265.8 39.4\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><path d=\"M58 205A28 28 0 0 0 52.4 188.2\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><path d=\"M238 188.2A28 28 0 0 0 232.4 205\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><path d=\"M280.4 205A20 20 0 0 0 272.4 189\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><path d=\"M378 189A20 20 0 0 0 370 205\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><text x=\"260.4\" y=\"24.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"20\" y=\"219\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"400\" y=\"219\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"137.2\" y=\"111.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">E</text><text x=\"337.2\" y=\"116.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">F</text><text x=\"260.4\" y=\"224\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"145.2\" y=\"224\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">H</text></svg>", caption: "图解一：第 (2) 问。黑色虚线是折叠前的位置。", legend: [{ color: "#e11d48", style: "dash", label: "新作的高 $EH$" }, { color: "#e11d48", style: "fill", label: "等腰三角形 $BDE$" }, { color: "#2563eb", style: "mark", label: "相等的角：$\\angle B=\\angle BDE$" }, { color: "#16a34a", style: "mark", label: "相等的角：$\\angle C=\\angle CDF$" }] },
    { svg: "<svg viewBox=\"0 0 450 275\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"356.8,30.3 367.8,68 238.8,105.6\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><polygon points=\"418,240 407,202.4 278,240\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><line x1=\"356.8\" y1=\"30.3\" x2=\"238.8\" y2=\"105.6\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><line x1=\"356.8\" y1=\"30.3\" x2=\"396\" y2=\"164.7\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><line x1=\"28\" y1=\"240\" x2=\"238.8\" y2=\"105.6\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"28\" y1=\"240\" x2=\"418\" y2=\"240\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"418\" y1=\"240\" x2=\"396\" y2=\"164.7\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"238.8\" y1=\"105.6\" x2=\"396\" y2=\"164.7\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"238.8\" y1=\"105.6\" x2=\"278\" y2=\"240\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"278\" y1=\"240\" x2=\"396\" y2=\"164.7\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"356.8\" y1=\"30.3\" x2=\"278\" y2=\"240\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"238.8\" y1=\"105.6\" x2=\"367.8\" y2=\"68\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"278\" y1=\"240\" x2=\"407\" y2=\"202.4\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M360.1 70.2L362.4 77.9L370.1 75.6\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\"/><path d=\"M399.3 204.6L397.1 196.9L404.8 194.7\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\"/><path d=\"M320.2 127.7L312.8 124.9L309.9 132.4\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.3\"/><text x=\"356.8\" y=\"23.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"19\" y=\"255\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"429\" y=\"255\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"278\" y=\"259\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"229.8\" y=\"98.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">E</text><text x=\"409\" y=\"168.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">F</text><text x=\"380.8\" y=\"70\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">G</text><text x=\"421\" y=\"206.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">M</text><text x=\"300.4\" y=\"147.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#2563eb\">O</text></svg>", caption: "图解二：第 (3) 问。$AC$ 被 $G$、$M$ 分成 $AG$、$GM$、$CM$ 三段。", legend: [{ color: "#2563eb", style: "dash", label: "菱形 $AEDF$ 的对角线 $AD$" }, { color: "#e11d48", style: "dash", label: "新作的垂线 $EG$、$DM$" }, { color: "#e11d48", style: "fill", label: "全等的 $\\triangle AGE$ 与 $\\triangle CMD$" }] }],
  pitfalls: ["第 (2) 问没有证明就说 $F$ 是 $AC$ 的中点，会丢掉证明的分。", "第 (3) 问把 $AO=2$ 当成 $AD=2$。点 $A$ 到 $EF$ 的距离是 $AO$，$AD$ 是 $AO$ 的 $2$ 倍。"],
  summary: "折叠题先写出折叠后相等的边和角，再看新条件能组成什么特殊图形（等腰三角形、菱形），最后作垂线，用勾股定理求边长。" }
} };
