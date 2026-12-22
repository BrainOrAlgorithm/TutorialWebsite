/* 2026 年 11 月济南市市中区九年级（上）期中数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-shizhong-mid-2026"] = { q: {
"1": { answer: "D", knowledge: [{ name: "俯视图", content: "从物体的正上方往下看，看到的平面图形叫俯视图。看得见的线画成实线，被挡住、看不见的线画成虚线。题目让我们选或画从上面看到的图形时用。" }],
  keys: [
    { q: "电风扇的旋钮开关", m: "看题图右边的立体图：旋钮由两部分组成，下面是圆柱，上面是长方体把手。", at: [[1, "下面的圆柱"], [1, "上面的长方体把手"]] },
    { goal: true, q: "俯视图", m: "俯视图是从正上方往下看，不是从正面看。" }],
  idea: "把旋钮分成圆柱和把手两部分，先分别想从上面看到什么，再合在一起。",
  steps: [
    { title: "分别看两部分", work: ["下面的圆柱，从正上方往下看是一个圆。", "上面的长方体把手，从正上方往下看是一个长方形，这个长方形的两条长边在圆的里面。"], why: "旋钮是两个简单立体图形拼成的，分开看不容易漏线。" },
    { title: "判断线是实线还是虚线", work: ["把手在圆柱的上面，没有东西挡住把手。", "所以把手的两条长边看得见，画成实线。", "俯视图是圆里面有两条实线，选 D。"], why: "选项 C 和选项 D 只差在圆里的两条线是虚线还是实线。" }],
  crux: 2, end: [2, "选 D"],
  options: [
    { key: "A", correct: false, reason: "这是从左面看到的图形，上面的长方形是把手，下面的长方形是圆柱。" },
    { key: "B", correct: false, reason: "这是从正面看到的图形，不是从上面看到的。" },
    { key: "C", correct: false, reason: "圆里的两条线画成了虚线。虚线表示被挡住的线，而把手在最上面，没有被挡住。" },
    { key: "D", correct: true, reason: "外面的圆是从上面看到的圆柱，圆里的两条实线是把手的两条长边。" }],
  pitfalls: ["没有看清“俯视图”，按“从正面看”的箭头去看，会错选 B。"],
  summary: "选俯视图：先看外面的轮廓是什么形状，再看里面的线能不能看见，看得见画实线，看不见画虚线。" },

"2": { answer: "C", knowledge: [
    { name: "相似三角形的对应角相等", content: "两个三角形相似时，对应的角相等。用“$\\sim$”写相似时，对应顶点写在相同的位置上。知道一个三角形的角，求另一个三角形的角时用。" },
    { name: "直角三角形的两个锐角互余", content: "直角三角形中，两个锐角的和是 $90^\\circ$。知道一个锐角，求另一个锐角时用。" }],
  keys: [
    { q: "△ABC ∽ △DEF", m: "第二个字母 $B$ 对第二个字母 $E$，所以 $\\angle E$ 和 $\\angle B$ 是对应角。", at: [[2, "$\\because\\triangle ABC\\sim\\triangle DEF$"]] },
    { q: "∠A = 40°，∠C = 90°", m: "$\\triangle ABC$ 是直角三角形，知道锐角 $\\angle A$，就能求出另一个锐角 $\\angle B$。", at: [[1, "$\\because\\angle C=90^\\circ$，$\\angle A=40^\\circ$"]] },
    { goal: true, q: "∠E 的度数", m: "$\\angle E$ 在 $\\triangle DEF$ 里，要先找出 $\\triangle ABC$ 中和 $\\angle E$ 对应的角。" }],
  idea: "先在 $\\triangle ABC$ 里求出 $\\angle B$，再由相似得到 $\\angle E$。",
  steps: [
    { title: "求 $\\angle B$", work: ["$\\because\\angle C=90^\\circ$，$\\angle A=40^\\circ$", "$\\therefore\\angle B=90^\\circ-40^\\circ=50^\\circ$（直角三角形的两个锐角互余）"], why: "已知的两个角都在 $\\triangle ABC$ 里，先把 $\\triangle ABC$ 的第三个角求出来。" },
    { title: "求 $\\angle E$", work: ["$\\because\\triangle ABC\\sim\\triangle DEF$", "$\\therefore\\angle E=\\angle B=50^\\circ$（相似三角形的对应角相等）"], why: "$B$ 和 $E$ 都写在第二个位置，是对应顶点。" }],
  crux: 2, end: [2, "$\\therefore\\angle E=\\angle B=50^\\circ$"],
  options: [
    { key: "A", correct: false, reason: "把 $\\angle A$ 当成 $60^\\circ$ 才会算出 $30^\\circ$，题目给的是 $40^\\circ$。" },
    { key: "B", correct: false, reason: "$40^\\circ$ 是 $\\angle A$ 的度数。和 $\\angle A$ 对应的是 $\\angle D$，不是 $\\angle E$。" },
    { key: "C", correct: true, reason: "$\\angle E$ 的对应角是 $\\angle B$，$\\angle B$ 等于 $50^\\circ$。" },
    { key: "D", correct: false, reason: "把 $\\triangle ABC$ 当成了顶角为 $40^\\circ$ 的等腰三角形，没有用 $\\angle C=90^\\circ$。" }],
  pitfalls: ["不看字母的顺序，把 $\\angle E$ 和 $\\angle A$ 当成对应角，会错选 B。"],
  summary: "用相似求角：先按字母的顺序找到对应角，再把对应角的度数求出来。" },

"3": { answer: "C", knowledge: [{ name: "用频率估计概率", content: "同一个试验重复很多次，某个结果出现的频率会稳定在一个数附近，可以把这个数当作概率的估计值。摸球时，摸到黄球的概率等于黄球个数除以球的总个数。已知频率和总数、求个数时用。" }],
  keys: [
    { q: "30 个", m: "$30$ 是球的总个数，做分母。", at: [[1, "$\\dfrac{x}{30}=0.30$"]] },
    { q: "通过多次重复试验", m: "试验次数很多，频率才可以当作概率来用。", at: [[1, "摸到黄球的概率约是 $0.30$"]] },
    { q: "摸到黄球的频率为 0.30", m: "说明黄球约占总数的 $0.30$。", at: [[1, "$\\dfrac{x}{30}=0.30$"]] },
    { goal: true, q: "估计盒子中黄球的个数", m: "把黄球的个数设成 $x$，列方程求 $x$。" }],
  idea: "把频率当作概率，用“黄球个数除以总个数等于概率”列方程。",
  steps: [
    { title: "列方程求黄球的个数", work: ["试验次数很多，摸到黄球的概率约是 $0.30$", "设盒子中约有 $x$ 个黄球", "$\\dfrac{x}{30}=0.30$（黄球个数除以总个数等于摸到黄球的概率）", "$x=30\\times0.30=9$（两边都乘 $30$）"], why: "每个球被摸到的机会相同，摸到黄球的概率就是黄球在 $30$ 个球里占的份额。" }],
  end: [1, "$x=30\\times0.30=9$"],
  options: [
    { key: "A", correct: false, reason: "如果只有 $4$ 个黄球，频率应在 $4\\div30\\approx0.13$ 附近，不是 $0.30$。" },
    { key: "B", correct: false, reason: "如果只有 $6$ 个黄球，频率应在 $6\\div30=0.20$ 附近，不是 $0.30$。" },
    { key: "C", correct: true, reason: "$9$ 个黄球在 $30$ 个球里正好占 $0.30$。" },
    { key: "D", correct: false, reason: "如果有 $12$ 个黄球，频率应在 $12\\div30=0.40$ 附近，不是 $0.30$。" }],
  pitfalls: ["用总数除以频率，算成 $30\\div0.30=100$，比总数 $30$ 还多，一定不对。黄球的个数要用总数乘频率。"],
  summary: "已知频率求个数：用总个数乘稳定的频率。" },

"4": { answer: "A", knowledge: [{ name: "抛物线的平移", content: "抛物线 $y=a(x-h)^2+k$ 向上平移 $n$ 个单位长度，$k$ 变成 $k+n$；向下平移 $n$ 个单位长度，$k$ 变成 $k-n$。上下平移只改括号外面的数，左右平移只改括号里面的数。" }],
  keys: [
    { q: "y = (x - 1)² + 2", m: "这是顶点式，括号外面的 $+2$ 管上下位置。", at: [[1, "$y=(x-1)^2+2-3$"]] },
    { q: "向下平移 3 个单位长度", m: "每个点的高度都减少 $3$，所以在式子末尾减 $3$。", at: [[1, "$y=(x-1)^2+2-3$"]] },
    { goal: true, q: "所得抛物线对应的函数表达式", m: "写出平移以后的式子。" }],
  idea: "向下平移只改变纵坐标，在原来式子的末尾减 $3$ 就可以。",
  steps: [
    { title: "在式子末尾减 $3$", work: ["$y=(x-1)^2+2-3$", "$y=(x-1)^2-1$"], why: "图象向下平移时，每个点的横坐标不变，纵坐标都减 $3$。" }],
  end: [1, "$y=(x-1)^2-1$"],
  options: [
    { key: "A", correct: true, reason: "括号里面没有变，括号外面的 $2$ 减 $3$ 变成 $-1$。" },
    { key: "B", correct: false, reason: "括号里的 $x-1$ 变成了 $x-4$，这是向右平移 $3$ 个单位长度。" },
    { key: "C", correct: false, reason: "括号外面加了 $3$，这是向上平移 $3$ 个单位长度。" },
    { key: "D", correct: false, reason: "括号里的 $x-1$ 变成了 $x+2$，这是向左平移 $3$ 个单位长度。" }],
  check: "用顶点验一遍：原来的顶点是 $(1,2)$，向下平移 $3$ 个单位长度到 $(1,-1)$。$y=(x-1)^2-1$ 的顶点正是 $(1,-1)$。",
  pitfalls: ["把“向下平移”改在括号里面，会把上下平移做成左右平移，错选 B 或 D。"],
  summary: "上下平移改括号外面，向上加、向下减；左右平移改括号里面，向左加、向右减。" },

"5": { answer: "C", knowledge: [{ name: "以原点为位似中心的坐标变化", content: "以原点为位似中心，把图形放大为原来的 $k$ 倍。新图形和原图形在原点的同一侧时，横、纵坐标都乘 $k$；在原点的两侧时，横、纵坐标都乘 $-k$。求位似图形的坐标时用。" }],
  keys: [
    { q: "C(2, 2)，D(3, 1)", m: "点 $A$ 和点 $B$ 的坐标都由这两个点的坐标算出来。", at: [[1, "$C(2,2)$"], [1, "$D(3,1)$"]] },
    { q: "以原点 O 为位似中心", m: "位似中心是原点，才可以直接把坐标乘同一个数。", at: [[1, "横坐标和纵坐标都乘 $2$"]] },
    { q: "在第一象限内", m: "线段 $AB$ 和线段 $CD$ 在原点的同一侧，乘的是正数 $2$，不是 $-2$。", at: [[1, "横坐标和纵坐标都乘 $2$"]] },
    { q: "扩大为原来的 2 倍", m: "倍数是 $2$，横坐标和纵坐标都要乘。", at: [[1, "横坐标和纵坐标都乘 $2$"]] },
    { q: "点 $A$ 在射线 $OC$ 上，点 $B$ 在射线 $OD$ 上", src: "题图", m: "点 $A$ 由点 $C$ 得到，点 $B$ 由点 $D$ 得到，顺序不能反。", at: [[1, "点 $A$ 对应点 $C$"], [1, "点 $B$ 对应点 $D$"]] },
    { goal: true, q: "端点 A 和 B 的坐标", m: "先写 $A$ 的坐标，再写 $B$ 的坐标。" }],
  idea: "先看图确定谁和谁对应，再把坐标乘 $2$。",
  steps: [
    { title: "把对应点的坐标乘 $2$", work: ["$AB$ 与 $CD$ 都在第一象限，横坐标和纵坐标都乘 $2$", "点 $A$ 对应点 $C$，由 $C(2,2)$ 得 $A(2\\times2,\\ 2\\times2)$，即 $A(4,4)$", "点 $B$ 对应点 $D$，由 $D(3,1)$ 得 $B(3\\times2,\\ 1\\times2)$，即 $B(6,2)$"], why: "位似中心是原点，每个点到原点的距离变成 $2$ 倍，方向不变，横、纵坐标就都变成 $2$ 倍。" }],
  end: [1, "即 $B(6,2)$"],
  options: [
    { key: "A", correct: false, reason: "点 $B$ 的纵坐标错了，点 $D$ 的纵坐标是 $1$，乘 $2$ 是 $2$，不是 $4$。" },
    { key: "B", correct: false, reason: "点 $A$ 的纵坐标错了，把点 $C$ 的纵坐标 $2$ 乘了 $4$。" },
    { key: "C", correct: true, reason: "点 $C$ 和点 $D$ 的横、纵坐标都乘了 $2$，顺序也对。" },
    { key: "D", correct: false, reason: "点 $A$ 和点 $B$ 的坐标写反了，图中点 $A$ 在射线 $OC$ 上。" }],
  pitfalls: ["没有看图就认为 $A$ 对应 $D$，会把两个点的坐标写反，错选 D。"],
  summary: "以原点为位似中心求坐标：先找对应点，再看同侧还是异侧，同侧乘正数，异侧乘负数。" },

"6": { answer: "D", knowledge: [{ name: "顶点式与顶点坐标", content: "抛物线 $y=a(x-h)^2+k$ 的顶点是 $(h,k)$。二次函数写成 $y=ax^2+bx+c$ 时，先配方化成顶点式，再读出顶点。" }],
  keys: [
    { q: "y = x² - 2x - 1", m: "$x^2$ 的系数是 $1$，把一次项系数 $-2$ 的一半平方，得 $1$，加 $1$ 再减 $1$ 就能配方。", at: [[1, "$y=x^2-2x+1-1-1$"]] },
    { goal: true, q: "顶点坐标", m: "化成 $y=(x-h)^2+k$ 后读出 $(h,k)$。" }],
  idea: "把式子配方成顶点式，直接读出顶点。",
  steps: [
    { title: "配方，读出顶点", work: ["$y=x^2-2x+1-1-1$（加 $1$ 再减 $1$，式子的值不变）", "$y=(x-1)^2-2$（前三项是完全平方式）", "顶点坐标是 $(1,-2)$"], why: "一般式里看不出顶点，顶点式里能直接看出来。" }],
  end: [1, "顶点坐标是 $(1,-2)$"],
  options: [
    { key: "A", correct: false, reason: "横坐标的符号弄反了，$(x-1)^2$ 对应的横坐标是 $1$，不是 $-1$。纵坐标也不对，应该是 $-2$。" },
    { key: "B", correct: false, reason: "点 $(-1,2)$ 在这条抛物线上，但不是顶点，顶点的横坐标是 $1$。" },
    { key: "C", correct: false, reason: "横坐标对，纵坐标直接抄了常数项 $-1$，漏掉了配方时减去的 $1$。" },
    { key: "D", correct: true, reason: "由顶点式 $y=(x-1)^2-2$ 读出的顶点就是 $(1,-2)$。" }],
  check: "把 $x=1$ 代入原来的式子：$1^2-2\\times1-1=-2$，纵坐标是 $-2$，正确。",
  pitfalls: ["配方时加了 $1$，忘记减 $1$，会算错纵坐标。"],
  summary: "求顶点：配方成 $y=a(x-h)^2+k$，顶点是 $(h,k)$，横坐标和括号里的符号相反。" },

"7": { answer: "B", knowledge: [
    { name: "两角分别相等的两个三角形相似", content: "一个三角形的两个角分别等于另一个三角形的两个角，这两个三角形相似。有平行线时，常用平行线得到相等的角。" },
    { name: "相似三角形对应高的比等于相似比", content: "两个三角形相似时，对应高的比和对应边的比相等。题目给的是点到直线的距离（也就是高）时用。" }],
  keys: [
    { q: "AB ∥ CD", m: "有平行线就有相等的内错角，可以证明两个三角形相似。", at: [[1, "$\\because AB\\parallel CD$"]] },
    { q: "点 O 到 AB 的距离为 10cm", m: "$10$ 是 $\\triangle AOB$ 中边 $AB$ 上的高。", at: [[2, "$\\therefore\\dfrac{AB}{CD}=\\dfrac{10}{15}$"]] },
    { q: "点 O 到 CD 的距离为 15cm", m: "$15$ 是 $\\triangle COD$ 中边 $CD$ 上的高。", at: [[2, "$\\therefore\\dfrac{AB}{CD}=\\dfrac{10}{15}$"]] },
    { q: "AB 的高度是 4cm", m: "$AB=4$，代入比例式就能求 $CD$。", at: [[2, "$\\dfrac{4}{CD}=\\dfrac{2}{3}$"]] },
    { goal: true, q: "像 CD 的高度", m: "求 $CD$ 的长。" }],
  idea: "先证 $\\triangle AOB$ 和 $\\triangle COD$ 相似，再用“对应高的比等于对应边的比”列式。",
  steps: [
    { title: "证明两个三角形相似", work: ["$\\because AB\\parallel CD$", "$\\therefore\\angle A=\\angle C$，$\\angle B=\\angle D$（两直线平行，内错角相等）", "$\\therefore\\triangle AOB\\sim\\triangle COD$（两角分别相等的两个三角形相似）"], why: "$AB$ 和 $CD$ 平行，$AC$ 和 $BD$ 又相交于点 $O$，两个三角形的角可以一一对应。" },
    { title: "用高的比求 $CD$", work: ["$\\because\\triangle AOB\\sim\\triangle COD$，$AB$ 边上的高是 $10$，$CD$ 边上的高是 $15$", "$\\therefore\\dfrac{AB}{CD}=\\dfrac{10}{15}$（相似三角形对应高的比等于相似比）", "$\\dfrac{4}{CD}=\\dfrac{2}{3}$（代入 $AB=4$，把 $\\dfrac{10}{15}$ 约分）", "$2CD=12$（交叉相乘）", "$CD=6$（cm）"], why: "题目给的两个距离正好是两个三角形的高。" }],
  crux: 1, end: [2, "$CD=6$"],
  options: [
    { key: "A", correct: false, reason: "把比例写反了，用 $4\\times\\dfrac{2}{3}$ 算出 $\\dfrac{8}{3}$。点 $O$ 离 $CD$ 更远，像应该比 $4$ cm 高。" },
    { key: "B", correct: true, reason: "$4:6$ 等于 $10:15$，都是 $2:3$。" },
    { key: "C", correct: false, reason: "$4:7$ 不等于 $10:15$，不满足对应高的比等于对应边的比。" },
    { key: "D", correct: false, reason: "$4:8$ 等于 $1:2$，而 $10:15$ 等于 $2:3$，两个比不相等。" }],
  pitfalls: ["比例式左右两边的顺序不一致。左边写 $AB:CD$，右边就要写 $AB$ 上的高比 $CD$ 上的高，写反会错选 A。"],
  summary: "平行线夹着两个对顶的三角形，先证相似，再用对应边、对应高的比列方程。" },

"8": { answer: "A", knowledge: [
    { name: "一次函数图象与 $a$、$b$ 的符号", content: "直线 $y=ax+b$ 从左往右下降时 $a<0$，上升时 $a>0$；和 $y$ 轴交在正半轴时 $b>0$，交在负半轴时 $b<0$。由直线经过的象限判断符号时用。" },
    { name: "二次函数的开口与对称轴", content: "抛物线 $y=ax^2+bx+c$ 在 $a>0$ 时开口向上，在 $a<0$ 时开口向下。对称轴是直线 $x=-\\dfrac{b}{2a}$。由系数的符号选图象时用。" }],
  keys: [
    { q: "经过第一、二、四象限", m: "由直线经过的象限判断 $a$ 和 $b$ 是正数还是负数。", at: [[1, "$\\because$ 直线 $y=ax+b$ 经过第一、二、四象限"]] },
    { q: "二次函数 y = ax² + bx", m: "这里的 $a$、$b$ 和一次函数里的 $a$、$b$ 是同样的两个数。", at: [[2, "$y=ax^2+bx$"]] },
    { goal: true, q: "图象大致为", m: "看开口方向和对称轴在 $y$ 轴的哪一侧。" }],
  idea: "先由一次函数定出 $a$、$b$ 的符号，再看二次函数的开口方向和对称轴的位置。",
  steps: [
    { title: "判断 $a$ 和 $b$ 的符号", work: ["$\\because$ 直线 $y=ax+b$ 经过第一、二、四象限", "$\\therefore$ 直线从左往右下降，和 $y$ 轴交在正半轴", "$\\therefore a<0$（直线从左往右下降），$b>0$（和 $y$ 轴交在正半轴）"], why: "两个函数共用 $a$ 和 $b$，由直线得到的符号可以直接用到抛物线上。" },
    { title: "判断抛物线的样子", work: ["$\\because a<0$", "$\\therefore$ 抛物线 $y=ax^2+bx$ 开口向下", "$\\because a<0$，$b>0$", "$\\therefore-\\dfrac{b}{2a}>0$（$b$ 与 $2a$ 异号，商是负数，前面再加负号就是正数）", "$\\therefore$ 对称轴在 $y$ 轴的右侧", "开口向下、对称轴在 $y$ 轴右侧的是图 A"], why: "四个图的区别只有开口方向和对称轴的位置，查这两样就够了。" }],
  crux: 1, end: [2, "图 A"],
  options: [
    { key: "A", correct: true, reason: "开口向下，对称轴在 $y$ 轴右侧，两样都符合。" },
    { key: "B", correct: false, reason: "开口向下是对的，但是对称轴在 $y$ 轴左侧，要 $b<0$ 才会这样。" },
    { key: "C", correct: false, reason: "开口向上，要 $a>0$ 才会这样，这里 $a<0$。" },
    { key: "D", correct: false, reason: "开口向上，要 $a>0$ 才会这样，这里 $a<0$。" }],
  pitfalls: ["求对称轴时漏掉 $-\\dfrac{b}{2a}$ 前面的负号，会以为对称轴在 $y$ 轴左侧，错选 B。"],
  summary: "两个函数共用字母时，先由一个图象定出字母的符号，再用这些符号去看另一个图象。" },

"9": { answer: "B", knowledge: [
    { name: "相似三角形面积的比等于相似比的平方", content: "两个三角形相似，对应边的比是 $m:n$ 时，面积的比是 $m^2:n^2$。反过来，知道面积的比，开平方就得到对应边的比。" },
    { name: "平行四边形的对边相等", content: "两组对边分别平行的四边形是平行四边形，平行四边形的对边相等。要把一条线段换到另一个位置时用。" }],
  keys: [
    { q: "过点 M 分别作直线平行于 △ABC 的各边", m: "三条平行线让三个阴影三角形都和 $\\triangle ABC$ 相似，还围出了平行四边形。", at: [[1, "$\\because DE\\parallel BC$，$LF\\parallel AB$，$KG\\parallel AC$"], [3, "$\\because DM\\parallel BF$，$MF\\parallel DB$"]] },
    { q: "分别是 1，4 和 25", m: "$1$、$4$、$25$ 是 $1$、$2$、$5$ 的平方，开平方就是三条底边的比。", at: [[2, "$\\because S_1:S_2:S_3=1:4:25=1^2:2^2:5^2$"]] },
    { goal: true, q: "△ABC 的面积", m: "先求出 $BC$ 是最小的阴影三角形底边的几倍，再平方。" }],
  idea: "由面积的比求出三个阴影三角形底边的比，把三条底边都搬到 $BC$ 上拼起来，就知道 $\\triangle ABC$ 和最小的阴影三角形的相似比。",
  steps: [
    { title: "标字母，说明三角形都相似", work: ["过点 $M$ 且平行于 $BC$ 的直线交 $AB$ 于点 $D$，交 $AC$ 于点 $E$", "过点 $M$ 且平行于 $AB$ 的直线交 $AC$ 于点 $L$，交 $BC$ 于点 $F$", "过点 $M$ 且平行于 $AC$ 的直线交 $AB$ 于点 $K$，交 $BC$ 于点 $G$", "$\\because DE\\parallel BC$，$LF\\parallel AB$，$KG\\parallel AC$", "$\\therefore\\angle KDM=\\angle B$，$\\angle DKM=\\angle A$；$\\angle LEM=\\angle C$，$\\angle ELM=\\angle A$；$\\angle MFG=\\angle B$，$\\angle MGF=\\angle C$（两直线平行，同位角相等）", "$\\therefore\\triangle KDM$，$\\triangle LME$，$\\triangle MFG$ 都与 $\\triangle ABC$ 相似（两角分别相等的两个三角形相似）"], why: "题目给的是面积，要求的也是面积，相似能把面积和边长联系起来。" },
    { title: "由面积的比求底边的比", work: ["设 $S_1$，$S_2$，$S_3$ 分别是 $\\triangle KDM$，$\\triangle LME$，$\\triangle MFG$ 的面积", "$\\because S_1:S_2:S_3=1:4:25=1^2:2^2:5^2$", "$\\therefore DM:ME:FG=1:2:5$（相似三角形面积的比等于相似比的平方）", "设 $DM=k$（$k>0$），则 $ME=2k$，$FG=5k$"], why: "$DM$，$ME$，$FG$ 都和 $BC$ 平行，是三个阴影三角形中互相对应的边。" },
    { title: "把三条底边拼成 $BC$", work: ["$\\because DM\\parallel BF$，$MF\\parallel DB$", "$\\therefore$ 四边形 $DBFM$ 是平行四边形（两组对边分别平行）", "$\\therefore BF=DM=k$（平行四边形的对边相等）", "$\\because ME\\parallel GC$，$MG\\parallel EC$", "$\\therefore$ 四边形 $MGCE$ 是平行四边形（两组对边分别平行）", "$\\therefore GC=ME=2k$（平行四边形的对边相等）", "$\\therefore BC=BF+FG+GC=k+5k+2k=8k$"], why: "$DM$ 和 $ME$ 不在 $BC$ 上，用平行四边形把 $DM$ 换成 $BF$，把 $ME$ 换成 $GC$，三段就在同一条线段上了。" },
    { title: "求 $\\triangle ABC$ 的面积", work: ["$\\because\\triangle KDM\\sim\\triangle ABC$，$DM=k$，$BC=8k$", "$\\therefore\\dfrac{S_1}{S_{\\triangle ABC}}=\\left(\\dfrac{k}{8k}\\right)^2=\\dfrac{1}{64}$（相似三角形面积的比等于相似比的平方）", "$\\because S_1=1$", "$\\therefore S_{\\triangle ABC}=64$"], why: "已经知道 $\\triangle KDM$ 的面积是 $1$，拿最小的这个三角形来比，计算最简单。" }],
  crux: 3, end: [4, "$\\therefore S_{\\triangle ABC}=64$"],
  options: [
    { key: "A", correct: false, reason: "拼 $BC$ 时漏掉了最小的阴影三角形的底边 $DM$，只用 $2+5=7$，把 $BC$ 当成 $DM$ 的 $7$ 倍，就会得到 $49$。" },
    { key: "B", correct: true, reason: "$BC$ 是最小的阴影三角形底边 $DM$ 的 $8$ 倍，$\\triangle ABC$ 的面积就是 $S_1$ 的 $64$ 倍。" },
    { key: "C", correct: false, reason: "底边是 $8$ 倍，面积就是 $8^2=64$ 倍，不是 $72$ 倍。" },
    { key: "D", correct: false, reason: "把三条底边的份数 $1+2+5$ 错加成 $9$，才会得到 $81$。" }],
  figures: [{ svg: "<svg viewBox=\"0 0 444 299\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"318.0,26.0 30.0,270.8 414.0,270.8\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linejoin=\"round\"/><polygon points=\"246.0,87.2 210.0,117.8 258.0,117.8\" stroke=\"none\" stroke-width=\"1.6\" fill=\"#e11d48\" fill-opacity=\"0.3\" stroke-linejoin=\"round\"/><polygon points=\"330.0,56.6 258.0,117.8 354.0,117.8\" stroke=\"none\" stroke-width=\"1.6\" fill=\"#2563eb\" fill-opacity=\"0.22\" stroke-linejoin=\"round\"/><polygon points=\"258.0,117.8 78.0,270.8 318.0,270.8\" stroke=\"none\" stroke-width=\"1.6\" fill=\"#16a34a\" fill-opacity=\"0.18\" stroke-linejoin=\"round\"/><line x1=\"210.0\" y1=\"117.8\" x2=\"354.0\" y2=\"117.8\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"330.0\" y1=\"56.6\" x2=\"78.0\" y2=\"270.8\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"246.0\" y1=\"87.2\" x2=\"318.0\" y2=\"270.8\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"210.0\" y1=\"117.8\" x2=\"258.0\" y2=\"117.8\" stroke=\"#e11d48\" stroke-width=\"3\"/><line x1=\"30.0\" y1=\"270.8\" x2=\"78.0\" y2=\"270.8\" stroke=\"#e11d48\" stroke-width=\"3\"/><line x1=\"258.0\" y1=\"117.8\" x2=\"354.0\" y2=\"117.8\" stroke=\"#2563eb\" stroke-width=\"3\"/><line x1=\"318.0\" y1=\"270.8\" x2=\"414.0\" y2=\"270.8\" stroke=\"#2563eb\" stroke-width=\"3\"/><line x1=\"78.0\" y1=\"270.8\" x2=\"318.0\" y2=\"270.8\" stroke=\"#16a34a\" stroke-width=\"3\"/><text x=\"318.0\" y=\"17.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"17.0\" y=\"281.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><text x=\"428.0\" y=\"281.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><text x=\"197.0\" y=\"122.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">D</text><text x=\"368.0\" y=\"122.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">E</text><text x=\"275.0\" y=\"135.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">M</text><text x=\"78.0\" y=\"291.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">F</text><text x=\"318.0\" y=\"291.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">G</text><text x=\"236.0\" y=\"83.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">K</text><text x=\"344.0\" y=\"57.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">L</text><text x=\"238.8\" y=\"220.6\" font-family=\"Times New Roman, serif\" font-size=\"17\" fill=\"#16a34a\" text-anchor=\"middle\">25</text><text x=\"316.2\" y=\"105.4\" font-family=\"Times New Roman, serif\" font-size=\"15\" fill=\"#2563eb\" text-anchor=\"middle\">4</text><text x=\"242.2\" y=\"111.6\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\" text-anchor=\"middle\">1</text></svg>", caption: "给三条平行线的端点标上字母 $D$，$E$，$F$，$G$，$K$，$L$", legend: [
    { color: "#e11d48", style: "solid", label: "$DM$ 和 $BF$ 相等，都是 $k$；红色三角形的面积是 $1$" }, { color: "#2563eb", style: "solid", label: "$ME$ 和 $GC$ 相等，都是 $2k$；蓝色三角形的面积是 $4$" }, { color: "#16a34a", style: "solid", label: "$FG$ 是 $5k$；绿色三角形的面积是 $25$" }] }],
  pitfalls: ["把三个阴影面积直接相加得 $30$，漏掉了三个空白的四边形。", "把底边的比写成 $1:4:25$。$1:4:25$ 是面积的比，底边的比要开平方，是 $1:2:5$。"],
  summary: "平行线分出的三角形求面积：面积的比开平方得到边的比，把边拼起来，再平方回到面积。" },

"10": { answer: "B", knowledge: [
    { name: "抛物线的对称性", content: "抛物线上纵坐标相等的两个点关于对称轴对称，两个点横坐标的平均数等于对称轴的 $x$ 值。比较函数值、找对称点时用。" },
    { name: "二次函数的最小值", content: "$a>0$ 时抛物线开口向上，顶点最低，$x$ 取对称轴的值时 $y$ 最小。证明“对任意实数都成立”的不等式时用。" },
    { name: "方程的根与图象的交点", content: "方程 $ax^2+bx+c=n$ 的根，就是抛物线 $y=ax^2+bx+c$ 与直线 $y=n$ 交点的横坐标。比较根的大小时用。" }],
  keys: [
    { q: "开口向上，与 $y$ 轴交在负半轴", src: "题图", m: "开口向上说明 $a>0$，与 $y$ 轴交在负半轴说明 $c<0$。", at: [[1, "$\\because$ 抛物线开口向上"], [1, "$\\because$ 抛物线与 $y$ 轴的交点 $(0,c)$ 在 $x$ 轴下方"]] },
    { q: "对称轴为直线 x = 1", m: "能得到 $b=-2a$，还能找到一个点的对称点。", at: [[1, "$\\therefore-\\dfrac{b}{2a}=1$"], [2, "$x=0$ 和 $x=2$ 关于直线 $x=1$ 对称"], [4, "$\\therefore\\dfrac{x_1+x_2}{2}=1$"]] },
    { q: "过点 (-2, 0)", m: "由对称轴能找到抛物线与 $x$ 轴的另一个交点 $(4,0)$。", at: [[5, "$\\because$ 点 $(-2,0)$ 关于直线 $x=1$ 的对称点是 $(4,0)$"]] },
    { q: "m 为任意实数", m: "提醒我们拿 $x=m$ 时的函数值和最小值比较。", at: [[3, "当 $x=m$ 时，$y=am^2+bm+c$"]] },
    { q: "a(x + 2)(4 - x) = -1", m: "括号里是 $4-x$，不是 $x-4$，要先两边乘 $-1$，才能和抛物线的式子对上。", at: [[5, "两边都乘 $-1$，得 $a(x+2)(x-4)=1$"]] },
    { goal: true, q: "正确结论的个数", m: "五个结论逐个判断，再数正确的有几个。" }],
  idea: "先从图象读出 $a$、$b$、$c$ 的符号，再用对称性判断②④，用最小值判断③，把⑤的方程变成抛物线与直线的交点来判断。",
  steps: [
    { title: "判断 $a$、$b$、$c$ 的符号，看结论①", work: ["$\\because$ 抛物线开口向上", "$\\therefore a>0$", "$\\because$ 对称轴是直线 $x=1$", "$\\therefore-\\dfrac{b}{2a}=1$（对称轴公式）", "$\\therefore b=-2a<0$（$a$ 是正数，$-2a$ 是负数）", "$\\because$ 抛物线与 $y$ 轴的交点 $(0,c)$ 在 $x$ 轴下方", "$\\therefore c<0$", "$\\therefore abc>0$（一个正数乘两个负数，积是正数）", "结论①正确"], why: "$a$ 看开口，$b$ 看对称轴，$c$ 看与 $y$ 轴的交点。" },
    { title: "求 $x=2$ 时的函数值，看结论②", work: ["当 $x=2$ 时，$y=4a+2b+c$", "当 $x=0$ 时，$y=c$", "$\\because$ 横坐标 $x=0$ 和 $x=2$ 关于直线 $x=1$ 对称", "$\\therefore 4a+2b+c=c$（关于对称轴对称的两个点，纵坐标相等）", "$\\because c<0$", "$\\therefore 4a+2b+c<0$", "结论②错误"], why: "$4a+2b+c$ 正好是把 $x=2$ 代入得到的式子，判断 $4a+2b+c$ 的正负，就是看 $x=2$ 时图象在 $x$ 轴的上方还是下方。" },
    { title: "用最小值看结论③", work: ["$\\because a>0$，对称轴是直线 $x=1$", "$\\therefore$ 当 $x=1$ 时，$y$ 有最小值 $a+b+c$", "当 $x=m$ 时，$y=am^2+bm+c$", "$\\therefore a+b+c\\le am^2+bm+c$（最小值不大于任何一个函数值）", "$\\therefore a+b\\le am^2+bm$（两边都减 $c$）", "$\\therefore a+b\\le m(am+b)$（右边提出 $m$）", "结论③正确"], why: "$a+b$ 加上 $c$ 是 $x=1$ 时的函数值，$m(am+b)$ 加上 $c$ 是 $x=m$ 时的函数值。" },
    { title: "用对称性看结论④", work: ["$\\because$ 点 $A(x_1,m)$ 和点 $B(x_2,m)$ 的纵坐标都是 $m$", "$\\therefore$ 点 $A$ 和点 $B$ 关于直线 $x=1$ 对称", "$\\therefore\\dfrac{x_1+x_2}{2}=1$", "$\\therefore x_1+x_2=2$（两边都乘 $2$）", "由第 2 步知道，当 $x=2$ 时，$y=c$", "结论④正确"], why: "两个点的纵坐标一样，就想到抛物线的对称性。结论④的 $m$ 表示这两个点的纵坐标，和结论③的 $m$ 没有关系。" },
    { title: "把方程变成交点，看结论⑤", work: ["$\\because$ 点 $(-2,0)$ 关于直线 $x=1$ 的对称点是 $(4,0)$", "$\\therefore$ 抛物线的表达式可以写成 $y=a(x+2)(x-4)$", "方程 $a(x+2)(4-x)=-1$ 两边都乘 $-1$，得 $a(x+2)(x-4)=1$", "$\\therefore$ 结论⑤中方程的两个根 $x_1$，$x_2$，是抛物线与直线 $y=1$（图中红色虚线）的两个交点的横坐标", "$\\because$ 抛物线开口向上，直线 $y=1$ 在 $x$ 轴上方", "$\\therefore$ 两个交点一个在 $(-2,0)$ 的左边，一个在 $(4,0)$ 的右边", "$\\therefore x_1<-2$，$x_2>4$", "结论⑤错误", "正确的结论是①③④，共 $3$ 个"], why: "直接解方程很麻烦，画出直线 $y=1$，一眼就能看出两个根在 $-2$ 和 $4$ 的外面。" }],
  crux: 5, end: [5, "正确的结论是①③④，共 $3$ 个"],
  options: [
    { key: "A", correct: false, reason: "少数了一个，①③④都是正确的。" },
    { key: "B", correct: true, reason: "①③④正确，②⑤错误。" },
    { key: "C", correct: false, reason: "多把⑤算成正确的。没有把方程变号，把直线 $y=1$ 看成了直线 $y=-1$，就会以为两个根在 $-2$ 和 $4$ 之间。" },
    { key: "D", correct: false, reason: "把②和⑤也算成正确的了。" }],
  figures: [{ svg: "<svg viewBox=\"0 0 454 272\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"18.0\" y1=\"145.0\" x2=\"428.0\" y2=\"145.0\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"182.0\" y1=\"255.7\" x2=\"182.0\" y2=\"22.0\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M436.0 145.0 l-9 -4 v8 z\" fill=\"#1f2937\"/><text x=\"434.0\" y=\"165.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">x</text><path d=\"M182.0 14.0 l-4 9 h8 z\" fill=\"#1f2937\"/><text x=\"195.0\" y=\"27.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">y</text><text x=\"171.0\" y=\"164.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">O</text><polyline points=\"36.5,25.0 41.8,37.0 47.1,48.6 52.4,59.9 57.8,70.8 63.1,81.3 68.4,91.6 73.8,101.4 79.1,111.0 84.4,120.1 89.8,129.0 95.1,137.5 100.4,145.6 105.7,153.4 111.1,160.9 116.4,168.0 121.7,174.7 127.1,181.1 132.4,187.2 137.7,192.9 143.1,198.3 148.4,203.3 153.7,208.0 159.0,212.3 164.4,216.3 169.7,219.9 175.0,223.2 180.4,226.2 185.7,228.8 191.0,231.0 196.3,232.9 201.7,234.5 207.0,235.7 212.3,236.6 217.7,237.1 223.0,237.2 228.3,237.1 233.7,236.6 239.0,235.7 244.3,234.5 249.7,232.9 255.0,231.0 260.3,228.8 265.6,226.2 271.0,223.2 276.3,219.9 281.6,216.3 287.0,212.3 292.3,208.0 297.6,203.3 302.9,198.3 308.3,192.9 313.6,187.2 318.9,181.1 324.3,174.7 329.6,168.0 334.9,160.9 340.3,153.4 345.6,145.6 350.9,137.5 356.2,129.0 361.6,120.1 366.9,111.0 372.2,101.4 377.6,91.6 382.9,81.3 388.2,70.8 393.6,59.9 398.9,48.6 404.2,37.0 409.6,25.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"223.0\" y1=\"46.6\" x2=\"223.0\" y2=\"255.7\" stroke=\"#1f2937\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\"/><line x1=\"22.1\" y1=\"104.0\" x2=\"419.8\" y2=\"104.0\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"182.0\" y1=\"227.0\" x2=\"264.0\" y2=\"227.0\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><circle cx=\"100.0\" cy=\"145.0\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"346.0\" cy=\"145.0\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"182.0\" cy=\"227.0\" r=\"3\" fill=\"#16a34a\"/><circle cx=\"264.0\" cy=\"227.0\" r=\"3\" fill=\"#16a34a\"/><circle cx=\"75.2\" cy=\"104.0\" r=\"3\" fill=\"#e11d48\"/><text x=\"61.2\" y=\"96.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\" text-anchor=\"middle\">x<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"370.8\" cy=\"104.0\" r=\"3\" fill=\"#e11d48\"/><text x=\"385.8\" y=\"96.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\" text-anchor=\"middle\">x<tspan font-size=\"11\" dy=\"4\">2</tspan></text><text x=\"112.0\" y=\"139.0\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#2563eb\" text-anchor=\"middle\">−2</text><text x=\"337.0\" y=\"139.0\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#2563eb\" text-anchor=\"middle\">4</text><text x=\"232.0\" y=\"163.0\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">1</text><text x=\"170.0\" y=\"234.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\" text-anchor=\"middle\">c</text><text x=\"290.0\" y=\"240.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#16a34a\" text-anchor=\"middle\">(2, c)</text><text x=\"253.0\" y=\"98.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\" text-anchor=\"middle\">y = 1</text><text x=\"249.0\" y=\"53.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">x = 1</text></svg>", caption: "抛物线与直线 $y=1$ 的两个交点在 $-2$ 的左边和 $4$ 的右边", legend: [
    { color: "#e11d48", style: "dash", label: "直线 $y=1$，与抛物线两个交点的横坐标是 $x_1$ 和 $x_2$（结论⑤）" }, { color: "#2563eb", style: "mark", label: "抛物线与 $x$ 轴的两个交点 $(-2,0)$ 和 $(4,0)$" }, { color: "#16a34a", style: "dash", label: "$x=0$ 和 $x=2$ 时的函数值都是 $c$（结论②④）" }] }],
  pitfalls: ["结论⑤中 $4-x$ 和 $x-4$ 的符号相反，不变号就比较，会把⑤判断成正确，错选 C。"],
  summary: "看图判断结论：代入特殊的 $x$ 值、用对称性、用最值、把方程看成图象的交点，四种办法对着用。" },

"11": { answer: "$\\dfrac{5}{3}$", knowledge: [{ name: "同分母分式相加", content: "$\\dfrac{m+n}{n}=\\dfrac{m}{n}+\\dfrac{n}{n}=\\dfrac{m}{n}+1$。已知 $\\dfrac{m}{n}$ 的值，求 $\\dfrac{m+n}{n}$ 时用。" }],
  keys: [
    { q: "m/n = 2/3", m: "$\\dfrac{m}{n}$ 可以整个换成 $\\dfrac{2}{3}$，不用求 $m$ 和 $n$ 各是多少。", at: [[1, "$=\\dfrac{2}{3}+1$"]] },
    { goal: true, q: "(m + n)/n", m: "把分子拆开，让式子里出现 $\\dfrac{m}{n}$。" }],
  idea: "把 $\\dfrac{m+n}{n}$ 拆成两个分数的和，再代入。",
  steps: [
    { title: "拆开分子，再代入", work: ["$\\dfrac{m+n}{n}=\\dfrac{m}{n}+\\dfrac{n}{n}$（分母相同，分子可以拆开）", "$=\\dfrac{2}{3}+1$（代入 $\\dfrac{m}{n}=\\dfrac{2}{3}$，$\\dfrac{n}{n}=1$）", "$=\\dfrac{5}{3}$"], why: "已知的是 $\\dfrac{m}{n}$，就让要求的式子里也出现 $\\dfrac{m}{n}$。" }],
  end: [1, "$=\\dfrac{5}{3}$"],
  check: "取 $m=2$，$n=3$，符合 $\\dfrac{m}{n}=\\dfrac{2}{3}$，这时 $\\dfrac{2+3}{3}=\\dfrac{5}{3}$，正确。",
  pitfalls: ["把 $\\dfrac{n}{n}$ 当成 $0$，会错填 $\\dfrac{2}{3}$。$n$ 除以 $n$ 等于 $1$。"],
  summary: "已知两个数的比求式子的值：把式子拆成含有这个比的形式，再代入。" },

"12": { answer: "25", knowledge: [{ name: "相似三角形周长的比等于相似比", content: "两个三角形相似，周长的比等于对应边的比。已知相似比和一个三角形的周长，求另一个三角形的周长时用。" }],
  keys: [
    { q: "相似比为 3 : 5", m: "前一个数 $3$ 对应 $\\triangle ABC$，后一个数 $5$ 对应 $\\triangle DEF$。", at: [[1, "$\\therefore\\dfrac{15}{x}=\\dfrac{3}{5}$"]] },
    { q: "△ABC 的周长为 15cm", m: "$15$ 对应比里的 $3$。", at: [[1, "$\\therefore\\dfrac{15}{x}=\\dfrac{3}{5}$"]] },
    { goal: true, q: "△DEF 的周长", m: "设成 $x$ cm，列比例式求 $x$。" }],
  idea: "周长的比等于相似比，列比例式求解。",
  steps: [
    { title: "列比例式", work: ["设 $\\triangle DEF$ 的周长为 $x$ cm", "$\\because\\triangle ABC\\sim\\triangle DEF$，相似比为 $3:5$", "$\\therefore\\dfrac{15}{x}=\\dfrac{3}{5}$（相似三角形周长的比等于相似比）", "$3x=75$（交叉相乘）", "$x=25$（两边都除以 $3$）"], why: "题目给了相似比，又问周长，就用周长的比。" }],
  end: [1, "$x=25$"],
  pitfalls: ["把相似比的顺序用反，列成 $\\dfrac{15}{x}=\\dfrac{5}{3}$，会错填 $9$。", "把周长的比当成 $9:25$。相似比的平方是面积的比，不是周长的比。"],
  summary: "相似三角形中，周长的比等于相似比，面积的比等于相似比的平方。" },

"13": { answer: "11", knowledge: [{ name: "抛物线与 $x$ 轴的交点", content: "抛物线 $y=ax^2+bx+c$ 与 $x$ 轴交点的横坐标，就是方程 $ax^2+bx+c=0$ 的根。$x$ 轴上两个点的距离，等于右边点的横坐标减左边点的横坐标。" }],
  keys: [
    { q: "两根是 9，-2", m: "$9$ 和 $-2$ 就是两个交点的横坐标，不用再解方程。", at: [[1, "$(9,0)$ 和 $(-2,0)$"]] },
    { goal: true, q: "两个交点间的距离", m: "用大的横坐标减小的横坐标。" }],
  idea: "由两个根写出两个交点，再求两个交点的距离。",
  steps: [
    { title: "写出交点，求距离", work: ["$\\because$ 方程 $x^2-7x-18=0$ 的两根是 $9$ 和 $-2$", "$\\therefore$ 抛物线与 $x$ 轴的两个交点是 $(9,0)$ 和 $(-2,0)$", "两个交点间的距离是 $9-(-2)=11$"], why: "抛物线与 $x$ 轴相交时 $y=0$，正好是题目给的方程。" }],
  end: [1, "$9-(-2)=11$"],
  pitfalls: ["漏掉 $-2$ 的负号，算成 $9-2=7$，会错填 $7$。"],
  summary: "求抛物线与 $x$ 轴两个交点的距离：先求两个根，再用大的减小的。" },

"14": { answer: "9", knowledge: [{ name: "由点的坐标求函数表达式", content: "点在函数图象上，把点的横坐标代入 $x$、纵坐标代入 $y$，等式成立。式子里有一个未知的系数时，代入一个点就能求出来。" }],
  keys: [
    { q: "y = a(x - 3)² + 2", m: "式子里只有 $a$ 不知道，代入一个点就能求出 $a$。", at: [[1, "$1.5=a(0-3)^2+2$"]] },
    { q: "高度 OA 为 1.5m", m: "点 $A$ 在 $y$ 轴上，说明抛物线经过点 $(0,1.5)$。", at: [[1, "点 $A$ 的坐标是 $(0,1.5)$"]] },
    { q: "点 $B$ 在 $x$ 轴上", src: "题图", m: "实心球落地时离地面的高度是 $0$，所以 $y=0$。", at: [[2, "令 $y=0$"]] },
    { goal: true, q: "水平距离 OB", m: "求点 $B$ 的横坐标，$OB$ 是正数。" }],
  idea: "先用点 $A$ 求出 $a$，再令 $y=0$ 求出点 $B$ 的横坐标。",
  steps: [
    { title: "用点 $A$ 求 $a$", work: ["$\\because OA=1.5$，点 $A$ 在 $y$ 轴上", "$\\therefore$ 点 $A$ 的坐标是 $(0,1.5)$", "$1.5=a(0-3)^2+2$（把 $x=0$，$y=1.5$ 代入）", "$1.5=9a+2$（$(0-3)^2=9$）", "$9a=1.5-2$（移项）", "$9a=-0.5$", "$a=-\\dfrac{1}{18}$（两边都除以 $9$）"], why: "要求落地的位置，先要知道完整的函数表达式。" },
    { title: "令 $y=0$ 求 $OB$", work: ["令 $y=0$，得 $-\\dfrac{1}{18}(x-3)^2+2=0$", "$\\dfrac{1}{18}(x-3)^2=2$（移项）", "$(x-3)^2=36$（两边都乘 $18$）", "$x-3=6$ 或 $x-3=-6$（$36$ 的平方根是 $6$ 和 $-6$）", "$x=9$ 或 $x=-3$", "$\\because$ 点 $B$ 在 $x$ 轴的正半轴上", "$\\therefore x=-3$ 舍去，$OB=9$（m）"], why: "$y$ 表示实心球离地面的高度，落地时高度是 $0$。" }],
  crux: 1, end: [2, "$OB=9$"],
  check: "把 $x=9$ 代入：$-\\dfrac{1}{18}\\times(9-3)^2+2=-2+2=0$，高度是 $0$，正确。",
  pitfalls: ["由 $(x-3)^2=36$ 只写 $x-3=6$ 虽然答案一样，但是漏了一个根，解答题里要写出两个根再舍去负数。", "把顶点的横坐标 $3$ 直接乘 $2$ 得 $6$。点 $A$ 不在地面上，点 $O$ 和点 $B$ 不关于对称轴对称。"],
  summary: "抛物线形的实际问题：先用已知点求表达式，再看所求的量对应 $x$ 还是 $y$，落地时 $y=0$。" },

"15": { answer: "$\\dfrac{25\\sqrt{6}}{6}$", knowledge: [
    { name: "折叠的性质", content: "折叠前后的两个图形全等，对应边相等，对应角相等。遇到折叠，先把相等的边和相等的角都写出来。" },
    { name: "相似三角形的对应边成比例", content: "两个三角形相似时，三组对应边的比都相等。已知一组边的比，求另一组边的比时用。" },
    { name: "勾股定理", content: "直角三角形中，两条直角边的平方和等于斜边的平方。知道直角三角形三边之间的关系，要求边长时用。" }],
  keys: [
    { q: "矩形纸片 ABCD", m: "四个角都是 $90^\\circ$，$AD$ 和 $BC$ 平行且相等。", at: [[1, "$\\because$ 四边形 $ABCD$ 是矩形"], [3, "$\\because AD\\parallel BC$"], [5, "$\\because\\angle A=90^\\circ$"]] },
    { q: "AB = 5", m: "$AB$ 是 $\\triangle ABE$ 的直角边，最后用勾股定理求长度时要用。", at: [[5, "$5^2+(5t)^2=(7t)^2$"]] },
    { q: "点 E 是 AD 的中点", m: "$AE=ED$，折叠后 $EN=ED$，三条线段都相等。", at: [[4, "$\\because$ 点 $E$ 是 $AD$ 的中点"]] },
    { q: "沿 EF 折叠", m: "$FM=FC$，$EN=ED$，直角折过去还是直角，$\\angle NEF=\\angle DEF$。", at: [[1, "$\\because$ 纸片沿 $EF$ 折叠，点 $C$，$D$ 的对应点是点 $M$，$N$"], [3, "$\\because$ 由折叠得 $\\angle BEF=\\angle DEF$"]] },
    { q: "EN 的延长线经过点 B", m: "点 $N$ 在线段 $BE$ 上，所以 $BE=BN+EN$，$\\angle BNG$ 也是直角。", at: [[2, "$\\because$ 点 $N$ 在线段 $BE$ 上，$\\angle ENM=90^\\circ$"], [4, "$\\therefore BE=BN+EN=2t+x$"]] },
    { q: "BG : GF = 2 : 3", m: "$BG$ 和 $GF$ 是 $\\triangle BNG$ 和 $\\triangle FMG$ 的斜边，它们的比就是相似比。", at: [[2, "$\\therefore\\dfrac{BN}{FM}=\\dfrac{BG}{FG}=\\dfrac{2}{3}$"]] },
    { goal: true, q: "AD 的长", m: "用同一个字母表示 $\\triangle ABE$ 的三边，再用勾股定理求出来。" }],
  idea: "由 $BG:GF=2:3$ 得到 $BN:FM=2:3$，再用 $BE=BF$ 找出 $BN$ 和 $EN$ 的关系，最后在直角三角形 $ABE$ 中用勾股定理。",
  steps: [
    { title: "写出折叠后相等的边和角", work: ["$\\because$ 四边形 $ABCD$ 是矩形", "$\\therefore\\angle A=\\angle C=\\angle D=90^\\circ$，$AD\\parallel BC$，$AD=BC$（矩形的四个角都是直角，对边平行且相等）", "$\\because$ 纸片沿 $EF$ 折叠，点 $C$，$D$ 的对应点是点 $M$，$N$", "$\\therefore EN=ED$，$FM=FC$，$\\angle M=\\angle C=90^\\circ$，$\\angle ENM=\\angle D=90^\\circ$（折叠前后对应边相等，对应角相等）"], why: "折叠题的条件都藏在相等的边和角里，先写出来后面才能用。" },
    { title: "证明 $\\triangle BNG$ 和 $\\triangle FMG$ 相似", work: ["$\\because$ 点 $N$ 在线段 $BE$ 上，$\\angle ENM=90^\\circ$", "$\\therefore\\angle BNG=180^\\circ-90^\\circ=90^\\circ$（平角是 $180^\\circ$）", "$\\therefore\\angle BNG=\\angle M$", "$\\because\\angle BGN=\\angle FGM$（对顶角相等）", "$\\therefore\\triangle BNG\\sim\\triangle FMG$（两角分别相等的两个三角形相似）", "$\\therefore\\dfrac{BN}{FM}=\\dfrac{BG}{FG}=\\dfrac{2}{3}$（相似三角形的对应边成比例）", "设 $BN=2t$（$t>0$），则 $FM=3t$，$FC=FM=3t$"], why: "已知的比 $BG:GF$ 在两个直角三角形的斜边上，就证明这两个三角形相似，把比传到 $BN$ 和 $FM$ 上。" },
    { title: "证明 $BE=BF$", work: ["$\\because AD\\parallel BC$", "$\\therefore\\angle BFE=\\angle DEF$（两直线平行，内错角相等）", "$\\because$ 由折叠得 $\\angle BEF=\\angle DEF$", "$\\therefore\\angle BEF=\\angle BFE$", "$\\therefore BE=BF$（等角对等边）"], why: "矩形里折叠，平行线和折叠各给出一对相等的角，合起来就得到等腰三角形。" },
    { title: "用 $t$ 表示 $AE$ 和 $BE$", work: ["设 $EN=x$，则 $ED=EN=x$", "$\\because$ 点 $E$ 是 $AD$ 的中点", "$\\therefore AE=ED=x$，$AD=2x$，$BC=AD=2x$", "$\\therefore BE=BN+EN=2t+x$", "$BF=BC-FC=2x-3t$（第 2 步已得 $FC=3t$）", "$\\because BE=BF$", "$\\therefore 2t+x=2x-3t$", "$\\therefore x=5t$（移项、合并）", "$\\therefore AE=5t$，$BE=2t+5t=7t$"], why: "有 $t$ 和 $x$ 两个字母，用 $BE=BF$ 这个等式把 $x$ 换成 $t$，就只剩一个字母。" },
    { title: "用勾股定理求 $t$，再求 $AD$", work: ["$\\because\\angle A=90^\\circ$", "$\\therefore AB^2+AE^2=BE^2$（勾股定理）", "$5^2+(5t)^2=(7t)^2$（代入 $AB=5$，$AE=5t$，$BE=7t$）", "$25+25t^2=49t^2$", "$24t^2=25$（移项、合并）", "$t^2=\\dfrac{25}{24}$（两边都除以 $24$）", "$t=\\dfrac{5}{\\sqrt{24}}=\\dfrac{5}{2\\sqrt{6}}$（$t>0$，只取正数；$\\sqrt{24}=2\\sqrt{6}$）", "$t=\\dfrac{5\\sqrt{6}}{12}$（分子、分母都乘 $\\sqrt{6}$）", "$\\therefore AD=2x=10t=10\\times\\dfrac{5\\sqrt{6}}{12}=\\dfrac{25\\sqrt{6}}{6}$"], why: "$\\triangle ABE$ 的三边都能用 $t$ 表示，又知道 $AB=5$，就能列出方程求 $t$。" }],
  crux: 3, end: [5, "$\\therefore AD=2x=10t=10\\times\\dfrac{5\\sqrt{6}}{12}=\\dfrac{25\\sqrt{6}}{6}$"],
  check: "换一条路算 $BF$：折叠后 $MN=CD=5$，由 $\\triangle BNG\\sim\\triangle FMG$ 得 $NG:MG=2:3$，所以 $NG=5\\times\\dfrac{2}{5}=2$。在直角三角形 $BNG$ 中，$BN^2=(2t)^2=4\\times\\dfrac{25}{24}=\\dfrac{25}{6}$，$BG^2=BN^2+NG^2=\\dfrac{25}{6}+4=\\dfrac{49}{6}$，所以 $BG=\\dfrac{7\\sqrt{6}}{6}$。由 $BG:GF=2:3$ 得 $BF=\\dfrac{5}{2}BG=\\dfrac{35\\sqrt{6}}{12}$。而 $BE=7t=\\dfrac{35\\sqrt{6}}{12}$，两个结果相等，正确。",
  pitfalls: ["把 $AE$ 当成 $BN$ 和 $EN$ 的和。$AE$ 只等于 $EN$，$BN+EN$ 是斜边 $BE$。", "求出 $t$ 以后直接当成 $AD$。$AD$ 是 $10t$，还要再乘 $10$。"],
  summary: "矩形折叠求边长：写出相等的边和角，找等腰三角形和相似三角形，用一个字母表示直角三角形的三边，再用勾股定理。" },

"16": { answer: "$b=2$", knowledge: [{ name: "设 $k$ 法", content: "几个比相等时，设它们都等于 $k$，每个字母就都能用 $k$ 表示。题目给出连等的比，又给出这些字母的一个等式时用。" }],
  keys: [
    { q: "a/3 = b/2 ≠ 0", m: "两个比相等，可以设它们都等于 $k$，把 $a$ 和 $b$ 都用 $k$ 表示。", at: [[1, "设 $\\dfrac{a}{3}=\\dfrac{b}{2}=k$（$k\\ne0$）"]] },
    { q: "2a + b = 8", m: "把 $a$ 和 $b$ 换成含 $k$ 的式子，就能求出 $k$。", at: [[2, "$2\\times3k+2k=8$"]] },
    { goal: true, q: "求 b 的值", m: "求出 $k$ 以后，还要再算 $b=2k$。" }],
  idea: "设 $k$，用 $k$ 表示 $a$ 和 $b$，代入等式求出 $k$，再求 $b$。",
  steps: [
    { title: "设 $k$，表示 $a$ 和 $b$", work: ["设 $\\dfrac{a}{3}=\\dfrac{b}{2}=k$（$k\\ne0$）", "$\\therefore a=3k$，$b=2k$（$\\dfrac{a}{3}=k$ 两边都乘 $3$，$\\dfrac{b}{2}=k$ 两边都乘 $2$）"], why: "$a$ 和 $b$ 两个字母都不知道，用同一个 $k$ 表示，未知数就只剩一个。" },
    { title: "代入求 $k$，再求 $b$", work: ["把 $a=3k$，$b=2k$ 代入 $2a+b=8$", "$2\\times3k+2k=8$", "$8k=8$（合并同类项）", "$k=1$（两边都除以 $8$）", "$\\therefore b=2k=2\\times1=2$"], why: "$2a+b=8$ 是还没有用过的条件，用来求 $k$。" }],
  crux: 1, end: [2, "$\\therefore b=2k=2\\times1=2$"],
  check: "$k=1$ 时 $a=3$，$b=2$，$\\dfrac{3}{3}=\\dfrac{2}{2}=1$，$2\\times3+2=8$，两个条件都符合。",
  pitfalls: ["求出 $k=1$ 就当成答案。题目问的是 $b$，还要算 $2k$。"],
  summary: "遇到相等的比，设比值为 $k$，把所有字母都换成含 $k$ 的式子，再代入另一个等式。" },

"17": { answer: "（1）$\\triangle ABC\\sim\\triangle AED$；（2）$AB=18$", knowledge: [
    { name: "两角分别相等的两个三角形相似", content: "一个三角形的两个角分别等于另一个三角形的两个角，这两个三角形相似。已知一对角相等，图中又有公共角时，先想到这个定理。" },
    { name: "相似三角形的对应边成比例", content: "两个三角形相似时，对应边的比相等。按对应顶点的顺序写比例式，再代入数求边长。" }],
  keys: [
    { q: "∠AED = ∠B", m: "已经有一对角相等，再找一对角就能证明相似。", at: [[1, "$\\because\\angle B=\\angle AED$（已知）"]] },
    { q: "$\\angle A$ 同时在 $\\triangle ABC$ 和 $\\triangle AED$ 里", src: "题图", m: "$\\angle A$ 是公共角，这就是第二对相等的角。", at: [[1, "$\\angle A=\\angle A$（公共角）"]] },
    { q: "AD = 4，AE = 6，AC = 12", m: "这三条边都在比例式里，代入就能求 $AB$。", at: [[2, "$\\dfrac{AB}{6}=\\dfrac{12}{4}$"]] },
    { goal: true, q: "证明：△ABC ∽ △AED", m: "找到两对相等的角。" },
    { goal: true, q: "求 AB 的长", m: "用第（1）问的相似写比例式。" }],
  idea: "第（1）问用已知的一对角加上公共角。第（2）问按第（1）问的字母顺序写比例式。",
  steps: [
    { title: "（1）找两对相等的角", work: ["$\\because\\angle B=\\angle AED$（已知）", "$\\angle A=\\angle A$（公共角）", "$\\therefore\\triangle ABC\\sim\\triangle AED$（两角分别相等的两个三角形相似）"], why: "两个三角形有同一个顶点 $A$，就看有没有公共角。" },
    { title: "（2）写比例式求 $AB$", work: ["$\\because\\triangle ABC\\sim\\triangle AED$", "$\\therefore\\dfrac{AB}{AE}=\\dfrac{AC}{AD}$（相似三角形的对应边成比例）", "$\\dfrac{AB}{6}=\\dfrac{12}{4}$（代入 $AE=6$，$AC=12$，$AD=4$）", "$\\dfrac{AB}{6}=3$", "$AB=18$（两边都乘 $6$）"], why: "点 $B$ 对应点 $E$，点 $C$ 对应点 $D$，所以 $AB$ 对应 $AE$，$AC$ 对应 $AD$。" }],
  crux: 1, end: [2, "$AB=18$"],
  pitfalls: ["只看位置，把 $AB$ 和 $AD$ 当成对应边，列成 $\\dfrac{AB}{4}=\\dfrac{12}{6}$，会错算成 $AB=8$。"],
  summary: "有公共角的两个三角形，再找一对相等的角就能证明相似；写比例式要按对应顶点的顺序。" },

"18": { answer: "（1）③；（2）$y$ 轴（直线 $x=0$），$(0,1)$", knowledge: [{ name: "二次函数 $y=ax^2+k$ 的图象", content: "抛物线 $y=ax^2+k$ 的对称轴是 $y$ 轴，顶点是 $(0,k)$。$a>0$ 时开口向上。式子里没有一次项时用。" }],
  keys: [
    { q: "y = 3x² + 1", m: "式子里没有一次项，顶点在 $y$ 轴上，末尾的 $+1$ 是顶点的纵坐标。", at: [[1, "$y=3x^2+1$"]] },
    { q: "四幅图的顶点分别是 $(1,0)$，$(-1,0)$，$(0,1)$，$(0,-1)$", src: "题图", m: "四幅图开口都向上，形状一样，只要比较顶点。", at: [[2, "图③的顶点是 $(0,1)$"]] },
    { goal: true, q: "对应的图象是图", m: "找顶点是 $(0,1)$ 的那幅图。" },
    { goal: true, q: "图象的对称轴是", m: "对称轴是一条直线，不能只写一个数。" }],
  idea: "先做第（2）问，由表达式写出对称轴和顶点；再做第（1）问，在四幅图里找顶点相同的那一幅。",
  steps: [
    { title: "先做第（2）问：写出对称轴和顶点", work: ["$y=3x^2+1$ 可以写成 $y=3(x-0)^2+1$", "$\\therefore$ 对称轴是直线 $x=0$，也就是 $y$ 轴", "顶点坐标是 $(0,1)$"], why: "写成 $y=a(x-h)^2+k$ 的样子，$h=0$，$k=1$，就能直接读出来。" },
    { title: "再做第（1）问：在四幅图里找顶点 $(0,1)$", work: ["图①的顶点是 $(1,0)$，图②的顶点是 $(-1,0)$", "图③的顶点是 $(0,1)$，图④的顶点是 $(0,-1)$", "$\\therefore$ 函数 $y=3x^2+1$ 的图象是图③"], why: "四幅图只有顶点的位置不同，比较顶点最快。" }],
  crux: 1, end: [2, "图③"],
  check: "再取一个点：$x=1$ 时，$y=3\\times1^2+1=4$，图③正好经过点 $(1,4)$。",
  pitfalls: ["把 $+1$ 看成左右平移，会错选图①或图②。$+1$ 在平方的外面，表示向上平移 $1$ 个单位长度。", "对称轴只写“$0$”不完整，要写成“$y$ 轴”或“直线 $x=0$”。"],
  summary: "认二次函数的图象：先看开口方向，再看顶点坐标。" },

"19": { answer: "（1）$\\triangle A_1B_1C_1$ 如图解所示，$A_1(2,0)$，$B_1(4,2)$，$C_1(0,6)$；（2）$(-2a,-2b)$；（3）$8$", knowledge: [
    { name: "以原点为位似中心的坐标变化", content: "以原点为位似中心，相似比为 $k$。两个图形在原点的两侧时，对应点的横、纵坐标都乘 $-k$；在原点的同一侧时，都乘 $k$。画位似图形、写对应点的坐标时用。" },
    { name: "用长方形求三角形的面积", content: "三角形的边不在网格线上时，用一个长方形把三角形围起来，长方形的面积减去周围几个直角三角形的面积，就是三角形的面积。" }],
  keys: [
    { q: "A(-1, 0)，B(-2, -1)，C(0, -3)", m: "由这三个点的坐标算出三个对应点的坐标。", at: [[1, "$A(-1,0)$"], [1, "$B(-2,-1)$"], [1, "$C(0,-3)$"]] },
    { q: "相似比为 2", m: "放大为原来的 $2$ 倍。", at: [[1, "横坐标和纵坐标都乘 $-2$"]] },
    { q: "在位似中心的异侧", m: "新图形在原点的另一侧，横、纵坐标的符号都要变，乘的是 $-2$。", at: [[1, "横坐标和纵坐标都乘 $-2$"]] },
    { q: "点 M 的坐标为 (a, b)", m: "点 $M$ 和三角形的顶点变化规律一样。", at: [[2, "点 $M(a,b)$ 的横坐标和纵坐标都乘 $-2$"]] },
    { goal: true, q: "计算 △A₁B₁C₁ 的面积", m: "三条边都是斜的，用长方形减去周围的直角三角形。" }],
  idea: "先把三个顶点的坐标都乘 $-2$，描点连线。面积用长方形减去三个直角三角形来求。",
  steps: [
    { title: "（1）求对应点，画图", work: ["$\\because$ 相似比为 $2$，两个三角形在原点 $O$ 的异侧", "$\\therefore$ 横坐标和纵坐标都乘 $-2$", "由 $A(-1,0)$ 得 $A_1(2,0)$", "由 $B(-2,-1)$ 得 $B_1(4,2)$", "由 $C(0,-3)$ 得 $C_1(0,6)$", "在坐标系中描出点 $A_1$，$B_1$，$C_1$，顺次连接三个点，$\\triangle A_1B_1C_1$（图中红色三角形）就是所求"], why: "异侧说明新的点和原来的点在原点的两边，所以符号相反。" },
    { title: "（2）写出 $M_1$ 的坐标", work: ["点 $M(a,b)$ 的横坐标和纵坐标都乘 $-2$", "$\\therefore$ 点 $M_1$ 的坐标为 $(-2a,-2b)$"], why: "图形上每一个点都按同样的规律变化。" },
    { title: "（3）用长方形求面积", work: ["取点 $P(4,0)$ 和点 $Q(4,6)$，长方形 $OPQC_1$（图中绿色虚线和坐标轴围成）正好围住 $\\triangle A_1B_1C_1$", "$S_{\\text{长方形}OPQC_1}=4\\times6=24$（$OP=4$，$PQ=6$）", "$S_{\\triangle OA_1C_1}=\\dfrac{1}{2}\\times2\\times6=6$（$OA_1=2$，$OC_1=6$）", "$S_{\\triangle A_1PB_1}=\\dfrac{1}{2}\\times2\\times2=2$（$A_1P=4-2=2$，$PB_1=2$）", "$S_{\\triangle B_1QC_1}=\\dfrac{1}{2}\\times4\\times4=8$（$B_1Q=6-2=4$，$QC_1=4$）", "$\\therefore S_{\\triangle A_1B_1C_1}=24-6-2-8=8$"], why: "$\\triangle A_1B_1C_1$ 的三条边都是斜的，不好直接找底和高，周围的三个三角形都是直角三角形，面积容易算。" }],
  crux: 1, end: [3, "$\\therefore S_{\\triangle A_1B_1C_1}=24-6-2-8=8$"],
  figures: [{ svg: "<svg viewBox=\"0 0 408 443\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"36.5\" y1=\"429.0\" x2=\"36.5\" y2=\"33.1\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"73.5\" y1=\"429.0\" x2=\"73.5\" y2=\"33.1\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"110.5\" y1=\"429.0\" x2=\"110.5\" y2=\"33.1\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"147.5\" y1=\"429.0\" x2=\"147.5\" y2=\"33.1\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"184.5\" y1=\"429.0\" x2=\"184.5\" y2=\"33.1\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"221.5\" y1=\"429.0\" x2=\"221.5\" y2=\"33.1\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"258.5\" y1=\"429.0\" x2=\"258.5\" y2=\"33.1\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"295.5\" y1=\"429.0\" x2=\"295.5\" y2=\"33.1\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"332.5\" y1=\"429.0\" x2=\"332.5\" y2=\"33.1\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"369.5\" y1=\"429.0\" x2=\"369.5\" y2=\"33.1\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"18.0\" y1=\"429.0\" x2=\"376.9\" y2=\"429.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"18.0\" y1=\"392.0\" x2=\"376.9\" y2=\"392.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"18.0\" y1=\"355.0\" x2=\"376.9\" y2=\"355.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"18.0\" y1=\"318.0\" x2=\"376.9\" y2=\"318.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"18.0\" y1=\"281.0\" x2=\"376.9\" y2=\"281.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"18.0\" y1=\"244.0\" x2=\"376.9\" y2=\"244.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"18.0\" y1=\"207.0\" x2=\"376.9\" y2=\"207.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"18.0\" y1=\"170.0\" x2=\"376.9\" y2=\"170.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"18.0\" y1=\"133.0\" x2=\"376.9\" y2=\"133.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"18.0\" y1=\"96.0\" x2=\"376.9\" y2=\"96.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"18.0\" y1=\"59.0\" x2=\"376.9\" y2=\"59.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"18.0\" y1=\"281.0\" x2=\"384.3\" y2=\"281.0\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"147.5\" y1=\"429.0\" x2=\"147.5\" y2=\"22.0\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M392.3 281.0 l-9 -4 v8 z\" fill=\"#1f2937\"/><text x=\"390.3\" y=\"301.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">x</text><path d=\"M147.5 14.0 l-4 9 h8 z\" fill=\"#1f2937\"/><text x=\"160.5\" y=\"27.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">y</text><text x=\"135.5\" y=\"300.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">O</text><polygon points=\"110.5,281.0 73.5,318.0 147.5,392.0\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linejoin=\"round\"/><polygon points=\"221.5,281.0 295.5,207.0 147.5,59.0\" stroke=\"#e11d48\" stroke-width=\"2\" fill=\"#e11d48\" fill-opacity=\"0.13\" stroke-linejoin=\"round\"/><line x1=\"73.5\" y1=\"318.0\" x2=\"295.5\" y2=\"207.0\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"295.5\" y1=\"281.0\" x2=\"295.5\" y2=\"59.0\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"295.5\" y1=\"59.0\" x2=\"147.5\" y2=\"59.0\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><text x=\"106.5\" y=\"273.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"60.5\" y=\"328.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><text x=\"161.5\" y=\"402.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><text x=\"221.5\" y=\"301.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\" text-anchor=\"middle\">A<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"221.5\" cy=\"281.0\" r=\"3\" fill=\"#e11d48\"/><text x=\"311.5\" y=\"208.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\" text-anchor=\"middle\">B<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"295.5\" cy=\"207.0\" r=\"3\" fill=\"#e11d48\"/><text x=\"131.5\" y=\"62.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\" text-anchor=\"middle\">C<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"147.5\" cy=\"59.0\" r=\"3\" fill=\"#e11d48\"/><text x=\"303.5\" y=\"301.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\" text-anchor=\"middle\">P</text><text x=\"309.5\" y=\"58.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\" text-anchor=\"middle\">Q</text></svg>", caption: "$\\triangle A_1B_1C_1$ 和围住它的长方形 $OPQC_1$", legend: [
    { color: "#e11d48", style: "solid", label: "放大后的 $\\triangle A_1B_1C_1$，第（1）问的答案" }, { color: "#2563eb", style: "dash", label: "对应点 $B$ 和 $B_1$ 的连线，经过原点 $O$" }, { color: "#16a34a", style: "dash", label: "长方形 $OPQC_1$ 的边 $PQ$ 和 $QC_1$，第（3）问求面积用" }] }],
  check: "用相似验一遍：用长 $3$、宽 $2$ 的长方形围住 $\\triangle ABC$，减去周围三个直角三角形，$S_{\\triangle ABC}=3\\times2-\\dfrac{1}{2}\\times1\\times1-\\dfrac{1}{2}\\times2\\times2-\\dfrac{1}{2}\\times1\\times3=2$。相似比是 $2$，$\\triangle A_1B_1C_1$ 的面积是 $\\triangle ABC$ 的 $2^2=4$ 倍，$2\\times4=8$，正确。",
  pitfalls: ["没有看到“异侧”，把坐标乘 $2$，会把三角形画在原点的同一侧，第（1）（2）问都错。", "算出 $\\triangle ABC$ 的面积 $2$ 后只乘 $2$，会错得 $4$。面积的比是相似比的平方。"],
  summary: "以原点为位似中心画图：同侧乘 $k$，异侧乘 $-k$，先算坐标再描点连线。" },

"20": { answer: "（1）$\\dfrac{1}{4}$；（2）$\\dfrac{1}{4}$", knowledge: [{ name: "用列表法求概率", content: "一次试验分两步，每种结果的可能性相同时，用表格列出所有结果。概率等于符合要求的结果数除以所有结果数。" }],
  keys: [
    { q: "四张卡片", m: "抽一张有 $4$ 种结果。", at: [[1, "共有 $4$ 种等可能的结果"]] },
    { q: "除正面外完全相同", m: "每张卡片被抽到的可能性一样，才能用结果数相除求概率。", at: [[1, "共有 $4$ 种等可能的结果"], [2, "共有 $16$ 种等可能的结果"]] },
    { q: "放回洗匀后", m: "第一次抽到的卡片放回去了，第二次还是从 $4$ 张里抽，可以抽到同一张。", at: [[2, "第一次有 $4$ 种结果，放回后第二次还有 $4$ 种结果"]] },
    { goal: true, q: "恰好是同一景区的概率", m: "在表格里数两次字母相同的结果。" }],
  idea: "第（1）问直接用 $1$ 除以 $4$。第（2）问列表，数出所有结果和两次相同的结果。",
  steps: [
    { title: "（1）抽一张的概率", work: ["共有 $4$ 种等可能的结果，抽到“趵突泉”的有 $1$ 种", "$\\therefore P=\\dfrac{1}{4}$"], why: "四张卡片只有一张是“趵突泉”。" },
    { title: "（2）列表求概率", work: ["用 $A$，$B$，$C$，$D$ 分别表示“趵突泉”“大明湖”“千佛山”“灵岩寺”", "第一次有 $4$ 种结果，放回后第二次还有 $4$ 种结果，列表如图解", "由表格可知，共有 $16$ 种等可能的结果", "两次是同一景区的有 $(A,A)$，$(B,B)$，$(C,C)$，$(D,D)$，共 $4$ 种", "$\\therefore P=\\dfrac{4}{16}=\\dfrac{1}{4}$"], why: "抽两次、结果比较多，用表格能不重复、不遗漏地列出来。" }],
  crux: 2, end: [2, "$\\therefore P=\\dfrac{4}{16}=\\dfrac{1}{4}$"],
  figures: [{ svg: "<svg viewBox=\"0 0 424 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"108\" y=\"56\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><rect x=\"184\" y=\"94\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><rect x=\"260\" y=\"132\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><rect x=\"336\" y=\"170\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><line x1=\"12\" y1=\"12\" x2=\"12\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"108\" y1=\"12\" x2=\"108\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"184\" y1=\"12\" x2=\"184\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"260\" y1=\"12\" x2=\"260\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"336\" y1=\"12\" x2=\"336\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"412\" y1=\"12\" x2=\"412\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"412\" y2=\"12\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"56\" x2=\"412\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"94\" x2=\"412\" y2=\"94\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"132\" x2=\"412\" y2=\"132\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"170\" x2=\"412\" y2=\"170\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"208\" x2=\"412\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"108\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"103\" y=\"28\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">第二次</text><text x=\"17\" y=\"50\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">第一次</text><text x=\"146.0\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"60.0\" y=\"81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"146.0\" y=\"81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">(A, A)</text><text x=\"222.0\" y=\"81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(A, B)</text><text x=\"298.0\" y=\"81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(A, C)</text><text x=\"374.0\" y=\"81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(A, D)</text><text x=\"222.0\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"60.0\" y=\"119\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"146.0\" y=\"119\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(B, A)</text><text x=\"222.0\" y=\"119\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">(B, B)</text><text x=\"298.0\" y=\"119\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(B, C)</text><text x=\"374.0\" y=\"119\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(B, D)</text><text x=\"298.0\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"60.0\" y=\"157\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"146.0\" y=\"157\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(C, A)</text><text x=\"222.0\" y=\"157\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(C, B)</text><text x=\"298.0\" y=\"157\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">(C, C)</text><text x=\"374.0\" y=\"157\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(C, D)</text><text x=\"374.0\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"60.0\" y=\"195\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"146.0\" y=\"195\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(D, A)</text><text x=\"222.0\" y=\"195\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(D, B)</text><text x=\"298.0\" y=\"195\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(D, C)</text><text x=\"374.0\" y=\"195\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">(D, D)</text></svg>", caption: "第（2）问的列表：$A$ 趵突泉，$B$ 大明湖，$C$ 千佛山，$D$ 灵岩寺", legend: [{ color: "#e11d48", style: "fill", label: "两次抽到同一景区的 $4$ 种结果" }] }],
  pitfalls: ["没有看到“放回”，把表格里 $(A,A)$ 这样的结果划掉，会得到概率 $0$ 的错误结果。"],
  summary: "求两步试验的概率：先看放回还是不放回，再列表或画树状图，用符合的结果数除以总结果数。" },

"21": { answer: "（1）$y=-x^2-2x+3$；（2）$6$", knowledge: [
    { name: "由点的坐标求函数表达式", content: "点在抛物线上，把点的坐标代入表达式，等式成立。式子里只有一个未知系数时，代入一个点就能求出来。" },
    { name: "抛物线与坐标轴的交点", content: "求与 $x$ 轴的交点，令 $y=0$，解方程。求与 $y$ 轴的交点，令 $x=0$，算出 $y$。" }],
  keys: [
    { q: "经过点 (2, -5)", m: "把 $x=2$，$y=-5$ 代入，就能求出 $a$。", at: [[1, "$\\therefore a\\times2^2-2\\times2-3a=-5$"]] },
    { q: "与 x 轴交于点 A，B", m: "点 $A$ 和点 $B$ 的纵坐标都是 $0$，令 $y=0$ 就能求出横坐标。", at: [[2, "令 $y=0$，得 $-x^2-2x+3=0$"]] },
    { q: "与 y 轴正半轴交于点 C", m: "点 $C$ 的横坐标是 $0$，令 $x=0$ 就能求出纵坐标。", at: [[2, "令 $x=0$，得 $y=3$"]] },
    { goal: true, q: "求抛物线的解析式", m: "求出 $a$ 的值，再写回式子里。" },
    { goal: true, q: "求 △ABC 的面积", m: "用 $AB$ 作底，$OC$ 作高。" }],
  idea: "代入点 $(2,-5)$ 求出 $a$，再求三个交点的坐标。$AB$ 在 $x$ 轴上，用 $AB$ 作底最方便。",
  steps: [
    { title: "（1）代入求 $a$", work: ["$\\because$ 抛物线 $y=ax^2-2x-3a$ 经过点 $(2,-5)$", "$\\therefore a\\times2^2-2\\times2-3a=-5$", "$4a-4-3a=-5$", "$a-4=-5$（合并同类项）", "$a=-1$（移项）", "$\\therefore$ 抛物线的解析式为 $y=-x^2-2x+3$（$-3a=-3\\times(-1)=3$）"], why: "表达式里只有 $a$ 不知道，一个点就够了。" },
    { title: "（2）求点 $A$，$B$，$C$ 的坐标", work: ["令 $y=0$，得 $-x^2-2x+3=0$", "$x^2+2x-3=0$（两边都乘 $-1$）", "$(x+3)(x-1)=0$（因式分解）", "$x_1=-3$，$x_2=1$", "$\\because$ 题图中点 $A$ 在点 $B$ 的左边", "$\\therefore A(-3,0)$，$B(1,0)$", "令 $x=0$，得 $y=3$", "$\\therefore C(0,3)$"], why: "求三角形的面积要知道底和高，底和高由三个顶点的坐标算出来。" },
    { title: "（2）求面积", work: ["$AB=1-(-3)=4$", "$OC=3$（点 $C$ 的纵坐标是 $3$）", "$\\because OC\\perp AB$", "$\\therefore S_{\\triangle ABC}=\\dfrac{1}{2}\\times AB\\times OC=\\dfrac{1}{2}\\times4\\times3=6$"], why: "$AB$ 在 $x$ 轴上，$OC$ 在 $y$ 轴上，两条坐标轴互相垂直，$OC$ 就是 $AB$ 边上的高。" }],
  crux: 2, end: [3, "$\\therefore S_{\\triangle ABC}=\\dfrac{1}{2}\\times AB\\times OC=\\dfrac{1}{2}\\times4\\times3=6$"],
  figures: [{ svg: "<svg viewBox=\"0 0 365 375\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"79.6,255.2 271.6,255.2 223.6,111.2\" stroke=\"none\" stroke-width=\"1.6\" fill=\"#16a34a\" fill-opacity=\"0.15\" stroke-linejoin=\"round\"/><line x1=\"22.0\" y1=\"255.2\" x2=\"338.8\" y2=\"255.2\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"223.6\" y1=\"360.8\" x2=\"223.6\" y2=\"20.0\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M346.8 255.2 l-9 -4 v8 z\" fill=\"#1f2937\"/><text x=\"344.8\" y=\"275.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">x</text><path d=\"M223.6 12.0 l-4 9 h8 z\" fill=\"#1f2937\"/><text x=\"236.6\" y=\"25.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">y</text><text x=\"211.6\" y=\"274.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">O</text><polyline points=\"58.0,351.3 61.4,335.1 64.7,319.3 68.1,304.0 71.4,289.2 74.8,274.9 78.2,261.0 81.5,247.6 84.9,234.7 88.2,222.2 91.6,210.2 95.0,198.7 98.3,187.6 101.7,177.0 105.0,166.9 108.4,157.3 111.8,148.1 115.1,139.4 118.5,131.2 121.8,123.4 125.2,116.1 128.6,109.3 131.9,102.9 135.3,97.1 138.6,91.7 142.0,86.7 145.4,82.3 148.7,78.3 152.1,74.7 155.4,71.7 158.8,69.1 162.2,67.0 165.5,65.3 168.9,64.1 172.2,63.4 175.6,63.2 179.0,63.4 182.3,64.1 185.7,65.3 189.0,67.0 192.4,69.1 195.8,71.7 199.1,74.7 202.5,78.3 205.8,82.3 209.2,86.7 212.6,91.7 215.9,97.1 219.3,102.9 222.6,109.3 226.0,116.1 229.4,123.4 232.7,131.2 236.1,139.4 239.4,148.1 242.8,157.3 246.2,166.9 249.5,177.0 252.9,187.6 256.2,198.7 259.6,210.2 263.0,222.2 266.3,234.7 269.7,247.6 273.0,261.0 276.4,274.9 279.8,289.2 283.1,304.0 286.5,319.3 289.8,335.1 293.2,351.3\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"79.6\" y1=\"255.2\" x2=\"223.6\" y2=\"111.2\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"271.6\" y1=\"255.2\" x2=\"223.6\" y2=\"111.2\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"79.6\" y1=\"255.2\" x2=\"271.6\" y2=\"255.2\" stroke=\"#e11d48\" stroke-width=\"3\"/><line x1=\"223.6\" y1=\"255.2\" x2=\"223.6\" y2=\"111.2\" stroke=\"#2563eb\" stroke-width=\"3\"/><text x=\"67.6\" y=\"274.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"285.6\" y=\"274.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><text x=\"237.6\" y=\"110.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><text x=\"97.6\" y=\"274.2\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#e11d48\" text-anchor=\"middle\">−3</text><text x=\"263.6\" y=\"274.2\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#e11d48\" text-anchor=\"middle\">1</text><text x=\"233.6\" y=\"183.4\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#2563eb\" text-anchor=\"middle\">3</text></svg>", caption: "$\\triangle ABC$ 的底 $AB$ 在 $x$ 轴上，高 $OC$ 在 $y$ 轴上", legend: [
    { color: "#e11d48", style: "solid", label: "底 $AB$，长 $4$" }, { color: "#2563eb", style: "solid", label: "高 $OC$，长 $3$" }, { color: "#16a34a", style: "fill", label: "要求面积的 $\\triangle ABC$" }] }],
  pitfalls: ["求 $AB$ 时漏掉 $-3$ 的负号，算成 $3-1=2$，面积会错得 $3$。$AB$ 等于 $1$ 减 $-3$。", "求出 $a=-1$ 后忘记算 $-3a$，把常数项写成 $-3$，点 $C$ 就错了。"],
  summary: "坐标系中求三角形的面积：先求顶点坐标，再用坐标轴上的边作底。" },

"22": { answer: "（1）旗杆 $ED$ 的高度为 $10$ m；（2）旗杆 $AB$ 的高度为 $10.1$ m", knowledge: [
    { name: "两角分别相等的两个三角形相似", content: "一个三角形的两个角分别等于另一个三角形的两个角，这两个三角形相似。测高问题里，直角是一对相等的角，再找一对角就够了。" },
    { name: "相似三角形的对应边成比例", content: "两个三角形相似时，对应边的比相等。三条边已知，就能求出第四条边。" }],
  keys: [
    { q: "从镜子中看到旗杆顶端 E", m: "光照到镜子上，反射角等于入射角，所以两条光线与地面的夹角也相等，即 $\\angle ACB=\\angle ECD$。", at: [[1, "$\\because\\angle ACB=\\angle ECD$（反射角等于入射角，等角的余角相等）"]] },
    { q: "AB ⊥ BC，旗杆 ED ⊥ BC", m: "得到两个直角，$\\angle ABC=\\angle EDC=90^\\circ$。", at: [[1, "$\\because AB\\perp BC$，$ED\\perp BC$"]] },
    { q: "BC = 0.8m，CD = 5m", m: "$BC$ 和 $CD$ 是一组对应边。", at: [[2, "$\\dfrac{1.6}{ED}=\\dfrac{0.8}{5}$"]] },
    { q: "DE 与地面 BC 保持平行", m: "$DG$ 是水平的，和竖直的旗杆 $AB$ 垂直，得到 $\\angle DGA=90^\\circ$。", at: [[3, "$\\because DE\\parallel BC$，点 $E$ 在 $DG$ 上"]] },
    { q: "DE = 0.8m，EF = 0.4m", m: "这是硬纸板的两条直角边，和 $DG$，$AG$ 对应。", at: [[4, "$\\dfrac{0.4}{AG}=\\dfrac{0.8}{16.8}$"]] },
    { q: "点 D 到地面的距离 DC = 1.7m", m: "$BG=DC=1.7$，求出 $AG$ 后还要加上 $BG$。", at: [[5, "$\\therefore BG=DC=1.7$"]] },
    { goal: true, q: "求旗杆 ED 的高度", m: "求 $ED$ 的长。" },
    { goal: true, q: "求旗杆 AB 的高度", m: "$AB$ 分成 $AG$ 和 $BG$ 两段，分别求出来再相加。" }],
  idea: "两问都是先证相似，再列比例式。第（2）问求出的是 $AG$，还要加上点 $D$ 离地面的高度。",
  steps: [
    { title: "（1）证明 $\\triangle ABC$ 和 $\\triangle EDC$ 相似", work: ["$\\because AB\\perp BC$，$ED\\perp BC$", "$\\therefore\\angle ABC=\\angle EDC=90^\\circ$（垂直的定义）", "$\\because\\angle ACB=\\angle ECD$（反射角等于入射角，等角的余角相等）", "$\\therefore\\triangle ABC\\sim\\triangle EDC$（两角分别相等的两个三角形相似）"], why: "看到镜子就想到反射，反射能给出一对相等的角。" },
    { title: "（1）求 $ED$", work: ["$\\because\\triangle ABC\\sim\\triangle EDC$", "$\\therefore\\dfrac{AB}{ED}=\\dfrac{BC}{DC}$（相似三角形的对应边成比例）", "$\\dfrac{1.6}{ED}=\\dfrac{0.8}{5}$（代入 $AB=1.6$，$BC=0.8$，$CD=5$）", "$0.8ED=8$（交叉相乘）", "$ED=10$（m）"], why: "$AB$ 和 $ED$ 都是直角的竖直边，$BC$ 和 $DC$ 都在地面上，分别对应。" },
    { title: "（2）证明 $\\triangle DEF$ 和 $\\triangle DGA$ 相似", work: ["$\\because DE\\parallel BC$，点 $E$ 在 $DG$ 上", "$\\therefore DG\\parallel BC$", "$\\because AB\\perp BC$（旗杆与地面垂直）", "$\\therefore\\angle DGA=\\angle ABC=90^\\circ$（两直线平行，同位角相等）", "$\\because\\triangle DEF$ 的直角边是 $DE$ 和 $EF$", "$\\therefore\\angle DEF=90^\\circ$", "$\\therefore\\angle DEF=\\angle DGA$", "$\\because$ 点 $E$ 在 $DG$ 上，点 $F$ 在 $DA$ 上", "$\\therefore\\angle EDF=\\angle GDA$（公共角）", "$\\therefore\\triangle DEF\\sim\\triangle DGA$（两角分别相等的两个三角形相似）"], why: "小三角形 $DEF$ 在大三角形 $DGA$ 的里面，两个三角形共用 $\\angle D$。" },
    { title: "（2）求 $AG$", work: ["$\\because\\triangle DEF\\sim\\triangle DGA$", "$\\therefore\\dfrac{EF}{AG}=\\dfrac{DE}{DG}$（相似三角形的对应边成比例）", "$\\dfrac{0.4}{AG}=\\dfrac{0.8}{16.8}$（代入 $EF=0.4$，$DE=0.8$，$DG=16.8$）", "$0.8AG=6.72$（交叉相乘）", "$AG=8.4$（m）"], why: "$DE$ 和 $DG$ 都是水平的边，$EF$ 和 $AG$ 都是竖直的边，分别对应。" },
    { title: "（2）加上 $BG$", work: ["$\\because AB\\perp BC$，$DC\\perp BC$（$DC$ 是点 $D$ 到地面的距离）", "$\\therefore\\angle GBC=\\angle BCD=90^\\circ$（垂直的定义）", "$\\because\\angle DGA=90^\\circ$（第 3 步已证）", "$\\therefore\\angle DGB=180^\\circ-90^\\circ=90^\\circ$（平角是 $180^\\circ$）", "$\\therefore$ 四边形 $BCDG$ 是矩形（有三个角是直角的四边形是矩形）", "$\\therefore BG=DC=1.7$（矩形的对边相等）", "$\\therefore AB=AG+BG=8.4+1.7=10.1$（m）"], why: "$AG$ 是从点 $D$ 的高度往上量的，下面还有 $BG$ 这一段。" }],
  crux: 3, end: [5, "$\\therefore AB=AG+BG=8.4+1.7=10.1$"],
  pitfalls: ["第（2）问求出 $AG=8.4$ 就当成旗杆的高度，漏加 $BG=1.7$。", "第（2）问把 $DE$ 和 $AG$ 当成对应边，比例式写反，会错算成 $AG=33.6$。"],
  summary: "用相似测高：找直角，再找一对相等的角证相似，列比例式；最后检查测量点离地面有没有高度要加。" },

"23": { answer: "（1）$x-20$，$w=-x^2+110x-1800$；（2）$50$ 元；（3）销售单价定为 $55$ 元时，每天获得的利润最大，最大利润是 $1225$ 元", knowledge: [
    { name: "利润问题的数量关系", content: "单件利润等于销售单价减成本价，总利润等于单件利润乘销售量。销售单价设为 $x$ 时，用这两个关系列函数表达式。" },
    { name: "用配方法求最大值", content: "把 $y=ax^2+bx+c$ 配方成 $y=a(x-h)^2+k$。$a<0$ 时，$x=h$ 时 $y$ 有最大值 $k$。求最大利润、最大面积时用。" }],
  keys: [
    { q: "成本价为每件 20 元", m: "卖一件赚的钱是销售单价减 $20$。", at: [[1, "单件利润为 $(x-20)$ 元"]] },
    { q: "y = -x + 90", m: "$y$ 是卖出的件数，和单件利润相乘就是总利润。", at: [[1, "$w=(x-20)(-x+90)$"]] },
    { q: "每天获利 1200 元", m: "$w=1200$，代入函数表达式就得到方程。", at: [[2, "令 $w=1200$，得 $-x^2+110x-1800=1200$"]] },
    { q: "又确保顾客得到实惠", m: "两个价格都能获利 $1200$ 元时，选便宜的那个。", at: [[2, "$\\because$ 要让顾客得到实惠"]] },
    { goal: true, q: "w 与 x 之间的函数关系式", m: "乘开、合并同类项，写成最简结果。" },
    { goal: true, q: "每天获得的利润最大", m: "求 $w$ 的最大值和这时的 $x$。" }],
  idea: "先列出 $w$ 的函数表达式。第（2）问令 $w=1200$ 解方程，第（3）问配方求最大值。",
  steps: [
    { title: "（1）列函数关系式", work: ["单件利润为 $(x-20)$ 元", "$w=(x-20)(-x+90)$（利润等于单件利润乘销售量）", "$=-x^2+90x+20x-1800$", "$=-x^2+110x-1800$（合并同类项）"], why: "题目括号里给了利润的算法，照着代入就行。" },
    { title: "（2）令 $w=1200$，解方程", work: ["令 $w=1200$，得 $-x^2+110x-1800=1200$", "$-x^2+110x-3000=0$（移项、合并）", "$x^2-110x+3000=0$（两边都乘 $-1$）", "$(x-50)(x-60)=0$（因式分解）", "$x_1=50$，$x_2=60$", "$\\because$ 要让顾客得到实惠", "$\\therefore$ 取较低的价格 $x=50$，销售单价应定为 $50$ 元"], why: "获利 $1200$ 元就是 $w$ 的值是 $1200$，求这时的 $x$。" },
    { title: "（3）配方求最大利润", work: ["$w=-x^2+110x-1800$", "$=-(x^2-110x)-1800$（前两项提出负号）", "$=-(x^2-110x+3025)+3025-1800$（$110$ 的一半是 $55$，$55^2=3025$）", "$=-(x-55)^2+1225$", "$\\because-1<0$，抛物线开口向下", "$\\therefore$ 当 $x=55$ 时，$w$ 有最大值 $1225$", "销售单价定为 $55$ 元时，每天的利润最大，最大利润是 $1225$ 元"], why: "$w$ 是 $x$ 的二次函数，求最大值就找抛物线的顶点。" }],
  crux: 1, end: [3, "$\\therefore$ 当 $x=55$ 时，$w$ 有最大值 $1225$"],
  check: "直接用利润的意思验：单价 $50$ 元时，每件赚 $30$ 元，卖 $40$ 件，$30\\times40=1200$。单价 $55$ 元时，每件赚 $35$ 元，卖 $35$ 件，$35\\times35=1225$。都正确。",
  pitfalls: ["第（2）问把 $50$ 和 $60$ 都写成答案，漏看“确保顾客得到实惠”。", "第（3）问配方时，括号前面有负号，括号里加 $3025$ 其实是减了 $3025$，外面要加 $3025$，弄反会算错最大利润。"],
  summary: "利润问题：写出单件利润和销售量，相乘得到函数；求价格就解方程，求最大利润就配方。" },

"24": { answer: "（1）$y=-x^2+2x+3$，$D(1,4)$；（2）$E(2,3)$；（3）$E'(-3,2)$ 或 $E'(5,4)$", knowledge: [
    { name: "待定系数法", content: "把抛物线上已知点的坐标代入表达式，列方程组求出未知的系数。有两个未知系数就要代入两个点。" },
    { name: "等腰直角三角形", content: "直角三角形的两条直角边相等时，两个底角都是 $45^\\circ$；直角三角形有一个角是 $45^\\circ$ 时，两条直角边相等。坐标差相等或出现 $45^\\circ$ 时用。" },
    { name: "旋转的性质", content: "旋转前后，对应点到旋转中心的距离相等，转过的角等于旋转角。旋转 $90^\\circ$ 时，向坐标轴作垂线，能得到两个全等的直角三角形。" }],
  keys: [
    { q: "点 A 的坐标为 (-1, 0)，B 的坐标为 (3, 0)", m: "两个点都在抛物线上，代入就能求出 $a$ 和 $b$。", at: [[1, "$\\because$ 抛物线经过点 $A(-1,0)$ 和点 $B(3,0)$"]] },
    { q: "横坐标为 m", m: "点 $E$ 在抛物线上，纵坐标就是 $-m^2+2m+3$。", at: [[3, "点 $E$ 的坐标为 $(m,-m^2+2m+3)$"], [4, "$E(m,-m^2+2m+3)$"]] },
    { q: "当 ∠CDE = 90° 时", m: "抛物线的对称轴把 $\\angle CDE$ 分成两个角，左边的角能求出是 $45^\\circ$，右边的角就是 $90^\\circ-45^\\circ=45^\\circ$。", at: [[2, "$\\because\\angle CDE=90^\\circ$"]] },
    { q: "四边形 EFAH 为正方形", m: "正方形的邻边相等，所以 $EH=HA$。", at: [[4, "$\\therefore EH=HA$（正方形的邻边相等）"]] },
    { q: "绕着点 O 逆时针旋转 90°", m: "$OE'=OE$，$\\angle EOE'=90^\\circ$，方向是逆时针。", at: [[5, "$\\because$ 线段 $OE$ 绕点 $O$ 逆时针旋转 $90^\\circ$ 得到 $OE'$"]] },
    { goal: true, q: "求点 E 坐标", m: "先求出 $m$，再代入抛物线求纵坐标。" },
    { goal: true, q: "求点 E' 坐标", m: "点 $E$ 有两种位置，点 $E'$ 也有两个答案。" }],
  idea: "第（2）问由点 $C$ 和点 $D$ 的坐标发现 $45^\\circ$ 角，作垂线得到等腰直角三角形，用两条直角边相等列出 $m$ 的方程。第（3）问用 $EH=HA$ 列方程，点 $E$ 可能在 $x$ 轴上方或下方，分两种情况，再用全等三角形求旋转后的坐标。",
  steps: [
    { title: "（1）求解析式和顶点", work: ["$\\because$ 抛物线经过点 $A(-1,0)$ 和点 $B(3,0)$", "$\\therefore a-b+3=0$，$9a+3b+3=0$", "由 $a-b+3=0$ 得 $b=a+3$", "代入 $9a+3b+3=0$，得 $9a+3(a+3)+3=0$", "$9a+3a+9+3=0$（去括号）", "$12a=-12$（移项、合并）", "$a=-1$", "$b=a+3=-1+3=2$", "$\\therefore$ 抛物线的解析式为 $y=-x^2+2x+3$", "$y=-(x^2-2x+1)+1+3=-(x-1)^2+4$（配方）", "$\\therefore D(1,4)$"], why: "有 $a$ 和 $b$ 两个未知系数，正好有两个已知点。" },
    { title: "（2）作垂线，证明 $\\angle EDN=45^\\circ$", work: ["过点 $D$ 作 $DM\\perp y$ 轴于点 $M$，过点 $E$ 作 $EN$ 垂直于对称轴直线 $x=1$，垂足为点 $N$（第一幅图中红色虚线）", "当 $x=0$ 时，$y=3$，$\\therefore C(0,3)$", "$\\because C(0,3)$，$D(1,4)$，$M(0,4)$", "$\\therefore DM=1$，$CM=4-3=1$", "$\\because\\angle CMD=90^\\circ$，$DM=CM$", "$\\therefore\\triangle CDM$ 是等腰直角三角形，$\\angle CDM=45^\\circ$（等腰直角三角形的底角是 $45^\\circ$）", "$\\because DM\\parallel x$ 轴，$DN\\perp x$ 轴", "$\\therefore\\angle MDN=90^\\circ$", "$\\therefore\\angle CDN=90^\\circ-45^\\circ=45^\\circ$", "$\\because\\angle CDE=90^\\circ$", "$\\therefore$ 点 $E$ 在对称轴的右侧（点 $E$ 若在左侧，射线 $DE$ 和射线 $DC$ 都在 $\\angle MDN$ 的内部，$\\angle CDE$ 小于 $90^\\circ$）", "$\\therefore\\angle EDN=\\angle CDE-\\angle CDN=90^\\circ-45^\\circ=45^\\circ$"], why: "点 $C$ 和点 $D$ 的横坐标差 $1$，纵坐标也差 $1$，提醒我们这里有 $45^\\circ$ 角。" },
    { title: "（2）用 $EN=DN$ 求 $m$", work: ["$\\because\\angle DNE=90^\\circ$，$\\angle EDN=45^\\circ$", "$\\therefore\\triangle DNE$ 是等腰直角三角形，$EN=DN$", "点 $E$ 的坐标为 $(m,-m^2+2m+3)$", "$EN=m-1$（点 $E$ 在点 $N$ 的右边，用点 $E$ 的横坐标减点 $N$ 的横坐标）", "$DN=4-(-m^2+2m+3)=m^2-2m+1=(m-1)^2$（点 $D$ 的纵坐标减点 $N$ 的纵坐标，点 $N$ 与点 $E$ 的纵坐标相同）", "$\\therefore(m-1)^2=m-1$", "$\\because$ 点 $E$ 与点 $D$ 不重合，$m-1\\ne0$", "$\\therefore m-1=1$（两边都除以 $m-1$）", "$\\therefore m=2$", "把 $m=2$ 代入 $-m^2+2m+3$，得 $-4+4+3=3$", "$\\therefore E(2,3)$"], why: "把两条直角边都用 $m$ 表示，$EN=DN$ 就变成关于 $m$ 的方程。" },
    { title: "（3）用 $EH=HA$ 求点 $E$", work: ["$\\because$ 点 $E(m,-m^2+2m+3)$，$EH\\perp x$ 轴", "$\\therefore H(m,0)$", "$\\because$ 四边形 $EFAH$ 是正方形", "$\\therefore EH=HA$（正方形的邻边相等）", "$EH=|-m^2+2m+3|$，$HA=|m-(-1)|=|m+1|$", "$\\therefore-m^2+2m+3=m+1$ 或 $-m^2+2m+3=-(m+1)$（绝对值相等的两个数，相等或者互为相反数）", "① 当 $-m^2+2m+3=m+1$ 时，$m^2-m-2=0$（全部移到右边、合并）", "$(m-2)(m+1)=0$（因式分解），$m=2$ 或 $m=-1$", "② 当 $-m^2+2m+3=-(m+1)$ 时，$m^2-3m-4=0$（去括号，全部移到右边、合并）", "$(m-4)(m+1)=0$（因式分解），$m=4$ 或 $m=-1$", "$m=-1$ 时点 $E$ 与点 $A$ 重合，不能围成正方形，舍去", "$m=2$ 时，纵坐标是 $-4+4+3=3$，$E(2,3)$", "$m=4$ 时，纵坐标是 $-16+8+3=-5$，$E(4,-5)$"], why: "点 $E$ 可能在 $x$ 轴的上方，也可能在下方，线段的长度要加绝对值，所以有两种情况。" },
    { title: "（3）当 $E(2,3)$ 时，求 $E'$", work: ["过点 $E'$ 作 $E'P\\perp x$ 轴于点 $P$（第二幅图）", "$\\because$ 线段 $OE$ 绕点 $O$ 逆时针旋转 $90^\\circ$ 得到 $OE'$", "$\\therefore OE'=OE$，$\\angle EOE'=90^\\circ$（旋转的性质）", "$\\therefore\\angle E'OP+\\angle EOH=180^\\circ-90^\\circ=90^\\circ$（$P$，$O$，$H$ 都在 $x$ 轴上，$\\angle POH$ 是平角）", "$\\because\\angle OEH+\\angle EOH=90^\\circ$（直角三角形的两个锐角互余）", "$\\therefore\\angle E'OP=\\angle OEH$（同角的余角相等）", "$\\because\\angle E'PO=\\angle OHE=90^\\circ$，$OE'=OE$", "$\\therefore\\triangle E'OP\\cong\\triangle OEH$（AAS）", "$\\therefore OP=EH=3$，$E'P=OH=2$（全等三角形的对应边相等）", "$\\because$ 点 $E'$ 在第二象限（点 $E$ 在第一象限，逆时针转 $90^\\circ$ 到第二象限）", "$\\therefore E'(-3,2)$"], why: "求点的坐标就向坐标轴作垂线，旋转 $90^\\circ$ 又给出相等的边和互余的角，可以证全等。" },
    { title: "（3）当 $E(4,-5)$ 时，求 $E'$", work: ["过点 $E'$ 作 $E'P\\perp x$ 轴于点 $P$（第三幅图）", "$\\because OE'=OE$，$\\angle EOE'=90^\\circ$（旋转的性质）", "$\\therefore\\angle E'OP+\\angle EOH=90^\\circ$（$x$ 轴把 $\\angle EOE'$ 分成 $\\angle E'OP$ 和 $\\angle EOH$）", "$\\because\\angle OEH+\\angle EOH=90^\\circ$（直角三角形的两个锐角互余）", "$\\therefore\\angle E'OP=\\angle OEH$（同角的余角相等）", "$\\because\\angle E'PO=\\angle OHE=90^\\circ$，$OE'=OE$", "$\\therefore\\triangle E'OP\\cong\\triangle OEH$（AAS）", "$\\therefore OP=EH=5$，$E'P=OH=4$（全等三角形的对应边相等）", "$\\because$ 点 $E'$ 在第一象限", "$\\therefore E'(5,4)$", "综上，点 $E'$ 的坐标为 $(-3,2)$ 或 $(5,4)$"], why: "点 $E$ 在第四象限，逆时针旋转 $90^\\circ$ 后转到第一象限，横、纵坐标都是正数。" }],
  crux: 4, end: [6, "综上，点 $E'$ 的坐标为 $(-3,2)$ 或 $(5,4)$"],
  figures: [
    { svg: "<svg viewBox=\"0 0 381 396\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"20.0\" y1=\"306.2\" x2=\"354.8\" y2=\"306.2\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"128.0\" y1=\"381.8\" x2=\"128.0\" y2=\"20.0\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M362.8 306.2 l-9 -4 v8 z\" fill=\"#1f2937\"/><text x=\"360.8\" y=\"326.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">x</text><path d=\"M128.0 12.0 l-4 9 h8 z\" fill=\"#1f2937\"/><text x=\"141.0\" y=\"25.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">y</text><text x=\"116.0\" y=\"325.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">O</text><polyline points=\"55.1,388.4 58.7,371.6 62.4,355.3 66.0,339.5 69.6,324.1 73.2,309.3 76.9,294.9 80.5,281.1 84.1,267.7 87.7,254.8 91.4,242.4 95.0,230.4 98.6,219.0 102.2,208.0 105.9,197.6 109.5,187.6 113.1,178.1 116.7,169.1 120.4,160.6 124.0,152.5 127.6,145.0 131.2,137.9 134.9,131.3 138.5,125.3 142.1,119.7 145.7,114.5 149.4,109.9 153.0,105.8 156.6,102.1 160.2,99.0 163.9,96.3 167.5,94.1 171.1,92.4 174.7,91.2 178.4,90.4 182.0,90.2 185.6,90.4 189.3,91.2 192.9,92.4 196.5,94.1 200.1,96.3 203.8,99.0 207.4,102.1 211.0,105.8 214.6,109.9 218.3,114.5 221.9,119.7 225.5,125.3 229.1,131.3 232.8,137.9 236.4,145.0 240.0,152.5 243.6,160.6 247.3,169.1 250.9,178.1 254.5,187.6 258.1,197.6 261.8,208.0 265.4,219.0 269.0,230.4 272.6,242.4 276.3,254.8 279.9,267.7 283.5,281.1 287.1,294.9 290.8,309.3 294.4,324.1 298.0,339.5 301.6,355.3 305.3,371.6 308.9,388.4\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><polygon points=\"182.0,90.2 182.0,144.2 236.0,144.2\" stroke=\"none\" stroke-width=\"1.6\" fill=\"#e11d48\" fill-opacity=\"0.15\" stroke-linejoin=\"round\"/><line x1=\"182.0\" y1=\"90.2\" x2=\"182.0\" y2=\"349.4\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"182.0\" y1=\"90.2\" x2=\"128.0\" y2=\"90.2\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"236.0\" y1=\"144.2\" x2=\"182.0\" y2=\"144.2\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"128.0\" y1=\"144.2\" x2=\"182.0\" y2=\"90.2\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"182.0\" y1=\"90.2\" x2=\"236.0\" y2=\"144.2\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><path d=\"M137.0 90.2 l0.0 9.0 L128.0 99.2\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\"/><path d=\"M182.0 135.2 l9.0 0.0 L191.0 144.2\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\"/><path d=\"M165.0 90.2 A17.0 17.0 0 0 0 170.0 102.2\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.5\"/><path d=\"M167.2 105.0 A21.0 21.0 0 0 0 182.0 111.2\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.5\"/><path d=\"M182.0 107.2 A17.0 17.0 0 0 0 194.0 102.2\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.5\"/><text x=\"62.0\" y=\"324.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"303.0\" y=\"324.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><text x=\"115.0\" y=\"153.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><text x=\"188.0\" y=\"81.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">D</text><text x=\"114.0\" y=\"95.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">M</text><text x=\"170.0\" y=\"157.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">N</text><text x=\"252.0\" y=\"147.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">E</text><text x=\"208.0\" y=\"354.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\" text-anchor=\"middle\">x = 1</text></svg>", caption: "第（2）问：作 $DM\\perp y$ 轴，$EN$ 垂直于对称轴", legend: [
      { color: "#e11d48", style: "dash", label: "新作的垂线 $DM$ 和 $EN$" }, { color: "#2563eb", style: "dash", label: "对称轴，直线 $x=1$" }, { color: "#16a34a", style: "mark", label: "$\\angle CDM$，$\\angle CDN$，$\\angle EDN$，都是 $45^\\circ$" }] },
    { svg: "<svg viewBox=\"0 0 415 318\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"204.5,236.0 294.5,236.0 294.5,101.0\" stroke=\"none\" stroke-width=\"1.6\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke-linejoin=\"round\"/><polygon points=\"204.5,236.0 69.5,236.0 69.5,146.0\" stroke=\"none\" stroke-width=\"1.6\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke-linejoin=\"round\"/><line x1=\"20.0\" y1=\"236.0\" x2=\"389.0\" y2=\"236.0\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"204.5\" y1=\"303.5\" x2=\"204.5\" y2=\"20.0\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M397.0 236.0 l-9 -4 v8 z\" fill=\"#1f2937\"/><text x=\"395.0\" y=\"256.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">x</text><path d=\"M204.5 12.0 l-4 9 h8 z\" fill=\"#1f2937\"/><text x=\"217.5\" y=\"25.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">y</text><text x=\"193.5\" y=\"256.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">O</text><polyline points=\"143.8,304.5 146.8,290.5 149.8,276.9 152.8,263.7 155.8,251.0 158.9,238.6 161.9,226.6 164.9,215.0 167.9,203.9 170.9,193.1 174.0,182.8 177.0,172.9 180.0,163.3 183.0,154.2 186.0,145.5 189.1,137.1 192.1,129.2 195.1,121.7 198.1,114.6 201.2,107.9 204.2,101.6 207.2,95.8 210.2,90.3 213.2,85.2 216.3,80.5 219.3,76.3 222.3,72.4 225.3,69.0 228.3,65.9 231.4,63.3 234.4,61.1 237.4,59.2 240.4,57.8 243.5,56.8 246.5,56.2 249.5,56.0 252.5,56.2 255.5,56.8 258.6,57.8 261.6,59.2 264.6,61.1 267.6,63.3 270.6,65.9 273.7,69.0 276.7,72.4 279.7,76.3 282.7,80.5 285.8,85.2 288.8,90.3 291.8,95.8 294.8,101.6 297.8,107.9 300.9,114.6 303.9,121.7 306.9,129.2 309.9,137.1 312.9,145.5 316.0,154.2 319.0,163.3 322.0,172.9 325.0,182.8 328.1,193.1 331.1,203.9 334.1,215.0 337.1,226.6 340.1,238.6 343.2,251.0 346.2,263.7 349.2,276.9 352.2,290.5 355.2,304.5\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"294.5\" y1=\"101.0\" x2=\"159.5\" y2=\"101.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"159.5\" y1=\"101.0\" x2=\"159.5\" y2=\"236.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"294.5\" y1=\"101.0\" x2=\"294.5\" y2=\"236.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"204.5\" y1=\"236.0\" x2=\"294.5\" y2=\"101.0\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"204.5\" y1=\"236.0\" x2=\"69.5\" y2=\"146.0\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"69.5\" y1=\"146.0\" x2=\"69.5\" y2=\"236.0\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M294.5 227.0 l-9.0 0.0 L285.5 236.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><path d=\"M69.5 227.0 l9.0 0.0 L78.5 236.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.3\"/><path d=\"M210.6 226.8 l-9.2 -6.1 L195.3 229.9\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.3\"/><text x=\"144.5\" y=\"254.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"353.5\" y=\"255.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><text x=\"296.5\" y=\"256.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">H</text><text x=\"308.5\" y=\"102.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">E</text><text x=\"146.5\" y=\"104.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">F</text><text x=\"215.5\" y=\"119.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">G</text><text x=\"69.5\" y=\"256.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\" text-anchor=\"middle\">P</text><text x=\"65.5\" y=\"137.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\" text-anchor=\"middle\">E′</text></svg>", caption: "第（3）问第一种情况：$E(2,3)$，$E'(-3,2)$", legend: [
      { color: "#e11d48", style: "fill", label: "$\\triangle OEH$" }, { color: "#2563eb", style: "fill", label: "$\\triangle E'OP$，与 $\\triangle OEH$ 全等" }, { color: "#16a34a", style: "mark", label: "旋转角 $\\angle EOE'=90^\\circ$" }] },
    { svg: "<svg viewBox=\"0 0 398 474\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"124.0,220.0 284.0,220.0 284.0,420.0\" stroke=\"none\" stroke-width=\"1.6\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke-linejoin=\"round\"/><polygon points=\"124.0,220.0 324.0,220.0 324.0,60.0\" stroke=\"none\" stroke-width=\"1.6\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke-linejoin=\"round\"/><line x1=\"20.0\" y1=\"220.0\" x2=\"372.0\" y2=\"220.0\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"124.0\" y1=\"460.0\" x2=\"124.0\" y2=\"20.0\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M380.0 220.0 l-9 -4 v8 z\" fill=\"#1f2937\"/><text x=\"378.0\" y=\"240.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">x</text><path d=\"M124.0 12.0 l-4 9 h8 z\" fill=\"#1f2937\"/><text x=\"137.0\" y=\"25.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">y</text><text x=\"111.0\" y=\"215.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">O</text><polyline points=\"60.0,330.4 63.3,313.7 66.5,297.5 69.8,281.8 73.1,266.7 76.3,252.1 79.6,238.0 82.9,224.5 86.1,211.5 89.4,199.1 92.7,187.1 96.0,175.8 99.2,164.9 102.5,154.6 105.8,144.8 109.0,135.5 112.3,126.8 115.6,118.6 118.8,111.0 122.1,103.9 125.4,97.3 128.6,91.3 131.9,85.7 135.2,80.8 138.4,76.3 141.7,72.4 145.0,69.0 148.3,66.2 151.5,63.9 154.8,62.1 158.1,60.9 161.3,60.2 164.6,60.0 167.9,60.4 171.1,61.3 174.4,62.7 177.7,64.7 180.9,67.2 184.2,70.2 187.5,73.8 190.7,77.9 194.0,82.5 197.3,87.7 200.5,93.4 203.8,99.6 207.1,106.4 210.4,113.7 213.6,121.6 216.9,129.9 220.2,138.8 223.4,148.3 226.7,158.3 230.0,168.8 233.2,179.8 236.5,191.4 239.8,203.5 243.0,216.2 246.3,229.4 249.6,243.1 252.8,257.3 256.1,272.1 259.4,287.4 262.7,303.3 265.9,319.7 269.2,336.6 272.5,354.1 275.7,372.1 279.0,390.6 282.3,409.7 285.5,429.2 288.8,449.4\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"284.0\" y1=\"420.0\" x2=\"84.0\" y2=\"420.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"84.0\" y1=\"420.0\" x2=\"84.0\" y2=\"220.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"284.0\" y1=\"420.0\" x2=\"284.0\" y2=\"220.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"124.0\" y1=\"220.0\" x2=\"284.0\" y2=\"420.0\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"124.0\" y1=\"220.0\" x2=\"324.0\" y2=\"60.0\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"324.0\" y1=\"60.0\" x2=\"324.0\" y2=\"220.0\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M284.0 229.0 l-9.0 0.0 L275.0 220.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><path d=\"M324.0 211.0 l-9.0 0.0 L315.0 220.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.3\"/><path d=\"M130.9 228.6 l8.6 -6.9 L132.6 213.1\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.3\"/><text x=\"72.0\" y=\"213.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"255.0\" y=\"213.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><text x=\"294.0\" y=\"213.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">H</text><text x=\"299.0\" y=\"427.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">E</text><text x=\"70.0\" y=\"425.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">F</text><text x=\"136.0\" y=\"439.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">G</text><text x=\"328.0\" y=\"240.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\" text-anchor=\"middle\">P</text><text x=\"338.0\" y=\"57.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\" text-anchor=\"middle\">E′</text></svg>", caption: "第（3）问第二种情况：$E(4,-5)$，$E'(5,4)$", legend: [
      { color: "#e11d48", style: "fill", label: "$\\triangle OEH$" }, { color: "#2563eb", style: "fill", label: "$\\triangle E'OP$，与 $\\triangle OEH$ 全等" }, { color: "#16a34a", style: "mark", label: "旋转角 $\\angle EOE'=90^\\circ$" }] }],
  check: "第（2）问用勾股定理的逆定理验：$CD^2=1^2+1^2=2$，$DE^2=1^2+1^2=2$，$CE=2$，$CE^2=4$。$CD^2+DE^2=CE^2$，所以 $\\angle CDE=90^\\circ$，正确。",
  pitfalls: ["第（3）问只按题图画的位置算，漏掉点 $E$ 在 $x$ 轴下方的情况，会少一个答案 $(5,4)$。", "把逆时针转成顺时针，两个坐标的符号都会错，得到 $(3,-2)$ 和 $(-5,-4)$。"],
  summary: "抛物线上的动点问题：用一个字母表示动点的坐标，把几何条件写成线段相等，列方程；点的位置不确定就分情况。" },

"25": { answer: "（1）① $\\sqrt{2}$；② $CF=\\sqrt{2}DE$；（2）$CF=\\sqrt{2}DE$，直线 $DE$ 与 $CF$ 所夹锐角的度数为 $45^\\circ$；（3）$AF$ 的长为 $\\sqrt{6}-\\sqrt{2}$ 或 $\\sqrt{6}+\\sqrt{2}$", knowledge: [
    { name: "等腰直角三角形的三边关系", content: "等腰直角三角形中，斜边等于直角边的 $\\sqrt{2}$ 倍。正方形的对角线把正方形分成两个等腰直角三角形，所以正方形的对角线等于边长的 $\\sqrt{2}$ 倍。" },
    { name: "两边成比例且夹角相等的两个三角形相似", content: "两个三角形有两组边的比相等，这两组边的夹角也相等，这两个三角形相似。两个等腰直角三角形共用一个顶点并且旋转时，常用这个定理。" }],
  keys: [
    { q: "在正方形 ABCD 中，点 E 是对角线 AC 上一点", m: "$\\angle CAD$ 和 $\\angle CAB$ 都是 $45^\\circ$，$AC$ 是 $AD$ 的 $\\sqrt{2}$ 倍。", at: [[1, "$\\because AC$ 是正方形 $ABCD$ 的对角线"], [2, "$\\therefore\\dfrac{AC}{AD}=\\sqrt{2}$"]] },
    { q: "EF ⊥ AC", m: "$\\triangle AEF$ 是直角三角形，又有 $45^\\circ$ 角，所以是等腰直角三角形。", at: [[1, "$\\because EF\\perp AC$"]] },
    { q: "将等腰 Rt△AEF 绕点 A 顺时针旋转", m: "$\\triangle AEF$ 的形状不变，$\\dfrac{AF}{AE}=\\sqrt{2}$ 和 $\\angle EAF=45^\\circ$ 仍然成立。", at: [[3, "$\\because$ 旋转不改变 $\\triangle AEF$ 的形状"]] },
    { q: "正方形 CDEF 的边长为 2", m: "$CF=EF=2$，$\\angle CFE=90^\\circ$，对角线 $CE$ 是 $CF$ 的 $\\sqrt{2}$ 倍。", at: [[5, "$\\because CE$ 是正方形 $CDEF$ 的对角线"], [6, "$\\because\\angle CFE=90^\\circ$，点 $B$ 在直线 $EF$ 上"]] },
    { q: "∠BAC = 90°，AB = AC = 2√2", m: "$BC$ 是 $AC$ 的 $\\sqrt{2}$ 倍，$BC=4$，$\\angle ACB=45^\\circ$。", at: [[5, "$\\because\\triangle ABC$ 是等腰直角三角形，$\\angle BAC=90^\\circ$"], [6, "$BC=\\sqrt{2}AC=\\sqrt{2}\\times2\\sqrt{2}=4$"]] },
    { q: "B，E，F 三点在同一条直线上", m: "只说在同一条直线上，没有说顺序，点 $B$ 可能在正方形的左边，也可能在右边。", at: [[6, "① 点 $B$ 在 $FE$ 的延长线上时"], [6, "② 点 $B$ 在 $EF$ 的延长线上时"]] },
    { goal: true, q: "线段 CF 与 DE 的数量关系", m: "找出分别含有 $CF$ 和 $DE$ 的两个三角形，证明它们相似。" },
    { goal: true, q: "直线 DE 与 CF 所夹锐角的度数", m: "用第（2）问相似得到的等角来求。" },
    { goal: true, q: "直接写出 AF 的长", m: "先求 $BE$，再由相似求 $AF$。" }],
  idea: "三问都用同一个办法：两个等腰直角三角形共用一个顶点，就能证出一对相似三角形，相似比是 $\\sqrt{2}$。第（3）问的点 $B$ 有两个位置，要分别算。",
  steps: [
    { title: "（1）① 求 $\\dfrac{AF}{AE}$", work: ["$\\because AC$ 是正方形 $ABCD$ 的对角线", "$\\therefore\\angle EAF=45^\\circ$（正方形的对角线平分一组对角）", "$\\because EF\\perp AC$", "$\\therefore\\angle AEF=90^\\circ$，$\\angle AFE=90^\\circ-45^\\circ=45^\\circ$（直角三角形的两个锐角互余）", "$\\therefore AE=EF$（等角对等边）", "$\\therefore AF=\\sqrt{AE^2+EF^2}=\\sqrt{2}AE$（勾股定理）", "$\\therefore\\dfrac{AF}{AE}=\\sqrt{2}$"], why: "正方形的对角线带来 $45^\\circ$ 角，再加一个直角，就是等腰直角三角形。" },
    { title: "（1）② 证明 $\\triangle ACF$ 和 $\\triangle ADE$ 相似", work: ["$\\because AD=CD$，$\\angle ADC=90^\\circ$（正方形的四条边相等，四个角都是直角）", "$\\therefore AC=\\sqrt{AD^2+CD^2}=\\sqrt{2}AD$（勾股定理）", "$\\therefore\\dfrac{AC}{AD}=\\sqrt{2}$", "$\\therefore\\dfrac{AC}{AD}=\\dfrac{AF}{AE}$", "$\\because\\angle CAF=\\angle DAE=45^\\circ$（正方形的对角线平分一组对角）", "$\\therefore\\triangle ACF\\sim\\triangle ADE$（两边成比例且夹角相等的两个三角形相似）", "$\\therefore\\dfrac{CF}{DE}=\\dfrac{AC}{AD}=\\sqrt{2}$（相似三角形的对应边成比例）", "$\\therefore CF=\\sqrt{2}DE$"], why: "$CF$ 在 $\\triangle ACF$ 里，$DE$ 在 $\\triangle ADE$ 里，两个三角形又共用顶点 $A$，就想办法证明相似。" },
    { title: "（2）旋转后再证相似，得到数量关系", work: ["$\\because$ 旋转不改变 $\\triangle AEF$ 的形状", "$\\therefore\\dfrac{AF}{AE}=\\sqrt{2}$，$\\angle EAF=45^\\circ$", "$\\because\\dfrac{AC}{AD}=\\sqrt{2}$，$\\angle CAD=45^\\circ$（正方形 $ABCD$ 没有动，和第（1）问一样）", "$\\therefore\\dfrac{AC}{AD}=\\dfrac{AF}{AE}$，$\\angle EAF=\\angle CAD$", "$\\therefore\\angle EAF+\\angle CAE=\\angle CAD+\\angle CAE$（两边都加 $\\angle CAE$）", "即 $\\angle CAF=\\angle DAE$", "$\\therefore\\triangle ACF\\sim\\triangle ADE$（两边成比例且夹角相等的两个三角形相似）", "$\\therefore\\dfrac{CF}{DE}=\\dfrac{AC}{AD}=\\sqrt{2}$，$\\angle ACF=\\angle ADE$（相似三角形的对应边成比例，对应角相等）", "$\\therefore CF=\\sqrt{2}DE$"], why: "第（1）问用的两个三角形在旋转后仍然共用顶点 $A$，边的比也没有变，只要重新证明夹角相等。" },
    { title: "（2）求直线 $DE$ 与 $CF$ 的夹角", work: ["设直线 $DE$ 与 $CF$ 交于点 $P$（图中红色虚线是 $DE$ 的延长线），$DE$ 与 $AC$ 交于点 $H$", "在 $\\triangle PCH$ 中，$\\angle CPH=180^\\circ-\\angle PCH-\\angle CHP$（三角形内角和是 $180^\\circ$）", "在 $\\triangle ADH$ 中，$\\angle DAH=180^\\circ-\\angle ADH-\\angle DHA$（三角形内角和是 $180^\\circ$）", "$\\because\\angle PCH=\\angle ADH$（上一步已证 $\\angle ACF=\\angle ADE$）", "$\\angle CHP=\\angle DHA$（对顶角相等）", "$\\therefore\\angle CPH=\\angle DAH=45^\\circ$", "$\\therefore$ 直线 $DE$ 与 $CF$ 所夹锐角的度数为 $45^\\circ$"], why: "两条直线的夹角在 $\\triangle PCH$ 里，$\\triangle ADH$ 有两个角和 $\\triangle PCH$ 的两个角分别相等，第三个角也就相等。" },
    { title: "（3）证明 $\\triangle BCE$ 和 $\\triangle ACF$ 相似", work: ["连接 $CE$（图中绿色虚线）", "$\\because CE$ 是正方形 $CDEF$ 的对角线", "$\\therefore\\dfrac{CE}{CF}=\\sqrt{2}$，$\\angle ECF=45^\\circ$（正方形的对角线等于边长的 $\\sqrt{2}$ 倍，并且平分一组对角）", "$\\because\\triangle ABC$ 是等腰直角三角形，$\\angle BAC=90^\\circ$", "$\\therefore\\dfrac{CB}{CA}=\\sqrt{2}$，$\\angle BCA=45^\\circ$（等腰直角三角形的斜边等于直角边的 $\\sqrt{2}$ 倍，底角是 $45^\\circ$）", "$\\therefore\\dfrac{CB}{CA}=\\dfrac{CE}{CF}$", "点 $B$ 在正方形左边时（图中 $B_1$，这时点 $A$ 在图中 $A_1$ 处），$\\angle BCE=\\angle BCA-\\angle ACE=45^\\circ-\\angle ACE$", "$\\angle ACF=\\angle ECF-\\angle ACE=45^\\circ-\\angle ACE$", "点 $B$ 在正方形右边时（图中 $B_2$，这时点 $A$ 在图中 $A_2$ 处），$\\angle BCE=\\angle ECF+\\angle BCF=45^\\circ+\\angle BCF$", "$\\angle ACF=\\angle BCA+\\angle BCF=45^\\circ+\\angle BCF$", "$\\therefore$ 两种位置都有 $\\angle BCE=\\angle ACF$", "$\\therefore\\triangle BCE\\sim\\triangle ACF$（两边成比例且夹角相等的两个三角形相似）", "$\\therefore\\dfrac{BE}{AF}=\\dfrac{CB}{CA}=\\sqrt{2}$（相似三角形的对应边成比例）", "$\\therefore AF=\\dfrac{BE}{\\sqrt{2}}$"], why: "两个等腰直角三角形 $ABC$ 和 $CEF$ 共用顶点 $C$，和前两问是同一种图形，$AF$ 就能换成 $BE$ 来求。" },
    { title: "（3）分两种位置求 $BE$ 和 $AF$", work: ["$BC=\\sqrt{2}AC=\\sqrt{2}\\times2\\sqrt{2}=4$", "$\\because\\angle CFE=90^\\circ$，点 $B$ 在直线 $EF$ 上", "$\\therefore\\angle CFB=90^\\circ$", "$\\therefore BF=\\sqrt{BC^2-CF^2}=\\sqrt{4^2-2^2}=2\\sqrt{3}$（勾股定理）", "① 点 $B$ 在 $FE$ 的延长线上时（图中 $B_1$），$BE=BF-EF=2\\sqrt{3}-2$", "$AF=\\dfrac{BE}{\\sqrt{2}}=\\dfrac{2\\sqrt{3}-2}{\\sqrt{2}}=\\sqrt{6}-\\sqrt{2}$（分子、分母都乘 $\\sqrt{2}$，再约分）", "② 点 $B$ 在 $EF$ 的延长线上时（图中 $B_2$），$BE=BF+EF=2\\sqrt{3}+2$", "$AF=\\dfrac{BE}{\\sqrt{2}}=\\dfrac{2\\sqrt{3}+2}{\\sqrt{2}}=\\sqrt{6}+\\sqrt{2}$（分子、分母都乘 $\\sqrt{2}$，再约分）", "$\\therefore AF$ 的长为 $\\sqrt{6}-\\sqrt{2}$ 或 $\\sqrt{6}+\\sqrt{2}$"], why: "$CF$ 垂直于直线 $EF$，$BC$ 和 $CF$ 的长都知道，用勾股定理就能求出 $BF$。" }],
  crux: 2, end: [6, "$\\therefore AF$ 的长为 $\\sqrt{6}-\\sqrt{2}$ 或 $\\sqrt{6}+\\sqrt{2}$"],
  figures: [
    { svg: "<svg viewBox=\"0 0 410 296\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"136.0,26.0 382.4,26.0 113.3,110.7\" stroke=\"none\" stroke-width=\"1.6\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke-linejoin=\"round\"/><polygon points=\"136.0,26.0 382.4,272.4 28.6,88.0\" stroke=\"none\" stroke-width=\"1.6\" fill=\"#e11d48\" fill-opacity=\"0.12\" stroke-linejoin=\"round\"/><polygon points=\"136.0,26.0 136.0,272.4 382.4,272.4 382.4,26.0\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linejoin=\"round\"/><line x1=\"136.0\" y1=\"26.0\" x2=\"382.4\" y2=\"272.4\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"136.0\" y1=\"26.0\" x2=\"113.3\" y2=\"110.7\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"136.0\" y1=\"26.0\" x2=\"28.6\" y2=\"88.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"113.3\" y1=\"110.7\" x2=\"28.6\" y2=\"88.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"382.4\" y1=\"26.0\" x2=\"113.3\" y2=\"110.7\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"382.4\" y1=\"272.4\" x2=\"28.6\" y2=\"88.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"113.3\" y1=\"110.7\" x2=\"87.6\" y2=\"118.8\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><circle cx=\"87.6\" cy=\"118.8\" r=\"3\" fill=\"#e11d48\"/><path d=\"M348.4 26.0 A34.0 34.0 0 0 0 350.0 36.2\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.5\"/><path d=\"M348.7 254.8 A38.0 38.0 0 0 1 355.5 245.5\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.5\"/><path d=\"M151.6 41.6 A22.0 22.0 0 0 0 158.0 26.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><path d=\"M154.0 44.0 A25.5 25.5 0 0 0 161.5 26.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><path d=\"M103.9 113.7 A17.0 17.0 0 0 1 102.7 126.7\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><path d=\"M107.2 112.7 A20.5 20.5 0 0 1 105.8 128.3\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><text x=\"132.0\" y=\"18.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"394.4\" y=\"21.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">D</text><text x=\"126.0\" y=\"290.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><text x=\"394.4\" y=\"290.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><text x=\"104.3\" y=\"101.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">E</text><text x=\"16.6\" y=\"95.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">F</text><text x=\"199.0\" y=\"77.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">H</text><text x=\"83.6\" y=\"140.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\" text-anchor=\"middle\">P</text></svg>", caption: "第（2）问：延长 $DE$ 交 $CF$ 于点 $P$", legend: [
      { color: "#e11d48", style: "fill", label: "$\\triangle ACF$" }, { color: "#2563eb", style: "fill", label: "$\\triangle ADE$，与 $\\triangle ACF$ 相似" }, { color: "#e11d48", style: "dash", label: "$DE$ 的延长线，交 $CF$ 于点 $P$" }, { color: "#16a34a", style: "mark", label: "相等的角：$\\angle ADE=\\angle ACF$" }, { color: "#2563eb", style: "mark", label: "相等的角：$\\angle CPH=\\angle DAH=45^\\circ$" }] },
    { svg: "<svg viewBox=\"0 0 430 227\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"175.5,25.0 28.0,64.5 215.1,172.5\" stroke=\"none\" stroke-width=\"1.6\" fill=\"#e11d48\" fill-opacity=\"0.1\" stroke-linejoin=\"round\"/><polygon points=\"362.6,212.0 402.1,64.5 215.1,172.5\" stroke=\"none\" stroke-width=\"1.6\" fill=\"#2563eb\" fill-opacity=\"0.1\" stroke-linejoin=\"round\"/><line x1=\"28.0\" y1=\"64.5\" x2=\"402.1\" y2=\"64.5\" stroke=\"#6b7280\" stroke-width=\"1.2\" stroke-dasharray=\"6 4\"/><polygon points=\"215.1,172.5 107.1,172.5 107.1,64.5 215.1,64.5\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linejoin=\"round\"/><line x1=\"215.1\" y1=\"172.5\" x2=\"107.1\" y2=\"64.5\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"28.0\" y1=\"64.5\" x2=\"175.5\" y2=\"25.0\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"175.5\" y1=\"25.0\" x2=\"215.1\" y2=\"172.5\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"28.0\" y1=\"64.5\" x2=\"215.1\" y2=\"172.5\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"402.1\" y1=\"64.5\" x2=\"362.6\" y2=\"212.0\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"362.6\" y1=\"212.0\" x2=\"215.1\" y2=\"172.5\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"402.1\" y1=\"64.5\" x2=\"215.1\" y2=\"172.5\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"175.5\" y1=\"25.0\" x2=\"215.1\" y2=\"64.5\" stroke=\"#e11d48\" stroke-width=\"2.6\"/><line x1=\"362.6\" y1=\"212.0\" x2=\"215.1\" y2=\"64.5\" stroke=\"#2563eb\" stroke-width=\"2.6\"/><path d=\"M215.1 73.5 l9.0 0.0 L224.1 64.5\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><text x=\"209.1\" y=\"193.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><text x=\"95.1\" y=\"185.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">D</text><text x=\"111.1\" y=\"56.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">E</text><text x=\"225.1\" y=\"57.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">F</text><text x=\"13.0\" y=\"67.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\" text-anchor=\"middle\">B<tspan font-size=\"11\" dy=\"4\">1</tspan></text><text x=\"175.5\" y=\"16.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\" text-anchor=\"middle\">A<tspan font-size=\"11\" dy=\"4\">1</tspan></text><text x=\"417.1\" y=\"67.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\" text-anchor=\"middle\">B<tspan font-size=\"11\" dy=\"4\">2</tspan></text><text x=\"377.6\" y=\"223.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\" text-anchor=\"middle\">A<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>", caption: "第（3）问：点 $B$ 在直线 $EF$ 上的两个位置", legend: [
      { color: "#e11d48", style: "solid", label: "第一种位置 $\\triangle A_1B_1C$，粗线 $A_1F$ 长 $\\sqrt{6}-\\sqrt{2}$" }, { color: "#2563eb", style: "solid", label: "第二种位置 $\\triangle A_2B_2C$，粗线 $A_2F$ 长 $\\sqrt{6}+\\sqrt{2}$" }, { color: "#16a34a", style: "dash", label: "正方形的对角线 $CE$" }] }],
  pitfalls: ["第（3）问只按图 3 想点 $B$ 在左边，漏掉点 $B$ 在右边的位置，会少一个答案 $\\sqrt{6}+\\sqrt{2}$。", "把相似比用反，写成 $AF=\\sqrt{2}BE$。$BE$ 在大三角形 $BCE$ 里，$BE$ 是 $AF$ 的 $\\sqrt{2}$ 倍。"],
  summary: "两个等腰直角三角形共用一个顶点旋转时，找出夹角相等、两边成比例的一对三角形，证明相似，再用相似比和相等的角求要求的线段和角。" }
} };
