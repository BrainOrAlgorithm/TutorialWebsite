/**
 * 泉城学库 · 九年级物理真题高清矢量图示与标准电路图库（无水印 1:1 精密重绘版）
 * 严格对应《2026年济南市市中区九年级期中学业质量检测·物理试题》全部原卷插图及官方作图答案
 */
(function () {
  const I = (window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {});
  let p9Seq = 0;

  function phyWrap(body, w, h, bg) {
    const W = w || 340;
    const H = h || 210;
    const gid = "p9bg_" + (++p9Seq);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img">
      <defs>
        <linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${bg || "#ffffff"}" />
          <stop offset="100%" stop-color="#f8fafc" />
        </linearGradient>
      </defs>
      <rect width="${W}" height="${H}" rx="12" fill="url(#${gid})" stroke="#e2e8f0" stroke-width="1.2"/>
      ${body}
    </svg>`;
  }

  function bulbSym(cx, cy, r) {
    const R = r || 10;
    const d = R * 0.7;
    return `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="${cx - d}" y1="${cy - d}" x2="${cx + d}" y2="${cy + d}" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="${cx + d}" y1="${cy - d}" x2="${cx - d}" y2="${cy + d}" stroke="#0f172a" stroke-width="1.5"/>`;
  }

  function cellSym(cx, cy) {
    return `<rect x="${cx - 7}" y="${cy - 12}" width="14" height="24" fill="#ffffff"/>
      <line x1="${cx - 4}" y1="${cy - 11}" x2="${cx - 4}" y2="${cy + 11}" stroke="#0f172a" stroke-width="2"/>
      <line x1="${cx + 4}" y1="${cy - 6}" x2="${cx + 4}" y2="${cy + 6}" stroke="#0f172a" stroke-width="3.6"/>`;
  }

  function switchSym(x1, y, x2) {
    return `<rect x="${x1}" y="${y - 12}" width="${x2 - x1}" height="16" fill="#ffffff"/>
      <circle cx="${x1}" cy="${y}" r="2.6" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
      <circle cx="${x2}" cy="${y}" r="2.6" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
      <line x1="${x1 + 2}" y1="${y - 1}" x2="${x2 - 2}" y2="${y - 11}" stroke="#0f172a" stroke-width="1.9" stroke-linecap="round"/>`;
  }

  // Q2: 养生壶烧水喷出大量白雾
  I["phy9-sz-2"] = phyWrap(`
    <!-- 底座 -->
    <rect x="86" y="168" width="136" height="22" rx="6" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
    <circle cx="154" cy="179" r="5" fill="#0284c7"/>
    <!-- 玻璃壶身与沸水 -->
    <rect x="104" y="78" width="100" height="90" rx="10" fill="#e0f2fe" stroke="#334155" stroke-width="2.2"/>
    <rect x="107" y="114" width="94" height="51" rx="6" fill="#bae6fd"/>
    <circle cx="128" cy="146" r="3.5" fill="#ffffff"/><circle cx="156" cy="134" r="4.5" fill="#ffffff"/><circle cx="176" cy="150" r="3" fill="#ffffff"/>
    <!-- 壶盖与壶嘴、把手 -->
    <rect x="100" y="70" width="108" height="10" rx="4" fill="#64748b"/>
    <rect x="142" y="62" width="24" height="8" rx="3" fill="#334155"/>
    <path d="M204 92 C234 92, 234 150, 204 150" fill="none" stroke="#475569" stroke-width="7" stroke-linecap="round"/>
    <path d="M104 92 L82 82 L104 108 Z" fill="#e0f2fe" stroke="#334155" stroke-width="2"/>
    <!-- 大量上升白雾（液化形成小水珠） -->
    <g fill="#cbd5e1" opacity="0.65">
      <circle cx="80" cy="64" r="14"/><circle cx="64" cy="48" r="18"/><circle cx="86" cy="36" r="16"/>
      <circle cx="104" cy="48" r="12"/><circle cx="52" cy="28" r="13"/>
    </g>
    <text x="170" y="203" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#334155">2 题图 · 养生壶口上方喷出大量“白雾”</text>
  `, 320, 212);

  // Q3: 甲、乙、丙三态吸放热转化关系图
  I["phy9-sz-3"] = phyWrap(`
    <defs>
      <marker id="p3a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M0 1 L9 5 L0 9 Z" fill="#0f172a"/>
      </marker>
    </defs>
    <!-- 三个物态节点 -->
    <circle cx="56" cy="66" r="22" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
    <text x="56" y="72" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="17" font-weight="800" fill="#0369a1">甲</text>
    <circle cx="170" cy="66" r="22" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <text x="170" y="72" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="17" font-weight="800" fill="#b45309">乙</text>
    <circle cx="284" cy="66" r="22" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
    <text x="284" y="72" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="17" font-weight="800" fill="#15803d">丙</text>
    <!-- 甲 --放热--> 乙 -->
    <line x1="80" y1="66" x2="144" y2="66" stroke="#0f172a" stroke-width="2" marker-end="url(#p3a)"/>
    <text x="112" y="56" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="700" fill="#dc2626">放热</text>
    <!-- 乙 --吸热--> 丙 -->
    <line x1="194" y1="66" x2="258" y2="66" stroke="#0f172a" stroke-width="2" marker-end="url(#p3a)"/>
    <text x="226" y="56" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="700" fill="#0284c7">吸热</text>
    <!-- 丙 --吸热--> 甲（下方折线返回） -->
    <path d="M284 90 L284 134 L56 134 L56 92" fill="none" stroke="#0f172a" stroke-width="2" marker-end="url(#p3a)"/>
    <text x="170" y="126" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="700" fill="#0284c7">吸热</text>
    <text x="170" y="160" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#475569">3 题图 · 物态变化吸放热循环图</text>
  `, 340, 174);

  // Q5: 中国空间站热风烘烤机与静电油烟捕捉原理示意图
  I["phy9-sz-5"] = phyWrap(`
    <rect x="18" y="18" width="304" height="156" rx="10" fill="#0f172a"/>
    <text x="170" y="38" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#38bdf8">中国空间站热风烘烤机 · 静电油烟过滤原理</text>
    <!-- 左侧：高压带电区 -->
    <rect x="34" y="54" width="84" height="100" rx="8" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
    <text x="76" y="74" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="700" fill="#fde047">高电压区域</text>
    <circle cx="62" cy="100" r="10" fill="#38bdf8"/><text x="62" y="105" text-anchor="middle" font-family="Arial" font-size="15" font-weight="900" fill="#0f172a">−</text>
    <circle cx="92" cy="126" r="10" fill="#38bdf8"/><text x="92" y="131" text-anchor="middle" font-family="Arial" font-size="15" font-weight="900" fill="#0f172a">−</text>
    <text x="76" y="148" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="9.5" fill="#cbd5e1">油烟微粒带负电</text>
    <!-- 中间定向移动箭头 -->
    <path d="M126 100 L214 100 M206 93 L216 100 L206 107" fill="none" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="170" y="90" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10" font-weight="700" fill="#7dd3fc">负电荷定向移动</text>
    <path d="M214 128 L126 128 M134 121 L124 128 L134 135" fill="none" stroke="#f87171" stroke-width="2" stroke-dasharray="5 3" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="170" y="145" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="9.5" fill="#fca5a5">电流方向(相反)</text>
    <!-- 右侧：带正电收集板 -->
    <rect x="224" y="54" width="80" height="100" rx="8" fill="#7f1d1d" stroke="#ef4444" stroke-width="2"/>
    <text x="264" y="74" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="700" fill="#fecaca">收集板</text>
    <text x="264" y="104" text-anchor="middle" font-family="Arial" font-size="18" font-weight="900" fill="#ffffff">+  +</text>
    <text x="264" y="128" text-anchor="middle" font-family="Arial" font-size="18" font-weight="900" fill="#ffffff">+  +</text>
    <text x="264" y="148" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="9.5" fill="#fecaca">带正电荷</text>
    <text x="170" y="192" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#334155">5 题图 · 空间站静电油烟捕捉示意图</text>
  `, 340, 202);

  // Q6: 旋盘式电阻箱（×1000=3, ×100=6, ×10=0, ×1=8 → 3608Ω）
  function dialKnob(cx, cy, mult, val) {
    let nums = "";
    for (let i = 0; i < 10; i++) {
      // 选中的值 val 在正下方(90度)对准三角指针！
      const step = (i - val + 10) % 10;
      const angle = (90 + step * 36) * Math.PI / 180;
      const nx = cx + 22 * Math.cos(angle);
      const ny = cy + 22 * Math.sin(angle) + 3.5;
      const isActive = i === val;
      nums += `<text x="${nx.toFixed(1)}" y="${ny.toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${isActive ? 11.5 : 9}" font-weight="${isActive ? 900 : 700}" fill="${isActive ? "#dc2626" : "#334155"}">${i}</text>`;
    }
    return `
      <circle cx="${cx}" cy="${cy}" r="31" fill="#ffffff" stroke="#1e293b" stroke-width="2"/>
      <circle cx="${cx}" cy="${cy}" r="12" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>
      <line x1="${cx - 8}" y1="${cy}" x2="${cx + 8}" y2="${cy}" stroke="#334155" stroke-width="2"/>
      ${nums}
      <polygon points="${cx},${cy + 33} ${cx - 5},${cy + 42} ${cx + 5},${cy + 42}" fill="#dc2626"/>
      <text x="${cx}" y="${cy + 55}" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="800" fill="#0f172a">${mult}</text>
    `;
  }
  I["phy9-sz-6"] = phyWrap(`
    <rect x="44" y="14" width="232" height="224" rx="14" fill="#f1f5f9" stroke="#1e293b" stroke-width="3"/>
    <rect x="52" y="22" width="216" height="208" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="1.4"/>
    ${dialKnob(108, 66, "×1000", 3)}
    ${dialKnob(212, 66, "×100", 6)}
    ${dialKnob(108, 166, "×10", 0)}
    ${dialKnob(212, 166, "×1", 8)}
    <!-- 底部两个接线柱 -->
    <circle cx="96" cy="244" r="6" fill="#334155"/><circle cx="224" cy="244" r="6" fill="#334155"/>
    <text x="160" y="264" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#334155">6 题图 · 旋盘式电阻箱</text>
  `, 320, 274);

  // Q8: 实物图（两节干电池串联，两灯并联，开关仅控制左侧一条支路灯泡！）
  I["phy9-sz-8"] = phyWrap(`
    <!-- 两节干电池（正极在右上方） -->
    <g transform="translate(136,118)">
      <rect x="0" y="0" width="22" height="52" rx="4" fill="#64748b" stroke="#0f172a" stroke-width="2"/>
      <rect x="6" y="-6" width="10" height="6" rx="1" fill="#0f172a"/>
      <text x="11" y="16" text-anchor="middle" font-family="Arial" font-size="11" font-weight="800" fill="#ffffff">+</text>
      <text x="11" y="44" text-anchor="middle" font-family="Arial" font-size="11" font-weight="800" fill="#ffffff">−</text>
      <rect x="28" y="0" width="22" height="52" rx="4" fill="#64748b" stroke="#0f172a" stroke-width="2"/>
      <rect x="34" y="-6" width="10" height="6" rx="1" fill="#0f172a"/>
      <text x="39" y="16" text-anchor="middle" font-family="Arial" font-size="11" font-weight="800" fill="#ffffff">+</text>
      <text x="39" y="44" text-anchor="middle" font-family="Arial" font-size="11" font-weight="800" fill="#ffffff">−</text>
      <!-- 串联连接片 -->
      <path d="M11 52 L11 60 L39 60 L39 52" fill="none" stroke="#0f172a" stroke-width="2.2"/>
    </g>
    <!-- 顶部灯泡 L1 -->
    <g transform="translate(152,22)">
      <ellipse cx="18" cy="28" rx="22" ry="9" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/>
      <circle cx="18" cy="12" r="12" fill="#fef08a" stroke="#ca8a04" stroke-width="1.8"/>
      <circle cx="4" cy="28" r="3" fill="#0f172a"/><circle cx="32" cy="28" r="3" fill="#0f172a"/>
    </g>
    <!-- 右侧灯泡 L2 -->
    <g transform="translate(242,84)">
      <ellipse cx="18" cy="28" rx="22" ry="9" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/>
      <circle cx="18" cy="12" r="12" fill="#fef08a" stroke="#ca8a04" stroke-width="1.8"/>
      <circle cx="4" cy="28" r="3" fill="#0f172a"/><circle cx="32" cy="28" r="3" fill="#0f172a"/>
    </g>
    <!-- 左侧开关 S（串联在 L2 或 L1 支路上：电流出右电池+ 分流至 L1右柱 和 L2右柱；L2左柱回开关再汇入L1左柱回电池-） -->
    <g transform="translate(40,94)">
      <rect x="0" y="12" width="46" height="16" rx="4" fill="#cbd5e1" stroke="#334155" stroke-width="1.8"/>
      <circle cx="10" cy="20" r="3.5" fill="#0f172a"/><circle cx="36" cy="20" r="3.5" fill="#0f172a"/>
      <line x1="10" y1="20" x2="34" y2="6" stroke="#dc2626" stroke-width="2.8" stroke-linecap="round"/>
      <text x="23" y="42" text-anchor="middle" font-family="Arial" font-size="11" font-weight="800" fill="#dc2626">开关 S</text>
    </g>
    <!-- 规范导线：正极(175,112)分两路去 L1右(184,50) 与 L2右(274,112) -->
    <path d="M175 112 C188 86, 200 72, 184 50" fill="none" stroke="#ef4444" stroke-width="2.2"/>
    <path d="M175 112 C214 96, 240 128, 274 112" fill="none" stroke="#ef4444" stroke-width="2.2"/>
    <!-- L2左(246,112) -> 绕下经开关 S(50,114 -> 76,114) -> 电池负极(147,112) -->
    <path d="M246 112 C226 184, 70 190, 50 114" fill="none" stroke="#0284c7" stroke-width="2.2"/>
    <path d="M76 114 C104 114, 120 112, 147 112" fill="none" stroke="#0284c7" stroke-width="2.2"/>
    <!-- L1左(156,50) 直接连到电池负极(147,112)（不经过开关！） -->
    <path d="M156 50 C110 56, 114 98, 147 112" fill="none" stroke="#0284c7" stroke-width="2.2"/>
    <text x="170" y="200" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#334155">8 题实物电路图（两灯并联，开关位于一条支路）</text>
  `, 340, 210);

  // Q8 四个电路图选项 A/B/C/D
  // A: 两灯并联，开关在下面那条支路（正确！）
  I["opt-phy9-8-A"] = phyWrap(`
    <rect x="20" y="20" width="110" height="84" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="20" y1="62" x2="130" y2="62" stroke="#0f172a" stroke-width="1.8"/>
    <circle cx="20" cy="62" r="2.5" fill="#0f172a"/><circle cx="130" cy="62" r="2.5" fill="#0f172a"/>
    ${bulbSym(75, 20, 10)}
    ${switchSym(38, 62, 58)}
    ${bulbSym(96, 62, 10)}
    ${cellSym(75, 104)}
  `, 150, 124);
  // B: 两灯并联，开关在干路上
  I["opt-phy9-8-B"] = phyWrap(`
    <rect x="20" y="20" width="110" height="84" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="20" y1="62" x2="130" y2="62" stroke="#0f172a" stroke-width="1.8"/>
    <circle cx="20" cy="62" r="2.5" fill="#0f172a"/><circle cx="130" cy="62" r="2.5" fill="#0f172a"/>
    ${bulbSym(75, 20, 10)}
    ${bulbSym(75, 62, 10)}
    ${switchSym(40, 104, 60)}
    ${cellSym(96, 104)}
  `, 150, 124);
  // C: 两灯串联，开关在底部
  I["opt-phy9-8-C"] = phyWrap(`
    <rect x="22" y="24" width="106" height="76" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    ${bulbSym(54, 24, 10)}
    ${bulbSym(96, 24, 10)}
    ${switchSym(40, 100, 60)}
    ${cellSym(96, 100)}
  `, 150, 124);
  // D: 两灯串联，开关在左侧
  I["opt-phy9-8-D"] = phyWrap(`
    <rect x="22" y="24" width="106" height="76" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    ${bulbSym(54, 24, 10)}
    ${bulbSym(96, 24, 10)}
    <rect x="14" y="48" width="16" height="24" fill="#ffffff"/>
    <circle cx="22" cy="50" r="2.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
    <circle cx="22" cy="70" r="2.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
    <line x1="22" y1="70" x2="12" y2="52" stroke="#0f172a" stroke-width="1.8"/>
    ${cellSym(75, 100)}
  `, 150, 124);

  // Q9: 探究串联电路电压关系（甲：电路图 L2、L1、V测L1、a/b/c；乙：电压表指针反偏！）
  I["phy9-sz-9"] = phyWrap(`
    <!-- 左：甲图 串联电路 -->
    <g transform="translate(18,16)">
      <rect x="26" y="24" width="168" height="104" fill="none" stroke="#0f172a" stroke-width="1.8"/>
      ${cellSym(64, 24)}
      ${switchSym(120, 24, 144)}
      <text x="132" y="12" text-anchor="middle" font-family="Arial" font-size="11" font-weight="700" fill="#0f172a">S</text>
      ${bulbSym(68, 128, 11)}
      <text x="68" y="152" text-anchor="middle" font-family="Arial" font-size="11" font-weight="700" fill="#0f172a">L₂</text>
      ${bulbSym(152, 128, 11)}
      <text x="152" y="152" text-anchor="middle" font-family="Arial" font-size="11" font-weight="700" fill="#0f172a">L₁</text>
      <!-- 电压表 V 并联在 L1 两端 (b 到 a) -->
      <path d="M110 128 L110 74 L194 74" fill="none" stroke="#0284c7" stroke-width="1.8"/>
      <circle cx="152" cy="74" r="13" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
      <text x="152" y="79" text-anchor="middle" font-family="Arial" font-size="13" font-weight="800" fill="#0284c7">V</text>
      <!-- 节点 a, b, c -->
      <circle cx="194" cy="74" r="3" fill="#dc2626"/><text x="204" y="78" font-family="Arial" font-size="12" font-weight="800" fill="#dc2626">a</text>
      <circle cx="110" cy="128" r="3" fill="#dc2626"/><text x="110" y="144" text-anchor="middle" font-family="Arial" font-size="12" font-weight="800" fill="#dc2626">b</text>
      <circle cx="26" cy="74" r="3" fill="#dc2626"/><text x="15" y="78" font-family="Arial" font-size="12" font-weight="800" fill="#dc2626">c</text>
      <text x="110" y="172" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#334155">甲</text>
    </g>
    <!-- 右：乙图 电压表指针反偏到0刻度线左侧 -->
    <g transform="translate(268,26)">
      <path d="M22 86 A96 96 0 0 1 178 86" fill="none" stroke="#1e293b" stroke-width="2"/>
      <text x="28" y="76" font-family="Arial" font-size="10" font-weight="700" fill="#0f172a">0</text>
      <text x="64" y="44" font-family="Arial" font-size="10" font-weight="700" fill="#0f172a">5</text>
      <text x="122" y="44" font-family="Arial" font-size="10" font-weight="700" fill="#0f172a">10</text>
      <text x="164" y="76" font-family="Arial" font-size="10" font-weight="700" fill="#0f172a">15</text>
      <text x="68" y="60" font-family="Arial" font-size="9.5" fill="#475569">1</text>
      <text x="120" y="60" font-family="Arial" font-size="9.5" fill="#475569">2</text>
      <text x="150" y="88" font-family="Arial" font-size="9.5" fill="#475569">3</text>
      <text x="100" y="96" text-anchor="middle" font-family="Arial" font-size="15" font-weight="800" fill="#0284c7">V</text>
      <!-- 指针反偏（偏到0刻度左侧！） -->
      <line x1="100" y1="120" x2="20" y2="96" stroke="#dc2626" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="100" cy="120" r="4" fill="#dc2626"/>
      <text x="58" y="138" font-family="Arial" font-size="11" font-weight="800" fill="#0f172a">−  3  15</text>
      <circle cx="62" cy="124" r="3.5" fill="#0f172a"/><circle cx="77" cy="124" r="3.5" fill="#dc2626"/><circle cx="96" cy="124" r="3.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
      <text x="100" y="162" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#334155">乙（指针向左反偏）</text>
    </g>
  `, 480, 200);

  // Q10: 花卉大棚光敏电阻报警电路图 + R随光照强度变化曲线
  I["phy9-sz-10"] = phyWrap(`
    <!-- 甲：电路图 -->
    <g transform="translate(24,22)">
      <rect x="20" y="20" width="166" height="106" fill="none" stroke="#0f172a" stroke-width="1.8"/>
      ${cellSym(58, 20)}
      ${switchSym(114, 20, 140)}
      <text x="127" y="10" text-anchor="middle" font-family="Arial" font-size="11" font-weight="700" fill="#0f172a">S</text>
      <!-- 电流表 A 在右侧 -->
      <circle cx="186" cy="73" r="13" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
      <text x="186" y="78" text-anchor="middle" font-family="Arial" font-size="13" font-weight="800" fill="#0284c7">A</text>
      <!-- R0 与 光敏电阻 R 串联在底边 -->
      <rect x="44" y="118" width="38" height="16" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
      <text x="63" y="148" text-anchor="middle" font-family="Arial" font-size="11" font-weight="700" fill="#0f172a">R₀</text>
      <rect x="114" y="118" width="38" height="16" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
      <text x="133" y="148" text-anchor="middle" font-family="Arial" font-size="11" font-weight="700" fill="#b45309">R</text>
      <!-- 入射光小箭头 -->
      <path d="M120 100 L127 113 M132 100 L139 113" stroke="#f59e0b" stroke-width="1.8" stroke-linecap="round"/>
      <text x="103" y="168" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#334155">甲 · 串联光控电路</text>
    </g>
    <!-- 乙：R-光照强度 曲线（单调递减） -->
    <g transform="translate(262,24)">
      <line x1="22" y1="130" x2="22" y2="14" stroke="#0f172a" stroke-width="2"/>
      <polygon points="22,10 18,19 26,19" fill="#0f172a"/>
      <line x1="22" y1="130" x2="184" y2="130" stroke="#0f172a" stroke-width="2"/>
      <polygon points="188,130 179,126 179,134" fill="#0f172a"/>
      <text x="34" y="24" font-family="Arial" font-size="13" font-weight="800" fill="#0f172a">R</text>
      <text x="12" y="142" font-family="Arial" font-size="11" font-weight="700" fill="#0f172a">O</text>
      <text x="150" y="146" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#0f172a">光照强度</text>
      <path d="M36 22 Q48 112 168 122" fill="none" stroke="#dc2626" stroke-width="2.6" stroke-linecap="round"/>
      <text x="104" y="166" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#334155">乙 · 阻值随光照变化</text>
    </g>
  `, 480, 200);

  // Q13: 课本四幅插图（甲撒盐融雪、乙温度计碰烧杯底、丙水浴加热碘管、丁电阻丝实验）
  I["phy9-sz-13"] = phyWrap(`
    <!-- 甲：撒盐融雪 -->
    <g transform="translate(12,14)">
      <rect x="0" y="0" width="126" height="148" rx="8" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.4"/>
      <rect x="8" y="96" width="110" height="24" rx="4" fill="#e2e8f0"/>
      <rect x="26" y="64" width="74" height="34" rx="5" fill="#94a3b8"/>
      <circle cx="44" cy="100" r="9" fill="#1e293b"/><circle cx="84" cy="100" r="9" fill="#1e293b"/>
      <circle cx="62" cy="48" r="10" fill="#fed7aa"/><rect x="52" y="58" width="20" height="22" rx="4" fill="#f97316"/>
      <circle cx="96" cy="86" r="2" fill="#0284c7"/><circle cx="104" cy="90" r="2" fill="#0284c7"/><circle cx="108" cy="82" r="2" fill="#0284c7"/>
      <text x="63" y="22" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="700" fill="#0369a1">积雪公路撒盐</text>
      <text x="63" y="139" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#0f172a">甲</text>
    </g>
    <!-- 乙：温度计玻璃泡碰容器底 -->
    <g transform="translate(148,14)">
      <rect x="0" y="0" width="126" height="148" rx="8" fill="#fffbeb" stroke="#fde68a" stroke-width="1.4"/>
      <rect x="34" y="48" width="58" height="60" rx="4" fill="#e0f2fe" stroke="#334155" stroke-width="2"/>
      <rect x="36" y="70" width="54" height="36" fill="#bae6fd"/>
      <!-- 温度计到底部接触！ -->
      <line x1="63" y1="16" x2="63" y2="103" stroke="#1e293b" stroke-width="3.2"/>
      <circle cx="63" cy="104" r="4.5" fill="#dc2626"/>
      <text x="63" y="22" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="9.5" font-weight="700" fill="#b45309">玻璃泡触底</text>
      <!-- 酒精灯火苗 -->
      <path d="M56 124 Q63 108 70 124 Z" fill="#f97316"/>
      <text x="63" y="139" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#0f172a">乙</text>
    </g>
    <!-- 丙：水浴法加热密封碘管 -->
    <g transform="translate(284,14)">
      <rect x="0" y="0" width="126" height="148" rx="8" fill="#faf5ff" stroke="#e9d5ff" stroke-width="1.4"/>
      <text x="63" y="18" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="9.5" font-weight="800" fill="#6b21a8">碘的熔点约 114℃</text>
      <rect x="34" y="48" width="58" height="66" rx="4" fill="#dbeafe" stroke="#334155" stroke-width="2"/>
      <rect x="36" y="64" width="54" height="48" fill="#93c5fd"/>
      <!-- 密封玻璃管内紫色碘蒸气 -->
      <rect x="54" y="28" width="18" height="72" rx="9" fill="#c084fc" stroke="#581c87" stroke-width="1.8"/>
      <text x="63" y="139" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#0f172a">丙</text>
    </g>
    <!-- 丁：比较不同导体电阻大小（锰铜/镍铬接入电路） -->
    <g transform="translate(420,14)">
      <rect x="0" y="0" width="128" height="148" rx="8" fill="#f0fdf4" stroke="#bbf7d0" stroke-width="1.4"/>
      <rect x="10" y="14" width="108" height="58" rx="5" fill="#ffffff" stroke="#64748b" stroke-width="1.4"/>
      <line x1="20" y1="26" x2="94" y2="26" stroke="#b45309" stroke-width="2"/><text x="104" y="29" font-size="8.5" font-weight="700" fill="#0f172a">A(S)</text>
      <line x1="20" y1="39" x2="94" y2="39" stroke="#334155" stroke-width="2"/><text x="104" y="42" font-size="8.5" font-weight="700" fill="#0f172a">B(S)</text>
      <line x1="20" y1="52" x2="94" y2="52" stroke="#334155" stroke-width="3.6"/><text x="104" y="55" font-size="8.5" font-weight="700" fill="#0f172a">C(2S)</text>
      <line x1="20" y1="64" x2="64" y2="64" stroke="#334155" stroke-width="2"/><text x="104" y="67" font-size="8.5" font-weight="700" fill="#0f172a">D(S)</text>
      <!-- 电流表与电源 -->
      <circle cx="38" cy="102" r="14" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
      <text x="38" y="107" text-anchor="middle" font-family="Arial" font-size="12" font-weight="800" fill="#0284c7">A</text>
      <rect x="74" y="92" width="38" height="20" rx="4" fill="#64748b"/>
      <text x="93" y="106" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="9" font-weight="700" fill="#ffffff">电源</text>
      <text x="64" y="139" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#0f172a">丁</text>
    </g>
  `, 560, 174);

  // Q14: 简易调光台灯三种设计方案（甲三档、乙滑变、丙旋转电位器）
  I["phy9-sz-14"] = phyWrap(`
    <!-- 甲：三档开关调光电路 -->
    <g transform="translate(14,16)">
      <rect x="0" y="0" width="176" height="156" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
      <rect x="18" y="62" width="140" height="58" fill="none" stroke="#0f172a" stroke-width="1.8"/>
      ${bulbSym(36, 62, 10)}<text x="36" y="44" text-anchor="middle" font-family="Arial" font-size="10.5" font-weight="800">L</text>
      <rect x="64" y="55" width="26" height="14" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
      <text x="77" y="82" text-anchor="middle" font-family="Arial" font-size="10" font-weight="700">R₁</text>
      <rect x="108" y="55" width="26" height="14" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
      <text x="121" y="82" text-anchor="middle" font-family="Arial" font-size="10" font-weight="700">R</text>
      <!-- 开关 S 接 1/2/3 -->
      <line x1="158" y1="62" x2="158" y2="24" stroke="#0f172a" stroke-width="1.8"/>
      <circle cx="144" cy="40" r="2.5" fill="#0284c7"/><text x="135" y="44" font-size="9.5" font-weight="800" fill="#0284c7">1</text>
      <circle cx="116" cy="30" r="2.5" fill="#0284c7"/><text x="116" y="23" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0284c7">2</text>
      <circle cx="96" cy="20" r="2.5" fill="#0284c7"/><text x="96" y="14" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0284c7">3</text>
      <line x1="96" y1="20" x2="96" y2="62" stroke="#0284c7" stroke-width="1.4" stroke-dasharray="3 2"/>
      <line x1="158" y1="24" x2="144" y2="40" stroke="#dc2626" stroke-width="2"/>
      <rect x="66" y="110" width="44" height="18" rx="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
      <text x="88" y="123" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="9.5" font-weight="700" fill="#0369a1">电源</text>
      <text x="88" y="148" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">甲（1→3短接R）</text>
    </g>
    <!-- 乙：滑动变阻器调光（接左下a端，滑片P向右b端滑→阻值变大→灯变暗！） -->
    <g transform="translate(200,16)">
      <rect x="0" y="0" width="174" height="156" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
      <rect x="40" y="18" width="94" height="20" rx="4" fill="#64748b"/>
      <text x="87" y="32" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10" font-weight="700" fill="#ffffff">电源（−  +）</text>
      ${bulbSym(87, 64, 11)}
      <!-- 滑动变阻器 -->
      <rect x="34" y="92" width="106" height="24" rx="4" fill="#cbd5e1" stroke="#334155" stroke-width="1.8"/>
      <line x1="34" y1="84" x2="140" y2="84" stroke="#334155" stroke-width="2.5"/>
      <rect x="78" y="78" width="18" height="14" rx="2" fill="#dc2626"/>
      <text x="87" y="75" text-anchor="middle" font-family="Arial" font-size="10.5" font-weight="800" fill="#dc2626">P → b</text>
      <circle cx="42" cy="122" r="3.5" fill="#0284c7"/><text x="32" y="128" font-family="Arial" font-size="10.5" font-weight="800" fill="#0284c7">a</text>
      <circle cx="132" cy="122" r="3.5" fill="#64748b"/><text x="142" y="128" font-family="Arial" font-size="10.5" font-weight="800" fill="#64748b">b</text>
      <path d="M40 28 L16 28 L16 122 L42 122" fill="none" stroke="#0284c7" stroke-width="1.8"/>
      <path d="M134 28 L156 28 L156 64 L98 64" fill="none" stroke="#0284c7" stroke-width="1.8"/>
      <path d="M76 64 L54 64 L54 84" fill="none" stroke="#0284c7" stroke-width="1.8"/>
      <text x="87" y="148" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">乙（接a端，P向b滑）</text>
    </g>
    <!-- 丙：旋转式电位器 A/B/C（完全按原卷第4页方向：开口在上方，A左上、B中上、C右上，下方U形电阻片R） -->
    <g transform="translate(384,16)">
      <rect x="0" y="0" width="162" height="156" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
      <!-- 下方弧形电阻片 R（缺口朝上，A在左上、C在右上） -->
      <path d="M52 60 A40 40 0 1 0 110 60" fill="none" stroke="#475569" stroke-width="11" stroke-linecap="round"/>
      <!-- 中心转轴与滑动片 P -->
      <circle cx="81" cy="86" r="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <line x1="81" y1="86" x2="48" y2="108" stroke="#dc2626" stroke-width="3.2" stroke-linecap="round"/>
      <text x="81" y="90" text-anchor="middle" font-family="Arial" font-size="10" font-weight="800" fill="#0369a1">P</text>
      <!-- A, B, C 接线柱（位于上方） -->
      <line x1="52" y1="60" x2="40" y2="42" stroke="#0f172a" stroke-width="2.4"/><text x="32" y="42" font-family="Arial" font-size="12" font-weight="800" fill="#0f172a">A</text>
      <line x1="81" y1="72" x2="81" y2="28" stroke="#0284c7" stroke-width="2.4"/><text x="81" y="22" text-anchor="middle" font-family="Arial" font-size="12" font-weight="800" fill="#0284c7">B</text>
      <line x1="110" y1="60" x2="122" y2="42" stroke="#0f172a" stroke-width="2.4"/><text x="128" y="42" font-family="Arial" font-size="12" font-weight="800" fill="#0f172a">C</text>
      <text x="124" y="132" font-family="Microsoft YaHei, sans-serif" font-size="9" font-weight="700" fill="#475569">电阻片R</text>
      <text x="81" y="151" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">丙 · 电位器</text>
    </g>
  `, 560, 184);

  // Q15: 温度-时间双坐标图（甲：0.2kg水与另一液体；乙：①、水、②）
  function tempTimeGrid(ox, oy, curvesHTML, title) {
    let grid = "";
    for (let i = 0; i <= 6; i++) {
      const y = oy - i * 20;
      grid += `<line x1="${ox}" y1="${y}" x2="${ox + 150}" y2="${y}" stroke="#cbd5e1" stroke-width="0.9"/>`;
      if (i > 0) grid += `<text x="${ox - 6}" y="${y + 4}" text-anchor="end" font-family="Arial" font-size="9.5" fill="#334155">${i * 10}</text>`;
    }
    for (let j = 0; j <= 5; j++) {
      const x = ox + j * 30;
      grid += `<line x1="${x}" y1="${oy}" x2="${x}" y2="${oy - 120}" stroke="#cbd5e1" stroke-width="0.9"/>`;
      grid += `<text x="${x}" y="${oy + 13}" text-anchor="middle" font-family="Arial" font-size="9.5" fill="#334155">${j * 4}</text>`;
    }
    return `
      ${grid}
      <line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy - 134}" stroke="#0f172a" stroke-width="1.8"/>
      <polygon points="${ox},${oy - 138} ${ox - 3.5},${oy - 130} ${ox + 3.5},${oy - 130}" fill="#0f172a"/>
      <line x1="${ox}" y1="${oy}" x2="${ox + 166}" y2="${oy}" stroke="#0f172a" stroke-width="1.8"/>
      <polygon points="${ox + 170},${oy} ${ox + 162},${oy - 3.5} ${ox + 162},${oy + 3.5}" fill="#0f172a"/>
      <text x="${ox - 4}" y="${oy - 140}" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10" font-weight="700" fill="#0f172a">温度 t/℃</text>
      <text x="${ox + 166}" y="${oy + 15}" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="9.5" font-weight="700" fill="#0f172a">时间 t/min</text>
      ${curvesHTML}
      <text x="${ox + 75}" y="${oy + 32}" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#0f172a">${title}</text>
    `;
  }
  I["phy9-sz-15"] = phyWrap(`
    ${tempTimeGrid(46, 158, `
      <!-- 水: (0,10) -> (20,50) => x:46->196, y:138->58 -->
      <line x1="46" y1="138" x2="196" y2="58" stroke="#0284c7" stroke-width="2.5"/>
      <text x="202" y="61" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#0284c7">水</text>
      <!-- 另一种液体: (0,20) -> (10,60) => x:46->121, y:118->38 -->
      <line x1="46" y1="118" x2="121" y2="38" stroke="#dc2626" stroke-width="2.5"/>
      <text x="122" y="32" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="800" fill="#dc2626">另一种液体</text>
    `, "甲")}
    ${tempTimeGrid(296, 158, `
      <!-- ①: (0,10) -> (12.5,60) => x:296->390, y:138->38 -->
      <line x1="296" y1="138" x2="390" y2="38" stroke="#dc2626" stroke-width="2.4"/>
      <text x="394" y="34" font-family="Arial" font-size="12" font-weight="800" fill="#dc2626">①</text>
      <!-- 水: (0,10) -> (20,50) => x:296->446, y:138->58 -->
      <line x1="296" y1="138" x2="446" y2="58" stroke="#0284c7" stroke-width="2.4"/>
      <text x="451" y="61" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#0284c7">水</text>
      <!-- ②: (0,10) -> (20,30) => x:296->446, y:138->98 -->
      <line x1="296" y1="138" x2="446" y2="98" stroke="#16a34a" stroke-width="2.4"/>
      <text x="452" y="102" font-family="Arial" font-size="12" font-weight="800" fill="#16a34a">②</text>
    `, "乙")}
  `, 510, 200);

  // Q16: 四冲程内燃机——两气门关闭、活塞向上运动（压缩冲程）
  I["phy9-sz-16"] = phyWrap(`
    <!-- 汽缸外壳 -->
    <path d="M108 42 L108 136 L192 136 L192 42" fill="#f1f5f9" stroke="#1e293b" stroke-width="3.5"/>
    <path d="M108 42 L126 30 L174 30 L192 42" fill="#cbd5e1" stroke="#1e293b" stroke-width="3"/>
    <!-- 火花塞 -->
    <rect x="145" y="12" width="10" height="24" rx="2" fill="#475569"/>
    <line x1="150" y1="36" x2="150" y2="44" stroke="#dc2626" stroke-width="2.5"/>
    <!-- 两气门均紧密关闭 -->
    <line x1="128" y1="22" x2="128" y2="42" stroke="#0f172a" stroke-width="3"/><line x1="118" y1="42" x2="138" y2="42" stroke="#0f172a" stroke-width="4"/>
    <line x1="172" y1="22" x2="172" y2="42" stroke="#0f172a" stroke-width="3"/><line x1="162" y1="42" x2="182" y2="42" stroke="#0f172a" stroke-width="4"/>
    <!-- 活塞与向上运动箭头 -->
    <rect x="112" y="84" width="76" height="26" rx="3" fill="#94a3b8" stroke="#1e293b" stroke-width="2"/>
    <path d="M150 76 L150 54 M144 61 L150 53 L156 61" fill="none" stroke="#dc2626" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- 连杆与曲轴飞轮 -->
    <line x1="150" y1="110" x2="164" y2="152" stroke="#475569" stroke-width="6" stroke-linecap="round"/>
    <circle cx="150" cy="158" r="24" fill="none" stroke="#334155" stroke-width="3"/>
    <circle cx="150" cy="158" r="5" fill="#334155"/>
    <text x="150" y="198" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#334155">16 题图（两气门关闭，活塞向上运动）</text>
  `, 300, 208);

  // Q18: 无线蓝牙耳机及充电收纳盒
  I["phy9-sz-18"] = phyWrap(`
    <!-- 充电盒底座与翻盖 -->
    <rect x="86" y="86" width="128" height="74" rx="18" fill="#ffffff" stroke="#64748b" stroke-width="2.5"/>
    <path d="M90 86 C90 48, 210 48, 210 86 Z" fill="#f1f5f9" stroke="#64748b" stroke-width="2.2"/>
    <circle cx="150" cy="116" r="4" fill="#22c55e"/>
    <!-- 左耳机 -->
    <g transform="translate(108,58)">
      <ellipse cx="14" cy="12" rx="13" ry="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <rect x="14" y="18" width="9" height="32" rx="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
    </g>
    <!-- 右耳机 -->
    <g transform="translate(154,58)">
      <ellipse cx="22" cy="12" rx="13" ry="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <rect x="13" y="18" width="9" height="32" rx="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
    </g>
    <text x="150" y="184" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#334155">18 题图 · 无线蓝牙耳机与充电盒</text>
  `, 300, 196);

  // Q19: 酒精灯加热废旧电炉丝串联数显电流表
  I["phy9-sz-19"] = phyWrap(`
    <!-- 电炉丝螺旋与火焰 -->
    <path d="M56 54 L66 42 L74 66 L82 42 L90 66 L98 42 L106 66 L114 42 L124 54" fill="none" stroke="#dc2626" stroke-width="2.6" stroke-linejoin="round"/>
    <text x="90" y="30" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#b91c1c">电炉丝（酒精灯加热）</text>
    <path d="M82 92 Q90 68 98 92 Z" fill="#f97316"/>
    <rect x="74" y="92" width="32" height="24" rx="6" fill="#cbd5e1" stroke="#475569" stroke-width="1.8"/>
    <!-- 数显电流表 -->
    <rect x="196" y="34" width="84" height="58" rx="8" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
    <rect x="206" y="44" width="64" height="26" rx="4" fill="#0f172a" stroke="#38bdf8" stroke-width="1.4"/>
    <text x="238" y="62" text-anchor="middle" font-family="Consolas, Arial" font-size="13" font-weight="800" fill="#22c55e">0.42 A</text>
    <text x="238" y="24" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#0369a1">数显电流表</text>
    <!-- 电源与开关 -->
    <rect x="100" y="138" width="64" height="22" rx="4" fill="#64748b"/>
    <text x="132" y="153" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10" font-weight="700" fill="#ffffff">电源</text>
    <rect x="198" y="142" width="44" height="14" rx="3" fill="#cbd5e1" stroke="#334155" stroke-width="1.6"/>
    <text x="220" y="170" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10" font-weight="700" fill="#334155">开关</text>
    <!-- 连线 -->
    <path d="M124 54 L196 54" fill="none" stroke="#0284c7" stroke-width="2"/>
    <path d="M238 92 L238 142" fill="none" stroke="#0284c7" stroke-width="2"/>
    <path d="M198 149 L164 149" fill="none" stroke="#0284c7" stroke-width="2"/>
    <path d="M100 149 L40 149 L40 54 L56 54" fill="none" stroke="#0284c7" stroke-width="2"/>
    <text x="160" y="192" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#334155">19 题图 · 探究导体电阻与温度的关系</text>
  `, 320, 202);

  // Q20 官方标准答案电路图（两开关 S1, S2 与指示灯串联）
  I["phy9-sz-ans20"] = phyWrap(`
    <rect x="44" y="34" width="212" height="104" fill="none" stroke="#0f172a" stroke-width="2.2"/>
    ${switchSym(84, 34, 114)}
    <text x="99" y="20" text-anchor="middle" font-family="Arial" font-size="13" font-weight="800" fill="#0f172a">S₁</text>
    ${switchSym(164, 34, 194)}
    <text x="179" y="20" text-anchor="middle" font-family="Arial" font-size="13" font-weight="800" fill="#0f172a">S₂</text>
    ${cellSym(106, 138)}
    ${bulbSym(182, 138, 13)}
    <text x="182" y="166" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#0f172a">指示灯 L</text>
    <text x="150" y="186" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#15803d">20 题官方标准答案：S₁、S₂ 与指示灯串联</text>
  `, 300, 196);

  // Q21 官方标准答案电路图（红灯支路与绿灯支路并联）
  I["phy9-sz-ans21"] = phyWrap(`
    <rect x="44" y="28" width="212" height="114" fill="none" stroke="#0f172a" stroke-width="2.2"/>
    <line x1="44" y1="84" x2="256" y2="84" stroke="#0f172a" stroke-width="2.2"/>
    <circle cx="44" cy="84" r="3.5" fill="#0f172a"/><circle cx="256" cy="84" r="3.5" fill="#0f172a"/>
    ${bulbSym(104, 28, 12)}
    <text x="104" y="13" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#dc2626">L红</text>
    ${switchSym(174, 28, 206)}
    <text x="190" y="15" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#dc2626">S红</text>
    ${bulbSym(104, 84, 12)}
    <text x="104" y="69" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#16a34a">L绿</text>
    ${switchSym(174, 84, 206)}
    <text x="190" y="71" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#16a34a">S绿</text>
    ${cellSym(150, 142)}
    <text x="150" y="182" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#15803d">21 题官方标准答案：红绿灯各自开关并联</text>
  `, 300, 194);

  // Q22: 双加热炉烧水示意图
  I["phy9-sz-22"] = phyWrap(`
    <!-- 顶部水壶 -->
    <ellipse cx="150" cy="54" rx="46" ry="20" fill="#e2e8f0" stroke="#334155" stroke-width="2.2"/>
    <path d="M116 38 C116 14, 184 14, 184 38" fill="none" stroke="#475569" stroke-width="3.5"/>
    <text x="150" y="59" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#0369a1">壶中水</text>
    <!-- 炉体双壁夹层（盛水10kg） -->
    <rect x="86" y="76" width="128" height="96" rx="6" fill="#bae6fd" stroke="#1e293b" stroke-width="2.5"/>
    <rect x="114" y="84" width="72" height="72" rx="4" fill="#fef3c7" stroke="#92400e" stroke-width="2"/>
    <!-- 燃烧的煤 -->
    <circle cx="132" cy="144" r="7" fill="#334155"/><circle cx="150" cy="146" r="8" fill="#1e293b"/><circle cx="168" cy="144" r="7" fill="#334155"/>
    <path d="M134 134 Q150 96 166 134 Z" fill="#f97316"/>
    <text x="234" y="122" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#0284c7">← 炉壁间水(10kg)</text>
    <text x="150" y="192" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#334155">22 题图 · 双加热煤炉</text>
  `, 340, 202);

  // Q23: 串联电路电压表测 L1 两端电压（电源3V，电压表示数1V）
  I["phy9-sz-23"] = phyWrap(`
    <rect x="44" y="34" width="232" height="122" fill="none" stroke="#0f172a" stroke-width="2"/>
    ${bulbSym(106, 34, 13)}<text x="106" y="16" text-anchor="middle" font-family="Arial" font-size="12" font-weight="800">L₁</text>
    ${bulbSym(214, 34, 13)}<text x="214" y="16" text-anchor="middle" font-family="Arial" font-size="12" font-weight="800">L₂</text>
    <!-- 电压表 V 并联在 L1 两端 -->
    <path d="M68 34 L68 92 L144 92 L144 34" fill="none" stroke="#0284c7" stroke-width="2"/>
    <circle cx="68" cy="34" r="3" fill="#0284c7"/><circle cx="144" cy="34" r="3" fill="#0284c7"/>
    <circle cx="106" cy="92" r="16" fill="#ffffff" stroke="#0284c7" stroke-width="2.2"/>
    <text x="106" y="97" text-anchor="middle" font-family="Arial" font-size="14" font-weight="800" fill="#0284c7">V</text>
    <text x="106" y="122" text-anchor="middle" font-family="Arial" font-size="11" font-weight="800" fill="#dc2626">示数 1V</text>
    ${cellSym(106, 156)}<text x="106" y="182" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#0f172a">电源 3V</text>
    ${switchSym(196, 156, 224)}<text x="210" y="182" text-anchor="middle" font-family="Arial" font-size="11" font-weight="800">S</text>
  `, 320, 194);

  // Q24: 并联电路两电流表 A1(支路R1) 和 A(干路) + 表盘示数(0.3A / 1.5A)
  I["phy9-sz-24"] = phyWrap(`
    <!-- 甲：并联电路 -->
    <g transform="translate(18,16)">
      <rect x="26" y="24" width="184" height="114" fill="none" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="26" y1="80" x2="210" y2="80" stroke="#0f172a" stroke-width="1.8"/>
      <circle cx="26" cy="80" r="3" fill="#0f172a"/><circle cx="210" cy="80" r="3" fill="#0f172a"/>
      <rect x="64" y="16" width="44" height="16" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
      <text x="86" y="12" text-anchor="middle" font-family="Arial" font-size="11.5" font-weight="800">R₁</text>
      <circle cx="164" cy="24" r="13" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
      <text x="164" y="29" text-anchor="middle" font-family="Arial" font-size="12" font-weight="800" fill="#0284c7">A₁</text>
      <rect x="94" y="72" width="48" height="16" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
      <text x="118" y="68" text-anchor="middle" font-family="Arial" font-size="11.5" font-weight="800">R₂</text>
      <circle cx="210" cy="110" r="13" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>
      <text x="210" y="115" text-anchor="middle" font-family="Arial" font-size="12" font-weight="800" fill="#dc2626">A</text>
      ${cellSym(82, 138)}
      ${switchSym(142, 138, 168)}
      <text x="155" y="128" text-anchor="middle" font-family="Arial" font-size="11" font-weight="800">S</text>
      <text x="118" y="168" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#0f172a">甲</text>
    </g>
    <!-- 乙：电流表表盘指针正中指在 0.3A / 1.5A -->
    <g transform="translate(268,26)">
      <path d="M22 92 A96 96 0 0 1 178 92" fill="none" stroke="#1e293b" stroke-width="2"/>
      <text x="22" y="84" font-family="Arial" font-size="10.5" font-weight="700">0</text>
      <text x="64" y="42" font-family="Arial" font-size="10.5" font-weight="700">1</text>
      <text x="134" y="42" font-family="Arial" font-size="10.5" font-weight="700">2</text>
      <text x="174" y="84" font-family="Arial" font-size="10.5" font-weight="700">3</text>
      <text x="36" y="102" font-family="Arial" font-size="9.5" fill="#475569">0</text>
      <text x="72" y="64" font-family="Arial" font-size="9.5" fill="#475569">0.2</text>
      <text x="122" y="64" font-family="Arial" font-size="9.5" fill="#475569">0.4</text>
      <text x="156" y="102" font-family="Arial" font-size="9.5" fill="#475569">0.6</text>
      <text x="100" y="106" text-anchor="middle" font-family="Arial" font-size="15" font-weight="800" fill="#0284c7">A</text>
      <!-- 指针垂直向上，正中指向 0.3A / 1.5A！ -->
      <line x1="100" y1="124" x2="100" y2="34" stroke="#dc2626" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="100" cy="124" r="4.5" fill="#dc2626"/>
      <text x="100" y="158" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">乙（指针正中：0.3A / 1.5A）</text>
    </g>
  `, 480, 198);

  // Q25: 液态金属镓熔化实验（甲水浴装置 + 乙温度-时间曲线：30℃水平BC、98℃水平D）
  I["phy9-sz-25"] = phyWrap(`
    <!-- 左：甲图 水浴加热镓 -->
    <g transform="translate(18,14)">
      <line x1="26" y1="12" x2="26" y2="162" stroke="#334155" stroke-width="3.5"/>
      <rect x="14" y="160" width="96" height="8" rx="3" fill="#475569"/>
      <rect x="44" y="64" width="60" height="62" rx="4" fill="#e0f2fe" stroke="#334155" stroke-width="2"/>
      <rect x="46" y="80" width="56" height="44" fill="#bae6fd"/>
      <!-- 试管与固体镓 -->
      <rect x="64" y="42" width="20" height="72" rx="10" fill="#f1f5f9" stroke="#1e293b" stroke-width="1.8"/>
      <rect x="66" y="84" width="16" height="28" rx="6" fill="#94a3b8"/>
      <line x1="74" y1="18" x2="74" y2="104" stroke="#dc2626" stroke-width="2"/>
      <path d="M66 150 Q74 132 82 150 Z" fill="#f97316"/>
      <text x="74" y="182" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">图甲 · 水浴加热镓</text>
    </g>
    <!-- 右：乙图 温度-时间图像 -->
    <g transform="translate(186,18)">
      <line x1="42" y1="146" x2="42" y2="14" stroke="#0f172a" stroke-width="2"/>
      <polygon points="42,10 38,18 46,18" fill="#0f172a"/>
      <line x1="42" y1="146" x2="266" y2="146" stroke="#0f172a" stroke-width="2"/>
      <polygon points="270,146 262,142 262,150" fill="#0f172a"/>
      <text x="48" y="18" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="700">温度/℃</text>
      <text x="250" y="164" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="700">时间/min</text>
      <!-- 刻度线：30℃ (y=114), 98℃ (y=40); t=3(74), 4(86), 6(112), 12(186) -->
      <line x1="42" y1="114" x2="112" y2="114" stroke="#94a3b8" stroke-dasharray="4 3"/>
      <text x="36" y="118" text-anchor="end" font-family="Arial" font-size="10.5" font-weight="700">30</text>
      <line x1="42" y1="40" x2="186" y2="40" stroke="#94a3b8" stroke-dasharray="4 3"/>
      <text x="36" y="44" text-anchor="end" font-family="Arial" font-size="10.5" font-weight="700">98</text>
      <line x1="86" y1="114" x2="86" y2="146" stroke="#94a3b8" stroke-dasharray="4 3"/>
      <line x1="112" y1="114" x2="112" y2="146" stroke="#94a3b8" stroke-dasharray="4 3"/>
      <line x1="186" y1="40" x2="186" y2="146" stroke="#94a3b8" stroke-dasharray="4 3"/>
      <text x="42" y="159" text-anchor="middle" font-family="Arial" font-size="10">0</text>
      <text x="74" y="159" text-anchor="middle" font-family="Arial" font-size="10">3</text>
      <text x="86" y="159" text-anchor="middle" font-family="Arial" font-size="10">4</text>
      <text x="112" y="159" text-anchor="middle" font-family="Arial" font-size="10">6</text>
      <text x="186" y="159" text-anchor="middle" font-family="Arial" font-size="10">12</text>
      <!-- 熔化曲线 A -> B(30℃) -> C(30℃) -> D(98℃) -> 水平 -->
      <polyline points="74,146 86,114 112,114 186,40 248,40" fill="none" stroke="#dc2626" stroke-width="2.8" stroke-linejoin="round"/>
      <text x="64" y="138" font-family="Arial" font-size="11" font-weight="800">A</text>
      <text x="84" y="108" font-family="Arial" font-size="11" font-weight="800" fill="#0284c7">B</text>
      <text x="112" y="108" font-family="Arial" font-size="11" font-weight="800" fill="#0284c7">C</text>
      <text x="186" y="33" text-anchor="middle" font-family="Arial" font-size="11" font-weight="800" fill="#dc2626">D</text>
      <text x="150" y="178" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">图乙 · 镓的温度-时间图像</text>
    </g>
  `, 480, 206);

  // Q26: 水沸腾四联图（甲加热装置、乙温度计99℃、丙小明小红曲线、丁水蒸气通入A管对比）
  I["phy9-sz-26"] = phyWrap(`
    <!-- 甲：水沸腾装置 -->
    <g transform="translate(10,14)">
      <rect x="0" y="0" width="110" height="162" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
      <line x1="20" y1="14" x2="20" y2="136" stroke="#334155" stroke-width="3"/>
      <circle cx="62" cy="84" r="24" fill="#e0f2fe" stroke="#334155" stroke-width="2"/>
      <rect x="54" y="36" width="16" height="28" fill="#e0f2fe" stroke="#334155" stroke-width="2"/>
      <line x1="62" y1="18" x2="62" y2="86" stroke="#dc2626" stroke-width="2"/>
      <path d="M55 128 Q62 110 69 128 Z" fill="#f97316"/>
      <text x="55" y="152" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800">甲</text>
    </g>
    <!-- 乙：温度计示数 99℃ -->
    <g transform="translate(128,14)">
      <rect x="0" y="0" width="96" height="162" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
      <text x="64" y="24" font-family="Arial" font-size="11" font-weight="800">℃</text>
      <rect x="34" y="26" width="12" height="106" rx="5" fill="#f1f5f9" stroke="#334155" stroke-width="1.8"/>
      <!-- 刻度：100在y=48, 90在y=118 (每1℃=7px) => 99℃在y=55！ -->
      <rect x="37" y="55" width="6" height="75" fill="#dc2626"/>
      <line x1="22" y1="48" x2="34" y2="48" stroke="#0f172a" stroke-width="2"/><text x="52" y="52" font-family="Arial" font-size="10.5" font-weight="800">100</text>
      <line x1="26" y1="55" x2="34" y2="55" stroke="#dc2626" stroke-width="1.6"/>
      <line x1="26" y1="62" x2="34" y2="62" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="26" y1="69" x2="34" y2="69" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="26" y1="76" x2="34" y2="76" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="24" y1="83" x2="34" y2="83" stroke="#0f172a" stroke-width="1.6"/>
      <line x1="26" y1="90" x2="34" y2="90" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="26" y1="97" x2="34" y2="97" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="26" y1="104" x2="34" y2="104" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="26" y1="111" x2="34" y2="111" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="22" y1="118" x2="34" y2="118" stroke="#0f172a" stroke-width="2"/><text x="52" y="122" font-family="Arial" font-size="10.5" font-weight="800">90</text>
      <text x="48" y="152" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800">乙（99℃）</text>
    </g>
    <!-- 丙：小明与小红温度-时间对比曲线 -->
    <g transform="translate(232,14)">
      <rect x="0" y="0" width="166" height="162" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
      <line x1="30" y1="126" x2="30" y2="20" stroke="#0f172a" stroke-width="1.6"/>
      <line x1="30" y1="126" x2="152" y2="126" stroke="#0f172a" stroke-width="1.6"/>
      <text x="36" y="20" font-size="9" font-weight="700">温度t/℃</text>
      <text x="140" y="140" text-anchor="middle" font-size="8.5" font-weight="700">t/min</text>
      <text x="26" y="36" text-anchor="end" font-size="8.5">100</text>
      <text x="26" y="54" text-anchor="end" font-size="8.5">80</text>
      <text x="26" y="106" text-anchor="end" font-size="8.5">20</text>
      <!-- 小明：从20℃快速升温，4min沸腾后保持水平 -->
      <polyline points="30,104 54,36 138,36" fill="none" stroke="#0284c7" stroke-width="2.2"/>
      <text x="54" y="88" font-size="9.5" font-weight="800" fill="#0284c7">小明</text>
      <!-- 小红：从80℃慢速升温，12min才沸腾 -->
      <polyline points="30,52 104,36 138,36" fill="none" stroke="#dc2626" stroke-width="2.2"/>
      <text x="86" y="58" font-size="9.5" font-weight="800" fill="#dc2626">小红</text>
      <text x="83" y="152" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800">丙</text>
    </g>
    <!-- 丁：水蒸气通入A试管对比B试管 -->
    <g transform="translate(406,14)">
      <rect x="0" y="0" width="144" height="162" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
      <circle cx="42" cy="86" r="20" fill="#e0f2fe" stroke="#334155" stroke-width="1.8"/>
      <path d="M36 126 Q42 110 48 126 Z" fill="#f97316"/>
      <!-- 导气管通入A试管 -->
      <path d="M42 66 L42 28 L96 28 L96 112" fill="none" stroke="#0284c7" stroke-width="2.2"/>
      <!-- 试管 A 与 B -->
      <rect x="88" y="68" width="16" height="60" rx="8" fill="#dbeafe" stroke="#1e293b" stroke-width="1.6"/>
      <rect x="116" y="68" width="16" height="60" rx="8" fill="#dbeafe" stroke="#1e293b" stroke-width="1.6"/>
      <text x="96" y="140" text-anchor="middle" font-family="Arial" font-size="10.5" font-weight="800">A</text>
      <text x="124" y="140" text-anchor="middle" font-family="Arial" font-size="10.5" font-weight="800">B</text>
      <text x="72" y="154" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800">丁</text>
    </g>
  `, 560, 188);

  // Q27: 并联电路电流探究实物图（未连完干路与两灯右端）
  function q27Base(withAnswerWires) {
    return phyWrap(`
      <!-- 两节干电池（左−，右+） -->
      <rect x="44" y="24" width="94" height="22" rx="5" fill="#64748b" stroke="#0f172a" stroke-width="2"/>
      <text x="34" y="39" font-family="Arial" font-size="13" font-weight="900" fill="#0f172a">−</text>
      <text x="148" y="39" font-family="Arial" font-size="13" font-weight="900" fill="#dc2626">+</text>
      <!-- 开关 S -->
      <rect x="196" y="28" width="50" height="16" rx="4" fill="#cbd5e1" stroke="#334155" stroke-width="1.8"/>
      <circle cx="206" cy="36" r="3" fill="#0f172a"/><circle cx="236" cy="36" r="3" fill="#0f172a"/>
      <line x1="206" y1="36" x2="232" y2="20" stroke="#dc2626" stroke-width="2.5" stroke-linecap="round"/>
      <text x="220" y="17" text-anchor="middle" font-family="Arial" font-size="12" font-weight="800">S</text>
      <!-- 灯泡 L1 与 L2 -->
      <g transform="translate(76,74)">
        <rect x="0" y="18" width="44" height="14" rx="3" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>
        <circle cx="22" cy="10" r="10" fill="#fef08a" stroke="#ca8a04" stroke-width="1.8"/>
        <circle cx="8" cy="25" r="3" fill="#0f172a"/><circle cx="36" cy="25" r="3" fill="#0f172a"/>
        <text x="48" y="16" font-family="Arial" font-size="11.5" font-weight="800">L₁</text>
      </g>
      <g transform="translate(76,136)">
        <rect x="0" y="18" width="44" height="14" rx="3" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>
        <circle cx="22" cy="10" r="10" fill="#fef08a" stroke="#ca8a04" stroke-width="1.8"/>
        <circle cx="8" cy="25" r="3" fill="#0f172a"/><circle cx="36" cy="25" r="3" fill="#0f172a"/>
        <text x="48" y="16" font-family="Arial" font-size="11.5" font-weight="800">L₂</text>
      </g>
      <!-- 电流表（−, 0.6, 3 三个接线柱） -->
      <g transform="translate(182,88)">
        <rect x="0" y="0" width="66" height="58" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
        <text x="33" y="28" text-anchor="middle" font-family="Arial" font-size="16" font-weight="800" fill="#0284c7">A</text>
        <circle cx="14" cy="46" r="3.5" fill="#0f172a"/><text x="14" y="56" text-anchor="middle" font-size="8.5" font-weight="800">−</text>
        <circle cx="33" cy="46" r="3.5" fill="#dc2626"/><text x="33" y="56" text-anchor="middle" font-size="8" font-weight="800">0.6</text>
        <circle cx="52" cy="46" r="3.5" fill="#94a3b8"/><text x="52" y="56" text-anchor="middle" font-size="8.5" font-weight="800">3</text>
      </g>
      <!-- 题目已连接的导线（黑色） -->
      <path d="M44 35 C20 56, 26 98, 84 99" fill="none" stroke="#0f172a" stroke-width="2"/>
      <path d="M84 99 C54 114, 54 152, 84 161" fill="none" stroke="#0f172a" stroke-width="2"/>
      <path d="M138 35 C166 54, 186 46, 206 36" fill="none" stroke="#0f172a" stroke-width="2"/>
      <path d="M236 36 C276 58, 274 156, 215 134" fill="none" stroke="#0f172a" stroke-width="2"/>
      ${withAnswerWires ? `
        <!-- 官方标准答案补画导线（醒目红色）：L1右 + L2右 并接后连入电流表负接线柱！ -->
        <path d="M112 99 C144 86, 168 118, 196 134" fill="none" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>
        <path d="M112 161 C146 168, 174 154, 196 134" fill="none" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>
        <text x="150" y="196" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#15803d">27(2) 官方参考连线（红线：L₁、L₂ 右端并入电流表“−”柱）</text>
      ` : `
        <text x="150" y="196" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#334155">27 题图 · 测量并联电路干路电流（待补全连线）</text>
      `}
    `, 310, 208);
  }
  I["phy9-sz-27"] = q27Base(false);
  I["phy9-sz-ans27"] = q27Base(true);

  // 映射表：将九年级市中区物理真题各题配图、选项图及官方参考作图精准绑定
  const M = (window.JINAN_PAPER_VISUAL_MAP = window.JINAN_PAPER_VISUAL_MAP || { sections: {}, questions: {}, options: {}, answers: {} });
  M.options = M.options || {};
  M.answers = M.answers || {};
  Object.assign(M.questions, {
    "jn-9-phy-shizhong-2026::sec-single::2": "phy9-sz-2",
    "jn-9-phy-shizhong-2026::sec-single::3": "phy9-sz-3",
    "jn-9-phy-shizhong-2026::sec-single::5": "phy9-sz-5",
    "jn-9-phy-shizhong-2026::sec-single::6": "phy9-sz-6",
    "jn-9-phy-shizhong-2026::sec-single::8": "phy9-sz-8",
    "jn-9-phy-shizhong-2026::sec-single::9": "phy9-sz-9",
    "jn-9-phy-shizhong-2026::sec-single::10": "phy9-sz-10",
    "jn-9-phy-shizhong-2026::sec-multi::13": "phy9-sz-13",
    "jn-9-phy-shizhong-2026::sec-multi::14": "phy9-sz-14",
    "jn-9-phy-shizhong-2026::sec-multi::15": "phy9-sz-15",
    "jn-9-phy-shizhong-2026::sec-fill::16(1)": "phy9-sz-16",
    "jn-9-phy-shizhong-2026::sec-fill::18(1)": "phy9-sz-18",
    "jn-9-phy-shizhong-2026::sec-fill::19(1)": "phy9-sz-19",
    "jn-9-phy-shizhong-2026::sec-calc::22(1)": "phy9-sz-22",
    "jn-9-phy-shizhong-2026::sec-calc::23": "phy9-sz-23",
    "jn-9-phy-shizhong-2026::sec-calc::24(1)": "phy9-sz-24",
    "jn-9-phy-shizhong-2026::sec-exp::25(1)": "phy9-sz-25",
    "jn-9-phy-shizhong-2026::sec-exp::26(1)": "phy9-sz-26",
    "jn-9-phy-shizhong-2026::sec-exp::27(1)": "phy9-sz-27"
  });
  Object.assign(M.options, {
    "jn-9-phy-shizhong-2026::sec-single::8": {
      A: "opt-phy9-8-A",
      B: "opt-phy9-8-B",
      C: "opt-phy9-8-C",
      D: "opt-phy9-8-D"
    }
  });
  Object.assign(M.answers, {
    "jn-9-phy-shizhong-2026::sec-calc::20": "phy9-sz-ans20",
    "jn-9-phy-shizhong-2026::sec-calc::21": "phy9-sz-ans21",
    "jn-9-phy-shizhong-2026::sec-exp::27(2)": "phy9-sz-ans27"
  });
})();