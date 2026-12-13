/**
 * 泉城学库 PRO · 九年级期中及名校单元卷 1:1 全彩护眼矢量插图库（52 幅）
 * 覆盖：育英九上U8（16幅）、高新九上期中（9幅）、历城九上期中（5幅）、历下九上期中（11幅）、育英九上U4（5幅）、育英九上U3（6幅）
 * 严格遵循原卷视觉要素、人物标注、数量与结构关系 1:1 还原，采用柔和暖色调护眼精绘
 */
(function () {
  const I = (window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {});
  let seq = 0;

  function wrap(body, bgTop, bgBot, vb) {
    const viewBox = vb || "0 0 360 230";
    const [w, h] = viewBox.split(" ").slice(2);
    const gid = "g9m_" + (++seq);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="${w}" height="${h}" role="img">
      <defs>
        <linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${bgTop || "#f8fafc"}" />
          <stop offset="100%" stop-color="${bgBot || "#eef2ff"}" />
        </linearGradient>
      </defs>
      <rect width="${w}" height="${h}" rx="14" fill="url(#${gid})" />
      ${body}
    </svg>`;
  }

  function badge(x, y, text, bg, fg) {
    const w = Math.max(46, text.length * 10 + 18);
    return `<g transform="translate(${x},${y})">
      <rect x="0" y="0" width="${w}" height="24" rx="12" fill="${bg || "#1e293b"}" opacity="0.92"/>
      <text x="${w / 2}" y="16" text-anchor="middle" font-family="Arial, Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="${fg || "#ffffff"}">${text}</text>
    </g>`;
  }

  function nodeCircle(cx, cy, label, fill, stroke) {
    return `<circle cx="${cx}" cy="${cy}" r="15" fill="${fill || "#ffffff"}" stroke="${stroke || "#2563eb"}" stroke-width="2.2"/>
      <text x="${cx}" y="${cy + 5}" text-anchor="middle" font-family="Arial, Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#1e293b">${label}</text>`;
  }

  // ==================== 1. 育英九上 U8 单元测试（16 幅） ====================
  I["g9-yy-la2028"] = wrap(`
    <rect x="14" y="12" width="492" height="36" rx="10" fill="#1e3a8a"/>
    <text x="260" y="35" text-anchor="middle" font-family="Arial, Microsoft YaHei, sans-serif" font-size="14" font-weight="800" fill="#ffffff">LA 2028 SUMMER OLYMPICS · NEW SPORTS</text>
    <!-- 五环装饰 -->
    <g transform="translate(26,20) scale(0.42)" fill="none" stroke-width="4.5">
      <circle cx="14" cy="14" r="11" stroke="#38bdf8"/><circle cx="38" cy="14" r="11" stroke="#e2e8f0"/>
      <circle cx="62" cy="14" r="11" stroke="#f87171"/><circle cx="26" cy="24" r="11" stroke="#facc15"/>
      <circle cx="50" cy="24" r="11" stroke="#4ade80"/>
    </g>
    <!-- 5张运动项目全彩卡片 -->
    <g font-family="Arial, Microsoft YaHei, sans-serif">
      <!-- 1. Baseball / Softball -->
      <rect x="16" y="60" width="92" height="128" rx="10" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.6"/>
      <circle cx="62" cy="100" r="24" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
      <path d="M47,85 Q62,100 47,115 M77,85 Q62,100 77,115" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="3,2"/>
      <line x1="34" y1="126" x2="88" y2="74" stroke="#b45309" stroke-width="5" stroke-linecap="round"/>
      <text x="62" y="152" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e293b">Baseball</text>
      <text x="62" y="167" text-anchor="middle" font-size="9.5" fill="#64748b">&amp; Softball</text>

      <!-- 2. Flag Football -->
      <rect x="116" y="60" width="92" height="128" rx="10" fill="#ffffff" stroke="#bbf7d0" stroke-width="1.6"/>
      <ellipse cx="162" cy="100" rx="26" ry="15" transform="rotate(-22 162 100)" fill="#b45309" stroke="#78350f" stroke-width="2"/>
      <line x1="152" y1="96" x2="172" y2="104" stroke="#ffffff" stroke-width="2.2"/>
      <path d="M156,92 L154,101 M162,95 L160,104 M168,98 L166,107" stroke="#ffffff" stroke-width="1.8"/>
      <rect x="176" y="110" width="16" height="10" rx="2" fill="#facc15" stroke="#ca8a04" stroke-width="1.2"/>
      <text x="162" y="152" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e293b">Flag Football</text>
      <text x="162" y="167" text-anchor="middle" font-size="9.5" fill="#64748b">5 Players/Team</text>

      <!-- 3. Cricket -->
      <rect x="216" y="60" width="92" height="128" rx="10" fill="#ffffff" stroke="#fde68a" stroke-width="1.6"/>
      <g transform="translate(238,76)">
        <rect x="6" y="12" width="4" height="36" fill="#d97706"/><rect x="14" y="12" width="4" height="36" fill="#d97706"/><rect x="22" y="12" width="4" height="36" fill="#d97706"/>
        <rect x="5" y="9" width="22" height="3.5" rx="1" fill="#92400e"/>
        <rect x="34" y="4" width="8" height="38" rx="3" fill="#f59e0b" stroke="#92400e" stroke-width="1.4"/>
        <circle cx="44" cy="44" r="6" fill="#dc2626"/>
      </g>
      <text x="262" y="152" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e293b">Cricket</text>
      <text x="262" y="167" text-anchor="middle" font-size="9.5" fill="#64748b">11 Players/Team</text>

      <!-- 4. Lacrosse -->
      <rect x="316" y="60" width="92" height="128" rx="10" fill="#ffffff" stroke="#ddd6fe" stroke-width="1.6"/>
      <line x1="336" y1="126" x2="378" y2="86" stroke="#4f46e5" stroke-width="4" stroke-linecap="round"/>
      <path d="M372,82 Q390,68 394,84 Q396,98 378,94 Z" fill="#e0e7ff" stroke="#4338ca" stroke-width="2"/>
      <circle cx="383" cy="84" r="5" fill="#fb923c"/>
      <text x="362" y="152" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e293b">Lacrosse</text>
      <text x="362" y="167" text-anchor="middle" font-size="9.5" fill="#64748b">Stick &amp; Net</text>

      <!-- 5. Squash -->
      <rect x="416" y="60" width="90" height="128" rx="10" fill="#ffffff" stroke="#fecdd3" stroke-width="1.6"/>
      <rect x="434" y="76" width="54" height="44" rx="4" fill="#fff1f2" stroke="#f43f5e" stroke-width="1.8"/>
      <line x1="434" y1="94" x2="488" y2="94" stroke="#e11d48" stroke-width="1.6" stroke-dasharray="4,2"/>
      <ellipse cx="456" cy="103" rx="10" ry="13" fill="none" stroke="#0f172a" stroke-width="2.2"/>
      <line x1="463" y1="113" x2="473" y2="125" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
      <circle cx="476" cy="88" r="4" fill="#1e293b"/>
      <text x="461" y="152" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e293b">Squash</text>
      <text x="461" y="167" text-anchor="middle" font-size="9.5" fill="#64748b">4-Walled Court</text>
    </g>
  `, "#f0f9ff", "#e0f2fe", "0 0 520 202");

  // Q23: Squash 4图选项
  I["g9-yy-q23-a"] = wrap(`
    <rect x="0" y="128" width="240" height="52" fill="#bbf7d0"/>
    <ellipse cx="184" cy="144" rx="22" ry="6" fill="#4ade80"/>
    <line x1="184" y1="144" x2="184" y2="86" stroke="#334155" stroke-width="2.2"/>
    <polygon points="184,86 208,94 184,102" fill="#ef4444"/>
    <!-- 挥杆高尔夫人物 -->
    <circle cx="96" cy="56" r="13" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
    <path d="M84,52 Q96,40 109,52" fill="#1e293b"/>
    <path d="M84,72 L108,72 L104,112 L88,112 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="1.8"/>
    <line x1="90" y1="112" x2="82" y2="148" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>
    <line x1="102" y1="112" x2="112" y2="148" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>
    <line x1="86" y1="78" x2="62" y2="96" stroke="#fed7aa" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="104" y1="78" x2="66" y2="98" stroke="#fed7aa" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="62" y1="96" x2="122" y2="148" stroke="#475569" stroke-width="3" stroke-linecap="round"/>
    <rect x="118" y="144" width="12" height="7" rx="2" fill="#334155"/>
    <circle cx="136" cy="146" r="4.5" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>
  `, "#f0f9ff", "#dcfce7", "0 0 240 180");

  I["g9-yy-q23-b"] = wrap(`
    <rect x="0" y="130" width="240" height="50" fill="#fef3c7"/>
    <!-- 户外反弹网板 -->
    <polygon points="154,54 204,44 204,132 154,142" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
    <path d="M166,52 L166,139 M179,49 L179,136 M192,47 L192,134 M154,76 L204,66 M154,98 L204,88 M154,120 L204,110" stroke="#7dd3fc" stroke-width="1.4"/>
    <!-- 挥拍人 -->
    <circle cx="76" cy="64" r="12" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
    <path d="M66,78 L86,78 L84,116 L68,116 Z" fill="#fb923c" stroke="#c2410c" stroke-width="1.8"/>
    <line x1="72" y1="116" x2="64" y2="150" stroke="#334155" stroke-width="5" stroke-linecap="round"/>
    <line x1="80" y1="116" x2="90" y2="150" stroke="#334155" stroke-width="5" stroke-linecap="round"/>
    <line x1="84" y1="84" x2="112" y2="74" stroke="#fed7aa" stroke-width="4.5" stroke-linecap="round"/>
    <ellipse cx="122" cy="68" rx="9" ry="12" transform="rotate(20 122 68)" fill="#fef08a" stroke="#1e293b" stroke-width="2"/>
    <path d="M132,74 Q146,66 164,84 Q146,102 124,104" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="4,3"/>
    <circle cx="148" cy="76" r="4.5" fill="#facc15" stroke="#854d0e" stroke-width="1.5"/>
  `, "#fffbeb", "#fef3c7", "0 0 240 180");

  I["g9-yy-q23-c"] = wrap(`
    <!-- 乒乓球台 -->
    <polygon points="36,112 204,112 184,148 56,148" fill="#0284c7" stroke="#0c4a6e" stroke-width="2.2"/>
    <line x1="120" y1="112" x2="120" y2="148" stroke="#ffffff" stroke-width="1.8"/>
    <rect x="116" y="96" width="8" height="24" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>
    <line x1="66" y1="148" x2="62" y2="168" stroke="#334155" stroke-width="3.5"/>
    <line x1="174" y1="148" x2="178" y2="168" stroke="#334155" stroke-width="3.5"/>
    <!-- 左侧选手 -->
    <circle cx="64" cy="58" r="11" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
    <rect x="54" y="70" width="20" height="32" rx="6" fill="#f43f5e"/>
    <line x1="74" y1="80" x2="96" y2="88" stroke="#fed7aa" stroke-width="4" stroke-linecap="round"/>
    <circle cx="101" cy="86" r="7" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.6"/>
    <!-- 右侧选手 -->
    <circle cx="176" cy="58" r="11" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
    <rect x="166" y="70" width="20" height="32" rx="6" fill="#10b981"/>
    <line x1="166" y1="80" x2="144" y2="86" stroke="#fed7aa" stroke-width="4" stroke-linecap="round"/>
    <circle cx="139" cy="84" r="7" fill="#1e293b"/>
    <circle cx="122" cy="76" r="4.5" fill="#ffffff" stroke="#f59e0b" stroke-width="1.6"/>
  `, "#f0f9ff", "#e0f2fe", "0 0 240 180");

  I["g9-yy-q23-d"] = wrap(`
    <!-- 四面墙壁封闭壁球场 -->
    <polygon points="18,18 60,44 60,126 18,162" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
    <polygon points="222,18 180,44 180,126 222,162" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
    <rect x="60" y="44" width="120" height="82" fill="#ffffff" stroke="#334155" stroke-width="2"/>
    <polygon points="60,126 180,126 222,162 18,162" fill="#fef3c7" stroke="#92400e" stroke-width="1.8"/>
    <!-- 前墙标志性红线 -->
    <line x1="60" y1="62" x2="180" y2="62" stroke="#ef4444" stroke-width="2.2"/>
    <line x1="60" y1="112" x2="180" y2="112" stroke="#ef4444" stroke-width="2.2"/>
    <!-- 球弹射轨迹 -->
    <path d="M98,118 L128,84 L152,114" fill="none" stroke="#f97316" stroke-width="2.2" stroke-dasharray="4,3"/>
    <circle cx="128" cy="84" r="4.5" fill="#0f172a"/>
    <!-- 两名壁球选手 -->
    <g transform="translate(76,94)">
      <circle cx="10" cy="8" r="8" fill="#fed7aa" stroke="#334155" stroke-width="1.6"/>
      <rect x="3" y="17" width="14" height="22" rx="4" fill="#3b82f6"/>
      <line x1="6" y1="39" x2="2" y2="54" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="14" y1="39" x2="19" y2="54" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="17" y1="22" x2="30" y2="14" stroke="#1e293b" stroke-width="2.5"/>
      <ellipse cx="34" cy="11" rx="6" ry="8" fill="none" stroke="#ef4444" stroke-width="2"/>
    </g>
    <g transform="translate(138,100)">
      <circle cx="10" cy="8" r="8" fill="#fed7aa" stroke="#334155" stroke-width="1.6"/>
      <rect x="3" y="17" width="14" height="22" rx="4" fill="#10b981"/>
      <line x1="6" y1="39" x2="2" y2="54" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="14" y1="39" x2="19" y2="54" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="3" y1="22" x2="-10" y2="14" stroke="#1e293b" stroke-width="2.5"/>
      <ellipse cx="-14" cy="11" rx="6" ry="8" fill="none" stroke="#2563eb" stroke-width="2"/>
    </g>
  `, "#fff1f2", "#ffe4e6", "0 0 240 180");

  // Q26: 4款机器人选项 (A=天工Ultra 1.8m强壮高大人形机器人)
  I["g9-yy-q26-a"] = wrap(`
    <rect x="0" y="148" width="240" height="32" fill="#e2e8f0"/>
    <line x1="18" y1="158" x2="222" y2="158" stroke="#ef4444" stroke-width="2" stroke-dasharray="10,6"/>
    <!-- 1.8m 高大健壮人形机器人（奔跑跨步姿态） -->
    <g transform="translate(88,16)">
      <rect x="20" y="6" width="24" height="22" rx="9" fill="#e2e8f0" stroke="#1e293b" stroke-width="2.2"/>
      <rect x="24" y="13" width="16" height="6" rx="3" fill="#38bdf8"/>
      <path d="M12,32 L52,32 L46,74 L18,74 Z" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2.2"/>
      <rect x="24" y="42" width="16" height="10" rx="3" fill="#bae6fd"/>
      <!-- 健壮双臂摆动 -->
      <line x1="12" y1="38" x2="-4" y2="62" stroke="#475569" stroke-width="7" stroke-linecap="round"/>
      <line x1="52" y1="38" x2="66" y2="56" stroke="#475569" stroke-width="7" stroke-linecap="round"/>
      <!-- 长腿跨步奔跑 -->
      <line x1="24" y1="74" x2="10" y2="132" stroke="#1e293b" stroke-width="8" stroke-linecap="round"/>
      <line x1="40" y1="74" x2="56" y2="128" stroke="#1e293b" stroke-width="8" stroke-linecap="round"/>
      <rect x="2" y="128" width="16" height="8" rx="3" fill="#f97316"/>
      <rect x="48" y="124" width="16" height="8" rx="3" fill="#f97316"/>
    </g>
    <text x="196" y="34" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="800" fill="#0369a1">1.8 m</text>
    <line x1="176" y1="22" x2="176" y2="148" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,3"/>
  `, "#eff6ff", "#dbeafe", "0 0 240 180");

  I["g9-yy-q26-b"] = wrap(`
    <rect x="0" y="148" width="240" height="32" fill="#e2e8f0"/>
    <!-- 矮小型白色双足机器人 -->
    <g transform="translate(94,76)">
      <ellipse cx="26" cy="14" rx="14" ry="12" fill="#ffffff" stroke="#334155" stroke-width="2"/>
      <rect x="17" y="10" width="18" height="6" rx="3" fill="#0f172a"/>
      <rect x="12" y="28" width="28" height="28" rx="8" fill="#ffffff" stroke="#334155" stroke-width="2"/>
      <line x1="12" y1="34" x2="2" y2="48" stroke="#64748b" stroke-width="5" stroke-linecap="round"/>
      <line x1="40" y1="34" x2="50" y2="48" stroke="#64748b" stroke-width="5" stroke-linecap="round"/>
      <line x1="20" y1="56" x2="16" y2="74" stroke="#475569" stroke-width="6" stroke-linecap="round"/>
      <line x1="32" y1="56" x2="36" y2="74" stroke="#475569" stroke-width="6" stroke-linecap="round"/>
    </g>
  `, "#f8fafc", "#e2e8f0", "0 0 240 180");

  I["g9-yy-q26-c"] = wrap(`
    <rect x="0" y="148" width="240" height="32" fill="#f1f5f9"/>
    <!-- 圆头大眼迷你卡通玩具机器人 -->
    <g transform="translate(86,62)">
      <line x1="34" y1="0" x2="34" y2="12" stroke="#6366f1" stroke-width="2.5"/>
      <circle cx="34" cy="0" r="4" fill="#f43f5e"/>
      <rect x="10" y="12" width="48" height="36" rx="18" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
      <circle cx="24" cy="30" r="7" fill="#0f172a"/><circle cx="26" cy="28" r="2.2" fill="#ffffff"/>
      <circle cx="44" cy="30" r="7" fill="#0f172a"/><circle cx="46" cy="28" r="2.2" fill="#ffffff"/>
      <rect x="18" y="50" width="32" height="24" rx="10" fill="#a78bfa" stroke="#5b21b6" stroke-width="2"/>
      <circle cx="24" cy="80" r="7" fill="#475569"/><circle cx="44" cy="80" r="7" fill="#475569"/>
    </g>
  `, "#faf5ff", "#ede9fe", "0 0 240 180");

  I["g9-yy-q26-d"] = wrap(`
    <rect x="0" y="148" width="240" height="32" fill="#dcfce7"/>
    <!-- 四足机器狗 -->
    <g transform="translate(58,82)">
      <rect x="28" y="14" width="68" height="24" rx="10" fill="#facc15" stroke="#854d0e" stroke-width="2.2"/>
      <rect x="92" y="8" width="24" height="18" rx="6" fill="#1e293b"/>
      <circle cx="108" cy="16" r="3.5" fill="#38bdf8"/>
      <path d="M36,38 L24,68 M48,38 L44,68 M78,38 L74,68 M90,38 L102,68" stroke="#334155" stroke-width="6.5" stroke-linecap="round"/>
      <circle cx="36" cy="38" r="4" fill="#94a3b8"/><circle cx="90" cy="38" r="4" fill="#94a3b8"/>
    </g>
  `, "#f0fdf4", "#dcfce7", "0 0 240 180");

  // Q35: 地心游记三句台词气泡
  I["g9-yy-q35-bubbles"] = wrap(`
    <g font-family="Arial, Microsoft YaHei, sans-serif">
      <!-- Bubble i -->
      <rect x="16" y="20" width="160" height="122" rx="16" fill="#ffffff" stroke="#f97316" stroke-width="2.4"/>
      <polygon points="82,142 96,142 84,162" fill="#ffffff" stroke="#f97316" stroke-width="2.2"/>
      <circle cx="38" cy="40" r="13" fill="#ffedd5" stroke="#ea580c" stroke-width="1.8"/>
      <text x="38" y="45" text-anchor="middle" font-size="12" font-weight="800" fill="#c2410c">i</text>
      <text x="96" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">"Come on, everyone!</text>
      <text x="96" y="92" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">Time to go into</text>
      <text x="96" y="112" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">the big hole!"</text>
      <text x="96" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">Character (1) ?</text>

      <!-- Bubble ii -->
      <rect x="190" y="20" width="160" height="122" rx="16" fill="#ffffff" stroke="#3b82f6" stroke-width="2.4"/>
      <polygon points="262,142 276,142 268,162" fill="#ffffff" stroke="#3b82f6" stroke-width="2.2"/>
      <circle cx="212" cy="40" r="13" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
      <text x="212" y="45" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">ii</text>
      <text x="270" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">"Are you sure</text>
      <text x="270" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">it's safe?"</text>
      <text x="270" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">Character (2) ?</text>

      <!-- Bubble iii -->
      <rect x="364" y="20" width="160" height="122" rx="16" fill="#ffffff" stroke="#10b981" stroke-width="2.4"/>
      <polygon points="436,142 450,142 448,162" fill="#ffffff" stroke="#10b981" stroke-width="2.2"/>
      <circle cx="386" cy="40" r="13" fill="#d1fae5" stroke="#059669" stroke-width="1.8"/>
      <text x="386" y="45" text-anchor="middle" font-size="12" font-weight="800" fill="#047857">iii</text>
      <text x="444" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">"Be careful! Don't</text>
      <text x="444" y="92" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">stand too close</text>
      <text x="444" y="112" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">to the edge!"</text>
      <text x="444" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">Character (3) ?</text>
    </g>
  `, "#fffbeb", "#f0f9ff", "0 0 540 198");

  // Passage D: Solar Grazing 光伏牧羊
  I["g9-yy-solar-grazing"] = wrap(`
    <circle cx="424" cy="44" r="24" fill="#fde047" stroke="#f59e0b" stroke-width="2"/>
    <path d="M0,126 Q140,108 270,122 Q390,132 480,116 L480,210 L0,210 Z" fill="#86efac"/>
    <path d="M0,152 Q160,138 320,150 Q420,158 480,146 L480,210 L0,210 Z" fill="#4ade80"/>
    <!-- 光伏板阵列 -->
    <g stroke="#0f172a" stroke-width="1.6">
      <line x1="74" y1="126" x2="74" y2="152" stroke="#475569" stroke-width="4"/>
      <polygon points="32,96 120,86 134,126 46,136" fill="#0284c7"/>
      <line x1="62" y1="93" x2="76" y2="133" stroke="#bae6fd"/><line x1="92" y1="89" x2="106" y2="129" stroke="#bae6fd"/>
      <line x1="39" y1="116" x2="127" y2="106" stroke="#bae6fd"/>

      <line x1="226" y1="122" x2="226" y2="148" stroke="#475569" stroke-width="4"/>
      <polygon points="184,92 272,82 286,122 198,132" fill="#0284c7"/>
      <line x1="214" y1="89" x2="228" y2="129" stroke="#bae6fd"/><line x1="244" y1="85" x2="258" y2="125" stroke="#bae6fd"/>
      <line x1="191" y1="112" x2="279" y2="102" stroke="#bae6fd"/>

      <line x1="378" y1="126" x2="378" y2="152" stroke="#475569" stroke-width="4"/>
      <polygon points="336,96 424,86 438,126 350,136" fill="#0284c7"/>
      <line x1="366" y1="93" x2="380" y2="133" stroke="#bae6fd"/><line x1="396" y1="89" x2="410" y2="129" stroke="#bae6fd"/>
      <line x1="343" y1="116" x2="431" y2="106" stroke="#bae6fd"/>
    </g>
    <!-- 3只吃草白绵羊 -->
    <g transform="translate(116,144)">
      <ellipse cx="22" cy="18" rx="18" ry="12" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>
      <circle cx="40" cy="18" r="7" fill="#334155"/>
      <line x1="12" y1="28" x2="12" y2="40" stroke="#334155" stroke-width="2.6"/>
      <line x1="30" y1="28" x2="30" y2="40" stroke="#334155" stroke-width="2.6"/>
    </g>
    <g transform="translate(264,148)">
      <ellipse cx="22" cy="18" rx="18" ry="12" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>
      <circle cx="4" cy="20" r="7" fill="#334155"/>
      <line x1="14" y1="28" x2="14" y2="40" stroke="#334155" stroke-width="2.6"/>
      <line x1="30" y1="28" x2="30" y2="40" stroke="#334155" stroke-width="2.6"/>
    </g>
    <g transform="translate(366,154) scale(0.85)">
      <ellipse cx="22" cy="18" rx="18" ry="12" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>
      <circle cx="40" cy="18" r="7" fill="#334155"/>
      <line x1="12" y1="28" x2="12" y2="40" stroke="#334155" stroke-width="2.6"/>
      <line x1="30" y1="28" x2="30" y2="40" stroke="#334155" stroke-width="2.6"/>
    </g>
    ${badge(16, 14, "Solar Grazing · 光伏牧羊", "#0369a1", "#ffffff")}
  `, "#e0f2fe", "#f0fdf4", "0 0 480 210");

  // 育英 U8 Q76-Q80
  I["g9-yy-q76"] = wrap(`
    <ellipse cx="180" cy="196" rx="138" ry="20" fill="#bae6fd" stroke="#38bdf8" stroke-width="1.5"/>
    <path d="M88,194 Q150,180 220,198" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-dasharray="6,4"/>
    <!-- 花样滑冰女选手 Ella -->
    <g transform="translate(140,34)">
      <circle cx="42" cy="22" r="14" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
      <path d="M29,18 Q42,4 56,18" fill="#7c2d12"/><circle cx="56" cy="16" r="5" fill="#7c2d12"/>
      <path d="M30,40 L54,40 L68,94 L16,94 Z" fill="#f472b6" stroke="#be185d" stroke-width="2"/>
      <line x1="32" y1="46" x2="0" y2="28" stroke="#fed7aa" stroke-width="5" stroke-linecap="round"/>
      <line x1="52" y1="46" x2="86" y2="24" stroke="#fed7aa" stroke-width="5" stroke-linecap="round"/>
      <line x1="38" y1="94" x2="32" y2="148" stroke="#fed7aa" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="48" y1="94" x2="88" y2="112" stroke="#fed7aa" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M22,150 L44,150" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
      <path d="M84,104 L96,120" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
    </g>
    ${badge(276, 190, "Ella", "#be185d", "#ffffff")}
  `, "#f0f9ff", "#e0f2fe");

  I["g9-yy-q77"] = wrap(`
    <!-- 单杠 -->
    <rect x="64" y="34" width="10" height="176" rx="4" fill="#64748b"/>
    <rect x="286" y="34" width="10" height="176" rx="4" fill="#64748b"/>
    <rect x="58" y="42" width="244" height="10" rx="5" fill="#1e293b"/>
    <!-- 引体向上男生 -->
    <g transform="translate(142,36)">
      <circle cx="38" cy="36" r="14" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
      <path d="M25,31 Q38,18 51,31" fill="#1e293b"/>
      <path d="M12,12 L24,54 M64,12 L52,54" stroke="#fed7aa" stroke-width="6.5" stroke-linecap="round"/>
      <circle cx="12" cy="10" r="5" fill="#fed7aa" stroke="#334155" stroke-width="1.5"/>
      <circle cx="64" cy="10" r="5" fill="#fed7aa" stroke="#334155" stroke-width="1.5"/>
      <rect x="20" y="54" width="36" height="46" rx="8" fill="#3b82f6" stroke="#1d4ed8" stroke-width="2"/>
      <rect x="22" y="100" width="32" height="20" rx="4" fill="#1e293b"/>
      <line x1="30" y1="120" x2="26" y2="162" stroke="#fed7aa" stroke-width="7" stroke-linecap="round"/>
      <line x1="46" y1="120" x2="50" y2="162" stroke="#fed7aa" stroke-width="7" stroke-linecap="round"/>
    </g>
    <!-- 向上箭头 -->
    <path d="M114,106 L114,72 M107,80 L114,70 L121,80" fill="none" stroke="#10b981" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M246,106 L246,72 M239,80 L246,70 L253,80" fill="none" stroke="#10b981" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    ${badge(12, 12, "Pull-up · 引体向上", "#1d4ed8", "#ffffff")}
  `, "#f0fdf4", "#dcfce7");

  I["g9-yy-q78"] = wrap(`
    <!-- Sports Day 顶部横幅 -->
    <rect x="84" y="12" width="192" height="30" rx="15" fill="#f97316"/>
    <text x="180" y="32" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#ffffff">Sports Day</text>
    <!-- 垫子与坐位体前屈测试仪 -->
    <rect x="44" y="176" width="272" height="16" rx="8" fill="#60a5fa" stroke="#2563eb" stroke-width="1.8"/>
    <rect x="234" y="126" width="54" height="50" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
    <rect x="206" y="122" width="84" height="10" rx="3" fill="#0284c7"/>
    <line x1="214" y1="127" x2="282" y2="127" stroke="#ffffff" stroke-width="1.6" stroke-dasharray="3,3"/>
    <!-- 坐姿前伸学生 -->
    <g transform="translate(86,96)">
      <circle cx="48" cy="20" r="14" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
      <path d="M36,15 Q48,4 61,16" fill="#1e293b"/>
      <path d="M12,68 L52,38 L78,44 L44,78 Z" fill="#10b981" stroke="#047857" stroke-width="2"/>
      <line x1="40" y1="74" x2="144" y2="74" stroke="#1e293b" stroke-width="10" stroke-linecap="round"/>
      <line x1="68" y1="40" x2="152" y2="30" stroke="#fed7aa" stroke-width="6.5" stroke-linecap="round"/>
    </g>
    ${badge(216, 198, "Sit-and-reach", "#0369a1", "#ffffff")}
  `, "#fff7ed", "#ffedd5");

  I["g9-yy-q79"] = wrap(`
    <rect x="42" y="18" width="276" height="194" rx="18" fill="#ffffff" stroke="#bae6fd" stroke-width="2.2"/>
    <!-- 彩带冬字滑雪徽标 -->
    <path d="M150,44 C172,34 202,42 198,58 C194,72 154,70 156,84 C158,98 206,92 204,110 C202,124 166,126 146,118" fill="none" stroke="#0284c7" stroke-width="10" stroke-linecap="round"/>
    <path d="M162,56 C182,52 196,64 184,78 C170,92 148,96 168,112" fill="none" stroke="#ef4444" stroke-width="6" stroke-linecap="round"/>
    <path d="M174,70 C192,76 202,94 186,104" fill="none" stroke="#facc15" stroke-width="5" stroke-linecap="round"/>
    <!-- 奥运五环 -->
    <g transform="translate(132,126) scale(0.76)" fill="none" stroke-width="4.2">
      <circle cx="22" cy="18" r="14" stroke="#0284c7"/><circle cx="56" cy="18" r="14" stroke="#0f172a"/>
      <circle cx="90" cy="18" r="14" stroke="#ef4444"/><circle cx="39" cy="32" r="14" stroke="#eab308"/>
      <circle cx="73" cy="32" r="14" stroke="#22c55e"/>
    </g>
    <text x="180" y="188" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="800" fill="#0f172a">2022 Winter Olympics</text>
    <!-- 装饰雪花 -->
    <text x="68" y="64" font-size="22" fill="#7dd3fc">❄</text>
    <text x="274" y="72" font-size="20" fill="#7dd3fc">❄</text>
  `, "#f0f9ff", "#e0f2fe");

  I["g9-yy-q80"] = wrap(`
    <!-- 拳击台围绳 -->
    <line x1="16" y1="74" x2="344" y2="74" stroke="#ef4444" stroke-width="3"/>
    <line x1="16" y1="112" x2="344" y2="112" stroke="#3b82f6" stroke-width="3"/>
    <line x1="16" y1="150" x2="344" y2="150" stroke="#ef4444" stroke-width="3"/>
    <rect x="0" y="176" width="360" height="54" fill="#dbeafe"/>
    <!-- 拳击男孩 Li Lei -->
    <g transform="translate(132,34)">
      <circle cx="48" cy="24" r="16" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
      <path d="M33,20 Q48,4 63,20" fill="#1e293b"/>
      <path d="M26,44 L70,44 L66,98 L30,98 Z" fill="#2563eb" stroke="#1e3a8a" stroke-width="2"/>
      <rect x="30" y="98" width="36" height="24" rx="4" fill="#ef4444"/>
      <line x1="38" y1="122" x2="28" y2="162" stroke="#fed7aa" stroke-width="8" stroke-linecap="round"/>
      <line x1="58" y1="122" x2="68" y2="162" stroke="#fed7aa" stroke-width="8" stroke-linecap="round"/>
      <!-- 红色拳击手套 -->
      <line x1="26" y1="52" x2="8" y2="62" stroke="#fed7aa" stroke-width="7" stroke-linecap="round"/>
      <line x1="70" y1="52" x2="92" y2="48" stroke="#fed7aa" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="4" cy="58" rx="14" ry="12" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>
      <ellipse cx="98" cy="46" rx="14" ry="12" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>
    </g>
    ${badge(266, 190, "Li Lei", "#1e293b", "#ffffff")}
  `, "#fff1f2", "#ffe4e6");

  // ==================== 2. 高新九上期中（9 幅） ====================
  I["g9-gx-q33-a"] = wrap(`
    <line x1="34" y1="52" x2="110" y2="124" stroke="#475569" stroke-width="2"/>
    <line x1="84" y1="52" x2="110" y2="124" stroke="#475569" stroke-width="2"/>
    <line x1="136" y1="52" x2="110" y2="124" stroke="#475569" stroke-width="2"/>
    <line x1="186" y1="52" x2="110" y2="124" stroke="#475569" stroke-width="2"/>
    ${nodeCircle(34, 42, "①", "#eff6ff", "#2563eb")}
    ${nodeCircle(84, 42, "②", "#eff6ff", "#2563eb")}
    ${nodeCircle(136, 42, "③", "#eff6ff", "#2563eb")}
    ${nodeCircle(186, 42, "④", "#eff6ff", "#2563eb")}
    ${nodeCircle(110, 128, "⑤", "#fef3c7", "#d97706")}
  `, "#f8fafc", "#f1f5f9", "0 0 220 170");

  I["g9-gx-q33-b"] = wrap(`
    <line x1="110" y1="44" x2="34" y2="122" stroke="#475569" stroke-width="2"/>
    <line x1="110" y1="44" x2="84" y2="122" stroke="#475569" stroke-width="2"/>
    <line x1="110" y1="44" x2="136" y2="122" stroke="#475569" stroke-width="2"/>
    <line x1="110" y1="44" x2="186" y2="122" stroke="#475569" stroke-width="2"/>
    ${nodeCircle(110, 40, "①", "#fef3c7", "#d97706")}
    ${nodeCircle(34, 128, "②", "#eff6ff", "#2563eb")}
    ${nodeCircle(84, 128, "③", "#eff6ff", "#2563eb")}
    ${nodeCircle(136, 128, "④", "#eff6ff", "#2563eb")}
    ${nodeCircle(186, 128, "⑤", "#eff6ff", "#2563eb")}
  `, "#f8fafc", "#f1f5f9", "0 0 220 170");

  I["g9-gx-q33-c"] = wrap(`
    <line x1="66" y1="42" x2="66" y2="86" stroke="#475569" stroke-width="2"/>
    <line x1="154" y1="42" x2="154" y2="86" stroke="#475569" stroke-width="2"/>
    <line x1="66" y1="86" x2="110" y2="134" stroke="#475569" stroke-width="2"/>
    <line x1="154" y1="86" x2="110" y2="134" stroke="#475569" stroke-width="2"/>
    ${nodeCircle(66, 36, "①", "#eff6ff", "#2563eb")}
    ${nodeCircle(66, 86, "②", "#eff6ff", "#2563eb")}
    ${nodeCircle(154, 36, "③", "#ecfdf5", "#10b981")}
    ${nodeCircle(154, 86, "④", "#ecfdf5", "#10b981")}
    ${nodeCircle(110, 136, "⑤", "#fef3c7", "#d97706")}
  `, "#f8fafc", "#f1f5f9", "0 0 220 170");

  I["g9-gx-q33-d"] = wrap(`
    <line x1="110" y1="36" x2="46" y2="86" stroke="#475569" stroke-width="2"/>
    <line x1="110" y1="36" x2="110" y2="86" stroke="#475569" stroke-width="2"/>
    <line x1="110" y1="36" x2="174" y2="86" stroke="#475569" stroke-width="2"/>
    <line x1="46" y1="86" x2="110" y2="136" stroke="#475569" stroke-width="2"/>
    <line x1="110" y1="86" x2="110" y2="136" stroke="#475569" stroke-width="2"/>
    <line x1="174" y1="86" x2="110" y2="136" stroke="#475569" stroke-width="2"/>
    ${nodeCircle(110, 32, "①", "#fef3c7", "#d97706")}
    ${nodeCircle(46, 86, "②", "#eff6ff", "#2563eb")}
    ${nodeCircle(110, 86, "③", "#eff6ff", "#2563eb")}
    ${nodeCircle(174, 86, "④", "#eff6ff", "#2563eb")}
    ${nodeCircle(110, 138, "⑤", "#ecfdf5", "#059669")}
  `, "#f8fafc", "#f1f5f9", "0 0 220 170");

  I["g9-gx-q76"] = wrap(`
    <!-- 螺旋活页笔记本（笔记本） -->
    <rect x="96" y="26" width="154" height="178" rx="12" fill="#38bdf8" stroke="#0369a1" stroke-width="2.4"/>
    <rect x="116" y="42" width="118" height="146" rx="8" fill="#ffffff"/>
    <rect x="132" y="66" width="86" height="44" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.8"/>
    <text x="175" y="95" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="18" font-weight="800" fill="#92400e">笔记本</text>
    <line x1="134" y1="132" x2="216" y2="132" stroke="#cbd5e1" stroke-width="2"/>
    <line x1="134" y1="150" x2="216" y2="150" stroke="#cbd5e1" stroke-width="2"/>
    <line x1="134" y1="168" x2="196" y2="168" stroke="#cbd5e1" stroke-width="2"/>
    <!-- 螺旋线圈 -->
    <g fill="none" stroke="#1e293b" stroke-width="3">
      <path d="M84,48 C96,42 106,42 108,52"/><path d="M84,74 C96,68 106,68 108,78"/>
      <path d="M84,100 C96,94 106,94 108,104"/><path d="M84,126 C96,120 106,120 108,130"/>
      <path d="M84,152 C96,146 106,146 108,156"/><path d="M84,178 C96,172 106,172 108,182"/>
    </g>
    <!-- 铅笔 -->
    <g transform="translate(274,64) rotate(12)">
      <rect x="0" y="0" width="12" height="106" rx="2" fill="#fbbf24" stroke="#b45309" stroke-width="1.6"/>
      <polygon points="0,106 12,106 6,122" fill="#fed7aa" stroke="#b45309" stroke-width="1.4"/>
      <polygon points="4,116 8,116 6,122" fill="#1e293b"/>
    </g>
  `, "#f0f9ff", "#e0f2fe");

  I["g9-gx-q77"] = wrap(`
    <!-- 环装单词卡片 Aa + Apple -->
    <g transform="rotate(-12 180 120)">
      <rect x="130" y="42" width="124" height="156" rx="12" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
      <text x="192" y="80" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="800" fill="#854d0e">Bb</text>
    </g>
    <g transform="rotate(6 180 120)">
      <rect x="106" y="34" width="132" height="162" rx="12" fill="#ffffff" stroke="#2563eb" stroke-width="2.4"/>
      <circle cx="126" cy="54" r="6" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
      <text x="176" y="76" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" font-weight="800" fill="#1d4ed8">Aa</text>
      <circle cx="172" cy="124" r="24" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
      <path d="M172,100 Q176,88 184,92" fill="none" stroke="#78350f" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="184" cy="98" rx="9" ry="5" transform="rotate(-25 184 98)" fill="#22c55e"/>
      <text x="172" y="176" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="#1e293b">apple</text>
    </g>
    <circle cx="118" cy="48" r="14" fill="none" stroke="#64748b" stroke-width="3.5"/>
  `, "#fffbeb", "#fef3c7");

  I["g9-gx-q78"] = wrap(`
    <!-- 台灯与窗户 -->
    <rect x="26" y="24" width="76" height="68" rx="6" fill="#1e3a8a" stroke="#475569" stroke-width="2.5"/>
    <circle cx="76" cy="46" r="10" fill="#fde047"/>
    <circle cx="80" cy="44" r="8" fill="#1e3a8a"/>
    <rect x="276" y="128" width="52" height="82" rx="6" fill="#d97706"/>
    <path d="M286,98 L318,98 L328,128 L276,128 Z" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
    <!-- 扶手椅与读《人民日报》的 Frank -->
    <rect x="114" y="96" width="116" height="98" rx="16" fill="#fb923c" stroke="#c2410c" stroke-width="2"/>
    <circle cx="172" cy="70" r="18" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
    <path d="M154,66 Q172,46 190,66" fill="#1e293b"/>
    <!-- 报纸 人民日报 -->
    <rect x="120" y="98" width="104" height="72" rx="4" fill="#ffffff" stroke="#334155" stroke-width="2"/>
    <rect x="128" y="106" width="88" height="18" rx="2" fill="#fee2e2"/>
    <text x="172" y="120" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#dc2626">人民日报</text>
    <line x1="130" y1="134" x2="168" y2="134" stroke="#94a3b8" stroke-width="2"/>
    <line x1="130" y1="144" x2="168" y2="144" stroke="#94a3b8" stroke-width="2"/>
    <line x1="130" y1="154" x2="168" y2="154" stroke="#94a3b8" stroke-width="2"/>
    <rect x="176" y="132" width="38" height="28" rx="2" fill="#e0f2fe" stroke="#94a3b8"/>
    ${badge(14, 192, "Frank", "#1e293b", "#ffffff")}
  `, "#eff6ff", "#dbeafe");

  I["g9-gx-q79"] = wrap(`
    <!-- 起飞客机与机场航站楼 -->
    <rect x="0" y="166" width="360" height="64" fill="#cbd5e1"/>
    <line x1="16" y1="198" x2="344" y2="198" stroke="#ffffff" stroke-width="3" stroke-dasharray="16,12"/>
    <!-- 塔台 -->
    <rect x="278" y="88" width="16" height="80" fill="#94a3b8" stroke="#334155" stroke-width="1.8"/>
    <polygon points="264,70 308,70 300,90 272,90" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>
    <!-- 航站楼 -->
    <path d="M24,116 Q132,88 240,116 L240,170 L24,170 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2"/>
    <rect x="44" y="132" width="176" height="36" fill="#bae6fd" stroke="#0369a1" stroke-width="1.5"/>
    <rect x="96" y="100" width="72" height="26" rx="6" fill="#1e3a8a"/>
    <text x="132" y="118" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="14" font-weight="800" fill="#ffffff">机 场</text>
    <!-- 起飞客机 -->
    <g transform="translate(154,32) rotate(-14)">
      <path d="M0,18 L74,14 C88,14 96,20 82,24 L0,24 Z" fill="#ffffff" stroke="#1e293b" stroke-width="2"/>
      <polygon points="32,16 56,-2 48,16" fill="#38bdf8" stroke="#0369a1" stroke-width="1.5"/>
      <polygon points="34,24 58,40 48,24" fill="#38bdf8" stroke="#0369a1" stroke-width="1.5"/>
      <polygon points="4,18 14,4 18,18" fill="#ef4444"/>
    </g>
  `, "#e0f2fe", "#f0f9ff");

  I["g9-gx-q80"] = wrap(`
    <!-- 精致护眼全彩眼镜 -->
    <g transform="translate(40,68)">
      <!-- 镜腿 -->
      <path d="M24,44 L66,8 L90,8" fill="none" stroke="#1e3a8a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M256,44 L214,8 L190,8" fill="none" stroke="#1e3a8a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- 左右镜片 -->
      <rect x="18" y="34" width="102" height="72" rx="28" fill="#e0f2fe" fill-opacity="0.82" stroke="#1d4ed8" stroke-width="6"/>
      <rect x="160" y="34" width="102" height="72" rx="28" fill="#e0f2fe" fill-opacity="0.82" stroke="#1d4ed8" stroke-width="6"/>
      <!-- 鼻梁 -->
      <path d="M120,62 Q140,46 160,62" fill="none" stroke="#1d4ed8" stroke-width="6" stroke-linecap="round"/>
      <!-- 高光反光条 -->
      <line x1="38" y1="50" x2="60" y2="86" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.85"/>
      <line x1="56" y1="50" x2="70" y2="74" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
      <line x1="180" y1="50" x2="202" y2="86" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.85"/>
      <line x1="198" y1="50" x2="212" y2="74" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
    </g>
  `, "#f8fafc", "#e0f2fe");

  // ==================== 3. 历城九上期中（5 幅） ====================
  I["g9-lc-q23-a"] = wrap(`
    <!-- 沙发 -->
    <rect x="24" y="76" width="192" height="74" rx="18" fill="#fb7185" stroke="#be123c" stroke-width="2.2"/>
    <rect x="14" y="100" width="26" height="52" rx="10" fill="#f43f5e" stroke="#be123c" stroke-width="2"/>
    <rect x="200" y="100" width="26" height="52" rx="10" fill="#f43f5e" stroke="#be123c" stroke-width="2"/>
    <!-- 瘫在沙发上的卡通土豆 + 遥控器 -->
    <ellipse cx="118" cy="108" rx="48" ry="30" transform="rotate(-8 118 108)" fill="#d97706" stroke="#78350f" stroke-width="2.4"/>
    <circle cx="102" cy="102" r="4" fill="#1e293b"/><circle cx="122" cy="100" r="4" fill="#1e293b"/>
    <path d="M104,114 Q114,122 124,112" fill="none" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round"/>
    <!-- 电视遥控器 -->
    <rect x="156" y="96" width="28" height="12" rx="4" transform="rotate(-18 170 102)" fill="#1e293b"/>
    <circle cx="164" cy="102" r="2" fill="#ef4444"/><circle cx="174" cy="100" r="2" fill="#38bdf8"/>
    <path d="M188,88 Q196,82 198,92" fill="none" stroke="#38bdf8" stroke-width="2"/>
    <path d="M194,82 Q204,74 206,88" fill="none" stroke="#38bdf8" stroke-width="2"/>
  `, "#fff1f2", "#ffe4e6", "0 0 240 180");

  I["g9-lc-q23-b"] = wrap(`
    <!-- 床上睡觉 ZZZ -->
    <rect x="24" y="106" width="192" height="44" rx="8" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>
    <rect x="24" y="84" width="16" height="72" rx="4" fill="#b45309"/>
    <rect x="44" y="94" width="38" height="18" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.6"/>
    <circle cx="68" cy="96" r="14" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
    <path d="M62,96 L68,96 M72,96 L78,96" stroke="#334155" stroke-width="2"/>
    <path d="M84,96 Q146,84 208,106 L208,144 L84,144 Z" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2"/>
    <text x="140" y="64" font-family="Arial, sans-serif" font-size="20" font-weight="800" fill="#4f46e5">Z</text>
    <text x="162" y="48" font-family="Arial, sans-serif" font-size="16" font-weight="800" fill="#6366f1">z</text>
    <text x="178" y="36" font-family="Arial, sans-serif" font-size="12" font-weight="800" fill="#818cf8">z</text>
  `, "#eef2ff", "#e0e7ff", "0 0 240 180");

  I["g9-lc-q23-c"] = wrap(`
    <!-- 伏案托腮发呆 -->
    <rect x="24" y="118" width="192" height="16" rx="4" fill="#d97706" stroke="#78350f" stroke-width="2"/>
    <circle cx="114" cy="76" r="18" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
    <path d="M96,72 Q114,50 132,72" fill="#1e293b"/>
    <path d="M94,96 L134,96 L142,118 L86,118 Z" fill="#34d399" stroke="#059669" stroke-width="2"/>
    <line x1="100" y1="118" x2="108" y2="92" stroke="#fed7aa" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="164" cy="48" rx="28" ry="18" fill="#ffffff" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4,2"/>
    <circle cx="140" cy="64" r="4" fill="#ffffff" stroke="#94a3b8"/>
    <text x="164" y="53" text-anchor="middle" font-size="13" fill="#64748b">. . .</text>
  `, "#f0fdf4", "#dcfce7", "0 0 240 180");

  I["g9-lc-q23-d"] = wrap(`
    <!-- 深夜台灯下伏案学习 -->
    <rect x="20" y="122" width="200" height="14" rx="4" fill="#b45309"/>
    <polygon points="168,66 196,66 212,122 152,122" fill="#fef08a" opacity="0.45"/>
    <path d="M168,66 L196,66 L190,48 L174,48 Z" fill="#f59e0b" stroke="#92400e" stroke-width="1.8"/>
    <line x1="184" y1="66" x2="196" y2="122" stroke="#475569" stroke-width="3.5"/>
    <circle cx="88" cy="78" r="16" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
    <path d="M72,74 Q88,56 104,74" fill="#1e293b"/>
    <path d="M68,96 L110,96 L116,122 L62,122 Z" fill="#6366f1"/>
    <rect x="116" y="108" width="44" height="14" rx="2" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>
  `, "#1e293b", "#334155", "0 0 240 180");

  I["g9-lc-wangfa"] = wrap(`
    <!-- 云南青山与网球场背景 -->
    <path d="M0,148 Q120,96 240,136 Q360,92 480,142 L480,220 L0,220 Z" fill="#86efac"/>
    <rect x="0" y="164" width="480" height="56" fill="#4ade80"/>
    <!-- 背篓里的两支网球拍 -->
    <g transform="translate(178,24)">
      <g transform="rotate(-18 28 54)">
        <ellipse cx="26" cy="28" rx="16" ry="22" fill="#e0f2fe" stroke="#1d4ed8" stroke-width="3"/>
        <path d="M16,18 L36,38 M16,38 L36,18" stroke="#60a5fa" stroke-width="1.2"/>
        <line x1="26" y1="50" x2="26" y2="86" stroke="#1e293b" stroke-width="4.5"/>
      </g>
      <g transform="rotate(16 86 54)">
        <ellipse cx="86" cy="28" rx="16" ry="22" fill="#fef3c7" stroke="#ea580c" stroke-width="3"/>
        <path d="M76,18 L96,38 M76,38 L96,18" stroke="#fb923c" stroke-width="1.2"/>
        <line x1="86" y1="50" x2="86" y2="86" stroke="#1e293b" stroke-width="4.5"/>
      </g>
      <!-- 传统竹背篓 -->
      <polygon points="22,68 92,68 82,146 32,146" fill="#d97706" stroke="#78350f" stroke-width="2.4"/>
      <path d="M26,86 L88,86 M28,106 L86,106 M30,126 L84,126 M44,68 L48,146 M68,68 L64,146" stroke="#92400e" stroke-width="1.8"/>
      <!-- 阳光少年王发 -->
      <circle cx="57" cy="48" r="20" fill="#d4a373" stroke="#334155" stroke-width="2"/>
      <path d="M37,44 Q57,22 77,44" fill="#0f172a"/>
      <circle cx="50" cy="48" r="2.5" fill="#0f172a"/><circle cx="64" cy="48" r="2.5" fill="#0f172a"/>
      <path d="M49,57 Q57,64 65,57" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M36,72 L78,72 L84,132 L30,132 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
      <!-- 背带 -->
      <line x1="38" y1="72" x2="40" y2="126" stroke="#fef3c7" stroke-width="5"/>
      <line x1="76" y1="72" x2="74" y2="126" stroke="#fef3c7" stroke-width="5"/>
      <circle cx="116" cy="146" r="10" fill="#bef264" stroke="#4d7c0f" stroke-width="2"/>
    </g>
    ${badge(16, 14, "Wang Fa · 竹背篓网球少年", "#15803d", "#ffffff")}
  `, "#e0f2fe", "#dcfce7", "0 0 480 220");

  // ==================== 4. 历下九上期中（11 幅） ====================
  I["g9-lx-aiforum"] = wrap(`
    <rect x="14" y="12" width="492" height="34" rx="10" fill="#312e81"/>
    <text x="260" y="34" text-anchor="middle" font-family="Arial, Microsoft YaHei, sans-serif" font-size="14" font-weight="800" fill="#ffffff">FORUM: HOW TO USE AI · NUMBERS OF AI USERS</text>
    <rect x="14" y="54" width="492" height="162" rx="12" fill="#ffffff" stroke="#c7d2fe" stroke-width="1.8"/>
    <g font-family="Arial, sans-serif" font-size="12" font-weight="700" fill="#1e293b">
      <text x="148" y="82" text-anchor="end">For information</text>
      <rect x="158" y="68" width="285" height="20" rx="6" fill="#3b82f6"/>
      <text x="452" y="83" fill="#1d4ed8">190</text>

      <text x="148" y="112" text-anchor="end">For creating music</text>
      <rect x="158" y="98" width="277" height="20" rx="6" fill="#8b5cf6"/>
      <text x="444" y="113" fill="#6d28d9">185</text>

      <text x="148" y="142" text-anchor="end">For drawing</text>
      <rect x="158" y="128" width="240" height="20" rx="6" fill="#10b981"/>
      <text x="408" y="143" fill="#047857">160</text>

      <text x="148" y="172" text-anchor="end">For chatting</text>
      <rect x="158" y="158" width="217" height="20" rx="6" fill="#f59e0b"/>
      <text x="385" y="173" fill="#b45309">145</text>

      <text x="148" y="202" text-anchor="end">Others</text>
      <rect x="158" y="188" width="90" height="20" rx="6" fill="#f43f5e"/>
      <text x="258" y="203" fill="#be123c">60</text>
    </g>
  `, "#eef2ff", "#e0e7ff", "0 0 520 228");

  // 历下 Q34 结构图 4项 (B为正解: ①分出(②③)与④汇入⑤)
  I["g9-lx-q34-a"] = I["g9-gx-q33-d"];
  I["g9-lx-q34-b"] = wrap(`
    <rect x="22" y="64" width="96" height="44" rx="12" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.8" stroke-dasharray="4,2"/>
    <line x1="110" y1="36" x2="70" y2="64" stroke="#475569" stroke-width="2"/>
    <line x1="110" y1="36" x2="170" y2="86" stroke="#475569" stroke-width="2"/>
    <line x1="70" y1="108" x2="110" y2="136" stroke="#475569" stroke-width="2"/>
    <line x1="170" y1="86" x2="110" y2="136" stroke="#475569" stroke-width="2"/>
    ${nodeCircle(110, 30, "①", "#fef3c7", "#d97706")}
    ${nodeCircle(48, 86, "②", "#ffffff", "#2563eb")}
    ${nodeCircle(92, 86, "③", "#ffffff", "#2563eb")}
    ${nodeCircle(170, 86, "④", "#ecfdf5", "#10b981")}
    ${nodeCircle(110, 140, "⑤", "#fef2f2", "#e11d48")}
  `, "#f8fafc", "#f1f5f9", "0 0 220 170");

  I["g9-lx-q34-c"] = wrap(`
    <line x1="66" y1="32" x2="110" y2="84" stroke="#475569" stroke-width="2"/>
    <line x1="154" y1="32" x2="110" y2="84" stroke="#475569" stroke-width="2"/>
    <line x1="110" y1="84" x2="66" y2="138" stroke="#475569" stroke-width="2"/>
    <line x1="110" y1="84" x2="154" y2="138" stroke="#475569" stroke-width="2"/>
    ${nodeCircle(66, 32, "①", "#eff6ff", "#2563eb")}
    ${nodeCircle(154, 32, "②", "#eff6ff", "#2563eb")}
    ${nodeCircle(110, 84, "③", "#fef3c7", "#d97706")}
    ${nodeCircle(66, 138, "④", "#ecfdf5", "#10b981")}
    ${nodeCircle(154, 138, "⑤", "#ecfdf5", "#10b981")}
  `, "#f8fafc", "#f1f5f9", "0 0 220 170");

  I["g9-lx-q34-d"] = wrap(`
    <line x1="110" y1="26" x2="110" y2="66" stroke="#475569" stroke-width="2"/>
    <line x1="110" y1="66" x2="66" y2="106" stroke="#475569" stroke-width="2"/>
    <line x1="110" y1="66" x2="154" y2="106" stroke="#475569" stroke-width="2"/>
    <line x1="66" y1="106" x2="110" y2="144" stroke="#475569" stroke-width="2"/>
    <line x1="154" y1="106" x2="110" y2="144" stroke="#475569" stroke-width="2"/>
    ${nodeCircle(110, 24, "①", "#fef3c7", "#d97706")}
    ${nodeCircle(110, 66, "②", "#eff6ff", "#2563eb")}
    ${nodeCircle(66, 106, "③", "#ecfdf5", "#10b981")}
    ${nodeCircle(154, 106, "④", "#ecfdf5", "#10b981")}
    ${nodeCircle(110, 146, "⑤", "#fef2f2", "#e11d48")}
  `, "#f8fafc", "#f1f5f9", "0 0 220 170");

  // 历下 Q76-80 + 4图作文
  I["g9-lx-q76"] = wrap(`
    <!-- 女孩 Lin Na + 字典 -->
    <g transform="translate(46,42)">
      <circle cx="52" cy="40" r="24" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
      <path d="M28,36 Q52,8 76,36 L78,64 Q68,54 68,42 L36,42 Q36,54 26,64 Z" fill="#1e293b"/>
      <circle cx="44" cy="40" r="2.6" fill="#1e293b"/><circle cx="60" cy="40" r="2.6" fill="#1e293b"/>
      <path d="M46,50 Q52,55 58,50" fill="none" stroke="#be123c" stroke-width="2" stroke-linecap="round"/>
      <path d="M24,70 L80,70 L88,136 L16,136 Z" fill="#f472b6" stroke="#be185d" stroke-width="2"/>
    </g>
    <!-- 厚厚的词典 -->
    <g transform="translate(178,50)">
      <rect x="12" y="14" width="114" height="128" rx="8" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="2.4"/>
      <rect x="24" y="14" width="98" height="118" rx="4" fill="#2563eb"/>
      <rect x="34" y="34" width="78" height="50" rx="6" fill="#fef3c7"/>
      <text x="73" y="57" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="16" font-weight="800" fill="#1e293b">字 典</text>
      <text x="73" y="75" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#1d4ed8">Dictionary</text>
      <rect x="18" y="132" width="104" height="10" rx="2" fill="#f8fafc" stroke="#94a3b8"/>
    </g>
    ${badge(52, 192, "Lin Na", "#be185d", "#ffffff")}
  `, "#fdf2f8", "#eff6ff");

  I["g9-lx-q77"] = wrap(`
    <rect x="24" y="18" width="312" height="194" rx="14" fill="#ffffff" stroke="#fde68a" stroke-width="2"/>
    <text x="180" y="42" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="14" font-weight="800" fill="#92400e">饥饿人数变化对比图</text>
    <!-- 坐标轴 -->
    <line x1="70" y1="54" x2="70" y2="178" stroke="#334155" stroke-width="2.4"/>
    <line x1="70" y1="178" x2="296" y2="178" stroke="#334155" stroke-width="2.4"/>
    <text x="56" y="70" text-anchor="end" font-family="Microsoft YaHei, sans-serif" font-size="11" fill="#475569">多</text>
    <text x="56" y="176" text-anchor="end" font-family="Microsoft YaHei, sans-serif" font-size="11" fill="#475569">少</text>
    <!-- 过去（高柱）vs 现在（矮柱） -->
    <rect x="108" y="68" width="52" height="110" rx="6" fill="#fb7185" stroke="#be123c" stroke-width="2"/>
    <text x="134" y="198" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#1e293b">过去</text>
    <rect x="216" y="144" width="52" height="34" rx="6" fill="#34d399" stroke="#059669" stroke-width="2"/>
    <text x="242" y="198" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#1e293b">现在</text>
    <!-- 下降箭头 -->
    <path d="M168,84 L216,130 M204,130 L218,132 L216,118" fill="none" stroke="#059669" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  `, "#fffbeb", "#fef3c7");

  I["g9-lx-q78"] = wrap(`
    <circle cx="308" cy="40" r="22" fill="#fde047" stroke="#f59e0b" stroke-width="2"/>
    <path d="M0,124 Q180,104 360,124 L360,230 L0,230 Z" fill="#86efac"/>
    <!-- 格子野餐垫 -->
    <polygon points="74,146 286,146 318,210 42,210" fill="#ffffff" stroke="#ef4444" stroke-width="2.2"/>
    <path d="M110,146 L94,210 M154,146 L148,210 M206,146 L212,210 M250,146 L266,210 M58,176 L302,176" stroke="#fca5a5" stroke-width="6" opacity="0.7"/>
    <!-- 野餐篮与美食 -->
    <rect x="148" y="148" width="56" height="36" rx="8" fill="#d97706" stroke="#78350f" stroke-width="2"/>
    <path d="M158,148 Q176,120 194,148" fill="none" stroke="#78350f" stroke-width="3.5"/>
    <circle cx="224" cy="176" r="10" fill="#ef4444"/><circle cx="242" cy="180" r="9" fill="#f97316"/>
    <!-- 一家三口野餐 -->
    <circle cx="102" cy="108" r="14" fill="#fed7aa" stroke="#334155" stroke-width="2"/><rect x="88" y="124" width="28" height="30" rx="8" fill="#3b82f6"/>
    <circle cx="180" cy="100" r="12" fill="#fed7aa" stroke="#334155" stroke-width="2"/><rect x="168" y="114" width="24" height="26" rx="8" fill="#fbbf24"/>
    <circle cx="258" cy="108" r="14" fill="#fed7aa" stroke="#334155" stroke-width="2"/><rect x="244" y="124" width="28" height="30" rx="8" fill="#f472b6"/>
  `, "#e0f2fe", "#dcfce7");

  I["g9-lx-q79"] = wrap(`
    <path d="M0,144 Q180,126 360,144 L360,230 L0,230 Z" fill="#fde68a"/>
    <path d="M0,164 Q180,150 360,164 L360,230 L0,230 Z" fill="#86efac"/>
    <!-- 远处已种好的小树 -->
    <g transform="translate(52,102)"><rect x="10" y="26" width="5" height="20" fill="#78350f"/><circle cx="12" cy="20" r="14" fill="#22c55e"/></g>
    <g transform="translate(284,104)"><rect x="10" y="26" width="5" height="20" fill="#78350f"/><circle cx="12" cy="20" r="14" fill="#16a34a"/></g>
    <!-- 中央正在栽种的树苗 -->
    <ellipse cx="180" cy="196" rx="34" ry="11" fill="#92400e"/>
    <rect x="176" y="114" width="8" height="80" fill="#78350f"/>
    <circle cx="180" cy="96" r="26" fill="#22c55e" stroke="#15803d" stroke-width="2"/>
    <circle cx="164" cy="110" r="16" fill="#4ade80"/><circle cx="196" cy="110" r="16" fill="#4ade80"/>
    <!-- 两位种树村民 -->
    <g transform="translate(96,98)">
      <circle cx="24" cy="18" r="14" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
      <rect x="12" y="34" width="24" height="40" rx="6" fill="#38bdf8"/>
      <line x1="36" y1="44" x2="78" y2="50" stroke="#fed7aa" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="18" y1="74" x2="14" y2="104" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/>
      <line x1="30" y1="74" x2="36" y2="104" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/>
    </g>
    <g transform="translate(216,98)">
      <circle cx="24" cy="18" r="14" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
      <rect x="12" y="34" width="24" height="40" rx="6" fill="#fb923c"/>
      <line x1="12" y1="46" x2="-18" y2="72" stroke="#fed7aa" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="-10" y1="48" x2="-30" y2="96" stroke="#78350f" stroke-width="3.5"/>
      <polygon points="-38,94 -22,94 -30,108" fill="#64748b"/>
      <line x1="18" y1="74" x2="14" y2="104" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/>
      <line x1="30" y1="74" x2="36" y2="104" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/>
    </g>
  `, "#e0f2fe", "#fef3c7");

  I["g9-lx-q80"] = wrap(`
    <rect x="0" y="176" width="360" height="54" fill="#e2e8f0"/>
    <!-- 经典济南火车站站房 -->
    <rect x="34" y="96" width="292" height="84" rx="6" fill="#ffffff" stroke="#1e3a8a" stroke-width="2.2"/>
    <rect x="108" y="64" width="144" height="116" rx="6" fill="#f8fafc" stroke="#1e3a8a" stroke-width="2.4"/>
    <polygon points="98,66 180,34 262,66" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="2"/>
    <!-- 红色醒目标牌：济南站 -->
    <rect x="124" y="72" width="112" height="30" rx="6" fill="#dc2626"/>
    <text x="180" y="93" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="18" font-weight="800" fill="#ffffff">济 南 站</text>
    <!-- 玻璃大门与网格窗 -->
    <rect x="134" y="114" width="92" height="66" rx="4" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
    <rect x="52" y="116" width="42" height="44" rx="4" fill="#e0f2fe" stroke="#64748b"/>
    <rect x="266" y="116" width="42" height="44" rx="4" fill="#e0f2fe" stroke="#64748b"/>
    <rect x="80" y="190" width="200" height="26" rx="13" fill="#1e293b"/>
    <text x="180" y="208" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="#ffffff">Jinan Railway Station</text>
  `, "#e0f2fe", "#f1f5f9");

  I["g9-lx-writing-4panels"] = wrap(`
    <g font-family="Microsoft YaHei, Arial, sans-serif">
      <!-- Panel 1: 突降大雨积水 -->
      <rect x="14" y="14" width="258" height="112" rx="10" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
      <path d="M14,88 L272,88 L272,126 L14,126 Z" fill="#93c5fd"/>
      <path d="M52,32 L44,54 M96,28 L88,50 M148,34 L140,56 M202,28 L194,50 M244,34 L236,56" stroke="#3b82f6" stroke-width="2.2" stroke-linecap="round"/>
      <!-- 打伞眺望 -->
      <path d="M74,76 Q104,48 134,76 Z" fill="#f43f5e" stroke="#be123c" stroke-width="1.8"/>
      <line x1="104" y1="76" x2="104" y2="104" stroke="#334155" stroke-width="2.2"/>
      <circle cx="96" cy="88" r="8" fill="#fed7aa"/><rect x="88" y="96" width="16" height="20" rx="4" fill="#3b82f6"/>
      ${badge(20, 20, "① 大雨积水停赛", "#475569", "#ffffff")}

      <!-- Panel 2: 师生齐心推水清扫 -->
      <rect x="288" y="14" width="258" height="112" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>
      <rect x="288" y="88" width="258" height="38" fill="#fca5a5"/>
      <ellipse cx="420" cy="108" rx="70" ry="10" fill="#93c5fd"/>
      <!-- 两位师生推水清扫 -->
      <circle cx="352" cy="70" r="10" fill="#fed7aa" stroke="#334155"/><rect x="344" y="80" width="16" height="26" rx="4" fill="#10b981"/>
      <line x1="360" y1="86" x2="394" y2="112" stroke="#78350f" stroke-width="3"/><line x1="386" y1="112" x2="404" y2="112" stroke="#1e293b" stroke-width="4"/>
      <circle cx="478" cy="70" r="10" fill="#fed7aa" stroke="#334155"/><rect x="470" y="80" width="16" height="26" rx="4" fill="#f59e0b"/>
      <line x1="470" y1="86" x2="438" y2="112" stroke="#78350f" stroke-width="3"/><line x1="428" y1="112" x2="446" y2="112" stroke="#1e293b" stroke-width="4"/>
      ${badge(294, 20, "② 齐心清扫积水", "#0284c7", "#ffffff")}

      <!-- Panel 3: 雨过天晴开赛 -->
      <rect x="14" y="138" width="258" height="112" rx="10" fill="#fefce8" stroke="#eab308" stroke-width="2"/>
      <circle cx="242" cy="162" r="14" fill="#fde047" stroke="#f59e0b" stroke-width="1.8"/>
      <rect x="14" y="210" width="258" height="40" fill="#fb923c"/>
      <line x1="14" y1="226" x2="272" y2="226" stroke="#ffffff" stroke-width="1.8"/>
      <!-- 奔跑冲刺选手 -->
      <circle cx="116" cy="186" r="10" fill="#fed7aa" stroke="#334155"/><path d="M108,196 L124,196 L120,218 L104,218 Z" fill="#ef4444"/>
      <circle cx="182" cy="184" r="10" fill="#fed7aa" stroke="#334155"/><path d="M174,194 L190,194 L186,216 L170,216 Z" fill="#3b82f6"/>
      ${badge(20, 144, "③ 放晴开赛拼搏", "#d97706", "#ffffff")}

      <!-- Panel 4: 领奖台举起奖杯 -->
      <rect x="288" y="138" width="258" height="112" rx="10" fill="#f0fdf4" stroke="#10b981" stroke-width="2"/>
      <rect x="378" y="216" width="76" height="34" fill="#f59e0b" stroke="#b45309" stroke-width="1.8"/>
      <text x="416" y="238" text-anchor="middle" font-size="14" font-weight="800" fill="#ffffff">1</text>
      <rect x="332" y="228" width="46" height="22" fill="#94a3b8"/>
      <rect x="454" y="232" width="46" height="18" fill="#d97706"/>
      <!-- 冠军高举金杯 -->
      <circle cx="416" cy="180" r="10" fill="#fed7aa" stroke="#334155"/>
      <rect x="406" y="190" width="20" height="26" rx="4" fill="#2563eb"/>
      <path d="M406,162 L426,162 L422,174 L410,174 Z" fill="#facc15" stroke="#ca8a04" stroke-width="1.5"/>
      ${badge(294, 144, "④ 登台举杯欢庆", "#059669", "#ffffff")}
    </g>
  `, "#f8fafc", "#f1f5f9", "0 0 560 264");

  // ==================== 5. 育英九上 U4 单元测试（5 幅） ====================
  I["g9-yy-u4-q76"] = wrap(`
    <!-- 男孩托腮困惑 + 左右混淆词泡泡 kitchen / chicken -->
    <g transform="translate(136,120)">
      <circle cx="44" cy="34" r="22" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
      <path d="M22,30 Q44,8 66,30" fill="#1e293b"/>
      <circle cx="36" cy="34" r="2.5" fill="#1e293b"/><circle cx="52" cy="34" r="2.5" fill="#1e293b"/>
      <path d="M38,46 Q44,41 50,46" fill="none" stroke="#334155" stroke-width="2"/>
      <path d="M20,58 L68,58 L74,98 L14,98 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>
    </g>
    <!-- 左泡泡: kitchen 厨房 -->
    <rect x="18" y="16" width="136" height="92" rx="14" fill="#ffffff" stroke="#3b82f6" stroke-width="2.2"/>
    <rect x="34" y="34" width="46" height="34" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="1.6"/>
    <circle cx="46" cy="46" r="4" fill="#ef4444"/><circle cx="68" cy="46" r="4" fill="#ef4444"/>
    <rect x="90" y="28" width="44" height="40" rx="4" fill="#bae6fd" stroke="#0284c7" stroke-width="1.6"/>
    <text x="86" y="94" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="800" fill="#1d4ed8">kitchen</text>
    <!-- 右泡泡: chicken 小鸡 -->
    <rect x="206" y="16" width="136" height="92" rx="14" fill="#ffffff" stroke="#f59e0b" stroke-width="2.2"/>
    <ellipse cx="274" cy="54" rx="22" ry="16" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
    <circle cx="294" cy="42" r="10" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
    <polygon points="304,42 312,45 304,48" fill="#f97316"/>
    <circle cx="296" cy="40" r="2" fill="#1e293b"/>
    <text x="274" y="94" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="800" fill="#b45309">chicken</text>
    <!-- 双向混淆箭头 -->
    <text x="180" y="68" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="800" fill="#ef4444">⇄</text>
  `, "#eff6ff", "#fef3c7");

  I["g9-yy-u4-q77"] = wrap(`
    <!-- 报告厅讲座 lecture -->
    <rect x="44" y="20" width="272" height="94" rx="8" fill="#1e3a8a" stroke="#1e293b" stroke-width="2.2"/>
    <text x="180" y="60" text-anchor="middle" font-family="Arial, Microsoft YaHei, sans-serif" font-size="18" font-weight="800" fill="#fde047">MEMORY LECTURE</text>
    <text x="180" y="84" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" fill="#bae6fd">专 题 讲 座</text>
    <!-- 讲台与主讲人 -->
    <circle cx="100" cy="112" r="14" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
    <rect x="86" y="128" width="28" height="44" rx="6" fill="#334155"/>
    <rect x="78" y="140" width="44" height="42" rx="4" fill="#b45309" stroke="#78350f" stroke-width="2"/>
    <!-- 听众剪影 -->
    <g fill="#475569">
      <circle cx="164" cy="186" r="11"/><path d="M148,214 Q164,196 180,214 Z"/>
      <circle cx="206" cy="186" r="11"/><path d="M190,214 Q206,196 222,214 Z"/>
      <circle cx="248" cy="186" r="11"/><path d="M232,214 Q248,196 264,214 Z"/>
      <circle cx="290" cy="186" r="11"/><path d="M274,214 Q290,196 306,214 Z"/>
    </g>
  `, "#f0f9ff", "#e0e7ff");

  I["g9-yy-u4-q78"] = wrap(`
    <!-- 妈妈建议 Write it down + 记事本男孩 -->
    <rect x="148" y="18" width="184" height="52" rx="16" fill="#ffffff" stroke="#10b981" stroke-width="2.2"/>
    <polygon points="184,70 198,70 176,86" fill="#ffffff" stroke="#10b981" stroke-width="2"/>
    <text x="240" y="49" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="800" fill="#047857">"Write it down!"</text>
    <!-- 妈妈 -->
    <g transform="translate(52,66)">
      <circle cx="40" cy="30" r="20" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
      <path d="M20,28 Q40,6 60,28 L64,52 L16,52 Z" fill="#7c2d12"/>
      <path d="M18,54 L62,54 L68,142 L12,142 Z" fill="#fb7185" stroke="#be123c" stroke-width="2"/>
    </g>
    <!-- 拿记事本的儿子 -->
    <g transform="translate(198,84)">
      <circle cx="42" cy="26" r="18" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
      <path d="M24,22 Q42,6 60,22" fill="#1e293b"/>
      <rect x="22" y="46" width="40" height="78" rx="8" fill="#3b82f6"/>
      <rect x="52" y="64" width="38" height="46" rx="4" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
      <line x1="58" y1="78" x2="84" y2="78" stroke="#64748b" stroke-width="2"/>
      <line x1="58" y1="90" x2="84" y2="90" stroke="#64748b" stroke-width="2"/>
    </g>
  `, "#f0fdf4", "#dcfce7");

  I["g9-yy-u4-q79"] = wrap(`
    <!-- 林荫大道直通校园礼堂 School Hall -->
    <rect x="0" y="130" width="360" height="100" fill="#86efac"/>
    <polygon points="146,130 214,130 278,230 82,230" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>
    <!-- 礼堂建筑 -->
    <rect x="108" y="60" width="144" height="72" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2.2"/>
    <polygon points="98,62 180,26 262,62" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
    <rect x="158" y="92" width="44" height="40" rx="4" fill="#92400e"/>
    <rect x="130" y="66" width="100" height="22" rx="5" fill="#1e3a8a"/>
    <text x="180" y="81" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="800" fill="#ffffff">School Hall</text>
    <!-- 两侧大树与直行箭头 -->
    <circle cx="52" cy="112" r="24" fill="#22c55e"/><rect x="48" y="132" width="8" height="28" fill="#78350f"/>
    <circle cx="308" cy="112" r="24" fill="#22c55e"/><rect x="304" y="132" width="8" height="28" fill="#78350f"/>
    <path d="M180,214 L180,154 M168,168 L180,150 L192,168" fill="none" stroke="#2563eb" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
  `, "#e0f2fe", "#dcfce7");

  I["g9-yy-u4-q80"] = wrap(`
    <!-- 窗边难过趴桌的男孩 -->
    <rect x="24" y="20" width="102" height="92" rx="6" fill="#bfdbfe" stroke="#64748b" stroke-width="2.4"/>
    <line x1="75" y1="20" x2="75" y2="112" stroke="#64748b" stroke-width="2"/>
    <line x1="24" y1="66" x2="126" y2="66" stroke="#64748b" stroke-width="2"/>
    <rect x="52" y="156" width="256" height="18" rx="6" fill="#d97706" stroke="#78350f" stroke-width="2"/>
    <circle cx="190" cy="126" r="24" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
    <path d="M166,120 Q190,94 214,120" fill="#1e293b"/>
    <path d="M180,130 Q186,126 190,130 M196,130 Q202,126 206,130" fill="none" stroke="#334155" stroke-width="2"/>
    <path d="M184,142 Q192,135 200,142" fill="none" stroke="#334155" stroke-width="2"/>
    <!-- 蓝色泪滴与灰色小乌云 -->
    <path d="M174,134 Q170,144 174,146 Q178,144 174,134 Z" fill="#38bdf8"/>
    <path d="M236,56 Q244,40 262,46 Q278,38 288,52 Q302,54 298,68 L234,68 Q226,64 236,56 Z" fill="#94a3b8"/>
    <line x1="250" y1="74" x2="246" y2="86" stroke="#60a5fa" stroke-width="2.2" stroke-linecap="round"/>
    <line x1="270" y1="74" x2="266" y2="86" stroke="#60a5fa" stroke-width="2.2" stroke-linecap="round"/>
  `, "#f1f5f9", "#e2e8f0");

  // ==================== 6. 育英九上 U3 单元测试（6 幅） ====================
  I["g9-yy-u3-q27"] = wrap(`
    <rect x="14" y="12" width="512" height="196" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
    <text x="270" y="36" text-anchor="middle" font-family="Arial, Microsoft YaHei, sans-serif" font-size="14" font-weight="800" fill="#1e293b">Sarah's Feelings &amp; Eco-Craft Project</text>
    <!-- 情绪起伏折线 -->
    <polyline points="72,118 198,150 334,94 468,62" fill="none" stroke="#2563eb" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="42" y1="168" x2="500" y2="168" stroke="#64748b" stroke-width="2"/>
    <polygon points="500,163 512,168 500,173" fill="#64748b"/>
    <!-- 4个节点与标签 -->
    <g font-family="Arial, sans-serif" text-anchor="middle">
      <circle cx="72" cy="118" r="7" fill="#f59e0b"/>
      <text x="72" y="102" font-size="11.5" font-weight="700" fill="#b45309">excited</text>
      <text x="72" y="186" font-size="10.5" fill="#475569">made crafts</text>
      <text x="72" y="199" font-size="10.5" fill="#475569">with Mum</text>

      <circle cx="198" cy="150" r="7" fill="#ef4444"/>
      <text x="198" y="134" font-size="12" font-weight="800" fill="#dc2626">___▲___</text>
      <text x="198" y="186" font-size="10.5" fill="#475569">no customers</text>
      <text x="198" y="199" font-size="10.5" fill="#475569">came at first</text>

      <circle cx="334" cy="94" r="7" fill="#10b981"/>
      <text x="334" y="78" font-size="11.5" font-weight="700" fill="#047857">happy</text>
      <text x="334" y="186" font-size="10.5" fill="#475569">sold crafts &amp;</text>
      <text x="334" y="199" font-size="10.5" fill="#475569">planted 30 trees</text>

      <circle cx="468" cy="62" r="7" fill="#6366f1"/>
      <text x="468" y="48" font-size="11.5" font-weight="800" fill="#4338ca">confident</text>
      <text x="468" y="188" font-size="12" font-weight="800" fill="#dc2626">___▲___</text>
    </g>
  `, "#f8fafc", "#eff6ff", "0 0 540 220");

  I["g9-yy-u3-q76"] = wrap(`
    <!-- 物理实验室做电路实验 -->
    <rect x="34" y="138" width="292" height="72" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
    <!-- 桌上简易电路（电池、导线、发亮小灯泡） -->
    <rect x="122" y="156" width="32" height="18" rx="3" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.6"/>
    <circle cx="212" cy="158" r="12" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
    <path d="M154,165 L200,165 M122,165 L110,165 L110,186 L228,186 L228,165 L224,165" fill="none" stroke="#2563eb" stroke-width="2.4"/>
    <!-- 两名男生 -->
    <circle cx="110" cy="74" r="18" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
    <path d="M92,70 Q110,50 128,70" fill="#1e293b"/>
    <path d="M84,96 L136,96 L142,138 L78,138 Z" fill="#38bdf8"/>
    <circle cx="246" cy="74" r="18" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
    <path d="M228,70 Q246,50 264,70" fill="#1e293b"/>
    <path d="M220,96 L272,96 L278,138 L214,138 Z" fill="#34d399"/>
    ${badge(14, 14, "Physics Lab · 物理实验", "#0369a1", "#ffffff")}
  `, "#f0f9ff", "#e0f2fe");

  I["g9-yy-u3-q77"] = wrap(`
    <rect x="18" y="20" width="324" height="190" rx="14" fill="#ffffff" stroke="#fde68a" stroke-width="2.2"/>
    <rect x="90" y="34" width="180" height="30" rx="15" fill="#b45309"/>
    <text x="180" y="54" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="14" font-weight="800" fill="#ffffff">历史知识时间轴</text>
    <!-- 水平彩色时间轴 -->
    <line x1="40" y1="126" x2="310" y2="126" stroke="#d97706" stroke-width="4" stroke-linecap="round"/>
    <polygon points="310,118 326,126 310,134" fill="#d97706"/>
    <g font-family="Microsoft YaHei, Arial, sans-serif" text-anchor="middle" font-weight="700">
      <circle cx="76" cy="126" r="9" fill="#ef4444" stroke="#ffffff" stroke-width="2.5"/>
      <text x="76" y="106" font-size="12" fill="#991b1b">秦汉</text><text x="76" y="152" font-size="10.5" fill="#64748b">221 BC</text>
      <circle cx="148" cy="126" r="9" fill="#f59e0b" stroke="#ffffff" stroke-width="2.5"/>
      <text x="148" y="106" font-size="12" fill="#b45309">唐宋</text><text x="148" y="152" font-size="10.5" fill="#64748b">618 AD</text>
      <circle cx="220" cy="126" r="9" fill="#10b981" stroke="#ffffff" stroke-width="2.5"/>
      <text x="220" y="106" font-size="12" fill="#047857">明清</text><text x="220" y="152" font-size="10.5" fill="#64748b">1368 AD</text>
      <circle cx="286" cy="126" r="9" fill="#3b82f6" stroke="#ffffff" stroke-width="2.5"/>
      <text x="286" y="106" font-size="12" fill="#1d4ed8">现代</text><text x="286" y="152" font-size="10.5" fill="#64748b">1949–</text>
    </g>
  `, "#fffbeb", "#fef3c7");

  I["g9-yy-u3-q78"] = wrap(`
    <!-- 公园长椅英文对话 -->
    <rect x="0" y="168" width="360" height="62" fill="#86efac"/>
    <rect x="64" y="144" width="232" height="16" rx="4" fill="#b45309"/>
    <rect x="74" y="160" width="10" height="36" fill="#78350f"/>
    <rect x="276" y="160" width="10" height="36" fill="#78350f"/>
    <!-- 对话气泡 -->
    <rect x="18" y="16" width="166" height="44" rx="12" fill="#ffffff" stroke="#3b82f6" stroke-width="2"/>
    <text x="101" y="42" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="700" fill="#1d4ed8">"How was your weekend?"</text>
    <rect x="198" y="22" width="144" height="40" rx="12" fill="#ffffff" stroke="#10b981" stroke-width="2"/>
    <text x="270" y="47" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="700" fill="#047857">"It was great!"</text>
    <!-- 男生与女生 -->
    <circle cx="122" cy="96" r="16" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
    <path d="M106,92 Q122,74 138,92" fill="#1e293b"/>
    <rect x="106" y="114" width="32" height="38" rx="8" fill="#3b82f6"/>
    <circle cx="238" cy="96" r="16" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
    <path d="M222,94 Q238,72 254,94 L258,116 L218,116 Z" fill="#7c2d12"/>
    <rect x="222" y="114" width="32" height="38" rx="8" fill="#f472b6"/>
  `, "#f0fdf4", "#dcfce7");

  I["g9-yy-u3-q79"] = wrap(`
    <!-- 女生看笔记 -->
    <g transform="translate(88,28)">
      <circle cx="88" cy="36" r="22" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
      <path d="M64,34 Q88,6 112,34 L116,66 L60,66 Z" fill="#1e293b"/>
      <path d="M56,64 L120,64 L128,162 L48,162 Z" fill="#a78bfa" stroke="#6d28d9" stroke-width="2"/>
      <!-- 摊开的英语笔记本 -->
      <rect x="42" y="96" width="92" height="68" rx="6" fill="#ffffff" stroke="#334155" stroke-width="2.2"/>
      <line x1="88" y1="96" x2="88" y2="164" stroke="#94a3b8" stroke-width="1.8"/>
      <text x="65" y="118" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="800" fill="#2563eb">Notes</text>
      <line x1="50" y1="128" x2="80" y2="128" stroke="#cbd5e1" stroke-width="2"/>
      <line x1="50" y1="140" x2="80" y2="140" stroke="#cbd5e1" stroke-width="2"/>
      <line x1="96" y1="118" x2="126" y2="118" stroke="#cbd5e1" stroke-width="2"/>
      <line x1="96" y1="130" x2="126" y2="130" stroke="#cbd5e1" stroke-width="2"/>
      <line x1="96" y1="142" x2="126" y2="142" stroke="#cbd5e1" stroke-width="2"/>
    </g>
  `, "#faf5ff", "#ede9fe");

  I["g9-yy-u3-q80"] = wrap(`
    <!-- 男孩抓耳挠腮 + 漂浮语法卡片（时态/从句/语法） -->
    <g transform="translate(132,96)">
      <circle cx="48" cy="36" r="22" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
      <path d="M26,32 Q48,10 70,32" fill="#1e293b"/>
      <path d="M38,48 Q48,42 58,48" fill="none" stroke="#334155" stroke-width="2.2"/>
      <path d="M24,62 L72,62 L78,120 L18,120 Z" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2"/>
      <line x1="26" y1="74" x2="22" y2="42" stroke="#fed7aa" stroke-width="6" stroke-linecap="round"/>
      <line x1="70" y1="74" x2="74" y2="42" stroke="#fed7aa" stroke-width="6" stroke-linecap="round"/>
    </g>
    <g font-family="Microsoft YaHei, Arial, sans-serif" font-weight="800" text-anchor="middle">
      <rect x="26" y="34" width="84" height="38" rx="10" fill="#fee2e2" stroke="#ef4444" stroke-width="2"/>
      <text x="68" y="58" font-size="14" fill="#b91c1c">时 态 ?</text>
      <rect x="132" y="16" width="96" height="42" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="2.2"/>
      <text x="180" y="42" font-size="15" fill="#92400e">语 法 !</text>
      <rect x="250" y="34" width="84" height="38" rx="10" fill="#e0e7ff" stroke="#6366f1" stroke-width="2"/>
      <text x="292" y="58" font-size="14" fill="#3730a3">从 句 ?</text>
    </g>
  `, "#fff1f2", "#eef2ff");

  // ==================== 7. 2026年济南市中考英语官方真题（7 幅 1:1 全彩精绘） ====================
  I["g9-zk26-singing"] = wrap(`
    <rect x="14" y="12" width="512" height="206" rx="14" fill="#ffffff" stroke="#c7d2fe" stroke-width="2"/>
    <!-- 顶部吉他+立式话筒+装饰标题+三只气球 -->
    <rect x="14" y="12" width="512" height="68" rx="14" fill="#eef2ff"/>
    <!-- 左侧吉他与话筒 -->
    <g transform="translate(26,18)">
      <ellipse cx="22" cy="40" rx="15" ry="12" fill="#f59e0b" stroke="#92400e" stroke-width="1.8"/>
      <circle cx="22" cy="40" r="4" fill="#78350f"/>
      <line x1="22" y1="28" x2="10" y2="4" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>
      <line x1="48" y1="14" x2="48" y2="54" stroke="#334155" stroke-width="3"/>
      <ellipse cx="48" cy="12" rx="6" ry="8" fill="#64748b" stroke="#1e293b" stroke-width="1.6"/>
      <ellipse cx="48" cy="54" rx="10" ry="3" fill="#334155"/>
    </g>
    <text x="270" y="40" text-anchor="middle" font-family="Georgia, Arial, sans-serif" font-size="16" font-weight="800" fill="#312e81">Welcome to the School Singing Competition</text>
    <text x="270" y="62" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#4338ca">Time: Thu, June 18th, 2026 (2:30 p.m.–5:30 p.m.) ｜ Place: School Concert Hall</text>
    <!-- 右上三只彩色气球 -->
    <g transform="translate(466,14)">
      <ellipse cx="14" cy="18" rx="10" ry="12" fill="#fb7185" stroke="#be123c" stroke-width="1.5"/>
      <ellipse cx="28" cy="12" rx="10" ry="12" fill="#38bdf8" stroke="#0369a1" stroke-width="1.5"/>
      <ellipse cx="38" cy="24" rx="10" ry="12" fill="#fde047" stroke="#ca8a04" stroke-width="1.5"/>
      <path d="M14,30 L24,52 M28,24 L24,52 M38,36 L24,52" stroke="#64748b" stroke-width="1.3"/>
    </g>
    <!-- 四行赛制与奖项亮点 + 右侧云朵气泡 -->
    <g font-family="Arial, Microsoft YaHei, sans-serif" font-size="11" fill="#1e293b">
      <rect x="26" y="88" width="234" height="54" rx="8" fill="#f0f9ff" stroke="#bae6fd"/>
      <text x="36" y="106" font-weight="800" fill="#0369a1">Format &amp; Special Features</text>
      <text x="36" y="123">• Round 1: Recording (no face shown!)</text>
      <text x="36" y="137">• Round 2 → Top 10 Finalists (Round 3)</text>

      <rect x="26" y="148" width="234" height="58" rx="8" fill="#fffbeb" stroke="#fde68a"/>
      <text x="36" y="166" font-weight="800" fill="#b45309">Prizes</text>
      <text x="36" y="183">1st: Classical guitar · 2nd: Music player</text>
      <text x="36" y="198">3rd: Folk music CD</text>

      <!-- 右侧云朵提示气泡 -->
      <path d="M294,116 C284,104 298,88 318,92 C332,80 364,80 378,92 C398,86 426,90 436,104 C456,100 478,108 480,124 C494,132 490,152 472,156 C468,172 444,178 424,170 C406,182 372,182 354,170 C334,178 306,172 302,156 C284,152 282,126 294,116 Z" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
      <text x="388" y="128" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">All participants will get</text>
      <text x="388" y="146" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">a music box!</text>

      <rect x="276" y="182" width="236" height="24" rx="8" fill="#f0fdf4" stroke="#86efac"/>
      <text x="394" y="198" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">Grades 7–8 · Sign up before May 30 · Arrive 15 min early</text>
    </g>
  `, "#eef2ff", "#f8fafc", "0 0 540 230");

  I["g9-zk26-q76"] = wrap(`
    <!-- 地铁车厢内女孩礼貌搀扶老奶奶让座 -->
    <rect x="16" y="18" width="328" height="194" rx="12" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.2"/>
    <rect x="34" y="34" width="130" height="72" rx="8" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
    <rect x="194" y="34" width="130" height="72" rx="8" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
    <!-- 扶手杆与空座位 -->
    <line x1="180" y1="18" x2="180" y2="212" stroke="#64748b" stroke-width="5"/>
    <rect x="242" y="146" width="90" height="22" rx="6" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>
    <rect x="248" y="168" width="78" height="44" fill="#e2e8f0"/>
    <!-- 左侧背书包女孩微笑引导让座 -->
    <g transform="translate(56,72)">
      <rect x="2" y="42" width="22" height="40" rx="6" fill="#3b82f6" stroke="#1e3a8a" stroke-width="1.8"/>
      <circle cx="38" cy="24" r="16" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
      <path d="M22,20 Q38,4 54,20" fill="#1e293b"/>
      <path d="M16,20 Q8,30 14,40" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>
      <path d="M22,42 L54,42 L58,100 L18,100 Z" fill="#f472b6" stroke="#be185d" stroke-width="2"/>
      <line x1="54" y1="54" x2="90" y2="62" stroke="#fed7aa" stroke-width="6" stroke-linecap="round"/>
    </g>
    <!-- 右侧老奶奶扶杆微笑致谢 -->
    <g transform="translate(148,78)">
      <circle cx="36" cy="22" r="15" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
      <path d="M21,20 Q36,4 51,20" fill="#cbd5e1" stroke="#64748b" stroke-width="1.6"/>
      <path d="M20,40 L52,40 L58,98 L16,98 Z" fill="#a78bfa" stroke="#6d28d9" stroke-width="2"/>
      <line x1="50" y1="54" x2="72" y2="54" stroke="#fed7aa" stroke-width="5.5" stroke-linecap="round"/>
    </g>
    ${badge(20, 190, "On the subway · 礼貌让座", "#0369a1", "#ffffff")}
  `, "#eff6ff", "#dbeafe");

  I["g9-zk26-q77"] = wrap(`
    <rect x="0" y="168" width="360" height="62" fill="#fde68a"/>
    <circle cx="66" cy="44" r="20" fill="#fde047" stroke="#f59e0b" stroke-width="1.8"/>
    <!-- 侧面高举长鼻非洲象 -->
    <g transform="translate(72,48)">
      <!-- 尾巴 -->
      <path d="M28,74 Q10,92 16,112" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
      <!-- 敦实身躯 -->
      <ellipse cx="102" cy="78" rx="68" ry="44" fill="#64748b" stroke="#1e293b" stroke-width="2.4"/>
      <!-- 四条粗腿 -->
      <rect x="46" y="106" width="22" height="42" rx="6" fill="#475569" stroke="#1e293b" stroke-width="2"/>
      <rect x="78" y="108" width="22" height="40" rx="6" fill="#64748b" stroke="#1e293b" stroke-width="2"/>
      <rect x="122" y="108" width="22" height="40" rx="6" fill="#475569" stroke="#1e293b" stroke-width="2"/>
      <rect x="146" y="104" width="22" height="44" rx="6" fill="#64748b" stroke="#1e293b" stroke-width="2"/>
      <!-- 头部、大耳、象牙与S形高举长鼻 -->
      <circle cx="172" cy="60" r="28" fill="#64748b" stroke="#1e293b" stroke-width="2.4"/>
      <ellipse cx="144" cy="64" rx="22" ry="30" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
      <path d="M192,64 C216,66 226,44 218,22 C214,12 224,6 232,12" fill="none" stroke="#64748b" stroke-width="14" stroke-linecap="round"/>
      <path d="M192,64 C216,66 226,44 218,22 C214,12 224,6 232,12" fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M186,74 Q212,78 220,60" fill="none" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round"/>
      <circle cx="182" cy="52" r="3" fill="#0f172a"/>
    </g>
    ${badge(256, 192, "≈ 2 tons", "#b45309", "#ffffff")}
  `, "#fffbeb", "#fef3c7");

  I["g9-zk26-q78"] = wrap(`
    <!-- 明亮窗边桌前 Lucy 巧手制作大红灯笼 -->
    <rect x="20" y="18" width="96" height="96" rx="6" fill="#bae6fd" stroke="#64748b" stroke-width="2"/>
    <line x1="68" y1="18" x2="68" y2="114" stroke="#64748b" stroke-width="1.8"/>
    <rect x="34" y="156" width="292" height="58" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
    <!-- 微笑女孩 Lucy -->
    <g transform="translate(186,32)">
      <circle cx="52" cy="34" r="22" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
      <path d="M28,32 Q52,6 76,32 L82,78 L22,78 Z" fill="#1e293b"/>
      <circle cx="44" cy="34" r="2.6" fill="#1e293b"/><circle cx="60" cy="34" r="2.6" fill="#1e293b"/>
      <path d="M46,44 Q52,50 58,44" fill="none" stroke="#be123c" stroke-width="2"/>
      <path d="M26,60 L78,60 L86,124 L18,124 Z" fill="#fb7185" stroke="#be123c" stroke-width="2"/>
      <line x1="28" y1="78" x2="-16" y2="96" stroke="#fed7aa" stroke-width="7" stroke-linecap="round"/>
    </g>
    <!-- 桌上的手工红灯笼 -->
    <g transform="translate(106,86)">
      <rect x="22" y="2" width="28" height="8" rx="3" fill="#facc15" stroke="#ca8a04" stroke-width="1.6"/>
      <ellipse cx="36" cy="38" rx="34" ry="30" fill="#ef4444" stroke="#991b1b" stroke-width="2.2"/>
      <ellipse cx="36" cy="38" rx="18" ry="30" fill="none" stroke="#fde047" stroke-width="1.8"/>
      <rect x="22" y="66" width="28" height="8" rx="3" fill="#facc15" stroke="#ca8a04" stroke-width="1.6"/>
      <path d="M32,74 L30,90 M36,74 L36,92 M40,74 L42,90" stroke="#f59e0b" stroke-width="2.2"/>
    </g>
    ${badge(248, 190, "Lucy", "#be123c", "#ffffff")}
  `, "#fff1f2", "#fefce8");

  I["g9-zk26-q79"] = wrap(`
    <!-- 农场木栅栏背景 + 亚明弯腰喂两只大白鸭 -->
    <rect x="0" y="138" width="360" height="92" fill="#86efac"/>
    <g fill="#d97706" stroke="#92400e" stroke-width="1.5">
      <rect x="18" y="72" width="16" height="72"/><rect x="64" y="72" width="16" height="72"/>
      <rect x="110" y="72" width="16" height="72"/><rect x="264" y="72" width="16" height="72"/>
      <rect x="310" y="72" width="16" height="72"/>
      <rect x="10" y="92" width="340" height="10"/><rect x="10" y="118" width="340" height="10"/>
    </g>
    <!-- 弯腰撒饲料的亚明 -->
    <g transform="translate(132,34)">
      <circle cx="48" cy="24" r="16" fill="#fed7aa" stroke="#334155" stroke-width="2"/>
      <path d="M32,20 Q48,4 64,20" fill="#1e293b"/>
      <path d="M24,42 L68,42 L76,90 L30,90 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>
      <line x1="36" y1="90" x2="28" y2="132" stroke="#1e293b" stroke-width="7.5" stroke-linecap="round"/>
      <line x1="60" y1="90" x2="66" y2="132" stroke="#1e293b" stroke-width="7.5" stroke-linecap="round"/>
      <line x1="58" y1="56" x2="48" y2="108" stroke="#fed7aa" stroke-width="6.5" stroke-linecap="round"/>
    </g>
    <!-- 矩形食槽 + 金色饲料 -->
    <rect x="132" y="176" width="96" height="20" rx="5" fill="#92400e" stroke="#451a03" stroke-width="2"/>
    <ellipse cx="180" cy="176" rx="40" ry="6" fill="#facc15"/>
    <!-- 左右两只大白鸭 -->
    <g transform="translate(50,136)">
      <ellipse cx="32" cy="40" rx="28" ry="18" fill="#ffffff" stroke="#334155" stroke-width="2"/>
      <circle cx="56" cy="24" r="12" fill="#ffffff" stroke="#334155" stroke-width="2"/>
      <polygon points="67,24 80,27 67,31" fill="#f97316"/>
      <circle cx="59" cy="22" r="2.2" fill="#1e293b"/>
    </g>
    <g transform="translate(232,136)">
      <ellipse cx="44" cy="40" rx="28" ry="18" fill="#ffffff" stroke="#334155" stroke-width="2"/>
      <circle cx="20" cy="24" r="12" fill="#ffffff" stroke="#334155" stroke-width="2"/>
      <polygon points="9,24 -4,27 9,31" fill="#f97316"/>
      <circle cx="17" cy="22" r="2.2" fill="#1e293b"/>
    </g>
    ${badge(14, 14, "Yaming · 农场喂鸭", "#15803d", "#ffffff")}
  `, "#e0f2fe", "#dcfce7");

  I["g9-zk26-q80"] = wrap(`
    <!-- 碧波水浪与激烈龙舟竞渡 -->
    <rect x="0" y="72" width="360" height="158" fill="#38bdf8"/>
    <path d="M0,110 Q45,98 90,110 T180,110 T270,110 T360,110" fill="none" stroke="#bae6fd" stroke-width="3"/>
    <path d="M0,186 Q45,174 90,186 T180,186 T270,186 T360,186" fill="none" stroke="#e0f2fe" stroke-width="3"/>
    <!-- 传统彩绘龙舟船身 -->
    <g transform="translate(26,74)">
      <path d="M24,62 L276,34 L298,48 L272,72 L36,94 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.4"/>
      <path d="M36,78 L276,52" stroke="#fde047" stroke-width="4" stroke-dasharray="12,8"/>
      <!-- 龙头与船尾 -->
      <path d="M24,66 C8,52 12,26 30,22 C44,18 48,36 36,48" fill="#facc15" stroke="#b45309" stroke-width="2.4"/>
      <circle cx="26" cy="34" r="3" fill="#dc2626"/>
      <path d="M286,40 L314,18 L302,48 Z" fill="#facc15" stroke="#b45309" stroke-width="2"/>
      <!-- 船头击鼓手 -->
      <circle cx="62" cy="34" r="8" fill="#fed7aa" stroke="#334155"/>
      <rect x="55" y="42" width="14" height="18" rx="3" fill="#fde047"/>
      <ellipse cx="48" cy="52" rx="10" ry="7" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.6"/>
      <!-- 齐心划桨的龙舟队员 -->
      <g fill="#1d4ed8">
        <circle cx="96" cy="34" r="7" fill="#fed7aa"/><rect x="90" y="41" width="12" height="16" rx="3"/><line x1="96" y1="52" x2="88" y2="86" stroke="#78350f" stroke-width="3"/>
        <circle cx="128" cy="30" r="7" fill="#fed7aa"/><rect x="122" y="37" width="12" height="16" rx="3"/><line x1="128" y1="48" x2="120" y2="82" stroke="#78350f" stroke-width="3"/>
        <circle cx="160" cy="26" r="7" fill="#fed7aa"/><rect x="154" y="33" width="12" height="16" rx="3"/><line x1="160" y1="44" x2="152" y2="78" stroke="#78350f" stroke-width="3"/>
        <circle cx="192" cy="22" r="7" fill="#fed7aa"/><rect x="186" y="29" width="12" height="16" rx="3"/><line x1="192" y1="40" x2="184" y2="74" stroke="#78350f" stroke-width="3"/>
        <circle cx="224" cy="18" r="7" fill="#fed7aa"/><rect x="218" y="25" width="12" height="16" rx="3"/><line x1="224" y1="36" x2="216" y2="70" stroke="#78350f" stroke-width="3"/>
        <circle cx="256" cy="14" r="7" fill="#fed7aa"/><rect x="250" y="21" width="12" height="16" rx="3"/><line x1="256" y1="32" x2="248" y2="66" stroke="#78350f" stroke-width="3"/>
      </g>
    </g>
    ${badge(14, 14, "Dragon Boat Races · 赛龙舟", "#dc2626", "#ffffff")}
  `, "#e0f2fe", "#7dd3fc");

  I["g9-zk26-writing-4panels"] = wrap(`
    <g font-family="Microsoft YaHei, Arial, sans-serif">
      <!-- 1. 并肩领跑 -->
      <rect x="10" y="14" width="132" height="176" rx="10" fill="#fefce8" stroke="#eab308" stroke-width="2"/>
      <rect x="10" y="132" width="132" height="58" rx="4" fill="#fb923c"/>
      <line x1="10" y1="158" x2="142" y2="158" stroke="#ffffff" stroke-width="1.6"/>
      <circle cx="52" cy="96" r="11" fill="#fed7aa" stroke="#334155"/><rect x="44" y="108" width="16" height="24" rx="4" fill="#ffffff" stroke="#1e293b"/>
      <text x="52" y="124" text-anchor="middle" font-size="8" font-weight="800" fill="#1e293b">152</text>
      <circle cx="104" cy="100" r="10" fill="#fed7aa" stroke="#334155"/><rect x="97" y="111" width="14" height="22" rx="4" fill="#ffffff" stroke="#1e293b"/>
      <text x="104" y="125" text-anchor="middle" font-size="7.5" font-weight="800" fill="#1e293b">268</text>
      ${badge(16, 20, "① 奋力领跑", "#ca8a04", "#ffffff")}

      <!-- 2. 意外摔倒 -->
      <rect x="150" y="14" width="132" height="176" rx="10" fill="#fff1f2" stroke="#f43f5e" stroke-width="2"/>
      <rect x="150" y="132" width="132" height="58" rx="4" fill="#fb923c"/>
      <circle cx="192" cy="138" r="10" fill="#fed7aa" stroke="#334155"/>
      <rect x="184" y="148" width="26" height="14" rx="4" fill="#ffffff" stroke="#1e293b"/>
      <circle cx="242" cy="96" r="11" fill="#fed7aa" stroke="#334155"/>
      <rect x="234" y="108" width="16" height="24" rx="4" fill="#ffffff" stroke="#1e293b"/>
      <line x1="234" y1="116" x2="210" y2="132" stroke="#fed7aa" stroke-width="4.5" stroke-linecap="round"/>
      ${badge(156, 20, "② 摔倒停步", "#e11d48", "#ffffff")}

      <!-- 3. 俯身搀扶 -->
      <rect x="290" y="14" width="132" height="176" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="2"/>
      <rect x="290" y="132" width="132" height="58" rx="4" fill="#fb923c"/>
      <circle cx="330" cy="126" r="10" fill="#fed7aa" stroke="#334155"/>
      <rect x="322" y="136" width="16" height="20" rx="4" fill="#ffffff" stroke="#1e293b"/>
      <circle cx="378" cy="100" r="11" fill="#fed7aa" stroke="#334155"/>
      <rect x="370" y="112" width="16" height="24" rx="4" fill="#ffffff" stroke="#1e293b"/>
      <line x1="370" y1="118" x2="342" y2="132" stroke="#fed7aa" stroke-width="5" stroke-linecap="round"/>
      ${badge(296, 20, "③ 伸手搀扶", "#2563eb", "#ffffff")}

      <!-- 4. 152 与 268 携手冲线 -->
      <rect x="430" y="14" width="132" height="176" rx="10" fill="#f0fdf4" stroke="#10b981" stroke-width="2.2"/>
      <rect x="430" y="132" width="132" height="58" rx="4" fill="#fb923c"/>
      <line x1="430" y1="146" x2="562" y2="146" stroke="#ef4444" stroke-width="4"/>
      <circle cx="478" cy="96" r="11" fill="#fed7aa" stroke="#334155"/>
      <rect x="468" y="108" width="20" height="28" rx="4" fill="#ffffff" stroke="#1e293b"/>
      <text x="478" y="126" text-anchor="middle" font-size="9" font-weight="800" fill="#1e293b">152</text>
      <circle cx="514" cy="96" r="11" fill="#fed7aa" stroke="#334155"/>
      <rect x="504" y="108" width="20" height="28" rx="4" fill="#ffffff" stroke="#1e293b"/>
      <text x="514" y="126" text-anchor="middle" font-size="9" font-weight="800" fill="#1e293b">268</text>
      <line x1="488" y1="112" x2="504" y2="112" stroke="#fed7aa" stroke-width="5" stroke-linecap="round"/>
      ${badge(436, 20, "④ 携手冲线", "#059669", "#ffffff")}
    </g>
  `, "#f8fafc", "#f1f5f9", "0 0 572 204");
})();