/**
 * 泉城题库 · 单词本
 * - 试卷里每个生词（逐句翻译的生词、作文重点词汇、讲义词汇）旁都有「+」，点一下加入单词本；
 *   在试卷正文里划选一个英文单词 / 短语，也会弹出「加入单词本」。
 * - 可以新建多个单词本（如“七年级单词本”“中考核心词”），加入时可选择放进哪一本。
 * - 每个单词保存：本页释义、原文例句（英文 + 中文翻译）、来自哪套试卷哪一大题，可一键回到原文。
 * - 「背单词」卡片模式：先看单词回忆释义，再翻面核对，标记认识 / 不认识。
 * 数据保存在本机浏览器（localStorage），不上传。
 */
(function () {
  "use strict";

  const STORE_KEY = "quancheng_vocab_v1";
  const DEFAULT_BOOK = { id: "default", name: "我的单词本" };
  const PRESET_NAMES = ["七年级单词本", "八年级单词本", "九年级单词本", "中考核心词", "阅读生词", "作文好词好句"];

  // ==================== 存储 ====================
  function loadStore() {
    let s = null;
    try { s = JSON.parse(localStorage.getItem(STORE_KEY) || "null"); } catch (e) { s = null; }
    if (!s || typeof s !== "object") s = {};
    if (!Array.isArray(s.books) || !s.books.length) s.books = [{ ...DEFAULT_BOOK, createdAt: Date.now() }];
    if (!Array.isArray(s.entries)) s.entries = [];
    if (!s.lastBook || !s.books.some((b) => b.id === s.lastBook)) s.lastBook = s.books[0].id;
    return s;
  }
  let store = loadStore();
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) { toast("浏览器存储空间不足，单词本未能保存"); }
    updateBadges();
  }
  window.addEventListener("storage", (e) => {
    if (e.key === STORE_KEY) { store = loadStore(); updateBadges(); if (isViewVisible()) render(); }
  });

  const ui = { bookId: "all", filter: "all", search: "", sort: "recent" };

  // ==================== 工具 ====================
  function esc(str) {
    return String(str ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function normKey(w) {
    return String(w || "").toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ").replace(/^[\s"'(]+|[\s"'.,!?;:)]+$/g, "").trim();
  }
  function uid() { return "v" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function bridge() { return window.QuanchengBridge || null; }
  function toast(msg) { const b = bridge(); if (b && b.showToast) b.showToast(msg); }
  function loggedIn() { const b = bridge(); return Boolean(b && b.getUser && b.getUser()); }
  function requireLogin() {
    if (loggedIn()) return true;
    toast("请先使用手机号登录，再使用单词本");
    const b = bridge(); if (b && b.openAuthModal) b.openAuthModal();
    return false;
  }
  function bookById(id) { return store.books.find((b) => b.id === id) || null; }
  function papers() { return window.JINAN_PAPERS || []; }
  function paperById(id) { return papers().find((p) => p.id === id) || null; }
  function shortSecTitle(t) {
    return String(t || "").replace(/（[^）]*）/g, "").replace(/\([^)]*\)/g, "").replace(/\s*·\s*$/, "").trim();
  }
  function cleanEn(en) {
    return String(en || "").replace(/\[\[\d+\|([^\]]+?)\]\]/g, "$1").replace(/<\/?u>/gi, "").replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
  }

  // 例句里高亮这个词（短语取其中的实词；词形变化按前缀匹配）
  const STOP = new Set(["be", "do", "sth", "sb", "one's", "oneself", "the", "a", "an", "to", "of", "in", "on", "at", "for", "with", "and", "or", "sth.", "sb."]);
  function highlight(sentence, w) {
    const text = esc(sentence);
    const word = String(w || "").trim();
    if (!word) return text;
    const exact = new RegExp("(^|[^A-Za-z])(" + word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?![A-Za-z])", "i");
    if (exact.test(sentence)) return text.replace(exact, "$1<mark>$2</mark>");
    // 词形变化：fall over → fell over，take part in → took part in，pick up → picked it up
    const src = String(sentence || "");
    const S = []; const reTok = /[A-Za-z][A-Za-z'’-]*/g; let mt;
    while ((mt = reTok.exec(src))) S.push({ t: mt[0].toLowerCase().replace(/’/g, "'"), s: mt.index, e: mt.index + mt[0].length });
    const P = word.toLowerCase().split(/\s+/).map((t) => t.replace(/[^a-z'-]/g, "")).filter(Boolean);
    const HOLE = /^(sb|sth|somebody|something|one's|oneself|doing|do)$/;
    const tokMatch = (tok, p) => tok === p || lemmas(tok).includes(p) || (p.length > 4 && tok.startsWith(p.slice(0, -1)));
    for (let i = 0; P.length && i < S.length; i++) {
      if (HOLE.test(P[0]) || !tokMatch(S[i].t, P[0])) continue;
      let j = i, ok = true;
      for (let k = 1; k < P.length && ok; k++) {
        if (HOLE.test(P[k])) continue;
        let found = -1;
        for (let n = j + 1; n <= Math.min(S.length - 1, j + 3); n++) if (tokMatch(S[n].t, P[k])) { found = n; break; }
        if (found < 0) ok = false; else j = found;
      }
      if (ok) return esc(src.slice(0, S[i].s)) + "<mark>" + esc(src.slice(S[i].s, S[j].e)) + "</mark>" + esc(src.slice(S[j].e));
    }
    const toks = word.split(/\s+/).map((t) => t.replace(/[^A-Za-z'-]/g, "")).filter((t) => t.length > 1 && !STOP.has(t.toLowerCase()));
    let out = text;
    toks.forEach((t) => {
      const stem = t.length > 4 ? t.slice(0, t.length - (/(e|y)$/i.test(t) ? 1 : 0)) : t;
      const re = new RegExp("(^|[^A-Za-z>])(" + stem.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[A-Za-z]*)", "i");
      out = out.replace(re, "$1<mark>$2</mark>");
    });
    return out;
  }

  // ==================== 词典（取自全站试卷的逐句翻译生词与作文词汇） ====================
  let dict = null;
  function buildDict() {
    dict = new Map();
    const add = (w, pos, zh) => {
      const k = normKey(w);
      if (!k || !zh) return;
      const cur = dict.get(k);
      if (cur) cur.n += 1; else dict.set(k, { w, pos: pos || "", zh, n: 1 });
    };
    papers().forEach((p) => {
      (p.sections || []).forEach((sec) => {
        (sec.translation || []).forEach((it) => (it.words || []).forEach((x) => add(x.w, x.pos, x.zh)));
        const g = sec.writingGuide;
        if (g && Array.isArray(g.keyVocab)) g.keyVocab.forEach((x) => add(x.w, x.pos, x.zh));
      });
    });
  }
  const IRREG = { went: "go", gone: "go", fell: "fall", fallen: "fall", took: "take", taken: "take", made: "make", gave: "give", given: "give", saw: "see", seen: "see", ate: "eat", eaten: "eat", got: "get", came: "come", ran: "run", sat: "sit", stood: "stand", told: "tell", said: "say", found: "find", felt: "feel", kept: "keep", left: "leave", lost: "lose", met: "meet", paid: "pay", sent: "send", spent: "spend", thought: "think", taught: "teach", brought: "bring", bought: "buy", caught: "catch", built: "build", held: "hold", heard: "hear", knew: "know", known: "know", wrote: "write", written: "write", began: "begin", begun: "begin", broke: "break", broken: "break", chose: "choose", chosen: "choose", drove: "drive", flew: "fly", grew: "grow", hid: "hide", led: "lead", meant: "mean", rode: "ride", rose: "rise", sang: "sing", slept: "sleep", spoke: "speak", stole: "steal", swam: "swim", threw: "throw", understood: "understand", woke: "wake", won: "win", wore: "wear", better: "good", best: "good", worse: "bad", worst: "bad", children: "child", men: "man", women: "woman", feet: "foot", teeth: "tooth", mice: "mouse", was: "be", were: "be", is: "be", are: "be", been: "be", did: "do", does: "do", done: "do", had: "have", has: "have" };
  function lemmas(w) {
    const k = normKey(w);
    const out = [k];
    if (IRREG[k]) out.push(IRREG[k]);
    if (/ies$/.test(k)) out.push(k.slice(0, -3) + "y");
    if (/ied$/.test(k)) out.push(k.slice(0, -3) + "y");
    if (/es$/.test(k)) out.push(k.slice(0, -2));
    if (/s$/.test(k)) out.push(k.slice(0, -1));
    if (/ed$/.test(k)) { out.push(k.slice(0, -2)); out.push(k.slice(0, -1)); if (/(.)\1ed$/.test(k)) out.push(k.slice(0, -3)); }
    if (/ing$/.test(k)) { out.push(k.slice(0, -3)); out.push(k.slice(0, -3) + "e"); if (/(.)\1ing$/.test(k)) out.push(k.slice(0, -4)); }
    if (/er$/.test(k)) out.push(k.slice(0, -2));
    if (/est$/.test(k)) out.push(k.slice(0, -3));
    if (/ly$/.test(k)) out.push(k.slice(0, -2));
    return Array.from(new Set(out.filter(Boolean)));
  }
  function lookup(w) {
    if (!dict) buildDict();
    for (const k of lemmas(w)) { const hit = dict.get(k); if (hit) return hit; }
    return null;
  }

  // 在某一大题的逐句翻译里找含这个词的句子（用于讲义词条、划词）
  function findExample(paperId, secId, w, hint) {
    const p = paperById(paperId);
    const sec = p && (p.sections || []).find((s) => s.id === secId);
    const items = (sec && Array.isArray(sec.translation)) ? sec.translation : [];
    const keys = lemmas(w);
    const hintN = normKey(hint || "");
    if (hintN) {
      const byHint = items.find((it) => normKey(cleanEn(it.en)).includes(hintN.slice(0, 50)));
      if (byHint) return byHint;
    }
    const k0 = normKey(w);
    let hit = items.find((it) => (it.words || []).some((x) => keys.includes(normKey(x.w))));
    if (hit) return hit;
    hit = items.find((it) => normKey(cleanEn(it.en)).includes(k0));
    if (hit) return hit;
    const first = k0.split(" ").find((t) => t.length > 2 && !STOP.has(t)) || k0;
    return items.find((it) => new RegExp("(^|[^a-z])" + first.replace(/[^a-z'-]/g, "").slice(0, Math.max(3, first.length - 2)), "i").test(cleanEn(it.en))) || null;
  }

  // ==================== 数据操作 ====================
  function entriesOf(bookId) { return bookId === "all" ? store.entries : store.entries.filter((e) => e.bookId === bookId); }
  function isSaved(w) { const k = normKey(w); return store.entries.some((e) => e.key === k); }
  function booksHaving(w) { const k = normKey(w); return store.entries.filter((e) => e.key === k).map((e) => e.bookId); }

  function addEntry(payload, bookId) {
    const k = normKey(payload.w);
    if (!k) return null;
    const ex = payload.ex || null;
    let e = store.entries.find((x) => x.key === k && x.bookId === bookId);
    if (e) {
      if (ex && ex.en && !e.examples.some((x) => normKey(x.en) === normKey(ex.en))) e.examples.push(ex);
      if (!e.zh && payload.zh) e.zh = payload.zh;
      if (!e.pos && payload.pos) e.pos = payload.pos;
    } else {
      e = { id: uid(), bookId, key: k, w: String(payload.w).trim(), pos: payload.pos || "", zh: payload.zh || "", examples: ex ? [ex] : [], addedAt: Date.now(), status: "new", right: 0, wrong: 0, lastReview: 0 };
      store.entries.unshift(e);
    }
    store.lastBook = bookId;
    save();
    return e;
  }
  function removeWord(w, bookId) {
    const k = normKey(w);
    store.entries = store.entries.filter((e) => !(e.key === k && (!bookId || e.bookId === bookId)));
    save();
  }
  function createBook(name) {
    const n = String(name || "").trim().slice(0, 20);
    if (!n) return null;
    const exist = store.books.find((b) => b.name === n);
    if (exist) return exist;
    const b = { id: "b" + Date.now().toString(36), name: n, createdAt: Date.now() };
    store.books.push(b);
    save();
    return b;
  }
  function suggestBook(paper) {
    const g = paper && paper.grade ? String(paper.grade) : "";
    const byGrade = g && store.books.find((b) => b.name.includes(g));
    if (byGrade) return byGrade.id;
    if (paper && paper.stage === "zhongkao") { const zk = store.books.find((b) => /中考/.test(b.name)); if (zk) return zk.id; }
    return store.lastBook;
  }

  // ==================== 页面上“已在单词本”的状态同步 ====================
  function syncButtons(w) {
    const k = normKey(w);
    document.querySelectorAll("[data-vb-add]").forEach((btn) => {
      if (normKey(btn.dataset.vbW) !== k) return;
      const saved = isSaved(btn.dataset.vbW);
      btn.classList.toggle("is-saved", saved);
      btn.textContent = saved ? "✓" : "+";
      btn.title = saved ? "已在单词本中（点击管理）" : "加入单词本";
    });
  }
  function updateBadges() {
    const n = store.entries.length;
    ["vocabCountBadge", "mobileVocabCount"].forEach((id) => {
      const node = document.getElementById(id);
      if (!node) return;
      node.textContent = n ? String(n) : "";
      node.classList.toggle("hidden", !n && id === "vocabCountBadge");
    });
  }

  // ==================== 弹出菜单（选择单词本 / 管理 / 划词加入） ====================
  let pop = null;
  function closePop() { if (pop) { pop.remove(); pop = null; } }
  function placePop(node, rect) {
    document.body.appendChild(node);
    const w = node.offsetWidth, h = node.offsetHeight;
    let left = rect.left + window.scrollX;
    let top = rect.bottom + window.scrollY + 6;
    left = Math.max(8 + window.scrollX, Math.min(left, window.scrollX + document.documentElement.clientWidth - w - 8));
    if (rect.bottom + h + 12 > window.innerHeight) top = rect.top + window.scrollY - h - 6;
    node.style.left = left + "px";
    node.style.top = top + "px";
  }
  document.addEventListener("mousedown", (e) => { if (pop && !pop.contains(e.target) && !e.target.closest("[data-vb-add]") && !e.target.closest(".vb-sel-btn")) closePop(); }, true);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closePop(); closeReview(); } });

  function payloadFromButton(btn) {
    const eng = window.QuanchengExamEngine;
    const paper = eng && eng.getCurrentPaper ? eng.getCurrentPaper() : null;
    const secId = btn.dataset.vbSec || "";
    const sec = paper && (paper.sections || []).find((s) => s.id === secId);
    let en = btn.dataset.vbEn || "", enzh = btn.dataset.vbEnzh || "";
    if (!en && paper) {
      const hit = findExample(paper.id, secId, btn.dataset.vbW);
      if (hit) { en = cleanEn(hit.en); enzh = hit.zh || ""; }
    }
    return {
      w: btn.dataset.vbW, pos: btn.dataset.vbPos || "", zh: btn.dataset.vbZh || "",
      ex: paper ? { en, zh: enzh, wzh: btn.dataset.vbZh || "", paperId: paper.id, paperTitle: paper.shortTitle || paper.title, secId, secTitle: shortSecTitle(sec && sec.title), at: Date.now() } : null,
      paper
    };
  }

  function bookMenuHTML(payload, title) {
    const sug = suggestBook(payload.paper);
    const have = new Set(booksHaving(payload.w));
    return `
      <div class="vb-pop-title">${esc(title)}</div>
      <div class="vb-pop-word"><b>${esc(payload.w)}</b>${payload.pos ? ` <i>${esc(payload.pos)}</i>` : ""} ${esc(payload.zh || "")}</div>
      <div class="vb-pop-books">
        ${store.books.map((b) => `<button type="button" class="vb-pop-book${b.id === sug ? " is-sug" : ""}${have.has(b.id) ? " is-in" : ""}" data-vb-pick="${esc(b.id)}">${have.has(b.id) ? "✓ " : ""}${esc(b.name)}</button>`).join("")}
      </div>
      <div class="vb-pop-new"><input type="text" maxlength="20" placeholder="新建单词本，如：八年级单词本" data-vb-newname /><button type="button" class="btn btn-primary btn-xs" data-vb-create>新建并加入</button></div>`;
  }

  function openBookMenu(anchorRect, payload, title, onDone) {
    closePop();
    pop = document.createElement("div");
    pop.className = "vb-pop";
    pop.innerHTML = bookMenuHTML(payload, title);
    pop.addEventListener("click", (e) => {
      const pick = e.target.closest("[data-vb-pick]");
      if (pick) {
        const b = bookById(pick.dataset.vbPick);
        if (b) { addEntry(payload, b.id); toast(`已加入《${b.name}》`); closePop(); onDone && onDone(); }
        return;
      }
      if (e.target.closest("[data-vb-create]")) {
        const inp = pop.querySelector("[data-vb-newname]");
        const b = createBook(inp && inp.value);
        if (!b) { toast("请先输入单词本名称"); inp && inp.focus(); return; }
        addEntry(payload, b.id); toast(`已新建《${b.name}》并加入`); closePop(); onDone && onDone();
      }
    });
    pop.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.matches("[data-vb-newname]")) { e.preventDefault(); pop.querySelector("[data-vb-create]").click(); } });
    placePop(pop, anchorRect);
  }

  function openSavedMenu(anchorRect, payload) {
    closePop();
    const ids = booksHaving(payload.w);
    pop = document.createElement("div");
    pop.className = "vb-pop";
    pop.innerHTML = `
      <div class="vb-pop-title">已在单词本中</div>
      <div class="vb-pop-word"><b>${esc(payload.w)}</b> ${esc(payload.zh || "")}</div>
      <div class="vb-pop-in">${ids.map((id) => { const b = bookById(id); return b ? `<span>《${esc(b.name)}》<button type="button" class="vb-pop-link" data-vb-remove="${esc(id)}">移出</button></span>` : ""; }).join("")}</div>
      <div class="vb-pop-actions">
        <button type="button" class="btn btn-outline btn-xs" data-vb-also>也加入其他单词本</button>
        <button type="button" class="btn btn-outline btn-xs" data-vb-goto>打开单词本</button>
      </div>`;
    pop.addEventListener("click", (e) => {
      const rm = e.target.closest("[data-vb-remove]");
      if (rm) { const b = bookById(rm.dataset.vbRemove); removeWord(payload.w, rm.dataset.vbRemove); toast(`已从《${b ? b.name : "单词本"}》移出`); syncButtons(payload.w); closePop(); return; }
      if (e.target.closest("[data-vb-also]")) { const r = pop.getBoundingClientRect(); openBookMenu(r, payload, "加入哪个单词本？", () => syncButtons(payload.w)); return; }
      if (e.target.closest("[data-vb-goto]")) { closePop(); openView(); }
    });
    placePop(pop, anchorRect);
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-vb-add]");
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    if (!requireLogin()) return;
    const payload = payloadFromButton(btn);
    const rect = btn.getBoundingClientRect();
    if (isSaved(payload.w)) { openSavedMenu(rect, payload); return; }
    if (store.books.length === 1) {
      const b = store.books[0];
      addEntry(payload, b.id);
      syncButtons(payload.w);
      toast(`已加入《${b.name}》 · 可在顶部「单词本」里背诵`);
      return;
    }
    openBookMenu(rect, payload, "加入哪个单词本？", () => syncButtons(payload.w));
  }, true);

  // ==================== 划词加入：在试卷里选中英文单词 / 短语 ====================
  let selBtn = null;
  function hideSelBtn() { if (selBtn) { selBtn.remove(); selBtn = null; } }
  const SENT_ABBR = /\b(?:Mr|Mrs|Ms|Dr|St|Prof|Jr|Sr|No|vs|etc|e\.g|i\.e|a\.m|p\.m)\.["”’)]*$/i;
  function rangeText(r) {
    const f = r.cloneContents();
    f.querySelectorAll("br").forEach((b) => b.replaceWith("\n"));
    f.querySelectorAll("p, div, li, h1, h2, h3, h4, h5, h6, tr").forEach((b) => b.append("\n"));
    return f.textContent;
  }
  function sentenceAround(range, node) {
    const block = node && (node.closest("p, li, td, .exam-q-stem, .mcq-opt-text, .option-bank-item, .exam-passage, div") || node);
    if (!block) return "";
    try {
      const pre = document.createRange(); pre.setStart(block, 0); pre.setEnd(range.startContainer, range.startOffset);
      const post = document.createRange(); post.setStart(range.endContainer, range.endOffset); post.setEnd(block, block.childNodes.length);
      const a = rangeText(pre), mid = range.toString(), z = rangeText(post);
      let start = 0;
      const reA = /[.!?。！？]["”’)]*(?=\s)|\n/g; let m;
      while ((m = reA.exec(a))) { const end = m.index + m[0].length; if (m[0] === "\n" || !SENT_ABBR.test(a.slice(0, end))) start = end; }
      let stop = z.length;
      const reZ = /[.!?。！？]["”’)]*(?=\s|$)|\n/g;
      while ((m = reZ.exec(z))) {
        if (m[0] === "\n") { stop = m.index; break; }
        const end = m.index + m[0].length;
        if (!SENT_ABBR.test(a + mid + z.slice(0, end))) { stop = end; break; }
      }
      return (a.slice(start) + mid + z.slice(0, stop)).replace(/\s+/g, " ").replace(/^[•·*\-–—]\s*/, "").trim();
    } catch (e) { return ""; }
  }
  function selectionPayload(range, text) {
    const eng = window.QuanchengExamEngine;
    const paper = eng && eng.getCurrentPaper ? eng.getCurrentPaper() : null;
    if (!paper) return null;
    const node = range.commonAncestorContainer.nodeType === 1 ? range.commonAncestorContainer : range.commonAncestorContainer.parentElement;
    const secEl = node && node.closest('[id^="sec_"]');
    const secId = secEl ? secEl.id.slice(4) : "";
    const sec = (paper.sections || []).find((s) => s.id === secId);
    let en = "", enzh = "", zh = "", pos = "";
    const trSent = node && node.closest(".tr-sent");
    if (trSent) {
      const enEl = trSent.querySelector(".tr-en"), zhEl = trSent.querySelector(".tr-zh");
      en = enEl ? enEl.textContent.replace(/\s+/g, " ").trim() : "";
      enzh = zhEl ? zhEl.textContent.trim() : "";
    } else {
      // 普通原文 / 题干：取选中位置所在的那一句（按换行、句末标点切分），再到逐句翻译里找它的中文
      en = sentenceAround(range, node);
    }
    const item = findExample(paper.id, secId, text, en);
    if (item) {
      const itemEn = cleanEn(item.en);
      if (!en || (en && normKey(itemEn).includes(normKey(en).slice(0, 40)))) en = itemEn;
      if (!enzh && normKey(cleanEn(item.en)).includes(normKey(en).slice(0, 40))) enzh = item.zh || "";
      const wd = (item.words || []).find((x) => lemmas(text).includes(normKey(x.w)));
      if (wd) { zh = wd.zh; pos = wd.pos || ""; }
    }
    if (!zh) { const d = lookup(text); if (d) { zh = d.zh; pos = pos || d.pos; } }
    return { w: text, pos, zh, ex: { en, zh: enzh, wzh: zh, paperId: paper.id, paperTitle: paper.shortTitle || paper.title, secId, secTitle: shortSecTitle(sec && sec.title), at: Date.now() }, paper };
  }
  function onSelectionEnd() {
    setTimeout(() => {
      const ws = document.getElementById("examWorkspace");
      const sel = window.getSelection();
      if (!ws || ws.classList.contains("hidden") || !sel || sel.isCollapsed || !sel.rangeCount) { hideSelBtn(); return; }
      const text = sel.toString().replace(/\s+/g, " ").trim().replace(/^[^A-Za-z]+|[^A-Za-z']+$/g, "");
      const range = sel.getRangeAt(0);
      if (!ws.contains(range.commonAncestorContainer) || !/^[A-Za-z][A-Za-z'’ -]{0,38}$/.test(text) || text.split(" ").length > 4) { hideSelBtn(); return; }
      const rect = range.getBoundingClientRect();
      hideSelBtn();
      selBtn = document.createElement("button");
      selBtn.type = "button";
      selBtn.className = "vb-sel-btn";
      selBtn.textContent = isSaved(text) ? "✓ 已在单词本" : "＋ 加入单词本";
      selBtn.style.left = (rect.left + window.scrollX + rect.width / 2) + "px";
      selBtn.style.top = (rect.top + window.scrollY - 40) + "px";
      selBtn.addEventListener("mousedown", (e) => e.preventDefault());
      selBtn.addEventListener("click", (e) => {
        e.preventDefault();
        if (!requireLogin()) { hideSelBtn(); return; }
        const payload = selectionPayload(range, text);
        hideSelBtn();
        if (!payload) return;
        if (isSaved(payload.w)) { openSavedMenu(rect, payload); return; }
        openSelectionMenu(rect, payload);
      });
      document.body.appendChild(selBtn);
    }, 10);
  }
  function openSelectionMenu(rect, payload) {
    closePop();
    const sug = suggestBook(payload.paper);
    pop = document.createElement("div");
    pop.className = "vb-pop";
    pop.innerHTML = `
      <div class="vb-pop-title">加入单词本</div>
      <div class="vb-pop-word"><b>${esc(payload.w)}</b>${payload.pos ? ` <i>${esc(payload.pos)}</i>` : ""}</div>
      <label class="vb-pop-label">本页释义${payload.zh ? "" : "（站内词库未收录，可自己填写）"}</label>
      <input type="text" class="vb-pop-input" maxlength="60" value="${esc(payload.zh)}" placeholder="例如：摔倒；跌倒" data-vb-zhinput />
      ${payload.ex && payload.ex.en ? `<div class="vb-pop-ex">${highlight(payload.ex.en, payload.w)}${payload.ex.zh ? `<div class="vb-pop-exzh">${esc(payload.ex.zh)}</div>` : ""}</div>` : ""}
      <label class="vb-pop-label">放进</label>
      <select class="vb-pop-select" data-vb-bookselect>${store.books.map((b) => `<option value="${esc(b.id)}"${b.id === sug ? " selected" : ""}>${esc(b.name)}</option>`).join("")}</select>
      <div class="vb-pop-actions"><button type="button" class="btn btn-primary btn-xs" data-vb-confirm>加入</button><button type="button" class="btn btn-outline btn-xs" data-vb-cancel>取消</button></div>`;
    pop.addEventListener("click", (e) => {
      if (e.target.closest("[data-vb-cancel]")) { closePop(); return; }
      if (e.target.closest("[data-vb-confirm]")) {
        payload.zh = pop.querySelector("[data-vb-zhinput]").value.trim();
        if (payload.ex) payload.ex.wzh = payload.zh;
        const b = bookById(pop.querySelector("[data-vb-bookselect]").value) || store.books[0];
        addEntry(payload, b.id);
        syncButtons(payload.w);
        toast(`已加入《${b.name}》`);
        closePop();
        const s = window.getSelection(); if (s) s.removeAllRanges();
      }
    });
    placePop(pop, rect);
    const inp = pop.querySelector("[data-vb-zhinput]"); if (inp && !inp.value) inp.focus();
  }
  document.addEventListener("mouseup", (e) => { if (!e.target.closest(".vb-sel-btn") && !e.target.closest(".vb-pop")) onSelectionEnd(); });
  document.addEventListener("touchend", (e) => { if (!e.target.closest(".vb-sel-btn") && !e.target.closest(".vb-pop")) onSelectionEnd(); });
  window.addEventListener("scroll", (e) => { hideSelBtn(); if (pop && !(e.target && e.target.nodeType === 1 && pop.contains(e.target))) closePop(); }, true);

  // ==================== 发音 ====================
  function speak(text) {
    try {
      if (!window.speechSynthesis) { toast("当前浏览器不支持朗读"); return; }
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text || "").replace(/\bsth\.?/g, "something").replace(/\bsb\.?/g, "somebody"));
      u.lang = "en-US";
      u.rate = 0.9;
      window.speechSynthesis.speak(u);
    } catch (e) { /* ignore */ }
  }

  // ==================== 单词本页面 ====================
  function viewEl() { return document.getElementById("vocabView"); }
  function sayWordHTML(e, cls) {
    const A = window.QCAudio;
    return A ? A.wordBtnHTML(e.w, e.pos, cls) : `<button type="button" class="vb-icon-btn" data-vb-speak="${esc(e.w)}" title="朗读">🔊</button>`;
  }
  function saySentHTML(x) {
    const A = window.QCAudio;
    return A && x && x.en ? A.sentenceBtnHTML(x.en, x.paperId, "vb-say-s") : "";
  }
  function isViewVisible() { const v = viewEl(); return Boolean(v && !v.classList.contains("hidden")); }
  function openView() {
    const b = bridge();
    if (b && b.setView) b.setView("vocab");
  }

  function filteredEntries() {
    let list = entriesOf(ui.bookId).slice();
    if (ui.filter === "todo") list = list.filter((e) => e.status !== "known");
    if (ui.filter === "known") list = list.filter((e) => e.status === "known");
    const q = ui.search.trim().toLowerCase();
    if (q) list = list.filter((e) => e.key.includes(q) || String(e.zh || "").includes(q) || e.examples.some((x) => String(x.paperTitle || "").toLowerCase().includes(q)));
    if (ui.sort === "alpha") list.sort((a, b) => a.key.localeCompare(b.key));
    else if (ui.sort === "wrong") list.sort((a, b) => (b.wrong - a.wrong) || (b.addedAt - a.addedAt));
    else list.sort((a, b) => b.addedAt - a.addedAt);
    return list;
  }

  function cardHTML(e) {
    const book = bookById(e.bookId);
    const ex = e.examples[0];
    const more = e.examples.slice(1);
    const exHTML = (x) => `
      <div class="vb-ex">
        ${x.en ? `<div class="vb-ex-en">${highlight(x.en, e.w)}${saySentHTML(x)}</div>` : ""}
        ${x.zh ? `<div class="vb-ex-zh">${esc(x.zh)}</div>` : ""}
        ${x.wzh && x.wzh !== e.zh ? `<div class="vb-ex-wzh">本处释义：${esc(x.wzh)}</div>` : ""}
        ${x.paperId ? `<div class="vb-src"><span>来自：${esc(x.paperTitle || "")}${x.secTitle ? ` · ${esc(x.secTitle)}` : ""}</span>
          <button type="button" class="vb-link" data-vb-open="${esc(x.paperId)}" data-vb-osec="${esc(x.secId || "")}" data-vb-oen="${esc(x.en || "")}">回到原文 →</button></div>` : ""}
      </div>`;
    return `
      <article class="vb-card${e.status === "known" ? " is-known" : ""}" data-vb-id="${esc(e.id)}">
        <div class="vb-card-top">
          <div class="vb-word-line">
            <span class="vb-word">${esc(e.w)}</span>${e.pos ? `<span class="vb-pos">${esc(e.pos)}</span>` : ""}
            ${sayWordHTML(e, "vb-say-word")}
            ${e.status === "known" ? `<span class="vb-tag vb-tag-ok">已掌握</span>` : e.wrong ? `<span class="vb-tag vb-tag-warn">不认识 ${e.wrong} 次</span>` : ""}
          </div>
          <div class="vb-card-actions">
            <button type="button" class="btn btn-outline btn-xs" data-vb-known="${esc(e.id)}">${e.status === "known" ? "标为未掌握" : "标为已掌握"}</button>
            <select class="vb-move" data-vb-move="${esc(e.id)}" title="移到其他单词本">
              ${store.books.map((b) => `<option value="${esc(b.id)}"${b.id === e.bookId ? " selected" : ""}>${b.id === e.bookId ? "所在：" : "移到："}${esc(b.name)}</option>`).join("")}
            </select>
            <button type="button" class="vb-icon-btn vb-del" data-vb-del="${esc(e.id)}" title="从单词本删除" aria-label="删除">✕</button>
          </div>
        </div>
        <div class="vb-mean"><span class="vb-mean-k">释义</span>${esc(e.zh || "（未填写释义）")}</div>
        ${ex ? exHTML(ex) : ""}
        ${more.length ? `<details class="vb-more"><summary>另见 ${more.length} 处例句</summary>${more.map(exHTML).join("")}</details>` : ""}
        ${ui.bookId === "all" && book ? `<div class="vb-in-book">在《${esc(book.name)}》</div>` : ""}
      </article>`;
  }

  function render() {
    const root = viewEl();
    if (!root) return;
    if (!bookById(ui.bookId) && ui.bookId !== "all") ui.bookId = "all";
    const all = store.entries;
    const known = all.filter((e) => e.status === "known").length;
    const list = filteredEntries();
    const cur = ui.bookId === "all" ? null : bookById(ui.bookId);
    const scope = entriesOf(ui.bookId);
    const todo = scope.filter((e) => e.status !== "known").length;
    root.innerHTML = `
      <section class="vb-head-card">
        <div class="vb-head-left">
          <div class="vb-emblem" aria-hidden="true">
            <svg viewBox="0 0 36 36" fill="none"><rect x="6" y="4" width="24" height="28" rx="4" fill="#eef3fc" stroke="#0b4cc2" stroke-width="2.2"/><path d="M11 4v28" stroke="#9db8ea" stroke-width="2"/><path d="M15.5 13h10M15.5 18h8M15.5 23h6" stroke="#0b4cc2" stroke-width="2.2" stroke-linecap="round"/></svg>
          </div>
          <div>
            <h2>我的单词本</h2>
            <p>共 ${all.length} 个单词 · ${store.books.length} 个单词本 · 已掌握 ${known} 个。做题时点生词旁的「+」，或在原文里划选单词，就能加入单词本；每个词都保留本页释义、原文例句和出处，可一键回到原文。</p>
          </div>
        </div>
        <div class="vb-head-actions">
          <button type="button" class="btn btn-primary btn-sm" data-vb-review ${scope.length ? "" : "disabled"}>开始背单词${scope.length ? `（${todo || scope.length} 个）` : ""}</button>
          <button type="button" class="btn btn-outline btn-sm" data-vb-export ${scope.length ? "" : "disabled"}>导出单词表 (.doc)</button>
        </div>
      </section>

      <div class="vb-books">
        <button type="button" class="pill${ui.bookId === "all" ? " active" : ""}" data-vb-book="all">全部单词 <span class="vb-n">${all.length}</span></button>
        ${store.books.map((b) => `<button type="button" class="pill${ui.bookId === b.id ? " active" : ""}" data-vb-book="${esc(b.id)}">${esc(b.name)} <span class="vb-n">${entriesOf(b.id).length}</span></button>`).join("")}
        <button type="button" class="pill vb-new-pill" data-vb-newbook>＋ 新建单词本</button>
      </div>
      <div class="vb-newbook-row hidden" data-vb-newrow>
        <input type="text" maxlength="20" placeholder="单词本名称，如：八年级单词本" data-vb-newinput />
        <button type="button" class="btn btn-primary btn-sm" data-vb-newok>创建</button>
        <span class="vb-presets">${PRESET_NAMES.filter((n) => !store.books.some((b) => b.name === n)).map((n) => `<button type="button" class="vb-preset" data-vb-preset="${esc(n)}">${esc(n)}</button>`).join("")}</span>
      </div>

      <div class="vb-toolbar">
        <div class="vb-filters">
          <button type="button" class="pill${ui.filter === "all" ? " active" : ""}" data-vb-filter="all">全部</button>
          <button type="button" class="pill${ui.filter === "todo" ? " active" : ""}" data-vb-filter="todo">未掌握</button>
          <button type="button" class="pill${ui.filter === "known" ? " active" : ""}" data-vb-filter="known">已掌握</button>
        </div>
        <input type="search" class="vb-search" placeholder="搜索单词、释义或试卷" value="${esc(ui.search)}" data-vb-search />
        <select class="vb-sort" data-vb-sort>
          <option value="recent"${ui.sort === "recent" ? " selected" : ""}>最近加入</option>
          <option value="alpha"${ui.sort === "alpha" ? " selected" : ""}>按字母</option>
          <option value="wrong"${ui.sort === "wrong" ? " selected" : ""}>不认识次数</option>
        </select>
        ${cur ? `<span class="vb-book-tools"><button type="button" class="btn-link" data-vb-rename>重命名</button>${store.books.length > 1 ? `<button type="button" class="btn-link vb-danger" data-vb-delbook>删除此单词本</button>` : ""}</span>` : ""}
      </div>

      ${list.length ? `<div class="vb-list">${list.map(cardHTML).join("")}</div>` : `
        <div class="vb-empty">
          ${all.length ? "没有符合条件的单词。" : `<b>单词本还是空的</b><br>打开任意一套英语试卷 → 点「解析」或「逐句翻译」→ 在生词旁点「+」；也可以在原文里直接划选一个单词。`}
        </div>`}`;
  }

  function exportDoc(bookId) {
    const list = entriesOf(bookId).slice().sort((a, b) => b.addedAt - a.addedAt);
    const name = bookId === "all" ? "全部单词" : (bookById(bookId) || {}).name || "单词本";
    const rows = list.map((e, i) => {
      const x = e.examples[0] || {};
      return `<tr><td>${i + 1}</td><td><b>${esc(e.w)}</b> ${esc(e.pos || "")}</td><td>${esc(e.zh || "")}</td><td>${esc(x.en || "")}<br><span style="color:#555">${esc(x.zh || "")}</span><br><span style="color:#888;font-size:9pt">${esc(x.paperTitle || "")}${x.secTitle ? " · " + esc(x.secTitle) : ""}</span></td></tr>`;
    }).join("");
    const html = `<html><head><meta charset="utf-8"><title>${esc(name)}</title><style>body{font-family:"Microsoft YaHei",sans-serif;font-size:11pt}table{border-collapse:collapse;width:100%}td,th{border:1px solid #999;padding:5px;vertical-align:top}th{background:#eef3fc}</style></head><body><h2>${esc(name)}（${list.length} 个）</h2><table><tr><th>#</th><th>单词</th><th>释义</th><th>原文例句与出处</th></tr>${rows}</table></body></html>`;
    const blob = new Blob(["\ufeff" + html], { type: "application/msword" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${name}.doc`;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  document.addEventListener("click", (e) => {
    const root = viewEl();
    if (!root || !root.contains(e.target)) return;
    const t = e.target;
    const book = t.closest("[data-vb-book]");
    if (book) { ui.bookId = book.dataset.vbBook; render(); return; }
    const flt = t.closest("[data-vb-filter]");
    if (flt) { ui.filter = flt.dataset.vbFilter; render(); return; }
    if (t.closest("[data-vb-newbook]")) { const row = root.querySelector("[data-vb-newrow]"); row.classList.toggle("hidden"); const i = row.querySelector("input"); if (i) i.focus(); return; }
    const preset = t.closest("[data-vb-preset]");
    if (preset) { const b = createBook(preset.dataset.vbPreset); if (b) { ui.bookId = b.id; toast(`已新建《${b.name}》`); render(); } return; }
    if (t.closest("[data-vb-newok]")) { const i = root.querySelector("[data-vb-newinput]"); const b = createBook(i && i.value); if (!b) { toast("请输入单词本名称"); return; } ui.bookId = b.id; toast(`已新建《${b.name}》`); render(); return; }
    if (t.closest("[data-vb-rename]")) {
      const b = bookById(ui.bookId); if (!b) return;
      const n = window.prompt("新的单词本名称", b.name);
      if (n && n.trim()) { b.name = n.trim().slice(0, 20); save(); render(); }
      return;
    }
    if (t.closest("[data-vb-delbook]")) {
      const b = bookById(ui.bookId); if (!b) return;
      const n = entriesOf(b.id).length;
      if (!window.confirm(`删除《${b.name}》？其中的 ${n} 个单词也会一起删除。`)) return;
      store.books = store.books.filter((x) => x.id !== b.id);
      store.entries = store.entries.filter((x) => x.bookId !== b.id);
      if (store.lastBook === b.id) store.lastBook = store.books[0].id;
      ui.bookId = "all"; save(); render(); toast("单词本已删除");
      return;
    }
    const known = t.closest("[data-vb-known]");
    if (known) { const en = store.entries.find((x) => x.id === known.dataset.vbKnown); if (en) { en.status = en.status === "known" ? "learning" : "known"; save(); render(); } return; }
    const del = t.closest("[data-vb-del]");
    if (del) { const en = store.entries.find((x) => x.id === del.dataset.vbDel); store.entries = store.entries.filter((x) => x.id !== del.dataset.vbDel); save(); render(); if (en) toast(`已删除 ${en.w}`); return; }
    const sp = t.closest("[data-vb-speak]");
    if (sp) { speak(sp.dataset.vbSpeak); return; }
    const op = t.closest("[data-vb-open]");
    if (op) {
      const eng = window.QuanchengExamEngine;
      if (!paperById(op.dataset.vbOpen)) { toast("这套试卷暂时不可用"); return; }
      if (eng && eng.openPaperAt) eng.openPaperAt(op.dataset.vbOpen, op.dataset.vbOsec, op.dataset.vbOen);
      return;
    }
    if (t.closest("[data-vb-review]")) { openReview(ui.bookId); return; }
    if (t.closest("[data-vb-export]")) { exportDoc(ui.bookId); }
  });
  document.addEventListener("change", (e) => {
    const root = viewEl();
    if (!root || !root.contains(e.target)) return;
    const mv = e.target.closest("[data-vb-move]");
    if (mv) {
      const en = store.entries.find((x) => x.id === mv.dataset.vbMove);
      if (!en || en.bookId === mv.value) return;
      const dup = store.entries.find((x) => x.key === en.key && x.bookId === mv.value);
      if (dup) { en.examples.forEach((x) => { if (!dup.examples.some((y) => normKey(y.en) === normKey(x.en))) dup.examples.push(x); }); store.entries = store.entries.filter((x) => x.id !== en.id); }
      else en.bookId = mv.value;
      const b = bookById(mv.value); save(); render(); toast(`已移到《${b ? b.name : ""}》`);
      return;
    }
    if (e.target.matches("[data-vb-sort]")) { ui.sort = e.target.value; render(); }
  });
  document.addEventListener("input", (e) => {
    const root = viewEl();
    if (!root || !e.target.matches("[data-vb-search]") || !root.contains(e.target)) return;
    ui.search = e.target.value;
    const pos = e.target.selectionStart;
    render();
    const inp = root.querySelector("[data-vb-search]");
    if (inp) { inp.focus(); try { inp.setSelectionRange(pos, pos); } catch (err) { /* ignore */ } }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.matches && e.target.matches("[data-vb-newinput]")) { const ok = viewEl() && viewEl().querySelector("[data-vb-newok]"); if (ok) ok.click(); }
  });

  // ==================== 背单词（卡片） ====================
  let rv = null;
  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function openReview(bookId, onlyIds) {
    const scope = entriesOf(bookId);
    let queue = onlyIds ? scope.filter((e) => onlyIds.includes(e.id)) : scope.filter((e) => e.status !== "known");
    if (!queue.length) queue = scope.slice();
    if (!queue.length) { toast("这个单词本里还没有单词"); return; }
    rv = { bookId, queue: shuffle(queue.map((e) => e.id)), i: 0, show: false, ok: [], no: [] };
    closeReview(true);
    const m = document.createElement("div");
    m.className = "vb-review";
    m.id = "vbReview";
    m.setAttribute("role", "dialog");
    m.setAttribute("aria-label", "背单词");
    document.body.appendChild(m);
    document.body.classList.add("vb-review-open");
    m.addEventListener("click", onReviewClick);
    drawReview();
  }
  function closeReview(keepState) {
    const m = document.getElementById("vbReview");
    if (m) m.remove();
    document.body.classList.remove("vb-review-open");
    if (!keepState) { rv = null; if (isViewVisible()) render(); }
  }
  function drawReview() {
    const m = document.getElementById("vbReview");
    if (!m || !rv) return;
    const book = rv.bookId === "all" ? "全部单词" : (bookById(rv.bookId) || {}).name;
    if (rv.i >= rv.queue.length) {
      m.innerHTML = `
        <div class="vb-rv-card">
          <div class="vb-rv-top"><span>${esc(book)} · 本轮完成</span><button type="button" class="vb-icon-btn" data-rv-close aria-label="关闭">✕</button></div>
          <div class="vb-rv-done">
            <div class="vb-rv-big">${rv.ok.length} / ${rv.queue.length}</div>
            <p>认识 ${rv.ok.length} 个，不认识 ${rv.no.length} 个。${rv.no.length ? "把不认识的再过一遍，记得更牢。" : "全部认识，太棒了！"}</p>
            <div class="vb-rv-actions">
              ${rv.no.length ? `<button type="button" class="btn btn-primary" data-rv-again>再背 ${rv.no.length} 个不认识的</button>` : ""}
              <button type="button" class="btn btn-outline" data-rv-close>回到单词本</button>
            </div>
          </div>
        </div>`;
      return;
    }
    const e = store.entries.find((x) => x.id === rv.queue[rv.i]);
    if (!e) { rv.i += 1; drawReview(); return; }
    const x = e.examples[0] || {};
    m.innerHTML = `
      <div class="vb-rv-card">
        <div class="vb-rv-top"><span>${esc(book)} · 第 ${rv.i + 1} / ${rv.queue.length} 个</span><button type="button" class="vb-icon-btn" data-rv-close aria-label="关闭">✕</button></div>
        <div class="vb-rv-progress"><span style="width:${Math.round((rv.i / rv.queue.length) * 100)}%"></span></div>
        <div class="vb-rv-word">${esc(e.w)} ${sayWordHTML(e, "vb-say-word vb-say-big")}</div>
        ${e.pos ? `<div class="vb-rv-pos">${esc(e.pos)}</div>` : ""}
        ${rv.show ? `
          <div class="vb-rv-mean">${esc(e.zh || "（未填写释义）")}</div>
          ${x.en ? `<div class="vb-rv-ex">${highlight(x.en, e.w)}${saySentHTML(x)}${x.zh ? `<div class="vb-ex-zh">${esc(x.zh)}</div>` : ""}</div>` : ""}
          ${x.paperTitle ? `<div class="vb-rv-src">来自：${esc(x.paperTitle)}${x.secTitle ? ` · ${esc(x.secTitle)}` : ""}</div>` : ""}
          <div class="vb-rv-actions">
            <button type="button" class="btn btn-outline vb-rv-no" data-rv-no>不认识</button>
            <button type="button" class="btn btn-primary vb-rv-ok" data-rv-ok>认识</button>
          </div>` : `
          ${x.en ? `<div class="vb-rv-ex vb-rv-hint">${highlight(x.en, e.w)}${saySentHTML(x)}</div>` : ""}
          <div class="vb-rv-actions"><button type="button" class="btn btn-primary" data-rv-show>想一想，再看释义</button></div>`}
        <div class="vb-rv-keys">快捷键：空格 = 看释义，← 不认识，→ 认识</div>
      </div>`;
  }
  function mark(ok) {
    const e = store.entries.find((x) => x.id === rv.queue[rv.i]);
    if (e) {
      e.lastReview = Date.now();
      if (ok) { e.right = (e.right || 0) + 1; e.status = "known"; rv.ok.push(e.id); }
      else { e.wrong = (e.wrong || 0) + 1; e.status = "learning"; rv.no.push(e.id); }
      save();
    }
    rv.i += 1; rv.show = false; drawReview();
  }
  function onReviewClick(ev) {
    const t = ev.target;
    if (t.closest("[data-rv-close]") || t.id === "vbReview") { closeReview(); return; }
    if (t.closest("[data-rv-show]")) { rv.show = true; drawReview(); return; }
    if (t.closest("[data-rv-ok]")) { mark(true); return; }
    if (t.closest("[data-rv-no]")) { mark(false); return; }
    if (t.closest("[data-rv-speak]")) { const e = store.entries.find((x) => x.id === rv.queue[rv.i]); if (e) { if (window.QCAudio) window.QCAudio.playWord(e.w, e.pos); else speak(e.w); } return; }
    if (t.closest("[data-rv-again]")) { openReview(rv.bookId, rv.no.slice()); }
  }
  document.addEventListener("keydown", (e) => {
    if (!rv || !document.getElementById("vbReview") || rv.i >= rv.queue.length) return;
    if (e.key === " " || e.key === "Enter") { e.preventDefault(); if (!rv.show) { rv.show = true; drawReview(); } }
    else if (e.key === "ArrowRight" && rv.show) mark(true);
    else if (e.key === "ArrowLeft" && rv.show) mark(false);
  });

  // ==================== 对外接口 ====================
  window.QuanchengVocab = {
    isSaved,
    render,
    count: () => store.entries.length,
    openView,
    lookup
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", updateBadges); else updateBadges();
})();
