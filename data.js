// 济南市初高中（七年级–高三）全科题库数据
// 后续补录新题时，直接按此对象格式向数组追加即可
window.JINAN_QUESTIONS = [
  // ==================== 七年级 ====================
  {
    id: "jn-7-cn-2024-01",
    stage: "zhongkao",
    stageLabel: "初中 · 济南中考",
    grade: "七年级",
    subject: "语文",
    year: "2024",
    district: "历下区",
    difficulty: "基础",
    knowledgePoint: "现代文阅读与写景手法",
    title: "2024年济南市历下区七年级上册期末语文：《济南的冬天》写景赏析",
    content: "老舍在《济南的冬天》中写道：“请闭上眼想：一个老城，有山有水，全在蓝天下很暖和安适地睡着，只等春风来把他们唤醒，这是不是个理想的境界？”\n请从修辞手法的角度赏析句中加点词“睡着”“唤醒”的表达效果。",
    options: [],
    answer: "运用了拟人的修辞手法，赋予济南的山水以人的情态，生动形象地写出了济南冬天温暖、安适、静谧的特点，表达了作者对济南冬天的喜爱与赞美之情。",
    analysis: "【名师解析】\n赏析句子三步法：①点明修辞（拟人）；②结合语境分析内容（把山水当作熟睡的婴儿/人，突出“暖和安适”）；③点明作者情感（喜爱与赞美）。"
  },
  {
    id: "jn-7-math-2024-02",
    stage: "zhongkao",
    stageLabel: "初中 · 济南中考",
    grade: "七年级",
    subject: "数学",
    year: "2024",
    district: "市中区",
    difficulty: "基础",
    knowledgePoint: "一元一次方程应用",
    title: "2024年济南市市中区七年级期中数学：泉城公交绿色出行问题",
    content: "济南市某中学七年级组织研学活动，若每辆大巴车坐 45 人，则有 15 名同学没有座位；若每辆大巴车坐 50 人，则正好空出 1 辆车。请问该校七年级参加研学的学生共有多少人？",
    options: [
      "A. 585人",
      "B. 600人",
      "C. 615人",
      "D. 650人"
    ],
    answer: "B",
    analysis: "【名师解析】\n设共有大巴车 x 辆，依题意得 45x + 15 = 50(x - 1)，解得 5x = 65，x = 13。故学生总人数为 45×13 + 15 = 600（人），选 B。"
  },
  {
    id: "jn-7-his-2023-03",
    stage: "zhongkao",
    stageLabel: "初中 · 济南中考",
    grade: "七年级",
    subject: "历史",
    year: "2023",
    district: "章丘区",
    difficulty: "基础",
    knowledgePoint: "龙山文化与城子崖遗址",
    title: "2023年济南市章丘区七年级历史：城子崖遗址与黑陶文化",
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

  // ==================== 八年级 ====================
  {
    id: "jn-8-phy-2024-04",
    stage: "zhongkao",
    stageLabel: "初中 · 济南中考",
    grade: "八年级",
    subject: "物理",
    year: "2024",
    district: "济南市统考",
    difficulty: "中等",
    knowledgePoint: "浮力与阿基米德原理",
    title: "2024年济南市八年级下册期末物理：大明湖游船浮力计算",
    content: "大明湖上一艘观光游船满载时排开水的体积为 12 m³，水的密度取 1.0×10³ kg/m³，g 取 10 N/kg。求：\n(1) 游船满载时受到的浮力；\n(2) 若游船空载时质量为 8×10³ kg，则最多可承载多少千克的乘客与物品？",
    options: [],
    answer: "(1) 1.2×10⁵ N；(2) 4×10³ kg。",
    analysis: "【名师解析】\n(1) 根据阿基米德原理：F浮 = ρ水 g V排 = 1.0×10³ × 10 × 12 = 1.2×10⁵ N。\n(2) 游船漂浮，G总 = F浮 = 1.2×10⁵ N，总质量 m总 = G总 / g = 1.2×10⁴ kg，故最大载重 m载 = 12000 - 8000 = 4000 kg = 4×10³ kg。"
  },
  {
    id: "jn-8-bio-2024-05",
    stage: "zhongkao",
    stageLabel: "初中 · 济南中考",
    grade: "八年级",
    subject: "生物",
    year: "2024",
    district: "历下区",
    difficulty: "基础",
    knowledgePoint: "生态系统与生物多样性",
    title: "2024年济南市历下区八年级学考模拟生物：黄河湿地生态系统",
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
    id: "jn-8-en-2024-06",
    stage: "zhongkao",
    stageLabel: "初中 · 济南中考",
    grade: "八年级",
    subject: "英语",
    year: "2024",
    district: "历城区",
    difficulty: "基础",
    knowledgePoint: "现在完成时与延续性动词",
    title: "2024年济南市历城区八年级下学期英语期中单选",
    content: "— How long have you ________ in Jinan?\n— For about ten years. I love the springs here very much.",
    options: [
      "A. arrived",
      "B. come",
      "C. lived",
      "D. left"
    ],
    answer: "C",
    analysis: "【名师解析】\n由问句中的 How long 和答语中的 For about ten years 可知，此处应用延续性动词。arrive、come、leave 均为瞬间动词，live 为延续性动词，故选 C。"
  },

  // ==================== 九年级 ====================
  {
    id: "jn-9-math-2024-07",
    stage: "zhongkao",
    stageLabel: "初中 · 济南中考",
    grade: "九年级",
    subject: "数学",
    year: "2024",
    district: "济南市统考",
    difficulty: "压轴",
    knowledgePoint: "二次函数与几何综合",
    title: "2024年济南市中考数学第26题：抛物线与线段最值综合",
    content: "已知抛物线 y = ax² + bx + 3 经过点 A(-1, 0) 和点 B(3, 0)，与 y 轴交于点 C。\n(1) 求抛物线的解析式；\n(2) 若点 P 是第一象限内抛物线上的动点，过点 P 作 PD ⊥ x 轴于点 D，交 BC 于点 E，求线段 PE 的最大值。",
    options: [],
    answer: "(1) y = -x² + 2x + 3；(2) PE 的最大值为 9/4。",
    analysis: "【思路点拨】\n1. 设交点式 y = a(x+1)(x-3)，代入 C(0,3) 得 a = -1，展开得 y = -x² + 2x + 3。\n2. 直线 BC 解析式为 y = -x + 3。\n3. 设 P(m, -m² + 2m + 3) (0 < m < 3)，则 PE = -m² + 3m = -(m - 3/2)² + 9/4，当 m = 3/2 时最大值为 9/4。"
  },
  {
    id: "jn-9-en-2024-08",
    stage: "zhongkao",
    stageLabel: "初中 · 济南中考",
    grade: "九年级",
    subject: "英语",
    year: "2024",
    district: "市中区",
    difficulty: "中等",
    knowledgePoint: "宾语从句与语境交际",
    title: "2024年济南市市中区九年级一模英语：宾语从句专练",
    content: "— Excuse me, could you please tell me ________?\n— Sure. You can take Bus No. 3 or K51 to get to Baotu Spring.",
    options: [
      "A. how I can get to Baotu Spring",
      "B. how can I get to Baotu Spring",
      "C. when I can get to Baotu Spring",
      "D. where is Baotu Spring"
    ],
    answer: "A",
    analysis: "【名师解析】\n宾语从句需用陈述句语序，排除 B、D；答语说明乘坐公交的交通方式，故用 how 引导，选 A。"
  },
  {
    id: "jn-9-chem-2023-09",
    stage: "zhongkao",
    stageLabel: "初中 · 济南中考",
    grade: "九年级",
    subject: "化学",
    year: "2023",
    district: "槐荫区",
    difficulty: "基础",
    knowledgePoint: "泉水硬度与水的净化",
    title: "2023年济南市槐荫区九年级二模化学：泉水保护与软硬水",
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

  // ==================== 高一 ====================
  {
    id: "jn-10-math-2024-10",
    stage: "gaokao",
    stageLabel: "高中 · 济南高考",
    grade: "高一",
    subject: "数学",
    year: "2024",
    district: "济南市统考",
    difficulty: "基础",
    knowledgePoint: "集合运算与充分必要条件",
    title: "2024年济南市高一上学期期末统考数学：集合的交并补",
    content: "已知集合 A = {x | -1 < x < 3}，B = {x | x² - 2x ≤ 0}，则 A ∩ B 等于：",
    options: [
      "A. (-1, 2]",
      "B. [0, 2]",
      "C. [0, 3)",
      "D. (-1, 0]"
    ],
    answer: "B",
    analysis: "【名师解析】\n解不等式 x² - 2x ≤ 0 得 B = [0, 2]，又 A = (-1, 3)，故 A ∩ B = [0, 2]，选 B。"
  },
  {
    id: "jn-10-phy-2024-11",
    stage: "gaokao",
    stageLabel: "高中 · 济南高考",
    grade: "高一",
    subject: "物理",
    year: "2024",
    district: "历下区",
    difficulty: "中等",
    knowledgePoint: "匀变速直线运动规律",
    title: "2024年济南市高一期中物理：济郑高铁进站制动位移计算",
    content: "一列高铁以 72 km/h 的速度进站，开始做匀减速直线运动，加速度大小为 0.5 m/s²。求列车开始减速后 50 s 内通过的位移大小。",
    options: [],
    answer: "400 m。",
    analysis: "【名师解析】\n初速度 v₀ = 72 km/h = 20 m/s。先求停下来所需时间：t₀ = v₀ / a = 20 / 0.5 = 40 s < 50 s（刹车陷阱！）。故 50 s 内实际只运动了 40 s，位移 x = v₀² / (2a) = 400 / 1 = 400 m。"
  },

  // ==================== 高二 ====================
  {
    id: "jn-11-geo-2024-12",
    stage: "gaokao",
    stageLabel: "高中 · 济南高考",
    grade: "高二",
    subject: "地理",
    year: "2024",
    district: "济南市统考",
    difficulty: "中等",
    knowledgePoint: "泉水成因与水循环",
    title: "2024年济南市高二期末地理：济南泉群“南高北低”地质成因",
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
    id: "jn-11-pol-2024-13",
    stage: "gaokao",
    stageLabel: "高中 · 济南高考",
    grade: "高二",
    subject: "道法/政治",
    year: "2024",
    district: "天桥区",
    difficulty: "中等",
    knowledgePoint: "新质生产力与高质量发展",
    title: "2024年济南市高二模拟政治：数字经济赋能新质生产力",
    content: "近年来，济南市依托超算中心与人工智能算力平台，推动传统制造业数字化转型。这一举措体现的经济道理有：\n① 创新是引领发展的第一动力\n② 实体经济是筑牢现代化经济体系的根基\n③ 政府直接参与企业日常生产经营决策\n④ 数字经济与实体经济深度融合",
    options: [
      "A. ①②③",
      "B. ①②④",
      "C. ①③④",
      "D. ②③④"
    ],
    answer: "B",
    analysis: "【名师解析】\n政府实施宏观调控、提供基础设施支持，但不直接参与企业日常生产经营决策，③错误，故选 B。"
  },

  // ==================== 高三 ====================
  {
    id: "jn-12-math-2024-14",
    stage: "gaokao",
    stageLabel: "高中 · 济南高考",
    grade: "高三",
    subject: "数学",
    year: "2024",
    district: "济南市统考",
    difficulty: "压轴",
    knowledgePoint: "导数与函数单调性",
    title: "2024年济南市高三一模数学：导数恒成立问题",
    content: "已知函数 f(x) = eˣ - ax - 1。\n(1) 当 a = 1 时，求曲线 y = f(x) 在点 (0, f(0)) 处的切线方程；\n(2) 若对任意 x ≥ 0，都有 f(x) ≥ 0 恒成立，求实数 a 的取值范围。",
    options: [],
    answer: "(1) y = 0；(2) a ≤ 1。",
    analysis: "【名师解析】\n(1) a=1 时，f(0)=0，f'(x)=eˣ-1，f'(0)=0，切线方程为 y=0。\n(2) f'(x) = eˣ - a。当 a ≤ 1 时，x ≥ 0 ⇒ f'(x) ≥ 0，f(x) ≥ f(0)=0 恒成立；当 a > 1 时，在 (0, ln a) 上 f'(x) < 0，不合题意。综上 a ≤ 1。"
  },
  {
    id: "jn-12-cn-2024-15",
    stage: "gaokao",
    stageLabel: "高中 · 济南高考",
    grade: "高三",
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
    analysis: "【名师解析】\n材料明确提到了“绿色生态廊道”，说明是从生态保护与高质量发展多维度论证，D项“仅从经济单一维度”属于以偏概全。"
  },
  {
    id: "jn-12-en-2025-16",
    stage: "gaokao",
    stageLabel: "高中 · 济南高考",
    grade: "高三",
    subject: "英语",
    year: "2025",
    district: "济南市统考",
    difficulty: "中等",
    knowledgePoint: "非谓语动词与文化传播",
    title: "2025年济南市高三摸底考试英语：语法填空",
    content: "________ (locate) in the heart of Jinan, Daming Lake attracts millions of tourists from home and abroad every year.",
    options: [],
    answer: "Located",
    analysis: "【名师解析】\n主语 Daming Lake 与 locate 之间为被动关系（be located in 位于……），因此用过去分词 Located 作状语，句首首字母大写。"
  }
];
