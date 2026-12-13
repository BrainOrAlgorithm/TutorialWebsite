/**
 * 泉城学库 PRO · 2026.11济南市历下区九年级物理学情调研 1:1 全彩护眼矢量图示库（严格原卷零泄题版）
 * 题干图严守 1:1 原卷还原，绝不添加任何非原卷解题提示或答案数值；规范答案图严格置于 -ans 中。
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function wrap(w, h, inner) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="2026.11历下九上期中物理1:1矢量图示">${inner}</svg>`;
  }

  // Q3: 抽水机水路模型（严格无“类比电源”剧透文字）
  I["phy9-lx-q3"] = wrap(380, 210, `
    <rect width="380" height="210" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="44" y="42" width="66" height="126" fill="#ffffff" stroke="#334155" stroke-width="2"/>
    <rect x="46" y="68" width="62" height="98" fill="#bae6fd"/>
    <text x="77" y="60" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-weight="800" fill="#1e293b">A</text>
    <rect x="270" y="42" width="66" height="126" fill="#ffffff" stroke="#334155" stroke-width="2"/>
    <rect x="272" y="122" width="62" height="44" fill="#bae6fd"/>
    <text x="303" y="114" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-weight="800" fill="#1e293b">B</text>
    <polyline points="303,144 303,26 77,26 77,68" fill="none" stroke="#0284c7" stroke-width="6" stroke-linejoin="round"/>
    <circle cx="190" cy="26" r="20" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
    <text x="190" y="30" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="800" fill="#92400e">抽水机</text>
    <polygon points="140,26 152,21 152,31" fill="#dc2626"/>
    <line x1="110" y1="146" x2="270" y2="146" stroke="#0284c7" stroke-width="8"/>
    <rect x="136" y="132" width="24" height="28" rx="4" fill="#f1f5f9" stroke="#334155" stroke-width="1.8"/>
    <text x="148" y="176" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#334155">阀门</text>
    <circle cx="222" cy="146" r="18" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
    <line x1="210" y1="134" x2="234" y2="158" stroke="#16a34a" stroke-width="2"/>
    <line x1="234" y1="134" x2="210" y2="158" stroke="#16a34a" stroke-width="2"/>
    <text x="222" y="182" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#15803d">水轮机</text>
    <polygon points="190,146 178,141 178,151" fill="#dc2626"/>
    <text x="190" y="201" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" fill="#64748b">3 题图</text>
  `);

  // Q4: 塑料棒靠近铝箔条（严格不写“带电体”剧透）
  I["phy9-lx-q4"] = wrap(320, 175, `
    <rect width="320" height="175" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <line x1="88" y1="22" x2="188" y2="22" stroke="#334155" stroke-width="3"/>
    <line x1="138" y1="22" x2="138" y2="96" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3 2"/>
    <text x="108" y="64" font-family="Microsoft YaHei, sans-serif" font-size="11" fill="#475569">绝缘线</text>
    <rect x="74" y="92" width="128" height="10" rx="3" fill="#cbd5e1" stroke="#475569" stroke-width="1.6" transform="rotate(-8 138 97)"/>
    <text x="96" y="124" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#334155">铝箔条</text>
    <rect x="218" y="72" width="76" height="14" rx="5" fill="#fb923c" stroke="#c2410c" stroke-width="1.8" transform="rotate(-14 256 79)"/>
    <text x="256" y="116" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#334155">塑料棒</text>
    <text x="160" y="162" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" fill="#64748b">4 题图</text>
  `);

  // Q5 四个电路选项图（纯规范电路，统一同色无任何绿标/文字剧透！）
  I["phy9-lx-q5-a"] = wrap(210, 145, `
    <rect width="210" height="145" rx="10" fill="#fffdf9"/>
    <polyline points="30,118 30,26 84,26" fill="none" stroke="#1e293b" stroke-width="2"/>
    <line x1="84" y1="16" x2="84" y2="36" stroke="#1e293b" stroke-width="2"/><line x1="92" y1="20" x2="92" y2="32" stroke="#1e293b" stroke-width="3.2"/>
    <polyline points="92,26 180,26 180,118 30,118" fill="none" stroke="#1e293b" stroke-width="2"/>
    <line x1="30" y1="72" x2="180" y2="72" stroke="#1e293b" stroke-width="2"/>
    <circle cx="105" cy="72" r="13" fill="#fef9c3" stroke="#1e293b" stroke-width="1.8"/>
    <line x1="97" y1="64" x2="113" y2="80" stroke="#1e293b" stroke-width="1.6"/><line x1="113" y1="64" x2="97" y2="80" stroke="#1e293b" stroke-width="1.6"/>
    <rect x="78" y="110" width="54" height="16" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.8"/>
    <line x1="105" y1="96" x2="105" y2="110" stroke="#1e293b" stroke-width="2"/>
  `);
  I["phy9-lx-q5-b"] = wrap(210, 145, `
    <rect width="210" height="145" rx="10" fill="#fffdf9"/>
    <polyline points="30,112 30,26 84,26" fill="none" stroke="#1e293b" stroke-width="2"/>
    <line x1="84" y1="16" x2="84" y2="36" stroke="#1e293b" stroke-width="2"/><line x1="92" y1="20" x2="92" y2="32" stroke="#1e293b" stroke-width="3.2"/>
    <polyline points="92,26 180,26 180,94 112,94" fill="none" stroke="#1e293b" stroke-width="2"/>
    <polyline points="30,112 56,112" fill="none" stroke="#1e293b" stroke-width="2"/>
    <circle cx="69" cy="112" r="13" fill="#fef9c3" stroke="#1e293b" stroke-width="1.8"/>
    <line x1="61" y1="104" x2="77" y2="120" stroke="#1e293b" stroke-width="1.6"/><line x1="77" y1="104" x2="61" y2="120" stroke="#1e293b" stroke-width="1.6"/>
    <polyline points="82,112 96,112 96,94 112,94" fill="none" stroke="#1e293b" stroke-width="2"/>
    <rect x="106" y="104" width="54" height="16" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.8"/>
  `);
  I["phy9-lx-q5-c"] = wrap(210, 145, `
    <rect width="210" height="145" rx="10" fill="#fffdf9"/>
    <polyline points="30,112 30,26 84,26" fill="none" stroke="#1e293b" stroke-width="2"/>
    <line x1="84" y1="16" x2="84" y2="36" stroke="#1e293b" stroke-width="2"/><line x1="92" y1="20" x2="92" y2="32" stroke="#1e293b" stroke-width="3.2"/>
    <polyline points="92,26 180,26 180,112 160,112" fill="none" stroke="#1e293b" stroke-width="2"/>
    <line x1="30" y1="112" x2="56" y2="112" stroke="#1e293b" stroke-width="2"/>
    <circle cx="69" cy="112" r="13" fill="#fef9c3" stroke="#1e293b" stroke-width="1.8"/>
    <line x1="61" y1="104" x2="77" y2="120" stroke="#1e293b" stroke-width="1.6"/><line x1="77" y1="104" x2="61" y2="120" stroke="#1e293b" stroke-width="1.6"/>
    <line x1="82" y1="112" x2="106" y2="112" stroke="#1e293b" stroke-width="2"/>
    <rect x="106" y="104" width="54" height="16" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.8"/>
  `);
  I["phy9-lx-q5-d"] = wrap(210, 145, `
    <rect width="210" height="145" rx="10" fill="#fffdf9"/>
    <polyline points="30,112 30,26 84,26" fill="none" stroke="#1e293b" stroke-width="2"/>
    <line x1="84" y1="16" x2="84" y2="36" stroke="#1e293b" stroke-width="2"/><line x1="92" y1="20" x2="92" y2="32" stroke="#1e293b" stroke-width="3.2"/>
    <polyline points="92,26 180,26 180,92 133,92 133,104" fill="none" stroke="#1e293b" stroke-width="2"/>
    <line x1="30" y1="112" x2="56" y2="112" stroke="#1e293b" stroke-width="2"/>
    <circle cx="69" cy="112" r="13" fill="#fef9c3" stroke="#1e293b" stroke-width="1.8"/>
    <line x1="61" y1="104" x2="77" y2="120" stroke="#1e293b" stroke-width="1.6"/><line x1="77" y1="104" x2="61" y2="120" stroke="#1e293b" stroke-width="1.6"/>
    <line x1="82" y1="112" x2="106" y2="112" stroke="#1e293b" stroke-width="2"/>
    <rect x="106" y="104" width="54" height="16" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.8"/>
  `);

  // Q7, Q8, Q9, Q10, Q12, Q13, Q14, Q15, Q17, Q18
  I["phy9-lx-q7"] = wrap(340, 180, `
    <rect width="340" height="180" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="52" y="54" width="84" height="92" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
    <line x1="78" y1="24" x2="78" y2="128" stroke="#dc2626" stroke-width="2.4"/>
    <path d="M 108,28 L 108,118 Q 108,132 116,132 Q 124,132 124,118 L 124,28" fill="none" stroke="#334155" stroke-width="2.2"/>
    <text x="94" y="164" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12.5" font-weight="700" fill="#0369a1">水</text>
    <rect x="204" y="54" width="84" height="92" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
    <line x1="230" y1="24" x2="230" y2="128" stroke="#dc2626" stroke-width="2.4"/>
    <path d="M 260,28 L 260,118 Q 260,132 268,132 Q 276,132 276,118 L 276,28" fill="none" stroke="#334155" stroke-width="2.2"/>
    <text x="246" y="164" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12.5" font-weight="700" fill="#a16207">食用油</text>
  `);

  I["phy9-lx-q8"] = wrap(280, 155, `
    <rect width="280" height="155" rx="14" fill="#fffbeb" stroke="#e2e8f0" stroke-width="1.4"/>
    <ellipse cx="140" cy="96" rx="92" ry="38" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
    <ellipse cx="104" cy="92" rx="32" ry="18" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>
    <ellipse cx="152" cy="84" rx="34" ry="18" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>
    <ellipse cx="170" cy="106" rx="30" ry="16" fill="#d97706" stroke="#92400e" stroke-width="2"/>
    <text x="140" y="144" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#64748b">8 题图</text>
  `);

  I["phy9-lx-q9"] = wrap(440, 175, `
    <rect width="440" height="175" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="16" y="14" width="194" height="146" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <rect x="64" y="64" width="96" height="44" rx="10" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
    <rect x="160" y="76" width="14" height="20" rx="3" fill="#2563eb"/>
    <path d="M 96,52 Q 112,42 128,52" fill="none" stroke="#dc2626" stroke-width="2.2"/>
    <text x="113" y="144" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#334155">甲</text>
    <rect x="230" y="14" width="194" height="146" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <rect x="256" y="64" width="84" height="44" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
    <circle cx="356" cy="84" r="14" fill="#f1f5f9" stroke="#94a3b8" stroke-dasharray="3 2"/>
    <circle cx="372" cy="76" r="10" fill="#f1f5f9" stroke="#94a3b8" stroke-dasharray="3 2"/>
    <rect x="392" y="68" width="14" height="18" rx="3" fill="#dc2626" transform="rotate(24 399 77)"/>
    <text x="327" y="144" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#334155">乙</text>
  `);

  I["phy9-lx-q10"] = wrap(340, 170, `
    <rect width="340" height="170" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="44" y="24" width="252" height="114" rx="10" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
    <circle cx="116" cy="68" r="18" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
    <circle cx="84" cy="68" r="4" fill="#1e293b"/><text x="72" y="73" font-family="Times New Roman, serif" font-size="13.5" font-weight="800">A</text>
    <circle cx="148" cy="68" r="4" fill="#1e293b"/><text x="155" y="73" font-family="Times New Roman, serif" font-size="13.5" font-weight="800">B</text>
    <circle cx="224" cy="68" r="18" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
    <circle cx="192" cy="68" r="4" fill="#1e293b"/><text x="180" y="73" font-family="Times New Roman, serif" font-size="13.5" font-weight="800">C</text>
    <circle cx="256" cy="68" r="4" fill="#1e293b"/><text x="263" y="73" font-family="Times New Roman, serif" font-size="13.5" font-weight="800">D</text>
    <rect x="86" y="106" width="70" height="20" rx="4" fill="#fef3c7" stroke="#b45309"/><text x="121" y="120" text-anchor="middle" font-size="11" font-weight="700">电源</text>
    <rect x="192" y="106" width="60" height="20" rx="4" fill="#f8fafc" stroke="#334155"/><text x="222" y="120" text-anchor="middle" font-size="11" font-weight="700">开关</text>
    <text x="170" y="156" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" fill="#64748b">10 题图</text>
  `);

  I["phy9-lx-q12"] = wrap(600, 165, `
    <rect width="600" height="165" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <g font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#1e293b" text-anchor="middle">
      <rect x="12" y="14" width="136" height="136" rx="8" fill="#f0f9ff" stroke="#bae6fd"/>
      <rect x="52" y="52" width="56" height="62" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
      <line x1="80" y1="26" x2="80" y2="96" stroke="#dc2626" stroke-width="2.4"/><circle cx="80" cy="96" r="3.5" fill="#dc2626"/>
      <text x="80" y="138">甲</text>
      <rect x="158" y="14" width="136" height="136" rx="8" fill="#fef2f2" stroke="#fecaca"/>
      <rect x="194" y="42" width="64" height="58" fill="none" stroke="#1e293b" stroke-width="1.8"/>
      <circle cx="226" cy="42" r="12" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/><text x="226" y="46" font-size="11" fill="#dc2626">A</text>
      <circle cx="226" cy="100" r="11" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.8"/>
      <text x="226" y="138">乙</text>
      <rect x="304" y="14" width="136" height="136" rx="8" fill="#fffbeb" stroke="#fde68a"/>
      <rect x="358" y="42" width="28" height="72" rx="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
      <circle cx="372" cy="102" r="7" fill="#f97316"/>
      <line x1="372" y1="24" x2="372" y2="66" stroke="#334155" stroke-width="3"/>
      <text x="372" y="138">丙</text>
      <rect x="450" y="14" width="136" height="136" rx="8" fill="#f0fdf4" stroke="#bbf7d0"/>
      <rect x="488" y="54" width="60" height="58" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
      <rect x="508" y="34" width="20" height="62" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
      <text x="518" y="138">丁</text>
    </g>
  `);

  I["phy9-lx-q13"] = wrap(600, 165, `
    <rect width="600" height="165" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <g font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#1e293b" text-anchor="middle">
      <rect x="12" y="14" width="136" height="136" rx="8" fill="#fef2f2" stroke="#fecaca"/>
      <rect x="38" y="42" width="84" height="64" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
      <line x1="58" y1="42" x2="58" y2="106" stroke="#dc2626" stroke-width="1.6"/>
      <line x1="80" y1="42" x2="80" y2="106" stroke="#dc2626" stroke-width="1.6"/>
      <line x1="102" y1="42" x2="102" y2="106" stroke="#dc2626" stroke-width="1.6"/>
      <text x="80" y="138">甲</text>
      <rect x="158" y="14" width="136" height="136" rx="8" fill="#f0f9ff" stroke="#bae6fd"/>
      <rect x="176" y="88" width="100" height="24" rx="6" fill="#ffffff" stroke="#94a3b8"/>
      <circle cx="204" cy="64" r="3" fill="#0284c7"/><circle cx="226" cy="54" r="3" fill="#0284c7"/><circle cx="248" cy="68" r="3" fill="#0284c7"/>
      <text x="226" y="138">乙</text>
      <rect x="304" y="14" width="136" height="136" rx="8" fill="#fffbeb" stroke="#fde68a"/>
      <rect x="348" y="54" width="48" height="58" rx="4" fill="#fed7aa" stroke="#ea580c" stroke-width="2"/>
      <rect x="356" y="34" width="32" height="12" rx="3" fill="#334155"/>
      <text x="372" y="138">丙</text>
      <rect x="450" y="14" width="136" height="136" rx="8" fill="#faf5ff" stroke="#e9d5ff"/>
      <ellipse cx="518" cy="62" rx="26" ry="30" fill="#c084fc" stroke="#7e22ce" stroke-width="2"/>
      <path d="M 492,102 Q 504,92 512,96 M 544,102 Q 532,92 524,96" fill="none" stroke="#1e293b" stroke-width="2"/>
      <text x="518" y="138">丁</text>
    </g>
  `);

  I["phy9-lx-q14"] = wrap(440, 195, `
    <rect width="440" height="195" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="24" y="18" width="248" height="156" rx="8" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.8"/>
    <g font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#1e293b">
      <text x="36" y="42">a 镍铬 (l, S)</text><line x1="126" y1="38" x2="210" y2="38" stroke="#334155" stroke-width="2.4"/>
      <text x="36" y="80">b 镍铬 (1.5l, S)</text><line x1="126" y1="76" x2="254" y2="76" stroke="#334155" stroke-width="2.4"/>
      <text x="36" y="118">c 镍铬 (l, 2S)</text><line x1="126" y1="114" x2="210" y2="114" stroke="#334155" stroke-width="4.8"/>
      <text x="36" y="156">d 锰铜 (l, S)</text><line x1="126" y1="152" x2="210" y2="152" stroke="#b45309" stroke-width="2.4"/>
    </g>
    <rect x="304" y="28" width="110" height="32" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
    <text x="359" y="49" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#0369a1">学生电源</text>
    <circle cx="359" cy="108" r="20" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
    <text x="359" y="113" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-weight="800" fill="#b91c1c">A</text>
    <rect x="322" y="146" width="74" height="24" rx="5" fill="#f1f5f9" stroke="#475569" stroke-width="1.6"/>
    <text x="359" y="162" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700">开关</text>
  `);

  I["phy9-lx-q15"] = wrap(380, 200, `
    <rect width="380" height="200" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <polyline points="54,162 54,42 326,42 326,162 54,162" fill="none" stroke="#1e293b" stroke-width="2.2"/>
    <line x1="54" y1="102" x2="326" y2="102" stroke="#1e293b" stroke-width="2.2"/>
    <circle cx="190" cy="42" r="18" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/>
    <text x="190" y="47" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#1d4ed8">甲</text>
    <circle cx="134" cy="102" r="16" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
    <text x="134" y="107" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#15803d">绿</text>
    <circle cx="246" cy="102" r="16" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
    <text x="246" y="107" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#b91c1c">红</text>
    <line x1="190" y1="102" x2="190" y2="162" stroke="#1e293b" stroke-width="2"/>
    <circle cx="190" cy="134" r="16" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/>
    <text x="190" y="139" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12.5" font-weight="800" fill="#b45309">乙</text>
    <text x="114" y="182" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700" fill="#1e293b">S₁</text>
    <text x="266" y="182" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700" fill="#1e293b">S₂</text>
    <text x="190" y="194" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" fill="#64748b">15 题图</text>
  `);

  I["phy9-lx-q17"] = wrap(340, 175, `
    <rect width="340" height="175" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="34" y="108" width="90" height="40" fill="#38bdf8" stroke="#0369a1" stroke-width="1.8"/>
    <text x="79" y="133" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#ffffff">海水</text>
    <rect x="216" y="108" width="90" height="40" fill="#38bdf8" stroke="#0369a1" stroke-width="1.8"/>
    <text x="261" y="133" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#ffffff">海水</text>
    <rect x="134" y="114" width="72" height="34" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
    <text x="170" y="136" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#0369a1">淡水池</text>
    <polyline points="26,48 170,104 314,48" fill="none" stroke="#64748b" stroke-width="3.2"/>
    <text x="170" y="34" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#64748b">玻璃板</text>
  `);

  I["phy9-lx-q18"] = wrap(540, 180, `
    <rect width="540" height="180" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="14" y="14" width="166" height="152" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <rect x="32" y="64" width="78" height="44" rx="6" fill="#0284c7" stroke="#0369a1" stroke-width="2"/>
    <polygon points="110,74 140,66 130,86 142,102 110,98" fill="#f97316"/>
    <rect x="148" y="68" width="22" height="36" rx="4" fill="#ef4444"/>
    <text x="97" y="152" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700">甲</text>

    <rect x="192" y="14" width="162" height="152" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <rect x="242" y="40" width="62" height="84" fill="#e0f2fe" stroke="#334155" stroke-width="2"/>
    <rect x="246" y="78" width="54" height="22" fill="#94a3b8" stroke="#334155"/>
    <line x1="256" y1="32" x2="256" y2="52" stroke="#16a34a" stroke-width="3"/>
    <path d="M 273,104 L 273,120 M 268,114 L 273,120 L 278,114" fill="none" stroke="#0284c7" stroke-width="2.2"/>
    <text x="273" y="152" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700">乙</text>

    <rect x="366" y="14" width="160" height="152" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <rect x="416" y="40" width="62" height="84" fill="#fee2e2" stroke="#334155" stroke-width="2"/>
    <rect x="420" y="78" width="54" height="22" fill="#94a3b8" stroke="#334155"/>
    <polygon points="447,42 440,56 449,56 444,68 455,52 446,52" fill="#dc2626"/>
    <path d="M 447,104 L 447,120 M 442,114 L 447,120 L 452,114" fill="none" stroke="#dc2626" stroke-width="2.2"/>
    <text x="446" y="152" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700">丙</text>
  `);

  // Q20-ans & Q21-ans
  I["phy9-lx-q20-ans"] = wrap(360, 190, `
    <rect width="360" height="190" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <polyline points="68,152 68,36 292,36 292,152 68,152" fill="none" stroke="#1e293b" stroke-width="2.2"/>
    <line x1="68" y1="88" x2="292" y2="88" stroke="#1e293b" stroke-width="2.2"/>
    <circle cx="68" cy="88" r="3.4" fill="#1e293b"/><circle cx="292" cy="88" r="3.4" fill="#1e293b"/>
    <circle cx="180" cy="36" r="15" fill="#fef9c3" stroke="#1e293b" stroke-width="2"/><text x="180" y="17" text-anchor="middle" font-size="12.5" font-weight="700">L₁</text>
    <circle cx="180" cy="88" r="15" fill="#fef9c3" stroke="#1e293b" stroke-width="2"/><text x="180" y="69" text-anchor="middle" font-size="12.5" font-weight="700">L₂</text>
    <circle cx="68" cy="122" r="14" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="68" y="127" text-anchor="middle" font-size="12" font-weight="800" fill="#b91c1c">A</text>
    <line x1="148" y1="138" x2="148" y2="166" stroke="#1e293b" stroke-width="2"/><line x1="160" y1="144" x2="160" y2="160" stroke="#1e293b" stroke-width="3.6"/>
    <circle cx="222" cy="152" r="2.6" fill="#1e293b"/><circle cx="250" cy="152" r="2.6" fill="#1e293b"/>
    <line x1="222" y1="152" x2="246" y2="138" stroke="#1e293b" stroke-width="2.2"/><text x="236" y="172" text-anchor="middle" font-size="12.5" font-style="italic" font-weight="700">S</text>
    <text x="180" y="185" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#15803d">参考电路图：L₁、L₂ 并联，干路串接 A、电源、S</text>
  `);

  I["phy9-lx-q21-ans"] = wrap(340, 175, `
    <rect width="340" height="175" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="64" y="34" width="212" height="106" fill="none" stroke="#1e293b" stroke-width="2.2"/>
    <line x1="50" y1="78" x2="78" y2="78" stroke="#1e293b" stroke-width="2"/><line x1="56" y1="90" x2="72" y2="90" stroke="#1e293b" stroke-width="3.6"/>
    <circle cx="152" cy="34" r="2.8" fill="#1e293b"/><circle cx="184" cy="34" r="2.8" fill="#1e293b"/>
    <line x1="152" y1="34" x2="180" y2="18" stroke="#dc2626" stroke-width="2.2"/><text x="168" y="54" text-anchor="middle" font-size="13" font-style="italic" font-weight="700" fill="#dc2626">S₁</text>
    <circle cx="276" cy="70" r="2.8" fill="#1e293b"/><circle cx="276" cy="100" r="2.8" fill="#1e293b"/>
    <line x1="276" y1="70" x2="292" y2="96" stroke="#dc2626" stroke-width="2.2"/><text x="256" y="90" text-anchor="middle" font-size="13" font-style="italic" font-weight="700" fill="#dc2626">S₂</text>
    <circle cx="170" cy="140" r="16" fill="#fef9c3" stroke="#1e293b" stroke-width="2"/>
    <line x1="160" y1="130" x2="180" y2="150" stroke="#1e293b" stroke-width="1.8"/><line x1="180" y1="130" x2="160" y2="150" stroke="#1e293b" stroke-width="1.8"/>
    <text x="170" y="168" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#15803d">参考电路图：S₁、S₂ 与照明灯单回路串联</text>
  `);

  I["phy9-lx-q22"] = wrap(340, 185, `
    <rect width="340" height="185" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <polyline points="56,148 56,36 284,36 284,148 56,148" fill="none" stroke="#1e293b" stroke-width="2.2"/>
    <line x1="56" y1="90" x2="284" y2="90" stroke="#1e293b" stroke-width="2.2"/>
    <rect x="106" y="25" width="52" height="22" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="132" y="40" text-anchor="middle" font-size="13" font-weight="800" fill="#0369a1">R₁</text>
    <circle cx="212" cy="36" r="15" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="212" y="41" text-anchor="middle" font-size="12" font-weight="800" fill="#b91c1c">A₁</text>
    <rect x="142" y="79" width="56" height="22" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="170" y="94" text-anchor="middle" font-size="13" font-weight="800" fill="#b45309">R₂</text>
    <circle cx="104" cy="148" r="15" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="104" y="153" text-anchor="middle" font-size="12.5" font-weight="800" fill="#b91c1c">A</text>
    <text x="170" y="176" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" fill="#64748b">22 题图</text>
  `);

  I["phy9-lx-q24"] = wrap(360, 195, `
    <rect width="360" height="195" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="52" y="46" width="256" height="106" fill="none" stroke="#1e293b" stroke-width="2.2"/>
    <rect x="92" y="35" width="60" height="22" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="122" y="28" text-anchor="middle" font-size="13" font-style="italic" font-weight="700">R</text>
    <circle cx="228" cy="46" r="16" fill="#fef9c3" stroke="#ca8a04" stroke-width="2"/><text x="228" y="25" text-anchor="middle" font-size="13" font-style="italic" font-weight="700">L</text>
    <polyline points="196,46 196,94 260,94 260,46" fill="none" stroke="#0284c7" stroke-width="2"/>
    <circle cx="228" cy="94" r="15" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="228" y="99" text-anchor="middle" font-size="13" font-weight="800" fill="#0369a1">V</text>
    <circle cx="308" cy="98" r="15" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="308" y="103" text-anchor="middle" font-size="13" font-weight="800" fill="#b91c1c">A</text>
    <text x="180" y="178" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" fill="#64748b">24 题图</text>
  `);

  // Q25（无“玻璃泡触底→上调铁杆a”剧透！）
  I["phy9-lx-q25"] = wrap(460, 180, `
    <rect width="460" height="180" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="16" y="14" width="188" height="152" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <line x1="48" y1="24" x2="48" y2="152" stroke="#334155" stroke-width="3"/>
    <line x1="48" y1="48" x2="112" y2="48" stroke="#475569" stroke-width="2.4"/><text x="78" y="42" font-size="11.5" font-weight="800" fill="#1e293b">铁杆 a</text>
    <line x1="48" y1="118" x2="146" y2="118" stroke="#475569" stroke-width="2.4"/><text x="72" y="134" font-size="11.5" font-weight="800" fill="#1e293b">铁圈 b</text>
    <rect x="86" y="66" width="54" height="52" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
    <line x1="112" y1="34" x2="112" y2="116" stroke="#dc2626" stroke-width="2.4"/><circle cx="112" cy="116" r="3.5" fill="#dc2626"/>
    <text x="110" y="156" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">甲</text>

    <rect x="218" y="14" width="226" height="152" rx="8" fill="#fffbeb" stroke="#fcd34d"/>
    <g font-family="Microsoft YaHei, sans-serif" font-size="11" fill="#475569">
      <text x="331" y="38" text-anchor="middle" font-weight="800" fill="#b45309">乙 · 科学书屋：影响沸点的因素</text>
      <text x="230" y="66">① 水中溶入食盐、糖等物质沸点升高；</text>
      <text x="242" y="86">水中加入酒精等物质沸点降低。</text>
      <text x="230" y="112">② 液面上方气压降低，水的沸点降低</text>
      <text x="242" y="132">（珠峰山顶水的沸点约 73.5℃）。</text>
    </g>
  `);

  // Q26（无“测L₁”和“改用0~3V”剧透！保留真实双量程 0~15V 刻度盘与指针位置）
  I["phy9-lx-q26"] = wrap(540, 180, `
    <rect width="540" height="180" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="14" y="14" width="240" height="152" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <rect x="44" y="46" width="180" height="78" fill="none" stroke="#1e293b" stroke-width="2"/>
    <circle cx="96" cy="46" r="14" fill="#fef9c3" stroke="#ca8a04" stroke-width="2"/><text x="96" y="51" text-anchor="middle" font-size="12" font-weight="700">L₁</text>
    <circle cx="172" cy="46" r="14" fill="#fef9c3" stroke="#ca8a04" stroke-width="2"/><text x="172" y="51" text-anchor="middle" font-size="12" font-weight="700">L₂</text>
    <text x="58" y="38" font-size="13" font-weight="800" fill="#1e293b">C</text>
    <text x="132" y="38" font-size="13" font-weight="800" fill="#1e293b">B</text>
    <text x="206" y="38" font-size="13" font-weight="800" fill="#1e293b">A</text>
    <text x="134" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">甲</text>

    <rect x="272" y="14" width="254" height="152" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <path d="M 316,108 A 82,82 0 0 1 482,108" fill="none" stroke="#334155" stroke-width="2"/>
    <g font-family="Times New Roman, serif" font-size="10.5" font-weight="700" fill="#334155" text-anchor="middle">
      <text x="314" y="99">0</text><text x="364" y="58">5</text><text x="434" y="58">10</text><text x="484" y="99">15</text>
      <text x="366" y="75">1</text><text x="432" y="75">2</text><text x="472" y="110">3</text>
    </g>
    <!-- 指向 15V 档第 5 格 (2.5V) -->
    <line x1="399" y1="122" x2="342" y2="78" stroke="#dc2626" stroke-width="2.4"/>
    <circle cx="399" cy="122" r="4" fill="#1e293b"/>
    <text x="399" y="102" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="800" fill="#334155">V</text>
    <circle cx="356" cy="138" r="4" fill="#1e293b"/><text x="356" y="131" text-anchor="middle" font-size="10">-</text>
    <circle cx="399" cy="138" r="4" fill="#ffffff" stroke="#334155" stroke-width="1.5"/><text x="399" y="131" text-anchor="middle" font-size="10">3</text>
    <circle cx="442" cy="138" r="4" fill="#dc2626"/><text x="442" y="131" text-anchor="middle" font-size="10">15</text>
    <text x="399" y="158" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">丙</text>
  `);

  // Q27（真实双量程指针指在 0.48A 处无“0.48A”剧透；图丁真实标坐标点无“未控压”剧透！）
  I["phy9-lx-q27"] = wrap(580, 200, `
    <rect width="580" height="200" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="14" y="14" width="258" height="172" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <path d="M 56,118 A 86,86 0 0 1 230,118" fill="none" stroke="#334155" stroke-width="2"/>
    <g font-family="Times New Roman, serif" font-size="10.5" font-weight="700" fill="#334155" text-anchor="middle">
      <text x="54" y="110">0</text><text x="108" y="64">1</text><text x="178" y="64">2</text><text x="232" y="110">3</text>
      <text x="112" y="82">0.2</text><text x="174" y="82">0.4</text><text x="220" y="122">0.6</text>
    </g>
    <!-- 指向 0.48A（0.4 与 0.6 之间偏 0.4 第 4 小格） -->
    <line x1="143" y1="134" x2="205" y2="80" stroke="#dc2626" stroke-width="2.4"/>
    <circle cx="143" cy="134" r="4" fill="#1e293b"/>
    <text x="143" y="112" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="800" fill="#334155">A</text>
    <circle cx="96" cy="154" r="4.5" fill="#1e293b"/><text x="96" y="146" text-anchor="middle" font-size="10">-</text>
    <circle cx="143" cy="154" r="4.5" fill="#dc2626"/><text x="143" y="146" text-anchor="middle" font-size="10">0.6</text>
    <circle cx="190" cy="154" r="4.5" fill="#ffffff" stroke="#334155" stroke-width="1.5"/><text x="190" y="146" text-anchor="middle" font-size="10">3</text>
    <text x="143" y="178" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">丙</text>

    <rect x="288" y="14" width="278" height="172" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <line x1="336" y1="150" x2="544" y2="150" stroke="#334155" stroke-width="1.6"/>
    <line x1="336" y1="150" x2="336" y2="34" stroke="#334155" stroke-width="1.6"/>
    <path d="M 380,62 Q 422,94 468,110 Q 504,118 528,122" fill="none" stroke="#0284c7" stroke-width="2.4"/>
    <circle cx="380" cy="62" r="3" fill="#0284c7"/><circle cx="428" cy="96" r="3" fill="#0284c7"/>
    <circle cx="476" cy="112" r="3" fill="#0284c7"/><circle cx="524" cy="121" r="3" fill="#0284c7"/>
    <g font-family="Times New Roman, serif" font-size="10" fill="#334155" text-anchor="end">
      <text x="331" y="153">0</text><text x="331" y="124">0.10</text><text x="331" y="96">0.16</text><text x="331" y="66">0.25 A</text>
    </g>
    <g font-family="Times New Roman, serif" font-size="10.5" fill="#334155" text-anchor="middle">
      <text x="380" y="164">5</text><text x="428" y="164">10</text><text x="476" y="164">15</text><text x="524" y="164">20 Ω</text>
    </g>
    <text x="427" y="180" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">丁</text>
  `);

  I["phy9-lx-q27-ans"] = wrap(420, 210, `
    <rect width="420" height="210" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <line x1="56" y1="168" x2="386" y2="168" stroke="#334155" stroke-width="1.8"/>
    <line x1="56" y1="168" x2="56" y2="28" stroke="#334155" stroke-width="1.8"/>
    <path d="M 102,46 Q 116,80 164,115.2 Q 210,132 272,141.6 Q 312,146 340,148" fill="none" stroke="#dc2626" stroke-width="2.6"/>
    <circle cx="110" cy="62.4" r="4" fill="#dc2626"/><circle cx="164" cy="115.2" r="4" fill="#dc2626"/>
    <circle cx="218" cy="132.8" r="4" fill="#dc2626"/><circle cx="272" cy="141.6" r="4" fill="#dc2626"/>
    <g font-family="Times New Roman, serif" font-size="11" fill="#334155" text-anchor="end">
      <text x="50" y="172">0</text><text x="50" y="128">0.2</text><text x="50" y="84">0.4</text><text x="50" y="40">0.6 A</text>
    </g>
    <g font-family="Times New Roman, serif" font-size="11" fill="#334155" text-anchor="middle">
      <text x="110" y="184">5</text><text x="164" y="184">10</text><text x="218" y="184">15</text><text x="272" y="184">20</text><text x="326" y="184">25 Ω</text>
    </g>
    <text x="210" y="201" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#15803d">参考作图：平滑双曲线（I·R = 2.4 V 恒定）</text>
  `);
})();