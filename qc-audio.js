/**
 * 泉城题库 · 发音
 * 单词与例句优先播放本站自己生成的真人级发音（audio/w/*.mp3、audio/s/<试卷>/*.mp3，清单见 audio/manifest.js），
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
    return cleanEn(en).replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim();
  }
  function fnv8(s) {
    const bytes = new TextEncoder().encode(s);
    let h = 0x811c9dc5;
    for (let i = 0; i < bytes.length; i++) { h ^= bytes[i]; h = Math.imul(h, 0x01000193) >>> 0; }
    return ("0000000" + h.toString(16)).slice(-8);
  }
  function slug(w) {
    return String(w || "").toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);
  }
  function posClass(pos) {
    const p = String(pos || "").toLowerCase().trim().replace(/\.$/, "");
    return { n: "n", v: "v", vt: "v", vi: "v", adj: "adj", adv: "adv" }[p] || "";
  }

  function wordUrl(w, pos) {
    const s = slug(w); if (!s) return null;
    const pc = posClass(pos);
    if (pc && words().has(s + "_" + pc)) return BASE + "w/" + s + "_" + pc + ".mp3";
    if (words().has(s)) return BASE + "w/" + s + ".mp3";
    return null;
  }
  function sentenceUrl(en, paperId) {
    if (!paperId || !en) return null;
    const k = fnv8(normSentence(en));
    return sentences(paperId).has(k) ? BASE + "s/" + paperId + "/" + k + ".mp3" : null;
  }

  // —— 播放 ——
  let cur = null, curBtn = null;
  function setBtn(btn) {
    if (curBtn) curBtn.classList.remove("is-playing");
    curBtn = btn || null;
    if (curBtn) curBtn.classList.add("is-playing");
  }
  function stop() {
    if (cur) { try { cur.pause(); } catch (e) { /* ignore */ } cur = null; }
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
    setBtn(null);
  }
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
    setBtn(btn);
    if (!url) { speakFallback(fallbackText, btn); return; }
    const a = new Audio(url);
    cur = a;
    a.onended = () => { if (cur === a) { cur = null; setBtn(null); } };
    a.onerror = () => { if (cur === a) { cur = null; speakFallback(fallbackText, btn); } };
    const p = a.play();
    if (p && p.catch) p.catch(() => { if (cur === a) { cur = null; speakFallback(fallbackText, btn); } });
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

  window.QCAudio = { wordUrl, sentenceUrl, playWord, playSentence, stop, wordBtnHTML, sentenceBtnHTML, cleanEn, fnv8, normSentence, slug };
})();
