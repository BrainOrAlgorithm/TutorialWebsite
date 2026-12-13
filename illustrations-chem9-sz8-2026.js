/**
 * 泉城学库 PRO · 2026年济南市市中区九年级八校联考化学试题 1:1 全彩护眼矢量图示库（严格原卷零泄题版）
 * 严格遵循原卷每一处标签与图示，绝不出现任何非原卷答案剧透（如化学式代入、误差原因提示、夺氧算式等）！
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function wrap(w, h, inner) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="2026济南市中八校联考化学1:1矢量图示">${inner}</svg>`;
  }

  // Q3 四个实验操作图（纯操作图 + 原卷标准小标题，绝不写“易打破/防飞溅”等判断词！）
  I["chem-sz8-q3-a"] = wrap(200, 155, `
    <rect width="200" height="155" rx="10" fill="#fffdf9"/>
    <rect x="46" y="72" width="66" height="58" fill="#e0f2fe" stroke="#334155" stroke-width="2"/>
    <text x="79" y="114" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">水</text>
    <line x1="60" y1="124" x2="112" y2="54" stroke="#64748b" stroke-width="2.6"/>
    <polygon points="122,22 158,36 144,68 108,54" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>
    <path d="M 110,54 Q 102,74 96,86" fill="none" stroke="#f59e0b" stroke-width="3"/>
    <text x="150" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">浓硫酸</text>
    <text x="100" y="146" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">浓硫酸稀释</text>
  `);
  I["chem-sz8-q3-b"] = wrap(200, 155, `
    <rect width="200" height="155" rx="10" fill="#fffdf9"/>
    <rect x="86" y="64" width="28" height="68" rx="12" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
    <polyline points="82,22 96,42 104,42 118,22" fill="none" stroke="#475569" stroke-width="2.4"/>
    <polygon points="94,46 106,46 104,56 96,56" fill="#475569"/>
    <text x="100" y="146" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">块状固体取用</text>
  `);
  I["chem-sz8-q3-c"] = wrap(200, 155, `
    <rect width="200" height="155" rx="10" fill="#fffdf9"/>
    <line x1="42" y1="86" x2="158" y2="86" stroke="#334155" stroke-width="2.6"/>
    <polygon points="100,86 86,126 114,126" fill="#cbd5e1" stroke="#334155" stroke-width="1.8"/>
    <rect x="44" y="76" width="38" height="8" rx="2" fill="#ffffff" stroke="#64748b"/>
    <polygon points="52,76 63,62 74,76" fill="#e2e8f0" stroke="#475569"/>
    <text x="63" y="54" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">氯化钠</text>
    <rect x="128" y="62" width="18" height="22" rx="2" fill="#94a3b8" stroke="#334155" stroke-width="1.6"/>
    <text x="100" y="146" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">物品称量</text>
  `);
  I["chem-sz8-q3-d"] = wrap(200, 155, `
    <rect width="200" height="155" rx="10" fill="#fffdf9"/>
    <line x1="42" y1="22" x2="42" y2="128" stroke="#334155" stroke-width="2.8"/>
    <line x1="42" y1="74" x2="138" y2="74" stroke="#475569" stroke-width="2.2"/>
    <path d="M 68,54 Q 100,88 132,54 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
    <line x1="100" y1="68" x2="132" y2="30" stroke="#64748b" stroke-width="2.4"/>
    <rect x="86" y="102" width="28" height="24" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
    <path d="M 100,100 Q 94,88 100,78 Q 106,88 100,100 Z" fill="#f97316"/>
    <text x="100" y="146" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">蒸发氯化钠溶液</text>
  `);

  // Q4: 粒子结构示意图（严格只标“甲”“乙”与核电荷/电子层，不剧透“Cl原子/Cl⁻离子/得1e⁻”！）
  I["chem-sz8-q4"] = wrap(380, 145, `
    <rect width="380" height="145" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <circle cx="72" cy="68" r="20" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
    <text x="72" y="73" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="800" fill="#1e3a8a">+17</text>
    <path d="M 96,42 A 34,34 0 0 1 96,94" fill="none" stroke="#334155" stroke-width="1.8"/>
    <path d="M 114,32 A 52,52 0 0 1 114,104" fill="none" stroke="#334155" stroke-width="1.8"/>
    <path d="M 132,22 A 70,70 0 0 1 132,114" fill="none" stroke="#334155" stroke-width="1.8"/>
    <text x="105" y="73" font-size="13" font-weight="700" fill="#1e293b">2</text>
    <text x="123" y="73" font-size="13" font-weight="700" fill="#1e293b">8</text>
    <text x="142" y="73" font-size="13" font-weight="700" fill="#1e293b">7</text>
    <text x="98" y="132" text-anchor="middle" font-size="13" font-weight="800" fill="#334155">甲</text>
    <line x1="168" y1="68" x2="210" y2="68" stroke="#334155" stroke-width="2.2"/>
    <polygon points="216,68 206,63 206,73" fill="#334155"/>
    <circle cx="252" cy="68" r="20" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
    <text x="252" y="73" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="800" fill="#1e3a8a">+17</text>
    <path d="M 276,42 A 34,34 0 0 1 276,94" fill="none" stroke="#334155" stroke-width="1.8"/>
    <path d="M 294,32 A 52,52 0 0 1 294,104" fill="none" stroke="#334155" stroke-width="1.8"/>
    <path d="M 312,22 A 70,70 0 0 1 312,114" fill="none" stroke="#334155" stroke-width="1.8"/>
    <text x="285" y="73" font-size="13" font-weight="700" fill="#1e293b">2</text>
    <text x="303" y="73" font-size="13" font-weight="700" fill="#1e293b">8</text>
    <text x="322" y="73" font-size="13" font-weight="700" fill="#1e293b">8</text>
    <text x="278" y="132" text-anchor="middle" font-size="13" font-weight="800" fill="#334155">乙</text>
  `);

  // Q6: 四组科学探究装置（统一中性浅底，只写原卷标题 ①②③④，绝不标红/绿对错！）
  I["chem-sz8-q6"] = wrap(620, 175, `
    <rect width="620" height="175" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <g font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="700" fill="#1e293b" text-anchor="middle">
      <rect x="10" y="12" width="142" height="150" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <rect x="52" y="32" width="58" height="42" fill="#ffffff" stroke="#475569" stroke-width="1.8"/>
      <text x="81" y="52" font-size="9" fill="#475569">蘸澄清石灰水</text>
      <circle cx="81" cy="88" r="8" fill="#334155"/>
      <path d="M 81,120 Q 74,108 81,98 Q 88,108 81,120 Z" fill="#f97316"/>
      <text x="81" y="148">①证明木炭含碳元素</text>

      <rect x="162" y="12" width="142" height="150" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <rect x="184" y="60" width="98" height="58" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
      <rect x="200" y="34" width="18" height="72" rx="6" fill="#ffffff" stroke="#334155"/><text x="209" y="56" font-size="10">N₂</text>
      <rect x="226" y="34" width="18" height="72" rx="6" fill="#fef08a" stroke="#ca8a04"/><text x="235" y="56" font-size="10">O₂</text>
      <circle cx="264" cy="108" r="8" fill="#cbd5e1" stroke="#475569"/>
      <text x="233" y="148">②探究燃烧的条件</text>

      <rect x="314" y="12" width="142" height="150" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <rect x="330" y="48" width="22" height="56" rx="8" fill="#fecaca" stroke="#dc2626"/>
      <text x="366" y="78" font-size="13">→</text>
      <rect x="394" y="44" width="22" height="56" rx="8" fill="#e9d5ff" stroke="#7e22ce" transform="rotate(24 405 72)"/>
      <path d="M 398,118 Q 392,106 398,96 Q 404,106 398,118 Z" fill="#f97316"/>
      <text x="385" y="148">③证明碳酸受热易分解</text>

      <rect x="466" y="12" width="144" height="150" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <rect x="524" y="46" width="28" height="66" rx="10" fill="#e0f2fe" stroke="#334155"/>
      <rect x="526" y="98" width="24" height="12" rx="4" fill="#ffffff" stroke="#94a3b8"/>
      <text x="538" y="38" font-size="9.5" fill="#475569">氯化钡溶液</text>
      <text x="538" y="148">④证明一定含Na₂SO₄</text>
    </g>
  `);

  // Q10: 压强-时间曲线
  I["chem-sz8-q10"] = wrap(380, 225, `
    <rect width="380" height="225" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <line x1="56" y1="184" x2="348" y2="184" stroke="#334155" stroke-width="1.8"/>
    <polygon points="354,184 345,180 345,188" fill="#334155"/>
    <text x="336" y="206" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">时间/s</text>
    <line x1="56" y1="184" x2="56" y2="28" stroke="#334155" stroke-width="1.8"/>
    <polygon points="56,22 52,31 60,31" fill="#334155"/>
    <text x="84" y="32" font-size="11.5" font-weight="700" fill="#1e293b">压强/kPa</text>
    <g font-family="Times New Roman, serif" font-size="11" fill="#334155" text-anchor="end">
      <text x="50" y="187">100</text><text x="50" y="152">110</text><text x="50" y="117">120</text>
      <text x="50" y="82">130</text><text x="50" y="47">140</text>
    </g>
    <g font-family="Times New Roman, serif" font-size="11" fill="#334155" text-anchor="middle">
      <text x="56" y="199">0</text><text x="148" y="199">200</text><text x="240" y="199">400</text><text x="332" y="199">600</text>
    </g>
    <path d="M 56,176 L 138,176 Q 160,120 184,44 Q 204,70 236,72 L 332,72" fill="none" stroke="#dc2626" stroke-width="2.5"/>
    <text x="338" y="76" font-size="13" font-weight="800" fill="#dc2626">甲</text>
    <path d="M 56,176 L 126,176 Q 168,168 194,158 Q 214,126 232,112 Q 252,130 278,132 L 332,132" fill="none" stroke="#0284c7" stroke-width="2.5"/>
    <text x="338" y="136" font-size="13" font-weight="800" fill="#0284c7">乙</text>
    <circle cx="82" cy="176" r="3.6" fill="#1e293b"/><text x="82" y="168" text-anchor="middle" font-size="12.5" font-weight="800">a</text>
    <circle cx="194" cy="158" r="3.6" fill="#0284c7"/><text x="204" y="166" font-size="12.5" font-weight="800" fill="#0369a1">b</text>
    <circle cx="184" cy="44" r="3.6" fill="#dc2626"/><text x="184" y="37" text-anchor="middle" font-size="12.5" font-weight="800" fill="#dc2626">c</text>
  `);

  // Q11: 微观反应示意图（严格只写 甲/乙/丙/丁，绝不括号剧透 CO/CO₂/CH₃OH/H₂O！）
  I["chem-sz8-q11"] = wrap(560, 150, `
    <rect width="560" height="150" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <circle cx="52" cy="70" r="13" fill="#475569" stroke="#1e293b" stroke-width="1.6"/>
    <circle cx="72" cy="70" r="13" fill="#ef4444" stroke="#991b1b" stroke-width="1.6"/>
    <text x="62" y="108" text-anchor="middle" font-size="13" font-weight="800" fill="#1e293b">甲</text>
    <line x1="94" y1="70" x2="144" y2="70" stroke="#1e293b" stroke-width="2"/><polygon points="150,70 140,65 140,75" fill="#1e293b"/>
    <text x="120" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">O₂</text>
    <text x="120" y="90" text-anchor="middle" font-size="11" fill="#475569">转化①</text>
    <circle cx="172" cy="70" r="13" fill="#ef4444" stroke="#991b1b" stroke-width="1.6"/>
    <circle cx="192" cy="70" r="13" fill="#475569" stroke="#1e293b" stroke-width="1.6"/>
    <circle cx="212" cy="70" r="13" fill="#ef4444" stroke="#991b1b" stroke-width="1.6"/>
    <text x="192" y="108" text-anchor="middle" font-size="13" font-weight="800" fill="#1e293b">乙</text>
    <line x1="234" y1="70" x2="284" y2="70" stroke="#1e293b" stroke-width="2"/><polygon points="290,70 280,65 280,75" fill="#1e293b"/>
    <text x="260" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">H₂</text>
    <text x="260" y="90" text-anchor="middle" font-size="11" fill="#475569">转化②</text>
    <circle cx="328" cy="70" r="13" fill="#475569" stroke="#1e293b" stroke-width="1.6"/>
    <circle cx="328" cy="50" r="7" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>
    <circle cx="328" cy="90" r="7" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>
    <circle cx="308" cy="70" r="7" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>
    <circle cx="348" cy="70" r="13" fill="#ef4444" stroke="#991b1b" stroke-width="1.6"/>
    <circle cx="366" cy="70" r="7" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>
    <text x="336" y="114" text-anchor="middle" font-size="13" font-weight="800" fill="#1e293b">丙</text>
    <text x="388" y="76" font-size="18" font-weight="800">+</text>
    <circle cx="422" cy="74" r="13" fill="#ef4444" stroke="#991b1b" stroke-width="1.6"/>
    <circle cx="410" cy="58" r="7" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>
    <circle cx="434" cy="58" r="7" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>
    <text x="422" y="114" text-anchor="middle" font-size="13" font-weight="800" fill="#1e293b">丁</text>
    <rect x="462" y="24" width="86" height="102" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <circle cx="480" cy="48" r="6" fill="#ffffff" stroke="#334155" stroke-width="1.5"/><text x="494" y="52" font-size="11">氢原子</text>
    <circle cx="480" cy="76" r="8" fill="#475569" stroke="#1e293b"/><text x="494" y="80" font-size="11">碳原子</text>
    <circle cx="480" cy="104" r="8" fill="#ef4444" stroke="#991b1b"/><text x="494" y="108" font-size="11">氧原子</text>
  `);

  // Q12: 菱镁矿工艺组合三图（严格还原“滤渣”，不写 Fe(OH)₃ 剧透）
  I["chem-sz8-q12"] = wrap(620, 235, `
    <rect width="620" height="235" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <g font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" text-anchor="middle">
      <rect x="16" y="42" width="64" height="30" rx="6" fill="#fef3c7" stroke="#b45309"/><text x="48" y="61" fill="#92400e">菱镁矿</text>
      <line x1="80" y1="57" x2="104" y2="57" stroke="#334155" stroke-width="1.8"/>
      <rect x="104" y="42" width="54" height="30" rx="6" fill="#eff6ff" stroke="#2563eb"/><text x="131" y="61" fill="#1e3a8a">溶解</text>
      <text x="131" y="26" font-size="10" fill="#334155">↓稀硫酸</text>
      <line x1="158" y1="57" x2="184" y2="57" stroke="#334155" stroke-width="1.8"/>
      <rect x="184" y="42" width="54" height="30" rx="6" fill="#eff6ff" stroke="#2563eb"/><text x="211" y="61" fill="#1e3a8a">转化</text>
      <text x="211" y="26" font-size="10" fill="#334155">↓H₂O₂</text>
      <line x1="238" y1="57" x2="264" y2="57" stroke="#334155" stroke-width="1.8"/>
      <rect x="264" y="42" width="56" height="30" rx="6" fill="#eff6ff" stroke="#2563eb"/><text x="292" y="61" fill="#1e3a8a">调 pH</text>
      <text x="292" y="26" font-size="10" fill="#334155">↓氨水</text>
      <line x1="320" y1="57" x2="346" y2="57" stroke="#334155" stroke-width="1.8"/>
      <rect x="346" y="42" width="54" height="30" rx="6" fill="#eff6ff" stroke="#2563eb"/><text x="373" y="61" fill="#1e3a8a">过滤</text>
      <text x="373" y="88" font-size="10" fill="#475569">↓滤渣</text>
      <text x="422" y="61">……→</text>
      <rect x="446" y="42" width="54" height="30" rx="6" fill="#eff6ff" stroke="#2563eb"/><text x="473" y="61" fill="#1e3a8a">煅烧</text>
      <text x="473" y="26" font-size="10" fill="#334155">↓木炭</text>
      <line x1="500" y1="57" x2="524" y2="57" stroke="#334155" stroke-width="1.8"/>
      <rect x="524" y="42" width="80" height="30" rx="6" fill="#dcfce7" stroke="#16a34a"/><text x="564" y="61" fill="#15803d">高纯 MgO</text>
    </g>
    <rect x="20" y="106" width="268" height="114" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="154" y="126" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e293b">图二</text>
    <g font-size="11.5" text-anchor="middle" fill="#1e293b">
      <line x1="28" y1="136" x2="280" y2="136" stroke="#94a3b8"/>
      <line x1="28" y1="164" x2="280" y2="164" stroke="#cbd5e1"/>
      <line x1="28" y1="192" x2="280" y2="192" stroke="#cbd5e1"/>
      <text x="76" y="155" font-weight="700">pH</text><text x="158" y="155" font-weight="700">Fe(OH)₃</text><text x="236" y="155" font-weight="700">Mg(OH)₂</text>
      <text x="76" y="182">开始沉淀</text><text x="158" y="182">1.9</text><text x="236" y="182">9.1</text>
      <text x="76" y="210">完全沉淀</text><text x="158" y="210">3.2</text><text x="236" y="210">11.1</text>
    </g>
    <rect x="308" y="106" width="292" height="114" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <line x1="346" y1="196" x2="574" y2="196" stroke="#334155" stroke-width="1.6"/>
    <line x1="346" y1="196" x2="346" y2="120" stroke="#334155" stroke-width="1.6"/>
    <path d="M 366,184 Q 410,162 464,134 Q 518,154 562,182" fill="none" stroke="#0284c7" stroke-width="2.4"/>
    <line x1="406" y1="165" x2="406" y2="196" stroke="#94a3b8" stroke-dasharray="3 3"/>
    <line x1="464" y1="134" x2="464" y2="196" stroke="#94a3b8" stroke-dasharray="3 3"/>
    <text x="406" y="210" text-anchor="middle" font-size="11">40</text>
    <text x="464" y="210" text-anchor="middle" font-size="11">75</text>
    <text x="546" y="210" text-anchor="middle" font-size="10">温度/℃</text>
    <text x="468" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">图三：FeSO₄ 转化率</text>
  `);

  // Q14: a、b 溶解度曲线
  I["chem-sz8-q14"] = wrap(360, 225, `
    <rect width="360" height="225" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <line x1="56" y1="184" x2="328" y2="184" stroke="#334155" stroke-width="1.8"/>
    <polygon points="334,184 325,180 325,188" fill="#334155"/>
    <text x="316" y="206" text-anchor="middle" font-size="11.5" font-weight="700">温度/℃</text>
    <line x1="56" y1="184" x2="56" y2="28" stroke="#334155" stroke-width="1.8"/>
    <polygon points="56,22 52,31 60,31" fill="#334155"/>
    <text x="88" y="34" font-size="11.5" font-weight="700">溶解度/g</text>
    <g stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3">
      <line x1="56" y1="94" x2="252" y2="94"/>
      <line x1="126" y1="94" x2="126" y2="184"/>
      <line x1="194" y1="54" x2="194" y2="184"/>
      <line x1="252" y1="94" x2="252" y2="184"/>
    </g>
    <path d="M 56,162 Q 168,154 252,94 Q 274,72 292,38" fill="none" stroke="#dc2626" stroke-width="2.6"/>
    <text x="298" y="42" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="800" fill="#dc2626">a</text>
    <path d="M 56,174 Q 94,130 126,94 Q 160,54 194,54 Q 224,54 252,94 Q 276,126 300,148" fill="none" stroke="#0284c7" stroke-width="2.6"/>
    <text x="306" y="152" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="800" fill="#0284c7">b</text>
    <circle cx="252" cy="94" r="4" fill="#1e293b"/>
    <g font-family="Times New Roman, serif" font-size="12.5" font-style="italic" font-weight="700" fill="#334155" text-anchor="middle">
      <text x="56" y="200">0</text><text x="126" y="200">t₁</text><text x="194" y="200">t₂</text><text x="252" y="200">t₃</text>
    </g>
  `);

  // Q17(4): 废水回收流程图（严格只写原卷标签：加过量的A / 操作Ⅰ / 固体X / 加适量的B / 操作Ⅱ / 固体Y / 溶液Z / 操作Ⅲ，绝不泄露 Zn、H₂SO₄、Cu！）
  I["chem-sz8-q17"] = wrap(540, 155, `
    <rect width="540" height="155" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <g font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" text-anchor="middle">
      <rect x="14" y="54" width="130" height="44" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
      <text x="79" y="73" fill="#0369a1">含硫酸锌和硫酸铜</text><text x="79" y="90" fill="#0369a1">的工业废水</text>
      <path d="M 144,76 L 210,76 M 210,40 L 210,114 M 210,40 L 228,40 M 210,114 L 228,114" fill="none" stroke="#334155" stroke-width="1.8"/>
      <text x="177" y="68" font-size="10.5" fill="#1e293b">加过量的 A</text>
      <text x="177" y="92" font-size="10.5" fill="#475569">操作Ⅰ</text>
      <rect x="228" y="22" width="70" height="34" rx="6" fill="#fef3c7" stroke="#d97706"/><text x="263" y="43" fill="#92400e">固体 X</text>
      <rect x="228" y="98" width="70" height="34" rx="6" fill="#dcfce7" stroke="#16a34a"/><text x="263" y="119" fill="#15803d">溶液 Z</text>
      <path d="M 298,39 L 364,39 M 364,22 L 364,66 M 364,22 L 380,22 M 364,66 L 380,66" fill="none" stroke="#334155" stroke-width="1.8"/>
      <text x="331" y="32" font-size="10.5" fill="#1e293b">加适量的 B</text>
      <text x="331" y="54" font-size="10.5" fill="#475569">操作Ⅱ</text>
      <rect x="380" y="10" width="66" height="28" rx="6" fill="#fed7aa" stroke="#ea580c"/><text x="413" y="28" fill="#9a3412">固体 Y</text>
      <rect x="380" y="52" width="66" height="28" rx="6" fill="#dcfce7" stroke="#16a34a"/><text x="413" y="70" fill="#15803d">溶液 Z</text>
      <path d="M 298,115 L 456,115 L 456,66 L 446,66 M 456,90 L 474,90" fill="none" stroke="#334155" stroke-width="1.8"/>
      <text x="462" y="132" font-size="10" fill="#475569">操作Ⅲ</text>
      <rect x="474" y="68" width="56" height="44" rx="6" fill="#f0fdf4" stroke="#15803d"/><text x="502" y="88" font-size="10.5" fill="#15803d">硫酸锌</text><text x="502" y="104" font-size="10.5" fill="#15803d">固体</text>
    </g>
  `);

  // Q18 Ⅰ: 装置 A/B + 数字化制氧图2 + 自制制氧机（严格无“高锰酸钾选A”“防熔液流出”“观察气泡控速”等任何剧透！）
  I["chem-sz8-q18-1"] = wrap(620, 210, `
    <rect width="620" height="210" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <g font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">
      <rect x="10" y="12" width="136" height="186" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <rect x="36" y="52" width="68" height="20" rx="6" fill="#e9d5ff" stroke="#7e22ce" transform="rotate(14 70 62)"/>
      <path d="M 54,126 Q 48,112 54,98 Q 60,112 54,126 Z" fill="#f97316"/>
      <text x="78" y="176" font-size="13">A</text>

      <rect x="154" y="12" width="112" height="186" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <polygon points="210,64 176,138 244,138" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
      <line x1="202" y1="30" x2="202" y2="128" stroke="#334155" stroke-width="2"/>
      <text x="210" y="176" font-size="13">B</text>

      <rect x="274" y="12" width="166" height="186" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <line x1="304" y1="146" x2="424" y2="146" stroke="#334155" stroke-width="1.5"/>
      <line x1="304" y1="146" x2="304" y2="46" stroke="#334155" stroke-width="1.5"/>
      <path d="M 304,122 L 392,126 L 408,52" fill="none" stroke="#dc2626" stroke-width="2.4"/>
      <g font-family="Times New Roman, serif" font-size="9.5" fill="#334155">
        <text x="294" y="124">20</text><text x="294" y="92">25</text><text x="294" y="58">30</text>
        <text x="304" y="160">0</text><text x="356" y="160">200</text><text x="408" y="160">400℃</text>
      </g>
      <text x="357" y="34" font-size="10.5">图 2（氧气含量-温度）</text>

      <rect x="448" y="12" width="162" height="186" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <rect x="466" y="60" width="54" height="82" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
      <text x="493" y="96" font-size="9.5" fill="#0369a1">过氧化氢</text><text x="493" y="132" font-size="9.5">二氧化锰</text>
      <rect x="540" y="76" width="48" height="66" rx="6" fill="#bae6fd" stroke="#0369a1" stroke-width="1.8"/>
      <text x="564" y="114" font-size="9.5" fill="#0369a1">水</text>
      <polyline points="493,60 493,40 564,40 564,132" fill="none" stroke="#334155" stroke-width="2"/>
      <text x="529" y="176">自制“制氧机”</text>
    </g>
  `);

  // Q18 Ⅱ: 水煤气测氧化铁纯度（严格无“夺氧总量a=1.2g → 50%”答案剧透！）
  I["chem-sz8-q18-2"] = wrap(600, 150, `
    <rect width="600" height="150" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <g font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">
      <text x="38" y="76" fill="#0369a1">水煤气 →</text>
      <rect x="74" y="42" width="84" height="66" rx="6" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.8"/>
      <text x="116" y="68">A₁</text><text x="116" y="88" font-size="10.5" fill="#a16207">浓硫酸</text>
      <line x1="158" y1="74" x2="188" y2="74" stroke="#334155" stroke-width="2"/>
      <rect x="188" y="54" width="124" height="38" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
      <text x="250" y="77" fill="#b91c1c">B：氧化铁样品</text>
      <path d="M 250,122 Q 242,108 250,94 Q 258,108 250,122 Z" fill="#f97316"/>
      <line x1="312" y1="74" x2="342" y2="74" stroke="#334155" stroke-width="2"/>
      <rect x="342" y="42" width="104" height="66" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
      <text x="394" y="68">A₂</text><text x="394" y="88" font-size="10.5" fill="#0369a1">浓硫酸</text>
      <line x1="446" y1="74" x2="472" y2="74" stroke="#334155" stroke-width="2"/>
      <rect x="472" y="42" width="114" height="66" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
      <text x="529" y="68">C</text><text x="529" y="88" font-size="10.5" fill="#15803d">氢氧化钠溶液</text>
    </g>
  `);

  // Q19(2)-(3): 侯氏制碱原理图 + 沉淀曲线（严格删除底部“CO₂、H₂O循环利用｜副产NH₄Cl作氮肥”答案剧透！）
  I["chem-sz8-q19"] = wrap(600, 200, `
    <rect width="600" height="200" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="12" y="12" width="318" height="176" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="171" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">海水“制碱”生产原理示意图</text>
    <text x="171" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">NaCl + NH₃ + CO₂ + H₂O ⇌ NaHCO₃ + NH₄Cl</text>
    <line x1="214" y1="80" x2="214" y2="112" stroke="#0284c7" stroke-width="2"/><polygon points="214,118 209,108 219,108" fill="#0284c7"/>
    <text x="171" y="136" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">2NaHCO₃ —(△)→ Na₂CO₃ + CO₂↑ + H₂O</text>
    <path d="M 244,144 L 244,168 L 146,168 L 146,82" fill="none" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="4 2"/>
    <path d="M 284,122 L 284,54 L 182,54 L 182,60" fill="none" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="4 2"/>

    <rect x="342" y="12" width="246" height="176" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <line x1="382" y1="154" x2="564" y2="154" stroke="#334155" stroke-width="1.6"/>
    <line x1="382" y1="154" x2="382" y2="34" stroke="#334155" stroke-width="1.6"/>
    <polyline points="382,154 462,64 554,64" fill="none" stroke="#0284c7" stroke-width="2.6"/>
    <line x1="462" y1="64" x2="462" y2="154" stroke="#94a3b8" stroke-dasharray="3 3"/>
    <line x1="536" y1="64" x2="536" y2="154" stroke="#94a3b8" stroke-dasharray="3 3"/>
    <circle cx="462" cy="64" r="3.8" fill="#0284c7"/><text x="462" y="54" text-anchor="middle" font-size="12" font-weight="800" fill="#1e293b">A</text>
    <circle cx="536" cy="64" r="3.8" fill="#0284c7"/><text x="536" y="54" text-anchor="middle" font-size="12" font-weight="800" fill="#1e293b">B</text>
    <text x="462" y="170" text-anchor="middle" font-size="11.5" font-weight="700">80</text>
    <text x="536" y="170" text-anchor="middle" font-size="11.5" font-weight="700">160</text>
    <text x="472" y="184" text-anchor="middle" font-size="10.5" fill="#475569">NaOH 溶液质量/g</text>
  `);

  // Q20(2): 固体样品 A、B 探究流程图
  I["chem-sz8-q20"] = wrap(580, 175, `
    <rect width="580" height="175" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <g font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" text-anchor="middle">
      <rect x="14" y="24" width="84" height="34" rx="6" fill="#fef3c7" stroke="#b45309"/><text x="56" y="45" fill="#92400e">固体样品 A</text>
      <path d="M 98,41 L 164,41 M 164,22 L 164,62 M 164,22 L 182,22 M 164,62 L 182,62" fill="none" stroke="#334155" stroke-width="1.8"/>
      <text x="131" y="34" font-size="10" fill="#0369a1">Ⅰ.加适量水</text>
      <rect x="182" y="10" width="88" height="24" rx="5" fill="#e0f2fe" stroke="#0284c7"/><text x="226" y="26">无色气体 C</text>
      <rect x="182" y="48" width="88" height="26" rx="5" fill="#eff6ff" stroke="#2563eb"/><text x="226" y="65">无色溶液 D</text>
      <rect x="14" y="110" width="84" height="34" rx="6" fill="#dcfce7" stroke="#16a34a"/><text x="56" y="131" fill="#15803d">固体样品 B</text>
      <path d="M 98,127 L 164,127 M 164,106 L 164,148 M 164,106 L 182,106 M 164,148 L 182,148" fill="none" stroke="#334155" stroke-width="1.8"/>
      <text x="131" y="118" font-size="9.5" fill="#dc2626">Ⅱ.Na₂SO₄过滤</text>
      <rect x="182" y="94" width="88" height="26" rx="5" fill="#eff6ff" stroke="#2563eb"/><text x="226" y="111">无色溶液 E</text>
      <rect x="182" y="136" width="88" height="26" rx="5" fill="#f1f5f9" stroke="#475569"/><text x="226" y="153">白色沉淀 F</text>
      <path d="M 270,61 L 310,61 L 310,107 L 270,107 M 310,84 L 424,84 M 424,58 L 424,110 M 424,58 L 444,58 M 424,110 L 444,110" fill="none" stroke="#334155" stroke-width="1.8"/>
      <text x="366" y="76" font-size="10" fill="#7e22ce">Ⅲ.加适量 MgCl₂ 过滤</text>
      <rect x="444" y="42" width="118" height="30" rx="6" fill="#f0fdf4" stroke="#16a34a"/><text x="503" y="61" fill="#15803d">无色溶液 G</text>
      <rect x="444" y="96" width="118" height="30" rx="6" fill="#f1f5f9" stroke="#475569"/><text x="503" y="115">白色沉淀 H</text>
    </g>
  `);
})();