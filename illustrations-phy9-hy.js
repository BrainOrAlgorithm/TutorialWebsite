/**
 * 泉城学库 PRO · 2026年11月济南市槐荫区九年级期中物理真题 1:1 全彩护眼矢量图示库（31幅）
 * 涵盖全卷热学、静电、电学电路实物图、电表读数、沸腾/降温曲线、欧姆定律网格与官方作图标准答案
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function wrap(w, h, inner) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="2026.11槐荫九上期中物理1:1矢量图">${inner}</svg>`;
  }

  // Q1: 非遗“打铁花”（铁水飞溅成固态小铁粒 → 凝固）
  I["phy9-hy-q1"] = wrap(320, 195, `
    <rect width="320" height="195" rx="14" fill="#0f172a"/>
    <!-- 飞溅树冠状金色铁花 -->
    <g stroke="#f59e0b" stroke-width="1.8" stroke-linecap="round" opacity="0.88">
      <path d="M 160,152 Q 124,90 66,64"/><path d="M 160,152 Q 134,82 96,40"/>
      <path d="M 160,152 Q 150,74 134,26"/><path d="M 160,152 Q 160,72 162,22"/>
      <path d="M 160,152 Q 172,74 192,28"/><path d="M 160,152 Q 190,82 226,42"/>
      <path d="M 160,152 Q 204,94 256,66"/><path d="M 160,152 Q 108,112 44,104"/>
      <path d="M 160,152 Q 214,112 276,104"/>
    </g>
    <g fill="#fef08a">
      <circle cx="66" cy="64" r="3"/><circle cx="96" cy="40" r="3.2"/><circle cx="134" cy="26" r="2.8"/>
      <circle cx="162" cy="22" r="3.4"/><circle cx="192" cy="28" r="3"/><circle cx="226" cy="42" r="3.2"/>
      <circle cx="256" cy="66" r="2.8"/><circle cx="44" cy="104" r="2.6"/><circle cx="276" cy="104" r="2.6"/>
      <circle cx="114" cy="76" r="2.2"/><circle cx="206" cy="78" r="2.2"/><circle cx="160" cy="62" r="2.6"/>
    </g>
    <circle cx="160" cy="154" r="7" fill="#fb923c"/>
    <text x="160" y="182" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#fde68a">“打铁花”</text>
  `);

  // Q2: 长征七号火箭云“太空水母”（水蒸气凝华成冰晶）
  I["phy9-hy-q2"] = wrap(320, 195, `
    <rect width="320" height="195" rx="14" fill="#0f172a"/>
    <ellipse cx="160" cy="90" rx="100" ry="56" fill="#fb923c" opacity="0.28"/>
    <path d="M 76,84 Q 160,26 244,84 Q 198,108 160,152 Q 122,108 76,84 Z" fill="#fdba74" opacity="0.72"/>
    <path d="M 110,84 Q 160,48 210,84 Q 178,106 160,144 Q 142,106 110,84 Z" fill="#fef08a" opacity="0.85"/>
    <circle cx="160" cy="146" r="5" fill="#ffffff"/>
    <text x="160" y="182" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#fde68a">“太空水母”火箭云（水蒸气直接变冰晶）</text>
  `);

  // Q4: 酒精灯加热试管水沸腾，白气推动小风车
  I["phy9-hy-q4"] = wrap(340, 210, `
    <rect width="340" height="210" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 铁架台 -->
    <rect x="242" y="182" width="76" height="10" rx="3" fill="#475569"/>
    <rect x="276" y="34" width="7" height="148" fill="#64748b"/>
    <line x1="214" y1="86" x2="276" y2="86" stroke="#475569" stroke-width="5"/>
    <!-- 倾斜试管与沸水 -->
    <g transform="translate(198,104) rotate(-52)">
      <rect x="-14" y="-58" width="28" height="112" rx="12" fill="#e0f2fe" fill-opacity="0.65" stroke="#0284c7" stroke-width="2.2"/>
      <rect x="-12" y="4" width="24" height="48" rx="10" fill="#38bdf8" opacity="0.7"/>
      <circle cx="-4" cy="24" r="2.5" fill="#ffffff"/><circle cx="4" cy="14" r="3" fill="#ffffff"/>
    </g>
    <!-- 酒精灯 -->
    <path d="M 206,184 L 214,152 L 246,152 L 254,184 Z" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <path d="M 230,152 Q 222,136 230,124 Q 238,136 230,152 Z" fill="#f97316" stroke="#ea580c" stroke-width="1.4"/>
    <!-- 白气与旋转小风车 -->
    <path d="M 148,66 Q 130,52 114,48 M 142,74 Q 124,66 108,68" fill="none" stroke="#94a3b8" stroke-width="3" stroke-dasharray="5 3"/>
    <line x1="94" y1="62" x2="54" y2="148" stroke="#78350f" stroke-width="3"/>
    <g transform="translate(94,62)">
      <path d="M 0,0 L -18,-14 L -6,-22 Z" fill="#ef4444"/><path d="M 0,0 L 14,-18 L 22,-6 Z" fill="#3b82f6"/>
      <path d="M 0,0 L 18,14 L 6,22 Z" fill="#22c55e"/><path d="M 0,0 L -14,18 L -22,6 Z" fill="#f59e0b"/>
      <circle cx="0" cy="0" r="3.5" fill="#0f172a"/>
    </g>
    <text x="100" y="176" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#334155">白气推动小风车转动</text>
  `);

  // Q5: 比热容对比（甲：A/B等质量液体串联相同电加热器 + 乙：T-t 交于(2,80)图像）
  I["phy9-hy-q5"] = wrap(620, 225, `
    <rect width="620" height="225" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 甲：双烧杯串联电加热 -->
    <rect x="12" y="12" width="286" height="200" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <!-- A烧杯 -->
    <rect x="34" y="76" width="76" height="76" rx="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
    <rect x="36" y="102" width="72" height="48" fill="#7dd3fc" opacity="0.65"/>
    <rect x="48" y="34" width="6" height="104" rx="2" fill="#ffffff" stroke="#475569" stroke-width="1.2"/>
    <circle cx="51" cy="136" r="4" fill="#ef4444"/>
    <path d="M 80,58 L 80,124 Q 86,132 92,124 L 92,58" fill="none" stroke="#dc2626" stroke-width="2.2"/>
    <text x="72" y="172" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#0369a1">A 液体</text>
    <!-- B烧杯 -->
    <rect x="140" y="76" width="76" height="76" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <rect x="142" y="102" width="72" height="48" fill="#fcd34d" opacity="0.65"/>
    <rect x="196" y="34" width="6" height="104" rx="2" fill="#ffffff" stroke="#475569" stroke-width="1.2"/>
    <circle cx="199" cy="136" r="4" fill="#ef4444"/>
    <path d="M 164,58 L 164,124 Q 170,132 176,124 L 176,58" fill="none" stroke="#dc2626" stroke-width="2.2"/>
    <text x="178" y="172" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#b45309">B 液体</text>
    <!-- 串联电源连线 -->
    <polyline points="92,58 92,42 164,42 164,58" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <rect x="234" y="88" width="48" height="46" rx="6" fill="#cbd5e1" stroke="#334155" stroke-width="1.8"/>
    <text x="258" y="116" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">电源</text>
    <polyline points="176,58 176,42 258,42 258,88" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <polyline points="80,58 80,28 286,28 286,156 258,156 258,134" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <text x="155" y="200" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12.5" font-weight="800" fill="#0f172a">甲</text>

    <!-- 乙：T-t 图像（A:(0,20)→(2,80), B:(0,40)→(2,80)） -->
    <rect x="310" y="12" width="298" height="200" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
    <line x1="358" y1="168" x2="584" y2="168" stroke="#0f172a" stroke-width="2"/>
    <polygon points="588,168 580,164 580,172" fill="#0f172a"/>
    <line x1="358" y1="168" x2="358" y2="30" stroke="#0f172a" stroke-width="2"/>
    <polygon points="358,26 354,34 362,34" fill="#0f172a"/>
    <text x="336" y="34" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#0f172a">温度/℃</text>
    <text x="556" y="186" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#0f172a">时间/min</text>
    <!-- 纵轴 0,20,40,60,80 (每20℃=26px → 80在y=64) -->
    <g font-family="Arial, sans-serif" font-size="10.5" fill="#334155" text-anchor="end">
      <text x="350" y="172">0</text><text x="350" y="146">20</text><text x="350" y="120">40</text>
      <text x="350" y="94">60</text><text x="350" y="68">80</text>
    </g>
    <!-- 横轴 1,2,3 min (每1min=62px → 2min在x=482) -->
    <g font-family="Arial, sans-serif" font-size="10.5" fill="#334155" text-anchor="middle">
      <text x="420" y="183">1</text><text x="482" y="183">2</text><text x="544" y="183">3</text>
    </g>
    <!-- 交点 (2,80) 虚线 -->
    <line x1="358" y1="64" x2="482" y2="64" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3"/>
    <line x1="482" y1="64" x2="482" y2="168" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3"/>
    <!-- 直线 A: (358,142) → (482,64) → (518,41) -->
    <line x1="358" y1="142" x2="520" y2="40" stroke="#2563eb" stroke-width="2.6"/>
    <text x="526" y="44" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#1d4ed8">A</text>
    <!-- 直线 B: (358,116) → (482,64) → (544,38) -->
    <line x1="358" y1="116" x2="544" y2="38" stroke="#ea580c" stroke-width="2.6"/>
    <text x="550" y="44" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#c2410c">B</text>
    <circle cx="482" cy="64" r="4" fill="#dc2626"/>
    <text x="460" y="202" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12.5" font-weight="800" fill="#0f172a">乙</text>
  `);

  // Q6 四选项：纸杯水珠凝结位置（内壁/外壁）
  function cupPair(leftDrops, rightLabel, rightDrops) {
    function drawCup(x, label, fillCol, dropsMode) {
      let dots = "";
      if (dropsMode === "in-top") {
        // 液面以上内壁左右各3滴
        dots = `<g fill="#ffffff" stroke="#0284c7" stroke-width="1.4"><circle cx="${x + 17}" cy="36" r="3.5"/><circle cx="${x + 18}" cy="46" r="3.5"/><circle cx="${x + 19}" cy="56" r="3.5"/><circle cx="${x + 73}" cy="36" r="3.5"/><circle cx="${x + 72}" cy="46" r="3.5"/><circle cx="${x + 71}" cy="56" r="3.5"/></g>`;
      } else if (dropsMode === "out-top") {
        dots = `<g fill="#ffffff" stroke="#0284c7" stroke-width="1.4"><circle cx="${x + 6}" cy="36" r="3.5"/><circle cx="${x + 7}" cy="46" r="3.5"/><circle cx="${x + 8}" cy="56" r="3.5"/><circle cx="${x + 84}" cy="36" r="3.5"/><circle cx="${x + 83}" cy="46" r="3.5"/><circle cx="${x + 82}" cy="56" r="3.5"/></g>`;
      } else if (dropsMode === "out-bot") {
        dots = `<g fill="#ffffff" stroke="#0284c7" stroke-width="1.4"><circle cx="${x + 10}" cy="74" r="3.5"/><circle cx="${x + 11}" cy="84" r="3.5"/><circle cx="${x + 12}" cy="94" r="3.5"/><circle cx="${x + 80}" cy="74" r="3.5"/><circle cx="${x + 79}" cy="84" r="3.5"/><circle cx="${x + 78}" cy="94" r="3.5"/></g>`;
      }
      return `
        <polygon points="${x + 14},64 ${x + 76},64 ${x + 70},110 ${x + 20},110" fill="${fillCol}" opacity="0.65"/>
        <polygon points="${x + 10},24 ${x + 80},24 ${x + 70},110 ${x + 20},110" fill="none" stroke="#334155" stroke-width="2.2"/>
        ${dots}
        <text x="${x + 45}" y="94" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#0f172a">${label}</text>
      `;
    }
    return wrap(236, 128, `
      <rect width="236" height="128" rx="12" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
      ${drawCup(16, "热水", "#fca5a5", leftDrops)}
      ${drawCup(130, rightLabel, rightLabel === "冰水" ? "#93c5fd" : "#e2e8f0", rightDrops)}
    `);
  }
  I["phy9-hy-q6-a"] = cupPair("in-top", "冰水", "out-bot");
  I["phy9-hy-q6-b"] = cupPair("out-top", "冰水", "out-bot");
  I["phy9-hy-q6-c"] = cupPair("in-top", "冰水", "in-top");
  I["phy9-hy-q6-d"] = cupPair("out-top", "室温水", "out-bot");

  // Q7: 三轻质小球（甲乙排斥、乙丙吸引）
  I["phy9-hy-q7"] = wrap(340, 175, `
    <rect width="340" height="175" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 天花板 -->
    <line x1="28" y1="30" x2="152" y2="30" stroke="#334155" stroke-width="3"/>
    <line x1="188" y1="30" x2="312" y2="30" stroke="#334155" stroke-width="3"/>
    <!-- 左：甲乙排斥 -->
    <line x1="90" y1="30" x2="54" y2="122" stroke="#475569" stroke-width="1.8"/>
    <line x1="90" y1="30" x2="126" y2="122" stroke="#475569" stroke-width="1.8"/>
    <circle cx="54" cy="126" r="14" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
    <text x="54" y="131" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#1d4ed8">甲</text>
    <circle cx="126" cy="126" r="14" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
    <text x="126" y="131" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#b91c1c">乙</text>
    <text x="90" y="160" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#64748b">相互排斥</text>
    <!-- 右：乙丙吸引 -->
    <line x1="216" y1="30" x2="236" y2="122" stroke="#475569" stroke-width="1.8"/>
    <line x1="284" y1="30" x2="264" y2="122" stroke="#475569" stroke-width="1.8"/>
    <circle cx="236" cy="126" r="14" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
    <text x="236" y="131" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#b91c1c">乙</text>
    <circle cx="264" cy="126" r="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
    <text x="264" y="131" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#15803d">丙</text>
    <text x="250" y="160" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#64748b">相互吸引</text>
  `);

  // Q8: 小灯泡结构剖面图 + A/B/C/D 四个干电池连法
  I["phy9-hy-q8-struct"] = wrap(310, 185, `
    <rect width="310" height="185" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 玻璃泡 -->
    <path d="M 104,104 C 84,86 80,58 96,40 C 110,24 142,24 156,40 C 172,58 168,86 148,104 Z" fill="#fef9c3" fill-opacity="0.65" stroke="#d97706" stroke-width="2"/>
    <!-- 灯丝与支架 -->
    <path d="M 114,104 L 116,66 L 122,58 L 126,66 L 130,58 L 136,66 L 138,104" fill="none" stroke="#334155" stroke-width="1.8"/>
    <!-- 金属螺纹壳 -->
    <rect x="106" y="104" width="40" height="36" rx="4" fill="#94a3b8" stroke="#334155" stroke-width="1.8"/>
    <line x1="106" y1="114" x2="146" y2="114" stroke="#475569" stroke-width="1.6"/>
    <line x1="106" y1="124" x2="146" y2="124" stroke="#475569" stroke-width="1.6"/>
    <line x1="106" y1="132" x2="146" y2="132" stroke="#475569" stroke-width="1.6"/>
    <!-- 绝缘层与底部连接点 -->
    <polygon points="110,140 142,140 134,154 118,154" fill="#1e293b"/>
    <circle cx="126" cy="158" r="6" fill="#cbd5e1" stroke="#334155" stroke-width="1.6"/>
    <!-- 标注引线 -->
    <g stroke="#0369a1" stroke-width="1.2">
      <line x1="134" y1="58" x2="196" y2="44"/><line x1="138" y1="84" x2="196" y2="74"/>
      <line x1="146" y1="118" x2="196" y2="108"/><line x1="138" y1="146" x2="196" y2="138"/>
      <line x1="132" y1="160" x2="196" y2="164"/>
    </g>
    <g font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#0f172a">
      <text x="200" y="48">灯丝</text><text x="200" y="78">金属支架</text>
      <text x="200" y="112">金属螺纹壳</text><text x="200" y="142">绝缘层</text><text x="200" y="168">连接点</text>
    </g>
  `);
  function bulbBattery(mode) {
    let inner = "";
    if (mode === "D") {
      inner = `
        <!-- 干电池在左，灯泡在右，两线均接螺纹壳 -->
        <rect x="46" y="34" width="38" height="82" rx="4" fill="#1e293b" stroke="#0f172a" stroke-width="1.6"/>
        <rect x="57" y="26" width="16" height="8" rx="2" fill="#f59e0b"/>
        <text x="65" y="52" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="800" fill="#fef08a">+</text>
        <text x="65" y="108" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#94a3b8">-</text>
        <circle cx="154" cy="54" r="18" fill="#fef9c3" stroke="#d97706" stroke-width="1.8"/>
        <rect x="144" y="72" width="20" height="18" fill="#94a3b8" stroke="#334155" stroke-width="1.6"/>
        <circle cx="154" cy="95" r="4" fill="#475569"/>
        <path d="M 65,26 Q 110,16 144,78" fill="none" stroke="#dc2626" stroke-width="2.2"/>
        <path d="M 65,116 Q 110,126 144,84" fill="none" stroke="#2563eb" stroke-width="2.2"/>
      `;
    } else {
      const wirePath = mode === "A"
        ? "M 100,130 Q 158,128 158,64 Q 158,34 118,34" // 接玻璃泡
        : mode === "B"
        ? "M 100,130 Q 154,126 148,74 Q 140,68 106,68" // 接底部连接点/绝缘层
        : "M 100,130 Q 154,126 148,64 Q 142,56 112,56"; // C: 接金属螺纹壳！
      inner = `
        <rect x="81" y="74" width="38" height="54" rx="4" fill="#1e293b" stroke="#0f172a" stroke-width="1.6"/>
        <rect x="92" y="67" width="16" height="7" rx="2" fill="#f59e0b"/>
        <text x="100" y="90" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="800" fill="#fef08a">+</text>
        <text x="100" y="122" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#94a3b8">-</text>
        <!-- 灯泡立于电池正极上 -->
        <circle cx="100" cy="30" r="18" fill="${mode === "C" ? "#fde047" : "#fef9c3"}" stroke="#d97706" stroke-width="1.8"/>
        <rect x="90" y="48" width="20" height="16" fill="#94a3b8" stroke="#334155" stroke-width="1.6"/>
        <circle cx="100" cy="66" r="3.5" fill="#475569"/>
        <path d="${wirePath}" fill="none" stroke="#dc2626" stroke-width="2.4"/>
      `;
    }
    return wrap(210, 142, `<rect width="210" height="142" rx="12" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>${inner}`);
  }
  I["phy9-hy-q8-a"] = bulbBattery("A");
  I["phy9-hy-q8-b"] = bulbBattery("B");
  I["phy9-hy-q8-c"] = bulbBattery("C");
  I["phy9-hy-q8-d"] = bulbBattery("D");

  // Q9: 两灯发光实物判断电表甲（并联电压表）、乙（L1支路串联电流表）
  I["phy9-hy-q9"] = wrap(360, 220, `
    <rect width="360" height="220" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 电池组与开关 -->
    <rect x="52" y="164" width="66" height="26" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>
    <text x="85" y="181" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#78350f">- 电源 +</text>
    <rect x="236" y="166" width="52" height="22" rx="4" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>
    <line x1="246" y1="177" x2="278" y2="177" stroke="#0f172a" stroke-width="2.4"/>
    <text x="262" y="202" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#334155">开关(闭合)</text>
    <!-- 灯泡 L2（中下）与 L1（中上） -->
    <circle cx="180" cy="126" r="14" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
    <line x1="170" y1="116" x2="190" y2="136" stroke="#713f12" stroke-width="1.6"/>
    <line x1="190" y1="116" x2="170" y2="136" stroke="#713f12" stroke-width="1.6"/>
    <text x="180" y="154" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="800" fill="#0f172a">L₂</text>
    <circle cx="180" cy="48" r="14" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
    <line x1="170" y1="38" x2="190" y2="58" stroke="#713f12" stroke-width="1.6"/>
    <line x1="190" y1="38" x2="170" y2="58" stroke="#713f12" stroke-width="1.6"/>
    <text x="180" y="26" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="800" fill="#0f172a">L₁</text>
    <!-- 电表甲（左，并联测电源/L1/L2电压）与电表乙（右，串联在L1支路） -->
    <circle cx="72" cy="86" r="20" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2"/>
    <text x="72" y="92" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="15" font-weight="900" fill="#0369a1">甲</text>
    <circle cx="288" cy="86" r="20" fill="#dcfce7" stroke="#16a34a" stroke-width="2.2"/>
    <text x="288" y="92" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="15" font-weight="900" fill="#15803d">乙</text>
    <!-- 规范导线连接（L1与乙串联后再与L2并联；甲并联在两端） -->
    <polyline points="118,177 236,177" fill="none" stroke="#dc2626" stroke-width="2.2"/>
    <polyline points="288,177 318,177 318,126 194,126" fill="none" stroke="#dc2626" stroke-width="2.2"/>
    <polyline points="288,126 288,106" fill="none" stroke="#dc2626" stroke-width="2.2"/>
    <polyline points="288,66 288,48 194,48" fill="none" stroke="#dc2626" stroke-width="2.2"/>
    <polyline points="52,177 34,177 34,126 166,126" fill="none" stroke="#2563eb" stroke-width="2.2"/>
    <polyline points="130,126 130,48 166,48" fill="none" stroke="#2563eb" stroke-width="2.2"/>
    <!-- 甲表并联跨接 L2 两端（或一端接负极一端接正极右支路） -->
    <polyline points="72,126 72,106" fill="none" stroke="#2563eb" stroke-width="2"/>
    <polyline points="72,66 72,48 130,48" fill="none" stroke="#0284c7" stroke-width="2" stroke-dasharray="0"/>
    <!-- 修正：甲必须跨接在电源/L2异极之间才测电压！从右正极分支引至甲上端 -->
    <polyline points="72,66 72,30 144,30 144,12 318,12 318,126" fill="none" stroke="#dc2626" stroke-width="1.8"/>
  `);

  // Q10: 光敏电阻烟雾报警电路（激光→烟雾→R，R与R0串联，V测R，A测总电流）
  I["phy9-hy-q10"] = wrap(380, 210, `
    <rect width="380" height="210" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 激光发生器与烟雾 -->
    <rect x="16" y="64" width="66" height="44" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
    <text x="49" y="84" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#92400e">激光</text>
    <text x="49" y="99" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#92400e">发生器</text>
    <g stroke="#ef4444" stroke-width="2">
      <line x1="82" y1="74" x2="146" y2="74"/><line x1="82" y1="86" x2="146" y2="86"/><line x1="82" y1="98" x2="146" y2="98"/>
    </g>
    <ellipse cx="114" cy="96" rx="18" ry="12" fill="#cbd5e1" fill-opacity="0.88" stroke="#64748b" stroke-width="1.5"/>
    <text x="114" y="100" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="800" fill="#334155">烟雾</text>
    <!-- 电路主框 -->
    <rect x="160" y="34" width="186" height="140" fill="none" stroke="#0f172a" stroke-width="2"/>
    <!-- 光敏电阻 R（左竖边） -->
    <rect x="150" y="62" width="20" height="48" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
    <text x="142" y="128" font-family="Times New Roman, serif" font-size="14" font-weight="800" font-style="italic" fill="#1d4ed8">R</text>
    <!-- 电压表 V 并联在 R 两端 -->
    <polyline points="160,46 224,46 224,132 160,132" fill="none" stroke="#0284c7" stroke-width="1.8"/>
    <circle cx="224" cy="88" r="15" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
    <text x="224" y="93" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#0284c7">V</text>
    <!-- 底边：电流表 A 与定值电阻 R0 -->
    <circle cx="206" cy="174" r="14" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>
    <text x="206" y="179" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#16a34a">A</text>
    <rect x="256" y="164" width="48" height="20" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
    <text x="280" y="156" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="800" font-style="italic" fill="#92400e">R₀</text>
    <!-- 右边：电源与开关 S -->
    <rect x="334" y="64" width="24" height="24" fill="#fffdf9"/>
    <line x1="334" y1="70" x2="358" y2="70" stroke="#0f172a" stroke-width="2.2"/>
    <line x1="340" y1="80" x2="352" y2="80" stroke="#0f172a" stroke-width="3.6"/>
    <rect x="338" y="114" width="16" height="26" fill="#fffdf9"/>
    <circle cx="346" cy="116" r="2.5" fill="#0f172a"/><circle cx="346" cy="138" r="2.5" fill="#0f172a"/>
    <line x1="346" y1="116" x2="334" y2="134" stroke="#0f172a" stroke-width="2.2"/>
    <text x="362" y="132" font-family="Times New Roman, serif" font-size="13" font-weight="800" fill="#0f172a">S</text>
  `);

  // Q11: 静电现象四联图（甲复印 / 乙拖地链 / 丙导电轮胎 / 丁静电释放器）
  I["phy9-hy-q11"] = wrap(620, 165, `
    <rect width="620" height="165" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="10" y="10" width="144" height="145" rx="10" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.3"/>
    <rect x="34" y="54" width="96" height="58" rx="6" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <rect x="44" y="34" width="76" height="20" rx="3" fill="#ffffff" stroke="#0284c7" stroke-width="1.6"/>
    <text x="82" y="138" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#0369a1">甲 · 静电复印</text>

    <rect x="162" y="10" width="144" height="145" rx="10" fill="#fffbeb" stroke="#fde68a" stroke-width="1.3"/>
    <rect x="180" y="46" width="92" height="44" rx="16" fill="#fb923c" stroke="#c2410c" stroke-width="1.8"/>
    <circle cx="198" cy="96" r="10" fill="#1e293b"/><circle cx="252" cy="96" r="10" fill="#1e293b"/>
    <path d="M 272,82 L 284,114" stroke="#334155" stroke-width="2.6" stroke-dasharray="4 2"/>
    <line x1="172" y1="114" x2="296" y2="114" stroke="#64748b" stroke-width="2"/>
    <text x="234" y="138" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#b45309">乙 · 油罐车拖地铁链</text>

    <rect x="314" y="10" width="144" height="145" rx="10" fill="#f0fdf4" stroke="#bbf7d0" stroke-width="1.3"/>
    <line x1="386" y1="30" x2="386" y2="86" stroke="#475569" stroke-width="6"/>
    <circle cx="386" cy="92" r="22" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
    <circle cx="386" cy="92" r="9" fill="#cbd5e1"/>
    <line x1="326" y1="114" x2="446" y2="114" stroke="#64748b" stroke-width="2"/>
    <text x="386" y="138" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#15803d">丙 · 飞机导电轮胎</text>

    <rect x="466" y="10" width="144" height="145" rx="10" fill="#fef2f2" stroke="#fecaca" stroke-width="1.3"/>
    <rect x="532" y="54" width="12" height="60" fill="#94a3b8" stroke="#334155" stroke-width="1.5"/>
    <circle cx="538" cy="44" r="14" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>
    <text x="538" y="48" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10" font-weight="800" fill="#ffffff">触摸</text>
    <text x="538" y="138" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#b91c1c">丁 · 静电释放器</text>
  `);

  // Q13: 热与电综合四联图（甲撒盐 / 乙菜窖水 / 丙梳子吸纸屑 / 丁探究电阻因素）
  I["phy9-hy-q13"] = wrap(620, 165, `
    <rect width="620" height="165" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="10" y="10" width="144" height="145" rx="10" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.3"/>
    <rect x="24" y="88" width="116" height="28" rx="6" fill="#e2e8f0"/>
    <g fill="#ffffff" stroke="#0284c7" stroke-width="1"><circle cx="56" cy="64" r="3"/><circle cx="72" cy="74" r="3"/><circle cx="92" cy="62" r="3"/><circle cx="108" cy="76" r="3"/></g>
    <text x="82" y="44" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#0369a1">道路撒盐</text>
    <text x="82" y="138" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">甲 · 路面撒盐融雪</text>

    <rect x="162" y="10" width="144" height="145" rx="10" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.3"/>
    <ellipse cx="220" cy="86" rx="34" ry="18" fill="#7dd3fc" stroke="#0284c7" stroke-width="2"/>
    <text x="220" y="90" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#0369a1">水缸</text>
    <circle cx="276" cy="96" r="14" fill="#4ade80" stroke="#15803d" stroke-width="1.6"/>
    <text x="234" y="138" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">乙 · 冬天菜窖放水</text>

    <rect x="314" y="10" width="144" height="145" rx="10" fill="#fffbeb" stroke="#fde68a" stroke-width="1.3"/>
    <rect x="336" y="44" width="100" height="12" rx="3" fill="#f59e0b"/>
    <g stroke="#d97706" stroke-width="2.2">
      <line x1="344" y1="56" x2="344" y2="70"/><line x1="360" y1="56" x2="360" y2="70"/><line x1="376" y1="56" x2="376" y2="70"/>
      <line x1="392" y1="56" x2="392" y2="70"/><line x1="408" y1="56" x2="408" y2="70"/><line x1="424" y1="56" x2="424" y2="70"/>
    </g>
    <g fill="#ffffff" stroke="#64748b" stroke-width="1.2">
      <rect x="352" y="80" width="10" height="7"/><rect x="378" y="76" width="10" height="7"/><rect x="404" y="84" width="10" height="7"/>
    </g>
    <text x="386" y="138" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">丙 · 梳子吸轻小纸屑</text>

    <rect x="466" y="10" width="144" height="145" rx="10" fill="#fef2f2" stroke="#fecaca" stroke-width="1.3"/>
    <rect x="480" y="28" width="116" height="44" rx="4" fill="#fde68a" stroke="#b45309" stroke-width="1.6"/>
    <line x1="490" y1="40" x2="586" y2="40" stroke="#334155" stroke-width="1.5"/>
    <line x1="490" y1="52" x2="586" y2="52" stroke="#334155" stroke-width="3"/>
    <line x1="490" y1="64" x2="586" y2="64" stroke="#dc2626" stroke-width="1.5"/>
    <circle cx="508" cy="100" r="12" fill="#ffffff" stroke="#16a34a" stroke-width="1.8"/>
    <text x="508" y="104" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="800" fill="#16a34a">A</text>
    <rect x="546" y="92" width="38" height="16" rx="3" fill="#cbd5e1" stroke="#334155" stroke-width="1.4"/>
    <text x="538" y="138" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">丁 · 探究电阻影响因素</text>
  `);

  // Q14: 矿泉水瓶“空气大炮”三阶段示意
  I["phy9-hy-q14"] = wrap(560, 165, `
    <rect width="560" height="165" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 1: 拧紧压缩 -->
    <rect x="14" y="14" width="168" height="137" rx="10" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.3"/>
    <rect x="78" y="42" width="40" height="72" rx="10" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
    <rect x="88" y="30" width="20" height="12" rx="2" fill="#2563eb"/>
    <path d="M 62,82 Q 98,96 134,82" fill="none" stroke="#dc2626" stroke-width="2.2"/>
    <text x="98" y="136" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#334155">① 用力扭转瓶身</text>
    <!-- 2: 瓶盖冲飞 -->
    <rect x="196" y="14" width="168" height="137" rx="10" fill="#fffbeb" stroke="#fde68a" stroke-width="1.3"/>
    <rect x="260" y="54" width="40" height="62" rx="10" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
    <rect x="270" y="20" width="20" height="12" rx="2" fill="#2563eb"/>
    <path d="M 280,50 L 280,34 M 275,40 L 280,34 L 285,40" fill="none" stroke="#ea580c" stroke-width="2.4"/>
    <text x="280" y="136" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#334155">② 拧松瓶盖冲出</text>
    <!-- 3: 瓶口白气 -->
    <rect x="378" y="14" width="168" height="137" rx="10" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.3"/>
    <rect x="442" y="56" width="40" height="60" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
    <circle cx="454" cy="40" r="10" fill="#e2e8f0" opacity="0.85"/>
    <circle cx="470" cy="36" r="12" fill="#e2e8f0" opacity="0.85"/>
    <text x="462" y="136" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#334155">③ 瓶口出现白雾</text>
  `);

  // Q15: 自动测定油面高度装置（油箱/浮标/杠杆/变阻器R(a-b)/保护电阻R'/串联油量表）
  I["phy9-hy-q15"] = wrap(380, 230, `
    <rect width="380" height="230" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 油箱与油 -->
    <rect x="24" y="128" width="128" height="82" fill="#fef3c7" stroke="#b45309" stroke-width="2.4"/>
    <rect x="26" y="156" width="124" height="52" fill="#fde68a"/>
    <text x="88" y="198" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#92400e">油箱</text>
    <!-- 浮标与杠杆 -->
    <rect x="64" y="144" width="42" height="18" rx="4" fill="#fb923c" stroke="#9a3412" stroke-width="1.6"/>
    <text x="85" y="157" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10" font-weight="800" fill="#ffffff">浮标</text>
    <line x1="85" y1="144" x2="85" y2="108" stroke="#334155" stroke-width="2.4"/>
    <line x1="85" y1="108" x2="244" y2="108" stroke="#334155" stroke-width="3.2"/>
    <polygon points="164,108 156,124 172,124" fill="#475569"/>
    <!-- 弧形变阻器 R（上端 b，下端 a） -->
    <rect x="244" y="76" width="14" height="64" rx="3" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
    <text x="266" y="84" font-family="Times New Roman, serif" font-size="13" font-weight="800" font-style="italic" fill="#1d4ed8">b</text>
    <text x="266" y="140" font-family="Times New Roman, serif" font-size="13" font-weight="800" font-style="italic" fill="#1d4ed8">a</text>
    <text x="276" y="112" font-family="Times New Roman, serif" font-size="14" font-weight="800" font-style="italic" fill="#1d4ed8">R</text>
    <!-- 串联电路：保护电阻 R' + 油量表 + 电源 -->
    <polyline points="164,108 164,34 251,34 251,76" fill="none" stroke="#0f172a" stroke-width="2"/>
    <rect x="184" y="24" width="44" height="20" fill="#fde68a" stroke="#b45309" stroke-width="1.8"/>
    <text x="206" y="38" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="800" font-style="italic" fill="#78350f">R'</text>
    <polyline points="251,140 251,196 334,196 334,34 251,34" fill="none" stroke="#0f172a" stroke-width="2"/>
    <!-- 油量表（串联电流表） -->
    <circle cx="334" cy="112" r="22" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.2"/>
    <text x="334" y="116" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="800" fill="#15803d">油量表</text>
    <!-- 电源 -->
    <rect x="280" y="184" width="22" height="24" fill="#fffdf9"/>
    <line x1="286" y1="184" x2="286" y2="208" stroke="#0f172a" stroke-width="2.2"/>
    <line x1="296" y1="190" x2="296" y2="202" stroke="#0f172a" stroke-width="3.6"/>
  `);

  // Q16: 女孩捧热水杯（热传递）vs 男孩搓手（做功）
  I["phy9-hy-q16"] = wrap(360, 170, `
    <rect width="360" height="170" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 左：捧热水杯 -->
    <rect x="14" y="14" width="160" height="142" rx="10" fill="#fff1f2" stroke="#fecdd3" stroke-width="1.3"/>
    <circle cx="94" cy="48" r="14" fill="#fed7aa" stroke="#9a3412" stroke-width="1.6"/>
    <rect x="78" y="80" width="32" height="36" rx="4" fill="#fb7185" stroke="#be123c" stroke-width="1.8"/>
    <path d="M 88,74 Q 84,66 88,60 M 100,74 Q 96,66 100,60" fill="none" stroke="#ef4444" stroke-width="1.8"/>
    <text x="94" y="142" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#be123c">女孩捧热水杯</text>
    <!-- 右：用力搓手 -->
    <rect x="186" y="14" width="160" height="142" rx="10" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.3"/>
    <circle cx="266" cy="48" r="14" fill="#fed7aa" stroke="#9a3412" stroke-width="1.6"/>
    <ellipse cx="258" cy="96" rx="14" ry="10" fill="#fdba74" stroke="#9a3412" stroke-width="1.6"/>
    <ellipse cx="274" cy="96" rx="14" ry="10" fill="#fed7aa" stroke="#9a3412" stroke-width="1.6"/>
    <path d="M 244,78 L 288,78 M 244,114 L 288,114" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4 3"/>
    <text x="266" y="142" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#1d4ed8">男孩用力搓手</text>
  `);

  // Q18: “一拖三”车载充电线
  I["phy9-hy-q18"] = wrap(300, 175, `
    <rect width="300" height="175" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="134" y="128" width="32" height="32" rx="5" fill="#334155"/>
    <rect x="142" y="114" width="16" height="14" fill="#64748b"/>
    <path d="M 150,114 L 150,92 M 150,92 Q 70,92 66,62 M 150,92 L 150,62 M 150,92 Q 230,92 234,62" fill="none" stroke="#1e293b" stroke-width="3.2"/>
    <rect x="46" y="20" width="40" height="42" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
    <rect x="130" y="20" width="40" height="42" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
    <rect x="214" y="20" width="40" height="42" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
    <text x="66" y="45" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="800" fill="#1d4ed8">手机1</text>
    <text x="150" y="45" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="800" fill="#15803d">手机2</text>
    <text x="234" y="45" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="800" fill="#b45309">手机3</text>
  `);

  // Q19: PM2.5 净化器原理图（风扇 + 负电金属网B + 正电棉芯C + 静电发生器）
  I["phy9-hy-q19"] = wrap(440, 210, `
    <rect width="440" height="210" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 主通道壳体 -->
    <rect x="46" y="28" width="348" height="84" rx="10" fill="#f8fafc" stroke="#475569" stroke-width="2"/>
    <!-- 风扇 -->
    <rect x="64" y="42" width="48" height="56" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
    <text x="88" y="75" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#0369a1">风扇</text>
    <!-- 金属网 B（负电） -->
    <rect x="184" y="34" width="12" height="72" fill="#94a3b8" stroke="#334155" stroke-width="1.6"/>
    <text x="190" y="22" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#2563eb">B (-)</text>
    <!-- 带负电粒子向右移动箭头 -->
    <circle cx="242" cy="56" r="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
    <text x="242" y="60" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="900" fill="#1d4ed8">-</text>
    <circle cx="256" cy="84" r="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
    <text x="256" y="88" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="900" fill="#1d4ed8">-</text>
    <path d="M 210,70 L 284,70 M 276,65 L 284,70 L 276,75" fill="none" stroke="#2563eb" stroke-width="2"/>
    <!-- 正电棉芯 C -->
    <rect x="304" y="34" width="38" height="72" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
    <text x="323" y="22" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#dc2626">C (+)</text>
    <text x="323" y="74" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#b91c1c">棉芯</text>
    <!-- 下方电源/S1 与静电发生器/S2 -->
    <polyline points="88,98 88,162 146,162" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <text x="116" y="182" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#334155">电池 · S₁</text>
    <rect x="218" y="142" width="102" height="38" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
    <text x="269" y="165" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#92400e">静电发生器</text>
    <polyline points="190,106 190,162 218,162" fill="none" stroke="#2563eb" stroke-width="1.8"/>
    <polyline points="323,106 323,162 320,162" fill="none" stroke="#dc2626" stroke-width="1.8"/>
    <text x="204" y="154" font-family="Arial, sans-serif" font-size="12" font-weight="900" fill="#2563eb">-</text>
    <text x="332" y="144" font-family="Arial, sans-serif" font-size="12" font-weight="900" fill="#dc2626">+ (S₂)</text>
  `);

  // Q20: 高铁闸机示意 + 官方串联电路答案图（S1 + S2 + M 串联）
  I["phy9-hy-q20"] = wrap(320, 175, `
    <rect width="320" height="175" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="44" y="54" width="60" height="96" rx="8" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
    <rect x="216" y="54" width="60" height="96" rx="8" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
    <polygon points="104,76 156,92 156,126 104,138" fill="#ef4444" fill-opacity="0.72" stroke="#b91c1c" stroke-width="1.8"/>
    <polygon points="216,76 164,92 164,126 216,138" fill="#ef4444" fill-opacity="0.72" stroke="#b91c1c" stroke-width="1.8"/>
    <rect x="226" y="24" width="40" height="24" rx="4" fill="#38bdf8" stroke="#0369a1" stroke-width="1.6"/>
    <text x="246" y="40" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="9.5" font-weight="800" fill="#ffffff">人脸S₂</text>
    <rect x="54" y="64" width="40" height="22" rx="4" fill="#4ade80" stroke="#15803d" stroke-width="1.4"/>
    <text x="74" y="79" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="9.5" font-weight="800" fill="#ffffff">证S₁</text>
    <text x="160" y="166" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#334155">身份证 S₁ 与人脸 S₂ 同时符合才开门</text>
  `);
  I["phy9-hy-q20-ans"] = wrap(340, 180, `
    <rect width="340" height="180" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="50" y="44" width="240" height="96" fill="none" stroke="#0f172a" stroke-width="2.2"/>
    <!-- 底边电源框 -->
    <rect x="136" y="126" width="68" height="28" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
    <text x="170" y="144" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#78350f">电源</text>
    <!-- 顶边串联：S1、S2、电动机 M -->
    <rect x="78" y="34" width="34" height="20" fill="#fffdf9"/>
    <circle cx="80" cy="44" r="3" fill="#0f172a"/><circle cx="110" cy="44" r="3" fill="#0f172a"/>
    <line x1="80" y1="44" x2="106" y2="30" stroke="#dc2626" stroke-width="2.2"/>
    <text x="95" y="24" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="800" fill="#dc2626">S₁</text>

    <rect x="148" y="34" width="34" height="20" fill="#fffdf9"/>
    <circle cx="150" cy="44" r="3" fill="#0f172a"/><circle cx="180" cy="44" r="3" fill="#0f172a"/>
    <line x1="150" y1="44" x2="176" y2="30" stroke="#dc2626" stroke-width="2.2"/>
    <text x="165" y="24" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="800" fill="#dc2626">S₂</text>

    <circle cx="242" cy="44" r="16" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2"/>
    <text x="242" y="49" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#1d4ed8">M</text>
  `);

  // Q21: 官方标准答案图（干路 S1，上支路 L，下支路 S2 + M 并联）
  I["phy9-hy-q21-ans"] = wrap(360, 200, `
    <rect width="360" height="200" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 外框与并联双支路 -->
    <polyline points="56,162 56,96 126,96" fill="none" stroke="#0f172a" stroke-width="2.2"/>
    <polyline points="126,44 294,44 294,162 56,162" fill="none" stroke="#0f172a" stroke-width="2.2"/>
    <polyline points="126,44 126,108 294,108" fill="none" stroke="#0f172a" stroke-width="2.2"/>
    <!-- 干路开关 S1（左侧竖直段） -->
    <rect x="46" y="112" width="20" height="32" fill="#fffdf9"/>
    <circle cx="56" cy="114" r="3" fill="#0f172a"/><circle cx="56" cy="142" r="3" fill="#0f172a"/>
    <line x1="56" y1="142" x2="42" y2="118" stroke="#dc2626" stroke-width="2.2"/>
    <text x="34" y="132" text-anchor="end" font-family="Times New Roman, serif" font-size="13" font-weight="800" fill="#dc2626">S₁</text>
    <!-- 上支路灯泡 L -->
    <circle cx="210" cy="44" r="14" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
    <line x1="200" y1="34" x2="220" y2="54" stroke="#713f12" stroke-width="1.6"/>
    <line x1="220" y1="34" x2="200" y2="54" stroke="#713f12" stroke-width="1.6"/>
    <text x="210" y="24" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="800" fill="#0f172a">L</text>
    <!-- 下支路 S2 与电动机 M -->
    <rect x="152" y="98" width="32" height="20" fill="#fffdf9"/>
    <circle cx="154" cy="108" r="3" fill="#0f172a"/><circle cx="182" cy="108" r="3" fill="#0f172a"/>
    <line x1="154" y1="108" x2="178" y2="94" stroke="#dc2626" stroke-width="2.2"/>
    <text x="168" y="88" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="800" fill="#dc2626">S₂</text>
    <circle cx="242" cy="108" r="15" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2"/>
    <text x="242" y="113" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#1d4ed8">M</text>
    <!-- 底部电源 -->
    <rect x="142" y="148" width="68" height="28" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
    <text x="176" y="166" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#78350f">电源</text>
  `);

  // Q22: 旋钮式电阻箱面板（0×1000 + 6×100 + 5×10 + 5×1 = 655Ω）
  function dial(cx, cy, mult, val) {
    return `
      <circle cx="${cx}" cy="${cy}" r="28" fill="#ffffff" stroke="#334155" stroke-width="2"/>
      <circle cx="${cx}" cy="${cy}" r="14" fill="#e2e8f0" stroke="#475569" stroke-width="1.6"/>
      <text x="${cx}" y="${cy + 23}" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="900" fill="#dc2626">${val}</text>
      <polygon points="${cx},${cy + 30} ${cx - 5},${cy + 38} ${cx + 5},${cy + 38}" fill="#dc2626"/>
      <text x="${cx}" y="${cy + 50}" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">${mult}</text>
    `;
  }
  I["phy9-hy-q22"] = wrap(280, 235, `
    <rect width="280" height="235" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.8"/>
    <circle cx="84" cy="22" r="7" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.6"/>
    <text x="64" y="27" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#0f172a">A</text>
    <circle cx="196" cy="22" r="7" fill="#334155" stroke="#0f172a" stroke-width="1.6"/>
    <text x="212" y="27" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#0f172a">B</text>
    <rect x="26" y="38" width="228" height="184" rx="10" fill="#fefce8" stroke="#b45309" stroke-width="2"/>
    ${dial(88, 76, "×1000", "0")}
    ${dial(192, 76, "×100", "6")}
    ${dial(88, 162, "×10", "5")}
    ${dial(192, 162, "×1", "5")}
  `);

  // Q24: 酒精测试仪（甲：串联电路 U=3V, Rp, R0=50Ω, V测R0 + 乙：电压表0~3V指2V）
  I["phy9-hy-q24"] = wrap(600, 210, `
    <rect width="600" height="210" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 甲：电路图 -->
    <rect x="12" y="12" width="280" height="186" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <rect x="44" y="64" width="214" height="94" fill="none" stroke="#0f172a" stroke-width="2"/>
    <!-- 传感器 Rp 与 报警器 R0 -->
    <rect x="66" y="54" width="60" height="20" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
    <text x="96" y="46" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="800" font-style="italic" fill="#1d4ed8">Rp (传感器)</text>
    <rect x="172" y="54" width="60" height="20" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
    <text x="202" y="46" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="800" font-style="italic" fill="#92400e">R₀ (50Ω)</text>
    <!-- V 并联在 R0 两端 -->
    <polyline points="160,64 160,114 244,114 244,64" fill="none" stroke="#0284c7" stroke-width="1.8"/>
    <circle cx="202" cy="114" r="14" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
    <text x="202" y="119" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#0284c7">V</text>
    <!-- 电源与开关 -->
    <text x="150" y="176" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#334155">电源 U = 3V · 开关 S</text>
    <text x="152" y="192" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#0f172a">甲</text>

    <!-- 乙：电压表表盘（接 - 与 3，指针指 2V） -->
    <rect x="306" y="12" width="282" height="186" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
    <path d="M 358,128 A 88,88 0 0 1 534,128" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
    <g font-family="Arial, sans-serif" font-size="11" font-weight="800" fill="#0f172a" text-anchor="middle">
      <text x="366" y="122">0</text><text x="412" y="68">1</text><text x="480" y="68">2</text><text x="526" y="122">3</text>
      <text x="352" y="108" fill="#64748b" font-size="10">0</text><text x="404" y="50" fill="#64748b" font-size="10">5</text>
      <text x="488" y="50" fill="#64748b" font-size="10">10</text><text x="540" y="108" fill="#64748b" font-size="10">15</text>
    </g>
    <!-- 指针精确指向 2V (60°方向右上) -->
    <line x1="446" y1="128" x2="480" y2="74" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>
    <circle cx="446" cy="128" r="5" fill="#0f172a"/>
    <text x="446" y="108" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="900" fill="#0284c7">V</text>
    <!-- 三个接线柱（- 和 3 已接入） -->
    <circle cx="386" cy="162" r="7" fill="#0f172a"/><text x="386" y="182" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="800">-</text>
    <circle cx="446" cy="162" r="7" fill="#dc2626"/><text x="446" y="182" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="800" fill="#dc2626">3</text>
    <circle cx="510" cy="162" r="7" fill="#cbd5e1" stroke="#64748b" stroke-width="1.4"/><text x="510" y="182" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#64748b">15</text>
    <text x="446" y="194" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">乙</text>
  `);

  // Q25: 水沸腾实验（甲：电热水壶 + 温度计放大82℃ + 乙：a、b 沸腾98℃及先快后慢降温曲线）
  I["phy9-hy-q25"] = wrap(620, 225, `
    <rect width="620" height="225" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 甲：电热水壶 + 82℃放大镜 -->
    <rect x="12" y="12" width="246" height="200" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <rect x="34" y="114" width="84" height="74" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
    <rect x="36" y="140" width="80" height="46" fill="#7dd3fc" opacity="0.7"/>
    <rect x="74" y="48" width="6" height="122" rx="2" fill="#ffffff" stroke="#334155" stroke-width="1.2"/>
    <circle cx="77" cy="170" r="4" fill="#ef4444"/>
    <!-- 右侧放大圈（80~90℃，液柱至 82℃） -->
    <circle cx="192" cy="100" r="52" fill="#ffffff" stroke="#0284c7" stroke-width="2.2"/>
    <rect x="186" y="56" width="12" height="88" rx="4" fill="#f1f5f9" stroke="#475569" stroke-width="1.3"/>
    <rect x="188" y="108" width="8" height="36" fill="#ef4444"/>
    <g stroke="#0f172a" stroke-width="1.1">
      <line x1="172" y1="68" x2="186" y2="68" stroke-width="1.6"/>
      <line x1="179" y1="73" x2="186" y2="73"/><line x1="179" y1="78" x2="186" y2="78"/><line x1="179" y1="83" x2="186" y2="83"/><line x1="179" y1="88" x2="186" y2="88"/>
      <line x1="175" y1="93" x2="186" y2="93" stroke-width="1.4"/>
      <line x1="179" y1="98" x2="186" y2="98"/><line x1="179" y1="103" x2="186" y2="103"/><line x1="179" y1="108" x2="186" y2="108"/><line x1="179" y1="113" x2="186" y2="113"/>
      <line x1="172" y1="118" x2="186" y2="118" stroke-width="1.6"/>
    </g>
    <text x="164" y="72" text-anchor="end" font-family="Arial, sans-serif" font-size="11" font-weight="800" fill="#0f172a">90</text>
    <text x="164" y="122" text-anchor="end" font-family="Arial, sans-serif" font-size="11" font-weight="800" fill="#0f172a">80</text>
    <text x="135" y="202" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#0f172a">甲</text>

    <!-- 乙：a、b 温度-时间曲线 -->
    <rect x="270" y="12" width="338" height="200" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
    <line x1="316" y1="170" x2="588" y2="170" stroke="#0f172a" stroke-width="2"/>
    <line x1="316" y1="170" x2="316" y2="28" stroke="#0f172a" stroke-width="2"/>
    <text x="294" y="34" font-family="Arial, sans-serif" font-size="11" font-weight="800" fill="#0f172a">t/℃</text>
    <text x="564" y="188" font-family="Arial, sans-serif" font-size="11" font-weight="800" fill="#0f172a">t/min</text>
    <g font-family="Arial, sans-serif" font-size="10" fill="#334155" text-anchor="end">
      <text x="308" y="174">0</text><text x="308" y="148">20</text><text x="308" y="122">40</text>
      <text x="308" y="96">60</text><text x="308" y="70">80</text><text x="308" y="44">100</text>
    </g>
    <g font-family="Arial, sans-serif" font-size="10" fill="#334155" text-anchor="middle">
      <text x="386" y="185">10</text><text x="456" y="185">20</text><text x="526" y="185">30</text>
    </g>
    <!-- b 曲线（快沸腾+快降温，红色） -->
    <path d="M 316,92 L 342,43 L 421,43 Q 456,104 526,144" fill="none" stroke="#dc2626" stroke-width="2.5"/>
    <text x="356" y="37" font-family="Arial, sans-serif" font-size="13" font-weight="900" fill="#dc2626">b</text>
    <!-- a 曲线（慢沸腾+慢降温，蓝色） -->
    <path d="M 316,92 L 421,43 L 491,43 Q 526,92 566,114" fill="none" stroke="#2563eb" stroke-width="2.5"/>
    <text x="466" y="37" font-family="Arial, sans-serif" font-size="13" font-weight="900" fill="#1d4ed8">a</text>
    <text x="444" y="202" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#0f172a">乙（沸腾与降温对比曲线）</text>
  `);

  // Q26: 并联电路电流规律（甲电路 + 乙实物测干路C） + Q26-ans 改线答案图
  function q26Svg(withFix) {
    return wrap(600, 210, `
      <rect width="600" height="210" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
      <!-- 甲：电路图 A/B/C -->
      <rect x="12" y="12" width="236" height="186" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
      <rect x="44" y="42" width="168" height="122" fill="none" stroke="#0f172a" stroke-width="2"/>
      <line x1="44" y1="98" x2="212" y2="98" stroke="#0f172a" stroke-width="2"/>
      <circle cx="128" cy="42" r="12" fill="#fde047" stroke="#ca8a04" stroke-width="1.8"/>
      <text x="128" y="24" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="800">L₁</text>
      <circle cx="128" cy="98" r="12" fill="#fde047" stroke="#ca8a04" stroke-width="1.8"/>
      <text x="128" y="82" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="800">L₂</text>
      <text x="72" y="36" font-family="Arial, sans-serif" font-size="12" font-weight="900" fill="#dc2626">A</text>
      <text x="72" y="92" font-family="Arial, sans-serif" font-size="12" font-weight="900" fill="#2563eb">B</text>
      <text x="32" y="138" font-family="Arial, sans-serif" font-size="12" font-weight="900" fill="#15803d">C</text>
      <text x="128" y="188" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#0f172a">甲</text>

      <!-- 乙：实物连线（或含官方红色改线方案） -->
      <rect x="260" y="12" width="328" height="186" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
      <!-- 电源、开关、电流表、L2、L1 -->
      <rect x="282" y="142" width="76" height="24" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
      <text x="320" y="158" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="800" fill="#78350f">- 电源 +</text>
      <rect x="442" y="144" width="54" height="20" rx="4" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>
      <text x="469" y="158" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="700">开关</text>
      <!-- 电流表 -->
      <rect x="284" y="66" width="56" height="42" rx="6" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>
      <text x="312" y="88" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="900" fill="#15803d">A</text>
      <text x="296" y="103" font-family="Arial, sans-serif" font-size="9.5" font-weight="800">-</text>
      <text x="322" y="103" font-family="Arial, sans-serif" font-size="9.5" font-weight="800" fill="#dc2626">0.6</text>
      <!-- L1(上) 与 L2(下) -->
      <circle cx="468" cy="48" r="14" fill="#fde047" stroke="#ca8a04" stroke-width="1.8"/>
      <text x="468" y="52" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="800">L₁</text>
      <circle cx="468" cy="100" r="14" fill="#fde047" stroke="#ca8a04" stroke-width="1.8"/>
      <text x="468" y="104" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="800">L₂</text>
      <!-- 导线 -->
      <polyline points="358,154 442,154" fill="none" stroke="#0f172a" stroke-width="2"/>
      <polyline points="496,154 532,154 532,100 482,100" fill="none" stroke="#0f172a" stroke-width="2"/>
      <polyline points="532,100 532,48 482,48" fill="none" stroke="#0f172a" stroke-width="2"/>
      <polyline points="282,154 274,154 274,104 294,104" fill="none" stroke="#0f172a" stroke-width="2"/>
      <polyline points="326,104 454,104" fill="none" stroke="#0f172a" stroke-width="2"/>
      <!-- L1左到L2左原线 -->
      <polyline points="454,48 424,48 424,104" fill="none" stroke="${withFix ? "#94a3b8" : "#0f172a"}" stroke-width="2"/>
      ${withFix ? `
        <!-- 原线上画红×，改接红线从 L1 左端到电流表“-”柱 -->
        <line x1="416" y1="68" x2="432" y2="84" stroke="#dc2626" stroke-width="3"/>
        <line x1="432" y1="68" x2="416" y2="84" stroke="#dc2626" stroke-width="3"/>
        <path d="M 454,48 Q 360,26 296,104" fill="none" stroke="#dc2626" stroke-width="2.6"/>
        <text x="424" y="188" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#dc2626">官方改线答图：L₁左端改接电流表“-”柱</text>
      ` : `
        <text x="424" y="188" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#0f172a">乙（当前测干路 C 处电流）</text>
      `}
    `);
  }
  I["phy9-hy-q26"] = q26Svg(false);
  I["phy9-hy-q26-ans"] = q26Svg(true);

  // Q27: 电流与电阻关系（甲实物 + 乙电流表0.40A + 丙I-1/R图像） + Q27-ans 三根红线补连答案图
  function q27Svg(withAns) {
    return wrap(640, 220, `
      <rect width="640" height="220" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
      <!-- 甲：实物连线 -->
      <rect x="10" y="12" width="246" height="196" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
      <rect x="26" y="150" width="66" height="24" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
      <text x="59" y="166" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10" font-weight="800">- 3V电源 +</text>
      <rect x="114" y="152" width="44" height="20" rx="4" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>
      <text x="136" y="166" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10" font-weight="700">开关</text>
      <!-- 电流表、定值电阻 R、电压表、滑阻(A/B) -->
      <circle cx="48" cy="54" r="16" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.8"/>
      <text x="48" y="59" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="900" fill="#15803d">A</text>
      <rect x="104" y="44" width="46" height="20" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="127" y="58" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="800" fill="#1d4ed8">R</text>
      <circle cx="212" cy="54" r="16" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
      <text x="212" y="59" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="900" fill="#0369a1">V</text>
      <!-- 滑动变阻器 A/B -->
      <rect x="172" y="110" width="70" height="22" rx="3" fill="#fde68a" stroke="#b45309" stroke-width="1.8"/>
      <text x="176" y="144" font-family="Arial, sans-serif" font-size="11" font-weight="800" fill="#b45309">A</text>
      <text x="234" y="144" font-family="Arial, sans-serif" font-size="11" font-weight="800" fill="#b45309">B</text>
      <path d="M 196,96 L 196,110 M 192,104 L 196,110 L 200,104" fill="none" stroke="#0f172a" stroke-width="1.8"/>
      <text x="196" y="92" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="800">P</text>
      <!-- 原有黑线 -->
      <polyline points="26,162 20,162 20,54 32,54" fill="none" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="64" y1="54" x2="104" y2="54" stroke="#0f172a" stroke-width="1.8"/>
      <polyline points="150,54 166,54 166,98 196,98" fill="none" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="92" y1="162" x2="114" y2="162" stroke="#0f172a" stroke-width="1.8"/>
      ${withAns ? `
        <!-- 官方补连三条红线：开关→B，V 并联 R 两端 -->
        <polyline points="158,162 238,162 238,132" fill="none" stroke="#dc2626" stroke-width="2.4"/>
        <path d="M 104,44 Q 140,18 202,40" fill="none" stroke="#dc2626" stroke-width="2"/>
        <path d="M 150,44 Q 180,28 220,40" fill="none" stroke="#dc2626" stroke-width="2"/>
        <text x="133" y="198" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#dc2626">官方答图：开关接B、V并接R</text>
      ` : `
        <text x="133" y="198" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">甲（待补连电路）</text>
      `}

      <!-- 乙：电流表 0~0.6A 指针正指 0.40A -->
      <rect x="266" y="12" width="166" height="196" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
      <path d="M 284,124 A 65,65 0 0 1 414,124" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
      <g font-family="Arial, sans-serif" font-size="9.5" font-weight="800" fill="#0f172a" text-anchor="middle">
        <text x="292" y="118">0</text><text x="322" y="76">0.2</text><text x="372" y="76">0.4</text><text x="406" y="118">0.6</text>
      </g>
      <line x1="349" y1="124" x2="372" y2="80" stroke="#dc2626" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="349" cy="124" r="4" fill="#0f172a"/>
      <text x="349" y="106" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="900" fill="#16a34a">A</text>
      <text x="349" y="154" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#15803d">接 0~0.6A：0.40A</text>
      <text x="349" y="198" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">乙</text>

      <!-- 丙：I - 1/R 直线图像 -->
      <rect x="442" y="12" width="188" height="196" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
      <line x1="474" y1="164" x2="618" y2="164" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="474" y1="164" x2="474" y2="30" stroke="#0f172a" stroke-width="1.8"/>
      <text x="458" y="34" font-family="Arial, sans-serif" font-size="10" font-weight="800">I/A</text>
      <text x="580" y="182" font-family="Arial, sans-serif" font-size="9.5" font-weight="800">1/R(Ω⁻¹)</text>
      <g font-family="Arial, sans-serif" font-size="9" fill="#334155" text-anchor="end">
        <text x="468" y="140">0.1</text><text x="468" y="116">0.2</text><text x="468" y="92">0.3</text><text x="468" y="68">0.4</text>
      </g>
      <g font-family="Arial, sans-serif" font-size="9" fill="#334155" text-anchor="middle">
        <text x="504" y="175">0.05</text><text x="534" y="175">0.10</text><text x="564" y="175">0.15</text><text x="594" y="175">0.20</text>
      </g>
      <!-- 过原点直线 (0,0) → (0.20, 0.40) -->
      <line x1="474" y1="164" x2="594" y2="68" stroke="#2563eb" stroke-width="2.4"/>
      <g fill="#dc2626">
        <circle cx="498" cy="145" r="2.8"/><circle cx="504" cy="140" r="2.8"/><circle cx="514" cy="130" r="2.8"/>
        <circle cx="534" cy="116" r="2.8"/><circle cx="594" cy="68" r="2.8"/>
      </g>
      <text x="536" y="198" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">丙（I - 1/R 图像）</text>
    `);
  }
  I["phy9-hy-q27"] = q27Svg(false);
  I["phy9-hy-q27-ans"] = q27Svg(true);
})();