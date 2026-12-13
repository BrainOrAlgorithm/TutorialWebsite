/**
 * 泉城学库 PRO · 2026年11月济南市槐荫区八年级期中物理真题 1:1 全彩护眼矢量图示库（27幅）
 * 涵盖全卷声光机实验图、水中折筷四光路、声呐海底四剖面、标准作图答案（Q20/Q21）及熔盐塔追日镜
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function wrap(w, h, inner) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="2026.11槐荫八上期中物理1:1矢量图">${inner}</svg>`;
  }

  // Q1: 外挂观光电梯匀速上升
  I["phy8-hy-q1"] = wrap(310, 195, `
    <rect width="310" height="195" rx="14" fill="#e0f2fe"/>
    <rect x="30" y="14" width="250" height="181" fill="#cbd5e1" stroke="#475569" stroke-width="1.6"/>
    <rect x="108" y="14" width="44" height="181" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.8"/>
    <rect x="162" y="14" width="44" height="181" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.8"/>
    <rect x="113" y="64" width="34" height="50" rx="4" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
    <circle cx="130" cy="80" r="5.5" fill="#fde68a"/><rect x="125" y="86" width="10" height="20" rx="3" fill="#2563eb"/>
    <path d="M 98,100 L 98,70 M 93,76 L 98,70 L 103,76" fill="none" stroke="#16a34a" stroke-width="2.4"/>
    <rect x="167" y="114" width="34" height="50" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <path d="M 216,122 L 216,152 M 211,146 L 216,152 L 221,146" fill="none" stroke="#dc2626" stroke-width="2.4"/>
    <text x="155" y="186" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#334155">玻璃观光电梯匀速上升</text>
  `);

  // Q6: 古代石日晷计时
  I["phy8-hy-q6"] = wrap(300, 185, `
    <rect width="300" height="185" rx="14" fill="#fefce8" stroke="#fde68a" stroke-width="1.4"/>
    <circle cx="248" cy="36" r="14" fill="#facc15" stroke="#ea580c" stroke-width="1.8"/>
    <polygon points="104,158 196,158 176,128 124,128" fill="#cbd5e1" stroke="#475569" stroke-width="1.8"/>
    <ellipse cx="150" cy="96" rx="58" ry="38" transform="rotate(-14 150 96)" fill="#f8fafc" stroke="#334155" stroke-width="2.2"/>
    <!-- 晷针与影子 -->
    <line x1="150" y1="96" x2="178" y2="46" stroke="#78350f" stroke-width="3.2" stroke-linecap="round"/>
    <line x1="150" y1="96" x2="106" y2="108" stroke="#334155" stroke-width="4" stroke-linecap="round" opacity="0.65"/>
    <text x="150" y="176" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#92400e">古代日晷（光沿直线传播成影）</text>
  `);

  // Q7: 汽车 AI 语音助手交互
  I["phy8-hy-q7"] = wrap(310, 175, `
    <rect width="310" height="175" rx="14" fill="#0f172a"/>
    <rect x="24" y="20" width="262" height="72" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>
    <circle cx="102" cy="128" r="34" fill="none" stroke="#94a3b8" stroke-width="6"/>
    <circle cx="102" cy="128" r="10" fill="#475569"/>
    <rect x="164" y="102" width="106" height="54" rx="8" fill="#0284c7" stroke="#7dd3fc" stroke-width="1.6"/>
    <path d="M 184,128 Q 194,114 204,128 T 224,128 T 244,128" fill="none" stroke="#fef08a" stroke-width="2.4"/>
    <text x="155" y="60" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#7dd3fc">AI 车载智能语音助手</text>
  `);

  // Q8: 高速摄影子弹穿过西红柿
  I["phy8-hy-q8"] = wrap(320, 180, `
    <rect width="320" height="180" rx="14" fill="#0f172a"/>
    <circle cx="160" cy="88" r="44" fill="#ef4444" stroke="#b91c1c" stroke-width="2"/>
    <path d="M 152,44 Q 160,34 168,44" fill="none" stroke="#22c55e" stroke-width="3"/>
    <!-- 飞溅汁液与穿过子弹 -->
    <g fill="#fca5a5">
      <circle cx="96" cy="76" r="4"/><circle cx="80" cy="96" r="3"/><circle cx="104" cy="106" r="3.5"/>
      <circle cx="222" cy="74" r="5"/><circle cx="238" cy="96" r="4"/><circle cx="226" cy="108" r="3.5"/>
    </g>
    <path d="M 248,82 L 274,82 Q 286,88 274,94 L 248,94 Z" fill="#facc15" stroke="#ca8a04" stroke-width="1.5"/>
    <line x1="42" y1="88" x2="244" y2="88" stroke="#fef08a" stroke-width="1.8" stroke-dasharray="6 4"/>
    <text x="160" y="164" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#fef08a">子弹穿过西红柿（v ≈ 400m/s）</text>
  `);

  // Q9: 水中折筷示意图 + A/B/C/D 四光路图
  I["phy8-hy-q9-photo"] = wrap(260, 175, `
    <rect width="260" height="175" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <polygon points="82,42 178,42 168,154 92,154" fill="#f8fafc" stroke="#475569" stroke-width="2.2"/>
    <polygon points="86,86 174,86 168,154 92,154" fill="#bae6fd" fill-opacity="0.72"/>
    <!-- 筷子水上段与水中偏折视像 -->
    <line x1="168" y1="18" x2="128" y2="86" stroke="#b45309" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="128" y1="86" x2="106" y2="120" stroke="#d97706" stroke-width="4.5" stroke-linecap="round"/>
    <text x="130" y="169" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#0369a1">水中筷子看起来向上弯折</text>
  `);
  function rayOpt(mode) {
    // 水面 y=64，法线 x=112
    let rays = "";
    if (mode === "A") {
      // 水→空气，远离法线（正确）
      rays = `
        <line x1="78" y1="118" x2="112" y2="64" stroke="#dc2626" stroke-width="2.4"/>
        <polygon points="97,88 87,94 96,100" fill="#dc2626"/>
        <line x1="112" y1="64" x2="184" y2="28" stroke="#dc2626" stroke-width="2.4"/>
        <polygon points="156,42 144,43 149,52" fill="#dc2626"/>
      `;
    } else if (mode === "B") {
      // 水→空气，靠近法线（错）
      rays = `
        <line x1="56" y1="114" x2="112" y2="64" stroke="#dc2626" stroke-width="2.4"/>
        <polygon points="86,87 74,91 81,98" fill="#dc2626"/>
        <line x1="112" y1="64" x2="136" y2="18" stroke="#dc2626" stroke-width="2.4"/>
        <polygon points="127,36 118,44 127,48" fill="#dc2626"/>
      `;
    } else if (mode === "C") {
      // 空气→水，靠近法线（方向反）
      rays = `
        <line x1="180" y1="24" x2="112" y2="64" stroke="#2563eb" stroke-width="2.4"/>
        <polygon points="142,46 154,44 149,36" fill="#2563eb"/>
        <line x1="112" y1="64" x2="82" y2="118" stroke="#2563eb" stroke-width="2.4"/>
        <polygon points="94,96 104,90 95,85" fill="#2563eb"/>
      `;
    } else {
      // 空气→水，远离法线（错上加错）
      rays = `
        <line x1="138" y1="18" x2="112" y2="64" stroke="#2563eb" stroke-width="2.4"/>
        <polygon points="122,46 132,40 123,35" fill="#2563eb"/>
        <line x1="112" y1="64" x2="46" y2="104" stroke="#2563eb" stroke-width="2.4"/>
        <polygon points="74,87 86,86 81,77" fill="#2563eb"/>
      `;
    }
    return wrap(224, 132, `
      <rect width="224" height="132" rx="12" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
      <rect x="12" y="64" width="200" height="58" fill="#bae6fd" opacity="0.6"/>
      <line x1="12" y1="64" x2="212" y2="64" stroke="#0284c7" stroke-width="2"/>
      <line x1="112" y1="12" x2="112" y2="122" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 3"/>
      <text x="22" y="54" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#334155">空气</text>
      <text x="22" y="84" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#0369a1">水</text>
      ${rays}
    `);
  }
  I["phy8-hy-q9-a"] = rayOpt("A");
  I["phy8-hy-q9-b"] = rayOpt("B");
  I["phy8-hy-q9-c"] = rayOpt("C");
  I["phy8-hy-q9-d"] = rayOpt("D");

  // Q10: 声呐测绘海底地形四选项（L, M, N, O, P: 0.30, 0.15, 0.22, 0.15, 0.30）
  function sonarProfile(pathD) {
    return wrap(236, 134, `
      <rect width="236" height="134" rx="12" fill="#e0f2fe" stroke="#bae6fd" stroke-width="1.4"/>
      <line x1="16" y1="28" x2="220" y2="28" stroke="#0284c7" stroke-width="2.2"/>
      <g font-family="Arial, sans-serif" font-size="10.5" font-weight="800" fill="#0369a1" text-anchor="middle">
        <text x="34" y="21">L</text><text x="74" y="21">M</text><text x="114" y="21">N</text>
        <text x="154" y="21">O</text><text x="194" y="21">P</text>
      </g>
      <g stroke="#64748b" stroke-width="1.1" stroke-dasharray="3 3">
        <line x1="34" y1="28" x2="34" y2="122"/><line x1="74" y1="28" x2="74" y2="122"/>
        <line x1="114" y1="28" x2="114" y2="122"/><line x1="154" y1="28" x2="154" y2="122"/>
        <line x1="194" y1="28" x2="194" y2="122"/>
      </g>
      <path d="${pathD} L 220,124 L 16,124 Z" fill="#475569" stroke="#1e293b" stroke-width="1.8"/>
      <text x="206" y="118" text-anchor="end" font-family="Microsoft YaHei, sans-serif" font-size="10" font-weight="700" fill="#f8fafc">海底</text>
    `);
  }
  I["phy8-hy-q10-a"] = sonarProfile("M 16,112 L 34,112 Q 56,108 74,56 Q 96,108 114,112 Q 134,108 154,56 Q 174,108 194,112 L 220,112");
  I["phy8-hy-q10-b"] = sonarProfile("M 16,112 L 34,112 Q 56,92 74,82 Q 96,98 114,100 Q 134,76 154,52 Q 174,100 194,112 L 220,112");
  I["phy8-hy-q10-c"] = sonarProfile("M 16,112 L 34,112 Q 74,94 114,76 Q 136,54 154,50 Q 176,96 194,112 L 220,112");
  I["phy8-hy-q10-d"] = sonarProfile("M 16,112 L 34,112 Q 54,60 74,56 Q 94,82 114,84 Q 134,82 154,56 Q 174,60 194,112 L 220,112");

  // Q13: 四联实验改进图（A鼓面纸屑 / B长斜面测速 / C水中滴牛奶显光路 / D手电筒照玻璃板）
  I["phy8-hy-q13"] = wrap(620, 155, `
    <rect width="620" height="155" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="10" y="10" width="144" height="135" rx="10" fill="#fffbeb" stroke="#fde68a" stroke-width="1.3"/>
    <ellipse cx="82" cy="84" rx="44" ry="14" fill="#f59e0b" stroke="#92400e" stroke-width="1.8"/>
    <rect x="38" y="84" width="88" height="24" fill="#dc2626" stroke="#991b1b" stroke-width="1.6"/>
    <g fill="#ffffff" stroke="#64748b" stroke-width="1"><rect x="64" y="54" width="8" height="6"/><rect x="86" y="48" width="8" height="6"/><rect x="98" y="64" width="8" height="6"/></g>
    <text x="82" y="132" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#92400e">A · 鼓面撒碎纸屑</text>

    <rect x="162" y="10" width="144" height="135" rx="10" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.3"/>
    <polygon points="174,106 292,56 292,106" fill="#cbd5e1" stroke="#475569" stroke-width="1.6"/>
    <rect x="256" y="50" width="22" height="12" rx="3" transform="rotate(-23 267 56)" fill="#2563eb"/>
    <text x="234" y="132" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#0369a1">B · 更长缓斜面</text>

    <rect x="314" y="10" width="144" height="135" rx="10" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.3"/>
    <rect x="356" y="52" width="86" height="54" rx="4" fill="#bae6fd" opacity="0.7" stroke="#0284c7" stroke-width="1.8"/>
    <rect x="322" y="72" width="26" height="14" rx="3" fill="#334155"/>
    <line x1="348" y1="79" x2="442" y2="79" stroke="#dc2626" stroke-width="2.6"/>
    <text x="386" y="132" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#15803d">C · 水中滴牛奶显光路</text>

    <rect x="466" y="10" width="144" height="135" rx="10" fill="#fef2f2" stroke="#fecaca" stroke-width="1.3"/>
    <rect x="534" y="34" width="8" height="72" fill="#bae6fd" stroke="#0284c7" stroke-width="1.6"/>
    <circle cx="504" cy="92" r="10" fill="#334155"/><circle cx="572" cy="92" r="10" fill="#94a3b8" stroke-dasharray="3 2"/>
    <text x="538" y="132" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#b91c1c">D · 照亮玻璃板(误)</text>
  `);

  // Q14: 走廊 AD 平面镜成像（镜子对准 BC 段）
  I["phy8-hy-q14"] = wrap(380, 195, `
    <rect width="380" height="195" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 走廊墙与平面镜（正对 BC） -->
    <rect x="36" y="28" width="308" height="52" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>
    <rect x="138" y="28" width="104" height="52" fill="#bae6fd" stroke="#0284c7" stroke-width="2.6"/>
    <text x="190" y="58" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#0369a1">平面镜</text>
    <!-- 地面方格 A-B-C-D（从右到左标 A, B, C, D） -->
    <polygon points="36,80 344,80 364,154 16,154" fill="#fefce8" stroke="#d97706" stroke-width="1.6"/>
    <line x1="138" y1="80" x2="132" y2="154" stroke="#cbd5e1" stroke-width="1.4"/>
    <line x1="242" y1="80" x2="248" y2="154" stroke="#cbd5e1" stroke-width="1.4"/>
    <g font-family="Arial, sans-serif" font-size="13" font-weight="900" fill="#0f172a" text-anchor="middle">
      <text x="344" y="174">A</text><text x="248" y="174">B</text>
      <text x="132" y="174">C</text><text x="36" y="174">D</text>
    </g>
    <!-- 小实站在 A 附近向左行走 -->
    <circle cx="310" cy="100" r="8" fill="#fed7aa" stroke="#9a3412" stroke-width="1.4"/>
    <rect x="303" y="109" width="14" height="24" rx="4" fill="#3b82f6"/>
    <path d="M 294,116 L 266,116 M 274,111 L 266,116 L 274,121" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  `);

  // Q16: 刻度尺读数（6.00cm ~ 8.80cm = 2.80cm）
  let q16t = "";
  for (let i = 0; i <= 32; i++) {
    const x = 44 + i * 9; // 6.0cm=44, 7.0=134, 8.0=224, 8.8=296, 9.0=314
    const len = i % 10 === 0 ? 18 : i % 5 === 0 ? 13 : 8;
    q16t += `<line x1="${x}" y1="96" x2="${x}" y2="${96 + len}" stroke="#78350f" stroke-width="${i % 10 === 0 ? 1.8 : 1.1}"/>`;
  }
  I["phy8-hy-q16"] = wrap(360, 155, `
    <rect width="360" height="155" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="44" y="42" width="252" height="54" rx="4" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
    <text x="170" y="74" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="14" font-weight="800" fill="#ffffff">被测物体</text>
    <rect x="24" y="96" width="316" height="42" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>
    ${q16t}
    <g font-family="Arial, sans-serif" font-size="12.5" font-weight="800" fill="#78350f" text-anchor="middle">
      <text x="44" y="131">6</text><text x="134" y="131">7</text><text x="224" y="131">8</text><text x="314" y="131">9 cm</text>
    </g>
    <line x1="296" y1="42" x2="296" y2="112" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3 2"/>
  `);

  // Q17: 噪声监测 LED 屏 41.5 dB
  I["phy8-hy-q17"] = wrap(280, 165, `
    <rect width="280" height="165" rx="14" fill="#f0fdf4" stroke="#bbf7d0" stroke-width="1.4"/>
    <rect x="134" y="114" width="12" height="44" fill="#64748b"/>
    <rect x="46" y="24" width="188" height="92" rx="10" fill="#0f172a" stroke="#334155" stroke-width="3"/>
    <text x="140" y="56" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="16" font-weight="800" fill="#38bdf8">噪声监测</text>
    <text x="140" y="96" text-anchor="middle" font-family="Consolas, monospace" font-size="28" font-weight="900" fill="#4ade80">41.5 dB</text>
  `);

  // Q18: 自行车尾灯角反射器（两次90°镜面反射逆向返回）
  I["phy8-hy-q18"] = wrap(340, 185, `
    <rect width="340" height="185" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <circle cx="170" cy="92" r="76" fill="#fef2f2" stroke="#dc2626" stroke-width="2.2"/>
    <!-- 相互垂直角反射器锯齿 -->
    <polyline points="146,34 114,66 146,98 114,130 146,154" fill="none" stroke="#991b1b" stroke-width="3.2" stroke-linejoin="miter"/>
    <!-- 水平入射光经两次反射逆向返回 -->
    <polyline points="236,52 130,52 130,82 236,82" fill="none" stroke="#2563eb" stroke-width="2.4"/>
    <polygon points="184,52 194,47 194,57" fill="#2563eb"/>
    <polygon points="196,82 186,77 186,87" fill="#2563eb"/>
    <text x="206" y="128" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#b91c1c">90° 角反射器</text>
    <text x="206" y="144" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="700" fill="#1d4ed8">两次镜面反射原路返回</text>
  `);

  // Q19: 水槽斜插平面镜色散实验
  I["phy8-hy-q19"] = wrap(340, 185, `
    <rect width="340" height="185" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 水槽与斜插平面镜 -->
    <rect x="96" y="106" width="160" height="58" fill="#bae6fd" fill-opacity="0.65" stroke="#0284c7" stroke-width="2"/>
    <line x1="158" y1="158" x2="236" y2="96" stroke="#334155" stroke-width="4.5"/>
    <!-- 阳光入射与折射色散射向左侧白墙 -->
    <line x1="294" y1="24" x2="188" y2="128" stroke="#f59e0b" stroke-width="3"/>
    <rect x="18" y="24" width="14" height="136" fill="#ffffff" stroke="#64748b" stroke-width="1.8"/>
    <line x1="188" y1="128" x2="32" y2="48" stroke="#ef4444" stroke-width="2"/>
    <line x1="188" y1="128" x2="32" y2="62" stroke="#eab308" stroke-width="2"/>
    <line x1="188" y1="128" x2="32" y2="76" stroke="#22c55e" stroke-width="2"/>
    <line x1="188" y1="128" x2="32" y2="90" stroke="#3b82f6" stroke-width="2"/>
    <line x1="188" y1="128" x2="32" y2="104" stroke="#8b5cf6" stroke-width="2"/>
    <text x="58" y="34" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#334155">白墙七色光带</text>
  `);

  // Q20: 平面镜对称作图（竖直镜 MN，左侧斜向上箭头 AB + 官方对称虚像 A'B'）
  let h20 = "";
  for (let y = 26; y <= 184; y += 10) h20 += `<line x1="172" y1="${y}" x2="182" y2="${y + 7}" stroke="#475569" stroke-width="1.3"/>`;
  function q20Draw(ans) {
    return wrap(340, 210, `
      <rect width="340" height="210" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
      <line x1="172" y1="24" x2="172" y2="188" stroke="#0f172a" stroke-width="3"/>
      ${h20}
      <text x="162" y="26" text-anchor="end" font-family="Times New Roman, serif" font-size="14" font-weight="800" font-style="italic">M</text>
      <text x="162" y="192" text-anchor="end" font-family="Times New Roman, serif" font-size="14" font-weight="800" font-style="italic">N</text>
      <line x1="74" y1="154" x2="128" y2="62" stroke="#0f172a" stroke-width="2.8"/>
      <polygon points="131,57 119,65 129,71" fill="#0f172a"/>
      <text x="122" y="50" font-family="Times New Roman, serif" font-size="15" font-weight="800">A</text>
      <text x="58" y="164" font-family="Times New Roman, serif" font-size="15" font-weight="800">B</text>
      ${ans ? `
        <line x1="128" y1="62" x2="216" y2="62" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="5 3"/>
        <polyline points="172,52 162,52 162,62" fill="none" stroke="#2563eb" stroke-width="1.3"/>
        <line x1="74" y1="154" x2="270" y2="154" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="5 3"/>
        <polyline points="172,144 162,144 162,154" fill="none" stroke="#2563eb" stroke-width="1.3"/>
        <line x1="270" y1="154" x2="216" y2="62" stroke="#dc2626" stroke-width="2.8" stroke-dasharray="6 4"/>
        <polygon points="213,57 215,71 225,65" fill="#dc2626"/>
        <text x="220" y="50" font-family="Times New Roman, serif" font-size="15" font-weight="800" fill="#dc2626">A'</text>
        <text x="276" y="164" font-family="Times New Roman, serif" font-size="15" font-weight="800" fill="#dc2626">B'</text>
      ` : ``}
    `);
  }
  I["phy8-hy-q20"] = q20Draw(false);
  I["phy8-hy-q20-ans"] = q20Draw(true);

  // Q21: 深井采光平面镜作图（太阳光与水平成60°，反射光竖直向下入深井）
  function q21Draw(ans) {
    return wrap(340, 220, `
      <rect width="340" height="220" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
      <!-- 深井井壁 -->
      <rect x="128" y="106" width="84" height="96" fill="#e2e8f0" opacity="0.45"/>
      <line x1="128" y1="106" x2="128" y2="202" stroke="#334155" stroke-width="3"/>
      <line x1="212" y1="106" x2="212" y2="202" stroke="#334155" stroke-width="3"/>
      <line x1="128" y1="202" x2="212" y2="202" stroke="#334155" stroke-width="3"/>
      <text x="170" y="194" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#475569">深井底部</text>
      <!-- 水平虚线（y=92）与 60° 入射太阳光 -->
      <line x1="44" y1="92" x2="264" y2="92" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="5 3"/>
      <line x1="128" y1="20" x2="170" y2="92" stroke="#f59e0b" stroke-width="2.6"/>
      <polygon points="152,61 142,54 152,48" fill="#f59e0b"/>
      <path d="M 140,92 A 30,30 0 0 1 155,66" fill="none" stroke="#d97706" stroke-width="1.6"/>
      <text x="122" y="84" font-family="Arial, sans-serif" font-size="12" font-weight="800" fill="#b45309">60°</text>
      <circle cx="170" cy="92" r="3" fill="#0f172a"/>
      ${ans ? `
        <!-- 竖直向下反射光线 -->
        <line x1="170" y1="92" x2="170" y2="180" stroke="#dc2626" stroke-width="2.6"/>
        <polygon points="170,148 165,136 175,136" fill="#dc2626"/>
        <!-- 虚线法线（与竖直向下成75°，即左偏下15°） -->
        <line x1="112" y1="107.5" x2="220" y2="78.6" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="5 3"/>
        <text x="226" y="78" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#1d4ed8">法线</text>
        <!-- 倾斜平面镜（与法线垂直，即与水平成75°/与竖直成15°） -->
        <line x1="158" y1="47" x2="182" y2="137" stroke="#0f172a" stroke-width="3.6"/>
        <text x="194" y="54" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">平面镜(75°)</text>
      ` : ``}
    `);
  }
  I["phy8-hy-q21"] = q21Draw(false);
  I["phy8-hy-q21-ans"] = q21Draw(true);

  // Q22: 上海中心大厦超高速电梯
  I["phy8-hy-q22"] = wrap(280, 175, `
    <rect width="280" height="175" rx="14" fill="#e0f2fe" stroke="#bae6fd" stroke-width="1.4"/>
    <path d="M 118,162 Q 124,90 140,18 Q 156,90 162,162 Z" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>
    <rect x="64" y="102" width="38" height="60" fill="#cbd5e1" stroke="#475569" stroke-width="1.4"/>
    <rect x="178" y="88" width="38" height="74" fill="#cbd5e1" stroke="#475569" stroke-width="1.4"/>
    <text x="140" y="170" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#1e3a8a">上海中心大厦（h = 540m, t = 1min）</text>
  `);

  // Q23: 激光测地月距离
  I["phy8-hy-q23"] = wrap(340, 165, `
    <rect width="340" height="165" rx="14" fill="#0f172a"/>
    <circle cx="62" cy="112" r="32" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>
    <text x="62" y="117" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#0f172a">地球</text>
    <circle cx="276" cy="48" r="20" fill="#fef08a" stroke="#eab308" stroke-width="2"/>
    <text x="276" y="53" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#854d0e">月球</text>
    <line x1="92" y1="98" x2="254" y2="54" stroke="#ef4444" stroke-width="2.4" stroke-dasharray="6 4"/>
    <text x="176" y="118" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#fca5a5">往返总时间 t = 2.56s</text>
  `);

  // Q24: 交通标志牌（限速 60 + 南京南 30km）
  I["phy8-hy-q24"] = wrap(340, 155, `
    <rect width="340" height="155" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <line x1="34" y1="24" x2="306" y2="24" stroke="#475569" stroke-width="4"/>
    <line x1="94" y1="24" x2="94" y2="48" stroke="#475569" stroke-width="3"/>
    <line x1="234" y1="24" x2="234" y2="48" stroke="#475569" stroke-width="3"/>
    <!-- 限速 60 圆牌 -->
    <circle cx="94" cy="90" r="40" fill="#ffffff" stroke="#dc2626" stroke-width="7"/>
    <text x="94" y="102" text-anchor="middle" font-family="Arial, sans-serif" font-size="34" font-weight="900" fill="#0f172a">60</text>
    <!-- 南京南 30km 绿牌 -->
    <rect x="168" y="48" width="132" height="84" rx="8" fill="#15803d" stroke="#ffffff" stroke-width="2.5"/>
    <text x="234" y="84" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="18" font-weight="800" fill="#ffffff">南京南</text>
    <text x="234" y="116" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" font-weight="900" fill="#fef08a">30 km</text>
  `);

  // Q25: 斜面测平均速度（0~10cm，A=9.0cm/15:35:20，B=5.0cm/15:35:22，C=0.0cm/15:35:23）
  I["phy8-hy-q25"] = wrap(580, 215, `
    <rect width="580" height="215" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <polygon points="56,184 526,88 526,184" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
    <line x1="56" y1="184" x2="526" y2="88" stroke="#b45309" stroke-width="5"/>
    <g font-family="Arial, sans-serif" font-size="10.5" font-weight="800" fill="#78350f">
      <text x="54" y="202">0</text><text x="290" y="156">5cm</text><text x="480" y="118">9</text><text x="518" y="110">10cm</text>
    </g>
    <!-- A(9cm), B(5cm), C(0cm) 小车与表盘 -->
    <rect x="466" y="74" width="38" height="16" rx="4" transform="rotate(-11.5 485 82)" fill="#2563eb"/>
    <rect x="444" y="24" width="84" height="24" rx="5" fill="#0f172a"/><text x="486" y="40" text-anchor="middle" font-family="Consolas, monospace" font-size="11.5" font-weight="800" fill="#4ade80">15:35:20</text>
    <text x="454" y="88" font-family="Arial, sans-serif" font-size="12" font-weight="900" fill="#1d4ed8">A</text>

    <rect x="282" y="112" width="38" height="16" rx="4" transform="rotate(-11.5 301 120)" fill="#2563eb"/>
    <rect x="260" y="62" width="84" height="24" rx="5" fill="#0f172a"/><text x="302" y="78" text-anchor="middle" font-family="Consolas, monospace" font-size="11.5" font-weight="800" fill="#4ade80">15:35:22</text>
    <text x="270" y="126" font-family="Arial, sans-serif" font-size="12" font-weight="900" fill="#1d4ed8">B</text>

    <rect x="64" y="156" width="38" height="16" rx="4" transform="rotate(-11.5 83 164)" fill="#2563eb"/>
    <rect x="44" y="106" width="84" height="24" rx="5" fill="#0f172a"/><text x="86" y="122" text-anchor="middle" font-family="Consolas, monospace" font-size="11.5" font-weight="800" fill="#4ade80">15:35:23</text>
    <text x="52" y="170" font-family="Arial, sans-serif" font-size="12" font-weight="900" fill="#1d4ed8">C</text>
  `);

  // Q26: 光的反射定律三联图（甲纸板 EO/OF + 乙折转NOF无反射光 + 丙熔盐塔追日镜）
  I["phy8-hy-q26"] = wrap(620, 195, `
    <rect width="620" height="195" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 甲 -->
    <rect x="12" y="12" width="188" height="171" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <rect x="34" y="34" width="144" height="96" fill="#ffffff" stroke="#475569" stroke-width="1.8"/>
    <line x1="106" y1="34" x2="106" y2="130" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 3"/>
    <line x1="48" y1="54" x2="106" y2="130" stroke="#dc2626" stroke-width="2.2"/>
    <line x1="106" y1="130" x2="164" y2="54" stroke="#2563eb" stroke-width="2.2"/>
    <rect x="26" y="130" width="160" height="12" rx="2" fill="#94a3b8"/>
    <text x="48" y="48" font-family="Arial, sans-serif" font-size="11" font-weight="800">E</text>
    <text x="106" y="28" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="800">N</text>
    <text x="164" y="48" font-family="Arial, sans-serif" font-size="11" font-weight="800">F</text>
    <text x="106" y="168" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800">甲 · 竖直纸板</text>

    <!-- 乙 -->
    <rect x="214" y="12" width="188" height="171" rx="10" fill="#fffbeb" stroke="#fde68a" stroke-width="1.3"/>
    <rect x="236" y="34" width="72" height="96" fill="#ffffff" stroke="#475569" stroke-width="1.8"/>
    <polygon points="308,34 366,20 366,116 308,130" fill="#f1f5f9" stroke="#475569" stroke-width="1.8"/>
    <line x1="252" y1="54" x2="308" y2="130" stroke="#dc2626" stroke-width="2.2"/>
    <rect x="228" y="130" width="160" height="12" rx="2" fill="#94a3b8"/>
    <text x="338" y="78" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="700" fill="#b91c1c">无反射光</text>
    <text x="308" y="168" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800">乙 · 后折 NOF</text>

    <!-- 丙：熔盐塔式光热电站追日镜 -->
    <rect x="416" y="12" width="192" height="171" rx="10" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.3"/>
    <rect x="434" y="54" width="20" height="84" fill="#94a3b8" stroke="#334155" stroke-width="1.6"/>
    <rect x="430" y="42" width="28" height="16" rx="2" fill="#fb923c" stroke="#c2410c" stroke-width="1.6"/>
    <text x="444" y="36" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="800" fill="#c2410c">吸热塔</text>
    <circle cx="584" cy="40" r="11" fill="#facc15" stroke="#ea580c" stroke-width="1.6"/>
    <line x1="516" y1="126" x2="554" y2="146" stroke="#0f172a" stroke-width="4"/>
    <polyline points="576,48 535,136 458,54" fill="none" stroke="#f59e0b" stroke-width="2.2"/>
    <text x="538" y="156" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="800" fill="#0369a1">追日镜</text>
    <text x="512" y="174" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800">丙 · 上午追日镜</text>
  `);

  // Q27: 平面镜成像实验（乙侧视 a1/a2/a3 + 丙俯视 A1-B1 6cm, A2-B2 4cm, A3-B3 11cm）
  I["phy8-hy-q27"] = wrap(600, 195, `
    <rect width="600" height="195" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 乙：侧视 a1 / a2 / a3 -->
    <rect x="12" y="12" width="276" height="171" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <line x1="28" y1="142" x2="272" y2="142" stroke="#334155" stroke-width="2.2"/>
    <line x1="146" y1="34" x2="146" y2="142" stroke="#0284c7" stroke-width="3"/>
    <text x="146" y="28" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#0369a1">玻璃板</text>
    <!-- a1 蜡烛 A，a2 蜡烛 B（等距），a3 偏远点 -->
    <rect x="84" y="96" width="12" height="46" rx="2" fill="#fb7185" stroke="#be123c" stroke-width="1.4"/>
    <path d="M 90,94 Q 84,82 90,72 Q 96,82 90,94 Z" fill="#facc15" stroke="#ea580c" stroke-width="1.3"/>
    <text x="90" y="158" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="800" fill="#be123c">a₁</text>
    <rect x="196" y="96" width="12" height="46" rx="2" fill="#fda4af" stroke="#9f1239" stroke-width="1.4"/>
    <text x="202" y="158" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="800" fill="#15803d">a₂</text>
    <circle cx="242" cy="142" r="3" fill="#64748b"/>
    <text x="242" y="158" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="800" fill="#64748b">a₃</text>
    <text x="150" y="176" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800">乙 · 侧视位置标记</text>

    <!-- 丙：俯视白纸数据记录（6cm/6cm, 4cm/4cm, 11cm/11cm） -->
    <rect x="302" y="12" width="286" height="171" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
    <line x1="445" y1="30" x2="445" y2="156" stroke="#0284c7" stroke-width="2.4"/>
    <text x="445" y="25" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="800" fill="#0369a1">玻璃板的位置</text>
    <!-- 3组等距水平虚线 -->
    <line x1="385" y1="54" x2="505" y2="54" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 3"/>
    <circle cx="385" cy="54" r="3.5" fill="#dc2626"/><circle cx="505" cy="54" r="3.5" fill="#2563eb"/>
    <text x="374" y="58" text-anchor="end" font-family="Arial, sans-serif" font-size="10.5" font-weight="800">A₁</text>
    <text x="514" y="58" font-family="Arial, sans-serif" font-size="10.5" font-weight="800">B₁</text>
    <text x="415" y="50" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#475569">6cm</text>
    <text x="475" y="50" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#475569">6cm</text>

    <line x1="405" y1="94" x2="485" y2="94" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 3"/>
    <circle cx="405" cy="94" r="3.5" fill="#dc2626"/><circle cx="485" cy="94" r="3.5" fill="#2563eb"/>
    <text x="394" y="98" text-anchor="end" font-family="Arial, sans-serif" font-size="10.5" font-weight="800">A₂</text>
    <text x="494" y="98" font-family="Arial, sans-serif" font-size="10.5" font-weight="800">B₂</text>
    <text x="425" y="90" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#475569">4cm</text>
    <text x="465" y="90" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#475569">4cm</text>

    <line x1="338" y1="134" x2="552" y2="134" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 3"/>
    <circle cx="338" cy="134" r="3.5" fill="#dc2626"/><circle cx="552" cy="134" r="3.5" fill="#2563eb"/>
    <text x="328" y="138" text-anchor="end" font-family="Arial, sans-serif" font-size="10.5" font-weight="800">A₃</text>
    <text x="560" y="138" font-family="Arial, sans-serif" font-size="10.5" font-weight="800">B₃</text>
    <text x="392" y="130" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#475569">11cm</text>
    <text x="498" y="130" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#475569">11cm</text>
    <text x="445" y="176" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800">丙 · 白纸等距记录</text>
  `);
})();