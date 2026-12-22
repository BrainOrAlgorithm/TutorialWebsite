/* 2026年6月济南市高新区八年级（下）期末数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-8-math-b-gaoxin-fin-2026"] = { q: {
"1": { answer: "A",
  keys: [
    { q: "轴对称图形", m: "能找到一条直线，沿它对折后两边完全重合。", at: [[1, "是轴对称图形"]] },
    { q: "不是中心对称图形", m: "绕中心转 $180^\\circ$ 后，不能和原来的图形重合。“不是”两个字最容易看漏。", at: [[2, "不是中心对称图形"]] }],
  knowledge: [
    { name: "轴对称图形", content: "沿一条直线对折，直线两旁的部分能完全重合的图形。判断时想“对折”。" },
    { name: "中心对称图形", content: "绕某一点旋转 $180^\\circ$，能和原来的图形完全重合的图形。判断时想“把图倒过来看，和原来一样不一样”。" }],
  idea: "每个图问两次：对折能不能重合，倒过来看是不是和原来一样。要找对折能重合、倒过来不一样的图。",
  steps: [
    { title: "把图 A 对折", work: ["沿着经过最上面那个圆的圆心的竖直直线对折，左右两边的圆完全重合", "$\\therefore$ 图 A 是轴对称图形（轴对称图形的定义）"], why: "图 A 每一行的圆都左右对称地排列，先想到竖直的对称轴。" },
    { title: "把图 A 旋转 $180^\\circ$", work: ["原来最上面一行有 $1$ 个圆，最下面一行有 $4$ 个圆", "旋转 $180^\\circ$ 后，最上面一行变成 $4$ 个圆，和原来不同", "$\\therefore$ 图 A 不是中心对称图形（中心对称图形的定义）"], why: "旋转 $180^\\circ$ 后上下会调换，所以比较最上面一行和最下面一行。" }],
  crux: 2, end: [2, "不是中心对称图形"],
  options: [
    { key: "A", correct: true, reason: "对折能重合，倒过来看尖朝下，和原来不一样，两个条件都满足。" },
    { key: "B", correct: false, reason: "圆和里面的正六边形对折能重合，旋转 $180^\\circ$ 也能重合，所以它也是中心对称图形。" },
    { key: "C", correct: false, reason: "旋转 $180^\\circ$ 能重合，是中心对称图形；但是里面的线段像风车一样朝同一个方向转，对折不能重合，不是轴对称图形。" },
    { key: "D", correct: false, reason: "左边 $3$ 个点、右边 $7$ 个点，上面 $9$ 个点、下面 $1$ 个点，四个角上的点数也各不相同，对折不能重合，不是轴对称图形。" }],
  pitfalls: ["只看到“轴对称图形”就选 B。B 也是中心对称图形，不满足后半句“不是中心对称图形”。"],
  summary: "判断对称图形：对折看轴对称，倒过来看中心对称，两个条件分开检查。" },

"2": { answer: "D",
  keys: [
    { q: "从左到右", m: "只看等号右边变成了什么样子，方向不能看反。", at: [[1, "右边是 $(x+3)(x-3)$"]] },
    { goal: true, q: "因式分解", m: "右边必须是几个整式相乘，而且左右两边相等。" }],
  knowledge: [
    { name: "因式分解", content: "把一个多项式化成几个整式的积的形式。整式就是分母里没有字母的式子。" },
    { name: "平方差公式", content: "$a^2-b^2=(a+b)(a-b)$。两个平方相减时用。" }],
  idea: "看等号右边：最后一步是乘法，而且每个因式都是整式，才是因式分解。",
  steps: [{ title: "检查 D 项的右边", work: ["左边是多项式 $x^2-9$，右边是 $(x+3)(x-3)$，是两个整式的积", "$x^2-9=x^2-3^2=(x+3)(x-3)$（平方差公式），左右两边相等", "$\\therefore$ D 项是因式分解（因式分解的定义）"], why: "因式分解要满足两点：右边是整式的积，左右两边相等，所以逐点检查。" }],
  end: [1, "$x^2-9=x^2-3^2=(x+3)(x-3)$"],
  options: [
    { key: "A", correct: false, reason: "右边 $x^2-2x$ 是两项相减，不是积。这是把括号乘开，方向和因式分解相反。" },
    { key: "B", correct: false, reason: "右边 $x^2+2x+1$ 是三项相加，不是积。这也是把括号乘开。" },
    { key: "C", correct: false, reason: "右边虽然是乘法，但是 $\\dfrac{2}{x}$ 的分母里有字母 $x$，$1+\\dfrac{2}{x}$ 不是整式。" },
    { key: "D", correct: true, reason: "右边是两个整式的积，乘开后正好等于左边。" }],
  pitfalls: ["看到 C 项右边有乘法就选 C，没有检查括号里是不是整式。"],
  summary: "判断因式分解，看右边：是乘积，每个因式都是整式，乘开后等于左边。" },

"3": { answer: "C",
  keys: [{ q: "最简分式", m: "分子和分母除了 $1$ 以外没有公因式，不能再约分。", at: [[2, "没有公因式"], ["A", "公因式 $x+1$"], ["D", "公因式 $a$"]] }],
  knowledge: [{ name: "最简分式", content: "分子与分母没有公因式的分式叫做最简分式。判断前，先把能因式分解的分子、分母都分解，再找公因式。" }],
  idea: "把能分解的分母先分解，再看分子和分母有没有相同的因式。有相同的因式就能约分，不是最简分式。",
  steps: [
    { title: "把 A、D 两项的分母因式分解", work: ["A 项：$x^2-1=(x+1)(x-1)$（平方差公式）", "D 项：$a^2+3a=a(a+3)$（提公因式 $a$）"], why: "分母没有分解时，公因式是看不出来的。" },
    { title: "检查 C 项", work: ["$\\dfrac{1}{x+1}$ 的分子是 $1$，分母是 $x+1$，分子和分母没有公因式", "$\\therefore\\dfrac{1}{x+1}$ 是最简分式（最简分式的定义）"], why: "分子是 $1$ 时，没有因式可以和分母约去。" }],
  crux: 1, end: [2, "$\\therefore\\dfrac{1}{x+1}$"],
  options: [
    { key: "A", correct: false, reason: "分子和分母有公因式 $x+1$，约分后是 $\\dfrac{1}{x-1}$。" },
    { key: "B", correct: false, reason: "$4$ 和 $2x$ 有公因数 $2$，约分后是 $\\dfrac{2}{x}$。" },
    { key: "C", correct: true, reason: "分子是 $1$，不能再约分。" },
    { key: "D", correct: false, reason: "分子和分母有公因式 $a$，约分后是 $\\dfrac{1}{a+3}$。" }],
  pitfalls: ["没有把 $x^2-1$ 分解，就以为 $\\dfrac{x+1}{x^2-1}$ 不能约分。", "B 项只看字母，忘了数字 $4$ 和 $2$ 也能约分。"],
  summary: "判断最简分式：先分解分子和分母，再找公因式，数字和字母都要看。" },

"4": { answer: "A",
  keys: [
    { q: "▱ABCD", m: "平行四边形的对角相等，邻角相加等于 $180^\\circ$。", at: [[1, "$\\therefore\\angle A=\\angle C$"], [2, "$\\therefore\\angle A+\\angle B=180^\\circ$"]] },
    { q: "∠A + ∠C = 140°", m: "$\\angle A$ 和 $\\angle C$ 是一组对角，两个角相等，所以能求出其中一个。", at: [[1, "$\\because\\angle A+\\angle C=140^\\circ$"]] },
    { goal: true, q: "∠B 的度数", m: "$\\angle B$ 和 $\\angle A$ 相邻，求出 $\\angle A$ 就能求 $\\angle B$。" }],
  knowledge: [{ name: "平行四边形的角", content: "平行四边形的对角相等；邻角互补，也就是相邻的两个角相加等于 $180^\\circ$。" }],
  idea: "先由对角相等求出 $\\angle A$，再由邻角互补求 $\\angle B$。",
  steps: [
    { title: "求 $\\angle A$", work: ["$\\because$ 四边形 $ABCD$ 是平行四边形", "$\\therefore\\angle A=\\angle C$（平行四边形的对角相等）", "$\\because\\angle A+\\angle C=140^\\circ$", "$\\therefore\\angle A=140^\\circ\\div2=70^\\circ$（两个角相等，各占一半）"], why: "题目给的是两个对角的和，对角又相等，除以 $2$ 就得到一个角。" },
    { title: "求 $\\angle B$", work: ["$\\because AD\\parallel BC$（平行四边形的对边平行）", "$\\therefore\\angle A+\\angle B=180^\\circ$（两直线平行，同旁内角互补）", "$\\therefore\\angle B=180^\\circ-70^\\circ=110^\\circ$"], why: "$\\angle A$ 和 $\\angle B$ 是相邻的角，相加等于 $180^\\circ$。" }],
  crux: 1, end: [2, "$\\therefore\\angle B=180^\\circ-70^\\circ=110^\\circ$"],
  options: [
    { key: "A", correct: true, reason: "先得 $\\angle A=70^\\circ$，再用 $180^\\circ$ 去减。" },
    { key: "B", correct: false, reason: "$70^\\circ$ 是 $\\angle A$ 的度数，少算了最后一步。" },
    { key: "C", correct: false, reason: "$140^\\circ$ 是 $\\angle A$ 与 $\\angle C$ 的和，不是 $\\angle B$。" },
    { key: "D", correct: false, reason: "若 $\\angle B=100^\\circ$，则 $\\angle A=80^\\circ$，$\\angle A+\\angle C=160^\\circ$，和题目的 $140^\\circ$ 不符。" }],
  check: "四边形的内角和是 $360^\\circ$，$\\angle B+\\angle D=360^\\circ-140^\\circ=220^\\circ$，$\\angle B=\\angle D$，所以 $\\angle B=110^\\circ$，结果一致。",
  pitfalls: ["把 $\\angle A+\\angle C=140^\\circ$ 看成邻角的和。$\\angle A$ 和 $\\angle C$ 是对角，不互补。"],
  summary: "平行四边形求角：对角相等，邻角相加得 $180^\\circ$，先分清两个角是对角还是邻角。" },

"5": { answer: "C",
  keys: [
    { q: "黑、白部分的面积均相等", m: "每个转盘里，白色都占整个圆的一半。", at: [[1, "白色部分占整个圆的 $\\dfrac{1}{2}$"]] },
    { goal: true, q: "停在白色区域的概率", m: "用白色面积除以整个圆的面积。" }],
  knowledge: [{ name: "转盘中的概率", content: "指针停在某个区域的概率 $=\\dfrac{\\text{这个区域的面积}}{\\text{整个圆的面积}}$。概率只和所占的比例有关，和转盘大小无关。" }],
  idea: "分别算两个转盘里白色占整个圆的几分之几，再比较。",
  steps: [{ title: "算出两个概率", work: ["每个转盘中黑、白部分面积相等，所以白色部分占整个圆的 $\\dfrac{1}{2}$", "$\\therefore P_{\\text{甲}}=\\dfrac{1}{2}$，$P_{\\text{乙}}=\\dfrac{1}{2}$（概率等于白色面积与圆面积的比）", "$\\therefore P_{\\text{甲}}=P_{\\text{乙}}$"], why: "两个转盘一大一小，但是概率比较的是比例，不是面积的大小。" }],
  end: [1, "$\\therefore P_{\\text{甲}}=P_{\\text{乙}}$"],
  options: [
    { key: "A", correct: false, reason: "甲的白色面积大，但是甲的整个圆也大，白色仍然只占一半。" },
    { key: "B", correct: false, reason: "转盘小不会让概率变大，乙的白色也只占一半。" },
    { key: "C", correct: true, reason: "两个转盘的白色都占整个圆的一半。" },
    { key: "D", correct: false, reason: "已经知道白色所占的比例，概率就能算出来，不需要知道半径。" }],
  pitfalls: ["看到转盘甲更大，就以为停在白色区域的机会更大，错选 A。"],
  summary: "转盘的概率看所占的比例，不看转盘的大小，也不看用多大的力。" },

"6": { answer: "C",
  keys: [
    { q: "四边形 ABCD 是菱形", m: "菱形的两条对角线互相垂直，而且互相平分。", at: [[1, "$\\therefore P$ 是 $AC$ 的中点，也是 $BD$ 的中点"], [2, "$\\therefore BD\\perp AC$"]] },
    { q: "A，C 的坐标分别是 (0, 2)，(8, 2)", m: "两个点的纵坐标都是 $2$，所以 $AC$ 是水平的；还能求出 $AC$ 的中点。", at: [[1, "$P$ 的横坐标是 $\\dfrac{0+8}{2}=4$"], [2, "$\\because A$、$C$ 的纵坐标都是 $2$"]] },
    { q: "点 D 在 x 轴上", m: "点 $D$ 的纵坐标是 $0$。", at: [[2, "$\\because$ 点 $D$ 在 $x$ 轴上"]] },
    { goal: true, q: "顶点 B 的坐标", m: "点 $B$ 和点 $D$ 关于对角线的交点对称。" }],
  knowledge: [
    { name: "菱形的对角线", content: "菱形的两条对角线互相垂直，并且互相平分。" },
    { name: "中点坐标", content: "两点 $(x_1,y_1)$、$(x_2,y_2)$ 的中点是 $\\left(\\dfrac{x_1+x_2}{2},\\dfrac{y_1+y_2}{2}\\right)$。横坐标、纵坐标分别取平均数。" }],
  idea: "连接两条对角线，先求交点 $P$，再确定点 $D$，最后由 $PB=PD$ 找到点 $B$。",
  steps: [
    { title: "求对角线的交点 $P$", work: ["连接 $AC$（红色虚线）和 $BD$（蓝色虚线），交点记为 $P$", "$\\because$ 四边形 $ABCD$ 是菱形", "$\\therefore P$ 是 $AC$ 的中点，也是 $BD$ 的中点（菱形的对角线互相平分）", "$P$ 的横坐标是 $\\dfrac{0+8}{2}=4$，纵坐标是 $\\dfrac{2+2}{2}=2$（用 $A(0,2)$、$C(8,2)$ 求中点）", "$\\therefore P(4,2)$"], why: "$A$、$C$ 是相对的顶点，坐标又都知道，所以先用对角线 $AC$。" },
    { title: "求点 $D$ 的坐标", work: ["$\\because A$、$C$ 的纵坐标都是 $2$", "$\\therefore AC\\parallel x$ 轴，$AC$ 是水平的（纵坐标相同的两点，连线与 $x$ 轴平行）", "$\\because$ 四边形 $ABCD$ 是菱形", "$\\therefore BD\\perp AC$（菱形的对角线互相垂直），所以 $BD$ 是竖直的", "$\\therefore B$、$D$ 的横坐标都和 $P$ 一样是 $4$（竖直线上各点的横坐标相同）", "$\\because$ 点 $D$ 在 $x$ 轴上", "$\\therefore D(4,0)$"], why: "点 $D$ 的纵坐标是 $0$，只差横坐标。点 $P$ 也在 $BD$ 上，所以先弄清 $BD$ 是什么方向的线。" },
    { title: "求点 $B$ 的坐标", work: ["$PD=2-0=2$（$P$ 的纵坐标减去 $D$ 的纵坐标）", "$\\therefore PB=PD=2$（$P$ 是 $BD$ 的中点）", "点 $B$ 在 $P$ 的正上方，纵坐标是 $2+2=4$", "$\\therefore B(4,4)$"], why: "$B$ 和 $D$ 到 $P$ 的距离相等，一个在上，一个在下。" }],
  crux: 1, end: [3, "$\\therefore B(4,4)$"],
  options: [
    { key: "A", correct: false, reason: "$(4,2)$ 是对角线交点 $P$ 的坐标，不是顶点 $B$。" },
    { key: "B", correct: false, reason: "纵坐标 $4$ 是对的，横坐标错了。点 $B$ 在点 $D$ 的正上方，横坐标应当和点 $D$ 一样是 $4$，不是 $2$。" },
    { key: "C", correct: true, reason: "点 $B$ 在 $P(4,2)$ 正上方 $2$ 个单位。" },
    { key: "D", correct: false, reason: "点 $(2,2)$ 在对角线 $AC$ 上，不可能是菱形的顶点。" }],
  pitfalls: ["求出 $P(4,2)$ 就当成点 $B$，错选 A。还要从 $P$ 再向上走 $2$ 个单位。"],
  summary: "坐标系里的菱形：先求对角线的交点，再用“交点是两条对角线的中点”找另外的顶点。",
  figures: [{ svg: '<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg"><polyline points="21.2,195.0 381.2,195.0" fill="none" stroke="#1f2937" stroke-width="1.3" stroke-linejoin="round"/><polyline points="50.0,227.4 50.0,15.0" fill="none" stroke="#1f2937" stroke-width="1.3" stroke-linejoin="round"/><path d="M381.2,195.0 l-8,-3.5 v7 z" fill="#1f2937"/><path d="M50.0,15.0 l-3.5,8 h7 z" fill="#1f2937"/><text x="379.2" y="215.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">x</text><text x="64.0" y="26.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">y</text><polygon points="50.0,123.0 194.0,51.0 338.0,123.0 194.0,195.0" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><polyline points="50.0,123.0 338.0,123.0" fill="none" stroke="#e11d48" stroke-width="1.8" stroke-linejoin="round" stroke-dasharray="6 4"/><polyline points="194.0,51.0 194.0,195.0" fill="none" stroke="#2563eb" stroke-width="1.8" stroke-linejoin="round" stroke-dasharray="6 4"/><polyline points="203.0,123.0 203.0,114.0 194.0,114.0" fill="none" stroke="#1f2937" stroke-width="1.3" stroke-linejoin="round"/><circle cx="194.0" cy="123.0" r="2.6" fill="#1f2937"/><text x="39.0" y="212.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">O</text><text x="36.0" y="128.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><text x="352.0" y="128.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><text x="194.0" y="43.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><text x="194.0" y="215.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D</text><text x="206.0" y="141.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">P</text></svg>', caption: "连接两条对角线，交点 P 是 (4, 2)，点 B 在点 P 的正上方", legend: [{ color: "#e11d48", style: "dash", label: "对角线 AC，水平" }, { color: "#2563eb", style: "dash", label: "对角线 BD，竖直，被点 P 平分" }] }] },

"7": { answer: "A",
  keys: [
    { q: "x² + 4x + c = 0", m: "先认出系数：$a=1$，$b=4$，常数项是 $c$。", at: [[1, "$\\Delta=b^2-4ac=4^2-4\\times1\\times c=16-4c$"]] },
    { q: "有两个相等的实数根", m: "根的判别式 $\\Delta$ 等于 $0$，由此列出关于 $c$ 的方程。", at: [[2, "$\\therefore\\Delta=0$"]] }],
  knowledge: [{ name: "根的判别式", content: "一元二次方程 $ax^2+bx+c=0$（$a\\neq0$）中，$\\Delta=b^2-4ac$。$\\Delta>0$ 时有两个不相等的实数根；$\\Delta=0$ 时有两个相等的实数根；$\\Delta<0$ 时没有实数根。" }],
  idea: "先写出 $\\Delta$，再令 $\\Delta=0$，解出 $c$。",
  steps: [
    { title: "写出判别式", work: ["$a=1$，$b=4$，常数项是 $c$", "$\\Delta=b^2-4ac=4^2-4\\times1\\times c=16-4c$"], why: "题目说的是根的情况，没有要求解方程，所以想到判别式。" },
    { title: "令 $\\Delta=0$，求 $c$", work: ["$\\because$ 方程有两个相等的实数根", "$\\therefore\\Delta=0$（根的判别式的性质）", "$16-4c=0$（把第 $1$ 步的 $\\Delta=16-4c$ 代入）", "$-4c=-16$（移项）", "$c=4$（两边同除以 $-4$）"], why: "“两个相等的实数根”对应的就是 $\\Delta=0$。" }],
  crux: 2, end: [2, "$c=4$"],
  options: [
    { key: "A", correct: true, reason: "$c=4$ 时，$\\Delta=0$。" },
    { key: "B", correct: false, reason: "$c=-4$ 时，$\\Delta=16+16=32$，大于 $0$，有两个不相等的根。这是解 $16-4c=0$ 时弄错了符号。" },
    { key: "C", correct: false, reason: "$2$ 是一次项系数 $4$ 的一半，还要平方才是 $c$。" },
    { key: "D", correct: false, reason: "$-2$ 是方程的根 $x$，不是 $c$ 的值。" }],
  check: "把 $c=4$ 代回去：$x^2+4x+4=(x+2)^2=0$，两个根都是 $-2$，确实相等。",
  pitfalls: ["由 $-4c=-16$ 求 $c$ 时漏掉负号，得到 $c=-4$。"],
  summary: "题目说到根的个数或相等不相等，就写 $\\Delta=b^2-4ac$，再和 $0$ 比较。" },

"8": { answer: "C",
  keys: [
    { q: "4 / (a² - 4)", m: "分母 $a^2-4$ 是两个平方的差，能分解成 $(a+2)(a-2)$。", at: [[1, "$a^2-4=(a+2)(a-2)$"]] },
    { q: "1 / (a - 2)", m: "分母比公分母少一个因式 $a+2$，分子和分母要同乘 $a+2$。", at: [[1, "$\\dfrac{1}{a-2}=\\dfrac{a+2}{(a+2)(a-2)}$"]] }],
  knowledge: [
    { name: "异分母分式的加减", content: "先通分，化成分母相同的分式，再把分子相加减，分母不变。最后约分。" },
    { name: "平方差公式", content: "$a^2-b^2=(a+b)(a-b)$。分母是两个平方的差时，先用它分解。" }],
  idea: "先把 $a^2-4$ 分解，找到公分母，再通分、相减、约分。",
  steps: [
    { title: "分解分母，通分", work: ["$a^2-4=(a+2)(a-2)$（平方差公式），公分母是 $(a+2)(a-2)$", "$\\dfrac{1}{a-2}=\\dfrac{a+2}{(a+2)(a-2)}$（分子、分母同乘 $a+2$）"], why: "两个分母不同，不能直接相减，要先找公分母。" },
    { title: "分子相减", work: ["原式 $=\\dfrac{4-(a+2)}{(a+2)(a-2)}$", "$=\\dfrac{4-a-2}{(a+2)(a-2)}$（括号前是减号，去括号后每一项都变号）", "$=\\dfrac{2-a}{(a+2)(a-2)}$"], why: "$a+2$ 是一个整体，减去它时要加括号。" },
    { title: "约分", work: ["$2-a=-(a-2)$", "原式 $=\\dfrac{-(a-2)}{(a+2)(a-2)}$", "$=-\\dfrac{1}{a+2}$（约去公因式 $a-2$）"], why: "$2-a$ 和 $a-2$ 只差一个负号，提出负号就能约分。" }],
  crux: 3, end: [3, "$=-\\dfrac{1}{a+2}$"],
  options: [
    { key: "A", correct: false, reason: "只算了 $2-a$ 除以 $a-2$ 得 $-1$，丢掉了分母里的 $a+2$。" },
    { key: "B", correct: false, reason: "$2-a$ 只是相减后的分子，分母被丢掉了。分式计算不能像解方程那样去分母。" },
    { key: "C", correct: true, reason: "通分、相减、约分后就是这个结果。" },
    { key: "D", correct: false, reason: "约分时约去的是 $a-2$，分母应当留下 $a+2$，这一项留反了。" }],
  check: "取 $a=0$：原式 $=\\dfrac{4}{-4}-\\dfrac{1}{-2}=-\\dfrac{1}{2}$；$-\\dfrac{1}{a+2}$ 也是 $-\\dfrac{1}{2}$，结果一致。",
  pitfalls: ["$4-(a+2)$ 不加括号，写成 $4-a+2=6-a$，后面就不能约分了。"],
  summary: "分式相减：分解分母，通分，分子加括号再减，最后约分。" },

"9": { answer: "D",
  keys: [
    { q: "从 3 月份到 5 月份", m: "起点是 $3$ 月，终点是 $5$ 月，中间增长了 $2$ 次。", at: [[1, "从 $3$ 月到 $5$ 月增长了 $2$ 次"]] },
    { q: "3 月 368 辆，5 月 450 辆", src: "题图", m: "起点的数量是 $368$，终点的数量是 $450$。", at: [[1, "$3$ 月销售 $368$ 辆，$5$ 月销售 $450$ 辆"]] },
    { q: "平均月增长率为 x", m: "每过一个月，数量就乘 $(1+x)$。", at: [[2, "$5$ 月的数量是 $368(1+x)(1+x)=368(1+x)^2$"]] }],
  knowledge: [{ name: "平均增长率", content: "起始量 $\\times(1+\\text{增长率})^{\\text{增长次数}}=$ 最后的量。连续增长几次，就乘几个 $(1+\\text{增长率})$。" }],
  idea: "先从图里读出 $3$ 月和 $5$ 月的销量，再数增长了几次，最后列方程。",
  steps: [
    { title: "从图中读数", work: ["$3$ 月销售 $368$ 辆，$5$ 月销售 $450$ 辆", "从 $3$ 月到 $5$ 月增长了 $2$ 次（$3$ 月到 $4$ 月一次，$4$ 月到 $5$ 月一次）"], why: "图里有五个月的数，题目只问 $3$ 月到 $5$ 月，先找准起点和终点。" },
    { title: "列方程", work: ["按平均月增长率 $x$ 计算，$4$ 月的数量是 $368(1+x)$", "$5$ 月的数量是 $368(1+x)(1+x)=368(1+x)^2$", "$\\therefore368(1+x)^2=450$（$5$ 月实际销售 $450$ 辆）"], why: "用 $x$ 表示出 $5$ 月的销量，再和图中的 $450$ 相等，就得到方程。" }],
  crux: 1, end: [2, "$\\therefore368(1+x)^2=450$"],
  options: [
    { key: "A", correct: false, reason: "$140$ 是 $1$ 月的销量，$461$ 是 $4$ 月的销量，两个月份都取错了。" },
    { key: "B", correct: false, reason: "$180$ 是 $2$ 月的销量，$461$ 是 $4$ 月的销量，这表示 $2$ 月到 $4$ 月。" },
    { key: "C", correct: false, reason: "这表示从 $461$ 连续两次下降到 $180$，月份和增减都不对。" },
    { key: "D", correct: true, reason: "起点 $368$，终点 $450$，增长 $2$ 次。" }],
  pitfalls: ["看到 $461$ 是图中最高的数，就把它当成最后的量。$461$ 是 $4$ 月的销量，题目的终点是 $5$ 月。"],
  summary: "增长率问题：找准起始量、最后的量、增长次数，列成“起始量 $\\times(1+x)^2=$ 最后的量”。" },

"10": { answer: "C",
  keys: [
    { q: "AB = 8，AD = 4", m: "矩形的边长，用来求 $EB$、$DF$ 和 $DE$。", at: [[1, "$EB=AB-AE=8-3=5$"]] },
    { q: "AE = CF = 3", m: "能得到 $EB=DF$，还能用勾股定理求 $DE$。", at: [[1, "$DF=CD-CF=8-3=5$"], [1, "$DE=\\sqrt{AD^2+AE^2}=\\sqrt{4^2+3^2}=5$"]] },
    { q: "GE = HF", m: "$GE$ 和 $HF$ 又平行又相等，四边形 $GEHF$ 是平行四边形，$EF$ 和 $GH$ 是它的对角线。", at: [[3, "$\\because GE=HF$"]] },
    { goal: true, q: "不正确", m: "要找说错的那一项，不是说对的。" }],
  knowledge: [
    { name: "菱形的判定与性质", content: "有一组邻边相等的平行四边形是菱形。菱形的对角线互相垂直。" },
    { name: "矩形的判定与性质", content: "有一个角是直角的平行四边形是矩形。矩形的对角线相等；反过来，对角线相等的平行四边形是矩形。" },
    { name: "垂线段最短", content: "直线外一点到直线上各点的线段中，垂线段最短。求一个动点到定点的最小距离时用。" }],
  idea: "先算出四边形 $DEBF$ 的边长，发现它是菱形，判断 A。再用面积求 $AG$ 的最小值，判断 B。C 和 D 都看四边形 $GEHF$：它总是平行四边形，但只有出现直角时才是矩形。",
  steps: [
    { title: "说明四边形 $DEBF$ 是菱形，判断 A", work: [
      "$EB=AB-AE=8-3=5$", "$DF=CD-CF=8-3=5$（矩形的对边 $CD=AB=8$）",
      "$\\because DF\\parallel EB$（矩形的对边平行），$DF=EB$", "$\\therefore$ 四边形 $DEBF$ 是平行四边形（一组对边平行且相等的四边形是平行四边形）",
      "$DE=\\sqrt{AD^2+AE^2}=\\sqrt{4^2+3^2}=5$（在 $\\mathrm{Rt}\\triangle ADE$ 中用勾股定理）", "$\\therefore DE=DF=5$，四边形 $DEBF$ 是菱形（有一组邻边相等的平行四边形是菱形）",
      "$\\therefore DB\\perp EF$（菱形的对角线互相垂直），A 正确"], why: "A 说的是 $DB$ 和 $EF$ 垂直，这两条线正好是四边形 $DEBF$ 的对角线，所以先看它是不是菱形。" },
    { title: "求 $AG$ 的最小值，判断 B", work: [
      "点 $G$ 在 $DE$ 上移动，当 $AG\\perp DE$ 时 $AG$ 最短（垂线段最短）",
      "$\\triangle ADE$ 的面积 $=\\dfrac{1}{2}AD\\cdot AE=\\dfrac{1}{2}DE\\cdot AG$（同一个三角形，两种底和高）",
      "$\\therefore AD\\cdot AE=DE\\cdot AG$，即 $4\\times3=5\\times AG$", "$\\therefore AG=\\dfrac{12}{5}$，B 正确"], why: "直角三角形斜边上的高，用面积相等来求最快。" },
    { title: "看 $EF$ 与 $GH$ 是什么线段", work: [
      "$\\because$ 四边形 $DEBF$ 是菱形", "$\\therefore DE\\parallel FB$（菱形的对边平行）", "$\\therefore GE\\parallel HF$（$G$ 在 $DE$ 上，$H$ 在 $FB$ 上）", "$\\because GE=HF$",
      "$\\therefore$ 四边形 $GEHF$ 是平行四边形（一组对边平行且相等的四边形是平行四边形）", "$EF$ 和 $GH$ 是平行四边形 $GEHF$ 的两条对角线"], why: "C、D 两项都和 $G$、$E$、$H$、$F$ 四个点有关，所以先弄清四边形 $GEHF$ 的形状。" },
    { title: "看 $GE=2$ 的情形，判断 D", work: [
      "$DG=DE-GE=5-2=3$，所以 $DG=AE=3$", "$\\angle GDF=\\angle AED$（$DF\\parallel AE$，两直线平行，内错角相等）", "$DF=ED=5$",
      "$\\therefore\\triangle DGF\\cong\\triangle EAD$（SAS）", "$\\therefore\\angle DGF=\\angle EAD=90^\\circ$（全等三角形的对应角相等）", "$\\therefore\\angle EGF=180^\\circ-90^\\circ=90^\\circ$（$D$、$G$、$E$ 在一条直线上）",
      "$\\therefore$ 平行四边形 $GEHF$ 是矩形（有一个角是直角的平行四边形是矩形），D 正确"], why: "平行四边形要变成矩形，只差一个直角，所以去证明 $\\angle EGF=90^\\circ$。" },
    { title: "判断 C", work: [
      "如果 $EF=GH$，那么平行四边形 $GEHF$ 是矩形（对角线相等的平行四边形是矩形），$\\angle EGF$ 必须是 $90^\\circ$",
      "过点 $F$ 作 $DE$ 的垂线只有一条，由第 $4$ 步知道，只有 $GE=2$ 时 $\\angle EGF=90^\\circ$", "点 $G$ 移到别的位置时，$EF\\neq GH$", "$\\therefore$ C 不正确"], why: "C 说的是 $EF=GH$ 一直成立，但是点 $G$ 在动，只有一个位置才相等。" }],
  crux: 3, end: [5, "C 不正确"],
  options: [
    { key: "A", correct: true, reason: "$DB$、$EF$ 是菱形 $DEBF$ 的两条对角线，互相垂直。" },
    { key: "B", correct: true, reason: "点 $A$ 到 $DE$ 的垂线段长就是最小值 $\\dfrac{12}{5}$，垂足在 $D$、$E$ 之间，点 $G$ 能到达。" },
    { key: "C", correct: false, reason: "平行四边形的对角线互相平分，但不一定相等。把“平分”当成“相等”就会误以为 C 对。" },
    { key: "D", correct: true, reason: "$GE=2$ 时 $\\angle EGF=90^\\circ$，平行四边形 $GEHF$ 就成了矩形。" }],
  pitfalls: ["由 $GE=HF$ 就认为 $GH=EF$。$GE$、$HF$ 是平行四边形的对边，$GH$、$EF$ 是对角线，对边相等不能推出对角线相等。", "没有看到“不正确”，选了第一个说对的 A。"],
  summary: "动点题先找不变的形状：这里 $GEHF$ 总是平行四边形，再看什么时候多出一个直角。",
  figures: [
    { svg: '<svg viewBox="0 0 400 232" xmlns="http://www.w3.org/2000/svg"><polygon points="32.0,32.0 158.0,200.0 368.0,200.0 242.0,32.0" fill="#16a34a" fill-opacity="0.15" stroke="none"/><polygon points="32.0,200.0 368.0,200.0 368.0,32.0 32.0,32.0" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><polyline points="32.0,32.0 158.0,200.0" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><polyline points="368.0,200.0 242.0,32.0" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><polyline points="158.0,200.0 242.0,32.0" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><polyline points="32.0,32.0 368.0,200.0" fill="none" stroke="#e11d48" stroke-width="1.8" stroke-linejoin="round" stroke-dasharray="6 4"/><polyline points="32.0,200.0 112.6,139.5" fill="none" stroke="#2563eb" stroke-width="1.8" stroke-linejoin="round" stroke-dasharray="6 4"/><polyline points="204.0,108.0 212.1,112.0 208.0,120.0" fill="none" stroke="#e11d48" stroke-width="1.3" stroke-linejoin="round"/><polyline points="105.4,144.9 110.8,152.1 118.0,146.7" fill="none" stroke="#2563eb" stroke-width="1.3" stroke-linejoin="round"/><text x="19.0" y="211.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><text x="381.0" y="211.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><text x="381.0" y="31.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><text x="19.0" y="31.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D</text><text x="158.0" y="220.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">E</text><text x="242.0" y="23.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">F</text><text x="125.6" y="139.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">G</text></svg>', caption: "判断 A、B：DB 与 EF 垂直；AG 垂直于 DE 时最短", legend: [{ color: "#16a34a", style: "fill", label: "菱形 DEBF，四条边都是 5" }, { color: "#e11d48", style: "dash", label: "连接 BD，和 EF 垂直" }, { color: "#2563eb", style: "dash", label: "AG 垂直于 DE，这时 AG 最短" }] },
    { svg: '<svg viewBox="0 0 400 232" xmlns="http://www.w3.org/2000/svg"><polygon points="107.6,132.8 158.0,200.0 292.4,99.2 242.0,32.0" fill="#16a34a" fill-opacity="0.15" stroke="none"/><polygon points="32.0,32.0 107.6,132.8 242.0,32.0" fill="#2563eb" fill-opacity="0.15" stroke="none"/><polygon points="32.0,200.0 158.0,200.0 32.0,32.0" fill="#2563eb" fill-opacity="0.15" stroke="none"/><polygon points="32.0,200.0 368.0,200.0 368.0,32.0 32.0,32.0" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><polyline points="32.0,32.0 158.0,200.0" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><polyline points="368.0,200.0 242.0,32.0" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><polyline points="158.0,200.0 242.0,32.0" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><polyline points="107.6,132.8 292.4,99.2" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><polyline points="107.6,132.8 242.0,32.0" fill="none" stroke="#16a34a" stroke-width="1.8" stroke-linejoin="round" stroke-dasharray="6 4"/><polyline points="158.0,200.0 292.4,99.2" fill="none" stroke="#16a34a" stroke-width="1.8" stroke-linejoin="round" stroke-dasharray="6 4"/><polyline points="102.2,125.6 109.4,120.2 114.8,127.4" fill="none" stroke="#e11d48" stroke-width="1.3" stroke-linejoin="round"/><polyline points="41.0,200.0 41.0,191.0 32.0,191.0" fill="none" stroke="#e11d48" stroke-width="1.3" stroke-linejoin="round"/><text x="19.0" y="211.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><text x="381.0" y="211.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><text x="381.0" y="31.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><text x="19.0" y="31.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D</text><text x="158.0" y="220.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">E</text><text x="242.0" y="23.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">F</text><text x="93.6" y="140.2" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">G</text><text x="306.4" y="104.6" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">H</text></svg>', caption: "判断 D：GE = 2 时，四边形 GEHF 是矩形", legend: [{ color: "#16a34a", style: "dash", label: "连接 GF、EH，得到四边形 GEHF" }, { color: "#2563eb", style: "fill", label: "△DGF 与 △EAD 全等" }, { color: "#e11d48", style: "mark", label: "相等的直角：∠DGF = ∠EAD = 90°" }] }] },

"11": { answer: "$(x+2)(x-2)$",
  keys: [
    { q: "x² - 4", m: "$4$ 就是 $2^2$，这是两个平方相减。", at: [[1, "$x^2-4=x^2-2^2$"]] },
    { goal: true, q: "因式分解", m: "写成两个整式相乘。" }],
  knowledge: [{ name: "平方差公式", content: "$a^2-b^2=(a+b)(a-b)$。只有两项、都是平方、中间是减号时用。" }],
  idea: "只有两项，又是相减，把 $4$ 写成 $2^2$，再用平方差公式。",
  steps: [{ title: "用平方差公式分解", work: ["$x^2-4=x^2-2^2$", "$=(x+2)(x-2)$（平方差公式，$a$ 是 $x$，$b$ 是 $2$）"], why: "没有公因式可提，两项都是平方，中间是减号，符合平方差公式。" }],
  end: [1, "$=(x+2)(x-2)$"],
  check: "乘开检验：$(x+2)(x-2)=x^2-2x+2x-4=x^2-4$，和原式相同。",
  pitfalls: ["写成 $(x-2)^2$。$(x-2)^2=x^2-4x+4$，和 $x^2-4$ 不相等。"],
  summary: "两项相减、都能写成平方，就用平方差公式。" },

"12": { answer: "$15$",
  keys: [
    { q: "5 个红球和若干个白球", m: "设白球有 $n$ 个，球的总数就是 $5+n$。", at: [[1, "设白球有 $n$ 个，球的总数是 $(5+n)$ 个"]] },
    { q: "频率稳定在 0.25 附近", m: "试验次数很多时，频率可以当作概率，摸到红球的概率约是 $0.25$。", at: [[1, "摸到红球的概率约是 $0.25$"]] },
    { goal: true, q: "白球大约有", m: "求的是白球的个数，不是球的总数。" }],
  knowledge: [{ name: "用频率估计概率", content: "大量重复试验时，频率会稳定在一个数附近，可以用这个数估计概率。摸到红球的概率 $=\\dfrac{\\text{红球个数}}{\\text{球的总数}}$。" }],
  idea: "用频率 $0.25$ 估计概率，再由“红球个数除以总数等于 $0.25$”列方程。",
  steps: [
    { title: "列方程", work: ["设白球有 $n$ 个，球的总数是 $(5+n)$ 个", "摸到红球的概率约是 $0.25$（用频率估计概率）", "$\\therefore\\dfrac{5}{5+n}=0.25$"], why: "红球个数和概率都知道，只有总数不知道，用概率公式就能列方程。" },
    { title: "解方程", work: ["$5=0.25(5+n)$（两边同乘 $5+n$）", "$20=5+n$（两边同除以 $0.25$，$5\\div0.25=20$）", "$n=15$（移项，$20-5=15$）", "检验：$n=15$ 时，$5+n=20\\neq0$，$n=15$ 是原方程的解"], why: "未知数在分母里，先去分母，最后要检验。" }],
  crux: 1, end: [2, "$n=15$"],
  check: "红球占 $0.25$，也就是 $\\dfrac{1}{4}$，白球占 $\\dfrac{3}{4}$，白球个数是红球的 $3$ 倍：$5\\times3=15$，结果一致。",
  pitfalls: ["算出 $20$ 就填 $20$。$20$ 是球的总数，还要减去 $5$ 个红球。"],
  summary: "用稳定的频率当概率，列出“部分除以总数等于概率”，再看题目问的是部分还是总数。" },

"13": { answer: "$8$",
  keys: [
    { q: "AD 是 △ABC 的中线", m: "点 $D$ 是 $BC$ 的中点，$BC$ 是 $DC$ 的 $2$ 倍。", at: [[2, "$\\because AD$ 是 $\\triangle ABC$ 的中线"]] },
    { q: "E，F 分别是 AC，AD 的中点", m: "$EF$ 连接了 $\\triangle ADC$ 两条边的中点，是这个三角形的中位线。", at: [[1, "$\\because E$、$F$ 分别是 $AC$、$AD$ 的中点"]] },
    { q: "EF = 2", m: "$EF$ 是中位线，它的 $2$ 倍就是 $\\triangle ADC$ 的第三边 $DC$。", at: [[1, "$\\therefore DC=2EF=2\\times2=4$"]] },
    { goal: true, q: "BC 的长", m: "先求 $BC$ 的一半 $DC$。" }],
  knowledge: [
    { name: "三角形中位线定理", content: "连接三角形两边中点的线段叫中位线。中位线平行于第三边，并且等于第三边的一半。题目里出现两个中点时，先想它。" },
    { name: "三角形的中线", content: "连接一个顶点和对边中点的线段。它把对边分成相等的两段。" }],
  idea: "先在 $\\triangle ADC$ 中由中位线 $EF$ 求 $DC$，再由中线求 $BC$。",
  steps: [
    { title: "在 $\\triangle ADC$ 中求 $DC$", work: ["$\\because E$、$F$ 分别是 $AC$、$AD$ 的中点", "$\\therefore EF$ 是 $\\triangle ADC$ 的中位线（中位线的定义）", "$\\therefore EF=\\dfrac{1}{2}DC$（三角形中位线定理）", "$\\therefore DC=2EF=2\\times2=4$"], why: "$AC$ 和 $AD$ 是 $\\triangle ADC$ 的两条边，$E$、$F$ 正好是这两条边的中点。" },
    { title: "求 $BC$", work: ["$\\because AD$ 是 $\\triangle ABC$ 的中线", "$\\therefore BC=2DC$（中线把对边 $BC$ 分成相等的两段）", "$\\therefore BC=2\\times4=8$"], why: "$DC$ 只是 $BC$ 的一半，还要再乘 $2$。" }],
  crux: 1, end: [2, "$\\therefore BC=2\\times4=8$"],
  pitfalls: ["把 $EF$ 当成 $\\triangle ABC$ 的中位线，得到 $BC=4$。点 $F$ 在 $AD$ 上，不在 $AB$ 上，$EF$ 是 $\\triangle ADC$ 的中位线。"],
  summary: "看到两个中点，先找这两个中点在哪个三角形的两条边上，再用中位线定理。" },

"14": { answer: "$10$",
  keys: [
    { q: "沿边 AC 的方向平移到三角形 DEF", m: "$A$ 移到 $D$，$B$ 移到 $E$，$C$ 移到 $F$，每个点移动的距离都相等。", at: [[1, "$\\therefore AD=CF=BE$"]] },
    { q: "AF = 22", m: "$AF$ 由 $AD$、$CD$、$CF$ 三段组成。", at: [[2, "$\\because AF=AD+CD+CF=22$"]] },
    { q: "点 B 到点 E 的距离为 6", m: "$B$ 和 $E$ 是对应点，$6$ 就是平移的距离。", at: [[1, "$\\because BE=6$"]] }],
  knowledge: [{ name: "平移的性质", content: "平移时，每一对对应点之间的距离都相等，都等于平移的距离。" }],
  idea: "先由 $BE$ 得到平移的距离，也就是 $AD$ 和 $CF$ 的长，再从 $AF$ 里减去这两段。",
  steps: [
    { title: "求 $AD$ 和 $CF$", work: ["平移后，$A$ 与 $D$、$B$ 与 $E$、$C$ 与 $F$ 是对应点", "$\\therefore AD=CF=BE$（平移中对应点之间的距离相等）", "$\\because BE=6$", "$\\therefore AD=CF=6$"], why: "题目给的是 $B$、$E$ 的距离，要求的 $CD$ 在直线 $AF$ 上，用平移的性质把 $6$ 搬到 $AF$ 上。" },
    { title: "求 $CD$", work: ["$\\because AF=AD+CD+CF=22$（图中 $A$、$D$、$C$、$F$ 依次在一条直线上）", "$\\therefore CD=22-6-6=10$"], why: "看图，$AF$ 去掉左上端的 $AD$ 和右下端的 $CF$，中间剩下的就是 $CD$。" }],
  crux: 1, end: [2, "$\\therefore CD=22-6-6=10$"],
  pitfalls: ["只减去一个 $6$，得到 $16$。$16$ 是 $AC$ 的长，还要再减去 $AD$ 这一段。"],
  summary: "平移题先找一对对应点得到平移的距离，再把它用到其他对应点上。" },

"15": { answer: "$10$",
  keys: [
    { q: "∠BAC = 90°", m: "$AB$、$AC$ 是直角边，$\\triangle ABC$ 的面积能直接算。", at: [[3, "$S_{\\triangle ABC}=\\dfrac{1}{2}AB\\cdot AC=\\dfrac{1}{2}\\times5\\times4=10$"]] },
    { q: "D 是 BC 的中点", m: "$BD=DC$，而且 $AD$ 把 $\\triangle ABC$ 的面积分成相等的两半。", at: [[2, "$\\because D$ 是 $BC$ 的中点"], [3, "$\\therefore S_{\\triangle ADC}=\\dfrac{1}{2}S_{\\triangle ABC}=\\dfrac{1}{2}\\times10=5$"]] },
    { q: "E 是 AD 的中点", m: "$AE=DE$，是证明三角形全等要用的一组边。", at: [[1, "$\\because E$ 是 $AD$ 的中点"]] },
    { q: "AF ∥ BC", m: "平行线带来相等的内错角。", at: [[1, "$\\because AF\\parallel BC$"]] },
    { q: "AC = 4，AB = 5", m: "两条直角边的长，用来算面积。", at: [[3, "$S_{\\triangle ABC}=\\dfrac{1}{2}AB\\cdot AC=\\dfrac{1}{2}\\times5\\times4=10$"]] },
    { goal: true, q: "四边形 ADCF 的面积", m: "先证明它是平行四边形，再转化成三角形的面积。" }],
  knowledge: [
    { name: "平行四边形的判定", content: "一组对边平行且相等的四边形是平行四边形。" },
    { name: "面积的等分", content: "三角形的中线把三角形分成面积相等的两部分；平行四边形的一条对角线把它分成两个全等的三角形，面积也相等。" }],
  idea: "先用全等证明 $AF=BD$，得到四边形 $ADCF$ 是平行四边形。它的面积是 $\\triangle ADC$ 的 $2$ 倍，$\\triangle ADC$ 又是 $\\triangle ABC$ 的一半。",
  steps: [
    { title: "证明 $\\triangle AEF\\cong\\triangle DEB$，得到 $AF=DB$", work: ["$\\because AF\\parallel BC$", "$\\therefore\\angle AFE=\\angle DBE$（两直线平行，内错角相等）", "$\\angle AEF=\\angle DEB$（对顶角相等）", "$\\because E$ 是 $AD$ 的中点", "$\\therefore AE=DE$（中点的定义）", "$\\therefore\\triangle AEF\\cong\\triangle DEB$（AAS）", "$\\therefore AF=DB$（全等三角形的对应边相等）"], why: "有平行线，又有中点 $E$，$AD$ 和 $BF$ 在 $E$ 处交叉，形成一对全等三角形。" },
    { title: "说明四边形 $ADCF$ 是平行四边形", work: ["$\\because D$ 是 $BC$ 的中点", "$\\therefore DB=DC$（中点的定义）", "$\\therefore AF=DC$（$AF$ 和 $DC$ 都等于 $DB$）", "又 $\\because AF\\parallel BC$，$DC$ 在 $BC$ 上", "$\\therefore AF\\parallel DC$", "$\\therefore$ 四边形 $ADCF$ 是平行四边形（一组对边平行且相等的四边形是平行四边形）"], why: "$AF\\parallel DC$ 已经知道，只要再有 $AF=DC$ 就能判定。" },
    { title: "求面积", work: ["$S_{\\triangle ABC}=\\dfrac{1}{2}AB\\cdot AC=\\dfrac{1}{2}\\times5\\times4=10$（两条直角边互为底和高）", "$\\therefore S_{\\triangle ADC}=\\dfrac{1}{2}S_{\\triangle ABC}=\\dfrac{1}{2}\\times10=5$（中线 $AD$ 平分三角形的面积）", "$\\therefore S_{\\text{四边形}ADCF}=2S_{\\triangle ADC}=2\\times5=10$（对角线 $AC$ 把平行四边形分成面积相等的两部分）"], why: "题目给的 $AB$、$AC$ 是 $\\triangle ABC$ 的直角边，所以把四边形的面积往 $\\triangle ABC$ 上转化。" }],
  crux: 3, end: [3, "$\\therefore S_{\\text{四边形}ADCF}=2S_{\\triangle ADC}=2\\times5=10$"],
  check: "换一种办法：$AD=\\dfrac{1}{2}BC=DC$（直角三角形斜边上的中线等于斜边的一半），所以四边形 $ADCF$ 是菱形。连接 $DF$，由 $AF\\parallel BD$、$AF=BD$ 知四边形 $ABDF$ 是平行四边形，$DF=AB=5$。菱形面积 $=\\dfrac{1}{2}AC\\cdot DF=\\dfrac{1}{2}\\times4\\times5=10$，结果一致。",
  pitfalls: ["把 $4\\times5=20$ 当成面积。$AB\\cdot AC$ 是 $\\triangle ABC$ 面积的 $2$ 倍，还要乘 $\\dfrac{1}{2}$。"],
  summary: "四边形的面积不好直接算时，先判断四边形的形状，再用中线、对角线转化成已知三角形的面积。" },

"16": { answer: "（1）$a(m-3)^2$；（2）$\\dfrac{1}{a-1}$",
  keys: [
    { q: "am² - 6ma + 9a", m: "三项里都有字母 $a$，先提出公因式 $a$。", at: [[1, "$am^2-6ma+9a=a(m^2-6m+9)$"]] },
    { goal: true, q: "因式分解", m: "要分解到每个因式都不能再分解。", at: [[2, "$=a(m-3)^2$"]] },
    { q: "a² - 1", m: "平方差，能分解成 $(a+1)(a-1)$。", at: [[3, "$a^2-1=(a+1)(a-1)$"]] },
    { q: "a² + a", m: "两项都有 $a$，提公因式后出现 $a+1$，正好可以约分。", at: [[3, "$a^2+a=a(a+1)$"]] }],
  knowledge: [
    { name: "因式分解的顺序", content: "先看有没有公因式，有就先提出来；再看能不能用公式；最后检查每个因式能不能再分解。" },
    { name: "完全平方公式", content: "$a^2-2ab+b^2=(a-b)^2$。有三项，首尾两项分别是 $a$、$b$ 的平方，中间一项是 $a$ 与 $b$ 乘积的 $2$ 倍时用。" },
    { name: "分式的乘法", content: "分子乘分子，分母乘分母。能分解的先分解，先约分再相乘。" }],
  idea: "第 (1) 问先提公因式 $a$，再用完全平方公式。第 (2) 问先把分子、分母分解，再约分。",
  steps: [
    { title: "第 (1) 问：提公因式", work: ["$am^2-6ma+9a=a(m^2-6m+9)$（每一项都提出 $a$）"], why: "因式分解的第一步总是先找公因式，三项都含 $a$。" },
    { title: "第 (1) 问：用完全平方公式", work: ["$m^2-6m+9=m^2-2\\cdot m\\cdot3+3^2=(m-3)^2$（完全平方公式）", "$\\therefore$ 原式 $=a(m-3)^2$"], why: "括号里有三项，$m^2$ 和 $9$ 都是平方，中间 $6m$ 是 $2\\cdot m\\cdot3$。" },
    { title: "第 (2) 问：先分解", work: ["$a^2-1=(a+1)(a-1)$（平方差公式）", "$a^2+a=a(a+1)$（提公因式 $a$）", "原式 $=\\dfrac{a}{(a+1)(a-1)}\\cdot\\dfrac{a(a+1)}{a^2}$"], why: "分解以后才看得到相同的因式，才能约分。" },
    { title: "第 (2) 问：约分", work: ["$=\\dfrac{a\\cdot a(a+1)}{(a+1)(a-1)\\cdot a^2}$（分子乘分子，分母乘分母）", "$=\\dfrac{1}{a-1}$（约去公因式 $a^2$ 和 $a+1$）"], why: "分子里的 $a\\cdot a$ 就是 $a^2$，和分母的 $a^2$ 正好约去。" }],
  crux: 3, end: [4, "$=\\dfrac{1}{a-1}$"],
  check: "第 (2) 问取 $a=2$：原式 $=\\dfrac{2}{3}\\times\\dfrac{6}{4}=1$，$\\dfrac{1}{a-1}$ 也等于 $1$，结果一致。",
  pitfalls: ["第 (1) 问只写到 $a(m^2-6m+9)$ 就停下。括号里还能分解，没有分解完要扣分。", "第 (2) 问全部约完后，分子写成 $0$。约去后剩下的因数是 $1$，不是 $0$。"],
  summary: "因式分解先提公因式再用公式；分式相乘先分解再约分。" },

"17": { answer: "（1）$x_1=2+\\sqrt{7}$，$x_2=2-\\sqrt{7}$；（2）$x=10$",
  keys: [
    { q: "x² - 4x - 3 = 0", m: "左边不能直接分解因式，二次项系数是 $1$，一次项系数是偶数，用配方法最方便。", at: [[1, "$x^2-4x=3$"]] },
    { q: "x / (x - 2) - 3 / (x + 2) = 1", m: "分母是 $x-2$ 和 $x+2$，两边同乘 $(x+2)(x-2)$ 去分母。", at: [[3, "$x(x+2)-3(x-2)=(x+2)(x-2)$"]] },
    { goal: true, q: "解方程", m: "分式方程求出 $x$ 后还要检验。", at: [[4, "$(x+2)(x-2)=12\\times8=96\\neq0$"]] }],
  knowledge: [
    { name: "配方法", content: "把常数项移到右边，两边同时加上“一次项系数一半的平方”，左边就成了完全平方，再开平方。二次项系数是 $1$、一次项系数是偶数时最方便。" },
    { name: "分式方程的解法", content: "两边同乘最简公分母，化成整式方程；解出来以后，代入最简公分母检验，不等于 $0$ 才是原方程的解。" }],
  idea: "第 (1) 问用配方法。第 (2) 问先去分母，变成整式方程再解，最后检验。",
  steps: [
    { title: "第 (1) 问：配方", work: ["$x^2-4x=3$（把 $-3$ 移到右边，变成 $+3$）", "$x^2-4x+4=3+4$（一次项系数 $-4$ 的一半是 $-2$，$(-2)^2=4$，两边同时加 $4$）", "$(x-2)^2=7$（完全平方公式）"], why: "找不到乘积是 $-3$、和是 $-4$ 的两个整数，不能用十字相乘，就用配方法。" },
    { title: "第 (1) 问：开平方", work: ["$x-2=\\pm\\sqrt{7}$（正数有两个平方根）", "$x_1=2+\\sqrt{7}$，$x_2=2-\\sqrt{7}$（把 $-2$ 移到右边）"], why: "左边已经是一个平方，两边开平方就去掉了平方。" },
    { title: "第 (2) 问：化成整式方程并求解", work: ["$x(x+2)-3(x-2)=(x+2)(x-2)$（两边同乘 $(x+2)(x-2)$，右边的 $1$ 也要乘）", "$x^2+2x-3x+6=x^2-4$（去括号，$-3\\times(-2)=+6$）", "$x^2-x^2+2x-3x=-4-6$（移项）", "$-x=-10$（合并同类项）", "$x=10$（两边同除以 $-1$）"], why: "未知数在分母里，先去分母，变成会解的整式方程。" },
    { title: "第 (2) 问：检验", work: ["当 $x=10$ 时，$(x+2)(x-2)=12\\times8=96\\neq0$", "$\\therefore x=10$ 是原分式方程的解"], why: "去分母时两边乘了含 $x$ 的式子，要确认这个式子不等于 $0$。" }],
  crux: 3, end: [4, "$\\therefore x=10$"],
  check: "把 $x=10$ 代入原方程左边：$\\dfrac{10}{8}-\\dfrac{3}{12}=\\dfrac{5}{4}-\\dfrac{1}{4}=1$，和右边相等。",
  pitfalls: ["去分母时右边的 $1$ 忘记乘 $(x+2)(x-2)$，方程就变了。", "去括号时把 $-3(x-2)$ 写成 $-3x-6$。负数乘负数得正数，应当是 $-3x+6$。"],
  summary: "一元二次方程不好分解就配方；分式方程按“去分母、解整式方程、检验”三步做。" },

"18": { answer: "四边形 $ABCD$ 是平行四边形（由 $\\mathrm{Rt}\\triangle ABD\\cong\\mathrm{Rt}\\triangle CDB$ 得 $AB=CD$，再结合 $AD=BC$ 证得）",
  keys: [
    { q: "AB ⊥ BD，CD ⊥ BD", m: "$\\angle ABD$ 和 $\\angle CDB$ 都是直角，得到两个直角三角形。", at: [[1, "$\\because AB\\perp BD$，$CD\\perp BD$"]] },
    { q: "AD = BC", m: "$AD$、$BC$ 是两个直角三角形的斜边；它们又是四边形的一组对边。", at: [[1, "$AD=CB$（已知）"], [2, "又 $\\because AD=BC$（已知）"]] },
    { goal: true, q: "四边形 ABCD 是平行四边形", m: "已经有一组对边相等，再证明另一组对边 $AB=CD$。" }],
  knowledge: [
    { name: "直角三角形全等的判定 HL", content: "斜边和一条直角边分别相等的两个直角三角形全等。有直角、又知道斜边相等时用。" },
    { name: "平行四边形的判定", content: "两组对边分别相等的四边形是平行四边形。" }],
  idea: "已经知道 $AD=BC$，只差 $AB=CD$。这两条边在两个直角三角形里，用 HL 证明全等就能得到。",
  steps: [
    { title: "证明 $\\mathrm{Rt}\\triangle ABD\\cong\\mathrm{Rt}\\triangle CDB$", work: ["$\\because AB\\perp BD$，$CD\\perp BD$（已知）", "$\\therefore\\angle ABD=\\angle CDB=90^\\circ$（垂直的定义）", "在 $\\mathrm{Rt}\\triangle ABD$ 和 $\\mathrm{Rt}\\triangle CDB$ 中：", "$AD=CB$（已知）", "$BD=DB$（公共边）", "$\\therefore\\mathrm{Rt}\\triangle ABD\\cong\\mathrm{Rt}\\triangle CDB$（HL）"], why: "$AD$、$CB$ 是斜边，$BD$ 是两个三角形共用的直角边，正好满足 HL。" },
    { title: "证明四边形 $ABCD$ 是平行四边形", work: ["$\\therefore AB=CD$（全等三角形的对应边相等）", "又 $\\because AD=BC$（已知）", "$\\therefore$ 四边形 $ABCD$ 是平行四边形（两组对边分别相等的四边形是平行四边形）"], why: "题目已经给了一组对边相等，再有一组相等就够了。" }],
  crux: 1, end: [2, "四边形 $ABCD$ 是平行四边形"],
  pitfalls: ["写成用 SAS 证明全等。直角夹在 $AB$ 与 $BD$ 之间，而已知相等的是斜边 $AD$ 和 $CB$，不是夹直角的两条边，要用 HL。", "只写“一组对边 $AD=BC$ 相等”就下结论。只有一组对边相等，不能判定平行四边形。"],
  summary: "证明平行四边形，先看已有哪一组对边的条件，再用全等三角形补上缺的条件。" },

"19": { answer: "（1）$A_1(-2,-3)$，$B_1(-3,-1)$，顺次连接 $O$、$A_1$、$B_1$；（2）$A_2(-3,2)$，$B_2(-1,3)$，顺次连接 $O$、$A_2$、$B_2$",
  keys: [
    { q: "A(2, 3)，B(3, 1)，O(0, 0)", m: "原来三个顶点的坐标，变换从这里开始。", at: [[1, "$A(2,3)\\to A_1(-2,-3)$"]] },
    { q: "以点 O 为对称中心", m: "关于原点对称，横坐标、纵坐标都变成相反数。", at: [[1, "关于原点对称的两个点，横坐标、纵坐标都互为相反数"]] },
    { q: "将 △OA₁B₁ 按顺时针方向旋转 90°", m: "转的是 $\\triangle OA_1B_1$，不是 $\\triangle OAB$；方向是顺时针，和钟表指针的方向相同。", at: [[2, "顺时针旋转 $90^\\circ$ 后"], [3, "顺时针旋转 $90^\\circ$ 后"]] }],
  knowledge: [
    { name: "关于原点对称的点", content: "点 $(x,y)$ 关于原点的对称点是 $(-x,-y)$。" },
    { name: "旋转的性质", content: "对应点到旋转中心的距离相等；对应点与旋转中心连线的夹角等于旋转角。所以 $OA_2=OA_1$，$\\angle A_1OA_2=90^\\circ$。" }],
  idea: "点 $O$ 是中心，位置不动，只要找出另外两个顶点的新位置，再连线。",
  steps: [
    { title: "第 (1) 问：求 $A_1$、$B_1$ 并画图", work: ["关于原点对称的两个点，横坐标、纵坐标都互为相反数", "$A(2,3)\\to A_1(-2,-3)$", "$B(3,1)\\to B_1(-3,-1)$", "描出 $A_1$、$B_1$，顺次连接 $O$、$A_1$、$B_1$（图中蓝色三角形）"], why: "对称中心就是原点，可以直接用坐标的规律。" },
    { title: "第 (2) 问：旋转 $A_1$", work: ["从点 $O$ 走到 $A_1$：向左 $2$ 格，再向下 $3$ 格", "顺时针旋转 $90^\\circ$ 后，“向左”变成“向上”，“向下”变成“向左”", "从点 $O$ 走到 $A_2$：向上 $2$ 格，再向左 $3$ 格", "$\\therefore A_2(-3,2)$"], why: "把点的位置拆成横着走和竖着走，分别转 $90^\\circ$，不容易转错。" },
    { title: "第 (2) 问：旋转 $B_1$ 并画图", work: ["从点 $O$ 走到 $B_1$：向左 $3$ 格，再向下 $1$ 格", "顺时针旋转 $90^\\circ$ 后，从点 $O$ 走到 $B_2$：向上 $3$ 格，再向左 $1$ 格", "$\\therefore B_2(-1,3)$", "描出 $A_2$、$B_2$，顺次连接 $O$、$A_2$、$B_2$（图中红色三角形）"], why: "$B_1$ 的转法和 $A_1$ 相同，方向的变化也相同。" }],
  crux: 2, end: [3, "$\\therefore B_2(-1,3)$"],
  check: "用长度检验：$OA_1^2=2^2+3^2=13$，$OA_2^2=3^2+2^2=13$，所以 $OA_1=OA_2$，符合旋转的性质。",
  pitfalls: ["第 (2) 问转了 $\\triangle OAB$。题目要转的是第 (1) 问画出的 $\\triangle OA_1B_1$。", "把顺时针转成逆时针，$A_2$ 会画到第四象限的 $(3,-2)$。顺时针时，左边的点先转到上面。"],
  summary: "在方格里旋转 $90^\\circ$，把“左右几格、上下几格”分别转过去，再描点连线。",
  figures: [{ svg: '<svg viewBox="0 0 372 372" xmlns="http://www.w3.org/2000/svg"><polyline points="34.0,338.0 34.0,34.0" fill="none" stroke="#cbd5e1" stroke-width="0.8" stroke-linejoin="round"/><polyline points="34.0,338.0 338.0,338.0" fill="none" stroke="#cbd5e1" stroke-width="0.8" stroke-linejoin="round"/><polyline points="72.0,338.0 72.0,34.0" fill="none" stroke="#cbd5e1" stroke-width="0.8" stroke-linejoin="round"/><polyline points="34.0,300.0 338.0,300.0" fill="none" stroke="#cbd5e1" stroke-width="0.8" stroke-linejoin="round"/><polyline points="110.0,338.0 110.0,34.0" fill="none" stroke="#cbd5e1" stroke-width="0.8" stroke-linejoin="round"/><polyline points="34.0,262.0 338.0,262.0" fill="none" stroke="#cbd5e1" stroke-width="0.8" stroke-linejoin="round"/><polyline points="148.0,338.0 148.0,34.0" fill="none" stroke="#cbd5e1" stroke-width="0.8" stroke-linejoin="round"/><polyline points="34.0,224.0 338.0,224.0" fill="none" stroke="#cbd5e1" stroke-width="0.8" stroke-linejoin="round"/><polyline points="186.0,338.0 186.0,34.0" fill="none" stroke="#cbd5e1" stroke-width="0.8" stroke-linejoin="round"/><polyline points="34.0,186.0 338.0,186.0" fill="none" stroke="#cbd5e1" stroke-width="0.8" stroke-linejoin="round"/><polyline points="224.0,338.0 224.0,34.0" fill="none" stroke="#cbd5e1" stroke-width="0.8" stroke-linejoin="round"/><polyline points="34.0,148.0 338.0,148.0" fill="none" stroke="#cbd5e1" stroke-width="0.8" stroke-linejoin="round"/><polyline points="262.0,338.0 262.0,34.0" fill="none" stroke="#cbd5e1" stroke-width="0.8" stroke-linejoin="round"/><polyline points="34.0,110.0 338.0,110.0" fill="none" stroke="#cbd5e1" stroke-width="0.8" stroke-linejoin="round"/><polyline points="300.0,338.0 300.0,34.0" fill="none" stroke="#cbd5e1" stroke-width="0.8" stroke-linejoin="round"/><polyline points="34.0,72.0 338.0,72.0" fill="none" stroke="#cbd5e1" stroke-width="0.8" stroke-linejoin="round"/><polyline points="338.0,338.0 338.0,34.0" fill="none" stroke="#cbd5e1" stroke-width="0.8" stroke-linejoin="round"/><polyline points="34.0,34.0 338.0,34.0" fill="none" stroke="#cbd5e1" stroke-width="0.8" stroke-linejoin="round"/><polyline points="11.2,186.0 364.6,186.0" fill="none" stroke="#1f2937" stroke-width="1.3" stroke-linejoin="round"/><polyline points="186.0,360.8 186.0,7.4" fill="none" stroke="#1f2937" stroke-width="1.3" stroke-linejoin="round"/><path d="M364.6,186.0 l-8,-3.5 v7 z" fill="#1f2937"/><path d="M186.0,7.4 l-3.5,8 h7 z" fill="#1f2937"/><text x="362.6" y="206.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">x</text><text x="200.0" y="18.8" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">y</text><polygon points="186.0,186.0 110.0,300.0 72.0,224.0" fill="#2563eb" fill-opacity="0.15" stroke="none"/><polygon points="186.0,186.0 72.0,110.0 148.0,72.0" fill="#e11d48" fill-opacity="0.15" stroke="none"/><polygon points="186.0,186.0 262.0,72.0 300.0,148.0" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><polygon points="186.0,186.0 110.0,300.0 72.0,224.0" fill="none" stroke="#2563eb" stroke-width="1.8" stroke-linejoin="round"/><polygon points="186.0,186.0 72.0,110.0 148.0,72.0" fill="none" stroke="#e11d48" stroke-width="1.8" stroke-linejoin="round"/><polyline points="179.3,196.0 169.4,189.3 176.0,179.3" fill="none" stroke="#e11d48" stroke-width="1.3" stroke-linejoin="round"/><text x="198.0" y="205.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">O</text><text x="270.0" y="66.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><text x="313.0" y="155.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><text x="104.0" y="319.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#2563eb">A₁</text><text x="57.0" y="231.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#2563eb">B₁</text><text x="57.0" y="111.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#e11d48">A₂</text><text x="150.0" y="65.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#e11d48">B₂</text></svg>', caption: "黑色是原来的 △OAB，蓝色是第 (1) 问的图形，红色是第 (2) 问的图形", legend: [{ color: "#2563eb", style: "solid", label: "△OA₁B₁，与 △OAB 关于点 O 成中心对称" }, { color: "#e11d48", style: "solid", label: "△OA₂B₂，由 △OA₁B₁ 顺时针旋转 90° 得到" }, { color: "#e11d48", style: "mark", label: "直角标记：∠A₁OA₂ = 90°" }] }] },

"20": { answer: "（1）$\\dfrac{1}{4}$；（2）$\\dfrac{7}{16}$",
  keys: [
    { q: "随机抽取一张邮票，抽中是 D（寒露）的概率", m: "四张里只有一张是 D。", at: [[1, "$\\therefore P(\\text{抽中 D})=\\dfrac{1}{4}$"]] },
    { q: "正面朝下放回", m: "第二次抽时还是四张，第一次抽到的也可能再抽到，所以有 $(C,C)$ 这样的结果。", at: [[2, "第二次抽取时仍有 $4$ 张"]] },
    { q: "树状图或列表", m: "两次抽取，每次 $4$ 种可能，用表格不会漏。", at: [[2, "一共有 $4\\times4=16$ 种等可能的结果"]] },
    { q: "至少有一张是 C（立秋）", m: "一张是 C、两张都是 C，都要算进去。", at: [[3, "至少有一张是 C 的结果有 $7$ 种"]] }],
  knowledge: [{ name: "用列举法求概率", content: "如果一共有 $n$ 种等可能的结果，其中符合要求的有 $m$ 种，那么概率 $P=\\dfrac{m}{n}$。分两步抽取时，用列表或树状图列出全部结果。" }],
  idea: "第 (1) 问直接用公式。第 (2) 问先列表写出全部结果，再数含有 C 的结果。",
  steps: [
    { title: "第 (1) 问：抽中 D 的概率", work: ["一共有 $4$ 张邮票，每张被抽中的可能性相同，D 有 $1$ 张", "$\\therefore P(\\text{抽中 D})=\\dfrac{1}{4}$（概率公式）"], why: "邮票背面相同又洗匀，每张被抽中的机会相等。" },
    { title: "第 (2) 问：列表", work: ["抽完放回，第二次抽取时仍有 $4$ 张", "列出表格（见图解），括号里前一个字母是第一次抽到的，后一个字母是第二次抽到的", "一共有 $4\\times4=16$ 种等可能的结果"], why: "两次抽取，每次都有 $4$ 种可能，列表最清楚。" },
    { title: "第 (2) 问：数出符合的结果", work: ["第一次是 C 的有 $4$ 种：$(C,A)$、$(C,B)$、$(C,C)$、$(C,D)$", "第一次不是 C、第二次是 C 的有 $3$ 种：$(A,C)$、$(B,C)$、$(D,C)$", "至少有一张是 C 的结果有 $7$ 种（$4+3=7$）", "$\\therefore P(\\text{至少有一张是 C})=\\dfrac{7}{16}$（概率公式）"], why: "按第一次是不是 C 分成两类来数，$(C,C)$ 就不会数两遍。" }],
  crux: 3, end: [3, "$\\therefore P(\\text{至少有一张是 C})=\\dfrac{7}{16}$"],
  check: "反过来算：两次都不是 C 的结果有 $3\\times3=9$ 种，$16-9=7$，结果一致。",
  pitfalls: ["把 $(C,C)$ 数了两遍，得到 $\\dfrac{8}{16}$。C 这一行和 C 这一列在 $(C,C)$ 处重合，只能数一次。", "没有看到“放回”，去掉了两张相同的结果，总数算成 $12$ 种。"],
  summary: "两次抽取用列表；先看放回不放回，再数符合的结果，“至少有一张”包括一张和两张。",
  figures: [{ svg: '<svg viewBox="0 0 420 238" xmlns="http://www.w3.org/2000/svg"><text x="130.0" y="102.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">(A, A)</text><text x="210.0" y="102.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">(A, B)</text><polygon points="250.0,80.0 330.0,80.0 330.0,114.0 250.0,114.0" fill="#e11d48" fill-opacity="0.16" stroke="none"/><text x="290.0" y="102.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">(A, C)</text><text x="370.0" y="102.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">(A, D)</text><text x="130.0" y="136.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">(B, A)</text><text x="210.0" y="136.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">(B, B)</text><polygon points="250.0,114.0 330.0,114.0 330.0,148.0 250.0,148.0" fill="#e11d48" fill-opacity="0.16" stroke="none"/><text x="290.0" y="136.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">(B, C)</text><text x="370.0" y="136.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">(B, D)</text><polygon points="90.0,148.0 170.0,148.0 170.0,182.0 90.0,182.0" fill="#e11d48" fill-opacity="0.16" stroke="none"/><text x="130.0" y="170.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">(C, A)</text><polygon points="170.0,148.0 250.0,148.0 250.0,182.0 170.0,182.0" fill="#e11d48" fill-opacity="0.16" stroke="none"/><text x="210.0" y="170.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">(C, B)</text><polygon points="250.0,148.0 330.0,148.0 330.0,182.0 250.0,182.0" fill="#e11d48" fill-opacity="0.16" stroke="none"/><text x="290.0" y="170.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">(C, C)</text><polygon points="330.0,148.0 410.0,148.0 410.0,182.0 330.0,182.0" fill="#e11d48" fill-opacity="0.16" stroke="none"/><text x="370.0" y="170.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">(C, D)</text><text x="130.0" y="204.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">(D, A)</text><text x="210.0" y="204.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">(D, B)</text><polygon points="250.0,182.0 330.0,182.0 330.0,216.0 250.0,216.0" fill="#e11d48" fill-opacity="0.16" stroke="none"/><text x="290.0" y="204.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">(D, C)</text><text x="370.0" y="204.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">(D, D)</text><text x="130.0" y="68.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><text x="52.0" y="102.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><text x="210.0" y="68.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><text x="52.0" y="136.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><text x="290.0" y="68.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><text x="52.0" y="170.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><text x="370.0" y="68.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D</text><text x="52.0" y="204.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D</text><polyline points="14.0,46.0 14.0,216.0" fill="none" stroke="#1f2937" stroke-width="1.2" stroke-linejoin="round"/><polyline points="90.0,46.0 90.0,216.0" fill="none" stroke="#1f2937" stroke-width="1.2" stroke-linejoin="round"/><polyline points="170.0,46.0 170.0,216.0" fill="none" stroke="#1f2937" stroke-width="1.2" stroke-linejoin="round"/><polyline points="250.0,46.0 250.0,216.0" fill="none" stroke="#1f2937" stroke-width="1.2" stroke-linejoin="round"/><polyline points="330.0,46.0 330.0,216.0" fill="none" stroke="#1f2937" stroke-width="1.2" stroke-linejoin="round"/><polyline points="410.0,46.0 410.0,216.0" fill="none" stroke="#1f2937" stroke-width="1.2" stroke-linejoin="round"/><polyline points="14.0,46.0 410.0,46.0" fill="none" stroke="#1f2937" stroke-width="1.2" stroke-linejoin="round"/><polyline points="14.0,80.0 410.0,80.0" fill="none" stroke="#1f2937" stroke-width="1.2" stroke-linejoin="round"/><polyline points="14.0,114.0 410.0,114.0" fill="none" stroke="#1f2937" stroke-width="1.2" stroke-linejoin="round"/><polyline points="14.0,148.0 410.0,148.0" fill="none" stroke="#1f2937" stroke-width="1.2" stroke-linejoin="round"/><polyline points="14.0,182.0 410.0,182.0" fill="none" stroke="#1f2937" stroke-width="1.2" stroke-linejoin="round"/><polyline points="14.0,216.0 410.0,216.0" fill="none" stroke="#1f2937" stroke-width="1.2" stroke-linejoin="round"/><text x="250.0" y="28.8" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#1f2937">第二次抽到</text><text x="52.0" y="67.4" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#1f2937">第一次抽到</text></svg>', caption: "全部 16 种结果，涂色的 7 种至少有一张是 C（立秋）", legend: [{ color: "#e11d48", style: "fill", label: "至少有一张是 C 的结果，共 7 种" }] }] },

"21": { answer: "（1）四边形 $ABCD$ 是正方形；（2）$BC=1+\\dfrac{\\sqrt{2}}{2}$",
  keys: [
    { q: "∠B = ∠D = 90°", m: "四边形已经有两个直角，再有一个直角就是矩形。", at: [[1, "$\\because\\angle B=\\angle D=\\angle BAD=90^\\circ$"], [3, "$\\angle AGE=\\angle B=90^\\circ$"]] },
    { q: "点 B，D 恰好都和点 G 重合", m: "$AB$ 和 $AD$ 折叠后都落在 $AG$ 上，所以 $AB=AG=AD$；同样有 $BE=GE$，$DF=GF$。", at: [[2, "$AB=AG$，$AD=AG$（折叠前后的对应边相等）"], [3, "$BE=GE$，$DF=GF$（折叠前后的对应边相等）"]] },
    { q: "∠EAF = 45°", m: "$\\angle BAD$ 正好是 $\\angle EAF$ 的 $2$ 倍，等于 $90^\\circ$。", at: [[1, "$=2\\angle EAF=2\\times45^\\circ=90^\\circ$"]] },
    { q: "EC = FC = 1", m: "$\\triangle ECF$ 是等腰直角三角形，能求出 $EF$。", at: [[4, "$EF=\\sqrt{EC^2+FC^2}=\\sqrt{1^2+1^2}=\\sqrt{2}$"]] },
    { goal: true, q: "求 BC 的长度", m: "$BC=BE+EC$，$EC$ 已知，只要求 $BE$。" }],
  knowledge: [
    { name: "折叠的性质", content: "折叠前后的图形全等，对应边相等，对应角相等。" },
    { name: "正方形的判定", content: "三个角是直角的四边形是矩形；有一组邻边相等的矩形是正方形。" },
    { name: "勾股定理", content: "直角三角形中，两条直角边的平方和等于斜边的平方。" }],
  idea: "第 (1) 问由折叠得到 $\\angle BAD=90^\\circ$ 和 $AB=AD$。第 (2) 问先求 $EF$，再说明 $EF$ 等于 $BE$ 与 $DF$ 的和，从而求出 $BE$。",
  steps: [
    { title: "第 (1) 问：证明四边形 $ABCD$ 是矩形", work: ["由折叠得 $\\angle BAE=\\angle GAE$，$\\angle DAF=\\angle GAF$（折叠前后的对应角相等）", "$\\angle BAD=\\angle BAE+\\angle GAE+\\angle GAF+\\angle DAF$（四个角合起来就是 $\\angle BAD$）", "$=2(\\angle GAE+\\angle GAF)$（把 $\\angle BAE$ 换成 $\\angle GAE$，把 $\\angle DAF$ 换成 $\\angle GAF$）", "$=2\\angle EAF=2\\times45^\\circ=90^\\circ$（$\\angle GAE$ 与 $\\angle GAF$ 合起来是 $\\angle EAF$）", "$\\because\\angle B=\\angle D=\\angle BAD=90^\\circ$", "$\\therefore$ 四边形 $ABCD$ 是矩形（三个角是直角的四边形是矩形）"], why: "折叠带来两对相等的角，$45^\\circ$ 的 $2$ 倍正好是直角。" },
    { title: "第 (1) 问：证明 $AB=AD$", work: ["由折叠得 $AB=AG$，$AD=AG$（折叠前后的对应边相等）", "$\\therefore AB=AD$（$AB$ 和 $AD$ 都等于 $AG$）", "$\\therefore$ 矩形 $ABCD$ 是正方形（有一组邻边相等的矩形是正方形）"], why: "矩形变成正方形，只差一组邻边相等。点 $B$、$D$ 都落在点 $G$，所以用 $AG$ 作桥梁。" },
    { title: "第 (2) 问：证明 $EF=BE+DF$", work: ["由折叠得 $\\angle AGE=\\angle B=90^\\circ$，$\\angle AGF=\\angle D=90^\\circ$（折叠前后的对应角相等）", "$\\therefore\\angle AGE+\\angle AGF=180^\\circ$", "$\\therefore$ 点 $E$、$G$、$F$ 在同一条直线上（点 $E$、$F$ 在 $AG$ 的两侧，两个直角拼成一个平角）", "由折叠得 $BE=GE$，$DF=GF$（折叠前后的对应边相等）", "$\\therefore EF=GE+GF=BE+DF$"], why: "要用 $EF$ 去求 $BE$，先要确认点 $G$ 在线段 $EF$ 上。" },
    { title: "第 (2) 问：求 $EF$ 和 $BE$", work: ["$\\because$ 四边形 $ABCD$ 是正方形", "$\\therefore\\angle C=90^\\circ$，$BC=CD$（正方形的性质）", "$EF=\\sqrt{EC^2+FC^2}=\\sqrt{1^2+1^2}=\\sqrt{2}$（在 $\\mathrm{Rt}\\triangle ECF$ 中用勾股定理）", "$BE=BC-EC=BC-1$，$DF=CD-FC=CD-1$", "$\\therefore BE=DF$（$BC=CD$）", "$\\therefore2BE=EF=\\sqrt{2}$（把 $DF=BE$ 代入 $EF=BE+DF$）", "$\\therefore BE=\\dfrac{\\sqrt{2}}{2}$"], why: "$EC=FC$，正方形的边又相等，所以剩下的 $BE$ 和 $DF$ 也相等，各占 $EF$ 的一半。" },
    { title: "第 (2) 问：求 $BC$", work: ["$BC=BE+EC=\\dfrac{\\sqrt{2}}{2}+1$"], why: "$BC$ 由 $BE$ 和 $EC$ 两段组成。" }],
  crux: 3, end: [5, "$BC=BE+EC=\\dfrac{\\sqrt{2}}{2}+1$"],
  pitfalls: ["第 (1) 问只证明了 $AB=AD$ 和两个直角，就说是正方形。还要证明 $\\angle BAD=90^\\circ$，先得到矩形。", "第 (2) 问直接写 $EF=BE+DF$，没有说明点 $E$、$G$、$F$ 在同一条直线上，会扣步骤分。"],
  summary: "折叠题先写出所有相等的边和角，再把要求的线段转到一个能用勾股定理的直角三角形里。" },

"22": { answer: "（1）每千克 A 蜜桃进价 $8$ 元，B 蜜桃进价 $12$ 元；（2）购进 A 蜜桃 $25$ 千克、B 蜜桃 $75$ 千克时利润最大，最大利润为 $550$ 元",
  keys: [
    { q: "数量相等", m: "买到的 A 蜜桃和 B 蜜桃千克数相同，这就是列方程的等量关系。", at: [[1, "$\\because$ 购进的数量相等"]] },
    { q: "A 蜜桃的进价比 B 蜜桃便宜 4 元", m: "设 A 每千克 $x$ 元，B 每千克就是 $(x+4)$ 元。", at: [[1, "B 蜜桃每千克进价是 $(x+4)$ 元"]] },
    { q: "共 100 千克", m: "设 A 买 $m$ 千克，B 就是 $(100-m)$ 千克。", at: [[3, "B 蜜桃购进 $(100-m)$ 千克"]] },
    { q: "总费用不超过 1100 元", m: "“不超过”就是小于或等于，用 $\\le$ 列不等式，求出 $m$ 的范围。", at: [[3, "$8m+12(100-m)\\le1100$"]] },
    { q: "A 蜜桃每千克售价 12 元，B 蜜桃每千克售价 18 元", m: "售价减进价，就是每千克的利润。", at: [[4, "A 蜜桃每千克利润是 $12-8=4$ 元，B 蜜桃每千克利润是 $18-12=6$ 元"]] },
    { goal: true, q: "求出最大利润", m: "用 $m$ 表示利润，再看 $m$ 取多少时利润最大。" }],
  knowledge: [
    { name: "分式方程的应用", content: "数量 $=$ 总价 $\\div$ 单价。用数量相等列方程，解完要检验是不是原方程的解。" },
    { name: "一次函数的增减性", content: "$y=kx+b$ 中，$k>0$ 时 $y$ 随 $x$ 增大而增大；$k<0$ 时 $y$ 随 $x$ 增大而减小。求最大利润时，看 $k$ 的正负，决定自变量取最大的数还是最小的数。" }],
  idea: "第 (1) 问用“数量相等”列分式方程。第 (2) 问先由总费用求出 $m$ 的范围，再写出利润的式子，由增减性求最大值。",
  steps: [
    { title: "第 (1) 问：列方程", work: ["设每千克 A 蜜桃进价是 $x$ 元，那么 B 蜜桃每千克进价是 $(x+4)$ 元", "A 蜜桃的数量是 $\\dfrac{480}{x}$ 千克，B 蜜桃的数量是 $\\dfrac{720}{x+4}$ 千克（总价 $\\div$ 单价）", "$\\because$ 购进的数量相等", "$\\therefore\\dfrac{480}{x}=\\dfrac{720}{x+4}$"], why: "题目给了两种蜜桃的总价和单价的关系，又说数量相等，就用数量列方程。" },
    { title: "第 (1) 问：解方程并检验", work: ["$480(x+4)=720x$（两边同乘 $x(x+4)$）", "$480x+1920=720x$（去括号）", "$480x-720x=-1920$（移项）", "$-240x=-1920$（合并同类项）", "$x=8$（两边同除以 $-240$）", "检验：当 $x=8$ 时，$x(x+4)=8\\times12=96\\neq0$，$x=8$ 是原方程的解", "$x+4=8+4=12$", "答：每千克 A 蜜桃进价 $8$ 元，B 蜜桃进价 $12$ 元"], why: "分式方程要检验，最后别忘了求 B 的进价。" },
    { title: "第 (2) 问：求 $m$ 的范围", work: ["设 A 蜜桃购进 $m$ 千克，那么 B 蜜桃购进 $(100-m)$ 千克", "$8m+12(100-m)\\le1100$（总费用不超过 $1100$ 元）", "$8m+1200-12m\\le1100$（去括号）", "$8m-12m\\le1100-1200$（移项）", "$-4m\\le-100$（合并同类项）", "$m\\ge25$（两边同除以 $-4$，不等号方向改变）", "两种蜜桃都要购进，所以 $25\\le m<100$"], why: "钱有限，B 又比 A 贵，所以 A 不能买得太少，不等式会给出 $m$ 的最小值。" },
    { title: "第 (2) 问：写出利润的式子", work: ["A 蜜桃每千克利润是 $12-8=4$ 元，B 蜜桃每千克利润是 $18-12=6$ 元", "设总利润为 $W$ 元", "$W=4m+6(100-m)$", "$=4m+600-6m$（去括号）", "$=-2m+600$（合并同类项）"], why: "总利润等于每千克利润乘千克数，两种蜜桃分别算，再相加。" },
    { title: "第 (2) 问：求最大利润", work: ["$\\because k=-2<0$", "$\\therefore W$ 随 $m$ 的增大而减小（一次函数的增减性）", "$\\therefore$ 当 $m$ 取最小值 $25$ 时，$W$ 最大", "$W=-2\\times25+600=550$", "B 蜜桃：$100-25=75$（千克）", "答：购进 A 蜜桃 $25$ 千克、B 蜜桃 $75$ 千克时利润最大，最大利润是 $550$ 元"], why: "B 每千克赚得多，A 越少利润越大，所以 $m$ 取范围里最小的数。" }],
  crux: 4, end: [5, "$W=-2\\times25+600=550$"],
  check: "第 (1) 问：$480\\div8=60$，$720\\div12=60$，都是 $60$ 千克，数量相等。第 (2) 问：买 $25$ 千克 A 和 $75$ 千克 B，花费 $8\\times25+12\\times75=1100$ 元，正好没有超过。",
  pitfalls: ["解 $-4m\\le-100$ 时，两边除以负数忘了改变不等号方向，写成 $m\\le25$。", "写利润时用售价乘千克数，忘了减去进价，把销售额当成利润。"],
  summary: "求最大利润：设一个量，用费用列不等式求范围，写出利润的一次函数，再由 $k$ 的正负决定取哪一端。",
  figures: [{ svg: '<svg viewBox="0 0 420 270" xmlns="http://www.w3.org/2000/svg"><polyline points="52.0,236.0 394.0,236.0" fill="none" stroke="#1f2937" stroke-width="1.3" stroke-linejoin="round"/><polyline points="52.0,236.0 52.0,11.6" fill="none" stroke="#1f2937" stroke-width="1.3" stroke-linejoin="round"/><path d="M394,236.0 l-8,-3.5 v7 z" fill="#1f2937"/><path d="M52.0,11.6 l-3.5,8 h7 z" fill="#1f2937"/><text x="398.0" y="256.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">m</text><text x="68.0" y="23.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">W</text><text x="42.0" y="253.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">O</text><polyline points="52.0,38.0 127.0,54.5" fill="none" stroke="#94a3b8" stroke-width="1.4" stroke-linejoin="round" stroke-dasharray="6 4"/><polyline points="127.0,236.0 127.0,54.5 52.0,54.5" fill="none" stroke="#2563eb" stroke-width="1.8" stroke-linejoin="round" stroke-dasharray="6 4"/><polyline points="352.0,236.0 352.0,104.0" fill="none" stroke="#2563eb" stroke-width="1.8" stroke-linejoin="round" stroke-dasharray="6 4"/><polyline points="127.0,54.5 352.0,104.0" fill="none" stroke="#e11d48" stroke-width="2.4" stroke-linejoin="round"/><circle cx="127.0" cy="54.5" r="4" fill="#e11d48"/><circle cx="352" cy="104.0" r="4" fill="#fff" stroke="#e11d48" stroke-width="1.8"/><text x="32.0" y="40.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">600</text><text x="32.0" y="62.9" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">550</text><text x="127.0" y="255.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">25</text><text x="352.0" y="255.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">100</text><text x="283.5" y="68.7" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#e11d48">W = 600 − 2m</text></svg>', caption: "总利润 W 随 m 增大而减小，m = 25 时最大", legend: [{ color: "#e11d48", style: "solid", label: "m 从 25 到 100（不含 100）时的利润，最高点是左端 (25, 550)" }, { color: "#2563eb", style: "dash", label: "m = 25 和 m = 100 的位置，以及 W = 550 的高度" }, { color: "#94a3b8", style: "dash", label: "把红线向左延长，和竖轴相交在 600；m 小于 25 时总费用超过 1100 元，不能取" }] }] },

"23": { answer: "（1）$(x-y)(x+2)$；（2）$(2x+y-1)^2$；（3）$\\triangle ABC$ 是等腰三角形",
  keys: [
    { q: "合理分组", m: "分组后，每组先分解一次，各组之间还要能继续分解。", at: [[1, "$=(x^2-xy)+(2x-2y)$"], [2, "$=(4x^2+4xy+y^2)-(4x+2y)+1$"]] },
    { q: "a，b，c 是 △ABC 的三边", m: "三角形的边长都是正数，所以 $b+c$ 不可能等于 $0$。", at: [[4, "$\\therefore b+c>0$"]] },
    { q: "b² - ab + bc - ac = 0", m: "左边有四项，两项一组分解，变成“积等于 $0$”。", at: [[3, "$b^2-ab+bc-ac=0$"]] },
    { goal: true, q: "判断 △ABC 的形状", m: "看三条边里有没有相等的。" }],
  knowledge: [
    { name: "分组分解法", content: "四项或四项以上、没有公因式时，先分成几组，每组提公因式或用公式，再整体分解。" },
    { name: "完全平方公式", content: "$a^2\\pm2ab+b^2=(a\\pm b)^2$。公式里的 $a$、$b$ 可以是一个式子，如 $2x+y$。" },
    { name: "积等于 0", content: "如果 $MN=0$，那么 $M=0$ 或 $N=0$。" }],
  idea: "第 (1) 问两项一组提公因式。第 (2) 问前三项一组，正好是完全平方，再把 $2x+y$ 看成整体。第 (3) 问先分解左边，再由积等于 $0$ 判断。",
  steps: [
    { title: "第 (1) 问：两项一组", work: ["$x^2-xy+2x-2y$", "$=(x^2-xy)+(2x-2y)$（前两项一组，后两项一组）", "$=x(x-y)+2(x-y)$（两组分别提公因式 $x$ 和 $2$）", "$=(x-y)(x+2)$（提公因式 $x-y$）"], why: "前两项都有 $x$，后两项都有 $2$，提完后都剩下 $x-y$，能继续提。" },
    { title: "第 (2) 问：前三项一组", work: ["$4x^2+4xy+y^2-4x-2y+1$", "$=(4x^2+4xy+y^2)-(4x+2y)+1$（括号前是减号，$-2y$ 放进括号变成 $+2y$）", "$=(2x+y)^2-2(2x+y)+1$（第一组用完全平方公式，第二组提公因式 $2$）", "$=(2x+y-1)^2$（把 $2x+y$ 看成一个整体，再用完全平方公式）"], why: "$4x^2$ 和 $y^2$ 是平方，$4xy$ 是 $2\\cdot2x\\cdot y$，前三项正好是完全平方。" },
    { title: "第 (3) 问：把左边分解", work: ["$b^2-ab+bc-ac=0$", "$(b^2-ab)+(bc-ac)=0$（两项一组）", "$b(b-a)+c(b-a)=0$（两组分别提公因式 $b$ 和 $c$）", "$(b-a)(b+c)=0$（提公因式 $b-a$）"], why: "右边是 $0$，左边写成积，就能知道哪个因式等于 $0$。" },
    { title: "第 (3) 问：判断形状", work: ["$\\because a$、$b$、$c$ 是 $\\triangle ABC$ 的三边，都是正数", "$\\therefore b+c>0$", "$\\therefore b-a=0$（两个数的积是 $0$，$b+c$ 不等于 $0$，只能 $b-a$ 等于 $0$）", "$\\therefore a=b$", "$\\therefore\\triangle ABC$ 是等腰三角形（有两边相等的三角形是等腰三角形）"], why: "边长是正数，$b+c$ 不会是 $0$，可以排除这种情况。" }],
  crux: 2, end: [4, "$\\therefore\\triangle ABC$ 是等腰三角形"],
  check: "第 (1) 问取 $x=3$，$y=1$：原式 $=9-3+6-2=10$，$(x-y)(x+2)=2\\times5=10$。第 (2) 问取 $x=1$，$y=1$：原式 $=4+4+1-4-2+1=4$，$(2x+y-1)^2=2^2=4$。两问的结果都一致。",
  pitfalls: ["第 (2) 问把 $-4x-2y$ 放进带减号的括号时忘了变号，写成 $-(4x-2y)$。", "第 (3) 问没有说明 $b+c>0$，就直接写 $b-a=0$，少了理由会扣分。"],
  summary: "四项先试“两项一组”，不行再看其中有没有三项是完全平方；六项先找能组成完全平方的三项。分组后要能继续分解才算分对。" },

"24": { answer: "（1）②④；（2）四边形 $ADFG$ 是等角线四边形；（3）$10$ 或 $4\\sqrt{3}$",
  keys: [
    { q: "对角线相等的凸四边形", m: "要判断或证明等角线四边形，就看两条对角线是不是相等。“凸”表示不能有凹进去的角。", at: [[1, "矩形的对角线相等，正方形的对角线相等"], [3, "$\\therefore$ 四边形 $ADFG$ 是等角线四边形"], [4, "四边形有凹进去的角，不是凸四边形"]] },
    { q: "BG = CF", m: "正方形的边长相等，减去相等的两段，剩下的 $CG=DF$。", at: [[2, "$\\because BG=CF$"]] },
    { q: "AB = 4，BC = 2，∠ABC = 90°", m: "能求出 $AC$，也能求出 $\\triangle ABC$ 的面积。", at: [[5, "$AC=\\sqrt{AB^2+BC^2}=\\sqrt{4^2+2^2}=\\sqrt{20}$"]] },
    { q: "点 D 为线段 AB 的垂直平分线上", m: "$DE\\perp AB$，$AE=EB=2$。点 $D$ 可以在 $AB$ 的上方，也可以在下方，要分类。", at: [[4, "点 $D$ 在 $AB$ 的垂直平分线上"]] },
    { goal: true, q: "直接写出该四边形的面积", m: "两种位置各求一个面积。" }],
  knowledge: [
    { name: "对角线相等的特殊四边形", content: "矩形、正方形的对角线相等。平行四边形、菱形的对角线不一定相等。" },
    { name: "全等三角形的判定 SAS", content: "两边和它们的夹角分别相等的两个三角形全等。要证明两条线段相等时，先找它们所在的三角形。" },
    { name: "勾股定理", content: "直角三角形中，两条直角边的平方和等于斜边的平方。" }],
  idea: "第 (2) 问连接两条对角线 $AF$、$DG$，用全等证明相等。第 (3) 问分点 $D$ 在 $AC$ 上方、在 $AB$ 下方两种情形，先弄清哪两条线段是对角线，由对角线相等求出 $DE$，再求面积。",
  steps: [
    { title: "第 (1) 问：看哪种四边形的对角线一定相等", work: ["矩形的对角线相等，正方形的对角线相等（矩形、正方形的性质）", "平行四边形、菱形的对角线不一定相等", "$\\therefore$ 填 ②④"], why: "“一定是”要求每一个这样的图形都满足。" },
    { title: "第 (2) 问：证明 $\\triangle ADF\\cong\\triangle DCG$", work: ["连接 $AF$（蓝色虚线）、$DG$（红色虚线），$AF$、$DG$ 是四边形 $ADFG$ 的两条对角线", "$\\because$ 四边形 $ABCD$ 是正方形", "$\\therefore AD=DC=BC$，$\\angle ADF=\\angle DCG=90^\\circ$（正方形的性质）", "$\\because BG=CF$（已知）", "$\\therefore BC-BG=DC-CF$，即 $CG=DF$", "在 $\\triangle ADF$ 和 $\\triangle DCG$ 中：$AD=DC$，$\\angle ADF=\\angle DCG$，$DF=CG$", "$\\therefore\\triangle ADF\\cong\\triangle DCG$（SAS）"], why: "要证明等角线四边形，就要证明 $AF=DG$，所以先连接这两条对角线，再找它们所在的三角形。" },
    { title: "第 (2) 问：得出结论", work: ["$\\therefore AF=DG$（全等三角形的对应边相等）", "由图 $1$ 知四边形 $ADFG$ 是凸四边形", "$\\therefore$ 四边形 $ADFG$ 是等角线四边形（对角线相等的凸四边形叫做等角线四边形）"], why: "回到题目给的定义，对角线相等就满足了。" },
    { title: "第 (3) 问：分清点 $D$ 的位置", work: ["$\\because$ 点 $D$ 在 $AB$ 的垂直平分线上，$E$ 是 $AB$ 的中点", "$\\therefore DE\\perp AB$，$AE=EB=4\\div2=2$（垂直平分线的定义）", "点 $D$ 在 $AC$ 的上方时，四边形是 $ABCD$，对角线是 $AC$ 和 $BD$", "点 $D$ 在 $AB$ 的下方时，四边形是 $ADBC$，对角线是 $AB$ 和 $CD$", "点 $D$ 在 $\\triangle ABC$ 的里面时，四边形有凹进去的角，不是凸四边形；点 $D$ 在 $AC$ 上时，$A$、$D$、$C$ 在一条直线上，不能组成四边形，都舍去"], why: "点 $D$ 的位置不同，四边形顶点的顺序就不同，对角线也不同，必须分开算。" },
    { title: "第 (3) 问情形一：点 $D$ 在 $AC$ 的上方", work: ["$AC=\\sqrt{AB^2+BC^2}=\\sqrt{4^2+2^2}=\\sqrt{20}$（在 $\\mathrm{Rt}\\triangle ABC$ 中用勾股定理）", "$\\therefore BD=AC=\\sqrt{20}$（等角线四边形的对角线相等）", "$DE=\\sqrt{BD^2-EB^2}=\\sqrt{20-4}=4$（在 $\\mathrm{Rt}\\triangle BDE$ 中用勾股定理）", "$S_{\\triangle AED}=\\dfrac{1}{2}AE\\cdot DE=\\dfrac{1}{2}\\times2\\times4=4$", "$\\because DE\\perp AB$，$CB\\perp AB$", "$\\therefore DE\\parallel CB$（在同一平面内，垂直于同一条直线的两条直线平行），四边形 $EBCD$ 是梯形，高是 $EB$", "$S_{\\text{梯形}EBCD}=\\dfrac{1}{2}(BC+DE)\\cdot EB=\\dfrac{1}{2}\\times(2+4)\\times2=6$", "$\\therefore S_{\\text{四边形}ABCD}=4+6=10$"], why: "$DE$（蓝色虚线）把四边形分成一个直角三角形和一个梯形，两部分都好算。" },
    { title: "第 (3) 问情形二：点 $D$ 在 $AB$ 的下方", work: ["$\\because$ 四边形 $ADBC$ 是等角线四边形", "$\\therefore CD=AB=4$（等角线四边形的对角线相等）", "过点 $D$ 作 $DH\\perp CB$，交 $CB$ 的延长线于点 $H$（蓝色虚线）", "$\\angle EBH=180^\\circ-\\angle ABC=180^\\circ-90^\\circ=90^\\circ$（$H$ 在 $CB$ 的延长线上，$\\angle ABC$ 与 $\\angle EBH$ 合成平角）", "$\\because\\angle DEB=\\angle EBH=\\angle H=90^\\circ$（$DE\\perp AB$，$DH\\perp CB$）", "$\\therefore$ 四边形 $DEBH$ 是矩形（三个角是直角的四边形是矩形）", "$\\therefore DH=EB=2$，$DE=BH$（矩形的对边相等）", "$CH=\\sqrt{CD^2-DH^2}=\\sqrt{4^2-2^2}=\\sqrt{12}=2\\sqrt{3}$（在 $\\mathrm{Rt}\\triangle CDH$ 中用勾股定理）", "$\\therefore DE=BH=CH-BC=2\\sqrt{3}-2$", "$S_{\\triangle ABC}=\\dfrac{1}{2}AB\\cdot BC=\\dfrac{1}{2}\\times4\\times2=4$", "$S_{\\triangle ABD}=\\dfrac{1}{2}AB\\cdot DE=\\dfrac{1}{2}\\times4\\times(2\\sqrt{3}-2)=4\\sqrt{3}-4$", "$\\therefore S_{\\text{四边形}ADBC}=4+4\\sqrt{3}-4=4\\sqrt{3}$", "综上，四边形的面积是 $10$ 或 $4\\sqrt{3}$"], why: "$CD$ 是斜着的线段，作垂线 $DH$，把 $CD$ 放进直角三角形，才能用勾股定理。" }],
  crux: 4, end: [6, "综上，四边形的面积是 $10$ 或 $4\\sqrt{3}$"],
  pitfalls: ["第 (3) 问只画了点 $D$ 在 $AC$ 上方的情形，漏掉 $4\\sqrt{3}$。点 $D$ 在整条垂直平分线上移动，$AB$ 的下方也要考虑。", "点 $D$ 在 $AB$ 下方时，仍把 $AC$、$BD$ 当成对角线。这时 $AC$ 和 $BD$ 是边，对角线是 $AB$ 和 $CD$。"],
  summary: "新定义题先把定义翻译成等式；动点组成四边形时，先按点的位置定出顶点顺序和对角线，再计算。",
  figures: [
    { svg: '<svg viewBox="0 0 360 300" xmlns="http://www.w3.org/2000/svg"><polygon points="60.0,26.0 60.0,266.0 220.0,266.0" fill="#2563eb" fill-opacity="0.15" stroke="none"/><polygon points="60.0,266.0 300.0,266.0 300.0,106.0" fill="#e11d48" fill-opacity="0.15" stroke="none"/><polygon points="60.0,26.0 300.0,26.0 300.0,266.0 60.0,266.0" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><polyline points="60.0,26.0 300.0,106.0 220.0,266.0" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><polyline points="60.0,26.0 220.0,266.0" fill="none" stroke="#2563eb" stroke-width="1.8" stroke-linejoin="round" stroke-dasharray="6 4"/><polyline points="60.0,266.0 300.0,106.0" fill="none" stroke="#e11d48" stroke-width="1.8" stroke-linejoin="round" stroke-dasharray="6 4"/><polyline points="60.0,257.0 69.0,257.0 69.0,266.0" fill="none" stroke="#1f2937" stroke-width="1.3" stroke-linejoin="round"/><polyline points="291.0,266.0 291.0,257.0 300.0,257.0" fill="none" stroke="#1f2937" stroke-width="1.3" stroke-linejoin="round"/><polyline points="305.0,66.0 295.0,66.0" fill="none" stroke="#16a34a" stroke-width="1.6" stroke-linejoin="round"/><polyline points="260.0,271.0 260.0,261.0" fill="none" stroke="#16a34a" stroke-width="1.6" stroke-linejoin="round"/><polyline points="138.0,261.0 138.0,271.0" fill="none" stroke="#16a34a" stroke-width="1.6" stroke-linejoin="round"/><polyline points="142.0,261.0 142.0,271.0" fill="none" stroke="#16a34a" stroke-width="1.6" stroke-linejoin="round"/><polyline points="295.0,188.0 305.0,188.0" fill="none" stroke="#16a34a" stroke-width="1.6" stroke-linejoin="round"/><polyline points="295.0,184.0 305.0,184.0" fill="none" stroke="#16a34a" stroke-width="1.6" stroke-linejoin="round"/><text x="47.0" y="25.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><text x="313.0" y="25.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><text x="313.0" y="279.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><text x="47.0" y="279.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D</text><text x="220.0" y="287.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">F</text><text x="315.0" y="111.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">G</text></svg>', caption: "第 (2) 问：△ADF 与 △DCG 全等，所以 AF = DG", legend: [{ color: "#2563eb", style: "dash", label: "对角线 AF，在 △ADF 中" }, { color: "#e11d48", style: "dash", label: "对角线 DG，在 △DCG 中" }, { color: "#16a34a", style: "mark", label: "一道短线：BG = CF；两道短线：CG = DF" }] },
    { svg: '<svg viewBox="0 0 360 300" xmlns="http://www.w3.org/2000/svg"><polygon points="176.0,264.0 292.0,264.0 292.0,148.0 176.0,32.0" fill="#16a34a" fill-opacity="0.15" stroke="none"/><polygon points="60.0,264.0 176.0,264.0 176.0,32.0" fill="#2563eb" fill-opacity="0.15" stroke="none"/><polygon points="60.0,264.0 292.0,264.0 292.0,148.0" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><polyline points="60.0,264.0 176.0,32.0 292.0,148.0" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><polyline points="292.0,264.0 176.0,32.0" fill="none" stroke="#e11d48" stroke-width="1.8" stroke-linejoin="round" stroke-dasharray="6 4"/><polyline points="176.0,264.0 176.0,32.0" fill="none" stroke="#2563eb" stroke-width="1.8" stroke-linejoin="round" stroke-dasharray="6 4"/><polyline points="176.0,255.0 185.0,255.0 185.0,264.0" fill="none" stroke="#2563eb" stroke-width="1.3" stroke-linejoin="round"/><polyline points="283.0,264.0 283.0,255.0 292.0,255.0" fill="none" stroke="#1f2937" stroke-width="1.3" stroke-linejoin="round"/><text x="47.0" y="273.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><text x="305.0" y="275.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><text x="306.0" y="153.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><text x="176.0" y="285.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">E</text><text x="176.0" y="24.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D</text></svg>', caption: "第 (3) 问情形一：点 D 在 AC 上方，对角线 BD = AC", legend: [{ color: "#e11d48", style: "dash", label: "对角线 BD，和 AC 相等" }, { color: "#2563eb", style: "dash", label: "DE 垂直于 AB，长为 4" }, { color: "#2563eb", style: "fill", label: "△AED，面积是 4" }, { color: "#16a34a", style: "fill", label: "梯形 EBCD，面积是 6" }] },
    { svg: '<svg viewBox="0 0 360 270" xmlns="http://www.w3.org/2000/svg"><polygon points="60.0,146.0 292.0,146.0 292.0,30.0" fill="#16a34a" fill-opacity="0.15" stroke="none"/><polygon points="60.0,146.0 176.0,230.9 292.0,146.0" fill="#2563eb" fill-opacity="0.15" stroke="none"/><polygon points="60.0,146.0 292.0,146.0 292.0,30.0" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><polyline points="60.0,146.0 176.0,230.9 292.0,146.0" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><polyline points="292.0,30.0 176.0,230.9" fill="none" stroke="#e11d48" stroke-width="1.8" stroke-linejoin="round" stroke-dasharray="6 4"/><polyline points="176.0,146.0 176.0,230.9" fill="none" stroke="#2563eb" stroke-width="1.8" stroke-linejoin="round" stroke-dasharray="6 4"/><polyline points="176.0,230.9 292.0,230.9 292.0,146.0" fill="none" stroke="#2563eb" stroke-width="1.8" stroke-linejoin="round" stroke-dasharray="6 4"/><polyline points="176.0,155.0 185.0,155.0 185.0,146.0" fill="none" stroke="#2563eb" stroke-width="1.3" stroke-linejoin="round"/><polyline points="283.0,146.0 283.0,137.0 292.0,137.0" fill="none" stroke="#1f2937" stroke-width="1.3" stroke-linejoin="round"/><polyline points="283.0,230.9 283.0,221.9 292.0,221.9" fill="none" stroke="#2563eb" stroke-width="1.3" stroke-linejoin="round"/><text x="47.0" y="151.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><text x="306.0" y="153.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><text x="306.0" y="35.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><text x="170.0" y="138.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">E</text><text x="172.0" y="252.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D</text><text x="306.0" y="244.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">H</text></svg>', caption: "第 (3) 问情形二：点 D 在 AB 下方，对角线 CD = AB", legend: [{ color: "#e11d48", style: "dash", label: "对角线 CD，和 AB 相等，长为 4" }, { color: "#2563eb", style: "dash", label: "矩形 DEBH 的边 DE、DH、BH" }, { color: "#16a34a", style: "fill", label: "△ABC，面积是 4" }, { color: "#2563eb", style: "fill", label: "△ABD，面积是 4√3 − 4" }] }] },

"25": { answer: "（1）$DM=B'N$；（2）$4\\sqrt{3}-4$；（3）$EF=2$",
  keys: [
    { q: "∠BAD = 60°，AB = 4", m: "菱形有 $60^\\circ$ 的角，$\\triangle ABD$ 是等边三角形，$BD=AB=4$。", at: [[1, "$\\therefore\\triangle ABD$ 是等边三角形"], [6, "$\\because BD=AB=4$"]] },
    { q: "绕顶点 A 顺时针旋转", m: "对应边相等：$AB'=AB$，$AD'=AD$；$\\angle DAD'$ 和 $\\angle BAB'$ 都等于旋转角 $\\alpha$。", at: [[1, "$\\therefore\\angle DAD'=\\angle BAB'=\\alpha$"], [5, "$AD'=AD$（旋转的性质）"]] },
    { q: "当 B'D' 与 AB 互相垂直时", m: "$\\triangle AB'D'$ 是等边三角形，$AB$ 垂直于底边 $B'D'$，就平分 $\\angle B'AD'$。", at: [[3, "$\\because AB\\perp B'D'$"]] },
    { q: "AE ⊥ DD'，AF ⊥ BD'", m: "$\\triangle ADD'$ 和 $\\triangle ABD'$ 都是等腰三角形，底边上的高也是中线，所以 $E$、$F$ 都是中点。", at: [[5, "$\\because AE\\perp DD'$"], [5, "$\\because AF\\perp BD'$"]] },
    { goal: true, q: "求出 EF 长度", m: "$E$、$F$ 是中点，想到中位线。" }],
  knowledge: [
    { name: "旋转的性质", content: "旋转前后的图形全等，对应边相等，对应角相等；对应点与旋转中心连线的夹角等于旋转角。" },
    { name: "等腰三角形三线合一", content: "等腰三角形底边上的高、底边上的中线、顶角的平分线是同一条线段。知道其中一个，就能得到另外两个。" },
    { name: "三角形中位线定理", content: "连接三角形两边中点的线段平行于第三边，并且等于第三边的一半。" }],
  idea: "第 (1) 问把 $DM$、$B'N$ 放进两个三角形，证明全等。第 (2) 问由垂直求出 $\\angle BAD'=30^\\circ$，说明点 $D'$ 在 $AC$ 上。第 (3) 问证明 $E$、$F$ 是中点，连接 $BD$ 后用中位线。",
  steps: [
    { title: "第 (1) 问：找相等的边和角", work: ["$\\because$ 四边形 $ABCD$ 是菱形，$\\angle BAD=60^\\circ$", "$\\therefore AB=AD$（菱形的四条边相等）", "$\\therefore\\triangle ABD$ 是等边三角形（有一个角是 $60^\\circ$ 的等腰三角形是等边三角形）", "$\\therefore\\angle ADB=60^\\circ$（等边三角形的每个角都是 $60^\\circ$）", "由旋转得 $\\triangle AB'D'\\cong\\triangle ABD$（旋转前后的图形全等）", "$\\therefore\\angle AB'D'=60^\\circ$，$AB'=AB=AD$", "$\\because$ 点 $D$ 转到 $D'$，点 $B$ 转到 $B'$", "$\\therefore\\angle DAD'=\\angle BAB'=\\alpha$（都等于旋转角）"], why: "要比较 $DM$ 和 $B'N$，先找到它们所在的 $\\triangle ADM$ 和 $\\triangle AB'N$，把这两个三角形的条件准备好。" },
    { title: "第 (1) 问：证明 $\\triangle ADM\\cong\\triangle AB'N$", work: ["在 $\\triangle ADM$ 和 $\\triangle AB'N$ 中：", "$\\angle DAM=\\angle B'AN$（$M$ 在 $AD'$ 上，$N$ 在 $AB$ 上，这两个角都等于 $\\alpha$）", "$AD=AB'$（第 $1$ 步已证）", "$\\angle ADM=\\angle AB'N=60^\\circ$（第 $1$ 步已证）", "$\\therefore\\triangle ADM\\cong\\triangle AB'N$（ASA）", "$\\therefore DM=B'N$（全等三角形的对应边相等）"], why: "两个角和它们的夹边都相等，正好用 ASA。" },
    { title: "第 (2) 问：说明点 $D'$ 在 $AC$ 上", work: ["由第 (1) 问知，$\\triangle AB'D'$ 是等边三角形，$\\angle B'AD'=60^\\circ$，$AB'=AD'$", "$\\because AB\\perp B'D'$", "$\\therefore AB$ 平分 $\\angle B'AD'$（等腰三角形三线合一）", "$\\therefore\\angle BAD'=\\dfrac{1}{2}\\angle B'AD'=\\dfrac{1}{2}\\times60^\\circ=30^\\circ$", "连接 $AC$（红色虚线）", "$\\angle BAC=\\dfrac{1}{2}\\angle BAD=\\dfrac{1}{2}\\times60^\\circ=30^\\circ$（菱形的对角线平分一组对角）", "$\\therefore\\angle BAD'=\\angle BAC$", "$AD'$ 和 $AC$ 在 $AB$ 的同一侧，与 $AB$ 的夹角又相等，所以 $AD'$ 和 $AC$ 在同一条直线上，点 $D'$ 在 $AC$ 上"], why: "$CD'$ 不好直接求，如果 $A$、$D'$、$C$ 在一条直线上，就能用 $AC$ 减去 $AD'$。" },
    { title: "第 (2) 问：求 $CD'$", work: ["设 $AC$ 与 $BD$ 相交于点 $O$", "$\\therefore AC\\perp BD$，$BO=\\dfrac{1}{2}BD$，$AC=2AO$（菱形的对角线互相垂直平分）", "$BD=AB=4$（$\\triangle ABD$ 是等边三角形），所以 $BO=\\dfrac{1}{2}\\times4=2$", "$AO=\\sqrt{AB^2-BO^2}=\\sqrt{4^2-2^2}=\\sqrt{12}=2\\sqrt{3}$（在 $\\mathrm{Rt}\\triangle ABO$ 中用勾股定理）", "$\\therefore AC=2\\times2\\sqrt{3}=4\\sqrt{3}$", "$AD'=AD=4$（旋转的性质，菱形的四条边相等），$4<4\\sqrt{3}$，所以点 $D'$ 在 $A$、$C$ 之间", "$\\therefore CD'=AC-AD'=4\\sqrt{3}-4$"], why: "$AD'$ 就是菱形的边长 $4$，只要再求出对角线 $AC$。" },
    { title: "第 (3) 问：证明 $E$、$F$ 是中点", work: ["$AD'=AD$（旋转的性质）", "$\\because AE\\perp DD'$", "$\\therefore E$ 是 $DD'$ 的中点（等腰三角形 $ADD'$ 三线合一）", "$\\because AB=AD$，$AD'=AD$", "$\\therefore AB=AD'$", "$\\because AF\\perp BD'$", "$\\therefore F$ 是 $BD'$ 的中点（等腰三角形 $ABD'$ 三线合一）"], why: "$AD$、$AD'$、$AB$ 都等于 $4$，所以 $\\triangle ADD'$ 和 $\\triangle ABD'$ 都是等腰三角形。$AE$、$AF$ 是底边上的高，就想到三线合一。" },
    { title: "第 (3) 问：用中位线求 $EF$", work: ["连接 $BD$（红色虚线）", "在 $\\triangle DD'B$ 中，$E$ 是 $DD'$ 的中点，$F$ 是 $BD'$ 的中点", "$\\therefore EF$ 是 $\\triangle DD'B$ 的中位线（中位线的定义）", "$\\therefore EF=\\dfrac{1}{2}BD$（三角形中位线定理）", "$\\because BD=AB=4$（$\\triangle ABD$ 是等边三角形）", "$\\therefore EF=\\dfrac{1}{2}\\times4=2$"], why: "$E$、$F$ 是 $\\triangle DD'B$ 两条边的中点，第三边 $BD$ 的长不随旋转改变，所以 $EF$ 的长也不变。" }],
  crux: 5, end: [6, "$\\therefore EF=\\dfrac{1}{2}\\times4=2$"],
  pitfalls: ["第 (2) 问没有说明点 $D'$ 在 $AC$ 上，就直接用 $AC-AD'$。只有三点在同一条直线上，才能这样相减。", "第 (3) 问在 $\\triangle AEF$ 里硬算 $EF$，算不下去。$EF$ 要放到 $\\triangle DD'B$ 里看。"],
  summary: "旋转题先写出相等的边和旋转角；看到等腰三角形底边上的高想中点，有两个中点想中位线。",
  stemIssue: "第 (2) 问没有写明旋转角的范围。按图 $2$（$B'D'$ 与边 $AB$ 相交成直角，这时 $\\alpha=30^\\circ$）来做，答案是 $4\\sqrt{3}-4$。如果只要求 $B'D'$ 和 $AB$ 所在的直线垂直，那么转到 $\\alpha=210^\\circ$ 时也垂直，这时点 $D'$ 在 $CA$ 的延长线上，$CD'=4\\sqrt{3}+4$。本题按图 $2$ 的情形作答。",
  figures: [
    { svg: '<svg viewBox="0 0 410 326" xmlns="http://www.w3.org/2000/svg"><polygon points="32.0,122.0 205.2,22.0 205.2,91.5" fill="#2563eb" fill-opacity="0.15" stroke="none"/><polygon points="32.0,122.0 160.6,275.2 184.3,209.9" fill="#e11d48" fill-opacity="0.15" stroke="none"/><polygon points="32.0,122.0 205.2,222.0 378.4,122.0 205.2,22.0" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><polyline points="205.2,222.0 205.2,22.0" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><polygon points="32.0,122.0 160.6,275.2 357.5,240.5 229.0,87.3" fill="none" stroke="#1f2937" stroke-width="1.4" stroke-linejoin="round" stroke-dasharray="6 4"/><polyline points="160.6,275.2 229.0,87.3" fill="none" stroke="#1f2937" stroke-width="1.4" stroke-linejoin="round" stroke-dasharray="6 4"/><polyline points="205.2,22.0 205.2,91.5" fill="none" stroke="#2563eb" stroke-width="2.6" stroke-linejoin="round"/><polyline points="160.6,275.2 184.3,209.9" fill="none" stroke="#e11d48" stroke-width="2.6" stroke-linejoin="round"/><polyline points="70.1,100.0 70.6,100.8 71.0,101.7 71.5,102.5 71.9,103.4 72.3,104.3 72.7,105.2 73.0,106.1 73.3,107.0 73.7,107.9 74.0,108.8 74.2,109.7 74.5,110.6 74.7,111.5 75.0,112.5 75.2,113.4 75.3,114.4" fill="none" stroke="#2563eb" stroke-width="1.6" stroke-linejoin="round"/><polyline points="70.1,144.0 69.6,144.8 69.1,145.6 68.6,146.4 68.0,147.2 67.5,148.0 66.9,148.8 66.3,149.5 65.7,150.3 65.1,151.0 64.4,151.7 63.8,152.4 63.1,153.1 62.4,153.8 61.7,154.4 61.0,155.1 60.3,155.7" fill="none" stroke="#e11d48" stroke-width="1.6" stroke-linejoin="round"/><polyline points="189.6,31.0 190.2,32.0 190.9,33.0 191.7,33.9 192.5,34.7 193.3,35.5 194.2,36.3 195.2,37.0 196.2,37.6 197.2,38.1 198.3,38.6 199.4,39.0 200.5,39.4 201.7,39.7 202.9,39.8 204.0,40.0 205.2,40.0" fill="none" stroke="#16a34a" stroke-width="1.6" stroke-linejoin="round"/><polyline points="149.0,261.4 149.9,260.7 150.9,260.0 151.9,259.4 153.0,258.9 154.0,258.4 155.1,258.0 156.3,257.7 157.4,257.5 158.6,257.3 159.8,257.2 161.0,257.2 162.1,257.3 163.3,257.4 164.5,257.6 165.6,257.9 166.7,258.3" fill="none" stroke="#16a34a" stroke-width="1.6" stroke-linejoin="round"/><text x="18.0" y="127.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><text x="205.2" y="13.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D</text><text x="215.2" y="241.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><text x="392.4" y="127.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><text x="192.2" y="86.9" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">M</text><text x="178.3" y="200.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">N</text><text x="244.0" y="84.7" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D\'</text><text x="154.6" y="295.6" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B\'</text><text x="371.5" y="253.9" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C\'</text></svg>', caption: "第 (1) 问：△ADM 与 △AB'N 全等", legend: [{ color: "#2563eb", style: "fill", label: "△ADM，粗线是 DM" }, { color: "#e11d48", style: "fill", label: "△AB'N，粗线是 B'N" }, { color: "#16a34a", style: "mark", label: "∠ADM = ∠AB'N = 60°" }] },
    { svg: '<svg viewBox="0 0 410 326" xmlns="http://www.w3.org/2000/svg"><polygon points="32.0,122.0 132.0,295.2 232.0,122.0" fill="#2563eb" fill-opacity="0.15" stroke="none"/><polygon points="32.0,122.0 205.2,222.0 378.4,122.0 205.2,22.0" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><polyline points="205.2,222.0 205.2,22.0" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><polygon points="32.0,122.0 132.0,295.2 332.0,295.2 232.0,122.0" fill="none" stroke="#1f2937" stroke-width="1.4" stroke-linejoin="round" stroke-dasharray="6 4"/><polyline points="132.0,295.2 232.0,122.0" fill="none" stroke="#1f2937" stroke-width="1.4" stroke-linejoin="round" stroke-dasharray="6 4"/><polyline points="32.0,122.0 378.4,122.0" fill="none" stroke="#e11d48" stroke-width="1.8" stroke-linejoin="round" stroke-dasharray="6 4"/><polyline points="232.0,122.0 378.4,122.0" fill="none" stroke="#16a34a" stroke-width="2.8" stroke-linejoin="round"/><polyline points="174.2,204.1 178.7,196.3 186.5,200.8" fill="none" stroke="#2563eb" stroke-width="1.3" stroke-linejoin="round"/><polyline points="196.2,122.0 196.2,113.0 205.2,113.0" fill="none" stroke="#e11d48" stroke-width="1.3" stroke-linejoin="round"/><polyline points="66.6,142.0 67.3,140.9 67.9,139.7 68.4,138.5 69.0,137.3 69.4,136.1 69.9,134.9 70.3,133.6 70.6,132.4 71.0,131.1 71.2,129.8 71.5,128.5 71.7,127.2 71.8,125.9 71.9,124.6 72.0,123.3 72.0,122.0" fill="none" stroke="#2563eb" stroke-width="1.6" stroke-linejoin="round"/><polyline points="71.8,145.0 71.1,146.3 70.2,147.6 69.4,148.8 68.5,150.0 67.6,151.2 66.6,152.3 65.6,153.4 64.5,154.5 63.4,155.6 62.3,156.6 61.2,157.6 60.0,158.5 58.8,159.4 57.6,160.2 56.3,161.1 55.0,161.8" fill="none" stroke="#2563eb" stroke-width="1.6" stroke-linejoin="round"/><circle cx="232.0" cy="122.0" r="2.6" fill="#1f2937"/><text x="18.0" y="127.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><text x="205.2" y="13.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D</text><text x="217.2" y="239.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><text x="392.4" y="127.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><text x="187.0" y="232.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">N</text><text x="194.2" y="140.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">O</text><text x="246.0" y="114.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D\'</text><text x="126.0" y="315.6" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B\'</text><text x="346.0" y="308.6" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C\'</text></svg>', caption: "第 (2) 问：B'D' 与 AB 垂直时，点 D' 在 AC 上", legend: [{ color: "#e11d48", style: "dash", label: "对角线 AC，与 BD 相交于点 O" }, { color: "#2563eb", style: "fill", label: "等边三角形 AB'D'，AB 把 ∠B'AD' 分成两个 30° 的角" }, { color: "#16a34a", style: "solid", label: "要求的线段 CD'" }] },
    { svg: '<svg viewBox="0 0 410 326" xmlns="http://www.w3.org/2000/svg"><polygon points="205.2,22.0 230.9,101.1 205.2,222.0" fill="#16a34a" fill-opacity="0.15" stroke="none"/><polygon points="32.0,122.0 205.2,222.0 378.4,122.0 205.2,22.0" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><polygon points="32.0,122.0 149.6,283.8 348.5,262.9 230.9,101.1" fill="none" stroke="#1f2937" stroke-width="1.4" stroke-linejoin="round" stroke-dasharray="6 4"/><polyline points="205.2,22.0 230.9,101.1 205.2,222.0" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><polyline points="32.0,122.0 218.1,61.5" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><polyline points="32.0,122.0 218.1,161.5" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><polyline points="205.2,222.0 205.2,22.0" fill="none" stroke="#e11d48" stroke-width="1.8" stroke-linejoin="round" stroke-dasharray="6 4"/><polyline points="218.1,61.5 218.1,161.5" fill="none" stroke="#2563eb" stroke-width="2.6" stroke-linejoin="round"/><polyline points="211.4,63.7 213.6,70.4 220.2,68.2" fill="none" stroke="#1f2937" stroke-width="1.3" stroke-linejoin="round"/><polyline points="211.2,160.1 212.7,153.2 219.5,154.7" fill="none" stroke="#1f2937" stroke-width="1.3" stroke-linejoin="round"/><text x="18.0" y="127.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><text x="205.2" y="13.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D</text><text x="215.2" y="241.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><text x="392.4" y="127.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><text x="231.1" y="60.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">E</text><text x="231.1" y="173.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">F</text><text x="246.9" y="108.5" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D\'</text><text x="143.6" y="304.2" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B\'</text><text x="362.5" y="276.3" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C\'</text></svg>', caption: "第 (3) 问：EF 是 △DD'B 的中位线", legend: [{ color: "#16a34a", style: "fill", label: "△DD'B" }, { color: "#e11d48", style: "dash", label: "连接 BD，长为 4，不随旋转改变" }, { color: "#2563eb", style: "solid", label: "EF，等于 BD 的一半" }] }] }
} };
