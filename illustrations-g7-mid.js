/**
 * 泉城学库 PRO · 七年级期中统考及名校卷 1:1 全彩护眼矢量插图库（56 幅）
 * 覆盖：市中七上期中（23幅）、槐荫七上期中（7幅）、高新七上期中（13幅）、历下七上期中（6幅）、育英七上作业卷三（7幅）
 * 严格遵循原卷人物标注、物品数量、方位布局、校园地图与思维导图 1:1 全彩精绘还原
 */
(function () {
  const I = (window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {});
  let seq = 0;

  function wrap(body, bgTop, bgBot, vb) {
    const viewBox = vb || "0 0 360 230";
    const [w, h] = viewBox.split(" ").slice(2);
    const gid = "g7m_" + (++seq);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="${w}" height="${h}" role="img">
      <defs>
        <linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${bgTop || "#f8fafc"}" />
          <stop offset="100%" stop-color="${bgBot || "#eff6ff"}" />
        </linearGradient>
      </defs>
      <rect width="${w}" height="${h}" rx="14" fill="url(#${gid})" />
      ${body}
    </svg>`;
  }

  function badge(x, y, text, bg, fg) {
    const w = Math.max(46, text.length * 10 + 18);
    return `<g transform="translate(${x},${y})">
      <rect x="0" y="0" width="${w}" height="24" rx="12" fill="${bg || "#1e293b"}" opacity="0.93"/>
      <text x="${w / 2}" y="16" text-anchor="middle" font-family="Arial, Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="${fg || "#ffffff"}">${text}</text>
    </g>`;
  }

  function node(cx, cy, label, fill, stroke) {
    return `<circle cx="${cx}" cy="${cy}" r="13.5" fill="${fill || "#ffffff"}" stroke="${stroke || "#2563eb"}" stroke-width="2"/>
      <text x="${cx}" y="${cy + 4.5}" text-anchor="middle" font-family="Arial, Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#1e293b">${label}</text>`;
  }

  // ==================== 1. 市中七上期中（23 幅） ====================
  I["g7-sz-schoolday"] = wrap(`
    <rect x="14" y="12" width="492" height="186" rx="14" fill="#ffffff" stroke="#fde68a" stroke-width="2.2"/>
    <rect x="14" y="12" width="492" height="40" rx="14" fill="#f59e0b"/>
    <text x="260" y="37" text-anchor="middle" font-family="Arial, Microsoft YaHei, sans-serif" font-size="15" font-weight="800" fill="#ffffff">☀ Take Your Family to School Day 2026 · Sunshine Middle School</text>
    <g font-family="Arial, Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#1e293b">
      <rect x="28" y="64" width="224" height="28" rx="8" fill="#eff6ff"/><text x="40" y="82" fill="#1d4ed8">8:30–9:20  Visit library &amp; science bldg</text>
      <rect x="28" y="100" width="224" height="28" rx="8" fill="#f0fdf4"/><text x="40" y="118" fill="#047857">9:30–11:00 Have classes with children</text>
      <rect x="28" y="136" width="224" height="28" rx="8" fill="#fff7ed"/><text x="40" y="154" fill="#c2410c">11:30–12:30 Lunch in dining hall</text>
      <rect x="268" y="64" width="224" height="44" rx="8" fill="#fdf2f8" stroke="#f9a8d4"/><text x="280" y="84" fill="#be185d">1:00–1:45 p.m.</text><text x="280" y="100" font-size="11" fill="#831843">Talk with children's teachers</text>
      <rect x="268" y="118" width="224" height="46" rx="8" fill="#eef2ff" stroke="#a5b4fc"/><text x="280" y="138" fill="#4338ca">2:00–4:00 p.m.</text><text x="280" y="154" font-size="11" fill="#312e81">Family sports games on playground</text>
    </g>
    <text x="260" y="186" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="700" fill="#64748b">Headteacher Mr Müller · Tel: 552-336</text>
  `, "#fffbeb", "#fef3c7", "0 0 520 210");

  // 市中 Q27 4图 (A=围桌座谈 B=随堂听课 C=操场跑步 D=食堂午餐)
  I["g7-sz-q27-a"] = wrap(`
    <ellipse cx="120" cy="116" rx="64" ry="26" fill="#fef3c7" stroke="#b45309" stroke-width="2.2"/>
    <circle cx="72" cy="74" r="13" fill="#fed7aa" stroke="#334155"/><rect x="60" y="88" width="24" height="24" rx="6" fill="#3b82f6"/>
    <circle cx="120" cy="66" r="13" fill="#fed7aa" stroke="#334155"/><rect x="108" y="80" width="24" height="24" rx="6" fill="#10b981"/>
    <circle cx="168" cy="74" r="13" fill="#fed7aa" stroke="#334155"/><rect x="156" y="88" width="24" height="24" rx="6" fill="#f472b6"/>
    <rect x="102" y="24" width="66" height="24" rx="10" fill="#ffffff" stroke="#3b82f6" stroke-width="1.6"/>
    <text x="135" y="40" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="700" fill="#1d4ed8">Talk</text>
  `, "#eff6ff", "#dbeafe", "0 0 240 170");

  I["g7-sz-q27-b"] = wrap(`
    <rect x="44" y="18" width="152" height="58" rx="6" fill="#15803d" stroke="#78350f" stroke-width="3"/>
    <text x="120" y="52" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="800" fill="#ffffff">ABC 123</text>
    <circle cx="64" cy="108" r="11" fill="#fed7aa" stroke="#334155"/><rect x="52" y="120" width="24" height="26" rx="5" fill="#60a5fa"/>
    <circle cx="120" cy="108" r="11" fill="#fed7aa" stroke="#334155"/><rect x="108" y="120" width="24" height="26" rx="5" fill="#fb923c"/>
    <circle cx="176" cy="108" r="11" fill="#fed7aa" stroke="#334155"/><rect x="164" y="120" width="24" height="26" rx="5" fill="#a78bfa"/>
  `, "#f0fdf4", "#dcfce7", "0 0 240 170");

  I["g7-sz-q27-c"] = wrap(`
    <rect x="0" y="112" width="240" height="58" fill="#fb923c"/>
    <line x1="0" y1="138" x2="240" y2="138" stroke="#ffffff" stroke-width="2"/>
    <circle cx="82" cy="70" r="12" fill="#fed7aa" stroke="#334155"/><path d="M72,84 L92,84 L88,116 L68,116 Z" fill="#3b82f6"/>
    <circle cx="152" cy="80" r="10" fill="#fed7aa" stroke="#334155"/><path d="M144,92 L160,92 L156,118 L140,118 Z" fill="#ef4444"/>
  `, "#fefce8", "#ffedd5", "0 0 240 170");

  I["g7-sz-q27-d"] = wrap(`
    <rect x="28" y="106" width="184" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <circle cx="76" cy="76" r="12" fill="#fed7aa" stroke="#334155"/><rect x="64" y="89" width="24" height="18" rx="4" fill="#10b981"/>
    <circle cx="164" cy="76" r="12" fill="#fed7aa" stroke="#334155"/><rect x="152" y="89" width="24" height="18" rx="4" fill="#f472b6"/>
    <ellipse cx="76" cy="122" rx="18" ry="8" fill="#ffffff" stroke="#94a3b8"/>
    <ellipse cx="164" cy="122" rx="18" ry="8" fill="#ffffff" stroke="#94a3b8"/>
    <circle cx="120" cy="120" r="10" fill="#fb923c"/>
  `, "#fff7ed", "#fef3c7", "0 0 240 170");

  I["g7-sz-eggtart"] = wrap(`
    <!-- 60cm 超长蛋挞实景与标尺 -->
    <rect x="24" y="64" width="432" height="72" rx="22" fill="#d97706" stroke="#92400e" stroke-width="3"/>
    <rect x="38" y="74" width="404" height="50" rx="16" fill="#fde047" stroke="#f59e0b" stroke-width="2"/>
    <!-- 焦糖烤斑 -->
    <ellipse cx="116" cy="96" rx="26" ry="10" fill="#b45309" opacity="0.55"/>
    <ellipse cx="238" cy="100" rx="34" ry="12" fill="#92400e" opacity="0.55"/>
    <ellipse cx="364" cy="94" rx="28" ry="10" fill="#b45309" opacity="0.55"/>
    <!-- 60 cm 长度标尺 -->
    <line x1="24" y1="158" x2="456" y2="158" stroke="#1e293b" stroke-width="2.4"/>
    <line x1="24" y1="148" x2="24" y2="168" stroke="#1e293b" stroke-width="2.4"/>
    <line x1="456" y1="148" x2="456" y2="168" stroke="#1e293b" stroke-width="2.4"/>
    <rect x="190" y="144" width="100" height="28" rx="14" fill="#dc2626"/>
    <text x="240" y="163" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#ffffff">≈ 60 cm</text>
    ${badge(16, 14, "Super-Long Egg Tart · 60cm超长蛋挞", "#b45309", "#ffffff")}
  `, "#fffbeb", "#fef3c7", "0 0 480 190");

  // 市中 Q31 态度4图 (A=NO反对 B=点赞 C=平衡天平两面看 D=耸肩困惑)
  I["g7-sz-q31-a"] = wrap(`
    <circle cx="88" cy="76" r="22" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
    <path d="M78,86 Q88,78 98,86" fill="none" stroke="#334155" stroke-width="2.2"/>
    <rect x="64" y="102" width="48" height="52" rx="10" fill="#94a3b8"/>
    <rect x="128" y="34" width="76" height="52" rx="10" fill="#ef4444" stroke="#991b1b" stroke-width="2.2"/>
    <text x="166" y="68" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" font-weight="800" fill="#ffffff">NO</text>
    <line x1="166" y1="86" x2="166" y2="148" stroke="#78350f" stroke-width="4.5"/>
  `, "#fff1f2", "#ffe4e6", "0 0 240 170");

  I["g7-sz-q31-b"] = wrap(`
    <circle cx="96" cy="74" r="22" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
    <path d="M86,80 Q96,90 106,80" fill="none" stroke="#be123c" stroke-width="2.4" stroke-linecap="round"/>
    <rect x="72" y="100" width="48" height="54" rx="10" fill="#34d399"/>
    <text x="168" y="96" text-anchor="middle" font-size="44">👍</text>
  `, "#f0fdf4", "#dcfce7", "0 0 240 170");

  I["g7-sz-q31-c"] = wrap(`
    <!-- 平衡天平（客观辩证看两面） -->
    <polygon points="96,144 144,144 120,116" fill="#475569"/>
    <line x1="120" y1="42" x2="120" y2="122" stroke="#1e293b" stroke-width="4.5"/>
    <line x1="48" y1="54" x2="192" y2="54" stroke="#2563eb" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="56" y1="54" x2="42" y2="96" stroke="#64748b" stroke-width="1.8"/><line x1="56" y1="54" x2="70" y2="96" stroke="#64748b" stroke-width="1.8"/>
    <path d="M36,96 Q56,112 76,96 Z" fill="#34d399" stroke="#059669" stroke-width="2"/>
    <text x="56" y="88" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#047857">+</text>
    <line x1="184" y1="54" x2="170" y2="96" stroke="#64748b" stroke-width="1.8"/><line x1="184" y1="54" x2="198" y2="96" stroke="#64748b" stroke-width="1.8"/>
    <path d="M164,96 Q184,112 204,96 Z" fill="#fb7185" stroke="#e11d48" stroke-width="2"/>
    <text x="184" y="88" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="800" fill="#be123c">−</text>
  `, "#eff6ff", "#fef3c7", "0 0 240 170");

  I["g7-sz-q31-d"] = wrap(`
    <circle cx="120" cy="70" r="22" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
    <rect x="96" y="96" width="48" height="54" rx="10" fill="#a78bfa"/>
    <line x1="96" y1="108" x2="54" y2="96" stroke="#fed7aa" stroke-width="6.5" stroke-linecap="round"/>
    <line x1="144" y1="108" x2="186" y2="96" stroke="#fed7aa" stroke-width="6.5" stroke-linecap="round"/>
    <text x="64" y="54" font-family="Arial, sans-serif" font-size="24" font-weight="800" fill="#6366f1">?</text>
    <text x="176" y="54" font-family="Arial, sans-serif" font-size="24" font-weight="800" fill="#6366f1">?</text>
  `, "#faf5ff", "#ede9fe", "0 0 240 170");

  I["g7-sz-classroom"] = wrap(`
    <rect x="14" y="12" width="492" height="176" rx="12" fill="#ffffff" stroke="#bae6fd" stroke-width="2"/>
    <g font-family="Arial, Microsoft YaHei, sans-serif" text-anchor="middle">
      <rect x="26" y="26" width="110" height="148" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.8"/>
      <text x="81" y="78" font-size="30">🗄️</text>
      <text x="81" y="114" font-size="12.5" font-weight="800" fill="#1d4ed8">Lockers</text>
      <text x="81" y="136" font-size="10.5" fill="#475569">No food/drinks</text>

      <rect x="146" y="26" width="110" height="148" rx="10" fill="#f0fdf4" stroke="#10b981" stroke-width="1.8"/>
      <text x="201" y="78" font-size="30">🗺️</text>
      <text x="201" y="114" font-size="12.5" font-weight="800" fill="#047857">World Map</text>
      <text x="201" y="136" font-size="10.5" fill="#475569">On back wall</text>

      <rect x="266" y="26" width="110" height="148" rx="10" fill="#fdf2f8" stroke="#ec4899" stroke-width="1.8"/>
      <text x="321" y="78" font-size="30">🖼️</text>
      <text x="321" y="114" font-size="12.5" font-weight="800" fill="#be185d">Photo Wall</text>
      <text x="321" y="136" font-size="10.5" fill="#475569">Like a family</text>

      <rect x="386" y="26" width="110" height="148" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.8"/>
      <text x="441" y="78" font-size="30">📚</text>
      <text x="441" y="114" font-size="12.5" font-weight="800" fill="#b45309">Book Corner</text>
      <text x="441" y="136" font-size="10.5" fill="#475569">Class 3 Room</text>
    </g>
  `, "#f0f9ff", "#fefce8", "0 0 520 200");

  // 市中 Q36 储物柜禁放4物 (A书本 B恤衫 C三明治 D书包)
  I["g7-sz-q36-a"] = wrap(`
    <rect x="52" y="42" width="32" height="100" rx="4" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2"/>
    <rect x="86" y="34" width="34" height="108" rx="4" fill="#10b981" stroke="#065f46" stroke-width="2"/>
    <rect x="122" y="48" width="30" height="94" rx="4" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
    <rect x="154" y="40" width="32" height="102" rx="4" fill="#ec4899" stroke="#9d174d" stroke-width="2"/>
  `, "#eff6ff", "#dbeafe", "0 0 240 170");

  I["g7-sz-q36-b"] = wrap(`
    <path d="M84,36 L156,36 L192,68 L172,90 L156,76 L156,144 L84,144 L84,76 L68,90 L48,68 Z" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2.4"/>
    <path d="M120,76 C112,66 96,74 104,88 L120,104 L136,88 C144,74 128,66 120,76 Z" fill="#f43f5e"/>
  `, "#f0f9ff", "#e0f2fe", "0 0 240 170");

  I["g7-sz-q36-c"] = wrap(`
    <!-- 多层蔬菜三明治 -->
    <polygon points="48,118 192,118 176,136 64,136" fill="#d97706" stroke="#78350f" stroke-width="2"/>
    <rect x="54" y="104" width="132" height="14" rx="5" fill="#ef4444"/>
    <path d="M48,104 Q72,92 96,104 T144,104 T192,104" fill="#22c55e" stroke="#15803d" stroke-width="2"/>
    <rect x="58" y="88" width="124" height="12" rx="4" fill="#fde047"/>
    <polygon points="46,88 120,38 194,88" fill="#f59e0b" stroke="#92400e" stroke-width="2.4"/>
  `, "#fffbeb", "#fef3c7", "0 0 240 170");

  I["g7-sz-q36-d"] = wrap(`
    <path d="M98,42 C98,26 142,26 142,42" fill="none" stroke="#1e3a8a" stroke-width="5"/>
    <rect x="66" y="42" width="108" height="106" rx="22" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2.4"/>
    <rect x="82" y="92" width="76" height="42" rx="10" fill="#60a5fa" stroke="#1e3a8a" stroke-width="2"/>
    <line x1="94" y1="106" x2="146" y2="106" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/>
  `, "#eff6ff", "#dbeafe", "0 0 240 170");

  I["g7-sz-match5"] = wrap(`
    <g font-family="Microsoft YaHei, Arial, sans-serif" text-anchor="middle">
      <rect x="10" y="14" width="102" height="132" rx="10" fill="#f0fdf4" stroke="#10b981" stroke-width="2"/>
      <text x="61" y="36" font-size="13" font-weight="800" fill="#047857">A</text>
      <text x="61" y="84" font-size="34">🏟️</text>
      <text x="61" y="124" font-size="11" font-weight="700" fill="#1e293b">校园运动场</text>

      <rect x="120" y="14" width="102" height="132" rx="10" fill="#fff7ed" stroke="#f97316" stroke-width="2"/>
      <text x="171" y="36" font-size="13" font-weight="800" fill="#c2410c">B</text>
      <text x="171" y="84" font-size="34">🎻</text>
      <text x="171" y="124" font-size="11" font-weight="700" fill="#1e293b">演奏二胡</text>

      <rect x="230" y="14" width="102" height="132" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="2"/>
      <text x="281" y="36" font-size="13" font-weight="800" fill="#1d4ed8">C</text>
      <text x="281" y="84" font-size="34">✏️</text>
      <text x="281" y="124" font-size="11" font-weight="700" fill="#1e293b">文具盒铅笔</text>

      <rect x="340" y="14" width="102" height="132" rx="10" fill="#fff1f2" stroke="#f43f5e" stroke-width="2"/>
      <text x="391" y="36" font-size="13" font-weight="800" fill="#be123c">D</text>
      <text x="391" y="84" font-size="34">🍗</text>
      <text x="391" y="124" font-size="11" font-weight="700" fill="#1e293b">北京烤鸭</text>

      <rect x="450" y="14" width="102" height="132" rx="10" fill="#faf5ff" stroke="#8b5cf6" stroke-width="2"/>
      <text x="501" y="36" font-size="13" font-weight="800" fill="#6d28d9">E</text>
      <text x="501" y="84" font-size="34">👨‍👩‍👧‍👦</text>
      <text x="501" y="124" font-size="11" font-weight="700" fill="#1e293b">三代家谱树</text>
    </g>
  `, "#f8fafc", "#f1f5f9", "0 0 562 160");

  I["g7-sz-0531"] = wrap(`
    <rect x="18" y="14" width="444" height="142" rx="16" fill="#0369a1"/>
    <circle cx="96" cy="85" r="46" fill="#fde047" stroke="#ffffff" stroke-width="3"/>
    <text x="96" y="80" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="900" fill="#0f172a">0531</text>
    <text x="96" y="102" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#b45309">少年制造</text>
    <text x="300" y="64" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" font-weight="800" fill="#ffffff">"0531 Teen Maker"</text>
    <text x="300" y="92" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="700" fill="#bae6fd">济南市中 · 兴隆公园环保创意艺术节</text>
    <text x="300" y="118" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" fill="#fef08a">30+ Eco Art Works · Grass Music Festival · Volunteers</text>
  `, "#e0f2fe", "#bae6fd", "0 0 480 170");

  // 市中七上 哈利波特卧室看图填空（严格核对：橙色床 + 书柜 + 长桌 + 蓝水瓶和书在桌上 + 书包在桌子下面 + 墙上哈利波特海报）
  I["g7-sz-bedroom"] = wrap(`
    <rect x="0" y="176" width="500" height="64" fill="#fde68a"/>
    <!-- 墙上 Harry Potter 海报 -->
    <rect x="182" y="20" width="118" height="72" rx="8" fill="#1e293b" stroke="#f59e0b" stroke-width="2.4"/>
    <circle cx="241" cy="48" r="14" fill="#fed7aa"/>
    <circle cx="235" cy="48" r="4.5" fill="none" stroke="#1e293b" stroke-width="1.6"/>
    <circle cx="247" cy="48" r="4.5" fill="none" stroke="#1e293b" stroke-width="1.6"/>
    <text x="241" y="80" text-anchor="middle" font-family="Georgia, Arial, sans-serif" font-size="11" font-weight="800" fill="#fde047">Harry Potter</text>
    <!-- 左侧橙色床 (orange bed) -->
    <rect x="20" y="122" width="142" height="68" rx="10" fill="#fb923c" stroke="#c2410c" stroke-width="2.2"/>
    <rect x="20" y="96" width="18" height="94" rx="5" fill="#b45309"/>
    <rect x="42" y="110" width="38" height="18" rx="7" fill="#ffffff" stroke="#cbd5e1"/>
    <!-- 右侧书柜 (bookcase) -->
    <rect x="394" y="42" width="88" height="148" rx="6" fill="#d97706" stroke="#78350f" stroke-width="2.2"/>
    <rect x="404" y="54" width="68" height="34" fill="#fef3c7"/><rect x="408" y="60" width="12" height="28" fill="#3b82f6"/><rect x="422" y="58" width="12" height="30" fill="#ef4444"/><rect x="436" y="62" width="12" height="26" fill="#10b981"/>
    <rect x="404" y="96" width="68" height="34" fill="#fef3c7"/><rect x="410" y="102" width="14" height="28" fill="#8b5cf6"/><rect x="426" y="100" width="14" height="30" fill="#f59e0b"/>
    <rect x="404" y="138" width="68" height="38" fill="#fef3c7"/>
    <!-- 中央长书桌 + 桌上蓝水瓶和书 + 桌下书包 (schoolbag UNDER the desk!) -->
    <rect x="184" y="128" width="190" height="14" rx="4" fill="#b45309" stroke="#78350f" stroke-width="2"/>
    <rect x="192" y="142" width="10" height="58" fill="#78350f"/>
    <rect x="356" y="142" width="10" height="58" fill="#78350f"/>
    <!-- 桌上：蓝水瓶 + 叠放的书 -->
    <rect x="208" y="98" width="18" height="30" rx="5" fill="#2563eb" stroke="#1e3a8a" stroke-width="1.8"/>
    <rect x="212" y="92" width="10" height="6" rx="2" fill="#93c5fd"/>
    <rect x="296" y="114" width="54" height="14" rx="2" fill="#10b981" stroke="#065f46" stroke-width="1.5"/>
    <rect x="302" y="102" width="46" height="12" rx="2" fill="#f43f5e" stroke="#9f1239" stroke-width="1.5"/>
    <!-- 桌子下面：书包（清晰标注位于桌下！） -->
    <rect x="248" y="156" width="56" height="54" rx="12" fill="#ef4444" stroke="#991b1b" stroke-width="2.2"/>
    <rect x="258" y="182" width="36" height="20" rx="5" fill="#fca5a5"/>
    <path d="M266,156 C266,146 286,146 286,156" fill="none" stroke="#991b1b" stroke-width="3"/>
    ${badge(14, 14, "My Bedroom", "#ea580c", "#ffffff")}
  `, "#fffbeb", "#fef3c7", "0 0 500 240");

  // 市中 Q76-Q80
  I["g7-sz-q76"] = wrap(`
    <!-- 网球拍 + 荧光绿网球 -->
    <g transform="translate(80,26)">
      <ellipse cx="78" cy="66" rx="44" ry="54" transform="rotate(-28 78 66)" fill="#e0f2fe" stroke="#1d4ed8" stroke-width="6"/>
      <path d="M50,42 L106,90 M62,30 L114,76 M44,58 L94,102 M104,34 L50,88 M112,50 L62,102" stroke="#60a5fa" stroke-width="1.6"/>
      <line x1="106" y1="112" x2="146" y2="176" stroke="#1e293b" stroke-width="11" stroke-linecap="round"/>
      <circle cx="174" cy="128" r="24" fill="#bef264" stroke="#4d7c0f" stroke-width="2.4"/>
      <path d="M158,112 Q174,128 158,144 M190,112 Q174,128 190,144" fill="none" stroke="#ffffff" stroke-width="2.4"/>
    </g>
  `, "#f0fdf4", "#dcfce7");

  I["g7-sz-q77"] = wrap(`
    <!-- 7口之家全家福合照（严格7人：后排爷爷、奶奶、爸爸、妈妈4人；前排3个孩子） -->
    <rect x="24" y="18" width="312" height="194" rx="14" fill="#ffffff" stroke="#f59e0b" stroke-width="3"/>
    <!-- 后排4位大人 -->
    <g stroke="#334155" stroke-width="1.8">
      <circle cx="84" cy="70" r="16" fill="#fed7aa"/><path d="M68,66 Q84,50 100,66" fill="#cbd5e1"/><rect x="66" y="88" width="36" height="46" rx="8" fill="#64748b"/>
      <circle cx="148" cy="70" r="16" fill="#fed7aa"/><path d="M132,66 Q148,50 164,66" fill="#cbd5e1"/><rect x="130" y="88" width="36" height="46" rx="8" fill="#a78bfa"/>
      <circle cx="212" cy="66" r="17" fill="#fed7aa"/><path d="M195,62 Q212,44 229,62" fill="#1e293b"/><rect x="194" y="85" width="36" height="49" rx="8" fill="#3b82f6"/>
      <circle cx="276" cy="70" r="16" fill="#fed7aa"/><path d="M260,68 Q276,48 292,68" fill="#7c2d12"/><rect x="258" y="88" width="36" height="46" rx="8" fill="#fb7185"/>
    </g>
    <!-- 前排3个孩子 -->
    <g stroke="#334155" stroke-width="1.8">
      <circle cx="116" cy="134" r="14" fill="#fed7aa"/><rect x="102" y="150" width="28" height="44" rx="7" fill="#34d399"/>
      <circle cx="180" cy="138" r="13" fill="#fed7aa"/><rect x="167" y="153" width="26" height="41" rx="7" fill="#fbbf24"/>
      <circle cx="244" cy="134" r="14" fill="#fed7aa"/><rect x="230" y="150" width="28" height="44" rx="7" fill="#38bdf8"/>
    </g>
  `, "#fffbeb", "#fef3c7");

  I["g7-sz-q78"] = wrap(`
    <!-- 棒球帽（配 Mike's 名字吊牌或帽标） -->
    <g transform="translate(66,46)">
      <path d="M36,96 C36,34 156,34 156,96 Z" fill="#2563eb" stroke="#1e3a8a" stroke-width="2.6"/>
      <path d="M96,42 L96,96" stroke="#93c5fd" stroke-width="2" stroke-dasharray="5,4"/>
      <circle cx="96" cy="36" r="6" fill="#fde047" stroke="#1e3a8a" stroke-width="1.8"/>
      <path d="M28,96 Q116,74 222,102 C216,120 132,118 28,96 Z" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="2.6"/>
    </g>
    ${badge(240, 184, "Mike's", "#1e3a8a", "#fde047")}
  `, "#eff6ff", "#dbeafe");

  I["g7-sz-q79"] = wrap(`
    <!-- 学生证 ID Card: Name Sam Smith / Country the US -->
    <rect x="34" y="24" width="292" height="182" rx="14" fill="#ffffff" stroke="#2563eb" stroke-width="2.6"/>
    <rect x="34" y="24" width="292" height="40" rx="14" fill="#1d4ed8"/>
    <text x="180" y="49" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="800" fill="#ffffff">STUDENT ID CARD</text>
    <!-- 头像 -->
    <rect x="52" y="82" width="76" height="96" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.8"/>
    <circle cx="90" cy="116" r="18" fill="#fed7aa" stroke="#334155" stroke-width="1.8"/>
    <path d="M72,112 Q90,94 108,112" fill="#b45309"/>
    <path d="M68,142 Q90,134 112,142 L116,174 L64,174 Z" fill="#38bdf8"/>
    <!-- 信息栏 -->
    <g font-family="Arial, sans-serif" font-size="13.5" fill="#1e293b">
      <text x="146" y="106" font-weight="800" fill="#64748b">Name:</text>
      <text x="146" y="128" font-size="17" font-weight="800" fill="#0f172a">Sam Smith</text>
      <text x="146" y="156" font-weight="800" fill="#64748b">Country:</text>
      <text x="146" y="178" font-size="16" font-weight="800" fill="#dc2626">the US 🇺🇸</text>
    </g>
  `, "#eff6ff", "#e0f2fe");

  I["g7-sz-q80"] = wrap(`
    <!-- 女孩 Lily 坐在房间弹木吉他 -->
    <g transform="translate(86,28)">
      <circle cx="88" cy="34" r="21" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
      <path d="M66,32 Q88,6 110,32 L114,66 L62,66 Z" fill="#7c2d12"/>
      <path d="M62,60 L114,60 L124,154 L52,154 Z" fill="#f472b6" stroke="#be185d" stroke-width="2"/>
      <!-- 怀抱斜放吉他 -->
      <g transform="translate(30,78) rotate(-18)">
        <ellipse cx="42" cy="40" rx="28" ry="22" fill="#f59e0b" stroke="#78350f" stroke-width="2.2"/>
        <ellipse cx="74" cy="40" rx="18" ry="16" fill="#f59e0b" stroke="#78350f" stroke-width="2.2"/>
        <circle cx="62" cy="40" r="8" fill="#451a03"/>
        <rect x="88" y="34" width="64" height="11" rx="2" fill="#92400e"/>
      </g>
    </g>
    <text x="274" y="64" font-size="22" fill="#ec4899">♪</text>
    <text x="296" y="46" font-size="18" fill="#3b82f6">♫</text>
    ${badge(276, 190, "Lily", "#be185d", "#ffffff")}
  `, "#fdf2f8", "#fffbeb");

  // ==================== 2. 槐荫七上期中（7 幅） ====================
  I["g7-hy-corgi"] = wrap(`
    <!-- 中国首只柯基警犬“福仔”全彩萌图（大立耳+警犬背带+短腿+牵引绳） -->
    <rect x="0" y="166" width="460" height="54" fill="#cbd5e1"/>
    <rect x="0" y="152" width="460" height="18" fill="#86efac"/>
    <!-- 牵引绳斜向右上 -->
    <line x1="238" y1="104" x2="366" y2="18" stroke="#1e293b" stroke-width="3.5"/>
    <g transform="translate(154,48)">
      <!-- 柯基短腿与圆润身躯 -->
      <rect x="28" y="106" width="16" height="24" rx="7" fill="#ffffff" stroke="#92400e" stroke-width="2"/>
      <rect x="76" y="106" width="16" height="24" rx="7" fill="#ffffff" stroke="#92400e" stroke-width="2"/>
      <ellipse cx="62" cy="86" rx="50" ry="30" fill="#f59e0b" stroke="#92400e" stroke-width="2.2"/>
      <ellipse cx="58" cy="96" rx="28" ry="20" fill="#ffffff"/>
      <!-- 深蓝警犬战术胸背带 -->
      <rect x="34" y="60" width="52" height="32" rx="8" fill="#1e3a8a" stroke="#0f172a" stroke-width="2"/>
      <text x="60" y="80" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="800" fill="#fde047">POLICE</text>
      <!-- 大立耳可爱柯基头 -->
      <polygon points="30,36 16,0 50,24" fill="#d97706" stroke="#78350f" stroke-width="2"/>
      <polygon points="90,36 104,0 70,24" fill="#d97706" stroke="#78350f" stroke-width="2"/>
      <circle cx="60" cy="48" r="28" fill="#f59e0b" stroke="#92400e" stroke-width="2.2"/>
      <ellipse cx="60" cy="58" rx="16" ry="13" fill="#ffffff"/>
      <circle cx="48" cy="44" r="4" fill="#0f172a"/><circle cx="72" cy="44" r="4" fill="#0f172a"/>
      <ellipse cx="60" cy="54" rx="5.5" ry="4" fill="#0f172a"/>
      <path d="M52,62 Q60,69 68,62" fill="none" stroke="#be123c" stroke-width="2.2" stroke-linecap="round"/>
    </g>
    ${badge(16, 14, "Fu Zai · 中国首只柯基警犬", "#1e3a8a", "#fde047")}
  `, "#e0f2fe", "#f0fdf4", "0 0 460 220");

  I["g7-hy-scroll"] = wrap(`
    <!-- 中国古风三联卷轴：放风筝 · 踢石球 · 皮影戏 -->
    <rect x="10" y="20" width="16" height="168" rx="6" fill="#92400e" stroke="#451a03" stroke-width="2"/>
    <rect x="514" y="20" width="16" height="168" rx="6" fill="#92400e" stroke="#451a03" stroke-width="2"/>
    <rect x="26" y="28" width="488" height="152" fill="#fffbeb" stroke="#b45309" stroke-width="2.4"/>
    <line x1="188" y1="28" x2="188" y2="180" stroke="#d97706" stroke-width="2"/>
    <line x1="352" y1="28" x2="352" y2="180" stroke="#d97706" stroke-width="2"/>
    <g font-family="Microsoft YaHei, sans-serif" text-anchor="middle">
      <!-- 1. 放燕子风筝 -->
      <path d="M26,144 Q108,130 188,144 L188,180 L26,180 Z" fill="#bbf7d0"/>
      <line x1="76" y1="138" x2="152" y2="54" stroke="#64748b" stroke-width="1.6"/>
      <polygon points="152,54 134,42 152,38 170,42" fill="#ef4444"/><polygon points="152,54 142,68 152,60 162,68" fill="#3b82f6"/>
      <circle cx="72" cy="126" r="8" fill="#fed7aa"/><rect x="64" y="134" width="16" height="24" rx="4" fill="#f97316"/>
      <text x="107" y="172" font-size="11.5" font-weight="800" fill="#92400e">① 放风筝 (Flying Kites)</text>
      <!-- 2. 踢石球 -->
      <path d="M188,144 Q270,132 352,144 L352,180 L188,180 Z" fill="#e0f2fe"/>
      <circle cx="270" cy="146" r="7" fill="#64748b" stroke="#1e293b" stroke-width="1.8"/>
      <circle cx="232" cy="118" r="8" fill="#fed7aa"/><rect x="224" y="126" width="16" height="24" rx="4" fill="#3b82f6"/>
      <circle cx="306" cy="118" r="8" fill="#fed7aa"/><rect x="298" y="126" width="16" height="24" rx="4" fill="#10b981"/>
      <text x="270" y="172" font-size="11.5" font-weight="800" fill="#1e3a8a">② 踢石球 (Stone Ball)</text>
      <!-- 3. 皮影戏 -->
      <rect x="366" y="42" width="134" height="72" rx="4" fill="#fef08a" stroke="#b45309" stroke-width="2"/>
      <circle cx="404" cy="72" r="7" fill="#1e293b"/><rect x="398" y="80" width="12" height="20" fill="#dc2626"/>
      <circle cx="458" cy="72" r="7" fill="#1e293b"/><rect x="452" y="80" width="12" height="20" fill="#1d4ed8"/>
      <circle cx="394" cy="142" r="7" fill="#334155"/><circle cx="432" cy="142" r="7" fill="#334155"/><circle cx="470" cy="142" r="7" fill="#334155"/>
      <text x="433" y="172" font-size="11.5" font-weight="800" fill="#991b1b">③ 皮影戏 (Shadow Plays)</text>
    </g>
  `, "#fffbeb", "#fef3c7", "0 0 540 206");

  // 槐荫 Q76-Q80
  I["g7-hy-q76"] = wrap(`
    <!-- 鲜嫩胡萝卜 -->
    <g transform="translate(132,20)">
      <path d="M48,54 Q30,22 22,12 M48,54 Q48,14 48,4 M48,54 Q66,22 74,12" fill="none" stroke="#16a34a" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M22,60 C22,46 74,46 74,60 C72,116 58,176 48,188 C38,176 24,116 22,60 Z" fill="#f97316" stroke="#c2410c" stroke-width="2.6"/>
      <path d="M30,84 L50,84 M48,110 L66,110 M32,136 L52,136 M46,158 L58,158" stroke="#9a3412" stroke-width="2.4" stroke-linecap="round"/>
    </g>
  `, "#fff7ed", "#dcfce7");

  I["g7-hy-q77"] = wrap(`
    <!-- 斜放民谣木吉他 -->
    <g transform="translate(180,115) rotate(-36)">
      <ellipse cx="-38" cy="0" rx="46" ry="38" fill="#f59e0b" stroke="#78350f" stroke-width="2.8"/>
      <ellipse cx="14" cy="0" rx="32" ry="28" fill="#f59e0b" stroke="#78350f" stroke-width="2.8"/>
      <circle cx="-6" cy="0" r="14" fill="#451a03" stroke="#fef3c7" stroke-width="2.4"/>
      <rect x="-56" y="-12" width="10" height="24" rx="2" fill="#451a03"/>
      <rect x="44" y="-8" width="96" height="16" rx="2" fill="#78350f"/>
      <rect x="138" y="-12" width="26" height="24" rx="4" fill="#92400e" stroke="#451a03" stroke-width="2"/>
      <line x1="-50" y1="-4" x2="146" y2="-4" stroke="#fef3c7" stroke-width="1.2"/>
      <line x1="-50" y1="0" x2="146" y2="0" stroke="#fef3c7" stroke-width="1.2"/>
      <line x1="-50" y1="4" x2="146" y2="4" stroke="#fef3c7" stroke-width="1.2"/>
    </g>
  `, "#fffbeb", "#fef3c7");

  I["g7-hy-q78"] = wrap(`
    <!-- 生日派对 + 蛋糕 + 角落人名牌 Lucy -->
    <path d="M20,24 Q180,58 340,24" fill="none" stroke="#94a3b8" stroke-width="2"/>
    <polygon points="56,30 74,34 62,50" fill="#ef4444"/><polygon points="118,40 136,42 126,58" fill="#3b82f6"/>
    <polygon points="224,42 242,40 234,58" fill="#10b981"/><polygon points="286,34 304,30 298,50" fill="#f59e0b"/>
    <!-- 爸爸、戴生日帽的 Lucy、妈妈 -->
    <circle cx="96" cy="96" r="17" fill="#fed7aa" stroke="#334155" stroke-width="2"/><rect x="78" y="114" width="36" height="44" rx="8" fill="#3b82f6"/>
    <polygon points="164,66 180,34 196,66" fill="#ec4899" stroke="#9d174d" stroke-width="2"/>
    <circle cx="180" cy="84" r="18" fill="#fed7aa" stroke="#334155" stroke-width="2"/><rect x="162" y="104" width="36" height="54" rx="8" fill="#fb7185"/>
    <circle cx="264" cy="96" r="17" fill="#fed7aa" stroke="#334155" stroke-width="2"/><rect x="246" y="114" width="36" height="44" rx="8" fill="#a78bfa"/>
    <!-- 圆桌与点亮蜡烛的生日蛋糕 -->
    <ellipse cx="180" cy="186" rx="134" ry="34" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/>
    <rect x="142" y="142" width="76" height="36" rx="8" fill="#fbcfe8" stroke="#be185d" stroke-width="2"/>
    <rect x="158" y="124" width="6" height="18" fill="#38bdf8"/><circle cx="161" cy="118" r="4" fill="#f59e0b"/>
    <rect x="177" y="122" width="6" height="20" fill="#f43f5e"/><circle cx="180" cy="116" r="4" fill="#f59e0b"/>
    <rect x="196" y="124" width="6" height="18" fill="#22c55e"/><circle cx="199" cy="118" r="4" fill="#f59e0b"/>
    ${badge(276, 192, "Lucy", "#be185d", "#ffffff")}
  `, "#fdf2f8", "#fffbeb");

  I["g7-hy-q79"] = wrap(`
    <!-- 两名男孩打乒乓球 -->
    <polygon points="56,134 304,134 274,178 86,178" fill="#0284c7" stroke="#0c4a6e" stroke-width="2.4"/>
    <line x1="180" y1="134" x2="180" y2="178" stroke="#ffffff" stroke-width="2"/>
    <rect x="176" y="114" width="8" height="30" fill="#f8fafc" stroke="#334155" stroke-width="1.6"/>
    <line x1="100" y1="178" x2="94" y2="210" stroke="#334155" stroke-width="4.5"/>
    <line x1="260" y1="178" x2="266" y2="210" stroke="#334155" stroke-width="4.5"/>
    <circle cx="84" cy="70" r="15" fill="#fed7aa" stroke="#334155" stroke-width="2"/><rect x="68" y="86" width="32" height="46" rx="8" fill="#ef4444"/>
    <circle cx="128" cy="100" r="9" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.8"/>
    <circle cx="276" cy="70" r="15" fill="#fed7aa" stroke="#334155" stroke-width="2"/><rect x="260" y="86" width="32" height="46" rx="8" fill="#10b981"/>
    <circle cx="232" cy="100" r="9" fill="#1e293b"/>
    <circle cx="180" cy="86" r="6" fill="#fde047" stroke="#ca8a04" stroke-width="1.8"/>
  `, "#f0f9ff", "#e0f2fe");

  I["g7-hy-q80"] = wrap(`
    <!-- 两代家谱树：dad + mum -> me 与 Sally -->
    <line x1="112" y1="54" x2="248" y2="54" stroke="#475569" stroke-width="3"/>
    <line x1="180" y1="54" x2="180" y2="112" stroke="#475569" stroke-width="3"/>
    <line x1="112" y1="112" x2="248" y2="112" stroke="#475569" stroke-width="3"/>
    <line x1="112" y1="112" x2="112" y2="136" stroke="#475569" stroke-width="3"/>
    <line x1="248" y1="112" x2="248" y2="136" stroke="#475569" stroke-width="3"/>
    <g font-family="Arial, sans-serif" font-size="13" font-weight="800" text-anchor="middle">
      <circle cx="112" cy="54" r="24" fill="#dbeafe" stroke="#2563eb" stroke-width="2.4"/><circle cx="112" cy="49" r="11" fill="#fed7aa"/><text x="112" y="96" fill="#1d4ed8">dad</text>
      <circle cx="248" cy="54" r="24" fill="#fce7f3" stroke="#ec4899" stroke-width="2.4"/><circle cx="248" cy="49" r="11" fill="#fed7aa"/><text x="248" y="96" fill="#be185d">mum</text>
      <circle cx="112" cy="160" r="24" fill="#dcfce7" stroke="#10b981" stroke-width="2.4"/><circle cx="112" cy="155" r="11" fill="#fed7aa"/><text x="112" y="206" fill="#047857">me</text>
      <circle cx="248" cy="160" r="24" fill="#fef3c7" stroke="#f59e0b" stroke-width="2.4"/><circle cx="248" cy="155" r="11" fill="#fed7aa"/><text x="248" y="206" fill="#b45309">Sally</text>
    </g>
  `, "#f8fafc", "#eff6ff");

  // ==================== 3. 高新七上期中（13 幅） ====================
  // Q26 4座房屋图 (C为正解：湖边+花园+大树+飞鸟!)
  I["g7-gx-q26-a"] = wrap(`
    <rect x="0" y="130" width="240" height="40" fill="#bbf7d0"/>
    <rect x="64" y="66" width="112" height="70" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
    <polygon points="54,68 120,24 186,68" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
    <rect x="74" y="28" width="12" height="24" fill="#78350f"/>
    <rect x="134" y="102" width="24" height="34" fill="#92400e"/>
    <rect x="80" y="80" width="22" height="20" fill="#bae6fd" stroke="#0284c7"/>
    <rect x="138" y="80" width="22" height="18" fill="#bae6fd" stroke="#0284c7"/>
    <path d="M18,136 L222,136" stroke="#b45309" stroke-width="3" stroke-dasharray="10,8"/>
  `, "#e0f2fe", "#dcfce7", "0 0 240 170");

  I["g7-gx-q26-b"] = wrap(`
    <rect x="0" y="122" width="240" height="48" fill="#86efac"/>
    <rect x="52" y="68" width="136" height="58" fill="#ffffff" stroke="#64748b" stroke-width="2"/>
    <polygon points="44,70 120,30 196,70" fill="#475569"/>
    <rect x="108" y="92" width="24" height="34" fill="#78350f"/>
    <path d="M120,126 Q130,148 108,168" fill="none" stroke="#e2e8f0" stroke-width="14"/>
    <circle cx="54" cy="126" r="14" fill="#22c55e"/><circle cx="186" cy="126" r="14" fill="#22c55e"/>
  `, "#f0f9ff", "#dcfce7", "0 0 240 170");

  I["g7-gx-q26-c"] = wrap(`
    <!-- 正解：湖泊 + 远山 + 乡村大屋 + 大树花园 + 飞鸟 -->
    <path d="M0,110 Q44,86 92,106 L92,170 L0,170 Z" fill="#94a3b8"/>
    <ellipse cx="52" cy="144" rx="58" ry="26" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>
    <path d="M84,122 Q160,112 240,126 L240,170 L84,170 Z" fill="#86efac"/>
    <rect x="116" y="70" width="76" height="56" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
    <polygon points="108,72 154,38 200,72" fill="#f97316" stroke="#c2410c" stroke-width="2"/>
    <rect x="144" y="98" width="18" height="28" fill="#78350f"/>
    <rect x="124" y="82" width="16" height="14" fill="#bae6fd" stroke="#0284c7"/>
    <!-- 窗边大树与空中飞鸟 -->
    <rect x="206" y="88" width="8" height="44" fill="#78350f"/>
    <circle cx="210" cy="68" r="24" fill="#16a34a" stroke="#14532d" stroke-width="1.8"/>
    <path d="M36,36 Q42,30 48,36 Q54,30 60,36 M74,26 Q80,20 86,26 Q92,20 98,26" fill="none" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>
    <circle cx="136" cy="144" r="5" fill="#f43f5e"/><circle cx="152" cy="148" r="5" fill="#facc15"/><circle cx="168" cy="142" r="5" fill="#ec4899"/>
  `, "#e0f2fe", "#dcfce7", "0 0 240 170");

  I["g7-gx-q26-d"] = wrap(`
    <rect x="0" y="132" width="240" height="38" fill="#e2e8f0"/>
    <rect x="44" y="48" width="68" height="86" fill="#ffffff" stroke="#334155" stroke-width="2"/>
    <rect x="112" y="72" width="84" height="62" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>
    <rect x="56" y="76" width="44" height="12" fill="none" stroke="#475569" stroke-width="1.8"/>
    <rect x="128" y="90" width="52" height="28" fill="#bae6fd" stroke="#0284c7" stroke-width="1.6"/>
    <path d="M168,30 Q173,25 178,30 Q183,25 188,30" fill="none" stroke="#334155" stroke-width="1.8"/>
  `, "#f8fafc", "#e2e8f0", "0 0 240 170");

  // 高新 Q34 7段结构图 (B=①->②③④⑤⑥->⑦)
  I["g7-gx-q34-a"] = wrap(`
    <line x1="120" y1="24" x2="120" y2="66" stroke="#475569" stroke-width="2"/>
    <line x1="120" y1="66" x2="28" y2="128" stroke="#475569" stroke-width="1.8"/>
    <line x1="120" y1="66" x2="74" y2="128" stroke="#475569" stroke-width="1.8"/>
    <line x1="120" y1="66" x2="120" y2="128" stroke="#475569" stroke-width="1.8"/>
    <line x1="120" y1="66" x2="166" y2="128" stroke="#475569" stroke-width="1.8"/>
    <line x1="120" y1="66" x2="212" y2="128" stroke="#475569" stroke-width="1.8"/>
    ${node(120, 24, "①", "#fef3c7", "#d97706")}${node(120, 68, "②", "#eff6ff", "#2563eb")}
    ${node(28, 130, "③")}${node(74, 130, "④")}${node(120, 130, "⑤")}${node(166, 130, "⑥")}${node(212, 130, "⑦")}
  `, "#f8fafc", "#f1f5f9", "0 0 240 164");

  I["g7-gx-q34-b"] = wrap(`
    <line x1="120" y1="24" x2="28" y2="82" stroke="#475569" stroke-width="1.8"/>
    <line x1="120" y1="24" x2="74" y2="82" stroke="#475569" stroke-width="1.8"/>
    <line x1="120" y1="24" x2="120" y2="82" stroke="#475569" stroke-width="1.8"/>
    <line x1="120" y1="24" x2="166" y2="82" stroke="#475569" stroke-width="1.8"/>
    <line x1="120" y1="24" x2="212" y2="82" stroke="#475569" stroke-width="1.8"/>
    <line x1="28" y1="82" x2="120" y2="140" stroke="#475569" stroke-width="1.8"/>
    <line x1="74" y1="82" x2="120" y2="140" stroke="#475569" stroke-width="1.8"/>
    <line x1="120" y1="82" x2="120" y2="140" stroke="#475569" stroke-width="1.8"/>
    <line x1="166" y1="82" x2="120" y2="140" stroke="#475569" stroke-width="1.8"/>
    <line x1="212" y1="82" x2="120" y2="140" stroke="#475569" stroke-width="1.8"/>
    ${node(120, 24, "①", "#fef3c7", "#d97706")}
    ${node(28, 82, "②")}${node(74, 82, "③")}${node(120, 82, "④")}${node(166, 82, "⑤")}${node(212, 82, "⑥")}
    ${node(120, 140, "⑦", "#dcfce7", "#059669")}
  `, "#f8fafc", "#f1f5f9", "0 0 240 164");

  I["g7-gx-q34-c"] = wrap(`
    <line x1="120" y1="30" x2="24" y2="124" stroke="#475569" stroke-width="1.8"/>
    <line x1="120" y1="30" x2="62" y2="124" stroke="#475569" stroke-width="1.8"/>
    <line x1="120" y1="30" x2="100" y2="124" stroke="#475569" stroke-width="1.8"/>
    <line x1="120" y1="30" x2="140" y2="124" stroke="#475569" stroke-width="1.8"/>
    <line x1="120" y1="30" x2="178" y2="124" stroke="#475569" stroke-width="1.8"/>
    <line x1="120" y1="30" x2="216" y2="124" stroke="#475569" stroke-width="1.8"/>
    ${node(120, 30, "①", "#fef3c7", "#d97706")}
    ${node(24, 126, "②")}${node(62, 126, "③")}${node(100, 126, "④")}${node(140, 126, "⑤")}${node(178, 126, "⑥")}${node(216, 126, "⑦")}
  `, "#f8fafc", "#f1f5f9", "0 0 240 164");

  I["g7-gx-q34-d"] = wrap(`
    <line x1="86" y1="24" x2="46" y2="82" stroke="#475569" stroke-width="1.8"/>
    <line x1="86" y1="24" x2="96" y2="82" stroke="#475569" stroke-width="1.8"/>
    <line x1="154" y1="24" x2="144" y2="82" stroke="#475569" stroke-width="1.8"/>
    <line x1="154" y1="24" x2="194" y2="82" stroke="#475569" stroke-width="1.8"/>
    <line x1="46" y1="82" x2="120" y2="140" stroke="#475569" stroke-width="1.8"/>
    <line x1="96" y1="82" x2="120" y2="140" stroke="#475569" stroke-width="1.8"/>
    <line x1="144" y1="82" x2="120" y2="140" stroke="#475569" stroke-width="1.8"/>
    <line x1="194" y1="82" x2="120" y2="140" stroke="#475569" stroke-width="1.8"/>
    ${node(86, 24, "①", "#fef3c7", "#d97706")}${node(154, 24, "②", "#fef3c7", "#d97706")}
    ${node(46, 82, "③")}${node(96, 82, "④")}${node(144, 82, "⑤")}${node(194, 82, "⑥")}
    ${node(120, 140, "⑦", "#dcfce7", "#059669")}
  `, "#f8fafc", "#f1f5f9", "0 0 240 164");

  // 高新 Q76-Q80
  I["g7-gx-q76"] = wrap(`
    <!-- 走廊教室门牌：七年级3班 -->
    <rect x="92" y="102" width="176" height="118" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2.4"/>
    <rect x="116" y="122" width="52" height="46" rx="3" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
    <circle cx="248" cy="166" r="5" fill="#92400e"/>
    <!-- 悬挂班级门牌 -->
    <line x1="118" y1="22" x2="118" y2="38" stroke="#475569" stroke-width="3"/>
    <line x1="242" y1="22" x2="242" y2="38" stroke="#475569" stroke-width="3"/>
    <rect x="86" y="34" width="188" height="58" rx="12" fill="#2563eb" stroke="#1e3a8a" stroke-width="2.6"/>
    <text x="180" y="71" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="24" font-weight="800" fill="#ffffff">七年级3班</text>
  `, "#eff6ff", "#dbeafe");

  I["g7-gx-q77"] = wrap(`
    <!-- 爷爷与男孩 Tom 下中国象棋 -->
    <rect x="64" y="126" width="232" height="72" rx="10" fill="#fef3c7" stroke="#92400e" stroke-width="2.4"/>
    <rect x="92" y="138" width="176" height="48" fill="#fde68a" stroke="#78350f" stroke-width="1.8"/>
    <text x="180" y="167" text-anchor="middle" font-family="KaiTi, Microsoft YaHei, serif" font-size="14" font-weight="800" fill="#92400e">楚河　　汉界</text>
    <circle cx="118" cy="150" r="8" fill="#dc2626"/><circle cx="144" cy="172" r="8" fill="#1e293b"/>
    <circle cx="218" cy="152" r="8" fill="#1e293b"/><circle cx="242" cy="172" r="8" fill="#dc2626"/>
    <!-- 左侧白发戴眼镜爷爷 -->
    <circle cx="88" cy="64" r="20" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
    <path d="M68,60 Q88,42 108,60" fill="#e2e8f0"/>
    <circle cx="81" cy="64" r="5" fill="none" stroke="#1e293b" stroke-width="1.6"/>
    <circle cx="95" cy="64" r="5" fill="none" stroke="#1e293b" stroke-width="1.6"/>
    <path d="M64,86 L112,86 L118,126 L58,126 Z" fill="#64748b"/>
    <!-- 右侧男孩 Tom -->
    <circle cx="272" cy="68" r="18" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
    <path d="M254,64 Q272,46 290,64" fill="#1e293b"/>
    <path d="M250,88 L294,88 L300,126 L244,126 Z" fill="#38bdf8"/>
    <line x1="252" y1="104" x2="218" y2="146" stroke="#fed7aa" stroke-width="6.5" stroke-linecap="round"/>
  `, "#fffbeb", "#fef3c7");

  I["g7-gx-q78"] = wrap(`
    <!-- 教室内部：黑板 + 右侧装满书的书柜（bookcase） -->
    <rect x="24" y="34" width="194" height="86" rx="6" fill="#15803d" stroke="#78350f" stroke-width="3.5"/>
    <rect x="86" y="132" width="76" height="36" rx="4" fill="#d97706" stroke="#78350f" stroke-width="2"/>
    <!-- 右侧重点突出：高大满载图书的书柜 -->
    <rect x="236" y="24" width="102" height="176" rx="8" fill="#b45309" stroke="#78350f" stroke-width="2.6"/>
    <rect x="246" y="36" width="82" height="44" fill="#fef3c7"/>
    <rect x="252" y="44" width="12" height="36" fill="#ef4444"/><rect x="266" y="42" width="14" height="38" fill="#3b82f6"/>
    <rect x="282" y="48" width="12" height="32" fill="#10b981"/><rect x="296" y="44" width="14" height="36" fill="#f59e0b"/>
    <rect x="246" y="88" width="82" height="44" fill="#fef3c7"/>
    <rect x="252" y="96" width="14" height="36" fill="#8b5cf6"/><rect x="268" y="94" width="12" height="38" fill="#ec4899"/>
    <rect x="284" y="100" width="14" height="32" fill="#0ea5e9"/>
    <rect x="246" y="140" width="82" height="46" fill="#fef3c7"/>
    <!-- 课桌椅 -->
    <rect x="34" y="182" width="72" height="16" rx="4" fill="#fcd34d" stroke="#b45309" stroke-width="1.6"/>
    <rect x="128" y="182" width="72" height="16" rx="4" fill="#fcd34d" stroke="#b45309" stroke-width="1.6"/>
  `, "#f0f9ff", "#fef3c7");

  I["g7-gx-q79"] = wrap(`
    <!-- 校园航拍：后方穹顶“体育馆” + 前方艺术楼 -->
    <rect x="0" y="128" width="360" height="102" fill="#bbf7d0"/>
    <!-- 后排体育馆（behind art building） -->
    <path d="M44,82 Q128,22 212,82 L212,134 L44,134 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2.4"/>
    <rect x="86" y="64" width="84" height="28" rx="8" fill="#1e3a8a"/>
    <text x="128" y="83" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="16" font-weight="800" fill="#ffffff">体育馆</text>
    <!-- 前排艺术楼 -->
    <rect x="126" y="114" width="194" height="86" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2.4"/>
    <rect x="142" y="130" width="32" height="24" fill="#bae6fd" stroke="#0284c7"/><rect x="186" y="130" width="32" height="24" fill="#bae6fd" stroke="#0284c7"/>
    <rect x="230" y="130" width="32" height="24" fill="#bae6fd" stroke="#0284c7"/><rect x="274" y="130" width="32" height="24" fill="#bae6fd" stroke="#0284c7"/>
    <text x="223" y="184" text-anchor="middle" font-family="Arial, Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#92400e">Art Building (艺术楼)</text>
  `, "#e0f2fe", "#dcfce7");

  I["g7-gx-q80"] = wrap(`
    <rect x="0" y="152" width="360" height="78" fill="#86efac"/>
    <rect x="242" y="42" width="102" height="110" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
    <!-- 操场上齐整做早操的学生们 -->
    <g transform="translate(56,92)">
      <circle cx="24" cy="16" r="12" fill="#fed7aa" stroke="#334155"/><rect x="14" y="30" width="20" height="36" rx="5" fill="#3b82f6"/>
      <line x1="14" y1="36" x2="-8" y2="36" stroke="#fed7aa" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="34" y1="36" x2="56" y2="36" stroke="#fed7aa" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="18" y1="66" x2="14" y2="96" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/>
      <line x1="30" y1="66" x2="34" y2="96" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/>
    </g>
    <g transform="translate(152,82)">
      <circle cx="28" cy="18" r="14" fill="#fed7aa" stroke="#334155"/><rect x="16" y="34" width="24" height="42" rx="6" fill="#f43f5e"/>
      <line x1="16" y1="40" x2="-6" y2="12" stroke="#fed7aa" stroke-width="6" stroke-linecap="round"/>
      <line x1="40" y1="40" x2="62" y2="12" stroke="#fed7aa" stroke-width="6" stroke-linecap="round"/>
      <line x1="20" y1="76" x2="12" y2="112" stroke="#1e293b" stroke-width="6.5" stroke-linecap="round"/>
      <line x1="36" y1="76" x2="44" y2="112" stroke="#1e293b" stroke-width="6.5" stroke-linecap="round"/>
    </g>
    ${badge(14, 14, "做体操", "#059669", "#ffffff")}
  `, "#e0f2fe", "#dcfce7");

  // ==================== 4. 历下七上期中（6 幅） ====================
  I["g7-lx-q76"] = wrap(`
    <!-- 正面黑色棒球帽 (It is black.) -->
    <g transform="translate(86,40)">
      <path d="M22,102 C22,28 166,28 166,102 Z" fill="#1e293b" stroke="#0f172a" stroke-width="2.6"/>
      <path d="M94,34 L94,102" stroke="#475569" stroke-width="2" stroke-dasharray="5,4"/>
      <circle cx="94" cy="28" r="6" fill="#334155"/>
      <path d="M84,66 C84,54 104,54 104,66" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
      <path d="M10,104 Q94,76 178,104 C172,130 16,130 10,104 Z" fill="#0f172a" stroke="#334155" stroke-width="2.4"/>
    </g>
  `, "#f8fafc", "#e2e8f0");

  I["g7-lx-q77"] = wrap(`
    <!-- 女孩坐琴凳弹立式钢琴 -->
    <rect x="200" y="34" width="128" height="168" rx="6" fill="#1e293b" stroke="#0f172a" stroke-width="2.4"/>
    <rect x="176" y="114" width="56" height="16" rx="2" fill="#ffffff" stroke="#334155" stroke-width="2"/>
    <rect x="184" y="114" width="6" height="9" fill="#0f172a"/><rect x="196" y="114" width="6" height="9" fill="#0f172a"/><rect x="210" y="114" width="6" height="9" fill="#0f172a"/>
    <rect x="206" y="76" width="38" height="30" rx="2" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
    <!-- 坐琴凳弹琴的女孩 -->
    <rect x="76" y="146" width="54" height="12" rx="3" fill="#b45309"/>
    <line x1="84" y1="158" x2="84" y2="202" stroke="#78350f" stroke-width="5"/><line x1="122" y1="158" x2="122" y2="202" stroke="#78350f" stroke-width="5"/>
    <circle cx="106" cy="74" r="18" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
    <path d="M88,70 Q106,48 124,70 L124,94 L84,94 Z" fill="#7c2d12"/>
    <path d="M88,96 L124,96 L132,146 L80,146 Z" fill="#f472b6" stroke="#be185d" stroke-width="2"/>
    <line x1="120" y1="108" x2="184" y2="118" stroke="#fed7aa" stroke-width="6.5" stroke-linecap="round"/>
    <text x="164" y="54" font-size="22" fill="#3b82f6">♫</text>
  `, "#fdf2f8", "#eff6ff");

  I["g7-lx-q78"] = wrap(`
    <!-- 农场围栏与精确 4 只白绵羊 -->
    <path d="M0,104 L360,104 L360,230 L0,230 Z" fill="#86efac"/>
    <rect x="20" y="42" width="64" height="58" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
    <polygon points="14,44 52,18 90,44" fill="#b91c1c"/>
    <line x1="0" y1="106" x2="360" y2="106" stroke="#92400e" stroke-width="4"/>
    <line x1="0" y1="120" x2="360" y2="120" stroke="#92400e" stroke-width="4"/>
    <!-- 4只绵羊 -->
    <g transform="translate(26,144)"><ellipse cx="26" cy="20" rx="22" ry="15" fill="#ffffff" stroke="#334155" stroke-width="2"/><circle cx="48" cy="18" r="8" fill="#334155"/><line x1="16" y1="34" x2="16" y2="48" stroke="#334155" stroke-width="3"/><line x1="36" y1="34" x2="36" y2="48" stroke="#334155" stroke-width="3"/></g>
    <g transform="translate(114,158)"><ellipse cx="30" cy="22" rx="26" ry="18" fill="#ffffff" stroke="#334155" stroke-width="2"/><circle cx="4" cy="20" r="9" fill="#334155"/><line x1="18" y1="38" x2="18" y2="54" stroke="#334155" stroke-width="3"/><line x1="42" y1="38" x2="42" y2="54" stroke="#334155" stroke-width="3"/></g>
    <g transform="translate(206,132) scale(0.85)"><ellipse cx="26" cy="20" rx="22" ry="15" fill="#ffffff" stroke="#334155" stroke-width="2"/><circle cx="48" cy="18" r="8" fill="#334155"/><line x1="16" y1="34" x2="16" y2="48" stroke="#334155" stroke-width="3"/><line x1="36" y1="34" x2="36" y2="48" stroke="#334155" stroke-width="3"/></g>
    <g transform="translate(274,154)"><ellipse cx="26" cy="20" rx="22" ry="15" fill="#ffffff" stroke="#334155" stroke-width="2"/><circle cx="4" cy="18" r="8" fill="#334155"/><line x1="16" y1="34" x2="16" y2="48" stroke="#334155" stroke-width="3"/><line x1="36" y1="34" x2="36" y2="48" stroke="#334155" stroke-width="3"/></g>
  `, "#e0f2fe", "#dcfce7");

  I["g7-lx-q79"] = wrap(`
    <!-- 两支乒乓球拍 -->
    <g transform="translate(96,26) rotate(-14 48 92)">
      <ellipse cx="48" cy="64" rx="44" ry="50" fill="#1e293b" stroke="#0f172a" stroke-width="2.6"/>
      <rect x="38" y="110" width="20" height="66" rx="8" fill="#d97706" stroke="#78350f" stroke-width="2"/>
    </g>
    <g transform="translate(174,26) rotate(14 48 92)">
      <ellipse cx="48" cy="64" rx="44" ry="50" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.6"/>
      <rect x="38" y="110" width="20" height="66" rx="8" fill="#d97706" stroke="#78350f" stroke-width="2"/>
    </g>
    <circle cx="180" cy="186" r="14" fill="#ffffff" stroke="#f59e0b" stroke-width="2.2"/>
  `, "#fff7ed", "#eff6ff");

  I["g7-lx-q80"] = wrap(`
    <!-- 校园三栏平面图：图书馆 | 教学楼 | 体育场 -->
    <g font-family="Microsoft YaHei, sans-serif" text-anchor="middle">
      <rect x="16" y="28" width="102" height="122" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/>
      <polygon points="32,76 67,48 102,76" fill="#3b82f6"/><rect x="38" y="76" width="58" height="54" fill="#ffffff" stroke="#1d4ed8" stroke-width="2"/>
      <text x="67" y="180" font-size="15" font-weight="800" fill="#1d4ed8">图书馆</text>

      <rect x="129" y="28" width="102" height="122" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="2.4"/>
      <rect x="144" y="54" width="72" height="76" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
      <rect x="154" y="66" width="18" height="18" fill="#bae6fd"/><rect x="188" y="66" width="18" height="18" fill="#bae6fd"/>
      <rect x="171" y="102" width="18" height="28" fill="#92400e"/>
      <text x="180" y="180" font-size="15" font-weight="800" fill="#b45309">教学楼</text>

      <rect x="242" y="28" width="102" height="122" rx="10" fill="#f0fdf4" stroke="#10b981" stroke-width="2.2"/>
      <rect x="258" y="46" width="70" height="86" rx="34" fill="#fb923c" stroke="#c2410c" stroke-width="2"/>
      <rect x="270" y="58" width="46" height="62" rx="22" fill="#22c55e" stroke="#ffffff" stroke-width="1.8"/>
      <text x="293" y="180" font-size="15" font-weight="800" fill="#047857">体育场</text>
    </g>
  `, "#f8fafc", "#f1f5f9");

  I["g7-lx-mindmap"] = wrap(`
    <!-- 李华 作文思维导图 -->
    <g font-family="Microsoft YaHei, sans-serif" font-weight="800">
      <path d="M114,110 C148,110 148,68 184,68 M114,110 C148,110 148,168 184,168" fill="none" stroke="#3b82f6" stroke-width="3"/>
      <path d="M298,68 L326,68 M326,28 L326,112 M326,28 L352,28 M326,56 L352,56 M326,84 L352,84 M326,112 L352,112" fill="none" stroke="#2563eb" stroke-width="2.4"/>
      <path d="M298,168 L352,168" fill="none" stroke="#10b981" stroke-width="2.4"/>

      <rect x="24" y="88" width="90" height="44" rx="12" fill="#1e3a8a"/>
      <text x="69" y="116" text-anchor="middle" font-size="17" fill="#ffffff">李 华</text>

      <rect x="184" y="48" width="114" height="40" rx="20" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>
      <text x="241" y="74" text-anchor="middle" font-size="14" fill="#1d4ed8">个人信息</text>

      <rect x="184" y="148" width="114" height="40" rx="20" fill="#f0fdf4" stroke="#10b981" stroke-width="2.4"/>
      <text x="241" y="174" text-anchor="middle" font-size="14" fill="#047857">校园生活</text>

      <g font-size="13" fill="#1e293b">
        <rect x="352" y="14" width="144" height="26" rx="6" fill="#ffffff" stroke="#bfdbfe"/><text x="364" y="32">年龄：13</text>
        <rect x="352" y="44" width="144" height="26" rx="6" fill="#ffffff" stroke="#bfdbfe"/><text x="364" y="62">班级：七年级2班</text>
        <rect x="352" y="74" width="144" height="26" rx="6" fill="#ffffff" stroke="#bfdbfe"/><text x="364" y="92">爱好</text>
        <rect x="352" y="104" width="144" height="26" rx="6" fill="#ffffff" stroke="#bfdbfe"/><text x="364" y="122">好朋友……</text>
        <rect x="352" y="152" width="144" height="32" rx="8" fill="#dcfce7" stroke="#10b981"/><text x="364" y="173" fill="#065f46">最喜欢的活动</text>
      </g>
    </g>
  `, "#f8fafc", "#eff6ff", "0 0 520 214");

  // ==================== 5. 育英集团七上期中作业卷（三）（7 幅） ====================
  I["g7-yy3-people"] = wrap(`
    <g font-family="Arial, Microsoft YaHei, sans-serif" text-anchor="middle">
      <rect x="12" y="14" width="116" height="162" rx="12" fill="#fdf2f8" stroke="#ec4899" stroke-width="2"/>
      <circle cx="70" cy="60" r="24" fill="#fed7aa" stroke="#334155"/><path d="M46,56 Q70,26 94,56 L98,86 L42,86 Z" fill="#92400e"/>
      <text x="70" y="112" font-size="13" font-weight="800" fill="#9d174d">Linda (10)</text>
      <text x="70" y="132" font-size="11" fill="#475569">America · Drawing</text>
      <text x="70" y="152" font-size="10" fill="#be185d">QQ: 537802678</text>

      <rect x="138" y="14" width="116" height="162" rx="12" fill="#eff6ff" stroke="#3b82f6" stroke-width="2"/>
      <circle cx="196" cy="60" r="24" fill="#fed7aa" stroke="#334155"/><path d="M172,56 Q196,30 220,56" fill="#1e293b"/>
      <text x="196" y="112" font-size="13" font-weight="800" fill="#1e3a8a">John Green</text>
      <text x="196" y="132" font-size="11" fill="#475569">England · Math</text>
      <text x="196" y="152" font-size="10" fill="#1d4ed8">Tel: 374-1065</text>

      <rect x="264" y="14" width="116" height="162" rx="12" fill="#fffbeb" stroke="#f59e0b" stroke-width="2"/>
      <circle cx="322" cy="60" r="24" fill="#fed7aa" stroke="#334155"/><path d="M298,56 Q322,30 346,56 L348,80 L296,80 Z" fill="#1e293b"/>
      <text x="322" y="112" font-size="13" font-weight="800" fill="#92400e">Liu Mei</text>
      <text x="322" y="132" font-size="11" fill="#475569">Hong Kong · Pop</text>
      <text x="322" y="152" font-size="10" fill="#b45309">Tel: 612-9314</text>

      <rect x="390" y="14" width="116" height="162" rx="12" fill="#f0fdf4" stroke="#10b981" stroke-width="2"/>
      <circle cx="448" cy="60" r="24" fill="#fed7aa" stroke="#334155"/><path d="M424,56 Q448,32 472,56" fill="#1e293b"/>
      <circle cx="439" cy="60" r="6" fill="none" stroke="#1e293b" stroke-width="1.8"/><circle cx="457" cy="60" r="6" fill="none" stroke="#1e293b" stroke-width="1.8"/>
      <text x="448" y="112" font-size="13" font-weight="800" fill="#065f46">Yukio (8)</text>
      <text x="448" y="132" font-size="11" fill="#475569">Japan · Reading</text>
      <text x="448" y="152" font-size="10" fill="#047857">Tel: 580-7231</text>
    </g>
  `, "#f8fafc", "#f1f5f9", "0 0 518 190");

  I["g7-yy3-q34"] = wrap(`
    <rect x="14" y="12" width="512" height="196" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
    <text x="270" y="36" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#1e293b">The writer's experience</text>
    <path d="M64,136 C150,136 196,102 270,96 C348,90 398,64 468,60" fill="none" stroke="#2563eb" stroke-width="3.2"/>
    <line x1="42" y1="162" x2="496" y2="162" stroke="#475569" stroke-width="2.2"/>
    <polygon points="496,157 508,162 496,167" fill="#475569"/>
    <line x1="94" y1="134" x2="94" y2="162" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4,3"/>
    <line x1="270" y1="96" x2="270" y2="162" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4,3"/>
    <line x1="444" y1="62" x2="444" y2="162" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4,3"/>
    <g font-family="Arial, sans-serif" text-anchor="middle">
      <circle cx="94" cy="134" r="6.5" fill="#64748b"/><circle cx="94" cy="162" r="5" fill="#334155"/>
      <text x="94" y="116" font-size="11" font-weight="700" fill="#475569">Not very interested</text>
      <text x="94" y="182" font-size="10.5" fill="#334155">Future classrooms</text>
      <text x="94" y="196" font-size="10.5" fill="#334155">are common.</text>

      <circle cx="270" cy="96" r="6.5" fill="#f59e0b"/><circle cx="270" cy="162" r="5" fill="#334155"/>
      <text x="270" y="78" font-size="11.5" font-weight="800" fill="#dc2626">Surprised and ___▲___</text>
      <text x="270" y="182" font-size="10.5" fill="#334155">Students enjoy</text>
      <text x="270" y="196" font-size="10.5" fill="#334155">learning there.</text>

      <circle cx="444" cy="62" r="6.5" fill="#10b981"/><circle cx="444" cy="162" r="5" fill="#334155"/>
      <text x="444" y="48" font-size="12" font-weight="800" fill="#059669">So cool</text>
      <text x="444" y="182" font-size="10.5" fill="#334155">The writer wants</text>
      <text x="444" y="196" font-size="11" font-weight="800" fill="#dc2626">to ___▲___ there.</text>
    </g>
  `, "#f8fafc", "#eff6ff", "0 0 540 218");

  I["g7-yy3-q76"] = wrap(`
    <!-- 拉链笔袋内精准画出 2支铅笔 + 1块橡皮 -->
    <g transform="translate(54,32)">
      <path d="M26,124 C10,104 28,62 96,42 C164,22 224,42 232,76 C240,112 184,154 114,166 C60,174 36,144 26,124 Z" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2.6"/>
      <ellipse cx="122" cy="86" rx="88" ry="26" transform="rotate(-18 122 86)" fill="#1e3a8a"/>
      <!-- 2支铅笔 -->
      <g transform="translate(132,12) rotate(32)">
        <rect x="0" y="0" width="12" height="92" fill="#facc15" stroke="#b45309" stroke-width="1.8"/>
        <polygon points="0,0 12,0 6,-16" fill="#fed7aa" stroke="#b45309"/>
      </g>
      <g transform="translate(166,24) rotate(38)">
        <rect x="0" y="0" width="12" height="88" fill="#34d399" stroke="#047857" stroke-width="1.8"/>
        <polygon points="0,0 12,0 6,-16" fill="#fed7aa" stroke="#047857"/>
      </g>
      <!-- 1块双色橡皮 -->
      <rect x="74" y="88" width="44" height="24" rx="5" transform="rotate(-15 96 100)" fill="#f472b6" stroke="#be185d" stroke-width="2"/>
      <rect x="98" y="85" width="18" height="24" rx="3" transform="rotate(-15 107 97)" fill="#ffffff"/>
    </g>
  `, "#eff6ff", "#dbeafe");

  I["g7-yy3-q77"] = wrap(`
    <!-- 农场：上排精准 4 只白绵羊 + 溪流与多只白鸭 -->
    <rect x="0" y="0" width="360" height="230" fill="#86efac"/>
    <path d="M296,68 Q224,126 266,230 L328,230 Q284,132 344,74 Z" fill="#38bdf8"/>
    <!-- 顶部草地精准 4 只绵羊 -->
    <g transform="translate(22,22) scale(0.82)"><ellipse cx="26" cy="20" rx="20" ry="13" fill="#ffffff" stroke="#334155" stroke-width="2"/><circle cx="46" cy="18" r="7" fill="#334155"/></g>
    <g transform="translate(92,22) scale(0.82)"><ellipse cx="26" cy="20" rx="20" ry="13" fill="#ffffff" stroke="#334155" stroke-width="2"/><circle cx="46" cy="18" r="7" fill="#334155"/></g>
    <g transform="translate(162,22) scale(0.82)"><ellipse cx="26" cy="20" rx="20" ry="13" fill="#ffffff" stroke="#334155" stroke-width="2"/><circle cx="46" cy="18" r="7" fill="#334155"/></g>
    <g transform="translate(232,22) scale(0.82)"><ellipse cx="26" cy="20" rx="20" ry="13" fill="#ffffff" stroke="#334155" stroke-width="2"/><circle cx="46" cy="18" r="7" fill="#334155"/></g>
    <!-- 7只排成队和小河里的鸭子 -->
    <g fill="#ffffff" stroke="#334155" stroke-width="1.6">
      <ellipse cx="44" cy="128" rx="12" ry="8"/><circle cx="56" cy="122" r="5"/>
      <ellipse cx="82" cy="140" rx="12" ry="8"/><circle cx="94" cy="134" r="5"/>
      <ellipse cx="120" cy="150" rx="12" ry="8"/><circle cx="132" cy="144" r="5"/>
      <ellipse cx="158" cy="160" rx="12" ry="8"/><circle cx="170" cy="154" r="5"/>
      <ellipse cx="76" cy="184" rx="12" ry="8"/><circle cx="88" cy="178" r="5"/>
      <ellipse cx="242" cy="188" rx="15" ry="10"/><circle cx="258" cy="180" r="6"/>
      <ellipse cx="294" cy="168" rx="15" ry="10"/><circle cx="310" cy="160" r="6"/>
    </g>
  `, "#dcfce7", "#bbf7d0");

  I["g7-yy3-q78"] = wrap(`
    <!-- 带桌洞抽屉的学生单人课桌 -->
    <g transform="translate(64,34)">
      <polygon points="34,36 220,24 198,66 12,78" fill="#fbbf24" stroke="#92400e" stroke-width="2.4"/>
      <polygon points="12,78 198,66 198,108 12,120" fill="#d97706" stroke="#78350f" stroke-width="2.4"/>
      <!-- 清晰的抽屉桌洞开口 -->
      <polygon points="24,86 186,76 186,102 24,112" fill="#451a03"/>
      <rect x="44" y="92" width="52" height="12" rx="2" fill="#38bdf8"/>
      <rect x="106" y="86" width="44" height="14" rx="2" fill="#fb7185"/>
      <!-- 金属桌腿 -->
      <line x1="28" y1="118" x2="28" y2="174" stroke="#475569" stroke-width="7" stroke-linecap="round"/>
      <line x1="184" y1="108" x2="184" y2="164" stroke="#475569" stroke-width="7" stroke-linecap="round"/>
      <line x1="14" y1="174" x2="62" y2="174" stroke="#334155" stroke-width="7" stroke-linecap="round"/>
      <line x1="168" y1="164" x2="216" y2="164" stroke="#334155" stroke-width="7" stroke-linecap="round"/>
    </g>
  `, "#fffbeb", "#fef3c7");

  I["g7-yy3-q79"] = wrap(`
    <!-- 鸟瞰校园地图：Library | Student Center | Sports Field -->
    <g font-family="Arial, sans-serif" text-anchor="middle" font-weight="800">
      <rect x="14" y="20" width="104" height="186" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/>
      <rect x="34" y="54" width="64" height="72" rx="6" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>
      <text x="66" y="182" font-size="13" fill="#1d4ed8">Library</text>

      <rect x="128" y="20" width="104" height="186" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="2.4"/>
      <rect x="144" y="64" width="72" height="78" rx="8" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
      <text x="180" y="98" font-size="12.5" fill="#92400e">Student</text>
      <text x="180" y="116" font-size="12.5" fill="#92400e">Center</text>

      <rect x="242" y="20" width="104" height="186" rx="10" fill="#f0fdf4" stroke="#10b981" stroke-width="2.2"/>
      <rect x="258" y="42" width="72" height="114" rx="34" fill="#fb923c" stroke="#c2410c" stroke-width="2"/>
      <rect x="270" y="56" width="48" height="86" rx="22" fill="#22c55e" stroke="#ffffff" stroke-width="1.8"/>
      <text x="294" y="182" font-size="12.5" fill="#047857">Sports Field</text>
    </g>
  `, "#f8fafc", "#f1f5f9");

  I["g7-yy3-q80"] = wrap(`
    <!-- 黑板前和蔼美丽的 Ms. Gao -->
    <rect x="24" y="18" width="312" height="148" rx="8" fill="#15803d" stroke="#78350f" stroke-width="3.5"/>
    <rect x="124" y="28" width="112" height="28" rx="14" fill="#ffffff"/>
    <text x="180" y="47" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="800" fill="#14532d">Ms. Gao</text>
    <!-- Ms. Gao 微笑肖像 -->
    <g transform="translate(128,64)">
      <circle cx="52" cy="30" r="24" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
      <path d="M28,28 Q52,0 76,28" fill="#1e293b"/>
      <circle cx="43" cy="30" r="2.6" fill="#1e293b"/><circle cx="61" cy="30" r="2.6" fill="#1e293b"/>
      <path d="M44,40 Q52,48 60,40" fill="none" stroke="#be123c" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M18,58 L86,58 L96,136 L8,136 Z" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
      <rect x="30" y="92" width="44" height="36" rx="4" fill="#3b82f6" stroke="#1e3a8a" stroke-width="1.8"/>
    </g>
    <rect x="18" y="184" width="324" height="34" rx="6" fill="#d97706" stroke="#78350f" stroke-width="2"/>
  `, "#f0fdf4", "#fef3c7");
})();