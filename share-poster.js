/**
 * 泉城题库 · 组卷分享短链编解码、纯本地 ISO-18004 真二维码生成 & 朋友圈战报海报长图
 * 1) 支持将智能组卷试题篮压缩为短 URL（#/share/...），老师/家长一键发群，学生点开即做
 * 2) 内置零依赖 ISO/IEC 18004 二维码编码器（ECC Level M），微信长按 2 秒识别直达网站
 * 3) 支持《飞速进步》朋友圈打卡海报（炫耀战报 / 同桌 PK 挑战双模板）与交卷成绩诊断长图
 */
(function () {
  const UI = window.QCUI;
  const SITE_BASE = "https://brainoralgorithm.github.io/TutorialWebsite/";
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

  // ==================== 纯 JS ISO/IEC 18004 二维码编码器（Byte 模式 · ECC Level M · V1–V10） ====================
  const encodeQR = (() => {
    const EXP = new Uint8Array(512), LOG = new Uint8Array(256);
    let x = 1;
    for (let i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 0x100) x ^= 0x11d; }
    for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
    const gfMul = (a, b) => (a && b) ? EXP[LOG[a] + LOG[b]] : 0;

    const VERS = [
      null,
      [26,  10, 1, 16, 0, 0, []],
      [44,  16, 1, 28, 0, 0, [6, 18]],
      [70,  26, 1, 44, 0, 0, [6, 22]],
      [100, 18, 2, 32, 0, 0, [6, 26]],
      [134, 24, 2, 43, 0, 0, [6, 30]],
      [172, 16, 4, 27, 0, 0, [6, 34]],
      [196, 18, 4, 31, 0, 0, [6, 22, 38]],
      [242, 22, 2, 38, 2, 39, [6, 24, 42]],
      [292, 22, 3, 36, 2, 37, [6, 26, 46]],
      [346, 26, 4, 43, 1, 44, [6, 28, 50]]
    ];
    const FMT_M = [0x5412, 0x5125, 0x5E7C, 0x5B4B, 0x45F9, 0x40CE, 0x4F97, 0x4AA0];
    const VER_INFO = { 7: 0x07C94, 8: 0x085BC, 9: 0x09A99, 10: 0x0A4D3 };

    function rsGen(deg) {
      let p = [1];
      for (let i = 0; i < deg; i++) {
        const next = new Array(p.length + 1).fill(0);
        const r = EXP[i];
        for (let j = 0; j < p.length; j++) { next[j] ^= p[j]; next[j + 1] ^= gfMul(p[j], r); }
        p = next;
      }
      return p;
    }
    function rsEncode(data, ecLen) {
      const gen = rsGen(ecLen);
      const out = new Uint8Array(ecLen);
      for (let i = 0; i < data.length; i++) {
        const factor = data[i] ^ out[0];
        for (let j = 0; j < ecLen - 1; j++) out[j] = out[j + 1];
        out[ecLen - 1] = 0;
        for (let j = 0; j < ecLen; j++) out[j] ^= gfMul(gen[j + 1], factor);
      }
      return out;
    }

    return function (text) {
      const bytes = new TextEncoder().encode(String(text || SITE_BASE));
      let ver = 1;
      for (; ver <= 10; ver++) {
        const v = VERS[ver];
        const cap = v[2] * v[3] + v[4] * v[5];
        if (4 + (ver < 10 ? 8 : 16) + bytes.length * 8 <= cap * 8) break;
      }
      if (ver > 10) ver = 10;
      const v = VERS[ver], size = ver * 4 + 17;
      const dataCap = v[2] * v[3] + v[4] * v[5];

      const bits = [];
      const pushBits = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1); };
      pushBits(4, 4);
      pushBits(bytes.length, ver < 10 ? 8 : 16);
      for (let i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);
      for (let i = 0; i < 4 && bits.length < dataCap * 8; i++) bits.push(0);
      while (bits.length % 8) bits.push(0);
      const cw = [];
      for (let i = 0; i < bits.length; i += 8) {
        let b = 0; for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j]; cw.push(b);
      }
      for (let pad = 0; cw.length < dataCap; pad++) cw.push(pad % 2 === 0 ? 0xEC : 0x11);

      const dBlocks = [], eBlocks = [];
      let off = 0;
      for (let b = 0; b < v[2]; b++) { const d = cw.slice(off, off + v[3]); off += v[3]; dBlocks.push(d); eBlocks.push(rsEncode(d, v[1])); }
      for (let b = 0; b < v[4]; b++) { const d = cw.slice(off, off + v[5]); off += v[5]; dBlocks.push(d); eBlocks.push(rsEncode(d, v[1])); }
      const finalBytes = [];
      const maxD = Math.max(v[3], v[5]);
      for (let i = 0; i < maxD; i++) for (let b = 0; b < dBlocks.length; b++) if (i < dBlocks[b].length) finalBytes.push(dBlocks[b][i]);
      for (let i = 0; i < v[1]; i++) for (let b = 0; b < eBlocks.length; b++) finalBytes.push(eBlocks[b][i]);

      const mod = Array.from({ length: size }, () => new Int8Array(size));
      const isFn = Array.from({ length: size }, () => new Uint8Array(size));
      const setFn = (r, c, val) => { if (r >= 0 && r < size && c >= 0 && c < size) { mod[r][c] = val ? 1 : 0; isFn[r][c] = 1; } };

      const finder = (tr, tc) => {
        for (let dr = -1; dr <= 7; dr++) for (let dc = -1; dc <= 7; dc++) {
          const r = tr + dr, c = tc + dc;
          if (r < 0 || r >= size || c < 0 || c >= size) continue;
          const on = (dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6) && (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
          setFn(r, c, on);
        }
      };
      finder(0, 0); finder(0, size - 7); finder(size - 7, 0);
      for (let i = 8; i < size - 8; i++) { setFn(6, i, i % 2 === 0); setFn(i, 6, i % 2 === 0); }
      const ac = v[6];
      for (let i = 0; i < ac.length; i++) for (let j = 0; j < ac.length; j++) {
        const r = ac[i], c = ac[j];
        if ((r <= 8 && c <= 8) || (r <= 8 && c >= size - 8) || (r >= size - 8 && c <= 8)) continue;
        for (let dr = -2; dr <= 2; dr++) for (let dc = -2; dc <= 2; dc++) setFn(r + dr, c + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
      }
      for (let i = 0; i <= 8; i++) { if (!isFn[8][i]) setFn(8, i, 0); if (!isFn[i][8]) setFn(i, 8, 0); }
      for (let i = 0; i < 8; i++) { setFn(8, size - 1 - i, 0); setFn(size - 1 - i, 8, 0); }
      setFn(size - 8, 8, 1);
      if (ver >= 7) {
        const vi = VER_INFO[ver];
        for (let i = 0; i < 18; i++) {
          const bit = (vi >> i) & 1, r = Math.floor(i / 3), c = size - 11 + (i % 3);
          setFn(r, c, bit); setFn(c, r, bit);
        }
      }

      let bi = 0;
      const totalBits = finalBytes.length * 8;
      for (let right = size - 1; right >= 1; right -= 2) {
        if (right === 6) right = 5;
        const up = (((size - 1 - right) / 2) | 0) % 2 === 0;
        for (let step = 0; step < size; step++) {
          const r = up ? size - 1 - step : step;
          for (let k = 0; k < 2; k++) {
            const c = right - k;
            if (!isFn[r][c]) {
              mod[r][c] = bi < totalBits ? (finalBytes[bi >> 3] >> (7 - (bi & 7))) & 1 : 0;
              bi++;
            }
          }
        }
      }

      const maskFn = [
        (r, c) => (r + c) % 2 === 0,
        (r) => r % 2 === 0,
        (r, c) => c % 3 === 0,
        (r, c) => (r + c) % 3 === 0,
        (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
        (r, c) => ((r * c) % 2 + (r * c) % 3) === 0,
        (r, c) => (((r * c) % 2 + (r * c) % 3) % 2) === 0,
        (r, c) => (((r + c) % 2 + (r * c) % 3) % 2) === 0
      ];
      const applyFmt = (g, mId) => {
        const f = FMT_M[mId];
        for (let i = 0; i <= 5; i++) g[8][i] = (f >> (14 - i)) & 1;
        g[8][7] = (f >> 8) & 1; g[8][8] = (f >> 7) & 1; g[7][8] = (f >> 6) & 1;
        for (let i = 9; i < 15; i++) g[14 - i][8] = (f >> (14 - i)) & 1;
        for (let i = 0; i < 8; i++) g[8][size - 1 - i] = (f >> i) & 1;
        for (let i = 0; i < 7; i++) g[size - 1 - i][8] = (f >> (14 - i)) & 1;
      };
      const penalty = (g) => {
        let p = 0, dark = 0;
        for (let r = 0; r < size; r++) {
          let rr = 1, rc = 1;
          for (let c = 0; c < size; c++) {
            if (g[r][c]) dark++;
            if (c > 0) {
              if (g[r][c] === g[r][c - 1]) { rr++; if (rr === 5) p += 3; else if (rr > 5) p++; } else rr = 1;
              if (g[c][r] === g[c - 1][r]) { rc++; if (rc === 5) p += 3; else if (rc > 5) p++; } else rc = 1;
            }
            if (r < size - 1 && c < size - 1 && g[r][c] === g[r][c + 1] && g[r][c] === g[r + 1][c] && g[r][c] === g[r + 1][c + 1]) p += 3;
          }
        }
        return p + Math.floor(Math.abs((dark * 100) / (size * size) - 50) / 5) * 10;
      };

      let best = null, bestP = Infinity;
      for (let mId = 0; mId < 8; mId++) {
        const g = mod.map((row, r) => row.map((val, c) => (!isFn[r][c] && maskFn[mId](r, c)) ? val ^ 1 : val));
        applyFmt(g, mId);
        const pen = penalty(g);
        if (pen < bestP) { bestP = pen; best = g; }
      }
      return { size, ver, grid: best };
    };
  })();

  function drawQRCode(ctx, url, x, y, boxPx) {
    const qr = encodeQR(url);
    const quiet = 3;
    const totalMods = qr.size + quiet * 2;
    const cell = Math.floor(boxPx / totalMods);
    const actual = cell * totalMods;
    const ox = Math.round(x + (boxPx - actual) / 2);
    const oy = Math.round(y + (boxPx - actual) / 2);
    roundRect(ctx, x, y, boxPx, boxPx, 14);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#dbe4f0";
    ctx.stroke();
    ctx.fillStyle = "#111827";
    for (let r = 0; r < qr.size; r++) {
      for (let c = 0; c < qr.size; c++) {
        if (qr.grid[r][c]) {
          ctx.fillRect(ox + (c + quiet) * cell, oy + (r + quiet) * cell, cell, cell);
        }
      }
    }
  }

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
  function encodeSharePayload(obj) { return toB64Url(JSON.stringify(obj)); }
  function decodeSharePayload(code) {
    try { const obj = JSON.parse(fromB64Url(String(code || "").trim())); return (obj && typeof obj === "object") ? obj : null; }
    catch { return null; }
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

  // ==================== 组卷分享弹窗 ====================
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

  // ==================== Canvas 绘制工具 ====================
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

  function paperCountLabel() {
    const n = (window.QC_INDEX && window.QC_INDEX.papers && window.QC_INDEX.papers.length) || 728;
    return `${n} 套`;
  }

  // 底部通用「真二维码扫码区」（微信长按 2 秒识别直达网站）
  function drawFooterQRBlock(ctx, pad, cardW, y, targetUrl, subtitle) {
    const fontUi = '"PingFang SC","Microsoft YaHei","Noto Sans SC",system-ui,sans-serif';
    const boxH = 224;
    roundRect(ctx, pad + 36, y, cardW - 72, boxH, 20);
    ctx.fillStyle = "#f4f8ff";
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "#d5e3f8";
    ctx.stroke();

    const qrSize = 186;
    const qrX = pad + cardW - 36 - qrSize - 22;
    const qrY = y + Math.round((boxH - qrSize) / 2);
    drawQRCode(ctx, targetUrl, qrX, qrY, qrSize);

    const tx = pad + 64;
    const maxW = qrX - tx - 24;
    ctx.textAlign = "left";
    ctx.fillStyle = "#1456c8";
    ctx.font = `700 28px ${fontUi}`;
    ctx.fillText("长按 2 秒识别二维码 · 直达泉城题库", tx, y + 66, maxW);

    ctx.fillStyle = "#1b2130";
    ctx.font = `600 22px ${fontUi}`;
    ctx.fillText(subtitle || `济南 ${paperCountLabel()}初中各区真题免费刷 · 含原卷听力`, tx, y + 114, maxW);

    ctx.fillStyle = "#5c667a";
    ctx.font = `500 20px ${fontUi}`;
    ctx.fillText("薄弱点靶向提分 · 历年高频考点全覆盖 · 无需注册即开即做", tx, y + 154, maxW);

    ctx.fillStyle = "#1456c8";
    ctx.font = `600 18px ${fontUi}`;
    ctx.fillText("brainoralgorithm.github.io/TutorialWebsite", tx, y + 190, maxW);
    return y + boxH;
  }

  // ==================== 1) 交卷成绩诊断战报长图（含真二维码） ====================
  function buildPosterDataURL(info) {
    const W = 1080;
    const bars = (info.bars || []).slice(0, 8);
    const weak = (info.weak || []).slice(0, 3);
    const baseH = 520 + (bars.length ? 90 + bars.length * 54 : 0) + (weak.length ? 120 + weak.length * 44 : 96) + 310;
    const H = Math.max(1020, baseH);

    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    const fontUi = '"PingFang SC","Microsoft YaHei","Noto Sans SC",system-ui,sans-serif';

    const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0, "#ebf3fe");
    bgGrad.addColorStop(0.35, "#f7f9fc");
    bgGrad.addColorStop(1, "#eef3fa");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    const pad = 44, cardW = W - pad * 2;
    roundRect(ctx, pad, 40, cardW, H - 96, 28);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#e1e8f2";
    ctx.stroke();

    roundRect(ctx, pad, 40, cardW, 132, 28);
    ctx.fillStyle = "#1456c8";
    ctx.fill();
    ctx.fillRect(pad, 136, cardW, 36);

    ctx.fillStyle = "rgba(255,255,255,0.88)";
    ctx.font = `600 22px ${fontUi}`;
    ctx.fillText("泉城题库 · 济南初中真题成绩诊断战报", pad + 40, 92);

    ctx.fillStyle = "#ffffff";
    ctx.font = `700 32px ${fontUi}`;
    const todayStr = new Date().toLocaleDateString("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit" });
    ctx.fillText(info.subject ? `${info.subject}${info.grade ? ` · ${info.grade}` : ""} 提分战报` : "真题练习战报", pad + 40, 142);

    ctx.textAlign = "right";
    ctx.fillStyle = "rgba(255,255,255,0.88)";
    ctx.font = `500 22px ${fontUi}`;
    ctx.fillText(todayStr, W - pad - 40, 92);
    if (info.streak > 0) {
      ctx.fillStyle = "#ffe58f";
      ctx.font = `700 24px ${fontUi}`;
      ctx.fillText(`连续飞速进步第 ${info.streak} 天`, W - pad - 40, 142);
    }
    ctx.textAlign = "left";

    let y = 222;
    ctx.fillStyle = "#1b2130";
    ctx.font = `700 32px ${fontUi}`;
    wrapLines(ctx, info.title || "泉城题库真题练习", cardW - 80).slice(0, 2).forEach((ln) => { ctx.fillText(ln, pad + 40, y); y += 44; });

    y += 10;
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

    const sx = pad + 260;
    [
      ["答对题数", `${info.correct || 0} / ${info.gradable || 0} 题`],
      ["本次用时", `${info.usedMin || 1} 分钟`],
      ["综合评价", acc >= 90 ? "优秀 · 冲刺尖子" : acc >= 80 ? "良好 · 稳步提升" : acc >= 60 ? "达标 · 精准补弱" : "摸底 · 靶向突破"]
    ].forEach(([k, v], i) => {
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
        ctx.fillText(b.t.length > 11 ? b.t.slice(0, 10) + "…" : b.t, pad + 40, y + 6);
        roundRect(ctx, barX, y - 10, barW, 18, 9); ctx.fillStyle = "#ebeff5"; ctx.fill();
        roundRect(ctx, barX, y - 10, Math.max(18, Math.round((barW * pct) / 100)), 18, 9);
        ctx.fillStyle = pct >= 85 ? "#0f7a55" : pct >= 60 ? "#1456c8" : "#c2352b"; ctx.fill();
        ctx.textAlign = "right"; ctx.fillStyle = "#1b2130"; ctx.font = `600 22px ${fontUi}`;
        ctx.fillText(`${b.ok}/${b.n}`, W - pad - 42, y + 6); ctx.textAlign = "left";
        y += 52;
      });
      y += 14;
    }

    if (weak.length) {
      const wh = 74 + weak.length * 42;
      roundRect(ctx, pad + 36, y, cardW - 72, wh, 16);
      ctx.fillStyle = "#fdf4f3"; ctx.fill();
      ctx.lineWidth = 1.5; ctx.strokeStyle = "#f2c6c0"; ctx.stroke();
      ctx.fillStyle = "#c2352b"; ctx.font = `700 24px ${fontUi}`;
      ctx.fillText("下一步优先攻克薄弱点（点红圈 ✕ 收录错题本）：", pad + 62, y + 42);
      weak.forEach((w, idx) => {
        ctx.fillStyle = "#1b2130"; ctx.font = `500 22px ${fontUi}`;
        ctx.fillText(`${idx + 1}. ${w.t}（本次 ${w.ok}/${w.n} 题，已自动进入「飞速进步」靶向推题）`, pad + 62, y + 84 + idx * 42, cardW - 124);
      });
      y += wh + 26;
    } else {
      roundRect(ctx, pad + 36, y, cardW - 72, 82, 16);
      ctx.fillStyle = "#e9f6f0"; ctx.fill();
      ctx.lineWidth = 1.5; ctx.strokeStyle = "#a9dac6"; ctx.stroke();
      ctx.fillStyle = "#0f7a55"; ctx.font = `700 26px ${fontUi}`;
      ctx.fillText("本次练习全对通关！基础扎实，继续保持飞速进步节奏。", pad + 62, y + 50);
      y += 108;
    }

    drawFooterQRBlock(ctx, pad, cardW, Math.max(y, H - 304), `${SITE_BASE}#/study`, `济南 ${paperCountLabel()}初中各区真题免费刷 · 含原卷听力`);
    return canvas.toDataURL("image/png");
  }

  // ==================== 2) 《飞速进步》专属朋友圈打卡海报（炫耀战报 / 同桌 PK 挑战 / 金色荣誉证书） ====================
  const PK_GRADES = ["七年级", "八年级", "九年级"];
  const PK_SUBS = ["数学", "英语", "物理", "化学", "语文", "历史", "道法", "地理", "生物"];
  function buildPkUrl(info) {
    const gi = Math.max(0, PK_GRADES.indexOf(info.grade || "九年级"));
    const si = Math.max(0, PK_SUBS.indexOf(info.subject || "数学"));
    const acc = Math.max(0, Math.min(100, Math.round(Number(info.accuracy) || 0)));
    const st = Math.max(1, Math.min(999, Math.round(Number(info.streak) || 1)));
    return `${SITE_BASE}#/study?pk=${gi}-${si}-${acc}-${st}`;
  }
  function isCertUnlocked(info) {
    return (Number(info.bestStreak || info.streak) || 0) >= 7
      || (Number(info.totalQs) || 0) >= 50
      || (Number(info.coveragePct) || 0) >= 50;
  }

  function buildHonorCertPosterURL(info) {
    const W = 1080, H = 1480;
    const canvas = document.createElement("canvas");
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext("2d");
    const fontUi = '"PingFang SC","Microsoft YaHei","Noto Sans SC",system-ui,sans-serif';
    const fontSerif = '"Songti SC","STSong","SimSun",Georgia,serif';
    const unlocked = isCertUnlocked(info);

    // 皇家深蓝金边底纹
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#0b1a38");
    bg.addColorStop(0.5, "#122952");
    bg.addColorStop(1, "#09152c");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // 外金框 + 内细金线 + 暖象牙证书纸面
    const pad = 42, cardW = W - pad * 2, cardH = H - 84;
    roundRect(ctx, pad, 42, cardW, cardH, 28);
    ctx.fillStyle = "#fdfaf2";
    ctx.fill();
    const goldGrad = ctx.createLinearGradient(pad, 42, pad + cardW, 42 + cardH);
    goldGrad.addColorStop(0, "#e6c36a");
    goldGrad.addColorStop(0.5, "#b98522");
    goldGrad.addColorStop(1, "#efd07d");
    ctx.lineWidth = 6;
    ctx.strokeStyle = goldGrad;
    ctx.stroke();

    roundRect(ctx, pad + 20, 62, cardW - 40, cardH - 40, 20);
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = "rgba(185,133,34,0.45)";
    ctx.stroke();

    // 顶部金色勋章徽记
    const cx = W / 2;
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, 168, 58, 0, Math.PI * 2);
    const medalG = ctx.createLinearGradient(cx - 58, 110, cx + 58, 226);
    medalG.addColorStop(0, "#f7dc88"); medalG.addColorStop(0.5, "#d49b2a"); medalG.addColorStop(1, "#a97316");
    ctx.fillStyle = medalG; ctx.fill();
    ctx.beginPath(); ctx.arc(cx, 168, 46, 0, Math.PI * 2);
    ctx.lineWidth = 2; ctx.strokeStyle = "rgba(255,255,255,0.75)"; ctx.stroke();
    ctx.textAlign = "center";
    ctx.fillStyle = "#ffffff";
    ctx.font = `800 30px ${fontSerif}`;
    ctx.fillText("泉城", cx, 164);
    ctx.font = `700 17px ${fontUi}`;
    ctx.fillText("HONOR", cx, 190);
    ctx.restore();

    // 证书主标题
    ctx.textAlign = "center";
    ctx.fillStyle = "#8f6211";
    ctx.font = `700 22px ${fontUi}`;
    ctx.fillText("QUANCHENG TIKU · JINAN MIDDLE SCHOOL HONORS", cx, 268);

    ctx.fillStyle = "#14264a";
    ctx.font = `800 60px ${fontSerif}`;
    ctx.fillText("泉城学霸荣誉证书", cx, 344);

    // 金色分隔装饰线
    ctx.fillStyle = "#d49b2a";
    ctx.fillRect(cx - 180, 372, 360, 3);

    // 授予段位称号徽章
    const rankTitle = info.rankTitle || "Lv.3 稳扎稳打";
    roundRect(ctx, cx - 220, 404, 440, 62, 31);
    ctx.fillStyle = "#14264a"; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = "#d49b2a"; ctx.stroke();
    ctx.fillStyle = "#f7dc88";
    ctx.font = `800 30px ${fontUi}`;
    ctx.fillText(`★ 授予称号：${rankTitle} ★`, cx, 446);

    // 正文嘉奖词
    ctx.fillStyle = "#2b364d";
    ctx.font = `500 27px ${fontUi}`;
    ctx.fillText(`兹表彰在【泉城题库 · 飞速进步】${info.grade || "初中"}${info.subject || "全科"}自主提分计划中`, cx, 530);
    ctx.fillText(`坚持每日真题打卡、靶向攻克薄弱考点的泉城优秀学子：`, cx, 574);

    // 四项硬核战绩金框
    const boxY = 626, boxGap = 20, boxW = Math.floor((cardW - 120 - boxGap * 3) / 4);
    const kpis = [
      { v: `${Math.max(1, info.bestStreak || info.streak || 1)}天`, l: "最长连续打卡" },
      { v: `${Math.max(5, info.totalQs || 5)}题`, l: "累计真题训练" },
      { v: `${info.coveragePct || 0}%`, l: `${info.subject || "学科"}考点覆盖` },
      { v: `${info.xp || 100}`, l: "成长荣誉 XP" }
    ];
    kpis.forEach((k, i) => {
      const bx = pad + 60 + i * (boxW + boxGap);
      roundRect(ctx, bx, boxY, boxW, 152, 18);
      ctx.fillStyle = "#ffffff"; ctx.fill();
      ctx.lineWidth = 1.6; ctx.strokeStyle = "#e3cb8f"; ctx.stroke();
      ctx.textAlign = "center";
      ctx.fillStyle = "#9c6b12";
      ctx.font = `800 40px ${fontUi}`;
      ctx.fillText(k.v, bx + boxW / 2, boxY + 76);
      ctx.fillStyle = "#5c6475";
      ctx.font = `600 20px ${fontUi}`;
      ctx.fillText(k.l, bx + boxW / 2, boxY + 120);
    });

    // 颁发落款与红色电子印章
    ctx.textAlign = "left";
    ctx.fillStyle = "#4c566a";
    ctx.font = `600 23px ${fontUi}`;
    ctx.fillText(`颁发机构：泉城题库 · 济南初中真题提分中心`, pad + 72, 868);
    ctx.fillText(`荣誉编号：QC-${String(info.dateKey || "2026-01-01").replace(/-/g, "")}-${String(Math.max(100, (info.xp || 100) % 999)).padStart(3, "0")}`, pad + 72, 910);
    ctx.fillText(`颁发日期：${info.dateKey || new Date().toISOString().slice(0, 10)}`, pad + 72, 952);

    // 印章
    const sx = pad + cardW - 165, sy = 905;
    ctx.save();
    ctx.translate(sx, sy); ctx.rotate(-0.16);
    ctx.beginPath(); ctx.arc(0, 0, 66, 0, Math.PI * 2);
    ctx.lineWidth = 4; ctx.strokeStyle = "rgba(196,42,42,0.78)"; ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, 56, 0, Math.PI * 2);
    ctx.lineWidth = 1.5; ctx.strokeStyle = "rgba(196,42,42,0.58)"; ctx.stroke();
    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(196,42,42,0.82)";
    ctx.font = `700 20px ${fontSerif}`;
    ctx.fillText("泉城题库", 0, -14);
    ctx.font = `800 26px ${fontSerif}`;
    ctx.fillText("★", 0, 14);
    ctx.font = `700 17px ${fontSerif}`;
    ctx.fillText("飞速进步认证", 0, 38);
    ctx.restore();

    // 底部二维码区
    ctx.textAlign = "left";
    drawFooterQRBlock(ctx, pad + 18, cardW - 36, H - 322, `${SITE_BASE}#/study`, `扫码开启你的【飞速进步】· 连续 7 天解锁专属荣誉证书`);

    // 未解锁时叠加轻柔预览斜印（激发连续打卡解锁动力！）
    if (!unlocked) {
      ctx.save();
      ctx.translate(W / 2, H / 2 - 60);
      ctx.rotate(-0.34);
      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(180, 120, 20, 0.16)";
      ctx.font = `800 72px ${fontUi}`;
      ctx.fillText("预览样张 · 达标解锁正式版", 0, 0);
      ctx.restore();
    }
    return canvas.toDataURL("image/png");
  }

  function buildProgressPosterURL(info, style) {
    if (style === "cert") return buildHonorCertPosterURL(info);
    const isPk = style === "pk";
    const W = 1080, H = 1480;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    const fontUi = '"PingFang SC","Microsoft YaHei","Noto Sans SC",system-ui,sans-serif';

    // 柔和渐变画布背景
    const bg = ctx.createLinearGradient(0, 0, W, H);
    if (isPk) {
      bg.addColorStop(0, "#102854");
      bg.addColorStop(0.5, "#19438f");
      bg.addColorStop(1, "#0d2247");
    } else {
      bg.addColorStop(0, "#e8f1fd");
      bg.addColorStop(0.45, "#f5f8fc");
      bg.addColorStop(1, "#e9f3f0");
    }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const pad = 46, cardW = W - pad * 2;
    roundRect(ctx, pad, 44, cardW, H - 88, 32);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = isPk ? "rgba(255,255,255,0.25)" : "#dce5f2";
    ctx.stroke();

    // 顶部横幅
    const hdH = 264;
    roundRect(ctx, pad, 44, cardW, hdH, 32);
    const hdGrad = ctx.createLinearGradient(pad, 44, pad + cardW, 44 + hdH);
    if (isPk) {
      hdGrad.addColorStop(0, "#0f2d6b");
      hdGrad.addColorStop(1, "#1e56c2");
    } else {
      hdGrad.addColorStop(0, "#1456c8");
      hdGrad.addColorStop(1, "#1c7c6e");
    }
    ctx.fillStyle = hdGrad;
    ctx.fill();
    ctx.fillRect(pad, 44 + hdH - 34, cardW, 34);

    // 装饰光晕圆
    ctx.save();
    ctx.globalAlpha = 0.1;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(pad + cardW - 90, 98, 130, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(pad + cardW - 210, 260, 72, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // 段位胶囊
    const rankLabel = info.rankTitle || "Lv.1 泉城启程";
    roundRect(ctx, pad + 42, 76, 250, 44, 22);
    ctx.fillStyle = "rgba(255,255,255,0.18)";
    ctx.fill();
    ctx.fillStyle = "#ffe58f";
    ctx.font = `700 22px ${fontUi}`;
    ctx.fillText(`★ ${rankLabel}`, pad + 62, 106);

    ctx.textAlign = "right";
    ctx.fillStyle = "rgba(255,255,255,0.88)";
    ctx.font = `600 22px ${fontUi}`;
    ctx.fillText(info.dateKey || new Date().toISOString().slice(0, 10), W - pad - 42, 106);
    ctx.textAlign = "left";

    // 主标题
    ctx.fillStyle = "#ffffff";
    ctx.font = `800 48px ${fontUi}`;
    ctx.fillText(isPk ? "飞速进步 · 同桌 PK 挑战书" : "泉城题库 · 飞速进步打卡", pad + 42, 184);

    ctx.fillStyle = "rgba(255,255,255,0.92)";
    ctx.font = `500 24px ${fontUi}`;
    const subLine = isPk
      ? `我刚在${info.grade || "初中"}${info.subject || "数学"}拿到 ${info.accuracy || 100}% 正确率，不服扫码来战！`
      : `${info.grade || "初中"} · ${info.subject || "数学"} · 每天精准攻克薄弱点与高频必考点`;
    ctx.fillText(subLine, pad + 42, 236, cardW - 84);

    // 连续打卡超级大数字 + 正确率得分环
    let y = 350;
    roundRect(ctx, pad + 38, y, cardW - 76, 220, 24);
    ctx.fillStyle = "#f6f9fe";
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "#dfe8f6";
    ctx.stroke();

    // 左：连续打卡天数
    ctx.fillStyle = "#5b657a";
    ctx.font = `600 23px ${fontUi}`;
    ctx.fillText("已连续飞速进步", pad + 78, y + 62);
    ctx.fillStyle = "#1456c8";
    ctx.font = `800 84px ${fontUi}`;
    const streakNum = String(Math.max(1, Number(info.streak) || 1));
    ctx.fillText(streakNum, pad + 78, y + 162);
    const numW = ctx.measureText(streakNum).width;
    ctx.fillStyle = "#1b2130";
    ctx.font = `700 32px ${fontUi}`;
    ctx.fillText("天", pad + 88 + numW, y + 158);
    ctx.fillStyle = "#0f7a55";
    ctx.font = `600 21px ${fontUi}`;
    ctx.fillText(`累计刷真题 ${info.totalQs || 5} 题 · 累计打卡 ${Math.max(1, info.totalDays || 1)} 天`, pad + 78, y + 200);

    // 右：正确率得分环
    const cx = pad + cardW - 180, cy = y + 110, rad = 74;
    const acc = Math.max(0, Math.min(100, Number(info.accuracy) || 0));
    ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.lineWidth = 15; ctx.strokeStyle = "#e3ebf6"; ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, rad, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * acc) / 100);
    ctx.lineWidth = 15; ctx.lineCap = "round";
    ctx.strokeStyle = acc >= 85 ? "#0f7a55" : acc >= 60 ? "#1456c8" : "#d97706";
    ctx.stroke();
    ctx.textAlign = "center";
    ctx.fillStyle = "#1b2130";
    ctx.font = `800 40px ${fontUi}`;
    ctx.fillText(`${acc}%`, cx, cy + 12);
    ctx.fillStyle = "#5b657a";
    ctx.font = `600 19px ${fontUi}`;
    ctx.fillText("今日正确率", cx, cy + 42);
    ctx.textAlign = "left";

    // 三大进步指标卡片
    y += 248;
    const covPct = Math.max(0, Math.min(100, Number(info.coveragePct) || 0));
    const cards = [
      { lb: "今日刷题", val: `${info.todayQs || 5} 题`, sub: `答对 ${info.todayCorrect || 5} 题`, col: "#1456c8" },
      { lb: `${info.subject || "学科"}考点覆盖`, val: `${covPct}%`, sub: `已练 ${info.coveredTopics || 0}/${info.totalTopics || 0} 考点`, col: "#0f7a55" },
      { lb: "成长段位经验", val: `${info.xp || 50} XP`, sub: info.nextRankGap > 0 ? `距升级差 ${info.nextRankGap}` : "已达最高段位", col: "#b45309" }
    ];
    const cw = Math.floor((cardW - 76 - 32) / 3);
    cards.forEach((c, idx) => {
      const x0 = pad + 38 + idx * (cw + 16);
      roundRect(ctx, x0, y, cw, 152, 20);
      ctx.fillStyle = "#f8fafd";
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "#e4ebf5";
      ctx.stroke();
      ctx.fillStyle = "#647084";
      ctx.font = `600 21px ${fontUi}`;
      ctx.fillText(c.lb, x0 + 24, y + 42);
      ctx.fillStyle = c.col;
      ctx.font = `800 40px ${fontUi}`;
      ctx.fillText(c.val, x0 + 24, y + 98);
      ctx.fillStyle = "#5c667a";
      ctx.font = `500 19px ${fontUi}`;
      ctx.fillText(c.sub, x0 + 24, y + 132, cw - 40);
    });

    // 知识点覆盖进度条 + 今日突破点
    y += 182;
    roundRect(ctx, pad + 38, y, cardW - 76, 160, 20);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "#e2e9f4";
    ctx.stroke();

    ctx.fillStyle = "#1b2130";
    ctx.font = `700 24px ${fontUi}`;
    ctx.fillText(`${info.grade || ""}${info.subject || ""} · 全知识点渐进覆盖进度`, pad + 64, y + 46);
    ctx.textAlign = "right";
    ctx.fillStyle = "#0f7a55";
    ctx.font = `700 24px ${fontUi}`;
    ctx.fillText(`已扎实掌握 ${info.masteredTopics || 0} 个 · 覆盖 ${covPct}%`, W - pad - 64, y + 46);
    ctx.textAlign = "left";

    const barX = pad + 64, barW = cardW - 128;
    roundRect(ctx, barX, y + 68, barW, 20, 10);
    ctx.fillStyle = "#eaeff6";
    ctx.fill();
    if (covPct > 0) {
      roundRect(ctx, barX, y + 68, Math.max(20, Math.round((barW * covPct) / 100)), 20, 10);
      const bGrad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
      bGrad.addColorStop(0, "#1456c8");
      bGrad.addColorStop(1, "#0f7a55");
      ctx.fillStyle = bGrad;
      ctx.fill();
    }
    const topicsLine = (info.todayTopics && info.todayTopics.length)
      ? `今日靶向攻克：${info.todayTopics.slice(0, 4).join(" · ")}`
      : "算法每日自动配齐「薄弱突破 + 高频必考 + 新考点扫盲」";
    ctx.fillStyle = "#4d576a";
    ctx.font = `500 21px ${fontUi}`;
    ctx.fillText(topicsLine, pad + 64, y + 130, barW);

    // 本周 7 天打卡轨迹 + 励志寄语
    y += 188;
    const week = Array.isArray(info.week) && info.week.length === 7 ? info.week : [];
    if (week.length) {
      ctx.fillStyle = "#1b2130";
      ctx.font = `700 23px ${fontUi}`;
      ctx.fillText("本周飞速进步足迹", pad + 42, y + 26);
      const gap = 16, bw = Math.floor((cardW - 84 - gap * 6) / 7);
      week.forEach((w, i) => {
        const bx = pad + 42 + i * (bw + gap);
        roundRect(ctx, bx, y + 44, bw, 86, 16);
        ctx.fillStyle = w.done ? "#e7f6ef" : w.isToday ? "#ebf2fe" : "#f5f7fb";
        ctx.fill();
        ctx.lineWidth = w.isToday ? 2 : 1;
        ctx.strokeStyle = w.done ? "#8dd2b6" : w.isToday ? "#1456c8" : "#e3e8f0";
        ctx.stroke();
        ctx.textAlign = "center";
        ctx.fillStyle = "#647084";
        ctx.font = `600 18px ${fontUi}`;
        ctx.fillText(`周${w.label}`, bx + bw / 2, y + 72);
        ctx.fillStyle = w.done ? "#0f7a55" : w.isToday ? "#1456c8" : "#9aa3b2";
        ctx.font = `800 24px ${fontUi}`;
        ctx.fillText(w.done ? "✓" : String(w.dayNum), bx + bw / 2, y + 110);
      });
      ctx.textAlign = "left";
      y += 156;
    }

    // 底部二维码区（微信长按 2 秒直达泉城题库；PK 战帖直链自动弹出好友战绩对决！）
    const qrTarget = isPk ? buildPkUrl(info) : `${SITE_BASE}#/study`;
    drawFooterQRBlock(ctx, pad, cardW, Math.max(y + 10, H - 294), qrTarget, isPk ? "扫码自动载入我的战绩 · 不服来做这 5 道真题！" : `济南 ${paperCountLabel()}初中各区真题免费刷 · 含原卷听力`);
    return canvas.toDataURL("image/png");
  }

  function openProgressPosterModal(info, onShared, initialStyle) {
    const old = document.getElementById("qcPosterModal");
    if (old) old.remove();
    let style = (initialStyle === "pk" || initialStyle === "cert") ? initialStyle : "progress";
    const certOk = isCertUnlocked(info);
    const needDays = Math.max(0, 7 - (Number(info.bestStreak || info.streak) || 0));
    const needQs = Math.max(0, 50 - (Number(info.totalQs) || 0));
    const renderImg = () => buildProgressPosterURL(info, style);
    let url = "";
    try { url = renderImg(); } catch { UI.toast("朋友圈海报生成失败，请重试"); return; }

    const pkUrl = buildPkUrl(info);
    const buildCaption = () => style === "pk"
      ? `我在【泉城题库 · 飞速进步】刷完今日${info.grade || ""}${info.subject || ""}靶向真题，拿下 ${info.accuracy || 100}% 正确率，已连续进步第 ${Math.max(1, info.streak || 1)} 天！同桌不服长按图片二维码扫码来战 → ${pkUrl}`
      : style === "cert"
      ? `荣获【泉城题库 · 飞速进步】「${info.rankTitle || "稳扎稳打"}」荣誉证书！累计刷真题 ${info.totalQs || 5} 题、${info.subject || ""}考点覆盖 ${info.coveragePct || 0}%，长按图里二维码一起冲刺济南中考 → ${SITE_BASE}#/study`
      : `泉城题库【飞速进步】第 ${Math.max(1, info.streak || 1)} 天打卡完成！今日攻克${info.subject || ""}薄弱与高频考点（覆盖率已达 ${info.coveragePct || 0}%），长按图里二维码就能免费刷济南各区初中真题～`;

    const hintHtmlOf = () => style === "cert" && !certOk
      ? `当前为荣誉证书预览样张：再连续打卡 <b>${needDays} 天</b>（或累计再刷 <b>${needQs} 题</b>）即可解锁无水印正式版！`
      : style === "pk"
      ? `同桌微信长按此图二维码 2 秒，将直接弹出你的 <b>${info.accuracy || 100}% 战绩挑战条</b> 并决出胜负！每周分享还领 <b>1 张连签护盾 + 30 XP</b>！`
      : `保存或分享打卡海报，每周可领 <b>1 张连签护盾</b>（漏打一天不断签）+ <b>30 成长经验</b>！`;

    const box = document.createElement("div");
    box.id = "qcPosterModal";
    box.className = "modal-backdrop";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-labelledby", "qcPosterTitle");
    box.innerHTML = `<div class="modal-card sh-poster-modal">
      <div class="modal-h">
        <div>
          <h3 id="qcPosterTitle">生成朋友圈打卡海报（含直达二维码）</h3>
          <p>微信发朋友圈后，好友长按海报右下角二维码 2 秒即可直接进入泉城题库！</p>
        </div>
        <button type="button" class="x-ic" data-ps-close aria-label="关闭"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      </div>
      <div class="sh-mode-tabs" role="tablist" aria-label="切换海报风格">
        <button type="button" class="${style === "progress" ? "on" : ""}" data-ps-style="progress">打卡成长战报</button>
        <button type="button" class="${style === "pk" ? "on" : ""}" data-ps-style="pk">同桌 PK 挑战书</button>
        <button type="button" class="${style === "cert" ? "on" : ""}" data-ps-style="cert">${certOk ? "金色荣誉证书" : "荣誉证书（预览）"}</button>
      </div>
      <div class="sh-poster-prev"><img id="qcPosterImg" src="${url}" alt="泉城题库飞速进步朋友圈打卡海报" /></div>
      <div class="sh-qr-hint" id="qcPosterHint">${hintHtmlOf()}</div>
      <div class="sh-acts">
        <a id="qcPosterDl" class="btn btn-primary" href="${url}" download="泉城题库-飞速进步-${style === "pk" ? "PK挑战" : style === "cert" ? "荣誉证书" : `第${Math.max(1, info.streak || 1)}天`}.png">保存高清海报发朋友圈</a>
        <button type="button" class="btn" data-ps-copy>复制朋友圈配文</button>
        <button type="button" class="btn" data-ps-close>关闭</button>
      </div>
    </div>`;
    document.body.appendChild(box);
    let rewarded = false;
    const rewardOnce = () => { if (!rewarded && typeof onShared === "function") { rewarded = true; onShared(); } };
    box.addEventListener("click", (e) => {
      if (e.target === box || e.target.closest("[data-ps-close]")) { box.remove(); return; }
      const stBtn = e.target.closest("[data-ps-style]");
      if (stBtn) {
        style = stBtn.dataset.psStyle;
        box.querySelectorAll("[data-ps-style]").forEach((x) => x.classList.toggle("on", x === stBtn));
        url = renderImg();
        const img = box.querySelector("#qcPosterImg"), dl = box.querySelector("#qcPosterDl"), hint = box.querySelector("#qcPosterHint");
        if (img) img.src = url;
        if (hint) hint.innerHTML = hintHtmlOf();
        if (dl) { dl.href = url; dl.download = `泉城题库-飞速进步-${style === "pk" ? "PK挑战" : style === "cert" ? "荣誉证书" : `第${Math.max(1, info.streak || 1)}天`}.png`; }
        return;
      }
      if (e.target.closest("#qcPosterDl")) { rewardOnce(); return; }
      if (e.target.closest("[data-ps-copy]")) { copyText(buildCaption(), "朋友圈配文已复制，配上海报去发圈吧！"); rewardOnce(); }
    });
    const onKey = (e) => { if (e.key === "Escape") { box.remove(); document.removeEventListener("keydown", onKey); } };
    document.addEventListener("keydown", onKey);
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
        <div><h3 id="qcPosterTitle">成绩诊断战报长图（含直达二维码）</h3><p>高清 1080px PNG，保存发朋友圈或家长群，长按 2 秒识别二维码即可直达泉城题库。</p></div>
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

  window.QCShare = { encodeSharePayload, decodeSharePayload, openShareModal, openPosterModal, openProgressPosterModal, encodeQR, copyText };
})();
