/**
 * 泉城学库 PRO · 第二批济南真题 1:1 全彩护眼高清矢量插图库（英语篇）
 * 涵盖：26.4历下区一模、26.4市中区一模、25.11高新/历城七上期中、26.10育英九上模1/七上U3、章丘九上月考、泉景八上期中模拟
 * 视觉规范：柔和日光低饱和护眼配色、100%忠实原卷物象/文字/布局、零未转义XML特殊字符、适配2x Canvas PNG导出
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function wrap(w, h, inner) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="试题1:1全彩矢量配图">${inner}</svg>`;
  }

  // ==================== 1. 26.4 历下区九年级一模英语（Q76–80 情景图 + 春游思维导图） ====================

  // Q76: 图书馆两层建筑（上排5窗、一楼左玻璃书架、右双开玻璃门上方悬挂“图书馆”牌匾）
  I["g9-lx-ym1-q76"] = wrap(340, 230, `
    <defs>
      <linearGradient id="lx1Sky76" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#e0f2fe"/><stop offset="100%" stop-color="#f8fafc"/>
      </linearGradient>
    </defs>
    <rect width="340" height="230" rx="14" fill="url(#lx1Sky76)"/>
    <rect x="0" y="188" width="340" height="42" fill="#e2e8f0"/>
    <line x1="0" y1="188" x2="340" y2="188" stroke="#94a3b8" stroke-width="1.5"/>
    <!-- 主楼正面（朝向左前）与右侧透视墙 -->
    <polygon points="44,54 242,46 242,188 44,188" fill="#fef3c7" stroke="#92400e" stroke-width="1.8"/>
    <polygon points="242,46 296,62 296,188 242,188" fill="#fde68a" stroke="#92400e" stroke-width="1.8"/>
    <!-- 平屋顶女儿墙檐口 -->
    <polygon points="36,54 246,44 302,60 296,67 242,52 44,60" fill="#64748b" stroke="#334155" stroke-width="1.5"/>
    <!-- 二楼 5 扇均匀分布的玻璃窗 -->
    <g fill="#bae6fd" stroke="#0369a1" stroke-width="1.5">
      <rect x="58" y="68" width="26" height="32" rx="2"/><rect x="94" y="67" width="26" height="32" rx="2"/>
      <rect x="130" y="66" width="26" height="32" rx="2"/><rect x="166" y="65" width="26" height="32" rx="2"/>
      <rect x="202" y="64" width="26" height="32" rx="2"/>
    </g>
    <g stroke="#0284c7" stroke-width="1">
      <line x1="71" y1="68" x2="71" y2="100"/><line x1="58" y1="84" x2="84" y2="84"/>
      <line x1="107" y1="67" x2="107" y2="99"/><line x1="94" y1="83" x2="120" y2="83"/>
      <line x1="143" y1="66" x2="143" y2="98"/><line x1="130" y1="82" x2="156" y2="82"/>
      <line x1="179" y1="65" x2="179" y2="97"/><line x1="166" y1="81" x2="192" y2="81"/>
      <line x1="215" y1="64" x2="215" y2="96"/><line x1="202" y1="80" x2="228" y2="80"/>
    </g>
    <!-- 一二楼分隔檐口 -->
    <polygon points="40,108 244,104 298,116 296,121 242,110 42,114" fill="#94a3b8" stroke="#475569" stroke-width="1.2"/>
    <!-- 一楼左侧宽大玻璃橱窗（内含彩色书架） -->
    <rect x="56" y="122" width="114" height="62" rx="2" fill="#f0f9ff" stroke="#0369a1" stroke-width="1.8"/>
    <line x1="60" y1="142" x2="166" y2="142" stroke="#b45309" stroke-width="2.2"/>
    <line x1="60" y1="163" x2="166" y2="163" stroke="#b45309" stroke-width="2.2"/>
    <g>
      <rect x="64" y="127" width="8" height="14" fill="#ef4444"/><rect x="74" y="129" width="7" height="12" fill="#3b82f6"/>
      <rect x="83" y="126" width="9" height="15" fill="#10b981"/><rect x="94" y="128" width="8" height="13" fill="#f59e0b"/>
      <rect x="106" y="127" width="8" height="14" fill="#8b5cf6"/><rect x="116" y="129" width="7" height="12" fill="#06b6d4"/>
      <rect x="128" y="126" width="9" height="15" fill="#f97316"/><rect x="140" y="128" width="8" height="13" fill="#ec4899"/>
      <rect x="151" y="127" width="9" height="14" fill="#14b8a6"/>
      <rect x="65" y="148" width="9" height="14" fill="#0ea5e9"/><rect x="76" y="150" width="8" height="12" fill="#84cc16"/>
      <rect x="87" y="147" width="8" height="15" fill="#f43f5e"/><rect x="98" y="149" width="9" height="13" fill="#eab308"/>
      <rect x="112" y="148" width="8" height="14" fill="#6366f1"/><rect x="123" y="149" width="9" height="13" fill="#22c55e"/>
      <rect x="136" y="147" width="8" height="15" fill="#fb7185"/><rect x="147" y="150" width="11" height="12" fill="#38bdf8"/>
      <rect x="68" y="169" width="10" height="13" fill="#a855f7"/><rect x="82" y="170" width="9" height="12" fill="#ef4444"/>
      <rect x="95" y="168" width="8" height="14" fill="#0284c7"/><rect x="108" y="170" width="9" height="12" fill="#10b981"/>
      <rect x="122" y="169" width="10" height="13" fill="#f59e0b"/><rect x="138" y="168" width="9" height="14" fill="#ec4899"/>
    </g>
    <line x1="113" y1="122" x2="113" y2="184" stroke="#0369a1" stroke-width="1.5"/>
    <!-- 一楼右侧“图书馆”牌匾与双开玻璃门 -->
    <rect x="178" y="114" width="56" height="19" rx="3" fill="#0f766e" stroke="#134e4a" stroke-width="1.3"/>
    <text x="206" y="128" text-anchor="middle" font-family="Microsoft YaHei, SimHei, sans-serif" font-size="12" font-weight="800" fill="#ffffff">图书馆</text>
    <rect x="182" y="136" width="48" height="52" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.8"/>
    <line x1="206" y1="136" x2="206" y2="188" stroke="#0369a1" stroke-width="1.8"/>
    <line x1="201" y1="160" x2="201" y2="169" stroke="#334155" stroke-width="2" stroke-linecap="round"/>
    <line x1="211" y1="160" x2="211" y2="169" stroke="#334155" stroke-width="2" stroke-linecap="round"/>
    <!-- 门前小台阶与绿化灌木 -->
    <polygon points="176,188 236,188 240,196 172,196" fill="#cbd5e1" stroke="#64748b" stroke-width="1.2"/>
    <circle cx="24" cy="180" r="14" fill="#86efac" stroke="#15803d" stroke-width="1.4"/>
    <circle cx="316" cy="182" r="13" fill="#86efac" stroke="#15803d" stroke-width="1.4"/>
  `);

  // Q77: 地铁站台（左侧斜向自动扶梯 + 中右侧拱形隧道驶出的流线型地铁列车 + 站台黄色警示线）
  I["g9-lx-ym1-q77"] = wrap(340, 230, `
    <rect width="340" height="230" rx="14" fill="#f1f5f9"/>
    <!-- 拱形顶棚透视线 -->
    <path d="M 10,20 Q 170,-12 330,28 L 330,72 Q 180,46 10,70 Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
    <line x1="120" y1="6" x2="215" y2="70" stroke="#cbd5e1" stroke-width="1.2"/>
    <line x1="225" y1="10" x2="265" y2="70" stroke="#cbd5e1" stroke-width="1.2"/>
    <!-- 右侧深色地铁隧道口 -->
    <path d="M 162,155 L 162,92 A 64,54 0 0 1 290,92 L 290,155 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1.8"/>
    <path d="M 176,150 L 176,96 A 50,42 0 0 1 276,96 L 276,150 Z" fill="#0f172a"/>
    <!-- 站台地面与安全黄线 -->
    <polygon points="0,152 175,152 128,230 0,230" fill="#cbd5e1"/>
    <polygon points="154,152 164,152 114,230 100,230" fill="#facc15"/>
    <!-- 铁轨透视 -->
    <polygon points="175,152 340,152 340,230 128,230" fill="#475569"/>
    <line x1="196" y1="158" x2="152" y2="230" stroke="#94a3b8" stroke-width="2.5"/>
    <line x1="262" y1="158" x2="296" y2="230" stroke="#94a3b8" stroke-width="2.5"/>
    <!-- 左侧上升自动扶梯 -->
    <polygon points="12,188 12,150 96,52 118,52 118,96 42,188" fill="#94a3b8" stroke="#334155" stroke-width="1.6"/>
    <polygon points="16,154 96,58 112,58 34,154" fill="#cbd5e1"/>
    <g stroke="#475569" stroke-width="1.4">
      <line x1="28" y1="142" x2="44" y2="142"/><line x1="38" y1="130" x2="54" y2="130"/>
      <line x1="48" y1="118" x2="64" y2="118"/><line x1="58" y1="106" x2="74" y2="106"/>
      <line x1="68" y1="94" x2="84" y2="94"/><line x1="78" y1="82" x2="94" y2="82"/>
      <line x1="88" y1="70" x2="104" y2="70"/>
    </g>
    <path d="M 10,144 L 94,46 L 122,46" fill="none" stroke="#1e293b" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M 44,186 L 118,92" fill="none" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
    <!-- 驶出的现代地铁列车（车身向右下角延伸） -->
    <polygon points="184,96 226,90 226,162 184,148" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
    <rect x="206" y="84" width="102" height="114" rx="16" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
    <!-- 列车前风挡、顶灯屏与蓝色色带 -->
    <rect x="228" y="92" width="58" height="10" rx="3" fill="#0f172a"/>
    <text x="257" y="100" text-anchor="middle" font-family="Arial, sans-serif" font-size="7.5" font-weight="700" fill="#38bdf8">METRO LINE 1</text>
    <rect x="216" y="107" width="82" height="36" rx="8" fill="#38bdf8" stroke="#0369a1" stroke-width="1.8"/>
    <path d="M 224,113 L 246,113 L 230,136 L 220,136 Z" fill="#bae6fd" opacity="0.55"/>
    <rect x="207" y="149" width="100" height="10" fill="#0284c7"/>
    <!-- 双车头大灯与底部排障器 -->
    <circle cx="225" cy="172" r="7" fill="#fef08a" stroke="#ca8a04" stroke-width="1.6"/>
    <circle cx="289" cy="172" r="7" fill="#fef08a" stroke="#ca8a04" stroke-width="1.6"/>
    <rect x="242" y="168" width="30" height="8" rx="3" fill="#64748b"/>
    <path d="M 218,198 L 296,198 L 290,208 L 224,208 Z" fill="#334155"/>
    <!-- 左侧车身透视窗 -->
    <polygon points="189,106 203,103 203,128 189,126" fill="#7dd3fc" stroke="#0369a1" stroke-width="1.2"/>
    <polygon points="185,134 205,138 205,145 185,140" fill="#0284c7"/>
  `);

  // Q78: 男孩弯腰手握铁锹在土堆旁种小树苗
  I["g9-lx-ym1-q78"] = wrap(340, 230, `
    <defs>
      <linearGradient id="lx1Sky78" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#e0f2fe"/><stop offset="100%" stop-color="#f0fdf4"/>
      </linearGradient>
    </defs>
    <rect width="340" height="230" rx="14" fill="url(#lx1Sky78)"/>
    <path d="M 0,168 Q 170,152 340,168 L 340,230 L 0,230 Z" fill="#bbf7d0"/>
    <path d="M 0,168 Q 170,152 340,168" fill="none" stroke="#4ade80" stroke-width="2"/>
    <!-- 小土堆与小树苗（中偏左） -->
    <path d="M 80,192 Q 116,154 152,192 Z" fill="#92400e" stroke="#78350f" stroke-width="1.6"/>
    <circle cx="96" cy="186" r="2.2" fill="#78350f"/><circle cx="136" cy="184" r="2" fill="#78350f"/>
    <!-- 树苗细枝干与约10片嫩绿叶片 -->
    <path d="M 116,174 L 116,96 M 116,124 L 94,104 M 116,118 L 138,100 M 116,106 L 106,86" fill="none" stroke="#78350f" stroke-width="3.5" stroke-linecap="round"/>
    <g fill="#22c55e" stroke="#15803d" stroke-width="1.3">
      <ellipse cx="90" cy="98" rx="10" ry="6" transform="rotate(-25 90 98)"/>
      <ellipse cx="102" cy="84" rx="10" ry="6" transform="rotate(-40 102 84)"/>
      <ellipse cx="116" cy="76" rx="10" ry="6" transform="rotate(-8 116 76)"/>
      <ellipse cx="130" cy="84" rx="10" ry="6" transform="rotate(28 130 84)"/>
      <ellipse cx="144" cy="96" rx="10" ry="6" transform="rotate(20 144 96)"/>
      <ellipse cx="96" cy="116" rx="9" ry="5.5" transform="rotate(-18 96 116)"/>
      <ellipse cx="134" cy="114" rx="9" ry="5.5" transform="rotate(15 134 114)"/>
      <ellipse cx="116" cy="94" rx="9" ry="5.5"/>
      <ellipse cx="106" cy="102" rx="8" ry="5" transform="rotate(-12 106 102)"/>
    </g>
    <!-- 右侧前倾的男孩与长柄铁锹 -->
    <!-- 腿与运动鞋 -->
    <path d="M 206,154 L 194,196 M 224,154 L 240,196" stroke="#fed7aa" stroke-width="10" stroke-linecap="round"/>
    <path d="M 196,144 L 234,144 L 236,166 L 216,166 L 213,154 L 208,166 L 192,166 Z" fill="#1e3a8a" stroke="#172554" stroke-width="1.5"/>
    <ellipse cx="190" cy="200" rx="12" ry="6" fill="#ef4444" stroke="#991b1b" stroke-width="1.4"/>
    <ellipse cx="244" cy="200" rx="12" ry="6" fill="#ef4444" stroke="#991b1b" stroke-width="1.4"/>
    <!-- 上衣（蓝白Polo衫，微微前倾朝左） -->
    <path d="M 190,104 Q 214,96 234,108 L 234,146 L 194,146 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="1.7"/>
    <path d="M 198,104 L 208,113 L 218,104" fill="#ffffff" stroke="#0369a1" stroke-width="1.2"/>
    <!-- 头部（短黑发、专注微笑朝向树苗） -->
    <circle cx="204" cy="78" r="20" fill="#fde68a" stroke="#92400e" stroke-width="1.6"/>
    <path d="M 186,74 Q 190,54 212,56 Q 226,60 223,78 Q 212,68 198,69 Z" fill="#1e293b"/>
    <circle cx="195" cy="78" r="2.2" fill="#0f172a"/>
    <path d="M 192,86 Q 197,90 202,86" fill="none" stroke="#92400e" stroke-width="1.6" stroke-linecap="round"/>
    <!-- 铁锹木柄与钢铲头（斜插入土堆） -->
    <line x1="216" y1="114" x2="146" y2="178" stroke="#b45309" stroke-width="5" stroke-linecap="round"/>
    <path d="M 148,170 L 132,186 Q 144,196 158,184 Z" fill="#94a3b8" stroke="#475569" stroke-width="1.5"/>
    <!-- 双手握住铁锹柄 -->
    <path d="M 206,112 L 188,132 M 224,114 L 206,126" stroke="#fde68a" stroke-width="7.5" stroke-linecap="round"/>
    <circle cx="186" cy="134" r="5" fill="#fde68a" stroke="#92400e" stroke-width="1.3"/>
    <circle cx="206" cy="126" r="5" fill="#fde68a" stroke="#92400e" stroke-width="1.3"/>
    <!-- 草丛点缀 -->
    <path d="M 52,196 L 56,184 L 61,196 M 278,194 L 283,182 L 288,194" fill="none" stroke="#16a34a" stroke-width="2" stroke-linecap="round"/>
  `);

  // Q79: 女孩 Lisa（右上角标注 Lisa）站在画架右侧，手持画笔在画布上画一匹马
  I["g9-lx-ym1-q79"] = wrap(340, 230, `
    <rect width="340" height="230" rx="14" fill="#fffbeb"/>
    <rect x="0" y="190" width="340" height="40" fill="#fef3c7"/>
    <!-- 右上角醒目标注 Lisa -->
    <text x="278" y="38" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="800" fill="#1e293b">Lisa</text>
    <!-- 左侧木质 A 字画架与白色画布 -->
    <line x1="94" y1="26" x2="52" y2="214" stroke="#92400e" stroke-width="6" stroke-linecap="round"/>
    <line x1="94" y1="26" x2="146" y2="214" stroke="#92400e" stroke-width="6" stroke-linecap="round"/>
    <line x1="96" y1="30" x2="96" y2="206" stroke="#b45309" stroke-width="4"/>
    <!-- 白色画布（略斜） -->
    <rect x="42" y="42" width="128" height="108" rx="4" fill="#ffffff" stroke="#78350f" stroke-width="2.2"/>
    <rect x="34" y="148" width="144" height="9" rx="3" fill="#b45309" stroke="#78350f" stroke-width="1.4"/>
    <!-- 画布上的写实站立小马（朝左侧面） -->
    <line x1="52" y1="138" x2="160" y2="138" stroke="#86efac" stroke-width="2.5"/>
    <g fill="#b45309" stroke="#78350f" stroke-width="1.6" stroke-linejoin="round">
      <!-- 马身、颈、头、耳 -->
      <path d="M 78,94 Q 82,72 72,66 L 62,74 Q 58,82 65,86 L 76,82 Q 78,94 84,98 L 128,98 Q 138,98 138,110 L 136,118 L 82,118 Q 74,114 78,94 Z"/>
      <polygon points="71,67 74,58 78,66"/>
      <!-- 四条马腿 -->
      <line x1="86" y1="116" x2="84" y2="137" stroke-width="3.6" stroke-linecap="round"/>
      <line x1="96" y1="116" x2="98" y2="137" stroke-width="3.6" stroke-linecap="round"/>
      <line x1="122" y1="116" x2="120" y2="137" stroke-width="3.6" stroke-linecap="round"/>
      <line x1="132" y1="116" x2="135" y2="137" stroke-width="3.6" stroke-linecap="round"/>
    </g>
    <!-- 马鬃与长马尾 -->
    <path d="M 77,67 Q 85,78 86,93" fill="none" stroke="#451a03" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M 138,102 Q 152,108 148,128" fill="none" stroke="#451a03" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="68" cy="75" r="1.4" fill="#ffffff"/>
    <!-- 右侧女孩 Lisa（齐刘海及肩深色头发、朝左微笑、手持画笔点在马臀附近） -->
    <path d="M 218,142 Q 254,132 288,146 L 296,218 L 210,218 Z" fill="#f472b6" stroke="#be185d" stroke-width="1.8"/>
    <path d="M 234,142 L 248,154 L 262,142" fill="#ffffff" stroke="#be185d" stroke-width="1.3"/>
    <!-- 头发后层 -->
    <path d="M 224,78 Q 222,126 234,142 L 284,142 Q 294,120 286,78 Q 278,48 252,50 Q 228,52 224,78 Z" fill="#1e293b"/>
    <!-- 脸部（朝左） -->
    <circle cx="246" cy="96" r="26" fill="#fde68a" stroke="#92400e" stroke-width="1.6"/>
    <!-- 齐刘海与侧发 -->
    <path d="M 220,86 Q 230,66 256,66 Q 274,70 274,94 L 266,94 L 262,82 L 222,86 Z" fill="#1e293b"/>
    <circle cx="235" cy="96" r="2.4" fill="#0f172a"/>
    <path d="M 229,107 Q 236,112 243,107" fill="none" stroke="#92400e" stroke-width="1.8" stroke-linecap="round"/>
    <circle cx="240" cy="103" r="3.5" fill="#fda4af" opacity="0.6"/>
    <!-- 伸向左方画布的手臂与画笔 -->
    <path d="M 226,154 Q 194,144 176,128" fill="none" stroke="#fde68a" stroke-width="11" stroke-linecap="round"/>
    <circle cx="174" cy="126" r="6.5" fill="#fde68a" stroke="#92400e" stroke-width="1.4"/>
    <line x1="184" y1="130" x2="146" y2="112" stroke="#92400e" stroke-width="3" stroke-linecap="round"/>
    <polygon points="146,112 138,108 144,116" fill="#78350f"/>
  `);

  // Q80: 蜿蜒于崇山峻岭间的万里长城（S形城墙、两座烽火台/敌楼、山坡树丛与祥云）
  I["g9-lx-ym1-q80"] = wrap(340, 230, `
    <defs>
      <linearGradient id="lx1Sky80" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#bae6fd"/><stop offset="100%" stop-color="#f0f9ff"/>
      </linearGradient>
    </defs>
    <rect width="340" height="230" rx="14" fill="url(#lx1Sky80)"/>
    <!-- 祥云 -->
    <g fill="#ffffff" opacity="0.9">
      <ellipse cx="64" cy="36" rx="26" ry="9"/><ellipse cx="78" cy="31" rx="18" ry="8"/>
      <ellipse cx="272" cy="42" rx="28" ry="9"/><ellipse cx="256" cy="36" rx="16" ry="7"/>
    </g>
    <!-- 远山、中景山脊、近景翠岭 -->
    <path d="M 0,130 Q 75,72 155,104 Q 235,58 340,108 L 340,230 L 0,230 Z" fill="#86efac" stroke="#16a34a" stroke-width="1.2"/>
    <path d="M 0,164 Q 90,108 188,136 Q 268,104 340,148 L 340,230 L 0,230 Z" fill="#4ade80"/>
    <path d="M 0,196 Q 112,150 220,186 Q 285,164 340,186 L 340,230 L 0,230 Z" fill="#22c55e"/>
    <!-- 远景敌楼（右上偏中）与蜿蜒后段城墙 -->
    <path d="M 102,126 Q 178,112 244,92 L 246,101 Q 182,124 106,138 Z" fill="#e7e5e4" stroke="#57534e" stroke-width="1.4"/>
    <rect x="234" y="76" width="26" height="22" rx="2" fill="#d6d3d1" stroke="#44403c" stroke-width="1.5"/>
    <rect x="231" y="72" width="32" height="5" fill="#a8a29e" stroke="#44403c" stroke-width="1.2"/>
    <rect x="241" y="84" width="5" height="7" rx="2" fill="#44403c"/>
    <rect x="250" y="84" width="5" height="7" rx="2" fill="#44403c"/>
    <!-- 中左主烽火台（显眼方形敌楼） -->
    <rect x="76" y="102" width="44" height="38" rx="2" fill="#e7e5e4" stroke="#44403c" stroke-width="1.8"/>
    <rect x="72" y="96" width="52" height="7" fill="#d6d3d1" stroke="#44403c" stroke-width="1.4"/>
    <path d="M 86,128 L 86,116 A 5,5 0 0 1 96,116 L 96,128 Z M 102,128 L 102,116 A 5,5 0 0 1 112,116 L 112,128 Z" fill="#44403c"/>
    <!-- S形前段主城墙（从主敌楼蜿蜒至右下前景，含垛口与石阶） -->
    <path d="M 106,134 Q 198,154 248,230 L 182,230 Q 148,176 88,140 Z" fill="#f5f5f4" stroke="#44403c" stroke-width="1.8"/>
    <path d="M 88,140 Q 148,176 182,230 L 164,230 Q 134,186 78,148 Z" fill="#d6d3d1" stroke="#57534e" stroke-width="1.5"/>
    <!-- 城墙垛口与阶梯线 -->
    <g stroke="#78716c" stroke-width="1.3">
      <line x1="112" y1="146" x2="126" y2="141"/><line x1="126" y1="158" x2="144" y2="152"/>
      <line x1="142" y1="172" x2="164" y2="165"/><line x1="158" y1="188" x2="186" y2="180"/>
      <line x1="174" y1="205" x2="208" y2="196"/><line x1="190" y1="222" x2="228" y2="213"/>
    </g>
    <!-- 苍翠树丛点缀 -->
    <g fill="#15803d" opacity="0.88">
      <circle cx="38" cy="184" r="12"/><circle cx="54" cy="192" r="10"/><circle cx="28" cy="198" r="11"/>
      <circle cx="284" cy="166" r="11"/><circle cx="302" cy="176" r="13"/><circle cx="316" cy="192" r="11"/>
      <circle cx="114" cy="206" r="10"/><circle cx="96" cy="214" r="12"/>
    </g>
  `);

  // 作文思维导图：Spring Outing Activities（5大分支：野餐/徒步/放风筝/赏花/其他）
  I["g9-lx-ym1-mindmap"] = wrap(520, 220, `
    <rect width="520" height="220" rx="14" fill="#fffdf9" stroke="#dbe4ee" stroke-width="1.5"/>
    <!-- 5条放射状连线 -->
    <g stroke="#64748b" stroke-width="2" stroke-linecap="round">
      <line x1="260" y1="88" x2="260" y2="52"/>
      <line x1="170" y1="112" x2="118" y2="112"/>
      <line x1="350" y1="112" x2="402" y2="112"/>
      <line x1="214" y1="136" x2="162" y2="172"/>
      <line x1="306" y1="136" x2="358" y2="172"/>
    </g>
    <!-- 中心节点 -->
    <rect x="170" y="88" width="180" height="48" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2.2"/>
    <text x="260" y="117" text-anchor="middle" font-family="Georgia, Arial, sans-serif" font-size="14.5" font-weight="800" fill="#065f46">Spring Outing Activities</text>
    <!-- 1. 上方：have a picnic / 野餐 -->
    <rect x="192" y="12" width="136" height="40" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
    <text x="260" y="29" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="700" fill="#92400e">have a picnic</text>
    <text x="260" y="45" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#78350f">野餐</text>
    <!-- 2. 左侧：go hiking / 徒步 -->
    <rect x="14" y="90" width="104" height="44" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
    <text x="66" y="108" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="700" fill="#0369a1">go hiking</text>
    <text x="66" y="125" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#0c4a6e">徒步</text>
    <!-- 3. 右侧：fly kites / 放风筝 -->
    <rect x="402" y="90" width="104" height="44" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.4"/>
    <text x="454" y="108" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="700" fill="#5b21b6">fly kites</text>
    <text x="454" y="125" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#4c1d95">放风筝</text>
    <!-- 4. 左下：admire flowers / 赏花 -->
    <rect x="78" y="166" width="136" height="42" rx="10" fill="#fce7f3" stroke="#db2777" stroke-width="1.4"/>
    <text x="146" y="184" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="700" fill="#9d174d">admire flowers</text>
    <text x="146" y="200" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#831843">赏花</text>
    <!-- 5. 右下：…… / 其他 -->
    <rect x="316" y="166" width="116" height="42" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 3"/>
    <text x="374" y="184" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="#475569">……</text>
    <text x="374" y="200" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#334155">其他</text>
  `);

  // ==================== 2. 26.4 市中区九年级一模英语（齐鲁1号列车网页 + Q26 4表情 + Q76–80） ====================

  // 阅读A：Friendly Shandong · Qilu No. 1 网页UI与蓝紫色齐鲁1号旅游专列
  I["g9-sz-ym1-train"] = wrap(520, 210, `
    <rect width="520" height="210" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.6"/>
    <!-- 顶部浏览器导航条 -->
    <rect x="0" y="0" width="520" height="44" rx="14" fill="#f8fafc"/>
    <rect x="0" y="30" width="520" height="14" fill="#f8fafc"/>
    <line x1="0" y1="44" x2="520" y2="44" stroke="#e2e8f0" stroke-width="1.2"/>
    <g stroke="#334155" stroke-width="1.8" fill="none" stroke-linecap="round">
      <line x1="16" y1="12" x2="28" y2="12"/><line x1="16" y1="16" x2="28" y2="16"/><line x1="16" y1="20" x2="28" y2="20"/>
      <path d="M 38,16 L 44,11 L 50,16 L 50,22 L 38,22 Z"/>
      <circle cx="63" cy="16" r="4.5"/><line x1="66.5" y1="19.5" x2="70" y2="23"/>
    </g>
    <text x="16" y="37" font-family="Arial, sans-serif" font-size="9" font-weight="800" fill="#0284c7">TRAVEL</text>
    <text x="64" y="37" font-family="Arial, sans-serif" font-size="8.5" font-weight="600" fill="#64748b">NEWS   CHINA TOURS   CHINA TRAVEL GUIDE   FOOD   AROUND THE WORLD   HOTELS</text>
    <!-- 虚线文章外框 + 面包屑 -->
    <rect x="14" y="54" width="492" height="144" rx="10" fill="#fafaff" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="5 3"/>
    <text x="26" y="72" font-family="Arial, sans-serif" font-size="9.5" fill="#64748b">Home / Travel / China Tours</text>
    <text x="26" y="96" font-family="Georgia, Arial, sans-serif" font-size="16" font-weight="800" fill="#312e81">Friendly Shandong · Qilu No. 1</text>
    <rect x="26" y="106" width="176" height="22" rx="6" fill="#ede9fe"/>
    <text x="34" y="121" font-family="Arial, sans-serif" font-size="10.5" font-weight="700" fill="#5b21b6">11 Cities · 22 Stations · 15 Carriages</text>
    <rect x="26" y="135" width="176" height="22" rx="6" fill="#e0f2fe"/>
    <text x="34" y="150" font-family="Arial, sans-serif" font-size="10" font-weight="700" fill="#0369a1">Slow Travel · 140 Shandong Dishes</text>
    <rect x="26" y="164" width="176" height="22" rx="6" fill="#ecfdf5"/>
    <text x="34" y="179" font-family="Arial, sans-serif" font-size="10" font-weight="700" fill="#047857">170+ Scenic Spots · 900+ Hotels</text>
    <!-- 右侧 3/4 视角行驶向右下方的蓝紫色“齐鲁1号”旅游列车 -->
    <defs>
      <linearGradient id="qiluBody" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#4f46e5"/><stop offset="55%" stop-color="#6366f1"/><stop offset="100%" stop-color="#2563eb"/>
      </linearGradient>
    </defs>
    <!-- 斜向双轨与枕木 -->
    <line x1="216" y1="158" x2="488" y2="194" stroke="#64748b" stroke-width="2.5"/>
    <line x1="212" y1="169" x2="470" y2="196" stroke="#94a3b8" stroke-width="2"/>
    <g stroke="#94a3b8" stroke-width="1.8">
      <line x1="242" y1="160" x2="236" y2="173"/><line x1="286" y1="166" x2="280" y2="179"/>
      <line x1="334" y1="172" x2="328" y2="185"/><line x1="386" y1="179" x2="380" y2="191"/>
      <line x1="436" y1="186" x2="430" y2="195"/>
    </g>
    <!-- 列车车身侧面（左上向右下延伸） -->
    <polygon points="222,94 374,98 374,162 222,148" fill="url(#qiluBody)" stroke="#1e1b4b" stroke-width="1.8"/>
    <!-- 车窗3扇 + 金色腰线 -->
    <polygon points="234,104 268,105 268,125 234,122" rx="3" fill="#bae6fd" stroke="#1e3a8a" stroke-width="1.3"/>
    <polygon points="278,106 312,107 312,128 278,125" rx="3" fill="#bae6fd" stroke="#1e3a8a" stroke-width="1.3"/>
    <polygon points="322,108 358,109 358,131 322,129" rx="3" fill="#bae6fd" stroke="#1e3a8a" stroke-width="1.3"/>
    <polygon points="222,130 374,138 374,144 222,136" fill="#fde047"/>
    <!-- 车头（右侧圆角流线型机头） -->
    <path d="M 374,98 L 434,102 Q 466,105 470,136 L 468,166 Q 466,174 452,175 L 374,166 Z" fill="#4338ca" stroke="#1e1b4b" stroke-width="1.9"/>
    <!-- 车头大前风挡 -->
    <path d="M 384,107 L 436,110 Q 456,112 459,134 L 384,132 Z" fill="#7dd3fc" stroke="#1e3a8a" stroke-width="1.5"/>
    <path d="M 394,110 L 414,111 L 402,130 L 388,130 Z" fill="#e0f2fe" opacity="0.65"/>
    <!-- 双圆形车头大灯与底部裙板 -->
    <circle cx="398" cy="153" r="6.5" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5"/>
    <circle cx="448" cy="157" r="6.5" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5"/>
    <text x="423" y="146" text-anchor="middle" font-family="Arial, sans-serif" font-size="8" font-weight="800" fill="#fde047">QILU 1</text>
    <!-- 车轮 -->
    <g fill="#334155" stroke="#0f172a" stroke-width="1.2">
      <circle cx="248" cy="153" r="6"/><circle cx="268" cy="155" r="6"/>
      <circle cx="326" cy="161" r="6"/><circle cx="348" cy="163" r="6"/>
    </g>
  `);

  // 阅读B Q26 四幅表情图（A 开心 / B 愤怒 / C 悲伤难过 / D 震惊张口）
  I["g9-sz-ym1-q26-a"] = wrap(180, 150, `
    <rect width="180" height="150" rx="12" fill="#fffbeb"/>
    <circle cx="90" cy="75" r="52" fill="#fde68a" stroke="#b45309" stroke-width="3"/>
    <!-- 上弯眉毛与笑弯眼 -->
    <path d="M 58,52 Q 68,42 78,52 M 102,52 Q 112,42 122,52" fill="none" stroke="#78350f" stroke-width="3" stroke-linecap="round"/>
    <path d="M 58,68 Q 68,57 78,68 M 102,68 Q 112,57 122,68" fill="none" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="58" cy="82" r="7" fill="#fda4af" opacity="0.55"/><circle cx="122" cy="82" r="7" fill="#fda4af" opacity="0.55"/>
    <!-- 灿烂大微笑 -->
    <path d="M 62,88 Q 90,116 118,88" fill="none" stroke="#78350f" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="58" y1="86" x2="64" y2="91" stroke="#78350f" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="122" y1="86" x2="116" y2="91" stroke="#78350f" stroke-width="2.5" stroke-linecap="round"/>
  `);

  I["g9-sz-ym1-q26-b"] = wrap(180, 150, `
    <rect width="180" height="150" rx="12" fill="#fff1f2"/>
    <circle cx="90" cy="75" r="52" fill="#fecaca" stroke="#b91c1c" stroke-width="3"/>
    <!-- V字倒竖怒眉与双眼 -->
    <ellipse cx="68" cy="68" rx="9" ry="7" fill="#ffffff" stroke="#1e293b" stroke-width="2.2"/>
    <ellipse cx="112" cy="68" rx="9" ry="7" fill="#ffffff" stroke="#1e293b" stroke-width="2.2"/>
    <circle cx="71" cy="69" r="3.5" fill="#0f172a"/><circle cx="109" cy="69" r="3.5" fill="#0f172a"/>
    <path d="M 52,52 L 82,64 M 128,52 L 98,64" fill="none" stroke="#7f1d1d" stroke-width="4.5" stroke-linecap="round"/>
    <!-- 下弯生气嘴 -->
    <path d="M 68,104 Q 90,88 112,104" fill="none" stroke="#7f1d1d" stroke-width="3.5" stroke-linecap="round"/>
  `);

  I["g9-sz-ym1-q26-c"] = wrap(180, 150, `
    <rect width="180" height="150" rx="12" fill="#eff6ff"/>
    <circle cx="90" cy="75" r="52" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3"/>
    <!-- 八字低垂伤心眉 -->
    <path d="M 54,58 Q 66,54 78,48 M 126,58 Q 114,54 102,48" fill="none" stroke="#1e3a8a" stroke-width="3" stroke-linecap="round"/>
    <!-- 半闭低落眼 -->
    <path d="M 58,68 A 9,8 0 0 0 76,68 Z" fill="#ffffff" stroke="#1e293b" stroke-width="2.2"/>
    <path d="M 104,68 A 9,8 0 0 0 122,68 Z" fill="#ffffff" stroke="#1e293b" stroke-width="2.2"/>
    <circle cx="67" cy="72" r="3.2" fill="#0f172a"/><circle cx="113" cy="72" r="3.2" fill="#0f172a"/>
    <line x1="56" y1="68" x2="78" y2="66" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round"/>
    <line x1="102" y1="66" x2="124" y2="68" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round"/>
    <!-- 低落小撇嘴 -->
    <path d="M 70,103 Q 90,90 110,103" fill="none" stroke="#1e3a8a" stroke-width="3.2" stroke-linecap="round"/>
  `);

  I["g9-sz-ym1-q26-d"] = wrap(180, 150, `
    <rect width="180" height="150" rx="12" fill="#f5f3ff"/>
    <circle cx="90" cy="75" r="52" fill="#fde68a" stroke="#92400e" stroke-width="3"/>
    <!-- 高挑拱眉与圆睁大眼 -->
    <path d="M 56,48 Q 68,38 80,48 M 100,48 Q 112,38 124,48" fill="none" stroke="#78350f" stroke-width="3" stroke-linecap="round"/>
    <circle cx="68" cy="64" r="10" fill="#ffffff" stroke="#1e293b" stroke-width="2.4"/>
    <circle cx="112" cy="64" r="10" fill="#ffffff" stroke="#1e293b" stroke-width="2.4"/>
    <circle cx="68" cy="64" r="3.2" fill="#0f172a"/><circle cx="112" cy="64" r="3.2" fill="#0f172a"/>
    <!-- 震惊大张口（含上齿与舌头） -->
    <path d="M 66,112 Q 66,82 90,82 Q 114,82 114,112 Z" fill="#991b1b" stroke="#450a0a" stroke-width="2.8" stroke-linejoin="round"/>
    <rect x="74" y="84" width="32" height="8" rx="2" fill="#ffffff"/>
    <path d="M 74,111 Q 90,99 106,111 Z" fill="#fb7185"/>
  `);

  // Q76: 四天天气预报表格（THU 20° 阴 / FRI 22° 多云转晴 / SAT 18° 三滴雨 / SUN 15° 斜雨丝）
  I["g9-sz-ym1-q76"] = wrap(340, 210, `
    <rect width="340" height="210" rx="14" fill="#f8fafc"/>
    <rect x="14" y="16" width="312" height="178" rx="10" fill="#ffffff" stroke="#334155" stroke-width="2"/>
    <!-- 行列分隔线 -->
    <rect x="15" y="17" width="310" height="40" rx="8" fill="#e0f2fe"/>
    <line x1="14" y1="57" x2="326" y2="57" stroke="#64748b" stroke-width="1.5"/>
    <line x1="14" y1="104" x2="326" y2="104" stroke="#64748b" stroke-width="1.5"/>
    <line x1="92" y1="16" x2="92" y2="194" stroke="#64748b" stroke-width="1.5"/>
    <line x1="170" y1="16" x2="170" y2="194" stroke="#64748b" stroke-width="1.5"/>
    <line x1="248" y1="16" x2="248" y2="194" stroke="#64748b" stroke-width="1.5"/>
    <!-- 高亮周六 SAT 列淡蓝底色 -->
    <rect x="171" y="58" width="76" height="135" fill="#eff6ff" opacity="0.7"/>
    <!-- 第1行：星期 -->
    <g text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="800" fill="#0f172a">
      <text x="53" y="43">THU</text><text x="131" y="43">FRI</text><text x="209" y="43" fill="#0284c7">SAT</text><text x="287" y="43">SUN</text>
    </g>
    <!-- 第2行：气温 -->
    <g text-anchor="middle" font-family="Arial, sans-serif" font-size="19" font-weight="800" fill="#1e293b">
      <text x="53" y="88">20°</text><text x="131" y="88">22°</text><text x="209" y="88" fill="#0284c7">18°</text><text x="287" y="88">15°</text>
    </g>
    <!-- Col 1 THU：单朵云（多云/阴） -->
    <path d="M 32,158 Q 26,158 26,151 Q 26,144 34,143 Q 37,132 49,132 Q 61,132 64,142 Q 74,142 74,151 Q 74,158 66,158 Z" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
    <!-- Col 2 FRI：云后露出的太阳与光芒（多云转晴） -->
    <circle cx="144" cy="136" r="12" fill="#facc15" stroke="#ca8a04" stroke-width="1.6"/>
    <g stroke="#eab308" stroke-width="2" stroke-linecap="round">
      <line x1="144" y1="118" x2="144" y2="112"/><line x1="158" y1="124" x2="162" y2="120"/>
      <line x1="162" y1="136" x2="168" y2="136"/><line x1="132" y1="122" x2="128" y2="118"/>
    </g>
    <path d="M 108,162 Q 102,162 102,155 Q 102,148 110,147 Q 113,136 125,136 Q 137,136 140,146 Q 150,146 150,155 Q 150,162 142,162 Z" fill="#f1f5f9" stroke="#475569" stroke-width="2"/>
    <!-- Col 3 SAT：云 + 3滴水滴状雨滴 -->
    <path d="M 188,150 Q 182,150 182,143 Q 182,136 190,135 Q 193,124 205,124 Q 217,124 220,134 Q 230,134 230,143 Q 230,150 222,150 Z" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
    <g fill="#0284c7">
      <path d="M 194,158 C 194,158 189,166 194,170 C 199,166 194,158 194,158 Z"/>
      <path d="M 209,158 C 209,158 204,166 209,170 C 214,166 209,158 209,158 Z"/>
      <path d="M 224,158 C 224,158 219,166 224,170 C 229,166 224,158 224,158 Z"/>
    </g>
    <!-- Col 4 SUN：云 + 3条平行斜雨丝 -->
    <path d="M 266,150 Q 260,150 260,143 Q 260,136 268,135 Q 271,124 283,124 Q 295,124 298,134 Q 308,134 308,143 Q 308,150 300,150 Z" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
    <g stroke="#0284c7" stroke-width="2.4" stroke-linecap="round">
      <line x1="274" y1="158" x2="266" y2="174"/><line x1="288" y1="158" x2="280" y2="174"/><line x1="302" y1="158" x2="294" y2="174"/>
    </g>
  `);

  // Q77: 家用可爱人形机器人双手握扫帚在室内扫地
  I["g9-sz-ym1-q77"] = wrap(340, 230, `
    <rect width="340" height="230" rx="14" fill="#f0f9ff"/>
    <!-- 室内墙面与木地板透视线 -->
    <rect x="0" y="164" width="340" height="66" fill="#fef3c7"/>
    <line x1="0" y1="164" x2="340" y2="164" stroke="#d97706" stroke-width="1.5"/>
    <g stroke="#fde68a" stroke-width="1.3">
      <line x1="40" y1="164" x2="10" y2="230"/><line x1="120" y1="164" x2="96" y2="230"/>
      <line x1="210" y1="164" x2="236" y2="230"/><line x1="290" y1="164" x2="325" y2="230"/>
    </g>
    <!-- 右上角明朗窗框 -->
    <rect x="242" y="20" width="76" height="92" rx="4" fill="#e0f2fe" stroke="#94a3b8" stroke-width="2"/>
    <line x1="280" y1="20" x2="280" y2="112" stroke="#94a3b8" stroke-width="1.8"/>
    <line x1="242" y1="66" x2="318" y2="66" stroke="#94a3b8" stroke-width="1.8"/>
    <!-- 机器人（中偏右，朝左微倾） -->
    <!-- 双腿 -->
    <rect x="174" y="152" width="16" height="44" rx="6" fill="#cbd5e1" stroke="#334155" stroke-width="1.8"/>
    <rect x="202" y="152" width="16" height="44" rx="6" fill="#cbd5e1" stroke="#334155" stroke-width="1.8"/>
    <rect x="166" y="190" width="26" height="12" rx="5" fill="#475569"/>
    <rect x="198" y="190" width="26" height="12" rx="5" fill="#475569"/>
    <!-- 躯干胸甲 -->
    <rect x="166" y="96" width="58" height="60" rx="12" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
    <rect x="178" y="109" width="34" height="22" rx="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
    <circle cx="187" cy="120" r="3" fill="#22c55e"/><circle cx="197" cy="120" r="3" fill="#38bdf8"/><circle cx="206" cy="120" r="3" fill="#f59e0b"/>
    <!-- 脖颈与圆润头部（带深色屏幕发光双目） -->
    <rect x="188" y="84" width="14" height="12" fill="#94a3b8"/>
    <rect x="162" y="34" width="64" height="52" rx="20" fill="#ffffff" stroke="#334155" stroke-width="2"/>
    <line x1="194" y1="34" x2="194" y2="20" stroke="#475569" stroke-width="2.5"/>
    <circle cx="194" cy="18" r="4.5" fill="#38bdf8" stroke="#0284c7" stroke-width="1.3"/>
    <rect x="170" y="45" width="46" height="28" rx="10" fill="#0f172a"/>
    <circle cx="183" cy="59" r="5" fill="#38bdf8"/><circle cx="203" cy="59" r="5" fill="#38bdf8"/>
    <!-- 斜向长柄扫帚与地面灰尘微粒 -->
    <line x1="168" y1="90" x2="98" y2="188" stroke="#b45309" stroke-width="5.5" stroke-linecap="round"/>
    <polygon points="82,182 114,186 122,208 68,204" fill="#f59e0b" stroke="#92400e" stroke-width="1.8"/>
    <g stroke="#b45309" stroke-width="1.3">
      <line x1="88" y1="186" x2="80" y2="205"/><line x1="98" y1="187" x2="94" y2="206"/><line x1="108" y1="188" x2="108" y2="207"/>
    </g>
    <!-- 机器人双臂紧握扫帚柄 -->
    <path d="M 168,110 L 146,124" stroke="#cbd5e1" stroke-width="9" stroke-linecap="round"/>
    <path d="M 192,118 L 136,144" stroke="#cbd5e1" stroke-width="9" stroke-linecap="round"/>
    <circle cx="144" cy="126" r="6" fill="#0284c7"/><circle cx="132" cy="144" r="6" fill="#0284c7"/>
    <!-- 扫地星光/灰尘颗粒 -->
    <g fill="#f59e0b">
      <circle cx="58" cy="198" r="2.5"/><circle cx="50" cy="190" r="2"/><circle cx="64" cy="184" r="2.2"/>
    </g>
  `);

  // Q78: “淘票票”电影票（时间: 19:30 / 2号厅 / 座位: 6排06座 + 放映机图标）
  I["g9-sz-ym1-q78"] = wrap(340, 220, `
    <rect width="340" height="220" rx="14" fill="#fff7ed"/>
    <!-- 电影票票面（两侧带半圆缺口） -->
    <path d="M 32,22 L 308,22 L 308,68 A 11,11 0 0 0 308,90 L 308,198 L 32,198 L 32,90 A 11,11 0 0 0 32,68 Z" fill="#ffffff" stroke="#ea580c" stroke-width="2.2"/>
    <path d="M 40,30 L 300,30 L 300,68 A 14,14 0 0 0 300,90 L 300,190 L 40,190 L 40,90 A 14,14 0 0 0 40,68 Z" fill="none" stroke="#fdba74" stroke-width="1.2"/>
    <!-- 顶部品牌区：淘票票 -->
    <rect x="44" y="34" width="252" height="36" rx="6" fill="#fff1f2"/>
    <text x="170" y="59" text-anchor="middle" font-family="Microsoft YaHei, SimHei, sans-serif" font-size="20" font-weight="800" fill="#e11d48">淘票票</text>
    <!-- 中间撕票虚线 -->
    <line x1="48" y1="79" x2="292" y2="79" stroke="#f97316" stroke-width="1.6" stroke-dasharray="5 4"/>
    <!-- 左下放映机图标 -->
    <g transform="translate(56, 94)">
      <circle cx="18" cy="14" r="11" fill="#fde68a" stroke="#92400e" stroke-width="2"/>
      <circle cx="18" cy="14" r="3" fill="#92400e"/>
      <circle cx="42" cy="14" r="11" fill="#fde68a" stroke="#92400e" stroke-width="2"/>
      <circle cx="42" cy="14" r="3" fill="#92400e"/>
      <rect x="12" y="25" width="38" height="24" rx="4" fill="#334155" stroke="#0f172a" stroke-width="1.8"/>
      <polygon points="12,30 0,24 0,50 12,44" fill="#475569" stroke="#0f172a" stroke-width="1.5"/>
    </g>
    <!-- 右侧时间、影厅与座位信息（1:1 忠实原票） -->
    <text x="208" y="112" text-anchor="middle" font-family="Microsoft YaHei, Arial, sans-serif" font-size="14" font-weight="700" fill="#475569">时间: 19:30</text>
    <text x="208" y="146" text-anchor="middle" font-family="Microsoft YaHei, SimHei, sans-serif" font-size="24" font-weight="800" fill="#0f172a">2号厅</text>
    <text x="170" y="177" text-anchor="middle" font-family="Microsoft YaHei, Arial, sans-serif" font-size="14" font-weight="700" fill="#334155">座位: 6排06座</text>
  `);

  // Q79: 敞开双门、摆满生鲜饮品的立式家用电冰箱
  I["g9-sz-ym1-q79"] = wrap(340, 230, `
    <rect width="340" height="230" rx="14" fill="#f0fdfa"/>
    <rect x="0" y="196" width="340" height="34" fill="#e2e8f0"/>
    <!-- 冰箱主体外框 -->
    <rect x="134" y="20" width="128" height="184" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="2.2"/>
    <!-- 上层冷冻室内部 -->
    <rect x="142" y="28" width="112" height="44" rx="4" fill="#e0f2fe" stroke="#64748b" stroke-width="1.4"/>
    <rect x="150" y="46" width="36" height="20" rx="3" fill="#bae6fd" stroke="#0284c7" stroke-width="1.2"/>
    <rect x="194" y="42" width="46" height="24" rx="3" fill="#fde68a" stroke="#d97706" stroke-width="1.2"/>
    <!-- 下层冷藏室内部与多层隔板食物 -->
    <rect x="142" y="80" width="112" height="116" rx="4" fill="#ffffff" stroke="#64748b" stroke-width="1.4"/>
    <line x1="142" y1="112" x2="254" y2="112" stroke="#94a3b8" stroke-width="2"/>
    <line x1="142" y1="146" x2="254" y2="146" stroke="#94a3b8" stroke-width="2"/>
    <rect x="148" y="156" width="100" height="34" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
    <!-- 隔板食物：牛奶盒、苹果、橙子、果酱罐、蔬菜 -->
    <rect x="150" y="88" width="16" height="22" rx="2" fill="#38bdf8" stroke="#0369a1" stroke-width="1"/>
    <rect x="172" y="92" width="14" height="18" rx="2" fill="#f97316" stroke="#c2410c" stroke-width="1"/>
    <circle cx="204" cy="102" r="8" fill="#ef4444"/><circle cx="222" cy="102" r="8" fill="#facc15"/>
    <rect x="235" y="90" width="12" height="20" rx="2" fill="#a855f7"/>
    <ellipse cx="170" cy="134" rx="18" ry="9" fill="#fef08a" stroke="#ca8a04" stroke-width="1.2"/>
    <circle cx="208" cy="136" r="8" fill="#22c55e"/><circle cx="228" cy="136" r="8" fill="#fb923c"/>
    <circle cx="172" cy="174" r="9" fill="#4ade80"/><circle cx="196" cy="175" r="8" fill="#f87171"/><circle cx="222" cy="174" r="9" fill="#fbbf24"/>
    <!-- 向左大敞的冷冻室门与冷藏室门（含门架瓶罐） -->
    <polygon points="134,20 76,30 76,74 134,74" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
    <polygon points="134,78 62,92 62,208 134,204" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>
    <polygon points="74,118 126,112 126,124 74,129" fill="#bae6fd" stroke="#0284c7" stroke-width="1.2"/>
    <rect x="84" y="98" width="10" height="22" rx="2" fill="#f43f5e"/><rect x="102" y="100" width="11" height="19" rx="2" fill="#22c55e"/>
    <polygon points="74,162 126,158 126,170 74,173" fill="#bae6fd" stroke="#0284c7" stroke-width="1.2"/>
    <rect x="82" y="140" width="12" height="24" rx="2" fill="#3b82f6"/><rect x="102" y="143" width="12" height="20" rx="2" fill="#f59e0b"/>
  `);

  // Q80: 旅客手提浅色大挎包，包口清晰露出一本深色护照（PASSPORT）
  I["g9-sz-ym1-q80"] = wrap(340, 230, `
    <rect width="340" height="230" rx="14" fill="#f8fafc"/>
    <!-- 旅客下半身与深色外套衣摆 -->
    <rect x="192" y="114" width="84" height="116" fill="#cbd5e1" stroke="#64748b" stroke-width="1.6"/>
    <line x1="236" y1="138" x2="236" y2="230" stroke="#64748b" stroke-width="1.6"/>
    <path d="M 184,0 L 296,0 L 290,126 L 180,122 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1.8"/>
    <!-- 手臂伸向左下方提包 -->
    <path d="M 206,36 L 164,98" stroke="#1e293b" stroke-width="24" stroke-linecap="round"/>
    <!-- 大号浅米色手提包与双提手 -->
    <path d="M 102,102 Q 134,58 166,102" fill="none" stroke="#92400e" stroke-width="7" stroke-linecap="round"/>
    <!-- 从包口上方清晰露出的深蓝/深红色护照本 -->
    <g transform="translate(132, 66) rotate(14)">
      <rect x="0" y="0" width="44" height="58" rx="4" fill="#991b1b" stroke="#450a0a" stroke-width="1.8"/>
      <circle cx="22" cy="24" r="9" fill="none" stroke="#fde047" stroke-width="1.4"/>
      <ellipse cx="22" cy="24" rx="4.5" ry="9" fill="none" stroke="#fde047" stroke-width="1.1"/>
      <line x1="13" y1="24" x2="31" y2="24" stroke="#fde047" stroke-width="1.1"/>
      <text x="22" y="11" text-anchor="middle" font-family="Arial, sans-serif" font-size="6.2" font-weight="800" fill="#fde047">PASSPORT</text>
    </g>
    <!-- 提包主体（遮住护照下端，真实露出半截） -->
    <path d="M 68,104 L 200,104 L 190,214 Q 188,222 178,222 L 90,222 Q 80,222 78,214 Z" fill="#fef3c7" stroke="#b45309" stroke-width="2.2"/>
    <line x1="70" y1="116" x2="198" y2="116" stroke="#d97706" stroke-width="1.4" stroke-dasharray="4 3"/>
    <rect x="118" y="132" width="32" height="16" rx="4" fill="#fde68a" stroke="#b45309" stroke-width="1.4"/>
    <!-- 手握提手 -->
    <ellipse cx="152" cy="96" rx="14" ry="11" fill="#fde68a" stroke="#92400e" stroke-width="1.6"/>
  `);

  // ==================== 3. 25.11 高新区七上期中英语（好友名片卡 + Q61–65 全彩情景图） ====================

  // 阅读A：Mike 四位好友 2×2 卡通肖像名片卡
  I["g7-gx25-friends"] = wrap(520, 218, `
    <rect width="520" height="218" rx="14" fill="#fffdf9" stroke="#cbd5e1" stroke-width="1.6"/>
    <!-- 4张圆角信息卡（2x2网格） -->
    <!-- Card 1: Teddy Butler (UK, 13, Class 2304) -->
    <rect x="12" y="12" width="244" height="92" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.4"/>
    <text x="22" y="30" font-family="Arial, sans-serif" font-size="11.5" font-weight="800" fill="#1e3a8a">Teddy Butler</text>
    <text x="22" y="46" font-family="Arial, sans-serif" font-size="9.5" fill="#334155">Age: 13  |  Class: 2304</text>
    <text x="22" y="62" font-family="Arial, sans-serif" font-size="9.5" fill="#334155">Phone: 6358927</text>
    <text x="22" y="78" font-family="Arial, sans-serif" font-size="9.5" font-weight="700" fill="#0369a1">From: the UK</text>
    <circle cx="216" cy="58" r="28" fill="#ffffff" stroke="#93c5fd" stroke-width="1.4"/>
    <circle cx="216" cy="48" r="12" fill="#fde68a" stroke="#92400e" stroke-width="1.2"/>
    <path d="M 204,45 Q 210,33 226,38 Q 229,44 226,48 Q 218,42 204,45 Z" fill="#92400e"/>
    <path d="M 199,78 Q 216,64 233,78" fill="#38bdf8" stroke="#0369a1" stroke-width="1.2"/>
    <path d="M 230,62 L 238,48" stroke="#fde68a" stroke-width="4.5" stroke-linecap="round"/>

    <!-- Card 2: Leo Burns (Canada, 12, Class 2311) -->
    <rect x="264" y="12" width="244" height="92" rx="10" fill="#f0fdf4" stroke="#86efac" stroke-width="1.4"/>
    <text x="274" y="30" font-family="Arial, sans-serif" font-size="11.5" font-weight="800" fill="#14532d">Leo Burns</text>
    <text x="274" y="46" font-family="Arial, sans-serif" font-size="9.5" fill="#334155">Age: 12  |  Class: 2311</text>
    <text x="274" y="62" font-family="Arial, sans-serif" font-size="9.5" fill="#334155">Phone: 6745352</text>
    <text x="274" y="78" font-family="Arial, sans-serif" font-size="9.5" font-weight="700" fill="#15803d">From: Canada</text>
    <circle cx="468" cy="58" r="28" fill="#ffffff" stroke="#86efac" stroke-width="1.4"/>
    <circle cx="468" cy="48" r="12" fill="#fed7aa" stroke="#92400e" stroke-width="1.2"/>
    <path d="M 456,44 Q 468,32 480,44 Z" fill="#1e293b"/>
    <path d="M 451,78 Q 468,64 485,78" fill="#1e293b" stroke="#0f172a" stroke-width="1.2"/>
    <path d="M 454,62 L 446,48" stroke="#fed7aa" stroke-width="4.5" stroke-linecap="round"/>

    <!-- Card 3: Bernadette Cooper (US, 13, Class 2306) -->
    <rect x="12" y="114" width="244" height="92" rx="10" fill="#fdf2f8" stroke="#f9a8d4" stroke-width="1.4"/>
    <text x="22" y="132" font-family="Arial, sans-serif" font-size="11.2" font-weight="800" fill="#831843">Bernadette Cooper</text>
    <text x="22" y="148" font-family="Arial, sans-serif" font-size="9.5" fill="#334155">Age: 13  |  Class: 2306</text>
    <text x="22" y="164" font-family="Arial, sans-serif" font-size="9.5" fill="#334155">Phone: 6346564</text>
    <text x="22" y="180" font-family="Arial, sans-serif" font-size="9.5" font-weight="700" fill="#be185d">From: the US</text>
    <circle cx="216" cy="160" r="28" fill="#ffffff" stroke="#f9a8d4" stroke-width="1.4"/>
    <path d="M 202,158 Q 204,136 216,136 Q 228,136 230,158 Z" fill="#334155"/>
    <circle cx="216" cy="150" r="11" fill="#fde68a" stroke="#92400e" stroke-width="1.2"/>
    <path d="M 199,180 Q 216,166 233,180" fill="#1e293b"/>
    <path d="M 203,166 L 195,150 M 229,166 L 237,150" stroke="#fde68a" stroke-width="4" stroke-linecap="round"/>

    <!-- Card 4: Gregg Burns (China, 14, Class 2305) -->
    <rect x="264" y="114" width="244" height="92" rx="10" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.4"/>
    <text x="274" y="132" font-family="Arial, sans-serif" font-size="11.5" font-weight="800" fill="#78350f">Gregg Burns</text>
    <text x="274" y="148" font-family="Arial, sans-serif" font-size="9.5" fill="#334155">Age: 14  |  Class: 2305</text>
    <text x="274" y="164" font-family="Arial, sans-serif" font-size="9.5" fill="#334155">Phone: 6745382</text>
    <text x="274" y="180" font-family="Arial, sans-serif" font-size="9.5" font-weight="700" fill="#b45309">From: China</text>
    <circle cx="468" cy="160" r="28" fill="#ffffff" stroke="#fcd34d" stroke-width="1.4"/>
    <circle cx="468" cy="150" r="12" fill="#fde68a" stroke="#92400e" stroke-width="1.2"/>
    <path d="M 455,147 Q 460,134 468,136 Q 478,134 481,147 Z" fill="#1e293b"/>
    <path d="M 451,180 Q 468,166 485,180" fill="#94a3b8" stroke="#475569" stroke-width="1.2"/>
    <path d="M 455,166 L 446,150 M 481,166 L 490,150" stroke="#fde68a" stroke-width="4" stroke-linecap="round"/>
  `);

  // Q61: 两名背书包小学生微笑挥手打招呼（左金发双马尾黄T恤藏蓝裙粉书包女孩 + 右棕发红蓝格衬衫紫书包男孩）
  I["g7-gx25-q61"] = wrap(340, 220, `
    <rect width="340" height="220" rx="14" fill="#f0f9ff"/>
    <rect x="0" y="186" width="340" height="34" fill="#dcfce7"/>
    <!-- 左侧女孩 -->
    <rect x="78" y="96" width="24" height="38" rx="6" fill="#ec4899" stroke="#be185d" stroke-width="1.5"/>
    <line x1="106" y1="158" x2="106" y2="190" stroke="#fde68a" stroke-width="7" stroke-linecap="round"/>
    <line x1="122" y1="158" x2="122" y2="190" stroke="#fde68a" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="106" cy="193" rx="9" ry="5" fill="#1e293b"/><ellipse cx="122" cy="193" rx="9" ry="5" fill="#1e293b"/>
    <polygon points="94,132 134,132 142,162 86,162" fill="#1e3a8a" stroke="#172554" stroke-width="1.6"/>
    <rect x="96" y="94" width="36" height="40" rx="8" fill="#facc15" stroke="#ca8a04" stroke-width="1.6"/>
    <!-- 挥起的左手 -->
    <path d="M 130,104 L 150,84" stroke="#fde68a" stroke-width="8" stroke-linecap="round"/>
    <circle cx="152" cy="82" r="5.5" fill="#fde68a" stroke="#92400e" stroke-width="1.2"/>
    <!-- 金发双马尾与笑脸 -->
    <circle cx="91" cy="70" r="10" fill="#fbbf24" stroke="#b45309" stroke-width="1.4"/>
    <circle cx="137" cy="70" r="10" fill="#fbbf24" stroke="#b45309" stroke-width="1.4"/>
    <circle cx="98" cy="68" r="3" fill="#38bdf8"/><circle cx="130" cy="68" r="3" fill="#38bdf8"/>
    <circle cx="114" cy="68" r="22" fill="#fde68a" stroke="#92400e" stroke-width="1.6"/>
    <path d="M 92,64 Q 104,44 128,48 Q 138,54 136,66 Q 124,56 102,60 Z" fill="#fbbf24"/>
    <circle cx="108" cy="68" r="2.2" fill="#0f172a"/><circle cx="122" cy="68" r="2.2" fill="#0f172a"/>
    <path d="M 109,77 Q 115,82 121,77" fill="none" stroke="#92400e" stroke-width="1.7" stroke-linecap="round"/>
    <!-- 右侧男孩 -->
    <rect x="236" y="96" width="24" height="38" rx="6" fill="#8b5cf6" stroke="#5b21b6" stroke-width="1.5"/>
    <rect x="206" y="138" width="14" height="52" rx="4" fill="#78716c" stroke="#44403c" stroke-width="1.5"/>
    <rect x="224" y="138" width="14" height="52" rx="4" fill="#78716c" stroke="#44403c" stroke-width="1.5"/>
    <ellipse cx="212" cy="193" rx="9" ry="5" fill="#451a03"/><ellipse cx="232" cy="193" rx="9" ry="5" fill="#451a03"/>
    <rect x="204" y="94" width="36" height="46" rx="7" fill="#ef4444" stroke="#991b1b" stroke-width="1.6"/>
    <g stroke="#2563eb" stroke-width="2" opacity="0.65">
      <line x1="214" y1="95" x2="214" y2="139"/><line x1="228" y1="95" x2="228" y2="139"/>
      <line x1="205" y1="110" x2="239" y2="110"/><line x1="205" y1="126" x2="239" y2="126"/>
    </g>
    <!-- 挥起的右手 -->
    <path d="M 206,104 L 186,84" stroke="#fde68a" stroke-width="8" stroke-linecap="round"/>
    <circle cx="184" cy="82" r="5.5" fill="#fde68a" stroke="#92400e" stroke-width="1.2"/>
    <!-- 短棕发与笑脸 -->
    <circle cx="222" cy="68" r="22" fill="#fde68a" stroke="#92400e" stroke-width="1.6"/>
    <path d="M 200,64 Q 204,42 228,44 Q 246,48 244,66 Q 230,54 202,60 Z" fill="#78350f"/>
    <circle cx="214" cy="68" r="2.2" fill="#0f172a"/><circle cx="228" cy="68" r="2.2" fill="#0f172a"/>
    <path d="M 215,77 Q 221,82 227,77" fill="none" stroke="#92400e" stroke-width="1.7" stroke-linecap="round"/>
    <!-- 顶部友好对话装饰弧 -->
    <path d="M 152,44 Q 168,30 184,44" fill="none" stroke="#0284c7" stroke-width="2" stroke-dasharray="3 3"/>
  `);

  // Q62: 蓝纸套暖米色橡皮擦（3/4 轴测斜放，左上2/3蓝纸套含白细纹 + 右下1/3暖米色橡皮体）
  I["g7-gx25-q62"] = wrap(340, 210, `
    <rect width="340" height="210" rx="14" fill="#fffdf9"/>
    <ellipse cx="172" cy="164" rx="108" ry="16" fill="#e2e8f0"/>
    <g transform="translate(170,104) rotate(22)">
      <!-- 暖米色橡皮露出段（右侧1/3） -->
      <path d="M 26,-34 L 92,-34 Q 106,-34 106,-20 L 106,20 Q 106,34 92,34 L 26,34 Z" fill="#fde68a" stroke="#92400e" stroke-width="2.4"/>
      <path d="M 26,12 L 106,12 L 106,20 Q 106,34 92,34 L 26,34 Z" fill="#f59e0b" opacity="0.35"/>
      <!-- 天蓝色纸套（左侧2/3） -->
      <path d="M -92,-36 L 34,-36 L 34,36 L -92,36 Q -106,36 -106,22 L -106,-22 Q -106,-36 -92,-36 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2.4"/>
      <path d="M -106,10 L 34,10 L 34,36 L -92,36 Q -106,36 -106,22 Z" fill="#0284c7" opacity="0.45"/>
      <!-- 蓝纸套近右侧的细白条 -->
      <rect x="14" y="-35" width="9" height="70" fill="#ffffff"/>
      <text x="-44" y="4" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#ffffff" opacity="0.9">SOFT</text>
    </g>
  `);

  // Q63: 浅木色课桌正下方平放着一本亮黄色精装书
  I["g7-gx25-q63"] = wrap(340, 220, `
    <rect width="340" height="220" rx="14" fill="#f8fafc"/>
    <rect x="0" y="172" width="340" height="48" fill="#fef3c7"/>
    <!-- 后两条桌腿 -->
    <rect x="96" y="96" width="12" height="84" fill="#b45309" stroke="#78350f" stroke-width="1.6"/>
    <rect x="246" y="96" width="12" height="84" fill="#b45309" stroke="#78350f" stroke-width="1.6"/>
    <!-- 桌子正下方地面上的亮黄色精装书 -->
    <g transform="translate(132, 166)">
      <polygon points="0,12 66,4 88,18 22,28" fill="#facc15" stroke="#a16207" stroke-width="1.8"/>
      <polygon points="22,28 88,18 88,26 22,36" fill="#ffffff" stroke="#a16207" stroke-width="1.5"/>
      <polygon points="0,12 22,28 22,36 0,20" fill="#eab308" stroke="#a16207" stroke-width="1.5"/>
    </g>
    <!-- 桌斗与前两条桌腿 -->
    <polygon points="62,74 238,74 276,94 100,94" fill="#fde68a" stroke="#92400e" stroke-width="2"/>
    <polygon points="68,94 238,94 238,118 68,118" fill="#fcd34d" stroke="#92400e" stroke-width="1.8"/>
    <polygon points="238,94 270,84 270,108 238,118" fill="#f59e0b" stroke="#92400e" stroke-width="1.8"/>
    <rect x="68" y="94" width="13" height="102" fill="#d97706" stroke="#78350f" stroke-width="1.7"/>
    <rect x="225" y="94" width="13" height="102" fill="#d97706" stroke="#78350f" stroke-width="1.7"/>
    <rect x="68" y="186" width="13" height="10" fill="#451a03"/>
    <rect x="225" y="186" width="13" height="10" fill="#451a03"/>
  `);

  // Q64: 两只毛茸茸并排站立的可爱小白绵羊
  I["g7-gx25-q64"] = wrap(340, 210, `
    <rect width="340" height="210" rx="14" fill="#f0fdf4"/>
    <path d="M 0,164 Q 170,152 340,164 L 340,210 L 0,210 Z" fill="#bbf7d0"/>
    <!-- 左侧稍小的绵羊 -->
    <g transform="translate(88, 108) scale(0.88)">
      <line x1="-22" y1="32" x2="-22" y2="66" stroke="#451a03" stroke-width="6.5" stroke-linecap="round"/>
      <line x1="-6" y1="34" x2="-6" y2="66" stroke="#451a03" stroke-width="6.5" stroke-linecap="round"/>
      <line x1="16" y1="34" x2="16" y2="66" stroke="#451a03" stroke-width="6.5" stroke-linecap="round"/>
      <line x1="30" y1="32" x2="30" y2="66" stroke="#451a03" stroke-width="6.5" stroke-linecap="round"/>
      <!-- 云朵状白羊毛躯干 -->
      <path d="M -38,6 Q -44,-14 -24,-22 Q -12,-38 10,-32 Q 34,-36 42,-16 Q 56,-4 46,16 Q 48,34 26,34 Q 8,42 -12,34 Q -36,36 -38,18 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
      <!-- 头部与下垂耳朵 -->
      <ellipse cx="-52" cy="-2" rx="10" ry="5" transform="rotate(-28 -52 -2)" fill="#fde68a" stroke="#92400e" stroke-width="1.5"/>
      <ellipse cx="-10" cy="-2" rx="10" ry="5" transform="rotate(28 -10 -2)" fill="#fde68a" stroke="#92400e" stroke-width="1.5"/>
      <ellipse cx="-31" cy="2" rx="18" ry="20" fill="#fef3c7" stroke="#92400e" stroke-width="1.7"/>
      <path d="M -42,-14 Q -31,-26 -20,-14 Q -31,-10 -42,-14 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="1.4"/>
      <circle cx="-38" cy="0" r="2.6" fill="#0f172a"/><circle cx="-24" cy="0" r="2.6" fill="#0f172a"/>
      <circle cx="-42" cy="7" r="4" fill="#fda4af" opacity="0.65"/><circle cx="-20" cy="7" r="4" fill="#fda4af" opacity="0.65"/>
      <path d="M -35,10 Q -31,14 -27,10" fill="none" stroke="#92400e" stroke-width="1.6" stroke-linecap="round"/>
    </g>
    <!-- 右侧稍大更近的绵羊 -->
    <g transform="translate(226, 114)">
      <line x1="-22" y1="32" x2="-22" y2="66" stroke="#451a03" stroke-width="6.5" stroke-linecap="round"/>
      <line x1="-6" y1="34" x2="-6" y2="66" stroke="#451a03" stroke-width="6.5" stroke-linecap="round"/>
      <line x1="16" y1="34" x2="16" y2="66" stroke="#451a03" stroke-width="6.5" stroke-linecap="round"/>
      <line x1="30" y1="32" x2="30" y2="66" stroke="#451a03" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M -38,6 Q -44,-14 -24,-22 Q -12,-38 10,-32 Q 34,-36 42,-16 Q 56,-4 46,16 Q 48,34 26,34 Q 8,42 -12,34 Q -36,36 -38,18 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
      <ellipse cx="-52" cy="-2" rx="10" ry="5" transform="rotate(-28 -52 -2)" fill="#fde68a" stroke="#92400e" stroke-width="1.5"/>
      <ellipse cx="-10" cy="-2" rx="10" ry="5" transform="rotate(28 -10 -2)" fill="#fde68a" stroke="#92400e" stroke-width="1.5"/>
      <ellipse cx="-31" cy="2" rx="18" ry="20" fill="#fef3c7" stroke="#92400e" stroke-width="1.7"/>
      <path d="M -42,-14 Q -31,-26 -20,-14 Q -31,-10 -42,-14 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="1.4"/>
      <circle cx="-38" cy="0" r="2.6" fill="#0f172a"/><circle cx="-24" cy="0" r="2.6" fill="#0f172a"/>
      <circle cx="-42" cy="7" r="4" fill="#fda4af" opacity="0.65"/><circle cx="-20" cy="7" r="4" fill="#fda4af" opacity="0.65"/>
      <path d="M -35,10 Q -31,14 -27,10" fill="none" stroke="#92400e" stroke-width="1.6" stroke-linecap="round"/>
    </g>
  `);

  // Q65: 两只交叉叠放的乒乓球拍（前红胶面 + 后黑胶面，原木绿饰条拍柄）
  I["g7-gx25-q65"] = wrap(340, 210, `
    <rect width="340" height="210" rx="14" fill="#fffbeb"/>
    <!-- 后方黑色胶面球拍（斜向右下方） -->
    <g transform="translate(186, 94) rotate(-32)">
      <path d="M -11,48 L 11,48 L 15,102 Q 0,108 -15,102 Z" fill="#d97706" stroke="#78350f" stroke-width="2"/>
      <rect x="-12" y="68" width="24" height="10" fill="#15803d"/>
      <ellipse cx="0" cy="-4" rx="48" ry="54" fill="#1e293b" stroke="#0f172a" stroke-width="2.6"/>
      <path d="M -36,36 Q 0,46 36,36 L 26,48 L -26,48 Z" fill="#fde68a" stroke="#78350f" stroke-width="1.4"/>
    </g>
    <!-- 前方红色胶面球拍（斜向左下方） -->
    <g transform="translate(154, 94) rotate(32)">
      <path d="M -11,48 L 11,48 L 15,102 Q 0,108 -15,102 Z" fill="#f59e0b" stroke="#78350f" stroke-width="2"/>
      <rect x="-12" y="68" width="24" height="10" fill="#16a34a"/>
      <ellipse cx="0" cy="-4" rx="48" ry="54" fill="#ef4444" stroke="#991b1b" stroke-width="2.6"/>
      <path d="M -36,36 Q 0,46 36,36 L 26,48 L -26,48 Z" fill="#fde68a" stroke="#78350f" stroke-width="1.4"/>
      <ellipse cx="-16" cy="-22" rx="14" ry="8" transform="rotate(-24 -16 -22)" fill="#fca5a5" opacity="0.4"/>
    </g>
    <!-- 乒乓球点缀 -->
    <circle cx="268" cy="166" r="14" fill="#ffffff" stroke="#ca8a04" stroke-width="2"/>
  `);

  // ==================== 4. 25.11 历城区七上期中英语（农场四格 + 动物园地图A-D + 向日葵解剖 + 卧室看图作文） ====================

  // 阅读B：Rosewood Farm Tour Day 2×2 四项活动插图（骑马 / 喂动物 / 品茶 / 摘水果）
  I["g7-lc25-farm"] = wrap(520, 210, `
    <rect width="520" height="210" rx="14" fill="#fffdf9" stroke="#15803d" stroke-width="1.8"/>
    <rect x="12" y="12" width="118" height="186" rx="10" fill="#f0fdf4" stroke="#86efac" stroke-width="1.3"/>
    <text x="71" y="34" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="800" fill="#166534">Rosewood Farm</text>
    <text x="71" y="50" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="700" fill="#15803d">Tour Day</text>
    <text x="20" y="76" font-family="Arial, sans-serif" font-size="9" fill="#334155">★ Ride a horse</text>
    <text x="20" y="96" font-family="Arial, sans-serif" font-size="9" fill="#334155">★ Feed animals</text>
    <text x="20" y="116" font-family="Arial, sans-serif" font-size="9" fill="#334155">★ Learn about tea</text>
    <text x="20" y="136" font-family="Arial, sans-serif" font-size="9" fill="#334155">★ Pick fruit</text>
    <text x="20" y="162" font-family="Arial, sans-serif" font-size="8.2" font-weight="700" fill="#b45309">Sun. Oct 20th</text>
    <text x="20" y="176" font-family="Arial, sans-serif" font-size="8.2" fill="#64748b">9 a.m. - 5 p.m.</text>
    <!-- 右侧 2×2 四格插图 -->
    <!-- 1. 骑马 -->
    <rect x="142" y="12" width="176" height="88" rx="8" fill="#e0f2fe" stroke="#93c5fd" stroke-width="1.2"/>
    <rect x="142" y="76" width="176" height="24" rx="4" fill="#bbf7d0"/>
    <ellipse cx="232" cy="64" rx="28" ry="13" fill="#b45309" stroke="#78350f" stroke-width="1.5"/>
    <path d="M 206,60 L 192,40 L 180,46 L 184,54 L 198,52" fill="#b45309" stroke="#78350f" stroke-width="1.5"/>
    <line x1="210" y1="74" x2="202" y2="92" stroke="#78350f" stroke-width="3.5"/><line x1="220" y1="75" x2="220" y2="93" stroke="#78350f" stroke-width="3.5"/>
    <line x1="246" y1="75" x2="246" y2="93" stroke="#78350f" stroke-width="3.5"/><line x1="254" y1="74" x2="260" y2="92" stroke="#78350f" stroke-width="3.5"/>
    <circle cx="228" cy="34" r="9" fill="#fde68a" stroke="#92400e" stroke-width="1.3"/>
    <rect x="221" y="43" width="14" height="16" rx="4" fill="#38bdf8"/>
    <text x="150" y="26" font-family="Arial, sans-serif" font-size="8.5" font-weight="700" fill="#0369a1">Ride a horse</text>
    <!-- 2. 喂农场小动物（谷仓、篱笆、小猪、绵羊） -->
    <rect x="330" y="12" width="178" height="88" rx="8" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.2"/>
    <rect x="330" y="74" width="178" height="26" rx="4" fill="#bef264"/>
    <polygon points="342,46 364,26 386,46 386,74 342,74" fill="#ef4444" stroke="#991b1b" stroke-width="1.4"/>
    <rect x="358" y="54" width="12" height="20" fill="#451a03"/>
    <line x1="386" y1="64" x2="500" y2="64" stroke="#92400e" stroke-width="2"/><line x1="386" y1="70" x2="500" y2="70" stroke="#92400e" stroke-width="2"/>
    <ellipse cx="458" cy="78" rx="14" ry="9" fill="#fbcfe8" stroke="#be185d" stroke-width="1.3"/>
    <ellipse cx="424" cy="72" rx="14" ry="10" fill="#ffffff" stroke="#64748b" stroke-width="1.3"/>
    <text x="338" y="26" font-family="Arial, sans-serif" font-size="8.5" font-weight="700" fill="#b45309">Feed animals</text>
    <!-- 3. 茶叶枝条 -->
    <rect x="142" y="110" width="176" height="88" rx="8" fill="#f0fdf4" stroke="#86efac" stroke-width="1.2"/>
    <path d="M 184,184 Q 224,154 274,124" fill="none" stroke="#15803d" stroke-width="2.5" stroke-linecap="round"/>
    <ellipse cx="212" cy="146" rx="16" ry="8" transform="rotate(-38 212 146)" fill="#4ade80" stroke="#15803d" stroke-width="1.4"/>
    <ellipse cx="246" cy="154" rx="16" ry="8" transform="rotate(20 246 154)" fill="#22c55e" stroke="#15803d" stroke-width="1.4"/>
    <ellipse cx="250" cy="130" rx="14" ry="7" transform="rotate(-32 250 130)" fill="#86efac" stroke="#15803d" stroke-width="1.4"/>
    <ellipse cx="282" cy="122" rx="11" ry="6" transform="rotate(-12 282 122)" fill="#4ade80" stroke="#15803d" stroke-width="1.4"/>
    <text x="150" y="124" font-family="Arial, sans-serif" font-size="8.5" font-weight="700" fill="#15803d">Learn about tea</text>
    <!-- 4. 采摘果树 -->
    <rect x="330" y="110" width="178" height="88" rx="8" fill="#fff7ed" stroke="#fdba74" stroke-width="1.2"/>
    <rect x="330" y="176" width="178" height="22" rx="4" fill="#bbf7d0"/>
    <rect x="448" y="148" width="12" height="32" fill="#92400e"/>
    <circle cx="454" cy="136" r="24" fill="#4ade80" stroke="#15803d" stroke-width="1.4"/>
    <circle cx="444" cy="130" r="4" fill="#ef4444"/><circle cx="462" cy="136" r="4" fill="#ef4444"/><circle cx="452" cy="146" r="4" fill="#ef4444"/>
    <circle cx="394" cy="144" r="8" fill="#fde68a" stroke="#92400e" stroke-width="1.3"/>
    <ellipse cx="394" cy="137" rx="13" ry="3.5" fill="#f59e0b" stroke="#92400e" stroke-width="1.2"/>
    <rect x="387" y="152" width="14" height="24" rx="4" fill="#3b82f6"/>
    <rect x="406" y="164" width="18" height="14" rx="3" fill="#d97706" stroke="#78350f" stroke-width="1.2"/>
    <text x="338" y="124" font-family="Arial, sans-serif" font-size="8.5" font-weight="700" fill="#c2410c">Pick some fruit</text>
  `);

  // 阅读C Q13 动物之家四选一园区地图（共享十字道路 + 右下入口箭头 ⇦；仅D匹配：右下Lion，上排Elephant+Dolphin，左下Panda）
  function zooMapSVG(bl, tl, tr1, tr2, br1, br2) {
    return wrap(190, 128, `
      <rect width="190" height="128" rx="10" fill="#f8fafc"/>
      <rect x="8" y="8" width="154" height="112" rx="4" fill="#f0fdf4" stroke="#334155" stroke-width="2"/>
      <!-- 十字双线道路 -->
      <rect x="54" y="9" width="12" height="110" fill="#e2e8f0" stroke="#64748b" stroke-width="1.2"/>
      <rect x="9" y="54" width="152" height="12" fill="#e2e8f0" stroke="#64748b" stroke-width="1.2"/>
      <rect x="55" y="55" width="10" height="10" fill="#e2e8f0"/>
      <!-- 右下角空心白色入口箭头 ⇦ -->
      <polygon points="184,90 172,90 172,84 162,95 172,106 172,100 184,100" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
      <!-- 各分区动物标牌 -->
      ${tl ? `<rect x="13" y="18" width="38" height="24" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/><text x="32" y="34" text-anchor="middle" font-family="Arial, sans-serif" font-size="8.5" font-weight="800" fill="#92400e">${tl}</text>` : ""}
      ${bl ? `<rect x="13" y="76" width="38" height="26" rx="5" fill="#dcfce7" stroke="#15803d" stroke-width="1.2"/><text x="32" y="93" text-anchor="middle" font-family="Arial, sans-serif" font-size="8.5" font-weight="800" fill="#14532d">${bl}</text>` : ""}
      ${tr1 ? `<rect x="70" y="18" width="42" height="24" rx="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/><text x="91" y="34" text-anchor="middle" font-family="Arial, sans-serif" font-size="8" font-weight="800" fill="#0369a1">${tr1}</text>` : ""}
      ${tr2 ? `<rect x="116" y="18" width="42" height="24" rx="5" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.2"/><text x="137" y="34" text-anchor="middle" font-family="Arial, sans-serif" font-size="8" font-weight="800" fill="#5b21b6">${tr2}</text>` : ""}
      ${br1 ? `<rect x="72" y="76" width="40" height="26" rx="5" fill="#ffedd5" stroke="#ea580c" stroke-width="1.2"/><text x="92" y="93" text-anchor="middle" font-family="Arial, sans-serif" font-size="8" font-weight="800" fill="#9a3412">${br1}</text>` : ""}
      ${br2 ? `<rect x="116" y="76" width="40" height="26" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1.2"/><text x="136" y="93" text-anchor="middle" font-family="Arial, sans-serif" font-size="8" font-weight="800" fill="#991b1b">${br2}</text>` : ""}
    `);
  }
  I["g7-lc25-q13-a"] = zooMapSVG("Lion", "", "Elephant", "Dolphin", "Panda", "");
  I["g7-lc25-q13-b"] = zooMapSVG("Elephant", "", "Lion", "Panda", "Dolphin", "");
  I["g7-lc25-q13-c"] = zooMapSVG("Dolphin", "", "Panda", "", "Lion", "Elephant");
  I["g7-lc25-q13-d"] = zooMapSVG("Panda", "", "Dolphin", "Elephant", "", "Lion");

  // 阅读D：向日葵全彩植物结构解剖图（6处精准标注：petal / seed / stem / leaf / soil / root）
  I["g7-lc25-sunflower"] = wrap(360, 236, `
    <rect width="360" height="236" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 地下土壤层与须根系 -->
    <path d="M 86,184 Q 134,172 180,176 Q 226,172 274,184 L 274,200 L 86,200 Z" fill="#a16207" stroke="#713f12" stroke-width="1.6"/>
    <g fill="#713f12" opacity="0.6">
      <circle cx="116" cy="188" r="1.5"/><circle cx="144" cy="192" r="1.6"/><circle cx="216" cy="189" r="1.5"/><circle cx="246" cy="193" r="1.4"/>
    </g>
    <path d="M 180,186 L 180,224 M 180,196 L 154,218 M 180,202 L 166,226 M 180,196 L 208,218 M 180,206 L 194,225 M 164,210 L 146,214 M 196,210 L 214,214" fill="none" stroke="#92400e" stroke-width="2.2" stroke-linecap="round"/>
    <!-- 直立茎干与左右两片阔心形绿叶 -->
    <rect x="175" y="76" width="10" height="106" rx="3" fill="#22c55e" stroke="#15803d" stroke-width="1.6"/>
    <path d="M 176,124 Q 140,104 128,124 Q 140,146 176,134 Z" fill="#4ade80" stroke="#15803d" stroke-width="1.6"/>
    <line x1="175" y1="128" x2="136" y2="124" stroke="#15803d" stroke-width="1.2"/>
    <path d="M 184,138 Q 222,120 234,142 Q 220,164 184,148 Z" fill="#4ade80" stroke="#15803d" stroke-width="1.6"/>
    <line x1="185" y1="143" x2="226" y2="142" stroke="#15803d" stroke-width="1.2"/>
    <!-- 向日葵花盘与金黄色花瓣 -->
    <g transform="translate(180, 56)">
      <g fill="#facc15" stroke="#ca8a04" stroke-width="1.3">
        <ellipse cx="0" cy="-34" rx="6" ry="14"/><ellipse cx="0" cy="34" rx="6" ry="14"/>
        <ellipse cx="-34" cy="0" rx="14" ry="6"/><ellipse cx="34" cy="0" rx="14" ry="6"/>
        <ellipse cx="-24" cy="-24" rx="12" ry="6" transform="rotate(45 -24 -24)"/>
        <ellipse cx="24" cy="-24" rx="12" ry="6" transform="rotate(-45 24 -24)"/>
        <ellipse cx="-24" cy="24" rx="12" ry="6" transform="rotate(-45 -24 24)"/>
        <ellipse cx="24" cy="24" rx="12" ry="6" transform="rotate(45 24 24)"/>
        <ellipse cx="-13" cy="-31" rx="5.5" ry="12" transform="rotate(-22 -13 -31)"/>
        <ellipse cx="13" cy="-31" rx="5.5" ry="12" transform="rotate(22 13 -31)"/>
        <ellipse cx="-31" cy="-13" rx="12" ry="5.5" transform="rotate(22 -31 -13)"/>
        <ellipse cx="31" cy="-13" rx="12" ry="5.5" transform="rotate(-22 31 -13)"/>
        <ellipse cx="-31" cy="13" rx="12" ry="5.5" transform="rotate(-22 -31 13)"/>
        <ellipse cx="31" cy="13" rx="12" ry="5.5" transform="rotate(22 31 13)"/>
      </g>
      <circle cx="0" cy="0" r="22" fill="#78350f" stroke="#451a03" stroke-width="1.8"/>
      <g fill="#fde047" opacity="0.75">
        <circle cx="-8" cy="-6" r="1.5"/><circle cx="0" cy="-9" r="1.5"/><circle cx="8" cy="-6" r="1.5"/>
        <circle cx="-9" cy="3" r="1.5"/><circle cx="0" cy="0" r="1.5"/><circle cx="9" cy="3" r="1.5"/>
        <circle cx="-5" cy="10" r="1.5"/><circle cx="5" cy="10" r="1.5"/>
      </g>
    </g>
    <!-- 6处直线指示标注（1:1忠实原图位置） -->
    <g stroke="#334155" stroke-width="1.3">
      <line x1="92" y1="26" x2="148" y2="38"/>
      <line x1="268" y1="30" x2="196" y2="52"/>
      <line x1="92" y1="158" x2="174" y2="158"/>
      <line x1="268" y1="120" x2="222" y2="136"/>
      <line x1="274" y1="176" x2="246" y2="186"/>
      <line x1="96" y1="216" x2="152" y2="216"/>
    </g>
    <g font-family="Arial, sans-serif" font-size="12" font-weight="800" fill="#0f172a">
      <text x="86" y="29" text-anchor="end">petal</text>
      <text x="274" y="34">seed</text>
      <text x="86" y="162" text-anchor="end">stem</text>
      <text x="274" y="124">leaf</text>
      <text x="280" y="180">soil</text>
      <text x="90" y="220" text-anchor="end">root</text>
    </g>
  `);

  // 作文 Q65：李华的温馨卧室（左双层书架+书桌+书包+书+桌下篮球 + 墙上四口全家福+篮球海报 + 单人床夹克 + 床头柜台灯闹钟）
  I["g7-lc25-q65-room"] = wrap(520, 236, `
    <rect width="520" height="236" rx="14" fill="#fffbeb" stroke="#cbd5e1" stroke-width="1.6"/>
    <rect x="0" y="186" width="520" height="50" fill="#fde68a"/>
    <line x1="0" y1="186" x2="520" y2="186" stroke="#d97706" stroke-width="1.5"/>
    <!-- 左上墙面：双层开放式木书架与16本竖排彩书 -->
    <rect x="18" y="20" width="128" height="66" rx="4" fill="#fef3c7" stroke="#92400e" stroke-width="1.8"/>
    <line x1="18" y1="53" x2="146" y2="53" stroke="#92400e" stroke-width="2.2"/>
    <g>
      <rect x="24" y="28" width="10" height="24" fill="#ef4444"/><rect x="36" y="31" width="9" height="21" fill="#3b82f6"/>
      <rect x="47" y="26" width="11" height="26" fill="#22c55e"/><rect x="60" y="30" width="9" height="22" fill="#f59e0b"/>
      <rect x="71" y="27" width="10" height="25" fill="#8b5cf6"/><rect x="83" y="31" width="10" height="21" fill="#06b6d4"/>
      <rect x="95" y="28" width="10" height="24" fill="#ec4899"/><rect x="108" y="30" width="9" height="22" fill="#0284c7"/>
      <rect x="120" y="27" width="11" height="25" fill="#f97316"/>
      <rect x="26" y="59" width="11" height="25" fill="#0ea5e9"/><rect x="39" y="62" width="10" height="22" fill="#84cc16"/>
      <rect x="52" y="58" width="10" height="26" fill="#f43f5e"/><rect x="65" y="61" width="10" height="23" fill="#eab308"/>
      <rect x="78" y="60" width="11" height="24" fill="#6366f1"/><rect x="93" y="62" width="10" height="22" fill="#14b8a6"/>
      <rect x="108" y="59" width="12" height="25" fill="#fb7185"/>
    </g>
    <!-- 左下：木书桌（桌上有书包+两本平放书，桌下有篮球！） -->
    <rect x="22" y="136" width="124" height="10" rx="2" fill="#d97706" stroke="#78350f" stroke-width="1.6"/>
    <rect x="26" y="146" width="40" height="22" fill="#f59e0b" stroke="#78350f" stroke-width="1.4"/>
    <circle cx="46" cy="157" r="2.8" fill="#78350f"/>
    <rect x="26" y="146" width="9" height="62" fill="#b45309" stroke="#78350f" stroke-width="1.5"/>
    <rect x="133" y="146" width="9" height="62" fill="#b45309" stroke="#78350f" stroke-width="1.5"/>
    <!-- 桌上双肩书包与两本书 -->
    <rect x="34" y="102" width="32" height="34" rx="8" fill="#3b82f6" stroke="#1e3a8a" stroke-width="1.6"/>
    <rect x="40" y="118" width="20" height="12" rx="3" fill="#60a5fa" stroke="#1e3a8a" stroke-width="1.2"/>
    <path d="M 44,102 Q 50,94 56,102" fill="none" stroke="#1e3a8a" stroke-width="2.2"/>
    <rect x="84" y="128" width="46" height="8" rx="2" fill="#22c55e" stroke="#15803d" stroke-width="1.3"/>
    <rect x="88" y="120" width="42" height="8" rx="2" fill="#ef4444" stroke="#991b1b" stroke-width="1.3"/>
    <!-- 桌下地板上的篮球 -->
    <circle cx="96" cy="190" r="18" fill="#f97316" stroke="#9a3412" stroke-width="1.8"/>
    <line x1="78" y1="190" x2="114" y2="190" stroke="#7c2d12" stroke-width="1.3"/>
    <line x1="96" y1="172" x2="96" y2="208" stroke="#7c2d12" stroke-width="1.3"/>
    <path d="M 84,176 Q 94,190 84,204 M 108,176 Q 98,190 108,204" fill="none" stroke="#7c2d12" stroke-width="1.3"/>
    <!-- 正中后墙：四口之家全家福相框（爸爸、妈妈、弟弟、李华） -->
    <rect x="176" y="18" width="154" height="82" rx="5" fill="#ffffff" stroke="#92400e" stroke-width="3.5"/>
    <rect x="182" y="24" width="142" height="70" fill="#e0f2fe"/>
    <!-- 妈妈(左)、爸爸(中后)、弟弟(前中)、李华(右) -->
    <circle cx="204" cy="54" r="11" fill="#fde68a" stroke="#92400e" stroke-width="1.2"/><path d="M 192,94 Q 204,68 216,94" fill="#f472b6"/>
    <circle cx="242" cy="44" r="12" fill="#fde68a" stroke="#92400e" stroke-width="1.2"/><path d="M 226,94 Q 242,60 258,94" fill="#3b82f6"/>
    <circle cx="264" cy="64" r="9.5" fill="#fde68a" stroke="#92400e" stroke-width="1.2"/><path d="M 252,94 Q 264,74 276,94" fill="#22c55e"/>
    <circle cx="298" cy="52" r="11" fill="#fde68a" stroke="#92400e" stroke-width="1.2"/><path d="M 284,94 Q 298,66 312,94" fill="#f59e0b"/>
    <text x="253" y="34" text-anchor="middle" font-family="Arial, sans-serif" font-size="8" font-weight="700" fill="#0369a1">Family Photo</text>
    <!-- 右上墙面：篮球运动海报 -->
    <rect x="352" y="24" width="66" height="58" rx="4" fill="#fef3c7" stroke="#ea580c" stroke-width="1.8"/>
    <circle cx="385" cy="48" r="12" fill="#f97316" stroke="#9a3412" stroke-width="1.5"/>
    <line x1="373" y1="48" x2="397" y2="48" stroke="#7c2d12" stroke-width="1.2"/>
    <text x="385" y="75" text-anchor="middle" font-family="Arial, sans-serif" font-size="7.5" font-weight="800" fill="#c2410c">BASKETBALL</text>
    <!-- 中右：单人床、枕头、棉被与床尾折叠夹克 -->
    <rect x="184" y="114" width="218" height="34" rx="10" fill="#b45309" stroke="#78350f" stroke-width="1.8"/>
    <rect x="198" y="124" width="52" height="22" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.4"/>
    <rect x="180" y="142" width="226" height="58" rx="8" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
    <rect x="180" y="186" width="226" height="16" rx="3" fill="#92400e" stroke="#78350f" stroke-width="1.6"/>
    <!-- 床尾折叠的条纹夹克 -->
    <path d="M 328,144 L 392,144 L 398,176 L 322,176 Z" fill="#334155" stroke="#0f172a" stroke-width="1.5"/>
    <line x1="326" y1="158" x2="394" y2="158" stroke="#38bdf8" stroke-width="4"/>
    <line x1="360" y1="144" x2="360" y2="176" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 最右侧：床头柜、台灯与圆形闹钟 -->
    <rect x="424" y="146" width="76" height="56" rx="4" fill="#d97706" stroke="#78350f" stroke-width="1.6"/>
    <rect x="432" y="156" width="60" height="22" rx="2" fill="#f59e0b" stroke="#78350f" stroke-width="1.3"/>
    <circle cx="462" cy="167" r="2.8" fill="#78350f"/>
    <!-- 台灯 -->
    <polygon points="434,122 458,122 453,104 439,104" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5"/>
    <line x1="446" y1="122" x2="446" y2="144" stroke="#475569" stroke-width="3"/>
    <rect x="438" y="142" width="16" height="4" rx="2" fill="#334155"/>
    <!-- 小闹钟 -->
    <circle cx="480" cy="134" r="11" fill="#ffffff" stroke="#ef4444" stroke-width="2.2"/>
    <line x1="480" y1="134" x2="480" y2="127" stroke="#0f172a" stroke-width="1.6"/>
    <line x1="480" y1="134" x2="486" y2="134" stroke="#0f172a" stroke-width="1.4"/>
  `);
})();
