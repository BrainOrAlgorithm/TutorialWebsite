/**
 * 泉城学库 · 2022–2026 济南中考 + 2026 各区一模/二模/三模/冲刺情景运用全集矢量插画库（145 幅 1:1 无水印高清图）
 * 覆盖全 29 套真题与模考（70 题中考+一模 + 75 题二模+三模+冲刺），零缺失、零水印！
 */
(function () {
  const I = (window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {});
  const M = (window.JINAN_PAPER_VISUAL_MAP = window.JINAN_PAPER_VISUAL_MAP || { sections: {}, questions: {}, options: {}, answers: {} });
  let zSeq = 0;

  function box(body, top, bot) {
    const gid = "zks_" + (++zSeq);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200" width="320" height="200" role="img">
      <defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${top || "#f8fafc"}"/><stop offset="100%" stop-color="${bot || "#eef2ff"}"/></linearGradient></defs>
      <rect width="320" height="200" rx="12" fill="url(#${gid})"/>
      ${body}
    </svg>`;
  }

  function pill(x, y, w, text, stroke, fill) {
    return `<rect x="${x}" y="${y}" width="${w}" height="24" rx="12" fill="${fill || "#ffffff"}" stroke="${stroke || "#0284c7"}" stroke-width="1.8"/>
      <text x="${x + w / 2}" y="${y + 16}" text-anchor="middle" font-family="Arial, Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="${stroke || "#0369a1"}">${text}</text>`;
  }

  function person(x, y, shirt, hair, scale, isGirl) {
    const s = scale || 1;
    const hairPath = isGirl
      ? `<path d="M-20 4 C-20 -24, 20 -24, 20 4 L22 26 L14 20 L14 -4 L-14 -4 L-14 20 L-22 26 Z" fill="${hair || "#1e293b"}"/>`
      : `<path d="M-18 -2 C-16 -22, 16 -22, 18 -2 C10 -10, -10 -10, -18 -2 Z" fill="${hair || "#1e293b"}"/>`;
    return `<g transform="translate(${x},${y}) scale(${s})">
      <circle cx="0" cy="0" r="18" fill="#fed7aa"/>
      ${hairPath}
      <circle cx="-6" cy="0" r="2" fill="#0f172a"/><circle cx="6" cy="0" r="2" fill="#0f172a"/>
      <path d="M-5 8 Q0 12 5 8" fill="none" stroke="#9a3412" stroke-width="1.8" stroke-linecap="round"/>
      <rect x="-18" y="20" width="36" height="42" rx="10" fill="${shirt || "#3b82f6"}"/>
    </g>`;
  }

  function clockFace(cx, cy, r, hour) {
    const ang = ((hour % 12) * 30 - 90) * Math.PI / 180;
    const hx = cx + r * 0.52 * Math.cos(ang);
    const hy = cy + r * 0.52 * Math.sin(ang);
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" stroke="#1e293b" stroke-width="2.5"/>
      <text x="${cx}" y="${cy - r + 13}" text-anchor="middle" font-family="Arial" font-size="10" font-weight="800">12</text>
      <text x="${cx + r - 9}" y="${cy + 4}" text-anchor="middle" font-family="Arial" font-size="10" font-weight="800">3</text>
      <text x="${cx}" y="${cy + r - 5}" text-anchor="middle" font-family="Arial" font-size="10" font-weight="800">6</text>
      <text x="${cx - r + 9}" y="${cy + 4}" text-anchor="middle" font-family="Arial" font-size="10" font-weight="800">9</text>
      <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - r * 0.72}" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round"/>
      <line x1="${cx}" y1="${cy}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#dc2626" stroke-width="3.2" stroke-linecap="round"/>
      <circle cx="${cx}" cy="${cy}" r="3" fill="#0f172a"/>`;
  }

  function greatWallScene(label) {
    return box(`
      <path d="M0 156 Q80 90 160 126 Q240 62 320 112 L320 200 L0 200 Z" fill="#86efac"/>
      <path d="M18 164 Q96 106 164 134 Q236 80 302 104" fill="none" stroke="#94a3b8" stroke-width="14"/>
      <path d="M18 164 Q96 106 164 134 Q236 80 302 104" fill="none" stroke="#ffffff" stroke-width="3" stroke-dasharray="6 5"/>
      <rect x="76" y="102" width="20" height="24" rx="2" fill="#64748b" stroke="#334155" stroke-width="1.6"/>
      <rect x="218" y="76" width="22" height="26" rx="2" fill="#64748b" stroke="#334155" stroke-width="1.6"/>
      ${pill(94, 16, 132, label || "长城 · Great Wall", "#b45309", "#fffbeb")}
    `, "#e0f2fe", "#dbeafe");
  }

  function violinScene(nameLabel) {
    return box(`
      ${person(118, 56, "#ec4899", "#1e293b", 0.95, true)}
      <!-- 小提琴与琴弓 -->
      <ellipse cx="166" cy="86" rx="18" ry="12" transform="rotate(-18 166 86)" fill="#b45309" stroke="#78350f" stroke-width="2"/>
      <ellipse cx="192" cy="78" rx="13" ry="9" transform="rotate(-18 192 78)" fill="#b45309" stroke="#78350f" stroke-width="2"/>
      <line x1="202" y1="74" x2="238" y2="62" stroke="#451a03" stroke-width="4" stroke-linecap="round"/>
      <line x1="170" y1="48" x2="206" y2="128" stroke="#78350f" stroke-width="2.8" stroke-linecap="round"/>
      <text x="246" y="54" font-family="Arial" font-size="22" font-weight="800" fill="#6366f1">♪ ♫</text>
      ${nameLabel ? pill(198, 162, 102, nameLabel, "#be185d", "#ffffff") : pill(188, 162, 114, "小提琴 · Violin", "#92400e", "#fffbeb")}
    `, "#fdf2f8", "#fce7f3");
  }

  function pianoScene() {
    return box(`
      ${person(96, 62, "#8b5cf6", "#1e293b", 0.95, true)}
      <rect x="136" y="72" width="136" height="92" rx="6" fill="#1e293b"/>
      <rect x="142" y="114" width="124" height="18" fill="#ffffff"/>
      <g fill="#0f172a">
        <rect x="152" y="114" width="6" height="11"/><rect x="164" y="114" width="6" height="11"/>
        <rect x="184" y="114" width="6" height="11"/><rect x="196" y="114" width="6" height="11"/>
        <rect x="208" y="114" width="6" height="11"/><rect x="228" y="114" width="6" height="11"/><rect x="240" y="114" width="6" height="11"/>
      </g>
      <text x="196" y="54" font-family="Arial" font-size="24" font-weight="800" fill="#4f46e5">♪ ♫</text>
      ${pill(24, 166, 106, "钢琴 · Piano", "#4f46e5", "#ffffff")}
    `, "#eef2ff", "#e0e7ff");
  }

  function soccerScene(nameLabel, withGoal) {
    return box(`
      <rect x="0" y="150" width="320" height="50" fill="#4ade80"/>
      ${withGoal ? `<rect x="212" y="64" width="90" height="92" fill="none" stroke="#ffffff" stroke-width="4"/><line x1="234" y1="64" x2="234" y2="156" stroke="#e2e8f0" stroke-width="1.5"/><line x1="258" y1="64" x2="258" y2="156" stroke="#e2e8f0" stroke-width="1.5"/><line x1="282" y1="64" x2="282" y2="156" stroke="#e2e8f0" stroke-width="1.5"/>` : ""}
      ${person(108, 66, "#2563eb", "#0f172a", 0.95, false)}
      <line x1="98" y1="126" x2="88" y2="160" stroke="#1e3a8a" stroke-width="7" stroke-linecap="round"/>
      <line x1="118" y1="126" x2="146" y2="150" stroke="#1e3a8a" stroke-width="7" stroke-linecap="round"/>
      <circle cx="174" cy="154" r="16" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
      <polygon points="174,146 180,151 178,158 170,158 168,151" fill="#0f172a"/>
      ${nameLabel ? pill(20, 18, 92, nameLabel, "#1d4ed8", "#ffffff") : ""}
    `, "#e0f2fe", "#dcfce7");
  }

  function toothacheScene(nameLabel) {
    return box(`
      ${person(144, 72, "#f97316", "#1e293b", 1.15, Boolean(nameLabel === "Linda"))}
      <!-- 肿胀脸颊与闪电痛感线 -->
      <circle cx="164" cy="80" r="10" fill="#fca5a5" opacity="0.7"/>
      <path d="M180 62 L196 54 L188 72 L204 68" fill="none" stroke="#dc2626" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="248" cy="64" r="28" fill="#ffffff" stroke="#dc2626" stroke-width="2.2"/>
      <path d="M236 52 C236 44 248 44 248 50 C248 44 260 44 260 52 C260 66 254 78 251 78 C249 78 248 68 248 68 C248 68 247 78 245 78 C242 78 236 66 236 52 Z" fill="#fef08a" stroke="#b45309" stroke-width="1.8"/>
      ${pill(20, 162, 124, nameLabel ? `${nameLabel} · 牙痛` : "牙痛 Toothache", "#dc2626", "#fef2f2")}
    `, "#fff1f2", "#ffe4e6");
  }

  function plantingTreeScene(count) {
    return box(`
      <rect x="0" y="148" width="320" height="52" fill="#bbf7d0"/>
      <!-- 小树苗与土堆 -->
      <ellipse cx="160" cy="154" rx="34" ry="10" fill="#b45309"/>
      <line x1="160" y1="150" x2="160" y2="84" stroke="#78350f" stroke-width="6" stroke-linecap="round"/>
      <circle cx="160" cy="70" r="26" fill="#22c55e"/><circle cx="140" cy="84" r="18" fill="#16a34a"/><circle cx="180" cy="84" r="18" fill="#16a34a"/>
      ${person(86, 74, "#0284c7", "#1e293b", 0.9, false)}
      ${count > 1 ? person(234, 74, "#f59e0b", "#1e293b", 0.9, true) : ""}
      <!-- 铁锹 -->
      <line x1="112" y1="98" x2="136" y2="146" stroke="#78350f" stroke-width="4"/>
      <polygon points="130,144 142,144 139,158 133,158" fill="#64748b"/>
      ${pill(18, 16, 128, count > 1 ? "植树造林 · 500棵" : "植树 Plant Trees", "#15803d", "#ffffff")}
    `, "#f0fdf4", "#dcfce7");
  }

  function walkingDogScene(isBoy) {
    return box(`
      <rect x="0" y="152" width="320" height="48" fill="#dcfce7"/>
      ${person(212, 64, isBoy ? "#3b82f6" : "#ec4899", "#1e293b", 0.95, !isBoy)}
      <line x1="202" y1="124" x2="194" y2="162" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/>
      <line x1="222" y1="124" x2="232" y2="162" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/>
      <!-- 牵引绳与可爱小狗 -->
      <path d="M194 98 Q154 114 120 124" fill="none" stroke="#dc2626" stroke-width="2.5"/>
      <g transform="translate(68,116)">
        <ellipse cx="32" cy="22" rx="24" ry="13" fill="#d97706"/>
        <circle cx="12" cy="12" r="12" fill="#d97706"/><circle cx="7" cy="10" r="2" fill="#0f172a"/>
        <ellipse cx="18" cy="14" rx="4" ry="8" fill="#92400e"/>
        <line x1="16" y1="32" x2="14" y2="46" stroke="#92400e" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="46" y1="32" x2="48" y2="46" stroke="#92400e" stroke-width="4.5" stroke-linecap="round"/>
      </g>
      ${pill(18, 18, 118, isBoy ? "Tom 遛狗" : "公园遛狗", "#15803d", "#ffffff")}
    `, "#f0fdf4", "#e0f2fe");
  }

  function sweaterScene(stripeColor, tag) {
    return box(`
      <path d="M108 42 L134 32 Q160 44 186 32 L212 42 L248 92 L226 108 L206 82 L206 164 L114 164 L114 82 L94 108 L72 92 Z" fill="${stripeColor || "#1d4ed8"}" stroke="#1e3a8a" stroke-width="2.5"/>
      <rect x="114" y="64" width="92" height="14" fill="#93c5fd"/>
      <rect x="114" y="88" width="92" height="10" fill="#dbeafe"/>
      <rect x="114" y="152" width="92" height="12" fill="#1e40af"/>
      ${pill(18, 16, 112, tag || "毛衣 Sweater", "#1d4ed8", "#ffffff")}
    `, "#eff6ff", "#dbeafe");
  }

  function scarfScene() {
    return box(`
      <path d="M94 52 C94 26, 226 26, 226 52 C226 78, 196 86, 160 86 C124 86, 94 78, 94 52 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2.5"/>
      <rect x="122" y="72" width="38" height="90" rx="8" fill="#dc2626" stroke="#991b1b" stroke-width="2.2"/>
      <rect x="164" y="72" width="36" height="72" rx="8" fill="#f87171" stroke="#991b1b" stroke-width="2.2"/>
      <line x1="128" y1="162" x2="128" y2="178" stroke="#991b1b" stroke-width="2.5"/>
      <line x1="140" y1="162" x2="140" y2="178" stroke="#991b1b" stroke-width="2.5"/>
      <line x1="152" y1="162" x2="152" y2="178" stroke="#991b1b" stroke-width="2.5"/>
      ${pill(18, 16, 106, "围巾 Scarf", "#b91c1c", "#ffffff")}
    `, "#fef2f2", "#fee2e2");
  }

  function noodlesScene() {
    return box(`
      <path d="M74 102 C74 156, 246 156, 246 102 Z" fill="#0284c7" stroke="#0369a1" stroke-width="2.5"/>
      <ellipse cx="160" cy="102" rx="86" ry="20" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
      <path d="M96 100 Q120 82 146 100 Q172 82 198 100 Q214 90 226 100" fill="none" stroke="#d97706" stroke-width="4"/>
      <path d="M108 108 Q138 92 168 108 Q194 94 218 108" fill="none" stroke="#eab308" stroke-width="3.5"/>
      <line x1="184" y1="34" x2="254" y2="96" stroke="#78350f" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="196" y1="26" x2="262" y2="88" stroke="#78350f" stroke-width="4.5" stroke-linecap="round"/>
      ${pill(18, 16, 114, "面条 Noodles", "#b45309", "#fffbeb")}
    `, "#fffbeb", "#fef3c7");
  }

  function picnicScene() {
    return box(`
      <rect x="0" y="114" width="320" height="86" fill="#86efac"/>
      <polygon points="54,174 102,124 226,124 274,174" fill="#ffffff" stroke="#ef4444" stroke-width="2.5"/>
      <line x1="120" y1="124" x2="100" y2="174" stroke="#fca5a5" stroke-width="3"/>
      <line x1="164" y1="124" x2="164" y2="174" stroke="#fca5a5" stroke-width="3"/>
      <line x1="208" y1="124" x2="228" y2="174" stroke="#fca5a5" stroke-width="3"/>
      <rect x="132" y="106" width="52" height="34" rx="6" fill="#d97706" stroke="#78350f" stroke-width="2"/>
      <path d="M140 106 C140 86, 176 86, 176 106" fill="none" stroke="#78350f" stroke-width="3.5"/>
      <circle cx="106" cy="148" r="9" fill="#ef4444"/><circle cx="212" cy="148" r="9" fill="#facc15"/>
      ${person(74, 72, "#3b82f6", "#1e293b", 0.72, false)}
      ${person(244, 72, "#ec4899", "#1e293b", 0.72, true)}
      ${pill(94, 14, 132, "户外野餐 · Picnic", "#15803d", "#ffffff")}
    `, "#e0f2fe", "#dcfce7");
  }

  function hairPortrait(name, isLong, glasses) {
    return box(`
      <circle cx="160" cy="84" r="38" fill="#fed7aa" stroke="#ea580c" stroke-width="1.5"/>
      ${isLong
        ? `<path d="M114 90 C114 32, 206 32, 206 90 L212 158 L192 146 L192 78 C178 60, 142 60, 128 78 L128 146 L108 158 Z" fill="#1e293b"/>`
        : `<path d="M116 86 C116 34, 204 34, 204 86 L204 106 L190 100 L190 74 C174 58, 146 58, 130 74 L130 100 L116 106 Z" fill="#1e293b"/>`}
      <circle cx="146" cy="84" r="3.5" fill="#0f172a"/><circle cx="174" cy="84" r="3.5" fill="#0f172a"/>
      ${glasses ? `<circle cx="146" cy="84" r="11" fill="none" stroke="#0f172a" stroke-width="2.4"/><circle cx="174" cy="84" r="11" fill="none" stroke="#0f172a" stroke-width="2.4"/><line x1="157" y1="84" x2="163" y2="84" stroke="#0f172a" stroke-width="2.2"/>` : ""}
      <path d="M150 102 Q160 110 170 102" fill="none" stroke="#9a3412" stroke-width="2.4" stroke-linecap="round"/>
      <rect x="122" y="128" width="76" height="54" rx="16" fill="#3b82f6"/>
      ${pill(204, 162, 96, name, "#1d4ed8", "#ffffff")}
    `, "#fdf2f8", "#eff6ff");
  }

  // ==================== 一、2026 济南中考真题（5图） ====================
  I["zk26-76"] = box(`
    <rect x="14" y="16" width="292" height="126" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
    <line x1="28" y1="30" x2="292" y2="30" stroke="#64748b" stroke-width="3"/>
    <circle cx="72" cy="46" r="7" fill="none" stroke="#475569" stroke-width="2"/><circle cx="136" cy="46" r="7" fill="none" stroke="#475569" stroke-width="2"/><circle cx="200" cy="46" r="7" fill="none" stroke="#475569" stroke-width="2"/>
    <rect x="34" y="114" width="110" height="16" rx="4" fill="#38bdf8"/>
    ${person(92, 68, "#3b82f6", "#1e293b", 0.82, false)}
    ${person(222, 66, "#a855f7", "#cbd5e1", 0.85, true)}
    <line x1="244" y1="98" x2="252" y2="144" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>
    <path d="M118 96 L156 96 M148 90 L158 96 L148 102" fill="none" stroke="#16a34a" stroke-width="2.8" stroke-linecap="round"/>
    ${pill(74, 158, 172, "On the subway · 地铁让座", "#0369a1", "#ffffff")}
  `, "#f0f9ff", "#e0f2fe");

  I["zk26-77"] = box(`
    <ellipse cx="166" cy="112" rx="64" ry="42" fill="#94a3b8" stroke="#475569" stroke-width="2.2"/>
    <circle cx="106" cy="96" r="28" fill="#94a3b8" stroke="#475569" stroke-width="2.2"/>
    <ellipse cx="122" cy="96" rx="18" ry="24" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
    <path d="M84 106 Q62 126 78 144" fill="none" stroke="#64748b" stroke-width="12" stroke-linecap="round"/>
    <path d="M90 112 Q74 118 68 110" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
    <circle cx="96" cy="90" r="3" fill="#0f172a"/>
    <rect x="116" y="142" width="18" height="36" rx="5" fill="#64748b"/><rect x="148" y="146" width="18" height="32" rx="5" fill="#64748b"/>
    <rect x="192" y="142" width="18" height="36" rx="5" fill="#64748b"/>
    ${pill(18, 16, 128, "大象 · Elephant", "#475569", "#ffffff")}
  `, "#f0fdf4", "#dcfce7");

  I["zk26-78"] = box(`
    <rect x="20" y="148" width="280" height="16" rx="4" fill="#d97706"/>
    ${person(96, 66, "#ec4899", "#1e293b", 0.9, true)}
    <!-- 正在制作红灯笼 -->
    <ellipse cx="212" cy="98" rx="34" ry="28" fill="#ef4444" stroke="#991b1b" stroke-width="2.2"/>
    <rect x="198" y="64" width="28" height="8" rx="2" fill="#facc15"/><rect x="198" y="124" width="28" height="8" rx="2" fill="#facc15"/>
    <line x1="212" y1="132" x2="212" y2="152" stroke="#dc2626" stroke-width="4"/>
    ${pill(18, 16, 114, "Lucy · 做灯笼", "#dc2626", "#ffffff")}
  `, "#fef2f2", "#fee2e2");

  I["zk26-79"] = box(`
    <rect x="0" y="144" width="320" height="56" fill="#bef264"/>
    <line x1="16" y1="108" x2="304" y2="108" stroke="#b45309" stroke-width="4"/>
    <line x1="40" y1="90" x2="40" y2="146" stroke="#b45309" stroke-width="6"/><line x1="280" y1="90" x2="280" y2="146" stroke="#b45309" stroke-width="6"/>
    ${person(90, 68, "#2563eb", "#1e293b", 0.9, false)}
    <!-- 小鸭群 -->
    <g fill="#facc15" stroke="#ca8a04" stroke-width="1.6">
      <ellipse cx="176" cy="154" rx="16" ry="10"/><circle cx="164" cy="142" r="8"/>
      <ellipse cx="224" cy="158" rx="16" ry="10"/><circle cx="212" cy="146" r="8"/>
      <ellipse cx="268" cy="152" rx="15" ry="9"/><circle cx="256" cy="141" r="7.5"/>
    </g>
    ${pill(18, 16, 126, "Yaming · 喂鸭子", "#15803d", "#ffffff")}
  `, "#fefce8", "#ecfccb");

  I["zk26-80"] = box(`
    <rect x="0" y="114" width="320" height="86" fill="#38bdf8"/>
    <path d="M18 156 Q80 144 140 156 Q200 144 260 156 Q290 150 310 156" fill="none" stroke="#e0f2fe" stroke-width="3"/>
    <!-- 龙舟竞渡 -->
    <path d="M46 122 L248 122 L268 106 L236 138 L64 138 Z" fill="#dc2626" stroke="#991b1b" stroke-width="2"/>
    <circle cx="52" cy="112" r="14" fill="#f59e0b" stroke="#b91c1c" stroke-width="2"/>
    <circle cx="102" cy="110" r="7" fill="#fed7aa"/><circle cx="136" cy="110" r="7" fill="#fed7aa"/>
    <circle cx="170" cy="110" r="7" fill="#fed7aa"/><circle cx="204" cy="110" r="7" fill="#fed7aa"/>
    <line x1="102" y1="118" x2="94" y2="146" stroke="#78350f" stroke-width="3"/><line x1="136" y1="118" x2="128" y2="146" stroke="#78350f" stroke-width="3"/>
    <line x1="170" y1="118" x2="162" y2="146" stroke="#78350f" stroke-width="3"/><line x1="204" y1="118" x2="196" y2="146" stroke="#78350f" stroke-width="3"/>
    ${pill(84, 16, 152, "龙舟赛 · Dragon Boats", "#b91c1c", "#ffffff")}
  `, "#e0f2fe", "#bae6fd");

  // ==================== 二、2025 济南中考真题（复用/新建5图） ====================
  I["zk25-76"] = I["yijia9-76"];
  I["zk25-77"] = I["yijia9-77"];
  I["zk25-78"] = I["yijia9-78"];
  I["zk25-79"] = I["yijia9-79"];
  I["zk25-80"] = box(`
    <!-- 非遗布老虎 -->
    <ellipse cx="168" cy="126" rx="56" ry="34" fill="#f59e0b" stroke="#92400e" stroke-width="2.5"/>
    <circle cx="114" cy="108" r="32" fill="#f59e0b" stroke="#92400e" stroke-width="2.5"/>
    <circle cx="94" cy="82" r="10" fill="#ef4444"/><circle cx="134" cy="82" r="10" fill="#ef4444"/>
    <text x="114" y="102" text-anchor="middle" font-family="SimHei" font-size="18" font-weight="900" fill="#0f172a">王</text>
    <circle cx="102" cy="112" r="4.5" fill="#0f172a"/><circle cx="126" cy="112" r="4.5" fill="#0f172a"/>
    <path d="M160 100 L166 130 M180 96 L186 132 M200 102 L204 130" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>
    <rect x="116" y="152" width="18" height="24" rx="6" fill="#dc2626"/><rect x="192" y="152" width="18" height="24" rx="6" fill="#dc2626"/>
    ${pill(174, 18, 128, "布老虎 · Cloth Tiger", "#b45309", "#ffffff")}
  `, "#fffbeb", "#fef3c7");

  // ==================== 三、2024 济南中考真题（5图） ====================
  I["zk24-76"] = box(`
    <!-- 窗框望向东方明珠塔 -->
    <rect x="20" y="16" width="280" height="168" rx="8" fill="#bae6fd" stroke="#78350f" stroke-width="6"/>
    <line x1="160" y1="16" x2="160" y2="184" stroke="#78350f" stroke-width="4"/>
    <line x1="20" y1="100" x2="300" y2="100" stroke="#78350f" stroke-width="4"/>
    <rect x="24" y="148" width="272" height="32" fill="#38bdf8"/>
    <!-- 东方明珠塔 -->
    <line x1="160" y1="26" x2="160" y2="152" stroke="#e11d48" stroke-width="4"/>
    <line x1="160" y1="126" x2="136" y2="154" stroke="#64748b" stroke-width="3"/><line x1="160" y1="126" x2="184" y2="154" stroke="#64748b" stroke-width="3"/>
    <circle cx="160" cy="116" r="14" fill="#fb7185" stroke="#be123c" stroke-width="2"/>
    <circle cx="160" cy="68" r="10" fill="#fb7185" stroke="#be123c" stroke-width="2"/>
    <circle cx="160" cy="44" r="5" fill="#f43f5e"/>
    ${pill(18, 152, 134, "东方明珠塔", "#be123c", "#ffffff")}
  `, "#e0f2fe", "#dbeafe");

  I["zk24-77"] = box(`
    ${person(96, 68, "#10b981", "#1e293b", 0.95, true)}
    <!-- 画架与画布 -->
    <line x1="210" y1="36" x2="176" y2="178" stroke="#78350f" stroke-width="5"/>
    <line x1="210" y1="36" x2="244" y2="178" stroke="#78350f" stroke-width="5"/>
    <rect x="174" y="48" width="76" height="68" rx="4" fill="#ffffff" stroke="#92400e" stroke-width="2.5"/>
    <circle cx="200" cy="72" r="10" fill="#facc15"/><polygon points="180,112 206,82 244,112" fill="#22c55e"/>
    ${pill(18, 16, 114, "美术室 · 画画", "#047857", "#ffffff")}
  `, "#f0fdf4", "#dcfce7");

  I["zk24-78"] = box(`
    <rect x="76" y="42" width="168" height="114" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="2.5"/>
    <line x1="160" y1="42" x2="160" y2="156" stroke="#94a3b8" stroke-width="2"/>
    <rect x="92" y="56" width="54" height="18" rx="4" fill="#dbeafe"/>
    <text x="119" y="69" text-anchor="middle" font-family="Arial" font-size="10" font-weight="800" fill="#1d4ed8">ENGLISH</text>
    <line x1="92" y1="88" x2="146" y2="88" stroke="#64748b" stroke-width="2"/><line x1="92" y1="104" x2="142" y2="104" stroke="#94a3b8" stroke-width="2"/>
    <rect x="174" y="56" width="54" height="44" rx="4" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>
    <line x1="174" y1="114" x2="228" y2="114" stroke="#64748b" stroke-width="2"/><line x1="174" y1="130" x2="220" y2="130" stroke="#94a3b8" stroke-width="2"/>
    ${pill(94, 166, 132, "英语杂志", "#0369a1", "#ffffff")}
  `, "#eff6ff", "#dbeafe");

  I["zk24-79"] = box(`
    <rect x="18" y="108" width="284" height="58" rx="6" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
    <rect x="44" y="92" width="60" height="16" rx="3" fill="#facc15"/><rect x="128" y="92" width="60" height="16" rx="3" fill="#4ade80"/><rect x="212" y="92" width="60" height="16" rx="3" fill="#fb7185"/>
    ${person(92, 62, "#3b82f6", "#1e293b", 0.85, false)}
    ${person(216, 62, "#0ea5e9", "#1e293b", 0.85, true)}
    ${pill(72, 16, 176, "学校餐厅 · School Dining Hall", "#0369a1", "#ffffff")}
  `, "#f8fafc", "#e2e8f0");

  I["zk24-80"] = box(`
    <rect x="48" y="64" width="224" height="114" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2.2"/>
    <polygon points="36,64 160,20 284,64" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
    <rect x="168" y="106" width="64" height="72" rx="4" fill="#ffffff" stroke="#92400e" stroke-width="2"/>
    <rect x="64" y="80" width="30" height="82" rx="4" fill="#ffffff" stroke="#b45309" stroke-width="1.8"/>
    <text x="79" y="102" text-anchor="middle" font-family="Microsoft YaHei" font-size="14" font-weight="900" fill="#92400e">敬</text>
    <text x="79" y="126" text-anchor="middle" font-family="Microsoft YaHei" font-size="14" font-weight="900" fill="#92400e">老</text>
    <text x="79" y="150" text-anchor="middle" font-family="Microsoft YaHei" font-size="14" font-weight="900" fill="#92400e">院</text>
    ${person(132, 120, "#3b82f6", "#1e293b", 0.72, false)}
    ${person(254, 120, "#ec4899", "#1e293b", 0.72, true)}
  `, "#fffbeb", "#fef3c7");

  // ==================== 四、2023 济南中考真题（5图） ====================
  I["zk23-76"] = box(`
    <!-- 医生与病床 -->
    <rect x="148" y="114" width="144" height="36" rx="6" fill="#ffffff" stroke="#64748b" stroke-width="2"/>
    <circle cx="176" cy="104" r="14" fill="#fed7aa"/>
    <rect x="192" y="102" width="88" height="24" rx="8" fill="#bae6fd"/>
    ${person(88, 66, "#ffffff", "#1e293b", 0.98, false)}
    <rect x="82" y="96" width="12" height="12" fill="#ef4444"/><rect x="85" y="93" width="6" height="18" fill="#ef4444"/>
    ${pill(18, 16, 114, "医生 · Doctor", "#dc2626", "#ffffff")}
  `, "#eff6ff", "#dbeafe");

  I["zk23-77"] = box(`
    <polygon points="0,200 180,200 120,30 0,30" fill="#94a3b8" stroke="#475569" stroke-width="2"/>
    <line x1="126" y1="22" x2="154" y2="176" stroke="#f59e0b" stroke-width="3" stroke-dasharray="6 3"/>
    ${person(158, 76, "#ef4444", "#1e293b", 0.88, true)}
    ${pill(186, 18, 118, "Cindy · 攀岩/爬山", "#b91c1c", "#ffffff")}
  `, "#e0f2fe", "#f1f5f9");

  I["zk23-78"] = box(`
    <!-- 学校 — 2 kilometers — 书店 -->
    <rect x="24" y="108" width="88" height="62" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
    <text x="68" y="144" text-anchor="middle" font-family="Microsoft YaHei" font-size="14" font-weight="800" fill="#92400e">学校</text>
    <rect x="208" y="34" width="88" height="58" rx="6" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
    <text x="252" y="68" text-anchor="middle" font-family="Microsoft YaHei" font-size="14" font-weight="800" fill="#1d4ed8">书店</text>
    <line x1="112" y1="124" x2="208" y2="72" stroke="#dc2626" stroke-width="3" stroke-dasharray="6 4"/>
    ${pill(104, 80, 112, "2 kilometers", "#dc2626", "#ffffff")}
  `, "#f8fafc", "#eef2ff");

  I["zk23-79"] = box(`
    <ellipse cx="160" cy="142" rx="108" ry="30" fill="#ffffff" stroke="#94a3b8" stroke-width="2.5"/>
    <polygon points="102,134 142,68 182,134" fill="#16a34a" stroke="#14532d" stroke-width="2.5"/>
    <line x1="122" y1="100" x2="162" y2="100" stroke="#fef08a" stroke-width="3"/>
    <polygon points="154,140 192,78 230,140" fill="#22c55e" stroke="#14532d" stroke-width="2.5"/>
    <line x1="172" y1="108" x2="212" y2="108" stroke="#fef08a" stroke-width="3"/>
    ${pill(94, 18, 132, "粽子 · Zongzi", "#15803d", "#ffffff")}
  `, "#f0fdf4", "#dcfce7");

  I["zk23-80"] = box(`
    <!-- 奥运五环 + the 2024 Olympics -->
    <g fill="none" stroke-width="5.5">
      <circle cx="96" cy="78" r="24" stroke="#0284c7"/>
      <circle cx="160" cy="78" r="24" stroke="#0f172a"/>
      <circle cx="224" cy="78" r="24" stroke="#dc2626"/>
      <circle cx="128" cy="104" r="24" stroke="#eab308"/>
      <circle cx="192" cy="104" r="24" stroke="#16a34a"/>
    </g>
    ${pill(72, 152, 176, "the 2024 Olympics", "#0f172a", "#ffffff")}
  `, "#ffffff", "#f1f5f9");

  // ==================== 五、2022 济南中考真题（5图） ====================
  I["zk22-91"] = box(`
    <g transform="translate(96,36) rotate(-8)">
      <rect x="0" y="0" width="114" height="132" rx="10" fill="#1e293b" stroke="#0f172a" stroke-width="3"/>
      <rect x="10" y="10" width="10" height="112" fill="#475569"/>
      <rect x="96" y="54" width="22" height="22" rx="4" fill="#f59e0b"/>
      <text x="64" y="72" text-anchor="middle" font-family="Microsoft YaHei" font-size="14" font-weight="800" fill="#ffffff">笔记本</text>
    </g>
    ${pill(18, 16, 108, "黑色笔记本", "#0f172a", "#ffffff")}
  `, "#f8fafc", "#e2e8f0");

  I["zk22-92"] = box(`
    <rect x="0" y="138" width="320" height="62" fill="#38bdf8"/>
    <rect x="0" y="122" width="124" height="78" rx="14" fill="#86efac"/>
    ${person(74, 72, "#f97316", "#1e293b", 0.9, false)}
    <line x1="92" y1="100" x2="232" y2="54" stroke="#78350f" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="232" y1="54" x2="232" y2="156" stroke="#64748b" stroke-width="1.6"/>
    <ellipse cx="232" cy="158" rx="18" ry="5" fill="none" stroke="#ffffff" stroke-width="2"/>
    ${pill(194, 16, 110, "钓鱼 Fishing", "#0369a1", "#ffffff")}
  `, "#e0f2fe", "#bae6fd");

  I["zk22-93"] = box(`
    <!-- 左小杯、右大杯 -->
    <rect x="64" y="96" width="54" height="66" rx="8" fill="#cbd5e1" stroke="#475569" stroke-width="2.2"/>
    <path d="M118 110 C138 110, 138 144, 118 144" fill="none" stroke="#475569" stroke-width="5"/>
    <rect x="166" y="56" width="76" height="106" rx="10" fill="#64748b" stroke="#1e293b" stroke-width="2.5"/>
    <path d="M242 78 C272 78, 272 134, 242 134" fill="none" stroke="#1e293b" stroke-width="6"/>
    ${pill(18, 16, 138, "两只杯子（左小右大）", "#334155", "#ffffff")}
  `, "#f8fafc", "#e2e8f0");

  I["zk22-94"] = box(`
    ${person(108, 72, "#ec4899", "#1e293b", 0.95, true)}
    ${person(212, 72, "#3b82f6", "#334155", 0.95, true)}
    <line x1="126" y1="112" x2="194" y2="112" stroke="#fed7aa" stroke-width="8" stroke-linecap="round"/>
    ${pill(68, 16, 78, "Gina", "#be185d", "#ffffff")}
    ${pill(174, 16, 78, "Lily", "#1d4ed8", "#ffffff")}
  `, "#fdf2f8", "#eff6ff");

  I["zk22-95"] = box(`
    <!-- 游乐场摩天轮 -->
    <circle cx="160" cy="96" r="56" fill="none" stroke="#0284c7" stroke-width="4"/>
    <line x1="160" y1="40" x2="160" y2="152" stroke="#94a3b8" stroke-width="2"/><line x1="104" y1="96" x2="216" y2="96" stroke="#94a3b8" stroke-width="2"/>
    <line x1="160" y1="96" x2="120" y2="178" stroke="#475569" stroke-width="5"/><line x1="160" y1="96" x2="200" y2="178" stroke="#475569" stroke-width="5"/>
    <rect x="152" y="32" width="16" height="14" rx="3" fill="#ef4444"/><rect x="208" y="88" width="16" height="14" rx="3" fill="#f59e0b"/><rect x="96" y="88" width="16" height="14" rx="3" fill="#22c55e"/>
    ${pill(18, 14, 114, "游乐场", "#0369a1", "#ffffff")}
  `, "#e0f2fe", "#fef3c7");

  // ==================== 六、2026 各区一模（9区 × 5 = 45图） ====================
  // 历下一模
  I["ym-lx-76"] = box(`
    <rect x="52" y="54" width="216" height="122" rx="6" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/>
    <rect x="96" y="26" width="128" height="30" rx="6" fill="#0284c7"/>
    <text x="160" y="46" text-anchor="middle" font-family="Microsoft YaHei" font-size="14" font-weight="800" fill="#ffffff">图书馆 Library</text>
    <rect x="132" y="120" width="56" height="56" rx="4" fill="#ffffff" stroke="#0369a1" stroke-width="2"/>
    <rect x="70" y="74" width="38" height="32" rx="3" fill="#ffffff"/><rect x="212" y="74" width="38" height="32" rx="3" fill="#ffffff"/>
  `, "#eff6ff", "#dbeafe");
  I["ym-lx-77"] = I["yijia9-79"];
  I["ym-lx-78"] = plantingTreeScene(1);
  I["ym-lx-79"] = box(`
    ${person(88, 68, "#8b5cf6", "#1e293b", 0.9, true)}
    <rect x="156" y="40" width="114" height="92" rx="6" fill="#ffffff" stroke="#78350f" stroke-width="3"/>
    <!-- 画布上的一匹白马剪影 -->
    <ellipse cx="216" cy="90" rx="26" ry="14" fill="#cbd5e1" stroke="#475569" stroke-width="1.8"/>
    <circle cx="192" cy="74" r="10" fill="#cbd5e1" stroke="#475569" stroke-width="1.8"/>
    <line x1="198" y1="102" x2="196" y2="122" stroke="#475569" stroke-width="4"/><line x1="234" y1="102" x2="236" y2="122" stroke="#475569" stroke-width="4"/>
    ${pill(18, 160, 120, "Lisa · 画马", "#6d28d9", "#ffffff")}
  `, "#faf5ff", "#f3e8ff");
  I["ym-lx-80"] = greatWallScene("长城 · 2000+ years");

  // 市中一模
  I["ym-sz-76"] = box(`
    <rect x="18" y="24" width="284" height="152" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
    <g font-family="Arial" text-anchor="middle" font-weight="800">
      <text x="58" y="52" font-size="13" fill="#475569">THU</text><text x="58" y="156" font-size="14" fill="#0f172a">20°</text>
      <text x="126" y="52" font-size="13" fill="#475569">FRI</text><text x="126" y="156" font-size="14" fill="#0f172a">22°</text>
      <rect x="164" y="30" width="66" height="140" rx="8" fill="#dbeafe"/>
      <text x="197" y="52" font-size="13" fill="#1d4ed8">SAT</text><text x="197" y="156" font-size="14" fill="#1d4ed8">18°</text>
      <text x="266" y="52" font-size="13" fill="#475569">SUN</text><text x="266" y="156" font-size="14" fill="#0f172a">15°</text>
    </g>
    <!-- 图标：多云、晴、周六下雨！、多云 -->
    <circle cx="58" cy="96" r="16" fill="#cbd5e1"/>
    <circle cx="126" cy="96" r="16" fill="#facc15"/>
    <circle cx="197" cy="88" r="16" fill="#64748b"/>
    <line x1="186" y1="110" x2="180" y2="126" stroke="#0284c7" stroke-width="3"/><line x1="198" y1="110" x2="192" y2="126" stroke="#0284c7" stroke-width="3"/><line x1="210" y1="110" x2="204" y2="126" stroke="#0284c7" stroke-width="3"/>
    <circle cx="266" cy="96" r="16" fill="#cbd5e1"/>
  `, "#eff6ff", "#dbeafe");

  I["ym-sz-77"] = box(`
    <rect x="16" y="160" width="288" height="20" rx="5" fill="#e2e8f0"/>
    <!-- 家用机器人吸尘扫地 -->
    <rect x="86" y="42" width="52" height="42" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
    <circle cx="102" cy="62" r="5" fill="#0284c7"/><circle cx="122" cy="62" r="5" fill="#0284c7"/>
    <rect x="92" y="88" width="40" height="48" rx="8" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>
    <line x1="132" y1="104" x2="210" y2="154" stroke="#334155" stroke-width="5" stroke-linecap="round"/>
    <rect x="196" y="148" width="46" height="14" rx="5" fill="#ef4444"/>
    ${pill(168, 18, 134, "机器人打扫地板", "#0369a1", "#ffffff")}
  `, "#f0f9ff", "#e0f2fe");

  I["ym-sz-78"] = box(`
    <rect x="34" y="28" width="252" height="144" rx="12" fill="#ffffff" stroke="#ef4444" stroke-width="3"/>
    <rect x="34" y="28" width="252" height="34" rx="10" fill="#ef4444"/>
    <text x="160" y="50" text-anchor="middle" font-family="Microsoft YaHei" font-size="14" font-weight="800" fill="#ffffff">🎬 淘票票 · 电影票</text>
    <text x="160" y="96" text-anchor="middle" font-family="Arial, Microsoft YaHei" font-size="22" font-weight="900" fill="#0f172a">时间：19:30</text>
    <text x="160" y="128" text-anchor="middle" font-family="Microsoft YaHei" font-size="16" font-weight="800" fill="#dc2626">2号厅 · 6排06座</text>
  `, "#fef2f2", "#fee2e2");

  I["ym-sz-79"] = box(`
    <rect x="86" y="20" width="148" height="162" rx="10" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/>
    <line x1="86" y1="88" x2="234" y2="88" stroke="#0369a1" stroke-width="2.5"/>
    <rect x="98" y="34" width="124" height="44" rx="4" fill="#ffffff"/>
    <rect x="98" y="100" width="124" height="70" rx="4" fill="#ffffff"/>
    <circle cx="122" cy="126" r="10" fill="#ef4444"/><rect x="148" y="110" width="20" height="32" rx="3" fill="#38bdf8"/><circle cx="192" cy="128" r="10" fill="#22c55e"/>
    ${pill(14, 16, 86, "冰箱 1913", "#0369a1", "#ffffff")}
  `, "#f0f9ff", "#e0f2fe");

  I["ym-sz-80"] = box(`
    <!-- 手提包里露出护照 -->
    <rect x="82" y="76" width="156" height="98" rx="14" fill="#d97706" stroke="#78350f" stroke-width="2.5"/>
    <path d="M122 76 C122 40, 198 40, 198 76" fill="none" stroke="#78350f" stroke-width="6"/>
    <rect x="132" y="36" width="64" height="72" rx="6" fill="#991b1b" stroke="#450a0a" stroke-width="2"/>
    <text x="164" y="64" text-anchor="middle" font-family="Arial" font-size="10.5" font-weight="800" fill="#fde047">PASSPORT</text>
    <text x="164" y="84" text-anchor="middle" font-family="Microsoft YaHei" font-size="11" font-weight="800" fill="#fde047">护照</text>
  `, "#fffbeb", "#fef3c7");

  // 历城一模
  I["ym-lc-76"] = box(`
    ${person(144, 68, "#3b82f6", "#1e293b", 1.1, false)}
    <circle cx="144" cy="124" r="16" fill="#fca5a5" opacity="0.7"/>
    <path d="M116 116 Q144 134 172 116" fill="none" stroke="#fed7aa" stroke-width="10" stroke-linecap="round"/>
    <path d="M180 112 L198 104 L190 124 L208 120" fill="none" stroke="#dc2626" stroke-width="3"/>
    ${pill(18, 16, 134, "Tom · 胃痛/肚子痛", "#dc2626", "#ffffff")}
  `, "#fff1f2", "#ffe4e6");

  I["ym-lc-77"] = box(`
    <g stroke="#0284c7" stroke-width="2.5" stroke-linecap="round">
      <line x1="44" y1="24" x2="34" y2="56"/><line x1="94" y1="20" x2="84" y2="52"/><line x1="224" y1="24" x2="214" y2="56"/><line x1="274" y1="20" x2="264" y2="52"/>
    </g>
    <ellipse cx="160" cy="170" rx="84" ry="16" fill="#38bdf8"/>
    ${person(160, 74, "#facc15", "#eab308", 1.0, false)}
    ${pill(18, 16, 114, "雨天 · Rainy", "#0369a1", "#ffffff")}
  `, "#e0f2fe", "#bae6fd");

  I["ym-lc-78"] = box(`
    <circle cx="160" cy="100" r="56" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
    <polygon points="160,78 178,91 171,112 149,112 142,91" fill="#0f172a"/>
    <line x1="160" y1="78" x2="160" y2="46" stroke="#0f172a" stroke-width="2.5"/>
    <line x1="178" y1="91" x2="210" y2="82" stroke="#0f172a" stroke-width="2.5"/>
    <line x1="142" y1="91" x2="110" y2="82" stroke="#0f172a" stroke-width="2.5"/>
    <line x1="171" y1="112" x2="190" y2="144" stroke="#0f172a" stroke-width="2.5"/>
    <line x1="149" y1="112" x2="130" y2="144" stroke="#0f172a" stroke-width="2.5"/>
    ${pill(18, 16, 114, "足球 Football", "#0f172a", "#ffffff")}
  `, "#f0fdf4", "#dcfce7");

  I["ym-lc-79"] = box(`
    <circle cx="160" cy="86" r="52" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5"/>
    <path d="M132 62 Q156 50 176 68 Q186 88 164 102 Q142 104 134 86 Z" fill="#4ade80"/>
    <path d="M180 100 Q196 104 198 118 Q182 126 174 114 Z" fill="#22c55e"/>
    <path d="M126 140 Q160 154 194 140" fill="none" stroke="#475569" stroke-width="4"/>
    <line x1="160" y1="148" x2="160" y2="174" stroke="#475569" stroke-width="5"/>
    <rect x="122" y="172" width="76" height="12" rx="5" fill="#334155"/>
    ${pill(16, 16, 122, "地球仪 · 地理", "#0369a1", "#ffffff")}
  `, "#eff6ff", "#dbeafe");
  I["ym-lc-80"] = greatWallScene("长城 · Great Wall");

  // 天桥一模
  I["ym-tq-76"] = box(`
    <path d="M84 138 C118 164, 198 148, 224 74 C198 106, 134 118, 94 122 Z" fill="#facc15" stroke="#ca8a04" stroke-width="2.5"/>
    <path d="M104 152 C144 176, 224 156, 240 84 C214 120, 152 134, 112 138 Z" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/>
    <rect x="218" y="62" width="22" height="14" rx="4" fill="#92400e"/>
    ${pill(18, 16, 118, "香蕉 Bananas", "#ca8a04", "#ffffff")}
  `, "#fefce8", "#fef9c3");

  I["ym-tq-77"] = box(`
    <rect x="44" y="64" width="232" height="112" rx="8" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/>
    <rect x="92" y="34" width="136" height="32" rx="6" fill="#16a34a"/>
    <text x="160" y="55" text-anchor="middle" font-family="Microsoft YaHei" font-size="14" font-weight="800" fill="#ffffff">🍃 茶博物馆</text>
    <rect x="132" y="114" width="56" height="62" rx="4" fill="#ffffff" stroke="#15803d" stroke-width="2"/>
  `, "#f0fdf4", "#dcfce7");

  I["ym-tq-78"] = box(`
    ${person(88, 72, "#ef4444", "#1e293b", 0.9, false)}
    ${person(152, 72, "#ef4444", "#1e293b", 0.9, true)}
    ${person(232, 72, "#64748b", "#cbd5e1", 0.92, false)}
    ${pill(74, 14, 172, "敬老院志愿服务 · 每周六", "#dc2626", "#ffffff")}
  `, "#fff1f2", "#ffe4e6");

  I["ym-tq-79"] = box(`
    ${pill(84, 16, 152, "2024.4 — 2026.4", "#0284c7", "#ffffff")}
    <circle cx="160" cy="112" r="38" fill="#ffffff" stroke="#334155" stroke-width="2.5"/>
    <ellipse cx="122" cy="108" rx="14" ry="26" fill="#1e293b"/><ellipse cx="198" cy="108" rx="14" ry="26" fill="#1e293b"/>
    <circle cx="146" cy="106" r="5" fill="#0f172a"/><circle cx="174" cy="106" r="5" fill="#0f172a"/>
    <ellipse cx="160" cy="122" rx="8" ry="6" fill="#0f172a"/>
    <text x="160" y="176" text-anchor="middle" font-family="Microsoft YaHei" font-size="12" font-weight="800" fill="#334155">小狗（饲养已满 2 年）</text>
  `, "#eff6ff", "#dbeafe");

  I["ym-tq-80"] = box(`
    <rect x="0" y="138" width="320" height="62" fill="#38bdf8"/>
    <rect x="16" y="114" width="288" height="10" fill="#475569"/>
    <rect x="86" y="42" width="12" height="96" fill="#64748b"/><rect x="222" y="42" width="12" height="96" fill="#64748b"/>
    <line x1="92" y1="48" x2="26" y2="114" stroke="#94a3b8" stroke-width="2"/><line x1="92" y1="48" x2="154" y2="114" stroke="#94a3b8" stroke-width="2"/>
    <line x1="228" y1="48" x2="166" y2="114" stroke="#94a3b8" stroke-width="2"/><line x1="228" y1="48" x2="294" y2="114" stroke="#94a3b8" stroke-width="2"/>
    ${pill(60, 12, 200, "Jinan Yellow River Bridge", "#0369a1", "#ffffff")}
  `, "#e0f2fe", "#bae6fd");

  // 槐荫一模
  I["ym-hy-76"] = box(`
    <rect x="28" y="42" width="264" height="118" rx="14" fill="#22c55e" stroke="#15803d" stroke-width="2.5"/>
    <rect x="46" y="58" width="114" height="58" rx="6" fill="#e0f2fe" stroke="#15803d" stroke-width="1.8"/>
    <rect x="174" y="58" width="98" height="58" rx="6" fill="#e0f2fe" stroke="#15803d" stroke-width="1.8"/>
    ${person(102, 82, "#3b82f6", "#1e293b", 0.72, false)}
    <circle cx="88" cy="166" r="18" fill="#1e293b"/><circle cx="232" cy="166" r="18" fill="#1e293b"/>
    ${pill(18, 12, 114, "公交车 By Bus", "#15803d", "#ffffff")}
  `, "#f0fdf4", "#dcfce7");
  I["ym-hy-77"] = hairPortrait("Lucy", false, false);
  I["ym-hy-78"] = box(`
    ${person(96, 68, "#ffffff", "#1e293b", 0.9, true)}
    <rect x="152" y="106" width="132" height="24" rx="10" fill="#38bdf8"/>
    ${person(216, 74, "#f59e0b", "#1e293b", 0.85, true)}
    ${pill(18, 16, 122, "看牙医 Dentist", "#0284c7", "#ffffff")}
  `, "#eff6ff", "#dbeafe");
  I["ym-hy-79"] = walkingDogScene(false);
  I["ym-hy-80"] = box(`
    <rect x="22" y="20" width="184" height="160" rx="8" fill="#fffbeb" stroke="#b45309" stroke-width="2"/>
    <text x="114" y="44" text-anchor="middle" font-family="SimSun, KaiTi, serif" font-size="14" font-weight="900" fill="#78350f">如梦令 · 李清照</text>
    <text x="114" y="72" text-anchor="middle" font-family="SimSun, serif" font-size="11.5" fill="#92400e">常记溪亭日暮，</text>
    <text x="114" y="96" text-anchor="middle" font-family="SimSun, serif" font-size="11.5" fill="#92400e">沉醉不知归路。</text>
    <text x="114" y="120" text-anchor="middle" font-family="SimSun, serif" font-size="11.5" fill="#92400e">兴尽晚回舟，</text>
    <text x="114" y="144" text-anchor="middle" font-family="SimSun, serif" font-size="11.5" fill="#92400e">误入藕花深处。</text>
    <text x="114" y="168" text-anchor="middle" font-family="SimSun, serif" font-size="11.5" fill="#92400e">争渡，争渡，惊起一滩鸥鹭。</text>
    ${person(262, 76, "#fb7185", "#1e293b", 0.85, true)}
    <text x="262" y="166" text-anchor="middle" font-family="Microsoft YaHei" font-size="11.5" font-weight="800" fill="#92400e">宋词大家</text>
  `, "#fef3c7", "#fde68a");

  // 高新一模
  I["ym-gx-76"] = box(`
    <path d="M72 108 C72 42, 248 42, 248 108 Z" fill="#0284c7" stroke="#0369a1" stroke-width="2.5"/>
    <line x1="160" y1="48" x2="160" y2="164" stroke="#475569" stroke-width="4.5"/>
    <path d="M160 164 C160 180, 180 180, 180 164" fill="none" stroke="#475569" stroke-width="4.5" stroke-linecap="round"/>
    ${pill(18, 16, 118, "雨伞 Umbrella", "#0369a1", "#ffffff")}
  `, "#eff6ff", "#dbeafe");

  I["ym-gx-77"] = box(`
    <polygon points="224,26 258,58 224,90 190,58" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
    <line x1="224" y1="26" x2="224" y2="90" stroke="#fde047" stroke-width="2"/><line x1="190" y1="58" x2="258" y2="58" stroke="#fde047" stroke-width="2"/>
    <path d="M224 90 Q176 116 122 114" fill="none" stroke="#475569" stroke-width="2"/>
    ${person(96, 86, "#3b82f6", "#1e293b", 0.88, false)}
    ${pill(18, 16, 114, "放风筝 Kite", "#dc2626", "#ffffff")}
  `, "#e0f2fe", "#dbeafe");

  I["ym-gx-78"] = box(`
    <rect x="184" y="20" width="24" height="168" rx="6" fill="#92400e"/>
    <!-- 抱树考拉 -->
    <ellipse cx="152" cy="116" rx="28" ry="34" fill="#94a3b8" stroke="#475569" stroke-width="2"/>
    <circle cx="152" cy="70" r="24" fill="#94a3b8" stroke="#475569" stroke-width="2"/>
    <circle cx="126" cy="64" r="11" fill="#cbd5e1"/><circle cx="178" cy="64" r="11" fill="#cbd5e1"/>
    <ellipse cx="152" cy="74" rx="7" ry="10" fill="#1e293b"/>
    <circle cx="140" cy="68" r="2.8" fill="#0f172a"/><circle cx="164" cy="68" r="2.8" fill="#0f172a"/>
    ${pill(16, 16, 108, "考拉 Koala", "#475569", "#ffffff")}
  `, "#f0fdf4", "#dcfce7");
  I["ym-gx-79"] = violinScene("");
  I["ym-gx-80"] = I["zk22-95"];

  // 章丘一模
  I["ym-zq-76"] = box(`
    <path d="M90 38 H134 V116 L156 140 C162 152, 148 166, 134 158 L92 128 Z" fill="#94a3b8" stroke="#475569" stroke-width="2.5"/>
    <path d="M174 38 H218 V116 L240 140 C246 152, 232 166, 218 158 L176 128 Z" fill="#94a3b8" stroke="#475569" stroke-width="2.5"/>
    <rect x="90" y="38" width="44" height="16" fill="#475569"/><rect x="174" y="38" width="44" height="16" fill="#475569"/>
    ${pill(18, 16, 114, "袜子 Socks", "#334155", "#ffffff")}
  `, "#f8fafc", "#e2e8f0");

  I["ym-zq-77"] = box(`
    <rect x="148" y="114" width="144" height="66" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>
    <rect x="182" y="84" width="76" height="32" rx="6" fill="#475569"/>
    <path d="M204 76 Q210 60 204 48 M224 76 Q230 60 224 48" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
    ${person(96, 68, "#ec4899", "#1e293b", 0.95, true)}
    ${pill(18, 16, 114, "厨房做饭", "#be185d", "#ffffff")}
  `, "#fffbeb", "#fef3c7");

  I["ym-zq-78"] = box(`
    <circle cx="160" cy="84" r="36" fill="#fed7aa"/>
    <path d="M124 74 C128 40, 192 40, 196 74 Z" fill="#1e293b"/>
    <circle cx="144" cy="84" r="13" fill="#ffffff" opacity="0.65" stroke="#0f172a" stroke-width="3"/>
    <circle cx="176" cy="84" r="13" fill="#ffffff" opacity="0.65" stroke="#0f172a" stroke-width="3"/>
    <line x1="157" y1="84" x2="163" y2="84" stroke="#0f172a" stroke-width="3"/>
    <circle cx="144" cy="84" r="3" fill="#0f172a"/><circle cx="176" cy="84" r="3" fill="#0f172a"/>
    <rect x="124" y="124" width="72" height="54" rx="14" fill="#3b82f6"/>
    ${pill(18, 16, 118, "戴眼镜 Glasses", "#1d4ed8", "#ffffff")}
  `, "#eff6ff", "#dbeafe");

  I["ym-zq-79"] = box(`
    <rect x="104" y="26" width="112" height="112" rx="28" fill="#0284c7" stroke="#0369a1" stroke-width="3"/>
    ${person(160, 74, "#38bdf8", "#1e293b", 0.85, true)}
    ${pill(104, 152, 112, "An app", "#0369a1", "#ffffff")}
  `, "#f0f9ff", "#e0f2fe");
  I["ym-zq-80"] = scarfScene();

  // 平阴一模
  I["ym-py-76"] = toothacheScene("");
  I["ym-py-77"] = box(`
    <path d="M104 34 L138 22 L160 36 L182 22 L216 34 L244 74 L222 90 L204 68 L204 134 L116 134 L116 68 L98 90 L76 74 Z" fill="#ffffff" stroke="#0284c7" stroke-width="2.5"/>
    <line x1="160" y1="36" x2="160" y2="134" stroke="#94a3b8" stroke-width="1.8"/>
    <!-- 两朵蓬松棉花 -->
    <circle cx="122" cy="166" r="14" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/><circle cx="136" cy="162" r="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
    <circle cx="192" cy="166" r="14" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/><circle cx="206" cy="162" r="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
    ${pill(16, 16, 112, "纯棉衬衫", "#0369a1", "#ffffff")}
  `, "#eff6ff", "#dbeafe");

  I["ym-py-78"] = box(`
    <rect x="24" y="42" width="118" height="122" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>
    <rect x="20" y="34" width="126" height="12" rx="4" fill="#0284c7"/>
    ${person(82, 86, "#ec4899", "#1e293b", 0.85, true)}
    <rect x="176" y="76" width="126" height="80" rx="10" fill="#22c55e" stroke="#15803d" stroke-width="2.2"/>
    <rect x="188" y="88" width="44" height="32" rx="4" fill="#e0f2fe"/><rect x="242" y="88" width="46" height="32" rx="4" fill="#e0f2fe"/>
    <circle cx="208" cy="160" r="14" fill="#1e293b"/><circle cx="272" cy="160" r="14" fill="#1e293b"/>
    ${pill(174, 16, 126, "等公交 Wait for bus", "#15803d", "#ffffff")}
  `, "#f0f9ff", "#e0f2fe");

  I["ym-py-79"] = box(`
    <rect x="0" y="138" width="320" height="62" fill="#38bdf8"/>
    <rect x="34" y="96" width="28" height="44" fill="#64748b"/><rect x="74" y="76" width="34" height="64" fill="#475569"/><rect x="220" y="86" width="44" height="54" fill="#64748b"/>
    <!-- 飞越长沙的飞机 -->
    <g transform="translate(132,36) rotate(-8)">
      <ellipse cx="48" cy="24" rx="44" ry="10" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
      <polygon points="36,16 56,-6 66,16" fill="#0284c7"/><polygon points="36,32 56,52 66,32" fill="#0284c7"/>
    </g>
    ${pill(18, 16, 114, "长沙 · 乘飞机", "#0369a1", "#ffffff")}
  `, "#e0f2fe", "#bae6fd");

  I["ym-py-80"] = box(`
    <line x1="16" y1="36" x2="304" y2="36" stroke="#78350f" stroke-width="6"/>
    <g>
      <ellipse cx="80" cy="86" rx="28" ry="24" fill="#ef4444" stroke="#991b1b" stroke-width="2"/><line x1="80" y1="110" x2="80" y2="142" stroke="#facc15" stroke-width="4"/>
      <ellipse cx="160" cy="96" rx="32" ry="28" fill="#dc2626" stroke="#991b1b" stroke-width="2"/><line x1="160" y1="124" x2="160" y2="162" stroke="#facc15" stroke-width="4"/>
      <ellipse cx="240" cy="86" rx="28" ry="24" fill="#ef4444" stroke="#991b1b" stroke-width="2"/><line x1="240" y1="110" x2="240" y2="142" stroke="#facc15" stroke-width="4"/>
    </g>
    ${pill(84, 164, 152, "挂红灯笼 · 迎新春", "#b91c1c", "#ffffff")}
  `, "#fef2f2", "#fee2e2");

  // 商河一模
  I["ym-sh-76"] = box(`
    <rect x="26" y="18" width="268" height="104" rx="8" fill="#0f172a" stroke="#334155" stroke-width="3"/>
    <rect x="44" y="30" width="232" height="80" rx="4" fill="#38bdf8"/>
    <text x="160" y="76" text-anchor="middle" font-family="Microsoft YaHei" font-size="16" font-weight="900" fill="#ffffff">🎬 电影院 · Cinema</text>
    <circle cx="88" cy="156" r="14" fill="#334155"/><circle cx="136" cy="156" r="14" fill="#334155"/><circle cx="184" cy="156" r="14" fill="#334155"/><circle cx="232" cy="156" r="14" fill="#334155"/>
  `, "#1e293b", "#334155");

  I["ym-sh-77"] = box(`
    ${person(160, 66, "#ffffff", "#1e293b", 1.1, false)}
    <polygon points="154,90 166,90 163,122 160,128 157,122" fill="#dc2626"/>
    ${pill(18, 16, 102, "Binbin", "#1d4ed8", "#ffffff")}
    ${pill(200, 162, 104, "校服 Uniform", "#0369a1", "#ffffff")}
  `, "#eff6ff", "#dbeafe");

  I["ym-sh-78"] = box(`
    <rect x="132" y="88" width="154" height="58" rx="14" fill="#3b82f6" stroke="#1e40af" stroke-width="2.5"/>
    <rect x="156" y="64" width="96" height="32" rx="10" fill="#bae6fd" stroke="#1e40af" stroke-width="2"/>
    <circle cx="168" cy="148" r="16" fill="#1e293b"/><circle cx="250" cy="148" r="16" fill="#1e293b"/>
    ${person(76, 74, "#f97316", "#1e293b", 0.9, false)}
    <circle cx="130" cy="96" r="8" fill="#ffffff" opacity="0.85"/><circle cx="144" cy="84" r="6" fill="#ffffff" opacity="0.85"/>
    ${pill(18, 16, 114, "洗车 Wash Car", "#0369a1", "#ffffff")}
  `, "#e0f2fe", "#dbeafe");

  I["ym-sh-79"] = box(`
    ${person(156, 72, "#10b981", "#1e293b", 1.05, true)}
    <path d="M186 58 C202 68, 204 94, 188 106" fill="none" stroke="#1e293b" stroke-width="9" stroke-linecap="round"/>
    <path d="M214 68 Q226 80 214 92 M224 60 Q240 80 224 100" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>
    ${pill(18, 16, 128, "打电话 On Phone", "#047857", "#ffffff")}
  `, "#f0fdf4", "#dcfce7");

  I["ym-sh-80"] = box(`
    <rect x="0" y="144" width="320" height="56" fill="#4ade80"/>
    ${person(96, 72, "#0284c7", "#1e293b", 0.9, false)}
    <line x1="116" y1="106" x2="188" y2="146" stroke="#334155" stroke-width="4.5"/>
    <rect x="178" y="138" width="58" height="22" rx="6" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
    <circle cx="188" cy="160" r="10" fill="#1e293b"/><circle cx="226" cy="160" r="10" fill="#1e293b"/>
    ${pill(104, 14, 112, "昨天 · 割草", "#15803d", "#ffffff")}
  `, "#f0fdf4", "#dcfce7");

  // ==================== 七、2026 各区二模（10区 × 5 = 50图） ====================
  // 历下二模
  I["em-lx-76"] = box(`
    <rect x="76" y="54" width="66" height="84" rx="22" fill="#6366f1" stroke="#3730a3" stroke-width="2.5"/>
    <rect x="134" y="88" width="22" height="28" rx="10" fill="#6366f1" stroke="#3730a3" stroke-width="2"/>
    <rect x="176" y="54" width="66" height="84" rx="22" fill="#6366f1" stroke="#3730a3" stroke-width="2.5"/>
    <rect x="162" y="88" width="22" height="28" rx="10" fill="#6366f1" stroke="#3730a3" stroke-width="2"/>
    <rect x="76" y="128" width="66" height="20" rx="5" fill="#4338ca"/><rect x="176" y="128" width="66" height="20" rx="5" fill="#4338ca"/>
    ${pill(18, 14, 114, "手套 Gloves", "#4338ca", "#ffffff")}
  `, "#eef2ff", "#e0e7ff");

  I["em-lx-77"] = box(`
    <polygon points="116,104 204,104 176,178 144,178" fill="#fbcfe8" stroke="#db2777" stroke-width="2.2"/>
    <circle cx="132" cy="84" r="18" fill="#ef4444"/><circle cx="160" cy="68" r="20" fill="#f43f5e"/><circle cx="188" cy="84" r="18" fill="#ec4899"/>
    <circle cx="146" cy="96" r="14" fill="#fb7185"/><circle cx="174" cy="96" r="14" fill="#fda4af"/>
    ${pill(18, 16, 114, "花束 Flowers", "#be185d", "#ffffff")}
  `, "#fdf2f8", "#fce7f3");

  I["em-lx-78"] = box(`
    <rect x="56" y="42" width="52" height="40" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
    <rect x="64" y="86" width="36" height="54" rx="8" fill="#38bdf8"/>
    <rect x="104" y="96" width="36" height="26" rx="4" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
    ${person(186, 108, "#f97316", "#1e293b", 0.65, false)}
    ${person(246, 108, "#ec4899", "#1e293b", 0.65, true)}
    ${pill(116, 14, 184, "机器人给孩子们讲故事", "#0369a1", "#ffffff")}
  `, "#eff6ff", "#dbeafe");

  I["em-lx-79"] = box(`
    <ellipse cx="160" cy="116" rx="88" ry="42" fill="#ffffff" stroke="#334155" stroke-width="3"/>
    <ellipse cx="160" cy="112" rx="64" ry="28" fill="#e2e8f0" stroke="#64748b" stroke-width="1.8"/>
    <circle cx="160" cy="112" r="14" fill="#0284c7"/>
    ${pill(94, 18, 132, "扫地机器人", "#0369a1", "#ffffff")}
  `, "#f8fafc", "#e2e8f0");

  I["em-lx-80"] = box(`
    <circle cx="144" cy="142" r="28" fill="none" stroke="#1e293b" stroke-width="4.5"/>
    <circle cx="248" cy="142" r="28" fill="none" stroke="#1e293b" stroke-width="4.5"/>
    <polyline points="144,142 188,104 236,104 248,142 198,142 144,142" fill="none" stroke="#ef4444" stroke-width="4"/>
    ${person(76, 86, "#3b82f6", "#1e293b", 0.9, false)}
    ${pill(18, 16, 134, "Peter · 修自行车", "#dc2626", "#ffffff")}
  `, "#fef2f2", "#fee2e2");

  // 市中二模
  I["em-sz-76"] = box(`
    <rect x="76" y="48" width="168" height="106" rx="12" fill="#92400e" stroke="#451a03" stroke-width="2.5"/>
    <rect x="92" y="64" width="60" height="36" rx="4" fill="#38bdf8"/><rect x="168" y="64" width="60" height="36" rx="4" fill="#4ade80"/>
    <line x1="160" y1="48" x2="160" y2="154" stroke="#451a03" stroke-width="2.5"/>
    ${pill(18, 14, 114, "钱包 Wallet", "#78350f", "#ffffff")}
  `, "#fffbeb", "#fef3c7");

  I["em-sz-77"] = box(`
    <!-- 大熊猫吃竹子 -->
    <ellipse cx="164" cy="128" rx="46" ry="36" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
    <circle cx="150" cy="76" r="30" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
    <circle cx="126" cy="54" r="11" fill="#0f172a"/><circle cx="174" cy="54" r="11" fill="#0f172a"/>
    <ellipse cx="138" cy="76" rx="8" ry="10" fill="#0f172a"/><ellipse cx="162" cy="76" rx="8" ry="10" fill="#0f172a"/>
    <circle cx="138" cy="74" r="2.5" fill="#ffffff"/><circle cx="162" cy="74" r="2.5" fill="#ffffff"/>
    <line x1="212" y1="32" x2="212" y2="178" stroke="#16a34a" stroke-width="8"/>
    <line x1="176" y1="100" x2="226" y2="86" stroke="#22c55e" stroke-width="5"/>
    ${pill(16, 16, 108, "熊猫吃竹子", "#15803d", "#ffffff")}
  `, "#f0fdf4", "#dcfce7");

  I["em-sz-78"] = box(`
    ${person(108, 76, "#2563eb", "#1e293b", 0.95, false)}
    <rect x="174" y="42" width="102" height="120" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="2.5"/>
    <text x="225" y="96" text-anchor="middle" font-family="Arial" font-size="34" font-weight="900" fill="#dc2626">100</text>
    <text x="225" y="132" text-anchor="middle" font-family="Microsoft YaHei" font-size="12" font-weight="800" fill="#475569">数学满分试卷</text>
    ${pill(18, 16, 114, "Xingyu · 满分", "#dc2626", "#ffffff")}
  `, "#fef2f2", "#fee2e2");

  I["em-sz-79"] = box(`
    <path d="M52 56 Q106 42 160 58 Q214 42 268 56 L274 152 Q214 140 160 154 Q106 140 46 152 Z" fill="#ffffff" stroke="#0284c7" stroke-width="2.5"/>
    <line x1="160" y1="58" x2="160" y2="154" stroke="#94a3b8" stroke-width="2"/>
    <line x1="68" y1="78" x2="142" y2="78" stroke="#64748b" stroke-width="2.5"/><line x1="68" y1="98" x2="142" y2="98" stroke="#94a3b8" stroke-width="2.5"/>
    <line x1="178" y1="78" x2="252" y2="78" stroke="#64748b" stroke-width="2.5"/><line x1="178" y1="98" x2="246" y2="98" stroke="#94a3b8" stroke-width="2.5"/>
    ${pill(86, 14, 148, "阅读中 · 读过半本", "#0369a1", "#ffffff")}
  `, "#eff6ff", "#dbeafe");

  I["em-sz-80"] = box(`
    <rect x="40" y="18" width="240" height="164" rx="12" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
    <circle cx="82" cy="50" r="8" fill="#16a34a"/><text x="104" y="55" font-family="Microsoft YaHei" font-size="13" font-weight="800" fill="#0f172a">千佛山风景名胜区</text>
    <line x1="82" y1="58" x2="82" y2="142" stroke="#0284c7" stroke-width="3" stroke-dasharray="5 4"/>
    <circle cx="82" cy="100" r="6" fill="#0284c7"/><text x="104" y="105" font-family="Microsoft YaHei" font-size="12" font-weight="700" fill="#475569">乘坐公交 · 约 24 分钟</text>
    <circle cx="82" cy="150" r="8" fill="#ef4444"/><text x="104" y="155" font-family="Microsoft YaHei" font-size="13" font-weight="800" fill="#0f172a">山东博物馆</text>
  `, "#f0f9ff", "#e0f2fe");

  // 历城二模
  I["em-lc-76"] = box(`
    ${person(160, 62, "#f472b6", "#1e293b", 0.95, true)}
    <polygon points="122,126 198,126 178,104 142,104" fill="#f9a8d4" stroke="#db2777" stroke-width="2"/>
    <text x="62" y="56" font-family="Arial" font-size="24" font-weight="800" fill="#db2777">♪</text>
    <text x="242" y="56" font-family="Arial" font-size="24" font-weight="800" fill="#db2777">♫</text>
    ${pill(196, 162, 106, "Lily · 跳舞", "#be185d", "#ffffff")}
  `, "#fdf2f8", "#fce7f3");
  I["em-lc-77"] = sweaterScene("#334155", "毛衣 Sweater");
  I["em-lc-78"] = box(`
    <rect x="136" y="118" width="154" height="62" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>
    <path d="M242 74 C242 54, 214 54, 214 78" fill="none" stroke="#475569" stroke-width="5"/>
    <line x1="214" y1="82" x2="214" y2="116" stroke="#38bdf8" stroke-width="4" stroke-dasharray="4 3"/>
    <circle cx="196" cy="110" r="16" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
    ${person(88, 68, "#f97316", "#1e293b", 0.95, true)}
    ${pill(18, 16, 122, "洗碗 Do Dishes", "#0369a1", "#ffffff")}
  `, "#eff6ff", "#dbeafe");

  I["em-lc-79"] = box(`
    ${person(126, 74, "#10b981", "#1e293b", 0.95, true)}
    <line x1="154" y1="96" x2="196" y2="70" stroke="#475569" stroke-width="4"/>
    <ellipse cx="212" cy="58" rx="18" ry="24" transform="rotate(32 212 58)" fill="none" stroke="#0284c7" stroke-width="3.5"/>
    <circle cx="256" cy="46" r="10" fill="#a3e635" stroke="#4d7c0f" stroke-width="2"/>
    ${pill(18, 16, 118, "打网球 Tennis", "#15803d", "#ffffff")}
  `, "#f0fdf4", "#dcfce7");

  I["em-lc-80"] = box(`
    <rect x="148" y="24" width="150" height="96" rx="6" fill="#14532d" stroke="#78350f" stroke-width="4"/>
    <text x="223" y="76" text-anchor="middle" font-family="Arial" font-size="20" font-weight="800" fill="#ffffff">TEACHER</text>
    ${person(88, 68, "#ffffff", "#1e293b", 0.95, true)}
    <line x1="112" y1="98" x2="176" y2="66" stroke="#b45309" stroke-width="3.5"/>
    ${pill(16, 162, 134, "教师 · Since 2016", "#15803d", "#ffffff")}
  `, "#f0fdf4", "#dcfce7");

  // 天桥二模
  I["em-tq-76"] = box(`
    <g transform="translate(112,30) rotate(22)">
      <ellipse cx="52" cy="52" rx="44" ry="48" fill="#ef4444" stroke="#991b1b" stroke-width="3"/>
      <rect x="42" y="96" width="20" height="52" rx="6" fill="#d97706" stroke="#78350f" stroke-width="2"/>
    </g>
    <circle cx="232" cy="64" r="16" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
    ${pill(16, 16, 126, "乒乓球拍 Ping-pong", "#dc2626", "#ffffff")}
  `, "#fffbeb", "#fef3c7");

  I["em-tq-77"] = box(`
    <rect x="44" y="54" width="232" height="122" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
    <rect x="86" y="24" width="148" height="34" rx="8" fill="#ef4444"/>
    <text x="160" y="47" text-anchor="middle" font-family="Arial" font-size="18" font-weight="900" fill="#ffffff">TOYS 玩具店</text>
    <circle cx="102" cy="118" r="20" fill="#f59e0b"/><circle cx="160" cy="118" r="20" fill="#3b82f6"/><circle cx="218" cy="118" r="20" fill="#22c55e"/>
  `, "#fffbeb", "#fef3c7");
  I["em-tq-78"] = soccerScene("Tom", false);

  I["em-tq-79"] = box(`
    <rect x="24" y="138" width="272" height="44" fill="#86efac"/>
    <path d="M56 154 V72 Q160 32 264 72 V154" fill="none" stroke="#15803d" stroke-width="14"/>
    <rect x="92" y="42" width="136" height="32" rx="6" fill="#16a34a"/>
    <text x="160" y="64" text-anchor="middle" font-family="Microsoft YaHei" font-size="16" font-weight="900" fill="#ffffff">泉城公园</text>
  `, "#e0f2fe", "#dcfce7");

  I["em-tq-80"] = box(`
    <rect x="38" y="18" width="244" height="134" rx="8" fill="#fffbeb" stroke="#78350f" stroke-width="3"/>
    <!-- 徐悲鸿奔马意象 -->
    <ellipse cx="162" cy="84" rx="46" ry="20" fill="#1e293b"/>
    <path d="M122 76 L104 48 L128 60 Z" fill="#0f172a"/>
    <line x1="126" y1="98" x2="98" y2="128" stroke="#0f172a" stroke-width="6" stroke-linecap="round"/>
    <line x1="196" y1="98" x2="226" y2="128" stroke="#0f172a" stroke-width="6" stroke-linecap="round"/>
    <path d="M206 78 Q232 68 242 94" fill="none" stroke="#334155" stroke-width="5"/>
    ${pill(84, 162, 152, "by Xu Beihong · 奔马图", "#78350f", "#ffffff")}
  `, "#fef3c7", "#fde68a");

  // 长清二模
  I["em-cq-76"] = box(`${clockFace(160, 100, 66, 8)}${pill(16, 14, 90, "8:00", "#dc2626", "#ffffff")}`, "#eff6ff", "#dbeafe");
  I["em-cq-77"] = plantingTreeScene(4);
  I["em-cq-78"] = box(`
    <rect x="36" y="20" width="248" height="160" rx="14" fill="#ffffff" stroke="#ec4899" stroke-width="2.5"/>
    ${person(128, 76, "#ec4899", "#1e293b", 0.9, true)}
    ${person(186, 94, "#38bdf8", "#1e293b", 0.68, false)}
    <path d="M150 44 C150 34 162 34 162 42 C162 34 174 34 174 44 C174 56 162 64 162 64 C162 64 150 56 150 44 Z" fill="#ef4444"/>
    ${pill(24, 14, 128, "母亲节快乐!", "#db2777", "#fdf2f8")}
  `, "#fdf2f8", "#fce7f3");

  I["em-cq-79"] = box(`
    <rect x="34" y="108" width="252" height="54" rx="10" fill="#bae6fd" stroke="#0284c7" stroke-width="2.2"/>
    <circle cx="90" cy="96" r="24" fill="#fed7aa"/>
    <rect x="74" y="70" width="32" height="12" rx="4" fill="#ffffff" stroke="#0284c7" stroke-width="1.8"/>
    <line x1="104" y1="104" x2="132" y2="96" stroke="#dc2626" stroke-width="3.5" stroke-linecap="round"/>
    ${pill(174, 18, 126, "Eric · 发烧生病", "#dc2626", "#ffffff")}
  `, "#fff1f2", "#ffe4e6");

  I["em-cq-80"] = box(`
    <path d="M104 38 L138 26 L160 40 L182 26 L216 38 L244 78 L222 94 L204 72 L204 162 L116 162 L116 72 L98 94 L76 78 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
    <line x1="160" y1="40" x2="160" y2="162" stroke="#0284c7" stroke-width="1.8"/>
    ${pill(184, 18, 114, "100%棉 Cotton", "#0369a1", "#ffffff")}
  `, "#eff6ff", "#dbeafe");

  // 高新二模
  I["em-gx-76"] = box(`
    <rect x="136" y="24" width="160" height="98" rx="6" fill="#14532d" stroke="#78350f" stroke-width="4"/>
    <text x="216" y="82" text-anchor="middle" font-family="Arial" font-size="32" font-weight="900" fill="#ffffff">ABC</text>
    ${person(80, 68, "#ec4899", "#1e293b", 0.95, true)}
    ${pill(16, 162, 134, "Sarah · 英语老师", "#15803d", "#ffffff")}
  `, "#f0fdf4", "#dcfce7");

  I["em-gx-77"] = box(`
    ${person(144, 62, "#22c55e", "#1e293b", 0.95, false)}
    <line x1="132" y1="122" x2="128" y2="174" stroke="#1e3a8a" stroke-width="8" stroke-linecap="round"/>
    <line x1="156" y1="122" x2="172" y2="164" stroke="#ffffff" stroke-width="12" stroke-linecap="round"/>
    <line x1="156" y1="122" x2="172" y2="164" stroke="#ef4444" stroke-width="2" stroke-dasharray="4 3"/>
    <!-- 拐杖 -->
    <line x1="100" y1="88" x2="94" y2="176" stroke="#78350f" stroke-width="5"/>
    ${pill(196, 18, 108, "Henry · 腿伤", "#dc2626", "#ffffff")}
  `, "#fff1f2", "#ffe4e6");
  I["em-gx-78"] = picnicScene();
  I["em-gx-79"] = pianoScene();
  I["em-gx-80"] = box(`
    <rect x="44" y="64" width="232" height="112" rx="8" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.5"/>
    <path d="M36 64 Q160 18 284 64 Z" fill="#2563eb"/>
    <text x="160" y="54" text-anchor="middle" font-family="Microsoft YaHei" font-size="14" font-weight="800" fill="#ffffff">体育馆 GYM</text>
    <rect x="122" y="114" width="76" height="62" rx="4" fill="#ffffff" stroke="#1d4ed8" stroke-width="2"/>
  `, "#eff6ff", "#dbeafe");

  // 槐荫二模
  I["em-hy-76"] = box(`
    <rect x="52" y="28" width="216" height="144" rx="22" fill="#ffffff" stroke="#ef4444" stroke-width="3"/>
    <text x="160" y="96" text-anchor="middle" font-family="Microsoft YaHei" font-size="34" font-weight="900" fill="#dc2626">6月1号</text>
    <text x="160" y="142" text-anchor="middle" font-family="Microsoft YaHei" font-size="16" font-weight="800" fill="#f97316">🎈 儿童节快乐 🎈</text>
  `, "#fef2f2", "#fee2e2");
  I["em-hy-77"] = soccerScene("Tom", true);

  I["em-hy-78"] = box(`
    <polygon points="116,42 204,42 192,168 128,168" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
    <polygon points="122,74 198,74 190,164 130,164" fill="#ffffff"/>
    <text x="160" y="126" text-anchor="middle" font-family="Microsoft YaHei" font-size="18" font-weight="800" fill="#0369a1">牛奶</text>
    ${pill(16, 16, 114, "一杯牛奶 Milk", "#0369a1", "#ffffff")}
  `, "#f0f9ff", "#e0f2fe");
  I["em-hy-79"] = picnicScene();

  I["em-hy-80"] = box(`
    <polygon points="36,174 148,38 242,174" fill="#64748b" stroke="#334155" stroke-width="2.5"/>
    <polygon points="148,38 172,78 128,74" fill="#e2e8f0"/>
    <line x1="264" y1="38" x2="264" y2="174" stroke="#dc2626" stroke-width="2.5"/>
    <line x1="254" y1="38" x2="274" y2="38" stroke="#dc2626" stroke-width="2.5"/>
    <line x1="254" y1="174" x2="274" y2="174" stroke="#dc2626" stroke-width="2.5"/>
    ${pill(216, 94, 88, "285m", "#dc2626", "#ffffff")}
  `, "#e0f2fe", "#f1f5f9");

  // 济阳二模
  I["em-jy-76"] = noodlesScene();
  I["em-jy-77"] = box(`
    <rect x="116" y="34" width="88" height="44" rx="14" fill="#0f172a"/>
    <circle cx="144" cy="56" r="7" fill="#38bdf8"/><circle cx="176" cy="56" r="7" fill="#38bdf8"/>
    <rect x="122" y="84" width="76" height="76" rx="14" fill="#ffffff" stroke="#0284c7" stroke-width="2.5"/>
    <circle cx="136" cy="166" r="10" fill="#334155"/><circle cx="184" cy="166" r="10" fill="#334155"/>
    ${pill(14, 16, 118, "服务机器人 Robot", "#0369a1", "#ffffff")}
  `, "#eff6ff", "#dbeafe");
  I["em-jy-78"] = box(`
    <rect x="148" y="22" width="150" height="86" rx="6" fill="#14532d" stroke="#78350f" stroke-width="4"/>
    ${person(86, 62, "#6366f1", "#1e293b", 0.9, true)}
    ${person(186, 126, "#3b82f6", "#1e293b", 0.62, false)}
    ${person(246, 126, "#ec4899", "#1e293b", 0.62, true)}
    ${pill(14, 162, 134, "Ms. Gao 授课", "#4338ca", "#ffffff")}
  `, "#eef2ff", "#e0e7ff");
  I["em-jy-79"] = scarfScene();
  I["em-jy-80"] = box(`
    <rect x="52" y="128" width="216" height="40" rx="8" fill="#d97706" stroke="#78350f" stroke-width="2.5"/>
    <!-- 菜刀与果蔬 -->
    <polygon points="94,54 196,64 190,114 94,114" fill="#cbd5e1" stroke="#334155" stroke-width="2.2"/>
    <rect x="194" y="64" width="66" height="18" rx="6" fill="#78350f"/>
    <circle cx="124" cy="126" r="14" fill="#ef4444"/><ellipse cx="174" cy="128" rx="22" ry="10" fill="#22c55e"/>
    ${pill(16, 14, 132, "切菜刀 · Knife", "#334155", "#ffffff")}
  `, "#fffbeb", "#fef3c7");

  // 章丘二模
  I["em-zq-76"] = box(`
    <!-- 新鲜蔬菜（胡萝卜与西红柿，附说明原扫描模糊已高清还原） -->
    <polygon points="84,132 162,74 176,92 94,148" fill="#f97316" stroke="#c2410c" stroke-width="2"/>
    <path d="M168 82 L188 62 M172 86 L194 78" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/>
    <circle cx="222" cy="124" r="28" fill="#ef4444" stroke="#b91c1c" stroke-width="2"/>
    <path d="M214 96 L222 104 L230 96" fill="none" stroke="#16a34a" stroke-width="4"/>
    ${pill(16, 16, 132, "新鲜蔬菜 Vegetables", "#15803d", "#ffffff")}
  `, "#f0fdf4", "#dcfce7");

  I["em-zq-77"] = box(`
    <circle cx="126" cy="68" r="28" fill="#64748b"/><circle cx="164" cy="60" r="34" fill="#475569"/><circle cx="204" cy="70" r="26" fill="#64748b"/>
    <g stroke="#0284c7" stroke-width="4" stroke-linecap="round">
      <line x1="112" y1="110" x2="100" y2="148"/><line x1="146" y1="110" x2="134" y2="148"/>
      <line x1="180" y1="110" x2="168" y2="148"/><line x1="212" y1="110" x2="200" y2="148"/>
    </g>
    ${pill(18, 16, 114, "下雨 Rainy", "#0369a1", "#ffffff")}
  `, "#e0f2fe", "#cbd5e1");

  I["em-zq-78"] = box(`
    <path d="M0 120 Q76 68 156 106 Q236 62 320 112 L320 144 L0 144 Z" fill="#4ade80"/>
    <rect x="0" y="132" width="320" height="68" fill="#38bdf8"/>
    <path d="M40 156 Q100 148 160 156 Q220 148 280 156" fill="none" stroke="#ffffff" stroke-width="2.5"/>
    ${pill(94, 16, 132, "雪野湖 · Xueye Lake", "#0369a1", "#ffffff")}
  `, "#e0f2fe", "#bae6fd");

  I["em-zq-79"] = box(`
    ${person(96, 72, "#ec4899", "#1e293b", 0.95, true)}
    <rect x="176" y="42" width="106" height="82" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
    <text x="229" y="78" text-anchor="middle" font-family="Microsoft YaHei" font-size="13" font-weight="800" fill="#38bdf8">智能门禁屏</text>
    <text x="229" y="102" text-anchor="middle" font-family="Arial" font-size="11" fill="#fde047">Smart Screen</text>
    ${pill(18, 160, 122, "妈妈呼唤 Tom", "#0284c7", "#ffffff")}
  `, "#f0f9ff", "#e0f2fe");

  I["em-zq-80"] = box(`
    <circle cx="160" cy="96" r="46" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5"/>
    <path d="M136 74 Q162 60 184 82 Q188 108 160 118 Q138 112 136 74 Z" fill="#22c55e"/>
    <path d="M84 148 Q160 182 236 148" fill="none" stroke="#fed7aa" stroke-width="14" stroke-linecap="round"/>
    ${pill(78, 12, 164, "保护地球 Protect Earth", "#15803d", "#ffffff")}
  `, "#f0fdf4", "#dcfce7");

  // 商河二模
  I["em-sh-76"] = sweaterScene("#2563eb", "蓝色毛衣 Blue");
  I["em-sh-77"] = box(`
    <circle cx="104" cy="146" r="26" fill="none" stroke="#1e293b" stroke-width="4.5"/>
    <circle cx="216" cy="146" r="26" fill="none" stroke="#1e293b" stroke-width="4.5"/>
    <polyline points="104,146 146,104 196,104 216,146 154,146 104,146" fill="none" stroke="#0284c7" stroke-width="4"/>
    ${person(156, 62, "#f97316", "#1e293b", 0.85, false)}
    ${pill(16, 16, 124, "Mike · 骑自行车", "#0369a1", "#ffffff")}
  `, "#eff6ff", "#dbeafe");
  I["em-sh-78"] = hairPortrait("Mary", true, false);
  I["em-sh-79"] = box(`
    <rect x="0" y="152" width="320" height="48" fill="#fca5a5"/>
    ${person(96, 74, "#ef4444", "#1e293b", 0.88, false)}
    ${person(222, 74, "#3b82f6", "#1e293b", 0.88, false)}
    ${pill(56, 16, 82, "Sam (领先)", "#dc2626", "#ffffff")}
    ${pill(182, 16, 82, "Tom (落后)", "#1d4ed8", "#ffffff")}
  `, "#fef2f2", "#eff6ff");
  I["em-sh-80"] = pianoScene();

  // ==================== 八、2026 三模 + 冲刺模拟（5套 × 5 = 25图） ====================
  // 历下三模
  I["sm-lx-76"] = box(`
    <rect x="42" y="96" width="236" height="72" rx="14" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.5"/>
    <rect x="58" y="64" width="204" height="44" rx="10" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2"/>
    <rect x="92" y="76" width="54" height="34" rx="3" fill="#ef4444"/><rect x="166" y="70" width="54" height="40" rx="3" fill="#22c55e"/>
    <text x="160" y="144" text-anchor="middle" font-family="Microsoft YaHei" font-size="13" font-weight="800" fill="#1e3a8a">沙发上的书 · On the sofa</text>
  `, "#eff6ff", "#dbeafe");

  I["sm-lx-77"] = box(`
    <rect x="42" y="44" width="94" height="114" rx="10" fill="#ffffff" stroke="#475569" stroke-width="2.5"/>
    <rect x="74" y="78" width="30" height="44" rx="4" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
    <text x="89" y="148" text-anchor="middle" font-family="Microsoft YaHei" font-size="11" font-weight="800" fill="#334155">关灯开关</text>
    <circle cx="228" cy="86" r="32" fill="#fef08a" stroke="#ca8a04" stroke-width="2.5"/>
    <rect x="216" y="118" width="24" height="18" rx="3" fill="#64748b"/>
    <line x1="192" y1="50" x2="264" y2="122" stroke="#dc2626" stroke-width="6" stroke-linecap="round"/>
    <line x1="264" y1="50" x2="192" y2="122" stroke="#dc2626" stroke-width="6" stroke-linecap="round"/>
  `, "#fffbeb", "#fef3c7");

  I["sm-lx-78"] = box(`
    <g transform="translate(86,58)">
      <ellipse cx="78" cy="40" rx="68" ry="18" fill="#0284c7" stroke="#0369a1" stroke-width="2.5"/>
      <polygon points="56,24 94,-10 108,24" fill="#38bdf8"/><polygon points="56,56 94,90 108,56" fill="#38bdf8"/>
      <circle cx="38" cy="40" r="8" fill="#fde047"/>
    </g>
    ${pill(18, 16, 134, "Dave · 飞行员 Pilot", "#0369a1", "#ffffff")}
  `, "#e0f2fe", "#bae6fd");
  I["sm-lx-79"] = violinScene("Lin Hui · 6年");
  I["sm-lx-80"] = box(`
    <rect x="176" y="22" width="102" height="162" rx="4" fill="#b45309" stroke="#78350f" stroke-width="3"/>
    <circle cx="192" cy="108" r="5" fill="#facc15"/>
    ${person(114, 70, "#334155", "#1e293b", 0.95, false)}
    <path d="M148 82 L172 82" stroke="#fed7aa" stroke-width="9" stroke-linecap="round"/>
    <text x="166" y="64" font-family="Arial" font-size="14" font-weight="900" fill="#dc2626">Knock!</text>
    ${pill(14, 16, 126, "进门前先敲门", "#92400e", "#ffffff")}
  `, "#fffbeb", "#fef3c7");

  // 天桥三模
  I["sm-tq-76"] = box(`
    ${person(160, 62, "#ec4899", "#1e293b", 0.95, true)}
    <path d="M124 134 C124 166, 196 166, 196 134 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>
    <circle cx="146" cy="126" r="14" fill="#fbcfe8"/><circle cx="174" cy="126" r="14" fill="#fef08a"/>
    ${pill(16, 16, 128, "吃冰淇淋 Ice cream", "#db2777", "#ffffff")}
  `, "#fdf2f8", "#fce7f3");

  I["sm-tq-77"] = box(`
    ${person(118, 72, "#2563eb", "#1e293b", 0.95, false)}
    <path d="M96 58 C96 34, 140 34, 140 58 Z" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
    <rect x="182" y="54" width="94" height="114" rx="4" fill="#94a3b8" stroke="#475569" stroke-width="2"/>
    <rect x="148" y="102" width="44" height="28" rx="3" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
    ${pill(16, 16, 134, "Bob · 工程师 Engineer", "#1d4ed8", "#ffffff")}
  `, "#eff6ff", "#dbeafe");

  I["sm-tq-78"] = box(`
    <ellipse cx="160" cy="144" rx="116" ry="32" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/>
    ${person(88, 72, "#ef4444", "#1e293b", 0.8, false)}
    ${person(160, 68, "#10b981", "#1e293b", 0.8, true)}
    ${person(232, 72, "#3b82f6", "#cbd5e1", 0.8, true)}
    <polygon points="142,144 160,118 178,144" fill="#16a34a"/>
    ${pill(82, 12, 156, "端午节全家包粽子", "#15803d", "#ffffff")}
  `, "#f0fdf4", "#dcfce7");

  I["sm-tq-79"] = box(`
    <rect x="20" y="14" width="280" height="172" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
    <text x="160" y="38" text-anchor="middle" font-family="Microsoft YaHei" font-size="13" font-weight="800" fill="#0369a1">中国主要湖泊面积对比（千米²）</text>
    <rect x="38" y="54" width="112" height="52" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
    <text x="94" y="76" text-anchor="middle" font-family="Microsoft YaHei" font-size="13" font-weight="900" fill="#1d4ed8">青海湖</text>
    <text x="94" y="96" text-anchor="middle" font-family="Arial" font-size="14" font-weight="900" fill="#dc2626">4340 km²</text>
    <rect x="170" y="54" width="112" height="52" rx="10" fill="#f1f5f9"/><text x="226" y="84" text-anchor="middle" font-family="Arial" font-size="13" font-weight="700" fill="#475569">2933 km²</text>
    <rect x="38" y="118" width="112" height="52" rx="10" fill="#f1f5f9"/><text x="94" y="148" text-anchor="middle" font-family="Arial" font-size="13" font-weight="700" fill="#475569">2432 km²</text>
    <rect x="170" y="118" width="112" height="52" rx="10" fill="#f1f5f9"/><text x="226" y="148" text-anchor="middle" font-family="Arial" font-size="13" font-weight="700" fill="#475569">2425 km²</text>
  `, "#eff6ff", "#dbeafe");

  I["sm-tq-80"] = box(`
    <rect x="44" y="84" width="112" height="84" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2.2"/>
    <polygon points="34,84 100,40 166,84" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
    <rect x="218" y="106" width="16" height="64" fill="#78350f"/>
    <circle cx="226" cy="84" r="36" fill="#22c55e"/><circle cx="202" cy="96" r="22" fill="#16a34a"/><circle cx="250" cy="96" r="22" fill="#16a34a"/>
    ${pill(18, 14, 134, "屋旁大树 · 15年前", "#15803d", "#ffffff")}
  `, "#f0fdf4", "#dcfce7");

  // 冲刺模拟（一）
  I["cc1-76"] = box(`
    <rect x="20" y="18" width="280" height="164" rx="10" fill="#ffffff" stroke="#64748b" stroke-width="2"/>
    <rect x="20" y="92" width="280" height="22" fill="#475569"/>
    <line x1="34" y1="103" x2="286" y2="103" stroke="#ffffff" stroke-width="2" stroke-dasharray="10 8"/>
    <rect x="44" y="34" width="92" height="48" rx="6" fill="#fce7f3" stroke="#db2777" stroke-width="2"/><text x="90" y="64" text-anchor="middle" font-family="Microsoft YaHei" font-size="14" font-weight="800" fill="#be185d">花店</text>
    <rect x="176" y="34" width="92" height="48" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="222" y="64" text-anchor="middle" font-family="Microsoft YaHei" font-size="14" font-weight="800" fill="#b45309">银行</text>
    <rect x="44" y="124" width="92" height="48" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="90" y="154" text-anchor="middle" font-family="Microsoft YaHei" font-size="14" font-weight="800" fill="#1d4ed8">书店</text>
  `, "#f8fafc", "#e2e8f0");

  I["cc1-77"] = box(`
    <circle cx="96" cy="134" r="32" fill="none" stroke="#1e293b" stroke-width="5"/>
    <circle cx="224" cy="134" r="32" fill="none" stroke="#1e293b" stroke-width="5"/>
    <polyline points="96,134 146,84 202,84 224,134 156,134 96,134" fill="none" stroke="#ef4444" stroke-width="4.5"/>
    <line x1="136" y1="74" x2="158" y2="74" stroke="#0f172a" stroke-width="6" stroke-linecap="round"/>
    ${pill(18, 16, 118, "自行车 Bicycle", "#dc2626", "#ffffff")}
  `, "#fef2f2", "#fee2e2");
  I["cc1-78"] = toothacheScene("Linda");
  I["cc1-79"] = noodlesScene();
  I["cc1-80"] = box(`
    <circle cx="116" cy="48" r="16" fill="#ef4444"/><circle cx="204" cy="48" r="16" fill="#ef4444"/>
    ${clockFace(160, 108, 56, 8)}
    ${pill(16, 14, 112, "闹钟 8:00 没响", "#dc2626", "#ffffff")}
  `, "#fef2f2", "#fee2e2");

  // 冲刺模拟（二）
  I["cc2-76"] = box(`
    <rect x="64" y="94" width="192" height="18" rx="4" fill="#d97706" stroke="#78350f" stroke-width="2"/>
    <line x1="82" y1="112" x2="82" y2="174" stroke="#78350f" stroke-width="7"/><line x1="238" y1="112" x2="238" y2="174" stroke="#78350f" stroke-width="7"/>
    <!-- 两把尺子放在课桌上 -->
    <rect x="96" y="76" width="118" height="14" rx="2" fill="#facc15" stroke="#ca8a04" stroke-width="1.8"/>
    <rect x="116" y="60" width="110" height="12" rx="2" fill="#38bdf8" stroke="#0284c7" stroke-width="1.8"/>
    ${pill(18, 16, 134, "尺子在课桌上", "#b45309", "#ffffff")}
  `, "#fffbeb", "#fef3c7");

  I["cc2-77"] = box(`
    <rect x="34" y="22" width="252" height="156" rx="12" fill="#0f172a" stroke="#334155" stroke-width="4"/>
    ${person(116, 76, "#ec4899", "#1e293b", 0.78, true)}
    ${person(204, 76, "#2563eb", "#1e293b", 0.78, false)}
    <rect x="52" y="132" width="216" height="32" rx="4" fill="#dc2626"/>
    <text x="160" y="153" text-anchor="middle" font-family="Microsoft YaHei" font-size="14" font-weight="900" fill="#ffffff">📺 NEWS 新闻联播</text>
  `, "#1e293b", "#334155");

  I["cc2-78"] = box(`
    <ellipse cx="164" cy="126" rx="48" ry="22" fill="#92400e"/>
    <circle cx="116" cy="96" r="16" fill="#92400e"/>
    <line x1="130" y1="142" x2="126" y2="176" stroke="#78350f" stroke-width="7"/><line x1="196" y1="142" x2="200" y2="176" stroke="#78350f" stroke-width="7"/>
    ${person(164, 62, "#3b82f6", "#1e293b", 0.78, false)}
    ${pill(16, 16, 126, "Tom · 骑马 Horse", "#92400e", "#ffffff")}
  `, "#f0fdf4", "#dcfce7");

  I["cc2-79"] = box(`
    ${person(160, 74, "#ffffff", "#1e293b", 0.95, false)}
    <!-- 磁铁与灯泡+试管 -->
    <path d="M54 68 V104 A20 20 0 0 0 94 104 V68" fill="none" stroke="#ef4444" stroke-width="10"/>
    <circle cx="248" cy="76" r="20" fill="#fef08a" stroke="#ca8a04" stroke-width="2.2"/>
    <rect x="240" y="96" width="16" height="12" fill="#64748b"/>
    ${pill(92, 160, 136, "科学社团 Science", "#0284c7", "#ffffff")}
  `, "#eff6ff", "#dbeafe");
  I["cc2-80"] = hairPortrait("Carla", true, true);

  // 冲刺模拟（三）
  I["cc3-76"] = box(`
    <rect x="0" y="154" width="320" height="46" fill="#e2e8f0"/>
    ${person(92, 74, "#3b82f6", "#1e293b", 0.88, false)}
    ${person(222, 68, "#475569", "#1e293b", 0.95, false)}
    <circle cx="144" cy="158" r="7" fill="#f59e0b"/><rect x="158" y="152" width="16" height="10" rx="3" fill="#ef4444"/>
    ${pill(82, 14, 156, "劝阻乱扔垃圾 No Littering", "#dc2626", "#ffffff")}
  `, "#fff1f2", "#ffe4e6");
  I["cc3-77"] = violinScene("Linda · 3年");

  I["cc3-78"] = box(`
    <path d="M0 132 Q86 86 168 126 Q244 90 320 132 L320 200 L0 200 Z" fill="#f59e0b"/>
    <circle cx="268" cy="48" r="22" fill="#facc15"/>
    <!-- 沙漠驼队 -->
    <ellipse cx="116" cy="128" rx="18" ry="10" fill="#78350f"/><circle cx="100" cy="116" r="6" fill="#78350f"/>
    <ellipse cx="182" cy="134" rx="18" ry="10" fill="#78350f"/><circle cx="166" cy="122" r="6" fill="#78350f"/>
    ${pill(18, 16, 154, "撒哈拉沙漠 Sahara", "#b45309", "#ffffff")}
  `, "#fef3c7", "#fde68a");
  I["cc3-79"] = walkingDogScene(true);

  I["cc3-80"] = box(`
    <rect x="0" y="140" width="320" height="60" fill="#38bdf8"/>
    <rect x="16" y="114" width="288" height="10" fill="#334155"/>
    <rect x="82" y="42" width="12" height="98" fill="#475569"/><rect x="226" y="42" width="12" height="98" fill="#475569"/>
    <path d="M22 114 Q88 52 160 114 Q232 52 298 114" fill="none" stroke="#dc2626" stroke-width="3.5"/>
    ${pill(216, 14, 86, "2024年建", "#dc2626", "#ffffff")}
  `, "#e0f2fe", "#bae6fd");

  // 批量注册映射表：两套专题卷全部 145 道情景运用题精确映射到对应 SVG ID！
  const p1 = "jn-9-zk-sit-2026";
  const p2 = "jn-9-mokao-sit-2026";
  const p1Sets = [
    ["sec-zk26", "zk26", [76, 77, 78, 79, 80]],
    ["sec-zk25", "zk25", [76, 77, 78, 79, 80]],
    ["sec-zk24", "zk24", [76, 77, 78, 79, 80]],
    ["sec-zk23", "zk23", [76, 77, 78, 79, 80]],
    ["sec-zk22", "zk22", [91, 92, 93, 94, 95]],
    ["sec-ym-lx", "ym-lx", [76, 77, 78, 79, 80]],
    ["sec-ym-sz", "ym-sz", [76, 77, 78, 79, 80]],
    ["sec-ym-lc", "ym-lc", [76, 77, 78, 79, 80]],
    ["sec-ym-tq", "ym-tq", [76, 77, 78, 79, 80]],
    ["sec-ym-hy", "ym-hy", [76, 77, 78, 79, 80]],
    ["sec-ym-gx", "ym-gx", [76, 77, 78, 79, 80]],
    ["sec-ym-zq", "ym-zq", [76, 77, 78, 79, 80]],
    ["sec-ym-py", "ym-py", [76, 77, 78, 79, 80]],
    ["sec-ym-sh", "ym-sh", [76, 77, 78, 79, 80]]
  ];
  const p2Sets = [
    ["sec-em-lx", "em-lx", [76, 77, 78, 79, 80]],
    ["sec-em-sz", "em-sz", [76, 77, 78, 79, 80]],
    ["sec-em-lc", "em-lc", [76, 77, 78, 79, 80]],
    ["sec-em-tq", "em-tq", [76, 77, 78, 79, 80]],
    ["sec-em-cq", "em-cq", [76, 77, 78, 79, 80]],
    ["sec-em-gx", "em-gx", [76, 77, 78, 79, 80]],
    ["sec-em-hy", "em-hy", [76, 77, 78, 79, 80]],
    ["sec-em-jy", "em-jy", [76, 77, 78, 79, 80]],
    ["sec-em-zq", "em-zq", [76, 77, 78, 79, 80]],
    ["sec-em-sh", "em-sh", [76, 77, 78, 79, 80]],
    ["sec-sm-lx", "sm-lx", [76, 77, 78, 79, 80]],
    ["sec-sm-tq", "sm-tq", [76, 77, 78, 79, 80]],
    ["sec-cc1", "cc1", [76, 77, 78, 79, 80]],
    ["sec-cc2", "cc2", [76, 77, 78, 79, 80]],
    ["sec-cc3", "cc3", [76, 77, 78, 79, 80]]
  ];
  p1Sets.forEach(([secId, prefix, nums]) => {
    nums.forEach((n) => { M.questions[`${p1}::${secId}::${n}`] = `${prefix}-${n}`; });
  });
  p2Sets.forEach(([secId, prefix, nums]) => {
    nums.forEach((n) => { M.questions[`${p2}::${secId}::${n}`] = `${prefix}-${n}`; });
  });
})();