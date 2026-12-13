/**
 * 泉城学库 PRO · 2026年11月济南市历城区八年级期中物理真题 1:1 全彩护眼矢量图示库（31幅）
 * 涵盖全卷刻度尺、次声波/超声波、水下折射光路、透镜光路、无人快递车 s-t 图、机械停表、故宫乾清宫金匾与官方作图答案
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function wrap(w, h, inner) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="2026.11历城八上期中物理1:1矢量图">${inner}</svg>`;
  }

  // Q1 四选项：厚刻度尺测木块（B 最规范：刻度边紧贴棱边且对齐0）
  function lcRuler(mode) {
    let r = "";
    if (mode === "A") {
      r = `<rect x="44" y="84" width="176" height="30" rx="3" fill="#fde68a" stroke="#b45309" stroke-width="1.8"/>
        <line x1="60" y1="114" x2="60" y2="102" stroke="#78350f" stroke-width="1.4"/><line x1="114" y1="114" x2="114" y2="102" stroke="#78350f" stroke-width="1.4"/><line x1="168" y1="114" x2="168" y2="102" stroke="#78350f" stroke-width="1.4"/>
        <text x="128" y="132" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="700" fill="#b91c1c">刻度远离棱边</text>`;
    } else if (mode === "B") {
      r = `<polygon points="44,82 220,82 226,112 50,112" fill="#fde68a" stroke="#b45309" stroke-width="1.8"/>
        <line x1="56" y1="82" x2="58" y2="96" stroke="#78350f" stroke-width="1.5"/><line x1="110" y1="82" x2="112" y2="96" stroke="#78350f" stroke-width="1.5"/><line x1="164" y1="82" x2="166" y2="96" stroke="#78350f" stroke-width="1.5"/>
        <text x="58" y="108" font-size="10" font-weight="800" fill="#78350f">0cm</text><text x="112" y="108" font-size="10" font-weight="800" fill="#78350f">1</text><text x="166" y="108" font-size="10" font-weight="800" fill="#78350f">2</text>
        <text x="128" y="132" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="700" fill="#15803d">斜贴紧靠测边 + 对齐0</text>`;
    } else if (mode === "C") {
      r = `<rect x="40" y="92" width="180" height="24" rx="2" fill="#fde68a" stroke="#b45309" stroke-width="1.8"/>
        <text x="128" y="132" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="700" fill="#b91c1c">未贴紧测量棱边</text>`;
    } else {
      r = `<g transform="rotate(-12 128 96)"><rect x="44" y="82" width="176" height="28" rx="3" fill="#fde68a" stroke="#b45309" stroke-width="1.8"/></g>
        <text x="128" y="132" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="700" fill="#b91c1c">刻度尺倾斜未平行</text>`;
    }
    return wrap(256, 144, `
      <rect width="256" height="144" rx="12" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
      <polygon points="56,46 72,34 186,34 170,46" fill="#fed7aa" stroke="#9a3412" stroke-width="1.6"/>
      <polygon points="170,46 186,34 186,70 170,82" fill="#ea580c" stroke="#9a3412" stroke-width="1.6"/>
      <rect x="56" y="46" width="114" height="36" fill="#fdba74" stroke="#9a3412" stroke-width="1.8"/>
      ${r}
    `);
  }
  I["phy8-lc-q1-a"] = lcRuler("A");
  I["phy8-lc-q1-b"] = lcRuler("B");
  I["phy8-lc-q1-c"] = lcRuler("C");
  I["phy8-lc-q1-d"] = lcRuler("D");

  // Q2: 护城河游船与石桥柳树
  I["phy8-lc-q2"] = wrap(330, 185, `
    <rect width="330" height="185" rx="14" fill="#e0f2fe" stroke="#bae6fd" stroke-width="1.4"/>
    <rect x="0" y="106" width="330" height="79" fill="#7dd3fc" opacity="0.65"/>
    <!-- 拱形石桥 -->
    <path d="M 18,106 Q 165,48 312,106 L 312,116 L 236,116 Q 165,78 94,116 L 18,116 Z" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
    <!-- 游船与游客 -->
    <path d="M 96,136 L 224,136 L 208,154 L 112,154 Z" fill="#b45309" stroke="#78350f" stroke-width="1.8"/>
    <rect x="122" y="118" width="76" height="18" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
    <circle cx="144" cy="127" r="4.5" fill="#2563eb"/><circle cx="164" cy="127" r="4.5" fill="#ec4899"/>
    <path d="M 234,144 L 274,144 M 266,139 L 274,144 L 266,149" fill="none" stroke="#dc2626" stroke-width="2.2"/>
    <text x="165" y="174" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#0369a1">济南护城河游船驶过石桥</text>
  `);

  // Q3: 声波应用四联图（甲声呐 / 乙清洗 / 丙B超 / 丁火山次声波）
  I["phy8-lc-q3"] = wrap(620, 155, `
    <rect width="620" height="155" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="10" y="10" width="144" height="135" rx="10" fill="#f0f9ff" stroke="#bae6fd"/>
    <path d="M 48,46 L 116,46 L 108,58 L 56,58 Z" fill="#2563eb"/>
    <path d="M 68,68 Q 82,76 96,68 M 60,82 Q 82,92 104,82" fill="none" stroke="#0284c7" stroke-width="2"/>
    <ellipse cx="82" cy="104" rx="14" ry="6" fill="#fb923c"/>
    <text x="82" y="134" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#0369a1">甲 · 声呐探鱼</text>

    <rect x="162" y="10" width="144" height="135" rx="10" fill="#ecfdf5" stroke="#a7f3d0"/>
    <rect x="186" y="42" width="96" height="62" rx="10" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
    <circle cx="216" cy="72" r="14" fill="none" stroke="#1e293b" stroke-width="2.6"/><circle cx="252" cy="72" r="14" fill="none" stroke="#1e293b" stroke-width="2.6"/>
    <line x1="230" y1="72" x2="238" y2="72" stroke="#1e293b" stroke-width="2.6"/>
    <text x="234" y="134" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#15803d">乙 · 超声洗眼镜</text>

    <rect x="314" y="10" width="144" height="135" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <rect x="342" y="30" width="88" height="76" rx="8" fill="#0f172a"/>
    <path d="M 356,94 A 40,40 0 0 1 416,94 L 386,44 Z" fill="#475569"/>
    <circle cx="386" cy="74" r="10" fill="#e2e8f0"/>
    <text x="386" y="134" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#334155">丙 · B超产检</text>

    <rect x="466" y="10" width="144" height="135" rx="10" fill="#fef2f2" stroke="#fecaca"/>
    <polygon points="484,112 522,56 554,56 592,112" fill="#78350f"/>
    <path d="M 526,56 Q 538,24 550,56" fill="#f97316"/>
    <circle cx="538" cy="30" r="12" fill="#94a3b8" opacity="0.8"/>
    <text x="538" y="134" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#b91c1c">丁 · 火山爆发次声</text>
  `);

  // Q5: 墨子小孔成像倒立实像
  I["phy8-lc-q5"] = wrap(360, 175, `
    <rect width="360" height="175" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="50" y="96" width="14" height="44" rx="2" fill="#fb7185" stroke="#be123c" stroke-width="1.5"/>
    <path d="M 57,94 Q 48,76 57,58 Q 66,76 57,94 Z" fill="#facc15" stroke="#ea580c" stroke-width="1.5"/>
    <!-- 小孔挡板 -->
    <rect x="174" y="30" width="10" height="54" fill="#334155"/><rect x="174" y="94" width="10" height="54" fill="#334155"/>
    <text x="179" y="24" text-anchor="middle" font-size="11" font-weight="800">小孔</text>
    <!-- 光屏与倒立烛焰像 -->
    <rect x="296" y="34" width="10" height="114" fill="#e2e8f0" stroke="#475569" stroke-width="1.6"/>
    <path d="M 294,86 Q 285,104 294,122 Q 303,104 294,86 Z" fill="#f59e0b" opacity="0.85"/>
    <!-- 交叉直线光路 -->
    <line x1="57" y1="58" x2="294" y2="122" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4 2"/>
    <line x1="57" y1="94" x2="294" y2="86" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="4 2"/>
    <text x="180" y="166" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#334155">墨子小孔成像（光沿直线传播成倒立实像）</text>
  `);

  // Q6: 水杯竖直刻度尺 + 四光路选项 A/B/C/D（C 正确：水→空气远离法线）
  I["phy8-lc-q6-photo"] = wrap(240, 170, `
    <rect width="240" height="170" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="64" y="42" width="112" height="106" rx="6" fill="#f8fafc" stroke="#475569" stroke-width="2"/>
    <rect x="66" y="88" width="108" height="58" fill="#bae6fd" opacity="0.65"/>
    <rect x="108" y="22" width="24" height="122" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
    <g stroke="#78350f" stroke-width="1.3">
      <line x1="108" y1="36" x2="120" y2="36"/><line x1="108" y1="56" x2="120" y2="56"/><line x1="108" y1="76" x2="120" y2="76"/>
      <line x1="108" y1="96" x2="120" y2="96"/><line x1="108" y1="108" x2="120" y2="108"/><line x1="108" y1="120" x2="120" y2="120"/><line x1="108" y1="132" x2="120" y2="132"/>
    </g>
    <text x="120" y="163" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="800" fill="#0369a1">水下刻度看起来更密集</text>
  `);
  function q6Ray(mode) {
    let seg = "";
    if (mode === "A") {
      seg = `<line x1="48" y1="22" x2="112" y2="66" stroke="#2563eb" stroke-width="2.4"/><polygon points="84,47 72,44 79,36" fill="#2563eb"/>
             <line x1="112" y1="66" x2="144" y2="118" stroke="#2563eb" stroke-width="2.4"/><polygon points="130,96 121,88 130,84" fill="#2563eb"/>`;
    } else if (mode === "B") {
      seg = `<line x1="82" y1="18" x2="112" y2="66" stroke="#2563eb" stroke-width="2.4"/><polygon points="99,45 90,38 98,33" fill="#2563eb"/>
             <line x1="112" y1="66" x2="184" y2="108" stroke="#2563eb" stroke-width="2.4"/><polygon points="154,90 142,88 147,80" fill="#2563eb"/>`;
    } else if (mode === "C") {
      // 水→空气，远离法线（正确）
      seg = `<line x1="146" y1="118" x2="112" y2="66" stroke="#dc2626" stroke-width="2.4"/><polygon points="126,88 128,100 136,94" fill="#dc2626"/>
             <line x1="112" y1="66" x2="40" y2="28" stroke="#dc2626" stroke-width="2.4"/><polygon points="68,43 76,52 80,43" fill="#dc2626"/>`;
    } else {
      seg = `<line x1="176" y1="108" x2="112" y2="66" stroke="#dc2626" stroke-width="2.4"/><polygon points="140,84 146,94 152,86" fill="#dc2626"/>
             <line x1="112" y1="66" x2="86" y2="18" stroke="#dc2626" stroke-width="2.4"/><polygon points="97,38 98,50 106,45" fill="#dc2626"/>`;
    }
    return wrap(224, 132, `
      <rect width="224" height="132" rx="12" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
      <rect x="12" y="66" width="200" height="56" fill="#bae6fd" opacity="0.6"/>
      <line x1="12" y1="66" x2="212" y2="66" stroke="#0284c7" stroke-width="2"/>
      <line x1="112" y1="12" x2="112" y2="122" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 3"/>
      <text x="20" y="54" font-size="11" font-weight="700" fill="#334155">空气</text>
      <text x="20" y="86" font-size="11" font-weight="700" fill="#0369a1">水</text>
      ${seg}
    `);
  }
  I["phy8-lc-q6-a"] = q6Ray("A");
  I["phy8-lc-q6-b"] = q6Ray("B");
  I["phy8-lc-q6-c"] = q6Ray("C");
  I["phy8-lc-q6-d"] = q6Ray("D");

  // Q7: 大明湖荷花倒影
  I["phy8-lc-q7"] = wrap(300, 175, `
    <rect width="300" height="175" rx="14" fill="#e0f2fe" stroke="#bae6fd" stroke-width="1.4"/>
    <rect x="0" y="96" width="300" height="79" fill="#7dd3fc" opacity="0.62"/>
    <line x1="0" y1="96" x2="300" y2="96" stroke="#0284c7" stroke-width="2"/>
    <line x1="150" y1="54" x2="150" y2="96" stroke="#15803d" stroke-width="3"/>
    <ellipse cx="150" cy="48" rx="22" ry="14" fill="#f472b6" stroke="#be185d" stroke-width="1.6"/>
    <ellipse cx="150" cy="144" rx="22" ry="14" fill="#f472b6" opacity="0.45" stroke="#be185d" stroke-width="1.2" stroke-dasharray="3 2"/>
    <text x="150" y="168" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#0369a1">水面下降 → 物距与像距同步变大</text>
  `);

  // Q8 四光路选项：凸透镜会聚 / 三棱镜色散 / 玻璃砖平移 / 凹透镜发散
  I["phy8-lc-q8-a"] = wrap(224, 130, `
    <rect width="224" height="130" rx="12" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <line x1="14" y1="65" x2="210" y2="65" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
    <path d="M 102,22 Q 120,65 102,108 Q 84,65 102,22 Z" fill="#bae6fd" fill-opacity="0.7" stroke="#0284c7" stroke-width="2"/>
    <polyline points="20,40 102,40 176,65 204,74" fill="none" stroke="#dc2626" stroke-width="2"/>
    <polyline points="20,90 102,90 176,65 204,56" fill="none" stroke="#dc2626" stroke-width="2"/>
    <circle cx="176" cy="65" r="3.5" fill="#dc2626"/><text x="176" y="54" text-anchor="middle" font-size="12" font-weight="900" fill="#dc2626">F</text>
  `);
  I["phy8-lc-q8-b"] = wrap(224, 130, `
    <rect width="224" height="130" rx="12" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <polygon points="108,24 68,104 148,104" fill="#bae6fd" fill-opacity="0.65" stroke="#0284c7" stroke-width="2"/>
    <line x1="20" y1="74" x2="84" y2="68" stroke="#334155" stroke-width="2.6"/>
    <line x1="126" y1="64" x2="196" y2="48" stroke="#ef4444" stroke-width="2"/><text x="200" y="52" font-size="10" fill="#dc2626">红</text>
    <line x1="130" y1="76" x2="196" y2="96" stroke="#8b5cf6" stroke-width="2"/><text x="200" y="98" font-size="10" fill="#7c3aed">紫</text>
  `);
  I["phy8-lc-q8-c"] = wrap(224, 130, `
    <rect width="224" height="130" rx="12" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="44" y="44" width="136" height="42" fill="#bae6fd" fill-opacity="0.65" stroke="#0284c7" stroke-width="2"/>
    <polyline points="44,18 82,44 102,86 140,112" fill="none" stroke="#2563eb" stroke-width="2"/>
    <polyline points="80,18 118,44 138,86 176,112" fill="none" stroke="#2563eb" stroke-width="2"/>
  `);
  I["phy8-lc-q8-d"] = wrap(224, 130, `
    <rect width="224" height="130" rx="12" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <line x1="14" y1="65" x2="210" y2="65" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
    <path d="M 94,22 L 114,22 Q 104,65 114,108 L 94,108 Q 104,65 94,22 Z" fill="#bae6fd" fill-opacity="0.7" stroke="#0284c7" stroke-width="2"/>
    <polyline points="20,44 104,44 198,22" fill="none" stroke="#16a34a" stroke-width="2"/>
    <polyline points="20,86 104,86 198,108" fill="none" stroke="#16a34a" stroke-width="2"/>
    <line x1="48" y1="65" x2="104" y2="44" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 2"/>
    <circle cx="48" cy="65" r="3.5" fill="#16a34a"/><text x="48" y="56" text-anchor="middle" font-size="12" font-weight="900" fill="#15803d">F</text>
  `);

  // Q10: 无人快递车（甲）+ s-t 折线图（乙：(0,0)→(10,1.0)→(13,1.0)→(17,2.0)）
  I["phy8-lc-q10"] = wrap(600, 215, `
    <rect width="600" height="215" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 甲：无人快递车 -->
    <rect x="12" y="12" width="204" height="191" rx="10" fill="#f0f9ff" stroke="#bae6fd"/>
    <rect x="44" y="64" width="140" height="72" rx="16" fill="#38bdf8" stroke="#0369a1" stroke-width="2.2"/>
    <rect x="60" y="76" width="108" height="28" rx="6" fill="#0f172a"/>
    <text x="114" y="95" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#4ade80">春晖路无人配送</text>
    <circle cx="72" cy="140" r="14" fill="#1e293b"/><circle cx="156" cy="140" r="14" fill="#1e293b"/>
    <text x="114" y="190" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800">甲 · 无人快递车</text>

    <!-- 乙：s-t 精确折线图 -->
    <rect x="228" y="12" width="360" height="191" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
    <line x1="276" y1="164" x2="564" y2="164" stroke="#0f172a" stroke-width="2"/>
    <line x1="276" y1="164" x2="276" y2="26" stroke="#0f172a" stroke-width="2"/>
    <text x="256" y="32" font-family="Arial, sans-serif" font-size="11" font-weight="800">s/km</text>
    <text x="536" y="182" font-family="Arial, sans-serif" font-size="11" font-weight="800">t/min</text>
    <g font-family="Arial, sans-serif" font-size="10" fill="#334155" text-anchor="end">
      <text x="268" y="168">0</text><text x="268" y="138">0.5</text><text x="268" y="108">1.0</text>
      <text x="268" y="78">1.5</text><text x="268" y="48">2.0</text>
    </g>
    <!-- 每 2min = 28px (1min = 14px): 10min=416, 13min=458, 17min=514 -->
    <g font-family="Arial, sans-serif" font-size="9.5" fill="#334155" text-anchor="middle">
      <text x="304" y="178">2</text><text x="332" y="178">4</text><text x="360" y="178">6</text>
      <text x="388" y="178">8</text><text x="416" y="178">10</text><text x="444" y="178">12</text>
      <text x="472" y="178">14</text><text x="500" y="178">16</text><text x="528" y="178">18</text>
    </g>
    <polyline points="276,164 416,104 458,104 514,44" fill="none" stroke="#dc2626" stroke-width="2.8"/>
    <line x1="416" y1="104" x2="416" y2="164" stroke="#94a3b8" stroke-dasharray="3 2"/>
    <line x1="458" y1="104" x2="458" y2="164" stroke="#94a3b8" stroke-dasharray="3 2"/>
    <line x1="514" y1="44" x2="514" y2="164" stroke="#94a3b8" stroke-dasharray="3 2"/>
    <text x="437" y="96" text-anchor="middle" font-size="10" font-weight="800" fill="#2563eb">停3min</text>
    <text x="408" y="196" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800">乙</text>
  `);

  // Q12: 古代智慧四联图（圭表 / 铜镜 / 伏地听声 / 三音石）
  I["phy8-lc-q12"] = wrap(620, 155, `
    <rect width="620" height="155" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="10" y="10" width="144" height="135" rx="10" fill="#fffbeb" stroke="#fde68a"/>
    <line x1="26" y1="108" x2="140" y2="108" stroke="#78350f" stroke-width="4"/><line x1="40" y1="54" x2="40" y2="108" stroke="#78350f" stroke-width="4"/>
    <line x1="40" y1="54" x2="72" y2="108" stroke="#f59e0b" stroke-dasharray="3 2"/><line x1="40" y1="54" x2="128" y2="108" stroke="#ea580c" stroke-dasharray="3 2"/>
    <text x="82" y="134" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800">甲 · 圭表测影</text>

    <rect x="162" y="10" width="144" height="135" rx="10" fill="#fef3c7" stroke="#fcd34d"/>
    <circle cx="234" cy="68" r="36" fill="#d97706" stroke="#78350f" stroke-width="2.4"/><circle cx="234" cy="68" r="26" fill="#fef3c7" stroke="#92400e"/>
    <text x="234" y="134" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800">乙 · 古代铜镜</text>

    <rect x="314" y="10" width="144" height="135" rx="10" fill="#ecfdf5" stroke="#a7f3d0"/>
    <line x1="326" y1="104" x2="446" y2="104" stroke="#78350f" stroke-width="3"/>
    <circle cx="358" cy="92" r="10" fill="#fed7aa" stroke="#9a3412"/><rect x="368" y="88" width="54" height="14" rx="5" fill="#15803d"/>
    <text x="386" y="134" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800">丙 · 伏地听马蹄</text>

    <rect x="466" y="10" width="144" height="135" rx="10" fill="#f0f9ff" stroke="#bae6fd"/>
    <circle cx="538" cy="68" r="36" fill="none" stroke="#0284c7" stroke-width="3"/><circle cx="538" cy="68" r="12" fill="#fb923c"/>
    <text x="538" y="134" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800">丁 · 天坛三音石</text>
  `);

  // Q14: 《小儿垂钓》
  I["phy8-lc-q14"] = wrap(310, 175, `
    <rect width="310" height="175" rx="14" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.4"/>
    <rect x="132" y="96" width="178" height="79" fill="#bae6fd" opacity="0.72"/>
    <path d="M 0,96 L 146,96 L 122,175 L 0,175 Z" fill="#86efac"/>
    <circle cx="84" cy="68" r="10" fill="#fed7aa" stroke="#9a3412"/><rect x="74" y="78" width="20" height="22" rx="4" fill="#2563eb"/>
    <line x1="94" y1="86" x2="210" y2="52" stroke="#78350f" stroke-width="2"/><line x1="210" y1="52" x2="210" y2="124" stroke="#475569" stroke-width="1.2"/>
    <ellipse cx="222" cy="134" rx="16" ry="7" fill="#fb923c" stroke="#c2410c"/>
    <text x="155" y="166" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#15803d">《小儿垂钓》：露珠/绿草/水传声/折光虚像</text>
  `);

  // Q15: 四联物理实验（甲停表228s / 乙水底光斑B / 丙齿轮纸片 / 丁真空铃）
  I["phy8-lc-q15"] = wrap(620, 170, `
    <rect width="620" height="170" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 甲：停表 3min 48s = 228s -->
    <rect x="10" y="10" width="144" height="150" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <circle cx="82" cy="76" r="44" fill="#ffffff" stroke="#334155" stroke-width="2.2"/>
    <circle cx="82" cy="58" r="14" fill="#f1f5f9" stroke="#64748b"/>
    <line x1="82" y1="58" x2="94" y2="62" stroke="#dc2626" stroke-width="2"/>
    <line x1="82" y1="76" x2="46" y2="64" stroke="#0f172a" stroke-width="2.2"/>
    <text x="82" y="114" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">3分48秒=228s</text>
    <text x="82" y="148" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800">甲 · 机械停表</text>

    <!-- 乙：折射水槽 B -->
    <rect x="162" y="10" width="144" height="150" rx="10" fill="#f0f9ff" stroke="#bae6fd"/>
    <rect x="180" y="76" width="108" height="44" fill="#bae6fd" opacity="0.7" stroke="#0284c7"/>
    <line x1="234" y1="36" x2="234" y2="120" stroke="#64748b" stroke-dasharray="3 2"/>
    <polyline points="190,42 234,76 258,120" fill="none" stroke="#dc2626" stroke-width="2"/>
    <circle cx="258" cy="120" r="3.5" fill="#dc2626"/><text x="268" y="118" font-size="11" font-weight="800">B</text>
    <text x="234" y="148" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800">乙 · 折射光斑 B</text>

    <!-- 丙：齿轮与纸片 -->
    <rect x="314" y="10" width="144" height="150" rx="10" fill="#fffbeb" stroke="#fde68a"/>
    <circle cx="386" cy="74" r="34" fill="#fde68a" stroke="#b45309" stroke-width="3" stroke-dasharray="6 4"/>
    <circle cx="386" cy="74" r="14" fill="#ffffff" stroke="#b45309" stroke-width="2"/>
    <rect x="416" y="68" width="28" height="10" fill="#2563eb"/>
    <text x="386" y="148" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800">丙 · 齿轮齿数与音调</text>

    <!-- 丁：真空罩抽气 -->
    <rect x="466" y="10" width="144" height="150" rx="10" fill="#ecfdf5" stroke="#a7f3d0"/>
    <path d="M 504,114 L 504,64 A 34,30 0 0 1 572,64 L 572,114 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
    <circle cx="538" cy="78" r="12" fill="#f59e0b" stroke="#92400e"/>
    <text x="538" y="148" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800">丁 · 真空铃抽气</text>
  `);

  // Q16: 频闪摄影（0~6cm，球在 0.00(A), 1.00, 2.00, 3.00, 4.00(B), 5.00 cm）
  let t16 = "";
  for (let i = 0; i <= 60; i++) {
    const x = 36 + i * 5;
    const h = i % 10 === 0 ? 16 : i % 5 === 0 ? 11 : 6;
    t16 += `<line x1="${x}" y1="90" x2="${x}" y2="${90 + h}" stroke="#78350f" stroke-width="${i % 10 === 0 ? 1.6 : 0.9}"/>`;
  }
  I["phy8-lc-q16"] = wrap(370, 145, `
    <rect width="370" height="145" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <g fill="#38bdf8" stroke="#0369a1" stroke-width="1.8">
      <circle cx="36" cy="68" r="12"/><circle cx="86" cy="68" r="12"/><circle cx="136" cy="68" r="12"/>
      <circle cx="186" cy="68" r="12"/><circle cx="236" cy="68" r="12"/><circle cx="286" cy="68" r="12"/>
    </g>
    <text x="36" y="44" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="900" fill="#dc2626">A</text>
    <text x="236" y="44" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="900" fill="#dc2626">B</text>
    <rect x="20" y="90" width="334" height="38" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
    ${t16}
    <g font-family="Arial, sans-serif" font-size="11" font-weight="800" fill="#78350f" text-anchor="middle">
      <text x="36" y="122">0cm</text><text x="86" y="122">1</text><text x="136" y="122">2</text>
      <text x="186" y="122">3</text><text x="236" y="122">4</text><text x="286" y="122">5</text><text x="336" y="122">6</text>
    </g>
  `);

  // Q17: 伽利略式激光扩束镜
  I["phy8-lc-q17"] = wrap(360, 145, `
    <rect width="360" height="145" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <polygon points="24,62 110,62 110,82 24,82" fill="#fca5a5" opacity="0.7"/>
    <polygon points="110,62 230,36 230,108 110,82" fill="#fca5a5" opacity="0.5"/>
    <polygon points="230,36 336,36 336,108 230,108" fill="#fca5a5" opacity="0.65"/>
    <rect x="104" y="48" width="14" height="48" rx="3" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
    <rect x="224" y="24" width="16" height="96" rx="3" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
    <text x="111" y="114" text-anchor="middle" font-size="13" font-weight="900" fill="#0369a1">①</text>
    <text x="232" y="134" text-anchor="middle" font-size="13" font-weight="900" fill="#0369a1">②</text>
    <line x1="24" y1="72" x2="336" y2="72" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5 3"/>
  `);

  // Q18: 拇指琴
  I["phy8-lc-q18"] = wrap(280, 155, `
    <rect width="280" height="155" rx="14" fill="#fffbeb" stroke="#fde68a" stroke-width="1.4"/>
    <rect x="78" y="24" width="124" height="106" rx="14" fill="#d97706" stroke="#78350f" stroke-width="2"/>
    <circle cx="140" cy="86" r="20" fill="#78350f"/>
    <g fill="#cbd5e1" stroke="#334155" stroke-width="1.2">
      <rect x="96" y="34" width="8" height="36"/><rect x="110" y="34" width="8" height="44"/><rect x="124" y="34" width="8" height="52"/>
      <rect x="138" y="34" width="8" height="58"/><rect x="152" y="34" width="8" height="52"/><rect x="166" y="34" width="8" height="44"/><rect x="180" y="34" width="8" height="36"/>
    </g>
    <text x="140" y="146" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#78350f">拇指琴（金属条振动发声）</text>
  `);

  // Q20: 反射作图（30°与镜面夹角 → 反射角 60°）
  function lcQ20(ans) {
    return wrap(340, 190, `
      <rect width="340" height="190" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
      <line x1="40" y1="146" x2="300" y2="146" stroke="#0f172a" stroke-width="3"/>
      <line x1="56" y1="80" x2="170" y2="146" stroke="#0f172a" stroke-width="2.4"/>
      <polygon points="118,116 106,115 112,106" fill="#0f172a"/>
      <path d="M 128,146 A 42,42 0 0 1 134,125" fill="none" stroke="#d97706" stroke-width="1.6"/>
      <text x="108" y="138" font-family="Arial, sans-serif" font-size="12" font-weight="800" fill="#b45309">30°</text>
      <circle cx="170" cy="146" r="3" fill="#0f172a"/><text x="170" y="166" text-anchor="middle" font-size="13" font-weight="800">O</text>
      ${ans ? `
        <line x1="170" y1="30" x2="170" y2="146" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="5 3"/>
        <polyline points="170,136 180,136 180,146" fill="none" stroke="#2563eb" stroke-width="1.3"/>
        <line x1="170" y1="146" x2="284" y2="80" stroke="#dc2626" stroke-width="2.5"/>
        <polygon points="236,108 224,109 229,117" fill="#dc2626"/>
        <path d="M 170,104 A 42,42 0 0 1 206,125" fill="none" stroke="#dc2626" stroke-width="1.8"/>
        <text x="196" y="96" font-family="Arial, sans-serif" font-size="13" font-weight="900" fill="#dc2626">60°</text>
      ` : ``}
    `);
  }
  I["phy8-lc-q20"] = lcQ20(false);
  I["phy8-lc-q20-ans"] = lcQ20(true);

  // Q21: “浇不灭的蜡烛”作图（左 AB 蜡烛、中竖直玻璃板、右水杯 + 答案对称虚像 A'B'）
  function lcQ21(ans) {
    return wrap(340, 195, `
      <rect width="340" height="195" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
      <line x1="26" y1="158" x2="314" y2="158" stroke="#334155" stroke-width="2.2"/>
      <!-- 竖直玻璃板 -->
      <rect x="166" y="26" width="8" height="132" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
      <!-- 左侧蜡烛 AB -->
      <line x1="100" y1="158" x2="100" y2="66" stroke="#0f172a" stroke-width="2.8"/>
      <polygon points="100,60 94,72 106,72" fill="#0f172a"/>
      <text x="86" y="68" font-size="14" font-weight="800">A</text><text x="86" y="154" font-size="14" font-weight="800">B</text>
      <!-- 右侧玻璃水杯 -->
      <polygon points="204,78 276,78 266,158 214,158" fill="#e0f2fe" fill-opacity="0.5" stroke="#475569" stroke-width="2"/>
      ${ans ? `
        <line x1="100" y1="62" x2="240" y2="62" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="4 3"/>
        <polyline points="166,52 156,52 156,62" fill="none" stroke="#2563eb" stroke-width="1.3"/>
        <line x1="240" y1="158" x2="240" y2="66" stroke="#dc2626" stroke-width="2.8" stroke-dasharray="6 4"/>
        <polygon points="240,60 234,72 246,72" fill="#dc2626"/>
        <text x="252" y="68" font-size="14" font-weight="800" fill="#dc2626">A'</text><text x="252" y="154" font-size="14" font-weight="800" fill="#dc2626">B'</text>
      ` : ``}
    `);
  }
  I["phy8-lc-q21"] = lcQ21(false);
  I["phy8-lc-q21-ans"] = lcQ21(true);

  // Q22: “天都一号”激光测距示意图
  I["phy8-lc-q22"] = wrap(360, 165, `
    <rect width="360" height="165" rx="14" fill="#0f172a"/>
    <path d="M 16,150 Q 64,116 112,150 Z" fill="#38bdf8"/>
    <text x="64" y="144" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">激光站</text>
    <circle cx="292" cy="54" r="24" fill="#94a3b8"/>
    <rect x="236" y="34" width="32" height="18" rx="3" fill="#facc15"/>
    <text x="252" y="26" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fef08a">天都一号</text>
    <line x1="82" y1="122" x2="236" y2="44" stroke="#ef4444" stroke-width="2.2"/>
    <line x1="236" y1="52" x2="90" y2="128" stroke="#4ade80" stroke-width="2.2" stroke-dasharray="5 3"/>
    <text x="172" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#f8fafc">往返总时间 t = 2.5s</text>
  `);

  // Q25: 平面镜成像综合（丙厚玻璃板 u/v1/v2 + 字母 W/U/L/I + 内倒窗）
  I["phy8-lc-q25"] = wrap(620, 195, `
    <rect width="620" height="195" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 丙：厚玻璃板 u / v1 / v2 -->
    <rect x="12" y="12" width="234" height="171" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <line x1="24" y1="138" x2="234" y2="138" stroke="#334155" stroke-width="2"/>
    <rect x="114" y="34" width="22" height="104" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
    <rect x="52" y="88" width="12" height="50" fill="#fb7185"/>
    <text x="58" y="80" text-anchor="middle" font-size="11.5" font-weight="800">A</text>
    <rect x="174" y="88" width="12" height="50" fill="#fda4af" stroke-dasharray="3 2" stroke="#be123c"/>
    <text x="180" y="80" text-anchor="middle" font-size="11.5" font-weight="800">A₁</text>
    <line x1="58" y1="148" x2="114" y2="148" stroke="#0f172a" stroke-width="1.6"/><text x="86" y="160" text-anchor="middle" font-size="10.5" font-weight="800">u</text>
    <line x1="136" y1="148" x2="180" y2="148" stroke="#2563eb" stroke-width="1.6"/><text x="158" y="160" text-anchor="middle" font-size="10.5" font-weight="800" fill="#2563eb">v₁</text>
    <line x1="114" y1="168" x2="180" y2="168" stroke="#dc2626" stroke-width="1.8"/><text x="147" y="178" text-anchor="middle" font-size="10.5" font-weight="900" fill="#dc2626">v₂</text>
    <text x="128" y="28" text-anchor="middle" font-size="11" font-weight="800">丙 · 厚玻璃板</text>

    <!-- (5) W / U / L / I 字母模型 -->
    <rect x="258" y="12" width="184" height="171" rx="10" fill="#fffbeb" stroke="#fde68a"/>
    <g font-family="Arial, sans-serif" font-size="28" font-weight="900" text-anchor="middle">
      <text x="304" y="76" fill="#475569">W</text><text x="394" y="76" fill="#475569">U</text>
      <text x="304" y="138" fill="#dc2626">L</text><text x="394" y="138" fill="#475569">I</text>
    </g>
    <g font-size="10.5" font-weight="800" text-anchor="middle" fill="#64748b">
      <text x="304" y="92">A</text><text x="394" y="92">B</text><text x="304" y="154" fill="#dc2626">C</text><text x="394" y="154">D</text>
    </g>
    <text x="350" y="174" text-anchor="middle" font-size="11" font-weight="800">(5) 选不对称字母</text>

    <!-- (6) 平移窗与内倒窗 -->
    <rect x="454" y="12" width="154" height="171" rx="10" fill="#f0f9ff" stroke="#bae6fd"/>
    <rect x="470" y="34" width="54" height="58" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
    <rect x="504" y="34" width="54" height="58" fill="#7dd3fc" fill-opacity="0.6" stroke="#0284c7" stroke-width="1.8"/>
    <text x="531" y="108" text-anchor="middle" font-size="10.5" font-weight="800">图1 平移窗(重叠成多像)</text>
    <line x1="510" y1="156" x2="546" y2="122" stroke="#dc2626" stroke-width="3.2"/>
    <text x="531" y="174" text-anchor="middle" font-size="10.5" font-weight="800">图2 内倒窗(像上移)</text>
  `);

  // Q26: 故宫乾清宫“点亮金匾”三联图（乙夏至冬至 + 丙三角板验垂直 + 丁三平面共线法线）
  I["phy8-lc-q26"] = wrap(620, 195, `
    <rect width="620" height="195" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 乙：冬至点亮金匾 -->
    <rect x="12" y="12" width="194" height="171" rx="10" fill="#fffbeb" stroke="#fde68a"/>
    <rect x="136" y="42" width="44" height="16" rx="2" fill="#facc15" stroke="#b45309"/><text x="158" y="54" text-anchor="middle" font-size="9" font-weight="900">正大光明</text>
    <line x1="60" y1="146" x2="196" y2="146" stroke="#b45309" stroke-width="3"/>
    <polyline points="26,86 116,146 158,58" fill="none" stroke="#dc2626" stroke-width="2.2"/>
    <text x="34" y="80" font-size="10" font-weight="800" fill="#dc2626">冬至</text>
    <line x1="42" y1="34" x2="96" y2="146" stroke="#94a3b8" stroke-dasharray="3 2"/>
    <text x="48" y="30" font-size="10" font-weight="700" fill="#64748b">夏至</text>
    <text x="109" y="174" text-anchor="middle" font-size="11.5" font-weight="800">乙 · 冬至点亮金匾</text>

    <!-- 丙：直角三角板检验垂直 -->
    <rect x="218" y="12" width="184" height="171" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <rect x="242" y="132" width="136" height="12" fill="#94a3b8"/>
    <rect x="294" y="42" width="6" height="90" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>
    <polygon points="300,132 346,132 300,76" fill="#bae6fd" fill-opacity="0.7" stroke="#0284c7" stroke-width="1.8"/>
    <text x="310" y="174" text-anchor="middle" font-size="11.5" font-weight="800">丙 · 卡纸垂直平面镜</text>

    <!-- 丁：1、2、3 平面共交法线 -->
    <rect x="414" y="12" width="194" height="171" rx="10" fill="#f0f9ff" stroke="#bae6fd"/>
    <polygon points="434,142 470,114 592,114 556,142" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
    <line x1="512" y1="32" x2="512" y2="128" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 2"/>
    <polygon points="462,48 512,48 512,128 462,128" fill="#ffffff" fill-opacity="0.6" stroke="#475569"/>
    <polygon points="512,48 564,48 564,128 512,128" fill="#fef3c7" fill-opacity="0.6" stroke="#d97706"/>
    <text x="478" y="64" font-size="11" font-weight="800">1</text><text x="546" y="64" font-size="11" font-weight="800">2</text>
    <text x="512" y="174" text-anchor="middle" font-size="11.5" font-weight="800">丁 · 交线即法线</text>
  `);

  // Q27: 斜面测 AB 段平均速度（A在80cm，B靠0cm挡板）
  I["phy8-lc-q27"] = wrap(560, 185, `
    <rect width="560" height="185" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <line x1="28" y1="164" x2="532" y2="164" stroke="#334155" stroke-width="2.4"/>
    <rect x="464" y="88" width="46" height="76" fill="#d97706" stroke="#78350f" stroke-width="1.8"/>
    <polygon points="64,148 484,68 488,82 68,162" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
    <rect x="56" y="122" width="8" height="32" fill="#0f172a"/>
    <text x="40" y="138" text-anchor="middle" font-size="11" font-weight="800">挡板</text>
    <!-- A(80cm) 与 B(0cm) -->
    <rect x="384" y="62" width="44" height="16" rx="4" transform="rotate(-11 406 70)" fill="#2563eb"/>
    <text x="392" y="54" font-size="12" font-weight="900" fill="#1d4ed8">A (80.0cm)</text>
    <rect x="74" y="122" width="44" height="16" rx="4" transform="rotate(-11 96 130)" fill="#16a34a"/>
    <text x="96" y="114" font-size="12" font-weight="900" fill="#15803d">B (0.0cm)</text>
  `);
})();