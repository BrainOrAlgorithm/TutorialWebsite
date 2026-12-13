/**
 * 泉城学库 PRO · 2025年4月济南市槐荫区九年级历史一模调研真题 出版级 1:1 高清文物/地图与矢量图表库（零剧透版）
 * 混合出版架构：
 * - 博物馆级《琅琊刻石拓片》（图1）与人教版全彩《古代主要文明示意图》（图4）采用 2K 1:1 出版级高清重制图版（经逐字人工目视核验，零水印、零剧透）
 * - 古代边疆管理表（图2）、1912-1921在华企业比重双饼图（图3）、夏商周单元目录（图5）、英美法律文献对照表（图6）采用无限清晰矢量 SVG
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function plateImg(relPath, alt, maxW) {
    const mw = maxW ? `max-width:${maxW}px;margin:0 auto;` : "";
    return `<img src="${relPath}" alt="${alt}" class="exam-fig-img" loading="lazy" style="display:block;width:100%;${mw}height:auto;border-radius:10px;background:#ffffff;" />`;
  }

  function hWrap(w, h, body) {
    return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="历史原卷矢量图示"><rect width="${w}" height="${h}" rx="12" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>${body}</svg>`;
  }

  // 图1（第2题）：博物馆级 2K 秦《琅琊刻石拓片》
  I["his9-hy1-f1"] = plateImg("assets/exams/his9-hy1/f1.svg", "琅琊刻石拓片", 340);

  // 图2（第9题）：中国古代边疆管理措施表（高清矢量）
  I["his9-hy1-f2"] = hWrap(480, 198, `
    <g transform="translate(24,18)" font-family="Microsoft YaHei, sans-serif" font-size="13.5" fill="#0f172a" text-anchor="middle">
      <rect x="0" y="0" width="432" height="160" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
      <rect x="0" y="0" width="432" height="32" fill="#f1f5f9" stroke="#0f172a" stroke-width="1.6"/>
      <line x1="168" y1="0" x2="168" y2="160" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="0" y1="64" x2="432" y2="64" stroke="#334155" stroke-width="1.2"/>
      <line x1="0" y1="96" x2="432" y2="96" stroke="#334155" stroke-width="1.2"/>
      <line x1="0" y1="128" x2="432" y2="128" stroke="#334155" stroke-width="1.2"/>
      <text x="84" y="22" font-weight="800">时期</text>
      <text x="300" y="22" font-weight="800">措施</text>
      <text x="84" y="54">西汉</text><text x="300" y="54">设置西域都护</text>
      <text x="84" y="86">唐朝</text><text x="300" y="86">设置安西都护府、北庭都护府</text>
      <text x="84" y="118">元朝</text><text x="300" y="118">设北庭都元帅府</text>
      <text x="84" y="150">清朝</text><text x="300" y="150">设置伊犁将军</text>
    </g>
  `);

  // 图3（第17题）：1912—1921年外国资本主义在华企业比重变化双饼图（高清矢量）
  I["his9-hy1-f3"] = hWrap(540, 210, `
    <g transform="translate(116,96)">
      <path d="M0,0 L0,-68 A68,68 0 0 1 40.7,54.5 Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
      <path d="M0,0 L40.7,54.5 A68,68 0 1 1 0,-68 Z" fill="#595959" stroke="#0f172a" stroke-width="1.6"/>
      <text x="34" y="6" text-anchor="middle" font-family="Arial, sans-serif" font-size="13.5" font-weight="800" fill="#0f172a">39.8%</text>
      <text x="-76" y="-50" text-anchor="middle" font-family="Arial, sans-serif" font-size="13.5" font-weight="800" fill="#0f172a">60.2%</text>
      <text x="0" y="94" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="14" font-weight="800" fill="#0f172a">1912年</text>
    </g>
    <g transform="translate(292,96)">
      <path d="M0,0 L0,-68 A68,68 0 0 1 61.2,-29.7 Z" fill="#595959" stroke="#0f172a" stroke-width="1.6"/>
      <path d="M0,0 L61.2,-29.7 A68,68 0 1 1 0,-68 Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
      <text x="-10" y="16" text-anchor="middle" font-family="Arial, sans-serif" font-size="13.5" font-weight="800" fill="#0f172a">82.2%</text>
      <text x="64" y="-54" text-anchor="middle" font-family="Arial, sans-serif" font-size="13.5" font-weight="800" fill="#0f172a">17.8%</text>
      <line x1="48" y1="-48" x2="34" y2="-38" stroke="#0f172a" stroke-width="1.2"/>
      <text x="0" y="94" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="14" font-weight="800" fill="#0f172a">1921年</text>
    </g>
    <g transform="translate(394,44)" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="700" fill="#0f172a">
      <rect x="0" y="10" width="38" height="22" fill="#595959" stroke="#0f172a" stroke-width="1.4"/>
      <text x="46" y="18">外国资本主义</text>
      <text x="46" y="36">在华企业</text>
      <rect x="0" y="76" width="38" height="22" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
      <text x="46" y="84">中国民族资</text>
      <text x="46" y="102">本主义企业</text>
    </g>
  `);

  // 图4（第18题）：人教版 2K 全彩《古代主要文明示意图》
  I["his9-hy1-f4"] = plateImg("assets/exams/his9-hy1/f4.svg", "古代主要文明示意图");

  // 图5（第25题）：夏商周单元目录方框（严格空白待填，零剧透！）
  I["his9-hy1-f5"] = hWrap(340, 210, `
    <g transform="translate(26,18)" font-family="KaiTi, STKaiti, Microsoft YaHei, serif" fill="#0f172a">
      <rect x="0" y="0" width="288" height="174" rx="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
      <text x="20" y="34" font-size="15" font-weight="800">夏商周时期：____________</text>
      <line x1="16" y1="46" x2="272" y2="46" stroke="#cbd5e1" stroke-width="1"/>
      <g font-size="14" font-weight="700">
        <text x="28" y="72">第 4 课　夏商周的更替</text>
        <text x="28" y="96">第 5 课　青铜器与甲骨文</text>
        <text x="28" y="120">第 6 课　动荡的春秋时期</text>
        <text x="28" y="144">第 7 课　战国时期的社会变化</text>
        <text x="28" y="166">第 8 课　百家争鸣</text>
      </g>
    </g>
  `);

  // 图6（第27题材料一）：两栏近代法律文献条款对照表（严格保留①②空白，零剧透！）
  I["his9-hy1-f6"] = hWrap(620, 240, `
    <g transform="translate(16,14)" font-family="Microsoft YaHei, sans-serif" font-size="11" fill="#0f172a">
      <rect x="0" y="0" width="588" height="212" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
      <line x1="286" y1="0" x2="286" y2="212" stroke="#0f172a" stroke-width="1.5"/>
      <text x="12" y="24">1. 凡未经议会同意，以国王权威停止法律或停</text>
      <text x="12" y="42">止法律实施之僭越权力，为非法权力。</text>
      <text x="12" y="60" fill="#64748b">…………</text>
      <text x="12" y="78">4. 凡未经议会准许，借口国王特权，为国王而</text>
      <text x="12" y="96">征收，或供国王使用而征收金钱，超出议会准</text>
      <text x="12" y="114">许之时限或方式者，皆为非法。</text>
      <text x="12" y="132" fill="#64748b">…………</text>
      <text x="12" y="150">6. 除经议会同意外，平时在本王国内征募或维</text>
      <text x="12" y="168">持常备军，皆属违法。</text>
      <text x="272" y="198" text-anchor="end" font-size="12" font-weight="800">——《①____________》</text>
      <text x="298" y="24">第一条第一款：本宪法所授予的全部立法权均</text>
      <text x="298" y="42">属于由参议院和众议院组成的合众国国会。</text>
      <text x="298" y="62">第二条第一款：行政权属于美利坚合众国总统。</text>
      <text x="298" y="82">第三条第一款：合众国的司法权属于最高法院</text>
      <text x="298" y="100">以及由国会随时下令设立的低级法院。</text>
      <text x="298" y="120">第六条：本宪法及依照本宪法所制定之合众国</text>
      <text x="298" y="138">法律……均为全国的最高法律；即使与任何一</text>
      <text x="298" y="156">州的宪法或法律相抵触，各州的法官仍应遵守。</text>
      <text x="574" y="198" text-anchor="end" font-size="12" font-weight="800">——《②____________》</text>
    </g>
  `);
})();
