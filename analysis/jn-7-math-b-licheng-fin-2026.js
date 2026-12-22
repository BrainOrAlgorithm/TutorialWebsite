/* 2026年6月济南市历城区七年级（下）期末数学 · 逐题精讲 */
(function () {
(window.QC_ANA = window.QC_ANA || {})["jn-7-math-b-licheng-fin-2026"] = { q: {
"1": { answer: "C",
  knowledge: [
    { name: "实数比较大小", content: "正数大于 $0$，$0$ 大于负数。两个正数比较时，先看带根号的数在哪两个整数之间，再比较。从几个实数里找最大或最小的数时用。" }],
  keys: [
    { q: "-1，0，√2，1/2", m: "先看正负：负数和 $0$ 都比正数小，所以最大的数一定是正数。", at: [
        [1, "正数有 $\\sqrt{2}$ 和 $\\dfrac{1}{2}$"]] },
    { goal: true, q: "最大的数是", m: "把留下的两个正数比出大小。" }],
  idea: "先留下正数，再拿 $1$ 作中间数，比较两个正数的大小。",
  steps: [
    { title: "留下正数", work: ["正数有 $\\sqrt{2}$ 和 $\\dfrac{1}{2}$", "$-1$ 是负数，$-1$ 和 $0$ 都比正数小，排除"], why: "题目问最大的数，负数和零不可能比正数大。" },
    { title: "比较两个正数", work: [
        "$\\because 2>1$",
        "$\\therefore\\sqrt{2}>\\sqrt{1}=1$（被开方数越大，算术平方根越大）",
        "$\\because\\dfrac{1}{2}<1$",
        "$\\therefore\\sqrt{2}>\\dfrac{1}{2}$"], why: "$\\sqrt{2}$ 和 $\\dfrac{1}{2}$ 不好直接比，$1$ 正好在两个数中间。" }],
  crux: 2,
  end: [2, "$\\therefore\\sqrt{2}>\\dfrac{1}{2}$"],
  options: [
    { key: "A", correct: false, reason: "$-1$ 是负数，是四个数里最小的。" },
    { key: "B", correct: false, reason: "$0$ 只比 $-1$ 大，比两个正数都小。" },
    { key: "C", correct: true, reason: "$\\sqrt{2}$ 约等于 $1.41$，是四个数里最大的。" },
    { key: "D", correct: false, reason: "$\\dfrac{1}{2}=0.5$，没有超过 $1$，比 $\\sqrt{2}$ 小。" }],
  pitfalls: [
    "不会估计 $\\sqrt{2}$ 的大小，就随便选 D。$\\sqrt{2}$ 是平方等于 $2$ 的正数，$1^2=1$ 还不到 $2$，所以 $\\sqrt{2}$ 比 $1$ 大。"],
  summary: "找最大的数，先排除负数和零，再把剩下的正数和同一个整数比较。" },

"2": { answer: "B",
  knowledge: [
    { name: "轴对称图形", content: "一个图形沿一条直线对折，直线两旁的部分能够完全重合，这个图形就是轴对称图形，这条直线叫做对称轴。判断图标、汉字、图案时用。" }],
  keys: [
    { q: "轴对称图形", m: "要能找到一条直线，沿这条直线对折后两边完全重合。直线可以是横的、竖的，也可以是斜的。", at: [
        [1, "沿一条直线对折"]] }],
  idea: "对每个图标都试着找对折的直线，横、竖、斜三种方向都要试。",
  steps: [
    { title: "逐个图标找对折的直线", work: ["轴对称图形：沿一条直线对折，两旁的部分完全重合", "图 B：把图标沿穿过两个小长方形的那条斜线对折，两旁的部分完全重合"], why: "图 B 的两个小长方形排在一条斜线上，这提醒我们对称轴可能是斜的。" }],
  options: [
    { key: "A", correct: false, reason: "中间的火箭左右一样，但火箭两边的圆环是斜着绕的，左边低、右边高，左右对折后圆环不能重合。" },
    { key: "B", correct: true, reason: "圆、两个小长方形和两个小支架，沿斜线对折后都能重合。" },
    { key: "C", correct: false, reason: "弯弧上端粗、下端细，里面的两个墨点也不对称，找不到能让两边重合的直线。" },
    { key: "D", correct: false, reason: "弧线上的圆点大小不同、位置杂乱，弧线的长短也不一样，对折后不能重合。" }],
  pitfalls: ["只看图 A 中间的火箭就选 A，漏看了两边倾斜的圆环。整个图标的每一部分都要重合才算。"],
  summary: "判断轴对称图形，就看能不能找到一条直线，使整个图形对折后完全重合，斜的直线也要试。" },

"3": { answer: "D",
  knowledge: [
    { name: "用科学记数法表示小于 1 的正数", content: "写成 $a\\times10^{-n}$，其中 $1\\le a<10$，$n$ 等于原数从左边数起，第一个不是 $0$ 的数字前面所有 $0$ 的个数（小数点前面的那个 $0$ 也要数）。" }],
  keys: [
    { q: "数据 0.0000000256", m: "从左边起第一个不是 $0$ 的数字是 $2$，数出 $2$ 前面有几个 $0$，就知道指数。", at: [
        [1, "$a=2.56$"],
        [2, "$\\therefore n=8$"]] },
    { goal: true, q: "用科学记数法表示", m: "要写成 $a\\times10^{-n}$，先定 $a$，再定 $n$。" }],
  idea: "先把小数点移到第一个不是 $0$ 的数字后面，定出 $a$；再数 $0$ 的个数，定出 $n$。",
  steps: [
    { title: "定 $a$", work: ["小数点移到 $2$ 的后面，得 $a=2.56$"], why: "科学记数法要求 $1\\le a<10$，小数点前面只能留一位不是 $0$ 的数字。" },
    { title: "定 $n$", work: [
        "$2$ 前面的 $0$：小数点前 $1$ 个，小数点后 $7$ 个，一共 $8$ 个",
        "$\\therefore n=8$",
        "$\\therefore0.0000000256=2.56\\times10^{-8}$"], why: "原数比 $1$ 小，所以指数是负的。" }],
  crux: 2,
  end: [2, "$\\therefore0.0000000256=2.56\\times10^{-8}$"],
  options: [
    { key: "A", correct: false, reason: "$2.56\\times10^{-9}=0.00000000256$，比原数多了一个 $0$，是数 $0$ 的时候多数了一个。" },
    { key: "B", correct: false, reason: "$0.256$ 小于 $1$，不符合 $1\\le a<10$。$0.256\\times10^{-9}=0.000000000256$，也不等于原数。" },
    { key: "C", correct: false, reason: "指数写成了 $-8$，但 $0.256$ 小于 $1$，不符合 $1\\le a<10$。$0.256\\times10^{-8}=0.00000000256$，比原数小。" },
    { key: "D", correct: true, reason: "$2.56$ 在 $1$ 和 $10$ 之间，指数 $-8$ 也与 $8$ 个 $0$ 对应。" }],
  check: "把 $2.56$ 的小数点向左移 $8$ 位，得到 $0.0000000256$，和原数一样。",
  pitfalls: ["只数小数点后面的 $0$，漏掉小数点前面的那个 $0$，会得到 $10^{-7}$。"],
  summary: "小于 $1$ 的正数写成科学记数法：$a$ 只留一位整数，指数的数字部分等于第一个非零数字前面 $0$ 的总个数。" },

"4": { answer: "A",
  knowledge: [
    { name: "同底数幂的乘法和除法", content: "$a^m\\cdot a^n=a^{m+n}$，$a^m\\div a^n=a^{m-n}$（$a\\ne0$）。底数相同的幂相乘，指数相加；相除，指数相减。" },
    { name: "幂的乘方", content: "$(a^m)^n=a^{mn}$。一个幂再乘方时，指数相乘。" }],
  keys: [
    { q: "运算结果为 a⁵", m: "把每一项都算出来，看哪一项的指数是 $5$。", at: [
        [1, "$a^2\\cdot a^3=a^{2+3}=a^5$"]] }],
  idea: "先认清每一项是哪种运算，再决定指数是相加、相乘还是相减。",
  steps: [
    { title: "逐项计算", work: [
        "A：$a^2\\cdot a^3=a^{2+3}=a^5$（同底数幂相乘，指数相加）",
        "B：$(a^2)^3=a^{2\\times3}=a^6$（幂的乘方，指数相乘）",
        "C：$a^2$ 与 $a^3$ 不是同类项，不能合并",
        "D：$a^{10}\\div a^2=a^{10-2}=a^8$（同底数幂相除，指数相减）"], why: "四项用的法则不一样，必须先看清运算符号。" }],
  end: [1, "$a^2\\cdot a^3=a^{2+3}=a^5$"],
  options: [
    { key: "A", correct: true, reason: "指数 $2$ 和 $3$ 相加，正好是 $5$。" },
    { key: "B", correct: false, reason: "把幂的乘方当成同底数幂相乘，用 $2+3$ 才会误得 $a^5$。" },
    { key: "C", correct: false, reason: "把加法当成乘法，才会误得 $a^5$。" },
    { key: "D", correct: false, reason: "把指数相减做成 $10\\div2=5$，才会误得 $a^5$。" }],
  pitfalls: ["把 $a^2+a^3$ 写成 $a^5$。相加时只能合并同类项，$a^2$ 和 $a^3$ 的指数不同，不是同类项。"],
  summary: "幂的运算先看符号：相乘指数加，乘方指数乘，相除指数减，加法只能合并同类项。" },

"5": { answer: "C",
  knowledge: [
    { name: "平行线的判定", content: "两条直线被第三条直线所截，同位角相等，或内错角相等，或同旁内角互补，这两条直线就平行。用角的关系证明平行时用。" }],
  keys: [
    { q: "点 E 在 CD 延长线上", m: "$C$、$D$、$E$ 在同一条直线上，所以 $\\angle5$ 和 $\\angle C$ 可以看成直线 $CE$ 截 $BD$、$AC$ 得到的角。", at: [
        ["B", "被直线 $CE$ 截得"]] },
    { q: "不能判定 BD ∥ AC", m: "三项能推出 $BD\\parallel AC$，要找的是推不出来的那一项。", at: [
        [2, "推不出 $BD\\parallel AC$"]] }],
  idea: "对每个条件，先找出两个角是哪两条直线被哪条直线截得的，再看平行的是不是 $BD$ 和 $AC$。",
  steps: [
    { title: "看清 $\\angle3$、$\\angle4$ 的边", work: [
        "$\\angle3$ 是 $\\angle DAB$，两条边是 $AD$ 和 $AB$",
        "$\\angle4$ 是 $\\angle ADC$，两条边是 $AD$ 和 $CD$",
        "$\\therefore\\angle3$、$\\angle4$ 是直线 $AB$、$CD$ 被直线 $AD$ 截得的内错角"], why: "两个角公共的边 $AD$ 是截线，剩下的两条边才是可能平行的直线。" },
    { title: "判断 $\\angle3=\\angle4$ 能推出什么", work: [
        "$\\because\\angle3=\\angle4$",
        "$\\therefore AB\\parallel CD$（内错角相等，两直线平行）",
        "平行的是 $AB$ 和 $CD$，推不出 $BD\\parallel AC$"], why: "题目要的是 $BD$ 和 $AC$，所以要核对平行的是哪两条直线。" }],
  crux: 1,
  end: [2, "推不出 $BD\\parallel AC$"],
  options: [
    { key: "A", correct: true, reason: "$\\angle1$、$\\angle2$ 是直线 $AC$、$BD$ 被直线 $AD$ 截得的内错角，$\\angle1=\\angle2$ 时 $BD\\parallel AC$（内错角相等，两直线平行）。" },
    { key: "B", correct: true, reason: "$\\angle5$、$\\angle C$ 是直线 $BD$、$AC$ 被直线 $CE$ 截得的同位角，$\\angle5=\\angle C$ 时 $BD\\parallel AC$（同位角相等，两直线平行）。" },
    { key: "C", correct: false, reason: "由 $\\angle3=\\angle4$ 只能推出 $AB\\parallel CD$，不能推出 $BD\\parallel AC$。" },
    { key: "D", correct: true, reason: "$\\angle C$、$\\angle BDC$ 是直线 $AC$、$BD$ 被直线 $CD$ 截得的同旁内角，和是 $180^\\circ$ 时 $BD\\parallel AC$（同旁内角互补，两直线平行）。" }],
  pitfalls: ["看到“内错角相等”就认为 $BD\\parallel AC$，没有看清是哪两条直线的内错角，会漏掉 C。"],
  summary: "用角判定平行，先找两个角公共边所在的截线，剩下的两条边才是平行的直线。" },

"6": { answer: "D",
  knowledge: [
    { name: "三角形的角平分线、中线、高", content: "三角形的角平分线、中线、高都是线段。三条角平分线交于三角形内一点；钝角三角形有两条高在三角形外部。" },
    { name: "中线平分面积", content: "三角形的中线把对边分成相等的两段，分成的两个小三角形等底同高，面积相等。" }],
  keys: [
    { q: "角平分线是射线", m: "角的平分线是射线，三角形的角平分线有两个端点，是线段。", at: [
        [1, "三角形的角平分线是线段"]] },
    { q: "三条高都在三角形内部", m: "用直角三角形和钝角三角形检查，只要有一种三角形不成立，这句话就错。", at: [
        [1, "钝角三角形有两条高在三角形外部"]] },
    { goal: true, q: "说法正确的是", m: "先判断四句话的对错，再找正确的组合。" }],
  idea: "把四句话逐句判断，遇到“都”字，就找一种特殊三角形来检查。",
  steps: [
    { title: "逐句判断", work: [
        "①错：三角形的角平分线是线段，两个端点是三角形的顶点和对边上的一点",
        "②对：三条角平分线都在三角形内部，并且交于同一点",
        "③错：钝角三角形有两条高在三角形外部，直角三角形有两条高就是两条直角边",
        "④对：中线把对边分成相等的两段，两个小三角形等底同高，面积相等"], why: "③里有“都”字，锐角、直角、钝角三角形都要想一遍。" }],
  end: [1, "④对"],
  options: [
    { key: "A", correct: false, reason: "①错，把三角形的角平分线和角的平分线弄混了。" },
    { key: "B", correct: false, reason: "③错。只有锐角三角形的三条高才都在三角形内部。" },
    { key: "C", correct: false, reason: "④对，但③错。" },
    { key: "D", correct: true, reason: "②和④两句都对。" }],
  pitfalls: ["只画锐角三角形就认为③对，会错选 B 或 C。钝角三角形两个锐角顶点引出的高，垂足在对边的延长线上。"],
  summary: "判断关于三角形的说法，要用锐角、直角、钝角三角形分别检查。" },

"7": { answer: "A",
  knowledge: [
    { name: "用图象表示变量之间的关系", content: "横坐标是时间，纵坐标是离家的距离：线段上升表示离家越来越远，水平表示停留，下降表示往回走。速度等于路程除以时间。" }],
  keys: [
    { q: "上午 8 时自驾小汽车从家里出发", m: "图象从 $8$ 时开始上升，去的路上用的时间从 $8$ 时算起。", at: [
        [1, "$10-8=2$"]] },
    { q: "图象经过 $(14,180)$ 和 $(15,120)$", src: "题图", m: "$14$ 时到 $15$ 时离家的距离变小，变小的千米数就是回家路上 $1$ 小时走的路程。", at: [
        [2, "$180-120=60$"]] },
    { goal: true, q: "说法中错误的是", m: "四项里有三项说得对，要选说错的一项。" }],
  idea: "分别算出去时的速度和回来的速度，再用回来的速度算到家的时间。",
  steps: [
    { title: "求去时的速度", work: ["从 $8$ 时到 $10$ 时，用时 $10-8=2$（时）", "去时走了 $180$ 千米", "去时的速度：$180\\div2=90$（千米/时）"], why: "$8$ 时到 $10$ 时图象上升，这一段是去景点。" },
    { title: "求回来的速度", work: [
        "从 $14$ 时到 $15$ 时，用时 $15-14=1$（时）",
        "这 $1$ 小时走了 $180-120=60$（千米）",
        "回来的速度：$60\\div1=60$（千米/时）"], why: "$14$ 时以后图象下降，这一段是回家。图上标出了 $15$ 时的距离 $120$ 千米，正好能算速度。" },
    { title: "比较两个速度", work: ["$90\\ne60$，往返速度不相同"], why: "选项 A 说往返速度相同，用算出的两个速度核对。" }],
  crux: 2,
  end: [3, "$90\\ne60$"],
  options: [
    { key: "A", correct: false, reason: "去时的线段比回来的线段更陡，两段的速度不一样。" },
    { key: "B", correct: true, reason: "回来的速度是 $60$ 千米/时，回家要走 $180$ 千米，用时 $180\\div60=3$（时），$14+3=17$，所以 $17$ 时到家。" },
    { key: "C", correct: true, reason: "图象最高处的纵坐标是 $180$，表示景点离家 $180$ 千米。" },
    { key: "D", correct: true, reason: "$10$ 时到 $14$ 时图象是水平线段，离家的距离一直是 $180$ 千米，小汽车停在景点。" }],
  pitfalls: [
    "把 $15$ 时对应的 $120$ 当成回来 $1$ 小时走的路程，得到速度 $120$ 千米/时。$120$ 是 $15$ 时离家还有多远，走过的路程要用 $180-120$ 算。"],
  summary: "看行程图象，先弄清纵坐标表示离哪里多远，再用距离的变化量除以时间求速度。" },

"8": { answer: "C",
  knowledge: [
    { name: "三角形的面积", content: "面积等于 $\\dfrac{1}{2}\\times$ 底 $\\times$ 高。两个三角形的底相等、高也相等时，面积就相等。" },
    { name: "角角边（AAS）", content: "两个角分别相等，并且其中一组等角的对边相等，两个三角形就全等。用来证明两条高相等。" }],
  keys: [
    { q: "在 Rt△ABC 中", m: "只知道 $\\triangle ABC$ 是直角三角形，题目没有说 $AC=BC$，所以 $\\triangle AMG$ 和 $\\triangle BND$ 不一定全等。", at: [
        ["A", "没有说 $AC=BC$"]] },
    { q: "分别以其三边为边向外作正方形", m: "正方形的四条边相等、四个角都是直角，能找到全等三角形。", at: [
        [2, "$\\therefore AG=AC$，$\\angle GAC=\\angle MAB=90^\\circ$"],
        [3, "$\\therefore BD=BC$，$\\angle DBC=\\angle NBA=90^\\circ$"],
        [4, "$\\because AM=AB=BN$"]] },
    { goal: true, q: "△AMG 与 △BND 关系", m: "选项问的是全等和面积大小，先比较面积。" }],
  idea: "$AM$ 和 $BN$ 都等于 $AB$，拿 $AM$、$BN$ 作底。再作出两条高，证明两条高都等于 $AB$ 边上的高 $CQ$。",
  steps: [
    { title: "作出三条高", work: [
        "延长 $MA$，过点 $G$ 作 $GP\\perp MA$ 于点 $P$（图中红色虚线）",
        "延长 $NB$，过点 $D$ 作 $DK\\perp NB$ 于点 $K$（图中蓝色虚线）",
        "过点 $C$ 作 $CQ\\perp AB$ 于点 $Q$（图中绿色虚线）"], why: "比较面积需要底和高。$AM$ 和 $BN$ 都等于 $AB$，底相等，只要再比较 $AM$、$BN$ 上的高 $GP$、$DK$。" },
    { title: "证明 $GP=CQ$", work: [
        "$\\because$ 四边形 $ACFG$、$ABNM$ 是正方形",
        "$\\therefore AG=AC$，$\\angle GAC=\\angle MAB=90^\\circ$（正方形的四条边相等，四个角都是直角）",
        "$\\therefore\\angle PAB=180^\\circ-\\angle MAB=90^\\circ$（平角的定义）",
        "$\\therefore\\angle GAP=90^\\circ-\\angle PAC$，$\\angle CAQ=90^\\circ-\\angle PAC$（$\\angle GAC$ 和 $\\angle PAB$ 都是 $90^\\circ$）",
        "$\\therefore\\angle GAP=\\angle CAQ$（同角的余角相等）",
        "$\\because\\angle GPA=\\angle CQA=90^\\circ$（$GP\\perp MA$，$CQ\\perp AB$），$AG=AC$",
        "$\\therefore\\triangle GAP\\cong\\triangle CAQ$（AAS）",
        "$\\therefore GP=CQ$（全等三角形的对应边相等）"], why: "$AG=AC$，又有两个直角，再找到一组角相等，就能证明 $GP$、$CQ$ 所在的三角形全等。" },
    { title: "证明 $DK=CQ$", work: [
        "$\\because$ 四边形 $BCED$、$ABNM$ 是正方形",
        "$\\therefore BD=BC$，$\\angle DBC=\\angle NBA=90^\\circ$（正方形的四条边相等，四个角都是直角）",
        "$\\therefore\\angle KBA=180^\\circ-\\angle NBA=90^\\circ$（平角的定义）",
        "$\\therefore\\angle DBK=90^\\circ-\\angle KBC$，$\\angle CBQ=90^\\circ-\\angle KBC$（$\\angle DBC$ 和 $\\angle KBA$ 都是 $90^\\circ$）",
        "$\\therefore\\angle DBK=\\angle CBQ$（同角的余角相等）",
        "$\\because\\angle DKB=\\angle CQB=90^\\circ$（$DK\\perp NB$，$CQ\\perp AB$），$BD=BC$",
        "$\\therefore\\triangle DBK\\cong\\triangle CBQ$（AAS）",
        "$\\therefore DK=CQ$（全等三角形的对应边相等）"], why: "右边的正方形 $BCED$ 也有相等的边和直角，可以再用一次 AAS。" },
    { title: "比较面积", work: [
        "$\\because AM=AB=BN$（正方形的四条边相等），$GP=CQ=DK$",
        "$S_{\\triangle AMG}=\\dfrac{1}{2}AM\\cdot GP=\\dfrac{1}{2}AB\\cdot CQ$",
        "$S_{\\triangle BND}=\\dfrac{1}{2}BN\\cdot DK=\\dfrac{1}{2}AB\\cdot CQ$",
        "$\\therefore S_{\\triangle AMG}=S_{\\triangle BND}$"], why: "底和高都换成 $AB$ 和 $CQ$ 以后，两个面积的式子一模一样。" }],
  crux: 1,
  end: [4, "$\\therefore S_{\\triangle AMG}=S_{\\triangle BND}$"],
  options: [
    { key: "A", correct: false, reason: "$AM=BN$，但 $AG=AC$，$BD=BC$。题目没有说 $AC=BC$，这两个三角形不一定全等。" },
    { key: "B", correct: false, reason: "$AG$ 看上去比 $BD$ 长，但 $\\triangle AMG$ 在 $AM$ 上的高和 $\\triangle BND$ 在 $BN$ 上的高一样长。" },
    { key: "C", correct: true, reason: "两个面积都等于 $\\triangle ABC$ 的面积。" },
    { key: "D", correct: false, reason: "只凭图形的样子猜大小，没有比较底和高。" }],
  figures: [
    { svg: "<svg viewBox=\"0 0 400 424\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"122.0,226.0 122.0,396.0 40.4,117.2\" fill=\"#e11d48\" fill-opacity=\"0.15\" stroke=\"none\" stroke-width=\"1.6\"/><polygon points=\"292.0,226.0 292.0,396.0 373.6,164.8\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\" stroke-width=\"1.6\"/><polygon points=\"122.0,226.0 292.0,226.0 292.0,396.0 122.0,396.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><polygon points=\"122.0,226.0 230.8,144.4 149.2,35.6 40.4,117.2\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><polygon points=\"292.0,226.0 230.8,144.4 312.4,83.2 373.6,164.8\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"40.4\" y1=\"117.2\" x2=\"122.0\" y2=\"396.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"373.6\" y1=\"164.8\" x2=\"292.0\" y2=\"396.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"122.0\" y1=\"226.0\" x2=\"122.0\" y2=\"117.2\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"40.4\" y1=\"117.2\" x2=\"122.0\" y2=\"117.2\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"292.0\" y1=\"226.0\" x2=\"292.0\" y2=\"164.8\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"373.6\" y1=\"164.8\" x2=\"292.0\" y2=\"164.8\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"230.8\" y1=\"144.4\" x2=\"230.8\" y2=\"226.0\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M122.0 126.2 L113.0 126.2 L113.0 117.2\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\"/><path d=\"M292.0 173.8 L301.0 173.8 L301.0 164.8\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.3\"/><path d=\"M239.8 226.0 L239.8 217.0 L230.8 217.0\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.3\"/><text x=\"110.0\" y=\"233.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"304.0\" y=\"237.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"232.8\" y=\"134.4\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"109.0\" y=\"405.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><text x=\"305.0\" y=\"405.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">N</text><text x=\"27.4\" y=\"122.2\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><text x=\"145.2\" y=\"28.6\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><text x=\"386.6\" y=\"171.8\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"316.4\" y=\"76.2\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><text x=\"133.0\" y=\"118.2\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P</text><text x=\"281.0\" y=\"166.8\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">K</text><text x=\"230.8\" y=\"245.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">Q</text></svg>", caption: "$\\triangle AMG$ 和 $\\triangle BND$ 的高都等于 $CQ$", legend: [
        { color: "#e11d48", style: "dash", label: "$MA$ 的延长线和高 $GP$" },
        { color: "#2563eb", style: "dash", label: "$NB$ 的延长线和高 $DK$" },
        { color: "#16a34a", style: "dash", label: "$AB$ 边上的高 $CQ$" },
        { color: "#e11d48", style: "fill", label: "$\\triangle AMG$" },
        { color: "#2563eb", style: "fill", label: "$\\triangle BND$" }] }],
  pitfalls: ["看到 $AM=BN$ 和许多直角，就认为两个三角形全等，错选 A。全等还需要 $AG=BD$，也就是 $AC=BC$，题目没有这个条件。"],
  summary: "比较两个三角形的面积，先找相等的底，再作高，用全等证明高相等。" },

"9": { answer: "B",
  knowledge: [
    { name: "角平分线的性质", content: "角平分线上的点到角的两边的距离相等。看到角平分线，又有垂直于两边的线段时用。" },
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方，$a^2+b^2=c^2$，其中 $a$、$b$ 是两条直角边，$c$ 是斜边。" }],
  keys: [
    { q: "∠C = 90°，AC = 6，AB = 10", m: "直角三角形知道一条直角边和斜边，用勾股定理求另一条直角边 $BC$。", at: [
        [1, "$BC^2=AB^2-AC^2=10^2-6^2=64$"]] },
    { q: "两弧在 ∠CAB 的内部相交于点 P", m: "这是用尺规作角平分线的方法，射线 $AP$ 平分 $\\angle CAB$。", at: [
        [2, "$AD$ 平分 $\\angle CAB$"],
        ["A", "$AP$ 平分 $\\angle CAB$"]] },
    { q: "DE ⊥ AB", m: "$DE$ 是点 $D$ 到 $AB$ 的距离，也是 $\\triangle ABD$ 在 $AB$ 边上的高。", at: [
        [2, "$DE\\perp AB$"],
        [
          3,
          "$\\dfrac{1}{2}\\times6\\times CD+\\dfrac{1}{2}\\times10\\times DE=\\dfrac{1}{2}\\times6\\times8$"]] },
    { goal: true, q: "结论不成立的是", m: "三项成立，要选不成立的一项。" }],
  idea: "由作图知道 $AD$ 是角平分线，得 $CD=DE$。再用面积求出 $CD$，最后用勾股定理求 $AD$。",
  steps: [
    { title: "求 $BC$", work: ["$BC^2=AB^2-AC^2=10^2-6^2=64$（勾股定理）", "$\\therefore BC=8$"], why: "后面要用 $\\triangle ABC$ 的面积，需要两条直角边 $AC$、$BC$。" },
    { title: "得到 $CD=DE$", work: [
        "由作图知，$AD$ 平分 $\\angle CAB$",
        "$\\because DC\\perp AC$（$\\angle C=90^\\circ$），$DE\\perp AB$（题目的条件）",
        "$\\therefore CD=DE$（角平分线上的点到角的两边的距离相等）"], why: "有角平分线，又有两条垂线段，就想到角平分线的性质。" },
    { title: "用面积求 $CD$", work: [
        "$S_{\\triangle ACD}+S_{\\triangle ABD}=S_{\\triangle ABC}$",
        "$\\dfrac{1}{2}\\times6\\times CD+\\dfrac{1}{2}\\times10\\times DE=\\dfrac{1}{2}\\times6\\times8$",
        "把 $DE$ 换成 $CD$：$3CD+5CD=24$",
        "$8CD=24$",
        "$CD=3$"], why: "$CD$、$DE$ 是两个小三角形的高，两个小三角形拼成 $\\triangle ABC$，用面积可以列方程。" },
    { title: "求 $AD$", work: [
        "在 $\\text{Rt}\\triangle ACD$ 中，$AD^2=AC^2+CD^2=6^2+3^2=45$（勾股定理）",
        "$\\therefore AD=\\sqrt{45}$，不等于 $\\sqrt{75}$，B 不成立"], why: "$AC$、$CD$ 都知道了，$AD$ 是 $\\text{Rt}\\triangle ACD$ 的斜边。" }],
  crux: 3,
  end: [4, "$\\therefore AD=\\sqrt{45}$"],
  options: [
    { key: "A", correct: true, reason: "由作图知，$AP$ 平分 $\\angle CAB$，点 $D$ 在射线 $AP$ 上，所以 $\\angle CAD=\\angle BAD$。" },
    { key: "B", correct: false, reason: "把 $\\angle ADB$ 当成直角，用 $BD=8-3=5$ 算 $\\sqrt{10^2-5^2}$，才会得到 $\\sqrt{75}$。题目没有 $AD\\perp BC$。" },
    { key: "C", correct: true, reason: "$CD$ 和 $DE$ 是角平分线上的点 $D$ 到 $AC$、$AB$ 的距离，所以相等。" },
    { key: "D", correct: true, reason: "$\\triangle ACD$ 和 $\\triangle ABD$ 分别以 $AC$、$AB$ 为底，高 $CD=DE$，面积比就是 $AC:AB=6:10=3:5$。" }],
  pitfalls: ["把 $D$ 当成 $BC$ 的中点，取 $CD=4$，会得到 $AD=\\sqrt{52}$。角平分线不一定经过对边的中点。"],
  summary: "直角三角形里有角平分线，先得到两条垂线段相等，再用面积列方程求出垂线段的长。" },

"10": { answer: "B",
  knowledge: [
    { name: "等角对等边", content: "一个三角形中有两个角相等，这两个角所对的边也相等。由角相等推出边相等时用。" },
    { name: "等腰三角形三线合一", content: "等腰三角形底边上的高，也是底边上的中线和顶角的平分线。" },
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。只知道一条直角边时，可以设未知数列方程。" }],
  keys: [
    { q: "等腰三角形 ABC", m: "$AB=AC$，所以 $\\angle B=\\angle C$。", at: [
        [1, "$\\because AB=AC$"]] },
    { q: "沿垂线段 AD，DE 进行剪切", m: "$AD\\perp BC$，$DE\\perp AC$，三角形①、②、③都是直角三角形，斜边依次是 $AB$、$AD$、$CD$。", at: [
        [1, "$AD\\perp BC$"],
        [3, "$AP=AD$"]] },
    { q: "EC 与 BD 共线", m: "图 2 中点 $C$ 在 $BD$ 上，$\\angle C$ 和 $\\angle B$ 成了 $\\triangle PCB$ 的两个角。", at: [
        [2, "$\\because\\angle PCB=\\angle PBC$"]] },
    { q: "BD = 5", m: "$BD$ 是 $\\text{Rt}\\triangle ABD$ 的直角边，图 1 中 $CD$ 也等于 $5$。", at: [
        [1, "$\\therefore CD=BD=5$"],
        [4, "$x^2=\\left(x-\\dfrac{5}{2}\\right)^2+5^2$"]] },
    { goal: true, q: "AB 的长为", m: "把 $AB$ 分成 $AP$ 和 $PB$ 两段。" }],
  idea: "在图 2 中把 $AB$ 分成 $AP$ 和 $PB$。$AP$ 就是图 1 的 $AD$，$PB$ 是三角形③斜边的一半，最后用勾股定理列方程。",
  steps: [
    { title: "看图 1 中相等的边和角", work: [
        "$\\because AB=AC$，$AD\\perp BC$",
        "$\\therefore CD=BD=5$（等腰三角形三线合一）",
        "$\\angle C=\\angle B$（等边对等角）"], why: "剪开再拼放，每一块的边长和角度都不变，所以先在图 1 里找相等的量。" },
    { title: "在图 2 中求 $PB$", work: [
        "图 2 中 $P$ 是三角形③的斜边与 $AB$ 的交点。设三角形③最上面的顶点为 $F$（图中红色字母），$CF$ 就是图 1 的 $CD$，所以 $CF=5$",
        "$\\because\\angle PCB=\\angle PBC$（就是图 1 中相等的 $\\angle C$ 和 $\\angle B$）",
        "$\\therefore PC=PB$（等角对等边）",
        "$\\because\\angle CBF=90^\\circ$（图 1 中 $DE\\perp AC$，剪开后仍是直角）",
        "$\\therefore\\angle PBF=90^\\circ-\\angle PBC$（$\\angle PBF$ 与 $\\angle PBC$ 的和是 $90^\\circ$）",
        "$\\angle F=90^\\circ-\\angle PCB$（直角三角形的两个锐角互余）",
        "$\\therefore\\angle PBF=\\angle F$（等角的余角相等）",
        "$\\therefore PF=PB$（等角对等边）",
        "$\\therefore PB=PC=PF=\\dfrac{1}{2}CF=\\dfrac{5}{2}$"], why: "$\\angle C=\\angle B$ 在图 2 中落在同一个 $\\triangle PCB$ 里，提醒我们用等角对等边。" },
    { title: "用 $AB$ 表示 $AD$", work: [
        "图 2 中三角形②的斜边 $AP$ 就是图 1 的 $AD$，所以 $AP=AD$",
        "$\\therefore AD=AP=AB-PB=AB-\\dfrac{5}{2}$"], why: "$\\text{Rt}\\triangle ABD$ 里 $AD$、$AB$ 都不知道，要先找出 $AD$ 和 $AB$ 的关系。" },
    { title: "用勾股定理列方程", work: [
        "设 $AB=x$，则 $AD=x-\\dfrac{5}{2}$",
        "$x^2=\\left(x-\\dfrac{5}{2}\\right)^2+5^2$（$\\text{Rt}\\triangle ABD$ 中，$AB^2=AD^2+BD^2$）",
        "$x^2=x^2-5x+\\dfrac{25}{4}+25$",
        "$5x=\\dfrac{125}{4}$",
        "$x=\\dfrac{25}{4}$",
        "$\\therefore AB=\\dfrac{25}{4}$"], why: "$BD=5$ 已知，$AD$ 又能用 $AB$ 表示，三条边里只剩一个未知数。" }],
  crux: 2,
  end: [4, "$\\therefore AB=\\dfrac{25}{4}$"],
  options: [
    { key: "A", correct: false, reason: "$\\dfrac{15}{4}$ 是 $AD$ 的长，求出 $AD$ 后忘了再加 $PB$。" },
    { key: "B", correct: true, reason: "$AP=\\dfrac{15}{4}$，$PB=\\dfrac{5}{2}$，加起来是 $\\dfrac{25}{4}$。" },
    { key: "C", correct: false, reason: "把 $AD$ 当成 $\\dfrac{5}{2}$，用 $\\sqrt{5^2+\\left(\\dfrac{5}{2}\\right)^2}$ 才会得到这个数。$\\dfrac{5}{2}$ 是 $PB$ 的长。" },
    { key: "D", correct: false, reason: "把 $AD$ 当成 $3$，用 $\\sqrt{5^2+3^2}$ 才会得到 $\\sqrt{34}$，题目没有 $AD=3$ 这个条件。" }],
  check: "$AB=\\dfrac{25}{4}$ 时，$AD=\\dfrac{25}{4}-\\dfrac{5}{2}=\\dfrac{15}{4}$。$AD^2+BD^2=\\dfrac{225}{16}+25=\\dfrac{625}{16}$，正好等于 $AB^2$。",
  figures: [
    { svg: "<svg viewBox=\"0 0 380 290\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"214.0,163.0 98.0,250.0 330.0,250.0\" fill=\"#e11d48\" fill-opacity=\"0.15\" stroke=\"none\" stroke-width=\"1.6\"/><polygon points=\"40.0,32.5 40.0,250.0 330.0,250.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"40.0\" y1=\"32.5\" x2=\"214.0\" y2=\"32.5\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"214.0\" y1=\"32.5\" x2=\"214.0\" y2=\"163.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"330.0\" y1=\"250.0\" x2=\"330.0\" y2=\"76.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"40.0\" y1=\"32.5\" x2=\"214.0\" y2=\"163.0\" stroke=\"#2563eb\" stroke-width=\"2.4\"/><line x1=\"40.0\" y1=\"32.5\" x2=\"40.0\" y2=\"250.0\" stroke=\"#2563eb\" stroke-width=\"2.4\"/><line x1=\"214.0\" y1=\"163.0\" x2=\"330.0\" y2=\"250.0\" stroke=\"#e11d48\" stroke-width=\"2.4\"/><line x1=\"98.0\" y1=\"250.0\" x2=\"214.0\" y2=\"163.0\" stroke=\"#e11d48\" stroke-width=\"2.4\"/><line x1=\"214.0\" y1=\"163.0\" x2=\"330.0\" y2=\"76.0\" stroke=\"#e11d48\" stroke-width=\"2.4\"/><path d=\"M40.0 240.0 L50.0 240.0 L50.0 250.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><path d=\"M204.0 32.5 L204.0 42.5 L214.0 42.5\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><path d=\"M320.0 250.0 L320.0 240.0 L330.0 240.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><path d=\"M118.0 250.0 A20 20 0 0 0 114.0 238.0\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><path d=\"M310.0 250.0 A20 20 0 0 1 314.0 238.0\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"269.0\" y1=\"210.5\" x2=\"275.0\" y2=\"202.5\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"159.0\" y1=\"210.5\" x2=\"153.0\" y2=\"202.5\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"275.0\" y1=\"123.5\" x2=\"269.0\" y2=\"115.5\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><text x=\"28.0\" y=\"33.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"30.0\" y=\"267.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"98.0\" y=\"269.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"214.0\" y=\"184.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><text x=\"340.0\" y=\"269.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B(E)</text><text x=\"340.0\" y=\"75.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">F</text><text x=\"100.9\" y=\"156.4\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"15\" fill=\"#1f2937\">①</text><text x=\"158.9\" y=\"78.1\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"15\" fill=\"#1f2937\">②</text><text x=\"292.3\" y=\"165.1\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"15\" fill=\"#1f2937\">③</text></svg>", caption: "图 2 中 $AB=AP+PB$，$P$ 是 $CF$ 的中点", legend: [
        { color: "#e11d48", style: "solid", label: "$PB=PC=PF=\\dfrac{5}{2}$" },
        { color: "#2563eb", style: "solid", label: "$AP=AD$" },
        { color: "#16a34a", style: "mark", label: "$\\angle PCB=\\angle PBC$" },
        { color: "#e11d48", style: "fill", label: "$\\triangle PCB$，两个底角相等" }] }],
  pitfalls: ["把图 2 中的 $CB$ 当成 $5$。图 2 中的 $CB$ 是图 1 的 $CE$，长度不是 $5$；等于 $5$ 的是整条 $BD$ 和斜边 $CF$。"],
  summary: "剪拼问题先找剪开前后不变的边和角，再把要求的线段分成几段，用勾股定理列方程。" },

"11": { answer: "$\\dfrac{9}{4}$",
  knowledge: [
    { name: "算术平方根", content: "如果一个正数 $x$ 的平方等于 $a$，正数 $x$ 就叫做 $a$ 的算术平方根，记作 $\\sqrt{a}$。正数的算术平方根只有一个，是正数。" }],
  keys: [
    { q: "算术平方根", m: "只取正的那一个，答案前面不写 $\\pm$。", at: [
        [1, "$\\because\\dfrac{9}{4}>0$"]] }],
  idea: "找一个正数，使平方等于 $\\dfrac{81}{16}$，分子、分母分别找。",
  steps: [
    { title: "找平方等于 $\\dfrac{81}{16}$ 的正数", work: [
        "$\\because 9^2=81$，$4^2=16$",
        "$\\therefore\\left(\\dfrac{9}{4}\\right)^2=\\dfrac{81}{16}$",
        "$\\because\\dfrac{9}{4}>0$",
        "$\\therefore\\sqrt{\\dfrac{81}{16}}=\\dfrac{9}{4}$（算术平方根的定义）"], why: "分数的平方，就是分子、分母分别平方，所以分开找 $81$ 和 $16$ 是谁的平方。" }],
  end: [1, "$\\therefore\\sqrt{\\dfrac{81}{16}}=\\dfrac{9}{4}$"],
  pitfalls: [
    "写成 $\\pm\\dfrac{9}{4}$。$\\pm\\dfrac{9}{4}$ 是 $\\dfrac{81}{16}$ 的平方根，算术平方根只有正的 $\\dfrac{9}{4}$。"],
  summary: "求分数的算术平方根，分子、分母分别开方，结果只取正数。" },

"12": { answer: "$\\dfrac{1}{3}$",
  knowledge: [
    { name: "转盘中的概率", content: "指针落在某个扇形的概率，等于这个扇形的圆心角度数除以 $360^\\circ$。" }],
  keys: [
    { q: "圆心角度数分别为 150°，90°", m: "三个扇形的圆心角合起来是 $360^\\circ$，减去红、蓝两个，就是黄色扇形的圆心角。", at: [
        [1, "$360^\\circ-150^\\circ-90^\\circ=120^\\circ$"]] },
    { goal: true, q: "落在黄色区域的概率", m: "看黄色扇形占整个圆的几分之几。" }],
  idea: "先求黄色扇形的圆心角，再除以 $360^\\circ$。",
  steps: [
    { title: "求黄色扇形的圆心角", work: ["$360^\\circ-150^\\circ-90^\\circ=120^\\circ$"], why: "题目没有给黄色扇形的度数，要用整个圆减去另外两个扇形。" },
    { title: "求概率", work: ["落在黄色区域的概率：$\\dfrac{120}{360}=\\dfrac{1}{3}$"], why: "扇形越大，指针落在里面的可能性越大，所以用圆心角的比表示概率。" }],
  crux: 1,
  end: [2, "$\\dfrac{120}{360}=\\dfrac{1}{3}$"],
  pitfalls: ["看到有红、黄、蓝三种颜色就直接写 $\\dfrac{1}{3}$。本题结果碰巧相同，但理由不对：三个扇形不一样大，要用圆心角来算。"],
  summary: "转盘求概率，用所求扇形的圆心角除以 $360^\\circ$。" },

"13": { answer: "$10$",
  knowledge: [
    { name: "三角形的角平分线", content: "三角形的角平分线把一个内角分成两个相等的角。" },
    { name: "直角三角形的两个锐角互余", content: "直角三角形中，两个锐角的和是 $90^\\circ$。知道一个锐角，就能求另一个。" }],
  keys: [
    { q: "AE 是 △ABC 的角平分线", m: "$AE$ 平分 $\\angle BAC$，$\\angle CAE$ 是 $\\angle BAC$ 的一半。", at: [
        [1, "$\\therefore\\angle CAE=\\dfrac{1}{2}\\angle BAC$"]] },
    { q: "AD ⊥ BC", m: "$\\triangle ADC$ 是直角三角形，$\\angle CAD$ 与 $\\angle C$ 互余。", at: [
        [2, "$\\therefore\\angle ADC=90^\\circ$"]] },
    { q: "∠BAC = 120°，∠C = 40°", m: "$120^\\circ$ 用来求 $\\angle CAE$，$40^\\circ$ 用来求 $\\angle CAD$。", at: [
        [1, "$\\angle CAE=\\dfrac{1}{2}\\times120^\\circ=60^\\circ$"],
        [2, "$\\therefore\\angle CAD=90^\\circ-\\angle C=90^\\circ-40^\\circ=50^\\circ$"]] },
    { goal: true, q: "∠DAE 的度数", m: "$\\angle DAE$ 是 $\\angle CAE$ 与 $\\angle CAD$ 的差。" }],
  idea: "从图上看，$\\angle CAE$ 由 $\\angle CAD$ 和 $\\angle DAE$ 组成。先求 $\\angle CAE$ 和 $\\angle CAD$，再相减。",
  steps: [
    { title: "求 $\\angle CAE$", work: [
        "$\\because AE$ 平分 $\\angle BAC$",
        "$\\therefore\\angle CAE=\\dfrac{1}{2}\\angle BAC$（角平分线的定义）",
        "$\\angle CAE=\\dfrac{1}{2}\\times120^\\circ=60^\\circ$"], why: "已知 $\\angle BAC$ 和角平分线，可以马上求出一半的角。" },
    { title: "求 $\\angle CAD$", work: [
        "$\\because AD\\perp BC$",
        "$\\therefore\\angle ADC=90^\\circ$",
        "$\\therefore\\angle CAD=90^\\circ-\\angle C=90^\\circ-40^\\circ=50^\\circ$（直角三角形的两个锐角互余）"], why: "已知 $\\angle C=40^\\circ$，而 $\\angle C$ 正好在 $\\text{Rt}\\triangle ADC$ 里。" },
    { title: "求 $\\angle DAE$", work: ["$\\angle DAE=\\angle CAE-\\angle CAD=60^\\circ-50^\\circ=10^\\circ$"], why: "$AD$ 在 $\\angle CAE$ 的内部，所以用减法。" }],
  crux: 2,
  end: [3, "$\\angle DAE=\\angle CAE-\\angle CAD=60^\\circ-50^\\circ=10^\\circ$"],
  check: "换到左边算：$\\angle B=180^\\circ-120^\\circ-40^\\circ=20^\\circ$，$\\angle BAD=90^\\circ-20^\\circ=70^\\circ$，$\\angle BAE=60^\\circ$，$70^\\circ-60^\\circ=10^\\circ$，结果一样。",
  pitfalls: ["把高 $AD$ 当成角平分线，或者把 $AE$ 当成高，会找错角。先在图上分别标出直角和相等的角。"],
  summary: "求同一个顶点引出的角平分线与高的夹角，先分别求角平分线、高与同一条边的夹角，再把两个角相减。" },

"14": { answer: "$\\dfrac{2}{3}$",
  knowledge: [
    { name: "三角形的三边关系", content: "三角形任意两边的和大于第三边。等腰三角形分情况求出边长后，用这个关系检查能不能搭成三角形。" },
    { name: "等腰三角形的边", content: "等腰三角形相等的两条边叫腰，另一条边叫底边。周长等于底边加两条腰。" }],
  keys: [
    { q: "底边长与其腰长的比值", m: "优美比等于底边长除以腰长，底边在前，腰在后。", at: [
        [3, "$\\dfrac{4}{6}=\\dfrac{2}{3}$"]] },
    { q: "周长为 16", m: "两条腰加底边等于 $16$，知道一种边就能求另一种边。", at: [
        [1, "$16-4-4=8$"],
        [2, "$(16-4)\\div2=6$"]] },
    { q: "其中一边长为 4", m: "没有说 $4$ 是腰还是底边，两种情况都要算。", at: [
        [1, "腰长是 $4$"],
        [2, "底边长是 $4$"]] },
    { goal: true, q: "它的“优美比”", m: "先确定底边长和腰长。" }],
  idea: "分 $4$ 是腰长、$4$ 是底边长两种情况求三边，用三边关系去掉搭不成三角形的一种，再求比值。",
  steps: [
    { title: "情况一：$4$ 是腰长", work: [
        "两条腰长是 $4$，底边长：$16-4-4=8$",
        "$\\because4+4=8$，两条腰的和等于底边",
        "$\\therefore$ 不能搭成三角形（三角形两边的和大于第三边），舍去"], why: "题目只说一边长为 $4$，所以先假设 $4$ 是腰长。" },
    { title: "情况二：$4$ 是底边长", work: [
        "底边长是 $4$，腰长：$(16-4)\\div2=6$",
        "$\\because4+6>6$，$6+6>4$",
        "$\\therefore$ 能搭成三角形（三角形两边的和大于第三边）"], why: "两种情况都要检查三边关系，不能漏。" },
    { title: "求优美比", work: ["优美比：$\\dfrac{4}{6}=\\dfrac{2}{3}$"], why: "题目规定优美比是底边长与腰长的比值。" }],
  crux: 1,
  end: [3, "$\\dfrac{4}{6}=\\dfrac{2}{3}$"],
  figures: [
    { svg: "<svg viewBox=\"0 0 420 214\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"30.0\" y1=\"150.0\" x2=\"190.0\" y2=\"150.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"30.0\" y1=\"139.0\" x2=\"110.0\" y2=\"139.0\" stroke=\"#e11d48\" stroke-width=\"2.4\"/><line x1=\"110.0\" y1=\"139.0\" x2=\"190.0\" y2=\"139.0\" stroke=\"#2563eb\" stroke-width=\"2.4\"/><circle cx=\"30.0\" cy=\"139.0\" r=\"2.8\" fill=\"#e11d48\"/><circle cx=\"110.0\" cy=\"139.0\" r=\"2.8\" fill=\"#1f2937\"/><circle cx=\"190.0\" cy=\"139.0\" r=\"2.8\" fill=\"#2563eb\"/><polygon points=\"280.0,150.0 360.0,150.0 320.0,36.9\" fill=\"#16a34a\" fill-opacity=\"0.15\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"70.0\" y=\"130.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#e11d48\">4</text><text x=\"150.0\" y=\"130.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#2563eb\">4</text><text x=\"110.0\" y=\"169.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\">8</text><text x=\"288.0\" y=\"96.4\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\">6</text><text x=\"352.0\" y=\"96.4\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\">6</text><text x=\"320.0\" y=\"169.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\">4</text><text x=\"110.0\" y=\"201.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">腰是 4：搭不成三角形</text><text x=\"320.0\" y=\"201.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">底边是 4：能搭成</text></svg>", caption: "两种情况的三条边", legend: [
        { color: "#e11d48", style: "solid", label: "情况一的一条腰，长 $4$" },
        { color: "#2563eb", style: "solid", label: "情况一的另一条腰，长 $4$，两条腰放平正好盖住底边 $8$" },
        { color: "#16a34a", style: "fill", label: "情况二：腰长 $6$，底边长 $4$" }] }],
  pitfalls: ["没有检查三边关系，把腰长 $4$、底边长 $8$ 也算进去，多写出一个答案 $2$。", "把比写反，得到 $\\dfrac{3}{2}$。优美比是底边长除以腰长。"],
  summary: "等腰三角形只给一边长，要分腰和底边两种情况，再用三边关系检查。" },

"15": { answer: "$\\dfrac{72}{5}$",
  knowledge: [
    { name: "等腰三角形三线合一", content: "等腰三角形顶角的平分线，也是底边上的高和中线，所以顶角平分线所在的直线垂直平分底边。" },
    { name: "线段垂直平分线的性质", content: "线段垂直平分线上的点到线段两个端点的距离相等。用来把一条线段换成另一条等长的线段。" },
    { name: "垂线段最短", content: "直线外一点与直线上各点连接的所有线段中，垂线段最短。" }],
  keys: [
    { q: "AB = AC = 15", m: "$\\triangle ABC$ 是等腰三角形，可以用三线合一。求 $BQ$ 时，底边 $AC$ 的长是 $15$。", at: [
        [1, "$\\because AB=AC$"],
        [4, "$\\therefore\\dfrac{1}{2}\\times18\\times12=\\dfrac{1}{2}\\times15\\times BQ$"]] },
    { q: "BC = 18", m: "一半 $BD$ 是 $9$，可以求高 $AD$。", at: [
        [3, "$BD=\\dfrac{1}{2}BC=9$"]] },
    { q: "AD 是 ∠BAC 的平分线", m: "$AD$ 垂直平分 $BC$，$AD$ 上的点 $P$ 到 $B$、$C$ 的距离相等。", at: [
        [1, "$AD$ 平分 $\\angle BAC$"]] },
    { q: "P，Q 分别是 AD 和 AC 上的动点", m: "两个点都能动，要让 $P$ 和 $Q$ 都选在最好的位置。", at: [
        [2, "点 $P$ 在 $BQ$ 上时取等号"],
        [2, "当 $BQ\\perp AC$ 时，$BQ$ 最短"]] },
    { goal: true, q: "PC + PQ 的最小值", m: "把 $PC$ 换成 $PB$，折线 $PC+PQ$ 就变成从 $B$ 到 $Q$ 的路线。" }],
  idea: "先把 $PC$ 换成等长的 $PB$，$PC+PQ$ 就变成 $PB+PQ$。$PB+PQ$ 最短时是点 $B$ 到 $AC$ 的垂线段，再用面积求垂线段的长。",
  steps: [
    { title: "把 $PC$ 换成 $PB$", work: [
        "$\\because AB=AC$，$AD$ 平分 $\\angle BAC$",
        "$\\therefore AD\\perp BC$，$BD=CD$（等腰三角形三线合一）",
        "连接 $PB$（图中红色虚线 $BQ$ 上的一段），点 $P$ 在 $BC$ 的垂直平分线 $AD$ 上",
        "$\\therefore PB=PC$（线段垂直平分线上的点到线段两个端点的距离相等）",
        "$\\therefore PC+PQ=PB+PQ$"], why: "$C$ 和 $Q$ 在 $AD$ 的同一侧，折线拉不直。换成 $AD$ 另一侧的点 $B$，折线就能拉直。" },
    { title: "找最短的位置", work: [
        "$PB+PQ\\ge BQ$（两点之间，线段最短），点 $P$ 在 $BQ$ 上时取等号，也就是 $PB+PQ=BQ$",
        "点 $Q$ 在 $AC$ 上移动，当 $BQ\\perp AC$ 时，$BQ$ 最短（垂线段最短）",
        "$\\therefore PC+PQ$ 的最小值就是 $AC$ 边上的高 $BQ$ 的长"], why: "先固定 $Q$，让 $P$ 移到最好的位置；再移动 $Q$，让 $BQ$ 最短。" },
    { title: "求 $AD$", work: [
        "$BD=\\dfrac{1}{2}BC=9$",
        "在 $\\text{Rt}\\triangle ABD$ 中，$AD^2=AB^2-BD^2=15^2-9^2=144$（勾股定理）",
        "$\\therefore AD=12$"], why: "要用面积求 $BQ$，先要知道 $\\triangle ABC$ 的面积，$BC$ 边上的高 $AD$ 最容易求。" },
    { title: "用面积求 $BQ$", work: [
        "$\\because S_{\\triangle ABC}=\\dfrac{1}{2}BC\\cdot AD=\\dfrac{1}{2}AC\\cdot BQ$",
        "$\\therefore\\dfrac{1}{2}\\times18\\times12=\\dfrac{1}{2}\\times15\\times BQ$",
        "$108=\\dfrac{15}{2}BQ$",
        "$BQ=\\dfrac{72}{5}$",
        "$\\therefore PC+PQ$ 的最小值是 $\\dfrac{72}{5}$"], why: "同一个三角形，用 $BC$ 作底和用 $AC$ 作底，算出的面积相等。" }],
  crux: 1,
  end: [4, "$\\therefore PC+PQ$ 的最小值是 $\\dfrac{72}{5}$"],
  figures: [
    { svg: "<svg viewBox=\"0 0 390 372\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"30.0,340.0 352.5,340.0 120.3,30.4\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"30.0\" y1=\"340.0\" x2=\"236.4\" y2=\"185.2\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"120.3\" y1=\"30.4\" x2=\"120.3\" y2=\"272.3\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"352.5\" y1=\"340.0\" x2=\"55.3\" y2=\"253.3\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M228.4 191.2 L222.4 183.2 L230.4 177.2\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><path d=\"M58.1 243.7 L67.7 246.5 L64.9 256.1\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\"/><line x1=\"115.3\" y1=\"151.3\" x2=\"125.3\" y2=\"151.3\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"237.8\" y1=\"301.3\" x2=\"235.0\" y2=\"310.9\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><text x=\"18.0\" y=\"351.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"364.5\" y=\"351.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"118.3\" y=\"22.4\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"249.4\" y=\"187.2\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"42.3\" y=\"258.3\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">Q</text><text x=\"123.3\" y=\"293.3\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text></svg>", caption: "$BQ\\perp AC$ 且 $P$ 在 $BQ$ 上时，$PC+PQ$ 最小", legend: [
        { color: "#e11d48", style: "dash", label: "垂线段 $BQ$，长度就是最小值" },
        { color: "#2563eb", style: "mark", label: "$PB=PC$" }] }],
  pitfalls: [
    "求出 $AD=12$ 就当成答案。$AD$ 是 $BC$ 边上的高，最小值是 $AC$ 边上的高 $BQ$。",
    "只想到 $PQ\\perp AC$，没有把 $PC$ 换成 $PB$，就找不到点 $P$ 的位置。"],
  summary: "求两条线段和的最小值，先用垂直平分线把同侧的点换到另一侧，再用垂线段最短。" },

"16": { answer: "（1）$\\sqrt{3}+2$；（2）$-3x^7y^3$；（3）$ab+3b^2$；（4）$1$",
  knowledge: [
    { name: "零指数幂和负整数指数幂", content: "$a^0=1$，$a^{-n}=\\dfrac{1}{a^n}$（$a\\ne0$，$n$ 是正整数）。分数的负指数幂，可以先把分数倒过来，再把指数变成正的。" },
    { name: "积的乘方和单项式乘除", content: "$(ab)^n=a^nb^n$，每个因数都要乘方。单项式相乘除，系数、相同字母的幂分别相乘除。" },
    { name: "平方差公式", content: "$(a+b)(a-b)=a^2-b^2$。两个数一个比整数多 $1$、一个比同一个整数少 $1$ 时，可以用来简便计算。" }],
  keys: [
    { q: "|1 - √3|", m: "$\\sqrt{3}$ 比 $1$ 大，$1-\\sqrt{3}$ 是负数，去掉绝对值要变成 $\\sqrt{3}-1$。", at: [
        [1, "$|1-\\sqrt{3}|=\\sqrt{3}-1$"]] },
    { q: "(1/2)⁻²", m: "负指数表示倒数，结果是正数。", at: [
        [1, "$\\left(\\dfrac{1}{2}\\right)^{-2}=2^2=4$"]] },
    { q: "(-3x³y)³", m: "括号里的 $-3$、$x^3$、$y$ 都要三次方。", at: [
        [2, "$(-3x^3y)^3=(-3)^3x^9y^3=-27x^9y^3$"]] },
    { q: "- 2a(a - 4b)", m: "前面是减号，去括号时每一项都要变号。", at: [
        [3, "$=2a^2-7ab+3b^2-2a^2+8ab$"]] },
    { q: "用乘法公式计算", m: "$2024$ 和 $2026$ 分别比 $2025$ 少 $1$、多 $1$，用平方差公式。", at: [
        [4, "$2024\\times2026=(2025-1)\\times(2025+1)$"]] }],
  idea: "四个小题都先算乘方、乘除，最后算加减。先把每一部分单独算好，再合起来。",
  steps: [
    { title: "第（1）题", work: [
        "$|1-\\sqrt{3}|=\\sqrt{3}-1$（$1-\\sqrt{3}$ 是负数，负数的绝对值是这个负数的相反数）",
        "$(\\pi-4)^0=1$（不等于 $0$ 的数的零次幂是 $1$）",
        "$\\left(\\dfrac{1}{2}\\right)^{-2}=2^2=4$（负整数指数幂）",
        "$\\sqrt[3]{-8}=-2$（因为 $(-2)^3=-8$）",
        "原式 $=\\sqrt{3}-1+1+4-2$",
        "$=\\sqrt{3}+2$"], why: "四个数用到四种不同的规则，分开算不容易乱。" },
    { title: "第（2）题", work: [
        "$(-3x^3y)^3=(-3)^3x^9y^3=-27x^9y^3$（积的乘方）",
        "$-27x^9y^3\\div(3x^2)=-9x^7y^3$（单项式除以单项式）",
        "$3x^6y^2\\cdot2xy=6x^7y^3$（单项式乘单项式）",
        "原式 $=-9x^7y^3+6x^7y^3$",
        "$=-3x^7y^3$（合并同类项）"], why: "有乘方、乘除、加法，按先乘方，再乘除，最后加减的顺序做。" },
    { title: "第（3）题", work: [
        "$(2a-b)(a-3b)=2a^2-6ab-ab+3b^2=2a^2-7ab+3b^2$（多项式乘多项式）",
        "$2a(a-4b)=2a^2-8ab$（单项式乘多项式）",
        "原式 $=2a^2-7ab+3b^2-(2a^2-8ab)$",
        "$=2a^2-7ab+3b^2-2a^2+8ab$",
        "$=ab+3b^2$（合并同类项）"], why: "后面一个乘积前是减号，先给这个乘积加上括号，再去括号，符号不容易错。" },
    { title: "第（4）题", work: [
        "$2024\\times2026=(2025-1)\\times(2025+1)$",
        "$=2025^2-1$（平方差公式）",
        "原式 $=2025^2-(2025^2-1)$",
        "$=2025^2-2025^2+1$",
        "$=1$"], why: "题目要求用乘法公式，式子里又有 $2025^2$，所以把 $2024$ 和 $2026$ 都用 $2025$ 表示。" }],
  crux: 4,
  end: [4, "$=1$"],
  check: "第（3）题取 $a=1$，$b=1$：原式 $=(2-1)\\times(1-3)-2\\times(1-4)=-2+6=4$，化简结果 $ab+3b^2=1+3=4$，两边一样。",
  pitfalls: [
    "第（1）题把 $\\left(\\dfrac{1}{2}\\right)^{-2}$ 写成 $\\dfrac{1}{4}$ 或 $-4$。负指数是取倒数，不是变成负数。",
    "第（4）题写成 $2025^2-2025^2-1=-1$，是去括号时忘了把 $-1$ 变成 $+1$。"],
  summary: "混合运算先定顺序，每一部分单独算好，减号后面的式子先加括号再去括号。" },

"17": { answer: "化简得 $x-2y$；求值得 $-4$",
  knowledge: [
    { name: "乘法公式", content: "平方差公式 $(a+b)(a-b)=a^2-b^2$；完全平方公式 $(a-b)^2=a^2-2ab+b^2$。" },
    { name: "非负数的和为 0", content: "绝对值和平方都不小于 $0$。几个不小于 $0$ 的数相加等于 $0$，每一个都等于 $0$。" }],
  keys: [
    { q: "(x + y)(x - y)", m: "一个和乘一个差，用平方差公式。", at: [
        [1, "$(x+y)(x-y)=x^2-y^2$"]] },
    { q: "- (x - 2y)²", m: "先用完全平方公式展开并保留括号，再去括号，三项都要变号。", at: [
        [1, "$(x-2y)^2=x^2-4xy+4y^2$"],
        [2, "$=[x^2-y^2-x^2+4xy-4y^2-3y^2]\\div4y$"]] },
    { q: "|x + 2| + (y - 1)² = 0", m: "绝对值和平方相加等于 $0$，两部分都等于 $0$，能求出 $x$ 和 $y$。", at: [
        [3, "$\\because|x+2|+(y-1)^2=0$"]] },
    { goal: true, q: "先化简，再求值", m: "先把式子变短，再代入数。" }],
  idea: "先用乘法公式化简中括号里的式子，再除以 $4y$。然后求出 $x$、$y$，代入化简后的式子。",
  steps: [
    { title: "用公式展开", work: ["$(x+y)(x-y)=x^2-y^2$（平方差公式）", "$(x-2y)^2=x^2-4xy+4y^2$（完全平方公式）"], why: "中括号里有两个乘法公式的样子，先分别展开。" },
    { title: "化简", work: [
        "原式 $=[x^2-y^2-(x^2-4xy+4y^2)-3y^2]\\div4y$",
        "$=[x^2-y^2-x^2+4xy-4y^2-3y^2]\\div4y$",
        "$=(4xy-8y^2)\\div4y$（合并同类项）",
        "$=x-2y$（每一项都除以 $4y$）"], why: "合并后每一项都含有 $4y$，正好可以逐项除以 $4y$。" },
    { title: "求 $x$、$y$", work: [
        "$\\because|x+2|+(y-1)^2=0$，且 $|x+2|\\ge0$，$(y-1)^2\\ge0$",
        "$\\therefore x+2=0$，$y-1=0$（非负数的和为 $0$，每个数都为 $0$）",
        "$\\therefore x=-2$，$y=1$"], why: "一个方程里有两个未知数，要靠绝对值和平方都不小于零这一点来解。" },
    { title: "代入求值", work: ["当 $x=-2$，$y=1$ 时", "原式 $=x-2y=-2-2\\times1=-4$"], why: "代入化简后的式子，计算量最小。" }],
  crux: 2,
  end: [4, "$=x-2y=-2-2\\times1=-4$"],
  check: "直接代入原式：$(-2+1)\\times(-2-1)=3$，$(-2-2)^2=16$，$3\\times1^2=3$，$(3-16-3)\\div4=-4$，结果一样。",
  pitfalls: ["$-(x^2-4xy+4y^2)$ 去括号时只变第一项，写成 $-x^2-4xy+4y^2$，后面全错。", "由 $x+2=0$ 误写成 $x=2$，移项忘了变号。"],
  summary: "化简求值先用公式展开，减号后面的式子带括号，去括号合并后再代入。" },

"18": { answer: "（1）$AC=BD$，得证；（2）$\\angle B=65^\\circ$",
  knowledge: [
    { name: "角边角（ASA）", content: "两个角和夹在两个角中间的边分别相等，两个三角形就全等。" },
    { name: "平行线的性质", content: "两直线平行，内错角相等。题目给了平行，就去找相等的角。" },
    { name: "三角形内角和", content: "三角形三个内角的和是 $180^\\circ$。" }],
  keys: [
    { q: "点 O 为 AB 的中点", m: "$OA=OB$，得到一组相等的边。", at: [
        [1, "$\\because O$ 为 $AB$ 的中点"]] },
    { q: "AC ∥ BD", m: "$\\angle A$ 和 $\\angle B$ 是内错角，所以相等。", at: [
        [1, "$\\because AC\\parallel BD$"],
        [4, "$\\angle B=\\angle A$"]] },
    { q: "AB 与 CD 相交于点 O", m: "$\\angle AOC$ 和 $\\angle BOD$ 是对顶角，所以相等。", at: [
        [2, "$\\angle AOC=\\angle BOD$"]] },
    { q: "∠C = 75°，∠AOC = 40°", m: "这两个角都在 $\\triangle AOC$ 里，可以求第三个角 $\\angle A$。", at: [
        [3, "$\\angle A=180^\\circ-75^\\circ-40^\\circ=65^\\circ$"]] },
    { goal: true, q: "求证：AC = BD", m: "$AC$、$BD$ 分别在 $\\triangle AOC$ 和 $\\triangle BOD$ 里，证明这两个三角形全等。" }],
  idea: "第（1）问用“两角一边”证明 $\\triangle AOC\\cong\\triangle BOD$。第（2）问先在 $\\triangle AOC$ 中求 $\\angle A$，再由 $\\angle A=\\angle B$ 得结果。",
  steps: [
    { title: "第（1）问：找相等的角和边", work: [
        "$\\because AC\\parallel BD$",
        "$\\therefore\\angle A=\\angle B$（两直线平行，内错角相等）",
        "$\\because O$ 为 $AB$ 的中点",
        "$\\therefore OA=OB$（线段中点的定义）"], why: "平行给出相等的角，中点给出相等的边，正好是证明全等需要的条件。" },
    { title: "第（1）问：证明全等", work: [
        "在 $\\triangle AOC$ 和 $\\triangle BOD$ 中",
        "$\\angle A=\\angle B$，$OA=OB$",
        "$\\angle AOC=\\angle BOD$（对顶角相等）",
        "$\\therefore\\triangle AOC\\cong\\triangle BOD$（ASA）",
        "$\\therefore AC=BD$（全等三角形的对应边相等）"], why: "边 $OA$ 夹在 $\\angle A$ 和 $\\angle AOC$ 中间，边 $OB$ 夹在 $\\angle B$ 和 $\\angle BOD$ 中间，所以用 ASA。" },
    { title: "第（2）问：求 $\\angle A$", work: [
        "$\\angle A=180^\\circ-\\angle C-\\angle AOC$（三角形内角和是 $180^\\circ$）",
        "$\\angle A=180^\\circ-75^\\circ-40^\\circ=65^\\circ$"], why: "已知的两个角都在 $\\triangle AOC$ 里，所以先求 $\\triangle AOC$ 的第三个角。" },
    { title: "第（2）问：求 $\\angle B$", work: ["由第（1）问知 $\\angle B=\\angle A$", "$\\therefore\\angle B=65^\\circ$"], why: "$\\angle B$ 不在 $\\triangle AOC$ 里，要用第（1）问的结论转过去。" }],
  crux: 2,
  end: [4, "$\\therefore\\angle B=65^\\circ$"],
  pitfalls: [
    "对应顶点写乱，写成 $\\triangle AOC\\cong\\triangle DOB$。$A$ 对应 $B$，$C$ 对应 $D$，$O$ 对应 $O$，顺序要一致。",
    "第（1）问直接写 $\\angle C=75^\\circ$ 来证明。这个度数是第（2）问的条件，第（1）问不能用。"],
  summary: "证明两条线段相等，先找两条线段所在的两个三角形，再用平行、中点、对顶角凑全等条件。" },

"19": { answer: "（1）$3$；（2）$D$；（3）图解中的红色 $\\triangle A_1B_1C_1$ 就是所求的三角形",
  knowledge: [
    { name: "中线平分面积", content: "三角形的中线把三角形分成面积相等的两部分。过顶点平分面积的直线，一定经过对边的中点。" },
    { name: "轴对称的性质", content: "对应点到对称轴的距离相等，对应点的连线被对称轴垂直平分。作图时先找三个顶点的对称点，再顺次连接。" }],
  keys: [
    { q: "每个小正方形的边长都为 1", m: "数格子就能知道线段的长，可以用长方形减去三个直角三角形求面积。", at: [
        [1, "$2\\times4=8$"]] },
    { q: "平分 △ABC 面积", m: "过点 $B$ 的直线要经过 $AC$ 的中点。", at: [
        [2, "一定经过 $AC$ 的中点"]] },
    { q: "关于直线 l 的对称图形", m: "直线 $l$ 是小正方形的对角线，从三角形的顶点横着走几格到 $l$，再竖着走同样多的格，就是对称点。", at: [
        [3, "直线 $l$ 沿着小正方形的对角线"]] }],
  idea: "第（1）问用长方形减三角形。第（2）问找 $AC$ 的中点。第（3）问利用直线 $l$ 是小正方形的对角线，数格子找三个对称点。",
  steps: [
    { title: "第（1）问：求面积", work: [
        "用一个宽 $2$、高 $4$ 的长方形把 $\\triangle ABC$ 框住，长方形面积：$2\\times4=8$",
        "以 $AB$ 为斜边的直角三角形面积：$\\dfrac{1}{2}\\times1\\times2=1$",
        "以 $BC$ 为斜边的直角三角形面积：$\\dfrac{1}{2}\\times2\\times2=2$",
        "以 $AC$ 为斜边的直角三角形面积：$\\dfrac{1}{2}\\times1\\times4=2$",
        "$S_{\\triangle ABC}=8-1-2-2=3$"], why: "$\\triangle ABC$ 的三条边都是斜的，底和高不好数，长方形和直角三角形的边都在格线上，好数。" },
    { title: "第（2）问：找平分面积的点", work: [
        "过点 $B$ 平分 $\\triangle ABC$ 面积的直线，一定经过 $AC$ 的中点（中线平分三角形的面积）",
        "从 $A$ 到 $C$ 向上 $4$ 格，$AC$ 的中点比 $A$ 高 $2$ 格",
        "点 $B$ 也比 $A$ 高 $2$ 格，所以 $AC$ 的中点和点 $B$ 在同一条水平格线上",
        "三个点中只有点 $D$ 在这条水平格线上，所以选点 $D$（图中绿色虚线 $BD$）"], why: "要平分面积，就想到中线，所以先找点 $B$ 对边 $AC$ 的中点。" },
    { title: "第（3）问：作对称图形", work: [
        "直线 $l$ 沿着小正方形的对角线，与横、竖格线的夹角都是 $45^\\circ$，所以向右走几格到 $l$，再向下走同样多的格，就得到对称点",
        "点 $A$：向右 $2$ 格到直线 $l$，再向下 $2$ 格，得 $A_1$（图中蓝色虚线）",
        "点 $B$：向右 $5$ 格到直线 $l$ 上的点 $D$，再向下 $5$ 格，得 $B_1$，在网格最下面的边上",
        "点 $C$：把直线 $l$ 向右上方延长，点 $C$ 向右 $5$ 格到延长线，再向下 $5$ 格，得 $C_1$，在网格最右边的边上",
        "顺次连接 $A_1$、$B_1$、$C_1$，$\\triangle A_1B_1C_1$ 就是所求的三角形"], why: "作三角形的对称图形，只要作出三个顶点的对称点。" }],
  crux: 3,
  end: [3, "$\\triangle A_1B_1C_1$ 就是所求的三角形"],
  check: "第（1）问换一种算法：水平线 $BD$ 把 $\\triangle ABC$ 分成上下两个三角形，公共的底是点 $B$ 到 $AC$ 中点的线段。点 $B$ 在 $A$ 左边 $1$ 格，$AC$ 的中点在 $A$ 右边 $0.5$ 格，所以底长 $1+0.5=1.5$。两个三角形的高都是 $2$，面积是 $\\dfrac{1}{2}\\times1.5\\times2+\\dfrac{1}{2}\\times1.5\\times2=3$。",
  figures: [
    { svg: "<svg viewBox=\"0 0 380 372\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"28.0\" y1=\"344.0\" x2=\"28.0\" y2=\"24.0\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"28.0\" y1=\"344.0\" x2=\"348.0\" y2=\"344.0\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"68.0\" y1=\"344.0\" x2=\"68.0\" y2=\"24.0\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"6 4\"/><line x1=\"28.0\" y1=\"304.0\" x2=\"348.0\" y2=\"304.0\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"6 4\"/><line x1=\"108.0\" y1=\"344.0\" x2=\"108.0\" y2=\"24.0\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"6 4\"/><line x1=\"28.0\" y1=\"264.0\" x2=\"348.0\" y2=\"264.0\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"6 4\"/><line x1=\"148.0\" y1=\"344.0\" x2=\"148.0\" y2=\"24.0\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"6 4\"/><line x1=\"28.0\" y1=\"224.0\" x2=\"348.0\" y2=\"224.0\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"6 4\"/><line x1=\"188.0\" y1=\"344.0\" x2=\"188.0\" y2=\"24.0\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"6 4\"/><line x1=\"28.0\" y1=\"184.0\" x2=\"348.0\" y2=\"184.0\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"6 4\"/><line x1=\"228.0\" y1=\"344.0\" x2=\"228.0\" y2=\"24.0\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"6 4\"/><line x1=\"28.0\" y1=\"144.0\" x2=\"348.0\" y2=\"144.0\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"6 4\"/><line x1=\"268.0\" y1=\"344.0\" x2=\"268.0\" y2=\"24.0\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"6 4\"/><line x1=\"28.0\" y1=\"104.0\" x2=\"348.0\" y2=\"104.0\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"6 4\"/><line x1=\"308.0\" y1=\"344.0\" x2=\"308.0\" y2=\"24.0\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"6 4\"/><line x1=\"28.0\" y1=\"64.0\" x2=\"348.0\" y2=\"64.0\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"6 4\"/><line x1=\"348.0\" y1=\"344.0\" x2=\"348.0\" y2=\"24.0\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"28.0\" y1=\"24.0\" x2=\"348.0\" y2=\"24.0\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"108.0\" y1=\"304.0\" x2=\"308.0\" y2=\"104.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"68.0\" y1=\"144.0\" x2=\"268.0\" y2=\"144.0\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><circle cx=\"128.0\" cy=\"144.0\" r=\"2.8\" fill=\"#16a34a\"/><line x1=\"108.0\" y1=\"224.0\" x2=\"188.0\" y2=\"224.0\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"188.0\" y1=\"224.0\" x2=\"188.0\" y2=\"304.0\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><polygon points=\"108.0,224.0 68.0,144.0 148.0,64.0\" fill=\"#1f2937\" fill-opacity=\"0.07\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><polygon points=\"188.0,304.0 268.0,344.0 348.0,264.0\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><circle cx=\"268.0\" cy=\"144.0\" r=\"2.8\" fill=\"#1f2937\"/><circle cx=\"241.3\" cy=\"170.7\" r=\"2.8\" fill=\"#1f2937\"/><circle cx=\"228.0\" cy=\"184.0\" r=\"2.8\" fill=\"#1f2937\"/><text x=\"98.0\" y=\"239.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"57.0\" y=\"147.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"158.0\" y=\"61.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"259.0\" y=\"138.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"231.3\" y=\"168.7\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><text x=\"239.0\" y=\"198.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><text x=\"315.0\" y=\"100.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">l</text><text x=\"178.0\" y=\"319.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">A<tspan font-size=\"11\" dy=\"3\">1</tspan></text><text x=\"268.0\" y=\"362.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">B<tspan font-size=\"11\" dy=\"3\">1</tspan></text><text x=\"331.0\" y=\"260.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">C<tspan font-size=\"11\" dy=\"3\">1</tspan></text></svg>", caption: "$\\triangle ABC$ 与 $\\triangle A_1B_1C_1$ 关于直线 $l$ 对称", legend: [
        { color: "#16a34a", style: "dash", label: "$BD$ 经过 $AC$ 的中点（绿点）" },
        { color: "#2563eb", style: "dash", label: "点 $A$ 向右 $2$ 格、向下 $2$ 格到 $A_1$" },
        { color: "#e11d48", style: "fill", label: "所求的 $\\triangle A_1B_1C_1$" }] }],
  pitfalls: [
    "把斜着的直线 $l$ 当成竖直的对称轴，左右翻过去，三个对称点都会画错。",
    "第（2）问看哪个点离 $B$ 近就选哪个。要看这个点与 $B$ 的连线是否经过 $AC$ 的中点。"],
  summary: "网格中对称轴是小正方形的对角线时，横着走几格到对称轴，再竖着走同样多的格，就是对称点。" },

"20": { answer: "（1）乙；（2）乙种球形盲盒有 $12$ 个；（3）$\\dfrac{2}{5}$",
  knowledge: [
    { name: "用频率估计概率", content: "试验次数很多时，频率稳定在某个数附近，这个数就可以当作事件发生的概率。" },
    { name: "简单随机事件的概率", content: "每个球被掉出的可能性相同时，某种球的概率等于这种球的个数除以球的总个数。" }],
  keys: [
    { q: "甲种球形盲盒有 6 个", m: "甲种球的个数已知，只要知道甲种球占几分之几，就能求总个数。", at: [
        [1, "$8>6$"],
        [2, "$6\\div\\dfrac{1}{3}=18$"]] },
    { q: "乙种球形盲盒的频率稳定在 2/3", m: "多次试验的频率稳定在 $\\dfrac{2}{3}$，掉出乙种球的概率就是 $\\dfrac{2}{3}$。", at: [
        [2, "掉出乙种球形盲盒的概率是 $\\dfrac{2}{3}$"]] },
    { q: "再放入 2 个甲种球形盲盒", m: "甲种球多了 $2$ 个，总个数也多了 $2$ 个，两个数都要改。", at: [
        [3, "$6+2=8$"],
        [3, "$8+12=20$"]] },
    { q: "在（2）的条件下", m: "乙种球的个数用第（2）问求出的 $12$，不是第（1）问的 $8$。", at: [
        [3, "乙种球形盲盒仍有 $12$ 个"]] }],
  idea: "第（1）问比较个数。第（2）问先求甲种球占总数的几分之几，再求总个数。第（3）问先算出放入后的个数，再求概率。",
  steps: [
    { title: "第（1）问：比较可能性", work: ["乙种 $8$ 个，甲种 $6$ 个，$8>6$", "$\\therefore$ 掉出乙种球形盲盒的可能性大"], why: "每个球被掉出的机会一样，哪种球多，掉出哪种球的可能性就大。" },
    { title: "第（2）问：求乙种的个数", work: [
        "由频率稳定在 $\\dfrac{2}{3}$，知掉出乙种球形盲盒的概率是 $\\dfrac{2}{3}$（用频率估计概率）",
        "掉出甲种球形盲盒的概率是 $1-\\dfrac{2}{3}=\\dfrac{1}{3}$",
        "甲种的 $6$ 个占总个数的 $\\dfrac{1}{3}$，总个数：$6\\div\\dfrac{1}{3}=18$（个）",
        "乙种球形盲盒的个数：$18-6=12$（个）"], why: "已知个数的是甲种，所以先把乙种的 $\\dfrac{2}{3}$ 换成甲种的 $\\dfrac{1}{3}$。" },
    { title: "第（3）问：求放入后的概率", work: [
        "放入后甲种球形盲盒有 $6+2=8$（个），乙种球形盲盒仍有 $12$ 个",
        "总个数：$8+12=20$（个）",
        "掉出甲种球形盲盒的概率：$\\dfrac{8}{20}=\\dfrac{2}{5}$"], why: "个数变了，概率就要用新的个数重新算。" }],
  crux: 2,
  end: [3, "$\\dfrac{8}{20}=\\dfrac{2}{5}$"],
  check: "第（2）问：乙种 $12$ 个，总数 $18$ 个，$\\dfrac{12}{18}=\\dfrac{2}{3}$，和稳定的频率一样。",
  pitfalls: [
    "第（2）问用 $6\\times\\dfrac{2}{3}=4$ 求乙种的个数。$\\dfrac{2}{3}$ 是乙种占总个数的几分之几，不是占甲种的几分之几。",
    "第（3）问只把甲种改成 $8$，总个数还写 $18$，会得到 $\\dfrac{8}{18}$。"],
  summary: "已知频率求个数，先把频率当作概率，再用已知的个数除以对应的概率求总个数。" },

"21": { answer: "（1）$60\\ \\text{cm}$；（2）小凳子宽 $AB$ 为 $60\\ \\text{cm}$，木杆 $BC$ 的长度为 $130\\ \\text{cm}$",
  knowledge: [
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。实际问题里先作垂线得到直角三角形，边长未知时设未知数列方程。" }],
  keys: [
    { q: "凳宽 AB 与地面平行", m: "$AB$ 平行于 $OD$，过 $A$ 作的水平线 $AE$ 和 $AB$ 在同一条直线上。", at: [
        [2, "$\\because AB\\parallel OD$"]] },
    { q: "点 A 到地面的距离为 80 cm", m: "点 $E$ 和点 $A$ 一样高，所以 $OE=80$。", at: [
        [1, "$\\therefore OE=80$"],
        [2, "$CE=OC-OE=130-80=50$"]] },
    { q: "一根长 100 cm 的木杆", m: "木杆 $OA$ 是 $\\text{Rt}\\triangle AOE$ 的斜边。", at: [
        [1, "$OA=100$"]] },
    { q: "OC = 130 cm", m: "减去 $OE$，得到 $\\text{Rt}\\triangle CBE$ 的一条直角边 $CE$。", at: [
        [2, "$CE=OC-OE=130-80=50$"]] },
    { q: "木杆 BC 比凳宽 AB 长 70 cm", m: "设 $AB=x$，$BC$ 就是 $x+70$，只有一个未知数。", at: [
        [3, "$BC=x+70$"]] },
    { goal: true, q: "求小凳子宽 AB 和木杆 BC 的长度", m: "在以 $BC$ 为斜边的直角三角形里列方程。" }],
  idea: "过点 $A$ 向墙面作垂线 $AE$，得到 $\\text{Rt}\\triangle AOE$，求出 $AE$。第（2）问在 $\\text{Rt}\\triangle CBE$ 中设 $AB=x$，用勾股定理列方程。",
  steps: [
    { title: "第（1）问：求点 $A$ 到墙面的距离", work: [
        "过点 $A$ 作 $AE\\perp OC$，垂足为 $E$（图中红色虚线），$AE$ 的长就是点 $A$ 与墙面的距离",
        "$\\because OC\\perp OD$，点 $A$ 到地面的距离是 $80$",
        "$\\therefore OE=80$（$AE$ 和地面 $OD$ 都垂直于 $OC$，$AE$ 与地面平行，点 $E$ 与点 $A$ 一样高）",
        "在 $\\text{Rt}\\triangle AOE$ 中，$OA=100$",
        "$AE^2=OA^2-OE^2=100^2-80^2=3600$（勾股定理）",
        "$\\therefore AE=60$，点 $A$ 与墙面 $OC$ 的距离是 $60\\ \\text{cm}$"], why: "求点到直线的距离，就作垂线段。作出垂线后正好得到一个直角三角形。" },
    { title: "第（2）问：找出 $\\text{Rt}\\triangle CBE$ 的直角边", work: [
        "$\\because AE\\perp OC$，$OD\\perp OC$",
        "$\\therefore AE\\parallel OD$（同一平面内，垂直于同一条直线的两条直线平行）",
        "$\\because AB\\parallel OD$",
        "$\\therefore B$、$A$、$E$ 在同一条直线上（过直线外一点有且只有一条直线与这条直线平行）",
        "$\\therefore\\angle CEB=90^\\circ$（$AE\\perp OC$，点 $B$ 在直线 $AE$ 上）",
        "$CE=OC-OE=130-80=50$"], why: "木杆 $BC$ 是斜的，要把 $BC$ 放进一个直角三角形里，才能用勾股定理。" },
    { title: "第（2）问：设未知数列方程", work: [
        "设 $AB=x$，则 $BC=x+70$，$BE=AE+AB=60+x$",
        "$(x+70)^2=(60+x)^2+50^2$（$\\text{Rt}\\triangle CBE$ 中，$BC^2=BE^2+CE^2$）",
        "$x^2+140x+4900=x^2+120x+3600+2500$",
        "$20x=1200$",
        "$x=60$",
        "$\\therefore AB=60\\ \\text{cm}$",
        "$BC=60+70=130$，即 $BC=130\\ \\text{cm}$"], why: "$AB$、$BC$ 都不知道，但相差 $70$，设一个就能表示另一个。" }],
  crux: 2,
  end: [3, "$BC=130\\ \\text{cm}$"],
  check: "$BE=60+60=120$，$120^2+50^2=16900=130^2$，三边符合勾股定理。",
  figures: [
    { svg: "<svg viewBox=\"0 0 380 330\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"40.0,296.0 157.0,140.0 40.0,140.0\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\" stroke-width=\"1.6\"/><polygon points=\"40.0,42.5 274.0,140.0 40.0,140.0\" fill=\"#e11d48\" fill-opacity=\"0.15\" stroke=\"none\" stroke-width=\"1.6\"/><line x1=\"40.0\" y1=\"296.0\" x2=\"40.0\" y2=\"26.9\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"40.0\" y1=\"296.0\" x2=\"332.5\" y2=\"296.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"40.0\" y1=\"296.0\" x2=\"157.0\" y2=\"140.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"40.0\" y1=\"42.5\" x2=\"274.0\" y2=\"140.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><polygon points=\"157.0,140.0 274.0,140.0 274.0,151.7 157.0,151.7\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><polygon points=\"172.6,151.7 184.3,151.7 184.3,296.0 172.6,296.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><polygon points=\"246.7,151.7 258.4,151.7 258.4,296.0 246.7,296.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"184.3\" y1=\"186.8\" x2=\"246.7\" y2=\"186.8\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"184.3\" y1=\"198.5\" x2=\"246.7\" y2=\"198.5\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"40.0\" y1=\"140.0\" x2=\"157.0\" y2=\"140.0\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M49.0 140.0 L49.0 131.0 L40.0 131.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\"/><path d=\"M40.0 287.0 L49.0 287.0 L49.0 296.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><text x=\"28.0\" y=\"307.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"28.0\" y=\"47.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"155.0\" y=\"133.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"287.0\" y=\"145.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"330.5\" y=\"315.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"28.0\" y=\"145.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text><text x=\"26.0\" y=\"223.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">80</text><text x=\"26.0\" y=\"96.2\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">50</text><text x=\"115.5\" y=\"227.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">100</text><text x=\"86.8\" y=\"134.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">60</text><text x=\"215.5\" y=\"134.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">x</text><text x=\"173.0\" y=\"84.2\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">x+70</text></svg>", caption: "作 $AE\\perp OC$，得到两个直角三角形（单位：$\\text{cm}$，$AB=x$）", legend: [
        { color: "#e11d48", style: "dash", label: "垂线段 $AE$" },
        { color: "#2563eb", style: "fill", label: "第（1）问用的 $\\text{Rt}\\triangle AOE$" },
        { color: "#e11d48", style: "fill", label: "第（2）问用的 $\\text{Rt}\\triangle CBE$" }] }],
  pitfalls: [
    "第（2）问把 $OC=130$ 当成 $\\text{Rt}\\triangle CBE$ 的直角边。直角顶点是 $E$，直角边是 $CE=130-80=50$。",
    "把 $BE$ 写成 $x$，漏掉点 $A$ 到墙面的 $60$。"],
  summary: "实际问题求长度，先作垂线得到直角三角形，再用一个未知数表示三条边，用勾股定理列方程。" },

"22": { answer: "（1）①③④；（2）① 当 $BP=1$（即 $x=1$）时，$\\triangle APC$ 的面积为 $10$；② $4$；③ $S=12-2x$（$0\\le x\\le6$）；④ $6$；（3）$y=2x$（$0\\le x\\le6$）；当 $x=3$ 时，$\\triangle APC$ 的面积与 $\\triangle ABP$ 的面积相等",
  knowledge: [
    { name: "自变量和因变量", content: "主动变化的量是自变量，跟着自变量变化的量是因变量，始终不变的量是常量。" },
    { name: "三角形的面积", content: "面积等于 $\\dfrac{1}{2}\\times$ 底 $\\times$ 高。高不变时，面积跟着底变化。" }],
  keys: [
    { q: "AF 为 BC 边上的高", m: "底在 $BC$ 上、顶点是 $A$ 的三角形，高都是 $AF$，长度不变。", at: [
        [1, "高都是 $AF$"]] },
    { q: "设 BP = x", m: "图 2 的横坐标 $x$ 就是 $BP$ 的长。", at: [
        [2, "$BP=1$"],
        [6, "$y=\\dfrac{1}{2}BP\\cdot AF=\\dfrac{1}{2}\\cdot x\\cdot4$"]] },
    { q: "图 2 中的点 $(0,12)$", src: "题图", m: "$x=0$ 时 $P$ 和 $B$ 重合，$\\triangle APC$ 就是 $\\triangle ABC$，所以 $\\triangle ABC$ 的面积是 $12$。", at: [
        [3, "$S_{\\triangle ABC}=12$"]] },
    { q: "点 $M(1,10)$", src: "题图", m: "横坐标是 $BP$ 的长，纵坐标是 $\\triangle APC$ 的面积。", at: [
        [2, "点 $M$ 的横坐标是 $1$，纵坐标是 $10$"],
        [3, "$S_{\\triangle APC}=10$"]] },
    { q: "△APC 的面积与 △ABP 的面积相等", m: "让 $S$ 和 $y$ 的式子相等，列方程求 $x$。", at: [
        [6, "$12-2x=2x$"]] }],
  idea: "先看哪些三角形的底会变。再用图 2 中 $x=0$ 和 $x=1$ 的两个点求出 $AF$ 和 $BC$，写出关系式，最后列方程。",
  steps: [
    { title: "第（1）问：找变化的三角形", work: [
        "五个三角形的底都在 $BC$ 上，高都是 $AF$，高不变",
        "点 $P$ 移动时，$BP$、$PF$、$PC$ 会变，所以 $\\triangle ABP$、$\\triangle APF$、$\\triangle APC$ 的面积会变",
        "$BF$、$FC$ 不变，所以 $\\triangle ABF$、$\\triangle AFC$ 的面积不变",
        "$\\therefore$ 填①③④"], why: "高相同，就只看底有没有含动点 $P$。" },
    { title: "第（2）问①：说明点 $M$ 的意义", work: ["点 $M$ 的横坐标是 $1$，纵坐标是 $10$", "意义：当 $BP=1$ 时，$\\triangle APC$ 的面积为 $10$"], why: "说明图象上点的意义，要把横坐标、纵坐标各代表什么都说出来。" },
    { title: "第（2）问②：求 $AF$", work: [
        "图 2 中 $x=0$ 时 $S=12$，这时点 $P$ 与点 $B$ 重合，所以 $S_{\\triangle ABC}=12$",
        "由点 $M$ 知，$x=1$ 时，$S_{\\triangle APC}=10$",
        "$\\therefore x=1$ 时，$S_{\\triangle ABP}=S_{\\triangle ABC}-S_{\\triangle APC}=12-10=2$",
        "$\\because S_{\\triangle ABP}=\\dfrac{1}{2}BP\\cdot AF$，$BP=1$",
        "$\\therefore\\dfrac{1}{2}\\times1\\times AF=2$",
        "$\\therefore AF=4$"], why: "$x=1$ 时底 $BP$ 的长已知，再求出 $\\triangle ABP$ 的面积，就能反求高 $AF$。" },
    { title: "第（2）问③：写 $S$ 与 $x$ 的关系式", work: [
        "$\\because S_{\\triangle ABC}=\\dfrac{1}{2}BC\\cdot AF=12$，$AF=4$",
        "$\\therefore\\dfrac{1}{2}\\times BC\\times4=12$，$BC=6$",
        "$PC=BC-BP=6-x$",
        "$S=\\dfrac{1}{2}PC\\cdot AF=\\dfrac{1}{2}(6-x)\\times4$",
        "$\\therefore S=12-2x$（$0\\le x\\le6$）"], why: "$\\triangle APC$ 的底是 $PC$，要先用 $x$ 表示 $PC$，所以先求 $BC$。" },
    { title: "第（2）问④：求 $a$", work: ["图象与横轴交点的横坐标是 $a$，这时 $S=0$", "$12-2a=0$", "$a=6$"], why: "$S=0$ 表示点 $P$ 走到了点 $C$，$\\triangle APC$ 的面积变成 $0$。" },
    { title: "第（3）问：写关系式，求面积相等的时刻", work: [
        "$y=\\dfrac{1}{2}BP\\cdot AF=\\dfrac{1}{2}\\cdot x\\cdot4$",
        "$\\therefore y=2x$（$0\\le x\\le6$）",
        "两个面积相等时，$12-2x=2x$",
        "$4x=12$",
        "$x=3$",
        "$\\therefore$ 当 $x=3$ 时，$\\triangle APC$ 的面积与 $\\triangle ABP$ 的面积相等"], why: "$S$ 和 $y$ 都写成了含 $x$ 的式子，面积相等就是两个式子相等。" }],
  crux: 3,
  end: [6, "$x=3$"],
  check: "$x=3$ 时 $BP=PC=3$，$AP$ 是 $\\triangle ABC$ 的中线，中线把三角形的面积平分，所以两个面积相等。",
  figures: [
    { svg: "<svg viewBox=\"0 0 380 330\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"88.0\" y1=\"296.0\" x2=\"88.0\" y2=\"91.0\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"6 4\"/><line x1=\"44.0\" y1=\"91.0\" x2=\"88.0\" y2=\"91.0\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"6 4\"/><line x1=\"176.0\" y1=\"296.0\" x2=\"176.0\" y2=\"173.0\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"6 4\"/><line x1=\"44.0\" y1=\"173.0\" x2=\"176.0\" y2=\"173.0\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"6 4\"/><line x1=\"44.0\" y1=\"296.0\" x2=\"360.8\" y2=\"296.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"44.0\" y1=\"296.0\" x2=\"44.0\" y2=\"17.2\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><path d=\"M360.8 296.0 l-9 -4 v8 z\" fill=\"#1f2937\"/><path d=\"M44.0 17.2 l-4 9 h8 z\" fill=\"#1f2937\"/><line x1=\"44.0\" y1=\"50.0\" x2=\"308.0\" y2=\"296.0\" stroke=\"#1f2937\" stroke-width=\"2\"/><line x1=\"44.0\" y1=\"296.0\" x2=\"308.0\" y2=\"50.0\" stroke=\"#e11d48\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/><circle cx=\"88.0\" cy=\"91.0\" r=\"2.8\" fill=\"#1f2937\"/><circle cx=\"176.0\" cy=\"173.0\" r=\"2.8\" fill=\"#2563eb\"/><text x=\"88.0\" y=\"315.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">1</text><text x=\"31.0\" y=\"260.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">2</text><text x=\"132.0\" y=\"315.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">2</text><text x=\"31.0\" y=\"219.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">4</text><text x=\"176.0\" y=\"315.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">3</text><text x=\"31.0\" y=\"178.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">6</text><text x=\"220.0\" y=\"315.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">4</text><text x=\"31.0\" y=\"137.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">8</text><text x=\"264.0\" y=\"315.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">5</text><text x=\"31.0\" y=\"96.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">10</text><text x=\"308.0\" y=\"315.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">6</text><text x=\"31.0\" y=\"55.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">12</text><text x=\"34.0\" y=\"313.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">0</text><text x=\"362.8\" y=\"315.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"68.0\" y=\"24.2\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">面积</text><text x=\"101.0\" y=\"90.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><text x=\"169.8\" y=\"122.7\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">S=12−2x</text><text x=\"280.4\" y=\"116.4\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">y=2x</text><text x=\"210.0\" y=\"178.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#2563eb\">(3, 6)</text></svg>", caption: "两条线的交点是 $(3,6)$，$x=3$ 时两个面积都是 $6$", legend: [
        { color: "#1f2937", style: "solid", label: "$\\triangle APC$ 的面积 $S=12-2x$" },
        { color: "#e11d48", style: "dash", label: "$\\triangle ABP$ 的面积 $y=2x$" },
        { color: "#2563eb", style: "mark", label: "交点，两个面积相等" }] }],
  pitfalls: [
    "把图 2 中的 $12$ 当成 $BC$ 的长或 $AF$ 的长。纵坐标是面积，$12$ 是 $\\triangle ABC$ 的面积。",
    "写 $S$ 的关系式时用 $BP$ 作底，得到 $2x$。$S$ 是 $\\triangle APC$ 的面积，底是 $PC=6-x$。"],
  summary: "动点面积问题，先在图象上读出起点和一个特殊点，求出底和高，再用动点走过的长度写关系式。" },

"23": { answer: "【问题解决】① 平行于同一条直线的两条直线平行；② 两直线平行，内错角相等；③ $\\angle NCD$。【迁移应用】（1）$125$；（2）$\\angle E+\\angle EGC-\\angle C=180^\\circ$，理由见步骤",
  knowledge: [
    { name: "平行于同一条直线的两条直线平行", content: "两条直线都和第三条直线平行，这两条直线也互相平行。作了平行的辅助线后常用。" },
    { name: "平行线的性质", content: "两直线平行，内错角相等，同旁内角的和是 $180^\\circ$。" }],
  keys: [
    { q: "BM ∥ DE，CN ∥ DE", m: "$BM$、$CN$ 都和 $DE$ 平行，所以 $BM\\parallel CN$。", at: [
        [1, "$BM$、$CN$ 都平行于 $DE$"]] },
    { q: "所以 ∠BCN = ∠MBC", m: "$\\angle BCN$ 和 $\\angle MBC$ 是 $BM$、$CN$ 被 $BC$ 截得的内错角。", at: [
        [1, "$\\angle BCN$ 与 $\\angle MBC$ 是内错角"]] },
    { q: "已知 CD ∥ EF", m: "点 $G$ 是折线 $C$、$G$、$E$ 转弯的地方，叫拐点。过点 $G$ 作一条平行线，就和 $CD$、$EF$ 都平行。", at: [
        [2, "$\\because CD\\parallel EF$，$GP\\parallel CD$"]] },
    { q: "∠C = 20°，∠EGC = 75°", m: "$\\angle EGC$ 被 $GP$ 分成两部分，其中一部分等于 $\\angle C$。", at: [
        [3, "$\\angle EGP=75^\\circ-20^\\circ=55^\\circ$"]] },
    { goal: true, q: "写出 ∠C，∠E，∠EGC 之间的数量关系", m: "把第（1）问的度数换成角的名字，再写一遍。" }],
  idea: "例题在拐点（折线转弯的点）处作平行线，把一个角分成两部分。迁移应用照着做：在拐点 $G$ 作 $GP\\parallel CD$，把 $\\angle EGC$ 分成 $\\angle PGC$ 和 $\\angle EGP$。",
  steps: [
    { title: "问题解决：补全①②③", work: [
        "$BM$、$CN$ 都平行于 $DE$，得 $BM\\parallel CN$，①填“平行于同一条直线的两条直线平行”",
        "$\\angle BCN$ 与 $\\angle MBC$ 是内错角，②填“两直线平行，内错角相等”",
        "$\\because CN\\parallel DE$，与 $\\angle CDE$ 相等的内错角是 $\\angle NCD$，③填 $\\angle NCD$"], why: "填依据时，看上一行的条件和下一行的结论。③的下一行 $\\angle BCD=\\angle BCN+\\angle NCD$ 里出现了 $\\angle NCD$，也是提示。" },
    { title: "迁移应用：作平行线", work: [
        "过点 $G$ 向右作 $GP\\parallel CD$（图中红色虚线）",
        "$\\because CD\\parallel EF$，$GP\\parallel CD$",
        "$\\therefore GP\\parallel EF$（平行于同一条直线的两条直线平行）",
        "$\\because GP\\parallel CD$，$\\therefore\\angle PGC=\\angle C$（两直线平行，内错角相等）",
        "$\\because GP\\parallel EF$，$\\therefore\\angle E+\\angle EGP=180^\\circ$（两直线平行，同旁内角互补）"], why: "$CD$、$EF$ 没有被同一条直线截到，和例题一样，在拐点 $G$ 处添一条平行线。" },
    { title: "迁移应用（1）：求 $\\angle E$", work: [
        "$\\angle PGC=\\angle C=20^\\circ$",
        "$\\angle EGP=\\angle EGC-\\angle PGC$，即 $\\angle EGP=75^\\circ-20^\\circ=55^\\circ$",
        "$\\angle E=180^\\circ-\\angle EGP=180^\\circ-55^\\circ=125^\\circ$"], why: "$\\angle EGC$ 由 $\\angle PGC$ 和 $\\angle EGP$ 组成，减去一部分就是另一部分。" },
    { title: "迁移应用（2）：写数量关系", work: [
        "$\\angle EGP=\\angle EGC-\\angle PGC=\\angle EGC-\\angle C$",
        "$\\because\\angle E+\\angle EGP=180^\\circ$",
        "$\\therefore\\angle E+\\angle EGC-\\angle C=180^\\circ$"], why: "把 $\\angle EGP$ 换成只含 $\\angle EGC$ 和 $\\angle C$ 的式子，就得到三个角的关系。" }],
  crux: 2,
  end: [4, "$\\therefore\\angle E+\\angle EGC-\\angle C=180^\\circ$"],
  check: "用第（1）问的度数代入关系式：$125^\\circ+75^\\circ-20^\\circ=180^\\circ$，符合。",
  figures: [
    { svg: "<svg viewBox=\"0 0 430 270\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"340.0\" y1=\"232.0\" x2=\"130.8\" y2=\"232.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"41.4\" y1=\"123.3\" x2=\"340.0\" y2=\"232.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"41.4\" y1=\"123.3\" x2=\"327.6\" y2=\"123.3\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"182.7\" y1=\"174.7\" x2=\"282.3\" y2=\"32.5\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"282.3\" y1=\"32.5\" x2=\"393.9\" y2=\"32.5\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"182.7\" y1=\"174.7\" x2=\"391.9\" y2=\"174.7\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M306.0 232.0 A34 34 0 0 1 308.1 220.4\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><path d=\"M216.7 174.7 A34 34 0 0 1 214.6 186.4\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><path d=\"M202.7 174.7 A20 20 0 0 0 194.2 158.4\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><path d=\"M206.7 174.7 A24 24 0 0 0 196.5 155.1\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><path d=\"M273.1 45.6 A16 16 0 0 0 298.3 32.5\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><path d=\"M270.8 48.9 A20 20 0 0 0 302.3 32.5\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><text x=\"352.0\" y=\"241.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"118.8\" y=\"239.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"29.4\" y=\"126.3\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"339.6\" y=\"126.3\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"208.7\" y=\"117.3\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text><text x=\"174.7\" y=\"193.7\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><text x=\"274.3\" y=\"26.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><text x=\"405.9\" y=\"37.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><text x=\"402.9\" y=\"179.7\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P</text></svg>", caption: "迁移应用：过点 $G$ 作 $GP\\parallel CD$", legend: [
        { color: "#e11d48", style: "dash", label: "平行线 $GP$" },
        { color: "#2563eb", style: "mark", label: "$\\angle PGC=\\angle C$（内错角）" },
        { color: "#16a34a", style: "mark", label: "$\\angle E$ 与 $\\angle EGP$ 的和是 $180^\\circ$（同旁内角）" }] }],
  pitfalls: [
    "把 $\\angle E$ 和 $\\angle EGP$ 当成内错角，写成 $\\angle E=55^\\circ$。$EF$ 和 $GP$ 都向右，$\\angle E$ 与 $\\angle EGP$ 在 $EG$ 的同一侧，是同旁内角，和是 $180^\\circ$。",
    "①和②的依据写反。推出平行用①，由平行推出角相等用②。"],
  summary: "平行线中间有拐点时，过拐点作一条平行线，把拐角分成两部分，再分别用平行线的性质。" },

"24": { answer: "（1）① $(a+b)^2-(a-b)^2=4ab$；② $20$；③ $340$；（2）$-1011$；（3）$136$",
  knowledge: [
    { name: "完全平方公式的变形", content: "$a^2+b^2=(a+b)^2-2ab$，$a^2+b^2=(a-b)^2+2ab$。知道和（或差）与积，就能求平方和。" },
    { name: "换元法", content: "把式子里的一部分看成一个整体，用一个新字母代替，式子就变简单了。" }],
  keys: [
    { q: "通过计算几何图形的面积", m: "图 1 的大正方形由 $4$ 个长方形和 $1$ 个小正方形拼成，用两种方法表示面积。", at: [
        [1, "大正方形的面积是 $(a+b)^2$"]] },
    { q: "(60 - x)(x - 40) = 30", m: "两个括号相加，$x$ 正好消掉，和是一个固定的数。", at: [
        [2, "$a+b=(60-x)+(x-40)=20$"]] },
    { q: "(2027 - x)² + (x - 2025)² = 2026", m: "已知的是平方和，两个括号相加又能消掉 $x$，要求的是积。", at: [
        [3, "$a^2+b^2=2026$"]] },
    { q: "AB = 14，BC = 10", m: "$ABCD$ 是长方形，$AD=BC=10$，用来表示 $AE$、$AF$。", at: [
        [4, "$AE=AD-DE=10-x$，$AF=AB-BF=14-x$"]] },
    { q: "DE = BF = x", m: "两条边都减去同一个 $x$，所以 $AF$ 与 $AE$ 的差是固定的数。", at: [
        [4, "$m-n=(14-x)-(10-x)=4$"]] },
    { q: "长方形 AFGE 的面积为 60", m: "$AF$ 与 $AE$ 的积是 $60$。", at: [
        [4, "$mn=60$"]] }],
  idea: "每一问都把两个括号换成两个字母，先求两个字母的和或差，再用完全平方公式的变形，在平方和与积之间互相转换。",
  steps: [
    { title: "第（1）问①：看图 1 的面积", work: [
        "大正方形的边长是 $a+b$，大正方形的面积是 $(a+b)^2$",
        "中间小正方形的边长是长方形的长减去宽，也就是 $a-b$，小正方形的面积是 $(a-b)^2$",
        "四周有 $4$ 个长方形，每个长方形的面积是 $ab$",
        "$\\therefore(a+b)^2-(a-b)^2=4ab$"], why: "大正方形去掉中间的小正方形，剩下的就是 $4$ 个长方形。" },
    { title: "第（1）问②③：补全例题", work: [
        "$a+b=(60-x)+(x-40)=20$，②填 $20$",
        "$a^2+b^2=(a+b)^2-2ab$（完全平方公式的变形）",
        "$=20^2-2\\times30=340$（例题中 $ab=30$），③填 $340$"], why: "$-x$ 和 $+x$ 相加得 $0$，所以和里不再有 $x$。" },
    { title: "第（2）问：由平方和求积", work: [
        "设 $2027-x=a$，$x-2025=b$",
        "$a^2+b^2=2026$",
        "$a+b=(2027-x)+(x-2025)=2$",
        "$\\because(a+b)^2=a^2+b^2+2ab$（完全平方公式）",
        "$\\therefore2^2=2026+2ab$",
        "$2ab=4-2026=-2022$",
        "$ab=-1011$",
        "$\\therefore(2027-x)(x-2025)=-1011$"], why: "和例题的样子一样，只是例题已知积求平方和，这一问已知平方和求积。" },
    { title: "第（3）问：表示边长，找出差和积", work: [
        "$\\because$ 四边形 $ABCD$ 是长方形",
        "$\\therefore AD=BC=10$（长方形的对边相等）",
        "$AE=AD-DE=10-x$，$AF=AB-BF=14-x$",
        "设 $AF=14-x=m$，$AE=10-x=n$",
        "$m-n=(14-x)-(10-x)=4$",
        "$mn=60$（长方形 $AFGE$ 的面积是 $60$）"], why: "$14-x$ 和 $10-x$ 里的 $x$ 符号相同，相减才能消掉 $x$，所以这一问求差，不求和。" },
    { title: "第（3）问：求面积之和", work: [
        "正方形 $APQF$ 的边长是 $AF$，正方形 $AEMN$ 的边长是 $AE$，面积之和是 $m^2+n^2$",
        "$m^2+n^2=(m-n)^2+2mn$（完全平方公式的变形）",
        "$=4^2+2\\times60$",
        "$=136$",
        "$\\therefore$ 两个正方形的面积之和是 $136$"], why: "知道差和积，用含 $(m-n)^2$ 的变形，不用求出 $x$。" }],
  crux: 4,
  end: [5, "$=136$"],
  check: "第（3）问：$10\\times6=60$，$10-6=4$，所以 $AF=10$，$AE=6$，$x=4$。两个正方形的面积之和是 $10^2+6^2=136$，结果一样。",
  pitfalls: [
    "第（3）问照搬例题去求和，$(14-x)+(10-x)=24-2x$，$x$ 消不掉，做不下去。$x$ 的符号相同时要相减。",
    "第（2）问看到 $-1011$ 是负数就以为算错，改成 $1011$。两个数一正一负时，积就是负数。"],
  summary: "两个式子里 $x$ 的符号相反就求和，符号相同就求差，再用完全平方公式把平方和与积联系起来。" },

"25": { answer: "（1）$\\triangle CDA$，$60$；（2）① $100$；② 会变化，$\\angle BDC=80^\\circ$；（3）$66$",
  knowledge: [
    { name: "手拉手模型", content: "两个等腰三角形的顶角相等，并且顶角的顶点重合时，用两组相等的腰和夹角（SAS），就能证明一对三角形全等。" },
    { name: "等腰三角形的性质和判定", content: "等边对等角，等角对等边。知道一个底角，就能求出顶角。" },
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。" }],
  keys: [
    { q: "△ACB 和 △DCE 均为等边三角形", m: "$AC=BC$，$CD=CE$，$\\angle ACB=\\angle DCE=60^\\circ$，正好是两组边和夹角。", at: [
        [1, "$\\therefore AC=BC$，$CD=CE$，$\\angle ACB=\\angle DCE=60^\\circ$"]] },
    { q: "点 A，D，E 在同一条直线上", m: "$\\angle ADC$ 与 $\\angle CDE$ 的和是 $180^\\circ$。", at: [
        [2, "$\\therefore\\angle CDA=180^\\circ-60^\\circ=120^\\circ$"]] },
    { q: "∠ABC = ∠ADB = 40°", m: "$\\triangle ABC$ 的底角是 $40^\\circ$。在直线 $BD$ 上再作一个底角为 $40^\\circ$ 的等腰三角形，两个顶角就相等。", at: [
        [3, "$\\therefore\\angle AND=\\angle ADB=40^\\circ$"],
        [5, "$\\therefore\\angle N=\\angle ADB=40^\\circ$"]] },
    { q: "当射线 BM 在 BC 下方时", m: "点 $N$ 的位置变了，落在 $DB$ 的延长线上，求 $\\angle BDC$ 时，$\\angle ADC$ 与 $\\angle ADB$ 由相减变成相加。", at: [
        [5, "在 $DB$ 的延长线上取点 $N$"]] },
    { q: "AD = 5，CD = 4，∠ABC = ∠ACB = ∠ADC = 45°", m: "$\\triangle ABC$ 是等腰直角三角形，再以 $AD$ 为腰作一个等腰直角三角形，就有“手拉手”。", at: [
        [6, "$\\because\\angle ABC=\\angle ACB=45^\\circ$"],
        [6, "$AK=AD=5$"], [7, "$CK^2=CD^2+DK^2=4^2+50=66$"], [7, "$\\therefore\\angle CDK=\\angle ADC+\\angle ADK=45^\\circ+45^\\circ=90^\\circ$"]] }],
  idea: "三问用的是同一种办法：以 $A$ 为公共顶点，作出第二个等腰三角形，使两个顶角相等，再用 SAS 证明全等。图中只有一个等腰三角形时，第二个要自己作。",
  steps: [
    { title: "第（1）问：证明全等", work: [
        "$\\because\\triangle ACB$ 和 $\\triangle DCE$ 都是等边三角形",
        "$\\therefore AC=BC$，$CD=CE$，$\\angle ACB=\\angle DCE=60^\\circ$（等边三角形的三条边相等，三个角都是 $60^\\circ$）",
        "$\\therefore\\angle ACD=60^\\circ-\\angle DCB=\\angle BCE$（两个 $60^\\circ$ 的角都减去公共的 $\\angle DCB$）",
        "$\\therefore\\triangle CEB\\cong\\triangle CDA$（SAS）"], why: "两个等边三角形有公共顶点 $C$，从 $C$ 出发的边两两相等，所以用 SAS。" },
    { title: "第（1）问：求 $\\angle AEB$", work: [
        "$\\because\\triangle DCE$ 是等边三角形",
        "$\\therefore\\angle CDE=\\angle CED=60^\\circ$（等边三角形的每个角都是 $60^\\circ$）",
        "$\\because$ 点 $A$、$D$、$E$ 在同一条直线上",
        "$\\therefore\\angle CDA=180^\\circ-60^\\circ=120^\\circ$（平角的定义）",
        "$\\therefore\\angle CEB=\\angle CDA=120^\\circ$（全等三角形的对应角相等）",
        "$\\therefore\\angle AEB=\\angle CEB-\\angle CED=120^\\circ-60^\\circ=60^\\circ$"], why: "$\\angle CEB$ 由 $\\angle CED$ 和 $\\angle AEB$ 组成，先求出 $\\angle CEB$，再减去 $60^\\circ$。" },
    { title: "第（2）问①：作第二个等腰三角形", work: [
        "在线段 $BD$ 上取点 $N$，使 $AN=AD$，连接 $AN$（图解一中红色虚线）",
        "$\\therefore\\angle AND=\\angle ADB=40^\\circ$（等边对等角）",
        "$\\therefore\\angle NAD=180^\\circ-40^\\circ-40^\\circ=100^\\circ$（三角形内角和是 $180^\\circ$）",
        "$\\because AB=AC$，$\\angle ABC=40^\\circ$",
        "$\\therefore\\angle ACB=40^\\circ$（等边对等角），$\\angle BAC=180^\\circ-40^\\circ-40^\\circ=100^\\circ$",
        "$\\therefore\\angle BAC=\\angle NAD$"], why: "已有等腰三角形 $ABC$，底角是 $40^\\circ$，$\\angle ADB$ 也是 $40^\\circ$，所以以 $\\angle ADB$ 为底角再作一个等腰三角形。" },
    { title: "第（2）问①：求 $\\angle BDC$", work: [
        "$\\because\\angle BAN=\\angle BAC-\\angle NAC$，$\\angle CAD=\\angle NAD-\\angle NAC$",
        "$\\therefore\\angle BAN=\\angle CAD$",
        "$\\because AB=AC$，$AN=AD$",
        "$\\therefore\\triangle ABN\\cong\\triangle ACD$（SAS）",
        "$\\because\\angle ANB=180^\\circ-\\angle AND=180^\\circ-40^\\circ=140^\\circ$（平角的定义）", "$\\therefore\\angle ADC=\\angle ANB=140^\\circ$（全等三角形的对应角相等）",
        "$\\therefore\\angle BDC=\\angle ADC-\\angle ADB=140^\\circ-40^\\circ=100^\\circ$"], why: "全等把 $\\angle ADC$ 换成 $\\angle ANB$，$\\angle ANB$ 和 $40^\\circ$ 的 $\\angle AND$ 合成平角，能直接求。" },
    { title: "第（2）问②：$BM$ 在 $BC$ 下方", work: [
        "$\\angle BDC$ 会发生变化",
        "在 $DB$ 的延长线上取点 $N$，使 $AN=AD$，连接 $AN$（图解二中红色虚线）",
        "$\\therefore\\angle N=\\angle ADB=40^\\circ$（等边对等角）",
        "$\\therefore\\angle NAD=180^\\circ-40^\\circ-40^\\circ=100^\\circ=\\angle BAC$（①中已求出 $\\angle BAC=100^\\circ$）",
        "$\\because\\angle NAB=\\angle NAD-\\angle BAD$，$\\angle DAC=\\angle BAC-\\angle BAD$",
        "$\\therefore\\angle NAB=\\angle DAC$",
        "$\\because AN=AD$，$AB=AC$",
        "$\\therefore\\triangle ABN\\cong\\triangle ACD$（SAS）",
        "$\\therefore\\angle ADC=\\angle N=40^\\circ$（全等三角形的对应角相等）",
        "$\\therefore\\angle BDC=\\angle ADB+\\angle ADC=40^\\circ+40^\\circ=80^\\circ$"], why: "条件 $AB=AC$、$\\angle ADB=40^\\circ$ 都没有变，所以仍然作等腰三角形 $AND$，只是点 $N$ 的位置变了。" },
    { title: "第（3）问：作等腰直角三角形", work: [
        "$\\because\\angle ABC=\\angle ACB=45^\\circ$",
        "$\\therefore AB=AC$（等角对等边），$\\angle BAC=180^\\circ-45^\\circ-45^\\circ=90^\\circ$（三角形内角和是 $180^\\circ$）",
        "过点 $A$ 作 $AK\\perp AD$，使 $AK=AD=5$，点 $K$ 与点 $C$ 在 $AD$ 的两侧，连接 $DK$、$CK$（图解三中的虚线）",
        "$\\because\\angle BAD=\\angle BAC+\\angle CAD=90^\\circ+\\angle CAD$",
        "$\\angle CAK=\\angle DAK+\\angle CAD=90^\\circ+\\angle CAD$",
        "$\\therefore\\angle BAD=\\angle CAK$",
        "$\\because AB=AC$，$AD=AK$", "$\\therefore\\triangle ABD\\cong\\triangle ACK$（SAS）",
        "$\\therefore BD=CK$（全等三角形的对应边相等）"], why: "$BD$ 所在的三角形不好直接算。作出第二个等腰直角三角形 $ADK$，就能用全等把 $BD$ 换成 $CK$。" },
    { title: "第（3）问：求 $BD^2$", work: [
        "$\\because AK=AD$，$\\angle DAK=90^\\circ$",
        "$\\therefore\\angle ADK=(180^\\circ-90^\\circ)\\div2=45^\\circ$（等边对等角）", "$DK^2=AD^2+AK^2=5^2+5^2=50$（勾股定理）",
        "$\\because\\angle ADC=45^\\circ$",
        "$\\therefore\\angle CDK=\\angle ADC+\\angle ADK=45^\\circ+45^\\circ=90^\\circ$",
        "在 $\\text{Rt}\\triangle CDK$ 中，$CK^2=CD^2+DK^2=4^2+50=66$（勾股定理）",
        "$\\therefore BD^2=CK^2=66$"], why: "两个 $45^\\circ$ 的角拼成 $90^\\circ$，$\\triangle CDK$ 是直角三角形，$CK^2$ 可以用勾股定理求。" }],
  crux: 3,
  end: [7, "$\\therefore BD^2=CK^2=66$"],
  figures: [
    { svg: "<svg viewBox=\"0 0 400 196\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"191.0,26.2 34.0,158.0 127.7,127.5\" fill=\"#e11d48\" fill-opacity=\"0.15\" stroke=\"none\" stroke-width=\"1.6\"/><polygon points=\"191.0,26.2 348.1,158.0 301.8,71.0\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\" stroke-width=\"1.6\"/><polygon points=\"191.0,26.2 34.0,158.0 348.1,158.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"191.0\" y1=\"26.2\" x2=\"301.8\" y2=\"71.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"301.8\" y1=\"71.0\" x2=\"348.1\" y2=\"158.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"34.0\" y1=\"158.0\" x2=\"349.8\" y2=\"55.4\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"191.0\" y1=\"26.2\" x2=\"127.7\" y2=\"127.5\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M283.3 63.5 A20 20 0 0 0 282.8 77.2\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><path d=\"M138.3 110.6 A20 20 0 0 1 146.8 121.4\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"156.2\" y1=\"72.5\" x2=\"164.7\" y2=\"77.8\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"154.1\" y1=\"75.9\" x2=\"162.6\" y2=\"81.2\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"242.7\" y1=\"52.5\" x2=\"246.4\" y2=\"43.2\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"246.4\" y1=\"54.0\" x2=\"250.2\" y2=\"44.7\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"109.3\" y1=\"88.3\" x2=\"115.7\" y2=\"95.9\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"266.3\" y1=\"95.9\" x2=\"272.8\" y2=\"88.3\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><text x=\"189.0\" y=\"18.2\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"21.0\" y=\"167.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"360.1\" y=\"169.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"305.8\" y=\"63.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"361.8\" y=\"57.4\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><text x=\"131.7\" y=\"146.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">N</text></svg>", caption: "图解一：第（2）问①，点 $N$ 在线段 $BD$ 上", legend: [
        { color: "#e11d48", style: "dash", label: "$AN$，且 $AN=AD$" },
        { color: "#16a34a", style: "mark", label: "$\\angle AND=\\angle ADN=40^\\circ$" },
        { color: "#e11d48", style: "fill", label: "$\\triangle ABN$" },
        { color: "#2563eb", style: "fill", label: "$\\triangle ACD$，与 $\\triangle ABN$ 全等" }] },
    { svg: "<svg viewBox=\"0 0 430 250\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"242.4,27.6 106.0,142.0 24.6,115.6\" fill=\"#e11d48\" fill-opacity=\"0.15\" stroke=\"none\" stroke-width=\"1.6\"/><polygon points=\"242.4,27.6 378.7,142.0 366.8,226.7\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\" stroke-width=\"1.6\"/><polygon points=\"242.4,27.6 106.0,142.0 378.7,142.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"242.4\" y1=\"27.6\" x2=\"366.8\" y2=\"226.7\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"366.8\" y1=\"226.7\" x2=\"378.7\" y2=\"142.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"106.0\" y1=\"142.0\" x2=\"397.2\" y2=\"236.6\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"242.4\" y1=\"27.6\" x2=\"24.6\" y2=\"115.6\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"106.0\" y1=\"142.0\" x2=\"24.6\" y2=\"115.6\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M356.2 209.8 A20 20 0 0 0 347.8 220.6\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><path d=\"M43.2 108.1 A20 20 0 0 1 43.6 121.7\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"133.5\" y1=\"66.2\" x2=\"137.2\" y2=\"75.5\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"129.8\" y1=\"67.7\" x2=\"133.5\" y2=\"77.0\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"299.3\" y1=\"128.1\" x2=\"307.8\" y2=\"122.8\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"301.4\" y1=\"131.5\" x2=\"309.9\" y2=\"126.2\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"171.0\" y1=\"81.0\" x2=\"177.4\" y2=\"88.6\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"307.3\" y1=\"88.6\" x2=\"313.7\" y2=\"81.0\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><text x=\"242.4\" y=\"19.6\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"102.0\" y=\"162.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"390.7\" y=\"145.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"362.8\" y=\"247.7\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"409.2\" y=\"244.6\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><text x=\"11.6\" y=\"120.6\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">N</text></svg>", caption: "图解二：第（2）问②，点 $N$ 在 $DB$ 的延长线上", legend: [
        { color: "#e11d48", style: "dash", label: "$AN$ 和 $BN$，且 $AN=AD$" },
        { color: "#16a34a", style: "mark", label: "$\\angle N=\\angle ADN=40^\\circ$" },
        { color: "#e11d48", style: "fill", label: "$\\triangle ABN$" },
        { color: "#2563eb", style: "fill", label: "$\\triangle ACD$，与 $\\triangle ABN$ 全等" }] },
    { svg: "<svg viewBox=\"0 0 420 416\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"252.0,254.0 376.5,349.5 32.0,254.0\" fill=\"#e11d48\" fill-opacity=\"0.15\" stroke=\"none\" stroke-width=\"1.6\"/><polygon points=\"252.0,254.0 156.5,378.5 252.0,34.0\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\" stroke-width=\"1.6\"/><line x1=\"252.0\" y1=\"254.0\" x2=\"32.0\" y2=\"254.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"32.0\" y1=\"254.0\" x2=\"156.5\" y2=\"378.5\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"156.5\" y1=\"378.5\" x2=\"376.5\" y2=\"349.5\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"252.0\" y1=\"254.0\" x2=\"376.5\" y2=\"349.5\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"252.0\" y1=\"254.0\" x2=\"156.5\" y2=\"378.5\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"32.0\" y1=\"254.0\" x2=\"376.5\" y2=\"349.5\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"252.0\" y1=\"254.0\" x2=\"252.0\" y2=\"34.0\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"32.0\" y1=\"254.0\" x2=\"252.0\" y2=\"34.0\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"156.5\" y1=\"378.5\" x2=\"252.0\" y2=\"34.0\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M241.0 254.0 L241.0 243.0 L252.0 243.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\"/><path d=\"M39.8 261.8 L47.6 254.0 L39.8 246.2\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.3\"/><path d=\"M260.7 260.7 L254.0 269.4 L245.3 262.7\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"144.0\" y1=\"249.0\" x2=\"144.0\" y2=\"259.0\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"140.0\" y1=\"249.0\" x2=\"140.0\" y2=\"259.0\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"257.0\" y1=\"146.0\" x2=\"247.0\" y2=\"146.0\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"257.0\" y1=\"142.0\" x2=\"247.0\" y2=\"142.0\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"311.2\" y1=\"305.7\" x2=\"317.3\" y2=\"297.8\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"200.3\" y1=\"313.2\" x2=\"208.2\" y2=\"319.3\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><text x=\"265.0\" y=\"254.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"19.0\" y=\"261.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"152.5\" y=\"398.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"388.5\" y=\"362.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"263.0\" y=\"33.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">K</text><text x=\"146.0\" y=\"245.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">5</text><text x=\"83.2\" y=\"328.2\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">4</text></svg>", caption: "图解三：第（3）问。按 $AD=5$、$CD=4$ 画图，$BC$ 与 $AD$ 不平行，不要当成平行来用", legend: [
        { color: "#e11d48", style: "dash", label: "$AK\\perp AD$，$AK=AD=5$，连接 $DK$" },
        { color: "#2563eb", style: "dash", label: "$CK$，等于 $BD$" },
        { color: "#16a34a", style: "mark", label: "$\\angle CDK=90^\\circ$，由 $\\angle ADC$ 和 $\\angle ADK$ 两个 $45^\\circ$ 的角拼成" },
        { color: "#e11d48", style: "fill", label: "$\\triangle ABD$" },
        { color: "#2563eb", style: "fill", label: "$\\triangle ACK$，与 $\\triangle ABD$ 全等" }] }],
  pitfalls: [
    "第（2）问②照抄①的结果，写成 $100^\\circ$。射线 $BM$ 换到 $BC$ 下方后，$\\angle BDC$ 等于 $\\angle ADB$ 与 $\\angle ADC$ 的和，不再是差。",
    "第（3）问把点 $K$ 取在点 $C$ 的同一侧，$\\angle CDK$ 就不是 $90^\\circ$，不能用勾股定理。"],
  summary: "看到等腰三角形和一个与底角相等的角，就以同一个顶点再作一个顶角相等的等腰三角形，用 SAS 证明全等，把角或边换过去。" }
} };
})();
