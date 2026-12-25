/**
 * 泉城题库 · 组卷分享短链编解码 & 成绩诊断战报长图生成（零后端、纯本地 Retina Canvas）
 * 1) 支持将智能组卷试题篮压缩为短 URL（#/share/...），老师/家长一键发群，学生点开即做
 * 2) 支持交卷后一键生成高清 1080px 成绩诊断战报 PNG 长图，清晰展示正确率、分知识点得分与连续打卡天数
 */
(function () {
  const UI = window.QCUI;
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

  // ==================== UTF-8 安全 Base64URL 编解码 ====================
  function toB64Url(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = "";
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function fromB64Url(b64) {
    const pad = b64.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((b64.length + 3) % 4);
    const bin = atob(pad);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  function encodeSharePayload(obj) {
    return toB64Url(JSON.stringify(obj));
  }
  function decodeSharePayload(code) {
    try {
      const obj = JSON.parse(fromB64Url(String(code || "").trim()));
      return (obj && typeof obj === "object") ? obj : null;
    } catch { return null; }
  }

  async function copyText(txt, okMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(txt);
      } else {
        const ta = document.createElement("textarea");
        ta.value = txt; ta.style.cssText = "position:fixed;opacity:0";
        document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
      }
      UI.toast(okMsg || "已复制到剪贴板");
    } catch {
      UI.toast("复制未成功，请长按框内文字手动复制");
    }
  }

  // ==================== 分享弹窗 ====================
  function openShareModal({ title, subject, grade, count, estMin, url }) {
    const old = document.getElementById("qcShareModal");
    if (old) old.remove();
    const wechatMsg = `【泉城题库 · 定制练习】《${title}》（${subject} · 共 ${count} 题/篇，约 ${estMin} 分钟）\n点开链接直接在线作答，交卷自动批改并附逐题精讲：\n${url}`;
    const box = document.createElement("div");
    box.id = "qcShareModal";
    box.className = "modal-backdrop";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-labelledby", "qcShareTitle");
    box.innerHTML = `<div class="modal-card sh-modal">
      <div class="modal-h">
        <div>
          <h3 id="qcShareTitle">分享定制试卷给学生 / 家长</h3>
          <p>无需登录、零流量服务器，对方点开链接即可直接在线作答并自动批改。</p>
        </div>
        <button type="button" class="x-ic" data-sh-close aria-label="关闭"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      </div>
      <div class="sh-meta">
        <span class="qc-inline-tag">${esc(subject || "综合")}</span>
        ${grade ? `<span class="sc-pill">${esc(grade)}</span>` : ""}
        <span class="sc-pill">${count} 题/篇 · 约 ${estMin} 分钟</span>
      </div>
      <div class="sh-block">
        <label for="shUrlInp">直达作答链接</label>
        <div class="sh-row">
          <input id="shUrlInp" type="text" readonly value="${esc(url)}" />
          <button type="button" class="btn btn-primary btn-sm" data-sh-copy-url>复制链接</button>
        </div>
      </div>
      <div class="sh-block">
        <label for="shMsgTa">微信群 / 家长转发文案（已自动排好版）</label>
        <textarea id="shMsgTa" rows="4" readonly>${esc(wechatMsg)}</textarea>
        <div class="sh-acts">
          <button type="button" class="btn btn-primary" data-sh-copy-msg>一键复制微信转发文案</button>
          <a class="btn" href="${esc(url)}" data-sh-close>立即预览打开 →</a>
        </div>
      </div>
    </div>`;
    document.body.appendChild(box);
    box.addEventListener("click", (e) => {
      if (e.target === box || e.target.closest("[data-sh-close]")) { box.remove(); return; }
      if (e.target.closest("[data-sh-copy-url]")) copyText(url, "直达链接已复制，发给学生点开即做！");
      if (e.target.closest("[data-sh-copy-msg]")) copyText(wechatMsg, "微信群分享文案已复制！");
    });
    const onKey = (e) => { if (e.key === "Escape") { box.remove(); document.removeEventListener("keydown", onKey); } };
    document.addEventListener("keydown", onKey);
  }

  // ==================== Canvas 高清成绩诊断战报长图（1080px Retina PNG） ====================
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function wrapLines(ctx, text, maxW) {
    const chars = [...String(text || "")];
    const lines = [];
    let cur = "";
    chars.forEach((ch) => {
      if (ctx.measureText(cur + ch).width > maxW && cur) { lines.push(cur); cur = ch; }
      else cur += ch;
    });
    if (cur) lines.push(cur);
    return lines;
  }

  function buildPosterDataURL(info) {
    const W = 1080;
    const bars = (info.bars || []).slice(0, 8);
    const weak = (info.weak || []).slice(0, 3);
    const titleLinesMax = 2;
    const baseH = 540 + (bars.length ? 90 + bars.length * 56 : 0) + (weak.length ? 120 + weak.length * 46 : 96) + 120;
    const H = Math.max(760, baseH);

    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    const fontUi = '"PingFang SC","Microsoft YaHei","Noto Sans SC",system-ui,sans-serif';

    // 明亮柔和背景底板
    const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0, "#eef4fd");
    bgGrad.addColorStop(0.28, "#f7f9fc");
    bgGrad.addColorStop(1, "#f2f5fa");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // 主卡片白底
    const pad = 48;
    const cardW = W - pad * 2;
    roundRect(ctx, pad, 44, cardW, H - 120, 28);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#e2e8f2";
    ctx.stroke();

    // 顶部清爽蓝色顶栏
    roundRect(ctx, pad, 44, cardW, 132, 28);
    ctx.fillStyle = "#1456c8";
    ctx.fill();
    ctx.fillRect(pad, 140, cardW, 36);

    ctx.fillStyle = "rgba(255,255,255,0.88)";
    ctx.font = `600 22px ${fontUi}`;
    ctx.fillText("泉城题库 · 济南初中真题成绩诊断战报", pad + 40, 96);

    ctx.fillStyle = "#ffffff";
    ctx.font = `700 32px ${fontUi}`;
    const todayStr = new Date().toLocaleDateString("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit" });
    ctx.fillText(info.subject ? `${info.subject}${info.grade ? ` · ${info.grade}` : ""} 练习战报` : "真题练习战报", pad + 40, 145);

    ctx.textAlign = "right";
    ctx.fillStyle = "rgba(255,255,255,0.86)";
    ctx.font = `500 22px ${fontUi}`;
    ctx.fillText(todayStr, W - pad - 40, 96);
    if (info.streak > 0) {
      ctx.fillStyle = "#ffe58f";
      ctx.font = `600 24px ${fontUi}`;
      ctx.fillText(`连续打卡第 ${info.streak} 天`, W - pad - 40, 145);
    }
    ctx.textAlign = "left";

    // 试卷标题
    let y = 224;
    ctx.fillStyle = "#1b2130";
    ctx.font = `700 32px ${fontUi}`;
    const tLines = wrapLines(ctx, info.title || "泉城题库真题练习", cardW - 80).slice(0, titleLinesMax);
    tLines.forEach((ln) => { ctx.fillText(ln, pad + 40, y); y += 44; });

    // 核心得分环 + 指标卡片
    y += 12;
    const cx = pad + 132, cy = y + 96, rad = 82;
    const acc = Math.max(0, Math.min(100, Number(info.accuracy) || 0));
    ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.lineWidth = 16; ctx.strokeStyle = "#e8edf5"; ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, rad, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * acc) / 100);
    ctx.lineWidth = 16; ctx.lineCap = "round";
    ctx.strokeStyle = acc >= 85 ? "#0f7a55" : acc >= 60 ? "#1456c8" : "#c2352b";
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.fillStyle = "#1b2130";
    ctx.font = `700 48px ${fontUi}`;
    ctx.fillText(`${acc}%`, cx, cy + 12);
    ctx.fillStyle = "#6f7889";
    ctx.font = `500 20px ${fontUi}`;
    ctx.fillText("正确率", cx, cy + 44);
    ctx.textAlign = "left";

    // 右侧三项统计
    const sx = pad + 260;
    const statsList = [
      ["答对题数", `${info.correct || 0} / ${info.gradable || 0} 题`],
      ["本次用时", `${info.usedMin || 1} 分钟`],
      ["综合评价", acc >= 90 ? "优秀 · 冲刺尖子" : acc >= 80 ? "良好 · 稳步提升" : acc >= 60 ? "达标 · 精准补弱" : "摸底 · 靶向突破"]
    ];
    statsList.forEach(([k, v], i) => {
      const sy = y + 26 + i * 60;
      roundRect(ctx, sx, sy - 26, cardW - 300, 48, 12);
      ctx.fillStyle = "#f6f8fb";
      ctx.fill();
      ctx.fillStyle = "#6f7889";
      ctx.font = `500 22px ${fontUi}`;
      ctx.fillText(k, sx + 20, sy + 6);
      ctx.textAlign = "right";
      ctx.fillStyle = "#1b2130";
      ctx.font = `700 24px ${fontUi}`;
      ctx.fillText(v, W - pad - 58, sy + 6);
      ctx.textAlign = "left";
    });

    y += 224;

    // 分知识点/题型条形图
    if (bars.length) {
      ctx.fillStyle = "#1b2130";
      ctx.font = `700 26px ${fontUi}`;
      ctx.fillText("各知识点 / 题型掌握表现", pad + 40, y);
      y += 38;
      bars.forEach((b) => {
        const pct = b.n ? Math.round((b.ok / b.n) * 100) : 0;
        const barX = pad + 310, barW = cardW - 460;
        ctx.fillStyle = "#475063";
        ctx.font = `500 22px ${fontUi}`;
        const nm = b.t.length > 11 ? b.t.slice(0, 10) + "…" : b.t;
        ctx.fillText(nm, pad + 40, y + 6);

        roundRect(ctx, barX, y - 10, barW, 18, 9);
        ctx.fillStyle = "#ebeff5";
        ctx.fill();

        roundRect(ctx, barX, y - 10, Math.max(18, Math.round((barW * pct) / 100)), 18, 9);
        ctx.fillStyle = pct >= 85 ? "#0f7a55" : pct >= 60 ? "#1456c8" : "#c2352b";
        ctx.fill();

        ctx.textAlign = "right";
        ctx.fillStyle = "#1b2130";
        ctx.font = `600 22px ${fontUi}`;
        ctx.fillText(`${b.ok}/${b.n}`, W - pad - 42, y + 6);
        ctx.textAlign = "left";
        y += 52;
      });
      y += 18;
    }

    // 提分建议 / 全对通关块
    if (weak.length) {
      roundRect(ctx, pad + 40, y, cardW - 80, 74 + weak.length * 42, 16);
      ctx.fillStyle = "#fdf4f3";
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "#f2c6c0";
      ctx.stroke();

      ctx.fillStyle = "#c2352b";
      ctx.font = `700 24px ${fontUi}`;
      ctx.fillText("下一步优先攻克薄弱点（点每题红圈 ✕ 可收入错题本）：", pad + 66, y + 42);
      weak.forEach((w, idx) => {
        ctx.fillStyle = "#1b2130";
        ctx.font = `500 22px ${fontUi}`;
        ctx.fillText(`${idx + 1}. ${w.t}（本次 ${w.ok}/${w.n} 题，建议去“每日一练 → 薄弱诊断”靶向巩固）`, pad + 66, y + 84 + idx * 42, cardW - 132);
      });
    } else {
      roundRect(ctx, pad + 40, y, cardW - 80, 82, 16);
      ctx.fillStyle = "#e9f6f0";
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "#a9dac6";
      ctx.stroke();
      ctx.fillStyle = "#0f7a55";
      ctx.font = `700 26px ${fontUi}`;
      ctx.fillText("本次练习全对通关！基础非常扎实，继续保持每日打卡习惯。", pad + 66, y + 50);
    }

    // 底部品牌角标
    ctx.textAlign = "center";
    ctx.fillStyle = "#6f7889";
    ctx.font = `500 21px ${fontUi}`;
    ctx.fillText("泉城题库 · 济南 716 套初中真题在线练习、智能组卷与薄弱诊断", W / 2, H - 30);
    return canvas.toDataURL("image/png");
  }

  function openPosterModal(info) {
    const old = document.getElementById("qcPosterModal");
    if (old) old.remove();
    let url = "";
    try { url = buildPosterDataURL(info); } catch { UI.toast("战报图片生成失败，请重试"); return; }
    const box = document.createElement("div");
    box.id = "qcPosterModal";
    box.className = "modal-backdrop";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-labelledby", "qcPosterTitle");
    box.innerHTML = `<div class="modal-card sh-poster-modal">
      <div class="modal-h">
        <div><h3 id="qcPosterTitle">成绩诊断战报长图</h3><p>高清 1080px PNG，可直接保存发给老师或家长群。</p></div>
        <button type="button" class="x-ic" data-ps-close aria-label="关闭"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      </div>
      <div class="sh-poster-prev"><img src="${url}" alt="泉城题库成绩诊断战报图" /></div>
      <div class="sh-acts">
        <a class="btn btn-primary" href="${url}" download="泉城题库战报-${esc((info.subject || "真题") + "-" + (info.accuracy || 0))}.png">保存高清战报 PNG</a>
        <button type="button" class="btn" data-ps-close>关闭</button>
      </div>
    </div>`;
    document.body.appendChild(box);
    box.addEventListener("click", (e) => { if (e.target === box || e.target.closest("[data-ps-close]")) box.remove(); });
    const onKey = (e) => { if (e.key === "Escape") { box.remove(); document.removeEventListener("keydown", onKey); } };
    document.addEventListener("keydown", onKey);
  }

  window.QCShare = { encodeSharePayload, decodeSharePayload, openShareModal, openPosterModal, copyText };
})();
