/* 2025 年 5 月济南市长清区九年级二模数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-b-changqing-ym2-2025"] = { q: {
"1": {
  answer: "B",
  knowledge: [{"name":"倒数","content":"乘积是 $1$ 的两个数互为倒数。求一个分数的倒数时，把分子和分母交换位置，正负号不变。"}],
  keys: [
    {"q":"-1/5","m":"这是负数。两个数相乘要得正数 1，另一个数也必须是负数。","at":[[1,"$-\\dfrac{1}{5}\\times(-5)=1$"]]},
    {"goal":true,"q":"倒数","m":"找一个数，使它和题目给的数相乘等于 1。"}
  ],
  idea: "想一想：$-\\dfrac{1}{5}$ 乘哪个数等于 $1$。",
  steps: [
    {"title":"找出与 $-\\dfrac{1}{5}$ 相乘得 $1$ 的数","work":["$-\\dfrac{1}{5}\\times(-5)=1$","$\\therefore-\\dfrac{1}{5}$ 的倒数是 $-5$（乘积是 $1$ 的两个数互为倒数）"],"why":"倒数的意思就是“两个数相乘得 1”，所以用乘法来找。"}
  ],
  end: [1,"$-5$"],
  options: [
    {"key":"A","correct":false,"reason":"$-\\dfrac{1}{5}\\times\\left(-\\dfrac{1}{5}\\right)=\\dfrac{1}{25}$，乘积不是 $1$。"},
    {"key":"B","correct":true,"reason":"分子、分母交换了位置，负号也保留了。"},
    {"key":"C","correct":false,"reason":"$\\dfrac{1}{5}$ 是 $-\\dfrac{1}{5}$ 的相反数，这是把“倒数”看成了“相反数”。"},
    {"key":"D","correct":false,"reason":"分子、分母交换了位置，却把负号丢了；$-\\dfrac{1}{5}\\times5=-1$，不是 $1$。"}
  ],
  pitfalls: ["把倒数和相反数弄混：求相反数只改正负号，求倒数只交换分子、分母的位置。"],
  summary: "求倒数：分子、分母交换位置，正负号照抄。"
},
"2": {
  answer: "A",
  knowledge: [{"name":"三视图","content":"从正面看到的图形叫主视图，从左面看到的图形叫左视图，从上面看到的图形叫俯视图。"}],
  keys: [
    {"q":"瓶身是圆的","src":"题图","m":"瓶子绕竖直的中心线转动，样子不变，所以从正面看和从左面看是一样的。","at":[[1,"瓶身是圆的"]]},
    {"goal":true,"q":"下列说法正确的是","m":"比较三个方向看到的图形，找出相同的。"}
  ],
  idea: "分别想出从正面、左面、上面看到的图形，再比较。",
  steps: [
    {"title":"比较主视图和左视图","work":["瓶身是圆的，从正面看和从左面看，看到的都是同一个花瓶轮廓","$\\therefore$ 主视图与左视图相同"],"why":"瓶子是绕中心线转一圈形成的形状，站在正面看和站在左面看没有差别。"},
    {"title":"看俯视图","work":["从上往下看，看到的是圆形","$\\therefore$ 俯视图与主视图、左视图都不相同"],"why":"选项里还拿俯视图来比较，所以要把从上面看到的图形也想出来。"}
  ],
  crux: 1,
  end: [1,"$\\therefore$ 主视图与左视图相同"],
  options: [
    {"key":"A","correct":true,"reason":"从正面看和从左面看，都是同样的花瓶轮廓。"},
    {"key":"B","correct":false,"reason":"主视图是花瓶轮廓，俯视图是圆形，不相同。"},
    {"key":"C","correct":false,"reason":"左视图是花瓶轮廓，俯视图是圆形，不相同。"},
    {"key":"D","correct":false,"reason":"俯视图是圆形，和另外两个视图不同，不能说三个都相同。"}
  ],
  pitfalls: ["把俯视图也想成花瓶的样子。俯视图是从上往下看，看不到瓶身的高矮，只看到圆形。"],
  summary: "瓶、杯这类圆形的器物竖直放置时，主视图和左视图相同，俯视图是圆形。"
},
"3": {
  answer: "C",
  knowledge: [{"name":"科学记数法","content":"把一个大于 $10$ 的数写成 $a\\times10^{n}$ 的形式，其中 $1\\le a<10$，$n$ 是正整数。小数点向左移动几位，$n$ 就是几。"}],
  keys: [
    {"q":"2870000","m":"这个数一共有 7 位，小数点原来在最后一个 0 的后面。","at":[[1,"$2870000$"],[2,"$\\therefore2870000=2.87\\times10^{6}$"]]},
    {"goal":true,"q":"用科学记数法表示","m":"乘号前面的数必须大于或等于 1，并且小于 10。"}
  ],
  idea: "先定乘号前面的数，再数小数点移动了几位。",
  steps: [
    {"title":"确定 $a$","work":["把 $2870000$ 的小数点移到 $2$ 的后面，得 $a=2.87$"],"why":"$a$ 要满足 $1\\le a<10$，所以小数点只能放在第一个数字 $2$ 的后面。"},
    {"title":"确定 $n$","work":["小数点从最后一个 $0$ 的后面移到 $2$ 的后面，向左移动了 $6$ 位，$\\therefore n=6$","$\\therefore2870000=2.87\\times10^{6}$"],"why":"$n$ 就是小数点向左移动的位数。"}
  ],
  crux: 2,
  end: [2,"$\\therefore2870000=2.87\\times10^{6}$"],
  options: [
    {"key":"A","correct":false,"reason":"$0.287$ 小于 $1$，不满足 $1\\le a<10$，不是科学记数法的写法。"},
    {"key":"B","correct":false,"reason":"$0.287$ 小于 $1$，写法不对；而且 $0.287\\times10^{6}=287000$，比原数少一个 $0$。"},
    {"key":"C","correct":true,"reason":"$2.87$ 在 $1$ 和 $10$ 之间，小数点向左移动了 $6$ 位，指数是 $6$。"},
    {"key":"D","correct":false,"reason":"$2.87\\times10^{7}=28700000$，比原数多一个 $0$。这是把整数的位数 $7$ 当成了指数。"}
  ],
  pitfalls: ["直接把整数的位数 $7$ 当成指数。指数要比整数的位数少 $1$，这里是 $7-1=6$。"],
  summary: "大数写成科学记数法：先让 $a$ 满足 $1\\le a<10$，再用整数的位数减 $1$ 得到指数。"
},
"4": {
  answer: "A",
  knowledge: [{"name":"平行线的性质","content":"两直线平行，同位角相等。直尺的上、下两条边互相平行，看到直尺就可以用。"},{"name":"平角","content":"一条直线上，以同一点为顶点、依次相邻的几个角合起来是 $180^\\circ$。"}],
  keys: [
    {"q":"60°角","m":"三角板放在直尺下边缘上的那个角是 $60^\\circ$。","at":[[1,"$\\therefore\\angle1+60^\\circ+\\angle3=180^\\circ$"]]},
    {"q":"顶点放在直尺的一边上","m":"这个顶点处的三个角排在同一条直线上，合起来是 $180^\\circ$。","at":[[1,"直尺下边缘是一条直线"]]},
    {"q":"∠1 = 80°","m":"代入后就能求出顶点处剩下的角。","at":[[1,"$\\therefore\\angle3=180^\\circ-80^\\circ-60^\\circ=40^\\circ$"]]},
    {"q":"直尺的上、下边缘互相平行","src":"直尺的形状","m":"有平行线，就能找到相等的同位角。","at":[[2,"直尺的上、下边缘互相平行"]]},
    {"goal":true,"q":"∠2 的度数","m":"$\\angle2$ 在直尺的上边缘，要先把它换到下边缘。"}
  ],
  idea: "先求直尺下边缘上剩下的 $\\angle3$，再用平行线把 $\\angle3$ 换成 $\\angle2$。",
  steps: [
    {"title":"求顶点处剩下的角 $\\angle3$","work":["$\\angle3$ 表示三角板的斜边（最长的边）与直尺下边缘右侧所夹的角（图中下方的红色角）","∵ 直尺下边缘是一条直线","$\\therefore\\angle1+60^\\circ+\\angle3=180^\\circ$（平角的定义）","$\\therefore\\angle3=180^\\circ-80^\\circ-60^\\circ=40^\\circ$"],"why":"$\\angle1$ 和 $60^\\circ$ 的角都在三角板的这个顶点处，用平角就能求出第三个角。"},
    {"title":"把 $\\angle3$ 换成 $\\angle2$","work":["∵ 直尺的上、下边缘互相平行","$\\therefore\\angle2=\\angle3=40^\\circ$（两直线平行，同位角相等）"],"why":"$\\angle2$ 和 $\\angle3$ 都在三角板斜边的右侧、直尺边缘的上方，位置相同，是同位角。"}
  ],
  crux: 1,
  end: [2,"$\\therefore\\angle2=\\angle3=40^\\circ$"],
  options: [
    {"key":"A","correct":true,"reason":"$\\angle2$ 等于 $180^\\circ$ 减去 $80^\\circ$ 和 $60^\\circ$ 后剩下的角。"},
    {"key":"B","correct":false,"reason":"把三角板当成了含 $45^\\circ$ 角的那一块。"},
    {"key":"C","correct":false,"reason":"把三角板的 $60^\\circ$ 角当成了 $\\angle2$，这两个角不是同位角。"},
    {"key":"D","correct":false,"reason":"误以为 $\\angle1=\\angle2$。和 $\\angle2$ 相等的同位角是 $\\angle3$，不是 $\\angle1$。"}
  ],
  pitfalls: ["看到平行线就写 $\\angle1=\\angle2$。$\\angle1$ 的一条边是三角板较短的直角边，$\\angle2$ 的一条边是三角板的斜边，$\\angle1$ 和 $\\angle2$ 不是同一条截线形成的角，不能用平行线的性质。"],
  summary: "三角板和直尺的题：先用平角求出顶点处的角，再用直尺两边平行把角换位置。",
  figures: [
    {"svg":"<svg viewBox=\"0 0 400 250\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"25.0,222.0 375.0,222.0 375.0,174.0 25.0,174.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><polygon points=\"120.0,222.0 97.4,94.0 319.2,54.9\" fill=\"#94a3b8\" fill-opacity=\"0.12\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><path d=\"M99.3 104.8 L110.2 102.9 L108.3 92.1\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><path d=\"M144.0 222.0 A24 24 0 0 0 138.4 206.6\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><path d=\"M201.2 174.0 A24 24 0 0 0 195.6 158.6\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><path d=\"M144.5 201.4 A32 32 0 0 0 114.4 190.5\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><path d=\"M116.5 202.3 A20 20 0 0 0 100.0 222.0\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.8\"/><text x=\"162.0\" y=\"215.0\" font-family=\"sans-serif\" font-size=\"15\" fill=\"#e11d48\" text-anchor=\"middle\">∠3</text><text x=\"219.2\" y=\"166.0\" font-family=\"sans-serif\" font-size=\"15\" fill=\"#e11d48\" text-anchor=\"middle\">∠2</text><text x=\"144.0\" y=\"163.0\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#2563eb\" text-anchor=\"middle\">60°</text><text x=\"88.0\" y=\"215.0\" font-family=\"sans-serif\" font-size=\"15\" fill=\"#16a34a\" text-anchor=\"middle\">∠1</text></svg>","caption":"三角板的顶点在直尺下边缘上，$\\angle1$、$60^\\circ$ 角、$\\angle3$ 合成一个平角。","legend":[{"color":"#e11d48","style":"mark","label":"相等的同位角 $\\angle2=\\angle3$"},{"color":"#2563eb","style":"mark","label":"三角板的 $60^\\circ$ 角"},{"color":"#16a34a","style":"mark","label":"已知的 $\\angle1=80^\\circ$"}]}
  ]
},
"5": {
  answer: "A",
  knowledge: [{"name":"轴对称图形","content":"沿一条直线对折，直线两旁的部分能完全重合的图形。"},{"name":"中心对称图形","content":"绕一个点旋转 $180^\\circ$ 后，能和原来的图形完全重合的图形。"}],
  keys: [
    {"q":"既是轴对称图形又是中心对称图形","m":"两个条件都要满足，只满足一个不能选。","at":[["idea","两项都满足"]]}
  ],
  idea: "每个图做两次检查：左右（或上下）对折能不能重合；倒过来（旋转 $180^\\circ$）看是不是和原来一样。选两项都满足的。",
  steps: [
    {"title":"检查能不能对折重合","work":["图 A、图 B 左右对折能重合，是轴对称图形","图 C、图 D 左右对折、上下对折、斜着对折都不能重合，不是轴对称图形"],"why":"先用对折排除两个图，剩下的再检查旋转。"},
    {"title":"在图 A、图 B 中检查旋转 $180^\\circ$","work":["图 A 旋转 $180^\\circ$ 后和原来一样，是中心对称图形","图 B 倒过来后，上面的一横跑到了下面，和原来不一样，不是中心对称图形","$\\therefore$ 两个条件都满足的是图 A"],"why":"把图倒过来看，就相当于旋转了 $180^\\circ$。"}
  ],
  crux: 2,
  end: [2,"$\\therefore$ 两个条件都满足的是图 A"],
  options: [
    {"key":"A","correct":true,"reason":"四个角上的回形花纹左右对称、上下也对称，倒过来看和原来一样。"},
    {"key":"B","correct":false,"reason":"只是轴对称图形，倒过来后和原来不同。"},
    {"key":"C","correct":false,"reason":"上半部分左、右两边的花纹不同，左右对折不重合；上、下两部分的花纹也不同，上下对折不重合，倒过来也不重合。"},
    {"key":"D","correct":false,"reason":"只是中心对称图形。左上那块花纹和右上、左下两块都不同，左右对折、上下对折都不能重合。"}
  ],
  pitfalls: ["图 D 倒过来和原来一样，看起来很整齐，就误以为它也是轴对称图形。左上那块像字母 S，右上那块像字母 D，对折后并不重合。"],
  summary: "判断两种对称：对折看轴对称，倒过来看中心对称。"
},
"6": {
  answer: "B",
  knowledge: [{"name":"同底数幂的乘法","content":"$a^{m}\\cdot a^{n}=a^{m+n}$，底数不变，指数相加。"},{"name":"积的乘方","content":"$(ab)^{n}=a^{n}b^{n}$，括号里的每个因数都要乘方。"},{"name":"完全平方公式","content":"$(a+b)^2=a^2+2ab+b^2$。"}],
  keys: [
    {"q":"计算正确","m":"四个式子各算一遍，和选项右边比较，相同的才对。","at":[["idea","逐个算出左边"]]}
  ],
  idea: "逐个算出左边，再和右边比较。",
  steps: [
    {"title":"逐个计算","work":["A：$a^2\\cdot a^3=a^{2+3}=a^5$","B：$(-2a)^2=(-2)^2\\cdot a^2=4a^2$","C：$3(a-b)=3a-3b$","D：$(a+b)^2=a^2+2ab+b^2$"],"why":"每个式子用的公式不同，先认出是哪一种运算，再套对应的公式。"}
  ],
  end: [1,"$(-2a)^2=(-2)^2\\cdot a^2=4a^2$"],
  options: [
    {"key":"A","correct":false,"reason":"把指数 $2$ 和 $3$ 相乘了。同底数幂相乘，指数应该相加。"},
    {"key":"B","correct":true,"reason":"$-2$ 和 $a$ 都平方了，负数的平方是正数。"},
    {"key":"C","correct":false,"reason":"括号外的 $3$ 只乘了 $a$，漏乘了 $b$。"},
    {"key":"D","correct":false,"reason":"漏掉了中间的 $2ab$。"}
  ],
  pitfalls: ["认为 $(a+b)^2$ 就是 $a^2+b^2$。用 $a=1$，$b=1$ 试一下：左边是 $4$，右边是 $2$，不相等。"],
  summary: "判断整式运算：先认出运算类型，再对照公式检查指数、系数和漏项。"
},
"7": {
  answer: "C",
  knowledge: [{"name":"用列表法求概率","content":"一共有 $n$ 种等可能的结果，事件 $A$ 包含其中 $m$ 种，那么 $P(A)=\\dfrac{m}{n}$。要分两次选的题，用列表可以不漏、不重复。"}],
  keys: [
    {"q":"四个项目","m":"第一次选有 4 种可能。","at":[[1,"$4\\times3=12$"]]},
    {"q":"随机选择两项","m":"选的是两个不同的项目，第一次选过的，第二次不能再选，所以第二次有 3 种可能。","at":[[1,"第二次不能再选第一次选过的项目"]]},
    {"goal":true,"q":"“跳远”与“100米”两个项目的概率","m":"先选跳远后选 100 米，和先选 100 米后选跳远，都算。"}
  ],
  idea: "把“选两项”看成先选一项、再选一项，列表数出所有结果和符合要求的结果。",
  steps: [
    {"title":"数所有等可能的结果","work":["第一次有 4 种选法；第二次不能再选第一次选过的项目，有 3 种选法","$4\\times3=12$，一共有 $12$ 种等可能的结果"],"why":"同一个项目不能选两次，所以表中画横线的 4 个灰色格子不算。"},
    {"title":"数符合要求的结果","work":["选中跳远和 100 米的有 2 种：（跳远，100米）、（100米，跳远）（表中红色格子）","$\\therefore P=\\dfrac{2}{12}=\\dfrac{1}{6}$（$P$ 表示选中跳远和 100 米的概率）"],"why":"题目只看选中哪两项，不管先后，所以两种顺序都要数进去。"}
  ],
  crux: 2,
  end: [2,"$\\therefore P=\\dfrac{2}{12}=\\dfrac{1}{6}$"],
  options: [
    {"key":"A","correct":false,"reason":"只想到“4 个项目选 2 个，就是 $\\dfrac{2}{4}$”，没有数两项搭配的结果。"},
    {"key":"B","correct":false,"reason":"把选中某一个项目当成了 $\\dfrac{1}{4}$，题目要求的是同时选中两个指定的项目。"},
    {"key":"C","correct":true,"reason":"$12$ 种等可能的结果里有 $2$ 种符合要求。"},
    {"key":"D","correct":false,"reason":"只数了一种顺序，漏了另一种。"}
  ],
  check: "不分先后，选两项的结果是：跳高和跳远、跳高和 100 米、跳高和 200 米、跳远和 100 米、跳远和 200 米、100 米和 200 米，共 $6$ 种，符合要求的有 $1$ 种，概率也是 $\\dfrac{1}{6}$。",
  pitfalls: ["分先后列出了 $12$ 种结果，却只数了 1 种符合要求的，得到 $\\dfrac{1}{12}$。"],
  summary: "从几个里选两个：列表时去掉两次选同一个的格子，符合要求的两种先后顺序都要数。",
  figures: [
    {"svg":"<svg viewBox=\"0 0 446 246\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"8\" y=\"8\" width=\"86\" height=\"46\" fill=\"#eff6ff\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"51.0\" y=\"36.0\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\" font-weight=\"700\">先＼后</text><rect x=\"94\" y=\"8\" width=\"86\" height=\"46\" fill=\"#eff6ff\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"137.0\" y=\"36.0\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\" font-weight=\"700\">跳高</text><rect x=\"180\" y=\"8\" width=\"86\" height=\"46\" fill=\"#eff6ff\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"223.0\" y=\"36.0\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\" font-weight=\"700\">跳远</text><rect x=\"266\" y=\"8\" width=\"86\" height=\"46\" fill=\"#eff6ff\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"309.0\" y=\"36.0\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\" font-weight=\"700\">100米</text><rect x=\"352\" y=\"8\" width=\"86\" height=\"46\" fill=\"#eff6ff\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"395.0\" y=\"36.0\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\" font-weight=\"700\">200米</text><rect x=\"8\" y=\"54\" width=\"86\" height=\"46\" fill=\"#eff6ff\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"51.0\" y=\"82.0\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\" font-weight=\"700\">跳高</text><rect x=\"94\" y=\"54\" width=\"86\" height=\"46\" fill=\"#e5e7eb\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"137.0\" y=\"82.0\" font-family=\"sans-serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\">—</text><rect x=\"180\" y=\"54\" width=\"86\" height=\"46\" fill=\"#fff\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"223.0\" y=\"82.0\" font-family=\"sans-serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\">跳高，跳远</text><rect x=\"266\" y=\"54\" width=\"86\" height=\"46\" fill=\"#fff\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"309.0\" y=\"82.0\" font-family=\"sans-serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\">跳高，100米</text><rect x=\"352\" y=\"54\" width=\"86\" height=\"46\" fill=\"#fff\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"395.0\" y=\"82.0\" font-family=\"sans-serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\">跳高，200米</text><rect x=\"8\" y=\"100\" width=\"86\" height=\"46\" fill=\"#eff6ff\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"51.0\" y=\"128.0\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\" font-weight=\"700\">跳远</text><rect x=\"94\" y=\"100\" width=\"86\" height=\"46\" fill=\"#fff\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"137.0\" y=\"128.0\" font-family=\"sans-serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\">跳远，跳高</text><rect x=\"180\" y=\"100\" width=\"86\" height=\"46\" fill=\"#e5e7eb\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"223.0\" y=\"128.0\" font-family=\"sans-serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\">—</text><rect x=\"266\" y=\"100\" width=\"86\" height=\"46\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"309.0\" y=\"128.0\" font-family=\"sans-serif\" font-size=\"12\" fill=\"#e11d48\" text-anchor=\"middle\" font-weight=\"700\">跳远，100米</text><rect x=\"352\" y=\"100\" width=\"86\" height=\"46\" fill=\"#fff\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"395.0\" y=\"128.0\" font-family=\"sans-serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\">跳远，200米</text><rect x=\"8\" y=\"146\" width=\"86\" height=\"46\" fill=\"#eff6ff\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"51.0\" y=\"174.0\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\" font-weight=\"700\">100米</text><rect x=\"94\" y=\"146\" width=\"86\" height=\"46\" fill=\"#fff\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"137.0\" y=\"174.0\" font-family=\"sans-serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\">100米，跳高</text><rect x=\"180\" y=\"146\" width=\"86\" height=\"46\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"223.0\" y=\"174.0\" font-family=\"sans-serif\" font-size=\"12\" fill=\"#e11d48\" text-anchor=\"middle\" font-weight=\"700\">100米，跳远</text><rect x=\"266\" y=\"146\" width=\"86\" height=\"46\" fill=\"#e5e7eb\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"309.0\" y=\"174.0\" font-family=\"sans-serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\">—</text><rect x=\"352\" y=\"146\" width=\"86\" height=\"46\" fill=\"#fff\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"395.0\" y=\"174.0\" font-family=\"sans-serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\">100米，200米</text><rect x=\"8\" y=\"192\" width=\"86\" height=\"46\" fill=\"#eff6ff\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"51.0\" y=\"220.0\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\" font-weight=\"700\">200米</text><rect x=\"94\" y=\"192\" width=\"86\" height=\"46\" fill=\"#fff\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"137.0\" y=\"220.0\" font-family=\"sans-serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\">200米，跳高</text><rect x=\"180\" y=\"192\" width=\"86\" height=\"46\" fill=\"#fff\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"223.0\" y=\"220.0\" font-family=\"sans-serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\">200米，跳远</text><rect x=\"266\" y=\"192\" width=\"86\" height=\"46\" fill=\"#fff\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"309.0\" y=\"220.0\" font-family=\"sans-serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\">200米，100米</text><rect x=\"352\" y=\"192\" width=\"86\" height=\"46\" fill=\"#e5e7eb\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"395.0\" y=\"220.0\" font-family=\"sans-serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\">—</text></svg>","caption":"行表示先选的项目，列表示后选的项目，一共有 $12$ 种等可能的结果。","legend":[{"color":"#e11d48","style":"fill","label":"选中跳远和 100 米的 2 种结果"},{"color":"#9ca3af","style":"fill","label":"同一个项目不能选两次"}]}
  ]
},
"8": {
  answer: "D",
  knowledge: [{"name":"圆周角定理","content":"同一条弧所对的圆周角等于它所对的圆心角的一半。直径所对的圆周角是 $90^\\circ$。"},{"name":"垂径定理","content":"从圆心向弦作垂线，垂足就是这条弦的中点。"},{"name":"扇形面积公式","content":"$S=\\dfrac{n\\pi r^2}{360}$，$n$ 是圆心角的度数，$r$ 是圆的半径。"}],
  keys: [
    {"q":"AB 是 ⊙O 的直径","m":"直径所对的圆周角 $\\angle ADB$ 是 $90^\\circ$；半径是 $AB$ 的一半。","at":[[3,"$\\because AB$ 是直径"]]},
    {"q":"OC ∥ BD","m":"有平行线，就能把一个角换到另一个位置。","at":[[2,"$\\because OC\\parallel BD$"],[3,"$\\because OC\\parallel BD$"]]},
    {"q":"AB = 8","m":"算出半径 $OA$。","at":[[3,"$OA=8\\div2=4$"]]},
    {"q":"∠ABC = 30°","m":"$\\angle ABC$ 是弧 $AC$ 所对的圆周角，乘 $2$ 就是圆心角 $\\angle AOC$。","at":[[1,"$\\because\\angle ABC=30^\\circ$"]]},
    {"q":"阴影是弦 AD 和弧 ACD 围成的部分","src":"题图","m":"连接 $OD$ 后，阴影面积等于扇形 $AOD$ 的面积减去 $\\triangle AOD$ 的面积。","at":[[4,"$S_{\\text{阴影}}=S_{\\text{扇形}AOD}-S_{\\triangle AOD}$"]]}
  ],
  idea: "连接 $OD$，把阴影看成“扇形减三角形”。先求圆心角 $\\angle AOD$，再求 $\\triangle AOD$ 的底和高。",
  steps: [
    {"title":"求 $\\angle AOC$","work":["$\\because\\angle ABC=30^\\circ$","$\\therefore\\angle AOC=2\\angle ABC=60^\\circ$（弧 $AC$ 所对的圆周角等于圆心角的一半）"],"why":"后面要用 $OC\\parallel BD$ 换角，先求出 $OC$ 旁边的角。"},
    {"title":"连接 $OD$，求 $\\angle AOD$","work":["$\\because OC\\parallel BD$","$\\therefore\\angle ABD=\\angle AOC=60^\\circ$（两直线平行，同位角相等）","连接 $OD$（图中红色虚线）","$\\therefore\\angle AOD=2\\angle ABD=120^\\circ$（弧 $AD$ 所对的圆周角等于圆心角的一半）"],"why":"求扇形 $AOD$ 的面积要知道圆心角 $\\angle AOD$，而 $\\angle ABD$ 正好也对着弧 $AD$。"},
    {"title":"求 $\\triangle AOD$ 的高 $OE$ 和底 $AD$","work":["$OA=8\\div2=4$（半径是直径 $AB$ 的一半）","$\\because AB$ 是直径","$\\therefore\\angle ADB=90^\\circ$（直径所对的圆周角是直角）","$\\because OC\\parallel BD$","$\\therefore\\angle AEO=\\angle ADB=90^\\circ$（两直线平行，同位角相等）","在 $\\mathrm{Rt}\\triangle AOE$ 中，$\\angle AOE=60^\\circ$","$OE=OA\\cdot\\cos60^\\circ=4\\times\\dfrac{1}{2}=2$","$AE=OA\\cdot\\sin60^\\circ=4\\times\\dfrac{\\sqrt3}{2}=2\\sqrt3$","$\\because OE\\perp AD$","$\\therefore AD=2AE=4\\sqrt3$（垂径定理）"],"why":"$E$ 是 $OC$ 与 $AD$ 的交点，$OE$ 垂直于 $AD$，正好是 $\\triangle AOD$ 底边 $AD$ 上的高。"},
    {"title":"用扇形面积减三角形面积","work":["$S_{\\text{扇形}AOD}=\\dfrac{120\\pi\\times4^2}{360}=\\dfrac{16}{3}\\pi$","$S_{\\triangle AOD}=\\dfrac{1}{2}\\cdot AD\\cdot OE=\\dfrac{1}{2}\\times4\\sqrt3\\times2=4\\sqrt3$","$S_{\\text{阴影}}=S_{\\text{扇形}AOD}-S_{\\triangle AOD}$","$\\therefore S_{\\text{阴影}}=\\dfrac{16}{3}\\pi-4\\sqrt3$"],"why":"阴影的边是一条弦和一段弧，没有直接的面积公式，要用规则图形相减。"}
  ],
  crux: 2,
  end: [4,"$\\therefore S_{\\text{阴影}}=\\dfrac{16}{3}\\pi-4\\sqrt3$"],
  options: [
    {"key":"A","correct":false,"reason":"$\\dfrac{1}{3}\\pi$ 约等于 $1$，$2\\sqrt3$ 约等于 $3.5$，相减是负数，面积不可能是负数。"},
    {"key":"B","correct":false,"reason":"只算了扇形 $AOD$ 的面积，没有减去 $\\triangle AOD$。"},
    {"key":"C","correct":false,"reason":"减去的是 $\\triangle AOE$ 的面积 $2\\sqrt3$。$\\triangle AOE$ 只是 $\\triangle AOD$ 的一半，少减了一半。"},
    {"key":"D","correct":true,"reason":"扇形 $AOD$ 的面积减去 $\\triangle AOD$ 的面积，正好是阴影部分。"}
  ],
  pitfalls: ["把 $AE=2\\sqrt3$ 当成 $\\triangle AOD$ 的底边。底边是整条弦 $AD=4\\sqrt3$，用错会选 C。"],
  summary: "弦和弧围成的阴影：连接圆心和弦的两个端点，用扇形面积减三角形面积。",
  figures: [
    {"svg":"<svg viewBox=\"0 0 380 350\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M46.0 180.0 A144 144 0 0 1 262.0 55.3 Z\" fill=\"#9ca3af\" fill-opacity=\"0.45\"/><polygon points=\"46.0,180.0 190.0,180.0 262.0,55.3\" fill=\"#e11d48\" fill-opacity=\"0.13\" stroke=\"none\"/><circle cx=\"190.0\" cy=\"180.0\" r=\"144.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"46.0\" y1=\"180.0\" x2=\"334.0\" y2=\"180.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"46.0\" y1=\"180.0\" x2=\"262.0\" y2=\"55.3\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"190.0\" y1=\"180.0\" x2=\"118.0\" y2=\"55.3\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"334.0\" y1=\"180.0\" x2=\"118.0\" y2=\"55.3\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"334.0\" y1=\"180.0\" x2=\"262.0\" y2=\"55.3\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"190.0\" y1=\"180.0\" x2=\"262.0\" y2=\"55.3\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M158.5 125.4 L150.7 129.9 L146.2 122.1\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><path d=\"M254.2 59.8 L258.7 67.6 L266.5 63.1\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><path d=\"M200.0 162.7 A20 20 0 0 0 170.0 180.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><circle cx=\"190.0\" cy=\"180.0\" r=\"3\" fill=\"#1f2937\" stroke=\"#1f2937\" stroke-width=\"1\"/><path d=\"M317.0 150.6 A34 34 0 0 0 304.6 163.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><text x=\"288.0\" y=\"146.0\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#2563eb\" text-anchor=\"middle\">30°</text><text x=\"148.0\" y=\"168.0\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#e11d48\" text-anchor=\"middle\">120°</text><text x=\"33.0\" y=\"185.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"347.0\" y=\"185.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><text x=\"110.0\" y=\"47.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><text x=\"271.0\" y=\"48.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">D</text><text x=\"193.0\" y=\"201.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">O</text><text x=\"137.0\" y=\"116.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">E</text></svg>","caption":"$E$ 是 $OC$ 与 $AD$ 的交点。灰色阴影加上淡红色的 $\\triangle AOD$，正好是扇形 $AOD$。题图中从 $O$ 竖直向上的那条线段用不到，这里没有画。","legend":[{"color":"#e11d48","style":"dash","label":"新连接的半径 $OD$"},{"color":"#e11d48","style":"fill","label":"要减去的 $\\triangle AOD$"},{"color":"#2563eb","style":"mark","label":"已知的 $\\angle ABC=30^\\circ$"}]}
  ]
},
"9": {
  answer: "B",
  knowledge: [{"name":"角平分线的尺规作图","content":"以角的顶点为圆心画弧，再以弧与两边的交点为圆心、相同半径画弧，过顶点和两弧交点的射线平分这个角。"},{"name":"勾股定理","content":"直角三角形两条直角边的平方和等于斜边的平方。知道两边求第三边时使用。"},{"name":"相似三角形的判定","content":"两个角分别相等的两个三角形相似。相似三角形的对应边成比例。"}],
  keys: [
    {"q":"AB = 6，BC = 8","m":"$CD=AB=6$，用勾股定理能求出 $BD$。","at":[[2,"$BD=\\sqrt{BC^2+CD^2}=\\sqrt{8^2+6^2}=10$"]]},
    {"q":"作射线 BP","m":"前面画的几段弧就是作角平分线，所以 $BP$ 平分 $\\angle DBC$。","at":[[1,"$BP$ 平分 $\\angle DBC$"]]},
    {"q":"过点 D 作 BP 的垂线","m":"$BG$ 既平分 $\\angle DBQ$ 又垂直于 $DQ$，能得到两个全等的三角形。","at":[[1,"$\\because BG\\perp DQ$"],[3,"$\\because\\angle DGH=90^\\circ$"]]},
    {"goal":true,"q":"HG 的长","m":"$HG$ 在小直角三角形 $DGH$ 里。"}
  ],
  idea: "先由角平分线和垂直得到 $BQ=BD$、$DG=GQ$，求出 $CQ$、$DQ$、$DG$；再用 $\\triangle DGH$ 和 $\\triangle DCQ$ 相似求 $HG$。",
  steps: [
    {"title":"证明 $\\triangle BDG\\cong\\triangle BQG$","work":["由作图知，$BP$ 平分 $\\angle DBC$，$\\therefore\\angle DBG=\\angle QBG$","$\\because BG\\perp DQ$","$\\therefore\\angle BGD=\\angle BGQ=90^\\circ$","又 $\\because BG=BG$（公共边）","$\\therefore\\triangle BDG\\cong\\triangle BQG$（$\\mathrm{ASA}$）","$\\therefore BQ=BD$，$DG=GQ$（全等三角形的对应边相等）"],"why":"$BG$ 两侧的角相等，又有垂直，左右两个直角三角形就能完全重合。"},
    {"title":"求 $CQ$ 和 $DG$","work":["$\\because$ 四边形 $ABCD$ 是矩形，$\\therefore CD=AB=6$，$\\angle BCD=90^\\circ$","$BD=\\sqrt{BC^2+CD^2}=\\sqrt{8^2+6^2}=10$（勾股定理）","$\\therefore BQ=BD=10$，$CQ=BQ-BC=10-8=2$","$\\because Q$ 在 $BC$ 的延长线上，$\\therefore\\angle DCQ=180^\\circ-\\angle BCD=90^\\circ$（平角的定义）","在 $\\mathrm{Rt}\\triangle DCQ$ 中，$DQ=\\sqrt{CD^2+CQ^2}=\\sqrt{6^2+2^2}=\\sqrt{40}=2\\sqrt{10}$（勾股定理）","$\\therefore DG=\\dfrac{1}{2}DQ=\\sqrt{10}$"],"why":"$HG$ 和 $DG$ 都是 $\\triangle DGH$ 的直角边，知道 $DG$ 就能用比例求 $HG$。"},
    {"title":"用相似求 $HG$","work":["$\\because\\angle DGH=90^\\circ$，$\\angle DCQ=90^\\circ$，$\\therefore\\angle DGH=\\angle DCQ$","$\\angle HDG=\\angle QDC$（公共角）","$\\therefore\\triangle DGH\\sim\\triangle DCQ$（两角分别相等的两个三角形相似）","$\\therefore\\dfrac{HG}{CQ}=\\dfrac{DG}{DC}$（相似三角形的对应边成比例）","$\\therefore\\dfrac{HG}{2}=\\dfrac{\\sqrt{10}}{6}$","$\\therefore HG=\\dfrac{\\sqrt{10}}{3}$"],"why":"$\\triangle DGH$ 和 $\\triangle DCQ$ 都有直角，又共用顶点 $D$ 处的角，自然想到相似。"}
  ],
  crux: 1,
  end: [3,"$\\therefore HG=\\dfrac{\\sqrt{10}}{3}$"],
  options: [
    {"key":"A","correct":false,"reason":"$HG:DG=CQ:DC=1:3$。如果 $HG=1$，$DG$ 就是 $3$，但 $DG=\\sqrt{10}$。"},
    {"key":"B","correct":true,"reason":"$HG$ 是 $DG$ 的 $\\dfrac{1}{3}$，$DG=\\sqrt{10}$。"},
    {"key":"C","correct":false,"reason":"$HG$ 是 $DG$ 的 $\\dfrac{1}{3}$，不是 $\\dfrac{1}{4}$。"},
    {"key":"D","correct":false,"reason":"把比例式里的 $CQ=2$ 写成了 $1$，结果少了一半。"}
  ],
  check: "由角平分线的性质，$H$ 到 $BD$ 的距离等于 $CH$，设 $CH=h$。$\\triangle BCD$ 分成 $\\triangle BCH$ 和 $\\triangle BDH$，所以 $S_{\\triangle BCD}=\\dfrac{1}{2}\\times8h+\\dfrac{1}{2}\\times10h=9h$，又 $S_{\\triangle BCD}=\\dfrac{1}{2}\\times8\\times6=24$，所以 $h=\\dfrac{8}{3}$，$DH=6-\\dfrac{8}{3}=\\dfrac{10}{3}$。在 $\\mathrm{Rt}\\triangle DGH$ 中，$HG=\\sqrt{\\left(\\dfrac{10}{3}\\right)^2-(\\sqrt{10})^2}=\\sqrt{\\dfrac{10}{9}}=\\dfrac{\\sqrt{10}}{3}$，结果相同。",
  pitfalls: ["看不出画弧是在作 $\\angle DBC$ 的平分线，就找不到 $BQ=BD$，后面的长度都求不出来。"],
  summary: "一条线平分三角形的一个角，又垂直于这个角对着的边，就证明这条线两侧的三角形全等，得到这个角的两条边相等、垂足是中点。"
},
"10": {
  answer: "C",
  knowledge: [{"name":"二次函数图象的对称轴","content":"$y=ax^2+bx+c$（$a\\ne0$）的对称轴是直线 $x=-\\dfrac{b}{2a}$。图象上高度相同的两个点关于对称轴对称。"},{"name":"开口向下的抛物线","content":"$a<0$ 时开口向下，点离对称轴越近，位置越高，函数值越大。比较两个函数值的大小时使用。"}],
  keys: [
    {"q":"y = -x(x + 2m) + 4m + 3","m":"展开后能看出开口向下，并求出对称轴。","at":[[1,"$y=-x^2-2mx+4m+3$"]]},
    {"q":"B(3, q)","m":"找出和 $B$ 一样高的另一个点，就知道哪些点不低于 $B$。","at":[[2,"$B(3,q)$"]]},
    {"q":"4 ≤ a ≤ m + 8","m":"点 $A$ 的横坐标最小是 $4$，最大是 $m+8$。","at":[[3,"$\\because4\\le a\\le m+8$"]]},
    {"q":"m ≥ -4","m":"最后写 $m$ 的范围时要合在一起。","at":[[3,"$\\because m\\ge-4$"]]},
    {"q":"始终有 p ≥ q","m":"整段范围里的每个点 $A$ 都不低于点 $B$，可以一样高。","at":[[2,"$p\\ge q$"],[3,"$m+8\\le-2m-3$"]]}
  ],
  idea: "先找出和点 $B$ 一样高的另一个点，确定 $p\\ge q$ 时 $a$ 在哪一段；再让 $4\\le a\\le m+8$ 整段都落在里面。",
  steps: [
    {"title":"求开口方向和对称轴","work":["去括号，得 $y=-x^2-2mx+4m+3$","$\\because-1<0$，$\\therefore$ 抛物线开口向下","对称轴是直线 $x=-\\dfrac{-2m}{2\\times(-1)}=-m$"],"why":"比较抛物线上两个点的高低，要先知道开口方向和对称轴。"},
    {"title":"找出 $p\\ge q$ 时 $a$ 的范围","work":["设点 $B(3,q)$ 关于对称轴的对称点的横坐标是 $x_0$，则 $\\dfrac{3+x_0}{2}=-m$（对称轴在两个对称点的正中间）","$\\therefore x_0=-2m-3$，对称点是 $(-2m-3,q)$","$\\because$ 抛物线开口向下，$\\therefore$ 横坐标在 $3$ 和 $-2m-3$ 之间（包括两端）的点不低于点 $B$，这时 $p\\ge q$"],"why":"开口向下时，两个等高点之间的图象在上方（图中红色水平线的上方）。"},
    {"title":"让整段范围都满足，求 $m$","work":["$\\because4\\le a\\le m+8$，而 $4>3$，$\\therefore a$ 的整段范围都在 $3$ 的右侧","$\\therefore$ 只要右端的 $m+8$ 不超过 $-2m-3$，即 $m+8\\le-2m-3$","移项，得 $m+2m\\le-3-8$","合并同类项，得 $3m\\le-11$","系数化为 $1$，得 $m\\le-\\dfrac{11}{3}$","$\\because m\\ge-4$","$\\therefore-4\\le m\\le-\\dfrac{11}{3}$"],"why":"“始终”要求每一个 $a$ 都满足。左端 $4$ 已经在 $3$ 的右边，只需要看右端 $m+8$。"}
  ],
  crux: 2,
  end: [3,"$\\therefore-4\\le m\\le-\\dfrac{11}{3}$"],
  options: [
    {"key":"A","correct":false,"reason":"取 $m=-3$ 试一试，这时 $y=-x^2+6x-9$。$a=4$ 时 $p=-1$，而 $q=0$，$p<q$，不满足要求，但 $-3$ 在这个范围里。"},
    {"key":"B","correct":false,"reason":"漏了 $m=-\\dfrac{11}{3}$。当 $m=-\\dfrac{11}{3}$ 时，$a$ 最大是 $\\dfrac{13}{3}$，$a=\\dfrac{13}{3}$ 时点 $A$ 和点 $B$ 一样高，$p=q$，也满足 $p\\ge q$。"},
    {"key":"C","correct":true,"reason":"$a$ 的最大值 $m+8$ 可以和对称点的横坐标 $-2m-3$ 相等，所以 $m$ 能取到 $-\\dfrac{11}{3}$。"},
    {"key":"D","correct":false,"reason":"范围太大。$m=-3$ 也在这个范围里，但选项 A 已经试过，$m=-3$ 时会出现 $p<q$，不满足要求。"}
  ],
  check: "直接相减：$p-q=-(a^2-9)-2m(a-3)=-(a-3)(a+3+2m)$。因为 $a>3$，要使 $p-q\\ge0$，必须 $a+3+2m\\le0$，即 $a\\le-2m-3$，和图象得到的结果一样。",
  pitfalls: ["看到 $p\\ge q$ 却漏写等号，选了 B。有“$\\ge$”时，要单独想一想两端能不能取到。"],
  summary: "抛物线上比较高低：先找等高的对称点，再看开口方向，判断哪一段更高。",
  figures: [
    {"svg":"<svg viewBox=\"0 0 400 300\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"22.0\" y1=\"113.8\" x2=\"332.5\" y2=\"113.8\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><polyline points=\"17.5,152.6 22.8,146.5 28.0,140.7 33.2,135.0 38.5,129.6 43.8,124.3 49.0,119.3 54.2,114.4 59.5,109.8 64.8,105.4 70.0,101.2 75.2,97.1 80.5,93.3 85.8,89.7 91.0,86.3 96.2,83.2 101.5,80.2 106.7,77.4 112.0,74.8 117.2,72.5 122.5,70.3 127.8,68.3 133.0,66.6 138.2,65.0 143.5,63.7 148.8,62.6 154.0,61.6 159.2,60.9 164.5,60.4 169.8,60.1 175.0,60.0 180.2,60.1 185.5,60.4 190.8,60.9 196.0,61.6 201.2,62.6 206.5,63.7 211.8,65.0 217.0,66.6 222.2,68.3 227.5,70.3 232.7,72.5 238.0,74.8 243.2,77.4 248.5,80.2 253.7,83.2 259.0,86.3 264.2,89.7 269.5,93.3 274.8,97.1 280.0,101.2 285.2,105.4 290.5,109.8 295.7,114.4 301.0,119.3 306.2,124.3 311.5,129.6 316.7,135.0 322.0,140.7 327.2,146.5 332.5,152.6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"175.0\" y1=\"34.8\" x2=\"175.0\" y2=\"248.2\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"13.0\" y1=\"248.2\" x2=\"377.5\" y2=\"248.2\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><polygon points=\"383.5,248.2 374.5,251.7 374.5,244.7\" fill=\"#1f2937\"/><polyline points=\"205.0,63.4 206.5,63.7 208.0,64.1 209.5,64.4 211.0,64.8 212.5,65.2 214.0,65.7 215.5,66.1 217.0,66.6 218.5,67.1 220.0,67.6 221.5,68.1 223.0,68.6 224.5,69.1 226.0,69.7 227.5,70.3 229.0,70.9 230.5,71.5 232.0,72.1 233.5,72.8 235.0,73.4\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"5\"/><line x1=\"55.0\" y1=\"113.8\" x2=\"55.0\" y2=\"248.2\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"295.0\" y1=\"113.8\" x2=\"295.0\" y2=\"248.2\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"205.0\" y1=\"63.4\" x2=\"205.0\" y2=\"248.2\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"235.0\" y1=\"73.4\" x2=\"235.0\" y2=\"248.2\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"205.0\" y1=\"248.2\" x2=\"235.0\" y2=\"248.2\" stroke=\"#16a34a\" stroke-width=\"5\"/><circle cx=\"55.0\" cy=\"113.8\" r=\"4\" fill=\"#e11d48\" stroke=\"#e11d48\" stroke-width=\"1\"/><circle cx=\"295.0\" cy=\"113.8\" r=\"4\" fill=\"#e11d48\" stroke=\"#e11d48\" stroke-width=\"1\"/><text x=\"42.0\" y=\"109.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\" text-anchor=\"middle\">B</text><text x=\"55.0\" y=\"269.2\" font-family=\"sans-serif\" font-size=\"15\" fill=\"#e11d48\" text-anchor=\"middle\">3</text><text x=\"171.0\" y=\"269.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\" text-anchor=\"middle\">−m</text><text x=\"204.0\" y=\"269.2\" font-family=\"sans-serif\" font-size=\"15\" fill=\"#16a34a\" text-anchor=\"middle\">4</text><text x=\"246.0\" y=\"287.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#16a34a\" text-anchor=\"middle\">m+8</text><text x=\"309.0\" y=\"269.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\" text-anchor=\"middle\">−2m−3</text><text x=\"385.5\" y=\"267.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">x</text><line x1=\"235.0\" y1=\"251.9\" x2=\"242.5\" y2=\"272.5\" stroke=\"#16a34a\" stroke-width=\"1\"/></svg>","caption":"按 $m=-3.8$ 画的一段图象。绿色部分是 $4\\le a\\le m+8$，它夹在 $3$ 和 $-2m-3$ 之间，所以都不低于点 $B$。","legend":[{"color":"#e11d48","style":"dash","label":"点 $B$ 所在的水平线，与图象另一个交点的横坐标是 $-2m-3$"},{"color":"#2563eb","style":"dash","label":"对称轴 $x=-m$"},{"color":"#16a34a","style":"solid","label":"$a$ 的取值范围和点 $A$ 所在的一段图象"}]}
  ]
},
"11": {
  answer: "$132^\\circ$",
  knowledge: [{"name":"正多边形的内角","content":"正 $n$ 边形的每个内角是 $\\dfrac{(n-2)\\times180^\\circ}{n}$。"},{"name":"周角","content":"绕一个点转一整圈是 $360^\\circ$。"}],
  keys: [
    {"q":"正五边形","m":"点 $O$ 处有正五边形的一个内角。","at":[[1,"正五边形的每个内角"]]},
    {"q":"正六边形","m":"点 $O$ 处有正六边形的一个内角。","at":[[1,"正六边形的每个内角"]]},
    {"q":"展开放平","m":"点 $O$ 周围的三个角在同一个平面里，加起来是 $360^\\circ$。","at":[[2,"展开放平后"]]},
    {"goal":true,"q":"∠AOB 的度数","m":"$\\angle AOB$ 是点 $O$ 处两块皮之间空出来的角。"}
  ],
  idea: "$O$ 是两块皮公共边下端的顶点（图中画小弧线的地方）。用一整圈 $360^\\circ$ 减去两个内角。",
  steps: [
    {"title":"求两个内角","work":["正五边形的每个内角：$\\dfrac{(5-2)\\times180^\\circ}{5}=108^\\circ$","正六边形的每个内角：$\\dfrac{(6-2)\\times180^\\circ}{6}=120^\\circ$"],"why":"点 $O$ 处除了 $\\angle AOB$，剩下的就是这两个内角。"},
    {"title":"用周角减去两个内角","work":["$\\because$ 展开放平后，点 $O$ 处的三个角合起来是 $360^\\circ$（周角的定义）","$\\therefore\\angle AOB=360^\\circ-108^\\circ-120^\\circ=132^\\circ$"],"why":"三个角绕着点 $O$ 刚好围成一圈。"}
  ],
  crux: 2,
  end: [2,"$\\therefore\\angle AOB=360^\\circ-108^\\circ-120^\\circ=132^\\circ$"],
  pitfalls: ["误以为三块皮能铺满，把 $\\angle AOB$ 当成 $120^\\circ$。放平后两块皮之间有空隙，要用 $360^\\circ$ 去减。"],
  summary: "求正多边形之间的空隙角：先算出各个内角，再用 $360^\\circ$ 减。",
  stemIssue: "题图漏标了字母 $O$。$\\angle AOB$ 的顶点是 $O$，所以图中画小弧线的那个顶点就是 $O$。"
},
"12": {
  answer: "$-7$",
  knowledge: [{"name":"一元二次方程根与系数的关系","content":"$ax^2+bx+c=0$（$a\\ne0$）有两个根 $x_1$、$x_2$ 时，$x_1+x_2=-\\dfrac{b}{a}$，$x_1x_2=\\dfrac{c}{a}$。知道一个根求另一个根时使用。"}],
  keys: [
    {"q":"x² + 5x - m = 0","m":"$x^2$ 的系数是 $1$，$x$ 的系数是 $5$，两根的和能直接写出来，不需要知道 $m$。","at":[[1,"$x_1+x_2=-\\dfrac{5}{1}=-5$"]]},
    {"q":"一个根是 2","m":"代入两根之和，就能求出另一个根。","at":[[2,"$2+x_2=-5$"]]},
    {"goal":true,"q":"另一个根","m":"用两根之和减去已知的根。"}
  ],
  idea: "两根之和里没有未知的 $m$，所以用两根之和来求。",
  steps: [
    {"title":"写出两根之和","work":["设方程的两个根是 $x_1$、$x_2$，其中 $x_1=2$","$x_1+x_2=-\\dfrac{5}{1}=-5$（一元二次方程根与系数的关系）"],"why":"两根之积里含有 $m$，两根之和里没有，用和更直接。"},
    {"title":"求另一个根","work":["$2+x_2=-5$","$\\therefore x_2=-7$"],"why":"两根之和已经知道，减去一个根就是另一个根。"}
  ],
  crux: 1,
  end: [2,"$\\therefore x_2=-7$"],
  check: "把 $x=2$ 代入方程，得 $4+10-m=0$，$m=14$。方程变成 $x^2+5x-14=0$，再把 $x=-7$ 代入，$49-35-14=0$，成立。",
  pitfalls: ["把两根之和写成 $5$，漏了公式里的负号，会得到错误的 $3$。"],
  summary: "已知一个根求另一个根：看哪个系数已知，常数项未知就用两根之和。"
},
"13": {
  answer: "$x-2$",
  knowledge: [{"name":"分式的混合运算","content":"先算括号里的，除以一个分式等于乘这个分式的倒数，最后约分。"},{"name":"平方差公式","content":"$a^2-b^2=(a+b)(a-b)$。分母是两个数的平方差时，用它分解因式。"}],
  keys: [
    {"q":"1 - 1/(x + 2)","m":"把 $1$ 写成分母是 $x+2$ 的分式，才能相减。","at":[[1,"$1-\\dfrac{1}{x+2}$"]]},
    {"q":"÷","m":"除以一个分式，要变成乘它的倒数。","at":[[2,"乘它的倒数"]]},
    {"q":"x² - 4","m":"$4=2^2$，可以用平方差公式分解。","at":[[2,"$\\because x^2-4=(x+2)(x-2)$"]]}
  ],
  idea: "先通分算括号里的，再把除法变成乘法，分解因式后约分。",
  steps: [
    {"title":"算括号里的","work":["$1-\\dfrac{1}{x+2}$","$=\\dfrac{x+2}{x+2}-\\dfrac{1}{x+2}$","$=\\dfrac{x+1}{x+2}$"],"why":"异分母分式要先通分，$1$ 可以写成 $\\dfrac{x+2}{x+2}$。"},
    {"title":"把除法变成乘法，再约分","work":["$\\dfrac{x+1}{x+2}\\div\\dfrac{x+1}{x^2-4}$","$=\\dfrac{x+1}{x+2}\\cdot\\dfrac{x^2-4}{x+1}$（除以一个分式，等于乘它的倒数）","$\\because x^2-4=(x+2)(x-2)$（平方差公式）","$\\therefore$ 原式 $=\\dfrac{x+1}{x+2}\\cdot\\dfrac{(x+2)(x-2)}{x+1}$","$=x-2$"],"why":"把 $x^2-4$ 分解后，分子、分母才会出现相同的因式 $x+2$ 和 $x+1$。"}
  ],
  crux: 2,
  end: [2,"$=x-2$"],
  check: "取 $x=3$：原式 $=\\left(1-\\dfrac{1}{5}\\right)\\div\\dfrac{4}{5}=1$，而 $x-2=3-2=1$，相等。",
  pitfalls: ["通分时写成 $\\dfrac{1-1}{x+2}$，忘了把 $1$ 变成 $\\dfrac{x+2}{x+2}$，括号里就成了 $0$。"],
  summary: "分式化简：先通分算括号，再变除为乘，分解因式后约分。"
},
"14": {
  answer: "$45$",
  knowledge: [{"name":"从图象读行程信息","content":"横轴是时间，纵轴是离 $A$ 地的距离。线段的起点表示出发，终点表示到达。"},{"name":"速度公式","content":"速度 $=$ 路程 $\\div$ 时间，路程 $=$ 速度 $\\times$ 时间。"}],
  keys: [
    {"q":"相距 90km","m":"两人各自要走的全程都是 $90$ km。","at":[[2,"$90\\div3=30$"],[3,"$90-45=45$"]]},
    {"q":"甲先出发","m":"$l_1$ 从 $t=0$ 开始，$l_2$ 从 $t=0.5$ 开始，所以 $l_1$ 是甲的图象，$l_2$ 是乙的图象。","at":[[1,"甲先出发"]]},
    {"q":"离 A 地的距离 s","m":"甲从 $s=90$ 走到 $s=0$，终点是 $A$ 地；乙从 $s=0$ 走到 $s=90$，终点是 $B$ 地。","at":[[3,"乙的终点是 $B$ 地"]]},
    {"q":"l₁ 在 t = 2 时到达横轴；l₂ 从 t = 0.5 到 t = 3.5","src":"题图","m":"得到甲到达的时刻，以及乙出发和到达的时刻。","at":[[1,"$t=2$"],[2,"$3.5-0.5=3$"]]},
    {"goal":true,"q":"当甲到达终点时乙距离终点还有","m":"求 $t=2$ 时乙还剩多少路程。"}
  ],
  idea: "先看图找出甲到达的时刻，再求乙的速度，算出乙这时走了多少，最后用全程去减。",
  steps: [
    {"title":"认图象，找甲到达的时刻","work":["$\\because$ 甲先出发，$\\therefore l_1$ 是甲的图象，$l_2$ 是乙的图象","$l_1$ 在 $t=2$ 时到达横轴（$s=0$），$\\therefore$ 甲在 $t=2$ 时到达终点 $A$ 地"],"why":"题目问“甲到达终点时”，所以要先找到这个时刻。"},
    {"title":"求乙的速度","work":["由 $l_2$ 知，乙走完全程用了 $3.5-0.5=3$（h）","乙的速度：$90\\div3=30$（km/h）"],"why":"要知道乙这时走了多远，需要乙的速度。"},
    {"title":"求乙剩下的路程","work":["甲到达时，乙走了 $2-0.5=1.5$（h）","乙走的路程：$30\\times1.5=45$（km）","$\\because$ 乙的终点是 $B$ 地，全程 $90$ km","$\\therefore$ 乙离终点还有 $90-45=45$（km）"],"why":"乙是 $0.5$ h 时才出发的，乙走的时间要从 $0.5$ 开始算。"}
  ],
  crux: 3,
  end: [3,"$90-45=45$"],
  check: "乙从 $t=0.5$ 走到 $t=3.5$，正中间的时刻是 $\\dfrac{0.5+3.5}{2}=2$。所以 $t=2$ 时乙正好走了一半，还剩一半，就是 $45$ km。",
  pitfalls: ["把乙走的时间当成 $2$ h，得到剩下 $90-60=30$ km。乙晚出发 $0.5$ h，只走了 $1.5$ h。"],
  summary: "行程图象题：先认清哪条线是谁，再读出发和到达的时刻，求速度后再算路程。"
},
"15": {
  answer: "$\\sqrt{65}-5$",
  knowledge: [{"name":"折叠的性质","content":"折叠前后的图形全等，对应边相等。"},{"name":"直角所对的圆","content":"如果 $\\angle BHE=90^\\circ$ 始终不变，点 $H$ 就在以 $BE$ 为直径的圆上。直角的两边总经过两个定点时使用。"},{"name":"圆外一点到圆的最短距离","content":"点 $C$ 在 $\\odot O$ 外，$C$ 到圆上各点的最短距离是 $OC-r$，$r$ 是圆的半径。"}],
  keys: [
    {"q":"沿 BF 折叠，点 C 落在 AD 边上的点 E 处","m":"折叠后 $BC$ 变成 $BE$，所以 $BE=BC$。","at":[[1,"$\\therefore BE=BC=10$"]]},
    {"q":"AD = 10，AB = 8","m":"能求出 $BC$、$BE$ 和 $AE$。","at":[[1,"$\\therefore BC=AD=10$"],[3,"$AE=\\sqrt{BE^2-AB^2}=\\sqrt{10^2-8^2}=6$"]]},
    {"q":"过点 E 作 BM 的垂线","m":"$\\angle BHE$ 始终是 $90^\\circ$，点 $B$ 和点 $E$ 都不动，所以点 $H$ 在一个固定的圆上。","at":[[2,"$\\because EH\\perp BM$"]]},
    {"q":"点 M 是线段 CF 上的动点","m":"$H$ 跟着 $M$ 动，要检查最小值的位置能不能取到。","at":[[4,"点 $M$ 从 $C$ 移动到 $F$"]]},
    {"goal":true,"q":"CH 的最小值","m":"一个点在圆上动，用“到圆心的距离减半径”。"}
  ],
  idea: "点 $H$ 在动，但 $\\angle BHE$ 总是直角。先找出 $H$ 所在的圆，再求 $C$ 到圆心的距离，减去半径。",
  steps: [
    {"title":"求 $BE$ 的长","work":["$\\because$ 四边形 $ABCD$ 是矩形，$\\therefore BC=AD=10$","$\\therefore BE=BC=10$（折叠前后对应边相等）"],"why":"$BE$ 是后面那个圆的直径，先求出来。"},
    {"title":"找出点 $H$ 所在的圆","work":["$\\because EH\\perp BM$","$\\therefore\\angle BHE=90^\\circ$","取 $BE$ 的中点 $O$，则 $OH=\\dfrac{1}{2}BE=5$（直角三角形斜边上的中线等于斜边的一半）","$\\therefore$ 点 $H$ 在以 $O$ 为圆心、$5$ 为半径的圆上（图中红色虚线圆）"],"why":"直角的两边总经过固定的点 $B$ 和点 $E$，点 $H$ 到 $BE$ 中点的距离就不变。"},
    {"title":"求 $OC$ 的长","work":["在 $\\mathrm{Rt}\\triangle ABE$ 中，$AE=\\sqrt{BE^2-AB^2}=\\sqrt{10^2-8^2}=6$（勾股定理）","作 $EK\\perp BC$ 于 $K$，$OG\\perp BC$ 于 $G$（图中绿色虚线）","$\\because$ 四边形 $ABKE$ 有三个直角，是矩形，$\\therefore BK=AE=6$，$EK=AB=8$","$\\because OG\\parallel EK$，$O$ 是 $BE$ 的中点，$\\therefore\\triangle BOG\\sim\\triangle BEK$，相似比是 $1:2$","$\\therefore OG=\\dfrac{1}{2}EK=4$，$BG=\\dfrac{1}{2}BK=3$","$\\therefore CG=BC-BG=10-3=7$","在 $\\mathrm{Rt}\\triangle OGC$ 中，$OC=\\sqrt{OG^2+CG^2}=\\sqrt{4^2+7^2}=\\sqrt{65}$（勾股定理）"],"why":"$OC$ 是斜着的线段，作垂线把它放进直角三角形，就能用勾股定理。"},
    {"title":"求 $CH$ 的最小值","work":["$\\because CH+OH\\ge OC$（两点之间线段最短）","$\\therefore CH\\ge OC-OH=\\sqrt{65}-5$","点 $M$ 从 $C$ 移动到 $F$ 时，点 $H$ 在圆上从 $K$ 移动到 $CE$ 的中点（$M$ 在 $F$ 处时，折痕 $BF$ 垂直平分 $CE$）","$K$ 在线段 $OC$ 的下方，$CE$ 的中点在线段 $OC$ 的上方，$\\therefore$ 点 $H$ 移动时一定经过线段 $OC$","$\\therefore$ 点 $H$ 落在线段 $OC$ 上时，$CH$ 的最小值是 $\\sqrt{65}-5$"],"why":"$OC$ 和 $OH$ 的长度都不变，$O$、$H$、$C$ 在一条直线上时 $CH$ 最短。"}
  ],
  crux: 2,
  end: [4,"$CH$ 的最小值是 $\\sqrt{65}-5$"],
  pitfalls: ["只看到 $M$ 在动，把 $M$ 放在 $C$ 或 $F$ 处去算 $CH$。$CH$ 最短的位置在中间，要先找出 $H$ 所在的圆。","求出 $OC=\\sqrt{65}$ 就停下来，忘了减去半径 $5$。"],
  summary: "动点总是直角的顶点、直角两边又经过两个定点时，动点在圆上；最短距离等于到圆心的距离减半径。",
  figures: [
    {"svg":"<svg viewBox=\"0 0 420 350\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"178.0\" cy=\"172.0\" r=\"160.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><polygon points=\"82.0,44.0 82.0,300.0 402.0,300.0 402.0,44.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"82.0\" y1=\"300.0\" x2=\"274.0\" y2=\"44.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"274.0\" y1=\"44.0\" x2=\"402.0\" y2=\"140.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"82.0\" y1=\"300.0\" x2=\"402.0\" y2=\"233.8\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"274.0\" y1=\"44.0\" x2=\"327.0\" y2=\"300.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"82.0\" y1=\"300.0\" x2=\"402.0\" y2=\"140.0\" stroke=\"#1f2937\" stroke-width=\"1.2\" stroke-dasharray=\"6 4\"/><line x1=\"178.0\" y1=\"172.0\" x2=\"402.0\" y2=\"300.0\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"316.9\" y1=\"251.4\" x2=\"402.0\" y2=\"300.0\" stroke=\"#2563eb\" stroke-width=\"2.6\"/><line x1=\"178.0\" y1=\"172.0\" x2=\"178.0\" y2=\"300.0\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"274.0\" y1=\"44.0\" x2=\"274.0\" y2=\"300.0\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M178.0 291.0 L187.0 291.0 L187.0 300.0\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.3\"/><path d=\"M274.0 291.0 L265.0 291.0 L265.0 300.0\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.3\"/><path d=\"M315.1 242.6 L323.9 240.7 L325.7 249.6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><circle cx=\"178.0\" cy=\"172.0\" r=\"3\" fill=\"#e11d48\" stroke=\"#e11d48\" stroke-width=\"1\"/><circle cx=\"316.9\" cy=\"251.4\" r=\"3\" fill=\"#2563eb\" stroke=\"#2563eb\" stroke-width=\"1\"/><text x=\"71.0\" y=\"43.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"70.0\" y=\"311.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><text x=\"413.0\" y=\"311.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><text x=\"411.0\" y=\"42.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">D</text><text x=\"277.0\" y=\"37.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">E</text><text x=\"413.0\" y=\"145.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">F</text><text x=\"414.0\" y=\"238.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">M</text><text x=\"329.0\" y=\"319.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">N</text><text x=\"303.9\" y=\"264.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">H</text><text x=\"165.0\" y=\"175.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">O</text><text x=\"178.0\" y=\"319.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">G</text><text x=\"270.0\" y=\"319.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">K</text></svg>","caption":"图中画的是 $CH$ 最短时的位置：$O$、$H$、$C$ 在同一条直线上。","legend":[{"color":"#e11d48","style":"dash","label":"点 $H$ 所在的圆，圆心 $O$ 是 $BE$ 的中点"},{"color":"#2563eb","style":"dash","label":"线段 $OC$；其中实线部分是最短的 $CH$"},{"color":"#16a34a","style":"dash","label":"为了求 $OC$ 作的垂线 $OG$、$EK$"}]}
  ]
},
"16": {
  answer: "$2-\\sqrt3$",
  knowledge: [{"name":"零指数幂和负整数指数幂","content":"$a^0=1$（$a\\ne0$），$a^{-1}=\\dfrac{1}{a}$（$a\\ne0$）。"},{"name":"特殊角的三角函数值","content":"$\\cos30^\\circ=\\dfrac{\\sqrt3}{2}$。"}],
  keys: [
    {"q":"(-1)²⁰²⁴","m":"$2024$ 是偶数，$-1$ 的偶数次方是 $1$。","at":[[1,"$(-1)^{2024}=1$"]]},
    {"q":"(3.14 - π)⁰","m":"$3.14-\\pi$ 不是 $0$，它的零次方是 $1$。","at":[[1,"$(3.14-\\pi)^0=1$"]]},
    {"q":"(1/2)⁻¹","m":"负一次方就是求倒数。","at":[[1,"$\\left(\\dfrac{1}{2}\\right)^{-1}=2$"]]},
    {"q":"|-√4|","m":"$\\sqrt4=2$，绝对值去掉负号。","at":[[1,"$\\left|-\\sqrt4\\right|=\\left|-2\\right|=2$"]]},
    {"q":"2cos30°","m":"$\\cos30^\\circ$ 要背下来，再乘 $2$。","at":[[1,"$2\\cos30^\\circ=2\\times\\dfrac{\\sqrt3}{2}=\\sqrt3$"]]}
  ],
  idea: "五个部分先各自算出来，再代回去加减。",
  steps: [
    {"title":"分别算出五个部分","work":["$(-1)^{2024}=1$","$(3.14-\\pi)^0=1$","$\\left(\\dfrac{1}{2}\\right)^{-1}=2$","$\\left|-\\sqrt4\\right|=\\left|-2\\right|=2$","$2\\cos30^\\circ=2\\times\\dfrac{\\sqrt3}{2}=\\sqrt3$"],"why":"每一部分用的知识不同，分开算不容易出错。"},
    {"title":"代回去加减","work":["原式 $=1+1-2+2-\\sqrt3$","$=2-\\sqrt3$"],"why":"原式里 $\\left(\\dfrac{1}{2}\\right)^{-1}$ 和 $2\\cos30^\\circ$ 前面都是减号，代回去时减号要保留。"}
  ],
  crux: 1,
  end: [2,"$=2-\\sqrt3$"],
  pitfalls: ["把 $\\left(\\dfrac{1}{2}\\right)^{-1}$ 算成 $-\\dfrac{1}{2}$。负指数表示求倒数，不表示变成负数。","把 $\\cos30^\\circ$ 记成 $\\dfrac{1}{2}$。$\\dfrac{1}{2}$ 是 $\\sin30^\\circ$ 和 $\\cos60^\\circ$ 的值。"],
  summary: "实数混合运算：每一项先单独算出来，再带着原来的符号合并。"
},
"17": {
  answer: "解集是 $-1<x\\le3$，整数解是 $0$，$1$，$2$，$3$",
  knowledge: [{"name":"解一元一次不等式组","content":"分别求出每个不等式的解集，再取它们的公共部分。"},{"name":"不等式的性质","content":"不等式两边乘（或除以）同一个正数，不等号方向不变；乘（或除以）同一个负数，不等号方向改变。"}],
  keys: [
    {"q":"3(1 - x) > 2(1 - 2x)","m":"没有等号，画数轴时用空心圆圈。","at":[[1,"$3(1-x)>2(1-2x)$"]]},
    {"q":"(1 + x)/2 ≥ 2x/3","m":"两边同乘 $6$ 去分母；有等号，画数轴时用实心圆点。","at":[[2,"$\\dfrac{1+x}{2}\\ge\\dfrac{2x}{3}$"]]},
    {"goal":true,"q":"写出它的整数解","m":"求出解集后，还要把里面的整数一个一个写出来。"}
  ],
  idea: "两个不等式分别解，画数轴取公共部分，再找出公共部分里的整数。",
  steps: [
    {"title":"解第一个不等式","work":["$3(1-x)>2(1-2x)$","去括号，得 $3-3x>2-4x$","移项，得 $-3x+4x>2-3$","合并同类项，得 $x>-1$"],"why":"把含 $x$ 的项移到左边，常数移到右边，移项要变号。"},
    {"title":"解第二个不等式","work":["$\\dfrac{1+x}{2}\\ge\\dfrac{2x}{3}$","去分母（两边同乘 $6$），得 $3(1+x)\\ge4x$","去括号，得 $3+3x\\ge4x$","移项，得 $3x-4x\\ge-3$","合并同类项，得 $-x\\ge-3$","系数化为 $1$（两边同乘 $-1$，不等号方向改变），得 $x\\le3$"],"why":"$2$ 和 $3$ 的最小公倍数是 $6$，乘 $6$ 就能去掉两个分母。"},
    {"title":"取公共部分，找整数","work":["$\\therefore$ 不等式组的解集是 $-1<x\\le3$（图中绿色部分）","$\\therefore$ 整数解是 $0$，$1$，$2$，$3$"],"why":"$x$ 要同时满足两个不等式。$-1$ 取不到，$3$ 能取到。"}
  ],
  crux: 3,
  end: [3,"整数解是 $0$，$1$，$2$，$3$"],
  pitfalls: ["把 $-1$ 也写进整数解。$x>-1$ 没有等号，$-1$ 不能取。","由 $-x\\ge-3$ 得到 $x\\ge3$，忘了两边同乘负数时不等号要改变方向。"],
  summary: "解不等式组：分别解，画数轴取公共部分；写整数解时看清两端能不能取。",
  figures: [
    {"svg":"<svg viewBox=\"0 0 400 130\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"15.4\" y1=\"95.0\" x2=\"374.2\" y2=\"95.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><polygon points=\"380.2,95.0 371.2,98.5 371.2,91.5\" fill=\"#1f2937\"/><rect x=\"89.0\" y=\"59\" width=\"184.0\" height=\"36\" fill=\"#16a34a\" fill-opacity=\"0.18\"/><line x1=\"43\" y1=\"91\" x2=\"43\" y2=\"99\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><text x=\"43.0\" y=\"118.0\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">−2</text><line x1=\"89\" y1=\"91\" x2=\"89\" y2=\"99\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><text x=\"89.0\" y=\"118.0\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">−1</text><line x1=\"135\" y1=\"91\" x2=\"135\" y2=\"99\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><text x=\"135.0\" y=\"118.0\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">0</text><line x1=\"181\" y1=\"91\" x2=\"181\" y2=\"99\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><text x=\"181.0\" y=\"118.0\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">1</text><line x1=\"227\" y1=\"91\" x2=\"227\" y2=\"99\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><text x=\"227.0\" y=\"118.0\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">2</text><line x1=\"273\" y1=\"91\" x2=\"273\" y2=\"99\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><text x=\"273.0\" y=\"118.0\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">3</text><line x1=\"319\" y1=\"91\" x2=\"319\" y2=\"99\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><text x=\"319.0\" y=\"118.0\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">4</text><line x1=\"365\" y1=\"91\" x2=\"365\" y2=\"99\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><text x=\"365.0\" y=\"118.0\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">5</text><line x1=\"89.0\" y1=\"95.0\" x2=\"89.0\" y2=\"59.0\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><line x1=\"89.0\" y1=\"59.0\" x2=\"365.0\" y2=\"59.0\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><polygon points=\"371.0,59.0 362.0,62.5 362.0,55.5\" fill=\"#e11d48\"/><line x1=\"273.0\" y1=\"95.0\" x2=\"273.0\" y2=\"39.0\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><line x1=\"273.0\" y1=\"39.0\" x2=\"20.0\" y2=\"39.0\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><polygon points=\"14.0,39.0 23.0,35.5 23.0,42.5\" fill=\"#2563eb\"/><circle cx=\"89.0\" cy=\"95.0\" r=\"4.5\" fill=\"#fff\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><circle cx=\"273.0\" cy=\"95.0\" r=\"4.5\" fill=\"#2563eb\" stroke=\"#2563eb\" stroke-width=\"1\"/><text x=\"337.4\" y=\"51.0\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#e11d48\" text-anchor=\"middle\">x＞−1</text><text x=\"47.6\" y=\"31.0\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#2563eb\" text-anchor=\"middle\">x≤3</text></svg>","caption":"空心圆圈表示这个数取不到，实心圆点表示这个数能取到。","legend":[{"color":"#e11d48","style":"solid","label":"$x>-1$"},{"color":"#2563eb","style":"solid","label":"$x\\le3$"},{"color":"#16a34a","style":"fill","label":"公共部分 $-1<x\\le3$"}]}
  ]
},
"18": {
  answer: "$AE=CF$ 得证（由 $\\triangle ABE\\cong\\triangle CDF$ 得出）",
  knowledge: [{"name":"平行四边形的性质","content":"平行四边形的对边平行且相等。"},{"name":"全等三角形的判定（AAS）","content":"两个角和其中一个角的对边分别相等的两个三角形全等。证明两条线段相等时，常找它们所在的三角形全等。"}],
  keys: [
    {"q":"▱ABCD","m":"$AB$ 与 $CD$ 平行且相等，能得到一组边和一组角。","at":[[1,"$\\because$ 四边形 $ABCD$ 是平行四边形"]]},
    {"q":"E，F 是对角线 AC 上的两点","m":"$A$、$E$、$F$、$C$ 在同一条直线上，可以用平角。","at":[[2,"$\\because$ 点 $E$、$F$ 在 $AC$ 上"]]},
    {"q":"BE ∥ DF","m":"再得到一组相等的角。","at":[[2,"$\\because BE\\parallel DF$"]]},
    {"goal":true,"q":"求证：AE = CF","m":"$AE$ 在 $\\triangle ABE$ 中，$CF$ 在 $\\triangle CDF$ 中，证明这两个三角形全等。"}
  ],
  idea: "要证 $AE=CF$，就证它们所在的 $\\triangle ABE$ 和 $\\triangle CDF$ 全等。一组边和两组角都从平行线得到。",
  steps: [
    {"title":"由平行四边形找一组边和一组角","work":["$\\because$ 四边形 $ABCD$ 是平行四边形","$\\therefore AB=CD$，$AB\\parallel CD$（平行四边形的对边平行且相等）","$\\therefore\\angle BAE=\\angle DCF$（两直线平行，内错角相等）"],"why":"$AB$ 和 $CD$ 分别是两个三角形的边，先证明它们相等。"},
    {"title":"由 $BE\\parallel DF$ 找另一组角","work":["$\\because BE\\parallel DF$","$\\therefore\\angle BEF=\\angle DFE$（两直线平行，内错角相等）","$\\because$ 点 $E$、$F$ 在 $AC$ 上","$\\therefore\\angle AEB=180^\\circ-\\angle BEF$，$\\angle CFD=180^\\circ-\\angle DFE$（平角的定义）","$\\therefore\\angle AEB=\\angle CFD$（等角的补角相等）"],"why":"平行直接得到的是 $\\angle BEF$ 和 $\\angle DFE$，它们不在要证的两个三角形里，所以要换成它们的补角。"},
    {"title":"证明全等","work":["在 $\\triangle ABE$ 和 $\\triangle CDF$ 中，","$\\begin{cases}\\angle BAE=\\angle DCF\\\\\\angle AEB=\\angle CFD\\\\AB=CD\\end{cases}$","$\\therefore\\triangle ABE\\cong\\triangle CDF$（$\\mathrm{AAS}$）","$\\therefore AE=CF$（全等三角形的对应边相等）"],"why":"已经有两组角和一组边，边 $AB$、$CD$ 分别是 $\\angle AEB$、$\\angle CFD$ 的对边，符合 $\\mathrm{AAS}$。"}
  ],
  crux: 2,
  end: [3,"$\\therefore AE=CF$"],
  pitfalls: ["由 $BE\\parallel DF$ 直接写 $\\angle AEB=\\angle CFD$ 是内错角。内错角是 $\\angle BEF$ 和 $\\angle DFE$，还要用平角转换一次，才能得到 $\\angle AEB=\\angle CFD$。"],
  summary: "在平行四边形里证明线段相等：先找它们所在的两个三角形，再用平行线凑齐全等的条件。"
},
"19": {
  answer: "任务 1：点 $B$ 到一楼地面 $MN$ 的距离是 $4$ m；任务 2：照明灯 $C$ 到一楼地面 $MN$ 的距离约为 $7.8$ m",
  knowledge: [{"name":"坡度","content":"坡度 $=$ 竖直高度 $:$ 水平宽度。坡度是 $1:\\sqrt3$ 时，可以设竖直高度为 $h$，水平宽度为 $\\sqrt3h$。"},{"name":"正切","content":"在直角三角形中，$\\tan A=\\dfrac{\\angle A\\text{ 的对边}}{\\angle A\\text{ 的邻边}}$。已知仰角和水平距离，求高度时使用。"}],
  keys: [
    {"q":"坡度为 1 : √3，AB 的长度为 8m","m":"竖直高度与水平宽度的比是 $1:\\sqrt3$，斜边是 $8$ m，用勾股定理就能求出竖直高度。","at":[[1,"$\\therefore BF:AF=1:\\sqrt3$"],[1,"$\\therefore2h=8$"]]},
    {"q":"向正前方走了 3m","m":"$BE$ 是水平的，长 $3$ m，水平距离要加上它。","at":[[2,"$\\therefore FG=BE=3$"]]},
    {"q":"照明灯 C 刚好在他的正上方","m":"$C$ 和 $E$ 在同一条竖直线上。","at":[[2,"$\\because C$ 在 $E$ 的正上方"]]},
    {"q":"仰角为 31°","m":"视线 $DC$ 与水平线的夹角是 $31^\\circ$，用正切求高度。","at":[[3,"$\\tan31^\\circ=\\dfrac{CH}{DH}$"]]},
    {"q":"AD = 1.8m","m":"仰角是从眼睛 $D$ 处量的，最后要加上眼睛的高度。","at":[[2,"$\\therefore HG=AD=1.8$"],[3,"$\\therefore CG=CH+HG\\approx5.952+1.8=7.752$"]]},
    {"q":"结果精确到 0.1m","m":"中间的小数先不四舍五入，最后一步再保留一位小数。","at":[[3,"$7.752\\approx7.8$"]]}
  ],
  idea: "任务 1 在坡面的直角三角形里求竖直高度。任务 2 过眼睛 $D$ 作水平线，先求水平距离，再用 $31^\\circ$ 的正切求高出眼睛的部分，最后加上眼睛的高度。",
  steps: [
    {"title":"任务 1：求点 $B$ 到地面的距离","work":["作 $BF\\perp MN$ 于 $F$（图中红色虚线）","$\\because$ 坡度是 $1:\\sqrt3$，$\\therefore BF:AF=1:\\sqrt3$（坡度的定义）","设 $BF=h$ m，则 $AF=\\sqrt3h$ m","$\\therefore AB=\\sqrt{h^2+(\\sqrt3h)^2}=\\sqrt{4h^2}=2h$（勾股定理）","$\\therefore2h=8$","$\\therefore h=4$","答：点 $B$ 到一楼地面 $MN$ 的距离是 $4$ m。"],"why":"坡度是两条直角边的比，所以要先作垂线，画出直角三角形。"},
    {"title":"任务 2：求水平距离 $DH$","work":["延长 $CE$ 交 $MN$ 于 $G$（$CG$ 是图中绿色虚线）","$\\because C$ 在 $E$ 的正上方，$\\therefore CG\\perp MN$","作 $DH\\perp CG$ 于 $H$（图中蓝色虚线）","$\\because BE\\parallel MN$，$BF\\perp MN$，$EG\\perp MN$，$\\therefore$ 四边形 $BFGE$ 是矩形","$\\therefore FG=BE=3$（矩形的对边相等）","$\\because$ $DA$、$HG$ 都垂直于 $MN$，$DH\\perp CG$，$\\therefore$ 四边形 $DAGH$ 是矩形","$\\therefore HG=AD=1.8$，$DH=AG$（矩形的对边相等）","由任务 1，$AF=\\sqrt3h=4\\sqrt3$","$\\therefore DH=AF+FG=4\\sqrt3+3\\approx4\\times1.73+3=9.92$（m）"],"why":"仰角的顶点是眼睛 $D$，所以直角三角形要从 $D$ 处的水平线作起。"},
    {"title":"任务 2：求 $CG$","work":["在 $\\mathrm{Rt}\\triangle CDH$ 中，$\\tan31^\\circ=\\dfrac{CH}{DH}$","$\\therefore CH=DH\\cdot\\tan31^\\circ\\approx9.92\\times0.60=5.952$（m）","$\\therefore CG=CH+HG\\approx5.952+1.8=7.752$（m）","$7.752\\approx7.8$（精确到 $0.1$）","答：照明灯 $C$ 到一楼地面 $MN$ 的距离约为 $7.8$ m。"],"why":"已知 $31^\\circ$ 角的邻边 $DH$，要求对边 $CH$，用正切。"}
  ],
  crux: 2,
  end: [3,"$7.752\\approx7.8$"],
  pitfalls: ["忘了加眼睛的高度 $1.8$ m，算成约 $6.0$ m。$CH$ 只是 $C$ 比眼睛高出的部分。","水平距离只算了 $AF$，漏了向前走的 $3$ m。"],
  summary: "仰角题：从眼睛处作水平线构造直角三角形，求出高出眼睛的部分，再加上眼睛的高度。",
  figures: [
    {"svg":"<svg viewBox=\"0 0 430 320\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"62.0,284.0 283.7,156.0 283.7,284.0\" fill=\"#e11d48\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"62.0,226.4 379.7,226.4 379.7,35.5\" fill=\"#2563eb\" fill-opacity=\"0.12\" stroke=\"none\"/><line x1=\"30.0\" y1=\"284.0\" x2=\"414.0\" y2=\"284.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"33.2\" y1=\"35.5\" x2=\"414.0\" y2=\"35.5\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"62.0\" y1=\"284.0\" x2=\"62.0\" y2=\"226.4\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"62.0\" y1=\"284.0\" x2=\"283.7\" y2=\"156.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"283.7\" y1=\"156.0\" x2=\"379.7\" y2=\"156.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"62.0\" y1=\"226.4\" x2=\"379.7\" y2=\"35.5\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><line x1=\"283.7\" y1=\"156.0\" x2=\"283.7\" y2=\"284.0\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"379.7\" y1=\"35.5\" x2=\"379.7\" y2=\"284.0\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"62.0\" y1=\"226.4\" x2=\"379.7\" y2=\"226.4\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M283.7 275.0 L274.7 275.0 L274.7 284.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\"/><path d=\"M379.7 275.0 L370.7 275.0 L370.7 284.0\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.3\"/><path d=\"M379.7 217.4 L370.7 217.4 L370.7 226.4\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.3\"/><path d=\"M96.0 226.4 A34 34 0 0 0 91.1 208.9\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><text x=\"112.0\" y=\"218.4\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#2563eb\" text-anchor=\"middle\">31°</text><circle cx=\"379.7\" cy=\"156.0\" r=\"3\" fill=\"#1f2937\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"58.0\" y=\"304.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"50.0\" y=\"227.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">D</text><text x=\"279.7\" y=\"148.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><text x=\"283.7\" y=\"304.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">F</text><text x=\"392.7\" y=\"159.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">E</text><text x=\"382.7\" y=\"304.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">G</text><text x=\"379.7\" y=\"27.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><text x=\"391.7\" y=\"233.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">H</text><text x=\"22.0\" y=\"303.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">M</text><text x=\"420.0\" y=\"303.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">N</text><text x=\"393.8\" y=\"260.2\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#16a34a\" text-anchor=\"middle\">1.8</text><text x=\"330.8\" y=\"151.0\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\">3</text><text x=\"158.4\" y=\"213.0\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\">8</text></svg>","caption":"$C$、$E$、$H$、$G$ 都在同一条竖直线上。","legend":[{"color":"#e11d48","style":"dash","label":"$BF\\perp MN$，任务 1 用淡红色的 $\\triangle ABF$"},{"color":"#2563eb","style":"dash","label":"水平线 $DH$，任务 2 用淡蓝色的 $\\triangle CDH$"},{"color":"#16a34a","style":"dash","label":"竖直线 $CG$，其中 $HG=AD=1.8$ m"}]}
  ]
},
"20": {
  answer: "（1）$\\angle ACB=\\angle E$ 得证；（2）$BC=3\\sqrt2$",
  knowledge: [{"name":"圆周角定理的推论","content":"同弧所对的圆周角相等；直径所对的圆周角是 $90^\\circ$。"},{"name":"切线的性质","content":"圆的切线垂直于过切点的半径（直径）。看到切线，就找直角。"},{"name":"相似三角形的判定和性质","content":"两个角分别相等的两个三角形相似，对应边成比例。求不容易直接算的线段时使用。"}],
  keys: [
    {"q":"AD 是 ⊙O 的直径","m":"直径所对的圆周角 $\\angle ABD$ 是 $90^\\circ$。","at":[[1,"$\\because AD$ 是 $\\odot O$ 的直径"]]},
    {"q":"C 是 弧AD 的中点","m":"弧 $AD$ 是半圆，弧 $CD$ 是半圆的一半，所以 $\\angle DAC=45^\\circ$。","at":[[4,"$\\because C$ 是弧 $AD$ 的中点"]]},
    {"q":"过点 D 作 ⊙O 的切线","m":"切线垂直于直径 $AD$，得到 $\\angle ADE$ 和 $\\angle ADF$ 是直角。","at":[[2,"$\\because EF$ 是 $\\odot O$ 的切线"],[4,"$\\because AD\\perp EF$"]]},
    {"q":"AB = 4，BE = 1","m":"相加得 $AE=5$。","at":[[3,"$AE=AB+BE=4+1=5$"],[5,"$\\therefore\\dfrac{BC}{3\\sqrt5}=\\dfrac{4}{2\\sqrt{10}}$"]]},
    {"goal":true,"q":"求 BC 的长","m":"$BC$ 在 $\\triangle ABC$ 中，用第（1）问的等角找相似三角形。"}
  ],
  idea: "第（1）问：连接 $BD$，把 $\\angle ACB$ 换成 $\\angle ADB$，再证明 $\\angle ADB$ 和 $\\angle E$ 都与 $\\angle BAD$ 互余。第（2）问：用第（1）问的结论得到 $\\triangle ABC\\sim\\triangle AFE$，求出 $EF$ 和 $AF$，再用比例求 $BC$。",
  steps: [
    {"title":"第（1）问：把 $\\angle ACB$ 换成 $\\angle ADB$","work":["连接 $BD$（图中红色虚线）","$\\therefore\\angle ACB=\\angle ADB$（弧 $AB$ 所对的圆周角相等）","$\\because AD$ 是 $\\odot O$ 的直径","$\\therefore\\angle ABD=90^\\circ$（直径所对的圆周角是直角）","$\\therefore\\angle ADB+\\angle BAD=90^\\circ$（直角三角形的两个锐角互余）"],"why":"$\\angle ACB$ 和 $\\angle E$ 离得远，借助同弧所对的圆周角，把 $\\angle ACB$ 换到 $D$ 处。"},
    {"title":"第（1）问：证明 $\\angle E=\\angle ADB$","work":["$\\because EF$ 是 $\\odot O$ 的切线，$AD$ 是直径，$D$ 是切点","$\\therefore AD\\perp EF$（切线的性质）","$\\therefore\\angle ADE=90^\\circ$","$\\therefore\\angle E+\\angle BAD=90^\\circ$（直角三角形的两个锐角互余）","$\\therefore\\angle E=\\angle ADB$（同角的余角相等）","$\\therefore\\angle ACB=\\angle E$（两个角都等于 $\\angle ADB$）"],"why":"$\\angle E$ 和 $\\angle ADB$ 都能和 $\\angle BAD$ 凑成 $90^\\circ$，所以它们相等。"},
    {"title":"第（2）问：求 $AD$ 和 $DE$","work":["$AE=AB+BE=4+1=5$","$\\because\\angle ABD=\\angle ADE=90^\\circ$，$\\angle BAD=\\angle DAE$（公共角）","$\\therefore\\triangle ABD\\sim\\triangle ADE$（两角分别相等的两个三角形相似）","$\\therefore\\dfrac{AB}{AD}=\\dfrac{AD}{AE}$（相似三角形的对应边成比例）","$\\therefore AD^2=AB\\cdot AE=4\\times5=20$","$\\therefore AD=2\\sqrt5$","在 $\\mathrm{Rt}\\triangle ADE$ 中，$DE=\\sqrt{AE^2-AD^2}=\\sqrt{25-20}=\\sqrt5$（勾股定理）"],"why":"$AB$ 和 $AE$ 已知，$AD$ 正好同时是两个相似三角形的边。"},
    {"title":"第（2）问：求 $EF$ 和 $AF$","work":["连接 $OC$（图中蓝色虚线）","$\\because C$ 是弧 $AD$ 的中点，$AD$ 是直径","$\\therefore\\angle AOC=\\angle COD$（等弧所对的圆心角相等）","$\\because\\angle AOC+\\angle COD=180^\\circ$（平角的定义），$\\therefore\\angle COD=90^\\circ$","$\\therefore\\angle DAC=\\dfrac{1}{2}\\angle COD=45^\\circ$（弧 $CD$ 所对的圆周角等于圆心角的一半）","$\\because AD\\perp EF$（第（1）问已证），$\\therefore\\angle ADF=90^\\circ$","$\\therefore\\angle F=90^\\circ-45^\\circ=45^\\circ$（直角三角形的两个锐角互余）","$\\therefore\\angle F=\\angle DAC$，$DF=AD=2\\sqrt5$（等角对等边）","$\\therefore EF=DE+DF=\\sqrt5+2\\sqrt5=3\\sqrt5$","$AF=\\sqrt{AD^2+DF^2}=\\sqrt{20+20}=2\\sqrt{10}$（勾股定理）"],"why":"$C$ 是弧的中点，会产生 $45^\\circ$ 角，$\\triangle ADF$ 就是等腰直角三角形。"},
    {"title":"第（2）问：用相似求 $BC$","work":["$\\because\\angle ACB=\\angle E$（第（1）问的结论），$\\angle BAC=\\angle FAE$（公共角）","$\\therefore\\triangle ABC\\sim\\triangle AFE$（两角分别相等的两个三角形相似）","$\\therefore\\dfrac{BC}{FE}=\\dfrac{AB}{AF}$（相似三角形的对应边成比例）","$\\therefore\\dfrac{BC}{3\\sqrt5}=\\dfrac{4}{2\\sqrt{10}}$","$\\therefore BC=\\dfrac{4\\times3\\sqrt5}{2\\sqrt{10}}=\\dfrac{6}{\\sqrt2}=3\\sqrt2$"],"why":"第（1）问已经给了一组等角，再加上公共角，就能得到含有 $BC$ 的相似三角形。"}
  ],
  crux: 5,
  end: [5,"$\\therefore BC=\\dfrac{4\\times3\\sqrt5}{2\\sqrt{10}}=\\dfrac{6}{\\sqrt2}=3\\sqrt2$"],
  pitfalls: ["把相似的对应点写错，列成 $\\dfrac{BC}{EF}=\\dfrac{AB}{AE}$。由 $\\angle ACB=\\angle E$ 知，$C$ 对应 $E$，$B$ 对应 $F$，所以 $AB$ 对应 $AF$。"],
  summary: "圆里有直径和切线，先找两个直角；求弦长时，用前一问的等角找相似三角形。",
  figures: [
    {"svg":"<svg viewBox=\"0 0 420 310\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"158.0,30.5 61.4,223.7 278.7,151.3\" fill=\"#16a34a\" fill-opacity=\"0.14\" stroke=\"none\"/><circle cx=\"158.0\" cy=\"151.3\" r=\"120.7\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"158.0\" y1=\"30.5\" x2=\"37.3\" y2=\"272.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"158.0\" y1=\"30.5\" x2=\"399.5\" y2=\"272.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"37.3\" y1=\"272.0\" x2=\"399.5\" y2=\"272.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"158.0\" y1=\"30.5\" x2=\"158.0\" y2=\"272.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"61.4\" y1=\"223.7\" x2=\"278.7\" y2=\"151.3\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"61.4\" y1=\"223.7\" x2=\"158.0\" y2=\"272.0\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"158.0\" y1=\"151.3\" x2=\"278.7\" y2=\"151.3\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M158.0 263.0 L167.0 263.0 L167.0 272.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><path d=\"M65.4 215.7 L73.5 219.7 L69.5 227.7\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\"/><path d=\"M158.0 142.3 L167.0 142.3 L167.0 151.3\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.3\"/><circle cx=\"158.0\" cy=\"151.3\" r=\"3\" fill=\"#1f2937\" stroke=\"#1f2937\" stroke-width=\"1\"/><path d=\"M264.6 137.1 A20 20 0 0 0 259.8 157.6\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><path d=\"M57.3 272.0 A20 20 0 0 0 46.2 254.1\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><path d=\"M158.0 248.0 A24 24 0 0 0 136.5 261.3\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><text x=\"158.0\" y=\"23.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"158.0\" y=\"292.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">D</text><text x=\"28.3\" y=\"289.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">E</text><text x=\"408.5\" y=\"289.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">F</text><text x=\"292.7\" y=\"152.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><text x=\"145.0\" y=\"154.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">O</text><text x=\"47.4\" y=\"224.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text></svg>","caption":"淡绿色的 $\\triangle ABC$ 与大三角形 $AFE$ 相似，对应点是 $A$ 和 $A$、$B$ 和 $F$、$C$ 和 $E$。","legend":[{"color":"#e11d48","style":"dash","label":"第（1）问连接的 $BD$"},{"color":"#e11d48","style":"mark","label":"相等的角 $\\angle ACB=\\angle ADB=\\angle E$"},{"color":"#2563eb","style":"dash","label":"第（2）问连接的 $OC$"},{"color":"#16a34a","style":"fill","label":"$\\triangle ABC$"}]}
  ]
},
"21": {
  answer: "（1）$20$；（2）A 组补画高度为 $3$ 的长方形；（3）$36$；（4）$92$；（5）估计成绩优秀的约有 $350$ 人",
  knowledge: [{"name":"扇形统计图的计算","content":"某组人数 $\\div$ 总人数 $=$ 这一组的百分比；圆心角 $=360^\\circ\\times$ 这一组的百分比。"},{"name":"中位数","content":"把数据按大小顺序排列，数据个数是奇数时取正中间的数，是偶数时取正中间两个数的平均数。"},{"name":"用样本估计总体","content":"总体中某类的数量 $\\approx$ 总体的数量 $\\times$ 样本中这类所占的比例。"}],
  keys: [
    {"q":"C 组 4 人，占 20%","src":"题图","m":"同一组的人数和百分比都知道，就能求总人数。","at":[[1,"$4\\div20\\%=20$"]]},
    {"q":"D 组 2 人","m":"用 $2$ 除以总人数，就是 D 组占的比例。","at":[[3,"$360^\\circ\\times\\dfrac{2}{20}=36^\\circ$"]],"src":"题图"},
    {"q":"不低于90分的为优秀","m":"$90$ 分及以上的是 A 组和 B 组，两组都要算。","at":[[5,"优秀的是 A 组和 B 组"]]},
    {"q":"94，93，93，93，92，92，92，92，91，91，90，89，88，86，85","m":"这些数从大到小排好了，前 11 个是 B 组，后 4 个是 C 组。","at":[[4,"B 组的第 7 个和第 8 个数"]]},
    {"q":"500 名同学","m":"用抽样中优秀的比例乘它。","at":[[5,"$500\\times\\dfrac{14}{20}=350$"]]}
  ],
  idea: "先用 C 组求出总人数，再求 A 组人数，后面几问都用这两个数。",
  steps: [
    {"title":"第（1）问：求调查的总人数","work":["由统计图知，C 组有 $4$ 人，占 $20\\%$","$4\\div20\\%=20$（人）"],"why":"只有 C 组在两幅图里都有数据，所以从 C 组入手。"},
    {"title":"第（2）问：补全直方图","work":["由直方图知，B、C、D 组分别有 $11$ 人、$4$ 人、$2$ 人","A 组人数：$20-11-4-2=3$（人）","在 A 的位置画一个高度为 $3$ 的长方形，并在上面标出 $3$（图中红色长方形）"],"why":"四个组的人数合起来是总人数，减去另外三组就是 A 组。"},
    {"title":"第（3）问：求 D 组的圆心角","work":["$360^\\circ\\times\\dfrac{2}{20}=36^\\circ$"],"why":"D 组占总人数的几分之几，圆心角就占 $360^\\circ$ 的几分之几。"},
    {"title":"第（4）问：求中位数","work":["$\\because20\\div2=10$，$\\therefore$ 中位数是第 $10$ 个和第 $11$ 个数的平均数","从大到小排列，A 组的 $3$ 个数在最前面，$10-3=7$，$11-3=8$","$\\therefore$ 第 $10$ 个和第 $11$ 个数是 B 组的第 7 个和第 8 个数，都是 $92$","$\\therefore$ 中位数是 $\\dfrac{92+92}{2}=92$（分）"],"why":"A 组的具体分数没有给出，但都比 B 组高，排在最前面，数位置时要先数这 $3$ 个。"},
    {"title":"第（5）问：估计优秀人数","work":["优秀的是 A 组和 B 组，共 $3+11=14$（人）","$500\\times\\dfrac{14}{20}=350$（人）","答：估计竞赛成绩优秀的约有 $350$ 人。"],"why":"抽样中优秀占 $\\dfrac{14}{20}$，就估计全年级也占这么多。"}
  ],
  crux: 1,
  end: [5,"$500\\times\\dfrac{14}{20}=350$"],
  pitfalls: ["求中位数时，直接在给出的 $15$ 个数里找正中间的数。这 $15$ 个数只有 B、C 两组，还要算上 A 组 $3$ 个和 D 组 $2$ 个。","求优秀人数时只算 B 组，漏了 A 组。"],
  summary: "两幅统计图一起看：找两幅图都有数据的那一组，先求总人数。",
  figures: [
    {"svg":"<svg viewBox=\"0 0 400 300\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"60.0\" y1=\"255.0\" x2=\"370.0\" y2=\"255.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><polygon points=\"376.0,255.0 367.0,258.5 367.0,251.5\" fill=\"#1f2937\"/><line x1=\"60.0\" y1=\"255.0\" x2=\"60.0\" y2=\"28.2\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><polygon points=\"60.0,22.2 63.5,31.2 56.5,31.2\" fill=\"#1f2937\"/><polygon points=\"95.0,255.0 129.0,255.0 129.0,201.0 95.0,201.0\" fill=\"#e11d48\" fill-opacity=\"0.25\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><text x=\"112.0\" y=\"195.0\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#e11d48\" text-anchor=\"middle\">3</text><text x=\"112.0\" y=\"275.0\" font-family=\"sans-serif\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"47.0\" y=\"206.0\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#e11d48\" text-anchor=\"middle\">3</text><polygon points=\"163.0,255.0 197.0,255.0 197.0,57.0 163.0,57.0\" fill=\"#6b7280\" fill-opacity=\"0.55\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"180.0\" y=\"51.0\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">11</text><text x=\"180.0\" y=\"275.0\" font-family=\"sans-serif\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><line x1=\"60.0\" y1=\"57.0\" x2=\"163.0\" y2=\"57.0\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"6 4\"/><text x=\"47.0\" y=\"62.0\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\">11</text><polygon points=\"231.0,255.0 265.0,255.0 265.0,183.0 231.0,183.0\" fill=\"#6b7280\" fill-opacity=\"0.55\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"248.0\" y=\"177.0\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">4</text><text x=\"248.0\" y=\"275.0\" font-family=\"sans-serif\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><line x1=\"60.0\" y1=\"183.0\" x2=\"231.0\" y2=\"183.0\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"6 4\"/><text x=\"47.0\" y=\"188.0\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\">4</text><polygon points=\"299.0,255.0 333.0,255.0 333.0,219.0 299.0,219.0\" fill=\"#6b7280\" fill-opacity=\"0.55\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"316.0\" y=\"213.0\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">2</text><text x=\"316.0\" y=\"275.0\" font-family=\"sans-serif\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">D</text><line x1=\"60.0\" y1=\"219.0\" x2=\"299.0\" y2=\"219.0\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"6 4\"/><text x=\"47.0\" y=\"224.0\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\">2</text><line x1=\"60.0\" y1=\"201.0\" x2=\"95.0\" y2=\"201.0\" stroke=\"#e11d48\" stroke-width=\"1\" stroke-dasharray=\"6 4\"/><text x=\"50.0\" y=\"268.0\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\">0</text><text x=\"60.0\" y=\"15.2\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\">频数（人数）</text><text x=\"370.0\" y=\"277.0\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\">等级</text></svg>","caption":"补全后的直方图，A 组有 $3$ 人。","legend":[{"color":"#e11d48","style":"fill","label":"补画的 A 组"}]}
  ]
},
"22": {
  answer: "（1）A 型机器人模型单价是 $500$ 元，B 型机器人模型单价是 $300$ 元；（2）购买 A 型 $10$ 台、B 型 $30$ 台时花费最少，最少花费是 $11200$ 元",
  knowledge: [{"name":"分式方程的应用","content":"数量 $=$ 总价 $\\div$ 单价。两种商品的数量相同时，用两个分式相等列方程，求出解后要检验。"},{"name":"一次函数的增减性","content":"$y=kx+b$ 中，$k>0$ 时 $y$ 随 $x$ 的增大而增大，$x$ 取最小值时 $y$ 最小。求最少花费时使用。"}],
  keys: [
    {"q":"单价多 200 元","m":"A 型比 B 型贵 $200$ 元。设 B 型单价为 $x$ 元，A 型就是 $(x+200)$ 元。","at":[[1,"$(x+200)$"]]},
    {"q":"数量相同","m":"用数量相等列方程。","at":[[1,"$\\dfrac{4000}{x+200}=\\dfrac{2400}{x}$"]]},
    {"q":"共 40 台","m":"设 A 型买 $a$ 台，B 型就是 $(40-a)$ 台。","at":[[2,"$(40-a)$"]]},
    {"q":"不超过 A 型机器人模型的 3 倍","m":"“不超过”就是小于或等于，用“$\\le$”列不等式。","at":[[2,"$40-a\\le3a$"]]},
    {"q":"均打八折","m":"两种单价都要乘 $0.8$。","at":[[3,"$500\\times0.8=400$"]]},
    {"goal":true,"q":"花费最少","m":"把总花费写成一次函数，再看增减性。"}
  ],
  idea: "第（1）问用“数量相同”列分式方程。第（2）问先求 A 型台数的范围，再把总花费写成 A 型台数的函数，找最小值。",
  steps: [
    {"title":"第（1）问：列方程求单价","work":["设 B 型机器人模型单价为 $x$ 元，则 A 型机器人模型单价为 $(x+200)$ 元","$\\dfrac{4000}{x+200}=\\dfrac{2400}{x}$（数量相同）","去分母（两边同乘 $x(x+200)$），得 $4000x=2400(x+200)$","去括号，得 $4000x=2400x+480000$","移项，得 $4000x-2400x=480000$","合并同类项，得 $1600x=480000$","系数化为 $1$，得 $x=300$","检验：当 $x=300$ 时，$x(x+200)\\ne0$，$\\therefore x=300$ 是原方程的解，且符合题意","$x+200=300+200=500$","答：A 型单价是 $500$ 元，B 型单价是 $300$ 元。"],"why":"总价知道、单价设出来，数量就能用“总价除以单价”表示。"},
    {"title":"第（2）问：求 A 型台数的范围","work":["设购买 A 型 $a$ 台，则购买 B 型 $(40-a)$ 台","$40-a\\le3a$（B 型不超过 A 型的 $3$ 倍）","移项，得 $-a-3a\\le-40$","合并同类项，得 $-4a\\le-40$","系数化为 $1$（两边同除以 $-4$，不等号方向改变），得 $a\\ge10$","$\\because$ B 型台数不能是负数，$\\therefore10\\le a\\le40$，$a$ 是整数"],"why":"花费和台数有关，要先知道台数能取哪些值。"},
    {"title":"第（2）问：写出总花费并求最小值","work":["打八折后，A 型每台 $500\\times0.8=400$（元），B 型每台 $300\\times0.8=240$（元）","设总花费为 $w$ 元，则 $w=400a+240(40-a)$","去括号，得 $w=400a+9600-240a$","合并同类项，得 $w=160a+9600$","$\\because160>0$，$\\therefore w$ 随 $a$ 的增大而增大（一次函数的增减性）","$\\therefore$ 当 $a=10$ 时，$w$ 最小，$w=160\\times10+9600=11200$","这时 $40-a=40-10=30$","答：购买 A 型 $10$ 台、B 型 $30$ 台时花费最少，最少花费是 $11200$ 元。"],"why":"A 型比 B 型贵，A 型买得越少越省钱，所以取 A 型台数的最小值。"}
  ],
  crux: 3,
  end: [3,"$w=160\\times10+9600=11200$"],
  check: "多买 1 台 A 型、少买 1 台 B 型时，A 型 $11$ 台、B 型 $29$ 台，花费是 $400\\times11+240\\times29=11360$（元），比 $11200$ 元多。",
  pitfalls: ["把“B 型不超过 A 型的 $3$ 倍”写成 $a\\le3(40-a)$，两种型号的位置反了。","忘了打八折，直接用原价计算总花费。"],
  summary: "最少花费问题：先用不等式求范围，再写出一次函数，根据增减性取端点。"
},
"23": {
  answer: "（1）$b=\\dfrac{1}{2}$，$k=\\dfrac{3}{2}$；（2）$S_{\\triangle ABD}=1$；（3）$E\\left(\\dfrac{7}{2},2\\right)$",
  knowledge: [{"name":"图象上的点","content":"点在函数图象上，它的坐标就满足函数表达式。把坐标代入，可以求未知的数。"},{"name":"相似三角形的性质","content":"相似三角形的对应边成比例。知道一条线段被分成的比，就能求出点到坐标轴的距离。"},{"name":"旋转的性质","content":"旋转前后的线段相等，旋转角等于转过的度数。线段旋转 $90^\\circ$ 时，常作垂线构造全等的直角三角形。"}],
  keys: [
    {"q":"y = 2x + 2","m":"令 $x=0$ 得点 $A$；把点 $B$ 的坐标代入得 $b$。","at":[[1,"$2b+2=3$"],[3,"把 $x=0$ 代入 $y=2x+2$，得 $y=2$"]]},
    {"q":"B(b, 3)","m":"点 $B$ 既在直线上，又在反比例函数的图象上，先求 $b$，再求 $k$。","at":[[1,"$B(b,3)$"],[2,"$BM=3$"]]},
    {"q":"BD = 2CD","m":"$CD$ 占 $BC$ 的 $\\dfrac{1}{3}$。","at":[[2,"$\\because BD=2CD$"]]},
    {"q":"绕点 D 顺时针旋转 90°","m":"$DE=BD$，$\\angle BDE=90^\\circ$，点 $E$ 在 $D$ 的右上方。","at":[[4,"$DE=BD$，$\\angle BDE=90^\\circ$"]]},
    {"goal":true,"q":"求点 E 的坐标","m":"求出 $E$ 在 $D$ 的右边多少、上边多少。"}
  ],
  idea: "第（1）问代入求值。第（2）问作垂线，用相似求出点 $D$ 的坐标，再把三角形的面积变成两个面积相减。第（3）问作垂线构造全等，求出 $E$ 相对 $D$ 的位置。",
  steps: [
    {"title":"第（1）问：求 $b$ 和 $k$","work":["把 $B(b,3)$ 代入 $y=2x+2$，得 $2b+2=3$","$\\therefore b=\\dfrac{1}{2}$","把 $B\\left(\\dfrac{1}{2},3\\right)$ 代入 $y=\\dfrac{k}{x}$，得 $k=\\dfrac{1}{2}\\times3=\\dfrac{3}{2}$"],"why":"直线的表达式已经知道，所以先代入直线求 $b$。"},
    {"title":"第（2）问：求点 $D$ 的坐标","work":["作 $BM\\perp x$ 轴于 $M$，$DN\\perp x$ 轴于 $N$（第一幅图中蓝色虚线），则 $BM=3$","$\\because BM\\parallel DN$，$\\therefore\\triangle CDN\\sim\\triangle CBM$（平行于三角形一边的直线截得的三角形与原三角形相似）","$\\because BD=2CD$","$\\therefore CB=CD+BD=3CD$","$\\therefore\\dfrac{DN}{BM}=\\dfrac{CD}{CB}=\\dfrac{1}{3}$（相似三角形的对应边成比例）","$\\therefore DN=\\dfrac{1}{3}\\times3=1$，即点 $D$ 的纵坐标是 $1$","把 $y=1$、$k=\\dfrac{3}{2}$ 代入 $y=\\dfrac{k}{x}$，得 $1=\\dfrac{3}{2}\\div x$，$\\therefore x=\\dfrac{3}{2}$","$\\therefore D\\left(\\dfrac{3}{2},1\\right)$"],"why":"已知的是线段的比，作垂线就能把 $BC$ 上的比变成高度的比。"},
    {"title":"第（2）问：求 $\\triangle ABD$ 的面积","work":["设直线 $BD$ 的表达式是 $y=mx+n$，代入 $B\\left(\\dfrac{1}{2},3\\right)$、$D\\left(\\dfrac{3}{2},1\\right)$，得 $\\begin{cases}\\dfrac{1}{2}m+n=3\\\\\\dfrac{3}{2}m+n=1\\end{cases}$","用第二个式子减第一个式子，得 $m=1-3=-2$","把 $m=-2$ 代入第二个式子，得 $-3+n=1$，$\\therefore n=4$","$\\therefore$ 直线 $BD$ 的表达式是 $y=-2x+4$","设直线 $BD$ 与 $y$ 轴交于点 $G$，把 $x=0$ 代入 $y=-2x+4$，得 $G(0,4)$","把 $x=0$ 代入 $y=2x+2$，得 $y=2$，$\\therefore A(0,2)$","$\\therefore AG=4-2=2$（第一幅图中绿色线段）","$S_{\\triangle AGD}=\\dfrac{1}{2}\\times2\\times\\dfrac{3}{2}=\\dfrac{3}{2}$（底是 $AG$，高是 $D$ 的横坐标 $\\dfrac{3}{2}$）","$S_{\\triangle AGB}=\\dfrac{1}{2}\\times2\\times\\dfrac{1}{2}=\\dfrac{1}{2}$（底是 $AG$，高是 $B$ 的横坐标 $\\dfrac{1}{2}$）","$\\therefore S_{\\triangle ABD}=S_{\\triangle AGD}-S_{\\triangle AGB}=\\dfrac{3}{2}-\\dfrac{1}{2}=1$"],"why":"$\\triangle ABD$ 的三条边都是斜的，不好直接找高。借用 $y$ 轴上的线段 $AG$ 做底，高就是横坐标。"},
    {"title":"第（3）问：构造全等三角形","work":["过点 $D$ 作平行于 $x$ 轴的直线（第二幅图中绿色虚线），作 $BP$ 垂直于这条直线于 $P$，作 $EQ$ 垂直于这条直线于 $Q$（第二幅图中红色虚线）","由旋转知，$DE=BD$，$\\angle BDE=90^\\circ$","$\\therefore\\angle BDP+\\angle EDQ=180^\\circ-90^\\circ=90^\\circ$（$P$、$D$、$Q$ 在一条直线上，用平角减去 $\\angle BDE$）","$\\because\\angle BPD=90^\\circ$，$\\therefore\\angle BDP+\\angle DBP=90^\\circ$（直角三角形的两个锐角互余）","$\\therefore\\angle DBP=\\angle EDQ$（同角的余角相等）","又 $\\because\\angle BPD=\\angle DQE=90^\\circ$，$BD=DE$","$\\therefore\\triangle BPD\\cong\\triangle DQE$（$\\mathrm{AAS}$）"],"why":"线段旋转 $90^\\circ$，过直角顶点 $D$ 作水平线，两边会出现一对全等的直角三角形。"},
    {"title":"第（3）问：求点 $E$ 的坐标","work":["$BP=3-1=2$，$PD=\\dfrac{3}{2}-\\dfrac{1}{2}=1$（用 $B$、$D$ 的坐标相减）","$\\therefore DQ=BP=2$，$EQ=PD=1$（全等三角形的对应边相等）","点 $E$ 的横坐标：$\\dfrac{3}{2}+2=\\dfrac{7}{2}$","点 $E$ 的纵坐标：$1+1=2$","$\\therefore E\\left(\\dfrac{7}{2},2\\right)$"],"why":"顺时针旋转后，$E$ 在 $D$ 的右边 $DQ$ 处、上边 $EQ$ 处，所以两个坐标都用加法。"}
  ],
  crux: 4,
  end: [5,"$\\therefore E\\left(\\dfrac{7}{2},2\\right)$"],
  pitfalls: ["由 $BD=2CD$ 写成 $\\dfrac{DN}{BM}=\\dfrac{1}{2}$。$CD$ 是整条 $CB$ 的 $\\dfrac{1}{3}$，不是 $\\dfrac{1}{2}$。","旋转方向弄反。顺时针转，$E$ 在 $D$ 的右上方；如果逆时针转，会得到左下方的点。"],
  summary: "坐标系里线段的比用垂线转化；线段旋转 $90^\\circ$ 就作垂线，构造全等的直角三角形。",
  figures: [
    {"svg":"<svg viewBox=\"0 0 400 410\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"18.6\" y1=\"365.0\" x2=\"373.8\" y2=\"365.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><polygon points=\"379.8,365.0 370.8,368.5 370.8,361.5\" fill=\"#1f2937\"/><line x1=\"100.0\" y1=\"398.3\" x2=\"100.0\" y2=\"24.6\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><polygon points=\"100.0,18.6 103.5,27.6 96.5,27.6\" fill=\"#1f2937\"/><text x=\"377.8\" y=\"385.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">x</text><text x=\"88.0\" y=\"29.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">y</text><text x=\"90.0\" y=\"383.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">O</text><polygon points=\"100.0,217.0 137.0,143.0 211.0,291.0\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><polyline points=\"14.9,387.2 17.7,381.5 20.6,375.9 23.4,370.2 26.2,364.5 29.1,358.8 31.9,353.2 34.8,347.5 37.6,341.8 40.4,336.1 43.3,330.5 46.1,324.8 48.9,319.1 51.8,313.4 54.6,307.8 57.5,302.1 60.3,296.4 63.1,290.8 66.0,285.1 68.8,279.4 71.6,273.7 74.5,268.1 77.3,262.4 80.1,256.7 83.0,251.0 85.8,245.4 88.7,239.7 91.5,234.0 94.3,228.3 97.2,222.7 100.0,217.0 102.8,211.3 105.7,205.7 108.5,200.0 111.3,194.3 114.2,188.6 117.0,183.0 119.9,177.3 122.7,171.6 125.5,165.9 128.4,160.3 131.2,154.6 134.0,148.9 136.9,143.2 139.7,137.6 142.6,131.9 145.4,126.2 148.2,120.6 151.1,114.9 153.9,109.2 156.7,103.5 159.6,97.9 162.4,92.2 165.2,86.5 168.1,80.8 170.9,75.2 173.8,69.5 176.6,63.8 179.4,58.1 182.3,52.5 185.1,46.8\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><polyline points=\"125.5,43.3 129.5,87.0 133.6,120.2 137.6,146.4 141.6,167.5 145.6,184.9 149.6,199.5 153.6,211.8 157.6,222.5 161.7,231.8 165.7,239.9 169.7,247.1 173.7,253.6 177.7,259.3 181.7,264.5 185.7,269.2 189.8,273.5 193.8,277.4 197.8,281.0 201.8,284.3 205.8,287.4 209.8,290.2 213.8,292.9 217.9,295.3 221.9,297.6 225.9,299.8 229.9,301.8 233.9,303.7 237.9,305.5 242.0,307.1 246.0,308.7 250.0,310.2 254.0,311.7 258.0,313.0 262.0,314.3 266.0,315.5 270.1,316.7 274.1,317.8 278.1,318.9 282.1,319.9 286.1,320.9 290.1,321.8 294.1,322.7 298.2,323.5 302.2,324.4 306.2,325.2 310.2,325.9 314.2,326.7 318.2,327.4 322.2,328.0 326.3,328.7 330.3,329.3 334.3,329.9 338.3,330.5 342.3,331.1 346.3,331.7 350.3,332.2 354.4,332.7 358.4,333.2 362.4,333.7 366.4,334.2\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"100.0\" y1=\"69.0\" x2=\"248.0\" y2=\"365.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"100.0\" y1=\"217.0\" x2=\"211.0\" y2=\"291.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"137.0\" y1=\"143.0\" x2=\"137.0\" y2=\"365.0\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"211.0\" y1=\"291.0\" x2=\"211.0\" y2=\"365.0\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M137.0 357.0 L145.0 357.0 L145.0 365.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.3\"/><path d=\"M211.0 357.0 L203.0 357.0 L203.0 365.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.3\"/><line x1=\"100.0\" y1=\"217.0\" x2=\"100.0\" y2=\"69.0\" stroke=\"#16a34a\" stroke-width=\"3\"/><circle cx=\"100.0\" cy=\"217.0\" r=\"3\" fill=\"#1f2937\" stroke=\"#1f2937\" stroke-width=\"1\"/><circle cx=\"137.0\" cy=\"143.0\" r=\"3\" fill=\"#1f2937\" stroke=\"#1f2937\" stroke-width=\"1\"/><circle cx=\"248.0\" cy=\"365.0\" r=\"3\" fill=\"#1f2937\" stroke=\"#1f2937\" stroke-width=\"1\"/><circle cx=\"211.0\" cy=\"291.0\" r=\"3\" fill=\"#1f2937\" stroke=\"#1f2937\" stroke-width=\"1\"/><circle cx=\"100.0\" cy=\"69.0\" r=\"3\" fill=\"#1f2937\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"87.0\" y=\"219.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"153.0\" y=\"150.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><text x=\"251.0\" y=\"385.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><text x=\"224.0\" y=\"289.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">D</text><text x=\"87.0\" y=\"74.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">G</text><text x=\"137.0\" y=\"385.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">M</text><text x=\"210.0\" y=\"385.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">N</text></svg>","caption":"第（2）问：淡红色的是要求面积的 $\\triangle ABD$，直线 $BD$ 与 $y$ 轴交于点 $G$。","legend":[{"color":"#2563eb","style":"dash","label":"求点 $D$ 坐标用的垂线 $BM$、$DN$"},{"color":"#e11d48","style":"fill","label":"$\\triangle ABD$"},{"color":"#16a34a","style":"solid","label":"两个三角形共同的底 $AG$"}]},
    {"svg":"<svg viewBox=\"0 0 430 340\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"13.6\" y1=\"300.0\" x2=\"398.4\" y2=\"300.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><polygon points=\"404.4,300.0 395.4,303.5 395.4,296.5\" fill=\"#1f2937\"/><line x1=\"95.0\" y1=\"333.3\" x2=\"95.0\" y2=\"33.6\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><polygon points=\"95.0,27.6 98.5,36.6 91.5,36.6\" fill=\"#1f2937\"/><text x=\"402.4\" y=\"320.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">x</text><text x=\"83.0\" y=\"38.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">y</text><text x=\"85.0\" y=\"318.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">O</text><polygon points=\"132.0,78.0 132.0,226.0 206.0,226.0\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"206.0,226.0 354.0,226.0 354.0,152.0\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polyline points=\"9.9,322.2 12.2,317.5 14.6,312.8 16.9,308.1 19.3,303.5 21.6,298.8 24.0,294.1 26.3,289.4 28.6,284.7 31.0,280.0 33.3,275.3 35.7,270.6 38.0,266.0 40.4,261.3 42.7,256.6 45.1,251.9 47.4,247.2 49.7,242.5 52.1,237.8 54.4,233.2 56.8,228.5 59.1,223.8 61.5,219.1 63.8,214.4 66.1,209.7 68.5,205.0 70.8,200.3 73.2,195.7 75.5,191.0 77.9,186.3 80.2,181.6 82.5,176.9 84.9,172.2 87.2,167.5 89.6,162.9 91.9,158.2 94.3,153.5 96.6,148.8 98.9,144.1 101.3,139.4 103.6,134.7 106.0,130.0 108.3,125.4 110.7,120.7 113.0,116.0 115.4,111.3 117.7,106.6 120.0,101.9 122.4,97.2 124.7,92.6 127.1,87.9 129.4,83.2 131.8,78.5 134.1,73.8 136.4,69.1 138.8,64.4 141.1,59.7 143.5,55.1 145.8,50.4 148.2,45.7 150.5,41.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><polyline points=\"126.8,41.9 131.2,73.2 135.6,97.8 140.0,117.6 144.4,133.8 148.8,147.4 153.2,159.0 157.6,168.9 162.0,177.5 166.4,185.0 170.8,191.7 175.3,197.6 179.7,203.0 184.1,207.8 188.5,212.1 192.9,216.1 197.3,219.7 201.7,223.0 206.1,226.0 210.5,228.9 214.9,231.5 219.3,233.9 223.7,236.2 228.1,238.3 232.5,240.3 236.9,242.1 241.3,243.9 245.7,245.5 250.1,247.0 254.5,248.5 258.9,249.9 263.3,251.2 267.7,252.4 272.1,253.6 276.5,254.7 280.9,255.8 285.3,256.8 289.7,257.8 294.1,258.8 298.5,259.6 302.9,260.5 307.3,261.3 311.7,262.1 316.1,262.9 320.6,263.6 325.0,264.3 329.4,265.0 333.8,265.6 338.2,266.2 342.6,266.8 347.0,267.4 351.4,268.0 355.8,268.5 360.2,269.0 364.6,269.5 369.0,270.0 373.4,270.5 377.8,271.0 382.2,271.4 386.6,271.8 391.0,272.2\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"132.0\" y1=\"78.0\" x2=\"243.0\" y2=\"300.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"206.0\" y1=\"226.0\" x2=\"354.0\" y2=\"152.0\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><line x1=\"132.0\" y1=\"78.0\" x2=\"132.0\" y2=\"226.0\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"132.0\" y1=\"226.0\" x2=\"354.0\" y2=\"226.0\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"354.0\" y1=\"152.0\" x2=\"354.0\" y2=\"226.0\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M132.0 217.0 L141.0 217.0 L141.0 226.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\"/><path d=\"M354.0 217.0 L345.0 217.0 L345.0 226.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\"/><path d=\"M202.0 218.0 L210.0 213.9 L214.0 222.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><circle cx=\"95.0\" cy=\"152.0\" r=\"3\" fill=\"#1f2937\" stroke=\"#1f2937\" stroke-width=\"1\"/><circle cx=\"132.0\" cy=\"78.0\" r=\"3\" fill=\"#1f2937\" stroke=\"#1f2937\" stroke-width=\"1\"/><circle cx=\"243.0\" cy=\"300.0\" r=\"3\" fill=\"#1f2937\" stroke=\"#1f2937\" stroke-width=\"1\"/><circle cx=\"206.0\" cy=\"226.0\" r=\"3\" fill=\"#1f2937\" stroke=\"#1f2937\" stroke-width=\"1\"/><circle cx=\"354.0\" cy=\"152.0\" r=\"3\" fill=\"#1f2937\" stroke=\"#1f2937\" stroke-width=\"1\"/><path d=\"M132.0 100.0 A22 22 0 0 0 141.8 97.7\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><path d=\"M234.0 226.0 A28 28 0 0 0 231.0 213.5\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><text x=\"82.0\" y=\"154.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"147.0\" y=\"80.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><text x=\"246.0\" y=\"320.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><text x=\"204.0\" y=\"246.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">D</text><text x=\"366.0\" y=\"149.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">E</text><text x=\"121.0\" y=\"239.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">P</text><text x=\"364.0\" y=\"244.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">Q</text><text x=\"122.0\" y=\"157.0\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#e11d48\" text-anchor=\"middle\">2</text><text x=\"169.0\" y=\"243.0\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#e11d48\" text-anchor=\"middle\">1</text><text x=\"309.6\" y=\"243.0\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#e11d48\" text-anchor=\"middle\">2</text><text x=\"364.0\" y=\"194.0\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#e11d48\" text-anchor=\"middle\">1</text></svg>","caption":"第（3）问：$\\triangle BPD$ 和 $\\triangle DQE$ 全等，$BP=DQ=2$，$PD=EQ=1$。","legend":[{"color":"#2563eb","style":"solid","label":"旋转得到的线段 $DE$"},{"color":"#16a34a","style":"dash","label":"过点 $D$ 的水平线 $PQ$"},{"color":"#e11d48","style":"dash","label":"垂线 $BP$ 和 $EQ$"}]}
  ]
},
"24": {
  answer: "（1）$y=\\dfrac{3}{8}x^2-\\dfrac{3}{4}x-3$；（2）$Q(-4,6)$；（3）$0<a<\\dfrac{1}{3}$ 或 $\\dfrac{3}{8}<a<\\dfrac{3}{5}$",
  knowledge: [{"name":"待定系数法","content":"把图象上点的坐标代入表达式，列方程组，求出未知的系数。"},{"name":"平移中点的坐标","content":"平移一条线段时，两个端点移动的方向和距离相同，所以两个端点横坐标的差、纵坐标的差都不变。"},{"name":"抛物线与图形的交点个数","content":"找出抛物线刚好经过顶点或刚好碰到边的几个特殊位置，再分段数交点。题目问“恰有几个交点”时使用。"}],
  keys: [
    {"q":"C(2, -3)，D(-1, -3)","m":"$A$、$B$ 在 $x$ 轴上，所以 $A(-1,0)$，$B(2,0)$，正方形的边长是 $3$。","at":[[4,"$A(-1,0)$，$B(2,0)$"]]},
    {"q":"E(-2, 0)","m":"代入抛物线，得到 $a$ 和 $c$ 的关系。","at":[[1,"$4a+4a+c=0$"],[4,"$c=-8a$"]]},
    {"q":"抛物线过点 C","m":"把 $C$ 的坐标代入，得到一个方程。这个条件只在第（1）（2）问里成立。","at":[[1,"$4a-4a+c=-3$"]]},
    {"q":"平移线段 CF","m":"$P$ 到 $Q$ 的移动和 $C$ 到 $F$ 的移动相同。","at":[[3,"点 $P$ 向右 $2$ 个单位、向上 $3$ 个单位就是点 $Q$"]]},
    {"q":"点 F 的对应点 Q 落在抛物线上","m":"把 $Q$ 的坐标代入抛物线，列方程。","at":[[3,"$\\dfrac{3}{8}(t+2)^2-\\dfrac{3}{4}(t+2)-3=-\\dfrac{3}{4}t+\\dfrac{3}{2}$"]]},
    {"q":"恰有两个交点","m":"正好两个，多了少了都不行。","at":[[5,"$2$ 个，符合"]]}
  ],
  idea: "第（1）问代入两个点。第（2）问设出点 $P$ 的坐标，用平移写出点 $Q$，代入抛物线。第（3）问找出抛物线刚好碰到 $CD$、经过 $C$、经过 $D$ 的三个 $a$ 值，再分段数交点。",
  steps: [
    {"title":"第（1）问：求抛物线的表达式","work":["把 $C(2,-3)$ 代入 $y=ax^2-2ax+c$，得 $4a-4a+c=-3$","$\\therefore c=-3$","把 $E(-2,0)$ 代入，得 $4a+4a+c=0$","$\\therefore8a-3=0$（把 $c=-3$ 代入）","$\\therefore a=\\dfrac{3}{8}$","$\\therefore y=\\dfrac{3}{8}x^2-\\dfrac{3}{4}x-3$（一次项系数是 $-2\\times\\dfrac{3}{8}=-\\dfrac{3}{4}$）"],"why":"有 $a$ 和 $c$ 两个未知数，正好用两个点的坐标。"},
    {"title":"第（2）问：求点 $F$ 和直线 $CE$","work":["抛物线的对称轴是直线 $x=-\\dfrac{-2a}{2a}=1$","设点 $F$ 的横坐标是 $x_0$，则 $\\dfrac{-2+x_0}{2}=1$（对称轴在 $E(-2,0)$ 和 $F$ 的正中间）","$\\therefore x_0=4$，$F(4,0)$","设直线 $CE$ 的表达式是 $y=kx+n$，代入 $C(2,-3)$、$E(-2,0)$，得 $\\begin{cases}2k+n=-3\\\\-2k+n=0\\end{cases}$","两式相加，得 $2n=-3$，$\\therefore n=-\\dfrac{3}{2}$","把 $n=-\\dfrac{3}{2}$ 代入第二个式子，得 $-2k-\\dfrac{3}{2}=0$，$\\therefore k=-\\dfrac{3}{4}$","$\\therefore$ 直线 $CE$ 的表达式是 $y=-\\dfrac{3}{4}x-\\dfrac{3}{2}$"],"why":"点 $P$ 在直线 $CE$ 上，要用直线的表达式来设 $P$ 的坐标。"},
    {"title":"第（2）问：用平移写出点 $Q$，列方程","work":["设 $P\\left(t,-\\dfrac{3}{4}t-\\dfrac{3}{2}\\right)$","$\\because$ 点 $C(2,-3)$ 向右 $2$ 个单位、向上 $3$ 个单位就是点 $F(4,0)$","$\\therefore$ 点 $P$ 向右 $2$ 个单位、向上 $3$ 个单位就是点 $Q$（平移时两个端点的移动相同）","$\\therefore Q\\left(t+2,-\\dfrac{3}{4}t+\\dfrac{3}{2}\\right)$","把点 $Q$ 的坐标代入抛物线的表达式，得 $\\dfrac{3}{8}(t+2)^2-\\dfrac{3}{4}(t+2)-3=-\\dfrac{3}{4}t+\\dfrac{3}{2}$","两边同乘 $8$，得 $3(t+2)^2-6(t+2)-24=-6t+12$","去括号，得 $3t^2+12t+12-6t-12-24=-6t+12$","两边同加 $6t$、同减 $12$，再合并同类项，得 $3t^2+12t-36=0$","两边同除以 $3$，得 $t^2+4t-12=0$","因式分解，得 $(t-2)(t+6)=0$，$\\therefore t_1=2$，$t_2=-6$","$t=2$ 时，点 $P$ 与点 $C$ 重合，线段没有平移，舍去","$t=-6$ 时，$t+2=-4$，$-\\dfrac{3}{4}\\times(-6)+\\dfrac{3}{2}=6$","$\\therefore Q(-4,6)$"],"why":"$C$ 到 $F$ 怎样走，$P$ 到 $Q$ 就怎样走，这样只需要一个未知数 $t$。"},
    {"title":"第（3）问：找三个特殊位置","work":["$A(-1,0)$，$B(2,0)$（$A$、$B$ 在 $x$ 轴上，分别与 $D$、$C$ 的横坐标相同）","把 $E(-2,0)$ 代入 $y=ax^2-2ax+c$，得 $c=-8a$","$\\therefore y=ax^2-2ax-8a=a(x-1)^2-9a$，顶点是 $(1,-9a)$","抛物线与 $x$ 轴交于 $(-2,0)$ 和 $(4,0)$，$\\because a>0$，$\\therefore$ 当 $-1\\le x\\le2$ 时图象在 $x$ 轴下方，与边 $AB$ 没有交点","当 $x=-1$ 时，$y=a+2a-8a=-5a$；当 $x=2$ 时，$y=4a-4a-8a=-8a$","顶点在 $CD$ 上：$-9a=-3$，$a=\\dfrac{1}{3}$（图中红色抛物线）","经过点 $C$：$-8a=-3$，$a=\\dfrac{3}{8}$（图中蓝色抛物线）","经过点 $D$：$-5a=-3$，$a=\\dfrac{3}{5}$（图中绿色抛物线）"],"why":"$a$ 越大，这一段图象越低。交点个数只会在碰到 $CD$、经过 $C$、经过 $D$ 时改变。"},
    {"title":"第（3）问：分段数交点","work":["$0<a<\\dfrac{1}{3}$：顶点在 $CD$ 上方，与 $AD$、$BC$ 各有 $1$ 个交点，共 $2$ 个，符合","$a=\\dfrac{1}{3}$：与 $AD$、$BC$ 各 $1$ 个，与 $CD$ 有 $1$ 个，共 $3$ 个，不符合","$\\dfrac{1}{3}<a<\\dfrac{3}{8}$：与 $AD$、$BC$ 各 $1$ 个，与 $CD$ 有 $2$ 个，共 $4$ 个，不符合","$a=\\dfrac{3}{8}$：与 $AD$ 有 $1$ 个，与 $CD$ 交于 $(0,-3)$ 和 $C(2,-3)$，共 $3$ 个，不符合","$\\dfrac{3}{8}<a<\\dfrac{3}{5}$：与 $AD$ 有 $1$ 个，与 $CD$ 有 $1$ 个，与 $BC$ 没有交点，共 $2$ 个，符合","$a=\\dfrac{3}{5}$：只经过点 $D$，有 $1$ 个，不符合","$a>\\dfrac{3}{5}$：没有交点，不符合","$\\therefore0<a<\\dfrac{1}{3}$ 或 $\\dfrac{3}{8}<a<\\dfrac{3}{5}$"],"why":"三个特殊值把范围分成几段，每一段和每个特殊值都要单独数，才不会漏。"}
  ],
  crux: 4,
  end: [5,"$\\therefore0<a<\\dfrac{1}{3}$ 或 $\\dfrac{3}{8}<a<\\dfrac{3}{5}$"],
  check: "第（2）问：$P(-6,3)$，$Q(-4,6)$。从 $C(2,-3)$ 到 $P$ 是向左 $8$、向上 $6$；从 $F(4,0)$ 到 $Q$ 也是向左 $8$、向上 $6$，移动相同。",
  pitfalls: ["第（2）问没有舍去 $t=2$。这时 $Q$ 就是 $F$，线段没有移动。","第（3）问只写出 $0<a<\\dfrac{1}{3}$，漏了抛物线从 $CD$ 穿出去的那一段 $\\dfrac{3}{8}<a<\\dfrac{3}{5}$。"],
  summary: "平移线段的题，设一个端点，用相同的移动写出另一个端点；数交点的题，先找碰边、过顶点的特殊位置，再分段数。",
  figures: [
    {"svg":"<svg viewBox=\"0 0 420 375\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"19.0\" y1=\"250.0\" x2=\"400.0\" y2=\"250.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><polygon points=\"406.0,250.0 397.0,253.5 397.0,246.5\" fill=\"#1f2937\"/><line x1=\"238.0\" y1=\"367.0\" x2=\"238.0\" y2=\"22.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><polygon points=\"238.0,16.0 241.5,25.0 234.5,25.0\" fill=\"#1f2937\"/><text x=\"404.0\" y=\"270.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">x</text><text x=\"226.0\" y=\"27.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">y</text><text x=\"247.0\" y=\"268.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">O</text><polygon points=\"208.0,250.0 298.0,250.0 298.0,340.0 208.0,340.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><polyline points=\"107.5,29.2 112.5,48.9 117.5,67.9 122.4,86.3 127.4,104.1 132.4,121.3 137.4,137.9 142.3,153.8 147.3,169.1 152.3,183.8 157.2,197.9 162.2,211.4 167.2,224.2 172.2,236.5 177.2,248.1 182.1,259.1 187.1,269.4 192.1,279.2 197.1,288.3 202.0,296.8 207.0,304.7 212.0,312.0 216.9,318.7 221.9,324.7 226.9,330.1 231.9,334.9 236.8,339.1 241.8,342.7 246.8,345.6 251.8,348.0 256.8,349.7 261.7,350.8 266.7,351.2 271.7,351.1 276.6,350.3 281.6,348.9 286.6,346.9 291.6,344.3 296.5,341.1 301.5,337.2 306.5,332.7 311.5,327.6 316.4,321.9 321.4,315.6 326.4,308.6 331.4,301.0 336.4,292.9 341.3,284.0 346.3,274.6 351.3,264.6 356.2,253.9 361.2,242.6 366.2,230.7 371.2,218.2 376.1,205.0 381.1,191.3 386.1,176.9 391.1,161.9 396.0,146.3 401.0,130.1 406.0,113.2\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"28.0\" y1=\"137.5\" x2=\"58.0\" y2=\"160.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"298.0\" y1=\"340.0\" x2=\"334.0\" y2=\"367.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"298.0\" y1=\"340.0\" x2=\"358.0\" y2=\"250.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"58.0\" y1=\"160.0\" x2=\"118.0\" y2=\"70.0\" stroke=\"#e11d48\" stroke-width=\"2.4\"/><line x1=\"298.0\" y1=\"340.0\" x2=\"58.0\" y2=\"160.0\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><line x1=\"358.0\" y1=\"250.0\" x2=\"118.0\" y2=\"70.0\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><circle cx=\"298.0\" cy=\"340.0\" r=\"3\" fill=\"#1f2937\" stroke=\"#1f2937\" stroke-width=\"1\"/><circle cx=\"358.0\" cy=\"250.0\" r=\"3\" fill=\"#1f2937\" stroke=\"#1f2937\" stroke-width=\"1\"/><circle cx=\"178.0\" cy=\"250.0\" r=\"3\" fill=\"#1f2937\" stroke=\"#1f2937\" stroke-width=\"1\"/><circle cx=\"58.0\" cy=\"160.0\" r=\"3\" fill=\"#e11d48\" stroke=\"#e11d48\" stroke-width=\"1\"/><circle cx=\"118.0\" cy=\"70.0\" r=\"3\" fill=\"#e11d48\" stroke=\"#e11d48\" stroke-width=\"1\"/><text x=\"212.0\" y=\"244.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"300.0\" y=\"243.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><text x=\"302.0\" y=\"361.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><text x=\"199.0\" y=\"356.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">D</text><text x=\"169.0\" y=\"268.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">E</text><text x=\"368.0\" y=\"268.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">F</text><text x=\"53.0\" y=\"180.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\" text-anchor=\"middle\">P</text><text x=\"132.0\" y=\"75.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\" text-anchor=\"middle\">Q</text></svg>","caption":"第（2）问：线段 $CF$ 平移到 $PQ$，点 $P$ 在直线 $CE$ 上，点 $Q$ 在抛物线上。","legend":[{"color":"#e11d48","style":"solid","label":"平移后的线段 $PQ$"},{"color":"#2563eb","style":"dash","label":"平移的路线 $FQ$ 和 $CP$（$CP$ 在直线 $CE$ 上），平行且相等"}]},
    {"svg":"<svg viewBox=\"0 0 420 400\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"94.0,56.0 262.0,56.0 262.0,224.0 94.0,224.0\" fill=\"#94a3b8\" fill-opacity=\"0.14\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"10.0\" y1=\"56.0\" x2=\"404.8\" y2=\"56.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><polygon points=\"410.8,56.0 401.8,59.5 401.8,52.5\" fill=\"#1f2937\"/><line x1=\"150.0\" y1=\"380.8\" x2=\"150.0\" y2=\"14.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><polygon points=\"150.0,8.0 153.5,17.0 146.5,17.0\" fill=\"#1f2937\"/><text x=\"408.8\" y=\"76.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">x</text><text x=\"138.0\" y=\"19.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">y</text><text x=\"159.0\" y=\"73.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">O</text><polyline points=\"38.0,56.0 43.6,67.0 49.2,77.7 54.8,87.9 60.4,97.8 66.0,107.3 71.6,116.5 77.2,125.3 82.8,133.7 88.4,141.7 94.0,149.3 99.6,156.6 105.2,163.5 110.8,170.1 116.4,176.2 122.0,182.0 127.6,187.4 133.2,192.5 138.8,197.1 144.4,201.4 150.0,205.3 155.6,208.9 161.2,212.1 166.8,214.9 172.4,217.3 178.0,219.3 183.6,221.0 189.2,222.3 194.8,223.3 200.4,223.8 206.0,224.0 211.6,223.8 217.2,223.3 222.8,222.3 228.4,221.0 234.0,219.3 239.6,217.3 245.2,214.9 250.8,212.1 256.4,208.9 262.0,205.3 267.6,201.4 273.2,197.1 278.8,192.5 284.4,187.4 290.0,182.0 295.6,176.2 301.2,170.1 306.8,163.5 312.4,156.6 318.0,149.3 323.6,141.7 329.2,133.7 334.8,125.3 340.4,116.5 346.0,107.3 351.6,97.8 357.2,87.9 362.8,77.7 368.4,67.0 374.0,56.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><polyline points=\"38.0,56.0 43.6,68.4 49.2,80.4 54.8,91.9 60.4,103.0 66.0,113.8 71.6,124.0 77.2,133.9 82.8,143.4 88.4,152.4 94.0,161.0 99.6,169.2 105.2,177.0 110.8,184.3 116.4,191.2 122.0,197.8 127.6,203.8 133.2,209.5 138.8,214.8 144.4,219.6 150.0,224.0 155.6,228.0 161.2,231.6 166.8,234.7 172.4,237.4 178.0,239.8 183.6,241.6 189.2,243.1 194.8,244.2 200.4,244.8 206.0,245.0 211.6,244.8 217.2,244.2 222.8,243.1 228.4,241.6 234.0,239.8 239.6,237.4 245.2,234.7 250.8,231.6 256.4,228.0 262.0,224.0 267.6,219.6 273.2,214.8 278.8,209.5 284.4,203.8 290.0,197.8 295.6,191.2 301.2,184.3 306.8,177.0 312.4,169.2 318.0,161.0 323.6,152.4 329.2,143.4 334.8,133.9 340.4,124.0 346.0,113.8 351.6,103.0 357.2,91.9 362.8,80.4 368.4,68.4 374.0,56.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><polyline points=\"38.0,56.0 43.6,75.8 49.2,95.0 54.8,113.5 60.4,131.3 66.0,148.4 71.6,164.9 77.2,180.7 82.8,195.8 88.4,210.2 94.0,224.0 99.6,237.1 105.2,249.5 110.8,261.3 116.4,272.4 122.0,282.8 127.6,292.5 133.2,301.6 138.8,310.0 144.4,317.7 150.0,324.8 155.6,331.2 161.2,336.9 166.8,341.9 172.4,346.3 178.0,350.0 183.6,353.0 189.2,355.4 194.8,357.1 200.4,358.1 206.0,358.4 211.6,358.1 217.2,357.1 222.8,355.4 228.4,353.0 234.0,350.0 239.6,346.3 245.2,341.9 250.8,336.9 256.4,331.2 262.0,324.8 267.6,317.7 273.2,310.0 278.8,301.6 284.4,292.5 290.0,282.8 295.6,272.4 301.2,261.3 306.8,249.5 312.4,237.1 318.0,224.0 323.6,210.2 329.2,195.8 334.8,180.7 340.4,164.9 346.0,148.4 351.6,131.3 357.2,113.5 362.8,95.0 368.4,75.8 374.0,56.0\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.8\"/><circle cx=\"206.0\" cy=\"224.0\" r=\"4\" fill=\"#e11d48\" stroke=\"#e11d48\" stroke-width=\"1\"/><circle cx=\"262.0\" cy=\"224.0\" r=\"4\" fill=\"#2563eb\" stroke=\"#2563eb\" stroke-width=\"1\"/><circle cx=\"94.0\" cy=\"224.0\" r=\"4\" fill=\"#16a34a\" stroke=\"#16a34a\" stroke-width=\"1\"/><text x=\"97.0\" y=\"49.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"264.0\" y=\"49.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><text x=\"274.0\" y=\"239.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><text x=\"82.0\" y=\"237.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">D</text><text x=\"31.0\" y=\"49.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">E</text><text x=\"381.0\" y=\"49.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">F</text></svg>","caption":"第（3）问：三条抛物线都经过 $E(-2,0)$ 和 $F(4,0)$，$a$ 越大，中间这一段越低。","legend":[{"color":"#e11d48","style":"solid","label":"$a=\\dfrac{1}{3}$，顶点刚好在 $CD$ 上"},{"color":"#2563eb","style":"solid","label":"$a=\\dfrac{3}{8}$，刚好经过点 $C$"},{"color":"#16a34a","style":"solid","label":"$a=\\dfrac{3}{5}$，刚好经过点 $D$"}]}
  ]
},
"25": {
  answer: "（1）$AC\\perp BF$ 得证；（2）$\\dfrac{CD}{AC}=\\dfrac{5}{8}$；（3）$AD=2\\sqrt{85}$",
  knowledge: [{"name":"相似三角形的判定","content":"两边成比例且夹角相等的两个三角形相似。题目给出两组线段的乘积相等时，先把它改写成比例式。"},{"name":"轴对称的性质","content":"对称轴垂直平分对称点的连线；对称轴上的点到两个对称点的距离相等。"},{"name":"正切","content":"两个锐角相等，它们的正切值也相等。用它可以把一个直角三角形的边的比，用到另一个直角三角形里。"}],
  keys: [
    {"q":"AD · BD = DE · DF","m":"改写成 $\\dfrac{AD}{DF}=\\dfrac{DE}{BD}$，就是两个直角三角形的边成比例。","at":[[1,"$\\because AD\\cdot BD=DE\\cdot DF$"]]},
    {"q":"以 BC 为底的等腰三角形","m":"底是 $BC$，所以两腰 $CD=BD$。","at":[[2,"$\\because CD=BD$"]]},
    {"q":"ED / AD = 3 / 4","m":"这是 $\\angle A$ 的正切值，也等于 $BC$ 与 $AC$ 的比。","at":[[3,"$\\tan A=\\dfrac{ED}{AD}=\\dfrac{3}{4}$"]]},
    {"q":"AC = 12，BC = 4","m":"$\\angle BAC$ 的正切值是 $\\dfrac{1}{3}$。","at":[[5,"$\\tan\\angle BAC=\\dfrac{BC}{AC}=\\dfrac{4}{12}=\\dfrac{1}{3}$"],[7,"$AE=\\sqrt{AC^2+CE^2}=\\sqrt{12^2+14^2}=\\sqrt{340}=2\\sqrt{85}$"]]},
    {"q":"点 D 关于直线 AB 的对称点 E","m":"$AE=AD$，$BE=BD$，并且 $AB\\perp DE$。","at":[[4,"$\\therefore AE=AD$，$BE=BD$"]]},
    {"q":"CD = 2√13","m":"在直角三角形 $CDH$ 中用勾股定理列方程。","at":[[7,"$(3k)^2+(4k-4)^2=(2\\sqrt{13})^2$"]]}
  ],
  idea: "第（1）问把乘积式改成比例式，用相似得到等角。第（2）问用等角证明 $D$ 是 $AB$ 的中点。第（3）问利用对称，把求 $AD$ 变成求 $AE$；作 $DH$ 垂直于直线 $BC$，用一个未知数表示各条线段，再列方程。",
  steps: [
    {"title":"第（1）问：证明 $AC\\perp BF$","work":["$\\because AD\\cdot BD=DE\\cdot DF$","$\\therefore\\dfrac{AD}{DF}=\\dfrac{DE}{BD}$","$\\because ED\\perp AB$，$\\therefore\\angle ADE=\\angle FDB=90^\\circ$","$\\therefore\\triangle ADE\\sim\\triangle FDB$（两边成比例且夹角相等的两个三角形相似）","$\\therefore\\angle A=\\angle F$（相似三角形的对应角相等）","$\\because\\angle F+\\angle B=90^\\circ$（$\\mathrm{Rt}\\triangle FDB$ 的两个锐角互余）","$\\therefore\\angle A+\\angle B=90^\\circ$","$\\therefore\\angle ACB=90^\\circ$（三角形内角和是 $180^\\circ$）","$\\therefore AC\\perp BF$"],"why":"乘积式不能直接用，改写成比例式后，就能看出要用哪两个三角形。"},
    {"title":"第（2）问：证明 $AB=2CD$","work":["$\\because CD=BD$","$\\therefore\\angle DCB=\\angle B$（等边对等角）","由第（1）问，$\\angle ACB=90^\\circ$","$\\therefore\\angle A+\\angle B=90^\\circ$，$\\angle ACD+\\angle DCB=90^\\circ$","$\\therefore\\angle A=\\angle ACD$（等角的余角相等）","$\\therefore AD=CD$（等角对等边）","$\\therefore AB=AD+BD=2CD$"],"why":"要求 $CD$ 与 $AC$ 的比，先找出 $CD$ 和 $\\triangle ABC$ 的边有什么关系。"},
    {"title":"第（2）问：求 $\\dfrac{CD}{AC}$","work":["在 $\\mathrm{Rt}\\triangle ADE$ 中，$\\tan A=\\dfrac{ED}{AD}=\\dfrac{3}{4}$","在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\tan A=\\dfrac{BC}{AC}$，$\\therefore\\dfrac{BC}{AC}=\\dfrac{3}{4}$","设 $BC=3n$，$AC=4n$（$n>0$）","$\\therefore AB=\\sqrt{(3n)^2+(4n)^2}=5n$（勾股定理）","$\\therefore CD=\\dfrac{1}{2}AB=\\dfrac{5}{2}n$","$\\therefore\\dfrac{CD}{AC}=\\dfrac{5}{2}n\\div4n=\\dfrac{5}{8}$"],"why":"$\\angle A$ 同时在 $\\triangle ADE$ 和 $\\triangle ABC$ 里，用它的正切就能把 $3:4$ 换到 $\\triangle ABC$ 中。"},
    {"title":"第（3）问：利用对称得到相等的线段","work":["连接 $AE$、$BD$、$DE$，直线 $AB$ 与 $DE$ 交于点 $G$（图中红色虚线是新连接的线段）","$\\because D$、$E$ 关于直线 $AB$ 对称","$\\therefore AE=AD$，$BE=BD$，$\\angle EGB=90^\\circ$（轴对称的性质）"],"why":"$AD$ 不好直接求，但 $AE$ 在直角三角形 $ACE$ 里，只要求出 $CE$ 就行。"},
    {"title":"第（3）问：求 $\\angle E$ 的正切值","work":["$\\because\\angle EGB=90^\\circ$，$\\therefore\\angle BED+\\angle EBG=90^\\circ$（直角三角形的两个锐角互余）","$\\because\\angle ACB=90^\\circ$，$\\therefore\\angle BAC+\\angle ABC=90^\\circ$（直角三角形的两个锐角互余）","$\\because\\angle EBG=\\angle ABC$（对顶角相等）","$\\therefore\\angle BED=\\angle BAC$（等角的余角相等）","在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\tan\\angle BAC=\\dfrac{BC}{AC}=\\dfrac{4}{12}=\\dfrac{1}{3}$","$\\therefore\\tan\\angle BED=\\dfrac{1}{3}$"],"why":"$AC$、$BC$ 已知，把 $\\angle BED$ 换成 $\\angle BAC$，就知道了它的正切值。"},
    {"title":"第（3）问：作 $DH$，用 $k$ 表示各条线段","work":["作 $DH\\perp$ 直线 $BC$ 于 $H$（图中绿色虚线）","在 $\\mathrm{Rt}\\triangle EDH$ 中，$\\dfrac{DH}{EH}=\\tan\\angle BED=\\dfrac{1}{3}$","设 $DH=3k$，则 $EH=9k$（$k>0$）","设 $BE=BD=y$，则 $BH=EH-BE=9k-y$","在 $\\mathrm{Rt}\\triangle BDH$ 中，$(3k)^2+(9k-y)^2=y^2$（勾股定理）","去括号，得 $9k^2+81k^2-18ky+y^2=y^2$","两边同减 $y^2$，再合并同类项，得 $90k^2-18ky=0$","移项，得 $18ky=90k^2$","两边同除以 $18k$，得 $y=5k$","$\\therefore BE=5k$，$BH=9k-5k=4k$"],"why":"要用上 $\\angle BED$ 的正切和 $CD$ 的长，需要直角三角形，所以过 $D$ 作直线 $BC$ 的垂线。"},
    {"title":"第（3）问：列方程求 $AD$","work":["$\\because D$ 在直线 $AC$ 下方，$\\therefore CH=BH-BC=4k-4$","在 $\\mathrm{Rt}\\triangle CDH$ 中，$(3k)^2+(4k-4)^2=(2\\sqrt{13})^2$（勾股定理）","去括号，得 $9k^2+16k^2-32k+16=52$","移项，得 $9k^2+16k^2-32k+16-52=0$","合并同类项，得 $25k^2-32k-36=0$","因式分解，得 $(k-2)(25k+18)=0$，$\\therefore k_1=2$，$k_2=-\\dfrac{18}{25}$（$k>0$，舍去）","$\\therefore BE=5\\times2=10$，$CE=BC+BE=4+10=14$","在 $\\mathrm{Rt}\\triangle ACE$ 中，$AE=\\sqrt{AC^2+CE^2}=\\sqrt{12^2+14^2}=\\sqrt{340}=2\\sqrt{85}$（勾股定理）","$\\therefore AD=AE=2\\sqrt{85}$"],"why":"$CD=2\\sqrt{13}$ 还没有用，用它列方程求出 $k$，$CE$ 就知道了。"}
  ],
  crux: 6,
  end: [7,"$\\therefore AD=AE=2\\sqrt{85}$"],
  check: "第（3）问直接在 $D$ 处算一遍：$k=2$ 时，$DH=6$，$CH=4$，$D$ 到直线 $AC$ 的距离是 $4$，$D$ 到 $A$ 的水平距离是 $12+6=18$，$AD=\\sqrt{18^2+4^2}=\\sqrt{340}=2\\sqrt{85}$，和求得的 $AE$ 相等。",
  pitfalls: ["第（1）问把比例写成 $\\dfrac{AD}{BD}=\\dfrac{DE}{DF}$。这个式子和 $AD\\cdot BD=DE\\cdot DF$ 不是一回事，会找错三角形。","第（2）问把等腰三角形的两腰看错。底是 $BC$，相等的是 $CD$ 和 $BD$，不是 $BC$ 和 $BD$。"],
  summary: "乘积式先变成比例式再找相似；有对称点就换成相等的线段，再作垂线，用勾股定理列方程。",
  figures: [
    {"svg":"<svg viewBox=\"0 0 400 410\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"46.0,308.0 262.0,236.0 262.0,308.0\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"262.0,56.0 370.0,380.0 262.0,380.0\" fill=\"#2563eb\" fill-opacity=\"0.1\" stroke=\"none\"/><line x1=\"46.0\" y1=\"308.0\" x2=\"262.0\" y2=\"236.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"46.0\" y1=\"308.0\" x2=\"262.0\" y2=\"308.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"262.0\" y1=\"236.0\" x2=\"262.0\" y2=\"308.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"262.0\" y1=\"308.0\" x2=\"370.0\" y2=\"380.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"46.0\" y1=\"308.0\" x2=\"370.0\" y2=\"380.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"262.0\" y1=\"236.0\" x2=\"262.0\" y2=\"56.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"262.0\" y1=\"236.0\" x2=\"337.6\" y2=\"210.8\" stroke=\"#1f2937\" stroke-width=\"1.2\" stroke-dasharray=\"6 4\"/><line x1=\"46.0\" y1=\"308.0\" x2=\"262.0\" y2=\"56.0\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"262.0\" y1=\"236.0\" x2=\"370.0\" y2=\"380.0\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"370.0\" y1=\"380.0\" x2=\"262.0\" y2=\"56.0\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"262.0\" y1=\"308.0\" x2=\"262.0\" y2=\"380.0\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"370.0\" y1=\"380.0\" x2=\"262.0\" y2=\"380.0\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M253.0 308.0 L253.0 299.0 L262.0 299.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><path d=\"M313.2 209.5 L304.6 212.3 L307.5 220.8\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\"/><path d=\"M262.0 371.0 L271.0 371.0 L271.0 380.0\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.3\"/><path d=\"M86.0 308.0 A40 40 0 0 0 83.9 295.4\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><path d=\"M262.0 96.0 A40 40 0 0 0 274.6 93.9\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><text x=\"34.0\" y=\"313.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"251.0\" y=\"234.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><text x=\"253.0\" y=\"326.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><text x=\"262.0\" y=\"49.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">E</text><text x=\"382.0\" y=\"391.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">D</text><text x=\"250.0\" y=\"391.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">H</text><text x=\"336.0\" y=\"234.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">G</text></svg>","caption":"第（3）问：$G$ 在 $AB$ 的延长线上，$H$ 在 $BC$ 的延长线上，$BE=BD$，$AE=AD$。","legend":[{"color":"#e11d48","style":"dash","label":"新连接的 $AE$、$BD$、$DE$"},{"color":"#16a34a","style":"dash","label":"直线 $BC$ 的延长部分 $CH$ 和垂线 $DH$"},{"color":"#2563eb","style":"mark","label":"相等的角 $\\angle BED=\\angle BAC$"},{"color":"#2563eb","style":"fill","label":"$\\triangle ABC$ 和 $\\triangle EDH$，都用到正切值 $\\dfrac{1}{3}$"}]}
  ]
}
} };
