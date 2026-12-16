/**
 * 泉城学库 PRO · 2026年4月济南市历下区八年级生物一模（学业水平第一次模拟考试）1:1 矢量图示库
 * 全部采用高清晰度矢量 SVG，零剧透、零水印、可无限缩放
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function bWrap(w, h, body, label) {
    return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || '生物原卷矢量图示'}" style="display:block;width:100%;height:auto;background:#ffffff;border-radius:10px;"><rect width="${w}" height="${h}" rx="10" fill="#fcfdff" stroke="#dbeafe" stroke-width="1.2"/>${body}</svg>`;
  }

  // Q2: 动植物细胞结构示意图
  I["bio8-lx1-q2"] = bWrap(560, 230, `
    <g transform="translate(20,15)">
      <path d="M50,20 L160,20 L195,55 L195,145 L160,180 L50,180 L15,145 L15,55 Z" fill="#ecfdf5" stroke="#059669" stroke-width="3"/>
      <path d="M54,28 L156,28 L187,59 L187,141 L156,172 L54,172 L23,141 L23,59 Z" fill="#f0fdf4" stroke="#10b981" stroke-width="1.5"/>
      <ellipse cx="115" cy="105" rx="48" ry="38" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
      <circle cx="62" cy="72" r="18" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
      <ellipse cx="155" cy="60" rx="12" ry="7" fill="#16a34a"/>
      <ellipse cx="52" cy="135" rx="12" ry="7" fill="#16a34a"/>
      <ellipse cx="145" cy="150" rx="9" ry="5" fill="#ea580c"/>
      <line x1="15" y1="75" x2="215" y2="75" stroke="#475569" stroke-width="1"/><text x="218" y="79" font-size="12" fill="#0f172a">①</text>
      <line x1="23" y1="95" x2="215" y2="95" stroke="#475569" stroke-width="1"/><text x="218" y="99" font-size="12" fill="#0f172a">②</text>
      <line x1="155" y1="60" x2="215" y2="55" stroke="#475569" stroke-width="1"/><text x="218" y="59" font-size="12" fill="#0f172a">③</text>
      <line x1="62" y1="72" x2="215" y2="115" stroke="#475569" stroke-width="1"/><text x="218" y="119" font-size="12" fill="#0f172a">④</text>
      <line x1="115" y1="125" x2="215" y2="135" stroke="#475569" stroke-width="1"/><text x="218" y="139" font-size="12" fill="#0f172a">⑤</text>
      <line x1="145" y1="150" x2="215" y2="155" stroke="#475569" stroke-width="1"/><text x="218" y="159" font-size="12" fill="#0f172a">⑥</text>
      <text x="105" y="202" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">图一</text>
    </g>
    <g transform="translate(300,15)">
      <ellipse cx="105" cy="100" rx="72" ry="62" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
      <circle cx="105" cy="95" r="22" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
      <ellipse cx="62" cy="120" rx="9" ry="5" fill="#dc2626"/>
      <text x="105" y="202" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">图二</text>
    </g>
  `, "动植物细胞结构示意图");

  // Q4: 细胞部分生理过程示意图
  I["bio8-lx1-q4"] = bWrap(520, 170, `
    <circle cx="55" cy="85" r="20" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
    <circle cx="55" cy="85" r="6" fill="#0369a1"/>
    <path d="M80,80 L125,52" stroke="#334155" stroke-width="1.8" marker-end="url(#arr)"/>
    <path d="M80,90 L125,118" stroke="#334155" stroke-width="1.8"/>
    <text x="100" y="60" font-size="12" font-weight="700" fill="#0f172a">a</text>
    <text x="100" y="118" font-size="12" font-weight="700" fill="#0f172a">a</text>
    <circle cx="145" cy="48" r="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
    <circle cx="145" cy="122" r="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
    <path d="M165,48 L220,48" stroke="#334155" stroke-width="1.8"/>
    <path d="M165,122 L220,122" stroke="#334155" stroke-width="1.8"/>
    <text x="192" y="42" font-size="12" font-weight="700" fill="#0f172a">b</text>
    <text x="192" y="116" font-size="12" font-weight="700" fill="#0f172a">b</text>
    <circle cx="245" cy="48" r="20" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
    <circle cx="245" cy="122" r="20" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
    <path d="M272,42 L335,28" stroke="#334155" stroke-width="1.8"/>
    <path d="M272,54 L335,68" stroke="#334155" stroke-width="1.8"/>
    <path d="M272,116 L335,102" stroke="#334155" stroke-width="1.8"/>
    <path d="M272,128 L335,142" stroke="#334155" stroke-width="1.8"/>
    <text x="302" y="29" font-size="12" font-weight="700" fill="#0f172a">c</text>
    <text x="302" y="148" font-size="12" font-weight="700" fill="#0f172a">c</text>
    <rect x="345" y="16" width="120" height="24" rx="5" fill="#dcfce7" stroke="#16a34a"/>
    <rect x="345" y="54" width="120" height="24" rx="5" fill="#fef3c7" stroke="#d97706"/>
    <rect x="345" y="92" width="120" height="24" rx="5" fill="#fce7f3" stroke="#db2777"/>
    <rect x="345" y="130" width="120" height="24" rx="5" fill="#ede9fe" stroke="#7c3aed"/>
  `, "细胞部分生理过程示意图");

  // Q8: 剪纸动物
  I["bio8-lx1-q8"] = bWrap(520, 120, `
    <g font-size="13" font-weight="600" fill="#0f172a" text-anchor="middle">
      <rect x="20" y="18" width="105" height="68" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
      <text x="72" y="56">🐟 鱼</text><text x="72" y="104">①</text>
      <rect x="145" y="18" width="105" height="68" rx="8" fill="#ecfdf5" stroke="#10b981"/>
      <text x="197" y="56">🐸 青蛙</text><text x="197" y="104">②</text>
      <rect x="270" y="18" width="105" height="68" rx="8" fill="#fff7ed" stroke="#f97316"/>
      <text x="322" y="56">🕊️ 鸟</text><text x="322" y="104">③</text>
      <rect x="395" y="18" width="105" height="68" rx="8" fill="#fdf2f8" stroke="#ec4899"/>
      <text x="447" y="56">🐇 兔</text><text x="447" y="104">④</text>
    </g>
  `, "剪纸动物示意图");

  // Q9: 几种微生物示意图
  I["bio8-lx1-q9"] = bWrap(520, 130, `
    <g font-size="12" font-weight="600" fill="#0f172a" text-anchor="middle">
      <rect x="20" y="16" width="105" height="78" rx="8" fill="#f8fafc" stroke="#64748b"/>
      <text x="72" y="52">噬菌体</text><text x="72" y="70" font-size="11" fill="#475569">(无细胞结构)</text><text x="72" y="112">①</text>
      <rect x="145" y="16" width="105" height="78" rx="8" fill="#f0fdf4" stroke="#16a34a"/>
      <text x="197" y="52">细菌</text><text x="197" y="70" font-size="11" fill="#475569">(无成形细胞核)</text><text x="197" y="112">②</text>
      <rect x="270" y="16" width="105" height="78" rx="8" fill="#fef3c7" stroke="#d97706"/>
      <text x="322" y="52">酵母菌</text><text x="322" y="70" font-size="11" fill="#475569">(单细胞真菌)</text><text x="322" y="112">③</text>
      <rect x="395" y="16" width="105" height="78" rx="8" fill="#eff6ff" stroke="#2563eb"/>
      <text x="447" y="52">草履虫</text><text x="447" y="70" font-size="11" fill="#475569">(单细胞动物)</text><text x="447" y="112">④</text>
    </g>
  `, "几种微生物示意图");

  // Q10: 菠菜叶横切面
  I["bio8-lx1-q10"] = bWrap(500, 185, `
    <rect x="30" y="25" width="380" height="22" fill="#dcfce7" stroke="#16a34a"/>
    <rect x="30" y="47" width="380" height="44" fill="#bbf7d0" stroke="#16a34a"/>
    <rect x="30" y="91" width="380" height="44" fill="#ecfdf5" stroke="#10b981"/>
    <circle cx="215" cy="91" r="22" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <rect x="30" y="135" width="380" height="22" fill="#dcfce7" stroke="#16a34a"/>
    <ellipse cx="290" cy="146" rx="14" ry="7" fill="#ffffff" stroke="#15803d" stroke-width="2"/>
    <g font-size="12" fill="#0f172a">
      <line x1="410" y1="36" x2="445" y2="36" stroke="#334155"/><text x="450" y="40">① 上表皮</text>
      <line x1="410" y1="69" x2="445" y2="69" stroke="#334155"/><text x="450" y="73">② 栅栏组织</text>
      <line x1="237" y1="91" x2="445" y2="96" stroke="#334155"/><text x="450" y="100">③ 叶脉</text>
      <line x1="410" y1="115" x2="445" y2="120" stroke="#334155"/><text x="450" y="124">④ 海绵组织</text>
      <line x1="410" y1="146" x2="445" y2="146" stroke="#334155"/><text x="450" y="150">⑤ 下表皮</text>
      <line x1="304" y1="150" x2="445" y2="170" stroke="#334155"/><text x="450" y="174">⑥ 气孔</text>
    </g>
  `, "菠菜叶横切面结构示意图");

  // Q12: 探究植物三大生理功能的实验装置
  I["bio8-lx1-q12"] = bWrap(560, 175, `
    <g font-size="12" fill="#0f172a" text-anchor="middle">
      <rect x="18" y="18" width="140" height="125" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="88" y="65">盆栽植物</text><text x="88" y="85" fill="#475569">(黑纸片遮光叶片)</text>
      <text x="88" y="160" font-weight="600">图一</text>
      <rect x="175" y="18" width="140" height="125" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="245" y="65">透明塑料袋</text><text x="245" y="85" fill="#475569">(罩住枝叶)</text>
      <text x="245" y="160" font-weight="600">图二</text>
      <rect x="332" y="18" width="210" height="125" rx="8" fill="#f0fdf4" stroke="#16a34a"/>
      <text x="437" y="45" font-weight="600">氧气检测仪 + 开关</text>
      <text x="385" y="85">a瓶(煮熟黄豆)</text><text x="490" y="85">b瓶(萌发黄豆)</text>
      <text x="437" y="120" fill="#0284c7">中间：澄清石灰水</text>
      <text x="437" y="160" font-weight="600">图三</text>
    </g>
  `, "探究植物三大生理功能的实验装置");

  // Q14: 人体部分生理活动示意图
  I["bio8-lx1-q14"] = bWrap(520, 160, `
    <g font-size="12" fill="#0f172a" text-anchor="middle">
      <rect x="25" y="25" width="110" height="50" rx="8" fill="#fef3c7" stroke="#d97706"/><text x="80" y="55" font-weight="600">A 消化系统 (①②)</text>
      <rect x="205" y="25" width="110" height="50" rx="8" fill="#e0f2fe" stroke="#0284c7"/><text x="260" y="55" font-weight="600">B 肺 (③④)</text>
      <rect x="385" y="25" width="110" height="50" rx="8" fill="#fce7f3" stroke="#db2777"/><text x="440" y="55" font-weight="600">C 肾脏 (⑤⑥)</text>
      <rect x="120" y="102" width="280" height="36" rx="8" fill="#fee2e2" stroke="#dc2626"/><text x="260" y="124" font-weight="600">血液循环系统</text>
    </g>
  `, "人体部分生理活动示意图");

  // Q17: 生态系统中四种生物有害物质相对含量
  I["bio8-lx1-q17"] = bWrap(460, 160, `
    <line x1="60" y1="130" x2="410" y2="130" stroke="#334155" stroke-width="1.5"/>
    <line x1="60" y1="20" x2="60" y2="130" stroke="#334155" stroke-width="1.5"/>
    <rect x="95" y="35" width="42" height="95" fill="#ef4444"/><text x="116" y="148" text-anchor="middle" font-size="12">甲</text>
    <rect x="175" y="65" width="42" height="65" fill="#f59e0b"/><text x="196" y="148" text-anchor="middle" font-size="12">乙</text>
    <rect x="255" y="92" width="42" height="38" fill="#3b82f6"/><text x="276" y="148" text-anchor="middle" font-size="12">丙</text>
    <rect x="335" y="114" width="42" height="16" fill="#10b981"/><text x="356" y="148" text-anchor="middle" font-size="12">丁</text>
    <text x="32" y="75" text-anchor="middle" font-size="11" fill="#475569" transform="rotate(-90 32 75)">有害物质相对含量</text>
  `, "有害物质相对含量柱状图");

  // Q18: 关节结构示意图
  I["bio8-lx1-q18"] = bWrap(460, 165, `
    <g font-size="12" fill="#0f172a">
      <rect x="40" y="20" width="220" height="125" rx="20" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
      <ellipse cx="150" cy="65" rx="52" ry="25" fill="#fed7aa" stroke="#ea580c" stroke-width="2"/>
      <path d="M98,95 Q150,128 202,95" fill="none" stroke="#ea580c" stroke-width="5"/>
      <text x="285" y="36">① 关节囊</text>
      <text x="285" y="62">② 关节腔</text>
      <text x="285" y="88">③ 关节软骨</text>
      <text x="285" y="114">④ 关节头</text>
      <text x="285" y="140">⑤ 关节窝</text>
    </g>
  `, "关节结构示意图");

  // Q20: 生物生殖和发育示意图
  I["bio8-lx1-q20"] = bWrap(560, 130, `
    <g font-size="12" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="18" width="120" height="80" rx="8" fill="#ecfdf5" stroke="#10b981"/><text x="75" y="55" font-weight="600">图一：嫁接</text><text x="75" y="76" font-size="11">(接穗+砧木)</text>
      <rect x="150" y="18" width="120" height="80" rx="8" fill="#fef3c7" stroke="#d97706"/><text x="210" y="55" font-weight="600">图二：蝗虫发育</text><text x="210" y="76" font-size="11">(卵→若虫→成虫)</text>
      <rect x="285" y="18" width="120" height="80" rx="8" fill="#e0f2fe" stroke="#0284c7"/><text x="345" y="55" font-weight="600">图三：鸟卵结构</text><text x="345" y="76" font-size="11">(①胚盘 ②卵黄 ⑤卵白)</text>
      <rect x="420" y="18" width="125" height="80" rx="8" fill="#fce7f3" stroke="#db2777"/><text x="482" y="55" font-weight="600">图四：性别决定</text><text x="482" y="76" font-size="11">(XY×XX)</text>
    </g>
  `, "生物生殖和发育示意图");

  // Q22: 白化病遗传系谱图
  I["bio8-lx1-q22"] = bWrap(460, 155, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="120" y="18" width="24" height="24" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/><text x="132" y="55">Ⅰ₁</text>
      <circle cx="230" cy="30" r="12" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/><text x="230" y="55">Ⅰ₂</text>
      <line x1="144" y1="30" x2="218" y2="30" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="181" y1="30" x2="181" y2="68" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="110" y1="68" x2="260" y2="68" stroke="#0f172a" stroke-width="1.5"/>
      <circle cx="110" cy="88" r="11" fill="#0f172a"/><text x="110" y="113">Ⅱ₁(患病)</text>
      <rect x="170" y="77" width="22" height="22" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/><text x="181" y="113">Ⅱ₂</text>
      <rect x="249" y="77" width="22" height="22" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/><text x="260" y="113">Ⅱ₄</text>
      <text x="360" y="40" text-anchor="start">□ 正常男 ○ 正常女</text>
      <text x="360" y="65" text-anchor="start">■ 患病男 ● 患病女</text>
    </g>
  `, "白化病遗传系谱图");

  // Q26, Q27, Q28, Q29, Q30 综合大题配图
  I["bio8-lx1-q26"] = bWrap(540, 145, `
    <g font-size="12" fill="#0f172a" text-anchor="middle">
      <rect x="18" y="18" width="155" height="95" rx="8" fill="#f8fafc" stroke="#64748b"/><text x="95" y="55" font-weight="600">图一：显微镜结构</text><text x="95" y="78" font-size="11">(1目镜 2物镜 3载物台 4反光镜)</text>
      <rect x="192" y="18" width="155" height="95" rx="8" fill="#ecfdf5" stroke="#10b981"/><text x="270" y="55" font-weight="600">图二：临时装片制作</text><text x="270" y="78" font-size="11">(甲滴 丙展 乙盖)</text>
      <rect x="366" y="18" width="155" height="95" rx="8" fill="#e0f2fe" stroke="#0284c7"/><text x="444" y="55" font-weight="600">图三：显微镜视野</text><text x="444" y="78" font-size="11">(物像位于右下方)</text>
    </g>
  `, "显微镜与临时装片实验图");

  I["bio8-lx1-q27"] = bWrap(520, 130, `
    <g font-size="12" fill="#0f172a" text-anchor="middle">
      <rect x="20" y="18" width="220" height="88" rx="8" fill="#f0fdf4" stroke="#16a34a"/><text x="130" y="52" font-weight="600">图一：研学观察生物</text><text x="130" y="75" font-size="11">青蛙、蜥蜴、金翅雀、松鼠、墙藓、水杉</text>
      <rect x="265" y="18" width="235" height="88" rx="8" fill="#eff6ff" stroke="#3b82f6"/><text x="382" y="52" font-weight="600">图二：生物分类图解</text><text x="382" y="75" font-size="11">1鸟类 | 蘑菇(孢子) | C裸子(油松) D被子(山东栒子)</text>
    </g>
  `, "生物分类图解");

  I["bio8-lx1-q28"] = bWrap(540, 145, `
    <g font-size="12" fill="#0f172a" text-anchor="middle">
      <rect x="18" y="18" width="155" height="95" rx="8" fill="#fef3c7" stroke="#d97706"/><text x="95" y="52" font-weight="600">图一：大豆花和豆荚</text><text x="95" y="76" font-size="11">A果皮  B种子</text>
      <rect x="192" y="18" width="155" height="95" rx="8" fill="#ecfdf5" stroke="#10b981"/><text x="270" y="52" font-weight="600">图二：大豆种子结构</text><text x="270" y="76" font-size="11">1胚轴 2胚根 3子叶 4胚芽</text>
      <rect x="366" y="18" width="155" height="95" rx="8" fill="#e0f2fe" stroke="#0284c7"/><text x="444" y="52" font-weight="600">图三：大豆萌发过程</text><text x="444" y="76" font-size="11">有性生殖</text>
    </g>
  `, "大豆花、豆荚、种子及萌发图");

  I["bio8-lx1-q29"] = bWrap(540, 175, `
    <g font-size="12" fill="#0f172a">
      <rect x="18" y="20" width="220" height="130" rx="8" fill="#f0fdf4" stroke="#16a34a"/>
      <text x="128" y="45" text-anchor="middle" font-weight="600">图一：草莓生理过程模式图</text>
      <text x="128" y="75" text-anchor="middle" font-size="11">结构Ⅰ、Ⅱ（叶绿体/线粒体）</text>
      <text x="128" y="100" text-anchor="middle" font-size="11">物质1~4（CO₂、O₂、水、有机物）</text>
      <rect x="260" y="20" width="260" height="130" rx="8" fill="#fcfdff" stroke="#3b82f6"/>
      <text x="390" y="42" text-anchor="middle" font-weight="600">图二：大棚氧气含量变化曲线</text>
      <line x1="285" y1="125" x2="500" y2="125" stroke="#334155"/>
      <line x1="285" y1="55" x2="285" y2="125" stroke="#334155"/>
      <path d="M285,95 Q315,118 335,115 Q390,85 445,60 Q475,70 495,82" fill="none" stroke="#0284c7" stroke-width="2.2"/>
      <text x="285" y="138" font-size="10">0</text><text x="335" y="138" font-size="10">6</text><text x="390" y="138" font-size="10">12</text><text x="445" y="138" font-size="10">18</text><text x="492" y="138" font-size="10">24时</text>
      <text x="290" y="90" font-size="10">a</text><text x="335" y="110" font-size="10">b</text><text x="390" y="82" font-size="10">c</text><text x="445" y="56" font-size="10">d</text><text x="492" y="78" font-size="10">e</text>
    </g>
  `, "草莓生理过程与大棚氧气含量曲线");

  I["bio8-lx1-q30"] = bWrap(540, 135, `
    <g font-size="12" fill="#0f172a" text-anchor="middle">
      <rect x="18" y="18" width="155" height="95" rx="8" fill="#f8fafc" stroke="#64748b"/><text x="95" y="52" font-weight="600">图一：蚊子发育</text><text x="95" y="76" font-size="11">(卵→幼虫→蛹→成虫)</text>
      <rect x="192" y="18" width="155" height="95" rx="8" fill="#ecfdf5" stroke="#10b981"/><text x="270" y="52" font-weight="600">图二：青蛙发育</text><text x="270" y="76" font-size="11">(受精卵→蝌蚪→幼蛙→成蛙)</text>
      <rect x="366" y="18" width="155" height="95" rx="8" fill="#fef3c7" stroke="#d97706"/><text x="444" y="52" font-weight="600">图三：鸟卵结构</text><text x="444" y="76" font-size="11">(3胚盘 4卵黄 6卵白)</text>
    </g>
  `, "蚊子、青蛙发育与鸟卵结构图");
})();