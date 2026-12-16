/**
 * 泉城学库 PRO · 2026年11月济南市槐荫区八年级语文期中质量检测 1:1 矢量图示库
 * 全部采用高清晰度矢量 SVG，零剧透、零水印、可无限缩放
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function cWrap(w, h, body, label) {
    return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || '语文原卷矢量图示'}" style="display:block;width:100%;height:auto;background:#ffffff;border-radius:10px;"><rect width="${w}" height="${h}" rx="10" fill="#fcfdff" stroke="#dbeafe" stroke-width="1.2"/>${body}</svg>`;
  }

  // Q4: 济南地铁app使用指南 + 4号线 + 公交导览图
  I["cn8-hy26-q4"] = cWrap(540, 165, `
    <g font-size="10.5" fill="#0f172a">
      <rect x="15" y="16" width="245" height="132" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
      <text x="137" y="38" text-anchor="middle" font-weight="700" fill="#1d4ed8">济南地铁 app 使用指南</text>
      <text x="26" y="62">1. 注册核验：完成注册与实名认证，开通免密支付</text>
      <text x="26" y="88">2. 路线查询：输入起终点，查看时长与首末班</text>
      <text x="26" y="114">3. 扫码通行：调出动态乘车码，扫码进出站</text>
      <rect x="275" y="16" width="250" height="60" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="400" y="36" text-anchor="middle" font-weight="600">地铁4号线：腊山 → 省体育中心站 (22分钟)</text>
      <text x="400" y="56" text-anchor="middle" font-size="9.5" fill="#475569">途径：腊山 - 段店 - ... - 八一立交桥 - 省体育中心</text>
      <rect x="275" y="88" width="250" height="60" rx="8" fill="#fff7ed" stroke="#f97316"/>
      <text x="400" y="108" text-anchor="middle" font-weight="600">公交路线导览图 (57分钟)</text>
      <text x="400" y="128" text-anchor="middle" font-size="9.5" fill="#475569">段店 → ... → 省体育中心站</text>
    </g>
  `, "济南地铁APP与公交路线导览图");

  // Q14(1): 使至塞上配图
  I["cn8-hy26-q14"] = cWrap(340, 130, `
    <rect x="20" y="15" width="300" height="100" rx="8" fill="#fefce8" stroke="#eab308"/>
    <line x1="20" y1="82" x2="320" y2="82" stroke="#ca8a04" stroke-width="1.5"/>
    <line x1="95" y1="82" x2="95" y2="25" stroke="#64748b" stroke-width="2.5" stroke-dasharray="6 2"/>
    <path d="M120,115 Q175,92 245,82" fill="none" stroke="#0284c7" stroke-width="3"/>
    <circle cx="265" cy="70" r="14" fill="#ef4444" opacity="0.85"/>
    <text x="170" y="108" text-anchor="middle" font-size="10" fill="#78350f">大漠孤烟直，长河落日圆</text>
  `, "使至塞上诗意插画");

  // Q19(材料三): 新闻体裁几何剖面对比图
  I["cn8-hy26-q19"] = cWrap(440, 145, `
    <g font-size="11" fill="#0f172a">
      <text x="30" y="36" font-weight="600">新闻事件</text><rect x="120" y="22" width="180" height="22" rx="11" fill="#e2e8f0" stroke="#64748b"/>
      <text x="30" y="68" font-weight="600">消息</text><line x1="120" y1="64" x2="300" y2="64" stroke="#0f172a" stroke-width="2"/>
      <text x="30" y="100" font-weight="600">特写</text><circle cx="210" cy="96" r="12" fill="#94a3b8"/><text x="315" y="100" fill="#0284c7">横剖面</text>
      <text x="30" y="132" font-weight="600">通讯</text><rect x="120" y="120" width="180" height="14" fill="#94a3b8"/><text x="315" y="132" fill="#0284c7">纵剖面</text>
    </g>
  `, "新闻体裁横剖面与纵剖面对比图");
})();