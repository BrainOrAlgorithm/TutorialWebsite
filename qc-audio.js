/**
 * 泉城题库 · 发音
 * 单词与例句优先播放本站自己生成的真人级发音（audio/w/、audio/s/<试卷>/，Opus 格式，清单见 audio/manifest.js），
 * 没有录音的才退回浏览器自带朗读。
 *   <button data-say-w="fall over" data-say-pos="phr.">      单词 / 短语
 *   <button data-say-s="Unluckily, …" data-say-p="<paperId>"> 句子
 */
(function () {
  "use strict";
  const BASE = "audio/";
  let wordSet = null;
  const sentSets = {};

  function manifest() { return window.QC_AUDIO || { w: "", s: {} }; }
  const ext = () => "." + (manifest().x || "mp3");
  function words() {
    if (!wordSet) wordSet = new Set(String(manifest().w || "").split(" ").filter(Boolean));
    return wordSet;
  }
  function sentences(pid) {
    if (!sentSets[pid]) sentSets[pid] = new Set(String((manifest().s || {})[pid] || "").split(" ").filter(Boolean));
    return sentSets[pid];
  }

  // —— 与生成脚本 gen_audio.py 完全一致的键 ——
  function cleanEn(en) {
    return String(en || "").replace(/\[\[\d+\|([^\]]+?)\]\]/g, "$1").replace(/<\/?u>/gi, "").replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
  }
  function normSentence(en) {
    return cleanEn(en).replace(/[’‘ʼ]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim();
  }
  function fnv8(s) {
    const bytes = new TextEncoder().encode(s);
    let h = 0x811c9dc5;
    for (let i = 0; i < bytes.length; i++) { h ^= bytes[i]; h = Math.imul(h, 0x01000193) >>> 0; }
    return ("0000000" + h.toString(16)).slice(-8);
  }
  function slug(w) {
    return String(w || "").toLowerCase().replace(/[’‘ʼ]/g, "'").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);
  }
  function posClass(pos) {
    const p = String(pos || "").toLowerCase().trim().replace(/\.$/, "");
    return { n: "n", v: "v", vt: "v", vi: "v", adj: "adj", adv: "adv" }[p] || "";
  }

  // 文件名规则与 tools/tts/gen_audio.py 的 word_key 一致：纯小写单词/词组用 slug；
  // 带省略号、撇号、大写等的条目加上原文的哈希，避免 “learn from” 与 “learn … from …” 共用一个文件
  function wordKeys(w) {
    const n = normSentence(w), s = slug(n);
    if (/^[a-z0-9]+(?: [a-z0-9]+)*$/.test(n)) return [s];
    const keys = [s + "~" + fnv8(n)];
    if (/^[A-Z]?[a-z0-9]+(?: [a-z0-9]+)*$/.test(n)) keys.push(s);        // 仅首字母大写：可用小写条目的录音
    return keys;
  }
  function wordUrl(w, pos) {
    if (!slug(w)) return null;
    const pc = posClass(pos);
    for (const k of wordKeys(w)) {
      if (pc && words().has(k + "_" + pc)) return BASE + "w/" + k + "_" + pc + ext();
      if (words().has(k)) return BASE + "w/" + k + ext();
    }
    return null;
  }
  function sentenceUrl(en, paperId) {
    if (!paperId || !en) return null;
    const k = fnv8(normSentence(en));
    return sentences(paperId).has(k) ? BASE + "s/" + paperId + "/" + k + ext() : null;
  }

  // —— 旧版苹果系统（18.4 以前）的浏览器放不了 Opus 文件：下载后用解码程序转成 WAV 再放，音质不变 ——
  const SILENT = "data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQIAAAAAAA==";
  let native = null, decoder = null;
  const blobs = new Map();
  function needsDecode(url) {
    if (!/\.opus$/.test(url)) return false;
    if (native === null) { try { native = new Audio().canPlayType('audio/ogg; codecs="opus"') !== ""; } catch (e) { native = true; } }
    return !native;
  }
  function getDecoder() {
    if (!decoder) {
      decoder = new Promise((ok, no) => {
        const s = document.createElement("script");
        s.src = "vendor/ogg-opus-decoder.min.js"; s.charset = "UTF-8"; s.onerror = no;
        s.onload = () => { const d = new window["ogg-opus-decoder"].OggOpusDecoder({ channels: 1 }); d.ready.then(() => ok(d), no); };
        document.head.appendChild(s);
      });
      decoder.catch(() => { decoder = null; });
    }
    return decoder;
  }
  let chain = Promise.resolve();                        // 一次只解码一段
  function decoded(url) {                               // → WAV 的 blob 地址
    if (blobs.has(url)) return blobs.get(url);
    const p = Promise.all([getDecoder(), fetch(url).then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })]).then(([d, buf]) => {
      const job = chain.then(() => d.decodeFile(new Uint8Array(buf))).then((o) => d.reset().then(() => o));
      chain = job.catch(() => {});
      return job;
    }).then((o) => {
      const x = o.channelData[0], n = x.length, v = new DataView(new ArrayBuffer(44 + n * 2)), str = (i, t) => { for (let k = 0; k < t.length; k++) v.setUint8(i + k, t.charCodeAt(k)); };
      if (!n) throw new Error("empty");
      str(0, "RIFF"); v.setUint32(4, 36 + n * 2, true); str(8, "WAVEfmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
      v.setUint32(24, o.sampleRate, true); v.setUint32(28, o.sampleRate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); str(36, "data"); v.setUint32(40, n * 2, true);
      for (let i = 0; i < n; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x[i])) * 32767, true);
      return URL.createObjectURL(new Blob([v.buffer], { type: "audio/wav" }));
    });
    blobs.set(url, p); p.catch(() => blobs.delete(url));
    if (blobs.size > 150) { const k = blobs.keys().next().value, old = blobs.get(k); blobs.delete(k); old.then((u) => URL.revokeObjectURL(u), () => {}); }
    return p;
  }
  // 用 audio 元素播放 url；alive() 为 false 时说明已经换成别的声音了；fail() 退回浏览器朗读
  function start(audio, url, alive, fail) {
    const go = (u) => { audio.src = u; const p = audio.play(); if (p && p.catch) p.catch(() => { if (alive()) fail(); }); };
    if (!needsDecode(url)) { go(url); return; }
    const onended = audio.onended, onerror = audio.onerror;
    audio.onended = audio.onerror = null;               // 先放一段无声的：手机浏览器要求在点击的当下就开始播放
    try { audio.src = SILENT; const q = audio.play(); if (q && q.catch) q.catch(() => {}); } catch (e) { /* ignore */ }
    decoded(url).then((u) => { if (!alive()) return; audio.onended = onended; audio.onerror = onerror; go(u); }, () => { if (alive()) fail(); });
  }

  // —— 播放 ——
  let cur = null, curBtn = null;
  let seq = null;                                       // 整篇连读：{ items, i, audio, opts, timer }
  function setBtn(btn) {
    if (curBtn) curBtn.classList.remove("is-playing");
    curBtn = btn || null;
    if (curBtn) curBtn.classList.add("is-playing");
  }
  function stopSequence() {
    if (!seq) return;
    const s = seq; seq = null;
    clearTimeout(s.timer);
    try { s.audio.pause(); } catch (e) { /* ignore */ }
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
    if (s.opts && s.opts.onStop) { try { s.opts.onStop(); } catch (e) { /* ignore */ } }
  }
  function stop() {
    stopSequence();
    if (cur) { try { cur.pause(); } catch (e) { /* ignore */ } cur = null; }
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
    setBtn(null);
  }
  // items: [{ url, text, gap }]（url 为空时用浏览器朗读 text）；opts: { onIndex(i, n), onStop() }
  // 同一个 <audio> 元素依次换源播放：手机浏览器只要第一下是用户点击，后面的句子就能接着自动播放。
  function playSequence(items, opts) {
    stop();
    try { window.dispatchEvent(new CustomEvent("qc-audio-start")); } catch (e) { /* ignore */ }
    const list = (items || []).filter((x) => x && (x.url || x.text));
    if (!list.length) return false;
    const audio = new Audio();
    audio.preload = "auto";
    const s = { items: list, i: -1, audio, opts: opts || {}, timer: 0 };
    seq = s;
    const next = () => {
      if (seq !== s) return;
      s.i += 1;
      if (s.i >= list.length) { stopSequence(); return; }
      const it = list[s.i];
      if (it.skip) { next(); return; }
      if (s.opts.onIndex) { try { s.opts.onIndex(s.i, list.length); } catch (e) { /* ignore */ } }
      const after = () => { if (seq === s) s.timer = setTimeout(next, it.gap == null ? 120 : it.gap); };
      const viaSpeech = () => {
        try {
          if (!window.speechSynthesis) { after(); return; }
          const u = new SpeechSynthesisUtterance(String(it.text || "").replace(/\bsth\.?/g, "something").replace(/\bsb\.?/g, "somebody"));
          u.lang = "en-US"; u.rate = 0.9;
          u.onend = u.onerror = after;
          window.speechSynthesis.speak(u);
        } catch (e) { after(); }
      };
      if (!it.url) { viaSpeech(); return; }
      audio.onended = after;
      audio.onerror = () => { if (seq === s) viaSpeech(); };
      start(audio, it.url, () => seq === s && list[s.i] === it, viaSpeech);
      const nx = list[s.i + 1];                         // 预取下一句，减少句间停顿
      if (nx && nx.url) { try { (needsDecode(nx.url) ? decoded(nx.url) : fetch(nx.url)).catch(() => {}); } catch (e) { /* ignore */ } }
    };
    next();
    return true;
  }
  function sequenceActive() { return Boolean(seq); }
  function speakFallback(text, btn) {
    try {
      if (!window.speechSynthesis) return;
      const u = new SpeechSynthesisUtterance(String(text || "").replace(/\bsth\.?/g, "something").replace(/\bsb\.?/g, "somebody").replace(/\.{2,}|…/g, " "));
      u.lang = "en-US"; u.rate = 0.9;
      u.onend = u.onerror = () => { if (curBtn === btn) setBtn(null); };
      window.speechSynthesis.speak(u);
    } catch (e) { setBtn(null); }
  }
  function play(url, fallbackText, btn) {
    const same = btn && curBtn === btn;
    stop();
    if (same) return;                                   // 再点一次 = 停止
    try { window.dispatchEvent(new CustomEvent("qc-audio-start")); } catch (e) { /* ignore */ }
    setBtn(btn);
    if (!url) { speakFallback(fallbackText, btn); return; }
    const a = new Audio();
    cur = a;
    a.onended = () => { if (cur === a) { cur = null; setBtn(null); } };
    a.onerror = () => { if (cur === a) { cur = null; speakFallback(fallbackText, btn); } };
    start(a, url, () => cur === a, () => { cur = null; speakFallback(fallbackText, btn); });
  }
  function playWord(w, pos, btn) { play(wordUrl(w, pos), w, btn); }
  function playSentence(en, paperId, btn) { play(sentenceUrl(en, paperId), cleanEn(en), btn); }

  const ICON = '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" stroke="none"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
  function wordBtnHTML(w, pos, cls) {
    return `<button type="button" class="say-btn ${cls || ""}" data-say-w="${esc(w)}" data-say-pos="${esc(pos || "")}" title="听发音" aria-label="听 ${esc(w)} 的发音">${ICON}</button>`;
  }
  function sentenceBtnHTML(en, paperId, cls) {
    return `<button type="button" class="say-btn say-s ${cls || ""}" data-say-s="${esc(cleanEn(en))}" data-say-p="${esc(paperId || "")}" title="听这句的朗读" aria-label="朗读这句">${ICON}</button>`;
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-say-w], [data-say-s]");
    if (!b) return;
    e.preventDefault();
    e.stopPropagation();
    if (b.hasAttribute("data-say-w")) playWord(b.getAttribute("data-say-w"), b.getAttribute("data-say-pos"), b);
    else playSentence(b.getAttribute("data-say-s"), b.getAttribute("data-say-p"), b);
  }, true);

  function resolveAudioUrl(url) {
    if (!url) return Promise.reject(new Error("no url"));
    return needsDecode(url) ? decoded(url) : Promise.resolve(url);
  }

  window.QCAudio = { wordUrl, sentenceUrl, playWord, playSentence, playSequence, stopSequence, sequenceActive, stop, resolveAudioUrl, wordBtnHTML, sentenceBtnHTML, cleanEn, fnv8, normSentence, slug, wordKeys };
})();
