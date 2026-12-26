/** 泉城题库 · 通用提示条与确认框 */
(function () {
  let toastT = 0;
  function toast(msg) {
    let el = document.getElementById("toast");
    if (!el) { el = document.createElement("div"); el.id = "toast"; el.className = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastT);
    toastT = setTimeout(() => el.classList.add("hidden"), 2800);
  }
  // 返回 Promise：确定 true（带 input 时返回输入的文字），取消 / Esc / 点空白 false
  function confirm({ title, body, ok, cancel, danger, input }) {
    return new Promise((done) => {
      const back = document.activeElement;
      const d = document.createElement("div");
      d.className = "dlg";
      d.innerHTML = '<div class="dlg-c" role="alertdialog" aria-modal="true"><h3></h3><p></p><input type="text" maxlength="20" hidden /><div class="dlg-a"><button type="button" class="btn" data-no></button><button type="button" class="btn btn-primary" data-yes></button></div></div>';
      d.querySelector("h3").textContent = title;
      const p = d.querySelector("p"); p.textContent = body || ""; p.hidden = !body;
      const yes = d.querySelector("[data-yes]"), no = d.querySelector("[data-no]");
      const inp = d.querySelector("input");
      if (input !== undefined) { inp.hidden = false; inp.value = input; inp.onkeydown = (e) => { if (e.key === "Enter") yes.click(); }; }
      yes.textContent = ok || "确定"; no.textContent = cancel || "取消";
      if (danger) yes.classList.add("is-danger");
      const end = (v) => { d.remove(); document.removeEventListener("keydown", key, true); if (back && back.isConnected) back.focus({ preventScroll: true }); done(v); };
      const key = (e) => { if (e.key === "Escape") { e.stopPropagation(); end(false); } if (e.key === "Tab" && input === undefined) { e.preventDefault(); (document.activeElement === yes ? no : yes).focus(); } };
      yes.onclick = () => end(input !== undefined ? inp.value : true); no.onclick = () => end(false); d.onclick = (e) => { if (e.target === d) end(false); };
      document.addEventListener("keydown", key, true);
      document.body.appendChild(d); if (input !== undefined) inp.select(); else (danger ? no : yes).focus();
    });
  }
  function prompt({ title, body, value, placeholder, ok, cancel, maxlength }) {
    return new Promise((done) => {
      const back = document.activeElement;
      const d = document.createElement("div");
      d.className = "dlg";
      d.innerHTML = '<div class="dlg-c" role="dialog" aria-modal="true"><h3></h3><p></p><textarea rows="3"></textarea><div class="dlg-a"><button type="button" class="btn" data-no></button><button type="button" class="btn btn-primary" data-yes></button></div></div>';
      d.querySelector("h3").textContent = title || "输入内容";
      const p = d.querySelector("p"); p.textContent = body || ""; p.hidden = !body;
      const yes = d.querySelector("[data-yes]"), no = d.querySelector("[data-no]");
      const inp = d.querySelector("textarea");
      inp.maxLength = maxlength || 240;
      inp.placeholder = placeholder || "";
      inp.value = value || "";
      yes.textContent = ok || "保存"; no.textContent = cancel || "取消";
      const end = (v) => { d.remove(); document.removeEventListener("keydown", key, true); if (back && back.isConnected) back.focus({ preventScroll: true }); done(v); };
      const key = (e) => {
        if (e.key === "Escape") { e.stopPropagation(); end(null); }
        if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); yes.click(); }
      };
      yes.onclick = () => end(inp.value);
      no.onclick = () => end(null);
      d.onclick = (e) => { if (e.target === d) end(null); };
      document.addEventListener("keydown", key, true);
      document.body.appendChild(d);
      inp.focus();
      inp.setSelectionRange(inp.value.length, inp.value.length);
    });
  }
  window.QCUI = { toast, confirm, prompt };
})();
