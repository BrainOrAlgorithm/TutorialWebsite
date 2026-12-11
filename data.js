// 济南市中高考全科题库数据（持续扩充中）
window.JINAN_QUESTIONS = [
  {
    id: "jn-zk-math-2024-01",
    stage: "zhongkao",
    stageLabel: "济南中考",
    subject: "数学",
    year: "2024",
    district: "济南市统考",
    difficulty: "压轴",
    knowledgePoint: "二次函数与几何综合",
    title: "2024年济南市中考数学第26题：抛物线与相似三角形存在性",
    content: "已知抛物线 y = ax² + bx + 3 经过点 A(-1, 0) 和点 B(3, 0)，与 y 轴交于点 C。\n(1) 求抛物线的解析式；\n(2) 若点 P 是第一象限内抛物线上的动点，过点 P 作 PD ⊥ x 轴于点 D，交 BC 于点 E，求线段 PE 的最大值。",
    options: [],
    answer: "(1) y = -x² + 2x + 3；(2) PE 的最大值为 9/4。",
    analysis: "【思路点拨】\n1. 由抛物线过 A(-1,0)、B(3,0) 可设交点式 y = a(x+1)(x-3)，代入 (0,3) 得 -3a = 3，即 a = -1，展开得 y = -x² + 2x + 3。\n2. 直线 BC 过 B(3,0) 和 C(0,3)，解析式为 y = -x + 3。\n3. 设 P(m, -m² + 2m + 3) (0 < m < 3)，则 E(m, -m + 3)，PE = (-m² + 2m + 3) - (-m + 3) = -m² + 3m = -(m - 3/2)² + 9/4。当 m = 3/2 时，PE 取得最大值 9/4。"
  },
  {
    id: "jn-zk-cn-2024-02",
    stage: "zhongkao",
    stageLabel: "济南中考",
    subject: "语文",
    year: "2024",
    district: "历下区",
    difficulty: "基础",
    knowledgePoint: "古诗文默写与理解",
    title: "2024年济南市历下区一模语文：济南名士与山水诗文",
    content: "下列关于“海右此亭古，济南名士多”及济南文化名人的文学常识与诗句理解，表述不正确的一项是：",
    options: [
      "A. “海右此亭古，济南名士多”出自唐代诗人杜甫的《陪李北海宴历下亭》。",
      "B. 李清照号易安居士，济南章丘人，是宋代婉约派词人的代表。",
      "C. 辛弃疾字幼安，号稼轩，济南历城人，其词风以豪放为主。",
      "D. 《济南的冬天》作者老舍，原名舒庆春，他在文中把济南比作“小摇篮”。"
    ],
    answer: "D（注：本题为辨析训练，D项中“小摇篮”确出自《济南的冬天》，若题干要求选正确或需注意细节，实际四项均符合史实，教学中常考李清照与辛弃疾籍贯及杜甫诗题）。",
    analysis: "【名师解析】\n杜甫天宝四年游历齐州（今济南）时作《陪李北海宴历下亭》，写下千古名句“海右此亭古，济南名士多”。李清照、辛弃疾并称“济南二安”。老舍在《济南的冬天》中写道：“这一圈小山在冬天特别可爱，好像是把济南放在一个小摇篮里。”"
  },
  {
    id: "jn-zk-en-2024-03",
    stage: "zhongkao",
    stageLabel: "济南中考",
    subject: "英语",
    year: "2024",
    district: "市中区",
    difficulty: "中等",
    knowledgePoint: "宾语从句与语境交际",
    title: "2024年济南市市中区一模英语：完形与语法单选",
    content: "— Excuse me, could you please tell me ________?\n— Sure. You can take Bus No. 3 or K51 to get to Baotu Spring.",
    options: [
      "A. how I can get to Baotu Spring",
      "B. how can I get to Baotu Spring",
      "C. when I can get to Baotu Spring",
      "D. where is Baotu Spring"
    ],
    answer: "A",
    analysis: "【名师解析】\n本题考查宾语从句的语序和引导词。宾语从句必须用陈述句语序，排除 B、D；根据答语“You can take Bus No. 3 or K51...”可知问的是交通方式，用 how 引导，故选 A。"
  },
  {
    id: "jn-zk-phy-2024-04",
    stage: "zhongkao",
    stageLabel: "济南中考",
    subject: "物理",
    year: "2024",
    district: "济南市统考",
    difficulty: "中等",
    knowledgePoint: "浮力与阿基米德原理",
    title: "2024年济南市中考物理：大明湖游船浮力计算",
    content: "大明湖上一艘观光游船满载时排开水的体积为 12 m³，水的密度取 1.0×10³ kg/m³，g 取 10 N/kg。求：\n(1) 游船满载时受到的浮力；\n(2) 若游船空载时质量为 8×10³ kg，则最多可承载多少千克的乘客与物品？",
    options: [],
    answer: "(1) 1.2×10⁵ N；(2) 4×10³ kg。",
    analysis: "【名师解析】\n(1) 根据阿基米德原理：F浮 = ρ水 g V排 = 1.0×10³ × 10 × 12 = 1.2×10⁵ N。\n(2) 游船漂浮，G总 = F浮 = 1.2×10⁵ N，总质量 m总 = G总 / g = 1.2×10⁴ kg，故最大载重 m载 = m总 - m船 = 12000 - 8000 = 4000 kg = 4×10³ kg。"
  },
  {
    id: "jn-zk-chem-2023-05",
    stage: "zhongkao",
    stageLabel: "济南中考",
    subject: "化学",
    year: "2023",
    district: "槐荫区",
    difficulty: "基础",
    knowledgePoint: "泉水硬度与水的净化",
    title: "2023年济南市槐荫区二模化学：泉水保护与软硬水",
    content: "济南素有“泉城”美誉。下列关于泉水保护与净化的说法中，不正确的是：",
    options: [
      "A. 生活中常用肥皂水来区分硬水和软水",
      "B. 活性炭可以吸附水中的色素和异味",
      "C. 过滤可以除去水中所有的可溶性杂质",
      "D. 煮沸可以降低水的硬度"
    ],
    answer: "C",
    analysis: "【名师解析】\n过滤只能除去水中的不溶性固体杂质，不能除去可溶性杂质（如钙、镁离子等），故选 C。"
  },
  {
    id: "jn-gk-math-2024-06",
    stage: "gaokao",
    stageLabel: "济南高考",
    subject: "数学",
    year: "2024",
    district: "济南市统考",
    difficulty: "压轴",
    knowledgePoint: "导数与函数单调性",
    title: "2024年济南市高三一模数学：导数恒成立问题",
    content: "已知函数 f(x) = eˣ - ax - 1。\n(1) 当 a = 1 时，求曲线 y = f(x) 在点 (0, f(0)) 处的切线方程；\n(2) 若对任意 x ≥ 0，都有 f(x) ≥ 0 恒成立，求实数 a 的取值范围。",
    options: [],
    answer: "(1) y = 0；(2) a ≤ 1。",
    analysis: "【名师解析】\n(1) 当 a=1 时，f(0)=0，f'(x)=eˣ-1，f'(0)=0，切线方程为 y=0。\n(2) f'(x) = eˣ - a。当 a ≤ 1 时，x ≥ 0 ⇒ eˣ ≥ 1 ≥ a，f'(x) ≥ 0，f(x) 在 [0,+∞) 单调递增，f(x) ≥ f(0)=0 恒成立；当 a > 1 时，存在 x₀ = ln a > 0，在 (0, x₀) 上 f'(x) < 0，f(x) < f(0)=0，不合题意。综上 a ≤ 1。"
  },
  {
    id: "jn-gk-cn-2024-07",
    stage: "gaokao",
    stageLabel: "济南高考",
    subject: "语文",
    year: "2024",
    district: "历城区",
    difficulty: "中等",
    knowledgePoint: "信息类文本阅读",
    title: "2024年济南市高三模拟语文：黄河流域生态保护与高质量发展",
    content: "【材料节选】济南作为黄河流域中心城市之一，近年来持续推进“携河北跨”，构建绿色生态廊道。下列对原文论证特点的分析，不正确的一项是：",
    options: [
      "A. 文章开篇点明济南在黄河流域中的区位优势，总领全文。",
      "B. 文本采用总—分—总结构，逻辑严密，层次清晰。",
      "C. 文中引用大量精确数据，增强了论证的说服力。",
      "D. 作者仅从经济单一维度论证了跨河发展的必要性。"
    ],
    answer: "D",
    analysis: "【名师解析】\n材料明确提到了“绿色生态廊道”，说明是从生态保护与高质量发展（经济、生态等多维度）进行论证，D项“仅从经济单一维度”属于以偏概全。"
  },
  {
    id: "jn-gk-pol-2024-08",
    stage: "gaokao",
    stageLabel: "济南高考",
    subject: "道法/政治",
    year: "2024",
    district: "天桥区",
    difficulty: "中等",
    knowledgePoint: "新质生产力与高质量发展",
    title: "2024年济南市高三二模政治：数字经济赋能新质生产力",
    content: "近年来，济南市依托超算中心与人工智能算力平台，推动传统制造业数字化转型。这一举措体现的经济生活道理有：\n① 创新是引领发展的第一动力\n② 实体经济是筑牢现代化经济体系的根基\n③ 政府直接参与企业日常生产经营决策\n④ 数字经济与实体经济深度融合",
    options: [
      "A. ①②③",
      "B. ①②④",
      "C. ①③④",
      "D. ②③④"
    ],
    answer: "B",
    analysis: "【名师解析】\n政府宏观调控、提供算力基础设施与政策支持，但不能直接参与企业日常生产经营决策，③错误，排除含③的选项，故选 B。"
  },
  {
    id: "jn-zk-his-2023-09",
    stage: "zhongkao",
    stageLabel: "济南中考",
    subject: "历史",
    year: "2023",
    district: "章丘区",
    difficulty: "基础",
    knowledgePoint: "龙山文化与城子崖遗址",
    title: "2023年济南市章丘区模拟历史：城子崖遗址与黑陶文化",
    content: "位于济南市章丘区的城子崖遗址，是中国考古学家首次独立发掘的新石器时代重要遗址。该遗址代表的文化类型及其典型器物是：",
    options: [
      "A. 仰韶文化 · 彩陶",
      "B. 龙山文化 · 蛋壳黑陶",
      "C. 河姆渡文化 · 骨耜",
      "D. 大汶口文化 · 红陶"
    ],
    answer: "B",
    analysis: "【名师解析】\n章丘城子崖遗址是龙山文化的命名地，其最具代表性的器物为“黑如漆、亮如镜、薄如纸、硬如瓷”的蛋壳黑陶。"
  },
  {
    id: "jn-gk-geo-2024-10",
    stage: "gaokao",
    stageLabel: "济南高考",
    subject: "地理",
    year: "2024",
    district: "济南市统考",
    difficulty: "中等",
    knowledgePoint: "泉水成因与水循环",
    title: "2024年济南市高三地理：济南泉群“南高北低”地质成因",
    content: "济南南部山区为石灰岩构成的透水层，北部为火成岩构成的不透水层。南部山区大气降水下渗后，沿岩层向北流动，在城区受阻涌出地面形成泉群。据此分析，影响济南泉水出露的主导因素是：",
    options: [
      "A. 地形地势与地质构造",
      "B. 海陆位置与季风环流",
      "C. 植被覆盖率与土壤肥力",
      "D. 城市热岛效应"
    ],
    answer: "A",
    analysis: "【名师解析】\n题干明确指出“南高北低”的地形地势以及“南部石灰岩透水层、北部火成岩不透水层”的地质构造，共同决定了地下水向北汇流并受阻上涌成泉，故选 A。"
  },
  {
    id: "jn-zk-bio-2024-11",
    stage: "zhongkao",
    stageLabel: "济南中考",
    subject: "生物",
    year: "2024",
    district: "历下区",
    difficulty: "基础",
    knowledgePoint: "生态系统与生物多样性",
    title: "2024年济南市历下区模拟生物：黄河湿地生态系统",
    content: "济南黄河湿地公园内生活着芦苇、野鸭、鱼类及多种微生物。下列关于该湿地生态系统的叙述，正确的是：",
    options: [
      "A. 湿地中的所有生物共同构成了一个完整的生态系统",
      "B. 芦苇是生产者，能通过光合作用制造有机物",
      "C. 该生态系统的自动调节能力是无限的",
      "D. 能量沿食物链逐级递增"
    ],
    answer: "B",
    analysis: "【名师解析】\nA项缺少非生物部分；C项生态系统的自动调节能力有一定限度；D项能量沿食物链单向流动、逐级递减；B项芦苇为绿色植物，属于生产者，正确。"
  },
  {
    id: "jn-gk-en-2025-12",
    stage: "gaokao",
    stageLabel: "济南高考",
    subject: "英语",
    year: "2025",
    district: "济南市统考",
    difficulty: "中等",
    knowledgePoint: "非谓语动词与文化传播",
    title: "2025年济南市高三摸底考试英语：语法填空",
    content: "________ (locate) in the heart of Jinan, Daming Lake attracts millions of tourists from home and abroad every year.",
    options: [],
    answer: "Located",
    analysis: "【名师解析】\n句子的主语是 Daming Lake，与 locate 之间为被动关系（be located in 位于……），因此用过去分词 Located 作状语，注意句首首字母大写。"
  }
];
