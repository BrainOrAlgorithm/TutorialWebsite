window.JINAN_PAPERS = window.JINAN_PAPERS || [];
window.JINAN_PAPERS.push({
  id: "jn-9-math-a-zhensheng-aug-2026",
  title: "2026年8月济南振声高中部选拔数学素养真题卷",
  shortTitle: "26.8振声高中选拔数学",
  stage: "zhongkao",
  stageLabel: "初中 · 济南中考",
  grade: "九年级",
  semester: "九年级上册",
  term: "上学期",
  subject: "数学",
  year: "2026",
  schoolYear: "2026-2027学年",
  district: "历城区",
  sourceOrg: "济南振声学校",
  date: "2026.8",
  examDate: "2026年8月",
  examType: "高中选拔",
  totalScore: 100,
  examTime: "满分 100 分",
  tags: [
    "2026选拔",
    "历城区",
    "济南振声学校",
    "九年级数学",
    "3幅原卷图"
  ],
  summary: "完整收录2026年8月济南振声高中部选拔考试数学素养真题全卷（共3页，6道解答与证明大题，满分100分），配备3幅纯白底无水印原卷配图，严格还原纯题干并逐题独立核验完整证明与解答。",
  sections: [
    {
      id: "sec-solve",
      title: "一、解答与证明题（本卷共6小题，满分100分）",
      type: "fill",
      instruction: "解答应写出文字说明、证明过程或演算步骤。",
      questions: [
        {
          num: 1,
          score: 10,
          mode: "draw",
          stem: "叙述并证明勾股定理．",
          answer: "定理叙述：直角三角形两直角边的平方和等于斜边的平方。若直角三角形的两条直角边长分别为 $a$、$b$，斜边长为 $c$，则 $a^{2} + b^{2} = c^{2}$。\n证明（赵爽弦图法）：取四个全等的直角三角形（直角边长为 $a$、$b$，斜边长为 $c$），将它们拼接为一个边长为 $c$ 的大正方形，中间围成一个边长为 $|b - a|$ 的小正方形。大正方形的面积既可直接表示为 $c^{2}$，也可表示为四个直角三角形面积与中间小正方形面积之和，即 $c^{2} = 4 \\times \\frac{1}{2}ab + (b - a)^{2} = 2ab + a^{2} - 2ab + b^{2} = a^{2} + b^{2}$，故勾股定理得证。",
          analysis: "本题考察勾股定理的准确表述与经典面积证法。利用赵爽弦图将 $4$ 个全等直角三角形拼成边长为 $c$ 的大正方形和边长为 $|b - a|$ 的中间小正方形，用同一图形面积的两种表示列等式并展开化简，消去 $2ab$ 即可证得 $a^{2} + b^{2} = c^{2}$。"
        },
        {
          num: 2,
          score: 10,
          mode: "draw",
          visual: "math9a_zs_aug_26_q2",
          stem: "在 $\\triangle ABC$ 中，$AB = AC$，$\\angle BAC = 100^{\\circ}$，$BD$ 平分 $\\angle ABC$ 且交 $AC$ 于点 $D$．\n求证：$BC = BD + AD$．",
          answer: "证明：在 $BC$ 上截取 $BE = BD$，连接 $DE$。\n由 $AB = AC$、$\\angle BAC = 100^{\\circ}$，得 $\\angle ABC = \\angle C = \\frac{180^{\\circ} - 100^{\\circ}}{2} = 40^{\\circ}$；因 $BD$ 平分 $\\angle ABC$，故 $\\angle ABD = \\angle DBC = 20^{\\circ}$。\n在等腰 $\\triangle BDE$ 中，$BE = BD$、$\\angle DBE = 20^{\\circ}$，故 $\\angle BED = \\angle BDE = \\frac{180^{\\circ} - 20^{\\circ}}{2} = 80^{\\circ}$；由三角形外角性质得 $\\angle EDC = \\angle BED - \\angle C = 80^{\\circ} - 40^{\\circ} = 40^{\\circ} = \\angle C$，从而 $DE = EC$。\n过点 $D$ 作 $DM \\perp BC$ 于点 $M$，作 $DN \\perp BA$ 交 $BA$ 的延长线于点 $N$。由角平分线性质得 $DM = DN$；因 $\\triangle BDE$ 中 $\\angle DBE = 20^{\\circ}$、$\\angle DEB = 80^{\\circ}$ 均为锐角，垂足 $M$ 在线段 $BE$ 上，故 $\\angle DEM = \\angle DEB = 80^{\\circ}$，又 $\\angle DAN = 180^{\\circ} - 100^{\\circ} = 80^{\\circ}$，所以 $\\angle DAN = \\angle DEM$。\n在 $\\triangle DAN$ 与 $\\triangle DEM$ 中，$\\angle DNA = \\angle DME = 90^{\\circ}$，$\\angle DAN = \\angle DEM$，$DN = DM$，故 $\\triangle DAN \\cong \\triangle DEM$（AAS），得 $AD = DE$。\n结合 $DE = EC$ 与 $BE = BD$，得 $BC = BE + EC = BD + AD$，命题得证。",
          analysis: "本题是“截长补短”证线段和差关系的经典几何证明。在 $BC$ 上截取 $BE = BD$ 后，由等腰三角形内角与外角导出 $\\angle BED = 80^{\\circ}$、$\\angle EDC = 40^{\\circ} = \\angle C$（即 $DE = EC$），再过点 $D$ 向角两边作垂线证 $\\triangle DAN \\cong \\triangle DEM$（AAS）得 $AD = DE$，亦可另取 $BF = BA$ 证 $\\triangle ABD \\cong \\triangle FBD$ 推得 $AD = DF = DE = EC$。"
        },
        {
          num: 3,
          score: 10,
          mode: "draw",
          stem: "证明：$0.\\dot{9} = 1$（即无限循环小数 $0.999\\cdots = 1$）．",
          answer: "证明：按无限循环小数的严格定义，$0.999\\cdots$ 是数列 $\\{a_{n}\\}$ 的极限，其中 $a_{n} = 0.\\underbrace{99\\cdots 9}_{n\\text{个}9} = 9 \\times 10^{-1} + 9 \\times 10^{-2} + \\cdots + 9 \\times 10^{-n}$。\n第一步（证明极限存在）：对任意正整数 $n$，$a_{n+1} = a_{n} + 9 \\times 10^{-(n+1)} \\gt a_{n}$，故 $\\{a_{n}\\}$ 严格单调递增；由等比数列求和公式得 $a_{n} = 9 \\times \\frac{0.1 \\times (1 - 0.1^{n})}{1 - 0.1} = 1 - 10^{-n} \\lt 1$，故 $\\{a_{n}\\}$ 有上界 $1$。由单调有界定理，极限 $\\lim_{n \\to \\infty} a_{n}$ 存在且为确定的实数。\n第二步（计算极限）：$\\lim_{n \\to \\infty} a_{n} = \\lim_{n \\to \\infty} (1 - 10^{-n}) = 1 - \\lim_{n \\to \\infty} 10^{-n} = 1$。\n因此 $0.\\dot{9} = 0.999\\cdots = 1$，命题得证。",
          analysis: "严格证明 $0.\\dot{9} = 1$ 需基于实数极限定义，而非仅做形式代数运算。将部分和写为等比数列前 $n$ 项和 $a_{n} = 1 - 10^{-n}$，先由单调有界定理说明极限存在，再由 $\\lim_{n \\to \\infty} 10^{-n} = 0$ 计算极限即可严密完成证明。"
        },
        {
          num: 4,
          score: 30,
          mode: "draw",
          visual: "math9a_zs_aug_26_q4",
          stem: "用贵金属制作一个无盖圆柱形茶杯，设茶杯的容积 $V$ 为定值．问当底面半径 $r$ 与杯高 $h$ 取何值时，制作茶杯的用料最省？",
          answer: "当底面半径与杯高相等，即 $r = h = \\sqrt[3]{\\frac{V}{\\pi}}$ 时，制作茶杯的用料最省。\n解答过程：用料最省等价于无盖圆柱的表面积 $S = \\pi r^{2} + 2\\pi rh$（$r \\gt 0$，$h \\gt 0$）最小。由容积约束 $V = \\pi r^{2}h$ 得 $h = \\frac{V}{\\pi r^{2}}$，代入表面积公式消去 $h$，得 $S(r) = \\pi r^{2} + \\frac{2V}{r} = \\pi r^{2} + \\frac{V}{r} + \\frac{V}{r}$。\n对三个正数应用三元均值不等式 $a + b + c \\ge 3\\sqrt[3]{abc}$（当且仅当 $a = b = c$ 时取等号），得 $S(r) \\ge 3\\sqrt[3]{\\pi r^{2} \\cdot \\frac{V}{r} \\cdot \\frac{V}{r}} = 3\\sqrt[3]{\\pi V^{2}}$。\n等号成立当且仅当 $\\pi r^{2} = \\frac{V}{r}$，即 $\\pi r^{3} = V$，解得 $r = \\sqrt[3]{\\frac{V}{\\pi}}$；代入 $h = \\frac{V}{\\pi r^{2}}$ 化简得 $h = \\sqrt[3]{\\frac{V}{\\pi}} = r$。综上，当 $r = h = \\sqrt[3]{\\frac{V}{\\pi}}$ 时用料最省。",
          analysis: "本题考察将实际几何最值问题转化为一元函数极值的建模与配凑技巧。利用定容积 $V = \\pi r^{2}h$ 消去 $h$ 后，将 $\\frac{2V}{r}$ 拆为 $\\frac{V}{r} + \\frac{V}{r}$ 使三项乘积中 $r$ 恰好消去，即可直接由三元均值不等式（或求导令 $S'(r) = 0$）得出最优解 $r = h = \\sqrt[3]{\\frac{V}{\\pi}}$。"
        },
        {
          num: 5,
          score: 30,
          mode: "draw",
          visual: "math9a_zs_aug_26_q5",
          stem: "设 $S$ 是由 $x$ 轴、抛物线 $y = x^{2}$ 与直线 $x = 1$ 围成的曲边三角形的面积．\n求证：$S = \\frac{1}{3}$．\n提示：参考阿基米德穷竭法的思路，将区间 $[0, 1]$ 等分为若干份，用内接小矩形的面积和逼近曲边三角形面积，通过取极限完成证明．",
          answer: "证明：将区间 $[0, 1]$ 等分为 $n$ 个长度均为 $\\frac{1}{n}$ 的小区间 $\\left[\\frac{k - 1}{n}, \\frac{k}{n}\\right]$（$k = 1, 2, \\cdots, n$）。\n因为 $y = x^{2}$ 在 $[0, 1]$ 上严格单调递增，在第 $k$ 个小区间上，曲边梯形的面积严格介于以左端点函数值 $\\left(\\frac{k - 1}{n}\\right)^{2}$ 为高的内接小矩形面积与以右端点函数值 $\\left(\\frac{k}{n}\\right)^{2}$ 为高的外切小矩形面积之间。\n对 $n$ 个小区间求和，记内接小矩形面积和为 $s_{n}$、外切小矩形面积和为 $S_{n}$，则 $s_{n} \\lt S \\lt S_{n}$。\n利用自然数平方和公式 $1^{2} + 2^{2} + \\cdots + m^{2} = \\frac{m(m + 1)(2m + 1)}{6}$，算得：\n$s_{n} = \\sum_{k = 1}^{n} \\frac{1}{n}\\left(\\frac{k - 1}{n}\\right)^{2} = \\frac{0^{2} + 1^{2} + \\cdots + (n - 1)^{2}}{n^{3}} = \\frac{(n - 1)n(2n - 1)}{6n^{3}} = \\frac{1}{6}\\left(1 - \\frac{1}{n}\\right)\\left(2 - \\frac{1}{n}\\right)$，\n$S_{n} = \\sum_{k = 1}^{n} \\frac{1}{n}\\left(\\frac{k}{n}\\right)^{2} = \\frac{1^{2} + 2^{2} + \\cdots + n^{2}}{n^{3}} = \\frac{n(n + 1)(2n + 1)}{6n^{3}} = \\frac{1}{6}\\left(1 + \\frac{1}{n}\\right)\\left(2 + \\frac{1}{n}\\right)$。\n令 $n \\to \\infty$，得 $\\lim_{n \\to \\infty} s_{n} = \\frac{1}{6} \\times 1 \\times 2 = \\frac{1}{3}$ 且 $\\lim_{n \\to \\infty} S_{n} = \\frac{1}{6} \\times 1 \\times 2 = \\frac{1}{3}$。由夹逼准则得 $S = \\frac{1}{3}$，命题得证。",
          analysis: "本题考察“分割—近似—求和—取极限”的穷竭法与定积分思想。借助 $y = x^{2}$ 在 $[0, 1]$ 上的单调性，分别用内接矩形和 $s_{n}$ 与外切矩形和 $S_{n}$ 夹逼面积 $S$，再结合平方和公式化简并令 $n \\to \\infty$，由夹逼准则即可严密证得 $S = \\frac{1}{3}$。"
        },
        {
          num: 6,
          score: 10,
          mode: "draw",
          stem: "请作答：\n（1）什么是哥德巴赫猜想？\n（2）举例说明我国数学家对哥德巴赫猜想作出了哪些贡献．",
          answer: "（1）哥德巴赫猜想是 1742 年德国数学家哥德巴赫在与欧拉通信中提出的著名数论猜想，经欧拉整理后的现代等价表述（偶数哥德巴赫猜想，简称“$1+1$”）为：任一大于 $2$ 的偶数都可以表示为两个素数（质数）之和。（由其可直接推得的奇数哥德巴赫猜想“任一大于 $5$ 的奇数都可表示为三个素数之和”已于 2013 年获证，而偶数哥德巴赫猜想至今尚未完全证明。）\n（2）我国数学家在哥德巴赫猜想研究中作出了世界公认的杰出贡献，例如：① 华罗庚在堆垒素数论与三素数定理研究中作出奠基性工作，并培养和带领了中国哥德巴赫猜想研究学派；② 王元于 1956 年证明“$3+4$”、1957 年证明“$2+3$”，是我国最早系统运用筛法推进该猜想并取得国际领先成果的数学家；③ 潘承洞于 1962 年证明“$1+5$”、1963 年证明“$1+4$”；④ 陈景润于 1966 年宣布、1973 年发表完整证明了“$1+2$”（陈氏定理）：任何充分大的偶数都可以表示为一个素数与一个不超过两个素数乘积的数之和，这是迄今最接近“$1+1$”的里程碑式成果。",
          analysis: "本题考察数学史与数学文化素养。回答第（1）问需准确写出“任一大于 $2$ 的偶数”和“两个素数之和”两个关键条件；回答第（2）问按研究推进脉络列举华罗庚、王元、潘承洞、陈景润等我国代表数学家及其标志性成果（重点突出陈景润的“$1+2$”陈氏定理）即可。"
        }
      ]
    }
  ]
});
