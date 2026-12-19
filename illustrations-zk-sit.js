/**
 * 泉城题库 · 2022–2026 济南中考 + 2026 各区一模/二模/三模/冲刺情景运用全集映射表（145 题全映射）
 * 注：旧版 1,070 行几何 <svg> 占位图已彻底清除；全部 145 幅 1:1 原卷超清图均由 illustrations-hd-overrides.js 挂载。
 */
(function () {
  const M = (window.JINAN_PAPER_VISUAL_MAP = window.JINAN_PAPER_VISUAL_MAP || { sections: {}, questions: {}, options: {}, answers: {} });
  const p1 = "jn-9-zk-sit-2026";
  const p2 = "jn-9-mokao-sit-2026";
  const p1Sets = [
    ["sec-zk26", "zk26", [76, 77, 78, 79, 80]],
    ["sec-zk25", "zk25", [76, 77, 78, 79, 80]],
    ["sec-zk24", "zk24", [76, 77, 78, 79, 80]],
    ["sec-zk23", "zk23", [76, 77, 78, 79, 80]],
    ["sec-zk22", "zk22", [91, 92, 93, 94, 95]],
    ["sec-ym-lx", "ym-lx", [76, 77, 78, 79, 80]],
    ["sec-ym-sz", "ym-sz", [76, 77, 78, 79, 80]],
    ["sec-ym-lc", "ym-lc", [76, 77, 78, 79, 80]],
    ["sec-ym-tq", "ym-tq", [76, 77, 78, 79, 80]],
    ["sec-ym-hy", "ym-hy", [76, 77, 78, 79, 80]],
    ["sec-ym-gx", "ym-gx", [76, 77, 78, 79, 80]],
    ["sec-ym-zq", "ym-zq", [76, 77, 78, 79, 80]],
    ["sec-ym-py", "ym-py", [76, 77, 78, 79, 80]],
    ["sec-ym-sh", "ym-sh", [76, 77, 78, 79, 80]]
  ];
  const p2Sets = [
    ["sec-em-lx", "em-lx", [76, 77, 78, 79, 80]],
    ["sec-em-sz", "em-sz", [76, 77, 78, 79, 80]],
    ["sec-em-lc", "em-lc", [76, 77, 78, 79, 80]],
    ["sec-em-tq", "em-tq", [76, 77, 78, 79, 80]],
    ["sec-em-cq", "em-cq", [76, 77, 78, 79, 80]],
    ["sec-em-gx", "em-gx", [76, 77, 78, 79, 80]],
    ["sec-em-hy", "em-hy", [76, 77, 78, 79, 80]],
    ["sec-em-jy", "em-jy", [76, 77, 78, 79, 80]],
    ["sec-em-zq", "em-zq", [76, 77, 78, 79, 80]],
    ["sec-em-sh", "em-sh", [76, 77, 78, 79, 80]],
    ["sec-sm-lx", "sm-lx", [76, 77, 78, 79, 80]],
    ["sec-sm-tq", "sm-tq", [76, 77, 78, 79, 80]],
    ["sec-cc1", "cc1", [76, 77, 78, 79, 80]],
    ["sec-cc2", "cc2", [76, 77, 78, 79, 80]],
    ["sec-cc3", "cc3", [76, 77, 78, 79, 80]]
  ];
  p1Sets.forEach(([secId, prefix, nums]) => {
    nums.forEach((n) => { M.questions[`${p1}::${secId}::${n}`] = `${prefix}-${n}`; });
  });
  p2Sets.forEach(([secId, prefix, nums]) => {
    nums.forEach((n) => { M.questions[`${p2}::${secId}::${n}`] = `${prefix}-${n}`; });
  });
})();
