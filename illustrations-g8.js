/**
 * 泉城学库 · 八年级真题看图题与阅读信息图表专属矢量插画库
 * 严格还原济南八年级期末英语“情境运用”视觉线索及阅读理解数据图表（生活技能条形图、BMI指数图、控糖图表）
 */
(function () {
  const I = (window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {});
  let g8Seq = 0;

  function svgWrap(body, bgTop, bgBot, vb) {
    const viewBox = vb || "0 0 360 230";
    const [w, h] = viewBox.split(" ").slice(2);
    const gid = "g8bg_" + (++g8Seq);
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

  // ==================== 1. 天桥区八上期末（Q76-Q80） ====================

  // Q76: 把牛奶倒入装有面粉的碗中
  I["tianqiao8-76"] = svgWrap(`
    <rect x="24" y="182" width="312" height="22" rx="6" fill="#fed7aa"/>
    <!-- 倾斜倒牛奶的牛奶盒 -->
    <g transform="translate(88,28) rotate(36)">
      <rect x="0" y="18" width="56" height="82" rx="6" fill="#ffffff" stroke="#0284c7" stroke-width="2.5"/>
      <polygon points="0,18 28,0 56,18" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5" stroke-linejoin="round"/>
      <rect x="2" y="42" width="52" height="28" fill="#0284c7"/>
      <text x="28" y="61" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#ffffff">MILK</text>
    </g>
    <!-- 倾泻而下的白色牛奶柱 -->
    <path d="M124 88 Q152 104 166 146 L176 146 Q164 100 132 82 Z" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5"/>
    <circle cx="164" cy="138" r="3" fill="#ffffff"/><circle cx="178" cy="134" r="2.5" fill="#ffffff"/>
    <!-- 装满面粉的大碗 -->
    <g transform="translate(132,126)">
      <path d="M12 22 Q68 -2 124 22 Z" fill="#fef9c3" stroke="#d97706" stroke-width="1.8"/>
      <path d="M8 22 H128 C126 56, 102 68, 68 68 C34 68, 10 56, 8 22 Z" fill="#f97316" stroke="#c2410c" stroke-width="2.5"/>
      <text x="68" y="50" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#ffffff">FLOUR</text>
    </g>
    <text x="268" y="106" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#b45309">面粉 Flour</text>
    <line x1="252" y1="112" x2="232" y2="132" stroke="#b45309" stroke-width="2" stroke-dasharray="3 2"/>
  `, "#fff7ed", "#ffedd5");

  // Q77: 妈妈让 Tom 帮忙往墙上挂相框照片
  I["tianqiao8-77"] = svgWrap(`
    <!-- 墙面挂钩与辅助线 -->
    <circle cx="216" cy="48" r="4" fill="#334155"/>
    <path d="M216 52 L198 76 L234 76 Z" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
    <!-- 妈妈（左侧示意指墙） -->
    <g transform="translate(56,64)">
      <circle cx="34" cy="24" r="20" fill="#fed7aa"/>
      <path d="M14 26 C14 2, 54 2, 54 26 L56 46 L46 42 L46 20 C36 14, 24 14, 14 26 Z" fill="#7c2d12"/>
      <circle cx="30" cy="25" r="2.4" fill="#0f172a"/><circle cx="42" cy="25" r="2.4" fill="#0f172a"/>
      <path d="M31 34 Q36 39 42 34" fill="none" stroke="#9a3412" stroke-width="2" stroke-linecap="round"/>
      <path d="M14 46 Q34 40 54 46 L60 128 L8 128 Z" fill="#ec4899"/>
      <path d="M52 60 Q78 52 104 42" fill="none" stroke="#fed7aa" stroke-width="9" stroke-linecap="round"/>
    </g>
    <!-- 男孩 Tom 双手举着相框挂上墙 -->
    <g transform="translate(174,84)">
      <circle cx="42" cy="24" r="19" fill="#fed7aa"/>
      <path d="M23 20 C24 2, 60 2, 61 20 Z" fill="#1e293b"/>
      <rect x="22" y="44" width="40" height="68" rx="10" fill="#3b82f6"/>
      <path d="M26 52 L12 10 M58 52 L72 10" stroke="#fed7aa" stroke-width="8.5" stroke-linecap="round"/>
    </g>
    <!-- 精美相框（风景照） -->
    <g transform="translate(182,58)">
      <rect x="0" y="0" width="68" height="48" rx="4" fill="#ffffff" stroke="#b45309" stroke-width="5"/>
      <rect x="4" y="4" width="60" height="40" fill="#bae6fd"/>
      <polygon points="8,44 26,20 44,44" fill="#22c55e"/>
      <polygon points="30,44 48,24 62,44" fill="#16a34a"/>
      <circle cx="52" cy="14" r="5" fill="#fde047"/>
    </g>
    <!-- 姓名牌 Tom -->
    <rect x="266" y="182" width="72" height="30" rx="15" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
    <text x="302" y="202" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="700" fill="#0369a1">Tom</text>
  `, "#fefce8", "#fef3c7");

  // Q78: 中国传统折扇
  I["tianqiao8-78"] = svgWrap(`
    <ellipse cx="180" cy="196" rx="76" ry="10" fill="#cbd5e1" opacity="0.6"/>
    <!-- 展开的折扇 -->
    <g transform="translate(180,186)">
      <!-- 扇面扇形 -->
      <path d="M0 0 L-126 -108 A166 166 0 0 1 126 -108 Z" fill="#fffbeb" stroke="#b45309" stroke-width="3"/>
      <!-- 远山墨韵与竹叶 -->
      <path d="M-88 -74 Q-48 -116 -10 -78 T76 -84 L58 -52 L-72 -52 Z" fill="#99f6e4" opacity="0.7"/>
      <path d="M22 -52 L42 -118 M42 -96 L64 -106 M34 -78 L54 -84" stroke="#15803d" stroke-width="3" stroke-linecap="round"/>
      <circle cx="-46" cy="-114" r="10" fill="#ef4444" opacity="0.8"/>
      <!-- 扇骨 -->
      <g stroke="#92400e" stroke-width="2">
        <line x1="0" y1="0" x2="-126" y2="-108" stroke-width="4.5"/>
        <line x1="0" y1="0" x2="-92" y2="-128"/>
        <line x1="0" y1="0" x2="-54" y2="-142"/>
        <line x1="0" y1="0" x2="-18" y2="-148"/>
        <line x1="0" y1="0" x2="18" y2="-148"/>
        <line x1="0" y1="0" x2="54" y2="-142"/>
        <line x1="0" y1="0" x2="92" y2="-128"/>
        <line x1="0" y1="0" x2="126" y2="-108" stroke-width="4.5"/>
      </g>
      <!-- 扇钉与流苏 -->
      <circle cx="0" cy="-4" r="6" fill="#d97706" stroke="#78350f" stroke-width="2"/>
      <path d="M0 2 Q16 14 28 16" fill="none" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="32" cy="17" rx="6" ry="3.5" fill="#dc2626"/>
    </g>
  `, "#f0fdfa", "#ccfbf1");

  // Q79: 跑道上 Max 跑在 Henry 前面
  I["tianqiao8-79"] = svgWrap(`
    <!-- 田径跑道 -->
    <rect x="0" y="138" width="360" height="92" fill="#fb923c"/>
    <line x1="0" y1="168" x2="360" y2="168" stroke="#ffffff" stroke-width="2.5"/>
    <line x1="0" y1="198" x2="360" y2="198" stroke="#ffffff" stroke-width="2.5"/>
    <!-- 终点线 -->
    <line x1="322" y1="138" x2="322" y2="230" stroke="#ffffff" stroke-width="5" stroke-dasharray="8 6"/>
    <!-- 跑在后面的 Henry（左） -->
    <g transform="translate(56,66)">
      <circle cx="38" cy="24" r="18" fill="#fed7aa"/>
      <path d="M20 20 C22 4, 54 4, 56 20 Z" fill="#334155"/>
      <circle cx="44" cy="24" r="2.4" fill="#0f172a"/>
      <path d="M26 44 L48 44 L44 82 L22 82 Z" fill="#6366f1"/>
      <path d="M28 82 L10 112 M40 82 L56 106" stroke="#1e293b" stroke-width="10" stroke-linecap="round"/>
      <path d="M44 52 L66 64 M26 52 L8 66" stroke="#fed7aa" stroke-width="8" stroke-linecap="round"/>
      <rect x="4" y="116" width="68" height="24" rx="12" fill="#ffffff" stroke="#4f46e5" stroke-width="2"/>
      <text x="38" y="133" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#4338ca">Henry</text>
    </g>
    <!-- 跑在前面冲刺的 Max（右，领先明显 + 速度线） -->
    <g transform="translate(206,52)">
      <path d="M-26 44 H-4 M-32 58 H-8 M-24 72 H-4" stroke="#0284c7" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
      <circle cx="44" cy="24" r="19" fill="#fed7aa"/>
      <path d="M25 20 C27 2, 62 2, 63 20 Z" fill="#0f172a"/>
      <circle cx="51" cy="24" r="2.5" fill="#0f172a"/>
      <path d="M48 32 Q53 36 57 31" fill="none" stroke="#9a3412" stroke-width="2" stroke-linecap="round"/>
      <path d="M30 45 L56 45 L48 84 L22 84 Z" fill="#ef4444"/>
      <path d="M28 84 L4 110 M46 84 L74 106" stroke="#0f172a" stroke-width="10" stroke-linecap="round"/>
      <path d="M52 54 L78 44 M28 54 L8 68" stroke="#fed7aa" stroke-width="8" stroke-linecap="round"/>
      <rect x="12" y="118" width="64" height="24" rx="12" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>
      <text x="44" y="135" text-anchor="middle" font-family="Arial, sans-serif" font-size="13.5" font-weight="800" fill="#dc2626">Max</text>
    </g>
  `, "#eff6ff", "#dbeafe");

  // Q80: 未来室内有很多机器人正在服务与打扫
  I["tianqiao8-80"] = svgWrap(`
    <!-- 未来感室内落地窗 -->
    <rect x="28" y="20" width="304" height="106" rx="10" fill="#dbeafe" stroke="#60a5fa" stroke-width="2"/>
    <rect x="28" y="148" width="304" height="66" rx="8" fill="#e2e8f0"/>
    <!-- 机器人1（左：扫地） -->
    <g transform="translate(46,72)">
      <line x1="30" y1="0" x2="30" y2="12" stroke="#0284c7" stroke-width="3"/><circle cx="30" cy="0" r="4" fill="#38bdf8"/>
      <rect x="10" y="12" width="40" height="30" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="2.2"/>
      <rect x="17" y="20" width="26" height="12" rx="4" fill="#0f172a"/>
      <circle cx="24" cy="26" r="3" fill="#38bdf8"/><circle cx="36" cy="26" r="3" fill="#38bdf8"/>
      <rect x="12" y="46" width="36" height="44" rx="8" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>
      <line x1="22" y1="90" x2="22" y2="112" stroke="#475569" stroke-width="7" stroke-linecap="round"/>
      <line x1="38" y1="90" x2="38" y2="112" stroke="#475569" stroke-width="7" stroke-linecap="round"/>
      <!-- 扫把 -->
      <line x1="50" y1="62" x2="66" y2="112" stroke="#b45309" stroke-width="4"/>
      <polygon points="58,108 74,108 78,122 54,122" fill="#f59e0b"/>
    </g>
    <!-- 机器人2（中：端茶服务） -->
    <g transform="translate(150,62)">
      <line x1="32" y1="0" x2="32" y2="12" stroke="#4f46e5" stroke-width="3"/><circle cx="32" cy="0" r="4" fill="#818cf8"/>
      <rect x="10" y="12" width="44" height="32" rx="9" fill="#ffffff" stroke="#4f46e5" stroke-width="2.2"/>
      <rect x="18" y="21" width="28" height="12" rx="4" fill="#0f172a"/>
      <circle cx="26" cy="27" r="3" fill="#4ade80"/><circle cx="38" cy="27" r="3" fill="#4ade80"/>
      <rect x="12" y="48" width="40" height="48" rx="9" fill="#6366f1" stroke="#4338ca" stroke-width="2"/>
      <line x1="22" y1="96" x2="22" y2="120" stroke="#475569" stroke-width="7" stroke-linecap="round"/>
      <line x1="42" y1="96" x2="42" y2="120" stroke="#475569" stroke-width="7" stroke-linecap="round"/>
      <!-- 托盘茶杯 -->
      <rect x="44" y="68" width="38" height="5" rx="2.5" fill="#94a3b8"/>
      <rect x="56" y="56" width="14" height="12" rx="2" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>
    </g>
    <!-- 机器人3（右：扫地机器人 + 悬浮助手） -->
    <g transform="translate(256,82)">
      <rect x="14" y="8" width="38" height="28" rx="10" fill="#ffffff" stroke="#0d9488" stroke-width="2.2"/>
      <circle cx="26" cy="22" r="3.5" fill="#14b8a6"/><circle cx="40" cy="22" r="3.5" fill="#14b8a6"/>
      <ellipse cx="33" cy="54" rx="22" ry="18" fill="#14b8a6" stroke="#0f766e" stroke-width="2"/>
      <ellipse cx="33" cy="106" rx="28" ry="10" fill="#334155" stroke="#0f172a" stroke-width="2"/>
      <circle cx="33" cy="105" r="5" fill="#38bdf8"/>
    </g>
  `, "#eef2ff", "#e0e7ff");

  // ==================== 2. 章丘区八上期末（Q76-Q79） ====================

  // Q76: 一把汤匙里盛着一块黄油
  I["zhangqiu8-76"] = svgWrap(`
    <ellipse cx="180" cy="184" rx="116" ry="16" fill="#fde68a" opacity="0.7"/>
    <!-- 金属茶匙/汤匙 -->
    <g transform="translate(46,72)">
      <path d="M108 58 L256 44 C268 43, 272 56, 258 59 L108 72 Z" fill="#cbd5e1" stroke="#64748b" stroke-width="2.5"/>
      <ellipse cx="72" cy="68" rx="56" ry="28" fill="#e2e8f0" stroke="#64748b" stroke-width="2.5"/>
      <ellipse cx="72" cy="66" rx="44" ry="20" fill="#f8fafc"/>
      <!-- 汤匙中金黄色黄油块 -->
      <rect x="40" y="34" width="60" height="36" rx="7" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/>
      <polygon points="40,34 54,22 112,22 100,34" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
      <polygon points="100,34 112,22 112,56 100,70" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
    </g>
    <rect x="116" y="176" width="128" height="30" rx="15" fill="#ffffff" stroke="#ca8a04" stroke-width="2"/>
    <text x="180" y="196" text-anchor="middle" font-family="Arial, Microsoft YaHei, sans-serif" font-size="13.5" font-weight="700" fill="#a16207">1 spoon · Butter</text>
  `, "#fefce8", "#fef9c3");

  // Q77: 戴帽子手举相机拍照的摄影师
  I["zhangqiu8-77"] = svgWrap(`
    <!-- 摄影师人物 -->
    <g transform="translate(114,34)">
      <!-- 棒球帽 -->
      <path d="M36 32 C38 8, 86 8, 88 32 Z" fill="#0284c7" stroke="#0369a1" stroke-width="2"/>
      <path d="M32 32 L106 32 C108 38, 92 40, 84 38 L32 38 Z" fill="#0369a1"/>
      <!-- 头部 -->
      <circle cx="62" cy="52" r="24" fill="#fed7aa"/>
      <!-- 摄影马甲与身体 -->
      <rect x="30" y="78" width="64" height="96" rx="16" fill="#334155"/>
      <rect x="46" y="78" width="32" height="96" fill="#0ea5e9"/>
      <rect x="34" y="114" width="18" height="18" rx="3" fill="#475569"/>
      <rect x="72" y="114" width="18" height="18" rx="3" fill="#475569"/>
      <!-- 双手举单反相机 -->
      <rect x="44" y="42" width="66" height="44" rx="8" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
      <rect x="64" y="34" width="24" height="10" rx="3" fill="#334155"/>
      <circle cx="80" cy="64" r="16" fill="#38bdf8" stroke="#e2e8f0" stroke-width="3.5"/>
      <circle cx="80" cy="64" r="8" fill="#0f172a"/>
      <circle cx="77" cy="61" r="2.5" fill="#ffffff"/>
      <circle cx="42" cy="68" r="9" fill="#fed7aa"/><circle cx="108" cy="68" r="9" fill="#fed7aa"/>
    </g>
    <!-- 闪光灯效果 -->
    <g stroke="#f59e0b" stroke-width="3" stroke-linecap="round">
      <line x1="244" y1="68" x2="266" y2="54"/>
      <line x1="248" y1="86" x2="274" y2="86"/>
      <line x1="244" y1="104" x2="266" y2="118"/>
    </g>
  `, "#f0f9ff", "#e0f2fe");

  // Q78: 消防员正在用水枪灭火
  I["zhangqiu8-78"] = svgWrap(`
    <!-- 左侧消防员 -->
    <g transform="translate(38,44)">
      <!-- 消防头盔 -->
      <path d="M22 36 C24 10, 68 10, 70 36 Z" fill="#dc2626" stroke="#991b1b" stroke-width="2"/>
      <rect x="14" y="34" width="64" height="8" rx="4" fill="#facc15"/>
      <circle cx="46" cy="52" r="18" fill="#fed7aa"/>
      <circle cx="52" cy="50" r="2.4" fill="#0f172a"/>
      <!-- 消防服（带荧光反光条） -->
      <rect x="22" y="72" width="48" height="68" rx="10" fill="#dc2626" stroke="#991b1b" stroke-width="2"/>
      <rect x="22" y="96" width="48" height="9" fill="#fde047"/>
      <rect x="22" y="120" width="48" height="9" fill="#fde047"/>
      <rect x="26" y="140" width="16" height="32" rx="5" fill="#991b1b"/>
      <rect x="50" y="140" width="16" height="32" rx="5" fill="#991b1b"/>
      <!-- 手持高压水枪 -->
      <rect x="64" y="96" width="38" height="12" rx="4" fill="#475569"/>
      <circle cx="72" cy="102" r="7" fill="#1e293b"/>
    </g>
    <!-- 喷射的高压水流 -->
    <path d="M140 144 Q194 128 248 148" fill="none" stroke="#38bdf8" stroke-width="11" stroke-linecap="round"/>
    <path d="M142 144 Q194 128 248 148" fill="none" stroke="#e0f2fe" stroke-width="4" stroke-dasharray="10 6"/>
    <!-- 右侧火焰与水花 -->
    <g transform="translate(242,96)">
      <path d="M40 104 C12 96, 8 64, 24 44 C24 58, 36 52, 38 22 C56 38, 66 56, 62 72 C72 62, 78 78, 68 96 C60 104, 48 106, 40 104 Z" fill="#f97316"/>
      <path d="M42 100 C26 94, 26 74, 36 58 C48 68, 56 80, 48 96 Z" fill="#fde047"/>
    </g>
    <circle cx="246" cy="136" r="5" fill="#7dd3fc"/><circle cx="258" cy="126" r="4" fill="#38bdf8"/>
  `, "#fff1f2", "#ffe4e6");

  // Q79: 母子二人一起往墙上挂相框
  I["zhangqiu8-79"] = svgWrap(`
    <circle cx="180" cy="40" r="4" fill="#334155"/>
    <!-- 相框 -->
    <g transform="translate(142,50)">
      <rect x="0" y="0" width="76" height="54" rx="4" fill="#ffffff" stroke="#b45309" stroke-width="5"/>
      <rect x="5" y="5" width="66" height="44" fill="#fef3c7"/>
      <circle cx="28" cy="24" r="8" fill="#fb7185"/><circle cx="48" cy="24" r="8" fill="#38bdf8"/>
      <path d="M16 44 Q38 30 60 44 Z" fill="#4ade80"/>
    </g>
    <!-- 左侧妈妈扶着相框 -->
    <g transform="translate(64,74)">
      <circle cx="38" cy="24" r="20" fill="#fed7aa"/>
      <path d="M18 26 C18 2, 58 2, 58 26 L60 46 L50 42 L50 20 C40 14, 28 14, 18 26 Z" fill="#7c2d12"/>
      <circle cx="34" cy="25" r="2.4" fill="#0f172a"/><circle cx="46" cy="25" r="2.4" fill="#0f172a"/>
      <path d="M18 46 Q38 40 58 46 L62 132 L14 132 Z" fill="#a855f7"/>
      <path d="M54 58 L80 18" stroke="#fed7aa" stroke-width="9" stroke-linecap="round"/>
    </g>
    <!-- 右侧儿子一起托着相框 -->
    <g transform="translate(216,92)">
      <circle cx="38" cy="22" r="18" fill="#fed7aa"/>
      <path d="M20 18 C22 2, 54 2, 56 18 Z" fill="#1e293b"/>
      <circle cx="32" cy="23" r="2.4" fill="#0f172a"/><circle cx="44" cy="23" r="2.4" fill="#0f172a"/>
      <rect x="18" y="42" width="40" height="72" rx="10" fill="#0ea5e9"/>
      <path d="M22 52 L-2 6" stroke="#fed7aa" stroke-width="8.5" stroke-linecap="round"/>
    </g>
  `, "#faf5ff", "#f3e8ff");

  // ==================== 3. 八年级阅读理解真实信息图表 ====================

  // 天桥八上阅读A：1,000名青年生活技能调查柱状图
  I["chart-8-tq-skills"] = svgWrap(`
    <text x="270" y="28" text-anchor="middle" font-family="Arial, Microsoft YaHei, sans-serif" font-size="14.5" font-weight="800" fill="#0f172a">Survey: Everyday Life Skills (1,000 Young People)</text>
    <!-- 左侧小卡：Q1 必要性 -->
    <rect x="18" y="44" width="166" height="172" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
    <text x="101" y="66" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="700" fill="#334155">Q1: Is it necessary?</text>
    <circle cx="101" cy="126" r="40" fill="none" stroke="#e2e8f0" stroke-width="16"/>
    <circle cx="101" cy="126" r="40" fill="none" stroke="#0284c7" stroke-width="16" stroke-dasharray="233 251" transform="rotate(-90 101 126)"/>
    <text x="101" y="124" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="800" fill="#0284c7">92.9%</text>
    <text x="101" y="140" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#64748b">Yes</text>
    <text x="101" y="198" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#64748b">Yes 92.9%  |  No 7.1%</text>
    <!-- 右侧卡：Q2 最想学的技能条形图 -->
    <rect x="198" y="44" width="324" height="172" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
    <text x="214" y="66" font-family="Arial, sans-serif" font-size="11.5" font-weight="700" fill="#334155">Q2: Top Life Skills Wanted Most</text>
    <g font-family="Arial, sans-serif" font-size="11" fill="#334155">
      <text x="214" y="92">Cooking</text><rect x="316" y="81" width="150" height="14" rx="4" fill="#0284c7"/><text x="472" y="92" font-weight="700" fill="#0284c7">45.2%</text>
      <text x="214" y="118">Cleaning</text><rect x="316" y="107" width="135" height="14" rx="4" fill="#38bdf8"/><text x="457" y="118" font-weight="700" fill="#0369a1">40.8%</text>
      <text x="214" y="144">First aid</text><rect x="316" y="133" width="112" height="14" rx="4" fill="#0d9488"/><text x="434" y="144" font-weight="700" fill="#0f766e">33.9%</text>
      <text x="214" y="170">Shopping</text><rect x="316" y="159" width="105" height="14" rx="4" fill="#6366f1"/><text x="427" y="170" font-weight="700" fill="#4338ca">31.8%</text>
      <text x="214" y="196">Tidying</text><rect x="316" y="185" width="24" height="14" rx="4" fill="#f59e0b"/><text x="346" y="196" font-weight="700" fill="#b45309">7.1%</text>
    </g>
  `, "#f8fafc", "#f1f5f9", "0 0 540 232");

  // 章丘八上阅读A：BMI 体重管理指数彩色光谱图
  I["chart-8-zq-bmi"] = svgWrap(`
    <text x="270" y="30" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="800" fill="#0f172a">Body Mass Index (BMI) Health Guide</text>
    <rect x="130" y="42" width="280" height="30" rx="15" fill="#ffffff" stroke="#0284c7" stroke-width="1.8"/>
    <text x="270" y="61" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="700" fill="#0369a1">BMI = Weight (kg) ÷ Height (m)²</text>
    <!-- 五段色带 -->
    <g transform="translate(20,90)" font-family="Arial, sans-serif">
      <rect x="0" y="0" width="94" height="58" rx="8" fill="#38bdf8"/>
      <text x="47" y="24" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">Underweight</text>
      <text x="47" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="#e0f2fe">&lt; 18.5</text>

      <rect x="101" y="0" width="96" height="58" rx="8" fill="#10b981"/>
      <text x="149" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">Normal</text>
      <text x="149" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="#d1fae5">18.5 – 24.9</text>

      <rect x="204" y="0" width="96" height="58" rx="8" fill="#f59e0b"/>
      <text x="252" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">Overweight</text>
      <text x="252" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="#fef3c7">25.0 – 29.9</text>

      <rect x="307" y="0" width="94" height="58" rx="8" fill="#f97316"/>
      <text x="354" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">Obese</text>
      <text x="354" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="#ffedd5">30.0 – 34.9</text>

      <rect x="408" y="0" width="92" height="58" rx="8" fill="#ef4444"/>
      <text x="454" y="22" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">Extremely</text>
      <text x="454" y="34" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">Obese</text>
      <text x="454" y="50" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fee2e2">≥ 35</text>
    </g>
    <rect x="20" y="164" width="500" height="44" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="270" y="183" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#059669">Healthy Tips: Drink water · Eat more fruit &amp; vegetables · Exercise regularly · Enough sleep</text>
    <text x="270" y="200" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#64748b">Stay away from high-sugar / high-fat junk food</text>
  `, "#f0fdf4", "#ecfdf5", "0 0 540 224");

  // 济南东南片区八上阅读B：甜蜜的危险（1:1 精校原卷 PDF 第4页全部精确数值与身体危害图解）
  I["chart-8-tk-sugar"] = svgWrap(`
    <text x="174" y="27" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="800" fill="#be123c">Dangerously Sweet: Sugar</text>
    <rect x="344" y="9" width="178" height="26" rx="13" fill="#fef08a" stroke="#ca8a04" stroke-width="1.8"/>
    <text x="433" y="26" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.2" font-weight="800" fill="#854d0e">🥄 1 teaspoon = 4g sugar</text>
    <!-- 左上：每日建议上限 -->
    <rect x="16" y="42" width="224" height="62" rx="10" fill="#ffffff" stroke="#fecdd3" stroke-width="1.6"/>
    <text x="28" y="60" font-family="Arial, sans-serif" font-size="10.8" font-weight="800" fill="#9f1239">How much sugar can we have a day?</text>
    <g font-family="Arial, sans-serif" font-size="10.5" fill="#334155">
      <text x="28" y="80" font-weight="700">Man: 9 tsp</text>
      <text x="98" y="80" font-weight="700">Woman: 6 tsp</text>
      <text x="180" y="80" font-weight="800" fill="#0284c7">Child: 3</text>
      <text x="28" y="96" font-size="9.5" fill="#64748b">(teaspoons of sugar per day)</text>
    </g>
    <!-- 左中：实际每日摄入 -->
    <rect x="16" y="110" width="224" height="86" rx="10" fill="#ffffff" stroke="#fecdd3" stroke-width="1.6"/>
    <text x="28" y="128" font-family="Arial, sans-serif" font-size="10.8" font-weight="800" fill="#9f1239">How much sugar do we have a day?</text>
    <g font-family="Arial, sans-serif" font-size="10.5" fill="#334155">
      <text x="28" y="147">UK</text><rect x="70" y="138" width="108" height="11" rx="3" fill="#fb7185"/><text x="183" y="147" font-weight="700">17.1 tsp</text>
      <text x="28" y="167">China</text><rect x="70" y="158" width="112" height="11" rx="3" fill="#f43f5e"/><text x="186" y="167" font-weight="700">17.75</text>
      <text x="28" y="187">US</text><rect x="70" y="178" width="118" height="11" rx="3" fill="#be123c"/><text x="192" y="187" font-weight="700">18.75</text>
    </g>
    <!-- 右侧：食品饮品隐藏含糖量（原卷精确茶匙数） -->
    <rect x="250" y="42" width="274" height="154" rx="10" fill="#ffffff" stroke="#fecdd3" stroke-width="1.6"/>
    <text x="262" y="60" font-family="Arial, sans-serif" font-size="10.8" font-weight="800" fill="#9f1239">Sugar hidden in foods &amp; drinks (teaspoons)</text>
    <g font-family="Arial, sans-serif" font-size="10" fill="#334155">
      <text x="262" y="79">Ice cream (66g)</text><rect x="372" y="70" width="40" height="10" rx="3" fill="#38bdf8"/><text x="417" y="79" font-weight="700">4 tsp</text>
      <text x="262" y="97">Cheesecake (95g)</text><rect x="372" y="88" width="45" height="10" rx="3" fill="#22c55e"/><text x="422" y="97" font-weight="700">4.5 tsp</text>
      <text x="262" y="115">Rice milk (400ml)</text><rect x="372" y="106" width="60" height="10" rx="3" fill="#0d9488"/><text x="437" y="115" font-weight="800" fill="#0f766e">6 tsp</text>
      <text x="262" y="133">Orange juice (300ml)</text><rect x="372" y="124" width="65" height="10" rx="3" fill="#f59e0b"/><text x="442" y="133" font-weight="700">6.5 tsp</text>
      <text x="262" y="151">Cola (330ml)</text><rect x="372" y="142" width="90" height="10" rx="3" fill="#f97316"/><text x="467" y="151" font-weight="700">9 tsp</text>
      <text x="262" y="169">Sports drink (590ml)</text><rect x="372" y="160" width="95" height="10" rx="3" fill="#ef4444"/><text x="472" y="169" font-weight="700">9.5 tsp</text>
      <text x="262" y="187">Grape juice (400ml)</text><rect x="372" y="178" width="118" height="10" rx="3" fill="#9f1239"/><text x="494" y="187" font-weight="800" fill="#9f1239">12</text>
    </g>
    <!-- 底部：What does sugar do to our body? -->
    <rect x="16" y="204" width="508" height="58" rx="10" fill="#ffffff" stroke="#fda4af" stroke-width="1.6"/>
    <text x="270" y="221" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="800" fill="#be123c">⚠️ What does too much sugar do to our body?</text>
    <text x="270" y="238" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.2" fill="#334155">🦷 Holes in our teeth · 🧠 Remembering less well · ❤️ Heart &amp; stomach problems · ⚖️ Getting fat</text>
    <text x="270" y="253" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.2" fill="#475569">😴 Sleeping less well · 😟 Feeling worried or unhappy easily · 🩺 Liver problems · Looking older</text>
  `, "#fff1f2", "#ffe4e6", "0 0 540 274");

  // 章丘八上七选五：新兴职业“陪诊师 (patient companion)” 温暖插图
  I["ill-8-zq-companion"] = svgWrap(`
    <rect x="18" y="16" width="504" height="164" rx="14" fill="#ffffff" stroke="#c4b5fd" stroke-width="2"/>
    <!-- 医院背景窗户 -->
    <rect x="52" y="34" width="66" height="62" rx="6" fill="#eff6ff" stroke="#bfdbfe" stroke-width="2"/>
    <rect x="236" y="34" width="66" height="62" rx="6" fill="#eff6ff" stroke="#bfdbfe" stroke-width="2"/>
    <rect x="420" y="34" width="66" height="62" rx="6" fill="#eff6ff" stroke="#bfdbfe" stroke-width="2"/>
    <ellipse cx="270" cy="148" rx="220" ry="20" fill="#eef2ff"/>
    <!-- 标题 -->
    <text x="270" y="48" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="22" font-weight="800" fill="#5b21b6">陪诊师</text>
    <text x="270" y="70" text-anchor="middle" font-family="Arial, sans-serif" font-size="13.5" font-weight="700" fill="#1e293b">patient companion</text>
    <!-- 左侧：陪诊师推轮椅老人 -->
    <g transform="translate(88,80)">
      <circle cx="24" cy="18" r="11" fill="#fed7aa"/><rect x="14" y="30" width="20" height="36" rx="6" fill="#4f46e5"/>
      <circle cx="58" cy="30" r="10" fill="#fed7aa"/><rect x="48" y="41" width="20" height="24" rx="6" fill="#f59e0b"/>
      <circle cx="56" cy="70" r="14" fill="none" stroke="#334155" stroke-width="3.5"/>
    </g>
    <!-- 中间：陪诊师搀扶拄拐老人 -->
    <g transform="translate(226,76)">
      <circle cx="24" cy="18" r="11" fill="#fed7aa"/><rect x="14" y="30" width="20" height="42" rx="6" fill="#0ea5e9"/>
      <circle cx="62" cy="22" r="11" fill="#fed7aa"/><path d="M51 18 C53 8, 71 8, 73 18 Z" fill="#e2e8f0"/>
      <rect x="52" y="34" width="20" height="38" rx="6" fill="#d97706"/>
      <line x1="76" y1="44" x2="82" y2="86" stroke="#78350f" stroke-width="3" stroke-linecap="round"/>
      <line x1="34" y1="42" x2="52" y2="42" stroke="#fed7aa" stroke-width="5" stroke-linecap="round"/>
    </g>
    <!-- 右侧：陪诊师协助挂号指引 -->
    <g transform="translate(366,80)">
      <circle cx="26" cy="22" r="10" fill="#fed7aa"/><rect x="16" y="34" width="20" height="38" rx="6" fill="#0d9488"/>
      <circle cx="64" cy="18" r="11" fill="#fed7aa"/><rect x="54" y="30" width="20" height="42" rx="6" fill="#6366f1"/>
      <rect x="38" y="38" width="14" height="18" rx="2" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5"/>
    </g>
  `, "#f5f3ff", "#ede9fe", "0 0 540 196");

  // 映射表：将八年级各试卷大题图表与看图小题精准关联到对应插画
  const M = (window.JINAN_PAPER_VISUAL_MAP = window.JINAN_PAPER_VISUAL_MAP || { sections: {}, questions: {}, options: {} });
  M.options = M.options || {};
  Object.assign(M.sections, {
    "jn-8-en-tianqiao-2026::sec-reading-a": "chart-8-tq-skills",
    "jn-8-en-zhangqiu-2026::sec-reading-a": "chart-8-zq-bmi",
    "jn-8-en-zhangqiu-2026::sec-gap75": "ill-8-zq-companion",
    "jn-8-en-tongkao-2026::sec-reading-b": "chart-8-tk-sugar"
  });
  Object.assign(M.questions, {
    "jn-8-en-tianqiao-2026::sec-situation::76": "tianqiao8-76",
    "jn-8-en-tianqiao-2026::sec-situation::77": "tianqiao8-77",
    "jn-8-en-tianqiao-2026::sec-situation::78": "tianqiao8-78",
    "jn-8-en-tianqiao-2026::sec-situation::79": "tianqiao8-79",
    "jn-8-en-tianqiao-2026::sec-situation::80": "tianqiao8-80",
    "jn-8-en-zhangqiu-2026::sec-situation::76": "zhangqiu8-76",
    "jn-8-en-zhangqiu-2026::sec-situation::77": "zhangqiu8-77",
    "jn-8-en-zhangqiu-2026::sec-situation::78": "zhangqiu8-78",
    "jn-8-en-zhangqiu-2026::sec-situation::79": "zhangqiu8-79"
  });
})();