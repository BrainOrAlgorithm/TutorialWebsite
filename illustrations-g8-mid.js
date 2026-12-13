/**
 * 泉城学库 PRO · 八年级期中统考真题 1:1 全彩护眼矢量插图库（32 幅）
 * 覆盖：历下八上期中（6幅）、市中八上期中（16幅）、天桥八上期中（1幅）、槐荫八上期中（9幅）
 * 严格遵循原卷视觉要素、人物标注、地铁线路、花园破案布局与8图日记连环画 1:1 全彩精绘还原
 */
(function () {
  const I = (window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {});
  let seq = 0;

  function wrap(body, bgTop, bgBot, vb) {
    const viewBox = vb || "0 0 360 230";
    const [w, h] = viewBox.split(" ").slice(2);
    const gid = "g8m_" + (++seq);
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
    const w = Math.max(48, text.length * 10 + 18);
    return `<g transform="translate(${x},${y})">
      <rect x="0" y="0" width="${w}" height="24" rx="12" fill="${bg || "#1e293b"}" opacity="0.93"/>
      <text x="${w / 2}" y="16" text-anchor="middle" font-family="Arial, Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="${fg || "#ffffff"}">${text}</text>
    </g>`;
  }

  function node(cx, cy, label, fill, stroke) {
    return `<circle cx="${cx}" cy="${cy}" r="15" fill="${fill || "#ffffff"}" stroke="${stroke || "#2563eb"}" stroke-width="2.2"/>
      <text x="${cx}" y="${cy + 5}" text-anchor="middle" font-family="Arial, Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#1e293b">${label}</text>`;
  }

  // ==================== 1. 历下八上期中（6 幅） ====================
  I["g8-lx-filmweb"] = wrap(`
    <!-- 浏览器网页框架 www.filmmaking-ginkgohill.edu.com -->
    <rect x="14" y="12" width="492" height="196" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
    <rect x="14" y="12" width="492" height="32" rx="12" fill="#1e293b"/>
    <circle cx="34" cy="28" r="5" fill="#f87171"/><circle cx="50" cy="28" r="5" fill="#fbbf24"/><circle cx="66" cy="28" r="5" fill="#4ade80"/>
    <rect x="92" y="19" width="320" height="18" rx="9" fill="#334155"/>
    <text x="252" y="32" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#e2e8f0">www.filmmaking-ginkgohill.edu.com</text>
    <!-- 标题横幅与场记板 -->
    <rect x="26" y="54" width="468" height="44" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
    <g transform="translate(38,60)">
      <rect x="0" y="10" width="32" height="22" rx="3" fill="#1e293b"/>
      <polygon points="0,10 32,2 34,8 2,16" fill="#f59e0b" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="8" y1="20" x2="24" y2="20" stroke="#ffffff" stroke-width="1.8"/>
    </g>
    <text x="274" y="74" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="800" fill="#1e3a8a">Project: Story, Lights, Camera!</text>
    <text x="274" y="91" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="700" fill="#0369a1">Ginkgo Hill Middle School · 25 Oct – 21 Nov · Grades 7–9</text>
    <!-- 三大分区卡片 -->
    <g font-family="Arial, Microsoft YaHei, sans-serif" text-anchor="middle">
      <rect x="26" y="108" width="148" height="88" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.6"/>
      <text x="100" y="132" font-size="12" font-weight="800" fill="#92400e">Story Writing Zone</text>
      <text x="100" y="154" font-size="10.5" fill="#78350f">Scripts &amp; Stories</text>
      <text x="100" y="174" font-size="10.5" fill="#78350f">Art Festival Posters</text>

      <rect x="186" y="108" width="148" height="88" rx="10" fill="#dcfce7" stroke="#10b981" stroke-width="1.6"/>
      <text x="260" y="132" font-size="12" font-weight="800" fill="#065f46">Shooting Workshop</text>
      <text x="260" y="154" font-size="10.5" fill="#047857">Mobile Phone Videos</text>
      <text x="260" y="174" font-size="10.5" fill="#047857">Film Prop Bag</text>

      <rect x="346" y="108" width="148" height="88" rx="10" fill="#ede9fe" stroke="#8b5cf6" stroke-width="1.6"/>
      <text x="420" y="132" font-size="12" font-weight="800" fill="#5b21b6">Film Sharing Talk</text>
      <text x="420" y="154" font-size="10.5" fill="#6d28d9">Watch Student Films</text>
      <text x="420" y="174" font-size="10.5" fill="#6d28d9">Share Video Skills</text>
    </g>
  `, "#f0f9ff", "#e0e7ff", "0 0 520 220");

  I["g8-lx-q76"] = wrap(`
    <!-- 针织温暖格子流苏围巾 -->
    <g transform="translate(64,26)">
      <path d="M54,48 C54,18 176,18 176,48 C176,78 144,88 122,92 L122,162 L78,162 L78,86 C58,80 54,66 54,48 Z" fill="#fb7185" stroke="#be123c" stroke-width="2.6"/>
      <path d="M122,86 L168,86 L178,158 L134,158 Z" fill="#f43f5e" stroke="#be123c" stroke-width="2.4"/>
      <path d="M68,48 Q115,66 162,48" fill="none" stroke="#ffe4e6" stroke-width="4" stroke-dasharray="10,6"/>
      <line x1="80" y1="112" x2="120" y2="112" stroke="#ffe4e6" stroke-width="4"/>
      <line x1="80" y1="136" x2="120" y2="136" stroke="#fde047" stroke-width="4"/>
      <line x1="132" y1="114" x2="170" y2="114" stroke="#ffe4e6" stroke-width="4"/>
      <line x1="136" y1="136" x2="174" y2="136" stroke="#fde047" stroke-width="4"/>
      <!-- 底部流苏 -->
      <path d="M84,162 L84,180 M94,162 L94,180 M104,162 L104,180 M114,162 L114,180 M142,158 L142,176 M154,158 L154,176 M166,158 L166,176" stroke="#be123c" stroke-width="3" stroke-linecap="round"/>
    </g>
  `, "#fff1f2", "#ffe4e6");

  I["g8-lx-q77"] = wrap(`
    <!-- 明亮窗户与小女孩摆鲜花花瓶在窗台 -->
    <rect x="196" y="18" width="136" height="128" rx="6" fill="#bae6fd" stroke="#475569" stroke-width="2.6"/>
    <line x1="264" y1="18" x2="264" y2="146" stroke="#475569" stroke-width="2.2"/>
    <line x1="196" y1="82" x2="332" y2="82" stroke="#475569" stroke-width="2.2"/>
    <circle cx="298" cy="48" r="14" fill="#fde047"/>
    <!-- 窗台 -->
    <rect x="184" y="146" width="160" height="16" rx="4" fill="#d97706" stroke="#78350f" stroke-width="2"/>
    <!-- 玻璃花瓶与鲜花 -->
    <path d="M236,104 L260,104 L268,146 L228,146 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2"/>
    <path d="M248,104 L236,74 M248,104 L248,68 M248,104 L262,76" stroke="#16a34a" stroke-width="2.6"/>
    <circle cx="234" cy="70" r="9" fill="#f43f5e"/><circle cx="248" cy="62" r="10" fill="#fbbf24"/><circle cx="264" cy="72" r="9" fill="#a855f7"/>
    <!-- 微笑女孩双手摆放花瓶 -->
    <g transform="translate(66,68)">
      <circle cx="48" cy="28" r="20" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
      <path d="M26,24 Q48,4 70,24 L74,48 L22,48 Z" fill="#1e293b"/>
      <path d="M28,52 L68,52 L78,140 L18,140 Z" fill="#f472b6" stroke="#be185d" stroke-width="2"/>
      <line x1="66" y1="68" x2="156" y2="60" stroke="#fed7aa" stroke-width="6.5" stroke-linecap="round"/>
    </g>
  `, "#f0f9ff", "#fefce8");

  I["g8-lx-q78"] = wrap(`
    <rect x="0" y="186" width="360" height="44" fill="#dcfce7"/>
    <!-- 左侧微胖男孩 Bill -->
    <g transform="translate(52,44)">
      <circle cx="52" cy="28" r="21" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
      <path d="M31,24 Q52,6 73,24" fill="#1e293b"/>
      <ellipse cx="52" cy="86" rx="34" ry="38" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2.2"/>
      <polygon points="44,52 60,52 52,72" fill="#ef4444"/>
      <line x1="38" y1="120" x2="36" y2="152" stroke="#1e293b" stroke-width="9" stroke-linecap="round"/>
      <line x1="66" y1="120" x2="68" y2="152" stroke="#1e293b" stroke-width="9" stroke-linecap="round"/>
    </g>
    ${badge(76, 198, "Bill", "#1d4ed8", "#ffffff")}
    <!-- 右侧苗条男孩 Tom -->
    <g transform="translate(208,44)">
      <circle cx="46" cy="28" r="18" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
      <path d="M28,24 Q46,6 64,24" fill="#1e293b"/>
      <rect x="30" y="50" width="32" height="68" rx="10" fill="#34d399" stroke="#059669" stroke-width="2.2"/>
      <polygon points="39,50 53,50 46,68" fill="#ef4444"/>
      <line x1="38" y1="118" x2="36" y2="152" stroke="#1e293b" stroke-width="7" stroke-linecap="round"/>
      <line x1="54" y1="118" x2="56" y2="152" stroke="#1e293b" stroke-width="7" stroke-linecap="round"/>
    </g>
    ${badge(226, 198, "Tom", "#059669", "#ffffff")}
  `, "#f0fdf4", "#eff6ff");

  I["g8-lx-q79"] = wrap(`
    <!-- 文文剪“福”字红窗花 -->
    <rect x="26" y="152" width="308" height="64" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <g transform="translate(52,32)">
      <circle cx="52" cy="30" r="22" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
      <path d="M30,26 Q52,4 74,26" fill="#1e293b"/>
      <circle cx="24" cy="26" r="9" fill="#1e293b"/><circle cx="80" cy="26" r="9" fill="#1e293b"/>
      <path d="M26,56 L78,56 L86,122 L18,122 Z" fill="#fb7185" stroke="#be123c" stroke-width="2"/>
      <line x1="76" y1="74" x2="128" y2="94" stroke="#fed7aa" stroke-width="6.5" stroke-linecap="round"/>
    </g>
    <!-- 红纸窗花“福”与剪刀 -->
    <g transform="translate(184,58)">
      <rect x="28" y="8" width="84" height="84" rx="10" transform="rotate(45 70 50)" fill="#dc2626" stroke="#991b1b" stroke-width="2.2"/>
      <text x="70" y="61" text-anchor="middle" font-family="Microsoft YaHei, KaiTi, serif" font-size="34" font-weight="800" fill="#fef08a">福</text>
      <!-- 剪刀 -->
      <line x1="-10" y1="80" x2="26" y2="54" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
      <line x1="-10" y1="62" x2="28" y2="68" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
      <circle cx="-16" cy="82" r="7" fill="none" stroke="#2563eb" stroke-width="3"/>
      <circle cx="-16" cy="60" r="7" fill="none" stroke="#2563eb" stroke-width="3"/>
    </g>
    ${badge(20, 14, "Wenwen · 剪纸窗花", "#dc2626", "#ffffff")}
  `, "#fff1f2", "#fef3c7");

  I["g8-lx-q80"] = wrap(`
    <path d="M0,152 Q180,136 360,152 L360,230 L0,230 Z" fill="#fde68a"/>
    <path d="M0,178 L360,178 L360,230 L0,230 Z" fill="#fcd34d"/>
    <!-- 疾速飞奔的猎豹（斑点 + 速度线） -->
    <g stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round" opacity="0.7">
      <line x1="22" y1="88" x2="72" y2="88"/><line x1="14" y1="112" x2="58" y2="112"/><line x1="30" y1="136" x2="68" y2="136"/>
    </g>
    <g transform="translate(74,64)">
      <path d="M18,52 C-6,58 -16,38 -6,28" fill="none" stroke="#d97706" stroke-width="7" stroke-linecap="round"/>
      <path d="M20,48 C68,26 138,24 186,44 C198,50 184,72 152,72 C108,74 58,76 20,62 Z" fill="#fbbf24" stroke="#92400e" stroke-width="2.2"/>
      <!-- 猎豹头部 -->
      <circle cx="196" cy="40" r="18" fill="#fbbf24" stroke="#92400e" stroke-width="2.2"/>
      <circle cx="188" cy="24" r="5" fill="#d97706"/><circle cx="204" cy="36" r="2.6" fill="#1e293b"/>
      <path d="M204,40 L200,50" stroke="#1e293b" stroke-width="2"/>
      <!-- 凌空伸展四肢 -->
      <path d="M170,64 L222,86 M158,68 L192,102 M44,62 L4,96 M62,64 L32,104" stroke="#d97706" stroke-width="8" stroke-linecap="round"/>
      <!-- 黑色豹纹圆点 -->
      <g fill="#451a03">
        <circle cx="52" cy="46" r="3.5"/><circle cx="74" cy="42" r="3.5"/><circle cx="96" cy="48" r="3.5"/>
        <circle cx="118" cy="40" r="3.5"/><circle cx="140" cy="46" r="3.5"/><circle cx="160" cy="44" r="3.5"/>
        <circle cx="66" cy="58" r="3"/><circle cx="108" cy="58" r="3"/><circle cx="136" cy="58" r="3"/>
      </g>
    </g>
    ${badge(224, 18, "Cheetah · 猎豹", "#b45309", "#ffffff")}
  `, "#fffbeb", "#fef3c7");

  // ==================== 2. 市中八上期中（16 幅） ====================
  I["g8-sz-travelguide"] = wrap(`
    <!-- 顶部3日天气卡片 -->
    <rect x="14" y="10" width="512" height="44" rx="10" fill="#ffffff" stroke="#bae6fd" stroke-width="1.8"/>
    <g font-family="Arial, Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700">
      <text x="96" y="36" text-anchor="middle" fill="#0369a1">🌧 Nov 4 · Rainy</text>
      <text x="270" y="36" text-anchor="middle" fill="#d97706">☀ Nov 5 · Sunny</text>
      <text x="444" y="36" text-anchor="middle" fill="#475569">🌦 Nov 6 · Cloudy &amp; Rainy</text>
    </g>
    <!-- Green City 地铁3条线示意图 -->
    <rect x="14" y="62" width="512" height="178" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>
    <text x="32" y="84" font-family="Arial, sans-serif" font-size="12" font-weight="800" fill="#1e293b">Green City Subway Map</text>
    <!-- Line 1 (蓝实线): History Museum - West Hospital - Star Bank - Central Library -->
    <line x1="60" y1="186" x2="466" y2="186" stroke="#2563eb" stroke-width="4.5"/>
    <!-- Line 2 (橙实线): North Hospital - Sunshine Hotel - Star Bank - Sports Park -->
    <line x1="336" y1="92" x2="336" y2="222" stroke="#f97316" stroke-width="4.5"/>
    <!-- Line 3 (绿虚线): Hill Zoo - Nature Park - Sunshine Hotel -->
    <line x1="68" y1="126" x2="336" y2="126" stroke="#10b981" stroke-width="4" stroke-dasharray="8,5"/>
    <!-- 站点圆点与名称 -->
    <g font-family="Arial, sans-serif" font-size="10.5" font-weight="700" fill="#1e293b">
      <circle cx="64" cy="186" r="6" fill="#ffffff" stroke="#2563eb" stroke-width="3"/><text x="64" y="206" text-anchor="middle">History Museum</text>
      <circle cx="200" cy="186" r="6" fill="#ffffff" stroke="#2563eb" stroke-width="3"/><text x="200" y="206" text-anchor="middle">West Hospital</text>
      <circle cx="336" cy="186" r="8" fill="#fef08a" stroke="#1e293b" stroke-width="3"/><text x="394" y="178">Star Bank (1↔2)</text>
      <circle cx="466" cy="186" r="6" fill="#ffffff" stroke="#2563eb" stroke-width="3"/><text x="466" y="206" text-anchor="middle">Central Library</text>

      <circle cx="336" cy="92" r="6" fill="#ffffff" stroke="#f97316" stroke-width="3"/><text x="352" y="96">North Hospital</text>
      <circle cx="336" cy="126" r="8" fill="#fef08a" stroke="#1e293b" stroke-width="3"/><text x="352" y="130">Sunshine Hotel (2↔3)</text>
      <circle cx="336" cy="222" r="6" fill="#ffffff" stroke="#f97316" stroke-width="3"/><text x="352" y="226">Sports Park</text>

      <circle cx="72" cy="126" r="6" fill="#ffffff" stroke="#10b981" stroke-width="3"/><text x="72" y="114" text-anchor="middle">Hill Zoo</text>
      <circle cx="204" cy="126" r="6" fill="#ffffff" stroke="#10b981" stroke-width="3"/><text x="204" y="114" text-anchor="middle">Nature Park</text>
    </g>
    <!-- 图例 -->
    <g font-family="Arial, sans-serif" font-size="10" font-weight="700">
      <line x1="28" y1="226" x2="54" y2="226" stroke="#2563eb" stroke-width="3.5"/><text x="60" y="230" fill="#1d4ed8">Line 1</text>
      <line x1="112" y1="226" x2="138" y2="226" stroke="#f97316" stroke-width="3.5"/><text x="144" y="230" fill="#c2410c">Line 2</text>
      <line x1="196" y1="226" x2="222" y2="226" stroke="#10b981" stroke-width="3.5" stroke-dasharray="5,3"/><text x="228" y="230" fill="#047857">Line 3</text>
    </g>
  `, "#f0f9ff", "#e0f2fe", "0 0 540 250");

  // 阅读B 侦探花园布局图（关键破案线索：大树花坛被草地包围，不挨着石子路！）
  I["g8-sz-detective"] = wrap(`
    <!-- 左面板：三孩口供与鞋子线索 -->
    <rect x="14" y="14" width="218" height="202" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
    <text x="123" y="36" text-anchor="middle" font-family="Arial, Microsoft YaHei, sans-serif" font-size="12.5" font-weight="800" fill="#1e293b">Clues · 三孩口供与路径</text>
    <g font-family="Arial, Microsoft YaHei, sans-serif" font-size="11">
      <rect x="24" y="48" width="198" height="44" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
      <text x="34" y="65" font-weight="800" fill="#1d4ed8">Tom:</text>
      <text x="34" y="83" fill="#334155">"Read under big tree; stone path only."</text>
      <rect x="24" y="100" width="198" height="44" rx="8" fill="#fdf2f8" stroke="#f9a8d4"/>
      <text x="34" y="117" font-weight="800" fill="#be185d">Lily:</text>
      <text x="34" y="135" fill="#334155">"Sat by pool; walked across grass."</text>
      <rect x="24" y="152" width="198" height="44" rx="8" fill="#f0fdf4" stroke="#86efac"/>
      <text x="34" y="169" font-weight="800" fill="#047857">Jack:</text>
      <text x="34" y="187" fill="#334155">"Enjoyed flowers on the stone path."</text>
    </g>

    <!-- 右面板：花园实景地图（破案核心视觉） -->
    <rect x="244" y="14" width="282" height="202" rx="12" fill="#86efac" stroke="#15803d" stroke-width="2.2"/>
    <text x="385" y="34" text-anchor="middle" font-family="Arial, Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#14532d">White Family's Garden Map</text>
    <!-- 石子小路（仅走右侧与底部，绝不经过大树下方！） -->
    <path d="M254,196 L396,196 Q430,196 430,162 L430,68 L516,68" fill="none" stroke="#e2e8f0" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M254,196 L396,196 Q430,196 430,162 L430,68 L516,68" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6,6"/>
    <text x="342" y="200" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="800" fill="#334155">Stone Path (石子路)</text>
    <!-- 左侧大草坪中央：大树 + 踩坏的花朵（四面被草坪包围！） -->
    <circle cx="316" cy="96" r="34" fill="#22c55e" stroke="#14532d" stroke-width="2"/>
    <text x="316" y="92" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="800" fill="#ffffff">Big Tree</text>
    <text x="316" y="106" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="9.5" fill="#fef08a">(草地包围)</text>
    <g transform="translate(286,126)">
      <circle cx="14" cy="14" r="6" fill="#f43f5e"/><circle cx="30" cy="18" r="6" fill="#fb7185"/><circle cx="46" cy="12" r="6" fill="#f43f5e"/>
      <text x="30" y="34" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="800" fill="#991b1b">Broken Flowers</text>
    </g>
    <!-- 右下角水池与长椅 -->
    <ellipse cx="478" cy="148" rx="34" ry="22" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>
    <text x="478" y="152" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="800" fill="#ffffff">Pool</text>
    <rect x="458" y="106" width="38" height="14" rx="3" fill="#b45309"/>
    <text x="477" y="100" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="700" fill="#14532d">Chair</text>
  `, "#f0fdf4", "#dcfce7", "0 0 540 230");

  // 市中 Q33 结构图 4项 (C为正解 总—分—总)
  I["g8-sz-q33-a"] = I["g9-gx-q33-a"];
  I["g8-sz-q33-b"] = I["g9-gx-q33-b"];
  I["g8-sz-q33-c"] = I["g9-gx-q33-d"];
  I["g8-sz-q33-d"] = I["g9-gx-q33-c"];

  // 市中 Q39 动物行走方式4图 (C=芭蕾舞者踮脚尖行走)
  I["g8-sz-q39-a"] = wrap(`
    <line x1="20" y1="154" x2="220" y2="154" stroke="#64748b" stroke-width="2.5"/>
    <!-- 全脚掌直立行走人物 -->
    <g transform="translate(88,24)">
      <circle cx="32" cy="18" r="14" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
      <rect x="20" y="34" width="24" height="46" rx="8" fill="#fb923c" stroke="#c2410c" stroke-width="2"/>
      <line x1="26" y1="80" x2="18" y2="126" stroke="#334155" stroke-width="7" stroke-linecap="round"/>
      <line x1="38" y1="80" x2="48" y2="126" stroke="#334155" stroke-width="7" stroke-linecap="round"/>
      <rect x="14" y="122" width="18" height="7" rx="3" fill="#1e293b"/>
      <rect x="44" y="122" width="18" height="7" rx="3" fill="#1e293b"/>
    </g>
    <text x="120" y="172" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#475569">全脚掌直立行走</text>
  `, "#fff7ed", "#ffedd5", "0 0 240 180");

  I["g8-sz-q39-b"] = wrap(`
    <line x1="20" y1="150" x2="220" y2="150" stroke="#64748b" stroke-width="2.5"/>
    <!-- 大熊全脚掌四足行走 -->
    <g transform="translate(46,54)">
      <ellipse cx="74" cy="46" rx="52" ry="30" fill="#92400e" stroke="#451a03" stroke-width="2.2"/>
      <circle cx="132" cy="36" r="19" fill="#92400e" stroke="#451a03" stroke-width="2.2"/>
      <circle cx="122" cy="20" r="6" fill="#78350f"/><circle cx="138" cy="32" r="2.6" fill="#ffffff"/>
      <rect x="34" y="66" width="16" height="28" rx="5" fill="#78350f"/>
      <rect x="58" y="66" width="16" height="28" rx="5" fill="#78350f"/>
      <rect x="92" y="66" width="16" height="28" rx="5" fill="#78350f"/>
      <rect x="112" y="66" width="16" height="28" rx="5" fill="#78350f"/>
    </g>
    <text x="120" y="172" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#475569">熊类全掌四足行走</text>
  `, "#fef3c7", "#fde68a", "0 0 240 180");

  I["g8-sz-q39-c"] = wrap(`
    <line x1="20" y1="154" x2="220" y2="154" stroke="#be185d" stroke-width="2.5"/>
    <!-- 芭蕾舞者立脚尖（足尖行走） -->
    <g transform="translate(84,18)">
      <circle cx="36" cy="20" r="12" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
      <circle cx="36" cy="7" r="6" fill="#1e293b"/>
      <path d="M18,6 Q36,-4 54,6" fill="none" stroke="#fed7aa" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M26,34 L46,34 L42,64 L30,64 Z" fill="#f472b6" stroke="#be185d" stroke-width="1.8"/>
      <ellipse cx="36" cy="70" rx="28" ry="11" fill="#fbcfe8" stroke="#ec4899" stroke-width="2"/>
      <!-- 绷直双腿足尖点地 -->
      <line x1="31" y1="78" x2="29" y2="134" stroke="#fed7aa" stroke-width="5" stroke-linecap="round"/>
      <line x1="41" y1="78" x2="43" y2="134" stroke="#fed7aa" stroke-width="5" stroke-linecap="round"/>
      <polygon points="26,124 32,124 29,136" fill="#f43f5e"/>
      <polygon points="40,124 46,124 43,136" fill="#f43f5e"/>
    </g>
    <circle cx="113" cy="152" r="10" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="3,2"/>
    <text x="120" y="172" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#be185d">芭蕾舞者踮脚尖行走</text>
  `, "#fdf2f8", "#fce7f3", "0 0 240 180");

  I["g8-sz-q39-d"] = wrap(`
    <line x1="20" y1="150" x2="220" y2="150" stroke="#64748b" stroke-width="2.5"/>
    <!-- 小狗四足行走 -->
    <g transform="translate(56,64)">
      <ellipse cx="64" cy="40" rx="38" ry="20" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>
      <circle cx="108" cy="26" r="15" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>
      <ellipse cx="100" cy="28" rx="5" ry="10" fill="#b45309"/>
      <path d="M26,38 Q12,24 18,16" fill="none" stroke="#d97706" stroke-width="5" stroke-linecap="round"/>
      <line x1="40" y1="56" x2="36" y2="84" stroke="#d97706" stroke-width="7" stroke-linecap="round"/>
      <line x1="54" y1="56" x2="54" y2="84" stroke="#d97706" stroke-width="7" stroke-linecap="round"/>
      <line x1="82" y1="56" x2="82" y2="84" stroke="#d97706" stroke-width="7" stroke-linecap="round"/>
      <line x1="94" y1="56" x2="98" y2="84" stroke="#d97706" stroke-width="7" stroke-linecap="round"/>
    </g>
    <text x="120" y="172" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#475569">小狗四足行走</text>
  `, "#f0f9ff", "#e0f2fe", "0 0 240 180");

  // 市中 Q81-85 + 8图连环画日记
  I["g8-sz-q81"] = wrap(`
    <!-- 打开的礼盒与丝巾/围巾 -->
    <rect x="84" y="102" width="192" height="102" rx="10" fill="#f43f5e" stroke="#9f1239" stroke-width="2.4"/>
    <rect x="166" y="102" width="28" height="102" fill="#fde047"/>
    <!-- 掀开的盒盖 -->
    <g transform="rotate(-16 84 102)">
      <rect x="76" y="64" width="208" height="32" rx="8" fill="#fb7185" stroke="#9f1239" stroke-width="2.2"/>
      <circle cx="180" cy="60" r="14" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
    </g>
    <!-- 礼盒里探出的蓝色花纹围巾 -->
    <path d="M116,102 C124,62 214,58 236,102 C250,128 242,158 214,154 L208,116 C188,110 144,116 116,102 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2.2"/>
    <path d="M214,154 L214,168 M224,154 L224,168 M234,152 L234,166" stroke="#0369a1" stroke-width="2.4" stroke-linecap="round"/>
  `, "#fff1f2", "#ffe4e6");

  I["g8-sz-q82"] = wrap(`
    <!-- Anne（齐耳短发） vs Amanda（长直发） -->
    <g transform="translate(46,32)">
      <circle cx="56" cy="52" r="28" fill="#fed7aa" stroke="#334155" stroke-width="2.2"/>
      <path d="M28,48 Q56,14 84,48 L86,62 Q78,56 76,46 L36,46 Q34,56 26,62 Z" fill="#7c2d12"/>
      <circle cx="46" cy="52" r="3" fill="#1e293b"/><circle cx="66" cy="52" r="3" fill="#1e293b"/>
      <path d="M48,64 Q56,70 64,64" fill="none" stroke="#be123c" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M28,88 L84,88 L92,152 L20,152 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>
    </g>
    ${badge(74, 192, "Anne", "#0284c7", "#ffffff")}
    <g transform="translate(202,32)">
      <path d="M22,48 Q56,10 90,48 L96,138 L16,138 Z" fill="#451a03"/>
      <circle cx="56" cy="52" r="28" fill="#fed7aa" stroke="#334155" stroke-width="2.2"/>
      <path d="M28,48 Q56,18 84,48" fill="#451a03"/>
      <circle cx="46" cy="52" r="3" fill="#1e293b"/><circle cx="66" cy="52" r="3" fill="#1e293b"/>
      <path d="M48,64 Q56,70 64,64" fill="none" stroke="#be123c" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M28,88 L84,88 L92,152 L20,152 Z" fill="#f472b6" stroke="#be185d" stroke-width="2"/>
    </g>
    ${badge(220, 192, "Amanda", "#be185d", "#ffffff")}
  `, "#fdf2f8", "#eff6ff");

  I["g8-sz-q83"] = wrap(`
    <!-- Simon 卧室地板收拾行李箱 -->
    <rect x="0" y="168" width="360" height="62" fill="#fde68a"/>
    <!-- 敞开的大行李箱 -->
    <rect x="158" y="128" width="144" height="72" rx="10" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2.4"/>
    <rect x="166" y="72" width="128" height="58" rx="8" fill="#60a5fa" stroke="#1e3a8a" stroke-width="2.2"/>
    <!-- 叠好的彩色衣服 -->
    <rect x="176" y="142" width="54" height="24" rx="4" fill="#fb7185" stroke="#be123c" stroke-width="1.6"/>
    <rect x="236" y="142" width="52" height="24" rx="4" fill="#fde047" stroke="#ca8a04" stroke-width="1.6"/>
    <rect x="184" y="168" width="102" height="20" rx="4" fill="#34d399" stroke="#059669" stroke-width="1.6"/>
    <!-- 跪在箱旁的 Simon -->
    <g transform="translate(56,64)">
      <circle cx="46" cy="28" r="20" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
      <path d="M26,24 Q46,4 66,24" fill="#1e293b"/>
      <path d="M24,52 L68,52 L74,112 L18,112 Z" fill="#f97316" stroke="#c2410c" stroke-width="2"/>
      <line x1="68" y1="68" x2="122" y2="86" stroke="#fed7aa" stroke-width="7" stroke-linecap="round"/>
    </g>
    ${badge(14, 14, "Simon · 收拾行李", "#1e3a8a", "#ffffff")}
  `, "#fffbeb", "#eff6ff");

  I["g8-sz-q84"] = wrap(`
    <!-- 身高标尺背景 + Matt / Bob(185cm最高) / John -->
    <line x1="22" y1="42" x2="338" y2="42" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="5,4"/>
    <line x1="22" y1="86" x2="338" y2="86" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="5,4"/>
    <rect x="0" y="186" width="360" height="44" fill="#e2e8f0"/>
    <!-- Matt (中) -->
    <g transform="translate(52,66)">
      <circle cx="32" cy="18" r="14" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
      <rect x="18" y="34" width="28" height="48" rx="8" fill="#60a5fa"/>
      <line x1="26" y1="82" x2="24" y2="120" stroke="#1e293b" stroke-width="7" stroke-linecap="round"/>
      <line x1="38" y1="82" x2="40" y2="120" stroke="#1e293b" stroke-width="7" stroke-linecap="round"/>
    </g>
    ${badge(56, 196, "Matt", "#3b82f6", "#ffffff")}
    <!-- Bob (最高 185cm) -->
    <g transform="translate(148,24)">
      <circle cx="32" cy="18" r="15" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
      <path d="M17,15 Q32,0 47,15" fill="#1e293b"/>
      <rect x="16" y="36" width="32" height="62" rx="8" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
      <line x1="24" y1="98" x2="22" y2="162" stroke="#1e293b" stroke-width="8" stroke-linecap="round"/>
      <line x1="40" y1="98" x2="42" y2="162" stroke="#1e293b" stroke-width="8" stroke-linecap="round"/>
    </g>
    ${badge(152, 196, "Bob", "#dc2626", "#ffffff")}
    <!-- John (矮) -->
    <g transform="translate(244,88)">
      <circle cx="32" cy="18" r="13" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
      <rect x="19" y="33" width="26" height="40" rx="8" fill="#34d399"/>
      <line x1="26" y1="73" x2="24" y2="98" stroke="#1e293b" stroke-width="6.5" stroke-linecap="round"/>
      <line x1="38" y1="73" x2="40" y2="98" stroke="#1e293b" stroke-width="6.5" stroke-linecap="round"/>
    </g>
    ${badge(248, 196, "John", "#059669", "#ffffff")}
  `, "#f8fafc", "#eff6ff");

  I["g8-sz-q85"] = wrap(`
    <!-- 北京烤鸭盛宴（枣红油亮烤鸭 + 葱丝黄瓜 + 春饼甜面酱） -->
    <ellipse cx="180" cy="150" rx="136" ry="52" fill="#ffffff" stroke="#cbd5e1" stroke-width="3"/>
    <ellipse cx="180" cy="146" rx="116" ry="40" fill="#fefce8" stroke="#fde047" stroke-width="1.5"/>
    <!-- 枣红烤鸭 -->
    <ellipse cx="174" cy="128" rx="68" ry="36" fill="#c2410c" stroke="#7c2d12" stroke-width="2.4"/>
    <ellipse cx="164" cy="116" rx="34" ry="12" fill="#ea580c" opacity="0.65"/>
    <path d="M126,118 Q138,136 126,148 M152,102 Q164,126 152,150 M180,102 Q192,126 180,150 M206,108 Q216,128 206,146" fill="none" stroke="#7c2d12" stroke-width="2"/>
    <!-- 配菜黄瓜丝与甜面酱 -->
    <circle cx="268" cy="140" r="22" fill="#451a03" stroke="#92400e" stroke-width="3"/>
    <ellipse cx="94" cy="150" rx="22" ry="10" fill="#86efac" stroke="#16a34a" stroke-width="1.6"/>
    <ellipse cx="266" cy="92" rx="26" ry="14" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
    ${badge(14, 14, "Beijing Roast Duck · 北京烤鸭", "#9a3412", "#ffffff")}
  `, "#fff7ed", "#ffedd5");

  I["g8-sz-writing-8panels"] = wrap(`
    <g font-family="Microsoft YaHei, Arial, sans-serif">
      <!-- Row 1: 4 panels -->
      <rect x="12" y="12" width="130" height="108" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.8"/>
      <text x="77" y="54" text-anchor="middle" font-size="26">🚉🤝</text>
      <text x="77" y="84" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">① 车站热情迎接</text>
      <text x="77" y="102" text-anchor="middle" font-size="10" fill="#475569">Welcome at station</text>

      <rect x="152" y="12" width="130" height="108" rx="10" fill="#fff7ed" stroke="#f97316" stroke-width="1.8"/>
      <text x="217" y="54" text-anchor="middle" font-size="26">🍲🥢</text>
      <text x="217" y="84" text-anchor="middle" font-size="11.5" font-weight="800" fill="#9a3412">② 丰盛团圆家宴</text>
      <text x="217" y="102" text-anchor="middle" font-size="10" fill="#475569">Family dinner</text>

      <rect x="292" y="12" width="130" height="108" rx="10" fill="#fefce8" stroke="#eab308" stroke-width="1.8"/>
      <text x="357" y="54" text-anchor="middle" font-size="26">♟️👴</text>
      <text x="357" y="84" text-anchor="middle" font-size="11.5" font-weight="800" fill="#854d0e">③ 与祖辈下象棋</text>
      <text x="357" y="102" text-anchor="middle" font-size="10" fill="#475569">Play Chinese chess</text>

      <rect x="432" y="12" width="130" height="108" rx="10" fill="#fdf2f8" stroke="#ec4899" stroke-width="1.8"/>
      <text x="497" y="54" text-anchor="middle" font-size="26">🥮👩‍🍳</text>
      <text x="497" y="84" text-anchor="middle" font-size="11.5" font-weight="800" fill="#9d174d">④ 动手做中秋月饼</text>
      <text x="497" y="102" text-anchor="middle" font-size="10" fill="#475569">Make mooncakes</text>

      <!-- Row 2: 4 panels -->
      <rect x="12" y="130" width="130" height="108" rx="10" fill="#f0fdf4" stroke="#10b981" stroke-width="1.8"/>
      <text x="77" y="172" text-anchor="middle" font-size="26">🏞️🏯</text>
      <text x="77" y="202" text-anchor="middle" font-size="11.5" font-weight="800" fill="#065f46">⑤ 游济南泉城湖景</text>
      <text x="77" y="220" text-anchor="middle" font-size="10" fill="#475569">Lake &amp; pavilions</text>

      <rect x="152" y="130" width="130" height="108" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
      <text x="217" y="172" text-anchor="middle" font-size="26">🍎🧺</text>
      <text x="217" y="202" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">⑥ 秋日果园采摘</text>
      <text x="217" y="220" text-anchor="middle" font-size="10" fill="#475569">Pick fresh fruit</text>

      <rect x="292" y="130" width="130" height="108" rx="10" fill="#eef2ff" stroke="#6366f1" stroke-width="1.8"/>
      <text x="357" y="172" text-anchor="middle" font-size="26">👋🧳</text>
      <text x="357" y="202" text-anchor="middle" font-size="11.5" font-weight="800" fill="#3730a3">⑦ 门口依依惜别</text>
      <text x="357" y="220" text-anchor="middle" font-size="10" fill="#475569">Warm goodbye</text>

      <rect x="432" y="130" width="130" height="108" rx="10" fill="#faf5ff" stroke="#a855f7" stroke-width="1.8"/>
      <text x="497" y="172" text-anchor="middle" font-size="26">📔🖼️</text>
      <text x="497" y="202" text-anchor="middle" font-size="11.5" font-weight="800" fill="#6b21a8">⑧ 写日记珍藏合影</text>
      <text x="497" y="220" text-anchor="middle" font-size="10" fill="#475569">Write diary at home</text>
    </g>
  `, "#f8fafc", "#f1f5f9", "0 0 574 250");

  // ==================== 3. 天桥八上期中（1 幅） ====================
  I["g8-tq-tripnotice"] = wrap(`
    <rect x="14" y="12" width="492" height="186" rx="12" fill="#ffffff" stroke="#0284c7" stroke-width="2.2"/>
    <rect x="14" y="12" width="492" height="36" rx="12" fill="#0369a1"/>
    <text x="260" y="35" text-anchor="middle" font-family="Arial, Microsoft YaHei, sans-serif" font-size="14" font-weight="800" fill="#ffffff">📌 SCHOOL TRIP NOTICE · City Science Museum (Sat, May 13th)</text>
    <!-- 行程三栏 -->
    <g font-family="Arial, Microsoft YaHei, sans-serif">
      <rect x="28" y="60" width="218" height="124" rx="10" fill="#f0f9ff" stroke="#7dd3fc" stroke-width="1.5"/>
      <text x="42" y="82" font-size="12" font-weight="800" fill="#0369a1">Trip Schedule (8:00–17:30)</text>
      <text x="42" y="106" font-size="11" fill="#94a3b8" text-decoration="line-through">• Morning: Robot Show</text>
      <text x="42" y="124" font-size="11.5" font-weight="800" fill="#059669">→ Art Show (FREE!)</text>
      <text x="42" y="146" font-size="11" fill="#1e293b">• Noon: Picnic in park</text>
      <text x="42" y="168" font-size="11" fill="#1e293b">• Afternoon: 4D Space Film</text>

      <rect x="262" y="60" width="230" height="124" rx="10" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.8"/>
      <text x="276" y="82" font-size="12" font-weight="800" fill="#b45309">⚠ Important Update</text>
      <text x="276" y="106" font-size="11" fill="#78350f">• Robot show closed for repairs</text>
      <text x="276" y="126" font-size="11" fill="#78350f">• Art Show: was £10 → NOW FREE</text>
      <text x="276" y="146" font-size="11" fill="#78350f">• Meet at school gate on time</text>
      <text x="276" y="168" font-size="11" font-weight="700" fill="#1d4ed8">• Sign up: Mr Noble before May 10</text>
    </g>
  `, "#f0f9ff", "#e0f2fe", "0 0 520 210");

  // ==================== 4. 槐荫八上期中（9 幅） ====================
  I["g8-hy-q34-a"] = I["g9-gx-q33-b"];
  I["g8-hy-q34-b"] = I["g9-lx-q34-c"];
  I["g8-hy-q34-c"] = wrap(`
    <line x1="46" y1="36" x2="110" y2="86" stroke="#475569" stroke-width="2"/>
    <line x1="110" y1="36" x2="110" y2="86" stroke="#475569" stroke-width="2"/>
    <line x1="174" y1="36" x2="110" y2="86" stroke="#475569" stroke-width="2"/>
    <line x1="110" y1="86" x2="110" y2="138" stroke="#475569" stroke-width="2"/>
    ${node(46, 34, "①", "#eff6ff", "#2563eb")}
    ${node(110, 34, "②", "#eff6ff", "#2563eb")}
    ${node(174, 34, "③", "#eff6ff", "#2563eb")}
    ${node(110, 86, "④", "#fef3c7", "#d97706")}
    ${node(110, 140, "⑤", "#ecfdf5", "#10b981")}
  `, "#f8fafc", "#f1f5f9", "0 0 220 170");
  I["g8-hy-q34-d"] = I["g9-lx-q34-d"];

  I["g8-hy-q76"] = wrap(`
    <!-- 黄山迎客松、奇峰云海与家庭合影 -->
    <path d="M0,190 L86,74 L152,158 L224,48 L302,144 L360,92 L360,230 L0,230 Z" fill="#64748b"/>
    <path d="M224,48 L202,94 L244,90 Z" fill="#94a3b8"/>
    <!-- 云海 -->
    <path d="M0,178 Q60,156 124,174 Q190,152 260,174 Q316,158 360,176 L360,230 L0,230 Z" fill="#ffffff" opacity="0.88"/>
    <!-- 迎客松 -->
    <path d="M262,152 Q270,116 254,96" fill="none" stroke="#78350f" stroke-width="7" stroke-linecap="round"/>
    <path d="M258,112 L202,118" fill="none" stroke="#78350f" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="256" cy="90" rx="34" ry="12" fill="#15803d"/><ellipse cx="212" cy="116" rx="28" ry="9" fill="#16a34a"/>
    <!-- 亚明一家合影 -->
    <circle cx="96" cy="166" r="11" fill="#fed7aa" stroke="#334155"/><rect x="86" y="178" width="20" height="32" rx="5" fill="#3b82f6"/>
    <circle cx="128" cy="174" r="10" fill="#fed7aa" stroke="#334155"/><rect x="118" y="185" width="20" height="25" rx="5" fill="#fbbf24"/>
    <circle cx="160" cy="168" r="11" fill="#fed7aa" stroke="#334155"/><rect x="150" y="180" width="20" height="30" rx="5" fill="#f472b6"/>
    ${badge(14, 14, "Mount Huangshan · 黄山", "#0f766e", "#ffffff")}
  `, "#e0f2fe", "#f0f9ff");

  I["g8-hy-q77"] = wrap(`
    <!-- 爸爸准备挂墙双人相框 -->
    <rect x="26" y="20" width="308" height="192" rx="12" fill="#fefce8" stroke="#fde68a" stroke-width="2"/>
    <circle cx="180" cy="40" r="4" fill="#334155"/>
    <line x1="180" y1="40" x2="146" y2="66" stroke="#64748b" stroke-width="1.8"/>
    <line x1="180" y1="40" x2="214" y2="66" stroke="#64748b" stroke-width="1.8"/>
    <!-- 相框 -->
    <rect x="128" y="64" width="104" height="74" rx="6" fill="#b45309" stroke="#78350f" stroke-width="2.4"/>
    <rect x="138" y="74" width="84" height="54" rx="3" fill="#e0f2fe"/>
    <circle cx="166" cy="96" r="10" fill="#fed7aa"/><rect x="156" y="108" width="20" height="18" rx="4" fill="#3b82f6"/>
    <circle cx="194" cy="98" r="9" fill="#fed7aa"/><rect x="184" y="109" width="20" height="17" rx="4" fill="#f472b6"/>
    <!-- 爸爸双手托着相框 -->
    <circle cx="96" cy="128" r="18" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
    <path d="M78,124 Q96,106 114,124" fill="#1e293b"/>
    <path d="M74,150 L118,150 L122,212 L70,212 Z" fill="#10b981"/>
    <line x1="112" y1="158" x2="136" y2="124" stroke="#fed7aa" stroke-width="7" stroke-linecap="round"/>
  `, "#fffbeb", "#fef3c7");

  I["g8-hy-q78"] = wrap(`
    <!-- 喜马拉雅雪山山脉 + “世界最高山脉”标牌 -->
    <polygon points="0,216 92,88 168,184 236,54 316,158 360,116 360,230 0,230" fill="#475569"/>
    <!-- 皑皑白雪山顶 -->
    <polygon points="92,88 68,122 86,116 98,128 116,118" fill="#ffffff"/>
    <polygon points="236,54 206,104 226,96 240,112 262,96" fill="#ffffff"/>
    <polygon points="360,116 334,142 350,138 360,148" fill="#ffffff"/>
    <rect x="86" y="14" width="188" height="32" rx="16" fill="#1e3a8a"/>
    <text x="180" y="35" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="14" font-weight="800" fill="#ffffff">🏔️ 世界最高山脉</text>
    ${badge(14, 192, "The Himalayas", "#0369a1", "#ffffff")}
  `, "#dbeafe", "#eff6ff");

  I["g8-hy-q79"] = I["g8-lx-q76"];

  I["g8-hy-q80"] = wrap(`
    <line x1="180" y1="16" x2="180" y2="214" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6,5"/>
    <rect x="0" y="186" width="360" height="44" fill="#e0f2fe"/>
    <!-- 左格较矮的 Peter -->
    <g transform="translate(56,78)">
      <circle cx="34" cy="18" r="14" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
      <path d="M20,15 Q34,2 48,15" fill="#1e293b"/>
      <rect x="20" y="34" width="28" height="44" rx="8" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>
      <line x1="28" y1="78" x2="26" y2="108" stroke="#1e293b" stroke-width="7" stroke-linecap="round"/>
      <line x1="40" y1="78" x2="42" y2="108" stroke="#1e293b" stroke-width="7" stroke-linecap="round"/>
    </g>
    ${badge(56, 196, "Peter", "#0284c7", "#ffffff")}
    <!-- 右格更高的 Jack -->
    <g transform="translate(236,28)">
      <circle cx="34" cy="18" r="15" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
      <path d="M19,15 Q34,1 49,15" fill="#1e293b"/>
      <rect x="18" y="36" width="32" height="60" rx="8" fill="#f97316" stroke="#c2410c" stroke-width="2"/>
      <line x1="26" y1="96" x2="24" y2="158" stroke="#1e293b" stroke-width="8" stroke-linecap="round"/>
      <line x1="42" y1="96" x2="44" y2="158" stroke="#1e293b" stroke-width="8" stroke-linecap="round"/>
    </g>
    ${badge(238, 196, "Jack", "#ea580c", "#ffffff")}
  `, "#f0f9ff", "#fff7ed");
})();