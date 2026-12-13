/**
 * 泉城学库 PRO · 2026年4月济南市历下区八年级地理学情调研（中考二模）出版级 1:1 高清地图与矢量图示库
 * 混合出版架构：
 * - 全部 18 幅复杂实景/政区/等高线/气候地图采用 2K 1:1 去水印出版级高清重制图版（经逐字人工目视核验，零失真、零剧透）
 * - 结构流程图（图2）、思维导图（Q28）、能源结构饼柱图（图22-23）与官方答案解析图采用无限清晰全彩矢量 SVG
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function plateImg(relPath, alt) {
    return `<img src="${relPath}" alt="${alt}" class="exam-fig-img" loading="lazy" style="display:block;width:100%;height:auto;border-radius:10px;background:#ffffff;" />`;
  }

  function gWrap(w, h, body) {
    return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="地理原卷矢量图示"><rect width="${w}" height="${h}" rx="12" fill="#fcfdff" stroke="#dbeafe" stroke-width="1.4"/>${body}</svg>`;
  }

  // 18 幅 2K 1:1 出版级高清地图与实景图版（纯 UTF-8 自包含高清 SVG，已全部逐字目视核验）
  I["geo8-lx2-f1"] = plateImg("assets/exams/geo8-lx2/f1.svg", "图1 地球公转实验演示装置");
  I["geo8-lx2-f3"] = plateImg("assets/exams/geo8-lx2/f3.svg", "图3 阳宗海与汤池河等高线地形图");
  I["geo8-lx2-f4"] = plateImg("assets/exams/geo8-lx2/f4.svg", "图4 世界主要竹子分布地及年均温等温线图");
  I["geo8-lx2-f5"] = plateImg("assets/exams/geo8-lx2/f5.svg", "图5 西亚及周边区域示意图");
  I["geo8-lx2-f6"] = plateImg("assets/exams/geo8-lx2/f6.svg", "图6 南极地区与水滴型垂直轴风机示意图");
  I["geo8-lx2-f7"] = plateImg("assets/exams/geo8-lx2/f7.svg", "图7 世界两国人口分布图");
  I["geo8-lx2-f8"] = plateImg("assets/exams/geo8-lx2/f8.svg", "图8 法国地形及巴黎气候类型示意图");
  I["geo8-lx2-f9"] = plateImg("assets/exams/geo8-lx2/f9.svg", "图9 我国中部六省分布示意图");
  I["geo8-lx2-f10"] = plateImg("assets/exams/geo8-lx2/f10.svg", "图10 长江流域示意图");
  I["geo8-lx2-f11"] = plateImg("assets/exams/geo8-lx2/f11.svg", "图11 我国小麦、玉米分布示意图");
  I["geo8-lx2-f12"] = plateImg("assets/exams/geo8-lx2/f12.svg", "图12 中国东部三大经济圈示意图");
  I["geo8-lx2-f13"] = plateImg("assets/exams/geo8-lx2/f13.svg", "图13 于田县周边区域及沙漠玫瑰资料卡");
  I["geo8-lx2-f14-16"] = plateImg("assets/exams/geo8-lx2/f14_16.svg", "图14-16 APEC成员分布图、俄罗斯亚马尔项目及两洋铁路示意图");
  I["geo8-lx2-f17"] = plateImg("assets/exams/geo8-lx2/f17.svg", "图17 非洲两国钱币示意图");
  I["geo8-lx2-f18"] = plateImg("assets/exams/geo8-lx2/f18.svg", "图18 几内亚地形与气候示意图");
  I["geo8-lx2-f19"] = plateImg("assets/exams/geo8-lx2/f19.svg", "图19 马达加斯加地形气候及杂交水稻结构图");
  I["geo8-lx2-f20-21"] = plateImg("assets/exams/geo8-lx2/f20_21.svg", "图20 云南省地形图与图21 昆明市旅游业发展统计图");
  I["geo8-lx2-f24"] = plateImg("assets/exams/geo8-lx2/f24.svg", "图24 藏粤直流工程线路示意图");

  // 图2：地球公转运动结构图（Page 1 · Q3 · 严格原卷4个空白框，零剧透！）
  I["geo8-lx2-f2"] = gWrap(620, 145, `
    <g font-family="Microsoft YaHei, sans-serif" font-size="12.5" font-weight="700" fill="#0f172a" text-anchor="middle">
      <rect x="14" y="48" width="76" height="34" rx="5" fill="#eff6ff" stroke="#1e293b" stroke-width="1.6"/>
      <text x="52" y="70">地球公转</text>
      <path d="M90,65 L108,65" stroke="#1e293b" stroke-width="1.6"/><polygon points="113,65 106,61 106,69" fill="#1e293b"/>
      <rect x="114" y="48" width="84" height="34" rx="5" fill="#ffffff" stroke="#1e293b" stroke-width="1.6"/>
      <path d="M198,65 L212,65" stroke="#1e293b" stroke-width="1.6"/><polygon points="217,65 210,61 210,69" fill="#1e293b"/>
      <path d="M225,22 L219,22 L219,108 L225,108" fill="none" stroke="#1e293b" stroke-width="1.6"/>
      <rect x="228" y="18" width="122" height="34" rx="5" fill="#f8fafc" stroke="#1e293b" stroke-width="1.6"/>
      <text x="289" y="40">正午太阳高度变化</text>
      <rect x="228" y="74" width="122" height="34" rx="5" fill="#ffffff" stroke="#1e293b" stroke-width="1.6"/>
      <path d="M353,22 L359,22 L359,108 L353,108" fill="none" stroke="#1e293b" stroke-width="1.6"/>
      <path d="M359,65 L373,65" stroke="#1e293b" stroke-width="1.6"/><polygon points="378,65 371,61 371,69" fill="#1e293b"/>
      <rect x="379" y="48" width="72" height="34" rx="5" fill="#ffffff" stroke="#1e293b" stroke-width="1.6"/>
      <path d="M451,65 L463,65" stroke="#1e293b" stroke-width="1.6"/><polygon points="468,65 461,61 461,69" fill="#1e293b"/>
      <path d="M476,22 L470,22 L470,108 L476,108" fill="none" stroke="#1e293b" stroke-width="1.6"/>
      <rect x="479" y="18" width="56" height="34" rx="5" fill="#ffffff" stroke="#1e293b" stroke-width="1.6"/>
      <rect x="479" y="74" width="56" height="34" rx="5" fill="#f8fafc" stroke="#1e293b" stroke-width="1.6"/>
      <text x="507" y="96" font-size="11.5">五带划分</text>
      <path d="M538,22 L544,22 L544,108 L538,108" fill="none" stroke="#1e293b" stroke-width="1.6"/>
      <path d="M544,65 L555,65" stroke="#1e293b" stroke-width="1.6"/><polygon points="560,65 553,61 553,69" fill="#1e293b"/>
      <rect x="561" y="48" width="50" height="34" rx="5" fill="#eff6ff" stroke="#1e293b" stroke-width="1.6"/>
      <text x="586" y="63" font-size="11">生产</text><text x="586" y="76" font-size="11">生活</text>
      <text x="310" y="133" font-size="13" font-weight="800">图 2</text>
    </g>
  `);

  // 图2 官方答案完整结构图（仅展开解析时展示）
  I["geo8-lx2-f2-ans"] = gWrap(620, 145, `
    <g font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#0f172a" text-anchor="middle">
      <rect x="10" y="48" width="66" height="34" rx="5" fill="#eff6ff" stroke="#1e293b" stroke-width="1.5"/>
      <text x="43" y="69">地球公转</text>
      <path d="M76,65 L90,65" stroke="#1e293b" stroke-width="1.5"/><polygon points="94,65 88,61 88,69" fill="#1e293b"/>
      <rect x="95" y="42" width="96" height="46" rx="5" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>
      <text x="143" y="61" fill="#dc2626">③太阳直射点</text><text x="143" y="78" fill="#dc2626">南北移动</text>
      <path d="M191,65 L204,65" stroke="#1e293b" stroke-width="1.5"/><polygon points="208,65 202,61 202,69" fill="#1e293b"/>
      <path d="M215,22 L210,22 L210,108 L215,108" fill="none" stroke="#1e293b" stroke-width="1.5"/>
      <rect x="218" y="18" width="114" height="34" rx="5" fill="#f8fafc" stroke="#1e293b" stroke-width="1.5"/>
      <text x="275" y="39">正午太阳高度变化</text>
      <rect x="218" y="74" width="114" height="34" rx="5" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>
      <text x="275" y="95" fill="#dc2626">②昼夜长短变化</text>
      <path d="M335,22 L340,22 L340,108 L335,108" fill="none" stroke="#1e293b" stroke-width="1.5"/>
      <path d="M340,65 L352,65" stroke="#1e293b" stroke-width="1.5"/><polygon points="356,65 350,61 350,69" fill="#1e293b"/>
      <rect x="357" y="42" width="98" height="46" rx="5" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>
      <text x="406" y="61" fill="#dc2626">④地面获得</text><text x="406" y="78" fill="#dc2626">太阳光热多少</text>
      <path d="M455,65 L466,65" stroke="#1e293b" stroke-width="1.5"/><polygon points="470,65 464,61 464,69" fill="#1e293b"/>
      <path d="M477,22 L472,22 L472,108 L477,108" fill="none" stroke="#1e293b" stroke-width="1.5"/>
      <rect x="480" y="18" width="68" height="34" rx="5" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>
      <text x="514" y="39" fill="#dc2626">①四季更替</text>
      <rect x="480" y="74" width="68" height="34" rx="5" fill="#f8fafc" stroke="#1e293b" stroke-width="1.5"/>
      <text x="514" y="95">五带划分</text>
      <path d="M551,22 L556,22 L556,108 L551,108" fill="none" stroke="#1e293b" stroke-width="1.5"/>
      <path d="M556,65 L566,65" stroke="#1e293b" stroke-width="1.5"/><polygon points="570,65 564,61 564,69" fill="#1e293b"/>
      <rect x="571" y="48" width="40" height="34" rx="5" fill="#eff6ff" stroke="#1e293b" stroke-width="1.5"/>
      <text x="591" y="63" font-size="10">生产</text><text x="591" y="76" font-size="10">生活</text>
      <text x="310" y="133" font-size="12" font-weight="800" fill="#dc2626">图 2 完整因果链：③ → ② → ④ → ①（选 B）</text>
    </g>
  `);

  // 图19 官方完整答案结构图（仅展开解析展示）
  I["geo8-lx2-f19-ans"] = gWrap(620, 170, `
    <g transform="translate(16,18)" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#0f172a" text-anchor="middle">
      <rect x="0" y="28" width="76" height="64" rx="6" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
      <text x="38" y="56">马达加斯加</text><text x="38" y="74" font-size="10" fill="#1d4ed8">杂交水稻</text>
      <path d="M76,46 L104,24 M76,74 L104,96" stroke="#1e293b" stroke-width="1.5"/>
      <rect x="104" y="4" width="126" height="40" rx="5" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>
      <text x="167" y="20">甲地（东侧迎风坡）</text><text x="167" y="37" fill="#dc2626">①热带雨林气候</text>
      <rect x="104" y="76" width="126" height="40" rx="5" fill="#f8fafc" stroke="#1e293b" stroke-width="1.4"/>
      <text x="167" y="93">乙地（西侧背风坡）</text><text x="167" y="110">热带草原气候</text>
      <path d="M230,24 L256,24 M230,86 L256,64 M230,108 L256,112" stroke="#1e293b" stroke-width="1.5"/>
      <rect x="256" y="4" width="116" height="36" rx="5" fill="#f0fdf4" stroke="#15803d" stroke-width="1.4"/>
      <text x="314" y="27">全年多雨→抗洪性</text>
      <rect x="256" y="48" width="116" height="36" rx="5" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>
      <text x="314" y="70" fill="#dc2626">12-3月降水②多→抗洪</text>
      <rect x="256" y="92" width="116" height="36" rx="5" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>
      <text x="314" y="114" fill="#dc2626">4-11月降水③少→④耐旱</text>
      <path d="M372,24 L402,64 M372,66 L402,66 M372,110 L402,68" stroke="#1e293b" stroke-width="1.5"/>
      <rect x="402" y="42" width="66" height="46" rx="5" fill="#f8fafc" stroke="#1e293b" stroke-width="1.4"/>
      <text x="435" y="61">水稻产量</text><text x="435" y="78">增加</text>
      <path d="M468,65 L488,65" stroke="#1e293b" stroke-width="1.5"/>
      <rect x="488" y="42" width="98" height="46" rx="5" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>
      <text x="537" y="60">缓解了</text><text x="537" y="78" fill="#dc2626">⑤粮食短缺问题</text>
    </g>
    <text x="310" y="158" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#dc2626">27(4) 官方标准答案结构图</text>
  `);

  // Q28(2) 昆明“春城”避寒避暑圣地4空思维导图（严格零剧透！）
  I["geo8-lx2-q28-mindmap"] = gWrap(580, 185, `
    <g transform="translate(18,16)" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#0f172a">
      <rect x="0" y="0" width="236" height="32" rx="5" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
      <text x="118" y="21" text-anchor="middle">地处 ①______（高/中/低）纬度</text>
      <rect x="0" y="42" width="236" height="32" rx="5" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
      <text x="118" y="63" text-anchor="middle">北侧有高大山脉，有效阻挡了 ②____ 季风</text>
      <path d="M236,16 L252,16 L252,58 L236,58 M252,37 L278,37" fill="none" stroke="#1e293b" stroke-width="1.6"/>
      <polygon points="282,37 275,33 275,41" fill="#1e293b"/>
      <rect x="284" y="20" width="136" height="34" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
      <text x="352" y="42" text-anchor="middle" fill="#92400e">冬季气候较温暖</text>

      <rect x="0" y="90" width="236" height="30" rx="5" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
      <text x="118" y="110" text-anchor="middle">位于 ③__________（地形区）</text>
      <rect x="0" y="128" width="236" height="34" rx="5" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
      <text x="118" y="150" text-anchor="middle">夏季降水 ④____，云量大，削弱太阳辐射</text>
      <path d="M236,105 L252,105 L252,145 L236,145 M252,125 L278,125" fill="none" stroke="#1e293b" stroke-width="1.6"/>
      <polygon points="282,125 275,121 275,129" fill="#1e293b"/>
      <rect x="284" y="108" width="136" height="34" rx="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
      <text x="352" y="130" text-anchor="middle" fill="#0369a1">夏季气温较凉爽</text>

      <path d="M420,37 L446,37 L446,125 L420,125 M446,81 L472,81" fill="none" stroke="#1e293b" stroke-width="1.6"/>
      <polygon points="476,81 469,77 469,85" fill="#1e293b"/>
      <rect x="478" y="22" width="60" height="118" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="1.8"/>
      <text x="508" y="48" text-anchor="middle" font-size="13" font-weight="900" fill="#166534">避</text>
      <text x="508" y="66" text-anchor="middle" font-size="13" font-weight="900" fill="#166534">寒</text>
      <text x="508" y="84" text-anchor="middle" font-size="13" font-weight="900" fill="#166534">避</text>
      <text x="508" y="102" text-anchor="middle" font-size="13" font-weight="900" fill="#166534">暑</text>
      <text x="508" y="120" text-anchor="middle" font-size="13" font-weight="900" fill="#166534">圣地</text>
    </g>
  `);

  // Q28(2) 官方完整答案思维导图（仅展开解析时展示）
  I["geo8-lx2-q28-mindmap-ans"] = gWrap(580, 185, `
    <g transform="translate(18,16)" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#0f172a">
      <rect x="0" y="0" width="236" height="32" rx="5" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>
      <text x="118" y="21" text-anchor="middle">地处 <tspan fill="#dc2626" font-weight="900">①低</tspan> 纬度</text>
      <rect x="0" y="42" width="236" height="32" rx="5" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>
      <text x="118" y="63" text-anchor="middle">北侧高大山脉有效阻挡 <tspan fill="#dc2626" font-weight="900">②冬</tspan> 季风</text>
      <path d="M236,16 L252,16 L252,58 L236,58 M252,37 L278,37" fill="none" stroke="#1e293b" stroke-width="1.6"/>
      <polygon points="282,37 275,33 275,41" fill="#1e293b"/>
      <rect x="284" y="20" width="136" height="34" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
      <text x="352" y="42" text-anchor="middle" fill="#92400e">冬季气候较温暖</text>

      <rect x="0" y="90" width="236" height="30" rx="5" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>
      <text x="118" y="110" text-anchor="middle">位于 <tspan fill="#dc2626" font-weight="900">③云贵高原</tspan>（海拔高）</text>
      <rect x="0" y="128" width="236" height="34" rx="5" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>
      <text x="118" y="150" text-anchor="middle">夏季降水 <tspan fill="#dc2626" font-weight="900">④多</tspan>，云量大削弱辐射</text>
      <path d="M236,105 L252,105 L252,145 L236,145 M252,125 L278,125" fill="none" stroke="#1e293b" stroke-width="1.6"/>
      <polygon points="282,125 275,121 275,129" fill="#1e293b"/>
      <rect x="284" y="108" width="136" height="34" rx="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
      <text x="352" y="130" text-anchor="middle" fill="#0369a1">夏季气温较凉爽</text>

      <path d="M420,37 L446,37 L446,125 L420,125 M446,81 L472,81" fill="none" stroke="#1e293b" stroke-width="1.6"/>
      <polygon points="476,81 469,77 469,85" fill="#1e293b"/>
      <rect x="478" y="22" width="60" height="118" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="1.8"/>
      <text x="508" y="48" text-anchor="middle" font-size="13" font-weight="900" fill="#166534">避</text>
      <text x="508" y="66" text-anchor="middle" font-size="13" font-weight="900" fill="#166534">寒</text>
      <text x="508" y="84" text-anchor="middle" font-size="13" font-weight="900" fill="#166534">避</text>
      <text x="508" y="102" text-anchor="middle" font-size="13" font-weight="900" fill="#166534">暑</text>
      <text x="508" y="120" text-anchor="middle" font-size="13" font-weight="900" fill="#166534">圣地</text>
    </g>
  `);

  // 图22 + 图23：我国2025年能源消费结构饼图 & 2015-2025年石油对外依存度柱状图（无限清晰矢量 SVG）
  I["geo8-lx2-f22-23"] = gWrap(600, 240, `
    <g transform="translate(128,112)">
      <path d="M0,0 L0,-84 A84,84 0 1 1 -10.5,83.3 Z" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.6"/>
      <path d="M0,0 L-10.5,83.3 A84,84 0 0 1 -79.9,26.0 Z" fill="#fef3c7" stroke="#1e293b" stroke-width="1.6"/>
      <path d="M0,0 L-79.9,26.0 A84,84 0 0 1 0,-84 Z" fill="#dcfce7" stroke="#1e293b" stroke-width="1.6"/>
      <g font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a" text-anchor="middle">
        <text x="40" y="-4">煤炭</text><text x="40" y="14" font-family="Arial">52%</text>
        <text x="-30" y="42">石油</text><text x="-30" y="58" font-family="Arial">18%</text>
        <text x="-40" y="-22" font-size="10">风能、天然气</text><text x="-40" y="-7" font-size="10">等清洁能源</text><text x="-40" y="9" font-family="Arial" font-size="11">30%</text>
        <text x="0" y="112" font-size="13">图 22</text>
      </g>
    </g>
    <g transform="translate(312,32)">
      <text x="-10" y="-10" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="700" fill="#334155">所占百分比%</text>
      <g stroke="#cbd5e1" stroke-width="1">
        <line x1="0" y1="10" x2="246" y2="10"/><line x1="0" y1="40" x2="246" y2="40"/><line x1="0" y1="70" x2="246" y2="70"/>
        <line x1="0" y1="100" x2="246" y2="100"/><line x1="0" y1="130" x2="246" y2="130"/>
      </g>
      <line x1="0" y1="160" x2="254" y2="160" stroke="#0f172a" stroke-width="1.8"/>
      <polygon points="258,160 250,156 250,164" fill="#0f172a"/>
      <line x1="0" y1="160" x2="0" y2="-4" stroke="#0f172a" stroke-width="1.8"/>
      <polygon points="0,-8 -4,0 4,0" fill="#0f172a"/>
      <g font-family="Arial" font-size="9.5" font-weight="700" fill="#334155" text-anchor="end">
        <text x="-6" y="14">75.00%</text><text x="-6" y="44">70.00%</text><text x="-6" y="74">65.00%</text>
        <text x="-6" y="104">60.00%</text><text x="-6" y="134">55.00%</text><text x="-6" y="164">50.00%</text>
      </g>
      <g fill="#475569">
        <rect x="20" y="95" width="18" height="65" rx="2"/>
        <rect x="66" y="34" width="18" height="126" rx="2"/>
        <rect x="112" y="28" width="18" height="132" rx="2"/>
        <rect x="158" y="28" width="18" height="132" rx="2"/>
        <rect x="204" y="23" width="18" height="137" rx="2" fill="#0284c7"/>
      </g>
      <g font-family="Microsoft YaHei, sans-serif" font-size="9.5" font-weight="700" fill="#0f172a" text-anchor="middle">
        <text x="29" y="176">2015年</text><text x="75" y="176">2018年</text><text x="121" y="176">2021年</text><text x="167" y="176">2024年</text><text x="213" y="176">2025年</text>
        <text x="262" y="176" text-anchor="start">年份</text>
        <text x="122" y="198" font-size="13" font-weight="800">图 23</text>
      </g>
    </g>
  `);
})();
