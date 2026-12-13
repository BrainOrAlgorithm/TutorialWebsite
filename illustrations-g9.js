/**
 * 泉城学库 · 九年级真题看图题与阅读科普插画专属矢量库（无水印 1:1 重绘版）
 * 严格还原 2026 年济南市市中区九年级期中英语真题：航天育种小册子、社会惰化拔河图及情境运用 Q76-Q80 实景图
 */
(function () {
  const I = (window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {});
  let g9Seq = 0;

  function svgWrap(body, bgTop, bgBot, vb) {
    const viewBox = vb || "0 0 360 230";
    const [w, h] = viewBox.split(" ").slice(2);
    const gid = "g9bg_" + (++g9Seq);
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

  // ==================== 1. 阅读理解 A 篇：中国航天育种科普小册子（1:1 还原原卷第 3 页） ====================
  I["poster-9-sz-space"] = svgWrap(`
    <defs>
      <marker id="spArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M0 1 L9 5 L0 9 Z" fill="#0369a1"/>
      </marker>
    </defs>
    <!-- 顶部深空徽标条 -->
    <rect x="14" y="12" width="512" height="30" rx="8" fill="#0f172a"/>
    <text x="270" y="31" text-anchor="middle" font-family="Arial, Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#ffffff">🚀 CHINA'S SPACE FARMING · MINI BOOK (航天育种流程图)</text>

    <!-- 上半部：6 步航天育种 U 形循环流程图 -->
    <rect x="14" y="48" width="512" height="122" rx="10" fill="#ffffff" stroke="#bae6fd" stroke-width="1.6"/>

    <!-- 第1步：种子 -->
    <g transform="translate(36,58)">
      <circle cx="24" cy="20" r="17" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
      <ellipse cx="18" cy="18" rx="3.2" ry="5" transform="rotate(-25 18 18)" fill="#92400e"/>
      <ellipse cx="29" cy="17" rx="3.2" ry="5" transform="rotate(20 29 17)" fill="#b45309"/>
      <ellipse cx="24" cy="26" rx="3.2" ry="5" transform="rotate(-10 24 26)" fill="#78350f"/>
    </g>
    <line x1="84" y1="78" x2="122" y2="78" stroke="#0369a1" stroke-width="2" marker-end="url(#spArr)"/>

    <!-- 第2步：火箭送种子上太空 -->
    <g transform="translate(130,56)">
      <g transform="translate(22,22) rotate(40)">
        <path d="M0,-16 C7,-8 7,8 4,14 L-4,14 C-7,8 -7,-8 0,-16 Z" fill="#ef4444" stroke="#991b1b" stroke-width="1.5"/>
        <circle cx="0" cy="-3" r="3" fill="#e0f2fe"/>
        <polygon points="-5,8 -10,15 -4,14" fill="#3b82f6"/>
        <polygon points="5,8 10,15 4,14" fill="#3b82f6"/>
        <path d="M-3,15 L0,21 L3,15 Z" fill="#facc15"/>
      </g>
    </g>
    <text x="128" y="102" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="700" fill="#0f172a">Send the seeds into space</text>
    <line x1="184" y1="78" x2="232" y2="78" stroke="#0369a1" stroke-width="2" marker-end="url(#spArr)"/>

    <!-- 第3步：太空空间站停留 -->
    <g transform="translate(244,58)">
      <rect x="18" y="12" width="24" height="14" rx="4" fill="#334155"/>
      <rect x="2" y="14" width="14" height="10" rx="2" fill="#0284c7"/>
      <rect x="44" y="14" width="14" height="10" rx="2" fill="#0284c7"/>
      <circle cx="30" cy="19" r="3.5" fill="#bae6fd"/>
    </g>
    <text x="274" y="102" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="700" fill="#0f172a">Stay in space</text>
    <line x1="312" y1="78" x2="366" y2="78" stroke="#0369a1" stroke-width="2" marker-end="url(#spArr)"/>

    <!-- 第4步：太空环境基因突变 -->
    <g transform="translate(382,58)">
      <path d="M24 6 A14 14 0 1 0 38 28 A11 11 0 1 1 24 6 Z" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>
      <circle cx="36" cy="12" r="2.2" fill="#0284c7"/><circle cx="10" cy="10" r="1.8" fill="#0284c7"/>
    </g>
    <text x="348" y="119" text-anchor="middle" font-family="Arial, Microsoft YaHei, sans-serif" font-size="9.5" font-weight="700" fill="#b45309">Genes(基因) change suddenly</text>
    <line x1="408" y1="96" x2="408" y2="124" stroke="#0369a1" stroke-width="2" marker-end="url(#spArr)"/>

    <!-- 第5步：DNA 双螺旋 -->
    <g transform="translate(396,128)">
      <path d="M4,2 C18,8 18,16 4,22 C18,28 18,32 4,36" fill="none" stroke="#6366f1" stroke-width="2.4"/>
      <path d="M20,2 C6,8 6,16 20,22 C6,28 6,32 20,36" fill="none" stroke="#0284c7" stroke-width="2.4"/>
      <line x1="6" y1="7" x2="18" y2="7" stroke="#94a3b8" stroke-width="1.5"/>
      <line x1="6" y1="19" x2="18" y2="19" stroke="#94a3b8" stroke-width="1.5"/>
      <line x1="6" y1="31" x2="18" y2="31" stroke="#94a3b8" stroke-width="1.5"/>
    </g>
    <line x1="386" y1="146" x2="322" y2="146" stroke="#0369a1" stroke-width="2" marker-end="url(#spArr)"/>

    <!-- 第6步：筛选良种试管 -->
    <g transform="translate(274,126)">
      <rect x="10" y="6" width="14" height="30" rx="7" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <rect x="8" y="3" width="18" height="5" rx="2" fill="#0284c7"/>
      <circle cx="17" cy="24" r="2.5" fill="#16a34a"/><circle cx="15" cy="30" r="2.5" fill="#16a34a"/>
    </g>
    <text x="282" y="122" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.2" font-weight="700" fill="#0f172a">Choose well-changed seeds</text>
    <line x1="264" y1="146" x2="188" y2="146" stroke="#0369a1" stroke-width="2" marker-end="url(#spArr)"/>

    <!-- 第7步：地面精心培育种植 -->
    <g transform="translate(116,124)">
      <rect x="4" y="24" width="52" height="14" rx="4" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.5"/>
      <path d="M18 24 Q18 12 10 10 Q18 8 22 18" fill="#22c55e"/>
      <path d="M22 24 Q24 10 34 10 Q28 18 24 24" fill="#16a34a"/>
      <path d="M40 24 Q42 12 50 12 Q46 20 42 24" fill="#22c55e"/>
    </g>
    <text x="122" y="120" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.2" font-weight="700" fill="#15803d">Plant and take good care of them</text>

    <!-- 中部：7 种太空作物图鉴 -->
    <rect x="14" y="176" width="512" height="72" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="270" y="193" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">What kinds of seeds have been taken into space?</text>
    <g transform="translate(24,202)" font-family="Arial, sans-serif" font-size="10" font-weight="700" fill="#334155">
      <!-- Rose -->
      <g transform="translate(0,0)"><circle cx="28" cy="14" r="10" fill="#fb7185"/><circle cx="28" cy="14" r="5" fill="#e11d48"/><line x1="28" y1="24" x2="28" y2="30" stroke="#16a34a" stroke-width="2.5"/><text x="28" y="41" text-anchor="middle">Rose</text></g>
      <!-- Pu'er tea -->
      <g transform="translate(70,0)"><ellipse cx="22" cy="16" rx="9" ry="5" transform="rotate(-30 22 16)" fill="#16a34a"/><ellipse cx="34" cy="16" rx="9" ry="5" transform="rotate(30 34 16)" fill="#22c55e"/><text x="28" y="41" text-anchor="middle">Pu'er tea</text></g>
      <!-- Mushroom -->
      <g transform="translate(144,0)"><path d="M14 18 C14 5, 42 5, 42 18 Z" fill="#b45309"/><rect x="23" y="18" width="10" height="10" rx="3" fill="#fef3c7" stroke="#92400e" stroke-width="1.4"/><text x="28" y="41" text-anchor="middle">Mushroom</text></g>
      <!-- Eggplant -->
      <g transform="translate(218,0)"><ellipse cx="28" cy="17" rx="11" ry="7" transform="rotate(-35 28 17)" fill="#7e22ce"/><path d="M33 8 L38 12 L34 14 Z" fill="#16a34a"/><text x="28" y="41" text-anchor="middle">Eggplant</text></g>
      <!-- Ginseng -->
      <g transform="translate(290,0)"><path d="M28 8 L28 22 M28 16 L21 26 M28 16 L35 26" stroke="#d97706" stroke-width="3.2" stroke-linecap="round"/><circle cx="24" cy="7" r="3" fill="#16a34a"/><circle cx="32" cy="7" r="3" fill="#16a34a"/><text x="28" y="41" text-anchor="middle">Ginseng</text></g>
      <!-- Olive -->
      <g transform="translate(362,0)"><ellipse cx="23" cy="18" rx="6" ry="8" fill="#65a30d"/><ellipse cx="35" cy="16" rx="6" ry="8" fill="#4d7c0f"/><text x="28" y="41" text-anchor="middle">Olive</text></g>
      <!-- Chilli -->
      <g transform="translate(432,0)"><path d="M34 9 Q36 22 18 26 Q24 18 29 9 Z" fill="#dc2626"/><path d="M31 9 L35 5" stroke="#16a34a" stroke-width="2.5" stroke-linecap="round"/><text x="28" y="41" text-anchor="middle">Chilli</text></g>
    </g>

    <!-- 底部：中国航天育种三大成就数字条 -->
    <g transform="translate(14,254)">
      <rect x="0" y="0" width="164" height="44" rx="9" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>
      <text x="82" y="20" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="800" fill="#1d4ed8">30+ Times</text>
      <text x="82" y="36" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10" font-weight="700" fill="#1e40af">送种入太空超30次</text>

      <rect x="174" y="0" width="164" height="44" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
      <text x="256" y="20" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="800" fill="#15803d">700+ Crops</text>
      <text x="256" y="36" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10" font-weight="700" fill="#166534">培育超700种作物（全球第一）</text>

      <rect x="348" y="0" width="164" height="44" rx="9" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
      <text x="430" y="20" text-anchor="middle" font-family="Arial, sans-serif" font-size="14.5" font-weight="800" fill="#b45309">200B+ Yuan</text>
      <text x="430" y="36" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10" font-weight="700" fill="#92400e">创造经济收益超2000亿元</text>
    </g>
  `, "#f0f9ff", "#e0f2fe", "0 0 540 310");

  // ==================== 2. 阅读理解 D 篇：社会惰化效应拔河对比图（1:1 还原原卷第 5 页） ====================
  I["ill-9-sz-tugofwar"] = svgWrap(`
    <text x="270" y="26" text-anchor="middle" font-family="Arial, Microsoft YaHei, sans-serif" font-size="14" font-weight="800" fill="#1e293b">Group Laziness Effect · Rope-Pulling Experiment</text>
    <!-- 地面与中线 -->
    <rect x="16" y="176" width="508" height="12" rx="6" fill="#cbd5e1"/>
    <line x1="270" y1="42" x2="270" y2="188" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4"/>
    <!-- 拔河大绳 -->
    <line x1="42" y1="128" x2="496" y2="128" stroke="#b45309" stroke-width="6.5" stroke-linecap="round"/>
    <polygon points="270,128 263,144 277,144" fill="#ef4444"/>

    <!-- 左侧：多人团队（松散划水，打哈欠、听歌、走神） -->
    <g transform="translate(26,64)">
      <rect x="0" y="-14" width="214" height="22" rx="11" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.4"/>
      <text x="107" y="1" text-anchor="middle" font-family="Arial, Microsoft YaHei, sans-serif" font-size="10.5" font-weight="700" fill="#475569">Big Team: Less Effort Per Person</text>
      <!-- 队员1（打瞌睡 zzz） -->
      <circle cx="34" cy="40" r="13" fill="#fed7aa"/><rect x="23" y="54" width="22" height="34" rx="7" fill="#64748b"/>
      <line x1="28" y1="88" x2="25" y2="112" stroke="#334155" stroke-width="5.5" stroke-linecap="round"/><line x1="40" y1="88" x2="43" y2="112" stroke="#334155" stroke-width="5.5" stroke-linecap="round"/>
      <text x="18" y="24" font-family="Arial, sans-serif" font-size="11" font-weight="800" fill="#64748b">zzz</text>
      <!-- 队员2（旁观聊天） -->
      <circle cx="78" cy="42" r="13" fill="#fed7aa"/><rect x="67" y="56" width="22" height="32" rx="7" fill="#94a3b8"/>
      <line x1="72" y1="88" x2="70" y2="112" stroke="#334155" stroke-width="5.5" stroke-linecap="round"/><line x1="84" y1="88" x2="86" y2="112" stroke="#334155" stroke-width="5.5" stroke-linecap="round"/>
      <!-- 队员3（吹口哨音符） -->
      <circle cx="122" cy="40" r="13" fill="#fed7aa"/><rect x="111" y="54" width="22" height="34" rx="7" fill="#64748b"/>
      <line x1="116" y1="88" x2="114" y2="112" stroke="#334155" stroke-width="5.5" stroke-linecap="round"/><line x1="128" y1="88" x2="130" y2="112" stroke="#334155" stroke-width="5.5" stroke-linecap="round"/>
      <text x="128" y="24" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#0284c7">♪</text>
      <!-- 队员4（摸鱼） -->
      <circle cx="166" cy="42" r="13" fill="#fed7aa"/><rect x="155" y="56" width="22" height="32" rx="7" fill="#94a3b8"/>
      <line x1="160" y1="88" x2="158" y2="112" stroke="#334155" stroke-width="5.5" stroke-linecap="round"/><line x1="172" y1="88" x2="174" y2="112" stroke="#334155" stroke-width="5.5" stroke-linecap="round"/>
      <!-- 队员5（前排略微拉绳） -->
      <circle cx="204" cy="44" r="12" fill="#fed7aa"/><rect x="194" y="57" width="20" height="31" rx="7" fill="#475569"/>
      <line x1="199" y1="88" x2="196" y2="112" stroke="#334155" stroke-width="5.5" stroke-linecap="round"/><line x1="209" y1="88" x2="212" y2="112" stroke="#334155" stroke-width="5.5" stroke-linecap="round"/>
    </g>

    <!-- 中央 VS 徽章 -->
    <circle cx="270" cy="96" r="22" fill="#ef4444" stroke="#ffffff" stroke-width="3"/>
    <text x="270" y="102" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="900" fill="#ffffff">VS</text>

    <!-- 右侧：单人全力拉绳（能量四射、全力以赴） -->
    <g transform="translate(310,64)">
      <rect x="6" y="-14" width="204" height="22" rx="11" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>
      <text x="108" y="1" text-anchor="middle" font-family="Arial, Microsoft YaHei, sans-serif" font-size="10.5" font-weight="700" fill="#1d4ed8">Pulling Alone: 100% Full Effort!</text>
      <!-- 后仰发力的单人身影 -->
      <g transform="translate(88,24) rotate(18)">
        <circle cx="24" cy="16" r="15" fill="#fed7aa"/>
        <path d="M10 12 C12 -2, 36 -2, 38 12 Z" fill="#0f172a"/>
        <circle cx="19" cy="16" r="2.2" fill="#0f172a"/><circle cx="28" cy="16" r="2.2" fill="#0f172a"/>
        <path d="M19 24 Q24 21 29 24" fill="none" stroke="#9a3412" stroke-width="2" stroke-linecap="round"/>
        <rect x="11" y="33" width="26" height="38" rx="9" fill="#2563eb"/>
        <!-- 双手紧抓大绳 -->
        <line x1="14" y1="44" x2="-16" y2="48" stroke="#fed7aa" stroke-width="8" stroke-linecap="round"/>
        <!-- 双腿蹬地发力 -->
        <line x1="18" y1="70" x2="2" y2="96" stroke="#1e3a8a" stroke-width="7" stroke-linecap="round"/>
        <line x1="30" y1="70" x2="22" y2="96" stroke="#1e3a8a" stroke-width="7" stroke-linecap="round"/>
      </g>
      <!-- 汗珠与全力能量星芒 -->
      <path d="M146 32 L162 24 M152 46 L170 46 M146 60 L162 68" stroke="#f59e0b" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="80" cy="30" r="3.5" fill="#38bdf8"/><circle cx="72" cy="40" r="2.5" fill="#38bdf8"/>
      <polygon points="178,34 181,41 188,41 182,45 184,52 178,48 172,52 174,45 168,41 175,41" fill="#f59e0b"/>
    </g>
  `, "#f8fafc", "#f1f5f9", "0 0 540 202");

  // ==================== 3. 市中区九年级期中情境运用（Q76-Q80） ====================

  // Q76: 看英文电影并跟读对话学英语
  I["shizhong9-76"] = svgWrap(`
    <!-- 书桌 -->
    <rect x="24" y="168" width="312" height="16" rx="4" fill="#cbd5e1" stroke="#64748b" stroke-width="1.8"/>
    <rect x="44" y="184" width="272" height="32" fill="#e2e8f0"/>
    <!-- 笔记本电脑播放英文电影 -->
    <g transform="translate(182,78)">
      <rect x="0" y="0" width="134" height="82" rx="8" fill="#1e293b" stroke="#475569" stroke-width="2.5"/>
      <rect x="7" y="7" width="120" height="62" rx="4" fill="#0ea5e9"/>
      <!-- 电影画面：两位外国友人对话 -->
      <circle cx="42" cy="32" r="10" fill="#fed7aa"/><rect x="31" y="44" width="22" height="22" rx="5" fill="#f97316"/>
      <circle cx="92" cy="32" r="10" fill="#fde68a"/><rect x="81" y="44" width="22" height="22" rx="5" fill="#6366f1"/>
      <rect x="18" y="54" width="98" height="12" rx="4" fill="#0f172a" opacity="0.82"/>
      <text x="67" y="63" text-anchor="middle" font-family="Arial, sans-serif" font-size="8.2" font-weight="700" fill="#fde047">"Hello! How are you?"</text>
      <polygon points="-10,82 144,82 138,90 -4,90" fill="#64748b"/>
      <rect x="34" y="-14" width="66" height="16" rx="8" fill="#ef4444"/>
      <text x="67" y="-3" text-anchor="middle" font-family="Arial, sans-serif" font-size="9" font-weight="800" fill="#ffffff">ENGLISH FILM</text>
    </g>
    <!-- 戴耳机的学生在跟读英语 -->
    <g transform="translate(46,48)">
      <!-- 耳机头梁 -->
      <path d="M22 44 C22 10, 78 10, 78 44" fill="none" stroke="#1e293b" stroke-width="5.5"/>
      <rect x="15" y="38" width="10" height="20" rx="4" fill="#2563eb"/>
      <rect x="75" y="38" width="10" height="20" rx="4" fill="#2563eb"/>
      <circle cx="50" cy="46" r="24" fill="#fed7aa"/>
      <path d="M26 42 C28 18, 72 18, 74 42 C64 32, 36 32, 26 42 Z" fill="#1e293b"/>
      <circle cx="43" cy="46" r="2.6" fill="#0f172a"/><circle cx="59" cy="46" r="2.6" fill="#0f172a"/>
      <ellipse cx="52" cy="57" rx="5.5" ry="4" fill="#ef4444"/>
      <rect x="24" y="72" width="52" height="48" rx="14" fill="#3b82f6"/>
      <!-- 英语课本 -->
      <rect x="86" y="102" width="42" height="18" rx="3" fill="#ffffff" stroke="#0284c7" stroke-width="1.8"/>
      <text x="107" y="114" text-anchor="middle" font-family="Arial, sans-serif" font-size="8.5" font-weight="800" fill="#0369a1">English</text>
    </g>
    <!-- 跟读气泡 -->
    <rect x="112" y="22" width="106" height="28" rx="14" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
    <text x="165" y="40" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="800" fill="#0369a1">🗣️ Repeat!</text>
  `, "#eff6ff", "#dbeafe");

  // Q77: 手机碰一下 / 扫码移动支付
  I["shizhong9-77"] = svgWrap(`
    <!-- 收银台底座 -->
    <rect x="20" y="178" width="320" height="24" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
    <!-- 左侧收银扫码立牌 -->
    <g transform="translate(46,42)">
      <rect x="0" y="0" width="124" height="136" rx="12" fill="#0284c7" stroke="#0369a1" stroke-width="2.5"/>
      <rect x="14" y="12" width="96" height="22" rx="6" fill="#38bdf8"/>
      <text x="62" y="27" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#ffffff">手机碰一下 支付</text>
      <!-- 二维码方块 -->
      <rect x="28" y="42" width="68" height="68" rx="8" fill="#ffffff"/>
      <g fill="#0f172a">
        <rect x="36" y="50" width="16" height="16" rx="2"/><rect x="40" y="54" width="8" height="8" fill="#ffffff"/><rect x="42" y="56" width="4" height="4"/>
        <rect x="72" y="50" width="16" height="16" rx="2"/><rect x="76" y="54" width="8" height="8" fill="#ffffff"/><rect x="78" y="56" width="4" height="4"/>
        <rect x="36" y="86" width="16" height="16" rx="2"/><rect x="40" y="90" width="8" height="8" fill="#ffffff"/><rect x="42" y="92" width="4" height="4"/>
        <rect x="58" y="54" width="6" height="6"/><rect x="58" y="66" width="10" height="10" rx="2" fill="#0284c7"/>
        <rect x="74" y="74" width="12" height="8"/><rect x="58" y="88" width="8" height="12"/><rect x="74" y="90" width="12" height="10"/>
      </g>
      <text x="62" y="126" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="700" fill="#e0f2fe">扫码 / 碰一碰支付</text>
    </g>
    <!-- 感应波纹 -->
    <path d="M180 96 Q190 108 180 120 M190 88 Q204 108 190 128" fill="none" stroke="#16a34a" stroke-width="3" stroke-linecap="round"/>
    <!-- 右侧手持智能手机支付 -->
    <g transform="translate(212,48) rotate(-10)">
      <rect x="0" y="0" width="76" height="130" rx="14" fill="#1e293b" stroke="#0f172a" stroke-width="2.5"/>
      <rect x="6" y="10" width="64" height="106" rx="8" fill="#f0fdf4"/>
      <circle cx="38" cy="48" r="20" fill="#22c55e"/>
      <path d="M28 48 L35 55 L49 41" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="38" y="86" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="800" fill="#15803d">¥ 28.00</text>
      <text x="38" y="104" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10" font-weight="700" fill="#166534">手机支付成功</text>
    </g>
    <!-- 托举手部 -->
    <path d="M278 134 C306 138, 316 164, 304 186 L256 186 L262 152 Z" fill="#fed7aa" stroke="#ea580c" stroke-width="1.6"/>
  `, "#f0fdf4", "#dcfce7");

  // Q78: 对比图——左“过去”坐公交车 vs 右“现在”坐地铁
  I["shizhong9-78"] = svgWrap(`
    <!-- 左侧：过去 · 公交车 -->
    <g transform="translate(14,16)">
      <rect x="0" y="0" width="160" height="198" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <rect x="40" y="10" width="80" height="24" rx="12" fill="#d97706"/>
      <text x="80" y="26" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12.5" font-weight="800" fill="#ffffff">过去</text>
      <!-- 道路 -->
      <rect x="6" y="156" width="148" height="32" rx="6" fill="#94a3b8"/>
      <line x1="16" y1="172" x2="144" y2="172" stroke="#ffffff" stroke-width="2" stroke-dasharray="10 8"/>
      <!-- 老式公交车 -->
      <rect x="16" y="66" width="128" height="74" rx="10" fill="#16a34a" stroke="#14532d" stroke-width="2.2"/>
      <rect x="16" y="108" width="128" height="12" fill="#facc15"/>
      <rect x="26" y="76" width="24" height="24" rx="3" fill="#e0f2fe" stroke="#14532d" stroke-width="1.4"/>
      <rect x="56" y="76" width="24" height="24" rx="3" fill="#e0f2fe" stroke="#14532d" stroke-width="1.4"/>
      <rect x="86" y="76" width="24" height="24" rx="3" fill="#e0f2fe" stroke="#14532d" stroke-width="1.4"/>
      <rect x="116" y="76" width="20" height="24" rx="3" fill="#bae6fd" stroke="#14532d" stroke-width="1.4"/>
      <circle cx="44" cy="144" r="12" fill="#1e293b"/><circle cx="44" cy="144" r="5" fill="#cbd5e1"/>
      <circle cx="116" cy="144" r="12" fill="#1e293b"/><circle cx="116" cy="144" r="5" fill="#cbd5e1"/>
      <text x="80" y="56" text-anchor="middle" font-family="Arial, Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#92400e">BUS · 公交车</text>
    </g>

    <!-- 中间演变箭头 -->
    <circle cx="180" cy="115" r="14" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
    <path d="M174 115 H186 M182 110 L187 115 L182 120" fill="none" stroke="#0284c7" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- 右侧：现在 · 地铁 -->
    <g transform="translate(186,16)">
      <rect x="0" y="0" width="160" height="198" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <rect x="40" y="10" width="80" height="24" rx="12" fill="#0284c7"/>
      <text x="80" y="26" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12.5" font-weight="800" fill="#ffffff">现在</text>
      <!-- 地铁轨道站台 -->
      <rect x="6" y="154" width="148" height="34" rx="6" fill="#cbd5e1"/>
      <rect x="6" y="154" width="148" height="5" fill="#facc15"/>
      <!-- 现代流线型地铁列车 -->
      <path d="M16 74 Q16 62 34 62 H134 Q148 62 148 80 V138 H16 Z" fill="#ffffff" stroke="#0369a1" stroke-width="2.2"/>
      <rect x="16" y="106" width="132" height="10" fill="#0284c7"/>
      <path d="M24 72 H46 V98 H22 Z" fill="#0f172a"/>
      <rect x="54" y="72" width="24" height="26" rx="4" fill="#7dd3fc" stroke="#0369a1" stroke-width="1.4"/>
      <rect x="84" y="72" width="24" height="26" rx="4" fill="#7dd3fc" stroke="#0369a1" stroke-width="1.4"/>
      <rect x="114" y="72" width="24" height="26" rx="4" fill="#7dd3fc" stroke="#0369a1" stroke-width="1.4"/>
      <circle cx="28" cy="126" r="4" fill="#fde047"/>
      <text x="80" y="54" text-anchor="middle" font-family="Arial, Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#0369a1">SUBWAY · 地铁</text>
    </g>
  `, "#f8fafc", "#f1f5f9");

  // Q79: 女孩 Amanda 正在查字典（look them up in a dictionary）
  I["shizhong9-79"] = svgWrap(`
    <!-- 书桌 -->
    <rect x="24" y="162" width="312" height="16" rx="4" fill="#d97706"/>
    <rect x="38" y="178" width="284" height="38" fill="#fef3c7"/>
    <!-- 女孩 Amanda -->
    <g transform="translate(76,30)">
      <circle cx="56" cy="40" r="25" fill="#fed7aa"/>
      <path d="M28 48 C28 10, 84 10, 84 48 L88 86 L74 74 L74 36 C64 26, 48 26, 38 36 L38 74 L24 86 Z" fill="#1e293b"/>
      <circle cx="48" cy="42" r="2.6" fill="#0f172a"/><circle cx="64" cy="42" r="2.6" fill="#0f172a"/>
      <path d="M50 52 Q56 56 62 52" fill="none" stroke="#9a3412" stroke-width="2" stroke-linecap="round"/>
      <path d="M30 74 Q56 66 82 74 L90 132 L22 132 Z" fill="#ec4899"/>
      <!-- 指向词典的手臂 -->
      <path d="M76 92 Q108 102 126 126" fill="none" stroke="#ec4899" stroke-width="11" stroke-linecap="round"/>
      <circle cx="128" cy="128" r="6.5" fill="#fed7aa"/>
    </g>
    <!-- 桌面摊开的厚重英汉词典 -->
    <g transform="translate(174,104)">
      <path d="M6 16 Q44 6 76 18 Q108 6 146 16 L150 58 Q108 50 76 60 Q44 50 2 58 Z" fill="#ffffff" stroke="#1d4ed8" stroke-width="2.5"/>
      <line x1="76" y1="18" x2="76" y2="60" stroke="#94a3b8" stroke-width="2"/>
      <!-- 词条横线与 A-Z 标识 -->
      <text x="40" y="34" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="800" fill="#1d4ed8">A — Z</text>
      <line x1="18" y1="42" x2="62" y2="42" stroke="#94a3b8" stroke-width="2"/>
      <line x1="18" y1="49" x2="54" y2="49" stroke="#cbd5e1" stroke-width="2"/>
      <text x="112" y="34" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="800" fill="#0369a1">DICTIONARY</text>
      <line x1="88" y1="42" x2="134" y2="42" stroke="#94a3b8" stroke-width="2"/>
      <line x1="88" y1="49" x2="128" y2="49" stroke="#cbd5e1" stroke-width="2"/>
    </g>
    <!-- 放大镜查词图标 -->
    <g transform="translate(274,34)">
      <circle cx="24" cy="24" r="18" fill="#ffffff" stroke="#2563eb" stroke-width="3.5"/>
      <line x1="37" y1="37" x2="50" y2="50" stroke="#1e3a8a" stroke-width="5.5" stroke-linecap="round"/>
      <text x="24" y="29" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#2563eb">Aa</text>
    </g>
    <!-- 姓名牌 Amanda -->
    <rect x="22" y="182" width="88" height="28" rx="14" fill="#ffffff" stroke="#db2777" stroke-width="2"/>
    <text x="66" y="201" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="700" fill="#be185d">Amanda</text>
  `, "#fdf2f8", "#fce7f3");

  // Q80: 1839 年老式三脚架照相机
  I["shizhong9-80"] = svgWrap(`
    <ellipse cx="180" cy="208" rx="92" ry="10" fill="#cbd5e1" opacity="0.7"/>
    <!-- 木质三脚架 -->
    <line x1="176" y1="138" x2="112" y2="206" stroke="#78350f" stroke-width="8" stroke-linecap="round"/>
    <line x1="184" y1="138" x2="248" y2="206" stroke="#78350f" stroke-width="8" stroke-linecap="round"/>
    <line x1="180" y1="138" x2="180" y2="208" stroke="#92400e" stroke-width="7" stroke-linecap="round"/>
    <rect x="148" y="132" width="64" height="10" rx="3" fill="#451a03"/>
    <!-- 复古风箱式照相机机身 -->
    <g transform="translate(106,46)">
      <!-- 后部木质机身 -->
      <rect x="10" y="16" width="60" height="72" rx="6" fill="#92400e" stroke="#451a03" stroke-width="2.5"/>
      <!-- 折叠皮腔风箱 -->
      <polygon points="70,24 108,32 108,76 70,84" fill="#334155" stroke="#0f172a" stroke-width="2"/>
      <line x1="80" y1="26" x2="80" y2="82" stroke="#64748b" stroke-width="2"/>
      <line x1="90" y1="28" x2="90" y2="80" stroke="#64748b" stroke-width="2"/>
      <line x1="100" y1="30" x2="100" y2="78" stroke="#64748b" stroke-width="2"/>
      <!-- 前镜头板与黄铜大镜头 -->
      <rect x="106" y="24" width="16" height="60" rx="3" fill="#78350f" stroke="#451a03" stroke-width="2"/>
      <rect x="122" y="34" width="22" height="40" rx="4" fill="#d97706" stroke="#92400e" stroke-width="2"/>
      <ellipse cx="144" cy="54" rx="7" ry="18" fill="#0ea5e9" stroke="#1e293b" stroke-width="2.5"/>
      <ellipse cx="146" cy="48" rx="2.5" ry="6" fill="#ffffff" opacity="0.75"/>
      <!-- 顶部取景器 -->
      <rect x="30" y="6" width="26" height="12" rx="3" fill="#b45309" stroke="#451a03" stroke-width="1.8"/>
    </g>
    <!-- 年份与实物标签 -->
    <rect x="24" y="24" width="90" height="32" rx="16" fill="#ffffff" stroke="#92400e" stroke-width="2"/>
    <text x="69" y="45" text-anchor="middle" font-family="Georgia, Arial, sans-serif" font-size="16" font-weight="800" fill="#78350f">1839</text>
    <rect x="250" y="24" width="88" height="30" rx="15" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
    <text x="294" y="43" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#92400e">CAMERA</text>
  `, "#fffbeb", "#fef3c7");

  // ==================== 4. 槐荫区九年级期中英语（2026.11）：AED 原理图、Q22 贴片选项图 & Q76-Q80 情境图 ====================
  I["poster-9-hy-aed"] = svgWrap(`
    <rect x="14" y="12" width="512" height="28" rx="8" fill="#dc2626"/>
    <text x="270" y="30" text-anchor="middle" font-family="Arial, Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#ffffff">⚡ AED · Automated External Defibrillator (自动体外除颤器示意图)</text>
    <!-- 主机机身 -->
    <g transform="translate(36,56)">
      <rect x="0" y="0" width="214" height="148" rx="16" fill="#ef4444" stroke="#991b1b" stroke-width="2.5"/>
      <rect x="12" y="12" width="190" height="124" rx="10" fill="#ffffff"/>
      <!-- 顶部提手 -->
      <rect x="64" y="-12" width="86" height="14" rx="7" fill="#991b1b"/>
      <!-- 心形闪电图标 -->
      <path d="M74 44 C74 30 94 26 102 38 C110 26 130 30 130 44 C130 62 102 78 102 78 C102 78 74 62 74 44 Z" fill="#dc2626"/>
      <polygon points="104,36 94,54 103,54 98,70 112,50 103,50" fill="#facc15"/>
      <text x="102" y="96" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="900" fill="#0f172a">AED</text>
      <!-- 电源与电击按钮 -->
      <circle cx="52" cy="114" r="13" fill="#22c55e" stroke="#15803d" stroke-width="2"/>
      <text x="52" y="118" text-anchor="middle" font-family="Arial, sans-serif" font-size="9" font-weight="800" fill="#ffffff">ON</text>
      <circle cx="154" cy="114" r="14" fill="#f97316" stroke="#c2410c" stroke-width="2"/>
      <text x="154" y="118" text-anchor="middle" font-family="Arial, sans-serif" font-size="8.5" font-weight="800" fill="#ffffff">SHOCK</text>
    </g>
    <!-- 连接导线 -->
    <path d="M250 102 C288 102, 294 84, 336 84" fill="none" stroke="#334155" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M250 132 C288 132, 294 160, 336 160" fill="none" stroke="#334155" stroke-width="3.2" stroke-linecap="round"/>
    <!-- 两块电极贴片 Sticky pads -->
    <g transform="translate(336,52)">
      <rect x="0" y="0" width="166" height="62" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="2.2"/>
      <rect x="10" y="10" width="42" height="42" rx="6" fill="#dbeafe" stroke="#0284c7" stroke-width="1.6"/>
      <text x="31" y="37" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="900" fill="#1d4ed8">A</text>
      <text x="62" y="28" font-family="Arial, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">Sticky Pad A</text>
      <text x="62" y="46" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="700" fill="#0369a1">Upper-right chest (右上胸)</text>
    </g>
    <g transform="translate(336,128)">
      <rect x="0" y="0" width="166" height="62" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="2.2"/>
      <rect x="10" y="10" width="42" height="42" rx="6" fill="#dbeafe" stroke="#0284c7" stroke-width="1.6"/>
      <text x="31" y="37" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="900" fill="#1d4ed8">B</text>
      <text x="62" y="28" font-family="Arial, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">Sticky Pad B</text>
      <text x="62" y="46" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="700" fill="#0369a1">Lower-left chest (左下胸)</text>
    </g>
  `, "#fef2f2", "#fee2e2", "0 0 540 220");

  function aedBodyOpt(pad1, pad2) {
    return svgWrap(`
      <!-- 患者正面人体躯干轮廓（面对读者：左侧=患者右侧，右侧=患者左侧） -->
      <circle cx="80" cy="24" r="14" fill="#fde68a" stroke="#64748b" stroke-width="1.8"/>
      <path d="M40 50 Q80 40 120 50 L132 104 L116 106 L110 68 L108 134 L52 134 L50 68 L44 106 L28 104 Z" fill="#ffffff" stroke="#475569" stroke-width="2" stroke-linejoin="round"/>
      <text x="20" y="64" font-family="Microsoft YaHei, sans-serif" font-size="8.5" fill="#64748b">右</text>
      <text x="132" y="64" font-family="Microsoft YaHei, sans-serif" font-size="8.5" fill="#64748b">左</text>
      <!-- 电极贴片1与贴片2 -->
      <rect x="${pad1[0]}" y="${pad1[1]}" width="20" height="24" rx="4" fill="#ef4444" stroke="#991b1b" stroke-width="1.6"/>
      <text x="${pad1[0] + 10}" y="${pad1[1] + 16}" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="800" fill="#ffffff">⚡</text>
      <rect x="${pad2[0]}" y="${pad2[1]}" width="20" height="24" rx="4" fill="#ef4444" stroke="#991b1b" stroke-width="1.6"/>
      <text x="${pad2[0] + 10}" y="${pad2[1] + 16}" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="800" fill="#ffffff">⚡</text>
    `, "#f8fafc", "#f1f5f9", "0 0 160 144");
  }
  // A: 患者右上胸(读者左上) + 患者左下胸(读者右下) — 正确！
  I["opt-hy9-22-A"] = aedBodyOpt([55, 56], [85, 96]);
  // B: 均在读者左侧
  I["opt-hy9-22-B"] = aedBodyOpt([55, 56], [55, 96]);
  // C: 均在读者右侧
  I["opt-hy9-22-C"] = aedBodyOpt([85, 56], [85, 96]);
  // D: 患者左上胸(读者右上) + 患者右下胸(读者左下)
  I["opt-hy9-22-D"] = aedBodyOpt([85, 56], [55, 96]);

  // 槐荫九上 Q76: 小组讨论合作学习 (working in groups)
  I["huaiyin9-76"] = svgWrap(`
    <ellipse cx="180" cy="148" rx="92" ry="38" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
    <!-- 四位围坐讨论的同学 -->
    <g transform="translate(88,48)">
      <circle cx="24" cy="24" r="18" fill="#fed7aa"/><path d="M6 22 C8 4, 40 4, 42 22 Z" fill="#1e293b"/>
      <rect x="8" y="44" width="32" height="36" rx="10" fill="#3b82f6"/>
    </g>
    <g transform="translate(224,48)">
      <circle cx="24" cy="24" r="18" fill="#fed7aa"/><path d="M6 26 C6 4, 42 4, 42 26 L44 42 L36 36 L36 20 L12 20 L12 36 L4 42 Z" fill="#334155"/>
      <rect x="8" y="44" width="32" height="36" rx="10" fill="#ec4899"/>
    </g>
    <g transform="translate(156,34)">
      <circle cx="24" cy="24" r="18" fill="#fed7aa"/><path d="M6 22 C10 4, 38 4, 42 22 Z" fill="#0f172a"/>
      <rect x="8" y="44" width="32" height="38" rx="10" fill="#10b981"/>
    </g>
    <g transform="translate(156,144)">
      <circle cx="24" cy="22" r="17" fill="#fed7aa"/><path d="M7 20 C10 4, 38 4, 41 20 Z" fill="#475569"/>
      <rect x="6" y="40" width="36" height="30" rx="10" fill="#f59e0b"/>
    </g>
    <!-- 桌面书本与讨论气泡 -->
    <rect x="132" y="130" width="40" height="24" rx="3" fill="#ffffff" stroke="#0284c7" stroke-width="1.6"/>
    <rect x="188" y="132" width="40" height="22" rx="3" fill="#ffffff" stroke="#6366f1" stroke-width="1.6"/>
    <rect x="122" y="12" width="116" height="22" rx="11" fill="#ffffff" stroke="#0284c7" stroke-width="1.8"/>
    <text x="180" y="27" text-anchor="middle" font-family="Arial, Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#0369a1">Study Group · 小组合作</text>
  `, "#eff6ff", "#dbeafe");

  // 槐荫九上 Q77: 记笔记 / 思维导图笔记 (take notes)
  I["huaiyin9-77"] = svgWrap(`
    <g transform="translate(46,32)">
      <rect x="0" y="10" width="268" height="168" rx="12" fill="#ffffff" stroke="#0284c7" stroke-width="2.5"/>
      <line x1="134" y1="10" x2="134" y2="178" stroke="#cbd5e1" stroke-width="2"/>
      <!-- 装订环 -->
      <circle cx="134" cy="36" r="5" fill="#94a3b8"/><circle cx="134" cy="76" r="5" fill="#94a3b8"/><circle cx="134" cy="116" r="5" fill="#94a3b8"/><circle cx="134" cy="154" r="5" fill="#94a3b8"/>
      <!-- 左页：思维导图与重点 -->
      <rect x="16" y="24" width="102" height="24" rx="6" fill="#dbeafe"/>
      <text x="67" y="40" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#1d4ed8">学习笔记</text>
      <circle cx="67" cy="96" r="18" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
      <text x="67" y="100" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10" font-weight="800" fill="#92400e">核心考点</text>
      <line x1="50" y1="86" x2="28" y2="70" stroke="#0284c7" stroke-width="2"/><rect x="14" y="58" width="28" height="14" rx="4" fill="#e0f2fe"/>
      <line x1="84" y1="86" x2="106" y2="70" stroke="#0284c7" stroke-width="2"/><rect x="92" y="58" width="28" height="14" rx="4" fill="#e0f2fe"/>
      <line x1="52" y1="110" x2="32" y2="134" stroke="#10b981" stroke-width="2"/><rect x="14" y="134" width="38" height="16" rx="4" fill="#dcfce7"/>
      <line x1="82" y1="110" x2="100" y2="134" stroke="#10b981" stroke-width="2"/><rect x="82" y="134" width="38" height="16" rx="4" fill="#dcfce7"/>
      <!-- 右页：条目笔记与钢笔 -->
      <text x="150" y="38" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">记笔记 Take Notes</text>
      <line x1="150" y1="54" x2="250" y2="54" stroke="#64748b" stroke-width="2"/>
      <line x1="150" y1="74" x2="244" y2="74" stroke="#94a3b8" stroke-width="2"/>
      <line x1="150" y1="94" x2="250" y2="94" stroke="#64748b" stroke-width="2"/>
      <line x1="150" y1="114" x2="236" y2="114" stroke="#94a3b8" stroke-width="2"/>
      <line x1="150" y1="134" x2="246" y2="134" stroke="#64748b" stroke-width="2"/>
      <!-- 手写笔 -->
      <g transform="translate(214,116) rotate(32)">
        <rect x="0" y="0" width="10" height="58" rx="3" fill="#2563eb"/>
        <polygon points="0,58 10,58 5,70" fill="#f59e0b"/>
      </g>
    </g>
  `, "#f0f9ff", "#e0f2fe");

  // 槐荫九上 Q78: 阅读《史记》 (Shiji by Sima Qian)
  I["huaiyin9-78"] = svgWrap(`
    <!-- 古典书桌与少年 -->
    <rect x="24" y="176" width="312" height="18" rx="5" fill="#b45309"/>
    <g transform="translate(46,42)">
      <circle cx="52" cy="36" r="24" fill="#fed7aa"/>
      <path d="M28 34 C30 10, 74 10, 76 34 C66 24, 38 24, 28 34 Z" fill="#1e293b"/>
      <circle cx="44" cy="38" r="2.5" fill="#0f172a"/><circle cx="60" cy="38" r="2.5" fill="#0f172a"/>
      <path d="M46 48 Q52 52 58 48" fill="none" stroke="#9a3412" stroke-width="2" stroke-linecap="round"/>
      <rect x="24" y="64" width="56" height="70" rx="14" fill="#0284c7"/>
    </g>
    <!-- 线装古籍《史记》 -->
    <g transform="translate(174,40)">
      <rect x="0" y="0" width="128" height="136" rx="6" fill="#fef3c7" stroke="#92400e" stroke-width="2.5"/>
      <rect x="0" y="0" width="22" height="136" rx="4" fill="#b45309"/>
      <line x1="6" y1="26" x2="18" y2="26" stroke="#fef3c7" stroke-width="2"/>
      <line x1="6" y1="56" x2="18" y2="56" stroke="#fef3c7" stroke-width="2"/>
      <line x1="6" y1="86" x2="18" y2="86" stroke="#fef3c7" stroke-width="2"/>
      <line x1="6" y1="116" x2="18" y2="116" stroke="#fef3c7" stroke-width="2"/>
      <rect x="46" y="18" width="56" height="96" rx="4" fill="#ffffff" stroke="#92400e" stroke-width="1.8"/>
      <text x="74" y="54" text-anchor="middle" font-family="SimSun, KaiTi, serif" font-size="26" font-weight="900" fill="#78350f">史</text>
      <text x="74" y="92" text-anchor="middle" font-family="SimSun, KaiTi, serif" font-size="26" font-weight="900" fill="#78350f">记</text>
      <text x="74" y="128" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="700" fill="#92400e">司马迁 著</text>
    </g>
  `, "#fffbeb", "#fef3c7");

  // 槐荫九上 Q79: 荒山变绿山前后对比 (Before bare mountain -> Now covered with trees)
  I["huaiyin9-79"] = svgWrap(`
    <!-- 左：Before 荒山 -->
    <g transform="translate(14,16)">
      <rect x="0" y="0" width="160" height="198" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <rect x="40" y="10" width="80" height="24" rx="12" fill="#b45309"/>
      <text x="80" y="26" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="800" fill="#ffffff">Before</text>
      <polygon points="10,174 64,76 112,126 132,96 152,174" fill="#d6b48c" stroke="#92400e" stroke-width="2"/>
      <polygon points="64,76 80,110 56,112" fill="#c29a6b"/>
      <text x="80" y="191" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="700" fill="#92400e">荒芜裸露的山丘</text>
    </g>
    <circle cx="180" cy="115" r="14" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>
    <path d="M174 115 H186 M182 110 L187 115 L182 120" fill="none" stroke="#16a34a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- 右：Now 绿树成荫 -->
    <g transform="translate(186,16)">
      <rect x="0" y="0" width="160" height="198" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <rect x="40" y="10" width="80" height="24" rx="12" fill="#16a34a"/>
      <text x="80" y="26" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="800" fill="#ffffff">Now</text>
      <polygon points="10,174 64,76 112,126 132,96 152,174" fill="#4ade80" stroke="#15803d" stroke-width="2"/>
      <!-- 满山翠树 -->
      <g fill="#15803d">
        <polygon points="44,126 52,106 60,126"/><polygon points="62,114 70,92 78,114"/><polygon points="82,136 90,116 98,136"/>
        <polygon points="108,144 116,124 124,144"/><polygon points="124,126 132,104 140,126"/><polygon points="28,154 36,134 44,154"/>
        <polygon points="56,158 64,136 72,158"/><polygon points="86,162 94,142 102,162"/>
      </g>
      <text x="80" y="191" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="700" fill="#166534">绿树成荫的青山</text>
    </g>
  `, "#f0fdf4", "#dcfce7");

  // 槐荫九上 Q80: 袁隆平院士田间查看杂交水稻
  I["huaiyin9-80"] = svgWrap(`
    <!-- 金色稻田背景 -->
    <rect x="14" y="130" width="332" height="84" rx="10" fill="#fef08a"/>
    <!-- 稻穗群 -->
    <g stroke="#ca8a04" stroke-width="2.2" fill="none">
      <path d="M40 210 Q44 166 56 144"/><path d="M62 210 Q66 164 78 140"/><path d="M84 210 Q90 168 102 146"/>
      <path d="M254 210 Q250 166 238 144"/><path d="M276 210 Q272 164 260 140"/><path d="M298 210 Q294 166 282 144"/><path d="M320 210 Q314 168 302 146"/>
    </g>
    <g fill="#eab308">
      <ellipse cx="58" cy="144" rx="7" ry="3.5" transform="rotate(-25 58 144)"/><ellipse cx="80" cy="140" rx="7" ry="3.5" transform="rotate(-25 80 140)"/>
      <ellipse cx="236" cy="144" rx="7" ry="3.5" transform="rotate(25 236 144)"/><ellipse cx="258" cy="140" rx="7" ry="3.5" transform="rotate(25 258 140)"/>
      <ellipse cx="280" cy="144" rx="7" ry="3.5" transform="rotate(25 280 144)"/>
    </g>
    <!-- 袁隆平爷爷卡通敬意形象 -->
    <g transform="translate(116,32)">
      <circle cx="62" cy="36" r="24" fill="#fed7aa"/>
      <path d="M38 30 C42 10, 82 10, 86 30 C76 20, 48 20, 38 30 Z" fill="#94a3b8"/>
      <circle cx="54" cy="36" r="2.4" fill="#0f172a"/><circle cx="70" cy="36" r="2.4" fill="#0f172a"/>
      <path d="M54 47 Q62 53 70 47" fill="none" stroke="#9a3412" stroke-width="2.2" stroke-linecap="round"/>
      <!-- 格子衬衫 -->
      <rect x="34" y="64" width="56" height="72" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
      <line x1="48" y1="64" x2="48" y2="136" stroke="#bae6fd" stroke-width="1.5"/>
      <line x1="62" y1="64" x2="62" y2="136" stroke="#bae6fd" stroke-width="1.5"/>
      <line x1="76" y1="64" x2="76" y2="136" stroke="#bae6fd" stroke-width="1.5"/>
      <!-- 手捧沉甸甸稻穗 -->
      <path d="M84 90 Q106 94 114 112" fill="none" stroke="#fed7aa" stroke-width="9" stroke-linecap="round"/>
      <path d="M114 112 Q128 96 144 102" fill="none" stroke="#ca8a04" stroke-width="3.5"/>
      <ellipse cx="136" cy="100" rx="11" ry="5" fill="#eab308"/>
    </g>
    <!-- 标签 -->
    <rect x="20" y="18" width="114" height="28" rx="14" fill="#ffffff" stroke="#d97706" stroke-width="2"/>
    <text x="77" y="36" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#92400e">杂交水稻 · 水稻</text>
  `, "#fefce8", "#fef9c3");

  // ==================== 5. 东城逸家中学九上12月月考（2026.12.10）：Q35 结构图选项、Q76-80 情境图 & 写作思维导图 ====================
  function structBox(x, y, label, fill) {
    return `<rect x="${x}" y="${y}" width="22" height="16" rx="4" fill="${fill || "#e0f2fe"}" stroke="#0284c7" stroke-width="1.5"/><text x="${x + 11}" y="${y + 11.5}" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="800" fill="#0369a1">${label}</text>`;
  }
  // A: 总-分-总 P1 -> (P2,P3,P4) -> P5 (正确!)
  I["opt-yj9-35-A"] = svgWrap(`
    ${structBox(59, 10, "P1", "#dbeafe")}
    <line x1="70" y1="26" x2="26" y2="54" stroke="#475569" stroke-width="1.6"/>
    <line x1="70" y1="26" x2="70" y2="54" stroke="#475569" stroke-width="1.6"/>
    <line x1="70" y1="26" x2="114" y2="54" stroke="#475569" stroke-width="1.6"/>
    ${structBox(15, 54, "P2")}${structBox(59, 54, "P3")}${structBox(103, 54, "P4")}
    <line x1="26" y1="70" x2="70" y2="96" stroke="#475569" stroke-width="1.6"/>
    <line x1="70" y1="70" x2="70" y2="96" stroke="#475569" stroke-width="1.6"/>
    <line x1="114" y1="70" x2="70" y2="96" stroke="#475569" stroke-width="1.6"/>
    ${structBox(59, 96, "P5", "#dcfce7")}
  `, "#ffffff", "#f8fafc", "0 0 140 124");
  // B: 总-分 P1 -> (P2,P3,P4,P5)
  I["opt-yj9-35-B"] = svgWrap(`
    ${structBox(59, 14, "P1", "#dbeafe")}
    <line x1="70" y1="30" x2="20" y2="74" stroke="#475569" stroke-width="1.5"/>
    <line x1="70" y1="30" x2="53" y2="74" stroke="#475569" stroke-width="1.5"/>
    <line x1="70" y1="30" x2="87" y2="74" stroke="#475569" stroke-width="1.5"/>
    <line x1="70" y1="30" x2="120" y2="74" stroke="#475569" stroke-width="1.5"/>
    ${structBox(9, 74, "P2")}${structBox(42, 74, "P3")}${structBox(76, 74, "P4")}${structBox(109, 74, "P5")}
  `, "#ffffff", "#f8fafc", "0 0 140 124");
  // C: P1 -> P2 -> (P3,P4,P5)
  I["opt-yj9-35-C"] = svgWrap(`
    ${structBox(59, 10, "P1", "#dbeafe")}
    <line x1="70" y1="26" x2="70" y2="48" stroke="#475569" stroke-width="1.6"/>
    ${structBox(59, 48, "P2")}
    <line x1="70" y1="64" x2="26" y2="94" stroke="#475569" stroke-width="1.6"/>
    <line x1="70" y1="64" x2="70" y2="94" stroke="#475569" stroke-width="1.6"/>
    <line x1="70" y1="64" x2="114" y2="94" stroke="#475569" stroke-width="1.6"/>
    ${structBox(15, 94, "P3")}${structBox(59, 94, "P4")}${structBox(103, 94, "P5")}
  `, "#ffffff", "#f8fafc", "0 0 140 124");
  // D: 分-总 (P1,P2,P3,P4) -> P5
  I["opt-yj9-35-D"] = svgWrap(`
    ${structBox(9, 24, "P1")}${structBox(42, 24, "P2")}${structBox(76, 24, "P3")}${structBox(109, 24, "P4")}
    <line x1="20" y1="40" x2="70" y2="86" stroke="#475569" stroke-width="1.5"/>
    <line x1="53" y1="40" x2="70" y2="86" stroke="#475569" stroke-width="1.5"/>
    <line x1="87" y1="40" x2="70" y2="86" stroke="#475569" stroke-width="1.5"/>
    <line x1="120" y1="40" x2="70" y2="86" stroke="#475569" stroke-width="1.5"/>
    ${structBox(59, 86, "P5", "#dcfce7")}
  `, "#ffffff", "#f8fafc", "0 0 140 124");

  // 逸家月考 Q76: 教学楼时钟显示 8:00
  I["yijia9-76"] = svgWrap(`
    <rect x="20" y="188" width="320" height="16" rx="5" fill="#cbd5e1"/>
    <!-- 两层对称教学楼 -->
    <rect x="64" y="84" width="232" height="104" rx="4" fill="#fef3c7" stroke="#92400e" stroke-width="2.2"/>
    <polygon points="54,84 180,26 306,84" fill="#ef4444" stroke="#991b1b" stroke-width="2.2"/>
    <!-- 屋顶圆钟：8:00 -->
    <circle cx="180" cy="64" r="22" fill="#ffffff" stroke="#1e293b" stroke-width="2.5"/>
    <text x="180" y="49" text-anchor="middle" font-family="Arial, sans-serif" font-size="7.5" font-weight="800" fill="#1e293b">12</text>
    <text x="196" y="67" text-anchor="middle" font-family="Arial, sans-serif" font-size="7.5" font-weight="800" fill="#1e293b">3</text>
    <text x="180" y="83" text-anchor="middle" font-family="Arial, sans-serif" font-size="7.5" font-weight="800" fill="#1e293b">6</text>
    <text x="164" y="67" text-anchor="middle" font-family="Arial, sans-serif" font-size="7.5" font-weight="800" fill="#1e293b">9</text>
    <line x1="180" y1="64" x2="180" y2="50" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"/>
    <line x1="180" y1="64" x2="169" y2="70" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>
    <circle cx="180" cy="64" r="2.2" fill="#0f172a"/>
    <!-- 门窗 -->
    <rect x="156" y="132" width="48" height="56" rx="4" fill="#b45309"/>
    <g fill="#bae6fd" stroke="#0369a1" stroke-width="1.5">
      <rect x="82" y="100" width="28" height="24" rx="2"/><rect x="118" y="100" width="28" height="24" rx="2"/>
      <rect x="214" y="100" width="28" height="24" rx="2"/><rect x="250" y="100" width="28" height="24" rx="2"/>
      <rect x="82" y="140" width="28" height="24" rx="2"/><rect x="118" y="140" width="28" height="24" rx="2"/>
      <rect x="214" y="140" width="28" height="24" rx="2"/><rect x="250" y="140" width="28" height="24" rx="2"/>
    </g>
    <rect x="24" y="18" width="76" height="26" rx="13" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
    <text x="62" y="35" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#0369a1">8:00 AM</text>
  `, "#eff6ff", "#dbeafe");

  // 逸家月考 Q77: 六口之家合影
  I["yijia9-77"] = svgWrap(`
    <rect x="26" y="22" width="308" height="186" rx="14" fill="#ffffff" stroke="#f59e0b" stroke-width="3"/>
    <rect x="34" y="30" width="292" height="170" rx="10" fill="#fffbeb"/>
    <!-- 6位家庭成员：爷爷、奶奶、爸爸、妈妈、哥哥、妹妹 -->
    <g transform="translate(46,66)">
      <!-- 爷爷 -->
      <circle cx="24" cy="24" r="16" fill="#fed7aa"/><path d="M10 20 C14 8, 34 8, 38 20 Z" fill="#cbd5e1"/><rect x="10" y="42" width="28" height="58" rx="8" fill="#64748b"/>
      <!-- 奶奶 -->
      <circle cx="70" cy="26" r="16" fill="#fed7aa"/><circle cx="70" cy="10" r="7" fill="#cbd5e1"/><rect x="56" y="44" width="28" height="56" rx="8" fill="#a855f7"/>
      <!-- 爸爸 -->
      <circle cx="118" cy="18" r="17" fill="#fed7aa"/><path d="M102 15 C106 2, 130 2, 134 15 Z" fill="#1e293b"/><rect x="102" y="37" width="32" height="64" rx="8" fill="#2563eb"/>
      <!-- 妈妈 -->
      <circle cx="166" cy="22" r="16" fill="#fed7aa"/><path d="M150 24 C150 4, 182 4, 182 24 L184 44 L148 44 Z" fill="#334155"/><rect x="152" y="40" width="28" height="60" rx="8" fill="#ec4899"/>
      <!-- 男孩 -->
      <circle cx="212" cy="44" r="14" fill="#fed7aa"/><path d="M198 40 C202 28, 222 28, 226 40 Z" fill="#0f172a"/><rect x="200" y="60" width="24" height="40" rx="7" fill="#10b981"/>
      <!-- 女孩 -->
      <circle cx="250" cy="48" r="13" fill="#fed7aa"/><circle cx="236" cy="44" r="5" fill="#1e293b"/><circle cx="264" cy="44" r="5" fill="#1e293b"/><rect x="239" y="63" width="22" height="37" rx="7" fill="#f97316"/>
    </g>
    <text x="180" y="191" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#b45309">温馨六口之家 · Family of 6</text>
  `, "#fef3c7", "#fde68a");

  // 逸家月考 Q78: 音乐室里拉二胡
  I["yijia9-78"] = svgWrap(`
    <!-- 音符 -->
    <text x="58" y="54" font-family="Arial, sans-serif" font-size="24" font-weight="800" fill="#6366f1">♪</text>
    <text x="276" y="48" font-family="Arial, sans-serif" font-size="28" font-weight="800" fill="#0284c7">♫</text>
    <!-- 坐凳 -->
    <rect x="128" y="166" width="64" height="10" rx="3" fill="#b45309"/>
    <line x1="138" y1="176" x2="134" y2="210" stroke="#78350f" stroke-width="5"/>
    <line x1="182" y1="176" x2="186" y2="210" stroke="#78350f" stroke-width="5"/>
    <!-- 演奏二胡的学生 -->
    <g transform="translate(114,34)">
      <circle cx="48" cy="30" r="22" fill="#fed7aa"/>
      <path d="M24 34 C24 6, 72 6, 72 34 L74 62 L64 54 L64 26 L32 26 L32 54 L22 62 Z" fill="#1e293b"/>
      <circle cx="42" cy="31" r="2.4" fill="#0f172a"/><circle cx="56" cy="31" r="2.4" fill="#0f172a"/>
      <path d="M44 41 Q49 45 54 41" fill="none" stroke="#9a3412" stroke-width="2" stroke-linecap="round"/>
      <rect x="24" y="56" width="48" height="72" rx="14" fill="#dc2626"/>
    </g>
    <!-- 二胡（琴杆、琴筒、琴弓） -->
    <line x1="192" y1="54" x2="192" y2="152" stroke="#78350f" stroke-width="5.5" stroke-linecap="round"/>
    <rect x="180" y="138" width="24" height="22" rx="4" fill="#92400e" stroke="#451a03" stroke-width="2"/>
    <line x1="190" y1="62" x2="190" y2="140" stroke="#e2e8f0" stroke-width="1.2"/>
    <line x1="194" y1="62" x2="194" y2="140" stroke="#e2e8f0" stroke-width="1.2"/>
    <!-- 水平拉动的琴弓 -->
    <line x1="162" y1="126" x2="254" y2="118" stroke="#b45309" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="164" y1="130" x2="252" y2="122" stroke="#94a3b8" stroke-width="1.2"/>
    <rect x="24" y="182" width="88" height="26" rx="13" fill="#ffffff" stroke="#dc2626" stroke-width="1.8"/>
    <text x="68" y="199" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#b91c1c">二胡 · Erhu</text>
  `, "#fdf2f8", "#fce7f3");

  // 逸家月考 Q79: 乘地铁去剧院
  I["yijia9-79"] = svgWrap(`
    <rect x="14" y="168" width="332" height="44" rx="8" fill="#cbd5e1"/>
    <rect x="14" y="168" width="332" height="6" fill="#facc15"/>
    <!-- 地铁站牌 -->
    <rect x="132" y="18" width="96" height="28" rx="6" fill="#0284c7"/>
    <text x="180" y="37" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#ffffff">🚇 地铁 Subway</text>
    <!-- 现代地铁车厢 -->
    <path d="M22 72 Q22 56 44 56 H228 V162 H22 Z" fill="#ffffff" stroke="#0369a1" stroke-width="2.5"/>
    <rect x="22" y="122" width="206" height="12" fill="#0284c7"/>
    <rect x="34" y="70" width="38" height="42" rx="5" fill="#0f172a"/>
    <rect x="84" y="70" width="44" height="42" rx="5" fill="#bae6fd" stroke="#0369a1" stroke-width="1.6"/>
    <rect x="140" y="70" width="38" height="82" rx="4" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.8"/>
    <line x1="159" y1="70" x2="159" y2="152" stroke="#0369a1" stroke-width="1.6"/>
    <rect x="190" y="70" width="28" height="42" rx="5" fill="#bae6fd" stroke="#0369a1" stroke-width="1.6"/>
    <!-- 背书包的男孩 Eric -->
    <g transform="translate(254,68)">
      <circle cx="28" cy="24" r="18" fill="#fed7aa"/><path d="M10 22 C14 4, 42 4, 46 22 Z" fill="#1e293b"/>
      <rect x="44" y="48" width="16" height="32" rx="5" fill="#f97316"/>
      <rect x="12" y="44" width="32" height="44" rx="10" fill="#3b82f6"/>
      <line x1="20" y1="88" x2="18" y2="112" stroke="#1e3a8a" stroke-width="6.5" stroke-linecap="round"/>
      <line x1="36" y1="88" x2="38" y2="112" stroke="#1e3a8a" stroke-width="6.5" stroke-linecap="round"/>
    </g>
    <rect x="256" y="182" width="66" height="24" rx="12" fill="#ffffff" stroke="#0284c7" stroke-width="1.8"/>
    <text x="289" y="198" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="800" fill="#0369a1">Eric</text>
  `, "#f0f9ff", "#e0f2fe");

  // 逸家月考 Q80: 中国传统舞狮 (lion dance)
  I["yijia9-80"] = svgWrap(`
    <rect x="16" y="186" width="328" height="18" rx="6" fill="#fde68a"/>
    <!-- 舞狮狮身与狮尾 -->
    <path d="M162 84 C216 74, 266 90, 290 124 C272 150, 214 156, 162 146 Z" fill="#ef4444" stroke="#b91c1c" stroke-width="2.5"/>
    <path d="M180 144 Q202 158 224 144 Q246 158 268 140" fill="none" stroke="#facc15" stroke-width="4"/>
    <!-- 舞狮者双腿 -->
    <rect x="116" y="148" width="14" height="38" rx="4" fill="#dc2626"/><rect x="140" y="148" width="14" height="38" rx="4" fill="#dc2626"/>
    <rect x="228" y="148" width="14" height="38" rx="4" fill="#dc2626"/><rect x="252" y="148" width="14" height="38" rx="4" fill="#dc2626"/>
    <!-- 威武喜庆狮头 -->
    <g transform="translate(64,48)">
      <circle cx="56" cy="54" r="46" fill="#f59e0b" stroke="#b91c1c" stroke-width="3"/>
      <circle cx="56" cy="54" r="36" fill="#dc2626"/>
      <circle cx="38" cy="42" r="11" fill="#ffffff"/><circle cx="38" cy="42" r="5" fill="#0f172a"/>
      <circle cx="74" cy="42" r="11" fill="#ffffff"/><circle cx="74" cy="42" r="5" fill="#0f172a"/>
      <polygon points="56,22 48,36 64,36" fill="#facc15"/>
      <path d="M32 68 Q56 86 80 68" fill="#ffffff" stroke="#991b1b" stroke-width="2.5"/>
      <circle cx="18" cy="24" r="10" fill="#facc15" stroke="#b91c1c" stroke-width="2"/>
      <circle cx="94" cy="24" r="10" fill="#facc15" stroke="#b91c1c" stroke-width="2"/>
    </g>
    <rect x="218" y="18" width="118" height="28" rx="14" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>
    <text x="277" y="36" text-anchor="middle" font-family="Arial, Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#b91c1c">舞狮 Lion Dance</text>
  `, "#fef2f2", "#fee2e2");

  // 逸家月考 写作思维导图：Teenage Sports
  I["mindmap-9-yj-sports"] = svgWrap(`
    <!-- 连接线 -->
    <line x1="270" y1="100" x2="108" y2="48" stroke="#0284c7" stroke-width="2.4"/>
    <line x1="270" y1="100" x2="102" y2="154" stroke="#0284c7" stroke-width="2.4"/>
    <line x1="270" y1="100" x2="270" y2="168" stroke="#0284c7" stroke-width="2.4"/>
    <line x1="270" y1="100" x2="432" y2="48" stroke="#0284c7" stroke-width="2.4"/>
    <line x1="270" y1="100" x2="438" y2="154" stroke="#0284c7" stroke-width="2.4"/>
    <!-- 中心主题 -->
    <rect x="190" y="72" width="160" height="54" rx="27" fill="#0284c7" stroke="#0369a1" stroke-width="2.5"/>
    <text x="270" y="96" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="900" fill="#ffffff">Teenage Sports</text>
    <text x="270" y="114" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#e0f2fe">激励青少年体育运动</text>
    <!-- 五个分支选项 -->
    <g font-family="Arial, Microsoft YaHei, sans-serif" text-anchor="middle">
      <rect x="20" y="22" width="156" height="44" rx="10" fill="#ffffff" stroke="#3b82f6" stroke-width="2"/>
      <text x="98" y="42" font-size="12.5" font-weight="800" fill="#1d4ed8">P.E. classes</text>
      <text x="98" y="58" font-size="10.5" font-weight="700" fill="#475569">体育课</text>

      <rect x="364" y="22" width="156" height="44" rx="10" fill="#ffffff" stroke="#f97316" stroke-width="2"/>
      <text x="442" y="42" font-size="12.5" font-weight="800" fill="#c2410c">Sports meetings</text>
      <text x="442" y="58" font-size="10.5" font-weight="700" fill="#475569">运动会</text>

      <rect x="18" y="138" width="168" height="44" rx="10" fill="#ffffff" stroke="#10b981" stroke-width="2"/>
      <text x="102" y="158" font-size="11.5" font-weight="800" fill="#047857">National fitness centers</text>
      <text x="102" y="174" font-size="10.5" font-weight="700" fill="#475569">全民健身中心</text>

      <rect x="206" y="148" width="128" height="44" rx="10" fill="#ffffff" stroke="#8b5cf6" stroke-width="2"/>
      <text x="270" y="168" font-size="12.5" font-weight="800" fill="#6d28d9">Jogging</text>
      <text x="270" y="184" font-size="10.5" font-weight="700" fill="#475569">慢跑</text>

      <rect x="364" y="138" width="156" height="44" rx="10" fill="#ffffff" stroke="#ef4444" stroke-width="2"/>
      <text x="442" y="158" font-size="12.5" font-weight="800" fill="#b91c1c">Ball games</text>
      <text x="442" y="174" font-size="10.5" font-weight="700" fill="#475569">球类比赛</text>
    </g>
  `, "#f0f9ff", "#e0f2fe", "0 0 540 206");

  // 映射表：将九年级英语真题大题、小题与选项精准关联到对应矢量配图
  const M = (window.JINAN_PAPER_VISUAL_MAP = window.JINAN_PAPER_VISUAL_MAP || { sections: {}, questions: {}, options: {} });
  M.options = M.options || {};
  Object.assign(M.sections, {
    "jn-9-en-shizhong-2026::sec-reading-a": "poster-9-sz-space",
    "jn-9-en-shizhong-2026::sec-reading-d": "ill-9-sz-tugofwar",
    "jn-9-en-huaiyin-2026::sec-reading-a": "poster-9-hy-aed",
    "jn-9-en-yijia-2026::sec-writing": "mindmap-9-yj-sports"
  });
  Object.assign(M.questions, {
    "jn-9-en-shizhong-2026::sec-situation::76": "shizhong9-76",
    "jn-9-en-shizhong-2026::sec-situation::77": "shizhong9-77",
    "jn-9-en-shizhong-2026::sec-situation::78": "shizhong9-78",
    "jn-9-en-shizhong-2026::sec-situation::79": "shizhong9-79",
    "jn-9-en-shizhong-2026::sec-situation::80": "shizhong9-80",
    "jn-9-en-huaiyin-2026::sec-situation::76": "huaiyin9-76",
    "jn-9-en-huaiyin-2026::sec-situation::77": "huaiyin9-77",
    "jn-9-en-huaiyin-2026::sec-situation::78": "huaiyin9-78",
    "jn-9-en-huaiyin-2026::sec-situation::79": "huaiyin9-79",
    "jn-9-en-huaiyin-2026::sec-situation::80": "huaiyin9-80",
    "jn-9-en-yijia-2026::sec-situation::76": "yijia9-76",
    "jn-9-en-yijia-2026::sec-situation::77": "yijia9-77",
    "jn-9-en-yijia-2026::sec-situation::78": "yijia9-78",
    "jn-9-en-yijia-2026::sec-situation::79": "yijia9-79",
    "jn-9-en-yijia-2026::sec-situation::80": "yijia9-80"
  });
  Object.assign(M.options, {
    "jn-9-en-huaiyin-2026::sec-reading-a::22": {
      A: "opt-hy9-22-A",
      B: "opt-hy9-22-B",
      C: "opt-hy9-22-C",
      D: "opt-hy9-22-D"
    },
    "jn-9-en-yijia-2026::sec-reading-c::35": {
      A: "opt-yj9-35-A",
      B: "opt-yj9-35-B",
      C: "opt-yj9-35-C",
      D: "opt-yj9-35-D"
    }
  });
})();