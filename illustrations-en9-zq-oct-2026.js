/**
 * 泉城学库 PRO · 2026年10月济南市章丘区九年级上学期英语学情调研（区统考月考）1:1 零剧透全彩高清矢量图库
 * 严格对照原卷第3、4、7、12页全部插图 1:1 精确还原：
 * - en9-zq-oct-readA（阅读A四项人类非遗：11档算盘、节气圆章、三人太极、春节福字鞭炮）
 * - en9-zq-oct-readD（阅读D荒漠化治理三联图：straw checkerboards / solar panels / drone）
 * - en9-zq-oct-q56~q60（情境运用五图：隧道、去大城市工作、钱学森、APPLE单词卡、Frank植树）
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function zqWrap(w, h, body, label) {
    const wide = w >= 480 ? ' data-wide="1"' : '';
    return `<svg viewBox="0 0 ${w} ${h}"${wide} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || '英语原卷配图'}"><rect width="${w}" height="${h}" rx="12" fill="#fffdf8" stroke="#cbd5e1" stroke-width="1.5"/>${body}</svg>`;
  }

  // Passage A: Four Intangible Cultural Heritages of Humanity (4-panel horizontal overview)
  I["en9-zq-oct-readA"] = zqWrap(620, 178, `
    <rect x="12" y="10" width="596" height="28" rx="7" fill="#1e3a5f"/>
    <text x="310" y="29" text-anchor="middle" font-family="Microsoft YaHei, Arial, sans-serif" font-size="12.5" font-weight="800" fill="#ffffff">Four Intangible Cultural Heritages of Humanity（人类非物质文化遗产）</text>
    <!-- Panel 1: Chinese Zhusuan (11-rod 2+5 Abacus) -->
    <g transform="translate(14,46)">
      <rect width="142" height="122" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.3"/>
      <!-- 木质双框11档算盘 -->
      <rect x="12" y="14" width="118" height="74" rx="4" fill="#92400e" stroke="#451a03" stroke-width="1.6"/>
      <rect x="18" y="20" width="106" height="62" rx="2" fill="#fef3c7"/>
      <line x1="18" y1="42" x2="124" y2="42" stroke="#78350f" stroke-width="3.2"/>
      <!-- 11 根竖档与上2下5算珠 -->
      <g stroke="#92400e" stroke-width="1">
        <line x1="25" y1="20" x2="25" y2="82"/><line x1="34" y1="20" x2="34" y2="82"/><line x1="43" y1="20" x2="43" y2="82"/>
        <line x1="52" y1="20" x2="52" y2="82"/><line x1="61" y1="20" x2="61" y2="82"/><line x1="70" y1="20" x2="70" y2="82"/>
        <line x1="79" y1="20" x2="79" y2="82"/><line x1="88" y1="20" x2="88" y2="82"/><line x1="97" y1="20" x2="97" y2="82"/>
        <line x1="106" y1="20" x2="106" y2="82"/><line x1="115" y1="20" x2="115" y2="82"/>
      </g>
      <g fill="#b45309" stroke="#451a03" stroke-width="0.6">
        <ellipse cx="25" cy="25" rx="3.4" ry="2.2"/><ellipse cx="25" cy="31" rx="3.4" ry="2.2"/>
        <ellipse cx="34" cy="25" rx="3.4" ry="2.2"/><ellipse cx="34" cy="37" rx="3.4" ry="2.2"/>
        <ellipse cx="43" cy="25" rx="3.4" ry="2.2"/><ellipse cx="43" cy="37" rx="3.4" ry="2.2"/>
        <ellipse cx="52" cy="25" rx="3.4" ry="2.2"/><ellipse cx="52" cy="31" rx="3.4" ry="2.2"/>
        <ellipse cx="61" cy="25" rx="3.4" ry="2.2"/><ellipse cx="61" cy="37" rx="3.4" ry="2.2"/>
        <ellipse cx="70" cy="25" rx="3.4" ry="2.2"/><ellipse cx="70" cy="31" rx="3.4" ry="2.2"/>
        <ellipse cx="79" cy="25" rx="3.4" ry="2.2"/><ellipse cx="79" cy="31" rx="3.4" ry="2.2"/>
        <ellipse cx="88" cy="25" rx="3.4" ry="2.2"/><ellipse cx="88" cy="31" rx="3.4" ry="2.2"/>
        <ellipse cx="97" cy="25" rx="3.4" ry="2.2"/><ellipse cx="97" cy="31" rx="3.4" ry="2.2"/>
        <ellipse cx="106" cy="25" rx="3.4" ry="2.2"/><ellipse cx="106" cy="31" rx="3.4" ry="2.2"/>
        <ellipse cx="115" cy="25" rx="3.4" ry="2.2"/><ellipse cx="115" cy="31" rx="3.4" ry="2.2"/>
        <!-- 下珠拨算形态 -->
        <ellipse cx="25" cy="48" rx="3.4" ry="2.2"/><ellipse cx="25" cy="70" rx="3.4" ry="2.2"/><ellipse cx="25" cy="76" rx="3.4" ry="2.2"/>
        <ellipse cx="34" cy="48" rx="3.4" ry="2.2"/><ellipse cx="34" cy="54" rx="3.4" ry="2.2"/><ellipse cx="34" cy="76" rx="3.4" ry="2.2"/>
        <ellipse cx="43" cy="48" rx="3.4" ry="2.2"/><ellipse cx="43" cy="64" rx="3.4" ry="2.2"/><ellipse cx="43" cy="76" rx="3.4" ry="2.2"/>
        <ellipse cx="52" cy="48" rx="3.4" ry="2.2"/><ellipse cx="52" cy="54" rx="3.4" ry="2.2"/><ellipse cx="52" cy="60" rx="3.4" ry="2.2"/>
        <ellipse cx="61" cy="48" rx="3.4" ry="2.2"/><ellipse cx="61" cy="70" rx="3.4" ry="2.2"/><ellipse cx="61" cy="76" rx="3.4" ry="2.2"/>
        <ellipse cx="70" cy="48" rx="3.4" ry="2.2"/><ellipse cx="70" cy="54" rx="3.4" ry="2.2"/><ellipse cx="70" cy="76" rx="3.4" ry="2.2"/>
        <ellipse cx="79" cy="64" rx="3.4" ry="2.2"/><ellipse cx="79" cy="70" rx="3.4" ry="2.2"/><ellipse cx="79" cy="76" rx="3.4" ry="2.2"/>
        <ellipse cx="88" cy="48" rx="3.4" ry="2.2"/><ellipse cx="88" cy="70" rx="3.4" ry="2.2"/><ellipse cx="88" cy="76" rx="3.4" ry="2.2"/>
        <ellipse cx="97" cy="48" rx="3.4" ry="2.2"/><ellipse cx="97" cy="54" rx="3.4" ry="2.2"/><ellipse cx="97" cy="76" rx="3.4" ry="2.2"/>
        <ellipse cx="106" cy="64" rx="3.4" ry="2.2"/><ellipse cx="106" cy="70" rx="3.4" ry="2.2"/><ellipse cx="106" cy="76" rx="3.4" ry="2.2"/>
        <ellipse cx="115" cy="48" rx="3.4" ry="2.2"/><ellipse cx="115" cy="70" rx="3.4" ry="2.2"/><ellipse cx="115" cy="76" rx="3.4" ry="2.2"/>
      </g>
      <text x="71" y="106" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="800" fill="#78350f">Chinese Zhusuan</text>
      <text x="71" y="118" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="700" fill="#a16207">(2013)</text>
    </g>

    <!-- Panel 2: The 24 Solar Terms (4x3 Medallions) -->
    <g transform="translate(164,46)">
      <rect width="142" height="122" rx="8" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.3"/>
      <g transform="translate(17,10)">
        <circle cx="18" cy="14" r="11" fill="#dcfce7" stroke="#15803d" stroke-width="1.2"/>
        <text x="18" y="17" text-anchor="middle" font-family="Microsoft YaHei" font-size="7" font-weight="800" fill="#166534">立春</text>
        <circle cx="54" cy="14" r="11" fill="#fce7f3" stroke="#be185d" stroke-width="1.2"/>
        <text x="54" y="17" text-anchor="middle" font-family="Microsoft YaHei" font-size="7" font-weight="800" fill="#9d174d">春分</text>
        <circle cx="90" cy="14" r="11" fill="#fef9c3" stroke="#a16207" stroke-width="1.2"/>
        <text x="90" y="17" text-anchor="middle" font-family="Microsoft YaHei" font-size="7" font-weight="800" fill="#854d0e">芒种</text>

        <circle cx="18" cy="40" r="11" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.2"/>
        <text x="18" y="43" text-anchor="middle" font-family="Microsoft YaHei" font-size="7" font-weight="800" fill="#1e40af">夏至</text>
        <circle cx="54" cy="40" r="11" fill="#ffedd5" stroke="#c2410c" stroke-width="1.2"/>
        <text x="54" y="43" text-anchor="middle" font-family="Microsoft YaHei" font-size="7" font-weight="800" fill="#9a3412">立秋</text>
        <circle cx="90" cy="40" r="11" fill="#fef3c7" stroke="#b45309" stroke-width="1.2"/>
        <text x="90" y="43" text-anchor="middle" font-family="Microsoft YaHei" font-size="7" font-weight="800" fill="#92400e">秋分</text>

        <circle cx="18" cy="66" r="11" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.2"/>
        <text x="18" y="69" text-anchor="middle" font-family="Microsoft YaHei" font-size="7" font-weight="800" fill="#075985">寒露</text>
        <circle cx="54" cy="66" r="11" fill="#e2e8f0" stroke="#475569" stroke-width="1.2"/>
        <text x="54" y="69" text-anchor="middle" font-family="Microsoft YaHei" font-size="7" font-weight="800" fill="#334155">冬至</text>
        <circle cx="90" cy="66" r="11" fill="#eff6ff" stroke="#2563eb" stroke-width="1.2"/>
        <text x="90" y="69" text-anchor="middle" font-family="Microsoft YaHei" font-size="7" font-weight="800" fill="#1d4ed8">大寒</text>
      </g>
      <text x="71" y="106" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.2" font-weight="800" fill="#166534">The 24 Solar Terms</text>
      <text x="71" y="118" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="700" fill="#15803d">(2016)</text>
    </g>

    <!-- Panel 3: Tai Chi (3 figures in bow stance) -->
    <g transform="translate(314,46)">
      <rect width="142" height="122" rx="8" fill="#f0f9ff" stroke="#38bdf8" stroke-width="1.3"/>
      <!-- 三位太极拳练习者弓步推手 -->
      <path d="M18,86 Q71,80 124,86" fill="none" stroke="#94a3b8" stroke-width="1.6"/>
      <!-- 后左 -->
      <g transform="translate(36,24) scale(0.86)">
        <circle cx="0" cy="0" r="6" fill="#fde68a" stroke="#1e293b" stroke-width="1.3"/>
        <path d="M0,6 L-4,26 L-14,46 M-4,26 L10,46" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round" fill="none"/>
        <path d="M-2,12 Q-14,10 -20,4 M0,14 Q-10,20 -16,18" stroke="#0284c7" stroke-width="2.8" stroke-linecap="round" fill="none"/>
      </g>
      <!-- 后右 -->
      <g transform="translate(106,24) scale(0.86)">
        <circle cx="0" cy="0" r="6" fill="#fde68a" stroke="#1e293b" stroke-width="1.3"/>
        <path d="M0,6 L-4,26 L-14,46 M-4,26 L10,46" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round" fill="none"/>
        <path d="M-2,12 Q-14,10 -20,4 M0,14 Q-10,20 -16,18" stroke="#0284c7" stroke-width="2.8" stroke-linecap="round" fill="none"/>
      </g>
      <!-- 前中主角 -->
      <g transform="translate(72,22)">
        <circle cx="0" cy="0" r="6.8" fill="#fde68a" stroke="#0f172a" stroke-width="1.5"/>
        <path d="M-7,10 L7,10 L9,32 L-9,32 Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
        <path d="M-4,32 L-15,58 M4,32 L14,58" stroke="#1e293b" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M-7,14 Q-20,11 -26,4 M4,16 Q-8,23 -16,20" stroke="#0284c7" stroke-width="3.2" stroke-linecap="round" fill="none"/>
      </g>
      <text x="71" y="106" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="800" fill="#0369a1">Tai Chi</text>
      <text x="71" y="118" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="700" fill="#0284c7">(2020)</text>
    </g>

    <!-- Panel 4: The Spring Festival (Hanging Firecrackers & 福) -->
    <g transform="translate(464,46)">
      <rect width="142" height="122" rx="8" fill="#fef2f2" stroke="#f87171" stroke-width="1.3"/>
      <!-- 顶部挂环 -->
      <circle cx="71" cy="14" r="4" fill="none" stroke="#b91c1c" stroke-width="1.8"/>
      <!-- 红色鞭炮串双尾 -->
      <g fill="#dc2626" stroke="#7f1d1d" stroke-width="0.9">
        <rect x="52" y="42" width="16" height="6" rx="2" transform="rotate(-18 60 45)"/>
        <rect x="74" y="42" width="16" height="6" rx="2" transform="rotate(18 82 45)"/>
        <rect x="48" y="54" width="16" height="6" rx="2" transform="rotate(-20 56 57)"/>
        <rect x="78" y="54" width="16" height="6" rx="2" transform="rotate(20 86 57)"/>
        <rect x="44" y="66" width="16" height="6" rx="2" transform="rotate(-22 52 69)"/>
        <rect x="82" y="66" width="16" height="6" rx="2" transform="rotate(22 90 69)"/>
        <rect x="38" y="78" width="16" height="6" rx="2" transform="rotate(-25 46 81)"/>
        <rect x="88" y="78" width="16" height="6" rx="2" transform="rotate(25 96 81)"/>
      </g>
      <!-- 菱形福字牌 -->
      <polygon points="71,18 90,37 71,56 52,37" fill="#dc2626" stroke="#facc15" stroke-width="2"/>
      <text x="71" y="43" text-anchor="middle" font-family="KaiTi, SimSun, serif" font-size="18" font-weight="900" fill="#fef08a">福</text>
      <!-- 火花动效 -->
      <g stroke="#f59e0b" stroke-width="1.4" stroke-linecap="round">
        <line x1="34" y1="36" x2="26" y2="30"/><line x1="108" y1="36" x2="116" y2="30"/>
        <line x1="28" y1="64" x2="22" y2="66"/><line x1="114" y1="64" x2="120" y2="66"/>
      </g>
      <text x="71" y="106" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.2" font-weight="800" fill="#991b1b">The Spring Festival</text>
      <text x="71" y="118" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="700" fill="#dc2626">(2024)</text>
    </g>
  `, "阅读A四项人类非遗图示");

  // Passage D: 3-panel Desertification Control Technologies diagram
  I["en9-zq-oct-readD"] = zqWrap(260, 278, `
    <rect x="10" y="10" width="240" height="258" rx="8" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
    <!-- Panel 1: straw checkerboards -->
    <g transform="translate(18,18)">
      <rect width="128" height="72" rx="5" fill="#fef3c7" stroke="#b45309" stroke-width="1.2"/>
      <!-- 透视草方格沙障 -->
      <g stroke="#92400e" stroke-width="1.6">
        <line x1="10" y1="72" x2="48" y2="18"/><line x1="42" y1="72" x2="64" y2="18"/>
        <line x1="76" y1="72" x2="80" y2="18"/><line x1="112" y1="72" x2="96" y2="18"/>
        <line x1="20" y1="54" x2="118" y2="54"/><line x1="30" y1="38" x2="108" y2="38"/>
        <line x1="40" y1="25" x2="100" y2="25"/>
      </g>
      <circle cx="64" cy="46" r="3" fill="#16a34a"/><circle cx="88" cy="46" r="3" fill="#16a34a"/>
      <circle cx="46" cy="62" r="3.2" fill="#16a34a"/><circle cx="76" cy="62" r="3.2" fill="#16a34a"/>
      <text x="138" y="34" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#0f172a">straw</text>
      <text x="138" y="52" font-family="Arial, sans-serif" font-size="12" font-weight="800" fill="#0f172a">checkerboards</text>
    </g>
    <line x1="10" y1="98" x2="250" y2="98" stroke="#0f172a" stroke-width="1.3"/>
    <!-- Panel 2: solar panels -->
    <g transform="translate(18,106)">
      <rect width="128" height="72" rx="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
      <rect x="0" y="48" width="128" height="24" fill="#fde68a"/>
      <!-- 两排倾斜光伏太阳能板 -->
      <polygon points="14,56 36,24 88,24 66,56" fill="#1e3a8a" stroke="#0f172a" stroke-width="1.3"/>
      <line x1="25" y1="40" x2="77" y2="40" stroke="#93c5fd" stroke-width="1"/>
      <line x1="44" y1="24" x2="22" y2="56" stroke="#93c5fd" stroke-width="1"/>
      <line x1="66" y1="24" x2="44" y2="56" stroke="#93c5fd" stroke-width="1"/>
      <polygon points="74,56 92,30 122,30 104,56" fill="#1d4ed8" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="83" y1="43" x2="113" y2="43" stroke="#93c5fd" stroke-width="1"/>
      <text x="138" y="42" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#0f172a">solar panels</text>
    </g>
    <line x1="10" y1="186" x2="250" y2="186" stroke="#0f172a" stroke-width="1.3"/>
    <!-- Panel 3: drone -->
    <g transform="translate(18,194)">
      <rect width="128" height="66" rx="5" fill="#f0f9ff" stroke="#64748b" stroke-width="1.2"/>
      <path d="M0,52 Q36,44 74,52 T128,50 L128,66 L0,66 Z" fill="#fcd34d"/>
      <!-- 四旋翼无人机 -->
      <line x1="34" y1="22" x2="94" y2="34" stroke="#334155" stroke-width="2.6"/>
      <line x1="34" y1="34" x2="94" y2="22" stroke="#334155" stroke-width="2.6"/>
      <rect x="52" y="21" width="24" height="14" rx="5" fill="#0f172a"/>
      <circle cx="64" cy="36" r="3.5" fill="#0284c7"/>
      <ellipse cx="32" cy="20" rx="14" ry="3.2" fill="#94a3b8" stroke="#334155" stroke-width="1"/>
      <ellipse cx="96" cy="20" rx="14" ry="3.2" fill="#94a3b8" stroke="#334155" stroke-width="1"/>
      <ellipse cx="32" cy="36" rx="14" ry="3.2" fill="#94a3b8" stroke="#334155" stroke-width="1"/>
      <ellipse cx="96" cy="36" rx="14" ry="3.2" fill="#94a3b8" stroke="#334155" stroke-width="1"/>
      <text x="138" y="39" font-family="Arial, sans-serif" font-size="13.5" font-weight="800" fill="#0f172a">drone</text>
    </g>
  `, "阅读D荒漠化治理三项科技图示");

  // Q56: Highway Tunnel labeled "隧道"
  I["en9-zq-oct-q56"] = zqWrap(260, 200, `
    <!-- 山体轮廓与隧道拱门 -->
    <rect x="16" y="14" width="228" height="148" rx="8" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.6"/>
    <path d="M16,66 Q70,22 130,22 Q190,22 244,66 L244,162 L16,162 Z" fill="#64748b"/>
    <!-- 半圆石砌拱券 -->
    <path d="M46,162 L46,104 A84,84 0 0 1 214,104 L214,162 Z" fill="#94a3b8" stroke="#0f172a" stroke-width="2"/>
    <path d="M62,162 L62,106 A68,68 0 0 1 198,106 L198,162 Z" fill="#1e293b"/>
    <!-- 拱顶隧道透视肋线 -->
    <path d="M84,162 L84,116 A46,46 0 0 1 176,116 L176,162" fill="none" stroke="#475569" stroke-width="1.6"/>
    <path d="M104,162 L104,126 A26,26 0 0 1 156,126 L156,162" fill="none" stroke="#475569" stroke-width="1.4"/>
    <!-- 双车道透视公路与虚线 -->
    <polygon points="44,162 216,162 156,130 104,130" fill="#334155"/>
    <line x1="130" y1="132" x2="130" y2="162" stroke="#facc15" stroke-width="2.5" stroke-dasharray="6 4"/>
    <!-- 底部中文标签：隧道 -->
    <rect x="92" y="168" width="76" height="24" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
    <text x="130" y="185" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13.5" font-weight="800" fill="#0f172a">隧道</text>
  `, "第56题配图：隧道");

  // Q57: People walking with bags in front of city skyscrapers labeled "去大城市工作"
  I["en9-zq-oct-q57"] = zqWrap(260, 200, `
    <rect x="16" y="14" width="228" height="148" rx="8" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.6"/>
    <!-- 高楼群背景 -->
    <rect x="24" y="34" width="32" height="92" fill="#94a3b8" stroke="#334155" stroke-width="1.2"/>
    <rect x="62" y="22" width="40" height="104" fill="#64748b" stroke="#334155" stroke-width="1.2"/>
    <rect x="108" y="30" width="34" height="96" fill="#94a3b8" stroke="#334155" stroke-width="1.2"/>
    <rect x="148" y="18" width="44" height="108" fill="#475569" stroke="#1e293b" stroke-width="1.2"/>
    <rect x="198" y="38" width="38" height="88" fill="#94a3b8" stroke="#334155" stroke-width="1.2"/>
    <!-- 窗户网格 -->
    <g fill="#e2e8f0" opacity="0.8">
      <rect x="70" y="30" width="8" height="6"/><rect x="84" y="30" width="8" height="6"/>
      <rect x="70" y="44" width="8" height="6"/><rect x="84" y="44" width="8" height="6"/>
      <rect x="156" y="28" width="10" height="6"/><rect x="174" y="28" width="10" height="6"/>
      <rect x="156" y="42" width="10" height="6"/><rect x="174" y="42" width="10" height="6"/>
      <rect x="156" y="56" width="10" height="6"/><rect x="174" y="56" width="10" height="6"/>
    </g>
    <!-- 地面 -->
    <rect x="16" y="126" width="228" height="36" fill="#cbd5e1"/>
    <!-- 携行李袋前行的人群 -->
    <g transform="translate(56,96)">
      <circle cx="0" cy="0" r="8" fill="#fed7aa" stroke="#0f172a" stroke-width="1.3"/>
      <rect x="-8" y="9" width="16" height="24" rx="4" fill="#0284c7" stroke="#0f172a" stroke-width="1.3"/>
      <line x1="-4" y1="33" x2="-7" y2="52" stroke="#1e293b" stroke-width="3"/><line x1="4" y1="33" x2="8" y2="52" stroke="#1e293b" stroke-width="3"/>
      <rect x="9" y="24" width="14" height="18" rx="2" fill="#b45309" stroke="#451a03" stroke-width="1.2"/>
    </g>
    <g transform="translate(116,92)">
      <circle cx="0" cy="0" r="8.5" fill="#fed7aa" stroke="#0f172a" stroke-width="1.3"/>
      <rect x="-9" y="10" width="18" height="26" rx="4" fill="#f97316" stroke="#0f172a" stroke-width="1.3"/>
      <line x1="-4" y1="36" x2="-8" y2="56" stroke="#1e293b" stroke-width="3.2"/><line x1="4" y1="36" x2="9" y2="56" stroke="#1e293b" stroke-width="3.2"/>
      <rect x="-22" y="26" width="13" height="20" rx="2" fill="#475569" stroke="#0f172a" stroke-width="1.2"/>
    </g>
    <g transform="translate(182,96)">
      <circle cx="0" cy="0" r="8" fill="#fed7aa" stroke="#0f172a" stroke-width="1.3"/>
      <rect x="-8" y="9" width="16" height="24" rx="4" fill="#16a34a" stroke="#0f172a" stroke-width="1.3"/>
      <line x1="-4" y1="33" x2="-7" y2="52" stroke="#1e293b" stroke-width="3"/><line x1="4" y1="33" x2="8" y2="52" stroke="#1e293b" stroke-width="3"/>
      <rect x="8" y="28" width="14" height="14" rx="2" fill="#7c2d12" stroke="#0f172a" stroke-width="1.2"/>
    </g>
    <!-- 底部中文标签：去大城市工作 -->
    <rect x="68" y="168" width="124" height="24" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
    <text x="130" y="185" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#0f172a">去大城市工作</text>
  `, "第57题配图：去大城市工作");

  // Q58: Portrait of Qian Xuesen with orbit & rocket background labeled "钱学森"
  I["en9-zq-oct-q58"] = zqWrap(260, 200, `
    <rect x="16" y="14" width="228" height="148" rx="8" fill="#eff6ff" stroke="#0f172a" stroke-width="1.6"/>
    <!-- 航天轨道与小火箭背景 -->
    <ellipse cx="130" cy="84" rx="96" ry="32" transform="rotate(-22 130 84)" fill="none" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="6 4"/>
    <g transform="translate(206,36) rotate(32)">
      <path d="M0,-12 L6,4 L-6,4 Z" fill="#dc2626" stroke="#0f172a" stroke-width="1"/>
      <rect x="-4" y="4" width="8" height="10" fill="#ffffff" stroke="#0f172a" stroke-width="1"/>
      <polygon points="-4,14 -8,18 -4,18" fill="#dc2626"/><polygon points="4,14 8,18 4,18" fill="#dc2626"/>
    </g>
    <g fill="#f59e0b">
      <circle cx="44" cy="38" r="2.5"/><circle cx="62" cy="54" r="2"/><circle cx="212" cy="112" r="2.5"/><circle cx="48" cy="122" r="2"/>
    </g>
    <!-- 钱学森科学家半身肖像 -->
    <path d="M74,162 C76,124 98,112 130,112 C162,112 184,124 186,162 Z" fill="#334155" stroke="#0f172a" stroke-width="1.6"/>
    <polygon points="116,112 130,136 144,112" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
    <ellipse cx="130" cy="72" rx="28" ry="34" fill="#fde68a" stroke="#0f172a" stroke-width="1.6"/>
    <!-- 背头银发 -->
    <path d="M103,64 C103,38 157,38 157,64 C150,48 110,48 103,64 Z" fill="#64748b" stroke="#0f172a" stroke-width="1.2"/>
    <!-- 黑框眼镜 -->
    <rect x="110" y="66" width="16" height="11" rx="3" fill="#ffffff" fill-opacity="0.5" stroke="#0f172a" stroke-width="2"/>
    <rect x="134" y="66" width="16" height="11" rx="3" fill="#ffffff" fill-opacity="0.5" stroke="#0f172a" stroke-width="2"/>
    <line x1="126" y1="71" x2="134" y2="71" stroke="#0f172a" stroke-width="2"/>
    <circle cx="118" cy="71.5" r="2" fill="#0f172a"/><circle cx="142" cy="71.5" r="2" fill="#0f172a"/>
    <path d="M122,90 Q130,96 138,90" fill="none" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round"/>
    <!-- 底部中文标签：钱学森 -->
    <rect x="90" y="168" width="80" height="24" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
    <text x="130" y="185" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13.5" font-weight="800" fill="#0f172a">钱学森</text>
  `, "第58题配图：钱学森");

  // Q59: Apple Word Card labeled "APPLE" and "apple"
  I["en9-zq-oct-q59"] = zqWrap(260, 200, `
    <rect x="34" y="12" width="192" height="176" rx="12" fill="#fffbeb" stroke="#0f172a" stroke-width="2"/>
    <text x="130" y="42" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-size="22" font-weight="900" fill="#0f172a" letter-spacing="2">APPLE</text>
    <!-- 红色写实苹果 -->
    <path d="M130,70 C114,56 88,68 92,102 C95,126 114,142 130,136 C146,142 165,126 168,102 C172,68 146,56 130,70 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.8"/>
    <ellipse cx="112" cy="92" rx="6" ry="14" transform="rotate(-18 112 92)" fill="#fca5a5" opacity="0.65"/>
    <path d="M130,68 Q133,55 138,50" fill="none" stroke="#78350f" stroke-width="3" stroke-linecap="round"/>
    <path d="M134,58 C144,48 158,52 154,62 C146,66 138,64 134,58 Z" fill="#16a34a" stroke="#14532d" stroke-width="1.2"/>
    <!-- 底部小写药丸框 apple -->
    <rect x="86" y="150" width="88" height="24" rx="12" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
    <text x="130" y="167" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#0f172a">apple</text>
  `, "第59题配图：APPLE单词卡");

  // Q60: Boy planting a sapling outdoors labeled "Frank"
  I["en9-zq-oct-q60"] = zqWrap(260, 200, `
    <rect x="16" y="14" width="228" height="148" rx="8" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.6"/>
    <!-- 太阳与云朵 -->
    <circle cx="212" cy="40" r="13" fill="#facc15" stroke="#ca8a04" stroke-width="1.5"/>
    <g stroke="#f59e0b" stroke-width="1.8" stroke-linecap="round">
      <line x1="212" y1="20" x2="212" y2="24"/><line x1="212" y1="56" x2="212" y2="60"/>
      <line x1="192" y1="40" x2="196" y2="40"/><line x1="228" y1="40" x2="232" y2="40"/>
      <line x1="198" y1="26" x2="201" y2="29"/><line x1="223" y1="51" x2="226" y2="54"/>
    </g>
    <path d="M36,44 Q42,32 56,36 Q66,30 74,40 Q82,42 78,50 L36,50 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
    <!-- 草地与树坑土堆 -->
    <rect x="16" y="122" width="228" height="40" fill="#bbf7d0"/>
    <ellipse cx="158" cy="144" rx="28" ry="9" fill="#92400e" stroke="#451a03" stroke-width="1.3"/>
    <!-- 树苗 -->
    <line x1="158" y1="142" x2="158" y2="94" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>
    <circle cx="146" cy="96" r="12" fill="#22c55e" stroke="#15803d" stroke-width="1.3"/>
    <circle cx="170" cy="96" r="12" fill="#22c55e" stroke="#15803d" stroke-width="1.3"/>
    <circle cx="158" cy="84" r="13" fill="#4ade80" stroke="#15803d" stroke-width="1.3"/>
    <!-- 戴遮阳帽蹲下植树的男孩 Frank -->
    <g transform="translate(96,86)">
      <!-- 遮阳帽 -->
      <ellipse cx="0" cy="-14" rx="18" ry="4.5" fill="#f59e0b" stroke="#92400e" stroke-width="1.3"/>
      <path d="M-11,-14 A11,10 0 0 1 11,-14 Z" fill="#fbbf24" stroke="#92400e" stroke-width="1.3"/>
      <!-- 头部 -->
      <circle cx="0" cy="-2" r="10.5" fill="#fed7aa" stroke="#0f172a" stroke-width="1.4"/>
      <circle cx="3" cy="-3" r="1.5" fill="#0f172a"/><path d="M-1,3 Q3,6 6,3" fill="none" stroke="#0f172a" stroke-width="1.3"/>
      <!-- 躯干与手臂扶树苗 -->
      <rect x="-10" y="10" width="20" height="24" rx="5" fill="#0284c7" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="8" y1="16" x2="54" y2="24" stroke="#fed7aa" stroke-width="5" stroke-linecap="round"/>
      <line x1="8" y1="24" x2="54" y2="34" stroke="#fed7aa" stroke-width="5" stroke-linecap="round"/>
      <!-- 蹲姿双腿 -->
      <path d="M-4,34 L12,44 L-6,56 M4,34 L20,44 L6,56" fill="none" stroke="#1e293b" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <!-- 地上小铲子 -->
    <path d="M192,150 L206,142 L212,146 L200,154 Z" fill="#94a3b8" stroke="#334155" stroke-width="1.2"/>
    <!-- 底部英文标签：Frank -->
    <rect x="92" y="168" width="76" height="24" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
    <text x="130" y="185" text-anchor="middle" font-family="Arial, sans-serif" font-size="13.5" font-weight="800" fill="#0f172a">Frank</text>
  `, "第60题配图：Frank植树");
})();
