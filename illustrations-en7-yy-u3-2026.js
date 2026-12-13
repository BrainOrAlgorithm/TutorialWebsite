/**
 * 泉城学库 PRO · 2026年10月济南育英教育集团七年级上学期英语 Unit 3 单元测试 1:1 零剧透全彩高清矢量图库
 * 严格对照原卷第2、4、5、7页全部插图 1:1 精确还原：
 * - en7-yy-u3-q25-a/b/c/d（第25题四幅校园四方布局选项图）
 * - en7-yy-u3-q35-a/b/c/d（第35题四幅篇章结构树状图）
 * - en7-yy-u3-map（第46-50题校园俯视地图，含 The gate / Classroom Building 1&2 / Library / Dining hall / Sports hall / Playground / Garden）
 * - en7-yy-u3-q81~q85（情境运用五图：图书馆与运动场隔街相望、餐厅、体育馆、周一升国旗、现代校园主楼）
 * - en7-yy-u3-writing（书面表达倾斜手写提纲便签卡）
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function yy7Wrap(w, h, body, label) {
    const wide = w >= 480 ? ' data-wide="1"' : '';
    return `<svg viewBox="0 0 ${w} ${h}"${wide} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || '育英七上英语U3配图'}"><rect width="${w}" height="${h}" rx="12" fill="#fffdf8" stroke="#cbd5e1" stroke-width="1.5"/>${body}</svg>`;
  }

  function campusOpt(top, leftLines, rightLines, bottom) {
    const lTxt = leftLines.map((t, idx) => `<text x="27" y="${54 + idx * 12}" text-anchor="middle">${t}</text>`).join('');
    const rTxt = rightLines.map((t, idx) => `<text x="133" y="${54 + idx * 12}" text-anchor="middle">${t}</text>`).join('');
    return yy7Wrap(160, 132, `
      <rect x="8" y="8" width="144" height="116" rx="6" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>
      <!-- Top box -->
      <rect x="38" y="13" width="84" height="20" rx="4" fill="#dbeafe" stroke="#1e40af" stroke-width="1.1"/>
      <text x="80" y="26.5" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="800" fill="#1e3a8a">${top}</text>
      <!-- Left box -->
      <rect x="13" y="38" width="28" height="54" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.1"/>
      <g font-family="Arial, sans-serif" font-size="8.2" font-weight="800" fill="#78350f">${lTxt}</g>
      <!-- Right box -->
      <rect x="119" y="38" width="28" height="54" rx="4" fill="#dcfce7" stroke="#15803d" stroke-width="1.1"/>
      <g font-family="Arial, sans-serif" font-size="8" font-weight="800" fill="#14532d">${rTxt}</g>
      <!-- Bottom box -->
      <rect x="30" y="97" width="100" height="21" rx="4" fill="#fce7f3" stroke="#be185d" stroke-width="1.1"/>
      <text x="80" y="111" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.2" font-weight="800" fill="#831843">${bottom}</text>
    `, "校园建筑布局示意图");
  }

  I["en7-yy-u3-q25-a"] = campusOpt("a library", ["a", "music", "room"], ["three", "computer", "rooms"], "a gym");
  I["en7-yy-u3-q25-b"] = campusOpt("an art room", ["a", "gym"], ["a", "dining", "hall"], "three computer rooms");
  I["en7-yy-u3-q25-c"] = campusOpt("a music room", ["a", "gym"], ["an", "art", "room"], "a dining hall");
  I["en7-yy-u3-q25-d"] = campusOpt("a library", ["a", "dining", "hall"], ["a", "computer", "room"], "a school hall");

  function node(x, y, txt) {
    return `<circle cx="${x}" cy="${y}" r="13" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.7"/><text x="${x}" y="${y + 4.5}" text-anchor="middle" font-family="Microsoft YaHei, Arial" font-size="12.5" font-weight="800" fill="#1e3a8a">${txt}</text>`;
  }

  // Q35 Structure Tree Diagrams A–D
  I["en7-yy-u3-q35-a"] = yy7Wrap(150, 124, `
    <line x1="75" y1="24" x2="75" y2="58" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="75" y1="62" x2="42" y2="96" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="75" y1="62" x2="108" y2="96" stroke="#0f172a" stroke-width="1.8"/>
    ${node(75, 24, "①")}${node(75, 62, "②")}${node(42, 98, "③")}${node(108, 98, "④")}
  `, "第35题篇章结构图A");

  I["en7-yy-u3-q35-b"] = yy7Wrap(150, 124, `
    <line x1="75" y1="24" x2="42" y2="62" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="75" y1="24" x2="108" y2="62" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="42" y1="62" x2="75" y2="98" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="108" y1="62" x2="75" y2="98" stroke="#0f172a" stroke-width="1.8"/>
    ${node(75, 24, "①")}${node(42, 62, "②")}${node(108, 62, "③")}${node(75, 98, "④")}
  `, "第35题篇章结构图B");

  I["en7-yy-u3-q35-c"] = yy7Wrap(150, 124, `
    <line x1="75" y1="28" x2="32" y2="88" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="75" y1="28" x2="75" y2="88" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="75" y1="28" x2="118" y2="88" stroke="#0f172a" stroke-width="1.8"/>
    ${node(75, 28, "①")}${node(32, 90, "②")}${node(75, 90, "③")}${node(118, 90, "④")}
  `, "第35题篇章结构图C");

  I["en7-yy-u3-q35-d"] = yy7Wrap(150, 124, `
    <line x1="32" y1="30" x2="75" y2="90" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="75" y1="30" x2="75" y2="90" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="118" y1="30" x2="75" y2="90" stroke="#0f172a" stroke-width="1.8"/>
    ${node(32, 30, "①")}${node(75, 30, "②")}${node(118, 30, "③")}${node(75, 92, "④")}
  `, "第35题篇章结构图D");

  // Q46-50 Campus Map Illustration (1:1 faithful spatial layout)
  I["en7-yy-u3-map"] = yy7Wrap(500, 310, `
    <!-- 校园底图与道路 -->
    <rect x="14" y="14" width="472" height="282" rx="10" fill="#ecfdf5" stroke="#0f172a" stroke-width="1.8"/>
    <!-- 中央大道与支路 -->
    <path d="M248,296 L248,58 M104,174 L398,174 M248,74 L410,74" stroke="#e2e8f0" stroke-width="18" stroke-linecap="round"/>
    <path d="M248,296 L248,58 M104,174 L398,174 M248,74 L410,74" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="6 4"/>
    <!-- Top Center: Library -->
    <rect x="176" y="24" width="144" height="44" rx="6" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>
    <text x="248" y="51" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#1e3a8a">Library</text>
    <!-- Top Right: Dining hall -->
    <rect x="366" y="26" width="104" height="58" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
    <text x="418" y="51" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#92400e">Dining</text>
    <text x="418" y="68" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#92400e">hall</text>
    <!-- Center Upper: Classroom Building 2 -->
    <rect x="176" y="88" width="144" height="54" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
    <text x="248" y="111" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="800" fill="#0369a1">Classroom</text>
    <text x="248" y="128" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="800" fill="#0369a1">Building 2</text>
    <!-- Center Lower: Classroom Building 1 -->
    <rect x="176" y="160" width="144" height="54" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
    <text x="248" y="183" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="800" fill="#0369a1">Classroom</text>
    <text x="248" y="200" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="800" fill="#0369a1">Building 1</text>
    <!-- Middle Left: Sports hall -->
    <rect x="30" y="76" width="118" height="54" rx="6" fill="#ede9fe" stroke="#6d28d9" stroke-width="1.8"/>
    <text x="89" y="108" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#4c1d95">Sports hall</text>
    <!-- Lower Left: Playground (oval track + football field) -->
    <rect x="28" y="148" width="124" height="106" rx="40" fill="#fb923c" stroke="#c2410c" stroke-width="1.8"/>
    <rect x="44" y="164" width="92" height="74" rx="22" fill="#22c55e" stroke="#ffffff" stroke-width="1.6"/>
    <rect x="46" y="190" width="88" height="22" rx="5" fill="#ffffff" fill-opacity="0.92" stroke="#0f172a" stroke-width="1.1"/>
    <text x="90" y="205" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="800" fill="#0f172a">Playground</text>
    <!-- Middle Right: Garden -->
    <rect x="352" y="114" width="118" height="126" rx="14" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.8"/>
    <circle cx="382" cy="144" r="14" fill="#4ade80"/><circle cx="440" cy="150" r="13" fill="#4ade80"/>
    <circle cx="386" cy="212" r="14" fill="#4ade80"/><circle cx="438" cy="210" r="12" fill="#4ade80"/>
    <rect x="376" y="166" width="70" height="24" rx="6" fill="#ffffff" stroke="#166534" stroke-width="1.3"/>
    <text x="411" y="183" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#166534">Garden</text>
    <!-- Bottom Center: The gate -->
    <rect x="196" y="254" width="104" height="32" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
    <text x="248" y="275" text-anchor="middle" font-family="Arial, sans-serif" font-size="13.5" font-weight="800" fill="#0f172a">The gate</text>
  `, "第46-50题补全对话校园地图");

  // Q81: 图书馆 across road from 运动场
  I["en7-yy-u3-q81"] = yy7Wrap(260, 195, `
    <rect x="16" y="14" width="228" height="167" rx="8" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
    <!-- 上半区：图书馆 -->
    <rect x="78" y="28" width="104" height="36" rx="6" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>
    <text x="130" y="51" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="15" font-weight="800" fill="#1e3a8a">图书馆</text>
    <!-- 中间马路条带 -->
    <rect x="16" y="80" width="228" height="36" fill="#475569"/>
    <line x1="22" y1="98" x2="238" y2="98" stroke="#f8fafc" stroke-width="2.4" stroke-dasharray="12 8"/>
    <!-- 下半区：运动场椭圆跑道 -->
    <rect x="64" y="130" width="132" height="38" rx="19" fill="#dcfce7" stroke="#15803d" stroke-width="1.8"/>
    <text x="130" y="154" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="15" font-weight="800" fill="#166534">运动场</text>
  `, "第81题配图：图书馆在运动场对面");

  // Q82: School Dining Hall labeled "餐厅"
  I["en7-yy-u3-q82"] = yy7Wrap(260, 195, `
    <rect x="16" y="14" width="228" height="167" rx="8" fill="#fffbeb" stroke="#0f172a" stroke-width="1.6"/>
    <!-- 后墙取餐窗口与菜单牌 -->
    <rect x="24" y="22" width="212" height="52" fill="#e2e8f0" stroke="#64748b" stroke-width="1.2"/>
    <rect x="92" y="34" width="44" height="28" rx="3" fill="#ffffff" stroke="#475569" stroke-width="1.2"/>
    <rect x="148" y="34" width="44" height="28" rx="3" fill="#ffffff" stroke="#475569" stroke-width="1.2"/>
    <rect x="200" y="34" width="30" height="28" rx="3" fill="#ffffff" stroke="#475569" stroke-width="1.2"/>
    <!-- 长条餐桌与用餐学生 -->
    <polygon points="34,116 144,92 170,104 60,130" fill="#fdba74" stroke="#9a3412" stroke-width="1.5"/>
    <polygon points="78,148 206,118 232,130 104,162" fill="#fdba74" stroke="#9a3412" stroke-width="1.5"/>
    <circle cx="72" cy="100" r="8" fill="#fed7aa" stroke="#0f172a" stroke-width="1.2"/>
    <circle cx="110" cy="92" r="8" fill="#fed7aa" stroke="#0f172a" stroke-width="1.2"/>
    <circle cx="144" cy="126" r="8.5" fill="#fed7aa" stroke="#0f172a" stroke-width="1.2"/>
    <circle cx="182" cy="116" r="8.5" fill="#fed7aa" stroke="#0f172a" stroke-width="1.2"/>
    <!-- 左上角中文标签：餐厅 -->
    <rect x="24" y="22" width="56" height="24" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
    <text x="52" y="39" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13.5" font-weight="800" fill="#0f172a">餐厅</text>
  `, "第82题配图：学校餐厅");

  // Q83: Gymnasium Entrance labeled "体育馆"
  I["en7-yy-u3-q83"] = yy7Wrap(260, 195, `
    <rect x="16" y="14" width="228" height="167" rx="8" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.6"/>
    <!-- 地面与两侧绿树 -->
    <rect x="16" y="142" width="228" height="39" fill="#e2e8f0"/>
    <circle cx="38" cy="120" r="18" fill="#22c55e" stroke="#15803d" stroke-width="1.3"/>
    <circle cx="222" cy="120" r="18" fill="#22c55e" stroke="#15803d" stroke-width="1.3"/>
    <!-- 体育馆三角形山墙屋顶与主门 -->
    <polygon points="44,82 130,38 216,82" fill="#334155" stroke="#0f172a" stroke-width="1.8"/>
    <rect x="52" y="82" width="156" height="64" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
    <!-- 门头招牌：体育馆 -->
    <rect x="86" y="72" width="88" height="26" rx="4" fill="#1d4ed8" stroke="#0f172a" stroke-width="1.5"/>
    <text x="130" y="90" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="14" font-weight="800" fill="#ffffff">体育馆</text>
    <!-- 入口玻璃门 -->
    <rect x="92" y="106" width="76" height="40" fill="#bae6fd" stroke="#0369a1" stroke-width="1.5"/>
    <line x1="130" y1="106" x2="130" y2="146" stroke="#0369a1" stroke-width="1.5"/>
  `, "第83题配图：体育馆");

  // Q84: Monday Flag-Raising Ceremony
  I["en7-yy-u3-q84"] = yy7Wrap(260, 195, `
    <rect x="16" y="14" width="228" height="167" rx="8" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.6"/>
    <!-- 远景教学楼与树木 -->
    <rect x="24" y="84" width="78" height="58" fill="#cbd5e1" stroke="#64748b" stroke-width="1.2"/>
    <rect x="16" y="142" width="228" height="39" fill="#f1f5f9"/>
    <!-- 升旗台阶 -->
    <rect x="108" y="142" width="106" height="16" fill="#cbd5e1" stroke="#475569" stroke-width="1.3"/>
    <rect x="98" y="158" width="126" height="16" fill="#94a3b8" stroke="#475569" stroke-width="1.3"/>
    <!-- 旗杆与五星红旗 -->
    <line x1="164" y1="24" x2="164" y2="142" stroke="#475569" stroke-width="3.2"/>
    <circle cx="164" cy="22" r="3.5" fill="#facc15" stroke="#a16207" stroke-width="1"/>
    <path d="M165,26 Q192,22 222,30 L222,64 Q192,56 165,60 Z" fill="#dc2626" stroke="#991b1b" stroke-width="1.3"/>
    <text x="176" y="42" font-family="Arial" font-size="11" fill="#facc15">★</text>
    <text x="188" y="38" font-family="Arial" font-size="6" fill="#facc15">★</text>
    <text x="190" y="46" font-family="Arial" font-size="6" fill="#facc15">★</text>
    <!-- 两位升旗手/敬礼学生 -->
    <g transform="translate(136,110)">
      <circle cx="0" cy="-6" r="7.5" fill="#fed7aa" stroke="#0f172a" stroke-width="1.3"/>
      <rect x="-7" y="2" width="14" height="18" rx="3" fill="#2563eb" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="-3" y1="20" x2="-4" y2="32" stroke="#1e293b" stroke-width="3"/><line x1="3" y1="20" x2="4" y2="32" stroke="#1e293b" stroke-width="3"/>
    </g>
    <g transform="translate(186,110)">
      <circle cx="0" cy="-6" r="7.5" fill="#fed7aa" stroke="#0f172a" stroke-width="1.3"/>
      <rect x="-7" y="2" width="14" height="18" rx="3" fill="#2563eb" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="-3" y1="20" x2="-4" y2="32" stroke="#1e293b" stroke-width="3"/><line x1="3" y1="20" x2="4" y2="32" stroke="#1e293b" stroke-width="3"/>
    </g>
  `, "第84题配图：周一升国旗");

  // Q85: Modern Campus Building with Lawn & Trees
  I["en7-yy-u3-q85"] = yy7Wrap(260, 195, `
    <rect x="16" y="14" width="228" height="167" rx="8" fill="#dbeafe" stroke="#0f172a" stroke-width="1.6"/>
    <!-- 现代化弧形教学楼 -->
    <path d="M54,126 L54,56 Q130,38 206,56 L206,126 Z" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>
    <path d="M54,72 Q130,56 206,72" fill="none" stroke="#0284c7" stroke-width="3"/>
    <path d="M54,94 Q130,78 206,94" fill="none" stroke="#0284c7" stroke-width="3"/>
    <!-- 拱形主大门 -->
    <path d="M112,126 L112,102 A18,16 0 0 1 148,102 L148,126 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="1.5"/>
    <!-- 两侧高大绿树 -->
    <circle cx="38" cy="96" r="20" fill="#22c55e" stroke="#15803d" stroke-width="1.3"/>
    <circle cx="222" cy="96" r="20" fill="#22c55e" stroke="#15803d" stroke-width="1.3"/>
    <!-- 草坪与倒影景观池 -->
    <rect x="16" y="126" width="228" height="55" fill="#86efac"/>
    <ellipse cx="130" cy="158" rx="64" ry="14" fill="#7dd3fc" stroke="#0284c7" stroke-width="1.3"/>
  `, "第85题配图：现代美丽校园");

  // Q86: Slanted Notepad Outline Card for Writing
  I["en7-yy-u3-writing"] = yy7Wrap(440, 152, `
    <g transform="translate(220,76) rotate(-3)">
      <rect x="-196" y="-58" width="392" height="116" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.8"/>
      <line x1="-186" y1="-58" x2="-186" y2="58" stroke="#f87171" stroke-width="1.6"/>
      <line x1="-196" y1="-22" x2="196" y2="-22" stroke="#cbd5e1" stroke-width="1"/>
      <line x1="-196" y1="8" x2="196" y2="8" stroke="#cbd5e1" stroke-width="1"/>
      <line x1="-196" y1="38" x2="196" y2="38" stroke="#cbd5e1" stroke-width="1"/>
      <text x="-174" y="-30" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#1e293b">1. Greetings and self-introduction</text>
      <text x="-174" y="0" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#1e293b">2. Places in my school and more information</text>
      <text x="-174" y="30" font-family="Georgia, serif" font-size="12.5" font-weight="700" fill="#1e293b">3. Questions about Tonbridge School and thanks</text>
    </g>
  `, "作文思考提纲便签卡");
})();
