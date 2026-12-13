/**
 * 泉城学库 PRO · 2026年10月济南泉景中学八年级上学期英语第一次学业质量调研 1:1 零剧透全彩高清矢量图库
 * 严格对照原卷第2、3、4、9、10页全部插图 1:1 精确还原：
 * - en8-qj-oct-readA（阅读A三则自然新闻配图：安徽五公岭梯田茶园、南极拉克罗港邮局企鹅、厄瓜多尔绝迹野花）
 * - en8-qj-oct-q32-a/b/c/d（阅读C第32题四幅选项人物图：用电脑/画架油画/纸上画愤怒机器人“曾”/台灯下看书）
 * - en8-qj-oct-q81~q85（情境运用五图：吹竹笛女孩、Mike8.5S/Tony8.8S/Jack9.2S短跑、Zhang Hua与Li Kai对比、喂金鱼、汽锅鸡“特别的”）
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function qjWrap(w, h, body, label) {
    const wide = w >= 480 ? ' data-wide="1"' : '';
    return `<svg viewBox="0 0 ${w} ${h}"${wide} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || '泉景八上英语配图'}"><rect width="${w}" height="${h}" rx="12" fill="#fffdf8" stroke="#cbd5e1" stroke-width="1.5"/>${body}</svg>`;
  }

  // Passage A: 3-panel Nature News Photos
  I["en8-qj-oct-readA"] = qjWrap(620, 168, `
    <!-- Panel 1: Wugongling Stepped Tea Garden -->
    <g transform="translate(14,14)">
      <rect width="188" height="140" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3"/>
      <!-- 远山与层叠曲面茶园梯田 -->
      <path d="M0,44 Q48,18 96,36 Q146,16 188,38 L188,118 L0,118 Z" fill="#15803d"/>
      <path d="M0,56 Q64,34 188,52 L188,118 L0,118 Z" fill="#16a34a"/>
      <path d="M0,72 Q86,52 188,70 L188,118 L0,118 Z" fill="#22c55e"/>
      <path d="M0,90 Q104,70 188,88 L188,118 L0,118 Z" fill="#4ade80"/>
      <g fill="none" stroke="#14532d" stroke-width="1.1" stroke-dasharray="5 3">
        <path d="M6,62 Q78,44 182,60"/><path d="M6,79 Q92,60 182,78"/><path d="M6,98 Q106,80 182,96"/>
      </g>
      <rect x="0" y="114" width="188" height="26" rx="0" fill="#14532d" fill-opacity="0.88"/>
      <text x="94" y="131" text-anchor="middle" font-family="Arial, Microsoft YaHei" font-size="10.5" font-weight="800" fill="#ffffff">Wugongling Tea Garden</text>
    </g>

    <!-- Panel 2: Port Lockroy Antarctica Post Office & Penguins -->
    <g transform="translate(216,14)">
      <rect width="188" height="140" rx="8" fill="#cbd5e1" stroke="#475569" stroke-width="1.3"/>
      <!-- 雪峰 -->
      <polygon points="0,78 46,24 94,68 136,18 188,74 188,118 0,118" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
      <polygon points="136,18 118,46 146,40 162,50" fill="#e2e8f0"/>
      <!-- 飞翔海鸟 -->
      <path d="M26,32 Q34,24 42,30 Q50,24 58,32" fill="none" stroke="#334155" stroke-width="1.6"/>
      <!-- 极地木屋邮局 -->
      <polygon points="108,68 144,50 180,68" fill="#991b1b" stroke="#450a0a" stroke-width="1.2"/>
      <rect x="114" y="68" width="60" height="32" fill="#78350f" stroke="#451a03" stroke-width="1.2"/>
      <rect x="122" y="76" width="12" height="10" fill="#fef08a"/><rect x="142" y="76" width="12" height="10" fill="#fef08a"/>
      <rect x="158" y="80" width="10" height="20" fill="#451a03"/>
      <!-- 雪地与企鹅群 -->
      <path d="M0,96 Q94,90 188,98 L188,118 L0,118 Z" fill="#f1f5f9"/>
      <g transform="translate(26,90)">
        <ellipse cx="0" cy="6" rx="5" ry="9" fill="#0f172a"/><ellipse cx="0" cy="7" rx="3" ry="6" fill="#ffffff"/><circle cx="0" cy="-4" r="3.5" fill="#0f172a"/>
      </g>
      <g transform="translate(46,94)">
        <ellipse cx="0" cy="6" rx="5" ry="8.5" fill="#0f172a"/><ellipse cx="0" cy="7" rx="3" ry="5.5" fill="#ffffff"/><circle cx="0" cy="-3.5" r="3.2" fill="#0f172a"/>
      </g>
      <g transform="translate(68,92)">
        <ellipse cx="0" cy="6" rx="4.5" ry="8" fill="#0f172a"/><ellipse cx="0" cy="7" rx="2.6" ry="5" fill="#ffffff"/><circle cx="0" cy="-3" r="3" fill="#0f172a"/>
      </g>
      <g transform="translate(90,96)">
        <ellipse cx="0" cy="5" rx="4" ry="7" fill="#0f172a"/><ellipse cx="0" cy="6" rx="2.3" ry="4.5" fill="#ffffff"/><circle cx="0" cy="-3" r="2.8" fill="#0f172a"/>
      </g>
      <rect x="0" y="114" width="188" height="26" fill="#1e293b" fill-opacity="0.88"/>
      <text x="94" y="131" text-anchor="middle" font-family="Arial, Microsoft YaHei" font-size="10.5" font-weight="800" fill="#ffffff">Port Lockroy, Antarctica</text>
    </g>

    <!-- Panel 3: Centinela Wildflower in Ecuador -->
    <g transform="translate(418,14)">
      <rect width="188" height="140" rx="8" fill="#14532d" stroke="#166534" stroke-width="1.3"/>
      <!-- 深色雨林叶片 -->
      <ellipse cx="42" cy="48" rx="34" ry="16" transform="rotate(-24 42 48)" fill="#166534"/>
      <ellipse cx="146" cy="42" rx="32" ry="15" transform="rotate(28 146 42)" fill="#166534"/>
      <ellipse cx="48" cy="96" rx="36" ry="16" transform="rotate(18 48 96)" fill="#15803d"/>
      <ellipse cx="144" cy="94" rx="34" ry="15" transform="rotate(-22 144 94)" fill="#15803d"/>
      <!-- 浅色盛放稀世野花 -->
      <g transform="translate(96,60)">
        <ellipse cx="0" cy="-22" rx="9" ry="19" fill="#fef3c7" stroke="#eab308" stroke-width="1.1"/>
        <ellipse cx="21" cy="-7" rx="9" ry="19" transform="rotate(72 21 -7)" fill="#fef3c7" stroke="#eab308" stroke-width="1.1"/>
        <ellipse cx="13" cy="18" rx="9" ry="19" transform="rotate(144 13 18)" fill="#fef3c7" stroke="#eab308" stroke-width="1.1"/>
        <ellipse cx="-13" cy="18" rx="9" ry="19" transform="rotate(216 -13 18)" fill="#fef3c7" stroke="#eab308" stroke-width="1.1"/>
        <ellipse cx="-21" cy="-7" rx="9" ry="19" transform="rotate(288 -21 -7)" fill="#fef3c7" stroke="#eab308" stroke-width="1.1"/>
        <circle cx="0" cy="0" r="8" fill="#f59e0b" stroke="#b45309" stroke-width="1.2"/>
      </g>
      <rect x="0" y="114" width="188" height="26" fill="#052e16" fill-opacity="0.88"/>
      <text x="94" y="131" text-anchor="middle" font-family="Arial, Microsoft YaHei" font-size="10.5" font-weight="800" fill="#ffffff">Wildflower in Ecuador</text>
    </g>
  `, "阅读A三则自然新闻配图");

  // Q32 Option A: Girl sitting at desk with laptop & mug
  I["en8-qj-oct-q32-a"] = qjWrap(160, 120, `
    <rect x="10" y="10" width="140" height="100" rx="7" fill="#eff6ff" stroke="#94a3b8" stroke-width="1.2"/>
    <rect x="10" y="84" width="140" height="26" fill="#cbd5e1"/>
    <!-- 笔记本电脑 -->
    <polygon points="34,84 44,50 86,50 78,84" fill="#334155" stroke="#0f172a" stroke-width="1.3"/>
    <polygon points="46,54 82,54 76,80 40,80" fill="#bae6fd"/>
    <rect x="28" y="84" width="60" height="5" rx="2" fill="#475569"/>
    <!-- 马克杯 -->
    <rect x="18" y="72" width="12" height="12" rx="2" fill="#ffffff" stroke="#64748b" stroke-width="1.2"/>
    <!-- 长发女孩面向电脑 -->
    <circle cx="114" cy="40" r="13" fill="#fed7aa" stroke="#0f172a" stroke-width="1.4"/>
    <path d="M101,38 C102,22 128,22 130,44 L132,68 L118,64 L118,44 Z" fill="#451a03"/>
    <path d="M96,84 C98,58 128,58 134,84 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="1.3"/>
    <line x1="100" y1="70" x2="78" y2="82" stroke="#fed7aa" stroke-width="4.5" stroke-linecap="round"/>
  `, "第32题选项A：操作电脑的女孩");

  // Q32 Option B: Girl painting on a tilted easel beside window
  I["en8-qj-oct-q32-b"] = qjWrap(160, 120, `
    <rect x="10" y="10" width="140" height="100" rx="7" fill="#fefce8" stroke="#94a3b8" stroke-width="1.2"/>
    <!-- 右侧网格窗户 -->
    <rect x="116" y="18" width="28" height="54" fill="#e0f2fe" stroke="#64748b" stroke-width="1.2"/>
    <line x1="130" y1="18" x2="130" y2="72" stroke="#64748b" stroke-width="1"/>
    <line x1="116" y1="45" x2="144" y2="45" stroke="#64748b" stroke-width="1"/>
    <!-- 画架与倾斜画布 -->
    <line x1="94" y1="30" x2="78" y2="106" stroke="#92400e" stroke-width="2.4"/>
    <line x1="104" y1="30" x2="118" y2="106" stroke="#92400e" stroke-width="2.4"/>
    <polygon points="84,32 114,36 108,78 78,74" fill="#ffffff" stroke="#78350f" stroke-width="1.6"/>
    <path d="M84,64 Q94,50 106,62" fill="none" stroke="#16a34a" stroke-width="2.5"/>
    <!-- 马尾女孩持画笔 -->
    <circle cx="46" cy="44" r="12" fill="#fed7aa" stroke="#0f172a" stroke-width="1.4"/>
    <path d="M36,42 C34,28 56,28 56,42" fill="#78350f"/>
    <ellipse cx="30" cy="46" rx="6" ry="10" fill="#78350f"/>
    <path d="M32,106 L38,58 L58,58 L64,106 Z" fill="#f97316" stroke="#9a3412" stroke-width="1.3"/>
    <line x1="56" y1="68" x2="84" y2="56" stroke="#fed7aa" stroke-width="4.2" stroke-linecap="round"/>
    <line x1="84" y1="56" x2="94" y2="52" stroke="#0f172a" stroke-width="1.8"/>
  `, "第32题选项B：在画架作画的女孩");

  // Q32 Option C: Girl at desk drawing angry robot shaped like Chinese character "曾"
  I["en8-qj-oct-q32-c"] = qjWrap(160, 120, `
    <rect x="10" y="10" width="140" height="100" rx="7" fill="#fef3c7" stroke="#94a3b8" stroke-width="1.2"/>
    <!-- 木桌与白画纸 -->
    <rect x="10" y="54" width="140" height="56" fill="#d97706" fill-opacity="0.28"/>
    <polygon points="24,62 96,56 104,104 20,106" fill="#ffffff" stroke="#64748b" stroke-width="1.4"/>
    <!-- 纸上：愤怒机器人形状的汉字“曾” -->
    <g transform="translate(60,82) rotate(-4)">
      <line x1="-10" y1="-16" x2="-4" y2="-11" stroke="#0f172a" stroke-width="2"/>
      <line x1="10" y1="-16" x2="4" y2="-11" stroke="#0f172a" stroke-width="2"/>
      <rect x="-15" y="-11" width="30" height="14" rx="2" fill="#fee2e2" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="0" y1="-11" x2="0" y2="3" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="-10" y1="-7" x2="-4" y2="-4" stroke="#dc2626" stroke-width="1.8"/>
      <line x1="10" y1="-7" x2="4" y2="-4" stroke="#dc2626" stroke-width="1.8"/>
      <rect x="-11" y="6" width="22" height="11" rx="2" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="-11" y1="11.5" x2="11" y2="11.5" stroke="#0f172a" stroke-width="1.3"/>
    </g>
    <!-- 伏案执马克笔绘画的女孩 -->
    <circle cx="118" cy="36" r="13" fill="#fed7aa" stroke="#0f172a" stroke-width="1.4"/>
    <path d="M105,34 C106,18 134,18 132,38 C126,28 110,28 105,34 Z" fill="#92400e"/>
    <path d="M98,108 C100,66 136,64 146,108 Z" fill="#6366f1" stroke="#312e81" stroke-width="1.3"/>
    <line x1="108" y1="74" x2="84" y2="80" stroke="#fed7aa" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="84" y1="80" x2="72" y2="82" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round"/>
  `, "第32题选项C：在画纸上画愤怒机器人形“曾”字的女孩");

  // Q32 Option D: Girl reading an open book under table lamp
  I["en8-qj-oct-q32-d"] = qjWrap(160, 120, `
    <rect x="10" y="10" width="140" height="100" rx="7" fill="#fff7ed" stroke="#94a3b8" stroke-width="1.2"/>
    <!-- 书架与台灯 -->
    <rect x="16" y="16" width="44" height="58" fill="#fed7aa" stroke="#9a3412" stroke-width="1.2"/>
    <line x1="16" y1="36" x2="60" y2="36" stroke="#9a3412" stroke-width="1.2"/>
    <line x1="16" y1="54" x2="60" y2="54" stroke="#9a3412" stroke-width="1.2"/>
    <polygon points="118,32 138,32 144,48 112,48" fill="#facc15" stroke="#a16207" stroke-width="1.2"/>
    <line x1="128" y1="48" x2="128" y2="82" stroke="#475569" stroke-width="2.2"/>
    <rect x="10" y="82" width="140" height="28" fill="#e2e8f0"/>
    <!-- 捧书阅读的女孩 -->
    <circle cx="84" cy="40" r="13" fill="#fed7aa" stroke="#0f172a" stroke-width="1.4"/>
    <path d="M68,42 C68,20 100,20 100,44 C98,56 96,60 92,56 L92,36 C86,32 76,34 74,56 C70,60 68,52 68,42 Z" fill="#78350f"/>
    <path d="M64,84 C66,58 102,58 104,84 Z" fill="#10b981" stroke="#065f46" stroke-width="1.3"/>
    <!-- 摊开的书本 -->
    <polygon points="58,72 84,66 84,90 58,94" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
    <polygon points="110,72 84,66 84,90 110,94" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
  `, "第32题选项D：台灯下读书的女孩");

  // Q81: Girl playing a horizontal bamboo flute (dizi)
  I["en8-qj-oct-q81"] = qjWrap(260, 195, `
    <rect x="16" y="14" width="228" height="167" rx="8" fill="#fdf2f8" stroke="#0f172a" stroke-width="1.5"/>
    <!-- 双马尾古风女孩 -->
    <circle cx="144" cy="64" r="24" fill="#fed7aa" stroke="#0f172a" stroke-width="1.6"/>
    <!-- 齐刘海与双马尾发带 -->
    <path d="M120,60 C122,34 166,34 168,60 L158,52 L144,54 L130,52 Z" fill="#1e293b"/>
    <path d="M120,56 C104,64 102,90 110,108" fill="none" stroke="#1e293b" stroke-width="9" stroke-linecap="round"/>
    <path d="M168,56 C184,64 186,90 178,108" fill="none" stroke="#1e293b" stroke-width="9" stroke-linecap="round"/>
    <circle cx="120" cy="56" r="4" fill="#ef4444"/><circle cx="168" cy="56" r="4" fill="#ef4444"/>
    <circle cx="136" cy="64" r="2.2" fill="#0f172a"/><circle cx="152" cy="64" r="2.2" fill="#0f172a"/>
    <ellipse cx="143" cy="76" rx="3.2" ry="2.2" fill="#ef4444"/>
    <!-- 交领中式上衣 -->
    <path d="M104,180 C106,112 122,94 144,94 C166,94 182,112 184,180 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="1.6"/>
    <path d="M130,96 L152,130 M158,96 L142,114" stroke="#ffffff" stroke-width="3"/>
    <!-- 横向长竹笛 -->
    <rect x="34" y="75" width="122" height="9" rx="4" fill="#d97706" stroke="#78350f" stroke-width="1.5"/>
    <g fill="#451a03">
      <circle cx="66" cy="79.5" r="1.8"/><circle cx="76" cy="79.5" r="1.8"/><circle cx="86" cy="79.5" r="1.8"/>
      <circle cx="96" cy="79.5" r="1.8"/><circle cx="106" cy="79.5" r="1.8"/><circle cx="116" cy="79.5" r="1.8"/>
    </g>
    <!-- 双手托笛按孔 -->
    <circle cx="76" cy="88" r="7" fill="#fed7aa" stroke="#0f172a" stroke-width="1.3"/>
    <circle cx="114" cy="88" r="7" fill="#fed7aa" stroke="#0f172a" stroke-width="1.3"/>
    <!-- 音符 -->
    <text x="44" y="54" font-family="Arial" font-size="18" fill="#0284c7">♪</text>
    <text x="64" y="42" font-family="Arial" font-size="15" fill="#ec4899">♫</text>
  `, "第81题配图：吹竹笛的女孩");

  // Q82: 3 boys sprinting across finish tape (Mike 8.5S, Tony 8.8S, Jack 9.2S)
  I["en8-qj-oct-q82"] = qjWrap(280, 200, `
    <rect x="14" y="14" width="252" height="150" rx="8" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.5"/>
    <!-- 看台背景与三道塑胶跑道 -->
    <rect x="14" y="48" width="252" height="24" fill="#cbd5e1"/>
    <rect x="14" y="72" width="252" height="92" fill="#f97316" fill-opacity="0.82"/>
    <line x1="98" y1="72" x2="98" y2="164" stroke="#ffffff" stroke-width="2"/>
    <line x1="182" y1="72" x2="182" y2="164" stroke="#ffffff" stroke-width="2"/>
    <!-- 终点冲刺白线 -->
    <line x1="14" y1="126" x2="266" y2="126" stroke="#ffffff" stroke-width="3" stroke-dasharray="7 4"/>
    <!-- Runner 1: Mike 8.5S (冲线领先) -->
    <g transform="translate(56,110)">
      <rect x="-20" y="-56" width="40" height="18" rx="9" fill="#0f172a"/>
      <text x="0" y="-43" text-anchor="middle" font-family="Arial" font-size="10.5" font-weight="800" fill="#ffffff">8.5S</text>
      <circle cx="0" cy="-24" r="9" fill="#fed7aa" stroke="#0f172a" stroke-width="1.4"/>
      <rect x="-9" y="-14" width="18" height="24" rx="4" fill="#2563eb" stroke="#0f172a" stroke-width="1.3"/>
      <path d="M-4,10 L-12,32 M4,10 L14,28" stroke="#1e293b" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M-9,-8 L-18,2 M9,-8 L18,-14" stroke="#fed7aa" stroke-width="3.4" stroke-linecap="round"/>
    </g>
    <!-- Runner 2: Tony 8.8S -->
    <g transform="translate(140,100)">
      <rect x="-20" y="-56" width="40" height="18" rx="9" fill="#0f172a"/>
      <text x="0" y="-43" text-anchor="middle" font-family="Arial" font-size="10.5" font-weight="800" fill="#ffffff">8.8S</text>
      <circle cx="0" cy="-24" r="8.5" fill="#fed7aa" stroke="#0f172a" stroke-width="1.4"/>
      <rect x="-8.5" y="-14" width="17" height="22" rx="4" fill="#16a34a" stroke="#0f172a" stroke-width="1.3"/>
      <path d="M-4,8 L-10,28 M4,8 L12,26" stroke="#1e293b" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M-8,-8 L-16,2 M8,-8 L16,-10" stroke="#fed7aa" stroke-width="3.2" stroke-linecap="round"/>
    </g>
    <!-- Runner 3: Jack 9.2S -->
    <g transform="translate(224,92)">
      <rect x="-20" y="-56" width="40" height="18" rx="9" fill="#0f172a"/>
      <text x="0" y="-43" text-anchor="middle" font-family="Arial" font-size="10.5" font-weight="800" fill="#ffffff">9.2S</text>
      <circle cx="0" cy="-24" r="8" fill="#fed7aa" stroke="#0f172a" stroke-width="1.4"/>
      <rect x="-8" y="-14" width="16" height="21" rx="4" fill="#eab308" stroke="#0f172a" stroke-width="1.3"/>
      <path d="M-4,7 L-10,25 M4,7 L10,23" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M-8,-8 L-15,0 M8,-8 L15,-8" stroke="#fed7aa" stroke-width="3" stroke-linecap="round"/>
    </g>
    <!-- 底部姓名标签 -->
    <g font-family="Arial, sans-serif" font-size="12.5" font-weight="800" fill="#0f172a" text-anchor="middle">
      <text x="56" y="185">Mike</text>
      <text x="140" y="185">Tony</text>
      <text x="224" y="185">Jack</text>
    </g>
  `, "第82题配图：Mike 8.5S / Tony 8.8S / Jack 9.2S 短跑比赛");

  // Q83: Zhang Hua (taller, smiling, V-sign) vs Li Kai (shorter, calm/serious, bow tie)
  I["en8-qj-oct-q83"] = qjWrap(260, 200, `
    <rect x="16" y="14" width="228" height="150" rx="8" fill="#f8fafc" stroke="#0f172a" stroke-width="1.5"/>
    <!-- Left: Zhang Hua (较高、开朗大笑、比耶手势) -->
    <g transform="translate(82,66)">
      <circle cx="0" cy="-16" r="19" fill="#fed7aa" stroke="#0f172a" stroke-width="1.5"/>
      <path d="M-19,-18 C-20,-42 20,-42 19,-18 C12,-28 -12,-28 -19,-18 Z" fill="#1e293b"/>
      <circle cx="-6" cy="-18" r="2" fill="#0f172a"/><circle cx="6" cy="-18" r="2" fill="#0f172a"/>
      <!-- 灿烂露齿笑 -->
      <path d="M-8,-9 Q0,0 8,-9 Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
      <path d="M-24,96 L-20,6 L20,6 L24,96 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="1.5"/>
      <!-- 举起右手比 V 剪刀手 -->
      <line x1="-22" y1="22" x2="-36" y2="-4" stroke="#fed7aa" stroke-width="6.5" stroke-linecap="round"/>
      <line x1="-38" y1="-6" x2="-42" y2="-18" stroke="#fed7aa" stroke-width="3" stroke-linecap="round"/>
      <line x1="-34" y1="-6" x2="-31" y2="-18" stroke="#fed7aa" stroke-width="3" stroke-linecap="round"/>
    </g>
    <!-- Right: Li Kai (略矮、齐刘海、安静严肃、小领结) -->
    <g transform="translate(182,82)">
      <circle cx="0" cy="-14" r="17" fill="#fed7aa" stroke="#0f172a" stroke-width="1.5"/>
      <path d="M-17,-15 C-17,-36 17,-36 17,-15 L-17,-15 Z" fill="#1e293b"/>
      <circle cx="-5.5" cy="-14" r="1.9" fill="#0f172a"/><circle cx="5.5" cy="-14" r="1.9" fill="#0f172a"/>
      <!-- 平静严肃闭嘴 -->
      <line x1="-5" y1="-5" x2="5" y2="-5" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M-21,80 L-18,6 L18,6 L21,80 Z" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
      <!-- 小领结 -->
      <polygon points="-7,10 0,14 -7,18" fill="#1e3a8a"/><polygon points="7,10 0,14 7,18" fill="#1e3a8a"/>
    </g>
    <g font-family="Arial, sans-serif" font-size="12.5" font-weight="800" fill="#0f172a" text-anchor="middle">
      <text x="82" y="185">Zhang Hua</text>
      <text x="182" y="185">Li Kai</text>
    </g>
  `, "第83题配图：Zhang Hua与Li Kai人物对比");

  // Q84: Hand feeding pellets into a rectangular fish tank
  I["en8-qj-oct-q84"] = qjWrap(260, 195, `
    <rect x="16" y="14" width="228" height="167" rx="8" fill="#f8fafc" stroke="#0f172a" stroke-width="1.5"/>
    <!-- 长方形玻璃鱼缸 -->
    <rect x="44" y="74" width="172" height="90" rx="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2"/>
    <path d="M44,92 Q68,86 92,92 T140,92 T188,92 T216,92 L216,164 L44,164 Z" fill="#bae6fd"/>
    <!-- 水草 -->
    <path d="M180,164 Q174,142 184,122 M180,164 Q192,146 196,130" fill="none" stroke="#16a34a" stroke-width="3.2" stroke-linecap="round"/>
    <!-- 游动的金鱼 -->
    <g transform="translate(106,134)">
      <ellipse cx="0" cy="0" rx="22" ry="12" fill="#f97316" stroke="#9a3412" stroke-width="1.5"/>
      <polygon points="20,0 34,-10 30,0 34,10" fill="#fb923c" stroke="#9a3412" stroke-width="1.3"/>
      <circle cx="-11" cy="-2" r="2.6" fill="#0f172a"/>
      <circle cx="-12" cy="-3" r="0.9" fill="#ffffff"/>
    </g>
    <!-- 右上方伸出的手撒下三粒鱼食 -->
    <path d="M244,24 L174,40 L166,54 L178,56 L190,48 L244,42 Z" fill="#fed7aa" stroke="#0f172a" stroke-width="1.5"/>
    <rect x="218" y="20" width="26" height="28" rx="3" fill="#6366f1" stroke="#312e81" stroke-width="1.3"/>
    <circle cx="164" cy="64" r="3" fill="#92400e"/>
    <circle cx="158" cy="76" r="3" fill="#92400e"/>
    <circle cx="166" cy="84" r="3" fill="#92400e"/>
  `, "第84题配图：往鱼缸撒鱼食喂鱼");

  // Q85: Steamed chicken soup in ceramic pot labeled "特别的"
  I["en8-qj-oct-q85"] = qjWrap(260, 195, `
    <rect x="16" y="14" width="228" height="167" rx="8" fill="#fff7ed" stroke="#0f172a" stroke-width="1.5"/>
    <!-- 冒出的热气 -->
    <g fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round">
      <path d="M102,46 Q96,34 104,24"/><path d="M130,42 Q124,30 132,20"/><path d="M158,46 Q152,34 160,24"/>
    </g>
    <!-- 深色炖锅与侧手柄 -->
    <ellipse cx="130" cy="128" rx="68" ry="34" fill="#334155" stroke="#0f172a" stroke-width="2"/>
    <rect x="192" y="96" width="20" height="12" rx="4" fill="#1e293b" stroke="#0f172a" stroke-width="1.4"/>
    <ellipse cx="130" cy="96" rx="68" ry="30" fill="#475569" stroke="#0f172a" stroke-width="2"/>
    <!-- 鲜亮汽锅鸡汤与鸡块香菇葱花 -->
    <ellipse cx="130" cy="96" rx="58" ry="23" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5"/>
    <ellipse cx="106" cy="96" rx="16" ry="9" fill="#f59e0b" stroke="#b45309" stroke-width="1.2"/>
    <ellipse cx="148" cy="100" rx="18" ry="10" fill="#f59e0b" stroke="#b45309" stroke-width="1.2"/>
    <ellipse cx="130" cy="86" rx="12" ry="7" fill="#78350f"/>
    <circle cx="96" cy="88" r="3" fill="#16a34a"/><circle cx="136" cy="96" r="3" fill="#16a34a"/><circle cx="164" cy="90" r="3" fill="#16a34a"/>
    <circle cx="122" cy="104" r="3.2" fill="#ef4444"/>
    <!-- 右下角中文标签：特别的 -->
    <rect x="174" y="148" width="62" height="25" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
    <text x="205" y="165" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#0f172a">特别的</text>
  `, "第85题配图：特别的汽锅鸡汤");
})();
