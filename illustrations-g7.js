/**
 * 泉城学库 · 七年级真题看图题专属矢量插画库（水印清理重绘版）
 * 严格还原济南七年级期末英语“情境运用”及阅读/写作题干关键视觉线索（人名、时刻、场所牌、学科标识等）
 */
(function () {
  const I = (window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {});

  let g7Seq = 0;
  function svgWrap(body, bgTop, bgBot, vb) {
    const viewBox = vb || "0 0 360 230";
    const [w, h] = viewBox.split(" ").slice(2);
    const gid = "g7bg_" + (++g7Seq);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="${w}" height="${h}" role="img">
      <defs>
        <linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${bgTop || "#f0f9ff"}" />
          <stop offset="100%" stop-color="${bgBot || "#e0f2fe"}" />
        </linearGradient>
      </defs>
      <rect width="${w}" height="${h}" rx="14" fill="url(#${gid})" />
      ${body}
    </svg>`;
  }

  // ==================== 1. 槐荫区七上期末（Q71-Q75） ====================

  // Q71: 男孩 Jack 正在拉小提琴
  I["huaiyin-71"] = svgWrap(`
    <ellipse cx="180" cy="204" rx="82" ry="12" fill="#bae6fd" opacity="0.7"/>
    <!-- 音符 -->
    <g fill="#0284c7" opacity="0.88">
      <circle cx="84" cy="72" r="6"/><rect x="88" y="42" width="3.5" height="30" rx="1.5"/>
      <path d="M90 42 L110 36 L110 43 L90 49 Z"/>
      <circle cx="106" cy="66" r="6"/><rect x="110" y="36" width="3.5" height="30" rx="1.5"/>
      <circle cx="272" cy="60" r="5.5"/><rect x="276" y="34" width="3" height="26" rx="1.5"/>
      <path d="M277 34 Q290 36 287 46" fill="none" stroke="#0284c7" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="250" cy="96" r="4.5"/><rect x="253.5" y="75" width="2.8" height="21" rx="1.2"/>
    </g>
    <!-- 男孩身体 -->
    <rect x="150" y="114" width="52" height="58" rx="16" fill="#3b82f6"/>
    <path d="M166 114 L176 128 L186 114 Z" fill="#ffffff"/>
    <rect x="156" y="168" width="16" height="32" rx="7" fill="#1e3a8a"/>
    <rect x="180" y="168" width="16" height="32" rx="7" fill="#1e3a8a"/>
    <ellipse cx="163" cy="201" rx="11" ry="5.5" fill="#334155"/>
    <ellipse cx="189" cy="201" rx="11" ry="5.5" fill="#334155"/>
    <!-- 头部与笑脸 -->
    <circle cx="176" cy="78" r="28" fill="#fed7aa"/>
    <path d="M148 74 C148 48, 204 46, 204 74 C196 63, 184 60, 174 63 C162 60, 154 66, 148 74 Z" fill="#1e293b"/>
    <circle cx="166" cy="78" r="3" fill="#0f172a"/>
    <circle cx="184" cy="78" r="3" fill="#0f172a"/>
    <circle cx="161" cy="85" r="4" fill="#fca5a5" opacity="0.6"/>
    <circle cx="190" cy="85" r="4" fill="#fca5a5" opacity="0.6"/>
    <path d="M169 89 Q176 96 184 89" fill="none" stroke="#9a3412" stroke-width="2.5" stroke-linecap="round"/>
    <!-- 左臂托琴 -->
    <path d="M198 126 Q220 124 226 110" fill="none" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
    <circle cx="228" cy="108" r="7" fill="#fed7aa"/>
    <!-- 小提琴 -->
    <g transform="translate(174,104) rotate(-22)">
      <ellipse cx="10" cy="8" rx="22" ry="13" fill="#b45309" stroke="#78350f" stroke-width="2"/>
      <ellipse cx="32" cy="8" rx="15" ry="10" fill="#d97706" stroke="#78350f" stroke-width="2"/>
      <rect x="44" y="4.5" width="38" height="7" rx="3" fill="#451a03"/>
      <circle cx="84" cy="8" r="5" fill="#78350f"/>
      <rect x="0" y="6" width="16" height="4" rx="2" fill="#1e293b"/>
      <line x1="12" y1="6" x2="80" y2="6" stroke="#fde68a" stroke-width="1"/>
      <line x1="12" y1="8" x2="80" y2="8" stroke="#fde68a" stroke-width="1"/>
      <line x1="12" y1="10" x2="80" y2="10" stroke="#fde68a" stroke-width="1"/>
    </g>
    <!-- 右臂与琴弓 -->
    <path d="M154 126 Q130 132 146 142" fill="none" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
    <circle cx="148" cy="142" r="7" fill="#fed7aa"/>
    <line x1="142" y1="145" x2="225" y2="70" stroke="#78350f" stroke-width="3.2" stroke-linecap="round"/>
    <line x1="145" y1="147" x2="226" y2="73" stroke="#f8fafc" stroke-width="1.3"/>
    <!-- 姓名牌 Jack -->
    <rect x="24" y="182" width="76" height="30" rx="15" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
    <text x="62" y="202" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="#0369a1">Jack</text>
  `, "#eff6ff", "#dbeafe");

  // Q72: 一盒酸奶
  I["huaiyin-72"] = svgWrap(`
    <ellipse cx="180" cy="198" rx="92" ry="14" fill="#fed7aa" opacity="0.65"/>
    <!-- 酸奶纸盒 -->
    <g transform="translate(115,34)">
      <!-- 盒顶三角形 -->
      <polygon points="18,36 65,4 112,36" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5" stroke-linejoin="round"/>
      <rect x="40" y="2" width="50" height="12" rx="4" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>
      <!-- 盒身正面 -->
      <rect x="18" y="36" width="94" height="126" rx="6" fill="#ffffff" stroke="#0284c7" stroke-width="2.5"/>
      <!-- 盒身侧面立体感 -->
      <polygon points="112,36 138,24 138,148 112,162" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5" stroke-linejoin="round"/>
      <polygon points="65,4 94,16 138,24 112,36" fill="#7dd3fc" stroke="#0284c7" stroke-width="2"/>
      <!-- 蓝色波浪装饰 -->
      <path d="M19 66 Q42 54 65 66 T111 66 L111 118 Q88 128 65 118 T19 118 Z" fill="#0284c7"/>
      <text x="65" y="92" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="800" fill="#ffffff">YOGURT</text>
      <text x="65" y="110" text-anchor="middle" font-family="Microsoft YaHei, PingFang SC, sans-serif" font-size="13" font-weight="700" fill="#e0f2fe">原味酸奶</text>
      <!-- 小草莓点缀 -->
      <circle cx="48" cy="140" r="10" fill="#fb7185"/>
      <path d="M43 131 Q48 126 53 131" fill="none" stroke="#16a34a" stroke-width="3" stroke-linecap="round"/>
      <circle cx="76" cy="142" r="9" fill="#fde047"/>
      <circle cx="88" cy="136" r="7" fill="#38bdf8"/>
    </g>
    <!-- 价格标签 -->
    <g transform="translate(248,128)">
      <path d="M0 18 L18 0 L82 0 L82 40 L18 40 Z" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
      <circle cx="15" cy="20" r="4" fill="#ffffff" stroke="#ca8a04" stroke-width="1.5"/>
      <text x="51" y="26" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="800" fill="#92400e">¥ 5</text>
    </g>
  `, "#fffbeb", "#fef3c7");

  // Q73: 三栋建筑从左到右：餐厅、教学楼、体育馆
  I["huaiyin-73"] = svgWrap(`
    <!-- 草地与道路 -->
    <rect x="0" y="170" width="360" height="60" rx="0" fill="#dcfce7"/>
    <rect x="0" y="190" width="360" height="24" fill="#e2e8f0"/>
    <line x1="16" y1="202" x2="344" y2="202" stroke="#94a3b8" stroke-width="2" stroke-dasharray="12 10"/>
    <!-- 左侧：餐厅 -->
    <g transform="translate(18,74)">
      <rect x="0" y="22" width="92" height="78" rx="6" fill="#fed7aa" stroke="#ea580c" stroke-width="2"/>
      <polygon points="-5,24 46,0 97,24" fill="#f97316" stroke="#c2410c" stroke-width="2"/>
      <rect x="12" y="38" width="22" height="18" rx="3" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
      <rect x="58" y="38" width="22" height="18" rx="3" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
      <rect x="34" y="66" width="24" height="34" rx="3" fill="#9a3412"/>
      <rect x="6" y="4" width="80" height="20" rx="5" fill="#ffffff" stroke="#ea580c" stroke-width="1.5"/>
      <text x="46" y="18" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#c2410c">餐厅</text>
    </g>
    <!-- 中间：教学楼（高亮） -->
    <g transform="translate(128,44)">
      <rect x="0" y="24" width="104" height="106" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>
      <rect x="-4" y="18" width="112" height="12" rx="4" fill="#3b82f6"/>
      <rect x="14" y="42" width="18" height="18" rx="2" fill="#ffffff" stroke="#3b82f6" stroke-width="1.5"/>
      <rect x="43" y="42" width="18" height="18" rx="2" fill="#ffffff" stroke="#3b82f6" stroke-width="1.5"/>
      <rect x="72" y="42" width="18" height="18" rx="2" fill="#ffffff" stroke="#3b82f6" stroke-width="1.5"/>
      <rect x="14" y="70" width="18" height="18" rx="2" fill="#ffffff" stroke="#3b82f6" stroke-width="1.5"/>
      <rect x="72" y="70" width="18" height="18" rx="2" fill="#ffffff" stroke="#3b82f6" stroke-width="1.5"/>
      <rect x="40" y="92" width="24" height="38" rx="3" fill="#1d4ed8"/>
      <rect x="8" y="-2" width="88" height="22" rx="6" fill="#2563eb"/>
      <text x="52" y="13" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#ffffff">教学楼</text>
    </g>
    <!-- 右侧：体育馆 -->
    <g transform="translate(248,74)">
      <path d="M0 36 Q47 -4 94 36 L94 100 L0 100 Z" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/>
      <rect x="14" y="50" width="66" height="14" rx="4" fill="#ffffff" stroke="#0d9488" stroke-width="1.5"/>
      <rect x="33" y="72" width="28" height="28" rx="3" fill="#0f766e"/>
      <rect x="7" y="4" width="80" height="20" rx="5" fill="#ffffff" stroke="#0d9488" stroke-width="1.5"/>
      <text x="47" y="18" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#0f766e">体育馆</text>
    </g>
    <!-- 底部方向示意标签 -->
    <text x="64" y="185" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#475569">Dining Hall</text>
    <text x="180" y="185" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="700" fill="#1d4ed8">Classroom Building</text>
    <text x="295" y="185" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#475569">Sports Hall</text>
  `, "#f0f9ff", "#e0f2fe");

  // Q74: 男孩 Bob 正在床上睡觉（10:00 p.m.）
  I["huaiyin-74"] = svgWrap(`
    <!-- 夜空窗户 -->
    <rect x="24" y="24" width="86" height="72" rx="8" fill="#1e293b" stroke="#64748b" stroke-width="3"/>
    <path d="M56 42 A14 14 0 1 0 72 62 A11 11 0 1 1 56 42 Z" fill="#fde047"/>
    <circle cx="88" cy="44" r="2.2" fill="#fef08a"/><circle cx="42" cy="70" r="1.8" fill="#fef08a"/><circle cx="80" cy="74" r="1.5" fill="#fef08a"/>
    <!-- 墙上时钟 10:00 -->
    <g transform="translate(292,58)">
      <circle cx="0" cy="0" r="30" fill="#ffffff" stroke="#334155" stroke-width="3"/>
      <text x="0" y="-17" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">12</text>
      <text x="19" y="3" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">3</text>
      <text x="0" y="23" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">6</text>
      <text x="-19" y="3" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">9</text>
      <line x1="0" y1="0" x2="-13" y2="-8" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="0" y1="0" x2="0" y2="-20" stroke="#0284c7" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="0" cy="0" r="2.8" fill="#0f172a"/>
      <text x="0" y="46" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="700" fill="#1e293b">10:00 p.m.</text>
    </g>
    <!-- 床与睡梦中的 Bob -->
    <rect x="66" y="138" width="206" height="50" rx="8" fill="#92400e"/>
    <rect x="66" y="112" width="16" height="84" rx="5" fill="#78350f"/>
    <rect x="256" y="136" width="16" height="60" rx="5" fill="#78350f"/>
    <!-- 枕头 -->
    <ellipse cx="104" cy="134" rx="22" ry="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
    <!-- 头部 -->
    <circle cx="110" cy="126" r="19" fill="#fed7aa"/>
    <path d="M92 122 C93 105, 127 104, 128 122 C119 114, 102 114, 92 122 Z" fill="#1e293b"/>
    <path d="M101 127 Q105 130 109 127" fill="none" stroke="#334155" stroke-width="2" stroke-linecap="round"/>
    <path d="M114 127 Q118 130 122 127" fill="none" stroke="#334155" stroke-width="2" stroke-linecap="round"/>
    <path d="M107 135 Q111 138 115 135" fill="none" stroke="#9a3412" stroke-width="1.8" stroke-linecap="round"/>
    <!-- 被子 -->
    <path d="M124 124 Q190 116 256 132 L256 170 L124 170 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>
    <path d="M124 124 L142 124 L142 170 L124 170 Z" fill="#bae6fd"/>
    <!-- Zzz 睡眠气泡 -->
    <text x="148" y="96" font-family="Arial, sans-serif" font-size="16" font-weight="800" fill="#6366f1">Z</text>
    <text x="164" y="82" font-family="Arial, sans-serif" font-size="20" font-weight="800" fill="#4f46e5">z</text>
    <text x="180" y="68" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#818cf8">z</text>
    <!-- 姓名牌 Bob -->
    <rect x="24" y="182" width="74" height="30" rx="15" fill="#ffffff" stroke="#4f46e5" stroke-width="2"/>
    <text x="61" y="202" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="#4338ca">Bob</text>
  `, "#eef2ff", "#e0e7ff");

  // Q75: 穿白大褂、正在看显微镜的科学家
  I["huaiyin-75"] = svgWrap(`
    <!-- 实验台 -->
    <rect x="24" y="162" width="312" height="16" rx="4" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>
    <rect x="40" y="178" width="280" height="38" fill="#e2e8f0"/>
    <!-- 试管架与烧瓶 -->
    <g transform="translate(46,110)">
      <rect x="0" y="42" width="54" height="10" rx="2" fill="#94a3b8"/>
      <rect x="8" y="10" width="10" height="36" rx="5" fill="#bfdbfe" stroke="#0284c7" stroke-width="1.5"/>
      <rect x="8" y="26" width="10" height="20" rx="4" fill="#38bdf8"/>
      <rect x="24" y="10" width="10" height="36" rx="5" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.5"/>
      <rect x="24" y="22" width="10" height="24" rx="4" fill="#4ade80"/>
      <rect x="40" y="10" width="10" height="36" rx="5" fill="#fecdd3" stroke="#e11d48" stroke-width="1.5"/>
      <rect x="40" y="30" width="10" height="16" rx="4" fill="#fb7185"/>
    </g>
    <!-- 科学家（白大褂） -->
    <g transform="translate(120,38)">
      <path d="M22 66 Q48 56 76 66 L84 124 L14 124 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="2.2"/>
      <path d="M40 64 L50 86 L60 64 Z" fill="#0284c7"/>
      <line x1="50" y1="86" x2="50" y2="124" stroke="#cbd5e1" stroke-width="2"/>
      <!-- 头与眼镜 -->
      <circle cx="52" cy="36" r="24" fill="#fed7aa"/>
      <path d="M28 32 C30 8, 76 8, 76 32 C68 22, 40 22, 28 32 Z" fill="#334155"/>
      <rect x="40" y="32" width="13" height="10" rx="3" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
      <rect x="57" y="32" width="13" height="10" rx="3" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
      <line x1="53" y1="37" x2="57" y2="37" stroke="#0f172a" stroke-width="2"/>
      <circle cx="47" cy="37" r="2" fill="#0f172a"/><circle cx="64" cy="37" r="2" fill="#0f172a"/>
      <path d="M48 49 Q54 53 60 49" fill="none" stroke="#9a3412" stroke-width="2" stroke-linecap="round"/>
      <!-- 手调显微镜 -->
      <path d="M74 84 Q96 90 108 102" fill="none" stroke="#ffffff" stroke-width="12" stroke-linecap="round"/>
      <circle cx="110" cy="103" r="6.5" fill="#fed7aa"/>
    </g>
    <!-- 显微镜 -->
    <g transform="translate(226,82)">
      <rect x="8" y="72" width="60" height="8" rx="4" fill="#334155"/>
      <path d="M52 72 Q68 42 46 22" fill="none" stroke="#475569" stroke-width="8" stroke-linecap="round"/>
      <rect x="20" y="48" width="34" height="5" rx="2" fill="#0f172a"/>
      <rect x="30" y="10" width="12" height="36" rx="3" transform="rotate(20 36 28)" fill="#0284c7" stroke="#0f172a" stroke-width="1.8"/>
      <circle cx="54" cy="48" r="6" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
    </g>
    <!-- 分子图标 -->
    <g transform="translate(290,34)" stroke="#0284c7" stroke-width="2" fill="#38bdf8" opacity="0.75">
      <line x1="16" y1="16" x2="34" y2="6"/><line x1="16" y1="16" x2="36" y2="28"/><line x1="16" y1="16" x2="2" y2="26"/>
      <circle cx="16" cy="16" r="6"/><circle cx="34" cy="6" r="4.5"/><circle cx="36" cy="28" r="4.5"/><circle cx="2" cy="26" r="4.5"/>
    </g>
  `, "#f0fdfa", "#ccfbf1");

  // ==================== 2. 天桥区七上期末（Q76-Q80） ====================

  // Q76: 两个小朋友下国际象棋
  I["tianqiao7-76"] = svgWrap(`
    <!-- 左边小朋友 -->
    <circle cx="72" cy="78" r="24" fill="#fed7aa"/>
    <path d="M48 74 C50 48, 96 48, 96 74 C86 64, 58 64, 48 74 Z" fill="#1e293b"/>
    <circle cx="66" cy="78" r="2.6" fill="#0f172a"/><circle cx="80" cy="78" r="2.6" fill="#0f172a"/>
    <path d="M68 88 Q74 93 80 88" fill="none" stroke="#9a3412" stroke-width="2" stroke-linecap="round"/>
    <path d="M44 106 Q72 98 100 108 L104 164 L40 164 Z" fill="#3b82f6"/>
    <!-- 右边小朋友 -->
    <circle cx="288" cy="78" r="24" fill="#fed7aa"/>
    <path d="M264 74 C266 48, 312 48, 312 74 C302 64, 274 64, 264 74 Z" fill="#7c2d12"/>
    <circle cx="312" cy="72" r="8" fill="#7c2d12"/>
    <circle cx="280" cy="78" r="2.6" fill="#0f172a"/><circle cx="294" cy="78" r="2.6" fill="#0f172a"/>
    <path d="M280 88 Q286 93 292 88" fill="none" stroke="#9a3412" stroke-width="2" stroke-linecap="round"/>
    <path d="M260 108 Q288 98 316 106 L320 164 L256 164 Z" fill="#f43f5e"/>
    <!-- 桌子 -->
    <rect x="66" y="160" width="228" height="14" rx="5" fill="#b45309"/>
    <rect x="82" y="174" width="12" height="44" fill="#92400e"/>
    <rect x="266" y="174" width="12" height="44" fill="#92400e"/>
    <!-- 国际象棋棋盘（透视格纹） -->
    <g transform="translate(106,120)">
      <polygon points="18,0 130,0 148,40 0,40" fill="#fef3c7" stroke="#78350f" stroke-width="2.5"/>
      <polygon points="36,0 56,0 52,14 28,14" fill="#78350f"/>
      <polygon points="76,0 96,0 96,14 74,14" fill="#78350f"/>
      <polygon points="114,0 130,0 135,14 116,14" fill="#78350f"/>
      <polygon points="10,14 28,14 22,27 5,27" fill="#78350f"/>
      <polygon points="52,14 74,14 74,27 49,27" fill="#78350f"/>
      <polygon points="96,14 116,14 120,27 97,27" fill="#78350f"/>
      <polygon points="22,27 49,27 46,40 16,40" fill="#78350f"/>
      <polygon points="74,27 97,27 99,40 74,40" fill="#78350f"/>
      <polygon points="120,27 142,27 148,40 124,40" fill="#78350f"/>
      <!-- 国际象棋棋子（白棋王+黑棋王/兵） -->
      <g fill="#ffffff" stroke="#334155" stroke-width="1.5">
        <path d="M36 28 L42 12 L48 28 Z"/><circle cx="42" cy="9" r="4.5"/><line x1="42" y1="1" x2="42" y2="5"/><line x1="39.5" y1="3" x2="44.5" y2="3"/>
        <path d="M58 34 L63 22 L68 34 Z"/><circle cx="63" cy="19" r="3.5"/>
      </g>
      <g fill="#1e293b" stroke="#0f172a" stroke-width="1.2">
        <path d="M100 28 L106 10 L112 28 Z"/><circle cx="106" cy="8" r="4.5"/><line x1="106" y1="0" x2="106" y2="4" stroke="#1e293b" stroke-width="2"/>
        <path d="M80 34 L85 22 L90 34 Z"/><circle cx="85" cy="19" r="3.5"/>
      </g>
    </g>
  `, "#fefce8", "#fef9c3");

  // Q77: 图书馆旁边是学堂餐厅
  I["tianqiao7-77"] = svgWrap(`
    <rect x="0" y="176" width="360" height="54" fill="#dcfce7"/>
    <rect x="0" y="196" width="360" height="22" fill="#e2e8f0"/>
    <!-- 左侧：图书馆 -->
    <g transform="translate(36,52)">
      <rect x="0" y="34" width="134" height="94" rx="6" fill="#e0e7ff" stroke="#4338ca" stroke-width="2.2"/>
      <polygon points="-8,36 67,4 142,36" fill="#4f46e5" stroke="#3730a3" stroke-width="2"/>
      <rect x="18" y="48" width="24" height="22" rx="3" fill="#ffffff" stroke="#6366f1" stroke-width="1.5"/>
      <rect x="55" y="48" width="24" height="22" rx="3" fill="#ffffff" stroke="#6366f1" stroke-width="1.5"/>
      <rect x="92" y="48" width="24" height="22" rx="3" fill="#ffffff" stroke="#6366f1" stroke-width="1.5"/>
      <rect x="52" y="86" width="30" height="42" rx="3" fill="#312e81"/>
      <rect x="22" y="14" width="90" height="22" rx="5" fill="#ffffff" stroke="#4338ca" stroke-width="1.8"/>
      <text x="67" y="29" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12.5" font-weight="700" fill="#3730a3">图书馆</text>
    </g>
    <!-- 右侧紧挨：学堂餐厅 -->
    <g transform="translate(188,62)">
      <rect x="0" y="24" width="136" height="94" rx="6" fill="#ffedd5" stroke="#ea580c" stroke-width="2.2"/>
      <rect x="-4" y="18" width="144" height="12" rx="4" fill="#f97316"/>
      <rect x="16" y="42" width="36" height="24" rx="3" fill="#ffffff" stroke="#fb923c" stroke-width="1.5"/>
      <rect x="84" y="42" width="36" height="24" rx="3" fill="#ffffff" stroke="#fb923c" stroke-width="1.5"/>
      <rect x="52" y="76" width="32" height="42" rx="3" fill="#9a3412"/>
      <rect x="18" y="2" width="100" height="22" rx="5" fill="#ffffff" stroke="#ea580c" stroke-width="1.8"/>
      <text x="68" y="17" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12.5" font-weight="700" fill="#c2410c">学堂餐厅</text>
    </g>
    <text x="103" y="191" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#4338ca">Library</text>
    <text x="256" y="191" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#c2410c">Dining Hall</text>
  `, "#f0f9ff", "#e0f2fe");

  // Q78: 厨师们正在厨房做菜
  I["tianqiao7-78"] = svgWrap(`
    <!-- 厨房操作台 -->
    <rect x="26" y="154" width="308" height="16" rx="4" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>
    <rect x="34" y="170" width="292" height="44" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.5"/>
    <!-- 厨师1（左） -->
    <g transform="translate(66,34)">
      <!-- 厨师帽 -->
      <path d="M18 32 C10 14, 28 4, 42 12 C56 4, 74 14, 66 32 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
      <rect x="20" y="30" width="44" height="10" rx="2" fill="#ffffff" stroke="#94a3b8" stroke-width="1.8"/>
      <circle cx="42" cy="56" r="20" fill="#fed7aa"/>
      <circle cx="35" cy="55" r="2.4" fill="#0f172a"/><circle cx="49" cy="55" r="2.4" fill="#0f172a"/>
      <path d="M36 64 Q42 69 48 64" fill="none" stroke="#9a3412" stroke-width="2" stroke-linecap="round"/>
      <rect x="18" y="76" width="48" height="44" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
      <rect x="26" y="88" width="32" height="32" rx="4" fill="#f97316"/>
    </g>
    <!-- 厨师2（右） -->
    <g transform="translate(206,36)">
      <path d="M18 32 C10 14, 28 4, 42 12 C56 4, 74 14, 66 32 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
      <rect x="20" y="30" width="44" height="10" rx="2" fill="#ffffff" stroke="#94a3b8" stroke-width="1.8"/>
      <circle cx="42" cy="56" r="20" fill="#fed7aa"/>
      <circle cx="35" cy="55" r="2.4" fill="#0f172a"/><circle cx="49" cy="55" r="2.4" fill="#0f172a"/>
      <path d="M36 64 Q42 69 48 64" fill="none" stroke="#9a3412" stroke-width="2" stroke-linecap="round"/>
      <rect x="18" y="76" width="48" height="44" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
      <rect x="26" y="88" width="32" height="32" rx="4" fill="#0ea5e9"/>
    </g>
    <!-- 炒锅、热气、蔬菜 -->
    <ellipse cx="180" cy="146" rx="34" ry="12" fill="#334155"/>
    <rect x="210" y="142" width="26" height="6" rx="3" fill="#475569"/>
    <circle cx="170" cy="142" r="6" fill="#22c55e"/><circle cx="182" cy="140" r="6" fill="#ef4444"/><circle cx="192" cy="143" r="5" fill="#facc15"/>
    <path d="M168 124 Q164 114 170 106 M180 122 Q176 112 182 104 M192 124 Q188 114 194 106" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/>
  `, "#fff7ed", "#ffedd5");

  // Q79: 历史课《第九课 秦统一中国》
  I["tianqiao7-79"] = svgWrap(`
    <!-- 教室黑板 -->
    <rect x="44" y="24" width="272" height="114" rx="8" fill="#14532d" stroke="#b45309" stroke-width="6"/>
    <!-- 黑板文字（核心考题视觉线索） -->
    <text x="180" y="64" text-anchor="middle" font-family="Microsoft YaHei, PingFang SC, sans-serif" font-size="16" font-weight="700" fill="#fde047">第九课</text>
    <text x="180" y="96" text-anchor="middle" font-family="Microsoft YaHei, PingFang SC, sans-serif" font-size="22" font-weight="800" fill="#ffffff">秦统一中国</text>
    <line x1="88" y1="110" x2="272" y2="110" stroke="#86efac" stroke-width="2" stroke-dasharray="6 4"/>
    <!-- 讲台与历史老师 -->
    <rect x="26" y="176" width="90" height="40" rx="4" fill="#d97706"/>
    <circle cx="72" cy="130" r="18" fill="#fed7aa"/>
    <path d="M54 126 C56 108, 88 108, 90 126 Z" fill="#1e293b"/>
    <path d="M50 150 Q72 144 94 150 L98 176 L46 176 Z" fill="#2563eb"/>
    <line x1="92" y1="152" x2="128" y2="96" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>
    <!-- 前排听课学生剪影 -->
    <g transform="translate(154,158)">
      <circle cx="24" cy="14" r="14" fill="#1e293b"/><rect x="6" y="30" width="36" height="28" rx="8" fill="#38bdf8"/>
      <circle cx="84" cy="14" r="14" fill="#7c2d12"/><rect x="66" y="30" width="36" height="28" rx="8" fill="#fb7185"/>
      <circle cx="144" cy="14" r="14" fill="#1e293b"/><rect x="126" y="30" width="36" height="28" rx="8" fill="#4ade80"/>
    </g>
  `, "#fefce8", "#fef3c7");

  // Q80: 一家人在 Happy Birthday 背景前合影拍照
  I["tianqiao7-80"] = svgWrap(`
    <!-- Happy Birthday 彩旗横幅 -->
    <path d="M22 26 Q180 48 338 26" fill="none" stroke="#f43f5e" stroke-width="2.5"/>
    <rect x="76" y="18" width="208" height="32" rx="16" fill="#fef08a" stroke="#f59e0b" stroke-width="2"/>
    <text x="180" y="39" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="800" fill="#e11d48">Happy Birthday!</text>
    <!-- 气球 -->
    <ellipse cx="42" cy="64" rx="14" ry="18" fill="#fb7185"/><line x1="42" y1="82" x2="42" y2="110" stroke="#94a3b8" stroke-width="1.5"/>
    <ellipse cx="318" cy="64" rx="14" ry="18" fill="#38bdf8"/><line x1="318" y1="82" x2="318" y2="110" stroke="#94a3b8" stroke-width="1.5"/>
    <!-- 爸爸、妈妈、孩子合影 -->
    <g transform="translate(86,68)">
      <!-- 爸爸 -->
      <circle cx="38" cy="24" r="18" fill="#fed7aa"/><path d="M20 20 C22 4, 54 4, 56 20 Z" fill="#1e293b"/>
      <rect x="18" y="44" width="40" height="58" rx="10" fill="#2563eb"/>
      <!-- 孩子（戴生日帽） -->
      <polygon points="82,12 94,-10 106,12" fill="#f43f5e"/>
      <circle cx="94" cy="30" r="16" fill="#fed7aa"/>
      <rect x="76" y="48" width="36" height="54" rx="10" fill="#f59e0b"/>
      <!-- 妈妈 -->
      <circle cx="150" cy="26" r="17" fill="#fed7aa"/><path d="M132 28 C132 6, 168 6, 168 28 Z" fill="#7c2d12"/>
      <rect x="130" y="46" width="40" height="56" rx="10" fill="#ec4899"/>
      <!-- 笑脸 -->
      <path d="M32 30 Q38 35 44 30 M88 35 Q94 40 100 35 M144 32 Q150 37 156 32" fill="none" stroke="#9a3412" stroke-width="2" stroke-linecap="round"/>
    </g>
    <!-- 相机拍照图标（强提示 take a photo） -->
    <g transform="translate(148,170)">
      <rect x="0" y="8" width="64" height="38" rx="8" fill="#1e293b"/>
      <rect x="20" y="2" width="24" height="8" rx="3" fill="#334155"/>
      <circle cx="32" cy="27" r="12" fill="#38bdf8" stroke="#ffffff" stroke-width="2.5"/>
      <circle cx="52" cy="15" r="3" fill="#fde047"/>
      <!-- 闪光星芒 -->
      <path d="M74 12 L84 6 M76 22 L88 22 M74 32 L84 38" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round"/>
    </g>
  `, "#fff1f2", "#ffe4e6");

  // ==================== 3. 济南统考七上期末（Q76-Q80） ====================

  // Q76: 现代宽敞的学校教学楼与操场
  I["tongkao7-76"] = svgWrap(`
    <circle cx="308" cy="40" r="18" fill="#fde047"/>
    <!-- 现代宽敞教学楼 -->
    <rect x="52" y="44" width="256" height="104" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="2.5"/>
    <rect x="46" y="38" width="268" height="14" rx="5" fill="#0284c7"/>
    <!-- 大面积落地玻璃窗 -->
    <g fill="#bae6fd" stroke="#0284c7" stroke-width="1.5">
      <rect x="68" y="64" width="38" height="24" rx="3"/><rect x="116" y="64" width="38" height="24" rx="3"/>
      <rect x="206" y="64" width="38" height="24" rx="3"/><rect x="254" y="64" width="38" height="24" rx="3"/>
      <rect x="68" y="98" width="38" height="24" rx="3"/><rect x="116" y="98" width="38" height="24" rx="3"/>
      <rect x="206" y="98" width="38" height="24" rx="3"/><rect x="254" y="98" width="38" height="24" rx="3"/>
    </g>
    <!-- 中央入口与标牌 -->
    <rect x="162" y="96" width="36" height="52" rx="4" fill="#0369a1"/>
    <rect x="150" y="56" width="60" height="22" rx="5" fill="#0ea5e9"/>
    <text x="180" y="71" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="800" fill="#ffffff">SCHOOL</text>
    <!-- 宽敞绿茵操场与跑道 -->
    <rect x="0" y="148" width="360" height="82" fill="#86efac"/>
    <rect x="26" y="162" width="308" height="52" rx="26" fill="#fb923c" stroke="#ffffff" stroke-width="2.5"/>
    <rect x="46" y="172" width="268" height="32" rx="16" fill="#22c55e" stroke="#ffffff" stroke-width="2"/>
    <line x1="180" y1="172" x2="180" y2="204" stroke="#ffffff" stroke-width="2"/>
    <circle cx="180" cy="188" r="10" fill="none" stroke="#ffffff" stroke-width="2"/>
  `, "#e0f2fe", "#bae6fd");

  // Q77: 显微镜，旁标“生物”
  I["tongkao7-77"] = svgWrap(`
    <!-- 叶片与DNA背景装饰 -->
    <path d="M52 174 C36 124, 72 86, 114 96 C106 144, 82 168, 52 174 Z" fill="#86efac" opacity="0.65"/>
    <line x1="56" y1="170" x2="102" y2="108" stroke="#16a34a" stroke-width="2.5"/>
    <!-- 大显微镜 -->
    <g transform="translate(116,28)">
      <rect x="14" y="152" width="114" height="16" rx="8" fill="#1e293b"/>
      <path d="M98 152 C124 106, 122 64, 86 38" fill="none" stroke="#334155" stroke-width="14" stroke-linecap="round"/>
      <rect x="26" y="114" width="66" height="9" rx="3" fill="#0f172a"/>
      <rect x="42" y="108" width="34" height="6" rx="2" fill="#38bdf8"/>
      <g transform="rotate(24 64 56)">
        <rect x="52" y="12" width="24" height="76" rx="5" fill="#0ea5e9" stroke="#0f172a" stroke-width="2.5"/>
        <rect x="49" y="4" width="30" height="12" rx="3" fill="#1e293b"/>
        <rect x="55" y="88" width="18" height="12" rx="2" fill="#475569"/>
      </g>
      <circle cx="102" cy="96" r="11" fill="#94a3b8" stroke="#1e293b" stroke-width="2.5"/>
      <circle cx="102" cy="96" r="4" fill="#ffffff"/>
    </g>
    <!-- 科目牌：生物 -->
    <rect x="246" y="34" width="84" height="44" rx="12" fill="#ffffff" stroke="#16a34a" stroke-width="2.5"/>
    <text x="288" y="63" text-anchor="middle" font-family="Microsoft YaHei, PingFang SC, sans-serif" font-size="22" font-weight="800" fill="#15803d">生物</text>
  `, "#f0fdf4", "#dcfce7");

  // Q78: 男孩敲架子鼓
  I["tongkao7-78"] = svgWrap(`
    <!-- 音符 -->
    <g fill="#f97316" opacity="0.85">
      <circle cx="62" cy="60" r="6"/><rect x="66" y="34" width="3.5" height="26"/>
      <circle cx="298" cy="56" r="6"/><rect x="302" y="30" width="3.5" height="26"/>
      <path d="M68 34 L86 28 L86 35 L68 41 Z"/>
    </g>
    <!-- 鼓手男孩（在鼓后） -->
    <circle cx="180" cy="66" r="24" fill="#fed7aa"/>
    <path d="M156 62 C158 38, 204 38, 204 62 C194 52, 166 52, 156 62 Z" fill="#1e293b"/>
    <circle cx="172" cy="66" r="2.8" fill="#0f172a"/><circle cx="188" cy="66" r="2.8" fill="#0f172a"/>
    <path d="M172 76 Q180 83 188 76" fill="none" stroke="#9a3412" stroke-width="2.5" stroke-linecap="round"/>
    <rect x="154" y="92" width="52" height="42" rx="12" fill="#2563eb"/>
    <!-- 双手与鼓槌 -->
    <line x1="154" y1="106" x2="112" y2="118" stroke="#fed7aa" stroke-width="9" stroke-linecap="round"/>
    <line x1="206" y1="106" x2="248" y2="118" stroke="#fed7aa" stroke-width="9" stroke-linecap="round"/>
    <line x1="112" y1="118" x2="148" y2="136" stroke="#b45309" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="248" y1="118" x2="212" y2="136" stroke="#b45309" stroke-width="3.5" stroke-linecap="round"/>
    <!-- 左侧与右侧镲片支架 -->
    <line x1="92" y1="92" x2="92" y2="206" stroke="#64748b" stroke-width="4"/>
    <ellipse cx="92" cy="92" rx="34" ry="7" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
    <line x1="268" y1="92" x2="268" y2="206" stroke="#64748b" stroke-width="4"/>
    <ellipse cx="268" cy="92" rx="34" ry="7" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
    <!-- 军鼓与通鼓 -->
    <rect x="106" y="132" width="44" height="24" rx="5" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
    <ellipse cx="128" cy="132" rx="22" ry="6" fill="#ffffff" stroke="#991b1b" stroke-width="1.8"/>
    <rect x="210" y="132" width="44" height="24" rx="5" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
    <ellipse cx="232" cy="132" rx="22" ry="6" fill="#ffffff" stroke="#991b1b" stroke-width="1.8"/>
    <!-- 中央大底鼓 -->
    <circle cx="180" cy="172" r="40" fill="#dc2626" stroke="#7f1d1d" stroke-width="4"/>
    <circle cx="180" cy="172" r="32" fill="#fffbeb" stroke="#cbd5e1" stroke-width="2"/>
    <polygon points="180,152 185,166 200,166 188,175 193,189 180,180 167,189 172,175 160,166 175,166" fill="#f59e0b"/>
  `, "#fff7ed", "#ffedd5");

  // Q79: 女孩 Lisa 端着插着蜡烛的生日蛋糕
  I["tongkao7-79"] = svgWrap(`
    <!-- 女孩 Lisa -->
    <circle cx="180" cy="64" r="24" fill="#fed7aa"/>
    <path d="M154 68 C154 34, 206 34, 206 68 L210 92 L198 84 L196 58 C186 50, 174 50, 164 58 L162 84 L150 92 Z" fill="#7c2d12"/>
    <circle cx="172" cy="66" r="2.8" fill="#0f172a"/><circle cx="188" cy="66" r="2.8" fill="#0f172a"/>
    <path d="M173 75 Q180 82 187 75" fill="none" stroke="#9a3412" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M150 94 Q180 86 210 94 L218 164 L142 164 Z" fill="#ec4899"/>
    <!-- 生日蛋糕 -->
    <g transform="translate(116,120)">
      <ellipse cx="64" cy="74" rx="68" ry="12" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>
      <rect x="16" y="34" width="96" height="40" rx="8" fill="#fde68a" stroke="#d97706" stroke-width="2"/>
      <path d="M16 44 Q28 54 40 44 T64 44 T88 44 T112 44 L112 34 L16 34 Z" fill="#f472b6"/>
      <!-- 蜡烛与火苗 -->
      <rect x="34" y="14" width="6" height="20" rx="2" fill="#38bdf8"/>
      <ellipse cx="37" cy="9" rx="3.5" ry="6" fill="#f97316"/>
      <rect x="61" y="10" width="6" height="24" rx="2" fill="#4ade80"/>
      <ellipse cx="64" cy="5" rx="3.5" ry="6" fill="#f97316"/>
      <rect x="88" y="14" width="6" height="20" rx="2" fill="#a78bfa"/>
      <ellipse cx="91" cy="9" rx="3.5" ry="6" fill="#f97316"/>
      <!-- 12 岁标志 -->
      <circle cx="64" cy="59" r="11" fill="#ffffff" stroke="#ec4899" stroke-width="1.5"/>
      <text x="64" y="63" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="800" fill="#db2777">12</text>
    </g>
    <!-- 姓名牌 Lisa -->
    <rect x="24" y="182" width="76" height="30" rx="15" fill="#ffffff" stroke="#db2777" stroke-width="2"/>
    <text x="62" y="202" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="#be185d">Lisa</text>
  `, "#fdf2f8", "#fce7f3");

  // Q80: Tom 刷牙 + 时钟指向 7:00
  I["tongkao7-80"] = svgWrap(`
    <!-- 浴室镜子 -->
    <rect x="38" y="24" width="110" height="86" rx="12" fill="#e0f2fe" stroke="#64748b" stroke-width="3"/>
    <line x1="56" y1="40" x2="78" y2="62" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
    <line x1="68" y1="36" x2="82" y2="50" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>
    <!-- 墙上时钟 7:00 -->
    <g transform="translate(290,62)">
      <circle cx="0" cy="0" r="32" fill="#ffffff" stroke="#0284c7" stroke-width="3"/>
      <text x="0" y="-19" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">12</text>
      <text x="21" y="3" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">3</text>
      <text x="0" y="25" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">6</text>
      <text x="-21" y="3" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">9</text>
      <line x1="0" y1="0" x2="-9" y2="14" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="0" y1="0" x2="0" y2="-22" stroke="#0284c7" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="0" cy="0" r="3" fill="#0f172a"/>
      <text x="0" y="48" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#0369a1">7:00</text>
    </g>
    <!-- 男孩 Tom 刷牙 -->
    <g transform="translate(120,44)">
      <circle cx="56" cy="40" r="26" fill="#fed7aa"/>
      <path d="M30 36 C32 10, 80 10, 82 36 C72 24, 42 24, 30 36 Z" fill="#1e293b"/>
      <circle cx="48" cy="38" r="2.8" fill="#0f172a"/><circle cx="64" cy="38" r="2.8" fill="#0f172a"/>
      <!-- 露出洁白牙齿与泡沫 -->
      <rect x="48" y="49" width="16" height="8" rx="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
      <circle cx="45" cy="54" r="4" fill="#ffffff"/><circle cx="66" cy="53" r="3.5" fill="#ffffff"/>
      <!-- 身体 -->
      <rect x="30" y="68" width="52" height="54" rx="14" fill="#38bdf8"/>
      <!-- 拿着牙刷的手 -->
      <path d="M80 86 Q104 78 96 58" fill="none" stroke="#38bdf8" stroke-width="11" stroke-linecap="round"/>
      <circle cx="96" cy="56" r="6.5" fill="#fed7aa"/>
      <line x1="62" y1="53" x2="104" y2="56" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
    </g>
    <!-- 洗手台与漱口杯 -->
    <rect x="52" y="164" width="212" height="16" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
    <rect x="74" y="138" width="22" height="26" rx="4" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>
    <!-- 姓名牌 Tom -->
    <rect x="256" y="182" width="76" height="30" rx="15" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
    <text x="294" y="202" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="#0369a1">Tom</text>
  `, "#f0f9ff", "#e0f2fe");

  // ==================== 4. 济南七上素养评估（Q67-Q71） ====================

  // Q67(图1): 两只鹅
  I["suyang7-67"] = svgWrap(`
    <rect x="0" y="164" width="360" height="66" fill="#bbf7d0"/>
    <ellipse cx="180" cy="192" rx="135" ry="22" fill="#7dd3fc" opacity="0.7"/>
    <!-- 鹅 1（左） -->
    <g transform="translate(56,56)">
      <line x1="48" y1="106" x2="46" y2="128" stroke="#f97316" stroke-width="4"/>
      <line x1="64" y1="106" x2="66" y2="128" stroke="#f97316" stroke-width="4"/>
      <path d="M38 128 L52 128 M58 128 L74 128" stroke="#f97316" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="54" cy="86" rx="42" ry="26" fill="#ffffff" stroke="#94a3b8" stroke-width="2.2"/>
      <path d="M12 80 L-2 66 L22 72 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
      <path d="M84 74 C92 50, 88 26, 78 22" fill="none" stroke="#ffffff" stroke-width="18" stroke-linecap="round"/>
      <path d="M84 74 C92 50, 88 26, 78 22" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
      <circle cx="84" cy="20" r="14" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
      <circle cx="88" cy="17" r="2.5" fill="#0f172a"/>
      <polygon points="97,17 116,22 97,26" fill="#f97316" stroke="#c2410c" stroke-width="1.5"/>
      <path d="M36 80 Q56 96 74 82" fill="none" stroke="#cbd5e1" stroke-width="2.5"/>
    </g>
    <!-- 鹅 2（右） -->
    <g transform="translate(184,60)">
      <line x1="48" y1="106" x2="46" y2="126" stroke="#f97316" stroke-width="4"/>
      <line x1="64" y1="106" x2="66" y2="126" stroke="#f97316" stroke-width="4"/>
      <path d="M38 126 L52 126 M58 126 L74 126" stroke="#f97316" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="56" cy="86" rx="40" ry="25" fill="#ffffff" stroke="#94a3b8" stroke-width="2.2"/>
      <path d="M96 80 L110 66 L86 72 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
      <path d="M26 74 C18 50, 22 26, 32 22" fill="none" stroke="#ffffff" stroke-width="18" stroke-linecap="round"/>
      <circle cx="26" cy="20" r="14" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
      <circle cx="22" cy="17" r="2.5" fill="#0f172a"/>
      <polygon points="13,17 -6,22 13,26" fill="#f97316" stroke="#c2410c" stroke-width="1.5"/>
      <path d="M38 82 Q58 94 74 80" fill="none" stroke="#cbd5e1" stroke-width="2.5"/>
    </g>
  `, "#ecfeff", "#cffafe");

  // Q68(图2): 一面中国大鼓
  I["suyang7-68"] = svgWrap(`
    <ellipse cx="180" cy="204" rx="94" ry="12" fill="#fed7aa" opacity="0.65"/>
    <!-- 木质鼓架 -->
    <line x1="126" y1="156" x2="104" y2="202" stroke="#78350f" stroke-width="9" stroke-linecap="round"/>
    <line x1="234" y1="156" x2="256" y2="202" stroke="#78350f" stroke-width="9" stroke-linecap="round"/>
    <line x1="112" y1="186" x2="248" y2="186" stroke="#92400e" stroke-width="7"/>
    <!-- 红色大鼓身 -->
    <ellipse cx="180" cy="112" rx="76" ry="56" fill="#dc2626" stroke="#991b1b" stroke-width="3"/>
    <ellipse cx="180" cy="112" rx="56" ry="44" fill="#fef3c7" stroke="#b45309" stroke-width="3.5"/>
    <!-- 铜钉环绕 -->
    <g fill="#facc15" stroke="#b45309" stroke-width="1">
      <circle cx="180" cy="60" r="4"/><circle cx="220" cy="70" r="4"/><circle cx="242" cy="112" r="4"/>
      <circle cx="220" cy="154" r="4"/><circle cx="180" cy="164" r="4"/><circle cx="140" cy="154" r="4"/>
      <circle cx="118" cy="112" r="4"/><circle cx="140" cy="70" r="4"/>
    </g>
    <!-- 交叉鼓槌 -->
    <line x1="122" y1="42" x2="226" y2="138" stroke="#b45309" stroke-width="5.5" stroke-linecap="round"/>
    <circle cx="120" cy="40" r="7" fill="#d97706"/>
    <line x1="238" y1="42" x2="134" y2="138" stroke="#b45309" stroke-width="5.5" stroke-linecap="round"/>
    <circle cx="240" cy="40" r="7" fill="#d97706"/>
  `, "#fffbeb", "#fef3c7");

  // Q69(图3): 男孩拿着网球拍打网球
  I["suyang7-69"] = svgWrap(`
    <!-- 网球场与球网 -->
    <rect x="0" y="168" width="360" height="62" fill="#86efac"/>
    <line x1="0" y1="176" x2="360" y2="176" stroke="#ffffff" stroke-width="3"/>
    <rect x="220" y="122" width="126" height="46" fill="none" stroke="#64748b" stroke-width="2.5"/>
    <path d="M220 134 H346 M220 146 H346 M220 158 H346 M240 122 V168 M260 122 V168 M280 122 V168 M300 122 V168 M320 122 V168" stroke="#94a3b8" stroke-width="1.2"/>
    <!-- 男孩挥拍 -->
    <g transform="translate(88,42)">
      <circle cx="48" cy="30" r="22" fill="#fed7aa"/>
      <path d="M26 26 C28 4, 70 4, 70 26 C62 16, 36 16, 26 26 Z" fill="#1e293b"/>
      <circle cx="44" cy="30" r="2.6" fill="#0f172a"/><circle cx="58" cy="30" r="2.6" fill="#0f172a"/>
      <path d="M46 39 Q52 44 58 39" fill="none" stroke="#9a3412" stroke-width="2" stroke-linecap="round"/>
      <rect x="30" y="54" width="38" height="48" rx="10" fill="#0ea5e9"/>
      <path d="M36 102 L26 144 M62 102 L74 144" stroke="#1e3a8a" stroke-width="13" stroke-linecap="round"/>
      <!-- 挥拍手臂 -->
      <path d="M64 66 Q94 60 112 46" fill="none" stroke="#fed7aa" stroke-width="10" stroke-linecap="round"/>
      <!-- 网球拍 -->
      <line x1="112" y1="46" x2="132" y2="26" stroke="#334155" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="148" cy="12" rx="16" ry="22" transform="rotate(35 148 12)" fill="#e0f2fe" stroke="#2563eb" stroke-width="4"/>
      <path d="M138 2 L158 22 M146 -4 L162 12 M134 12 L150 28 M158 0 L138 24" stroke="#94a3b8" stroke-width="1.2"/>
    </g>
    <!-- 飞驰的黄色网球 -->
    <circle cx="282" cy="70" r="11" fill="#bef264" stroke="#65a30d" stroke-width="2"/>
    <path d="M274 63 Q282 70 274 77 M290 63 Q282 70 290 77" fill="none" stroke="#ffffff" stroke-width="1.8"/>
    <path d="M250 72 L265 70 M254 80 L268 77" stroke="#65a30d" stroke-width="2" stroke-dasharray="4 3"/>
  `, "#ecfdf5", "#d1fae5");

  // Q70(图4): 男孩 Tom 晚上 9:00 睡觉
  I["suyang7-70"] = svgWrap(`
    <rect x="24" y="24" width="84" height="70" rx="8" fill="#0f172a" stroke="#64748b" stroke-width="3"/>
    <path d="M56 42 A13 13 0 1 0 70 60 A10 10 0 1 1 56 42 Z" fill="#fde047"/>
    <circle cx="84" cy="42" r="2" fill="#fef08a"/><circle cx="42" cy="68" r="1.8" fill="#fef08a"/>
    <!-- 时钟 9:00 -->
    <g transform="translate(292,58)">
      <circle cx="0" cy="0" r="30" fill="#ffffff" stroke="#334155" stroke-width="3"/>
      <text x="0" y="-17" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">12</text>
      <text x="19" y="3" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">3</text>
      <text x="0" y="23" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">6</text>
      <text x="-19" y="3" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">9</text>
      <line x1="0" y1="0" x2="-16" y2="0" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="0" y1="0" x2="0" y2="-20" stroke="#4f46e5" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="0" cy="0" r="2.8" fill="#0f172a"/>
      <text x="0" y="46" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#1e293b">9:00 p.m.</text>
    </g>
    <!-- 床与 Tom -->
    <rect x="66" y="138" width="206" height="50" rx="8" fill="#7c2d12"/>
    <rect x="66" y="112" width="16" height="84" rx="5" fill="#78350f"/>
    <rect x="256" y="136" width="16" height="60" rx="5" fill="#78350f"/>
    <ellipse cx="104" cy="134" rx="22" ry="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
    <circle cx="110" cy="126" r="19" fill="#fed7aa"/>
    <path d="M92 122 C93 105, 127 104, 128 122 Z" fill="#1e293b"/>
    <path d="M101 127 Q105 130 109 127 M114 127 Q118 130 122 127" fill="none" stroke="#334155" stroke-width="2" stroke-linecap="round"/>
    <path d="M124 124 Q190 116 256 132 L256 170 L124 170 Z" fill="#818cf8" stroke="#4f46e5" stroke-width="2"/>
    <text x="150" y="92" font-family="Arial, sans-serif" font-size="18" font-weight="800" fill="#4f46e5">Z z z</text>
    <rect x="24" y="182" width="74" height="30" rx="15" fill="#ffffff" stroke="#4f46e5" stroke-width="2"/>
    <text x="61" y="202" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="#4338ca">Tom</text>
  `, "#eef2ff", "#e0e7ff");

  // Q71(图5): 大熊猫与竹林
  I["suyang7-71"] = svgWrap(`
    <!-- 竹竿与竹叶 -->
    <g fill="#22c55e">
      <rect x="36" y="18" width="10" height="198" rx="4" fill="#16a34a"/>
      <rect x="64" y="32" width="8" height="184" rx="3" fill="#4ade80"/>
      <rect x="296" y="20" width="10" height="196" rx="4" fill="#16a34a"/>
      <ellipse cx="56" cy="54" rx="18" ry="6" transform="rotate(-24 56 54)"/>
      <ellipse cx="282" cy="64" rx="18" ry="6" transform="rotate(24 282 64)"/>
      <ellipse cx="320" cy="94" rx="16" ry="5.5" transform="rotate(-18 320 94)"/>
    </g>
    <ellipse cx="180" cy="202" rx="90" ry="14" fill="#86efac"/>
    <!-- 萌萌大熊猫 -->
    <g transform="translate(114,48)">
      <!-- 耳朵 -->
      <circle cx="34" cy="24" r="15" fill="#1e293b"/>
      <circle cx="98" cy="24" r="15" fill="#1e293b"/>
      <!-- 身体与黑肩带 -->
      <ellipse cx="66" cy="112" rx="46" ry="42" fill="#ffffff" stroke="#334155" stroke-width="2.2"/>
      <path d="M24 94 Q66 78 108 94 L104 114 Q66 102 28 114 Z" fill="#1e293b"/>
      <!-- 双腿 -->
      <ellipse cx="34" cy="144" rx="18" ry="13" fill="#1e293b"/>
      <ellipse cx="98" cy="144" rx="18" ry="13" fill="#1e293b"/>
      <!-- 头与黑眼圈 -->
      <ellipse cx="66" cy="54" rx="40" ry="34" fill="#ffffff" stroke="#334155" stroke-width="2.2"/>
      <ellipse cx="48" cy="52" rx="11" ry="13" transform="rotate(-18 48 52)" fill="#1e293b"/>
      <ellipse cx="84" cy="52" rx="11" ry="13" transform="rotate(18 84 52)" fill="#1e293b"/>
      <circle cx="49" cy="50" r="3.2" fill="#ffffff"/><circle cx="83" cy="50" r="3.2" fill="#ffffff"/>
      <ellipse cx="66" cy="63" rx="6" ry="4" fill="#1e293b"/>
      <path d="M60 70 Q66 75 72 70" fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round"/>
      <!-- 怀抱竹子 -->
      <line x1="42" y1="116" x2="112" y2="86" stroke="#16a34a" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="46" cy="112" rx="14" ry="10" fill="#1e293b"/>
      <ellipse cx="86" cy="108" rx="14" ry="10" fill="#1e293b"/>
    </g>
  `, "#f0fdf4", "#dcfce7");

  // ==================== 5. 七年级阅读海报与写作思维导图 ====================

  // 槐荫七上阅读A：校园俱乐部海报卡片
  I["poster-7-hy-clubs"] = svgWrap(`
    <text x="270" y="30" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="800" fill="#0369a1">SCHOOL CLUB POSTERS</text>
    <!-- 左卡片：Breakfast Club -->
    <g transform="translate(20,44)">
      <rect x="0" y="0" width="242" height="164" rx="12" fill="#ffffff" stroke="#f59e0b" stroke-width="2.2"/>
      <rect x="0" y="0" width="242" height="36" rx="12" fill="#f59e0b"/>
      <text x="121" y="23" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#ffffff">Breakfast Club</text>
      <text x="16" y="60" font-family="Arial, sans-serif" font-size="12" font-weight="700" fill="#92400e">Open: 7:30 a.m. - 8:00 a.m.</text>
      <text x="16" y="80" font-family="Arial, sans-serif" font-size="12" font-weight="700" fill="#b45309">Cost: $3.50 a time</text>
      <text x="16" y="106" font-family="Arial, sans-serif" font-size="11" fill="#475569">• Healthy eggs, bread &amp; juice</text>
      <text x="16" y="126" font-family="Arial, sans-serif" font-size="11" fill="#475569">• Try making a cup of tea</text>
      <text x="16" y="146" font-family="Arial, sans-serif" font-size="11" fill="#475569">• Ready for the school day!</text>
    </g>
    <!-- 右卡片：After-school Club -->
    <g transform="translate(278,44)">
      <rect x="0" y="0" width="242" height="164" rx="12" fill="#ffffff" stroke="#0284c7" stroke-width="2.2"/>
      <rect x="0" y="0" width="242" height="36" rx="12" fill="#0284c7"/>
      <text x="121" y="23" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#ffffff">After-school Club</text>
      <text x="16" y="60" font-family="Arial, sans-serif" font-size="12" font-weight="700" fill="#0369a1">Open: 3:00 p.m. - 5:30 p.m.</text>
      <text x="16" y="80" font-family="Arial, sans-serif" font-size="12" font-weight="700" fill="#0369a1">Cost: $7.50 a time</text>
      <text x="16" y="106" font-family="Arial, sans-serif" font-size="11" fill="#475569">• Different sports to enjoy</text>
      <text x="16" y="126" font-family="Arial, sans-serif" font-size="11" fill="#475569">• Quiet room for homework</text>
      <text x="16" y="146" font-family="Arial, sans-serif" font-size="11" fill="#475569">• Tel: 023-9266-1192</text>
    </g>
  `, "#f8fafc", "#f1f5f9", "0 0 540 226");

  // 作业卷作文552：The Importance of Plants 思维导图
  I["mindmap-7-hw-plants"] = svgWrap(`
    <!-- 连线 -->
    <path d="M180 112 L96 52 M180 112 L348 52 M180 112 L352 174" stroke="#16a34a" stroke-width="3" fill="none"/>
    <!-- 中心节点 -->
    <rect x="108" y="84" width="152" height="56" rx="28" fill="#16a34a"/>
    <text x="184" y="108" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#ffffff">The Importance</text>
    <text x="184" y="126" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#dcfce7">of Plants</text>
    <!-- 分支1：For people -->
    <rect x="16" y="16" width="166" height="52" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
    <text x="99" y="36" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="800" fill="#0369a1">1. For people</text>
    <text x="99" y="55" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#475569">meet needs: food, medicine</text>
    <!-- 分支2：For animals -->
    <rect x="292" y="18" width="228" height="56" rx="10" fill="#ffffff" stroke="#f59e0b" stroke-width="2"/>
    <text x="406" y="39" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="800" fill="#b45309">2. For animals</text>
    <text x="406" y="58" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#475569">live in forest, eat fruit, food chain</text>
    <!-- 分支3：For environment -->
    <rect x="292" y="142" width="228" height="64" rx="10" fill="#ffffff" stroke="#059669" stroke-width="2"/>
    <text x="406" y="163" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="800" fill="#047857">3. For the environment</text>
    <text x="406" y="181" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#475569">clean air, cover soil, stop wind</text>
    <text x="406" y="197" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#059669">take in CO₂ → produce O₂</text>
  `, "#f0fdf4", "#dcfce7", "0 0 540 224");

  // 作业卷作文553：Explore Plants on Campus 活动流程图（原卷第553题）
  I["mindmap-7-hw-campus"] = svgWrap(`
    <text x="270" y="26" text-anchor="middle" font-family="Arial, Microsoft YaHei, sans-serif" font-size="14" font-weight="800" fill="#14532d">Explore Plants on Campus · Activity Flow (Sept. 22)</text>
    <!-- 三个箭头步骤卡片 -->
    <g transform="translate(16,42)">
      <polygon points="0,0 112,0 128,36 112,72 0,72" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="58" y="30" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="800" fill="#15803d">Activity 1</text>
      <text x="58" y="50" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#166534">🌿 Observe</text>
      <rect x="0" y="82" width="118" height="72" rx="8" fill="#ffffff" stroke="#86efac" stroke-width="1.8"/>
      <text x="59" y="108" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#1e293b">• learn about</text>
      <text x="59" y="126" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#334155">plants at school</text>
    </g>
    <g transform="translate(142,42)">
      <polygon points="0,0 116,0 132,36 116,72 0,72 16,36" fill="#dbeafe" stroke="#0284c7" stroke-width="2"/>
      <text x="68" y="30" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="800" fill="#0369a1">Activity 2</text>
      <text x="68" y="50" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#075985">🎤 Speech</text>
      <rect x="4" y="82" width="124" height="72" rx="8" fill="#ffffff" stroke="#93c5fd" stroke-width="1.8"/>
      <text x="66" y="102" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="700" fill="#1e293b">• have a speech</text>
      <text x="66" y="119" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#334155">about different</text>
      <text x="66" y="136" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#334155">kinds of plants</text>
    </g>
    <g transform="translate(274,42)">
      <polygon points="0,0 116,0 132,36 116,72 0,72 16,36" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="68" y="30" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="800" fill="#b45309">Activity 3</text>
      <text x="68" y="50" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#92400e">🖼️ Exhibition</text>
      <rect x="4" y="82" width="124" height="72" rx="8" fill="#ffffff" stroke="#fcd34d" stroke-width="1.8"/>
      <text x="66" y="108" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.8" font-weight="700" fill="#1e293b">• attend the</text>
      <text x="66" y="126" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.8" fill="#334155">plant exhibition</text>
    </g>
    <!-- 右侧放大镜：Explore Plants on Campus + Meaning -->
    <g transform="translate(414,42)">
      <circle cx="52" cy="34" r="30" fill="#ffffff" stroke="#0f172a" stroke-width="3.2"/>
      <line x1="74" y1="56" x2="94" y2="74" stroke="#0f172a" stroke-width="6.5" stroke-linecap="round"/>
      <text x="52" y="25" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="800" fill="#15803d">Explore</text>
      <text x="52" y="37" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="800" fill="#15803d">Plants on</text>
      <text x="52" y="49" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="800" fill="#15803d">Campus</text>
      <rect x="0" y="82" width="110" height="72" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8" stroke-dasharray="4 3"/>
      <text x="55" y="106" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="800" fill="#4f46e5">Meaning</text>
      <text x="55" y="130" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" fill="#64748b">•  . . .</text>
    </g>
  `, "#f0fdf4", "#ecfdf5", "0 0 540 212");

  // 天桥七上阅读A：Kids' Club 三大社团图标海报
  I["poster-7-tq-clubs"] = svgWrap(`
    <text x="270" y="28" text-anchor="middle" font-family="Arial, sans-serif" font-size="15.5" font-weight="800" fill="#0369a1">WELCOME TO KIDS' CLUB!</text>
    <!-- Art Club -->
    <g transform="translate(18,42)">
      <rect x="0" y="0" width="158" height="148" rx="12" fill="#ffffff" stroke="#f59e0b" stroke-width="2"/>
      <ellipse cx="79" cy="52" rx="34" ry="26" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
      <circle cx="62" cy="44" r="6" fill="#ef4444"/><circle cx="80" cy="37" r="6" fill="#3b82f6"/>
      <circle cx="98" cy="48" r="6" fill="#22c55e"/><circle cx="88" cy="64" r="5.5" fill="#eab308"/>
      <circle cx="58" cy="60" r="6" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/>
      <line x1="68" y1="68" x2="96" y2="28" stroke="#78350f" stroke-width="4.5" stroke-linecap="round"/>
      <text x="79" y="102" text-anchor="middle" font-family="Arial, sans-serif" font-size="13.5" font-weight="800" fill="#b45309">Art Club</text>
      <text x="79" y="122" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#64748b">Painting &amp; Drawing</text>
      <text x="79" y="138" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#92400e">Tel: 688-6629</text>
    </g>
    <!-- Swimming Club -->
    <g transform="translate(191,42)">
      <rect x="0" y="0" width="158" height="148" rx="12" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
      <circle cx="94" cy="36" r="10" fill="#1d4ed8"/>
      <path d="M40 54 Q70 32 98 54" fill="none" stroke="#1d4ed8" stroke-width="8" stroke-linecap="round"/>
      <path d="M36 66 Q66 52 94 64 T126 62" fill="none" stroke="#0ea5e9" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M46 77 Q76 68 118 75" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
      <text x="79" y="102" text-anchor="middle" font-family="Arial, sans-serif" font-size="13.5" font-weight="800" fill="#0369a1">Swimming Club</text>
      <text x="79" y="122" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#64748b">PE Office Form</text>
      <text x="79" y="138" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#0284c7">Before This Friday</text>
    </g>
    <!-- Robotics Club -->
    <g transform="translate(364,42)">
      <rect x="0" y="0" width="158" height="148" rx="12" fill="#ffffff" stroke="#6366f1" stroke-width="2"/>
      <line x1="65" y1="24" x2="60" y2="14" stroke="#312e81" stroke-width="3" stroke-linecap="round"/><circle cx="59" cy="13" r="3.5" fill="#38bdf8"/>
      <line x1="93" y1="24" x2="98" y2="14" stroke="#312e81" stroke-width="3" stroke-linecap="round"/><circle cx="99" cy="13" r="3.5" fill="#38bdf8"/>
      <rect x="52" y="24" width="54" height="36" rx="14" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.5"/>
      <rect x="60" y="32" width="38" height="20" rx="8" fill="#312e81"/>
      <path d="M67 43 Q72 37 77 43 M82 43 Q87 37 92 43" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="60" y="62" width="38" height="22" rx="10" fill="#c7d2fe" stroke="#4f46e5" stroke-width="2"/>
      <circle cx="79" cy="73" r="6" fill="#0ea5e9"/>
      <text x="79" y="102" text-anchor="middle" font-family="Arial, sans-serif" font-size="13.5" font-weight="800" fill="#4338ca">Robotics Club</text>
      <text x="79" y="122" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#64748b">Design &amp; Code Robots</text>
      <text x="79" y="138" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#4f46e5">Fun STEM Lab</text>
    </g>
  `, "#f0f9ff", "#eef2ff", "0 0 540 206");

  // 高新七上阅读A：Our Art Club 调色盘海报
  I["poster-7-gx-art"] = svgWrap(`
    <g transform="translate(24,18)">
      <rect x="0" y="0" width="492" height="140" rx="14" fill="#ffffff" stroke="#f59e0b" stroke-width="2.2"/>
      <ellipse cx="96" cy="72" rx="54" ry="42" fill="#fef3c7" stroke="#b45309" stroke-width="3"/>
      <circle cx="64" cy="54" r="9" fill="#ef4444"/><circle cx="94" cy="44" r="9" fill="#3b82f6"/>
      <circle cx="122" cy="56" r="9" fill="#22c55e"/><circle cx="122" cy="84" r="8.5" fill="#eab308"/>
      <circle cx="96" cy="96" r="8.5" fill="#a855f7"/><circle cx="64" cy="86" r="9" fill="#ffffff" stroke="#b45309" stroke-width="2"/>
      <line x1="70" y1="104" x2="112" y2="24" stroke="#334155" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="88" y1="108" x2="124" y2="28" stroke="#0f172a" stroke-width="4.5" stroke-linecap="round"/>
      <text x="180" y="42" font-family="Arial, sans-serif" font-size="19" font-weight="800" fill="#b45309">OUR ART CLUB</text>
      <text x="180" y="68" font-family="Arial, sans-serif" font-size="12.5" font-weight="700" fill="#334155">Paint · Draw · Make Paper-cuts &amp; Beautiful Crafts!</text>
      <text x="180" y="92" font-family="Arial, sans-serif" font-size="11.5" fill="#64748b">Come and join us! Let's make beautiful things together!</text>
      <rect x="180" y="104" width="210" height="22" rx="11" fill="#fef3c7"/>
      <text x="285" y="119" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#92400e">🎨 Open to All Grade 7 Students</text>
    </g>
  `, "#fffbeb", "#fef3c7", "0 0 540 176");

  // 高新七上阅读B：四位学生交友观人物卡片（Sarah / Sophia / Kevin / Alan）
  I["poster-7-gx-friends"] = svgWrap(`
    <text x="270" y="25" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#1e293b">What Kind of Friends Do They Like?</text>
    <g transform="translate(18,38)" font-family="Arial, sans-serif">
      <!-- Sarah -->
      <rect x="0" y="0" width="118" height="122" rx="10" fill="#ffffff" stroke="#ec4899" stroke-width="1.8"/>
      <circle cx="59" cy="40" r="20" fill="#fed7aa"/><path d="M39 36 C41 16, 77 16, 79 36 Z" fill="#334155"/>
      <circle cx="38" cy="32" r="7" fill="#334155"/><circle cx="52" cy="40" r="2.2" fill="#0f172a"/><circle cx="66" cy="40" r="2.2" fill="#0f172a"/>
      <path d="M53 48 Q59 53 65 48" fill="none" stroke="#be123c" stroke-width="2" stroke-linecap="round"/>
      <text x="59" y="78" text-anchor="middle" font-size="13" font-weight="800" fill="#be185d">Sarah</text>
      <text x="59" y="96" text-anchor="middle" font-size="10" fill="#475569">Similar · Travel</text>
      <text x="59" y="110" text-anchor="middle" font-size="10" fill="#64748b">Italy &amp; Photos</text>
      <!-- Sophia -->
      <rect x="128" y="0" width="118" height="122" rx="10" fill="#ffffff" stroke="#8b5cf6" stroke-width="1.8"/>
      <circle cx="187" cy="40" r="20" fill="#fdba74"/><path d="M165 40 C164 14, 210 14, 209 40 C205 26, 169 26, 165 40 Z" fill="#1e293b"/>
      <circle cx="180" cy="40" r="2.2" fill="#0f172a"/><circle cx="194" cy="40" r="2.2" fill="#0f172a"/>
      <line x1="181" y1="49" x2="193" y2="49" stroke="#334155" stroke-width="2" stroke-linecap="round"/>
      <text x="187" y="78" text-anchor="middle" font-size="13" font-weight="800" fill="#6d28d9">Sophia</text>
      <text x="187" y="96" text-anchor="middle" font-size="10" fill="#475569">Different · Quiet</text>
      <text x="187" y="110" text-anchor="middle" font-size="10" fill="#64748b">Reading &amp; Sports</text>
      <!-- Kevin -->
      <rect x="256" y="0" width="118" height="122" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="1.8"/>
      <circle cx="315" cy="40" r="20" fill="#fed7aa"/><path d="M295 36 C297 14, 333 14, 335 36 Z" fill="#0f172a"/>
      <circle cx="308" cy="40" r="2.2" fill="#0f172a"/><circle cx="322" cy="40" r="2.2" fill="#0f172a"/>
      <path d="M309 48 Q315 53 321 48" fill="none" stroke="#0369a1" stroke-width="2" stroke-linecap="round"/>
      <text x="315" y="78" text-anchor="middle" font-size="13" font-weight="800" fill="#0369a1">Kevin</text>
      <text x="315" y="96" text-anchor="middle" font-size="10" fill="#475569">Smarter Friends</text>
      <text x="315" y="110" text-anchor="middle" font-size="10" fill="#64748b">Learn &amp; Grow</text>
      <!-- Alan -->
      <rect x="384" y="0" width="118" height="122" rx="10" fill="#ffffff" stroke="#10b981" stroke-width="1.8"/>
      <circle cx="443" cy="40" r="20" fill="#fed7aa"/><path d="M423 36 C426 16, 460 16, 463 36 Z" fill="#475569"/>
      <circle cx="436" cy="40" r="2.2" fill="#0f172a"/><circle cx="450" cy="40" r="2.2" fill="#0f172a"/>
      <path d="M435 47 Q443 55 451 47" fill="none" stroke="#047857" stroke-width="2.2" stroke-linecap="round"/>
      <text x="443" y="78" text-anchor="middle" font-size="13" font-weight="800" fill="#047857">Alan</text>
      <text x="443" y="96" text-anchor="middle" font-size="10" fill="#475569">Funny &amp; Humor</text>
      <text x="443" y="110" text-anchor="middle" font-size="10" fill="#64748b">Makes Me Laugh</text>
    </g>
  `, "#f8fafc", "#f1f5f9", "0 0 540 176");

  // 高新七上作文：My school life 思维导图（原卷 image8.png 1:1 还原）
  I["mindmap-7-gx-school"] = svgWrap(`
    <defs><marker id="gxArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 Z" fill="#0369a1"/></marker></defs>
    <!-- 中心椭圆 -->
    <ellipse cx="270" cy="40" rx="112" ry="26" fill="#0284c7" stroke="#0369a1" stroke-width="2"/>
    <text x="270" y="46" text-anchor="middle" font-family="Georgia, Arial, sans-serif" font-size="17" font-weight="800" fill="#ffffff">My school life</text>
    <!-- 三条指向箭头 -->
    <line x1="210" y1="62" x2="104" y2="100" stroke="#0369a1" stroke-width="2.4" marker-end="url(#gxArr)"/>
    <line x1="270" y1="66" x2="270" y2="100" stroke="#0369a1" stroke-width="2.4" marker-end="url(#gxArr)"/>
    <line x1="330" y1="62" x2="436" y2="100" stroke="#0369a1" stroke-width="2.4" marker-end="url(#gxArr)"/>
    <!-- 三个要点框 -->
    <rect x="18" y="106" width="156" height="92" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
    <text x="96" y="132" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="700" fill="#0f172a">Which place</text>
    <text x="96" y="150" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="700" fill="#0f172a">do you like best</text>
    <text x="96" y="168" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="700" fill="#0f172a">in school and</text>
    <text x="96" y="186" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="700" fill="#0284c7">why?</text>

    <rect x="192" y="106" width="156" height="92" rx="10" fill="#ffffff" stroke="#4f46e5" stroke-width="2"/>
    <text x="270" y="138" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="800" fill="#0f172a">What's your</text>
    <text x="270" y="158" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="800" fill="#4f46e5">favourite subject</text>
    <text x="270" y="178" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="800" fill="#0f172a">and why?</text>

    <rect x="366" y="106" width="156" height="92" rx="10" fill="#ffffff" stroke="#0d9488" stroke-width="2"/>
    <text x="444" y="136" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.2" font-weight="700" fill="#0f172a">What's your</text>
    <text x="444" y="156" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.2" font-weight="700" fill="#0d9488">favourite club?</text>
    <text x="444" y="178" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.2" font-weight="700" fill="#0f172a">What can you do?</text>
  `, "#f0f9ff", "#e0f2fe", "0 0 540 214");

  // 章丘七上阅读A：OZCF Family Day Fun! 官方活动海报表格（原 PDF 第1页 1:1 还原）
  I["poster-7-zq-family"] = svgWrap(`
    <rect x="16" y="14" width="508" height="202" rx="10" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="16" y1="62" x2="524" y2="62" stroke="#94a3b8" stroke-width="1.4"/>
    <line x1="302" y1="14" x2="302" y2="62" stroke="#94a3b8" stroke-width="1.4"/>
    <line x1="16" y1="160" x2="524" y2="160" stroke="#94a3b8" stroke-width="1.4"/>
    <line x1="252" y1="160" x2="252" y2="216" stroke="#94a3b8" stroke-width="1.4"/>
    <!-- 顶部栏 -->
    <rect x="17" y="15" width="506" height="46" rx="8" fill="#eff6ff"/>
    <text x="30" y="35" font-family="Arial, sans-serif" font-size="12" font-weight="800" fill="#1e3a8a">OZCF would like to invite you to the</text>
    <text x="30" y="53" font-family="Arial, sans-serif" font-size="13.5" font-weight="800" fill="#0284c7">Family Day Fun !</text>
    <text x="316" y="35" font-family="Arial, sans-serif" font-size="12.5" font-weight="800" fill="#dc2626">May 15th</text>
    <text x="316" y="53" font-family="Arial, sans-serif" font-size="11.5" font-weight="700" fill="#334155">International Day of Families</text>
    <!-- 中间活动时间表 -->
    <text x="30" y="81" font-family="Arial, sans-serif" font-size="12" font-weight="800" fill="#0f172a">Activities</text>
    <text x="30" y="100" font-family="Arial, sans-serif" font-size="11.5" fill="#1e293b">10:00 a.m. — 11:50 a.m.   Talk show about how to be a good parent</text>
    <text x="30" y="118" font-family="Arial, sans-serif" font-size="11.5" font-weight="700" fill="#b45309">12:00 — 12:50   Lunch ($3 for each one)</text>
    <text x="30" y="136" font-family="Arial, sans-serif" font-size="11.5" fill="#1e293b">1:30 p.m. — 4:00 p.m.     Magic show / Face painting / Fun sports game</text>
    <rect x="388" y="122" width="124" height="24" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
    <text x="450" y="138" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="800" fill="#15803d">Free for all people!</text>
    <!-- 底部联系与时间地点 -->
    <text x="30" y="178" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#0f172a">Fun for your family!</text>
    <text x="30" y="194" font-family="Arial, sans-serif" font-size="10.5" fill="#475569">TEL: 415-578</text>
    <text x="30" y="209" font-family="Arial, sans-serif" font-size="10.5" fill="#475569">Email: Clubozcf@gmail.com</text>
    <text x="266" y="178" font-family="Arial, sans-serif" font-size="10.8" font-weight="700" fill="#0f172a">When: Wednesday, 15th May</text>
    <text x="308" y="194" font-family="Arial, sans-serif" font-size="10.5" fill="#475569">10:00 a.m. — 4:00 p.m.</text>
    <text x="266" y="209" font-family="Arial, sans-serif" font-size="10.5" fill="#0369a1">Where: In the OZCF hall, 316 Main Street</text>
  `, "#f8fafc", "#f1f5f9", "0 0 540 230");

  // ==================== 6. 篇章结构题矢量选项图（无水印 1:1 重绘） ====================
  function structNode(cx, cy, label) {
    return `<circle cx="${cx}" cy="${cy}" r="14" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/><text x="${cx}" y="${cy + 5}" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#0f172a">${label}</text>`;
  }

  // 槐荫七上 Q35（5段结构：A ①/②③④/⑤, B ①/②③④⑤, C ①/②→③+④→⑤, D ①②③④/⑤）
  I["opt-hy35-A"] = svgWrap(`
    <g stroke="#334155" stroke-width="2.2">
      <line x1="90" y1="36" x2="36" y2="70"/><line x1="90" y1="36" x2="90" y2="70"/><line x1="90" y1="36" x2="144" y2="70"/>
      <line x1="36" y1="98" x2="90" y2="128"/><line x1="90" y1="98" x2="90" y2="128"/><line x1="144" y1="98" x2="90" y2="128"/>
    </g>
    ${structNode(90, 22, "1")}${structNode(36, 84, "2")}${structNode(90, 84, "3")}${structNode(144, 84, "4")}${structNode(90, 142, "5")}
  `, "#ffffff", "#f8fafc", "0 0 180 164");

  I["opt-hy35-B"] = svgWrap(`
    <g stroke="#334155" stroke-width="2.2">
      <line x1="90" y1="36" x2="26" y2="112"/><line x1="90" y1="36" x2="68" y2="112"/>
      <line x1="90" y1="36" x2="112" y2="112"/><line x1="90" y1="36" x2="154" y2="112"/>
    </g>
    ${structNode(90, 24, "1")}${structNode(26, 126, "2")}${structNode(68, 126, "3")}${structNode(112, 126, "4")}${structNode(154, 126, "5")}
  `, "#ffffff", "#f8fafc", "0 0 180 164");

  I["opt-hy35-C"] = svgWrap(`
    <g stroke="#334155" stroke-width="2.2">
      <line x1="90" y1="36" x2="46" y2="72"/><line x1="90" y1="36" x2="134" y2="72"/>
      <line x1="46" y1="100" x2="46" y2="126"/><line x1="134" y1="100" x2="134" y2="126"/>
    </g>
    ${structNode(90, 24, "1")}${structNode(46, 86, "2")}${structNode(46, 140, "3")}${structNode(134, 86, "4")}${structNode(134, 140, "5")}
  `, "#ffffff", "#f8fafc", "0 0 180 164");

  I["opt-hy35-D"] = svgWrap(`
    <g stroke="#334155" stroke-width="2.2">
      <line x1="26" y1="48" x2="90" y2="124"/><line x1="68" y1="48" x2="90" y2="124"/>
      <line x1="112" y1="48" x2="90" y2="124"/><line x1="154" y1="48" x2="90" y2="124"/>
    </g>
    ${structNode(26, 34, "1")}${structNode(68, 34, "2")}${structNode(112, 34, "3")}${structNode(154, 34, "4")}${structNode(90, 138, "5")}
  `, "#ffffff", "#f8fafc", "0 0 180 164");

  // 专项卷 Q377（6段结构：A ①/([②,③]+[④,⑤])/⑥, B ①/②③④⑤⑥, C ①/②③④⑤/⑥）
  I["opt-hw377-A"] = svgWrap(`
    <g stroke="#334155" stroke-width="2.2" fill="none">
      <path d="M46 56 V44 H154 V56"/><path d="M24 72 V56 H68 V72"/><path d="M132 72 V56 H176 V72"/>
      <path d="M24 100 V116 H68 V100"/><path d="M132 100 V116 H176 V100"/><path d="M46 116 V128 H154 V116"/>
      <line x1="100" y1="36" x2="100" y2="44"/><line x1="100" y1="128" x2="100" y2="136"/>
    </g>
    ${structNode(100, 22, "1")}${structNode(24, 86, "2")}${structNode(68, 86, "3")}${structNode(132, 86, "4")}${structNode(176, 86, "5")}${structNode(100, 150, "6")}
  `, "#ffffff", "#f8fafc", "0 0 200 172");

  I["opt-hw377-B"] = svgWrap(`
    <g stroke="#334155" stroke-width="2.2">
      <line x1="100" y1="38" x2="24" y2="118"/><line x1="100" y1="38" x2="62" y2="118"/>
      <line x1="100" y1="38" x2="100" y2="118"/><line x1="100" y1="38" x2="138" y2="118"/><line x1="100" y1="38" x2="176" y2="118"/>
    </g>
    ${structNode(100, 24, "1")}${structNode(24, 132, "2")}${structNode(62, 132, "3")}${structNode(100, 132, "4")}${structNode(138, 132, "5")}${structNode(176, 132, "6")}
  `, "#ffffff", "#f8fafc", "0 0 200 172");

  I["opt-hw377-C"] = svgWrap(`
    <g stroke="#334155" stroke-width="2.2">
      <line x1="100" y1="36" x2="28" y2="72"/><line x1="100" y1="36" x2="76" y2="72"/>
      <line x1="100" y1="36" x2="124" y2="72"/><line x1="100" y1="36" x2="172" y2="72"/>
      <line x1="28" y1="100" x2="100" y2="136"/><line x1="76" y1="100" x2="100" y2="136"/>
      <line x1="124" y1="100" x2="100" y2="136"/><line x1="172" y1="100" x2="100" y2="136"/>
    </g>
    ${structNode(100, 22, "1")}${structNode(28, 86, "2")}${structNode(76, 86, "3")}${structNode(124, 86, "4")}${structNode(172, 86, "5")}${structNode(100, 150, "6")}
  `, "#ffffff", "#f8fafc", "0 0 200 172");

  // 映射表：将七年级各试卷大题、小题与选项结构图精准关联到对应插画
  const M = (window.JINAN_PAPER_VISUAL_MAP = window.JINAN_PAPER_VISUAL_MAP || { sections: {}, questions: {}, options: {} });
  M.options = M.options || {};
  Object.assign(M.sections, {
    "jn-7-en-huaiyin-2026::sec-reading-a": "poster-7-hy-clubs",
    "jn-7-en-tianqiao-2026::sec-reading-a": "poster-7-tq-clubs",
    "jn-7-en-tongkao-2026::sec-reading-a": "poster-7-gx-art",
    "jn-7-en-tongkao-2026::sec-reading-b": "poster-7-gx-friends",
    "jn-7-en-tongkao-2026::sec-writing": "mindmap-7-gx-school",
    "jn-7-en-suyang-2026::sec-reading-a": "poster-7-zq-family",
    "jn-7-en-homework-2026::sec-writing-1": "mindmap-7-hw-plants",
    "jn-7-en-homework-2026::sec-writing-2": "mindmap-7-hw-campus"
  });
  Object.assign(M.options, {
    "jn-7-en-huaiyin-2026::sec-reading-c::35": { A: "opt-hy35-A", B: "opt-hy35-B", C: "opt-hy35-C", D: "opt-hy35-D" },
    "jn-7-en-homework-2026::sec-reading::377": { A: "opt-hw377-A", B: "opt-hw377-B", C: "opt-hw377-C" }
  });
  Object.assign(M.questions, {
    "jn-7-en-huaiyin-2026::sec-situation::71": "huaiyin-71",
    "jn-7-en-huaiyin-2026::sec-situation::72": "huaiyin-72",
    "jn-7-en-huaiyin-2026::sec-situation::73": "huaiyin-73",
    "jn-7-en-huaiyin-2026::sec-situation::74": "huaiyin-74",
    "jn-7-en-huaiyin-2026::sec-situation::75": "huaiyin-75",
    "jn-7-en-tianqiao-2026::sec-situation::76": "tianqiao7-76",
    "jn-7-en-tianqiao-2026::sec-situation::77": "tianqiao7-77",
    "jn-7-en-tianqiao-2026::sec-situation::78": "tianqiao7-78",
    "jn-7-en-tianqiao-2026::sec-situation::79": "tianqiao7-79",
    "jn-7-en-tianqiao-2026::sec-situation::80": "tianqiao7-80",
    "jn-7-en-tongkao-2026::sec-situation::76": "tongkao7-76",
    "jn-7-en-tongkao-2026::sec-situation::77": "tongkao7-77",
    "jn-7-en-tongkao-2026::sec-situation::78": "tongkao7-78",
    "jn-7-en-tongkao-2026::sec-situation::79": "tongkao7-79",
    "jn-7-en-tongkao-2026::sec-situation::80": "tongkao7-80",
    "jn-7-en-suyang-2026::sec-situation::67(图1)": "suyang7-67",
    "jn-7-en-suyang-2026::sec-situation::68(图2)": "suyang7-68",
    "jn-7-en-suyang-2026::sec-situation::69(图3)": "suyang7-69",
    "jn-7-en-suyang-2026::sec-situation::70(图4)": "suyang7-70",
    "jn-7-en-suyang-2026::sec-situation::71(图5)": "suyang7-71"
  });
})();
