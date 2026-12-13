/**
 * 泉城学库 PRO · 2026年10月济南育英中学九年级英语期中综合模拟 1 矢量插画库（1:1 零剧透版）
 * 严格还原原卷第9页情境运用第76-80题全部5幅图示（咖啡机与女孩、费曼学习法金字塔、翻开的词典、复古相机、面条机），绝不泄题任何英文答案！
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function enWrap(w, h, bg, body) {
    return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="英语情境运用插图"><rect width="${w}" height="${h}" rx="12" fill="${bg}" stroke="#cbd5e1" stroke-width="1.5"/>${body}</svg>`;
  }

  // Q76: 厨房桌前的滴滤咖啡机、咖啡壶、微笑女孩与桌面咖啡杯（零英文剧透）
  I["en9-yy-m1-q76"] = enWrap(320, 220, "#fffbeb", `
    <!-- 厨房瓷砖背景与吊柜 -->
    <g stroke="#fde68a" stroke-width="0.9" opacity="0.7">
      <line x1="0" y1="36" x2="320" y2="36"/><line x1="0" y1="72" x2="320" y2="72"/><line x1="0" y1="108" x2="320" y2="108"/>
      <line x1="64" y1="0" x2="64" y2="140"/><line x1="128" y1="0" x2="128" y2="140"/><line x1="192" y1="0" x2="192" y2="140"/><line x1="256" y1="0" x2="256" y2="140"/>
    </g>
    <!-- 右侧小盆栽与调料架 -->
    <rect x="218" y="28" width="84" height="7" rx="3" fill="#d97706"/>
    <rect x="232" y="10" width="16" height="18" rx="3" fill="#ffffff" stroke="#92400e" stroke-width="1.2"/>
    <rect x="256" y="12" width="14" height="16" rx="3" fill="#fed7aa" stroke="#92400e" stroke-width="1.2"/>
    <ellipse cx="288" cy="116" rx="14" ry="11" fill="#16a34a"/>
    <polygon points="278,124 298,124 294,142 282,142" fill="#b45309"/>
    <!-- 微笑女孩（齐耳短发+左侧发髻） -->
    <circle cx="174" cy="76" r="26" fill="#1e293b"/>
    <circle cx="152" cy="54" r="9" fill="#1e293b"/>
    <circle cx="174" cy="80" r="20" fill="#ffedd5" stroke="#9a3412" stroke-width="1.2"/>
    <path d="M156,74 Q174,64 192,74 L192,66 Q174,56 156,66 Z" fill="#1e293b"/>
    <circle cx="167" cy="80" r="2.2" fill="#0f172a"/><circle cx="181" cy="80" r="2.2" fill="#0f172a"/>
    <path d="M167,89 Q174,95 181,89" fill="none" stroke="#c2410c" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M148,144 Q148,108 174,106 Q200,108 200,144 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="1.5"/>
    <!-- 木质餐桌 -->
    <rect x="0" y="142" width="320" height="78" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
    <!-- 左侧滴滤咖啡机与装满深色咖啡的玻璃壶 -->
    <rect x="26" y="64" width="66" height="92" rx="8" fill="#1e293b" stroke="#0f172a" stroke-width="1.6"/>
    <rect x="34" y="72" width="50" height="22" rx="4" fill="#334155"/>
    <rect x="30" y="148" width="58" height="12" rx="4" fill="#475569"/>
    <!-- 玻璃咖啡壶 -->
    <path d="M40,104 L76,104 L82,144 Q58,150 34,144 Z" fill="#e0f2fe" fill-opacity="0.7" stroke="#334155" stroke-width="1.6"/>
    <path d="M36,120 L80,120 L82,144 Q58,149 34,144 Z" fill="#451a03"/>
    <path d="M78,112 Q92,114 90,132 Q88,140 78,138" fill="none" stroke="#0f172a" stroke-width="3.2"/>
    <!-- 桌中央咖啡杯+碟+热气 -->
    <ellipse cx="166" cy="176" rx="28" ry="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.4"/>
    <path d="M148,148 L184,148 L180,174 Q166,178 152,174 Z" fill="#ffffff" stroke="#475569" stroke-width="1.6"/>
    <ellipse cx="166" cy="150" rx="16" ry="4" fill="#78350f"/>
    <path d="M184,154 Q195,155 193,165 Q191,170 182,169" fill="none" stroke="#475569" stroke-width="2.6"/>
    <path d="M158,140 Q154,132 160,126 M168,140 Q173,132 167,125" fill="none" stroke="#92400e" stroke-width="1.6" stroke-linecap="round" opacity="0.65"/>
    <!-- 右侧饼干小盘 -->
    <ellipse cx="250" cy="174" rx="28" ry="10" fill="#ffffff" stroke="#94a3b8" stroke-width="1.3"/>
    <circle cx="242" cy="171" r="7" fill="#d97706"/><circle cx="256" cy="172" r="7" fill="#b45309"/><circle cx="249" cy="166" r="6.5" fill="#f59e0b"/>
  `);

  // Q77: 费曼学习法金字塔（严格保留中文原标“费曼学习法”“75%”“90% 教授给别人”，零英文剧透！）
  I["en9-yy-m1-q77"] = enWrap(320, 220, "#ffffff", `
    <text x="160" y="24" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="16" font-weight="900" fill="#0f172a">费曼学习法</text>
    <text x="160" y="39" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="9.5" font-weight="700" fill="#64748b">学习内容平均留存率金字塔</text>
    <!-- 5层金字塔 -->
    <polygon points="160,50 132,78 188,78" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
    <polygon points="132,78 106,106 214,106 188,78" fill="#bae6fd" stroke="#0284c7" stroke-width="1.4"/>
    <polygon points="106,106 80,134 240,134 214,106" fill="#7dd3fc" stroke="#0284c7" stroke-width="1.4"/>
    <polygon points="80,134 54,162 266,162 240,134" fill="#38bdf8" stroke="#0369a1" stroke-width="1.4"/>
    <polygon points="54,162 28,194 292,194 266,162" fill="#0f172a" stroke="#0f172a" stroke-width="1.6"/>
    <!-- 层级文字 -->
    <g font-family="Microsoft YaHei, sans-serif" text-anchor="middle" font-weight="800">
      <text x="160" y="72" font-size="9.5" fill="#0369a1">听讲 5%</text>
      <text x="160" y="96" font-size="10" fill="#0369a1">阅读 10% · 视听 20%</text>
      <text x="160" y="124" font-size="10.5" fill="#0c4a6e">讨论 50%</text>
      <text x="160" y="152" font-size="11.5" fill="#ffffff">75%　实践演练</text>
      <!-- 底层重点：90% 教授给别人 -->
      <text x="82" y="183" font-family="Arial, sans-serif" font-size="16" font-weight="900" fill="#fde047">90%</text>
      <rect x="128" y="168" width="118" height="20" rx="4" fill="#dc2626"/>
      <text x="187" y="182" font-size="12" fill="#ffffff">教授给别人</text>
    </g>
    <rect x="16" y="201" width="288" height="12" rx="3" fill="#334155"/>
    <text x="160" y="210" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="8" fill="#f8fafc">以教促学 · 用自己的话向他人讲解知识</text>
  `);

  // Q78: 翻开的厚词典特写（手指指向密排词条，零英文剧透）
  I["en9-yy-m1-q78"] = enWrap(320, 220, "#f1f5f9", `
    <g transform="translate(26,22) rotate(-6 134 88)">
      <!-- 厚重书底与书页侧边 -->
      <rect x="8" y="16" width="256" height="154" rx="6" fill="#334155"/>
      <rect x="14" y="12" width="244" height="148" rx="4" fill="#e2e8f0" stroke="#64748b" stroke-width="1.2"/>
      <!-- 左右摊开页面 -->
      <path d="M20,16 Q76,6 134,18 L134,154 Q76,144 20,152 Z" fill="#ffffff" stroke="#475569" stroke-width="1.5"/>
      <path d="M134,18 Q192,6 248,16 L248,152 Q192,144 134,154 Z" fill="#ffffff" stroke="#475569" stroke-width="1.5"/>
      <!-- 词典密排双栏文字线 -->
      <g stroke="#64748b" stroke-width="2" stroke-linecap="round">
        <line x1="32" y1="30" x2="72" y2="30" stroke="#0f172a" stroke-width="3"/><line x1="32" y1="40" x2="76" y2="40"/><line x1="32" y1="48" x2="70" y2="48"/>
        <line x1="32" y1="62" x2="68" y2="62" stroke="#0f172a" stroke-width="3"/><line x1="32" y1="72" x2="76" y2="72"/><line x1="32" y1="80" x2="74" y2="80"/>
        <line x1="32" y1="96" x2="66" y2="96" stroke="#0f172a" stroke-width="3"/><line x1="32" y1="106" x2="75" y2="106"/><line x1="32" y1="114" x2="72" y2="114"/>
        <line x1="86" y1="30" x2="122" y2="30" stroke="#0f172a" stroke-width="3"/><line x1="86" y1="40" x2="124" y2="40"/><line x1="86" y1="48" x2="118" y2="48"/>
        <line x1="86" y1="66" x2="120" y2="66" stroke="#0f172a" stroke-width="3"/><line x1="86" y1="76" x2="124" y2="76"/><line x1="86" y1="84" x2="120" y2="84"/>
        <line x1="146" y1="30" x2="188" y2="30" stroke="#0f172a" stroke-width="3"/><line x1="146" y1="40" x2="190" y2="40"/><line x1="146" y1="48" x2="184" y2="48"/>
        <line x1="146" y1="66" x2="184" y2="66" stroke="#0f172a" stroke-width="3"/><line x1="146" y1="76" x2="190" y2="76"/><line x1="146" y1="84" x2="186" y2="84"/>
        <line x1="146" y1="102" x2="186" y2="102" stroke="#0f172a" stroke-width="3"/><line x1="146" y1="112" x2="190" y2="112"/>
        <line x1="202" y1="30" x2="236" y2="30" stroke="#0f172a" stroke-width="3"/><line x1="202" y1="40" x2="238" y2="40"/>
        <line x1="202" y1="66" x2="234" y2="66" stroke="#0f172a" stroke-width="3"/><line x1="202" y1="76" x2="238" y2="76"/>
      </g>
      <!-- 右页词条高亮框与查找手指 -->
      <rect x="142" y="94" width="54" height="24" rx="4" fill="#fef08a" fill-opacity="0.7" stroke="#eab308" stroke-width="1.4"/>
      <text x="48" y="138" font-family="Arial, sans-serif" font-size="10.5" font-weight="900" fill="#1e293b">A — Z</text>
      <!-- 指向词条的食指 -->
      <path d="M126,174 L148,122 Q153,112 162,116 Q168,120 162,130 L146,176 Z" fill="#fed7aa" stroke="#9a3412" stroke-width="1.6"/>
    </g>
  `);

  // Q79: 经典复古旁轴胶片相机（左前方 3/4 视角，零英文剧透）
  I["en9-yy-m1-q79"] = enWrap(320, 220, "#ffffff", `
    <g transform="translate(46,34)">
      <!-- 阴影 -->
      <ellipse cx="114" cy="152" rx="94" ry="12" fill="#e2e8f0"/>
      <!-- 顶部快门钮、取景窗凸起、闪光灯热靴、卷片旋钮 -->
      <rect x="30" y="14" width="22" height="12" rx="3" fill="#cbd5e1" stroke="#334155" stroke-width="1.6"/>
      <rect x="36" y="8" width="10" height="7" rx="2" fill="#94a3b8" stroke="#334155" stroke-width="1.4"/>
      <rect x="92" y="12" width="38" height="14" rx="3" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>
      <rect x="172" y="10" width="26" height="16" rx="4" fill="#cbd5e1" stroke="#334155" stroke-width="1.6"/>
      <!-- 相机机身（银灰顶盖 + 经典黑色蒙皮机身 + 银灰底边） -->
      <rect x="20" y="26" width="188" height="28" rx="6" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
      <rect x="20" y="50" width="188" height="86" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
      <rect x="20" y="132" width="188" height="14" rx="4" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
      <!-- 顶部取景窗与测距窗 -->
      <rect x="148" y="32" width="34" height="16" rx="3" fill="#0f172a" stroke="#475569" stroke-width="1.4"/>
      <rect x="152" y="35" width="26" height="10" rx="2" fill="#bae6fd" opacity="0.65"/>
      <circle cx="42" cy="40" r="5" fill="#dc2626"/>
      <!-- 突出圆形多层金属镀膜大镜头 -->
      <circle cx="96" cy="92" r="46" fill="#334155" stroke="#0f172a" stroke-width="2.2"/>
      <circle cx="96" cy="92" r="38" fill="#cbd5e1" stroke="#1e293b" stroke-width="2"/>
      <circle cx="96" cy="92" r="30" fill="#0f172a" stroke="#475569" stroke-width="1.8"/>
      <circle cx="96" cy="92" r="20" fill="#1e3a8a" stroke="#64748b" stroke-width="1.5"/>
      <circle cx="96" cy="92" r="10" fill="#020617"/>
      <ellipse cx="86" cy="82" rx="7" ry="4" transform="rotate(-30 86 82)" fill="#7dd3fc" opacity="0.75"/>
      <!-- 右侧握柄防滑竖纹 -->
      <g stroke="#475569" stroke-width="1.6">
        <line x1="176" y1="62" x2="176" y2="124"/><line x1="184" y1="62" x2="184" y2="124"/><line x1="192" y1="62" x2="192" y2="124"/>
      </g>
    </g>
  `);

  // Q80: 家用台式手摇面条机（正面清晰标注“面条机”，下方垂出波浪面条，右侧手摇柄，零英文剧透！）
  I["en9-yy-m1-q80"] = enWrap(320, 220, "#f8fafc", `
    <g transform="translate(52,18)">
      <!-- 底座托盘 -->
      <polygon points="18,176 176,176 196,192 4,192" fill="#cbd5e1" stroke="#334155" stroke-width="1.8"/>
      <!-- 顶部入面斗 -->
      <polygon points="48,14 146,14 156,42 38,42" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/>
      <rect x="44" y="6" width="106" height="10" rx="3" fill="#94a3b8" stroke="#334155" stroke-width="1.6"/>
      <!-- 机身主体 -->
      <rect x="34" y="42" width="126" height="84" rx="8" fill="#ffffff" stroke="#1e293b" stroke-width="2"/>
      <!-- 机身正面清晰“面条机”标识牌（严格还原原卷中文） -->
      <rect x="48" y="54" width="98" height="30" rx="5" fill="#eff6ff" stroke="#1e293b" stroke-width="1.5"/>
      <text x="97" y="75" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="16" font-weight="900" fill="#0f172a">面条机</text>
      <!-- 出面口槽 -->
      <rect x="48" y="102" width="98" height="12" rx="3" fill="#334155"/>
      <!-- 垂出的波浪面条 -->
      <g fill="none" stroke="#f59e0b" stroke-width="4.2" stroke-linecap="round">
        <path d="M58,112 Q54,132 60,150 Q64,166 58,180"/>
        <path d="M72,112 Q68,132 74,150 Q78,166 72,182"/>
        <path d="M86,112 Q82,132 88,150 Q92,166 86,184"/>
        <path d="M100,112 Q96,132 102,150 Q106,166 100,184"/>
        <path d="M114,112 Q110,132 116,150 Q120,166 114,182"/>
        <path d="M128,112 Q124,132 130,150 Q134,166 128,180"/>
      </g>
      <!-- 机身支柱 -->
      <rect x="34" y="124" width="16" height="54" fill="#94a3b8" stroke="#334155" stroke-width="1.6"/>
      <rect x="144" y="124" width="16" height="54" fill="#94a3b8" stroke="#334155" stroke-width="1.6"/>
      <!-- 右侧手摇摇柄 -->
      <rect x="160" y="74" width="34" height="10" rx="4" fill="#475569" stroke="#1e293b" stroke-width="1.4"/>
      <rect x="186" y="76" width="12" height="44" rx="5" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.5"/>
    </g>
  `);
})();
