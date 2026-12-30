/* 온보딩북 — 관리자 편집 화면(#303 ③ · 캔버스 OB-Editor · OB-Editor-States · OB-Editor-Preview)
   워드처럼 쓰는 화면: 쪽(A4)마다 글 칸 · 도구 줄 · / 빠른 추가 · 자동 목록 · 표 · 안내/경로 상자 · 되돌리기 · [저장](#327) · [미리 보기](#319 ①).
   쓰는 내용은 ob-admin.js의 초안(이 브라우저 · 잠금)에 저장. 사진(④) · 자료실에 올리기(⑤)는 다음 단계. */
(function (w) {
  "use strict";
  var d = document, A = null, E = null;
  var IC = {
    up: '<path d="M12 15.5V4.5M7.5 9l4.5-4.5L16.5 9"/><path d="M5 19.5h14"/>',   /* #397 업로드 = 위 화살표 + 밑줄 */
    pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
    back: '<path d="M15 6l-6 6 6 6"/>', ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
    up: '<path d="M12 19V6M6 11l6-6 6 6"/><path d="M5 20h14"/>', lock: '<rect x="5" y="11" width="14" height="9.5" rx="2"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3"/>',
    bold: '', al: '<path d="M4 6h16M4 10h10M4 14h16M4 18h10"/>', ac: '<path d="M4 6h16M7 10h10M4 14h16M7 18h10"/>', ar: '<path d="M4 6h16M10 10h10M4 14h16M10 18h10"/>',
    ul: '<circle cx="5" cy="7" r="1.2"/><circle cx="5" cy="12" r="1.2"/><circle cx="5" cy="17" r="1.2"/><path d="M9.5 7H20M9.5 12H20M9.5 17H20"/>',
    ol: '<path d="M4 5.5h1.5V10M4 10h3M4 14.5c0-1 .7-1.5 1.5-1.5s1.5.5 1.5 1.3c0 1.2-3 2-3 3.7h3"/><path d="M10.5 7H20M10.5 12H20M10.5 17H20"/>',
    img: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="M20.5 16l-5-5-8 8.5"/>',
    tbl: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M3.5 14.5h17M9.5 9.5v10"/>',
    call: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="M7.5 10h9M7.5 14h6"/>',
    path: '<circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8.2 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.8"/>',
    hr: '<path d="M4 12h16"/><path d="M8 7h8M8 17h8" opacity=".45"/>', link: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>', redo: '<path d="M15 14l5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>',
    au: '<path d="M6 15l6-6 6 6"/>', ad: '<path d="M6 9l6 6 6-6"/>', bin: '<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/>', info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 7.6v.4"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>', pc: '<rect x="3" y="4.5" width="18" height="12" rx="2"/><path d="M8.5 20h7M12 16.5V20"/>', ph: '<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 17.5h2"/>',
    spin: '<path d="M12 3a9 9 0 1 1-9 9"/>', eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
    eyex: '<path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/><path d="M10.7 5.6A10 10 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-2.2 3"/><path d="M6.6 6.6C3.9 8.3 2.5 12 2.5 12s3.5 6.5 9.5 6.5a9.6 9.6 0 0 0 5.4-1.6"/><path d="M3 3l18 18"/>', retry: '<path d="M4 12a8 8 0 1 0 2.3-5.7"/><path d="M4 4v4.5h4.5"/>',
    rowU: '<path d="M6 15l6-6 6 6"/>', rowD: '<path d="M6 9l6 6 6-6"/>', colL: '<path d="M15 6l-6 6 6 6"/>', colR: '<path d="M9 6l6 6-6 6"/>', merge: '<path d="M4 12h6M14 12h6M8 9l3 3-3 3M16 9l-3 3 3 3"/>'
  };
  function svg(p, s, sw) { return w.OBP.svg(p, s || 18, sw || 2.2); }
  function esc(s) { return w.OBP.esc(s); }
  var PW = 794;

  /* ---------- 쪽 내용 ⇄ 글 칸 ---------- */
  var CI_CALL = '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.1"/>', CI_PATH = '<circle cx="12" cy="12" r="9"/><path d="M8 12.3l2.7 2.7L16 9.5"/>';
  function al(b) { return b.al === "c" ? " ob-al-c" : b.al === "r" ? " ob-al-r" : ""; }
  function editHtml(b) {
    var cl = w.OBP.clean;
    switch (b.t) {
      case "h": return '<h3 class="ob-h' + al(b) + '">' + (cl(b.html) || '<br>') + '</h3>';
      case "ul": return '<ul class="ob-ul">' + (cl(b.html) || '<li><br></li>') + '</ul>';
      case "ol": return '<ol class="ob-ol"' + (b.start > 1 ? ' start="' + (+b.start) + '"' : '') + '>' + (cl(b.html) || '<li><br></li>') + '</ol>';
      case "tbl": return '<table class="ob-tbl">' + cl(b.html) + '</table>';
      case "call": return '<div class="ob-call bc-' + bcOf(b, "gray") + '"><span class="ci" contenteditable="false">' + svg(CI_CALL, 18, 2.2) + '</span><div class="oe-cb"><b class="ct" data-ph="제목(예: 물어볼 곳)">' + esc(b.title || "") + '</b><div class="oe-cx" data-ph="설명을 적어 주세요">' + (cl(b.html) || '') + '</div></div></div>';
      case "path": return '<div class="ob-path bc-' + bcOf(b, "blue") + '"><span class="pi" contenteditable="false">' + svg(CI_PATH, 18, 2.4) + '</span><div class="oe-px" data-ph="메뉴 이름을 적고 > 를 치면 › 로 바뀌어요">' + (b.steps || []).map(function (t) { return '<span class="ob-ps">' + esc(t) + '</span>'; }).join(GT) + '</div></div>';
      case "hr": return '<hr class="ob-hr" contenteditable="false">';
      default: return '<p class="ob-p' + al(b) + '">' + (cl(b.html) || '<br>') + '</p>';
    }
  }
  /* #465 상자 색: 저장 = 블록 color(기본색이면 저장 안 함 — 경로 = blue · 안내 = gray) */
  var BC = [["blue", "파랑"], ["green", "초록"], ["orange", "주황"], ["pink", "분홍"], ["gray", "회색"]];
  function bcOf(b, def) { return BC.some(function (x) { return x[0] === (b && b.color); }) ? b.color : def; }
  function bcIn(el) { var m = /(?:^|\s)bc-(blue|green|orange|pink|gray)(?:\s|$)/.exec(el.className || ""); return m ? m[1] : ""; }
  function alOf(el) { return el.classList.contains("ob-al-c") ? "c" : el.classList.contains("ob-al-r") ? "r" : ""; }
  function inner(el) { var h = w.OBP.clean(toClass(el).innerHTML).replace(/^(\s|<br>)+$/, "").replace(/<br>$/, ""); return h; }
  function parseFlow(flow) {
    var out = [];
    Array.prototype.forEach.call(flow.children, function (c) {
      if (c.classList.contains("ob-shim")) return;
      var t = c.tagName, b;
      if (t === "H3") b = { t: "h", html: inner(c) };
      else if (t === "UL" || t === "OL") { b = { t: t === "UL" ? "ul" : "ol", html: w.OBP.clean(toClass(c).innerHTML) }; if (t === "OL" && +c.getAttribute("start") > 1) b.start = +c.getAttribute("start"); }
      else if (t === "TABLE") b = { t: "tbl", html: w.OBP.clean(toClass(c).innerHTML) };
      else if (t === "HR") b = { t: "hr" };
      else if (c.classList.contains("ob-call")) { var ct = c.querySelector(".ct"), cx = c.querySelector(".oe-cx"); b = { t: "call", title: ct ? ct.textContent.trim() : "", html: cx ? inner(cx) : "" }; var bc1 = bcIn(c); if (bc1 && bc1 !== "gray") b.color = bc1; }
      else if (c.classList.contains("ob-path")) { var px = c.querySelector(".oe-px"); b = { t: "path", steps: (px ? px.textContent : "").split("›").map(function (s) { return s.trim(); }).filter(Boolean) }; var bc2 = bcIn(c); if (bc2 && bc2 !== "blue") b.color = bc2; }
      else b = { t: "p", html: inner(c) };
      var a = (b.t === "p" || b.t === "h") ? alOf(c) : ""; if (a) b.al = a;
      if (b.t === "h" && !b.html) return;   /* 빈 제목 자리는 저장하지 않음 */
      out.push(b);
    });
    /* 12-30 뒤에 이어지는 쪽(나눈 쪽 아님)이 있으면 쪽 끝 빈 줄도 저장 — Enter로 다음 쪽에 내려 둔 글이 다시 열 때 앞 쪽으로 도로 올라오지 않게 */
    var pw9 = flow.closest && flow.closest(".oe-pw"), nx9 = pw9 && pw9.nextElementSibling, fl9 = nx9 && !nx9.hasAttribute("data-brk") ? nx9.querySelector(".oe-flow") : null;
    if (fl9 && (fl9.textContent.trim() || nx9.querySelector(".ob-img"))) return out;
    while (out.length && (out[out.length - 1].t === "p" || out[out.length - 1].t === "h") && !out[out.length - 1].html) out.pop();   /* 쪽 끝 빈 줄(빈 제목 자리 포함)은 저장하지 않음 */
    return out;
  }

  /* ---------- 커서 ---------- */
  function sel() { if (XR) return XR; var s = w.getSelection(); return s && s.rangeCount ? s.getRangeAt(0) : null; }   /* XR = #583 쪽마다 범위의 상태를 읽는 동안 */
  function flowOf(n) { var el = n && (n.nodeType === 1 ? n : n.parentNode); return el && el.closest ? el.closest(".oe-flow") : null; }
  function blockOf(n) { var el = n && (n.nodeType === 1 ? n : n.parentNode); while (el && el.parentNode && !(el.parentNode.classList && el.parentNode.classList.contains("oe-flow"))) el = el.parentNode; return el && el.parentNode && el.parentNode.classList && el.parentNode.classList.contains("oe-flow") ? el : null; }
  function caretOff(el) { var r = sel(); if (!r || !el.contains(r.startContainer)) return null; var p = d.createRange(); p.selectNodeContents(el); p.setEnd(r.startContainer, r.startOffset); return p.toString().length; }
  function caretSet(el, off) {
    var r = d.createRange(), wk = d.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), n, left = off == null ? 1e9 : off, last = null;
    while ((n = wk.nextNode())) { last = n; if (left <= n.length) { r.setStart(n, left); break; } left -= n.length; }
    if (!r.startContainer || r.startContainer === d) { if (last && off != null) r.setStart(last, last.length); else { r.selectNodeContents(el); r.collapse(off === 0); } }
    r.collapse(true); var f = flowOf(el); if (f && d.activeElement !== f) f.focus({ preventScroll: true });
    var s = w.getSelection(); s.removeAllRanges(); s.addRange(r);
  }
  function caretIn(el, end) { var r = d.createRange(); r.selectNodeContents(el); r.collapse(!end); var f = flowOf(el); if (f) f.focus({ preventScroll: true }); var s = w.getSelection(); s.removeAllRanges(); s.addRange(r); }
  function newP(html) { var p = d.createElement("p"); p.className = "ob-p"; p.innerHTML = html || "<br>"; return p; }
  /* #366 ② 글자 색 · 형광펜 — 저장은 class(tc-b · tc-r · hl), 편집 중엔 style(브라우저가 겹친 색을 알아서 나누고 지움) */
  var FC = { k: "#1A1A23", b: "#4F5BFF", r: "#d92d20" }, HLC = "#ffe76a";
  function hexOf(v) { v = String(v || "").trim().toLowerCase(); var m = /^rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)$/.exec(v); if (m) { if (m[4] != null && +m[4] === 0) return ""; return "#" + [m[1], m[2], m[3]].map(function (x) { return ("0" + (+x).toString(16)).slice(-2); }).join(""); } return v; }
  function toStyle(root) {
    return;   /* #389 편집 화면도 저장 모양(class) 그대로 */
    Array.prototype.forEach.call(root.querySelectorAll("span.tc-b, span.tc-r, span.hl"), function (n) {
      if (n.classList.contains("tc-b")) n.style.color = FC.b; else if (n.classList.contains("tc-r")) n.style.color = FC.r;
      if (n.classList.contains("hl")) n.style.backgroundColor = HLC;
      n.removeAttribute("class");
    });
  }
  function toClass(el) {
    var c = el.cloneNode(true);
    (function zw(n) { Array.prototype.slice.call(n.childNodes).forEach(function (x) { if (x.nodeType === 3) { if (x.data.indexOf("\u200B") > -1) { x.data = x.data.replace(/\u200B/g, ""); if (!x.data) x.remove(); } } else if (x.nodeType === 1) zw(x); }); })(c);
    Array.prototype.slice.call(c.querySelectorAll("span:not([class]):not([style])")).forEach(function (n) { if (!n.firstChild) n.remove(); });
    Array.prototype.slice.call(c.querySelectorAll(".ob-kc")).forEach(function (n) { if (!n.textContent) { while (n.firstChild) n.parentNode.insertBefore(n.firstChild, n); n.remove(); } });   /* #507 글을 다 지운 빈 상자 */
    Array.prototype.slice.call(c.querySelectorAll("span:not([class]):not([style])")).forEach(function (n) { if (n.attributes.length) return; while (n.firstChild) n.parentNode.insertBefore(n.firstChild, n); n.remove(); });   /* #505 붙여넣은 글의 빈 span 껍데기 벗김 */
    Array.prototype.slice.call(c.querySelectorAll("[style], font")).reverse().forEach(function (n) {
      if (n.tagName === "COL") { var cs = n.style.width || "", cw = parseFloat(cs); n.removeAttribute("style"); if (cw > 0 && /%$/.test(cs)) n.setAttribute("style", "width:" + (+cw.toFixed(2)) + "%"); return; }   /* #393 표 열 너비(%)는 저장 */
      var col = hexOf(n.tagName === "FONT" ? n.getAttribute("color") : n.style.color), bg = hexOf(n.style.backgroundColor), k = [];
      if (col === FC.b) k.push("tc-b"); else if (col === FC.r) k.push("tc-r");
      if (bg === HLC) k.push("hl");
      if (n.tagName === "SPAN" || n.tagName === "FONT") {
        if (k.length) { var sp = d.createElement("span"); sp.className = k.join(" "); while (n.firstChild) sp.appendChild(n.firstChild); n.replaceWith(sp); }
        else { while (n.firstChild) n.parentNode.insertBefore(n.firstChild, n); n.remove(); }
      } else {
        n.removeAttribute("style");
        if (k.length) { var sp2 = d.createElement("span"); sp2.className = k.join(" "); while (n.firstChild) sp2.appendChild(n.firstChild); n.appendChild(sp2); }
      }
    });
    return c;
  }

  /* ---------- #391 관리자 온보딩북 움직임(OB-Motion-Admin) — 들어올 때 (.16,1,.3,1) · 나갈 때 (.4,0,1,1) 더 짧게 · transform · opacity · filter만 · 동작 줄이기면 끔 · 글자 입력 · 커서는 움직임 없음 ---------- */
  var EZI = "cubic-bezier(.16,1,.3,1)", EZO = "cubic-bezier(.4,0,1,1)", MVIN = [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }];
  function mvOk() { return !(A && A.H && A.H.reduce) && !(w.matchMedia && w.matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function mv(el, kf, ms, o) { if (!el || !el.animate || !mvOk()) return null; o = o || {}; try { return el.animate(kf, { duration: ms, delay: o.delay || 0, easing: o.ease || EZI, fill: o.fill || "backwards" }); } catch (e) { return null; } }
  function mvEl(el, kf, ms) { return mv(el, kf, ms); }   /* 안에서 mv 이름을 따로 쓰는 끌기 함수용 */
  function mvList(els, ms, step, kf) { Array.prototype.slice.call(els, 0, 40).forEach(function (el, i) { mv(el, kf || MVIN, ms, { delay: i * step }); }); }
  function mvRects(sel0) { var m = {}; Array.prototype.forEach.call(d.querySelectorAll(sel0), function (el) { var k = el.getAttribute("data-di") || el.getAttribute("data-gid"); if (k) m[k] = el.getBoundingClientRect().top; }); return m; }
  function mvFlip(before, sel0, lifted) {   /* 29 위로 · 아래로 — 자리 바꿈 0.3 · 들린 줄 그림자 */
    Array.prototype.forEach.call(d.querySelectorAll(sel0), function (el) {
      var k = el.getAttribute("data-di") || el.getAttribute("data-gid"); if (!k || !(k in before)) return;
      var dy = before[k] - el.getBoundingClientRect().top; if (Math.abs(dy) < 1) return;
      var up = k === lifted;
      mv(el, [{ transform: "translateY(" + dy + "px)" + (up ? " scale(1.02)" : ""), filter: up ? "drop-shadow(0 8px 14px rgba(18,18,26,.22))" : "none" }, { transform: "none", filter: "none" }], 300);
      var no = el.querySelector(".oe-no"); if (no) mv(no, [{ transform: "translateY(" + (dy > 0 ? 60 : -60) + "%)", opacity: 0 }, { transform: "none", opacity: 1 }], 200);   /* #415 ⑥ 번호는 굴러서 0.2초 */
    });
  }

  /* ---------- 화면 ---------- */
  function offTag() { return E.doc && E.doc.off ? '<span class="oe-offt">비공개 · RC에게 안 보여요</span>' : ''; }
  function meta(total) { return { g: A.groupOf(E.doc.gid) || {}, doc: E.doc, team: A.teamOf(E.doc.team) || {}, total: total || E.doc.pages.length, all: A.M.docs }; }
  /* #373 ② 저장 카드 안 '이전 버전' — 지금(파랑) · 바로 전 · 그 전(회색) + 저장한 사람 · 때 · '보기 ›' · 맨 아래 처음 등록 */
  var WD = ["일", "월", "화", "수", "목", "금", "토"];
  function vday(iso, yy) { var t = new Date(iso); if (!iso || isNaN(t)) return "—"; var p = function (n) { return ("0" + n).slice(-2); }; return (yy ? p(t.getFullYear() % 100) + "/" : "") + p(t.getMonth() + 1) + "/" + p(t.getDate()) + "(" + WD[t.getDay()] + ")" + (yy ? "" : " " + p(t.getHours()) + ":" + p(t.getMinutes())); }
  /* #376 이름 대신 v 번호(세부 업무마다 1부터) */
  function verList(o) { if (!o) return []; var nv = o.ver || 1; return [{ v: o, n: nv, lb: "v" + nv }].concat((o.vers || []).slice(0, 2).map(function (v, k) { var n = v.ver || Math.max(1, nv - k - 1); return { v: v, n: n, lb: "v" + n }; })); }
  /* #373 · #382 ⑤ 저장한 사람 = 담당자 목록 직급으로 '○○○ 파트장' · '○○○ 대표' · '○○○ 단장', 나머지 · 목록에 없으면 '프로' */
  function pro(n, rk) { if (!n) return "—"; var r = A.rankOf ? A.rankOf(n, rk) : ""; return n + " " + (/^(파트장|대표|단장)$/.test(r) ? r : "프로"); }
  function vname(v) { return v.eds && v.eds.length > 1 ? v.eds.join(" · ") : pro(v.editedBy || v.by, v.editedRk || v.rk); }
  function vtip(v) { var sb = v.savedBy || v.sb; return sb ? ' title="업로드: ' + esc(pro(sb)) + '"' : ''; }   /* #390 ④ 누른 사람은 마우스를 올리면 */   /* #388 ⑦ 고친 사람이 여럿이면 모두 */
  function ro(n) { return /[360]$/.test(String(n)) ? "으로" : "로"; }
  function whoHtml() {
    var x = E.doc, o = A.remoteDoc ? A.remoteDoc(x.id) : null;
    /* #540 접었다 펴기 — 편집 화면에 들어올 때마다 접힘, 안에서 업무를 바꾸는 동안은 그대로 */
    var hd = '<button type="button" class="oe-vh" data-oe="vfold" aria-expanded="' + !!E.vOpen + '" aria-controls="oeVb"><b>이전 버전</b><span class="nt">최근 2개의 버전까지만 남아요</span>' + svg('<path d="M6 9l6 6 6-6"/>', 16, 2.4) + '</button><div class="oe-vb' + (E.vOpen ? ' on' : '') + '" id="oeVb"' + (E.vOpen ? '' : ' inert') + '><div class="vin">', ft = '</div></div>';
    if (!o) return hd + '<p class="oe-vnone">아직 업로드한 적이 없어요.</p>' + ft;
    return hd + '<div class="oe-vl">' + verList(o).map(function (r, i) {
      return '<button type="button" class="oe-vr" data-oe="ver" data-vi="' + i + '" title="' + (i ? '눌러서 이 버전 보기' : '눌러서 버전 비교') + '"><span class="oe-vc' + (i ? '' : ' now') + '">' + r.lb + '</span><span class="oe-vw"><b' + vtip(r.v) + '>' + esc(vname(r.v)) + '</b><span>' + vday(r.v.edited || r.v.updated || r.v.at) + '</span></span>' +
        (r.v.revFrom ? '<span class="oe-vrv">v' + r.v.revFrom + ' 내용</span>' : '') + (i ? '<span class="oe-vgo">보기 ›</span>' : '<span class="oe-vgo now">지금</span>') + '</button>';
    }).join("") + '</div><p class="oe-vf">처음 등록 · ' + esc(o.createdBy || "—") + ' ' + vday(o.created, true) + '</p>' + ft;
  }
  /* #373 ③ '이전 버전 보기' 창(1120×880) — 왼쪽 버전 카드 3개 · 오른쪽 그 버전 쪽(지금과 달라진 글 = 노랑 #FFE58A) · [이 버전으로 되돌리기] */
  function vkey(b) { return JSON.stringify(b); }
  function ownKey(z) { return JSON.stringify((z.owners && z.owners.length ? z.owners : (z.owner ? [{ name: z.owner }] : [])).map(function (q) { return q.name; })); }
  function cpKey(m) { return JSON.stringify([m.id, m.name || "", m.link || "", m.crop || 0, m.fit || 0]); }   /* 표지 사진 — 사진 파일 자리(src · f)는 빼고 비교 */
  function vdiff(v, now) {
    var nb = {}, vOnly = 0, nOnly = 0;
    (now.pages || []).forEach(function (pg) { (pg.blocks || []).forEach(function (b) { var k = vkey(b); nb[k] = (nb[k] || 0) + 1; }); });
    var vb = {}; (v.pages || []).forEach(function (pg) { (pg.blocks || []).forEach(function (b) { var k = vkey(b); vb[k] = (vb[k] || 0) + 1; }); });
    Object.keys(vb).forEach(function (k) { vOnly += Math.max(0, vb[k] - (nb[k] || 0)); }); Object.keys(nb).forEach(function (k) { nOnly += Math.max(0, nb[k] - (vb[k] || 0)); });
    var meta = ((v.title || "") !== (now.title || "") ? 1 : 0) + ((v.desc || "") !== (now.desc || "") ? 1 : 0) + (ownKey(v) !== ownKey(now) ? 1 : 0);
    var imgs = JSON.stringify((v.pages || []).map(function (p) { return (p.imgs || []).map(function (m) { return [m.id, m.x, m.y, m.w, m.h]; }); })) !== JSON.stringify((now.pages || []).map(function (p) { return (p.imgs || []).map(function (m) { return [m.id, m.x, m.y, m.w, m.h]; }); })) ? 1 : 0;
    var c1 = v.cover || {}, c2 = now.cover || {}, cvd = now.cv ? ((c1.desc || "") !== (c2.desc || "") ? 1 : 0) + ((c1.size || "auto") !== (c2.size || "auto") ? 1 : 0) + (JSON.stringify((c1.pics || []).map(cpKey)) !== JSON.stringify((c2.pics || []).map(cpKey)) ? 1 : 0) : 0;   /* #557 표지: 소개 글 · 크기 · 사진 */
    return meta + Math.max(vOnly, nOnly) + imgs + cvd;
  }
  function verView(sel) {
    var x = E.doc, o = A.remoteDoc && A.remoteDoc(x.id); if (!o) return;
    var L = verList(o); sel = Math.max(0, Math.min(L.length - 1, sel || 0));
    var ov = d.createElement("div"); ov.className = "oe-vwo ob" + (A.H.reduce ? " rm" : "");   /* .ob = 색 변수 */ ov.id = "oeVw";
    ov.innerHTML = '<div class="oe-vw2" role="dialog" aria-modal="true" aria-labelledby="oeVwT"><div class="oe-vwh"><span class="ic">' + svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', 19, 2.3) + '</span><b id="oeVwT">이전 버전 보기</b><span class="t">' + esc(nmX(x)) + '</span><button type="button" class="oe-vwx" data-vw="x" aria-label="닫기">' + svg(IC.x, 20, 2.4) + '</button></div>' +
      '<div class="oe-vwb"><aside class="oe-vwl"><p class="cap">어느 버전을 볼까요?</p><div id="oeVwL"></div><p class="tip"><mark>노란색</mark>은 지금 내용과 달라진 부분이에요.</p></aside><div class="oe-vwp" id="oeVwP"></div></div>' +
      '<div class="oe-vwf"><p>' + svg(IC.info, 16, 2.3) + '<span id="oeVwN">되돌려도 지금 내용(' + L[0].lb + ')은 그대로 남아요.</span></p><button type="button" class="ob-btn ob-b2" data-vw="x">닫기</button><button type="button" class="ob-btn ob-b1" data-vw="rev">' + svg('<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.3h4.3"/>', 17, 2.4) + '<span id="oeVwRb">되돌리기</span></button></div></div>';
    d.body.appendChild(ov); var was = d.activeElement;
    function draw() {
      ov.querySelector("#oeVwL").innerHTML = L.map(function (r, i) {
        var n = i ? vdiff(r.v, o) : 0;
        return '<button type="button" class="oe-vcard' + (i === sel ? ' on' : '') + (i ? '' : ' now') + '" data-vi="' + i + '" aria-pressed="' + (i === sel) + '"><span class="tg">' + r.lb + '</span><span class="tx">' +   /* 보드 OB-Version: 왼쪽 버전 칩 · 오른쪽 이름 · 날짜 · 다른 곳 */
          '<b' + vtip(r.v) + '>' + esc(vname(r.v)) + (r.v.revFrom ? '<span class="oe-vrv">v' + r.v.revFrom + ' 내용</span>' : '') + '</b><span class="d">' + vday(r.v.edited || r.v.updated || r.v.at) + ' 업로드</span><em>' + (i ? (n ? '지금(' + L[0].lb + ')과 다른 곳 ' + n + '군데' : '지금(' + L[0].lb + ')과 같아요') : '지금 교육 자료실에 있는 버전') + '</em></span></button>';
      }).join("");
      var v = L[sel].v, doc = Object.assign({}, o, { title: v.title, desc: v.desc, owner: v.owner, rank: v.rank, tel: v.tel, owners: v.owners, pages: v.pages || [], updated: v.updated || v.at }); if (isC(x)) { doc.cv = 1; doc.cover = v.cover || {}; doc._rows = covRows(x); }
      var m = { g: A.groupOf(o.gid) || {}, doc: doc, team: A.teamOf(o.team) || {}, total: (doc.pages || []).length, all: A.M.docs }, pv = ov.querySelector("#oeVwP");
      var nb = {}; (o.pages || []).forEach(function (pg) { (pg.blocks || []).forEach(function (b) { var k = vkey(b); nb[k] = (nb[k] || 0) + 1; }); });
      var k = Math.min(0.66, (pv.clientWidth - 48) / PW);   /* 보드 OB-Version: 쪽 0.66배(1120 창에서 524px) */
      pv.innerHTML = (doc.pages.length ? doc.pages : [{ blocks: [] }]).map(function (pg, i) { return '<div class="oe-vpg" style="width:' + PW * k + 'px;height:' + 1123 * k + 'px"><div style="transform:scale(' + k + ');transform-origin:0 0;width:' + PW + 'px">' + w.OBP.pageHtml(m, i, { root: "" }) + '</div></div>'; }).join("");
      Array.prototype.forEach.call(pv.querySelectorAll(".ob-page"), function (pgEl, i) { try { w.OBP.wrap(pgEl, doc.pages[i] || {}); } catch (e) {} });   /* 사진 옆 글 흐름 */
      if (sel) {
        Array.prototype.forEach.call(pv.querySelectorAll(".ob-page"), function (pgEl, i) {
          var fl = pgEl.querySelector(".ob-flow"), bl = ((doc.pages[i] || {}).blocks) || [], kids = fl ? Array.prototype.filter.call(fl.children, function (c) { return !c.classList.contains("ob-shim"); }) : [];
          kids.forEach(function (c, j) { var b = bl[j]; if (!b) return; var kk = vkey(b); if (nb[kk]) nb[kk]--; else c.classList.add("ob-vdiff"); });
        });
        var p0 = pv.querySelector(".ob-page");
        if (p0 && isC(x)) { var c1 = v.cover || {}, c2 = o.cover || {}, was2 = (c2.pics || []).map(cpKey); if ((c1.desc || "") !== (c2.desc || "")) p0.querySelectorAll(".cvf .ds").forEach(function (z) { z.classList.add("ob-vdiff"); });
          (c1.pics || []).forEach(function (m) { if (was2.indexOf(cpKey(m)) < 0) { var ip = p0.querySelector('.cvp[data-img="' + m.id + '"]'); if (ip) ip.classList.add("ob-vdiff"); } }); }
        else if (p0) { if ((v.title || "") !== (o.title || "")) { var t = p0.querySelector(".ob-dt"); if (t) t.classList.add("ob-vdiff"); } if ((v.desc || "") !== (o.desc || "")) { var dd = p0.querySelector(".ob-dd"); if (dd) dd.classList.add("ob-vdiff"); } if (ownKey(v) !== ownKey(o)) { var ow = p0.querySelectorAll(".ob-dinfo .v")[1]; if (ow) ow.classList.add("ob-vdiff"); } }
      }
      w.OBP.fillImgs(pv, [A.H.key(), A.H.oldKey ? A.H.oldKey() : ""], "", A.imgFetch); pv.scrollTop = 0;
      var rb = ov.querySelector('[data-vw="rev"]'); rb.disabled = !sel; rb.title = sel ? "" : "지금 버전이에요"; ov.querySelector("#oeVwRb").textContent = sel ? L[sel].lb + ro(L[sel].n) + " 되돌리기" : "되돌리기";
      ov.querySelector("#oeVwN").textContent = sel ? "되돌리면 " + L[sel].lb + " 내용이 v" + ((o.ver || 1) + 1) + "로 새로 업로드돼요. " + L[0].lb + "은 그대로 남아요." : "되돌려도 지금 내용(" + L[0].lb + ")은 그대로 남아요.";   /* #403 ③ */
    }
    function shut() { d.removeEventListener("keydown", key, true); if (A.H.reduce) ov.remove(); else { ov.classList.add("out"); setTimeout(function () { ov.remove(); }, 200); } if (was && was.focus) try { was.focus({ preventScroll: true }); } catch (e) {} }
    function key(e) { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); shut(); } }
    d.addEventListener("keydown", key, true);
    ov.addEventListener("click", function (e) {
      if (e.target === ov) return shut();
      var c = e.target.closest("[data-vi]"); if (c) { sel = +c.dataset.vi; draw(); return; }
      var b = e.target.closest("[data-vw]"); if (!b) return;
      if (b.dataset.vw === "x") return shut();
      if (b.dataset.vw === "rev" && sel) { var r = L[sel]; r.cur = L[0].lb; revConfirm(r, function () { shut(); verRevert(r); }); }
    });
    draw(); setTimeout(function () { var f = ov.querySelector(".oe-vcard.on"); if (f) f.focus({ preventScroll: true }); }, 30);
  }
  /* #373 ④ 되돌리기 확인(파랑 — 지우는 게 아니라서) · ⑥ 저장 안 한 내용이 있으면 한 줄 더 */
  function revConfirm(r, ok) {   /* #403 ③ v6으로 되돌리기 = v6 내용을 v8로 새로 업로드(v7은 그대로) */
    var o = A.remoteDoc ? A.remoteDoc(E.doc.id) : null, nv = "v" + (((o && o.ver) || 1) + 1);
    qDlg({ cls: "oe-rvq", icon: '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.3h4.3"/>', title: r.lb + ro(r.n) + " 되돌릴까요?", desc: esc(r.lb + " 내용이 " + nv + ro(nv.slice(1)) + " 새로 업로드돼요.") + "<br>" + esc(r.cur + "은 지우지 않고 그대로 남아요."), no: "취소", ok: "되돌리기", okIc: '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.3h4.3"/>', onOk: ok });
  }
  /* #373 ⑤ 되돌린 것도 새 버전으로 저장(지금 = 되돌린 내용 + '되돌림' · 바로 전 = 되돌리기 직전) */
  function verRevert(r) {
    var x = E.doc, v = r.v; if (!x) return;
    ["title", "desc", "owner", "rank", "tel", "owners", "pages", "cover"].forEach(function (k) { if (v[k] === undefined) delete x[k]; else x[k] = JSON.parse(JSON.stringify(v[k])); });
    A.touch([x]); saveBtn("saving");
    A.publishDocs([x], { force: true, revert: r.n }).then(function () {
      if (!E) return; E.fresh = null; mount(x, "swap"); saveBtn("saved"); dotsSync(); A.H.toast(r.lb + " 내용으로 v" + (x.ver || "") + josa("v" + (x.ver || "")) + " 업로드했어요");
    }, function (er) {
      try { console.error("되돌리기 실패", er); } catch (e) {} if (E) { mount(x, "swap"); saveBtn("fail"); } A.H.toast(er && er.busy ? "다른 업로드와 겹침 · 잠시 뒤 다시 시도" : "되돌리지 못했어요. 인터넷 연결을 확인하고 다시 해 주세요");
    });
  }
  function sb(cmd, label, ic, extra) { return '<button type="button" class="oe-sb" data-cmd="' + cmd + '" aria-pressed="false"' + (extra || "") + '>' + (ic ? svg(ic, 16, 2.2) : '') + '<span>' + label + '</span></button>'; }
  var MAC = /Mac|iPhone|iPad/.test(navigator.platform);
  /* #343 오른쪽 '쓰기 도구' 카드(위 도구 줄 대신) — 좁은 화면에서는 쪽 오른쪽 위 ✎ 버튼으로 떠 있는 창 */
  /* #366 ① 쓰기 도구 — 글자([제목|본문] + 굵게 · 밑줄 · 글자 색 · 형광펜) / 문단 / 넣기 — 타일(아이콘 위 · 이름 아래) · 툴팁에 단축키 */
  var KM = MAC ? "⌘" : "Ctrl+", IND = '<path d="M4 6h16M10 12h10M10 18h10M4 10l3 2-3 2"/>';
  function tile(cmd, label, ic, tip) { return '<button type="button" class="oe-sb oe-tile" data-cmd="' + cmd + '" aria-pressed="false" title="' + tip + '"><span class="ti">' + ic + '</span><span class="tl">' + label + '</span></button>'; }
  function toolsCard() {
    var fcBar = (E && E.fc) || "k";
    return '<div class="oe-card oe-tools" id="oeTb" role="toolbar" aria-label="쓰기 도구"><div class="oe-cardh">' + svg('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>', 17, 2.3) + '쓰기 도구<button type="button" class="oe-twx" data-oe="toolsx" aria-label="쓰기 도구 닫기">' + svg(IC.x, 16, 2.4) + '</button></div>' +
      '<div class="oe-sg"><span class="lb">글자</span><div class="oe-tseg" role="group" aria-label="글 모양"><button type="button" class="oe-sb" data-cmd="h" aria-pressed="false" title="제목">제목</button><button type="button" class="oe-sb" data-cmd="p" aria-pressed="false" title="본문">본문</button></div>' +
      '<div class="g5">' + tile("b", "굵게", '<b class="gl">가</b>', "굵게 (" + KM + "B)") + tile("u", "밑줄", '<u class="gl">가</u>', "밑줄 (" + KM + "U)") +
      tile("fc", "글자 색", '<span class="gl fcg">가<i class="fcb c-' + fcBar + '" id="oeFcBar"></i></span>', "글자 색") + tile("hl", "형광펜", '<span class="gl hlg">가</span>', "형광펜") + tile("kc", "상자", '<span class="gl kcg">가</span>', "글자 상자 (" + KM + (MAC ? "⇧K" : "Shift+K") + ")") + '</div>' +
      '<div class="oe-kcg" id="oeKcg" role="group" aria-label="글자 상자 색" hidden>' + BC.map(function (x) { return '<button type="button" class="oe-kcb" data-kc="' + x[0] + '" aria-pressed="false" title="' + x[1] + '" aria-label="' + x[1] + '"><i class="bcd bc-' + x[0] + '" aria-hidden="true"></i></button>'; }).join("") + '</div></div>' +
      '<div class="oe-sg"><span class="lb">문단</span><div class="g3">' + tile("al", "왼쪽", svg(IC.al, 20, 2.2), "왼쪽 맞춤") + tile("ac", "가운데", svg(IC.ac, 20, 2.2), "가운데 맞춤") + tile("ar", "오른쪽", svg(IC.ar, 20, 2.2), "오른쪽 맞춤") +
      tile("ul", "• 목록", svg(IC.ul, 20, 2.2), "• 목록 (- 다음 한 칸)") + tile("ol", "1. 목록", svg(IC.ol, 20, 2.2), "1. 목록 (1. 다음 한 칸)") + tile("ind", "들여쓰기", svg(IND, 20, 2.2), "들여쓰기 (Tab · 목록 안에서)") + '</div>' +
        '<div class="oe-bcg" id="oeBcg" hidden><span class="oe-bclb">상자 색</span><div class="oe-bcs" role="group" aria-label="상자 색">' + BC.map(function (x) { return '<button type="button" class="oe-bcb" data-bc="' + x[0] + '" aria-pressed="false" title="' + x[1] + '"><i class="bcd bc-' + x[0] + '" aria-hidden="true"></i><span>' + x[1] + '</span></button>'; }).join("") + '</div></div></div>' +   /* #465 (나) 커서가 상자 안에 있을 때만 */
      '<div class="oe-sg"><span class="lb">넣기</span><div class="g3">' + tile("img", "사진", svg(IC.img, 20, 2.2), "사진 (끌어다 놓아도 돼요)") + tile("tbl", "표", svg(IC.tbl, 20, 2.2), "표") + tile("call", "안내 상자", svg(IC.call, 20, 2.2), "안내 상자") +
      tile("path", "경로 상자", svg(IC.path, 20, 2.2), "경로 상자") + tile("hr", "구분선", svg(IC.hr, 20, 2.2), "구분선") + tile("link", "링크", svg(IC.link, 20, 2.2), "링크 (" + KM + "K)") + '</div>' +
      '<button type="button" class="oe-sb full" data-cmd="page" title="쪽 추가">' + svg(IC.plus, 16, 2.6) + '<span>쪽 추가</span></button></div>' +
      '<div class="oe-sft">' + sb("undo", "되돌리기", IC.undo, ' disabled title="되돌리기 (' + KM + 'Z)"') + sb("redo", "다시 실행", IC.redo, ' disabled title="다시 실행 (' + KM + 'Y)"') +
      '<span class="sl"><kbd>/</kbd> 빠른 추가<i class="sp">|</i><button type="button" class="oe-kl" data-oe="keys">단축키 보기</button></span></div></div>';
  }
  function newCard() {
    return '<div class="oe-card oe-newc"><div class="oe-cardh">' + svg(IC.plus, 18, 2.4) + '새 세부 업무</div>' +
      '<p><b>이름 · 순서</b> — 왼쪽 목록에서. 끌어서 순서 바꾸기</p><p><b>담당자 · 한 줄 설명</b> — 1쪽 표에서 바로</p><p><b>담당 파트</b> — 내 파트로 고정</p></div>';
  }
  /* #350 ④ 오른쪽 맨 위 저장 카드: [✓ 저장] · [👁 미리 보기] · 비공개 칩 · 등록/수정 기록 */
  function saveCard(empty) {
    return '<div class="oe-card oe-svc" id="oeSvc"><button type="button" class="oe-save" id="oeSave" data-oe="save" title="노란 점(업로드 전)이 있는 세부 업무를 모두 교육 자료실에 올려요 · RC가 봐요" disabled>' + svg(IC.ok, 17, 2.6) + '<span class="l">업로드됨</span><kbd>' + (MAC ? '⌘S' : 'Ctrl+S') + '</kbd><i class="dot"></i></button>' +
      '<div id="oeDbx" class="oe-dbxw"></div>' +   /* #390 ③ 상자는 저장 버튼 바로 아래 */
      '<button type="button" class="ob-btn ob-b2 oe-hb" data-oe="pv"' + (empty ? ' disabled' : '') + '>' + svg(IC.eye, 18, 2.2) + '<span>미리 보기</span></button>' +
      '<span id="oeChip">' + (empty ? '' : offTag()) + '</span><div class="oe-who oe-vers" id="oeWho">' + (empty ? '' : whoHtml()) + '</div></div>';
  }
  /* #350 ③ 고른 세부 업무 작은 카드(업무 목록과 쪽 목록 사이 52px): 공개 · 위로 · 아래로 — 선 — 지우기 */
  function miniHtml() {
    var gsel = selGrp();
    if (gsel) {   /* #356 업무를 골랐을 때: [↑ 위로] [↓ 아래로] — 선 — [🗑 지우기](공개 없음) */
      var gs = A.sorted(myGroups()), gi = gs.indexOf(gsel), gb = function (oe, ic, lb, on, cls, t) { return '<button type="button" class="oe-mb' + (cls || '') + '" data-oe="' + oe + '"' + (on ? '' : ' disabled') + ' title="' + t + '">' + svg(ic, 19, 2.3) + '<span>' + lb + '</span>' + '' + '</button>'; };
      return gb("gup", IC.au, "위로", gi > 0, "", "업무를 위로") + gb("gdn", IC.ad, "아래로", gi < gs.length - 1, "", "업무를 아래로") + '<i class="oe-msep"></i>' + gb("gdel", IC.bin, "지우기", !gOther(gsel), " dg", gOther(gsel) ? "다른 파트 세부 업무가 있어 지울 수 없어요" : "업무 지우기");
    }
    var x = E.doc, list = x ? sibOf(x) : [], i = x ? list.indexOf(x) : -1;
    var mb = function (oe, ic, lb, on, cls, extra) { return '<button type="button" class="oe-mb' + (cls || '') + '" data-oe="' + oe + '"' + (on ? '' : ' disabled') + (extra || '') + '>' + svg(ic, 19, 2.3) + '<span>' + lb + '</span>' + '' + '</button>'; };
    return mb("dvis", x && x.off ? IC.eyex : IC.eye, x && x.off ? "비공개" : "공개", !!x, (x && x.off ? " off" : " on") + (inhOff(x) ? " inh" : ""), x ? ' aria-pressed="' + !x.off + '"' + (inhOff(x) ? ' data-tip5="위 업무가 비공개라 안 보여요"' : '') + ' title="' + (inhOff(x) ? '' : x.off ? '눌러서 공개 — RC에게 보여요' : '눌러서 비공개 — RC에게 안 보여요') + '"' : '') +
      mb("dup", IC.au, "위로", i > 0 || i === 0 && !!A.upOf(x), "", ' title="위로"') + mb("ddn", IC.ad, "아래로", i > -1 && (i < list.length - 1 || !!A.upOf(x)), "", ' title="아래로"') + '<i class="oe-msep"></i>' +
      mb("ddel", IC.bin, "지우기", !!x, " dg", ' title="세부 업무 지우기"');
  }
  function mini() { var m = d.getElementById("oeMini"); if (m && E) m.innerHTML = miniHtml(); }
  function shell() {
    var x = E.doc, empty = !x, g = x ? A.groupOf(x.gid) || {} : {}, t = A.teamOf(E.team) || {};
    return '<div class="oe' + (empty ? ' oe-empty' : '') + '" id="obEd"><div class="oe-body">' +
      '<div class="oe-top"><button type="button" class="oe-back" data-oe="back">' + svg(IC.back, 18, 2.5) + '온보딩북 목록</button>' +
      '<span class="pa" id="oeCrumb">' + esc(t.name || "") + (empty ? '' : isC(x) ? ' ›' : ' · ' + esc(g.name || "") + ' ›') + '</span><h1 class="oe-tt" id="oeTt">' + esc(isC(x) ? g.name || "" : x ? x.title || "" : "") + '</h1></div>' +
      '<aside class="oe-dl" id="oeDl"></aside><aside class="oe-mini" id="oeMini" aria-label="고른 세부 업무">' + miniHtml() + '</aside>' +
      '<aside class="oe-pl"><div class="oe-plh"><b>쪽</b><span id="oePc"></span></div><div class="oe-th" id="oeTh"></div>' +
      '<button type="button" class="oe-padd" data-oe="padd"' + (empty ? ' disabled' : '') + '>' + svg(IC.plus, 17, 2.6) + '쪽 추가</button></aside>' +
      '<div class="oe-cv" id="oeCv"><div class="oe-twbw"><button type="button" class="oe-twb" data-oe="tools" aria-label="쓰기 도구" aria-expanded="false" title="쓰기 도구">' + svg('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>', 19, 2.3) + '</button></div>' +
      (empty ? '<div class="oe-nodoc"><span class="pp" aria-hidden="true"><i></i><i></i><i></i></span><b>아직 작성할 세부 업무가 없어요</b><span>' + (myGroups().length ? '왼쪽 업무 아래 + 세부 업무 추가를 눌러 시작하세요.' : '왼쪽에서 + 새 업무를 눌러 시작하세요.') + '</span></div>' : '') + '<div class="oe-pgs" id="oePgs"></div></div>' +
      '<aside class="oe-rp" id="oeRp">' + saveCard(empty) + zmCard() + '<div class="oe-rps">' + toolsCard() + covCard() + '</div></aside></div>' +   /* #363 ① 새 세부 업무 설명 카드 없앰 → 가이드 */
      '<div class="oe-pop" id="oePop" hidden></div><div class="oe-ttools" id="oeTT" hidden></div><div class="oe-ttools oe-imt" id="oeIT" hidden></div>' +
      '<div class="oe-mt" id="oeMt" role="toolbar" aria-label="고른 글 도구" hidden></div>' +
      '<button type="button" class="oe-bcp" id="oeBcp" aria-haspopup="menu" aria-expanded="false" aria-label="상자 색 고르기" hidden><i class="bcd" aria-hidden="true"></i>색</button>' +
      '<div class="oe-bcm" id="oeBcm" role="menu" aria-label="상자 색" hidden>' + BC.map(function (x) { return '<button type="button" role="menuitemradio" aria-checked="false" data-bc="' + x[0] + '"><i class="bcd bc-' + x[0] + '" aria-hidden="true"></i><span class="t">' + x[1] + '</span><span class="ck" aria-hidden="true">' + svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 16, 2.8) + '</span></button>'; }).join("") + '</div>' +   /* #465 (가) */
      '<div class="oe-bs" id="oeBs" hidden><button type="button" class="oe-bh" data-oe="bsdrag" aria-label="끌어서 옮기기" title="끌어서 옮기기">' + svg('<circle cx="9" cy="6" r="1.4"/><circle cx="15" cy="6" r="1.4"/><circle cx="9" cy="12" r="1.4"/><circle cx="15" cy="12" r="1.4"/><circle cx="9" cy="18" r="1.4"/><circle cx="15" cy="18" r="1.4"/>', 16, 2.4) + '</button><button type="button" class="oe-bx2" data-oe="bsdel" aria-label="지우기 (Del)" title="지우기 (Del)">' + svg(IC.x, 13, 2.8) + '</button></div><div class="oe-bl" id="oeBl" hidden></div>' +
      '<button type="button" class="oe-bh oe-hh" id="oeHh" tabindex="-1" aria-label="끌어서 옮기기" title="끌어서 옮기기">' + svg('<circle cx="9" cy="6" r="1.4"/><circle cx="15" cy="6" r="1.4"/><circle cx="9" cy="12" r="1.4"/><circle cx="15" cy="12" r="1.4"/><circle cx="9" cy="18" r="1.4"/><circle cx="15" cy="18" r="1.4"/>', 16, 2.4) + '</button></div>';
  }
  function keysDlg() {
    var k = function (keys, t) { return '<div class="oe-kr"><span>' + keys.map(function (z) { return '<kbd>' + z + '</kbd>'; }).join("") + '</span><em>' + t + '</em></div>'; };
    A.H.modal.show('<div class="oa-mw oe-keys"><h3 id="modalT">단축키</h3>' + k(["1", ".", "스페이스"], "번호 목록") + k(["-", "스페이스"], "점 목록") + k(["Tab"], "목록 들여쓰기 · 줄 끝이면 아래에 하위 줄") + k(["Shift", "Tab"], "내어쓰기") + k(["/"], "넣을 것 고르기") +
      k([MAC ? "⌘" : "Ctrl", "B"], "굵게") + k([MAC ? "⌘" : "Ctrl", "Shift", "K"], "글자 상자 넣기 · 빼기") + k([MAC ? "⌘" : "Ctrl", "Z"], "되돌리기") + k([MAC ? "⌘" : "Ctrl", "S"], "업로드") + k(["Delete"], "고른 사진 지우기") + '<p class="oe-kn">사진을 옮기면 맞춤선에 붙어요. <b>Alt</b>를 누르고 옮기면 자유롭게.</p><div class="bt"><button type="button" class="bb p rp" data-close data-ok>닫기</button></div></div>', "");
  }

  /* ---------- 쪽 그리기 ---------- */
  /* #560 편집창 확대 — k = 고른 % / 100(A4 794 = 100%). 가운데 칸보다 크면 왼쪽 두 목록을 [296,196] → [248,148] → [216,120]으로 좁힘. 값은 편집 화면을 나갈 때까지만 기억(문서에 저장 안 함) */
  var ZM = { v: 110, first: true, lv: 0, run: false, s: 1, tx: 0, ty: 0, t: 0, side: [] };
  function zmOn() { return innerWidth > 900 && !!d.getElementById("oeZc"); }
  function zmCols() { return innerWidth > 1500 ? [[296, 196], [248, 148], [216, 120]] : innerWidth > 1180 ? [[268, 176], [248, 148], [216, 120]] : [[248, 0], [232, 0], [216, 0]]; }
  function zmFill(l) {   /* 목록을 l단계로 좁혔을 때 가운데 칸을 꽉 채우는 % */
    var bd = d.querySelector("#obEd .oe-body"), rp = d.getElementById("oeRp"); if (!bd || !rp) return 100;
    var c = zmCols()[l], mini = d.getElementById("oeMini"), gap = parseFloat(getComputedStyle(bd).columnGap) || 16;
    return Math.min(200, Math.floor((bd.clientWidth - rp.offsetWidth - (mini ? 52 : 0) - c[0] - c[1] - gap * (c[1] ? 4 : 3) - 8) / PW * 100));
  }
  function zmFit() { var ed = d.getElementById("obEd"), top = ed && parseFloat(ed.style.getPropertyValue("--oeTop")) || 0; return Math.max(30, Math.floor((innerHeight - top - 16 - 30 - 14) / PH * 100)); }   /* 한 쪽이 화면 높이에 다 */
  function zmMin() { return Math.min(50, zmFit()); }
  function zmNow() {
    if (ZM.first) { ZM.first = false; ZM.v = Math.min(110, Math.max(zmMin(), zmFill(2))); }   /* #569 ⑤ 처음 = min(110, 가장 좁혔을 때의 최대) — 필요한 만큼만 목록을 좁힘 */
    var p = ZM.v === "w" ? zmFill(0) : ZM.v === "p" ? Math.min(zmFit(), zmFill(2)) : ZM.v; return Math.max(zmMin(), Math.min(zmFill(2), p));
  }
  function scale() {
    var cv = d.getElementById("oeCv"); if (!cv) return 1;
    if (!zmOn()) { zmLv(0); return Math.min(1, Math.max(0.3, (cv.clientWidth - 8) / PW)); }
    var p = zmNow(), l = p <= zmFill(0) ? 0 : p <= zmFill(1) ? 1 : 2; zmLv(l); zmSync(p); return p / 100;
  }
  function zmLv(l) { ZM.lv = l; var ed = d.getElementById("obEd"); if (ed) { ed.classList.toggle("oe-z1", l === 1); ed.classList.toggle("oe-z2", l === 2); } }
  function zmCard() {
    var b = function (c, t, a, ic, em) { return '<button type="button" class="zb3 ' + c + '" data-ez="' + c + '" title="' + t + '" aria-label="' + a + '">' + ic + (em ? '<em>' + em + '</em>' : '') + '</button>'; };
    return '<div class="ob-zc oe-zc" id="oeZc" role="toolbar" aria-label="확대">' + b("zdn", "작게 (Ctrl + -)", "작게", svg('<path d="M5 12h14"/>', 16, 2.8)) +
      '<label class="zn" title="숫자를 치고 Enter"><input type="number" id="oeZn" step="10" value="110" aria-label="확대 %"><span>%</span></label>' + b("zup", "크게 (Ctrl + +)", "크게", svg('<path d="M5 12h14M12 5v14"/>', 16, 2.8)) +
      b("zw", "확대 — 가운데를 꽉 채워 보기", "확대", svg('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5M11 8v6M8 11h6"/>', 17, 2.3), "확대") + b("zp", "쪽맞춤 — 한 쪽이 화면에 다 들어오게", "쪽맞춤", svg('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', 17, 2.3), "쪽맞춤") + '</div>';
  }
  function zmSync(p) {
    var z = d.getElementById("oeZc"), i = d.getElementById("oeZn"); if (!z || !i) return; p = Math.round(p); var mx = zmFill(2), mn = zmMin();
    if (d.activeElement !== i) i.value = p; i.min = mn; i.max = mx;
    z.querySelector(".zp").classList.toggle("on", p === Math.min(mx, zmFit())); z.querySelector(".zw").classList.toggle("on", p === Math.min(mx, zmFill(0)));
    z.querySelector(".zdn").disabled = p <= mn; z.querySelector(".zup").disabled = p >= mx;
  }
  /* #574 바꾸기: 자리는 한 번에 놓고(쪽 나누기는 그대로), 눈에 보이는 것은 '지금 보이는 자리 → 새 자리'를 transform으로 따라감.
     기준 쪽(화면 가운데 줄에 걸친 쪽)의 네 변이 곧게 감 — 맨 위에서는 위 끝이 안 움직임. 움직이는 중에 또 누르면 멈추지 않고 그 자리에서 이어감(프레임마다 남은 차이의 일정 비율) */
  function zmSet(v) {
    if (!E || !zmOn() || CR) return; var box = d.getElementById("oePgs"); if (!box) return;
    var k0 = E.k || 1, p0 = Math.round(k0 * 100); if (v !== "w" && v !== "p") { v = Math.round(+v); if (!v) return zmSync(p0); v = Math.max(zmMin(), Math.min(zmFill(2), v)); }
    /* ① 지우기 전에 지금 보이는 자리(움직이는 중이면 그 중간 모습) */
    var mid = ctMid(), pw = null, R0 = null; Array.prototype.some.call(box.children, function (x) { var s0 = x.querySelector(".oe-ps"); if (!s0) return false; var r = s0.getBoundingClientRect(); if (!pw || r.top <= mid) { pw = s0; R0 = r; } return r.bottom > mid; });
    var side = Array.prototype.filter.call(d.querySelectorAll("#obEd .oe-mini, #obEd .oe-pl"), function (el) { return el.offsetWidth; }).map(function (el) { return { el: el, l: el.getBoundingClientRect().left }; });
    var f = R0 ? (mid - R0.top) / Math.max(1, R0.height) : 0, hold = !!R0 && f >= 0 && w.scrollY > 0;
    box.style.transform = ""; side.forEach(function (o) { o.el.style.transform = ""; });
    ZM.v = v; mtHide(); CT.lock = Date.now() + 400; sizePages();
    if (pw && hold) { var r1 = pw.getBoundingClientRect(); w.scrollBy(0, r1.top + f * r1.height - mid); }
    var k1 = E.k || 1; if (isC() && (k0 < .8) !== (k1 < .8)) covLater(false);
    if (!pw || A.H.reduce || !w.requestAnimationFrame) { ZM.run = false; ZM.side = []; box.style.transformOrigin = box.style.willChange = ""; return zmAfter(); }
    /* ② 기준점 0 0 — 기준 쪽이 R0에 그대로 보이게 놓고 시작 */
    var R1 = pw.getBoundingClientRect(), B1 = box.getBoundingClientRect();
    ZM.s = R0.width / Math.max(1, R1.width); ZM.tx = R0.left - B1.left - ZM.s * (R1.left - B1.left); ZM.ty = R0.top - B1.top - ZM.s * (R1.top - B1.top);
    ZM.side = side.map(function (o) { return { el: o.el, x: o.l - o.el.getBoundingClientRect().left }; }).filter(function (o) { return Math.abs(o.x) >= .5; });   /* ④ 왼쪽 끝이 달라진 칸 */
    if (Math.abs(ZM.s - 1) < .001 && Math.abs(ZM.tx) < .5 && Math.abs(ZM.ty) < .5 && !ZM.side.length) { if (ZM.run) return; box.style.transformOrigin = box.style.willChange = ""; return zmAfter(); }
    box.style.transformOrigin = "0 0"; box.style.willChange = "transform"; zmPut(box);
    if (!ZM.run) { ZM.run = true; ZM.t = 0; requestAnimationFrame(zmTick); }
  }
  function zmPut(box) {
    box.style.transform = "translate(" + ZM.tx.toFixed(2) + "px," + ZM.ty.toFixed(2) + "px) scale(" + ZM.s.toFixed(5) + ")";
    ZM.side.forEach(function (o) { o.el.style.transform = "translateX(" + o.x.toFixed(2) + "px)"; });
  }
  /* ③ 프레임마다 남은 차이의 일정 비율씩(시간 80ms 기준) — 새 입력이 와도 이 고리는 그대로 돎 */
  function zmTick(now) {
    var box = E && d.getElementById("oePgs"); if (!box || !ZM.run) { ZM.run = false; return; }
    var dt = ZM.t ? Math.min(64, Math.max(1, now - ZM.t)) : 16; ZM.t = now; var a = 1 - Math.exp(-dt / 80);
    ZM.s += (1 - ZM.s) * a; ZM.tx -= ZM.tx * a; ZM.ty -= ZM.ty * a; ZM.side.forEach(function (o) { o.x -= o.x * a; });
    var left = ZM.side.filter(function (o) { if (Math.abs(o.x) >= .5) return true; o.el.style.transform = ""; return false; });
    if (Math.abs(ZM.s - 1) < .001 && Math.abs(ZM.tx) < .5 && Math.abs(ZM.ty) < .5 && !left.length) { ZM.run = false; ZM.side = []; box.style.transform = box.style.transformOrigin = box.style.willChange = ""; return zmAfter(); }
    ZM.side = left; zmPut(box); requestAnimationFrame(zmTick);
  }
  function zmAfter() { if (!E) return; ttShow(); if (E.selId) imgPaint(); if (E.ms) msPlace(); bsPlace(); ctScroll(); }
  function zmWire(ed) {
    var z = ed.querySelector("#oeZc"), n = ed.querySelector("#oeZn"), rg = null; if (!z) return;
    z.addEventListener("mousedown", function (e) { if (!e.target.closest(".zn")) e.preventDefault(); else { var q = sel(); rg = q && flowOf(q.startContainer) ? q.cloneRange() : null; } });   /* 글 커서 · 고른 사진은 그대로 */
    z.addEventListener("click", function (e) { var b = e.target.closest("[data-ez]"); if (!b || b.disabled) return; var a = b.dataset.ez, p = Math.round((E.k || 1) * 100); zmSet(a === "zup" ? p + 10 : a === "zdn" ? p - 10 : a === "zw" ? "w" : "p"); });
    n.addEventListener("focus", function () { try { n.select(); } catch (e) {} });
    n.addEventListener("change", function () { zmSet(n.value); });
    n.addEventListener("blur", function () { zmSync((E && E.k || 1) * 100); });
    n.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== "Escape") return; e.preventDefault(); e.stopPropagation(); if (e.key === "Enter") zmSet(n.value); else n.value = Math.round((E.k || 1) * 100); n.blur();
      if (rg && d.contains(rg.startContainer)) { var g = w.getSelection(), fl = flowOf(rg.startContainer); if (fl) fl.focus({ preventScroll: true }); g.removeAllRanges(); g.addRange(rg); }
    });
  }
  /* #569 Ctrl(⌘) + 휠 = 10%씩 — 편집 화면이 열려 있는 동안 늘 듣고(open에서 붙이고 teardown에서 뗌), Ctrl이 눌린 휠은 화면 어디에서든 먼저 막음(브라우저 확대로 안 샘).
     Ctrl이 아니면 첫 줄에서 바로 나가므로 보통 스크롤은 그대로. 터치패드 벌리기는 작은 값이 여러 번 오므로 30이 모일 때마다 한 번 */
  var ZMO = { passive: false, capture: true };
  function zmWheel(e) {
    if (!(e.ctrlKey || e.metaKey) || !E || !zmOn()) return;
    e.preventDefault(); if (zmBusy() || !e.deltaY) return;
    var t = Date.now(); if (t < (ZM.wl || 0)) { ZM.acc = 0; return; } if ((ZM.acc || 0) * e.deltaY < 0 || t - (ZM.wt || 0) > 400) ZM.acc = 0; ZM.wt = t; ZM.acc = (ZM.acc || 0) + e.deltaY;
    if (Math.abs(ZM.acc) < 30) return; var up = ZM.acc < 0; ZM.acc = 0; ZM.wl = t + 90; zmSet(Math.round((E.k || 1) * 100) + (up ? 10 : -10));
  }
  function zmBusy() { return !!d.querySelector("#modal:not([hidden]), .oe-pv") || !!CR; }
  function zmKey(e) {   /* Ctrl + + · - · 0 — 초점이 어디에 있든 막고 편집창 확대만 */
    if (!(e.ctrlKey || e.metaKey) || e.altKey || !zmOn()) return false;
    var zk = e.key === "+" || e.key === "=" || e.code === "NumpadAdd" ? 1 : e.key === "-" || e.key === "_" || e.code === "NumpadSubtract" ? -1 : (e.key === "0" || e.code === "Numpad0") && !e.shiftKey ? 0 : null; if (zk === null) return false;
    e.preventDefault(); e.stopPropagation(); if (!zmBusy()) zmSet(zk ? Math.round((E.k || 1) * 100) + zk * 10 : "w"); return true;
  }
  function pageEl(i, blocks) {
    var m = meta(), pg = E.doc.pages[i] || { blocks: [], imgs: [] };
    var tmp = d.createElement("div");
    tmp.innerHTML = w.OBP.pageHtml(m, i, { root: "" }).replace('<div class="ob-flow">', '<div class="ob-flow oe-flow" contenteditable="true" spellcheck="false" data-ph="내용을 적어 주세요">');   /* #366 ⑤ '여기를 눌러'는 쓰지 않음 */
    var page = tmp.firstElementChild, flow = page.querySelector(".oe-flow");
    flow.innerHTML = (blocks || pg.blocks || []).map(editHtml).join("") || (i === 0 ? '<h3 class="ob-h"><br></h3><p class="ob-p"><br></p>' : '<p class="ob-p"><br></p>');
    toStyle(flow);
    decorate(page); holeDraw(page, i);
    var wrapEl = d.createElement("div"); wrapEl.className = "oe-pw"; wrapEl.dataset.i = i; if (pg.brk && i > 0) wrapEl.setAttribute("data-brk", "1");   /* #505 ① 일부러 나눈 쪽([쪽 추가]) = 저장된 쪽 나누기 */
    wrapEl.innerHTML = '<div class="oe-pn">' + pnHtml(i, E.doc.pages.length) + '</div><div class="oe-ps"></div><div class="oe-over" hidden>' + svg(IC.info, 15, 2.4) + '이 쪽에 다 안 들어가요. 표나 상자를 나눠 주세요.</div>';
    wrapEl.querySelector(".oe-ps").appendChild(page);
    return wrapEl;
  }
  function flows() { return Array.prototype.slice.call(d.querySelectorAll("#oePgs .oe-flow")); }
  /* #505 ① 쪽 데이터 = 글 · 사진 + 일부러 나눈 쪽이면 brk(그 쪽은 앞으로 당기지 않음). 표시 없는 쪽 = 앞 쪽에서 이어지는 쪽(워드처럼 한 줄기) */
  function brkAt(f) { var pw = f && f.closest(".oe-pw"); return !!(pw && pw.hasAttribute("data-brk") && pw.previousElementSibling); }
  function brkFix(P, ks) { ks.forEach(function (k) { if (k > 0 && P[k]) P[k].brk = true; }); }   /* 쪽 순서를 직접 바꾸면 바뀐 자리는 나눈 쪽으로(앞 쪽에 안 빨려 들어가게) */
  function pgOf(f, i, src) { var o = { blocks: parseFlow(f), imgs: (((src || E.doc.pages)[i] || {}).imgs) || [] }; if (brkAt(f)) o.brk = true; return o; }
  /* #551 ③ 쪽을 다시 그려도 보던 쪽 · 자리를 지킴(다 비우는 사이 높이가 0이 돼 맨 위로 튀던 것) */
  function drawKeep(after) {
    var box = d.getElementById("oePgs"); if (!box) return; var mid = innerHeight * .3, at = 0, off = 0, y = w.scrollY;
    Array.prototype.some.call(box.children, function (p, i) { var r = p.getBoundingClientRect(); at = i; off = r.top; return r.bottom > mid; });
    box.style.minHeight = box.offsetHeight + "px"; drawPages(); if (after) after();
    var p2 = box.children[Math.min(at, box.children.length - 1)]; box.style.minHeight = "";
    if (y > 0 && p2) w.scrollBy(0, p2.getBoundingClientRect().top - off);
  }
  function drawPages(keepCaret) {
    if (E && E.xs) { E.xs = null; xsPaint(); }   /* #583 */
    var box = d.getElementById("oePgs"); if (!box) return; if (isC()) { covDraw(); if (E.ro) setRo(true); return; }   /* #557 */
    box.innerHTML = "";
    E.doc.pages.forEach(function (pg, i) { var pe8 = pageEl(i); box.appendChild(pe8); Array.prototype.forEach.call(pe8.querySelector(".oe-flow").children, function (c) { c._rp = i; }); });   /* _rp = 저장된 쪽(12-30 여는 동안만 씀) */
    sizePages(); E.doc.pages.forEach(function (pg, i) { var p = box.children[i].querySelector(".ob-page"); w.OBP.wrap(p, pg); gapSeen(i); ancDerive(i); });
    if (w.OBP.liBold) w.OBP.liBold(box); numPages(); if (!E.noTh) drawThumbs(); fillEd(box); thWatch(box); if (E.selId) { if (!imgOf(E.selPi, E.selId)) E.selId = null; imgPaint(); }
    if (E.ro) setRo(true);
  }
  function sizePages() {
    var k = scale(); E.k = k;
    Array.prototype.forEach.call(d.querySelectorAll("#oePgs .oe-ps"), function (ps) { ps.style.width = (PW * k) + "px"; ps.style.height = (1123 * k) + "px"; var p = ps.firstElementChild; p.style.transform = "scale(" + k + ")"; p.style.setProperty("--ik", 1 / k); });
  }
  function numPages() {
    var n = d.querySelectorAll("#oePgs .oe-pw").length, pc = d.getElementById("oePc"); if (pc) pc.textContent = n + "쪽";
    Array.prototype.forEach.call(d.querySelectorAll("#oePgs .oe-pw"), function (pw, i) {
      pw.dataset.i = i; pw.querySelector(".oe-pn").innerHTML = pnHtml(i, n);
      var f = pw.querySelector(".ob-pfoot span:last-child"); if (f) f.textContent = (i + 1) + " / " + n;
    });
  }
  /* 머리(1쪽 제목 · 담당 칸) · 쪽 머리 줄은 업무 정보에서 오므로 바뀌면 그것만 다시 */
  /* #353 ④ 1쪽 위 줄 오른쪽 끝 작은 안내 */
  function pnHtml(i, n) { return '<b>' + (i + 1) + '쪽</b><span> / ' + n + '쪽</span>' + (i === 0 ? '<em class="oe-pnro">보기만 하는 중</em>' : '')   /* #423 ⑧ '표시 = 눌러서 고치기 …' 안내 없앰 */; }
  function pcHtml(cls) { return '<i class="oe-pc' + (cls ? ' ' + cls : '') + '" aria-hidden="true">' + svg(IC.pen, 12, 2.4) + '</i>'; }
  function refreshHeads() {
    if (isC()) return covLater();
    var pws = d.querySelectorAll("#oePgs .oe-pw"), m = meta(pws.length);
    Array.prototype.forEach.call(pws, function (pw, i) {
      var tmp = d.createElement("div"); tmp.innerHTML = w.OBP.pageHtml(m, i, { root: "" });
      var np = tmp.firstElementChild, op = pw.querySelector(".ob-page"), opin = op.querySelector(".ob-pin"), npin = np.querySelector(".ob-pin");
      Array.prototype.slice.call(opin.children).forEach(function (c) { if (!c.classList.contains("oe-flow")) c.remove(); });
      Array.prototype.slice.call(npin.children).forEach(function (c) { if (!c.classList.contains("ob-flow")) opin.insertBefore(c, opin.querySelector(".oe-flow")); });
      var orh = op.querySelector(".ob-rh"), nrh = np.querySelector(".ob-rh"); if (orh && nrh) orh.replaceWith(nrh);
      decorate(op);
    });
    numPages(); reflow();
  }
  /* 쪽 목록(왼쪽) — 작은 그림 · 위로/아래로/지우기 */
  var thT = 0;
  /* #494 지금 쪽 = 가운데 편집 칸에서 화면 세로 가운데 줄(맨 위 바 아래 보이는 영역의 가운데)에 걸린 쪽(빈틈이면 더 많이 보이는 쪽).
     위 'N쪽 / M쪽'과 같은 값(E.cur). 왼쪽 쪽 목록 = 지금 쪽 테두리 · 번호 채움, #537 쪽이 바뀔 때마다 그 쪽이 목록 세로 가운데로 0.32초(맨 처음 · 맨 끝은 목록 끝까지만).
     목록을 직접 스크롤한 뒤 1.5초는 끌고 가지 않음 · 썸네일을 누르면 도착할 쪽을 바로 지금 쪽으로(이동 중 깜빡임 없음). 스크롤은 프레임당 한 번 */
  var CT = { raf: 0, lock: 0, user: 0, own: 0, anim: 0 };
  function ctMid() { var bar = d.querySelector(".abar"), top = bar ? Math.max(0, bar.getBoundingClientRect().bottom) : 0; return top + (innerHeight - top) / 2; }
  function ctPick() {
    var pws = d.querySelectorAll("#oePgs .oe-pw"); if (!pws.length) return -1;
    var mid = ctMid(), best = -1, bestVis = -1, top = mid - (innerHeight - mid), i, r;
    for (i = 0; i < pws.length; i++) { r = pws[i].getBoundingClientRect(); if (r.top <= mid && r.bottom >= mid) return i; var vis = Math.min(r.bottom, innerHeight) - Math.max(r.top, top); if (vis > bestVis) { bestVis = vis; best = i; } }
    return best;
  }
  function ctSet(i, how) {
    if (!E || !E.doc || i < 0) return;
    var tw = d.querySelectorAll("#oeTh .oe-tw");
    if (i !== E.cur) { E.cur = i; }
    tw.forEach(function (x, j) { if (x.classList.contains("on") !== (j === i)) x.classList.toggle("on", j === i); });
    ctList(tw[i], how);
  }
  function ctList(t, how) {
    var th = d.getElementById("oeTh"); if (!t || !th || th.scrollHeight <= th.clientHeight + 1 && th.scrollWidth <= th.clientWidth + 1) return;
    if (Date.now() - CT.user < 1500 && !how) return;
    var row = getComputedStyle(th).flexDirection === "row", a = th.getBoundingClientRect(), b = t.getBoundingClientRect();
    var s0 = row ? a.left : a.top, s1 = row ? a.right : a.bottom, t0 = row ? b.left : b.top, t1 = row ? b.right : b.bottom, sz = t1 - t0;
    var cur = row ? th.scrollLeft : th.scrollTop, to = cur + (t0 + sz / 2) - (s0 + (s1 - s0) / 2), max = row ? th.scrollWidth - th.clientWidth : th.scrollHeight - th.clientHeight;
    to = !t.previousElementSibling ? 0 : !t.nextElementSibling ? max : Math.max(0, Math.min(max, to));   /* 1쪽 = 맨 위 · 마지막 쪽 = 맨 아래 */
    cancelAnimationFrame(CT.anim); if (Math.abs(to - cur) < 1) return;
    var st = performance.now(), dur = how === "now" || A && A.H && A.H.reduce ? 0 : 320;
    var ez = function (x) { return 1 - Math.pow(1 - x, 4); };   /* #468 들어옴 곡선(.16,1,.3,1)에 가깝게 */
    (function step(now) { var k = dur ? Math.min(1, (now - st) / dur) : 1, v = cur + (to - cur) * ez(k); CT.own = Date.now(); if (row) th.scrollLeft = v; else th.scrollTop = v; if (k < 1) CT.anim = requestAnimationFrame(step); })(st);
  }
  function ctScroll(e) {
    if (!E || !E.doc) return;
    var th = d.getElementById("oeTh");
    if (e && th && e.target === th) { if (Date.now() - CT.own > 120) CT.user = Date.now(); return; }   /* 목록을 직접 움직임 */
    if (CT.raf) return;
    CT.raf = requestAnimationFrame(function () { CT.raf = 0; if (Date.now() < CT.lock) return; var i = ctPick(); if (i > -1 && i !== E.cur) ctSet(i); });
  }
  d.addEventListener("scroll", ctScroll, true); w.addEventListener("resize", function () { ctScroll(); });
  d.addEventListener("wheel", function (e) { var th = d.getElementById("oeTh"); if (th && th.contains(e.target)) CT.user = Date.now(); }, { passive: true, capture: true });
  d.addEventListener("touchmove", function (e) { var th = d.getElementById("oeTh"); if (th && th.contains(e.target)) CT.user = Date.now(); }, { passive: true, capture: true });
  /* #505 ③ 작은 그림 = 편집 칸이 바뀌면 0.25초 안에(치는 동안은 0.25초마다 한 번) · 바뀐 쪽만 다시 그림(같으면 그대로 — 깜빡임 없음).
     ② 글 옆 사진 자리(OBP.wrap)도 편집 칸 · 자료실과 똑같이. 쪽 수가 바뀌면 목록 전체를 다시 */
  function thMd(m, blocks, n, i) {
    var pg = { blocks: blocks[i], imgs: (E.doc.pages[i] || {}).imgs || [] };
    return { pg: pg, md: { g: m.g, team: m.team, total: n, all: m.all, doc: Object.assign({}, E.doc, { pages: blocks.map(function (bb, j) { return j === i ? pg : { blocks: [], imgs: [] }; }) }) } };
  }
  function shSig(i) { var f = flows()[i]; if (!f) return ""; var o = ""; Array.prototype.forEach.call(f.querySelectorAll(":scope > .ob-shim"), function (s0) { o += s0.style.cssText; }); return o; }
  function thFill(tw, html, pg, i) {
    var hold = tw.querySelector(".oe-tsc > span"); if (!hold) return;
    hold.innerHTML = html; tw._h = html;
    var p = hold.firstElementChild, ef = flows()[i], tf = p && p.querySelector(".ob-flow");
    if (tf && ef && (pg.imgs || []).length) {   /* #508 ⑤ 글 옆 사진 자리는 편집 칸에서 잰 것을 그대로 옮김(작은 그림마다 다시 재지 않음 — 같은 값) */
      var fr = d.createDocumentFragment(); Array.prototype.forEach.call(ef.querySelectorAll(":scope > .ob-shim"), function (s0) { fr.appendChild(s0.cloneNode(false)); }); tf.insertBefore(fr, tf.firstChild);
    } else if (p && w.OBP.wrap) { try { w.OBP.wrap(p, pg); } catch (e) {} }
    fillEd(hold);
  }
  function drawThumbs(soon) {
    if (!E || !E.doc || isC()) return;
    if (soon) { if (!thT) thT = setTimeout(function () { thT = 0; drawThumbs(); }, 250); return; }
    clearTimeout(thT); thT = 0;
    var th = d.getElementById("oeTh"); if (!th) return;
    if (!th._ro && w.ResizeObserver) { th._ro = new ResizeObserver(function () { if (th.offsetWidth && th._hid) { th._hid = false; Array.prototype.forEach.call(th.querySelectorAll(".oe-tw"), function (x) { x._h = null; }); drawThumbs(); } }); th._ro.observe(th); }
    if (!th.offsetWidth && th.children.length) { th._hid = true; return; }   /* 쪽 목록이 안 보이는 폭(태블릿)에선 그리지 않음 — 다시 보이면 그때 */
    var blocks = flows().map(parseFlow), n = blocks.length, m = meta(n), k = 0.2, cur = E.cur || 0, tws = th.querySelectorAll(".oe-tw");
    if (tws.length === n && n) {
      for (var i = 0; i < n; i++) { var o = thMd(m, blocks, n, i), h = w.OBP.pageHtml(o.md, i, { root: "" }); if (tws[i]._h !== h || tws[i]._sh !== shSig(i)) { thFill(tws[i], h, o.pg, i); tws[i]._sh = shSig(i); } if (tws[i].classList.contains("on") !== (i === cur)) tws[i].classList.toggle("on", i === cur); }
      if (th._doc !== E.doc.id) thNow(th);
      return;
    }
    var hs = [];
    th.innerHTML = blocks.map(function (b, i) {
      var o = thMd(m, blocks, n, i); hs.push(o);
      return '<div class="oe-tw' + (i === cur ? ' on' : '') + '" data-pi="' + i + '"><div class="oe-tbtn" role="button" tabindex="0" data-oe="pgo" data-pi="' + i + '" aria-label="' + (i + 1) + '쪽으로"><span class="no" aria-hidden="true">' + (i + 1) + '</span><span class="oe-tsc" style="width:' + PW * k + 'px;height:' + 1123 * k + 'px"><span style="transform:scale(' + k + ');transform-origin:0 0;display:block"></span></span></div>' +
        '<span class="oe-tact"><button type="button" data-oe="pup" data-pi="' + i + '"' + (i ? '' : ' disabled') + ' aria-label="위로">' + svg(IC.au, 16, 2.5) + '</button><button type="button" data-oe="pdn" data-pi="' + i + '"' + (i < n - 1 ? '' : ' disabled') + ' aria-label="아래로">' + svg(IC.ad, 16, 2.5) + '</button>' +
        '<button type="button" class="er" data-oe="pdel" data-pi="' + i + '"' + (n > 1 ? '' : ' disabled') + ' aria-label="이 쪽 지우기">' + svg(IC.bin, 15, 2.3) + '</button></span></div>';
    }).join("");
    Array.prototype.forEach.call(th.querySelectorAll(".oe-tw"), function (tw, i) { thFill(tw, w.OBP.pageHtml(hs[i].md, i, { root: "" }), hs[i].pg, i); tw._sh = shSig(i); });
    thNow(th);
  }
  function thNow(th) { th._doc = E.doc.id; ctList(th.querySelectorAll(".oe-tw")[E.cur || 0], "now"); }   /* #537 ③ 업무를 바꾸거나 다시 그릴 때는 움직임 없이 바로 그 자리 */
  /* 편집 칸 글이 바뀌는 모든 경우(치기 · 쪽 넘김 · 다시 당김 · 실시간 받기 · 붙여넣기 …) — 글 칸 안의 변화만 봄(고르기 테두리 · 점선 같은 표시는 안 봄) */
  /* 작은 그림 칸은 button이 아니라 role=button(버튼 안 글자는 사이트 공통 규칙으로 모두 굵게 돼서 쪽 모양이 달라짐) — Enter · Space로도 누름 */
  d.addEventListener("keydown", function (e) { var t = e.target; if (t && t.classList && t.classList.contains("oe-tbtn") && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); t.click(); } });
  function thWatch(box) {
    if (!box || box._thmo || !w.MutationObserver) return;
    box._thmo = new MutationObserver(function (rs) {
      if (!E || !E.doc) return;
      if (E.pvOn) return;   /* #584 사진을 끄는 동안의 미리 보기는 작은 그림에 안 그림(놓았을 때 한 번) */
      for (var q = 0; q < rs.length; q++) { var t = rs[q].target, el = t.nodeType === 1 ? t : t.parentNode; if (el && el.closest && el.closest(".oe-flow")) { drawThumbs(true); return; } }
    });
    box._thmo.observe(box, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["class", "start"] });
  }

  /* ---------- 넘치면 다음 쪽으로(#303 · onboard.css '넘친 글은 편집기가 다음 쪽으로 옮김') ---------- */
  function glued(a, b) {
    var ta = (a.textContent || "").trim(), tb = (b.textContent || "").trim();
    if (a.tagName === "H3") return true;
    if (b.tagName === "TABLE" && a.tagName === "P" && ta && a.offsetHeight < 40) return true;
    if (a.tagName === "TABLE" && b.tagName === "P" && /^※/.test(tb)) return true;
    if (a.tagName === "P" && b.tagName === "P" && /^Q\s*[.)]/.test(ta) && /^A\s*[.)]/.test(tb)) return true;
    if (b.classList && b.classList.contains("ob-call")) return true;   /* #400 ③ (다) 안내 상자는 바로 앞 블록과 같은 쪽 */
    return false;
  }
  function emptyFlow(f) {
    var bs = Array.prototype.filter.call(f.children, function (c) { return !c.classList.contains("ob-shim"); });
    if (!bs.length) return true;
    if (bs.length > 1) return false;
    var b = bs[0], r = sel();
    if (b.tagName !== "P" || b.textContent.trim() || b.querySelector("img")) return false;
    return !(r && b.contains(r.startContainer));   /* 지금 치는 빈 줄은 남겨 둠 */
  }
  /* 빈 칸 표시: e0 = 빈 칸(숨김) · e1 = 커서가 있는 상자의 빈 칸(안내 글 보임). 쪽 나누기 잴 때는 둘 다 숨김 */
  function phMark(at) {
    var el = at && (at.nodeType === 1 ? at : at.parentNode), cb = el && el.closest ? el.closest("#oePgs .ob-call") : null;
    Array.prototype.forEach.call(d.querySelectorAll("#oePgs .ob-call .ct, #oePgs .ob-call .oe-cx"), function (n) {
      var emp = !n.textContent.trim(), mine = emp && cb && cb.contains(n), e0 = emp && !mine, e1 = !!mine;
      if (n.classList.contains("e0") !== e0) n.classList.toggle("e0", e0);
      if (n.classList.contains("e1") !== e1) n.classList.toggle("e1", e1);
    });
  }
  /* #581 A 글의 위끝 = 첫 줄의 위(글 칸 기준 · offsetTop과 같은 단위). 글 사이 사진 자리(.ob-shim = 글 칸 맨 앞에 쌓인 float) 뒤의 블록은 상자가 글 칸 위에서 시작하고 줄만 사진 아래로 밀려서,
     offsetTop · offsetHeight로 재면 사진 높이까지 글 높이로 셈. 글이 없는 블록 · 표 · 상자는 지금처럼 상자 위 */
  /* 12-30 다음 쪽으로 넘어온 글은 0.3초 동안 6px 위에서 내려옴 — 그 사이에 재면 자리가 그만큼 위로 나와 사진이 글에 닿게 놓이고 글이 사진 뒤로 밀렸음(Enter를 빨리 칠 때). 움직임만큼 빼고 잼(움직임은 그대로 둠) */
  function mvTy(b) {
    var a = b._mv8; if (!a) return 0; if (a.playState === "finished" || a.playState === "idle") { b._mv8 = null; return 0; }
    var t = getComputedStyle(b).transform; if (!t || t === "none") return 0; var m = t.match(/-?[\d.e-]+/g); return m && m.length === 6 ? +m[5] || 0 : 0;
  }
  function lineTop(b, fl) {
    var bt = b.offsetTop; if (!b.firstChild || /^(TABLE|HR|DIV)$/.test(b.tagName)) return bt;
    var tw = d.createTreeWalker(b, NodeFilter.SHOW_TEXT, null), n, rc = null;
    while ((n = tw.nextNode())) { if (!/\S/.test(n.nodeValue)) continue; var rg = d.createRange(); rg.setStart(n, 0); rg.setEnd(n, Math.min(n.nodeValue.length, 1)); var rs = rg.getClientRects(); for (var i = 0; i < rs.length; i++) if (rs[i].height > 0) { rc = rs[i]; break; } if (rc) break; }
    if (!rc) return bt;
    var fr = fl.getBoundingClientRect(), k = fl.offsetWidth ? fr.width / fl.offsetWidth : 1; if (!k) return bt;
    var ty8 = mvTy(b), t = (rc.top - fr.top) / k - ty8, bot = (rc.bottom - fr.top) / k - ty8, lh = parseFloat(getComputedStyle(n.parentNode).lineHeight);
    if (!isNaN(lh)) t = Math.min(t, (t + bot) / 2 - lh / 2);   /* 글자 상자가 아니라 줄 상자의 위 */
    return Math.max(bt, t);
  }
  /* 사진에 밀린 블록 = 첫 줄이 상자 위(안쪽 여백 뺌)보다 3 넘게 아래(줄 상자 어림의 오차 1을 넘는 값) */
  function pushedBy(b, fl) { var cs = getComputedStyle(b), pt = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.borderTopWidth) || 0); return lineTop(b, fl) - (b.offsetTop + pt) > 3; }
  function hasShim(f) { return Array.prototype.some.call(f.children, function (c) { return c.classList.contains("ob-shim") && c.offsetWidth > 0 && c.offsetHeight > 0; }); }
  /* 12-30 개발 요청 — 나눈 쪽(brk)이라도 보통 글로 시작하면 앞 쪽에서 밀려 내려온 글이 그 쪽 맨 위로 들어가고 그 쪽 글 · 사진이 같이 내려감.
     소제목(H3)으로 시작하는 쪽은 새 단원으로 보고 예전(#505)대로 안 섞음(앞에 이어지는 쪽을 새로). 글이 없는 쪽(빈 쪽 · 사진만 있는 쪽)도 예전대로.
     BOWN = 나눈 쪽 → 그 쪽에 원래 있던 블록들. 그 첫 블록보다 앞에 있는 것이 '밀려 들어온 글'(그 사이에 새로 친 줄 포함) — 앞 쪽에 자리가 나면 그것만 도로 올라가고 원래 글은 안 올라감(나눈 표시 그대로) */
  var BOWN = new WeakMap();
  function binBlks(f) { return Array.prototype.filter.call(f.children, function (c) { return !c.classList.contains("ob-shim"); }); }
  function brkBack(f) {   /* 밀려 들어온 블록 수(맨 앞부터) */
    var o = BOWN.get(f.closest(".oe-pw")), bs = binBlks(f); if (!o) return 0;
    for (var i = 0; i < bs.length; i++) if (o.has(bs[i])) return i; return bs.length;
  }
  function brkOpen(f) {
    if (!E.live) return false;   /* 문서를 열 때 · 쪽을 다시 나눌 때는 지금 모습 그대로 */
    if (BOWN.get(f.closest(".oe-pw")) && brkBack(f)) return true;   /* 이미 들어와 있음 */
    var b = binBlks(f).filter(function (c) { return c.textContent.trim() || !/^(P|H3)$/.test(c.tagName); })[0];
    return !!b && b.tagName !== "H3";
  }
  function reflow() {
    var f00 = flows()[0]; if (!f00 || !f00.parentNode.clientHeight) return;   /* 안 보이는 동안(높이 0) 재면 모든 글이 1쪽으로 몰림 — 재지 않음 */
    var r = sel(), keep = r ? { sc: r.startContainer, so: r.startOffset, ec: r.endContainer, eo: r.endOffset } : null, moved = false, pulled = false, tried = false;
    /* #505 ② 빈 상자 제목 · 설명 자리(안내 글)는 고치는 중인 상자에만 보임 — 쪽 나누기는 자료실 모양(빈 자리 없음)으로 잼 */
    var pgsEl = d.getElementById("oePgs"); phMark(r && r.startContainer);
    if (pgsEl) pgsEl.classList.add("oe-meas");
    /* #505 ② 쪽 머리(제목 · 설명 줄 수 · 글꼴 늦게 옴)가 바뀌어 글 칸 시작이 달라지면 글 옆 사진 자리도 다시(예전엔 연 순간 값으로 남아 작은 그림 · 자료실과 18px 어긋남) */
    flows().forEach(function (f, j) { var pg = E.doc.pages[j], ft = f.parentNode.offsetTop + f.offsetTop; if (f._ft === undefined) f._ft = ft; else if (f._ft !== ft) { f._ft = ft; if (pg && (pg.imgs || []).length) w.OBP.wrap(f.closest(".ob-page"), pg); } });   /* 처음은 그린 값 그대로(두 번 재지 않음) */
    if (!E.ancLive) ancDeriveAll(true);   /* #582 글을 고친 것이 아닌 다시 재기(글꼴이 늦게 옴 · 처음 그림)에서는 사진을 옮기지 않고 붙은 자리만 지금 모습으로 다시 정함 */
    var sig0 = flows().map(function (f) { return Array.prototype.slice.call(f.children); });   /* 12-22 다시 당김 — 실제로 바뀐 게 있을 때만 작은 그림 · 커서 다시 */
    /* #585 사진을 끄는 동안(E.rf): 그 사진이 있는 쪽부터, 이어지는 쪽이 끝나는 곳(다음 쪽이 [쪽 추가]로 시작한 쪽이거나 없음)까지만 다시 잼 —
       그 앞 쪽과 다른 묶음의 쪽은 이 사진 때문에 바뀔 일이 없음(프레임마다 문서 전체를 재면 긴 문서가 버벅임) */
    var rf5 = E.rf || null;
    for (var i = rf5 ? Math.max(0, Math.min(rf5.lo, flows().length - 1)) : 0; i < flows().length; i++) {
      if (rf5 && i > rf5.hi && brkAt(flows()[i])) break;
      var fl = flows()[i], pin = fl.parentNode, lim = pin.clientHeight, pw = fl.closest(".oe-pw");
      var blks = function () { return Array.prototype.filter.call(fl.children, function (c) { return !c.classList.contains("ob-shim"); }); };
      if (ancInto(i)) moved = true; if (ancPass(i)) moved = true;   /* #582 C 이 쪽으로 넘어온 글에 붙은 사진을 데려오고, 이 쪽 사진을 글에 맞춤 */
      /* 12-22 사용자 '엔터로 다음 쪽에 넘어간 글이 지워도 앞 쪽으로 안 돌아옴' — 넘쳐서 넘어간 블록(data-spill)은 앞 쪽에 자리가 나면 다시 당겨 옴.
         직접 [쪽 추가]로 시작한 쪽의 글은 표시가 없어서 그대로(쪽을 일부러 나눈 것은 안 합침). 같이 다니는 블록(glued)은 묶어서 */
      var nxp = flows()[i + 1], g0 = 0;
      if (nxp && !brkAt(nxp) && emptyFlow(nxp)) {   /* #505 ① 이어지는 쪽이 비면(사진도 없으면) 그 쪽을 없앰 — 커서가 있는 빈 줄 하나만 남은 쪽은 그대로 */
        var npw = nxp.closest(".oe-pw"), pj = i + 1, pg0 = E.doc.pages[pj] || {};
        if (npw && !realN(pg0)) { if (nxp.contains(keep && keep.sc)) keep = null; Array.prototype.slice.call(nxp.children).forEach(function (c) { c.remove(); }); pulled = true; npw.remove(); E.doc.pages.splice(pj, 1); sizePages(); numPages(); refreshHeadsQuick(); if ((E.cur || 0) >= flows().length) E.cur = flows().length - 1; i--; continue; }
      }
      /* #508 ⑤ 당기기도 한 번에 — 다음 쪽 블록 높이를 한 번 재서 앞 쪽 빈자리에 들어갈 묶음까지 같이 옮김(넘치면 아래 넘김이 바로 되돌림) */
      var bk8 = !!nxp && brkAt(nxp), bn8 = bk8 ? brkBack(nxp) : 0;
      if (nxp && (!bk8 || bn8 || pgImgs(i + 1).some(function (m8) { var a8 = ANC.get(m8); return a8 && a8.from && !a8.a; }))) {
        var hold = ancReturn(i) || pgImgs(i + 1).some(function (m8) { var a8 = ANC.get(m8); return ancIs(m8) && a8 && !a8.a && !a8.side && !m8.hole; });   /* 12-30 그 쪽 맨 위가 사진이면 그 아래 글을 앞 쪽으로 당기지 않음(글이 사진 앞으로 가지 않게) */
        if (!hold && pgImgs(i).length) { if (ancPass(i)) moved = true; }   /* #582 C ① 넘어가 있던 사진부터 다시 데려옴 */
        var nbs = hold ? [] : Array.prototype.filter.call(nxp.children, function (c) { return !c.classList.contains("ob-shim"); });
        var all8 = nbs; if (bk8) nbs = nbs.slice(0, bn8);
        if (nbs.length === 1 && nbs[0].tagName === "P" && !nbs[0].textContent && realN(E.doc.pages[i + 1])) nbs = [];   /* #581 사진만 있는 쪽의 빈 줄(글 쓸 자리)은 그 쪽에 둠 */
        if (nbs.length) {
          /* #581 A · D 필요한 높이 = 첫 줄 위 ~ 아래끝(사진 자리는 빼고). 그 쪽 사진 아래로 밀려 있는 글은 이 쪽에서 넘어간 것(data-spill)만 당김 —
             원래 사진 뒤에 있던 글을 앞 쪽으로 당기면 글이 사진 앞으로 가서 읽는 순서가 바뀜 */
          var bsP = blks(), lP = bsP[bsP.length - 1], room = lim - (lP ? fl.offsetTop + lP.offsetTop + lP.offsetHeight : fl.offsetTop), shN = hasShim(nxp), top0 = shN ? lineTop(nbs[0], nxp) : nbs[0].offsetTop, take = 0, k0 = 0, ends = [], sg5 = [];
          while (k0 < nbs.length) {
            var e0 = k0; while (e0 + 1 < nbs.length && glued(nbs[e0], nbs[e0 + 1])) e0++;
            if (shN) { var stop = false; for (var k9 = k0; k9 <= e0; k9++) if (!nbs[k9].hasAttribute("data-spill") && pushedBy(nbs[k9], nxp)) { stop = true; break; } if (stop) break; }
            var nd = 0, hgt = nbs[e0].offsetTop + nbs[e0].offsetHeight - top0;
            if (pgImgs(i + 1).length) { for (var k7 = k0; k7 <= e0; k7++) { var an7 = ancNeed(i + 1, nbs[k7], nxp); if (an7.side) hgt = Math.max(hgt, (shN ? lineTop(nbs[k7], nxp) : nbs[k7].offsetTop) - top0 + an7.side); if (k7 === e0) nd = an7.line; } }   /* 붙은 사진까지 들어가야 당김 */
            if (hgt + nd > room + 1) break; take = e0 + 1; k0 = e0 + 1; ends.push(take); sg5.push(hgt + ":" + nd);
          }
          /* #585 당겨 봤다가 안 들어가 되돌린 묶음은, 같은 조건(이 쪽 빈자리 · 사진 자리 · 그 묶음의 높이)이면 다시 당겨 보지 않음 —
             이 쪽 글 아래에 사진이 있으면 빈자리 어림이 늘 '들어감'이라, 쪽을 다시 잴 때마다 당겼다 되돌리며 화면을 두 번씩 다시 계산했음(긴 문서에서 사진을 끌 때 프레임마다 0.1초) */
          var memo5 = null;
          if (take) {
            memo5 = { s: [room, top0, lim, fl.offsetTop, sg5.join(), Array.prototype.map.call(fl.querySelectorAll(":scope > .ob-shim"), function (z) { return z.style.cssText; }).join("/"), pgImgs(i).length, pgImgs(i + 1).length].join("|"), e: nbs.slice(0, take) };
            var was5 = fl._noPull; if (was5 && was5.s === memo5.s && was5.e.length === memo5.e.length && was5.e.every(function (z, q5) { return z === memo5.e[q5]; })) { take = 0; ends = []; memo5 = null; }
          }
          if (take) {
            var back = all8[take] || null; for (var k1 = 0; k1 < take; k1++) fl.appendChild(nbs[k1]);
            var imgN = pgImgs(i + 1).length > 0; if (imgN) ancInto(i); if (imgN || pgImgs(i).length) ancPass(i, true);
            /* #581 당긴 뒤 실제로 들어갔는지 확인 — 이 쪽 사진 때문에 줄이 밀려 안 들어간 묶음은 바로 제자리로(예전엔 아래 넘김이 되돌렸는데, 이제 넘김이 새 쪽을 만들 수 있어서 여기서 되돌림 · 빈 쪽을 없앴다 다시 만드는 일 없게) */
            while (ends.length) {
              var lpd = nbs[ends[ends.length - 1] - 1]; if (fl.offsetTop + lpd.offsetTop + lpd.offsetHeight <= lim + 0.5 && !(imgN && ancOverAny(i)) && !ancSkip(i, nbs.slice(0, ends[ends.length - 1]))) break;
              for (var kb = ends[ends.length - 1] - 1, k8 = ends.length > 1 ? ends[ends.length - 2] : 0; kb >= k8; kb--) { nxp.insertBefore(nbs[kb], back); back = nbs[kb]; }
              ends.pop(); if (imgN) ancInto(i + 1); if (imgN || pgImgs(i).length) ancPass(i, true);   /* 돌려보낸 글에 붙은 사진도 같이 돌아감 */
            }
            take = ends.length ? ends[ends.length - 1] : 0;
            fl._noPull = take ? null : memo5;
            if (take) { tried = true; pulled = true; }
            if (take) { var ph8 = binBlks(fl)[0]; if (ph8 && ph8._ph8 && !ph8.textContent && !(keep && ph8.contains(keep.sc))) ph8.remove(); }
            if (take && bk8) { if (take >= bn8) BOWN.delete(nxp.closest(".oe-pw")); if (!binBlks(nxp).length) { var np8 = newP(); np8._ph8 = true; nxp.appendChild(np8); } }
          }
          if (take && !bk8 && emptyFlow(nxp) && !realN(E.doc.pages[i + 1])) { var npw2 = nxp.closest(".oe-pw"); Array.prototype.slice.call(nxp.children).forEach(function (c) { c.remove(); }); npw2.remove(); E.doc.pages.splice(i + 1, 1); sizePages(); numPages(); refreshHeadsQuick(); if ((E.cur || 0) >= flows().length) E.cur = flows().length - 1; i--; continue; }
        }
      }
      /* #508 ⑤ 넘친 블록을 한 번에 — 블록 아래끝을 한 번만 재고, 처음 넘친 블록부터 끝까지 같이 옮김(예전엔 하나 옮길 때마다 다시 재서 큰 문서에서 0.16초 멈춤) */
      var bs = blks(), base = fl.offsetTop, cut = -1;
      for (var q = 0; q < bs.length; q++) if (base + bs[q].offsetTop + bs[q].offsetHeight > lim + 0.5) { cut = q; break; }
      /* #581 C 맨 앞 블록이 넘칠 때: 글 자체는 한 쪽에 들어가는 길이인데 사진에 밀려 넘친 것이면 그 블록도 넘김. 정말 한 쪽보다 긴 블록만 남김(예전과 같음) */
      if (cut === 0) { var lt0 = lineTop(bs[0], fl); cut = pushedBy(bs[0], fl) && bs[0].offsetTop + bs[0].offsetHeight - lt0 <= lim ? 0 : 1; }
      /* #582 C ① 쪽 아래를 넘은 사진 = 블록처럼 그 사진부터 다음 쪽으로(글 옆 사진은 붙은 문단부터) */
      var io = pgImgs(i).length ? ancOver(i, bs) : null, spI = [];
      if (io && (cut < 0 || io.cut <= cut)) { cut = io.cut; spI = io.imgs; }
      if ((cut > -1 && cut < bs.length) || spI.length) {
        var next = flows()[i + 1];
        var bi8 = !!next && brkAt(next) && brkOpen(next) ? next.closest(".oe-pw") : null;
        if (!next || (brkAt(next) && !bi8)) { addPage(i + 1, true).setAttribute("data-auto", "1"); next = flows()[i + 1]; }   /* #505 ① 다음 쪽이 일부러 나눈 쪽이면 그 앞에 이어지는 쪽을 새로 */
        var nbs0 = Array.prototype.filter.call(next.children, function (c) { return !c.classList.contains("ob-shim"); });
        var ph0 = null; if (nbs0.length === 1 && nbs0[0].tagName === "P" && !nbs0[0].textContent) { ph0 = nbs0[0]; ph0.remove(); nbs0 = []; }   /* 빈 쪽의 빈 줄 자리 */
        var ref = nbs0[0] || null;   /* 글 옆 사진 자리(맨 앞 shim) 뒤에 넣음 */
        var mvB = cut > -1 ? bs.slice(cut) : [];
        var own8 = !!bi8 && !brkBack(next); if (own8) BOWN.set(bi8, new WeakSet(nbs0));
        mvB.forEach(function (b9) { b9.setAttribute("data-spill", "1"); next.insertBefore(b9, ref); if (E.live && !E.comp) (E.mvMoved = E.mvMoved || []).push(b9); });
        moved = true;
        /* 사진: 넘어가는 사진은 다음 쪽 맨 위(from = 원래 붙은 블록 — 자리가 나면 돌아옴). 다음 쪽에 원래 맨 위에 있던 사진은 넘어온 글 · 사진 다음으로(prev = 원래 자리 — 넘어온 것이 떠나면 되돌림) */
        var hasI = spI.length || pgImgs(i + 1).length || pgImgs(i).length, tops = [];
        if (hasI) {
          tops = topsOf(i + 1);
          var y9 = spI.length ? spI[0].y : 0;
          spI.forEach(function (m9) { var a9 = ANC.get(m9); ancMove(m9, i, i + 1); a9.from = a9.a; a9.g0 = a9.g; a9.a = null; a9.g = 1 + (m9.y - y9); a9.ix = -1; a9.prev = null; });
          var pusher = mvB.length ? mvB[mvB.length - 1] : spI.length ? spI[spI.length - 1] : null;
          if (pusher) topsPush(tops, pusher);
          if (spI.length) w.OBP.wrap(pageOf(i), E.doc.pages[i]);
          ancInto(i + 1); ancPass(i + 1);
        }
        /* #581 B · #582 C ② 넘어온 글이 다음 쪽의 사진 때문에 그 쪽에 못 들어가거나, 그 쪽 사진이 쪽 밖으로 밀려나면 → 넣지 않고 두 쪽 사이에 이어지는 새 쪽 맨 위에. 사진으로 짠 쪽은 그대로 */
        var lastM = mvB[mvB.length - 1];
        if ((lastM && hasShim(next) && next.offsetTop + lastM.offsetTop + lastM.offsetHeight > next.parentNode.clientHeight + 0.5) || (hasI && ancOverAny(i + 1) && !(E.live && nbs0.length && !tops.length && !spI.length))) {   /* 12-30 글로 시작하는 쪽(맨 위가 사진이 아님)은 새 쪽을 끼우지 않고 그 쪽 사진 · 글이 다음 쪽으로 차례대로 밀려남 */
          addPage(i + 1, true).setAttribute("data-auto", "1"); var fN = flows()[i + 1];
          if (own8) BOWN.delete(bi8);
          Array.prototype.slice.call(fN.children).forEach(function (c) { if (!c.classList.contains("ob-shim")) c.remove(); });
          mvB.forEach(function (b9) { fN.appendChild(b9); });
          if (!mvB.length && spI.length) { var np9 = newP(); np9._ph8 = true; fN.appendChild(np9); }   /* 사진만 넘어간 새 쪽에도 글 쓸 빈 줄 */
          spI.forEach(function (m9) { ancMove(m9, i + 2, i + 1); });
          pgImgs(i + 2).slice().forEach(function (m9) { var a9 = ANC.get(m9); if (ancIs(m9) && a9 && a9.a && a9.a.nodeType && mvB.indexOf(a9.a) > -1 && (a9.from || !a9.prev)) ancMove(m9, i + 2, i + 1); });   /* 12-30 새 쪽을 끼울 때 넘어온 글에 붙은 사진은 그 글과 같이(예전엔 '앞 쪽으로 돌아간 글'로 잘못 보고 사진만 뒤 쪽 맨 위에 남겼음). 원래 그 쪽 맨 위에 있던 사진(prev만 있음)은 그 쪽에 그대로 */
          if (ph0) next.appendChild(ph0);   /* 사진만 있던 쪽의 빈 줄 자리는 그대로 */
          if (hasI) { ancInto(i + 1); ancPass(i + 1); ancInto(i + 2); ancPass(i + 2); }
        }
      }
      /* #383 ④ 같이 넘길 것: 제목 + 바로 뒤 블록 · 표 바로 앞 짧은 한 줄 + 표 · 표 + 바로 뒤 첫 '※' 줄 · 'Q.' 줄 + 'A.' 줄 — 쪽 아래가 조금 비어도 제목 · 질문만 덩그러니 남지 않게 */
      var nx2 = flows()[i + 1], g2 = 0;
      while (nx2 && !brkAt(nx2) && g2++ < 20) {
        var bb = blks(), lb = bb[bb.length - 1], fb = Array.prototype.filter.call(nx2.children, function (c) { return !c.classList.contains("ob-shim"); })[0];
        if (bb.length < 2 || !lb || !fb || !glued(lb, fb)) break;
        lb.setAttribute("data-spill", "1"); var tp7 = topsOf(i + 1); nx2.insertBefore(lb, fb); topsPush(tp7, lb); moved = true;
      }
      /* #400 ③ (나) 소제목 묶음(소제목 ~ 다음 소제목 전)이 쪽 높이 55% 이하면 쪽에서 갈리지 않게 통째로 다음 쪽 */
      if (nx2 && !brkAt(nx2)) {
        var b3 = blks(), nb3 = Array.prototype.filter.call(nx2.children, function (c) { return !c.classList.contains("ob-shim"); });
        if (nb3.length && nb3[0].tagName !== "H3") {
          var hi = -1; for (var q = b3.length - 1; q >= 0; q--) if (b3[q].tagName === "H3") { hi = q; break; }
          if (hi > 0) {
            var cont = []; for (var q2 = 0; q2 < nb3.length && nb3[q2].tagName !== "H3"; q2++) cont.push(nb3[q2]);
            var lastC = cont[cont.length - 1], hNow = b3[b3.length - 1].offsetTop + b3[b3.length - 1].offsetHeight - lineTop(b3[hi], fl), hNext = lastC ? lastC.offsetTop + lastC.offsetHeight - lineTop(cont[0], nx2) : 0;   /* #581 A 첫 줄 위부터 */
            if (hNow + hNext <= lim * 0.55) { topsPush(topsOf(i + 1), b3[b3.length - 1]);   /* 12-30 묶음째 넘어갈 때도 다음 쪽 맨 위 사진은 넘어온 글 다음으로(예전엔 사진이 맨 위에 남아 그 글보다 앞에 왔음) */
              for (var q3 = b3.length - 1; q3 >= hi; q3--) { b3[q3].setAttribute("data-spill", "1"); nx2.insertBefore(b3[q3], nb3[0] || null); nb3.unshift(b3[q3]); } moved = true; }
          }
        }
      }
      var b2 = blks(), l2 = b2[b2.length - 1];
      while (l2 && l2.tagName === "P" && !l2.textContent && b2.length > 0) { b2.pop(); l2 = b2[b2.length - 1]; }   /* #582 맨 끝 빈 줄(사진 아래로 밀린 글 쓸 자리)은 넘쳐도 알리지 않음 — 글이 없으니 잘린 것이 없음 */
      pw.querySelector(".oe-over").hidden = !(l2 && fl.offsetTop + l2.offsetTop + l2.offsetHeight > lim + 0.5);
    }
    var sig1 = flows().map(function (f) { return Array.prototype.slice.call(f.children); }), net = sig0.length !== sig1.length || sig0.some(function (a, j) { var b1 = sig1[j]; return a.length !== b1.length || a.some(function (el, k) { return el !== b1[k]; }); });
    if ((moved || pulled) && !net) { moved = false; }   /* 당겼다 다시 넘긴 것뿐 = 그대로 */
    if (pulled && net) { moved = true; }
    /* #584 사진을 손댄 직후(imgsLayer)에 정한 붙을 블록은 쪽 넘김이 끝난 지금 모습으로 한 번 더 정함 — 그때는 옆에 올 문단이 아직 다음 쪽에 있어 위 문단에 붙을 수 있음(글 사이 → 글 옆으로 바꾼 때) */
    flows().forEach(function (f9, i9) { var fr9 = pgImgs(i9).filter(function (m9) { return ANCF.has(m9); }); if (fr9.length) { fr9.forEach(function (m9) { ANCF.delete(m9); }); ancDerive(i9, false, fr9); } });
    /* 12-30 문서를 열 때: 재는 동안 글이 잠깐 넘어갔다 돌아오면 그 중간 모습으로 정한 '붙은 블록'이 남아 사진이 한 문단 위 글에 붙어 있었음(그 뒤 Enter를 치면 사진이 그 문단보다 앞으로 감) → 끝난 모습으로 다시 정함 */
    if (!E.live && !E.ancLive) flows().forEach(function (f8, i8) { var L8 = pgImgs(i8).filter(function (m8) { var a8 = ANC.get(m8); return ancIs(m8) && !(a8 && (a8.from || a8.prev)); }); if (L8.length) ancDerive(i8, false, L8); });
    E.ancLive = false;
    if (net) flush();   /* ⛔ 12-23 글 유실 막기: 쪽을 없애고 글을 앞 쪽으로 당기면 화면에는 다 있는데 E.doc.pages에는 없앤 쪽의 글이 빠져 있었음(다음 flush까지). 그 사이 자동 저장 다시 보내기(draftPut 재시도 · again)나 보관이 그걸 그대로 보낼 수 있음 → 나눈 즉시 맞춤 */
    if (pgsEl && !E.measHold) pgsEl.classList.remove("oe-meas");   /* #585 사진을 끄는 동안은 재는 모양(oe-meas)을 그대로 둠 — 프레임마다 붙였다 떼면 편집 화면 전체의 모양을 두 번씩 다시 계산해 긴 문서가 버벅임 */
    if ((moved || pulled || tried) && keep) { try { var nr = d.createRange(); nr.setStart(keep.sc, keep.so); nr.setEnd(keep.ec, keep.eo); var f = flowOf(keep.sc); if (f) { f.focus({ preventScroll: true }); var s = w.getSelection(); s.removeAllRanges(); s.addRange(nr); var be = blockOf(keep.sc); if (be && be.scrollIntoView) be.scrollIntoView({ block: "nearest" }); } } catch (e) {} }
    if (moved && !E.pvDrag) drawThumbs(true);
    if (E.mvMoved) { var mm = E.mvMoved; E.mvMoved = null; if (!E.pvDrag) mm.forEach(function (el) { if (el.isConnected) el._mv8 = mv(el, [{ opacity: 0, transform: "translateY(-6px)" }, { opacity: 1, transform: "none" }], 300) || null; }); }   /* 35 쪽 넘치면 다음 쪽: 나타남 0.3 */
  }

  /* ---------- 고친 것 · 저장(#327) ---------- */
  var SV = { st: "saved", t: 0 };
  function saveBtn(st) {
    var prev = SV.st; SV.st = st; var b = d.getElementById("oeSave"); if (!b) return;
    b.className = "oe-save st-" + st + (st === "saved" && prev === "saving" ? " just" : ""); b.disabled = st === "saved" || st === "saving" || st === "ro";
    var l = b.querySelector(".l"), ic = b.firstElementChild;
    if (st === "dirty") { l.textContent = "업로드"; ic.outerHTML = svg(IC.up, 16, 2.6); }
    else if (st === "saving") { l.textContent = "업로드하는 중…"; ic.outerHTML = svg(IC.spin, 16, 2.6).replace('class="ob-ic"', 'class="ob-ic oe-spin"'); }
    else if (st === "saved") { var none = !!E && !E.doc; l.textContent = none ? "업로드할 내용이 없어요" : "업로드됨"; ic.outerHTML = svg(IC.ok, 16, 2.6); b.classList.toggle("none", none); }   /* #370 ① 업무 없는 편집 화면 */
    else if (st === "drfail") { b.className = "oe-save st-fail st-drfail"; b.disabled = !!(E && E.drRetry); l.textContent = E && E.drRetry ? "저장하는 중…" : "다시 저장"; ic.outerHTML = E && E.drRetry ? svg(IC.spin, 16, 2.6).replace('class="ob-ic"', 'class="ob-ic oe-spin"') : svg('<path d="M20 12a8 8 0 1 1-2.34-5.66"/><path d="M20 4v4.6h-4.6"/>', 17, 2.4); }   /* #498 도는 화살표 ↻ */   /* #390 ③ 같은 파트에 못 남김 → 눌러서 다시 보내기 */
    else if (st === "ro") { l.textContent = "보기만 하는 중"; ic.outerHTML = svg(IC.lock || '<rect x="5" y="11" width="14" height="9.5" rx="2"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3"/>', 16, 2.4); b.disabled = true; }   /* #388 ④ */
    else { l.textContent = "다시 업로드"; ic.outerHTML = svg(IC.retry, 16, 2.4); }
  }
  /* #350 ⑤ 저장 안 된 세부 업무 = 노란 점(아무것도 안 쓴 새 줄은 빼고) · [저장]은 점 있는 것 모두 */
  function unsaved(x) { return !!x && A.isDirty(x) && !dropBlank(x, true); }
  function pendingDocs() { return A.M.docs.filter(unsaved); }
  function dirty() { if (E && E.ro) return; if (SV.st !== "dirty") saveBtn("dirty"); if (E && E.doc) { dotSet(E.doc.id, true); E.doc._mine = true; E.touched = true; draftSoon(); } keepSoon(); dbx(); }
  function dotHtml(x) { var mine = !x || x._mine || !x._drBy || x._drBy === A.me(); return '<i class="oe-ydot" title="' + (mine ? '자동 저장됨 · 업로드 전' : esc(pro(x._drBy)) + iga(pro(x._drBy)) + ' 고침 · 업로드 전') + '"></i>'; }   /* #397 ④ */   /* #388 ② */
  function dotSet(id, on) {
    if (/^w-/.test(id)) { var gr = d.querySelector('#oeDl .oe-dg[data-gid="' + id.slice(2) + '"]'), gd = gr && gr.querySelector(".oe-gd"), x1 = docById(id); if (!gr || !x1) return; if (!gd) { gd = d.createElement("span"); gd.className = "oe-gd"; gr.insertBefore(gd, gr.querySelector(".cv")); } var h1 = on ? dotHtml(x1) : ""; if (gd.innerHTML !== h1) gd.innerHTML = h1; return; }
    var r = d.querySelector('#oeDl .oe-di[data-di="' + id + '"] > .oe-dib'); if (!r) return; var i = r.querySelector(":scope > .oe-ydot"); var x0 = docById(id); if (on && !i) r.insertAdjacentHTML("beforeend", dotHtml(x0)); if (on && i) i.outerHTML = dotHtml(x0); if (!on && i) i.remove(); }
  function dotsSync() {
    A.M.docs.forEach(function (x) { if (x.team === E.team) dotSet(x.id, unsaved(x)); });
    /* #551 ① 어떤 길로든 지워진 세부 업무의 껍데기 줄이 남지 않게 */
    if (Array.prototype.some.call(d.querySelectorAll("#oeDl .oe-di[data-di]"), function (r) { return !docById(r.dataset.di); })) drawDocs();
  }
  function saveSync() { if (SV.st === "saving") return; if (E && E.ro && !E.ro.free) { saveBtn("ro"); dbx(); return; } if (E && E.doc && E.doc._drFail && unsaved(E.doc)) { saveBtn("drfail"); dbx(); return; } var n = E && E.doc && unsaved(E.doc) ? 1 : 0; if (n) saveBtn("dirty"); else if (SV.st !== "fail") saveBtn("saved"); dbx(); }   /* #402 ② 지금 연 세부 업무 기준 */
  /* ---------- #388 작성 중 내용 같은 파트 공유 · 한 번에 한 사람만 고치기 ----------
     · 손을 멈추고 2초 뒤 저절로 창구에(draftSoon) · 편집 화면을 열면 그 세부 업무를 잠금(30초마다 다시 · 90초 끊기면 풀림)
     · 남이 잠근 세부 업무 = 보기만(E.ro) — 몇 초마다 고친 내용 따라 바뀜 · 그 사람이 나가면 창 */
  function draftSoon() {   /* 손 멈춤 2초 · #398 ② 계속 치는 중에도 5초마다 한 번 */
    if (!A.draftPut) return; clearTimeout(E.drT); var t = Date.now(); if (!E.drFirst) E.drFirst = t;
    E.drPend = true; if (!E.drSaving) { E.drSaving = true; if (d.querySelector("#oeDbx .oe-dbx.dr")) drUi(); else { flush(); saveSync(); } }   /* #496 치기 시작 = 저장하는 중…(상자가 아직 없으면 지금 그림) */
    if (t - E.drFirst >= 3000) { E.drFirst = 0; draftNow(); return; }   /* 사용자 12-15 13:00 '안전한 선에서 최대한 빠르게' — 손 멈춤 1.2초 · 치는 중 3초마다 */
    E.drT = setTimeout(function () { E.drFirst = 0; draftNow(); }, Math.min(1200, 3000 - (t - E.drFirst)));
  }
  function draftNow() { clearTimeout(E && E.drT); if (!E || !E.doc || E.ro || !A.draftPut) return Promise.resolve(false); flush(); var x = E.doc; if (!unsaved(x) && !x._uns) { E.drSaving = false; E.drPend = false; var m0 = A.drMeta && A.drMeta(x.id); if (m0 && m0.mine && A.draftDel) A.draftDel(x, true); return Promise.resolve(true); }   /* 12-15 고친 걸 다시 원래대로 되돌리면 남아 있던 자동 저장도 지움 */ E.drPend = false; E.drSaving = true; drUi(); var e0 = E; return A.draftPut(x).then(function (ok) { if (E && E === e0) { E.drSaving = !!E.drPend || (!ok && !!x._uns && !x._drFail); if (ok) { E.drOkAt = Date.now(); drFlash(); } dbx(); dotsSync(); } return ok; }   /* 다시 보내는 중(2 · 5 · 10초)이면 '저장하는 중…' 그대로 */, function (er) { if (E && E === e0) { E.drSaving = false; dbx(); } throw er; }); }
  function drFlash() { var bx = d.querySelector("#oeDbx .oe-dbx.dr"); if (!bx) return; bx.classList.add("ok"); clearTimeout(E.drFl); E.drFl = setTimeout(function () { bx.classList.remove("ok"); }, 1200); }   /* #496 초록 점 1.2초 */
  /* 12-15 사용자 '업무가 없는데 업로드 안 한 업무가 있다고 뜸' — 이 편집 화면 목록에 보이는 세부 업무만(이 파트 · 있는 업무 안). 다른 파트 것 · 업무가 지워져 목록에 없는 것은 묻지 않음 */
  function inView(x) { if (!E || !x || x.team !== E.team) return false; var gs = myGroups(); for (var i = 0; i < gs.length; i++) if (gs[i].id === x.gid) return true; return false; }
  function saveList() { var cur0 = E && E.doc; return pendingDocs().filter(function (x) { if (!inView(x)) return false; var m = A.drMeta ? A.drMeta(x.id) : null; return x === cur0 || x._mine || x._uns || (m && m.mine) || (!m && !x._drAt); }); }   /* ⑦ 지금 보는 것 + 내가 고친 것(남이 고쳐 놓고 내가 안 연 것은 그대로) */
  /* p = 떠나면서 보내는 자동 저장. 관문은 자동 저장을 받으면 잠금을 다시 거니까, 그게 끝난 뒤에 풀어야 함(먼저 풀면 다른 관리자에게 한동안 '고치는 중'으로 남음) */
  function lockFree(p) {
    if (!E) return; clearInterval(E.lkT); clearInterval(E.roT); clearTimeout(E.drT);
    if (E.hold && A.lockOp) { var x = docById(E.hold) || { id: E.hold, team: E.team }, go = function () { if (E && E.doc && E.doc.id === x.id && !E.ro && p) return; A.lockOp(x, "free"); }; if (p && p.then) p.then(go, go); else go(); }
    E.hold = null;
  }
  function lockFor(doc) {
    if (!E || !doc || E.repaging || !A.lockOp || !(A.drOn && A.drOn())) return;
    var id = doc.id;
    A.lockOp(doc, "hold").then(function (r) {
      if (!E || !E.doc || E.doc.id !== id) { if (r && r.held) A.lockOp(doc, "free"); return; }
      if (r && r.ok && !r.held && r.by) return roOn(r.by);
      if (r && r.held) { E.hold = id; clearInterval(E.lkT); E.lkT = setInterval(beat, 30000); }
      if (E.ro) roOff();
      if (A.unsent && doc._uns) { A.othSet(id, A.othGet(id) || 1); other(); }   /* 못 보낸 글이 있는데 다른 창이 그 사이 고쳤는지 */
      var b0 = A.body(doc);
      if (!E.touched && A.draftPull) A.draftPull(null, id).then(function (ids) {
        if (E && E.doc === doc && E.touched && ids.indexOf(id) > -1 && doc._pgWas && doc.pages !== doc._pgWas) doc.pages = doc._pgWas;   /* 12-30 받는 사이에 이미 고치기 시작했으면 화면의 쪽 · 사진을 그대로(받은 것으로 갈면 사진이 화면과 다른 쪽 · 자리로 저장될 수 있음) */
        if (E && E.doc && E.doc.id === id) ancMiss();
        if (E && E.doc && E.doc.id === id && !E.touched && ids.indexOf(id) > -1) { if (A.body(E.doc) !== b0) drawKeep(function () { head(); reflow(); }); else head(); }   /* #551 ③ 받은 내용이 같으면 다시 안 그림 · 다르면 보던 자리 그대로 */ if (E) { saveSync(); dotsSync(); }   /* 남이 고친 글을 받아오면 [업로드] 버튼도 같이(보드 OB-Draft-States 둘째 칸) */ });
    });
  }
  /* ⛔ 12-23 같은 사번의 다른 창 · 다른 PC에서 이 세부 업무를 고쳤을 때 — 돌려주는 값 = 이 창의 글을 보내도 되는지 */
  var OTHP = null;
  function other() {
    if (OTHP) return OTHP; if (!E || !E.doc || (E.ro && !E.ro.free)) return Promise.resolve(true);
    var x = E.doc, e0 = E, deep = A.othGet(x.id) === "deep"; clearTimeout(E.othT);
    var here = function () { return E === e0 && E.doc === x; };
    OTHP = A.latest(x, deep || !!A.othGet(x.id)).then(function (L) {
      if (!here()) return false;
      if (!L) { A.othSet(x.id, ""); return true; }
      if (PTR || E.comp) { E.othT = setTimeout(function () { other().then(function (v) { if (v === true && here()) draftNow(); }); }, 600); return false; }   /* 끌어 고르는 중 · 한글 조합 중이면 잠깐 뒤 */
      flush();
      var tmp = { pages: L.o.pages, title: L.o.title, desc: L.o.desc, cv: x.cv, cover: L.o.cover, owners: L.o.owners, owner: L.o.owner, rank: L.o.rank, tel: L.o.tel };
      if (A.body(tmp) === A.body(x)) { A.keepMine(x, L); delete x._uns; A.synSet(x); return true; }   /* 글이 같으면 그대로 */
      if (!A.unsent(x)) { if (A.takeLatest(x, L)) { othShow(); A.H.toast(L.own ? "다른 창에서 고친 글을 받아 왔어요" : pro(L.by) + iga(pro(L.by)) + " 고친 글을 받아 왔어요"); } return false; }
      if (L.k === "u" && !L.own) { A.othSet(x.id, ""); return true; }   /* 다른 사람이 먼저 업로드 = 업로드할 때 묻는 창(#362 · #474) 그대로 */
      A.othSet(x.id, "ask"); othAsk(x, L); return false;
    }).catch(function (e) { try { console.error("다른 창 확인 실패", e && (e.stack || e)); } catch (z) {} return "net"; }).then(function (v) { OTHP = null; return v; });
    return OTHP;
  }
  function othShow() {   /* 받은 글로 다시 그림 — 보던 자리 그대로 */
    clearTimeout(E.drT); E.touched = false; E.selId = null; E.drPend = E.drSaving = false; drawKeep(function () { head(); reflow(); });
    E.hist = [snap()]; E.hi = 0; undoBtns(); E.peak = { s: E.hist[0], n: E.hist[0].length, p: flows().length, srcs: E.srcs };
    crumb(); drawDocs(); drawThumbs(true); SV.st = "saved"; saveSync(); dotsSync(); dbx();
  }
  function othAsk(x, L) {
    var n = function (z) { return isC(x) ? "소개 " + String((z.cover || {}).desc || "").length + "자 · 사진 " + ((z.cover || {}).pics || []).length + "장" : (z.pages || []).length + "쪽"; }, done = false, own = !!L.own, who = own ? "다른 창" : pro(L.by);
    var pick = function (mine) {
      if (done || !E || E.doc !== x) return; done = true;
      if (mine) { A.keepMine(x, L).then(function () { draftNow(); }); return; }
      flush(); var was = A.takeLatest(x, L); othShow(); if (!was) return;
      A.H.toastAct(own ? "다른 창의 글로 바꿨어요" : "새로 고친 글로 바꿨어요", function () { if (!E || E.doc !== x) return; Object.keys(was).forEach(function (k) { if (was[k] === undefined) delete x[k]; else x[k] = was[k]; }); x._uns = true; othShow(); dirty(); }, 8000);
    };
    var mb = qDlg({ cls: "oe-cf", icon: IC.info, title: own ? "다른 창에서도<br>이 업무를 고쳤어요" : esc(who) + iga(who) + "<br>이 업무를 고쳤어요", raw: true, desc: "남길 글을 골라 주세요.<br>고르기 전에는 저장하지 않아요.<br><br>" + esc(who) + " <b>" + n(L.o) + "</b>" + (L.at ? " · " + vday(L.at) : "") + "<br>이 창 <b>" + n(x) + "</b>", no: own ? "다른 창의 글" : "새로 고친 글", ok: "이 창의 글", onNo: function () { pick(false); }, onOk: function () { pick(true); } });
    setTimeout(function () { if (mb && mb.querySelector(".oe-cf")) { mb.tabIndex = -1; mb.style.outline = "none"; mb.focus({ preventScroll: true }); } }, 60);   /* 치던 중에 떠도 Enter · Space로 잘못 골라지지 않게 */
    /* 고르지 않고 닫으면(Esc · 바깥) 다시 물음 — 그 사이 아무것도 안 보냄 */
    var iv = setInterval(function () { if (done || !E || E.doc !== x) { clearInterval(iv); if (!done) A.othSet(x.id, 1); return; } if (!mb || !mb.querySelector(".oe-cf")) { clearInterval(iv); setTimeout(function () { if (!done && E && E.doc === x) othAsk(x, L); }, 400); } }, 500);
  }
  function beat() { if (!E || !E.doc || !E.hold) return; var x = E.doc; A.lockOp(x, "hold").then(function (r) { if (E && E.doc === x && r && r.ok && !r.held && r.by) { draftNow(); roOn(r.by); } }); }
  function setRo(on) { var wd = d.querySelector("#oePgs .wcd"); if (wd) { wd.readOnly = !!on; covSync(WC.L); if (on) covSel([]); } flows().forEach(function (f) { f.setAttribute("contenteditable", on ? "false" : "true"); }); }
  function avatar() { return '<span class="oe-av" aria-hidden="true">' + svg('<circle cx="12" cy="8.5" r="3.6"/><path d="M5 20c1.2-3.6 3.9-5.5 7-5.5s5.8 1.9 7 5.5"/>', 17, 2.3) + '<i></i></span>'; }   /* 동그라미에 이름 글자는 안 넣음(사용자 12-15) */
  function roBar() {
    var pg = d.getElementById("oePgs"); if (!pg) return; var bar = d.getElementById("oeRoBar");
    if (!E.ro) { if (bar) bar.remove(); return; }
    if (!bar) { bar = d.createElement("div"); bar.id = "oeRoBar"; bar.className = "oe-robar"; bar.setAttribute("role", "status"); pg.parentNode.insertBefore(bar, pg); setTimeout(function () { mv(bar, [{ opacity: 0, transform: "translateY(-8px)" }, { opacity: 1, transform: "none" }], 300); }, 0); }   /* 39 띠 0.3 */
    bar.classList.toggle("free", !!E.ro.free);
    bar.innerHTML = E.ro.free ? '<span class="tx"><b>지금은 아무도 고치지 않아요.</b></span><button type="button" class="ob-btn ob-b1 go" data-oe="lockgo">' + svg(IC.pen, 15, 2.4) + '고치기</button>'
      : avatar(E.ro.by) + '<span class="tx"><b>' + esc(pro(E.ro.by)) + iga(pro(E.ro.by)) + ' 지금 이 ' + (isC() ? '업무 표지' : '세부 업무') + '를 고치고 있어요.</b> 보기만 할 수 있어요.</span>';
  }
  function roOn(by) {
    if (!E || !E.doc) return;
    var first = !E.ro; E.ro = { by: by, free: false }; E.hold = null; clearInterval(E.lkT); clearTimeout(E.drT);
    var ed = d.getElementById("obEd"); if (ed) ed.classList.add("oe-ro"); setRo(true); mtHide(); bselSet(null); popClose(); if (E.selId) { E.selId = null; imgPaint(); }
    roBar(); saveSync(); dbx();
    clearInterval(E.roT); E.roT = setInterval(roPoll, A.rtOn && A.rtOn() ? 4000 : 1000);   /* #398 ② 실시간이 켜져 있으면 바뀜 알림으로 바로 받고, 이건 안전망 */
    if (first) roPull();
  }
  function roPull() {
    var x = E && E.doc; if (!x || !A.draftPull) return Promise.resolve();
    return A.draftPull(null, x.id).then(function (ids) { if (E && E.doc === x && ids.indexOf(x.id) > -1) roShow(); if (E) { dotsSync(); saveSync(); } });
  }
  function roShow() {   /* 보기만 화면에 남이 고친 글을 다시 그림 · 바뀐 자리 노랑 1초(#391 39) */
    var t0 = Array.prototype.map.call(d.querySelectorAll("#oePgs .oe-flow > *"), function (n) { return n.textContent; }); drawKeep(head); if (E.ro) setRo(true);
    Array.prototype.forEach.call(d.querySelectorAll("#oePgs .oe-flow > *"), function (n, k) { if (t0[k] !== n.textContent) mv(n, [{ filter: "drop-shadow(0 0 7px rgba(245,165,36,.95))" }, { filter: "drop-shadow(0 0 0 rgba(245,165,36,0))" }], 1000, { ease: "ease-out" }); });
  }
  function roPoll() {
    var x = E && E.doc; if (!x || !E.ro || E.ro.free) return;
    A.lockOp(x, "peek").then(function (r) {
      if (!E || E.doc !== x || !E.ro) return;
      if (r && r.ok && r.by) { if (r.by !== E.ro.by) { E.ro.by = r.by; roBar(); dbx(); } return roPull(); }
      if (r && r.ok && !r.by) { clearInterval(E.roT); var by = E.ro.by; roPull().then(function () { roFreed(by); }); }
    });
  }
  function roFreed(by) {
    if (!E || !E.ro) return;
    E.ro.free = true; roBar(); dbx();
    qDlg({ icon: IC.ok, title: "이제 고칠 수 있어요", desc: esc(pro(by)) + iga(pro(by)) + " 나갔어요.", no: "닫기", ok: "이어서 고치기", okIc: IC.pen, focusOk: true, onOk: function () { if (E && E.doc) lockFor(E.doc); } });   /* #402 ①ⓒ */
  }
  function roOff() {
    if (!E) return; E.ro = null; clearInterval(E.roT);
    var ed = d.getElementById("obEd"); if (ed) ed.classList.remove("oe-ro"); setRo(false); roBar(); saveSync(); dbx();
  }
  /* ③ 저장 버튼 아래 상자 */
  function dbx() {
    var b = d.getElementById("oeDbx"); if (!b || !E) return;
    var x = E.doc, h = "", st = A.drSt ? A.drSt() : "ok";
    if (x && E.ro && !E.ro.free) h = '<div class="oe-dbx bl"><b>' + esc(pro(E.ro.by)) + iga(pro(E.ro.by)) + ' 지금 고치는 중</b><span><span class="nw">두명이 동시에 작업을 할 수 없어요.</span><br><span class="nw">' + esc(pro(E.ro.by)) + iga(pro(E.ro.by)) + ' 나가면 작업해주세요</span></span></div>';   /* #499 사용자 문구 그대로 */
    else if (x && x._drFail && unsaved(x)) h = '<div class="oe-dbx er"><b>' + svg('<path d="M12 3.5 2.5 20h19z"/><path d="M12 10v4.5M12 17.3h.01"/>', 15, 2.6) + '<span class="tt">저장 안 됨</span></b><span>인터넷 연결이 끊겨서 저장하지 못했어요.<br>쓴 글은 이 컴퓨터에 남아 있으니<br>창을 닫지 마세요.<br>인터넷이 연결되면 저절로 저장돼요.<br>저절로 안 되면<br>위 [다시 저장]을 눌러 주세요.</span></div>';   /* #498 사용자 14:19 문구 · 경고 세모 */   /* #390 ③ 버튼은 맨 위 [저장] 자리 */
    else if (x && unsaved(x) && x._drBy && !x._drMine && !E.touched) h = '<div class="oe-dbx"><b>' + esc(pro(x._drBy)) + iga(pro(x._drBy)) + ' 고친 내용이에요</b><span><span class="nw">' + vday(x._drAt || x.edited) + ' 자동 저장</span> <span class="ub">업로드 전</span><br>이어서 고치거나<br>바로 업로드할 수 있어요.</span><button type="button" class="oe-dbd" data-oe="drdrop">이전 버전으로 돌아가기</button></div>';
    else if (x && unsaved(x)) h = '<div class="oe-dbx dr"><b><span class="tt">자동 저장됨</span><em class="tm"></em></b><span><span class="nw">같은 파트끼리는 볼 수 있지만</span><br><span class="nw">[업로드]를 해야 RC가 볼 수 있어요.</span></span></div>';   /* #496 문구 · 저장 상태는 drUi()가 글자 · 점만 바꿈(상자 크기 그대로) */   /* #402 ② · #437 ② 덩어리째 줄바꿈 · #479 ⑤ 문구(#477 업로드는 고르기 창이라 '지금 연 것만' 줄은 뺌) */
    var cur0 = b.querySelector(".oe-dbx.dr");
    if (cur0 && h.indexOf('oe-dbx dr"') > -1) { drUi(); return; }   /* #496 같은 상자면 다시 그리지 않음(점 · 시각 · 글자만) */
    if (b.innerHTML !== h) { var was0 = b.innerHTML; b.innerHTML = h; if (h && (!was0 || was0.slice(0, 30) !== h.slice(0, 30))) mv(b.firstElementChild, [{ opacity: 0, transform: "translateY(-6px)" }, { opacity: 1, transform: "none" }], 300); }   /* 38 상자 0.3 */
    drUi();
  }
  /* #496 저장 상태 보이기 — 치기 시작 = '저장하는 중…' + 도는 원 → 창구 저장 끝 = '자동 저장됨' + 초록 점 1.2초 → 주황. 오른쪽 끝 시각(방금 · N분 전 · HH:MM) */
  function drAgo(t) { if (!t) return ""; var s0 = (Date.now() - t) / 1000; if (s0 < 60) return "방금"; if (s0 < 3600) return Math.floor(s0 / 60) + "분 전"; var dt = new Date(t); return ("0" + dt.getHours()).slice(-2) + ":" + ("0" + dt.getMinutes()).slice(-2); }
  function drUi() {
    var bx = d.querySelector("#oeDbx .oe-dbx.dr"), er = d.querySelector("#oeDbx .oe-dbx.er"); if (!E) return;
    if (er) { var et = er.querySelector(".tt"); if (et) { var e1 = E.drRetry ? "저장하는 중…" : "저장 안 됨"; if (et.textContent !== e1) et.textContent = e1; } }
    if (!bx) return;
    var tt = bx.querySelector(".tt"), tm = bx.querySelector(".tm"), sv = !!E.drSaving, t1 = sv ? "저장하는 중…" : "자동 저장됨";
    bx.classList.toggle("sv", sv);
    if (tt.textContent !== t1) { tt.textContent = t1; mv(tt, [{ opacity: .35 }, { opacity: 1 }], 160); }
    var at = E.drOkAt || (E.doc && E.doc._drAt ? Date.parse(String(E.doc._drAt).slice(0, 19) + "+09:00") || 0 : 0), a1 = sv ? "" : drAgo(at);
    if (tm.textContent !== a1) tm.textContent = a1;
  }
  setInterval(function () { if (E && E.doc) drUi(); }, 20000);
  /* ⑤ [고친 것 버리기] */
  function drDrop() {
    var x = E && E.doc; if (!x) return;
    var o = A.remoteDoc ? A.remoteDoc(x.id) : null, by = pro(x._drBy || A.me()), at = vday(x._drAt || x.edited);
    var desc = o ? '고친 내용은 지워지고<br>마지막 업로드(v' + (o.ver || 1) + ')로 돌아가요.' : isC(x) ? '고친 내용은 지워지고<br>빈 표지로 돌아가요.' : '고친 내용은 지워지고<br>세부 업무가 없어져요.';
    qDlg({ cls: "oe-del", icon: '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.3h4.3"/>', danger: true, title: "이전 버전으로 돌아갈까요?", desc: desc, no: "취소", ok: "돌아가기", okIc: '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.3h4.3"/>', onOk: dropGo });   /* #403 ② */
    function dropGo() {
      clearTimeout(E.drT);
      A.draftDel(x).then(function () {
        if (!E) return; A.revert(x); E.reverted = false;
        if (isC(x)) { E.touched = false; mount(A.covOf(x.gid), "swap"); dotsSync(); saveSync(); A.H.toast("이전 버전으로 돌아갔어요"); return; }   /* 한 번도 안 올린 표지 = 빈 표지로 */
        var still = A.M.docs.indexOf(x) > -1;
        if (still) { E.touched = false; mount(x, "swap"); } else { E.doc = null; var nx = A.M.docs.filter(function (z) { return z.team === E.team && !z.cv; })[0] || null; mount(nx, "swap"); }
        dotsSync(); saveSync(); A.H.toast("이전 버전으로 돌아갔어요");
      });
    }
  }
  /* 화면의 글 칸 → 초안(쪽마다 글 · 사진 자리는 그대로) */
  function flush() {
    if (!E || !E.doc || E.reverted || isC()) return false;   /* 표지는 고칠 때마다 바로 자료에 넣음(쪽 글 칸이 없음 — 여기서 읽으면 안 됨) */
    var fs = flows(), old = JSON.stringify(E.doc.pages), pages = fs.map(function (f, i) { return pgOf(f, i); });
    var changed = JSON.stringify(pages) !== old;
    if (changed) { var real = !A.samePages || !A.samePages(old, JSON.stringify(pages)); E.doc.pages = pages; if (real) A.touch([E.doc]); }   /* #551 ② 쪽 경계만 달라진 것은 고친 게 아님 */
    return changed;
  }
  function badOf(x) { return !isC(x) && (!(x.title || "").trim() || !ownersOf(x).length); }
  /* #346 · #350 ⑤ [저장] = 노란 점 세부 업무를 모두 자료실에 바로(빈 이름 · 담당자는 빨갛게 — #339 ⑨) */
  function doSave(force, only) {
    if (!E) return Promise.resolve(true);
    if (E.ro && !E.ro.free) return Promise.resolve(false);
    flush(); clearTimeout(E.drT);
    var list = only || (E.doc && unsaved(E.doc) ? [E.doc] : []);   /* #402 ② [업로드] = 지금 연 세부 업무만(나갈 때 창은 고른 것들) */
    if (!list.length) { saveBtn("saved"); dotsSync(); return Promise.resolve(true); }
    if (E.doc && list.indexOf(E.doc) > -1 && !need()) return Promise.resolve(false);
    var bad = list.filter(function (x) { return x !== E.doc && badOf(x); })[0];
    if (bad) { E.fresh = null; mount(bad, "swap"); need(); A.H.toast("'" + (bad.title || "이름 없는 세부 업무") + "'의 빨간 칸을 채워야 업로드할 수 있어요"); return Promise.resolve(false); }
    if (force !== true && E.doc && list.indexOf(E.doc) > -1 && !E.othOk && A.latest) {   /* 업로드 앞에서도 다른 창의 새 글 확인 */
      saveBtn("saving"); A.othSet(E.doc.id, A.othGet(E.doc.id) || 1);
      return other().then(function (go) { if (!E) return false; if (go === false) { SV.st = "dirty"; saveSync(); return false; } E.othOk = true; var p = doSave(force, only); if (E) E.othOk = false; return p; });
    }
    saveBtn("saving");
    return A.publishDocs(list, { force: force === true }).then(function () {
      list.forEach(function (x) { if (A.draftDel) A.draftDel(x, true); });   /* #388 저장하면 작성 중 내용은 지움 */
      if (!E) return true;
      E.fresh = null; saveBtn("saved"); head(); markOff(); dotsSync(); dbx(); mv(d.querySelector("#oeRp .oe-vr"), [{ opacity: 0, transform: "translateY(-6px)" }, { opacity: 1, transform: "none" }], 300); mv(d.querySelector("#oeRp .oe-vr:last-child:not(:first-child)"), [{ opacity: .35 }, { opacity: 1 }], 300);   /* 37 새 줄 0.3 */ if (E.doc) rowRefresh("d", E.doc.id); var nc = d.querySelector("#oeRp .oe-newc"); if (nc) nc.remove();
      var top = A.onTop && A.onTop();   /* #474 ② 다른 창 · 다른 PC에서 내가 올린 것 위에 이어서 */
      A.H.toast(top ? "다른 창에서 올린 v" + top + " 위에 이어서 업로드했어요" : list.length > 1 ? "세부 업무 " + list.length + "개를 업로드했어요. 1~2분 뒤 교육 자료실에 보여요." : "업로드했어요. 1~2분 뒤 교육 자료실에 보여요."); saveTourSoon(); return true;
    }, function (er) {
      if (er && er.conflict && E) { saveBtn("dirty"); return conflictDlg(er.conflict[0]); }
      try { console.error("온보딩북 저장 실패", er && (er.stack || er.message || er)); } catch (e) {}
      if (E) saveBtn("fail");
      A.H.toast(er && er.message === "notoken" ? "저장소에 연결되지 않아 업로드하지 못했어요. 설정에서 연결을 확인해 주세요" : er && er.busy ? "다른 업로드와 겹침 · 잠시 뒤 [다시 업로드]" : "업로드하지 못했어요. 인터넷 연결을 확인하고 [다시 업로드]를 눌러 주세요");
      return false;
    });
  }
  /* #362 ③ 같은 세부 업무를 다른 관리자가 먼저 저장했을 때 */
  function conflictDlg(c) {
    var nm = (c.by || "다른 관리자"), who = c.by ? pro(nm, c.o && c.o.editedRk) : nm;
    return new Promise(function (res) {
      qDlg({ cls: "oe-cf", icon: IC.info, title: esc(who) + iga(who) + " 방금<br>먼저 업로드했어요", raw: true, desc: "그대로 업로드하면 " + esc(who) + iga(who) + "<br>고친 내용 위에 내 것이 덮어써져요.", no: esc(who) + " 것 보기", noIc: IC.eye, ok: "내 것으로 업로드", okIc: IC.up,   /* #403 ④ */
        onNo: function () { if (A.pvOver) A.pvOver(c.o); preview({ doc: c.o, other: true }); res(false); }, onOk: function () { doSave(true).then(res); },
        wire: function (mb) { var b = mb.querySelector("[data-oqx]"); if (b && b.scrollWidth > b.clientWidth + 1) b.innerHTML = svg(IC.eye, 16, 2.2) + "먼저 올린 것 보기"; } });   /* #474 ④ 이름이 길어 잘리면 */
    });
  }
  /* 저장 안 한 내용은 이 브라우저에만 몰래(#346 ⑤ · #350 ⑥ — 다음에 열면 노란 점과 함께 이어서) */
  var kpT = 0;
  function keep() { clearTimeout(kpT); if (!E || !E.doc) return Promise.resolve(true); flush(); saveSync(); if (E.doc) dotSet(E.doc.id, unsaved(E.doc)); return A.save(); }
  function keepSoon() { clearTimeout(kpT); kpT = setTimeout(keep, 1200); }
  /* #350 ⑥ 편집 화면을 나갈 때만(온보딩북 목록 · 다른 관리자 메뉴) 노란 점이 있으면 묻기 */
  function pending() { if (!E) return false; flush(); return saveList().length > 0; }
  /* 12-22 사용자 '[나중에]를 눌러도 자꾸 뜸' → 2번: [나중에]를 누른 그 상태(업무마다 내용 지문)를 이 창에서 기억 — 그 뒤 새로 고친 게 없으면 나갈 때 묻지 않음.
     노란 점 · '업로드 전' 표시는 그대로. 페이지를 새로 열면 다시 한 번 물음 */
  var LATER = {};
  function lvSig(x) { var P = x.pages || [], t = JSON.stringify([x.title || "", x.desc || "", x.cv ? [(x.cover || {}).desc, (x.cover || {}).size, ((x.cover || {}).pics || []).map(cpKey)] : 0, w.OBP && w.OBP.owners ? w.OBP.owners(x) : [x.owner || "", x.rank || "", x.tel || ""], P.map(function (p) { return (p.imgs || []).map(function (m) { return [m.id, m.x, m.y, m.w, m.h, m.wrap]; }); }), [].concat.apply([], P.map(function (p) { return p.blocks || []; }))]), h = 5381;   /* 쪽 나눔이 다시 계산돼 블록이 옆 쪽으로 옮겨진 것은 고친 것으로 안 봄 */ for (var i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) | 0; return t.length + ":" + h; }
  /* #533 [오늘 하루 보지 않기] — 사번마다 오늘 날짜(한국 시간)를 이 브라우저에. 못 쓰면(시크릿 창 등) 이 창이 열려 있는 동안만 기억. 저장 안 됨 안내 · 다른 사람이 먼저 올렸을 때 묻는 창과는 상관없음 */
  var LVH = "";
  function lvDay() { return new Date(Date.now() + 324e5).toISOString().slice(0, 10); }
  function lvKey() { return "ob-lv-hide:" + (((A.H.who && A.H.who()) || {}).sabun || ""); }
  function lvHid() { var t = lvDay(), k = lvKey(); if (LVH === k + t) return true; try { return localStorage.getItem(k) === t; } catch (e) { return false; } }
  function lvHide() { var t = lvDay(), k = lvKey(); LVH = k + t; try { localStorage.setItem(k, t); } catch (e) {} }
  function askLeave(go) {   /* #402 ①ⓐ · #403 ① · #404 나갈 때 — 업로드할 세부 업무만 골라서 */
    if (!pending()) return go();
    if (lvHid() || saveList().every(function (x) { return LATER[x.id] && LATER[x.id] === lvSig(x); })) { draftNow(); keep(); return go(); }
    var L = saveList(), on = L.map(function () { return true; });
    var rows = L.map(function (x, i) { return '<button type="button" class="oe-qr on" data-qi="' + i + '" role="checkbox" aria-checked="true"><span class="ck" aria-hidden="true">' + svg(IC.ok, 12, 3) + '</span><i class="oe-ydot"></i><span class="nm">' + esc(nmX(x) || "이름 없는 세부 업무") + '</span><span class="at">' + esc(vday(x._drAt || x.edited || x.updated)) + '</span></button>'; }).join("");
    var lbl = function () { var n = on.filter(Boolean).length; return n + "개 업로드하고 나가기"; };
    var later = function () { L.forEach(function (x) { LATER[x.id] = lvSig(x); }); draftNow(); keep(); go(); };
    qDlg({ cls: "oe-lvq oe-lvd", icon: IC.info, title: "업로드 안 한 업무가 있어요", desc: "자동 저장 돼서 나가도 유지되지만,<br>업로드를 해야 RC가 볼 수 있어요.<br><span class=\"oe-q3\">(같은 파트끼리는 볼 수 있음)</span>",   /* #497 사용자 문구(#402) 그대로 */
      body: '<p class="oe-qh">업로드할 업무만 골라 주세요</p><div class="oe-ql">' + rows + '</div>', no: "나중에", ok: lbl(), okIc: IC.up,
      onNo: later,   /* 12-22 사용자 '2번' — [나중에] 뒤엔 새로 고치기 전까지 다시 안 물음 */   /* 12-15 '목록으로 돌아갈 때 너무 느림' — 자동 저장은 뒤에서 마저 하고 바로 나감 */
      onOk: function () { var pick = L.filter(function (x, i) { return on[i]; }); doSave(false, pick).then(function (ok) { if (ok) { draftNow(); keep(); go(); } }); },
      wire: function (mb, ob) {
        var hd = d.createElement("button"); hd.type = "button"; hd.className = "oe-qday"; hd.textContent = "오늘 하루 보지 않기"; mb.querySelector(".bt").insertAdjacentElement("afterend", hd);
        hd.addEventListener("click", function () { A.H.modal.close(); lvHide(); later(); });
        mb.querySelector(".oe-ql").addEventListener("click", function (e) {
          var r = e.target.closest("[data-qi]"); if (!r) return; var i = +r.dataset.qi; on[i] = !on[i];
          r.classList.toggle("on", on[i]); r.setAttribute("aria-checked", on[i]);
          if (on[i]) { mv(r.querySelector(".ck"), [{ transform: "scale(.9)" }, { transform: "none" }], 160, { ease: "cubic-bezier(.16,1,.3,1)" }); mv(r.querySelector(".ck svg"), [{ opacity: 0 }, { opacity: 1 }], 120); }
          var n = on.filter(Boolean).length, l = ob.querySelector(".ql"); ob.disabled = !n; l.textContent = lbl(); mv(l, [{ opacity: 0, transform: "translateY(4px)" }, { opacity: 1, transform: "none" }], 160);
        });
      } });
  }
  /* #477 ② [‹ 온보딩북 목록] 줄 고정 — 높이는 --oeHd(왼쪽 · 오른쪽 칸이 그 아래에 붙게), 붙는 순간은 IntersectionObserver(스크롤마다 계산 안 함) */
  var TS = { io: null, ro: null };
  function topStick(ed) {
    if (TS.io) TS.io.disconnect(); if (TS.ro) TS.ro.disconnect(); TS.io = TS.ro = null;
    var tp = ed && ed.querySelector(".oe-top"); if (!tp) return;
    var top = parseFloat(ed.style.getPropertyValue("--oeTop")) || 0;
    var put = function () { ed.style.setProperty("--oeHd", tp.offsetHeight + "px"); };
    put();
    /* #508 ③ 붙는 칸 위치는 처음 한 번만 — 왼쪽 · 쪽 목록 · 오른쪽 칸이 처음 놓인 자리 = 붙는 자리(스크롤해도 0px도 안 움직임) ·
       #538 · #539 높이는 재지 않고 화면 아래 16까지(편집 중에는 페이지 아래 여백을 없애서 맨 아래까지 내려도 안 밀림) */
    var pn = ed.querySelector(".oe-dl") || ed.querySelector(".oe-cv"), sy = w.scrollY || 0; pn.style.position = "static"; var nat = pn.getBoundingClientRect().top + sy; pn.style.position = "";
    var st = Math.max(Math.round(nat), Math.round(top + tp.offsetHeight + 4));
    ed.style.setProperty("--oeSt", st + "px"); if (w.ResizeObserver) { TS.ro = new ResizeObserver(put); TS.ro.observe(tp); }
    if (w.IntersectionObserver) { TS.io = new IntersectionObserver(function (es) { es.forEach(function (e) { tp.classList.toggle("stuck", e.intersectionRatio < 1 && e.boundingClientRect.top < top + 2); }); }, { rootMargin: "-" + (top + 1) + "px 0px 0px 0px", threshold: [1] }); TS.io.observe(tp); }
  }
  /* #477 ① [업로드] · Ctrl+S — 업로드 안 한 업무가 지금 연 것 하나뿐이면 바로, 둘 이상이면 골라서(나갈 때 창과 같은 모양) */
  function askUpload() {
    if (!E) return Promise.resolve(true);
    if (E.ro && !E.ro.free) return Promise.resolve(false);
    flush();
    var L = saveList(), cur0 = E.doc;
    if (L.length < 2) return doSave();
    if (cur0 && L.indexOf(cur0) > 0) { L.splice(L.indexOf(cur0), 1); L.unshift(cur0); }
    var on = L.map(function () { return true; });
    var rows = L.map(function (x, i) { var g = grpById(x.gid);
      return '<button type="button" class="oe-qr on" data-qi="' + i + '" role="checkbox" aria-checked="true"><span class="ck" aria-hidden="true">' + svg(IC.ok, 12, 3) + '</span><i class="oe-ydot"></i><span class="nm"><span class="t">' + esc(nmX(x) || "이름 없는 세부 업무") + '</span>' + (g && g.name ? '<span class="gp">' + esc(g.name) + '</span>' : '') + '</span>' + (x === cur0 ? '<span class="oe-qnow">현재 페이지</span>' : '') + '<span class="at">' + esc(vday(x._drAt || x.edited || x.updated)) + '</span></button>'; }).join("");
    var lbl = function () { return on.filter(Boolean).length + "개 업로드"; };
    return new Promise(function (res) {
      qDlg({ cls: "oe-lvq oe-upq", icon: IC.info, title: "업로드할 업무를 골라 주세요", desc: "고른 업무만 교육 자료실에 올라가요.", focusOk: true,
        body: '<div class="oe-qhr"><p class="oe-qh">업로드 안 한 업무 ' + L.length + '개</p><button type="button" class="oe-qall" data-qall>전체 해제</button></div><div class="oe-ql">' + rows + '</div>', no: "취소", ok: lbl(), okIc: IC.up,
        onNo: function () { res(false); },
        onOk: function () { var pick = L.filter(function (x, i) { return on[i]; }); if (!pick.length) return res(false); doSave(false, pick).then(res); },
        wire: function (mb, ob) {
          var all = mb.querySelector("[data-qall]");
          function sync(anim) { var n = on.filter(Boolean).length, l = ob.querySelector(".ql"); ob.disabled = !n; l.textContent = lbl(); all.textContent = n === on.length ? "전체 해제" : "전체 선택";
            if (anim) mv(l, [{ opacity: 0, transform: "translateY(4px)" }, { opacity: 1, transform: "none" }], 160); }
          function set(r, i, v) { on[i] = v; r.classList.toggle("on", v); r.setAttribute("aria-checked", v);
            if (v) { mv(r.querySelector(".ck"), [{ transform: "scale(.9)" }, { transform: "none" }], 160, { ease: "cubic-bezier(.16,1,.3,1)" }); mv(r.querySelector(".ck svg"), [{ opacity: 0 }, { opacity: 1 }], 120); } }
          mb.querySelector(".oe-ql").addEventListener("click", function (e) { var r = e.target.closest("[data-qi]"); if (!r) return; var i = +r.dataset.qi; set(r, i, !on[i]); sync(true); });
          all.addEventListener("click", function () { var v = on.filter(Boolean).length !== on.length; mb.querySelectorAll("[data-qi]").forEach(function (r) { var i = +r.dataset.qi; if (on[i] !== v) set(r, i, v); }); sync(true); });
          /* Enter = 업로드 · Esc = 취소 (체크 줄에 손이 있어도) */
          mb.addEventListener("keydown", function (e) {
            if (e.key === "Enter" && !e.isComposing && !e.target.closest("[data-qall]")) { e.preventDefault(); e.stopPropagation(); if (!ob.disabled) ob.click(); }
            else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); mb.querySelector("[data-oqx]").click(); }
          });
        } });
    });
  }
  function head() {   /* 저장 카드: 비공개 칩 · 수정/등록 · 작은 카드 */
    if (!E || !E.doc) return;
    var c = d.getElementById("oeChip"); if (c) c.innerHTML = offTag();
    var wh = d.getElementById("oeWho"); if (wh) wh.innerHTML = whoHtml();
    mini();
  }
  function snap() {   /* 글 + 사진 자리(사진 내용 data: 주소는 E.srcs에 따로 — 기록이 커지지 않게) */
    if (isC()) return covSnap();
    E.srcs = E.srcs || {};
    var im = E.doc.pages.map(function (pg) { return (pg.imgs || []).map(function (m) { var c = {}; for (var k in m) c[k] = m[k]; if (c.src) { E.srcs[c.id] = c.src; c.src = "#"; } return c; }); });
    var bk = flows().map(brkAt); return JSON.stringify(bk.some(Boolean) ? { b: flows().map(parseFlow), i: im, k: bk } : { b: flows().map(parseFlow), i: im });
  }
  function commit() {
    var s = snap(); if (E.hist[E.hi] === s) return;
    E.hist = E.hist.slice(0, E.hi + 1); E.hist.push(s); if (E.hist.length > 120) E.hist.shift(); E.hi = E.hist.length - 1; undoBtns();
    shrinkCheck(s);
  }
  /* 12-22 사용자 '앞으로 이런 일 없게' — 세일즈온 4쪽이 한순간 1쪽이 돼 자동 저장된 일. 한 번에(0.5초 안) 내용이 절반 넘게 줄면
     바로 앞 내용(E.peak)을 기억해 두고 [되돌리기]를 크게 띄움. 조금씩 지우는 건 그대로(peak가 따라감). 창구도 줄기 전 작성본을 따로 보관(v71) */
  function shrinkCheck(s) {
    if (!E || !E.doc || isC()) return;
    var n = s.length, pg = flows().length, pk = E.peak;
    if (!pk || n >= pk.n * 0.6 || pk.n < 2500) { E.peak = { s: s, n: n, p: pg, srcs: E.srcs }; return; }
    if (pk.warned) return;
    pk.warned = true;
    var t = d.getElementById("toast"); if (!t) return;
    t.innerHTML = '<span class="t-m">내용이 한 번에 많이 줄었어요' + (pk.p > pg ? '(' + pk.p + '쪽 → ' + pg + '쪽)' : '') + '. 실수라면 되돌리세요.</span><button type="button" class="t-undo" data-sk="back">되돌리기</button><button type="button" class="t-undo" data-sk="keep">괜찮아요</button>';
    t.classList.add("show", "act"); clearTimeout(E.tuT); E.tuT = setTimeout(function () { t.classList.remove("show"); }, 20000);
    t.querySelector('[data-sk="back"]').addEventListener("click", function () { clearTimeout(E.tuT); t.classList.remove("show"); if (!E) return; var keep = pk.s; E.srcs = E.srcs || {}; Object.keys(pk.srcs || {}).forEach(function (k) { if (!E.srcs[k]) E.srcs[k] = pk.srcs[k]; }); restore(keep); commit(); E.peak = { s: keep, n: keep.length, p: flows().length, srcs: E.srcs }; draftNow(); A.H.toast("줄기 전 내용으로 되돌렸어요"); });
    t.querySelector('[data-sk="keep"]').addEventListener("click", function () { clearTimeout(E.tuT); t.classList.remove("show"); if (E) E.peak = { s: snap(), n: snap().length, p: flows().length, srcs: E.srcs }; });
  }
  var cmT = 0; function commitSoon() { clearTimeout(cmT); cmT = setTimeout(commit, 500); }
  function undoBtns() { var u = d.querySelector('[data-cmd="undo"]'), r = d.querySelector('[data-cmd="redo"]'); if (u) u.disabled = E.hi <= 0; if (r) r.disabled = E.hi >= E.hist.length - 1; }
  function restore(s, quiet) {   /* quiet = #584 끌다가 제자리에 놓음: 내용이 그대로라 고친 것 표시를 하지 않음 */
    if (isC()) return covBack(s);
    var o = JSON.parse(s), bl = o.b || o, ims = o.i || [], ci = E.cur || 0;
    imgSel(null);
    E.doc.pages = bl.map(function (b, i) { var pq = { blocks: b, imgs: (ims[i] || []).map(function (m) { if (m.src === "#") m.src = (E.srcs || {})[m.id]; return m; }) }; if (o.k && o.k[i]) pq.brk = true; return pq; });
    if (!E.doc.pages.length) E.doc.pages = [{ blocks: [], imgs: [] }];
    drawPages(); var f = flows()[Math.min(ci, flows().length - 1)], cb = E.caretBack;
    if (cb && cb.s === s && flows()[cb.pi] && flows()[cb.pi].children[cb.bi]) caretSet(flows()[cb.pi].children[cb.bi], cb.off); else if (f) caretIn(f.lastElementChild || f, true);
    reflow(); if (!quiet) dirty(); undoBtns();
  }
  function undo() { clearTimeout(cmT); commit(); if (E.hi > 0) { E.hi--; restore(E.hist[E.hi]); } }
  function redo() { if (E.hi < E.hist.length - 1) { E.hi++; restore(E.hist[E.hi]); } }
  function changed(structural) { if (E.xsIn) { E.xsDirty = true; return; }   /* #583 쪽마다 명령을 돌리는 동안은 끝에 한 번 */
    if (w.OBP.liBold) w.OBP.liBold(d.getElementById("oePgs")); dirty(); E.ancLive = true; if (ancSync() && !structural) { clearTimeout(rfT); rfT = 0; reflow(); commitSoon(); drawThumbs(true); if (E.bsel) setTimeout(bsPlace, 0); return; }   /* #582 사진이 움직였으면 쪽 넘김도 바로 */
    if (structural) { clearTimeout(rfT); rfT = 0; reflow(); commit(); } else { commitSoon(); reflowSoon(); } drawThumbs(true); if (E.bsel) setTimeout(bsPlace, 0); }
  var rfR = 0; function reflowNow() { if (rfR || !rfT) return; rfR = requestAnimationFrame(function () { rfR = 0; if (!E || !E.doc || E.comp || !rfT) return; clearTimeout(rfT); rfT = 0; reflow(); }); }
  var rfT = 0; function reflowSoon() { clearTimeout(rfT); rfT = 0; rfT = setTimeout(function () { rfT = 0; if (!E.comp) reflow(); }, 120); }

  /* ---------- 글 다듬기(브라우저가 만든 div · 이름 없는 p 등을 쪽 모양으로) ---------- */
  function normalize(fl) {
    if (!fl) return;
    var r = sel(), keep = r ? { n: r.startContainer, o: r.startOffset } : null;
    Array.prototype.slice.call(fl.childNodes).forEach(function (c) {
      if (c.nodeType === 3) { if (!c.textContent.trim()) { if (!c.textContent.length) c.remove(); return; } var p = newP(""); p.innerHTML = ""; fl.insertBefore(p, c); p.appendChild(c); return; }
      if (c.nodeType !== 1) { c.remove(); return; }
      var t = c.tagName;
      if (c.classList.contains("ob-shim")) return;
      if (t === "BR") { c.remove(); return; }
      if (t === "P") { if (!c.classList.contains("ob-p")) c.classList.add("ob-p"); return; }
      if (t === "H3") { c.classList.add("ob-h"); return; }
      if (t === "UL") { c.classList.add("ob-ul"); return; }
      if (t === "OL") { c.classList.add("ob-ol"); return; }
      if (t === "TABLE") { c.classList.add("ob-tbl"); return; }
      if (t === "HR") { c.classList.add("ob-hr"); c.setAttribute("contenteditable", "false"); return; }
      if (c.classList.contains("ob-call") || c.classList.contains("ob-path")) return;
      var np = newP(""); np.innerHTML = ""; while (c.firstChild) np.appendChild(c.firstChild); if (!np.firstChild) np.innerHTML = "<br>"; c.replaceWith(np);
    });
    if (!fl.children.length || !Array.prototype.some.call(fl.children, function (c) { return !c.classList.contains("ob-shim"); })) fl.appendChild(newP());
    if (keep && keep.n.isConnected) { try { var nr = d.createRange(); nr.setStart(keep.n, keep.o); nr.collapse(true); var s = w.getSelection(); s.removeAllRanges(); s.addRange(nr); } catch (e) {} }
  }

  /* ---------- 블록 바꾸기 · 넣기 ---------- */
  function cur() { var r = sel(); if (!r) return null; var f = flowOf(r.startContainer); if (!f || !E || !d.getElementById("obEd").contains(f)) return null; return { r: r, f: f, b: blockOf(r.startContainer) }; }
  function retag(b, tag, cls) {
    var off = caretOff(b), n = d.createElement(tag); n.className = cls + (alOf(b) === "c" ? " ob-al-c" : alOf(b) === "r" ? " ob-al-r" : "");
    while (b.firstChild) n.appendChild(b.firstChild); if (!n.firstChild) n.innerHTML = "<br>";
    b.replaceWith(n); caretSet(n, off); return n;
  }
  function setType(kind) {
    var c = cur(); if (!c || !c.b) return;
    var b = c.b;
    if (b.tagName === "UL" || b.tagName === "OL") { var li = (c.r.startContainer.nodeType === 1 ? c.r.startContainer : c.r.startContainer.parentNode).closest("li"); if (li) { unlist(b, li, kind === "h" ? "h3" : "p"); changed(true); } return; }
    if (b.tagName !== "P" && b.tagName !== "H3") return;
    if (kind === "h" && b.tagName !== "H3") retag(b, "h3", "ob-h");
    if (kind === "p" && b.tagName !== "P") retag(b, "p", "ob-p");
    changed(true); tbState();
  }
  function align(a) {
    var c = cur(), cell = c && (c.r.startContainer.nodeType === 1 ? c.r.startContainer : c.r.startContainer.parentNode).closest("td, th");
    if (cell && c.f.contains(cell)) {   /* #383 ③ 표 칸 정렬 — 기본 가운데, 왼쪽 · 오른쪽은 칸에 표시 */
      cell.classList.remove("ob-al-l", "ob-al-c", "ob-al-r"); if (!a || a === "l") cell.classList.add("ob-al-l"); if (a === "r") cell.classList.add("ob-al-r");
      if (!cell.className) cell.removeAttribute("class"); changed(true); tbState(); return;
    }
    if (!c || !c.b || !/^(P|H3)$/.test(c.b.tagName)) { A.H.toast("정렬은 제목 · 본문 줄 · 표 칸에서 쓸 수 있어요"); return; }
    c.b.classList.remove("ob-al-c", "ob-al-r"); if (a === "c") c.b.classList.add("ob-al-c"); if (a === "r") c.b.classList.add("ob-al-r");
    changed(true); tbState();
  }
  /* 목록 한 줄을 목록 밖으로(본문/제목) — 뒤에 남은 줄은 새 목록으로 */
  function unlist(list, li, tag) {
    var top = li.parentNode === list ? li : null; if (!top) { outdent(li); return; }
    var after = [], n = li.nextElementSibling; while (n) { after.push(n); n = n.nextElementSibling; }
    var p = d.createElement(tag || "p"); p.className = tag === "h3" ? "ob-h" : "ob-p";
    Array.prototype.slice.call(li.childNodes).forEach(function (c) { if (c.nodeType === 1 && (c.tagName === "UL" || c.tagName === "OL")) after.unshift.apply(after, Array.prototype.slice.call(c.children)); else p.appendChild(c); });
    if (!p.firstChild) p.innerHTML = "<br>";
    list.parentNode.insertBefore(p, list.nextSibling);
    if (after.length) { var nl = d.createElement(list.tagName); nl.className = list.className; if (list.tagName === "OL") { var idx = Array.prototype.indexOf.call(list.children, li), st0 = +list.getAttribute("start") || 1; if (st0 + idx + 1 > 1) nl.setAttribute("start", st0 + idx + 1); } after.forEach(function (x) { nl.appendChild(x); }); p.parentNode.insertBefore(nl, p.nextSibling); }   /* #510 ④ 아래 남은 항목은 번호 이어 가기 */
    li.remove(); if (!list.children.length) list.remove();
    caretIn(p, true);
  }
  function toList(kind) {
    var c = cur(); if (!c || !c.b) return;
    var b = c.b, tag = kind === "ul" ? "UL" : "OL";
    if (b.tagName === "UL" || b.tagName === "OL") {
      if (b.tagName === tag) { var li = (c.r.startContainer.nodeType === 1 ? c.r.startContainer : c.r.startContainer.parentNode).closest("li"); if (li) unlist(b, li); }
      else { var off = caretOff(b), nl = d.createElement(tag); nl.className = kind === "ul" ? "ob-ul" : "ob-ol"; while (b.firstChild) nl.appendChild(b.firstChild); b.replaceWith(nl); caretSet(nl, off); }
      changed(true); tbState(); return;
    }
    if (b.tagName !== "P" && b.tagName !== "H3") return;
    var o2 = caretOff(b), l = d.createElement(tag); l.className = kind === "ul" ? "ob-ul" : "ob-ol";
    var item = d.createElement("li"); while (b.firstChild) item.appendChild(b.firstChild); if (!item.firstChild) item.innerHTML = "<br>";
    l.appendChild(item); b.replaceWith(l); caretSet(item, o2); changed(true); tbState();
  }
  function indent(li) {
    var prev = li.previousElementSibling, list = li.parentNode; if (!prev) return;
    var depth = 0, p = li; while (p && !p.classList.contains("oe-flow")) { if (p.tagName === "UL" || p.tagName === "OL") depth++; p = p.parentNode; }
    if (depth >= 3) return;   /* 최대 3단계 */
    var off = caretOff(li), sub = prev.lastElementChild && /^(UL|OL)$/.test(prev.lastElementChild.tagName) ? prev.lastElementChild : null;
    if (!sub) { sub = d.createElement(list.tagName); prev.appendChild(sub); }
    sub.appendChild(li); caretSet(li, off);
  }
  /* #351 글이 있는 목록 줄 맨 끝에서 Tab = 그 줄 아래에 한 단계 들어간 빈 하위 줄(지금 줄은 그대로) · 3단계면 아무 일 없음 */
  function subLine(li) {
    var own = li.cloneNode(true); Array.prototype.forEach.call(own.querySelectorAll(":scope > ul, :scope > ol"), function (x) { x.remove(); });
    var txt = own.textContent.replace(/\u200b/g, ""), off = caretOff(li);
    if (!txt.trim() || off == null || off < txt.length) return false;
    var depth = 0, p = li; while (p && !p.classList.contains("oe-flow")) { if (p.tagName === "UL" || p.tagName === "OL") depth++; p = p.parentNode; }
    if (depth >= 3) return true;
    clearTimeout(cmT); commit();   /* 되돌리기 한 번이면 하위 줄만 없어지고 커서가 원래 자리로 */
    var top = blockOf(li), fl = flowOf(li); E.caretBack = { s: E.hist[E.hi], pi: flows().indexOf(fl), bi: Array.prototype.indexOf.call(fl.children, top), off: caretOff(top) };
    var sub = li.querySelector(":scope > ul, :scope > ol"), nl = d.createElement("li"); nl.innerHTML = "<br>";
    if (sub) sub.insertBefore(nl, sub.firstChild); else { sub = d.createElement(li.parentNode.tagName); li.appendChild(sub); sub.appendChild(nl); }
    caretIn(nl, false);
    return true;
  }
  function outdent(li) {
    var list = li.parentNode, pli = list.parentNode;
    if (!pli || pli.tagName !== "LI") { unlist(list, li); return; }
    var off = caretOff(li), after = [], n = li.nextElementSibling; while (n) { after.push(n); n = n.nextElementSibling; }
    if (after.length) { var sub = li.querySelector(":scope > ul, :scope > ol"); if (!sub) { sub = d.createElement(list.tagName); li.appendChild(sub); } after.forEach(function (x) { sub.appendChild(x); }); }
    pli.parentNode.insertBefore(li, pli.nextSibling); if (!list.children.length) list.remove();
    caretSet(li, off);
  }
  function insertBlock(el, focusEl) {
    var c = cur() || E.lastPos && { f: E.lastPos.f, b: E.lastPos.b && E.lastPos.b.isConnected ? E.lastPos.b : null };
    var f = c && c.f || flows()[E.cur || 0];
    var b = c && c.b;
    if (b && b.tagName === "P" && !b.textContent.trim() && !b.querySelector("img")) { b.replaceWith(el); }
    else if (b) b.parentNode.insertBefore(el, b.nextSibling);
    else f.appendChild(el);
    var after = el.nextElementSibling; if (!after || after.classList.contains("ob-shim")) { after = newP(); el.parentNode.insertBefore(after, el.nextSibling); }
    caretIn(focusEl || after, false);
    mv(el, [{ opacity: 0, transform: "translateY(6px) scale(.98)" }, { opacity: 1, transform: "none" }], 320);   /* 33 블록 넣기 0.32 */
    changed(true);
  }
  function tableHtml(r, c) {
    var h = '<tbody>'; for (var i = 0; i < r; i++) { h += '<tr>'; for (var j = 0; j < c; j++) h += i === 0 ? '<th><br></th>' : '<td><br></td>'; h += '</tr>'; } return h + '</tbody>';
  }
  function insTable(r, c) { var t = d.createElement("table"); t.className = "ob-tbl"; t.innerHTML = tableHtml(r, c); insertBlock(t, t.querySelector("th")); }
  function insCall() { var t = d.createElement("div"); t.innerHTML = editHtml({ t: "call", title: "", html: "" }); var el = t.firstElementChild; insertBlock(el, el.querySelector(".ct")); }
  /* #365 ③ 경로 상자 › = 글자가 아니라 따로 된 표시(양쪽 6px) — > 앞뒤 띄어쓰기는 지움 · › 바로 뒤에서 Backspace = › 지움 */
  /* #384 ② 경로 상자 = 단계마다 흰 칸(.ob-ps) + 사이 굵은 파란 꺾쇠(.gt — 글은 숨은 '›', 저장 · 읽기용) */
  var CHEV = '<svg class="ob-ic" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5.5l6.5 6.5L9 18.5"/></svg>';
  var GT = '<span class="gt" contenteditable="false">' + CHEV + '<i>›</i></span>';
  function pathSteps(px) {   /* 단계 글 + 커서(몇 번째 단계 · 몇 글자) */
    var steps = [""], r = sel(), at = null;
    (function walk(n) {
      Array.prototype.forEach.call(n.childNodes, function (c) {
        if (r && !at && r.startContainer === n && r.startOffset === Array.prototype.indexOf.call(n.childNodes, c)) at = [steps.length - 1, steps[steps.length - 1].length];
        if (c.nodeType === 1 && c.classList.contains("gt")) { steps.push(""); return; }
        if (c.nodeType === 3) { if (r && !at && r.startContainer === c) at = [steps.length - 1, steps[steps.length - 1].length + r.startOffset]; steps[steps.length - 1] += c.data; return; }
        if (c.nodeType === 1) walk(c);
      });
      if (r && !at && r.startContainer === n && r.startOffset >= n.childNodes.length) at = [steps.length - 1, steps[steps.length - 1].length];
    })(px);
    return { steps: steps.map(function (t) { return t.replace(/\u00a0/g, " "); }), at: at };
  }
  function pathBuild(px, steps, at) {
    px.innerHTML = steps.length === 1 && !steps[0] ? "" : steps.map(function (t) { return '<span class="ob-ps">' + (t ? esc(t) : "<br>") + '</span>'; }).join(GT);
    if (!at) return;
    var ps = px.querySelectorAll(".ob-ps")[at[0]], r = d.createRange();
    if (!ps) { r.selectNodeContents(px); r.collapse(false); }
    else if (ps.firstChild && ps.firstChild.nodeType === 3) r.setStart(ps.firstChild, Math.min(at[1], ps.firstChild.data.length));
    else r.setStart(ps, 0);
    r.collapse(true); var s2 = w.getSelection(); s2.removeAllRanges(); s2.addRange(r);
  }
  function pathOk(px) {
    var k = px.childNodes; if (!k.length) return true;
    for (var i = 0; i < k.length; i++) { var c = k[i], want = i % 2 ? "gt" : "ob-ps"; if (c.nodeType !== 1 || !c.classList.contains(want)) return false; if (want === "ob-ps" && c.querySelector("*:not(br)")) return false; }
    return k.length % 2 === 1;
  }
  function pathNorm(px) { if (!pathOk(px)) { var m = pathSteps(px); pathBuild(px, m.steps, m.at); } }
  function pathPaste(px, r, text) {
    r.deleteContents(); var m = pathSteps(px), at = m.at || [m.steps.length - 1, m.steps[m.steps.length - 1].length], cur0 = m.steps[at[0]];
    var parts = text.replace(/\r?\n/g, " ").split(/\s*(?:>|›|→)\s*/), head = cur0.slice(0, at[1]), tail = cur0.slice(at[1]);
    parts[0] = head + parts[0]; var lastLen = parts[parts.length - 1].length; parts[parts.length - 1] += tail;
    var steps = m.steps.slice(0, at[0]).concat(parts, m.steps.slice(at[0] + 1));
    pathBuild(px, steps, [at[0] + parts.length - 1, lastLen]);
  }
  function insPath() { var t = d.createElement("div"); t.innerHTML = editHtml({ t: "path", steps: [] }); var el = t.firstElementChild; insertBlock(el, el.querySelector(".oe-px")); }
  function insHr() { var t = d.createElement("hr"); t.className = "ob-hr"; t.setAttribute("contenteditable", "false"); insertBlock(t); }
  function addPage(at, silent) {
    var box = d.getElementById("oePgs"), n = flows().length; at = at == null ? (E.cur || 0) + 1 : at;
    E.doc.pages.splice(at, 0, silent ? { blocks: [], imgs: [] } : { blocks: [], imgs: [], brk: true });
    var pw = pageEl(at, []); box.insertBefore(pw, box.children[at] || null);
    if (!silent && !A.H.reduce && pw.animate) pw.animate([{ opacity: 0, transform: "scale(.94)" }, { opacity: 1, transform: "none" }], { duration: 300, easing: "cubic-bezier(.16,1,.3,1)" });
    sizePages(); numPages(); refreshHeadsQuick();
    if (!silent) { var f = pw.querySelector(".oe-flow"); caretIn(f.firstElementChild, false); pw.scrollIntoView({ block: "start", behavior: A.H.reduce ? "auto" : "smooth" }); E.cur = at; changed(true); }
    return pw;
  }
  function refreshHeadsQuick() { E.doc.pages.length = flows().length; }

  /* ---------- 표 도구 · 링크 · 표 고르기 · / 메뉴 ---------- */
  function pop(html, anchor, cls) {
    var p = d.getElementById("oePop"); p.className = "oe-pop" + (cls ? " " + cls : ""); p.innerHTML = html; p.hidden = false;
    var ed = d.getElementById("obEd").getBoundingClientRect(), a = anchor.getBoundingClientRect ? anchor.getBoundingClientRect() : anchor;
    var left = Math.max(8, Math.min(a.left - ed.left, ed.width - p.offsetWidth - 8));
    p.style.left = left + "px"; p.style.top = (a.bottom - ed.top + 6) + "px"; return p;
  }
  function popClose() { var p = d.getElementById("oePop"); if (p) { p.hidden = true; p.innerHTML = ""; p.onclick = p.onkeydown = null; p.removeAttribute("role"); } E.slash = null; E.popSave = null; E.dmFor = null; }
  function tblPick(btn) {
    var R = 8, C = 6, h = '<div class="oe-grid" role="grid" aria-label="표 크기 고르기">';
    for (var i = 1; i <= R; i++) for (var j = 1; j <= C; j++) h += '<i data-r="' + i + '" data-c="' + j + '"' + (i <= 3 && j <= 3 ? ' class="on"' : '') + '></i>';
    var p = pop('<div class="oe-ph">표 크기 <b id="oeGs">3 × 3</b></div>' + h + '</div><p class="oe-pn2">칸 위로 마우스를 옮겨 고르고 눌러요</p>', btn, "grid");
    var g = p.querySelector(".oe-grid");
    g.addEventListener("mouseover", function (e) { var t = e.target.closest("i"); if (!t) return; var r = +t.dataset.r, c = +t.dataset.c; g.querySelectorAll("i").forEach(function (x) { x.classList.toggle("on", +x.dataset.r <= r && +x.dataset.c <= c); }); d.getElementById("oeGs").textContent = c + " × " + r; });
    g.addEventListener("mousedown", function (e) { e.preventDefault(); });
    g.addEventListener("click", function (e) { var t = e.target.closest("i"); if (!t) return; var ps0 = E.popSave; popClose(); restoreSel(ps0); insTable(+t.dataset.r, +t.dataset.c); });
  }
  function keepSel() { var r = sel(); E.popSave = r && flowOf(r.startContainer) ? r.cloneRange() : null; }
  function restoreSel(r0) { var r = r0 || E.popSave; if (!r) return; var f = flowOf(r.startContainer); if (f) f.focus({ preventScroll: true }); var s = w.getSelection(); s.removeAllRanges(); s.addRange(r); }
  /* ---------- #394 링크(OB-Link-Rules) — 고른 글에 링크 · 안 고르면 '보일 글자 + 주소' · 저절로 링크 · 링크 카드 · 안쪽(세부 업무) 링크 · 주소 확인 ---------- */
  function lkNorm(v) {   /* ⑥ 주소 확인: https:// 붙여 줌 · 띄어쓰기 · 점 없음 · javascript: · data: = 안 받음 */
    v = String(v || "").trim(); if (!v || /\s/.test(v) || /^(javascript|data|vbscript|file):/i.test(v)) return null;
    if (/^(https?:\/\/)[^.\/]+\.[^\s]+$/i.test(v) || /^(mailto:|tel:)\S+$/i.test(v)) return v;
    if (/^https?:/i.test(v)) return null;
    if (/^[^@\/:]+@[^@\/:]+\.[^@\/:]+$/.test(v)) return "mailto:" + v;
    if (/^[^:@]+\.[a-z가-힣]{2,}(\/\S*)?$/i.test(v) || /^www\./i.test(v)) return "https://" + v;
    return null;
  }
  function lkLooks(v) { return /^(https?:|mailto:|tel:|www\.)/i.test(v) || /^\S+\.\S{2,}$/.test(v) || /@/.test(v); }
  function lkShort(u, n) { var t = String(u || "").replace(/^mailto:/i, "").replace(/^https?:\/\//i, "").replace(/\/$/, ""); n = n || 40; return t.length > n ? t.slice(0, n) + "…" : t; }
  function lkDocs(q) {
    q = String(q || "").replace(/\s+/g, "").toLowerCase(); if (!q) return [];
    return A.M.docs.filter(function (x) { return x.title && x.title.replace(/\s+/g, "").toLowerCase().indexOf(q) > -1; }).slice(0, 6);
  }
  function lkA(n) { var el = n && (n.nodeType === 1 ? n : n.parentNode); return el && el.closest ? el.closest(".oe-flow a") : null; }
  function lkHrefOf(a) { return a ? a.getAttribute("href") || "" : ""; }
  /* #548 im = {pi, id} 면 그 사진에 링크(같은 창 · 사진 바로 아래) */
  function linkPop(btn, a1, im) {
    var im0 = im && (im.m || imgOf(im.pi, im.id)); if (im && !im0) return;
    var c = im ? null : cur(); if (!c && !im) { A.H.toast("링크를 넣을 자리를 먼저 눌러 주세요"); return; }
    if (!im) keepSel(); lcHide();
    var a0 = im ? null : a1 || (c.r.collapsed ? lkA(c.r.startContainer) : null), two = !im && c.r.collapsed && !a0;
    var h0 = im ? w.OBP.linkOf(im0) : lkHrefOf(a0), m0 = /^#ob:(.+)$/.exec(h0), d0 = m0 ? docById(m0[1]) : null;
    var p = pop((two ? '<label class="oe-lkf"><span>보일 글자</span><input class="k-in" id="oeLkT" placeholder="비우면 주소가 글자로 들어가요" autocomplete="off"></label>' : '') +
      '<div class="oe-lk"><input class="k-in" id="oeLk" placeholder="https:// 주소 또는 세부 업무 이름" value="' + esc(m0 ? (d0 ? d0.title : "") : h0.replace(/^mailto:/i, "")) + '" autocomplete="off" spellcheck="false"><button type="button" class="ob-btn ob-b1" id="oeLkGo">' + svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 16, 2.8) + '넣기</button></div>' +
      '<p class="oe-lkpv" id="oeLkP" hidden></p><p class="oe-lkerr" id="oeLkE" hidden>주소를 확인해 주세요. (예: sales-on.samsungfire.com)</p><ul class="oe-lkl" id="oeLkL" role="listbox" hidden></ul>' + (im && im.m && h0 ? '<button type="button" class="oe-lkoff" id="oeLkOff">링크 빼기</button>' : ''), im ? (im.el || imgBox() || anchorOf("caret")) : anchorOf("caret"), "lk" + (two ? " two" : ""));
    if (im) { var pr0 = p.getBoundingClientRect(); if (pr0.bottom > innerHeight - 12) w.scrollBy(0, pr0.bottom - innerHeight + 24); }
    var inp = p.querySelector("#oeLk"), go0 = p.querySelector("#oeLkGo"), er = p.querySelector("#oeLkE"), ul = p.querySelector("#oeLkL"), st = { doc: d0 ? d0.id : null, on: 0, hits: [] };
    setTimeout(function () { (two ? p.querySelector("#oeLkT") : inp).focus(); if (!two) inp.select(); }, 20);
    function chk() {
      var v = inp.value.trim(), u = lkNorm(v), looks = lkLooks(v);
      if (st.doc && (docById(st.doc) || {}).title !== v) st.doc = null;
      st.hits = !v || looks || st.doc ? [] : lkDocs(v);
      ul.hidden = !st.hits.length; st.on = Math.min(st.on, Math.max(0, st.hits.length - 1));
      ul.innerHTML = st.hits.map(function (x, k) { var t = A.teamOf(x.team); return '<li role="option" data-lkd="' + esc(x.id) + '"' + (k === st.on ? ' class="on" aria-selected="true"' : '') + '><span class="ln">' + esc(x.title) + '</span><span class="lp">' + esc(t ? t.name : "") + '</span></li>'; }).join("");
      var ok = !!(st.doc || u), bad = !!v && !ok && (looks || !st.hits.length);
      inp.classList.toggle("bad", bad); er.hidden = !bad; go0.disabled = !ok;
      var pv = p.querySelector("#oeLkP"); if (pv) { var showPv = !st.doc && u && /^https:\/\//i.test(u) && !/^https?:/i.test(v); pv.hidden = !showPv; if (showPv) pv.textContent = "→ " + u + " 으로 들어가요"; }   /* #395 https:// 붙는 것 미리 보여 줌 */
      return ok;
    }
    function pick(id) { var x = docById(id); if (!x) return; st.doc = id; inp.value = x.title; chk(); inp.focus(); }
    function go() {
      if (st.done || p.hidden || !p.contains(inp)) return;
      if (!chk()) { if (st.hits.length) { pick(st.hits[st.on].id); return go(); } return; }
      st.done = true;
      var href = st.doc ? "#ob:" + st.doc : lkNorm(inp.value), tEl = p.querySelector("#oeLkT"), shown = tEl ? tEl.value.trim() : "";
      if (im) { popClose(); return im.set ? im.set(href) : imgLinkSet(im.pi, im.id, href); }
      var ps0 = E.popSave; popClose(); restoreSel(ps0); var r = sel(); if (!r) return;
      if (a0) a0.setAttribute("href", href);
      else if (E.xs && !E.xsIn) { xsEach(function () { d.execCommand("createLink", false, href); E.xsDirty = true; }); }   /* #583 걸쳐 고른 글 = 쪽마다 */
      else if (!r.collapsed) { d.execCommand("createLink", false, href); }
      else {
        var a = d.createElement("a"); a.href = href; a.setAttribute("href", href);
        a.textContent = shown || (st.doc ? (docById(st.doc) || {}).title || "세부 업무" : lkShort(href));
        r.insertNode(a); var nr = d.createRange(); nr.setStartAfter(a); nr.collapse(true); var s = w.getSelection(); s.removeAllRanges(); s.addRange(nr);
      }
      changed(true); A.H.toast(st.doc ? "세부 업무 링크를 넣었어요" : "링크를 넣었어요");
    }
    var lo = p.querySelector("#oeLkOff"); if (lo) lo.addEventListener("click", function () { popClose(); im.set(""); });
    inp.addEventListener("input", function () { st.on = 0; chk(); });
    ul.addEventListener("mousedown", function (e) { e.preventDefault(); });
    ul.addEventListener("click", function (e) { var li = e.target.closest("[data-lkd]"); if (li) pick(li.dataset.lkd); });
    go0.addEventListener("click", go);
    p.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); if (e.target.id === "oeLkT") { inp.focus(); return; } go(); }
      else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); var ps0 = E.popSave; popClose(); if (!im) restoreSel(ps0); }
      else if ((e.key === "ArrowDown" || e.key === "ArrowUp") && st.hits.length) { e.preventDefault(); st.on = (st.on + (e.key === "ArrowDown" ? 1 : -1) + st.hits.length) % st.hits.length; chk(); }
    });
    inp.addEventListener("paste", function () { setTimeout(chk, 0); });
    chk();
  }
  function imgLinkSet(pi, id, href) {
    var m = imgOf(pi, id); if (!m) return; flush(); commit(); var had = !!m.link; if (href) m.link = href; else delete m.link;
    E.selId = id; E.selPi = pi; imgsChanged(pi, true); toastUndo(!href ? "링크를 뺐어요" : had ? "링크를 고쳤어요" : /^#ob:/.test(href) ? "사진에 세부 업무 링크를 넣었어요" : "사진에 링크를 넣었어요", function () { if (E) undo(); });
  }
  function imgLinkOpen(m) { var h = w.OBP.linkOf(m), k = /^#ob:(.+)$/.exec(h); if (!h) return; if (k) { var x = docById(k[1]); if (!x) return A.H.toast("없어진 업무예요"); if (x !== E.doc) switchTo(x); return; } w.open(h, "_blank", "noopener"); }
  function lkName(h) { var k = /^#ob:(.+)$/.exec(h || ""); return k ? (docById(k[1]) || {}).title || "없어진 업무" : lkShort(h, 60); }
  /* #548 정렬 — 기준 = 글 너비(MG ~ PW − MG), 가로만. 글 사이 사진은 같은 줄 전체를 한 묶음으로. al(l · c · r)을 기억 → 크기를 바꿔도 유지, 손으로 옮기면 풀림(imgsChanged에서 자리와 맞춰 봄) */
  function imRow(pi, m) { return [m]; }   /* #585 C 같은 줄 묶음 규칙은 없앰 — 사진은 서로 따로 */
  function imBox(L) { var a = Math.min.apply(null, L.map(function (o) { return +o.x || 0; })), b = Math.max.apply(null, L.map(function (o) { return (+o.x || 0) + (+o.w || 0); })); return { x: a, w: b - a }; }
  function imAt(b, k) { var P = w.OBP.PW; return k === "l" ? MG : k === "r" ? P - MG - b.w : (P - b.w) / 2; }
  function imAl(pi, m) { var b = imBox(imRow(pi, m)); if (b.w >= w.OBP.PW - MG * 2 - 1) return "full"; if (m.al && Math.abs(b.x - imAt(b, m.al)) <= 1) return m.al; return ["l", "c", "r"].filter(function (k) { return Math.abs(b.x - imAt(b, k)) <= 1; })[0] || ""; }
  function alFix(pi, m) { if (!m || !m.al) return; var L = imRow(pi, m), b = imBox(L); if (b.w >= w.OBP.PW - MG * 2 - 1) return; var dx = imAt(b, m.al) - b.x; L.forEach(function (o) { o.x = Math.round(Math.max(0, (+o.x || 0) + dx)); o.al = m.al; }); }
  function alSync(pi) { pgImgs(pi).forEach(function (m) { if (!m.al) return; var b = imBox(imRow(pi, m)); if (b.w < w.OBP.PW - MG * 2 - 1 && Math.abs(b.x - imAt(b, m.al)) > 1.5) delete m.al; }); }
  function imgAlign(k) {
    var pi = E.selPi, m = imgOf(pi, E.selId); if (!m) return; var now = imAl(pi, m); if (now === "full") return;
    flush(); commit(); var list = pgImgs(pi), from = {}; list.forEach(function (o) { from[o.id] = { x: o.x, y: o.y }; });
    var L = imRow(pi, m), b = imBox(L), dx = imAt(b, k) - b.x; L.forEach(function (o) { o.x = Math.round(Math.max(0, Math.min(w.OBP.PW - o.w, (+o.x || 0) + dx))); o.al = k; fTouch(o); });
    if (!L.some(function (o) { return o.x !== from[o.id].x || o.y !== from[o.id].y; })) { imgsChanged(pi, true); return; }
    imgsChanged(pi, true); var pg = pageOf(pi);
    if (pg && mvOk()) L.forEach(function (o) { var f = from[o.id], kf = [{ transform: "translate(" + (f.x - o.x) + "px," + (f.y - o.y) + "px)" }, { transform: "none" }]; [pg.querySelector('.ob-img[data-img="' + o.id + '"]'), pg.querySelector('.ob-cap[data-cap="' + o.id + '"]')].forEach(function (n) { if (n && n.animate) n.animate(kf, { duration: 300, easing: MS_EZ }); }); });
    toastUndo(k === "l" ? "왼쪽으로 맞췄어요" : k === "r" ? "오른쪽으로 맞췄어요" : "가운데로 맞췄어요", function () { if (E) undo(); });
  }
  function imBtns() {   /* 쓰기 도구 [왼쪽] [가운데] [오른쪽] = 고른 사진의 정렬 */
    var m = E && E.selId && imgOf(E.selPi, E.selId), k = m ? imAl(E.selPi, m) : null; if (k == null) { if (E && E.alShown) { E.alShown = false; Array.prototype.forEach.call(d.querySelectorAll('#oeTb [data-cmd="al"],#oeTb [data-cmd="ac"],#oeTb [data-cmd="ar"]'), function (x) { x.classList.remove("on", "oe-dim"); x.setAttribute("aria-pressed", false); }); tbState(); } return; }
    E.alShown = true; [["al", "l"], ["ac", "c"], ["ar", "r"]].forEach(function (a) { var x = d.querySelector('#oeTb [data-cmd="' + a[0] + '"]'); if (!x) return; x.classList.toggle("on", k === a[1]); x.setAttribute("aria-pressed", k === a[1]); x.classList.toggle("oe-dim", k === "full"); });
  }
  /* ④ 편집 중 링크 글 안에 커서 → 바로 아래 검정 작은 카드: 주소 · [↗ 열기] · [✎ 고치기] · [× 빼기] */
  function lcHide() { var c0 = d.getElementById("oeLc"); if (c0) c0.hidden = true; if (E) E.lcA = null; }
  function lcShow(a) {
    var c0 = d.getElementById("oeLc"), ed = d.getElementById("obEd"); if (!ed) return;
    if (!c0) { c0 = d.createElement("div"); c0.id = "oeLc"; c0.className = "oe-lc"; c0.setAttribute("role", "toolbar"); c0.setAttribute("aria-label", "링크"); ed.appendChild(c0);
      c0.addEventListener("mousedown", function (e) { e.preventDefault(); });
      c0.addEventListener("click", function (e) { var b = e.target.closest("[data-lc]"); if (!b || !E || !E.lcA) return; var a = E.lcA, k = b.dataset.lc;
        if (k === "open") lkOpen(a);
        else if (k === "edit") { var r = d.createRange(); r.selectNodeContents(a); r.collapse(false); var s = w.getSelection(); s.removeAllRanges(); s.addRange(r); linkPop(a, a); }
        else if (k === "x") { var pr = a.parentNode, last = a.lastChild; while (a.firstChild) pr.insertBefore(a.firstChild, a); a.remove(); lcHide(); if (last) { var r2 = d.createRange(); r2.setStartAfter(last); r2.collapse(true); var s2 = w.getSelection(); s2.removeAllRanges(); s2.addRange(r2); } changed(true); A.H.toast("링크를 뺐어요 · 글은 그대로예요"); }
      }); }
    var h = lkHrefOf(a), m = /^#ob:(.+)$/.exec(h), x = m ? docById(m[1]) : null;
    c0.innerHTML = '<span class="lu" title="' + esc(m ? "세부 업무: " + (x ? x.title : "없어진 업무") : h) + '">' + (m ? svg('<path d="M4 6.5h16M4 12h16M4 17.5h10"/>', 13, 2.4) + esc(x ? x.title : "없어진 업무") : esc(lkShort(h, 34))) + '</span>' +
      '<button type="button" data-lc="open">' + svg('<path d="M14 5h5v5M19 5l-8 8M18 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4"/>', 14, 2.4) + '열기</button><button type="button" data-lc="edit">' + svg('<path d="M4 20h4L19 9l-4-4L4 16z"/>', 14, 2.4) + '고치기</button><button type="button" data-lc="x">' + svg('<path d="M6 6l12 12M18 6L6 18"/>', 14, 2.6) + '빼기</button>';
    var was = c0.hidden || E.lcA !== a; c0.hidden = false; E.lcA = a;
    var er = ed.getBoundingClientRect(), rr = a.getClientRects(), r = rr.length ? rr[rr.length - 1] : a.getBoundingClientRect();
    c0.style.left = Math.max(8, Math.min(r.left - er.left, er.width - c0.offsetWidth - 8)) + "px"; c0.style.top = (r.bottom - er.top + 6) + "px";
    if (was && !A.H.reduce && c0.animate) c0.animate([{ opacity: 0, transform: "translateY(-4px) scale(.96)" }, { opacity: 1, transform: "none" }], { duration: 160, easing: "cubic-bezier(.16,1,.3,1)" });
  }
  function lkOpen(a) {
    var h = lkHrefOf(a), m = /^#ob:(.+)$/.exec(h);
    if (m) { var x = docById(m[1]); if (!x) { A.H.toast("없어진 업무예요"); return; } if (x !== E.doc) switchTo(x); return; }
    if (/^(https?:|mailto:|tel:)/i.test(h)) w.open(h, "_blank", "noopener");
  }
  /* ③ 저절로 링크: 주소 · 메일 주소를 치고 띄어쓰기 · Enter를 치는 순간 */
  function autoLink() {
    var r = sel(); if (!r || !r.collapsed) return false; var n = r.startContainer; if (n.nodeType !== 3 || lkA(n) || !flowOf(n)) return false;
    var tx = n.data.slice(0, r.startOffset), m = /(^|[\s\u00a0(])((?:https?:\/\/|www\.)[^\s\u00a0]+|[^\s\u00a0@()]+@[^\s\u00a0@()]+\.[a-z]{2,})$/i.exec(tx); if (!m) return false;
    var word = m[2].replace(/[.,)]+$/, ""), u = lkNorm(word); if (!u) return false;
    var st = tx.length - m[2].length, rr = d.createRange(); rr.setStart(n, st); rr.setEnd(n, st + word.length);
    var a = d.createElement("a"); a.setAttribute("href", u); rr.surroundContents(a); E.alA = a;
    var after = a.nextSibling, nr = d.createRange(); if (after && after.nodeType === 3) nr.setStart(after, 0); else nr.setStartAfter(a); nr.collapse(true); var s = w.getSelection(); s.removeAllRanges(); s.addRange(nr);
    return true;
  }
  /* ⑨ 링크 끝에서 이어 치면 링크 밖 글 */
  function lkEndOut(e) {
    if (e.inputType !== "insertText" || !e.data) return false; var r = sel(); if (!r || !r.collapsed) return false;
    var a = lkA(r.startContainer); if (!a) return false;
    var t = d.createRange(); t.selectNodeContents(a); t.setStart(r.startContainer, r.startOffset); if (t.toString().length) return false;   /* 링크 끝이 아님 */
    e.preventDefault();
    var nx = a.nextSibling, tn; if (nx && nx.nodeType === 3) { nx.insertData(0, e.data); tn = nx; } else { tn = d.createTextNode(e.data); a.parentNode.insertBefore(tn, nx); }
    var nr = d.createRange(); nr.setStart(tn, e.data.length); nr.collapse(true); var s = w.getSelection(); s.removeAllRanges(); s.addRange(nr);
    changed(); return true;
  }
  var SLASH = [["h", "제목", "제"], ["p", "본문", "본"], ["ul", "• 목록", IC.ul], ["ol", "1. 목록", IC.ol], ["tbl", "표", IC.tbl], ["img", "사진", IC.img], ["call", "안내 상자", IC.call], ["path", "경로 상자", IC.path], ["hr", "구분선", IC.hr]];
  function slashOpen(b) {
    E.slash = { b: b, on: 0, list: SLASH }; slashDraw();
  }
  function slashDraw() {
    var S = E.slash; if (!S) return;
    var q = S.b.textContent.replace(/^\//, "").trim();
    S.list = SLASH.filter(function (x) { return !q || x[1].replace(/[•.\s]/g, "").indexOf(q.replace(/[•.\s]/g, "")) > -1; });
    if (!S.list.length) { popClose(); return; }
    S.on = Math.min(S.on, S.list.length - 1);
    var r = sel(), rect = r ? r.getBoundingClientRect() : S.b.getBoundingClientRect(); if (!rect.height) rect = S.b.getBoundingClientRect();
    var p = pop('<div class="oe-ph">넣을 것 고르기 · ↑↓ Enter</div>' + S.list.map(function (x, i) {
      return '<button type="button" class="oe-sl' + (i === S.on ? ' on' : '') + '" data-sl="' + i + '"><span class="ic">' + (x[2].length < 3 ? x[2] : svg(x[2], 16, 2.2)) + '</span>' + x[1] + '</button>';
    }).join(""), rect, "sl");
    E.slash = S;
    p.onmousedown = function (e) { e.preventDefault(); };
    p.onclick = function (e) { var t = e.target.closest("[data-sl]"); if (t) slashPick(+t.dataset.sl); };
  }
  function slashPick(i) {
    var S = E.slash; if (!S) return; var it = S.list[i]; popClose(); if (!it) return;
    S.b.innerHTML = "<br>"; caretIn(S.b, false);
    run(it[0], "caret");
  }

  /* 표 도구: 칸을 누르면 표 위에 작은 메뉴 */
  function cellOf(n) { var el = n && (n.nodeType === 1 ? n : n.parentNode); return el && el.closest ? el.closest("td,th") : null; }
  function ttShow() {
    var tt = d.getElementById("oeTT"), r = sel(), cell = r && cellOf(r.startContainer);
    if (!cell || !flowOf(cell)) { tt.hidden = true; E.cell = null; return; }
    E.cell = cell; var tbl = cell.closest("table");
    tt.innerHTML = '<button type="button" data-tt="ru">' + svg(IC.rowU, 15, 2.5) + '위에 줄</button><button type="button" data-tt="rd">' + svg(IC.rowD, 15, 2.5) + '아래 줄</button><span class="sp"></span>' +
      '<button type="button" data-tt="cl">' + svg(IC.colL, 15, 2.5) + '왼쪽 칸</button><button type="button" data-tt="cr">' + svg(IC.colR, 15, 2.5) + '오른쪽 칸</button><span class="sp"></span>' +
      '<button type="button" data-tt="mg">' + svg(IC.merge, 15, 2.3) + '칸 합치기</button><button type="button" data-tt="hd">첫 줄 머리</button><span class="sp"></span>' +
      '<button type="button" class="dg" data-tt="del">' + svg(IC.bin, 15, 2.3) + '표 지우기</button>';
    tt.hidden = false;
    var ed = d.getElementById("obEd").getBoundingClientRect(), tr = tbl.getBoundingClientRect();
    tt.style.left = Math.max(8, tr.left - ed.left) + "px"; tt.style.top = (tr.top - ed.top - tt.offsetHeight - 8) + "px";
  }
  function grid(tbl) {   /* 합친 칸까지 고려한 칸 자리표 */
    var rows = Array.prototype.slice.call(tbl.rows), g = [];
    rows.forEach(function (tr, ri) { g[ri] = g[ri] || []; var ci = 0; Array.prototype.forEach.call(tr.cells, function (c) { while (g[ri][ci]) ci++; var cs = c.colSpan || 1, rs = c.rowSpan || 1; for (var a = 0; a < rs; a++) for (var b = 0; b < cs; b++) { g[ri + a] = g[ri + a] || []; g[ri + a][ci + b] = c; } ci += cs; }); });
    return g;
  }
  function colIdx(cell) { var g = grid(cell.closest("table")), ri = cell.parentNode.rowIndex; return g[ri].indexOf(cell); }
  function tt(a) {
    var cell = E.cell; if (!cell || !cell.isConnected) return; var tbl = cell.closest("table"), tr = cell.parentNode, ncol = grid(tbl)[0].length;
    function newRow() { var r = d.createElement("tr"); for (var i = 0; i < ncol; i++) { var c = d.createElement("td"); c.innerHTML = "<br>"; r.appendChild(c); } return r; }
    if (a === "ru") { var r1 = newRow(); tr.parentNode.insertBefore(r1, tr); caretIn(r1.cells[0]); }
    else if (a === "rd") { var r2 = newRow(); tr.parentNode.insertBefore(r2, tr.nextSibling); caretIn(r2.cells[0]); }
    else if (a === "cl" || a === "cr") {
      var ci = colIdx(cell), g = grid(tbl);
      Array.prototype.forEach.call(tbl.rows, function (row, ri) {
        var ref = g[ri][ci], nc = d.createElement(ri === 0 && row.cells[0] && row.cells[0].tagName === "TH" ? "th" : "td"); nc.innerHTML = "<br>";
        if (ref.parentNode !== row) { row.appendChild(nc); return; }
        if (a === "cl") row.insertBefore(nc, ref); else row.insertBefore(nc, ref.nextSibling);
      });
      var cg = tbl.querySelector("colgroup"); if (cg) cg.remove();
    }
    else if (a === "mg") { var nx = cell.nextElementSibling; if (!nx) { A.H.toast("오른쪽에 합칠 칸이 없어요"); return; } if (nx.textContent.trim()) { cell.appendChild(d.createTextNode(" ")); while (nx.firstChild) cell.appendChild(nx.firstChild); } cell.colSpan = (cell.colSpan || 1) + (nx.colSpan || 1); nx.remove(); var cg2 = tbl.querySelector("colgroup"); if (cg2) cg2.remove(); }
    else if (a === "hd") { var first = tbl.rows[0], isH = first.cells[0] && first.cells[0].tagName === "TH"; Array.prototype.slice.call(first.cells).forEach(function (c) { var n = d.createElement(isH ? "td" : "th"); n.innerHTML = c.innerHTML; if (c.colSpan > 1) n.colSpan = c.colSpan; c.replaceWith(n); }); }
    else if (a === "del") { var p = newP(); tbl.replaceWith(p); caretIn(p); d.getElementById("oeTT").hidden = true; }
    changed(true); setTimeout(ttShow, 0);
  }
  /* 칸 경계를 끌어 너비 조절(colgroup %) */
  function colDrag(e) {
    var cell = e.target.closest && e.target.closest("td,th"); if (!cell || !flowOf(cell)) return false;
    var r = cell.getBoundingClientRect(); if (r.right - e.clientX > 5 || !cell.nextElementSibling) return false;
    var tbl = cell.closest("table"), g = grid(tbl), n = g[0].length, ci = colIdx(cell) + (cell.colSpan || 1) - 1; if (ci >= n - 1) return false;
    e.preventDefault();
    var cg = tbl.querySelector("colgroup"), tw = tbl.getBoundingClientRect().width;
    var widths = []; for (var i = 0; i < n; i++) { var any = g[0][i]; widths.push(cg ? parseFloat(cg.children[i].style.width) : 100 / n); }
    if (!cg) { cg = d.createElement("colgroup"); for (var j = 0; j < n; j++) { var c = d.createElement("col"); c.style.width = (100 / n).toFixed(2) + "%"; cg.appendChild(c); } tbl.insertBefore(cg, tbl.firstChild); }
    var x0 = e.clientX, a0 = widths[ci], b0 = widths[ci + 1];
    function mv(ev) { var dx = (ev.clientX - x0) / tw * 100, a = Math.max(8, Math.min(a0 + b0 - 8, a0 + dx)); cg.children[ci].style.width = a.toFixed(2) + "%"; cg.children[ci + 1].style.width = (a0 + b0 - a).toFixed(2) + "%"; }
    function up() { w.removeEventListener("pointermove", mv); w.removeEventListener("pointerup", up); d.body.classList.remove("oe-colrs"); changed(true); }
    w.addEventListener("pointermove", mv); w.addEventListener("pointerup", up); d.body.classList.add("oe-colrs");
    return true;
  }

  /* ---------- 붙여 넣기: 엑셀 · 워드 표도 우리 모양으로 ---------- */
  function blocksFrom(html, text) {
    var out = [];
    if (html) {
      var t = d.createElement("template"); t.innerHTML = pasteNorm(html);
      (function walk(n) {
        Array.prototype.forEach.call(n.childNodes, function (c) {
          if (c.nodeType === 3) { if (c.textContent.trim()) out.push({ t: "p", html: esc(c.textContent.trim()) }); return; }
          if (c.nodeType !== 1 || /^(STYLE|SCRIPT|META|TITLE|LINK|XML|O:P|IMG)$/i.test(c.tagName)) return;
          var tg = c.tagName;
          if (tg === "TABLE") {
            Array.prototype.forEach.call(c.querySelectorAll("td,th"), function (x) { x.innerHTML = esc(x.innerText.trim()).replace(/\n/g, "<br>") || "<br>"; });
            var h = w.OBP.clean(c.innerHTML).replace(/<colgroup>[\s\S]*?<\/colgroup>/, ""); out.push({ t: "tbl", html: h }); return;
          }
          if (tg === "UL" || tg === "OL") { out.push({ t: tg === "UL" ? "ul" : "ol", html: w.OBP.clean(c.innerHTML) }); return; }
          if (/^H[1-6]$/.test(tg)) { out.push({ t: "h", html: esc(c.textContent.trim()) }); return; }
          if (tg === "HR") { out.push({ t: "hr" }); return; }
          if (c.querySelector("p,div,table,ul,ol,h1,h2,h3,h4,h5,h6")) { walk(c); return; }
          var hh = w.OBP.clean(c.innerHTML).replace(/<a>([\s\S]*?)<\/a>/g, "$1").trim();   /* #505 주소 없는 <a>만 벗김(예전엔 </a>를 모두 지워 링크가 뒤 글까지 먹음) */ if (hh && hh !== "<br>") out.push({ t: "p", html: hh });
        });
      })(t.content);
      if (out.length) return out;
    }
    var lines = String(text || "").replace(/\r/g, "").split("\n");
    while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
    if (lines.length > 1 && lines.every(function (l) { return l.indexOf("\t") > -1; })) {
      return [{ t: "tbl", html: "<tbody>" + lines.map(function (l, i) { return "<tr>" + l.split("\t").map(function (c) { var tg = i ? "td" : "th"; return "<" + tg + ">" + (esc(c.trim()) || "<br>") + "</" + tg + ">"; }).join("") + "</tr>"; }).join("") + "</tbody>" }];
    }
    return lines.map(function (l) { return { t: "p", html: esc(l) }; });
  }
  function onPaste(e) {
    var c = cur(); if (!c) return; e.preventDefault();
    var fl = Array.prototype.filter.call((e.clipboardData && e.clipboardData.files) || [], function (f) { return /^image\//.test(f.type); });
    if (fl.length) { addImgs(fl, flows().indexOf(c.f), null); return; }
    var cd = e.clipboardData, html = cd.getData("text/html"), text = cd.getData("text/plain");
    var inCell = cellOf(c.r.startContainer), inBox = c.b && (c.b.classList.contains("ob-call") || c.b.classList.contains("ob-path"));
    if (c.b && c.b.classList.contains("ob-path")) { var px0 = c.b.querySelector(".oe-px"); if (px0 && px0.contains(c.r.startContainer)) { pathPaste(px0, c.r, text); changed(true); return; } }
    var tu = String(text || "").trim(), lu = /^\S+$/.test(tu) && lkLooks(tu) ? lkNorm(tu) : null;
    if (lu) {   /* #394 ③ 주소를 붙여넣는 순간 링크 · 고른 글 위에 붙여넣으면 그 글이 링크(글은 그대로) */
      if (!c.r.collapsed && c.r.toString().trim()) d.execCommand("createLink", false, lu);
      else { var la1 = d.createElement("a"); la1.setAttribute("href", lu); la1.textContent = tu; var r1 = sel(); r1.deleteContents(); r1.insertNode(la1); var r2 = d.createRange(); r2.setStartAfter(la1); r2.collapse(true); var s4 = w.getSelection(); s4.removeAllRanges(); s4.addRange(r2); }
      changed(true); return;
    }
    var inl = function (h) {   /* #389 ⑨ 줄 안에 서식 그대로(굵게 · 밑줄 · 3색 · 형광펜) */
      var r0 = sel(); if (!r0) return; pendDrop(false); r0 = sel(); r0.deleteContents();
      var fr = r0.createContextualFragment(h), lastN = fr.lastChild; if (!lastN) return; r0.insertNode(fr);
      var nr = d.createRange(); nr.setStartAfter(lastN); nr.collapse(true); var s0 = w.getSelection(); s0.removeAllRanges(); s0.addRange(nr);
      fmtNorm(fbox(lastN)); changed(true);
    };
    if (html && (inCell || (inBox && !c.b.classList.contains("ob-path")))) { var bi = blocksFrom(html, text); if (bi.length && bi.every(function (z) { return z.t === "p" || z.t === "h"; })) { inl(bi.map(function (z) { return z.html; }).join(" ")); return; } }
    if (inCell || inBox || (!html && text.indexOf("\n") < 0 && text.indexOf("\t") < 0)) { d.execCommand("insertText", false, text.replace(/\r?\n/g, " ")); changed(true); return; }
    var bl = blocksFrom(html, text);
    if (bl.length === 1 && bl[0].t === "p") { inl(bl[0].html); return; }
    var frag = d.createElement("div"); frag.innerHTML = bl.map(editHtml).join("");
    var ref = c.b, lastEl = null;
    Array.prototype.slice.call(frag.children).forEach(function (el) { if (ref && ref.tagName === "P" && !ref.textContent.trim()) { ref.replaceWith(el); ref = el; } else { ref.parentNode.insertBefore(el, ref.nextSibling); ref = el; } lastEl = el; });
    if (lastEl) caretIn(lastEl.tagName === "TABLE" ? lastEl.rows[lastEl.rows.length - 1].cells[0] : lastEl, true);
    changed(true);
  }

  /* ---------- ④ 사진(OB-Editor · OB-Editor-States) — 넣기 · 끌어 옮기기(맞춤선 · Alt면 자유) · 모서리 손잡이(비율 유지) · 작은 메뉴 · 사진 서식 카드 ---------- */
  var MG = w.OBP.MG || 75.6, PH = 1123, SNAP = 4;   /* #504 4px 안에서 붙기 */
  /* #543 사진을 지운 빈 자리 {id, hole, x, y, w, h, wrap} — 사진 수에는 안 넣음 */
  function realN(pg) { return ((pg && pg.imgs) || []).filter(function (m) { return !m.hole; }).length; }
  function holeNeed(pi, m) {   /* 사진 옆 · 아래에 글이 있거나 이어지는 다음 쪽이 있으면 = 지우면 글이 움직임 */
    var pg = pageOf(pi), f = flows()[pi], nx = flows()[pi + 1]; if (!pg || !f) return false; if (nx && !brkAt(nx)) return true;
    var bs = Array.prototype.filter.call(f.children, function (c) { return !c.classList.contains("ob-shim") && (c.textContent.trim() || c.querySelector("img,table,hr") || c.tagName === "HR"); }), l = bs[bs.length - 1]; if (!l) return false;
    return (l.getBoundingClientRect().bottom - pg.getBoundingClientRect().top) / (E.k || 1) > (+m.y || 0) + 1;
  }
  function imgDrop(pi, m) {   /* 지우기 = 같은 자리의 빈 자리로(제목 높이까지) */
    var list = pgImgs(pi), i = list.indexOf(m); if (i < 0) return;
    if (m.hole || !holeNeed(pi, m)) { list.splice(i, 1); return; }
    list[i] = { id: A.uid("h"), hole: true, x: m.x, y: m.y, w: m.w, h: Math.round((+m.h || 0) + w.OBP.capH(m)), wrap: m.wrap || "side", z: m.z || 0, g: m.g || 2 };
  }
  function holeDraw(pg, pi) {
    Array.prototype.slice.call(pg.querySelectorAll(":scope > .oe-hole")).forEach(function (n) { n.remove(); });
    var foot = pg.querySelector(".ob-pfoot");
    ((E.doc.pages[pi] || {}).imgs || []).forEach(function (m) {
      if (!m.hole) return; var h = d.createElement("div"), low = m.h < 48 || m.w < 196; h.className = "oe-hole" + (low ? " low" : "") + (E.selHole === m.id ? " on" : ""); h.dataset.hole = m.id; h.contentEditable = "false"; h.style.cssText = "left:" + m.x + "px;top:" + m.y + "px;width:" + m.w + "px;height:" + m.h + "px";
      h.innerHTML = '<button type="button" data-hb="add" aria-label="사진 넣기" title="사진 넣기">' + (low ? svg('<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="M4.5 17l5-4.5 3.5 3 3-2.5 4 3.5"/>', 15, 2.1) : '사진 넣기') + '</button><button type="button" data-hb="rm" aria-label="빈 자리 없애기" title="빈 자리 없애기">' + (low ? svg('<path d="M6 6l12 12M18 6L6 18"/>', 14, 2.4) : '빈 자리 없애기') + '</button>';
      pg.insertBefore(h, foot);
    });
  }
  function holeAct(pi, id, a) {
    var m = imgOf(pi, id); if (!m || (E.ro && !E.ro.free)) return; E.selHole = null;
    if (a === "add") return imgPick(pi, id);
    var l = pgImgs(pi); l.splice(l.indexOf(m), 1); imgsChanged(pi, true); toastUndo("빈 자리를 없앴어요", function () { if (E) undo(); });
  }
  function holeSel(id) { E.selHole = id || null; Array.prototype.forEach.call(d.querySelectorAll("#oePgs .oe-hole"), function (h) { h.classList.toggle("on", h.dataset.hole === E.selHole); }); }
  function holeDown(e) {
    var h = e.target.closest && e.target.closest("#oePgs .oe-hole"); if (!h) { if (E && E.selHole) holeSel(null); return; }
    e.preventDefault(); e.stopPropagation(); if (E.ro && !E.ro.free) return; if (E.selId) imgSel(null); if (d.activeElement && d.activeElement.isContentEditable) d.activeElement.blur(); holeSel(h.dataset.hole);
  }
  function pgImgs(i) { var pg = E.doc.pages[i]; if (!pg) return []; pg.imgs = pg.imgs || []; return pg.imgs; }
  function imgOf(pi, id) { return pgImgs(pi).filter(function (m) { return m.id === id; })[0]; }
  function pickImg() {
    var f = d.createElement("input"); f.type = "file"; f.accept = "image/*"; f.multiple = true;
    var pi = E.cur || 0, c = cur(), at = null;
    if (c && c.b) { var pg = c.b.closest(".ob-page"), r = pg.getBoundingClientRect(), br = c.b.getBoundingClientRect(), k = E.k || 1; at = { y: (br.top - r.top) / k, side: true }; pi = flows().indexOf(c.f); }
    f.onchange = function () { if (f.files && f.files.length) addImgs(Array.prototype.slice.call(f.files), pi, at); };
    f.click();
  }
  /* 긴 변 1,600 · WebP(안 되는 브라우저는 JPEG) */
  function shrink(file, max) {
    return new Promise(function (ok, no) {
      var u = URL.createObjectURL(file), im = new Image();
      im.onload = function () {
        var W = im.naturalWidth, Hh = im.naturalHeight, s = Math.min(1, (max || 1600) / Math.max(W, Hh)), cw = Math.max(1, Math.round(W * s)), ch = Math.max(1, Math.round(Hh * s));
        var cv = d.createElement("canvas"); cv.width = cw; cv.height = ch; var g = cv.getContext("2d");
        if (!/png|webp|gif/.test(file.type)) { g.fillStyle = "#fff"; g.fillRect(0, 0, cw, ch); }
        g.drawImage(im, 0, 0, cw, ch); URL.revokeObjectURL(u);
        var url = cv.toDataURL("image/webp", 0.86); if (!/^data:image\/webp/.test(url)) url = cv.toDataURL("image/jpeg", 0.88);
        ok({ src: url, w: cw, h: ch });
      };
      im.onerror = function () { URL.revokeObjectURL(u); no(new Error("img")); };
      im.src = u;
    });
  }
  function addImgs(files, pi, at) {
    files = files.filter(function (f) { return /^image\//.test(f.type); });
    if (!files.length) { A.H.toast("사진 파일(jpg · png · webp · gif)만 넣을 수 있어요"); return; }
    if (pi < 0 || pi == null) pi = E.cur || 0;
    flush();
    var y0 = at && at.y != null ? at.y : caretPageY(pi);
    files.reduce(function (p, f, n) {
      return p.then(function () { return shrink(f); }).then(function (r) {
        var list = pgImgs(pi), CW = w.OBP.PW - MG * 2, wd = Math.min(at && at.side ? 300 : 320, CW, r.w), ht = Math.round(wd * r.h / r.w);
        if (ht > 520) { ht = 520; wd = Math.round(ht * r.w / r.h); }
        /* #475 ① 새 사진 기본 = 글 사이(줄 차지) — 커서 줄(또는 놓은 자리) 왼쪽부터, 연달아 넣으면 한 줄에 나란히(사이 14), 줄이 차면 다음 줄 */
        var at0 = at && at.x != null ? at.y - ht / 2 : (y0 != null ? y0 : 140), pl = { x: at && at.x != null ? at.x - wd / 2 : MG, y: at0 };   /* #585 C 같은 줄 나란히 규칙은 없앰 — 겹치면 가장 가까운 빈자리(imgsChanged) */
        var x = Math.max(0, Math.min(w.OBP.PW - wd, Math.round(pl.x))), y = Math.max(0, Math.min(PH - ht, Math.round(pl.y)));
        var m = { id: A.uid("i"), src: r.src, x: x, y: y, w: wd, h: ht, z: list.reduce(function (a, z) { return Math.max(a, z.z || 0); }, 0) + 1, wrap: "line", g: 3 };   /* #579 g 2 = 새 간격 규칙으로 놓은 사진 */
        list.push(m); fTouch(m); E.selId = m.id; E.selPi = pi; if (A.keepOrig) A.keepOrig(m.id, f);
      }).catch(function () { A.H.toast("'" + f.name + "' 사진을 열지 못했어요"); });
    }, Promise.resolve()).then(function () { imgsChanged(pi, true); var b = imgBox(); if (b) b.scrollIntoView({ block: "nearest", behavior: A.H.reduce ? "auto" : "smooth" }); });
  }
  /* #475 커서가 있는 줄의 쪽 안 높이(없으면 null) */
  function caretPageY(pi) {
    var r = sel(), pg = pageOf(pi); if (!r || !pg) return null;
    var f = flowOf(r.startContainer.nodeType === 1 ? r.startContainer : r.startContainer.parentNode); if (!f || !pg.contains(f)) return null;
    var rc = r.getBoundingClientRect(); if (!rc || (!rc.top && !rc.height)) { var b = blockOf(r.startContainer); rc = b && b.getBoundingClientRect(); } if (!rc) return null;
    /* #579 B: 사진 위끝 = 글이 피하는 자리(위 16)가 커서 줄부터 시작하게 — 커서가 문단 첫 줄이면 앞 문단 아래 + 16(앞 문단 마지막 줄을 밀지 않음), 아니면 커서 줄 위 + 16 */
    var k = E.k || 1, pt = pg.getBoundingClientRect().top, G = w.OBP.GAPT, bk = blockOf(r.startContainer), top = rc.top;
    while (bk && bk.parentNode !== f) bk = bk.parentNode;
    if (bk) {
      var br = bk.getBoundingClientRect(), pv = prevB(bk), lh = parseFloat(getComputedStyle(r.startContainer.nodeType === 1 ? r.startContainer : r.startContainer.parentNode).lineHeight);
      if (!isNaN(lh) && rc.height) top = Math.min(rc.top, (rc.top + rc.bottom) / 2 - lh * k / 2);   /* 커서 줄의 줄 상자 위끝(글자 상자보다 조금 위) */
      if (top - br.top < 12 * k) top = Math.max(pv ? pv.getBoundingClientRect().bottom : br.top - G * k, br.top - G * k);
    }
    return Math.round((top - pt) / k + G);
  }
  /* #475 글 사이 사진 자리: 같은 줄(위끝 ±40)에 이미 글 사이 사진이 있으면 그 오른쪽(14), 넘치면 그 줄 아래(제목 포함) 왼쪽 */
  function pageOf(pi) { var pw = d.querySelectorAll("#oePgs .oe-pw")[pi]; return pw && pw.querySelector(".ob-page"); }
  /* 그 쪽 사진 층만 다시 그리고 글이 사진을 피하게(wrap) → 넘친 글은 다음 쪽으로 */
  function imgsChanged(pi, structural) {
    alSync(pi); fFitTouched(pi); fSepPage(pi);   /* #585 B · C 손댄 사진은 글 칸 안 · 다른 사진과 16 */
    if (!imgsLayer(pi)) return;
    imgPaint(); if (E.ms) msPaint(); changed(!!structural); if (!structural) { clearTimeout(rfT); rfT = 0; reflow(); }
  }
  /* ---------- #582 글 사이 · 글 옆 사진을 글에 붙임 — 줄이 늘거나 줄면 사진도 같이 ----------
     사진 자료(x · y)와 그리는 방법(OBP.wrap)은 그대로 — 자료실 · 인쇄 · PDF는 편집 화면이 정한 자리 그대로 그림.
     편집 화면만: 쪽을 그릴 때 · 사진을 손댈 때 사진마다 '붙은 블록'과 간격을 지금 자리에서 정해 두고(ancDerive),
     글이 바뀔 때마다 그 블록의 지금 자리 + 간격으로 사진 y를 다시 맞춤(ancPass). 글 사이 = 바로 위 블록 아래끝 + 간격 · 글 옆 = 붙은 문단 첫 줄 위 + 간격 · 자유 배치 = 안 붙음.
     붙은 정보는 저장하지 않음(열 때마다 지금 자리로 다시 정함 — 열었을 때 보이는 자리는 그대로) */
  var ANC = new WeakMap(), KNOWN = new WeakSet(), ANCY = new WeakMap(), ANCF = new WeakSet(), ANCN = new WeakSet();   /* ANCN = 다른 쪽에서 막 옮겨 온 사진(12-30) ·  ANCF = 사진을 손댄 직후에 붙을 블록을 새로 정한 사진(쪽 넘김이 끝나면 한 번 더 정함) · ANCY = 붙은 자리를 정했을 때(또는 글을 따라 옮겼을 때)의 사진 y — 그 뒤 사람이 직접 옮긴 사진인지 알아봄 */
  function ancIs(m) { return !!m && m.wrap !== "over" && !(E && E.dragL && E.dragL.indexOf(m) > -1); }   /* #585 끄는 사진은 그동안 글에 안 붙음 */
  function ancBlocks(fl) { return Array.prototype.filter.call(fl.children, function (c) { return !c.classList.contains("ob-shim"); }); }
  function ancTop(fl) { return fl.parentNode.offsetTop + fl.offsetTop; }
  /* #586 ⑦ 블록 아래끝(쪽 좌표) — 화면에 그려진 값을 올림. offsetTop + offsetHeight는 따로 반올림돼 1px까지 작게 나오는데, 그 값 + 16에 사진을 놓으면 줄 통째 칸(사진 위 16)이 위 문단 마지막 줄에 닿음 */
  function blkBot(b, fl, pr) { if (!pr) pr = fl.closest(".ob-page").getBoundingClientRect(); var k = pr.width / w.OBP.PW || 1; return Math.ceil((b.getBoundingClientRect().bottom - pr.top) / k - mvTy(b) - 0.02); }   /* 배율은 그 쪽의 지금 폭으로(확대가 움직이는 중엔 E.k와 화면이 다름) */   /* 글 칸 위(쪽 좌표 · OBP.wrap의 fTop과 같은 값) */
  /* keep = 손대지 않은 사진(자리 · 배치가 그대로)은 붙은 블록을 그대로 둠(#584) — 위 사진의 크기를 바꾸거나 다른 사진을 끌어 옮기면 글이 먼저 움직이는데,
     그때 아래 사진을 예전 자리로 다시 재면 엉뚱한 블록에 붙어 혼자 남거나 글과 차례가 바뀜. 그대로 두면 다음 ancPass가 붙은 블록을 따라 옮김 */
  function ancDerive(pi, keep, only) {
    var fl = flows()[pi]; if (!fl || isC() || !E.doc.pages[pi]) return;
    var bs = ancBlocks(fl), ft = ancTop(fl), pt5 = bs.length ? fl.closest(".ob-page").getBoundingClientRect() : null, geo = bs.map(function (b) { return { b: b, bot: blkBot(b, fl, pt5), lt: null }; });
    pgImgs(pi).forEach(function (m) {
      if (only && only.indexOf(m) < 0) return;
      if (!ancIs(m)) { ANC.delete(m); return; }
      var a = null, g, ix = -1, y = +m.y || 0, old = ANC.get(m);
      if (keep && old && ANCY.get(m) === m.y && old.side === (m.wrap !== "line") && (!old.a || !old.a.nodeType || old.a.isConnected)) return;
      if (m.wrap === "line") { for (var i = 0; i < geo.length; i++) if (geo[i].bot <= y + 1) { a = geo[i].b; ix = i; } g = a ? y - geo[ix].bot : y - ft; }   /* 사진 위끝보다 위에서 끝나는 마지막 블록 */
      else { var best = 1e9; for (var j = 0; j < geo.length; j++) { if (geo[j].lt == null) geo[j].lt = ft + lineTop(geo[j].b, fl); var dd = Math.abs(geo[j].lt - y); if (dd < best) { best = dd; a = geo[j].b; ix = j; } } g = a ? y - geo[ix].lt : y - ft; }   /* 사진 위끝과 첫 줄이 가장 가까운 문단 */
      ANC.set(m, { a: a, g: g, ix: ix, pv: ix > -1 ? bs.slice(0, ix + 1) : null, nx: ix > -1 ? bs[ix + 1] || null : null, mid: m.wrap === "line" && bs[ix + 1] && ft + lineTop(bs[ix + 1], fl) < y - 1 ? bs[ix + 1] : null, side: m.wrap !== "line", from: old && old.from && !a ? old.from : null }); ANCY.set(m, m.y); if (keep) ANCF.add(m);
    });
    bs.forEach(function (b) { KNOWN.add(b); });
  }
  /* fresh = 사진 자리를 지금 글 자리로 다시 놓은 뒤에 정함 — 쪽 머리 높이 · 글꼴이 그린 뒤에 바뀌면 사진 자리(float)가 예전 글 자리 기준으로 남아 있어 붙은 블록의 자리가 틀리게 재짐 */
  function ancDeriveAll(fresh) { if (!E || !E.doc || isC()) return; flows().forEach(function (f, i) { var P = E.doc.pages[i]; if (fresh && P && (P.imgs || []).some(ancIs)) w.OBP.wrap(pageOf(i), P); ancDerive(i); }); }
  /* 12-30 붙은 글이 없는 사진이 있으면 지금 자리로 정함 */
  function ancMiss() { if (!E || !E.doc || isC()) return; flows().forEach(function (f, i) { var L = pgImgs(i).filter(function (m) { return ancIs(m) && !ANC.get(m); }); if (L.length) ancDerive(i, false, L); }); }
  function ancCaretB() { var r = sel(), n = r && r.startContainer, f = n && flowOf(n); if (!f) return null; var el = n.nodeType === 1 ? n : n.parentNode; while (el && el.parentNode !== f) el = el.parentNode; return el || null; }
  /* 사진 한 장의 붙은 블록을 지금 글에 맞춤: 지워졌으면 그 자리의 새 블록(목록으로 바꾸기처럼 바뀐 것) 또는 그 위 블록(없으면 쪽 맨 위) ·
     글 사이 사진 바로 위 블록 뒤에 새 블록이 생겼고 커서가 그 안이면(위 문단 끝에서 Enter · 붙여넣기) 새 블록 뒤로 = 새 줄은 사진 위. 아래 문단 맨 앞 Enter(커서는 아래 문단)는 그대로 = 빈 줄은 사진 아래 */
  function ancFix(an, fl, bs, cb) {
    if (an.a && !an.a.nodeType) return;
    if (an.a && !an.a.isConnected) {
      /* 12-30 여러 줄을 한꺼번에 지우면 순서 번호(ix)로는 사진 아래 글에 잘못 붙어 글이 사진 앞으로 갔음 → 붙어 있던 블록 앞의 블록들(pv) 가운데 남아 있는 가장 가까운 것으로. 그 바로 뒤가 새 블록이면(목록으로 바꾸기처럼 바뀐 것) 그것 */
      var pv8 = (an.pv || []).slice(0, -1), p8 = null, i8 = pv8.length - 1; while (i8 >= 0 && !pv8[i8].isConnected) i8--; if (i8 >= 0) p8 = pv8[i8];
      if (p8 && p8.parentNode !== fl) p8 = null;
      var nb = bs[p8 ? bs.indexOf(p8) + 1 : 0]; an.a = nb && !KNOWN.has(nb) ? nb : p8;
      if (!an.a) { an.g = an.side ? an.g : Math.min(an.g, GT582); if (!an.side && !an.from && flows()[0] !== fl && (!brkAt(fl) || BOWN.has(fl.closest(".oe-pw")))) an.from = fl; }   /* 이어지는 쪽 맨 위 줄을 지워 사진이 맨 위가 되면, 앞 쪽에 자리가 날 때 앞 쪽 글 다음으로 올라가게 */
    }
    if (!an.side && an.a && an.a.parentNode === fl && cb && !(an.nx && (!an.nx.isConnected || an.nt != null && an.nx.textContent !== an.nt))) {   /* 12-30 nx = 바로 뒤에 있던 블록. 그것이 없어지거나 글이 줄고 새 블록이 왔으면 '바뀐 것'(목록 풀기 · 제목으로 · 목록 가운데서 나뉨)이지 위 문단 끝 Enter가 아님 */
      var i = bs.indexOf(an.a), j = i; while (j + 1 < bs.length && !KNOWN.has(bs[j + 1])) j++;
      if (j > i) { for (var k = i + 1; k <= j; k++) if (bs[k] === cb) { an.a = bs[j]; break; } }
    }
  }
  var GT582 = 16;
  function ancY(an, fl) { var ft = ancTop(fl); return !an.a ? ft + an.g : !an.a.nodeType ? ancBot(an.a) + an.g : (an.side ? ft + lineTop(an.a, fl) : blkBot(an.a, fl)) + an.g; }   /* 붙은 것이 사진(밀고 들어온 사진 다음)이면 그 사진 아래끝 */
  function ancPut(pi, m) {   /* 사진 · 제목 · 빈 자리의 화면 자리만 옮김(다시 그리지 않음 — 깜빡임 없음) */
    ANCY.set(m, m.y); var pg = pageOf(pi); if (!pg) return;
    var b = pg.querySelector(':scope > .ob-img[data-img="' + m.id + '"]'), c = pg.querySelector(':scope > .ob-cap[data-cap="' + m.id + '"]'), h = pg.querySelector(':scope > .oe-hole[data-hole="' + m.id + '"]');
    if (b) b.style.top = m.y + "px"; if (c) c.style.top = (m.y + m.h + 10) + "px"; if (h) h.style.top = m.y + "px";
  }
  /* 그 쪽 사진을 위에서부터 붙은 블록에 맞춤. 바뀐 게 있으면 true.
     먼저 지금 배치에서 모두 재 보고(대부분은 여기서 끝 — 줄 수가 안 바뀐 글자 입력), 하나라도 다르면 위에서부터 한 장씩 다시 놓음:
     아직 안 놓은 사진의 자리는 빼고 글을 흘린 뒤(예전 자리가 글을 밀어 붙은 블록의 자리를 틀리게 하므로) 그 사진의 자리를 정하고 → 다음 사진 */
  function ancPass(pi, keepGap) {
    var any = ancPass0(pi); if (keepGap || (!E.live && !E.ancLive) || E.rf || (E.dragL && E.dragL.length)) return any;   /* 사진을 끄는 동안은 다른 사진의 간격을 건드리지 않음(Esc로 취소하면 그대로여야 함) */
    /* 12-30 사진 뒤에 오는 글이 사진 위 빈틈(붙은 글과의 간격이 큰 곳)으로 들어가면 차례가 바뀜 → 그 사진의 간격을 16으로 줄이고 다시 맞춤 */
    for (var n8 = 0; n8 < 6; n8++) {
      var fl = flows()[pi], hit = null; if (!fl || isC()) return any; var bs = null, ft = 0;
      pgImgs(pi).some(function (m) {
        var an = ANC.get(m); if (!ancIs(m) || !an || an.side || m.hole || an.g <= 40) return false; if (an.a && (!an.a.nodeType || an.a.parentNode !== fl)) return false;
        if (!bs) { bs = ancBlocks(fl); ft = ancTop(fl); } var nb = bs[an.a ? bs.indexOf(an.a) + 1 : 0]; if (!nb || nb === an.mid || ft + lineTop(nb, fl) >= m.y - 1) return false;   /* mid = 처음부터 사진이 가운데 들어 있던 문단(문단 중간에 놓은 사진)은 그대로 */ hit = an; return true;
      });
      if (!hit) return any; hit.g = GT582; ancPass0(pi); any = true;
    }
    return any;
  }
  function ancPass0(pi) {
    var fl = flows()[pi], pg = pageOf(pi), P = E.doc.pages[pi]; if (!fl || !pg || isC() || !P) return false;
    var bs = ancBlocks(fl), list = pgImgs(pi).filter(function (m) { return ancIs(m) && ANC.get(m); });
    if (!list.length) { bs.forEach(function (b) { KNOWN.add(b); }); return false; }
    if (fl.parentNode.scrollTop) fl.parentNode.scrollTop = 0;   /* 12-30 브라우저가 굴린 글 칸을 제자리로(재기 전에) */
    var cb = ancCaretB(), ft = ancTop(fl), any = false;
    list.sort(function (a, b) { return a.y - b.y; });
    list.forEach(function (m) { ancFix(ANC.get(m), fl, bs, cb); });
    /* 12-30 다른 쪽에서 막 넘어온 사진이 있으면 예전 쪽의 y가 아니라 붙은 글의 차례로 놓음 — y로 세우면 넘어온 사진이 그 쪽 사진 뒤로 가서 붙은 글과 떨어졌음 */
    var mv8 = list.filter(function (m) { return ANCN.has(m); });
    if (mv8.length) {
      var ord8 = function (m, n) { var a = ANC.get(m); return !a || !a.a ? -1 : a.a.nodeType ? bs.indexOf(a.a) : n > 8 ? -1 : ord8(a.a, n + 1) + 0.5; }, o8 = new Map(); list.forEach(function (m) { o8.set(m, ord8(m, 0)); });
      list.sort(function (a, b) { return o8.get(a) - o8.get(b) || a.y - b.y; });
      mv8.forEach(function (m) { ANCN.delete(m); });
    }
    var here = list.filter(function (m) { var an = ANC.get(m); return !an.a || (an.a.nodeType ? an.a.parentNode === fl : P.imgs.indexOf(an.a) > -1); });   /* 붙은 블록이 다른 쪽에 있는 사진 = 쪽 넘김이 옮김(ancInto) */
    var tgt = function (m) { var y = Math.round(ancY(ANC.get(m), fl)); return Math.max(0, Math.min(PH - m.h, y)); };
    if (mv8.length || here.some(function (m) { return tgt(m) !== m.y; })) {   /* 12-30 막 넘어온 사진은 y가 우연히 같아도 글이 피할 자리를 꼭 다시 놓음(안 그러면 글이 사진 위에 겹침) */
      var rest = P.imgs.filter(function (m) { return here.indexOf(m) < 0; }), done = [], fixed = rest.filter(function (z) { return z.wrap !== "over"; }), y5 = new Map(); P.imgs.forEach(function (z) { y5.set(z, mv8.indexOf(z) > -1 ? NaN : z.y); });
      here.forEach(function (m) {
        w.OBP.wrap(pg, { imgs: rest.concat(done) });
        var y = tgt(m);
        /* #585 C 글을 따라 내려가다 다른 사진(끄는 사진 · 이미 놓인 위 사진)과 만나면 그 아래로 16 떼고(가로로 14 넘게 떨어져 있으면 안 만난 것) */
        for (var n5 = 0; n5 < 8; n5++) {
          var all5 = fixed.concat(done), o5 = null, g5 = FG;
          for (var q5 = 0; q5 < all5.length && !o5; q5++) { var z5 = all5[q5], was = y5.get(m) - (y5.get(z5) + fHH(z5)), nd = was >= 0 && was < FG ? was : FG; if (fHit([z5], m, m.x, y, 14, nd)) { o5 = z5; g5 = nd; } }   /* 예전부터 16보다 가까이 놓여 있던 사이는 그대로 */
          if (!o5) break; y = Math.round(o5.y + fHH(o5) + g5);
        }
        if (y !== m.y) { m.y = y; ancPut(pi, m); any = true; }
        done.push(m);
      });
      w.OBP.wrap(pg, P);
    }
    here.forEach(function (m) { var an = ANC.get(m); an.ix = an.a && an.a.nodeType ? bs.indexOf(an.a) : -1; an.pv = an.ix > -1 ? bs.slice(0, an.ix + 1) : null; an.nx = an.ix > -1 ? bs[an.ix + 1] || null : null; an.nt = an.nx ? an.nx.textContent : null; });
    bs.forEach(function (b) { KNOWN.add(b); });
    return any;
  }
  /* ---- #582 C 쪽 넘김: 사진은 붙은 블록을 따라 쪽을 옮김 ---- */
  function ancMove(m, pj, pi) {   /* 사진 한 장을 pj쪽 → pi쪽(자료 + 화면의 사진 · 제목 · 빈 자리 — 다시 그리지 않고 옮김) */
    var src = pgImgs(pj), k = src.indexOf(m); if (k < 0 || pj === pi) return; src.splice(k, 1); pgImgs(pi).push(m); ANCN.add(m);
    var a = pageOf(pj), b = pageOf(pi); if (!a || !b) return; var foot = b.querySelector(".ob-pfoot");
    [':scope > .ob-img[data-img="' + m.id + '"]', ':scope > .ob-cap[data-cap="' + m.id + '"]', ':scope > .oe-hole[data-hole="' + m.id + '"]'].forEach(function (q) { var n = a.querySelector(q); if (n) b.insertBefore(n, foot); });
    if (E.selId === m.id && E.selPi === pj) E.selPi = pi;
  }
  function ancHere(pi) { var fl = flows()[pi]; return pgImgs(pi).filter(function (m) { var an = ANC.get(m); return ancIs(m) && an && (!an.a || (an.a.nodeType ? an.a.parentNode === fl : pgImgs(pi).indexOf(an.a) > -1)); }); }
  /* 붙은 블록이 pi쪽 글 칸으로 옮겨 온 사진을 데려옴. 밀고 들어온 글 · 사진에 붙여 뒀던 '원래 그 쪽 맨 위 사진'(prev)은 그 글 · 사진이 떠나면 원래 붙은 자리로 */
  function ancInto(pi) {
    var fl = flows()[pi], hit = [], n = flows().length;
    for (var j = 0; j < n; j++) {
      pgImgs(j).slice().forEach(function (m) {
        var an = ANC.get(m); if (!an || !ancIs(m)) return;
        /* 12-30 앞 쪽으로 당겨 봤다가 안 들어가 글이 제자리로 돌아왔으면 붙은 것도 그대로 되돌림(예전엔 붙은 글을 잃고 쪽 맨 위에 남아 그 글보다 앞에 왔음) */
        if (!an.a && an.pb && an.pb.a.parentNode === flows()[j]) { an.a = an.pb.a; an.g = an.pb.g; an.prev = an.pb.prev; an.from = an.pb.from; an.pb = null; if (hit.indexOf(j) < 0) hit.push(j); return; }
        if (!an.a) return;
        var gone = an.a.nodeType ? an.a.parentNode !== flows()[j] : pgImgs(j).indexOf(an.a) < 0;
        /* 12-30 붙어 있던 글이 앞 쪽으로 돌아간 때만 원래 자리(쪽 맨 위)로 — 뒤쪽으로 더 밀린 때도 되돌려서 사진이 그 글보다 앞에 남았음 */
        var ja = gone && an.a.nodeType ? flows().indexOf(an.a.parentNode) : -1;
        if (gone && an.prev && an.a.nodeType && !an.a.isConnected) return;
        if (gone && an.prev && !(ja > j)) { an.pb = an.a.nodeType ? { a: an.a, g: an.g, prev: an.prev, from: an.from } : null; an.a = an.prev.a; an.g = an.prev.g; an.prev = null; if (hit.indexOf(j) < 0) hit.push(j); return; }
        if (j !== pi && an.a.nodeType && an.a.parentNode === fl) { ancMove(m, j, pi); if (hit.indexOf(j) < 0) hit.push(j); }
      });
    }
    hit.forEach(function (j) { if (j !== pi && pageOf(j)) { w.OBP.wrap(pageOf(j), E.doc.pages[j]); } });
    return hit.length > 0;
  }
  /* 그 쪽 맨 위(붙은 글 없음)에 있는 글 사이 사진들 · 앞 쪽 글이 그 쪽 앞으로 들어오면 그 글(pusher) 다음으로 */
  function topsOf(pi) { return pgImgs(pi).filter(function (m) { var a = ANC.get(m); return ancIs(m) && a && !a.a && !a.side; }); }
  function topsPush(tops, pusher) {
    var ty9 = tops.reduce(function (n9, t9) { return Math.min(n9, t9.y); }, 1e9);
    tops.forEach(function (t9) { var a9 = ANC.get(t9); a9.pb = null;
      if (a9.from && a9.from === pusher && a9.g0 != null) { a9.a = pusher; a9.g = a9.g0; a9.from = null; a9.prev = null; return; }   /* 12-30 먼저 넘어와 있던 사진의 원래 글이 따라 넘어옴 = 원래대로 다시 붙음(간격 그대로 · 돌아갈 때도 같이) */
      a9.prev = { a: null, g: a9.g }; a9.a = pusher; a9.g = GT582 + (t9.y - ty9); });   /* 여러 장이면 서로의 간격 그대로 */
  }
  function ancLimY(pi) { var pin = flows()[pi].parentNode; return pin.offsetTop + pin.clientHeight; }
  function ancBot(m) { return m.y + m.h + w.OBP.capH(m); }
  /* 12-30 앞 쪽으로 당긴 글이, 원래 그 글보다 앞에 있던 사진(글 사이)의 위 빈틈으로 들어갔는지 — 그러면 글과 사진 차례가 바뀌므로 당기지 않음 */
  function ancSkip(pi, bl) {
    if (!E.live && bl.every(function (b) { return b._rp === pi; })) return false;   /* 문서를 여는 동안: 글꼴이 늦게 와서 잠깐 넘어갔던 글은 저장된 쪽 · 자리로 그대로 돌아옴(열기만 했는데 모습이 바뀌면 안 됨) */
    var fl = flows()[pi], ft = ancTop(fl), L = pgImgs(pi).filter(function (m) { var an = ANC.get(m); return ancIs(m) && an && !an.side && !m.hole && bl.indexOf(an.a) < 0 && !(an.a && !an.a.nodeType && bl.indexOf((ANC.get(an.a) || {}).a) > -1); });
    return L.length > 0 && bl.some(function (b) { var y = ft + lineTop(b, fl); return L.some(function (m) { return y < m.y; }); });
  }
  function ancOverAny(pi) { var lim = ancLimY(pi); return ancHere(pi).some(function (m) { return ancBot(m) > lim + 0.5 && m.h + w.OBP.capH(m) < flows()[pi].parentNode.clientHeight; }); }
  /* 쪽 아래를 넘은 사진: 글 사이 = 그 사진부터(붙은 블록 다음 글 포함) 다음 쪽으로 · 글 옆 = 붙은 문단부터 한 묶음으로. 쪽보다 큰 사진 · 쪽 맨 위 사진 · 맨 앞 문단의 글 옆 사진은 그대로 */
  function ancOver(pi, bs) {
    var lim = ancLimY(pi), ph = flows()[pi].parentNode.clientHeight, out = null, here = ancHere(pi).sort(function (a, b) { return a.y - b.y; });
    here.some(function (m) {
      if (ancBot(m) <= lim + 0.5 || m.h + w.OBP.capH(m) >= ph) return false;
      var an = ANC.get(m); if (!an.a || !an.a.nodeType) return false;
      var a = bs.indexOf(an.a); if (a < 0) return false;
      if (an.side) { if (a < 1) return false; out = { cut: a, imgs: [] }; return true; }
      out = { cut: a + 1, imgs: here.filter(function (z) { var zn = ANC.get(z); return !zn.side && zn.a === an.a && z.y >= m.y - 40; }) };   /* 같은 줄(세로 40 안)의 사진은 같이 */
      return true;
    });
    return out;
  }
  /* 다음 쪽 맨 위로 넘어가 있던 사진(from)을 자리가 나면 다시 데려옴. 못 데려오면 true = 그 뒤의 글도 당기지 않음(글이 사진 앞으로 가면 안 됨) */
  function ancReturn(pi) {
    var list = pgImgs(pi + 1).filter(function (m) { var an = ANC.get(m); return ancIs(m) && an && an.from && !an.a; }).sort(function (a, b) { return a.y - b.y; });
    if (!list.length) return false;
    var fl = flows()[pi], bs = ancBlocks(fl), last = bs[bs.length - 1] || null, ft = ancTop(fl), lb5 = last ? blkBot(last, fl) : ft, base = lb5, lim = ancLimY(pi), y0 = list[0].y;
    ancHere(pi).forEach(function (m) { var an = ANC.get(m); if (!an.side && an.a === last) base = Math.max(base, ancBot(m)); });   /* 마지막 블록 아래에 이미 있는 글 사이 사진 다음 */
    var an0 = ANC.get(list[0]), gap = last && an0.from === last && an0.g0 != null && base === lb5 ? an0.g0 : last || base > ft ? GT582 : 1;   /* 원래 붙어 있던 블록 다음으로 돌아가면 원래 간격 그대로 */
    if (list.some(function (m) { return base + gap + (m.y - y0) + m.h + w.OBP.capH(m) > lim + 0.5; })) return true;
    list.forEach(function (m) { var y = Math.round(base + gap + (m.y - y0)); ancMove(m, pi + 1, pi); m.y = y; ancPut(pi, m); ANC.set(m, { a: last, g: last ? y - lb5 : y - ft, ix: last ? bs.length - 1 : -1, pv: last ? bs.slice() : null, side: false, from: null }); });
    w.OBP.wrap(pageOf(pi), E.doc.pages[pi]); w.OBP.wrap(pageOf(pi + 1), E.doc.pages[pi + 1]);
    return false;
  }
  /* 당길 때 그 블록에 붙은 사진까지 들어갈 높이: 글 옆 = 문단 첫 줄 위 ~ 사진 아래끝 · 글 사이(블록 다음) = 간격 + 사진 + 제목 */
  function ancNeed(pi, b, fl) {
    var side = 0, line = 0, ft = ancTop(fl);
    pgImgs(pi).forEach(function (m) { var an = ANC.get(m); if (!an || an.a !== b || !ancIs(m)) return; if (an.side) side = Math.max(side, ancBot(m) - (ft + lineTop(b, fl))); else line = Math.max(line, ancBot(m) - (ft + b.offsetTop + b.offsetHeight)); });
    return { side: side, line: line };
  }
  function ancNow() { if (!E || !E.doc || isC()) return; E.ancLive = true; ancSync(); }
  /* 글이 바뀐 바로 그때(같은 프레임) 모든 쪽의 사진을 맞춤 — 쪽 넘김(reflow)은 그 뒤 */
  function ancSync() {
    if (!E || !E.doc || isC()) return false; var any = false;
    flows().forEach(function (f, i) { if (ancPass(i)) any = true; });
    if (any && E.selId) imgPaint();
    return any;
  }
  /* #579 B 예전 사진(g 1)을 편집 화면에서 옮기거나 크기 · 배치를 바꾸면 새 규칙 사진(#586 ⑦ g 3 = 글 사이 사진 위도 16)으로 — 예전 자리 기억(gd)은 버림.
     세로 자리는 그대로인 글 사이 사진(크기 · 정렬만 바꿈)은 1px 내림 — 글이 피하는 위끝(예전 사진 위 15 = 내린 사진 위 16)이 그대로라 위 글이 안 밀림 */
  var GSIG = w.WeakMap ? new WeakMap() : null;
  function gapSeen(pi) {
    if (!GSIG) return;
    pgImgs(pi).forEach(function (m) { if (m.g !== 1) return; var sg = [m.x, m.y, m.w, m.h, m.wrap || "", m.al || ""].join(), b = GSIG.get(m); if (b == null) GSIG.set(m, sg); else if (b !== sg) { if (m.wrap === "line" && +b.split(",")[1] === m.y && m.y + m.h + w.OBP.capH(m) + 1 <= PH - MG) m.y += 1; m.g = 3; delete m.gd; } });
  }
  function imgsLayer(pi) {
    var pg = pageOf(pi); if (!pg) return false; gapSeen(pi);
    Array.prototype.slice.call(pg.querySelectorAll(":scope > .ob-img, :scope > .ob-cap")).forEach(function (n) { n.remove(); });
    var foot = pg.querySelector(".ob-pfoot"), tmp = d.createElement("div");
    pgImgs(pi).slice().sort(function (a, b) { return (a.z || 0) - (b.z || 0); }).forEach(function (m) { tmp.innerHTML = w.OBP.imgHtml(m); while (tmp.firstChild) pg.insertBefore(tmp.firstChild, foot); });   /* #462 사진 + 제목 */
    fillEd(pg); holeDraw(pg, pi);
    w.OBP.wrap(pg, E.doc.pages[pi]); ancDerive(pi, true); return true;   /* #582 사진을 손댔으면 지금 자리에서 붙을 블록을 다시 정함(#584 손댄 사진만 — 다른 사진은 붙은 블록 그대로) */
  }
  function fillEd(root) { if (root) w.OBP.fillImgs(root, [A.H.key(), A.H.oldKey ? A.H.oldKey() : ""], "", A.imgFetch); }   /* #482 */
  function imgBox() { if (!E.selId) return null; var pg = pageOf(E.selPi); return pg && pg.querySelector('.ob-img[data-img="' + E.selId + '"]'); }
  function imgSel(pi, id) {
    if (pi == null) { E.selId = null; E.selPi = null; } else { E.selId = id; E.selPi = pi; if (E.ms) { E.ms = null; msPaint(); } }
    imgPaint();
  }
  /* 고른 사진: 파란 테두리 · 모서리 손잡이 4개 · 위 작은 메뉴 · 오른쪽 사진 서식 카드 */
  function imgPaint() {
    Array.prototype.forEach.call(d.querySelectorAll("#oePgs .ob-img.oe-on"), function (n) { n.classList.remove("oe-on"); Array.prototype.forEach.call(n.querySelectorAll(".oe-ih"), function (h) { h.remove(); }); });
    var it = d.getElementById("oeIT"), card = d.getElementById("oeImgC"), b = imgBox(), m = b && imgOf(E.selPi, E.selId);
    if (!b || !m) { if (it) it.hidden = true; if (card) card.remove(); capPh(null, null); imBtns(); return; }
    b.classList.add("oe-on"); b.style.setProperty("--ik", 1 / (E.k || 1));
    var fresh0 = E.mvImg !== E.selId; E.mvImg = E.selId;
    ["nw", "ne", "sw", "se"].forEach(function (c, k) { var h = d.createElement("span"); h.className = "oe-ih " + c; h.dataset.hd = c; b.appendChild(h); if (fresh0) mv(h, [{ opacity: 0, transform: "scale(.3)" }, { opacity: 1, transform: "none" }], 180, { delay: k * 30 }); });   /* 34 손잡이 0.18 · 30ms씩 */
    /* #369 ③ 떠 있던 도구 줄 대신 사진 오른쪽 위 바깥 ✕ 하나(맨 앞 · 맨 뒤는 사진 서식 카드) */
    if ((+m.w || 0) >= 72 && (+m.h || 0) >= 72) { var bx = d.createElement("button"); bx.type = "button"; bx.className = "oe-ih oe-bx"; bx.dataset.im = "del"; bx.setAttribute("aria-label", "사진 삭제"); bx.title = "사진 삭제 (Del)"; bx.innerHTML = svg(IC.x, 14, 2.4); b.appendChild(bx); }   /* #513 ✕ = 사진 안쪽 오른쪽 위 · 작은 사진(72 미만)은 숨김(Delete · 오른쪽 메뉴) */
    if (it) it.hidden = true;
    var rp = d.getElementById("oeRp"); if (!rp) return;
    /* #548 ⑩ 줄 = 이름표 44 + 간격 10 + 칸(36 · 모서리 10), 순서 바꾸기 · 자르기 / 제목 / 크기 / 정렬 / 배치 / 링크 / 순서 / 삭제 */
    var row = function (t, h, cls) { return '<div class="oe-prow' + (cls ? ' ' + cls : '') + '"><span class="pl">' + t + '</span>' + h + '</div>'; }, ak = imAl(E.selPi, m), lk = w.OBP.linkOf(m);
    var html = '<div class="oe-cardh">' + svg(IC.img, 17, 2.3) + '사진 서식</div>' + '<div class="oe-two oe-rplb"><button type="button" class="oe-pt" data-im="rpl">사진 바꾸기</button><button type="button" class="oe-pt" data-im="crop">자르기</button></div>' +   /* #462 ⑤ */
      row("제목", '<input class="k-in oe-capin" id="oeCap" maxlength="40" placeholder="사진 제목" autocomplete="off" value="' + esc(w.OBP.capOf(m)) + '" aria-label="사진 제목">') +
      row("크기", '<div class="oe-wh"><input class="k-in" id="oeIw" inputmode="numeric" value="' + Math.round(m.w) + '" aria-label="너비"><span>×</span><input class="k-in" id="oeIh" inputmode="numeric" value="' + Math.round(m.h) + '" aria-label="높이">' +
      '<button type="button" class="oe-lockb" data-im="lock" aria-pressed="' + (m.free ? 'false' : 'true') + '" title="' + (m.free ? '비율 따로' : '비율 고정') + '">' + svg(m.free ? '<rect x="5" y="11" width="14" height="9.5" rx="2"/><path d="M8.5 11V8a3.5 3.5 0 0 1 6.8-1.2"/>' : IC.lock, 16, 2.3) + '</button></div>') +
      row("정렬", '<div class="oe-seg2 oe-seg3' + (ak === "full" ? ' off" title="글 너비에 꽉 찬 사진이에요' : '') + '">' + [["l", "왼쪽", "l"], ["c", "가운데", "hc"], ["r", "오른쪽", "r"]].map(function (a) { return '<button type="button" data-ial="' + a[0] + '" aria-pressed="' + (ak === a[0]) + '" title="' + a[1] + '" aria-label="사진 ' + a[1] + ' 맞춤"' + (ak === "full" ? ' disabled' : '') + '>' + svg(AL_IC[a[2]], 18, 2) + '</button>'; }).join("") + '</div>') +
      row("배치", '<div class="oe-seg2 oe-seg3"><button type="button" data-im="line" aria-pressed="' + (m.wrap === "line") + '" title="글과 함께 움직임 — 옆에 글 없음">글 사이</button><button type="button" data-im="side" aria-pressed="' + (m.wrap !== "line" && m.wrap !== "over") + '" title="글과 함께 움직임 — 옆으로 글이 흐름">글 옆</button><button type="button" data-im="over" aria-pressed="' + (m.wrap === "over") + '" title="쪽에 고정 — 글이 바뀌어도 그 자리">자유 배치</button></div>') +   /* #475 ① 배치 3가지 */
      (m.wrap === "over" ? row("세로", '<div class="oe-seg2 oe-seg3" title="세로 맞춤">' + ["t", "vc", "b"].map(function (k) { return '<button type="button" data-al1="' + k + '" title="쪽 ' + AL_T[k] + '" aria-label="쪽 ' + AL_T[k] + '">' + svg(AL_IC[k], 18, 2) + '</button>'; }).join("") + '</div>', "oe-al1") : '') +   /* #473 ④ 쪽 기준은 1개도 */
      row("링크", '<div class="oe-ilk' + (lk ? ' has' : '') + '"><button type="button" class="u" data-im="link" title="' + esc(lk ? "눌러서 고치기 — " + (/^#ob:/.test(lk) ? lkName(lk) : lk) : "눌러서 주소 넣기") + '">' + esc(lk ? lkName(lk) : "주소 넣기") + '</button>' + (lk ? '<button type="button" class="b" data-im="lkopen" title="열기" aria-label="링크 열기">' + svg('<path d="M14 5h5v5M19 5l-8 8M18 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4"/>', 15, 2.3) + '</button><button type="button" class="b" data-im="lkx" title="빼기" aria-label="링크 빼기">' + svg(IC.x, 15, 2.3) + '</button>' : '') + '</div>') +
      row("순서", '<div class="oe-two"><button type="button" class="oe-pt" data-im="front">맨 앞</button><button type="button" class="oe-pt" data-im="back">맨 뒤</button></div>') +
      '<button type="button" class="oe-pt dg full" data-im="del">' + svg(IC.bin, 15, 2.3) + '사진 삭제</button>';
    if (!card) { card = d.createElement("div"); card.className = "oe-card oe-imgc"; card.id = "oeImgC"; var tools = rp.querySelector(".oe-tools"); tools.parentNode.insertBefore(card, tools); }   /* #369 ① 저장 → 사진 서식 → 쓰기 도구 */
    var focusId = d.activeElement && /^oeI[wh]$|^oeCap$/.test(d.activeElement.id) ? d.activeElement.id : "";
    if (!focusId) { card.innerHTML = html; wireCard(card); }
    else if (focusId !== "oeCap") { var o = card.querySelector(focusId === "oeIw" ? "#oeIh" : "#oeIw"); if (o) o.value = Math.round(focusId === "oeIw" ? m.h : m.w); }
    capPh(b, m); imBtns();
  }
  function wireCard(card) {
    card.addEventListener("click", function (e) { var q = e.target.closest("[data-ial]"); if (q && E && E.selId && !q.disabled) { imgAlign(q.dataset.ial); return; } });
    card.addEventListener("click", function (e) { var b = e.target.closest("[data-al1]"); if (!b || !E || !E.selId) return; var m = imgOf(E.selPi, E.selId); if (m) msAlign(b.dataset.al1, { pi: E.selPi, m: m }); });
    var ci = card.querySelector("#oeCap");   /* #462 ④ 사진 제목 — 쓰는 대로 사진 아래에 · 칸을 떠나면 저장(글이 피하는 자리도 다시) */
    if (ci) {
      ci.addEventListener("input", function () { var m = imgOf(E.selPi, E.selId); if (!m) return; m.cap = ci.value.slice(0, 40); capLive(E.selPi, m); });
      ci.addEventListener("keydown", function (ev) { if (ev.key === "Enter") { ev.preventDefault(); ci.blur(); } });
      ci.addEventListener("change", function () { capDone(E.selPi, E.selId); });
    }
    ["oeIw", "oeIh"].forEach(function (id) {
      var el = card.querySelector("#" + id);
      el.addEventListener("input", function () {
        var m = imgOf(E.selPi, E.selId); if (!m) return; var v = parseInt(el.value.replace(/\D/g, ""), 10); if (!v || v < 20) return;
        var r = m.w / m.h;
        if (id === "oeIw") { m.w = Math.min(v, w.OBP.PW); if (!m.free) m.h = Math.round(m.w / r); } else { m.h = Math.min(v, PH); if (!m.free) m.w = Math.round(m.h * r); }
        m.x = Math.min(m.x, w.OBP.PW - m.w); m.y = Math.min(m.y, PH - m.h); alFix(E.selPi, m); imgsChanged(E.selPi);
      });
      el.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); el.blur(); } });
      el.addEventListener("blur", function () { imgPaint(); });
    });
  }
  function imgAct(a) {
    var pi = E.selPi, m = imgOf(pi, E.selId); if (!m) return;
    if (a === "rpl") { imgPick(pi, m.id); return; }
    if (a === "crop") { cropStart(pi, m.id); return; }
    if (a === "link") { linkPop(null, null, { pi: pi, id: m.id }); return; }
    if (a === "lkopen") { imgLinkOpen(m); return; }
    if (a === "lkx") { imgLinkSet(pi, m.id, ""); return; }
    var list = pgImgs(pi);
    if (a === "del") { imgDrop(pi, m); E.selId = null; imgsChanged(pi, true); toastUndo("사진 삭제", function () { if (E) undo(); }); return; }   /* #543 자리는 비워 둠 */
    if (a === "front") { m.z = list.reduce(function (x, z) { return Math.max(x, z.z || 0); }, 0) + 1; }
    if (a === "back") { var mn = list.reduce(function (x, z) { return Math.min(x, z.z || 0); }, 0); m.z = mn - 1; }
    if (a === "side" || a === "over" || a === "line") { m.wrap = a; if (m.g !== 3) { m.g = 3; delete m.gd; } fTouch(m); }   /* #585 G 버튼을 눌러도 사진 자리는 그대로(겹치게 되면 imgsChanged가 떼어 놓음) */
    if (a === "lock") { m.free = !m.free; if (!m.free) delete m.free; imgPaint(); return; }
    imgsChanged(pi, true);
  }
  /* ---------- #396 사진 — 오른쪽 버튼 메뉴 · 사진 바꾸기 ---------- */
  function toastUndo(msg, undo0) {   /* 알림 + [되돌리기] 3초 */
    var t = d.getElementById("toast"); if (!t) { A.H.toast(msg); return; }
    t.innerHTML = '<span class="t-m">' + esc(msg) + '</span><button type="button" class="t-undo">되돌리기</button>'; t.classList.add("show", "act");
    clearTimeout(E.tuT); E.tuT = setTimeout(function () { t.classList.remove("show"); }, 3000);
    t.querySelector(".t-undo").addEventListener("click", function () { clearTimeout(E.tuT); t.classList.remove("show"); undo0(); });
  }
  function imgReplace(pi, id, file) {   /* 같은 자리 · 같은 너비 · 같은 배치 · 같은 앞뒤 순서 — 높이만 새 사진 비율로 */
    var m = imgOf(pi, id); if (!m || !file) return;
    if (!/^image\//.test(file.type)) { A.H.toast("사진 파일만 넣을 수 있어요"); return; }
    var pg = pageOf(pi), box = pg && pg.querySelector('.ob-img[data-img="' + id + '"]'); if (box) box.classList.add("oe-rbusy");
    flush();
    shrink(file).then(function (r) {
      var nid = A.uid("i"), nh = Math.round(m.w * r.h / r.w); if (m.y + nh > PH) nh = Math.max(20, PH - m.y);
      var was = m.hole; delete m.hole; m.id = nid; m.src = r.src; m.h = nh; delete m.f; delete m.crop;   /* #462 사진을 바꾸면 자르기 범위는 풀림 */ if (A.keepOrig) A.keepOrig(nid, file);   /* 새 파일 이름 — 이전 사진은 지우지 않고 버전 기록에 남음 */
      E.selId = nid; E.selPi = pi; imgsChanged(pi, true);
      var nb = pageOf(pi) && pageOf(pi).querySelector('.ob-img[data-img="' + nid + '"]'); mv(nb, [{ opacity: 0 }, { opacity: 1 }], 240);
      toastUndo(was ? "사진을 넣었어요" : "사진을 바꿨어요", function () { if (E) undo(); });
    }).catch(function () { if (box) box.classList.remove("oe-rbusy"); A.H.toast("'" + (file.name || "사진") + "' 사진을 열지 못했어요"); });
  }
  function imgPick(pi, id) { var f = d.createElement("input"); f.type = "file"; f.accept = "image/*"; f.onchange = function () { if (f.files && f.files[0]) imgReplace(pi, id, f.files[0]); }; f.click(); }
  function imgNat(pi, id) {   /* 원래 크기로(본문 너비 · 쪽 높이 안) */
    var m = imgOf(pi, id), pg = pageOf(pi), el = pg && pg.querySelector('.ob-img[data-img="' + id + '"] img'); if (!m || !el || !el.naturalWidth) return;
    var CW = w.OBP.PW - MG * 2, wd = Math.min(el.naturalWidth, CW), ht = Math.round(wd * el.naturalHeight / el.naturalWidth); if (ht > PH - MG * 2) { ht = PH - MG * 2; wd = Math.round(ht * el.naturalWidth / el.naturalHeight); }
    m.w = wd; m.h = ht; m.x = Math.max(0, Math.min(m.x, w.OBP.PW - wd)); m.y = Math.max(0, Math.min(m.y, PH - ht)); alFix(pi, m); imgsChanged(pi, true);
  }
  function imgCopy(pi, id) {
    var pg = pageOf(pi), el = pg && pg.querySelector('.ob-img[data-img="' + id + '"] img'); if (!el) return;
    try {
      var cv = d.createElement("canvas"); cv.width = el.naturalWidth; cv.height = el.naturalHeight; cv.getContext("2d").drawImage(el, 0, 0);
      cv.toBlob(function (b) { if (!b || !w.ClipboardItem || !navigator.clipboard) { A.H.toast("이 브라우저에서는 사진을 복사할 수 없어요"); return; } navigator.clipboard.write([new w.ClipboardItem({ "image/png": b })]).then(function () { A.H.toast("사진을 복사했어요"); }, function () { A.H.toast("사진을 복사하지 못했어요"); }); }, "image/png");
    } catch (e) { A.H.toast("사진을 복사하지 못했어요"); }
  }
  function rplMark(ib) { Array.prototype.forEach.call(d.querySelectorAll("#oePgs .oe-rpl"), function (x) { if (x !== ib) { x.classList.remove("oe-rpl"); var t = x.querySelector(".oe-rplt"); if (t) t.remove(); } }); if (ib && !ib.classList.contains("oe-rpl")) { ib.classList.add("oe-rpl"); var t2 = d.createElement("span"); t2.className = "oe-rplt"; t2.textContent = "놓으면 이 사진을 바꿔요"; ib.appendChild(t2); } }
  function imClose() { var m0 = d.getElementById("oeIm"); if (m0) m0.remove(); d.removeEventListener("mousedown", imOut, true); d.removeEventListener("keydown", imKey, true); w.removeEventListener("scroll", imClose, true); }
  var LP = { t: 0, at: 0 };   /* 사진 길게 누르기(손가락) — 메뉴를 연 직후 손을 떼며 오는 mousedown으로 바로 닫히지 않게 */
  function imOut(e) { if (Date.now() - LP.at < 800) return; if (!e.target.closest("#oeIm")) imClose(); }
  function imKey(e) { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); imClose(); } }
  function imMenu(pi, id, cx, cy) {
    imClose(); var m = imgOf(pi, id); if (!m) return; var ro = !!(E.ro && !E.ro.free);
    if (!ro) imgSel(pi, id);
    var it = function (k, ic, t, cls, on) { return '<button type="button" role="menuitem" data-imm="' + k + '"' + (cls ? ' class="' + cls + '"' : '') + '><span class="ic">' + (on ? svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 15, 2.8) : ic ? svg(ic, 15, 2.3) : '') + '</span>' + t + '</button>'; };
    var h = ro ? it("copy", '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M4 16V5a1 1 0 0 1 1-1h11"/>', '복사<kbd>' + (MAC ? '⌘C' : 'Ctrl+C') + '</kbd>') :
      it("rpl", IC.img, "사진 바꾸기…", "ac") + it("crop", CROP_IC, "자르기") + it("cap", '<path d="M4 7h16M4 12h16M8 17h8"/>', "제목 넣기") + it("link", '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>', w.OBP.linkOf(m) ? "링크 고치기" : "링크 넣기") + it("nat", '<path d="M4 9V4h5M20 15v5h-5M4 4l6 6M20 20l-6-6"/>', "원래 크기로") + '<i class="sep"></i>' +
      it("line", "", "글 사이", "", m.wrap === "line") + it("side", "", "글 옆", "", m.wrap !== "line" && m.wrap !== "over") + it("over", "", "자유 배치", "", m.wrap === "over") + it("front", '<path d="M12 19V5M6 11l6-6 6 6"/>', "맨 앞으로") + it("back", '<path d="M12 5v14M6 13l6 6 6-6"/>', "맨 뒤로") + '<i class="sep"></i>' +
      it("copy", '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M4 16V5a1 1 0 0 1 1-1h11"/>', '복사<kbd>' + (MAC ? '⌘C' : 'Ctrl+C') + '</kbd>') + it("del", IC.bin, '지우기<kbd>Del</kbd>', "dg");
    var mm = d.createElement("div"); mm.id = "oeIm"; mm.className = "oe-im"; mm.setAttribute("role", "menu"); mm.innerHTML = h; d.body.appendChild(mm);
    var W0 = mm.offsetWidth, H0 = mm.offsetHeight, x = cx, y = cy; if (x + W0 > w.innerWidth - 8) x = Math.max(8, cx - W0); if (y + H0 > w.innerHeight - 8) y = Math.max(8, cy - H0);   /* 화면 끝이면 안쪽으로 */
    mm.style.left = x + "px"; mm.style.top = y + "px"; mm.style.transformOrigin = (x < cx ? "100%" : "0") + " " + (y < cy ? "100%" : "0");
    mv(mm, [{ opacity: 0, transform: "translateY(6px) scale(.96)" }, { opacity: 1, transform: "none" }], 160);
    mm.addEventListener("click", function (e) { var b = e.target.closest("[data-imm]"); if (!b) return; var k = b.dataset.imm; imClose();
      if (k === "rpl") imgPick(pi, id); else if (k === "crop") cropStart(pi, id); else if (k === "cap") capEdit(pi, id); else if (k === "nat") imgNat(pi, id); else if (k === "copy") imgCopy(pi, id); else { E.selId = id; E.selPi = pi; imgAct(k); } });
    setTimeout(function () { d.addEventListener("mousedown", imOut, true); d.addEventListener("keydown", imKey, true); w.addEventListener("scroll", imClose, true); }, 0);
    var fb = mm.querySelector("button"); if (fb) fb.focus({ preventScroll: true });
  }
  /* 맞춤선 후보(쪽 좌표): 본문 시작 · 본문 끝 · 쪽 가운데 · 다른 사진 가장자리/가운데 · 문단 윗줄 */
  /* #504 점선 가이드 — 끄는 사진(또는 묶음 상자)의 위 · 세로 가운데 · 아래 / 왼쪽 · 가로 가운데 · 오른쪽 6줄을 다른 사진 · 글 · 쪽 여백선 · 쪽 가운데선과 비교.
     붙기 = 축마다 가장 가까운 하나(4px 안) · 붙은 뒤 0.5px 안으로 맞은 선은 모두 그림. 길이 = 맞은 개체들을 잇는 만큼 + 양끝 8(쪽 선과 맞으면 쪽 끝까지) */
  function guidesFor(pi, m, excl) {
    var pg = pageOf(pi), PW0 = w.OBP.PW, xs = [{ v: MG, t: "본문 시작", pg: 1 }, { v: PW0 - MG, t: "본문 끝", pg: 1 }, { v: PW0 / 2, t: "가운데", c: 1, pg: 1 }], ys = [{ v: MG, pg: 1 }, { v: PH - MG, pg: 1 }, { v: PH / 2, t: "가운데", c: 1, pg: 1 }];
    excl = excl || [];
    pgImgs(pi).forEach(function (o) { if (o === m || excl.indexOf(o.id) > -1) return; var sy = [o.y, o.y + o.h], sx = [o.x, o.x + o.w]; xs.push({ v: o.x, s: sy }, { v: o.x + o.w, s: sy }, { v: o.x + o.w / 2, c: 1, s: sy }); ys.push({ v: o.y, s: sx }, { v: o.y + o.h, s: sx }, { v: o.y + o.h / 2, c: 1, s: sx }); });
    var fl = pg.querySelector(".oe-flow"), pin = fl.parentNode, top = pin.offsetTop + fl.offsetTop, left = pin.offsetLeft + fl.offsetLeft;
    Array.prototype.forEach.call(fl.children, function (c) { if (!c.classList.contains("ob-shim")) ys.push({ v: top + c.offsetTop, t: "문단 윗줄", s: [left + c.offsetLeft, left + c.offsetLeft + c.offsetWidth] }); });
    return { xs: xs, ys: ys };
  }
  function snapTo(val, size, list, center) {
    var best = null;
    list.forEach(function (g) {
      [[val, 0], [val + size, size], [val + size / 2, size / 2]].forEach(function (p, k) {
        if (k === 2 && !g.c && !center) return;
        var d0 = Math.abs(p[0] - g.v); if (d0 <= SNAP && (!best || d0 < best.d)) best = { d: d0, at: g.v - p[1], line: g.v, t: g.t };
      });
    });
    return best;
  }
  /* r = 끄는 상자(쪽 좌표) · ed = 크기 바꿀 때 움직이는 변만({ l, r, t, b }) */
  function guideHits(pi, r, excl, ed, m) {
    var G = guidesFor(pi, m, excl), out = [], PW0 = w.OBP.PW;
    function axis(lines, list, vert) {
      var by = {};
      lines.forEach(function (L0) { list.forEach(function (g) { if (Math.abs(L0 - g.v) > 0.5) return; var key = Math.round(g.v * 2) / 2; (by[key] = by[key] || []).push(g); }); });
      Object.keys(by).forEach(function (key) {
        var gs = by[key], v = +key, page = gs.some(function (g) { return g.pg; }), a0 = vert ? r.y : r.x, a1 = vert ? r.y + r.h : r.x + r.w;
        gs.forEach(function (g) { if (g.s) { a0 = Math.min(a0, g.s[0]); a1 = Math.max(a1, g.s[1]); } });
        var t = (gs.filter(function (g) { return g.t && g.pg; })[0] || {}).t || "";
        out.push({ v: vert, at: v, a0: page ? 0 : Math.max(0, a0 - 8), a1: page ? (vert ? PH : PW0) : Math.min(vert ? PH : PW0, a1 + 8), t: t });
      });
    }
    var xl = ed ? [].concat(ed.l ? [r.x] : [], ed.r ? [r.x + r.w] : []) : [r.x, r.x + r.w / 2, r.x + r.w], yl = ed ? [].concat(ed.t ? [r.y] : [], ed.b ? [r.y + r.h] : []) : [r.y, r.y + r.h / 2, r.y + r.h];
    axis(xl, G.xs, true); axis(yl, G.ys, false);
    return out;
  }
  function drawGuides(pg, hits) {
    Array.prototype.forEach.call(pg.querySelectorAll(".oe-gd"), function (n) { n.remove(); });
    if (!hits || !hits.length) return;
    var h = "", lb = 0;
    hits.forEach(function (g) {
      if (g.v) h += '<div class="oe-gd v" style="left:' + g.at + 'px;top:' + g.a0 + 'px;bottom:auto;height:' + Math.max(1, g.a1 - g.a0) + 'px"></div>';
      else h += '<div class="oe-gd h" style="top:' + g.at + 'px;left:' + g.a0 + 'px;right:auto;width:' + Math.max(1, g.a1 - g.a0) + 'px"></div>';
      if (g.t && lb < 2) { lb++; h += g.v ? '<span class="oe-gd lb" style="left:' + (g.at + 6) + 'px;top:' + Math.max(4, g.a0 + 4) + 'px">' + g.t + '</span>' : '<span class="oe-gd lb" style="top:' + (g.at - 30) + 'px;left:' + Math.max(4, g.a0 + 4) + 'px">' + g.t + '</span>'; }
    });
    pg.insertAdjacentHTML("beforeend", h);
  }
  /* #475 ③ 이 줄 바로 위(60px 안)에서 사진(제목 포함)이 끝나면 '사진 줄 다음 줄' */
  function underImg(b) {
    var pw = b.closest(".oe-pw"), pg = pw && pw.querySelector(".ob-page"); if (!pg) return false;
    var k = E.k || 1, pt = pg.getBoundingClientRect().top, fl = b.parentNode;
    var bl = Array.prototype.filter.call(fl.children, function (c) { return !c.classList.contains("ob-shim"); }).map(function (c) { return { c: c, top: (c.getBoundingClientRect().top - pt) / k }; });
    return pgImgs(+pw.dataset.i).some(function (m) {   /* 사진(제목 포함) 아래끝 바로 다음 문단이 이 줄이면 */
      var bot = m.y + m.h + w.OBP.capH(m), first = bl.filter(function (x) { return x.top >= bot - 6; })[0];
      return first && first.c === b && first.top - bot < 160;
    });
  }
  /* #475 ③ 마지막 글 아래 · 사진 옆 빈 곳을 누르면 — 커서가 사진 뒤 자리로 가지 않게.
     글 아래 빈 곳(마지막 쪽) = 맨 끝 새 줄(왼쪽) · 사진이 비운 자리(.ob-shim) = 그 높이 바로 다음 문단 앞 */
  function emptyDown(e) {
    if (!E || (E.ro && !E.ro.free) || e.button !== 0 || e.shiftKey) return false;
    var t = e.target; if (!t.closest || t.closest(".ob-img, .ob-cap, .oe-ih, .oe-gd, .ob-pfoot, .ob-dhead, table, a")) return false;
    var f = t.closest(".oe-flow"), pw = t.closest("#oePgs .oe-pw");
    if (!f && pw && (t.classList.contains("ob-page") || t.classList.contains("ob-pin"))) f = pw.querySelector(".oe-flow");
    if (!f) return false;
    var shim = t.classList && t.classList.contains("ob-shim");
    if (!shim && t !== f && !t.classList.contains("ob-page") && !t.classList.contains("ob-pin")) return false;
    var blocks = Array.prototype.filter.call(f.children, function (c) { return !c.classList.contains("ob-shim"); }); if (!blocks.length) return false;
    var y = e.clientY, last = blocks[blocks.length - 1], lr = last.getBoundingClientRect();
    if (!shim && y <= lr.bottom) return false;   /* 글 사이 빈칸은 브라우저 그대로 */
    e.preventDefault();
    if (!shim) {
      var lastPage = flows().indexOf(f) === flows().length - 1;
      var empty = last.tagName === "P" && !last.textContent.trim() && !last.querySelector("img,table");
      if (empty) { last.classList.remove("ob-al-c", "ob-al-r"); caretIn(last); return true; }
      if (lastPage) { var p = newP(); f.appendChild(p); caretIn(p); changed(true); return true; }
      caretIn(last, true); return true;
    }
    var nx = blocks.filter(function (c) { return c.getBoundingClientRect().bottom > y; })[0] || last;
    caretIn(nx, nx === last && last.getBoundingClientRect().bottom < y); return true;
  }
  function leadOf(b) {   /* 첫 줄 글자 위끝까지 = (줄 높이 − 글자 크기) ÷ 2 · 표 · 상자 · 선은 0 */
    if (!b || !/^(P|H3|UL|OL)$/.test(b.tagName) || b.classList.contains("ob-call") || b.classList.contains("ob-path")) return 0;
    var cs = getComputedStyle(b), lh = parseFloat(cs.lineHeight), fs = parseFloat(cs.fontSize); return isNaN(lh) || isNaN(fs) ? 0 : Math.max(0, (lh - fs) / 2);
  }
  function sideY(pg, f, at) {   /* 쪽 좌표 */
    var k = E.k || 1, pt = pg.getBoundingClientRect().top, G = w.OBP.GAPT;
    if (at && at.isConnected) { var top = (at.getBoundingClientRect().top - pt) / k, pv = prevB(at); return Math.max(top + leadOf(at), pv ? (pv.getBoundingClientRect().bottom - pt) / k + G : -1e9); }
    var kids = blocksIn(f), last = kids[kids.length - 1];
    return last ? (last.getBoundingClientRect().bottom - pt) / k + G : (f.getBoundingClientRect().top - pt) / k;
  }
  /* ---------- #585 사진 옮기기 — 글 사이 · 글 옆 사진은 끌어서 놓은 자리(x · y)에 그대로 ----------
     갈 수 있는 곳 = 그 쪽의 글 칸(fCol). 사진끼리는 16보다 가까워지지 않음(fResolve — 가장 가까운 빈자리로 밀려남 · 없으면 마지막 자리).
     자석 8px(fSnap · Alt = 끔). 끄는 동안 프레임마다 글을 다시 흘림(OBP.wrap) → 다른 사진은 붙은 글을 따라감(ancPass) → 쪽 넘김(reflow).
     틈으로만 가던 규칙(#579 A · #584 — lineTarget · 24px 선 · 25% 구역 · 놓일 자리 상자 · 사본)은 쓰지 않음 */
  var FG = 16, FMAG = 8;
  function fHH(m) { return (+m.h || 0) + w.OBP.capH(m); }
  function fCol(pi) { var fl = flows()[pi]; if (!fl) return null; var pin = fl.parentNode; return { l: MG, r: w.OBP.PW - MG, t: pin.offsetTop + fl.offsetTop, b: pin.offsetTop + pin.clientHeight }; }
  function fClamp(B, m, x, y) { var hh = fHH(m), x1 = Math.floor(B.r - m.w), y1 = Math.floor(B.b - hh), x0 = Math.ceil(B.l), y0 = Math.ceil(B.t); return [Math.max(x0, Math.min(x1, x)), Math.max(y0, Math.min(Math.max(y0, y1), y))]; }
  function fOthers(pi, skip) { return pgImgs(pi).filter(function (z) { return z !== skip && (!skip || !skip.length || skip.indexOf(z) < 0) && z.wrap !== "over" && !z.hole; }); }   /* 지운 사진의 빈 자리(hole)는 사진이 아님 — 그 위에 놓을 수 있음 */
  function fHit(L, m, x, y, g, vg) { var hh = fHH(m); if (vg == null) vg = g; for (var i = 0; i < L.length; i++) { var o = L[i]; if (x < o.x + o.w + g - 0.01 && x + m.w > o.x - g + 0.01 && y < o.y + fHH(o) + vg - 0.01 && y + hh > o.y - vg + 0.01) return o; } return null; }
  /* 사진끼리 안 겹침: 겹치려 하면 가장 가까운 빈자리(왼 · 오른 · 위 · 아래 중 덜 움직이는 쪽 · 글 칸 안 · 사이 16)로. 갈 곳이 없으면 null */
  function fResolve(B, L, m, x, y) {
    var c = fClamp(B, m, x, y), hh = fHH(m); x = c[0]; y = c[1];
    for (var it = 0; it < 8; it++) {
      var o = fHit(L, m, x, y, FG); if (!o) return [x, y];
      var op = [[o.x - FG - m.w, y], [o.x + o.w + FG, y], [x, o.y - FG - hh], [x, o.y + fHH(o) + FG]].map(function (q) { var c2 = fClamp(B, m, q[0], q[1]); return { x: c2[0], y: c2[1], d: Math.abs(c2[0] - x) + Math.abs(c2[1] - y), ok: Math.abs(c2[0] - q[0]) < 0.01 && Math.abs(c2[1] - q[1]) < 0.01 }; })
        .filter(function (q) { return q.ok; }).sort(function (a, b) { return a.d - b.d; });
      if (!op.length) return null; x = op[0].x; y = op[0].y;
    }
    return fHit(L, m, x, y, FG) ? null : [x, y];
  }
  /* 자석(8px): 가로 = 글 칸 왼쪽 끝 · 가운데 · 오른쪽 끝, 다른 사진의 왼쪽 · 오른쪽 끝, 다른 사진 옆 16.
     세로 = 글 칸 맨 위, 블록 아래끝 + 16, 글 옆 사진이면 문단 첫 줄 위 + 5, 다른 사진의 위 · 아래끝, 다른 사진 위 · 아래 16. gx · gy = 점선을 그릴 자리 */
  function fSnap(pi, B, L, m, x, y) {
    var hh = fHH(m), cx = [[B.l, B.l], [B.r - m.w, B.r], [(B.l + B.r - m.w) / 2, (B.l + B.r) / 2]], cy = [[B.t, null]];
    L.forEach(function (o) { var oh = fHH(o); cx.push([o.x, o.x], [o.x + o.w - m.w, o.x + o.w], [o.x + o.w + FG, null], [o.x - FG - m.w, null]); cy.push([o.y, o.y], [o.y + oh - hh, o.y + oh], [o.y + oh + FG, null], [o.y - FG - hh, null]); });
    var fl = flows()[pi], ft = ancTop(fl);
    var pt5 = fl.closest(".ob-page").getBoundingClientRect();
    ancBlocks(fl).forEach(function (b) { var bot = blkBot(b, fl, pt5); cy.push([bot + FG, bot + FG]); if (m.wrap !== "line") { var lt = ft + lineTop(b, fl) + w.OBP.GAPSD; cy.push([lt, lt]); } });
    var pick = function (v, c) { var best = null, bd = FMAG + 0.001; c.forEach(function (q) { var dd = Math.abs(q[0] - v); if (dd < bd) { bd = dd; best = q; } }); return best; };
    var sx = pick(x, cx), sy = pick(y, cy);
    return { x: sx ? sx[0] : x, y: sy ? sy[0] : y, gx: sx ? sx[1] : null, gy: sy ? sy[1] : null };
  }
  function fR(v) { return Math.round(v * 10) / 10; }
  /* 손댄 사진(새로 넣음 · 붙여넣음 · 배치 · 정렬) — 다음 imgsChanged에서 글 칸 안 · 다른 사진과 16으로 맞춤 */
  var FT = [];
  function fTouch(m) { if (m && m.wrap !== "over" && FT.indexOf(m) < 0) FT.push(m); }
  /* 글 → 붙은 사진 → 쪽 넘김을 바로 한 번에(넘어가고 돌아오는 것이 멎을 때까지 · 많아야 3번). 작은 그림 · 나타남 움직임은 없음 */
  function fSettle(lo, hi) {   /* lo ~ hi = 사진을 끄는 동안 꼭 다시 잴 쪽(없으면 문서 전체) */
    var sg = function () { return flows().map(function (f) { return f.children.length; }).join(); }, s1 = sg(), s2, was = E.pvDrag;
    E.pvDrag = true; E.rf = lo != null ? { lo: lo, hi: hi } : null;
    try { for (var n8 = 0; n8 < 3; n8++) { E.ancLive = true; reflow(); s2 = sg(); if (s2 === s1) break; s1 = s2; } } finally { E.pvDrag = was; E.rf = null; }
  }
  function fPageOf(m) { var at = -1; E.doc.pages.forEach(function (P, i) { if ((P.imgs || []).indexOf(m) > -1) at = i; }); return at; }
  /* 손댄 사진: 먼저 그 자리에 둔 채 글을 흘려 보고(아래 사진은 붙은 글을 따라 내려감) 그래도 다른 사진과 16보다 가까우면 그 사진이 가장 가까운 빈자리로 */
  function fFitTouched(pi) {
    if (!FT.length) return; var here = pgImgs(pi), L = FT.filter(function (m) { return here.indexOf(m) > -1; }); FT = FT.filter(function (m) { return L.indexOf(m) < 0 && FT.length < 200; });
    if (!L.length || isC()) return;
    /* 글을 흘리는 동안 손댄 사진은 그 자리에 둠(글에 안 붙임 — 끌어 놓을 때와 같게). 안 그러면 글이 밀릴 때 방금 놓은 사진이 따라 내려가 서로 자리가 달라짐 */
    E.dragL = L; try { if (imgsLayer(pi)) fSettle(); } finally { E.dragL = null; }
    var other = [];
    L.sort(function (a, b) { return a.y - b.y || a.x - b.x; }).forEach(function (m) { var at = fPageOf(m); if (at < 0) return; if (fFit(at, m) && at !== pi && other.indexOf(at) < 0) other.push(at); });
    other.forEach(function (at) { imgsLayer(at); });
  }
  /* 그 쪽에 진짜로 겹친 사진이 남았으면 아래 사진을 16 떼어 내림(예전에 가까이 놓인 사진은 그대로) */
  function fSepPage(pi) { var pg = E.doc.pages[pi]; return !!(pg && w.OBP.sep && w.OBP.sep(pg, 0, 0)); }
  /* 한 장을 지금 자리에서 규칙(글 칸 안 · 사진끼리 16)에 맞춤 — 손댄 사진이 비켜남 */
  function fFit(pi, m) {
    if (!m || m.wrap === "over" || m.hole) return false; var B = fCol(pi); if (!B) return false;
    var r = fResolve(B, fOthers(pi, m), m, m.x, m.y) || fClamp(B, m, m.x, m.y), ch = r[0] !== m.x || r[1] !== m.y; m.x = Math.round(r[0]); m.y = Math.round(r[1]); return ch;
  }
  function fBox(L) { var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; L.forEach(function (m) { x0 = Math.min(x0, m.x); y0 = Math.min(y0, m.y); x1 = Math.max(x1, m.x + m.w); y1 = Math.max(y1, m.y + (m.wrap === "over" ? m.h : fHH(m))); }); return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }; }
  /* grp = 함께 끌기(고른 사진 묶음을 한 덩어리로 보고 글 칸 · 다른 사진과 16) */
  function imgFlowDrag(e, pi, id, m, grp) {
    var L = grp && grp.length > 1 ? grp.slice() : [m], many = L.length > 1, x0 = e.clientX, y0 = e.clientY; if (!pageOf(pi)) return;
    var bb0 = fBox(L), R = { id: "\u0000grp", x: bb0.x, y: bb0.y, w: bb0.w, h: bb0.h, wrap: L.every(function (q) { return q.wrap === "line"; }) ? "line" : "side" };
    var off = L.map(function (q) { return { m: q, dx: q.x - bb0.x, dy: q.y - bb0.y }; });
    var pr0 = pageOf(pi).getBoundingClientRect(), k = pr0.width / w.OBP.PW || E.k || 1, gx = (x0 - pr0.left) / k - R.x, gy = (y0 - pr0.top) / k - R.y;   /* 배율 = 그 쪽의 지금 폭 */
    var ancCopy = function (a) { if (!a) return null; var c = {}; for (var q in a) c[q] = a[q]; return c; };
    var home = L.map(function (q) { return { m: q, x: q.x, y: q.y, ix: pgImgs(pi).indexOf(q), an: ancCopy(ANC.get(q)), al: q.al, g: q.g, gd: q.gd }; });
    var cur = pi, moved = false, cancel = false, dg = null, hitT = -1, snap0 = null, wasDirty = SV.st === "dirty", tch0 = null, TCH = ["edited", "updated", "editedBy", "editedSa", "editedRk"];
    var need = false, cost = 0, cost0 = 0, hop = false, lastT = 0, lateT = 0, alt = false, span = null;
    function els(q) { var pgE = pageOf(cur); return pgE ? [pgE.querySelector(':scope > .ob-img[data-img="' + q.id + '"]'), pgE.querySelector(':scope > .ob-cap[data-cap="' + q.id + '"]')] : [null, null]; }
    function pageAt(y) { var pws = d.querySelectorAll("#oePgs .oe-pw"), best = -1, bd = 1e9; for (var i = 0; i < pws.length; i++) { var r = pws[i].querySelector(".ob-page").getBoundingClientRect(); if (y >= r.top && y <= r.bottom) return i; var dd = y < r.top ? r.top - y : y - r.bottom; if (dd < bd) { bd = dd; best = i; } } return best; }
    function dress() { L.forEach(function (q) { els(q).forEach(function (n) { if (n) n.classList.add("oe-fdrag"); }); }); }
    function undress() { Array.prototype.forEach.call(d.querySelectorAll("#oePgs .oe-fdrag"), function (n) { n.classList.remove("oe-fdrag"); n.style.transform = ""; }); }
    function setXY(x, y) { R.x = x; R.y = y; off.forEach(function (q) { q.m.x = fR(x + q.dx); q.m.y = fR(y + q.dy); }); }
    /* 진짜 사진이 포인터를 1:1로 따라옴 — 그려 둔 자리(left · top)에서 transform으로 */
    function posEl() {
      L.forEach(function (q) {
        var n = els(q), el = n[0], c = n[1];
        if (el) el.style.transform = "translate(" + fR(q.x - (parseFloat(el.style.left) || 0)) + "px," + fR(q.y - (parseFloat(el.style.top) || 0)) + "px)";
        if (c) c.style.transform = "translate(" + fR(q.x - (parseFloat(c.style.left) || 0)) + "px," + fR(q.y + q.h + 10 - (parseFloat(c.style.top) || 0)) + "px)";
      });
    }
    function moveTo(p) {   /* 다른 쪽 위에 오면 그 쪽 글 칸 안으로 */
      var src = pgImgs(cur), dst = pgImgs(p); L.forEach(function (q) { var at = src.indexOf(q); if (at > -1) src.splice(at, 1); dst.push(q); });
      var old = cur; cur = p; if (many) E.ms = { pi: p, ids: L.map(function (q) { return q.id; }) }; else E.selPi = p;
      imgsLayer(old); imgsLayer(p); dress(); need = true; hop = true; span = [Math.min(old, p, span ? span[0] : 1e9), Math.max(old, p, span ? span[1] : -1)];   /* 쪽을 옮긴 프레임은 꼭 글을 다시 흘림(떠난 쪽 ~ 온 쪽) */
    }
    function flow(force) {   /* 글을 다시 흘림 → 다른 사진은 붙은 글을 따라감 → 쪽 넘김. 두 번 이어서 16ms를 넘는 문서는 0.08초에 한 번(쪽이 넘어가는 한 번은 그냥 그림). 흘렸으면 true */
      if (!need) return true; var now = performance.now();
      if (!force && !hop && cost > 16 && cost0 > 16 && now - lastT < 80) { E.pvSkip = (E.pvSkip | 0) + 1; clearTimeout(lateT); lateT = setTimeout(function () { if (dg) { dg.dirty = false; paint(dg.x, dg.y, true); } }, 80 - (now - lastT)); return false; }
      need = false; hop = false; clearTimeout(lateT);
      w.OBP.wrap(pageOf(cur), E.doc.pages[cur]);
      fSettle(span ? Math.min(span[0], cur) : cur, span ? Math.max(span[1], cur) : cur); span = null;
      var at = fPageOf(L[0]); if (at > -1 && at !== cur) { cur = at; if (many) E.ms.pi = at; else E.selPi = at; }
      dress(); posEl();
      cost0 = cost; cost = performance.now() - now; lastT = performance.now(); E.pvN = (E.pvN || 0) + 1; E.pvMax = Math.max(E.pvMax || 0, cost);
      return true;
    }
    var good = null;   /* 마지막으로 규칙에 맞았던 자리 */
    function paint(x, y, force) {
      if (!dg) return;
      var hit = d.elementFromPoint(x, y); hitT = thAt(hit); thMark(hitT, R.wrap === "line" ? "끝으로" : "아래로");
      if (hitT > -1) { drawGuides(pageOf(cur), null); return; }   /* 쪽 목록 위: 사진은 마지막 자리 그대로 */
      var p = pageAt(y); if (p > -1 && p !== cur && E.doc.pages[p]) { moveTo(p); good = null; }
      var B = fCol(cur), pgE = pageOf(cur); if (!B || !pgE) return;
      var pr = pgE.getBoundingClientRect(), k2 = pr.width / w.OBP.PW || k, nx = (x - pr.left) / k2 - gx, ny = (y - pr.top) / k2 - gy;
      var O = fOthers(cur, L), c = fClamp(B, R, nx, ny), sn = alt ? { x: c[0], y: c[1], gx: null, gy: null } : fSnap(cur, B, O, R, c[0], c[1]), c2 = fClamp(B, R, sn.x, sn.y);
      var put = function (q) { var rx = fR(q[0]), ry = fR(q[1]); if (rx !== R.x || ry !== R.y) { setXY(rx, ry); need = true; posEl(); } };
      /* ① 가고 싶은 자리에 둔 채 글을 흘려 봄 — 아래 사진은 붙은 글을 따라 비켜남. ② 그래도 다른 사진과 16보다 가까우면 끄는 사진이 가장 가까운 빈자리로(없으면 마지막 자리) */
      put(c2);
      if (flow(force)) {
        for (var n7 = 0; n7 < 2; n7++) {
          B = fCol(cur); O = fOthers(cur, L); if (!fHit(O, R, R.x, R.y, FG)) break;
          var r = fResolve(B, O, R, R.x, R.y) || (good && good.pi === cur ? [good.x, good.y] : null); if (!r) break;
          put(r); flow(true);
        }
        if (fHit(fOthers(cur, L), R, R.x, R.y, FG) && good && good.pi === cur) { put([good.x, good.y]); flow(true); }
      } else {   /* 글을 못 흘린 프레임(느린 문서): 지금 사진 자리 기준으로만 비켜남 */
        var r2 = fResolve(B, O, R, R.x, R.y) || (good && good.pi === cur ? [good.x, good.y] : null); if (r2) put(r2);
      }
      if (!fHit(fOthers(cur, L), R, R.x, R.y, FG)) good = { pi: cur, x: R.x, y: R.y };
      pgE = pageOf(cur); B = fCol(cur);
      Array.prototype.forEach.call(d.querySelectorAll("#oePgs .oe-gd"), function (n) { if (!pgE || !pgE.contains(n)) n.remove(); });   /* 다른 쪽에 남은 점선 */
      drawGuides(pgE, !alt && B ? [sn.gx != null && Math.abs(R.x - fR(sn.x)) < 0.06 ? { v: true, at: sn.gx, a0: B.t, a1: B.b } : null, sn.gy != null && Math.abs(R.y - fR(sn.y)) < 0.06 ? { v: false, at: sn.gy, a0: B.l, a1: B.r } : null].filter(Boolean) : null);
    }
    function lift() {
      clearTimeout(cmT); commit(); snap0 = snap(); tch0 = {}; TCH.forEach(function (q) { if (q in E.doc) tch0[q] = E.doc[q]; }); E.pvOn = true;
      E.dragL = L; L.forEach(function (q) { ANC.delete(q); }); E.measHold = true; phMark(null); var pg5 = d.getElementById("oePgs"); if (pg5) pg5.classList.add("oe-meas");   /* 끄는 동안은 글에 안 붙음(포인터를 따라감) — 놓을 때 붙을 블록을 다시 정함 */
      dress(); d.body.classList.add("oe-grabbing");
      var it = d.getElementById("oeIT"); if (it) it.hidden = true; capPh(null, null); mtHide();
      if (many) { Array.prototype.forEach.call(d.querySelectorAll("#oePgs .oe-msbox"), function (n) { n.remove(); }); var tb = d.getElementById("oeAlT"); if (tb) tb.style.opacity = "0"; }
      dg = dragBegin(paint, x0, y0);
    }
    function keyEsc(ev) { if (ev.key === "Escape") { ev.preventDefault(); ev.stopPropagation(); cancel = true; up(); } }
    function mvp(ev) {
      if (!moved && Math.abs(ev.clientX - x0) < 4 && Math.abs(ev.clientY - y0) < 4) return;
      if (!moved) lift(); moved = true; ev.preventDefault(); alt = !!ev.altKey;
      if (dg) { dg.x = ev.clientX; dg.y = ev.clientY; dg.dirty = true; }
    }
    function back() {   /* 처음 자리로(자료 · 붙은 블록 · 사진 순서) */
      var src = pgImgs(cur); L.forEach(function (q) { var at = src.indexOf(q); if (at > -1) src.splice(at, 1); });
      var hl = pgImgs(pi);
      home.slice().sort(function (a, b) { return a.ix - b.ix; }).forEach(function (h) {
        var q = h.m; q.x = h.x; q.y = h.y; if (h.al) q.al = h.al; else delete q.al; if (h.g != null) q.g = h.g; else delete q.g; if (h.gd != null) q.gd = h.gd; else delete q.gd;
        hl.splice(Math.min(h.ix, hl.length), 0, q);
      });
      var old = cur; cur = pi; E.dragL = null; imgsLayer(old); if (old !== pi) imgsLayer(pi);
      home.forEach(function (h) { if (h.an) { ANC.set(h.m, ancCopy(h.an)); ANCY.set(h.m, h.m.y); ANCF.delete(h.m); } });
      fSettle();
      if (snap() !== snap0) { restore(snap0, true); var sl9 = w.getSelection(); if (sl9) sl9.removeAllRanges(); if (d.activeElement && d.activeElement.blur) d.activeElement.blur(); if (wasDirty) dirty(); else saveSync(); E.pvBack = (E.pvBack | 0) + 1; }
      else if (wasDirty) dirty();
      if (tch0) TCH.forEach(function (q) { if (q in tch0) E.doc[q] = tch0[q]; else delete E.doc[q]; });
      if (many) { E.ms = { pi: pi, ids: L.map(function (q) { return q.id; }) }; imgPaint(); msPaint(); } else { E.selId = id; E.selPi = pi; imgPaint(); }
    }
    function up() {
      w.removeEventListener("pointermove", mvp, true); w.removeEventListener("pointerup", up, true); w.removeEventListener("pointercancel", up, true); d.removeEventListener("keydown", keyEsc, true);
      if (!moved) { if (many) msSet(pi, [id]); else imgPaint(); return; }   /* 묶음에서 그냥 누르기 = 그 사진 하나만 */
      clearTimeout(lateT); if (dg && !cancel) paint(dg.x, dg.y, true);
      E.measHold = false; var pg5 = d.getElementById("oePgs"); if (pg5) pg5.classList.remove("oe-meas");
      var dropT = cancel ? -1 : hitT; dragEnd(); dg = null; E.pvOn = false; thMark(-1); Array.prototype.forEach.call(d.querySelectorAll("#oePgs .oe-gd"), function (n) { n.remove(); }); d.body.classList.remove("oe-grabbing");
      undress(); var tb = d.getElementById("oeAlT"); if (tb) tb.style.opacity = "";
      if (cancel) { back(); return; }
      if (dropT > -1 && E.doc.pages[dropT]) {   /* 쪽 목록 작은 그림에 놓음 = 그 쪽 글 끝 아래 */
        if (dropT !== cur) moveTo(dropT);
        var B = fCol(cur), bs = ancBlocks(flows()[cur]), lb = bs[bs.length - 1], ty = lb ? blkBot(lb, flows()[cur]) + FG : B.t;
        var r = fResolve(B, fOthers(cur, L), R, R.x, ty) || fClamp(B, R, R.x, ty); setXY(Math.round(r[0]), Math.round(r[1])); undress();
      }
      if (Math.round(R.x) !== R.x || Math.round(R.y) !== R.y) setXY(Math.round(R.x), Math.round(R.y));   /* 자료는 1px 단위(끄는 동안만 0.1 단위로 포인터를 따라감) */
      E.dragL = null;
      if (cur === pi && R.x === bb0.x && R.y === bb0.y) { back(); return; }   /* 제자리 = 아무것도 안 바뀜 */
      L.forEach(function (q) { if (q.wrap !== "over") { q.g = 3; delete q.gd; delete q.al; } });
      if (many) { E.ms = { pi: cur, ids: L.map(function (q) { return q.id; }) }; E.selId = null; imgsChanged(cur, true); msPaint(); if (cur !== E.cur) ctSet(cur, "click"); toastUndo("사진 " + L.length + "개를 옮겼어요", function () { if (E) undo(); }); return; }
      E.selId = id; E.selPi = cur; imgsChanged(cur, true);
      var nb = imgBox(); if (nb && E.selPi !== E.cur) ctSet(E.selPi, "click"); if (nb && dropT > -1) nb.scrollIntoView({ block: "nearest", behavior: A.H.reduce ? "auto" : "smooth" });
      toastUndo("사진을 옮겼어요", function () { if (E) undo(); });
    }
    d.addEventListener("keydown", keyEsc, true);
    w.addEventListener("pointermove", mvp, true); w.addEventListener("pointerup", up, true); w.addEventListener("pointercancel", up, true);
  }
  function imgDown(e) {
    if (E && !(E.ro && !E.ro.free) && e.button === 0 && e.target && e.target.closest) {   /* #473 · #502 */
      var bx0 = e.target.closest("#oePgs .ob-img");
      if (bx0 && !e.target.closest(".oe-ih") && (e.ctrlKey || e.metaKey || e.shiftKey)) {
        e.preventDefault(); e.stopPropagation(); var pw0 = bx0.closest(".oe-pw"), pi0 = +pw0.dataset.i, id0 = bx0.dataset.img, lm0 = imgOf(pi0, id0);
        if (!e.shiftKey && !E.ms && lm0 && w.OBP.linkOf(lm0) && (!E.selId || E.selId === id0)) { imgLinkOpen(lm0); return; }   /* #548 ⑦ 링크가 있는 사진은 Ctrl+누르기 = 열기(여러 개 고르는 중에는 넣기/빼기 · Shift는 늘 넣기) */
        var cur0 = E.ms && E.ms.pi === pi0 ? E.ms.ids.slice() : (E.selId && E.selPi === pi0 ? [E.selId] : []), at0 = cur0.indexOf(id0);
        if (at0 > -1 && !e.shiftKey) cur0.splice(at0, 1); else if (at0 < 0) cur0.push(id0);
        var sl0 = w.getSelection(); if (sl0) sl0.removeAllRanges(); if (d.activeElement && d.activeElement.blur) d.activeElement.blur();
        msSet(pi0, cur0); return;
      }
      if (bx0 && E.ms && !e.target.closest(".oe-ih")) { var pw1 = bx0.closest(".oe-pw"), pi1 = +pw1.dataset.i; if (E.ms.pi === pi1 && E.ms.ids.indexOf(bx0.dataset.img) > -1) { var m1 = imgOf(pi1, bx0.dataset.img); if (m1 && msList().length >= 2) { e.preventDefault(); e.stopPropagation(); var sl1 = w.getSelection(); if (sl1) sl1.removeAllRanges(); if (d.activeElement && d.activeElement.blur) d.activeElement.blur(); msDrag(e, pi1, bx0.dataset.img); return; } } msClear(); }
      if (!bx0 && msCanStart(e)) { if (E.selId && !e.ctrlKey && !e.metaKey) imgSel(null); if (E.ms && !e.ctrlKey && !e.metaKey) msClear(); if (e.altKey) e.preventDefault(); else emptyDown(e); msMarquee(e); return; }   /* 그냥 누르면 원래대로(빈 곳 = 새 줄 등) · 끌면 고르기 */
      if (!bx0 && E.ms && !e.target.closest("#oeAlT,#oeMsC,#oeRp")) msClear();
    }
    if (e.target && e.target.closest && !e.target.closest("#oePgs .ob-img") && emptyDown(e)) return;
    if (E && E.ro) return;
    if (e.button !== 0) return;
    if (e.target.closest && e.target.closest(".oe-bx")) return;
    if (e.target.closest && e.target.closest("#oePgs .ob-cap, .oe-crui")) return;   /* #462 제목 칸 · 자르는 화면 */
    var box = e.target.closest && e.target.closest("#oePgs .ob-img"); if (!box) { if (E.selId && !e.target.closest("#oeIT,#oeImgC,#oeZc,#oeTb,.oe-twb,#oePop,#toast")) imgSel(null); return; }
    e.preventDefault(); e.stopPropagation();
    var pw = box.closest(".oe-pw"), pi = +pw.dataset.i, id = box.dataset.img, m = imgOf(pi, id); if (!m) return;
    var sel = w.getSelection(); if (sel) sel.removeAllRanges(); if (d.activeElement && d.activeElement.blur) d.activeElement.blur();
    if (E.selId !== id) imgSel(pi, id);
    if (e.pointerType === "touch" && !e.target.closest(".oe-ih")) return;   /* 손가락은 길게 누른 뒤 끌기(#475 ④) — 그냥 밀면 화면 스크롤 */
    var hd = e.target.closest(".oe-ih"), pg = pageOf(pi), k = E.k || 1, x0 = e.clientX, y0 = e.clientY, o = { x: m.x, y: m.y, w: m.w, h: m.h }, moved = false, G = guidesFor(pi, m), r = o.w / o.h, lastEv = null, ghost = null, cancel = false;
    var pr0 = pg.getBoundingClientRect(), gx0 = (x0 - pr0.left) / k - o.x, gy0 = (y0 - pr0.top) / k - o.y, sy0 = w.scrollY, dg = null, fly = null, tgt = null, isLine = m.wrap === "line", flowDrag = m.wrap !== "over", sdT = null, w0 = m.wrap, hitT = -1, hitP = null;   /* #579 글 사이 · 글 옆 사진은 같은 규칙으로 끌어 놓음(자유 배치만 마음대로) */
    if (flowDrag && !hd) return imgFlowDrag(e, pi, id, m);   /* #585 놓은 자리에 그대로 · 끄는 동안 글이 비켜남 */
    var FB = flowDrag ? fCol(pi) : null, FL = flowDrag ? fOthers(pi, m) : null, okS = { x: o.x, y: o.y, w: o.w, h: o.h };   /* #585 C 크기 키우기 = 다른 사진 16 앞 · 글 칸 끝에서 멈춤 */
    var b = imgBox(); if (b) b.classList.add("oe-drag");
    function lift() {   /* #475 ④ 끌기 시작 = 1.04배 들림 · 그림자 · 손 · 원래 자리는 점선 빈칸 */
      if (hd || ghost) return; var bb = imgBox(); if (!bb) return;
      bb.classList.add("oe-lift"); d.body.classList.add("oe-grabbing");
      ghost = d.createElement("div"); ghost.className = "oe-imgph"; ghost.style.cssText = "left:" + o.x + "px;top:" + o.y + "px;width:" + o.w + "px;height:" + o.h + "px"; pg.insertBefore(ghost, bb);
      clearTimeout(cmT); commit();
      dg = dragBegin(function (x, y) {
        var hit = d.elementFromPoint(x, y); hitT = thAt(hit); hitP = hit && hit.closest && hit.closest("#oePgs .oe-pw"); tgt = null;
        thMark(hitT, isLine ? "끝으로" : "아래로");
        var away = hitT > -1 || (hitP && +hitP.dataset.i !== pi), b2 = imgBox();
        if (away) { if (!fly) { fly = ghostMake([b2.querySelector("img") || b2], o.w, k, "im"); fly.firstChild.style.height = o.h + "px"; } fly.hidden = false; ghostAt(fly, x - gx0 * k, y - gy0 * k); } else if (fly) fly.hidden = true;
        if (b2) b2.classList.toggle("oe-away", !!away);
        if (!away) { lastEv = { clientX: x, clientY: y, altKey: dg0.alt }; draw(lastEv); }
      }, x0, y0);
      dg0.g = dg;
    }
    var dg0 = { alt: false, g: null };
    function keyEsc(ev) { if (ev.key === "Escape") { ev.preventDefault(); ev.stopPropagation(); cancel = true; m.x = o.x; m.y = o.y; m.w = o.w; m.h = o.h; up(); } }
    d.addEventListener("keydown", keyEsc, true);
    function mv(ev) {
      if (!moved && Math.abs(ev.clientX - x0) < 4 && Math.abs(ev.clientY - y0) < 4) return; if (!moved) lift(); moved = true; lastEv = ev; ev.preventDefault();
      if (dg) { dg0.alt = ev.altKey; dg.x = ev.clientX; dg.y = ev.clientY; dg.dirty = true; } else draw(ev);
    }
    function draw(ev) {
      var dx = (ev.clientX - x0) / k, dy = (ev.clientY - y0 + (hd ? 0 : w.scrollY - sy0)) / k;
      var free = ev.altKey, gx = null, gy = null;
      if (!hd) {
        var nx = o.x + dx, ny = o.y + dy;
        if (!free && !flowDrag) { gx = snapTo(nx, o.w, G.xs, true); gy = snapTo(ny, o.h, G.ys, true); if (gx) nx = gx.at; if (gy) ny = gy.at; }
        m.x = Math.round(Math.max(0, Math.min(w.OBP.PW - o.w, nx))); m.y = Math.round(Math.max(0, Math.min(PH - o.h, ny)));
      } else {
        var c = hd.dataset.hd, wd = o.w + (/e/.test(c) ? dx : -dx); wd = Math.max(40, Math.min(w.OBP.PW, wd));
        var ht = m.free ? Math.max(30, o.h + (/s/.test(c) ? dy : -dy)) : wd / r;
        if (!free && !m.free) { var edge = /e/.test(c) ? o.x + wd : o.x + o.w - wd, g2 = snapTo(edge, 0, G.xs, false); if (g2) { wd = /e/.test(c) ? g2.line - o.x : o.x + o.w - g2.line; wd = Math.max(40, wd); ht = wd / r; gx = g2; } }
        m.w = Math.round(wd); m.h = Math.round(ht);
        m.x = Math.round(/w/.test(c) ? o.x + o.w - m.w : o.x); m.y = Math.round(/n/.test(c) ? o.y + o.h - m.h : o.y);
        m.x = Math.max(0, Math.min(w.OBP.PW - m.w, m.x)); m.y = Math.max(0, Math.min(PH - m.h, m.y));
        if (FB) {   /* 글 사이 · 글 옆: 글 칸 밖으로 못 커짐 · 다른 사진과 16 */
          var bad = function () { return m.x < FB.l - 0.5 || m.x + m.w > FB.r + 0.5 || m.y < FB.t - 0.5 || m.y + fHH(m) > FB.b + 0.5 || !!fHit(FL, m, m.x, m.y, FG); };
          if (bad()) {
            var want = { x: m.x, y: m.y, w: m.w, h: m.h }, lo = 0, hi = 1, put = function (t) { m.w = Math.round(okS.w + (want.w - okS.w) * t); m.h = Math.round(okS.h + (want.h - okS.h) * t); m.x = Math.round(/w/.test(c) ? o.x + o.w - m.w : o.x); m.y = Math.round(/n/.test(c) ? o.y + o.h - m.h : o.y); };
            for (var n6 = 0; n6 < 7; n6++) { var md = (lo + hi) / 2; put(md); if (bad()) hi = md; else lo = md; }
            put(lo); if (bad()) { m.x = okS.x; m.y = okS.y; m.w = okS.w; m.h = okS.h; }
            gx = null;
          }
          okS = { x: m.x, y: m.y, w: m.w, h: m.h };
        }
      }
      var bb = imgBox(); if (bb) { bb.style.left = m.x + "px"; bb.style.top = m.y + "px"; bb.style.width = m.w + "px"; bb.style.height = m.h + "px"; }
      var cpe = pg.querySelector('.ob-cap[data-cap="' + id + '"]'); if (cpe) { cpe.style.left = m.x + "px"; cpe.style.top = (m.y + m.h + 10) + "px"; cpe.style.width = m.w + "px"; }   /* #462 제목도 같이 */
      drawGuides(pg, free || (flowDrag && !hd) ? null : (hd ? guideHits(pi, m, null, { l: /w/.test(hd.dataset.hd), r: /e/.test(hd.dataset.hd), t: /n/.test(hd.dataset.hd), b: /s/.test(hd.dataset.hd) }, m) : guideHits(pi, m, null, null, m)));
      var it = d.getElementById("oeIT"); if (it) it.hidden = true;
    }
    function up() {
      w.removeEventListener("pointermove", mv, true); w.removeEventListener("pointerup", up, true); w.removeEventListener("pointercancel", up, true); d.removeEventListener("keydown", keyEsc, true);
      if (dg && lastEv && !cancel) dg.paint(dg.x, dg.y);
      drawGuides(pg, null); var bb = imgBox(), rNow = fly && !fly.hidden ? null : bb && bb.getBoundingClientRect(); if (dg) dragEnd();
      if (bb) bb.classList.remove("oe-drag", "oe-lift", "oe-away"); d.body.classList.remove("oe-grabbing"); if (ghost) { ghost.remove(); ghost = null; }
      if (!moved) { imgPaint(); return; }
      if (cancel) { if (fly) fly.remove(); imgsChanged(pi, true); return; }
      /* #475 ④ 다른 쪽 위에 놓으면 그 쪽으로 · 왼쪽 쪽 목록 썸네일에 놓으면 그 쪽 끝으로 */
      {
        var to = pi, tx = m.x, ty = m.y;
        if (!hd && hitT > -1) { to = hitT; ty = PH - MG - m.h - w.OBP.capH(m); if (flowDrag) tx = o.x; }   /* #579 글 옆 사진은 가로 자리(끝에 붙은 자리) 그대로 */
        else if (!hd && hitP && +hitP.dataset.i !== pi && dg) { to = +hitP.dataset.i; var pr = hitP.querySelector(".ob-page").getBoundingClientRect(); tx = (dg.x - pr.left) / k - gx0; ty = (dg.y - pr.top) / k - gy0; }
        if (to !== pi && to > -1 && E.doc.pages[to]) {
          var src = pgImgs(pi); src.splice(src.indexOf(m), 1); m.x = Math.round(Math.max(0, Math.min(w.OBP.PW - m.w, tx))); m.y = Math.round(Math.max(0, Math.min(PH - m.h, ty)));
          pgImgs(to).push(m); E.selPi = to; imgsLayer(pi); imgsChanged(to, true);
        } else { if (hd) { alFix(pi, m); fTouch(m); } imgsChanged(pi, true); }
      }
      if (!hd) {   /* 놓으면 새 자리로 0.24초 */
        var nb = imgBox(); if (nb && E.selPi !== E.cur) ctSet(E.selPi, "click");
        if (nb && fly && !fly.hidden) { nb.style.opacity = "0"; var fb = fly; fly = null; ghostFly(fb, nb.getBoundingClientRect(), k, function () { nb.style.opacity = ""; }); if (hitT > -1) nb.scrollIntoView({ block: "nearest", behavior: A.H.reduce ? "auto" : "smooth" }); }
        else if (nb && rNow) { var r1 = nb.getBoundingClientRect(), ddx = (rNow.left - r1.left) / k, ddy = (rNow.top - r1.top) / k; if (Math.abs(ddx) + Math.abs(ddy) > 1) mvEl(nb, [{ transform: "translate(" + ddx + "px," + ddy + "px)" }, { transform: "none" }], 240); }
        if (fly) fly.remove();
      }
      if (!hd) toastUndo("사진을 옮겼어요", function () { if (E) undo(); });
    }
    w.addEventListener("pointermove", mv, true); w.addEventListener("pointerup", up, true); w.addEventListener("pointercancel", up, true);
  }
  /* ---------- #462 사진 제목 — 사진 바로 아래 10 · 가운데 · 14px 보통 굵기 · 최대 2줄 · 40자. 편집 화면에서 고른 사진에 제목이 없으면 흐린 '사진 제목' 자리 ---------- */
  function capEl(pi, id) { var pg = pageOf(pi); return pg && pg.querySelector('.ob-cap[data-cap="' + id + '"]'); }
  function capPh(b, m, open) {
    Array.prototype.forEach.call(d.querySelectorAll("#oePgs .ob-cap.ph"), function (n) { if (n !== d.activeElement) n.remove(); });
    if (!open) return;   /* #551 ④ 제목이 비어 있으면 쪽 위에 안내 글을 안 보임(본문 글과 겹침) — 사진 서식 '제목' 칸 · 오른쪽 버튼 '제목 넣기'로 */
    if (!b || !m || (E.ro && !E.ro.free) || w.OBP.capOf(m) || capEl(E.selPi, m.id)) return;
    var c = d.createElement("div"); c.className = "ob-cap ph"; c.dataset.cap = m.id; c.style.cssText = "left:" + m.x + "px;top:" + (m.y + m.h + 10) + "px;width:" + m.w + "px;z-index:" + (2 + (m.z || 0));
    c.setAttribute("data-ph", "사진 제목"); b.parentNode.insertBefore(c, b.nextSibling);
  }
  function capLive(pi, m) {   /* 쓰는 동안: 제목 칸만 바꿈(다시 그리지 않음) */
    var c = capEl(pi, m.id), t = String(m.cap || "").slice(0, 40), b = pageOf(pi) && pageOf(pi).querySelector('.ob-img[data-img="' + m.id + '"]');
    if (!c && b) { c = d.createElement("div"); c.className = "ob-cap"; c.dataset.cap = m.id; c.style.cssText = "left:" + m.x + "px;top:" + (m.y + m.h + 10) + "px;width:" + m.w + "px;z-index:" + (2 + (m.z || 0)); b.parentNode.insertBefore(c, b.nextSibling); }
    if (c && c !== d.activeElement) { c.textContent = t; c.classList.toggle("ph", !t.trim()); if (!t.trim()) c.remove(); }
    var im = b && b.querySelector("img"); if (im) im.alt = t.trim();
  }
  function capDone(pi, id) {   /* 저장 — 비워 두고 나가면 제목 자리 없어짐 · 자동 저장 · 노란 점 · 버전 기록은 그대로 */
    var m = imgOf(pi, id); if (!m) return; var t = String(m.cap || "").replace(/\s+/g, " ").trim().slice(0, 40);
    if (t) m.cap = t; else delete m.cap;
    capRoom(pi, "");
    if ((E.capWas || "") === t) { capPh(imgBox(), imgOf(E.selPi, E.selId)); return; }
    E.capWas = t; imgsChanged(pi, true);
  }
  /* 제목 자리를 먼저 벌림(글이 비켜 섬) — 비운 채 나가면 다시 닫음 */
  function capRoom(pi, id) { if ((w.OBP.capOpen || "") === (id || "")) return; w.OBP.capOpen = id || ""; var p = pageOf(pi), pg = E.doc.pages[pi]; if (p && pg) { w.OBP.wrap(p, pg); reflow(); } }
  function capEdit(pi, id) {
    var m = imgOf(pi, id); if (!m) return; if (E.selId !== id) imgSel(pi, id);
    var c = capEl(pi, id); if (!c) { capRoom(pi, id); capPh(imgBox(), m, true); c = capEl(pi, id); } if (!c) return;
    E.capWas = w.OBP.capOf(m);
    try { c.contentEditable = "plaintext-only"; } catch (er) { c.contentEditable = "true"; } if (c.contentEditable !== "plaintext-only") c.contentEditable = "true";
    c.classList.add("ed"); c.focus({ preventScroll: true });
    var r = d.createRange(); r.selectNodeContents(c); r.collapse(false); var s = w.getSelection(); s.removeAllRanges(); s.addRange(r);
    c.oninput = function () { var t = c.textContent.replace(/\n/g, " "); if (t.length > 40) { t = t.slice(0, 40); c.textContent = t; var r2 = d.createRange(); r2.selectNodeContents(c); r2.collapse(false); s.removeAllRanges(); s.addRange(r2); } m.cap = t; c.classList.toggle("ph", !t.trim()); var ci = d.getElementById("oeCap"); if (ci) ci.value = t; };
    c.onblur = function () { c.onblur = c.oninput = null; c.removeAttribute("contenteditable"); c.classList.remove("ed"); capDone(pi, id); };
  }
  function capKey(e) {
    var c = e.target;
    if (e.key === "Enter") { e.preventDefault(); c.blur(); return; }
    if (e.key === "Escape") { e.preventDefault(); var m = imgOf(E.selPi, c.dataset.cap); if (m) { if (E.capWas) m.cap = E.capWas; else delete m.cap; c.textContent = E.capWas || ""; } c.blur(); return; }
    e.stopPropagation();   /* 제목 칸에서는 쓰기 도구 단축키 · 사진 지우기 안 먹음 */
  }

  /* ---------- #462 사진 자르기 — 그 자리에서: 원본 전체 · 남길 범위 밖 어둡게(rgba(18,18,26,.56)) · 흰 2px 선 + 모서리 L 손잡이 · 변 가운데 손잡이 · 끄는 동안 3칸 격자.
     모서리 · 변 = 범위, 범위 안 = 사진 움직이기, Shift = 비율 고정. 아래 막대 [자유][원래 비율][1:1][4:3][16:9] | [원래대로][취소][✓ 완료] · Enter 완료 · Esc 취소.
     원본은 지우지 않고 범위(원본에 대한 비율)만 저장 — 다시 누르면 원본 전체가 보이고 범위를 고침 ---------- */
  var CROP_IC = '<path d="M6 2v14a2 2 0 0 0 2 2h14"/><path d="M18 22V8a2 2 0 0 0-2-2H2"/>', CR = null;
  var RATIOS = [["free", "자유"], ["orig", "원래 비율"], ["1", "1:1"], ["1.3333", "4:3"], ["1.7778", "16:9"]];
  function cropStart(pi, id) {
    if (!E || (E.ro && !E.ro.free)) return; imClose(); if (CR) cropEnd(false);
    var m = imgOf(pi, id), pg = pageOf(pi), box = pg && pg.querySelector('.ob-img[data-img="' + id + '"]'), im = box && box.querySelector("img");
    if (!m || !im || !im.naturalWidth) { A.H.toast("사진을 아직 불러오는 중이에요. 잠시 뒤 다시 눌러 주세요"); return; }
    imgSel(pi, id); mtHide();
    var R = im.naturalWidth / im.naturalHeight, c = w.OBP.cropOf(m), sel, B = m.w / m.h;
    if (c) sel = { x: c.x, y: c.y, w: c.w, h: c.h };
    else sel = B > R ? { x: 0, y: (1 - R / B) / 2, w: 1, h: R / B } : { x: (1 - B / R) / 2, y: 0, w: B / R, h: 1 };   /* 지금 칸에 보이던 부분(가운데 채우기) */
    var fw = m.w / sel.w, fh = fw / R;
    CR = { pi: pi, id: id, m: m, R: R, sel: sel, fx: m.x - sel.x * fw, fy: m.y - sel.y * fh, fw: fw, fh: fh, ratio: "free", src: im.currentSrc || im.src };
    var ui = d.createElement("div"); ui.className = "oe-crui"; ui.innerHTML = '<div class="oe-crbk"></div><div class="oe-crim"><img alt="" draggable="false" src="' + esc(CR.src) + '"><div class="oe-crs" data-cr="move"><i class="g g1"></i><i class="g g2"></i><i class="g g3"></i><i class="g g4"></i>' +
      ["nw", "ne", "sw", "se"].map(function (k) { return '<span class="oe-crh c ' + k + '" data-cr="' + k + '"></span>'; }).join("") + ["n", "s", "w", "e"].map(function (k) { return '<span class="oe-crh ed ' + k + '" data-cr="' + k + '"></span>'; }).join("") + '</div></div>' +
      '<div class="oe-crbar" role="toolbar" aria-label="자르기">' + RATIOS.map(function (r) { return '<button type="button" data-crr="' + r[0] + '" aria-pressed="' + (r[0] === "free") + '">' + r[1] + '</button>'; }).join("") + '<i class="sep"></i>' +
      '<button type="button" data-cra="reset">원래대로</button><button type="button" data-cra="cancel">취소</button><button type="button" class="ok" data-cra="done">' + svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 15, 2.8) + '완료</button></div>';
    d.body.appendChild(ui); CR.ui = ui; crPlace();
    if (mvOk()) { mv(ui.querySelector(".oe-crim"), [{ opacity: 0 }, { opacity: 1 }], 160); mv(ui.querySelector(".oe-crbar"), [{ opacity: 0, transform: "translate(-50%,6px)" }, { opacity: 1, transform: "translate(-50%,0)" }], 200); }
    ui.addEventListener("pointerdown", crDown);
    ui.addEventListener("pointerdown", crOut, true);   /* #501 바깥 누르기 = [완료] + 누른 곳 원래 동작 */
    ui.addEventListener("click", function (ev) {
      var r = ev.target.closest("[data-crr]"); if (r) { crRatio(r.dataset.crr); return; }
      var a = ev.target.closest("[data-cra]"); if (!a) return; var k = a.dataset.cra;
      if (k === "reset") { CR.sel = { x: 0, y: 0, w: 1, h: 1 }; CR.ratio = "free"; crSync(); } else cropEnd(k === "done");
    });
  }
  function crOut(ev) {
    if (!CR || ev.button > 0) return; var t = ev.target;
    if (t.closest("[data-cr], .oe-crbar")) return;   /* 자르기 상자 · 손잡이 · 도구 줄 = 계속 */
    ev.preventDefault(); ev.stopPropagation();
    var x = ev.clientX, y = ev.clientY, ui = CR.ui; if (ui) ui.style.pointerEvents = "none";
    cropEnd(true);
    var el = d.elementFromPoint(x, y); if (!el || !E) return;
    var ib = el.closest && el.closest("#oePgs .ob-img"); if (ib) { var pw = ib.closest(".oe-pw"); imgSel(+pw.dataset.i, ib.dataset.img); return; }
    imgSel(null);
    var btn = el.closest && el.closest("button, a[href], [role=button], [data-oe], [data-oa], .oe-tbtn"); if (btn) { setTimeout(function () { btn.click(); }, 0); return; }
    var fl = el.closest && el.closest(".oe-flow"); if (fl) { var r = d.caretRangeFromPoint ? d.caretRangeFromPoint(x, y) : null; fl.focus({ preventScroll: true }); if (r) { var sl = w.getSelection(); sl.removeAllRanges(); sl.addRange(r); } }
  }
  function crSync() { if (!CR) return; CR.ui.querySelectorAll("[data-crr]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.crr === CR.ratio); }); crPlace(); }
  function crPlace() {
    if (!CR || !CR.ui) return; var pg = pageOf(CR.pi); if (!pg) { cropEnd(false); return; }
    var pr = pg.getBoundingClientRect(), k = pr.width / w.OBP.PW, s = CR.sel, imb = CR.ui.querySelector(".oe-crim"), sb = CR.ui.querySelector(".oe-crs"), bar = CR.ui.querySelector(".oe-crbar");
    var L = pr.left + CR.fx * k, T = pr.top + CR.fy * k, Wd = CR.fw * k, Ht = CR.fh * k;
    imb.style.cssText = "left:" + L + "px;top:" + T + "px;width:" + Wd + "px;height:" + Ht + "px";
    sb.style.cssText = "left:" + (s.x * 100) + "%;top:" + (s.y * 100) + "%;width:" + (s.w * 100) + "%;height:" + (s.h * 100) + "%";
    var bx = L + (s.x + s.w / 2) * Wd, by = Math.min(innerHeight - 64, T + Ht + 14);
    bar.style.left = Math.max(bar.offsetWidth / 2 + 8, Math.min(innerWidth - bar.offsetWidth / 2 - 8, bx)) + "px"; bar.style.top = Math.max(8, by) + "px";
  }
  function crRatio(r) {
    var s = CR.sel, t = r === "free" ? 0 : r === "orig" ? CR.R : +r; CR.ratio = r;
    if (t) {   /* 지금 가운데 그대로 · 사진 안에서 그 비율의 가장 큰 범위 쪽으로 */
      var cx = (s.x + s.w / 2) * CR.fw, cy = (s.y + s.h / 2) * CR.fh, wp = s.w * CR.fw, hp = wp / t;
      if (hp > CR.fh) { hp = CR.fh; wp = hp * t; } if (wp > CR.fw) { wp = CR.fw; hp = wp / t; }
      var x = Math.max(0, Math.min(CR.fw - wp, cx - wp / 2)), y = Math.max(0, Math.min(CR.fh - hp, cy - hp / 2));
      CR.sel = { x: x / CR.fw, y: y / CR.fh, w: wp / CR.fw, h: hp / CR.fh };
    }
    crSync();
  }
  function crDown(ev) {
    var h = ev.target.closest("[data-cr]"); if (!h || ev.button > 0) return; ev.preventDefault();
    var kind = h.dataset.cr, pg = pageOf(CR.pi), k = pg.getBoundingClientRect().width / w.OBP.PW, x0 = ev.clientX, y0 = ev.clientY, s0 = { x: CR.sel.x, y: CR.sel.y, w: CR.sel.w, h: CR.sel.h }, fx0 = CR.fx, fy0 = CR.fy;
    var fixT = CR.ratio === "free" ? 0 : CR.ratio === "orig" ? CR.R : +CR.ratio, MINW = 24 / CR.fw, MINH = 24 / CR.fh;
    CR.ui.classList.add("drag");
    function mvp(e2) {
      var dx = (e2.clientX - x0) / k, dy = (e2.clientY - y0) / k, s = { x: s0.x, y: s0.y, w: s0.w, h: s0.h };
      if (kind === "move") {   /* 범위 안 끌기 = 사진 움직이기(범위 자리는 그대로) */
        s.x = Math.max(0, Math.min(1 - s.w, s0.x - dx / CR.fw)); s.y = Math.max(0, Math.min(1 - s.h, s0.y - dy / CR.fh));
        CR.fx = fx0 + (s0.x - s.x) * CR.fw; CR.fy = fy0 + (s0.y - s.y) * CR.fh;
      } else {
        var r0 = s0.x + s0.w, b0 = s0.y + s0.h;
        if (/w/.test(kind)) s.x = Math.max(0, Math.min(r0 - MINW, s0.x + dx / CR.fw));
        if (/e/.test(kind)) s.w = Math.max(MINW, Math.min(1 - s0.x, s0.w + dx / CR.fw));
        if (/n/.test(kind)) s.y = Math.max(0, Math.min(b0 - MINH, s0.y + dy / CR.fh));
        if (/s/.test(kind)) s.h = Math.max(MINH, Math.min(1 - s0.y, s0.h + dy / CR.fh));
        if (/w/.test(kind)) s.w = r0 - s.x; if (/n/.test(kind)) s.h = b0 - s.y;
        var t = fixT || (e2.shiftKey ? (s0.w * CR.fw) / (s0.h * CR.fh) : 0);
        if (t && kind.length === 2) {   /* 모서리: 비율 고정(높이를 너비에 맞춤) */
          var hp = s.w * CR.fw / t; s.h = hp / CR.fh;
          if (/n/.test(kind)) { s.y = b0 - s.h; if (s.y < 0) { s.y = 0; s.h = b0; s.w = s.h * CR.fh * t / CR.fw; if (/w/.test(kind)) s.x = r0 - s.w; } }
          else if (s.y + s.h > 1) { s.h = 1 - s.y; s.w = s.h * CR.fh * t / CR.fw; if (/w/.test(kind)) s.x = r0 - s.w; }
        } else if (t) {   /* 변: 비율 고정이면 다른 쪽도 가운데로 */
          if (/[ns]/.test(kind)) { var nw2 = s.h * CR.fh * t / CR.fw, cx2 = s0.x + s0.w / 2; s.w = Math.min(1, nw2); s.x = Math.max(0, Math.min(1 - s.w, cx2 - s.w / 2)); }
          else { var nh2 = s.w * CR.fw / t / CR.fh, cy2 = s0.y + s0.h / 2; s.h = Math.min(1, nh2); s.y = Math.max(0, Math.min(1 - s.h, cy2 - s.h / 2)); }
        }
      }
      CR.sel = s; crPlace();
    }
    function upp() { w.removeEventListener("pointermove", mvp, true); w.removeEventListener("pointerup", upp, true); w.removeEventListener("pointercancel", upp, true); if (CR) CR.ui.classList.remove("drag"); }
    w.addEventListener("pointermove", mvp, true); w.addEventListener("pointerup", upp, true); w.addEventListener("pointercancel", upp, true);
  }
  function cropEnd(ok) {
    if (!CR) return; var c = CR; CR = null;
    var ui = c.ui; if (ui) { if (mvOk()) { var a = ui.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, fill: "forwards" }); a.onfinish = function () { ui.remove(); }; } else ui.remove(); }
    if (!ok) return;
    var m = imgOf(c.pi, c.id); if (!m) return; var s = c.sel, full = s.x < .001 && s.y < .001 && s.w > .999 && s.h > .999;
    var rnd = function (v) { return Math.round(v * 10000) / 10000; }, pw = s.w * c.fw, ph = s.h * c.fh, nh = Math.round(m.w * ph / pw), nw = m.w;
    if (m.y + nh > PH) { nh = Math.max(20, PH - m.y); nw = Math.round(nh * pw / ph); }
    var before = w.OBP.cropOf(m), same = before ? Math.abs(before.x - s.x) + Math.abs(before.y - s.y) + Math.abs(before.w - s.w) + Math.abs(before.h - s.h) < .0005 : full;
    if (same && nh === m.h) return;
    if (full) delete m.crop; else m.crop = { x: rnd(s.x), y: rnd(s.y), w: rnd(s.w), h: rnd(s.h) };   /* 새 물건으로(버전 기록이 같이 바뀌지 않게) */
    m.w = nw; m.h = nh; delete m.free; alFix(c.pi, m);
    imgsChanged(c.pi, true);
    toastUndo(full ? "자르기를 풀었어요" : "사진을 잘랐어요", function () { if (E) undo(); });
  }
  /* ================= #473 · #502 사진 여러 개 고르기 · 정렬 · 간격 같게 =================
     고르기: Ctrl(⌘)+누르기 = 넣기/빼기 · Shift+누르기 = 넣기 · 글자가 없는 곳(쪽 여백 · 사진 사이 · 블록 사이 빈 줄 · 쪽 바깥)에서 끌기 = 사각형에 닿은 사진(Alt = 글 위에서도 · Ctrl = 더하기).
     한 쪽 안에서만(다른 쪽 사진을 Ctrl로 누르면 그 쪽 하나부터). 2개 이상 = 사진마다 2px 선 · 전체 점선 상자 · 오른쪽 '사진 N개 선택됨'.
     겹치기(자유 배치) 사진이 2개 이상이면 배치 도구(정렬 6 · 가로/세로 간격 같게 · 간격 칸 · 기준). 지우기 · 복사/잘라내기/붙여넣기 · 방향키 · 함께 끌기 · 한 번에 되돌리기 */
  var MS_EZ = "cubic-bezier(.16,1,.3,1)";
  function msIds() { return E && E.ms ? E.ms.ids : []; }
  function msList() { if (!E || !E.ms) return []; var pi = E.ms.pi; return E.ms.ids.map(function (id) { return imgOf(pi, id); }).filter(Boolean); }
  function msSet(pi, ids, quiet) {
    ids = (ids || []).filter(function (id, i, a) { return a.indexOf(id) === i && imgOf(pi, id); });
    if (ids.length >= 2) { E.ms = { pi: pi, ids: ids }; E.selId = null; E.selPi = null; imgPaint(); msPaint(); return; }
    E.ms = null; msPaint();
    if (ids.length === 1) imgSel(pi, ids[0]); else if (!quiet) imgSel(null);
  }
  function msClear() { if (E && E.ms) { E.ms = null; msPaint(); } }
  function msBounds(list) { var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; list.forEach(function (m) { x0 = Math.min(x0, m.x); y0 = Math.min(y0, m.y); x1 = Math.max(x1, m.x + m.w); y1 = Math.max(y1, m.y + m.h); }); return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }; }
  function msPaint() {
    Array.prototype.forEach.call(d.querySelectorAll("#oePgs .ob-img.oe-msel"), function (n) { n.classList.remove("oe-msel"); });
    Array.prototype.forEach.call(d.querySelectorAll("#oePgs .oe-msbox"), function (n) { n.remove(); });
    var card = d.getElementById("oeMsC"), tb = d.getElementById("oeAlT");
    if (!E || !E.ms) { if (card) card.remove(); if (tb) tb.remove(); return; }
    var pg = pageOf(E.ms.pi), L = msList(); if (!pg || L.length < 2) { if (card) card.remove(); if (tb) tb.remove(); return; }
    pg.style.setProperty("--ik", 1 / (E.k || 1));
    L.forEach(function (m) { var b = pg.querySelector('.ob-img[data-img="' + m.id + '"]'); if (b) b.classList.add("oe-msel"); });
    var bb = msBounds(L), gb = d.createElement("div"); gb.className = "oe-msbox"; gb.style.cssText = "left:" + bb.x + "px;top:" + bb.y + "px;width:" + bb.w + "px;height:" + bb.h + "px"; pg.appendChild(gb);
    msCard(L); msTools();
  }
  var AL_IC = {
    l: '<path d="M4 3v18"/><rect x="7" y="6" width="11" height="4" rx="1"/><rect x="7" y="14" width="7" height="4" rx="1"/>',
    hc: '<path d="M12 3v18"/><rect x="5" y="6" width="14" height="4" rx="1"/><rect x="8" y="14" width="8" height="4" rx="1"/>',
    r: '<path d="M20 3v18"/><rect x="6" y="6" width="11" height="4" rx="1"/><rect x="10" y="14" width="7" height="4" rx="1"/>',
    t: '<path d="M3 4h18"/><rect x="6" y="7" width="4" height="11" rx="1"/><rect x="14" y="7" width="4" height="7" rx="1"/>',
    vc: '<path d="M3 12h18"/><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="8" width="4" height="8" rx="1"/>',
    b: '<path d="M3 20h18"/><rect x="6" y="6" width="4" height="11" rx="1"/><rect x="14" y="10" width="4" height="7" rx="1"/>',
    dh: '<path d="M3 4v16M21 4v16"/><rect x="9" y="7" width="6" height="10" rx="1"/>',
    dv: '<path d="M4 3h16M4 21h16"/><rect x="7" y="9" width="10" height="6" rx="1"/>'
  };
  var AL_T = { l: "왼쪽 맞춤", hc: "가로 가운데 맞춤", r: "오른쪽 맞춤", t: "위 맞춤", vc: "세로 가운데 맞춤", b: "아래 맞춤", dh: "가로 간격 같게", dv: "세로 간격 같게" };
  function msGap() { var v = E && E.msGap; return v === "" || v == null ? null : Math.max(0, Math.round(+v || 0)); }
  function alBtns(cls) {
    var MOD0 = MAC ? "⌥⇧" : "Alt+Shift+";   /* #585 H 2장도 간격 같게(간격 칸이 비면 16) */
    return '<span class="' + cls + '-g">' + ["l", "hc", "r", "t", "vc", "b"].map(function (k) { return '<button type="button" data-al="' + k + '" title="' + AL_T[k] + '" aria-label="' + AL_T[k] + '">' + svg(AL_IC[k], 18, 2) + '</button>'; }).join("") + '</span>' +
      '<span class="' + cls + '-g">' + ["dh", "dv"].map(function (k) { var t2 = AL_T[k] + " (" + MOD0 + (k === "dh" ? "H" : "V") + ")"; return '<button type="button" data-al="' + k + '" title="' + t2 + '" aria-label="' + AL_T[k] + '">' + svg(AL_IC[k], 18, 2) + '</button>'; }).join("") +
      '<label class="' + cls + '-gap" title="간격(px) — 비우면 자동"><span>간격</span><input type="text" inputmode="numeric" data-algap placeholder="자동" value="' + (msGap() == null ? "" : msGap()) + '" aria-label="간격 px, 비우면 자동"></label></span>';
  }
  function msTools() {
    var tb = d.getElementById("oeAlT"), ov = msList();   /* #585 H 글 사이 · 글 옆 사진도 */
    if (ov.length < 2 || (E.ro && !E.ro.free)) { if (tb) tb.remove(); return; }
    if (!tb) { tb = d.createElement("div"); tb.id = "oeAlT"; tb.className = "oe-alt"; tb.setAttribute("role", "toolbar"); tb.setAttribute("aria-label", "배치 도구"); d.body.appendChild(tb); tb.addEventListener("pointerdown", function (e) { e.stopPropagation(); }, true); alWire(tb); mv(tb, [{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], 200, { ease: MS_EZ }); }
    var foc = d.activeElement && tb.contains(d.activeElement) && d.activeElement.matches("[data-algap]");
    if (!foc) tb.innerHTML = alBtns("oe-alt");
    msPlace();
  }
  function msPlace() {
    var tb = d.getElementById("oeAlT"); if (!tb || !E || !E.ms) return;
    var gb = d.querySelector("#oePgs .oe-msbox"); if (!gb) return; var r = gb.getBoundingClientRect(), bar = d.querySelector(".abar"), top0 = bar ? bar.getBoundingClientRect().bottom + 8 : 8;
    var tw = tb.offsetWidth, th = tb.offsetHeight, x = Math.max(8, Math.min(innerWidth - tw - 8, r.left + r.width / 2 - tw / 2)), y = r.top - th - 12;
    if (y < top0) y = Math.min(innerHeight - th - 8, r.bottom + 12);
    tb.style.left = Math.round(x) + "px"; tb.style.top = Math.round(y) + "px";
  }
  function msCard(L) {
    var rp = d.getElementById("oeRp"); if (!rp) return; var card = d.getElementById("oeMsC"), ic = d.getElementById("oeImgC"); if (ic) ic.remove();
    var ref = E.msRef === "page" ? "page" : "sel";
    var html = '<div class="oe-cardh">' + svg(IC.img, 17, 2.3) + '사진 ' + L.length + '개 선택됨</div>' +
      ('<div class="oe-prow"><label>배치</label><div class="oe-seg2"><button type="button" data-alref="sel" aria-pressed="' + (ref === "sel") + '">고른 것끼리</button><button type="button" data-alref="page" aria-pressed="' + (ref === "page") + '">쪽 기준</button></div></div>' +
        '<div class="oe-msal">' + alBtns("oe-msa") + '</div>') +
      '<button type="button" class="oe-pt dg full" data-msx="del">' + svg(IC.bin, 15, 2.3) + '사진 ' + L.length + '개 지우기</button>';
    var foc = card && d.activeElement && card.contains(d.activeElement) && d.activeElement.matches("[data-algap]");
    if (!card) { card = d.createElement("div"); card.className = "oe-card oe-imgc oe-msc"; card.id = "oeMsC"; var tools = rp.querySelector(".oe-tools"); tools.parentNode.insertBefore(card, tools); alWire(card); }
    if (!foc) card.innerHTML = html;
  }
  function alWire(root) {
    root.addEventListener("click", function (e) {
      var b = e.target.closest("[data-al],[data-alref],[data-msx]"); if (!b || !E) return; e.preventDefault();
      if (b.dataset.alref) { E.msRef = b.dataset.alref; msPaint(); return; }
      if (b.dataset.msx === "del") { msDel(); return; }
      msAlign(b.dataset.al);
    });
    root.addEventListener("input", function (e) { var g = e.target.closest("[data-algap]"); if (!g) return; var v = g.value.replace(/\D/g, "").slice(0, 4); if (v !== g.value) g.value = v; E.msGap = v; var other = d.querySelectorAll("[data-algap]"); other.forEach(function (o) { if (o !== g) o.value = v; }); });
    root.addEventListener("keydown", function (e) { var g = e.target.closest("[data-algap]"); if (!g) return; e.stopPropagation(); if (e.key === "Enter") { e.preventDefault(); g.blur(); } if (e.key === "Escape") { e.preventDefault(); g.blur(); } }, true);
  }
  /* 정렬 · 간격: 겹치기 사진만 움직임 · 0.3초(.16,1,.3,1) · 한 번에 되돌리기 */
  function msAlign(k, one) {
    if (!E || (!E.ms && !one)) return; var pi = one ? one.pi : E.ms.pi, L = one ? [one.m] : msList(); if (!L.length) return;
    var isF = function (m) { return m.wrap !== "over"; }, anyF = L.some(isF), B5 = anyF ? fCol(pi) : null, HH = function (m) { return isF(m) ? fHH(m) : m.h; };   /* #585 H 글 사이 · 글 옆 사진의 '쪽 기준' = 글 칸 */
    var ref = (one || E.msRef === "page") ? (B5 ? { x: B5.l, y: B5.t, w: B5.r - B5.l, h: B5.b - B5.t } : { x: MG, y: MG, w: w.OBP.PW - MG * 2, h: PH - MG * 2 }) : fBox(L), PW0 = w.OBP.PW, to = {};
    L.forEach(function (m) { to[m.id] = { x: m.x, y: m.y }; });
    if (k === "l") L.forEach(function (m) { to[m.id].x = ref.x; });
    if (k === "hc") L.forEach(function (m) { to[m.id].x = ref.x + ref.w / 2 - m.w / 2; });
    if (k === "r") L.forEach(function (m) { to[m.id].x = ref.x + ref.w - m.w; });
    if (k === "t") L.forEach(function (m) { to[m.id].y = ref.y; });
    if (k === "vc") L.forEach(function (m) { to[m.id].y = ref.y + ref.h / 2 - HH(m) / 2; });
    if (k === "b") L.forEach(function (m) { to[m.id].y = ref.y + ref.h - HH(m); });
    if (k === "dh" || k === "dv") {
      var hz = k === "dh", P = hz ? "x" : "y", S = hz ? "w" : "h", SZ = function (m) { return hz ? m.w : HH(m); }, srt = L.slice().sort(function (a, b) { return a[P] - b[P] || a.id.localeCompare(b.id); }), gap = msGap();
      if (gap == null && srt.length === 2 && E.msRef !== "page") gap = FG;   /* #585 H 2장 = 첫 사진(왼쪽 것 · 위 것)은 그대로, 둘째를 16 떼어 놓음 */
      if (gap != null) { var at = E.msRef === "page" ? ref[P] : srt[0][P]; srt.forEach(function (m) { to[m.id][P] = at; at += SZ(m) + gap; }); }
      else { var span0 = E.msRef === "page" ? ref[P] : srt[0][P], span1 = E.msRef === "page" ? ref[P] + ref[S] : srt[srt.length - 1][P] + SZ(srt[srt.length - 1]), sum = srt.reduce(function (a, m) { return a + SZ(m); }, 0), sp = srt.length > 1 ? (span1 - span0 - sum) / (srt.length - 1) : 0, at2 = span0; srt.forEach(function (m) { to[m.id][P] = at2; at2 += SZ(m) + sp; }); }
    }
    var moved = false;
    L.forEach(function (m) { var t = to[m.id]; if (isF(m)) { var c5 = fClamp(B5, m, t.x, t.y); t.x = Math.round(c5[0]); t.y = Math.round(c5[1]); } else { t.x = Math.round(Math.max(0, Math.min(PW0 - m.w, t.x))); t.y = Math.round(Math.max(0, Math.min(PH - m.h, t.y))); } if (Math.abs(t.x - m.x) > 0.05 || Math.abs(t.y - m.y) > 0.05) moved = true; });
    if (!moved) { A.H.toast(k === "dh" || k === "dv" ? "이미 간격이 같아요" : "이미 맞춰져 있어요"); return; }
    flush(); commit();
    var pg = pageOf(pi), dur = A.H.reduce ? 0 : 300;
    L.forEach(function (m) { var t = to[m.id], b = pg && pg.querySelector('.ob-img[data-img="' + m.id + '"]'), c = pg && pg.querySelector('.ob-cap[data-cap="' + m.id + '"]');
      if (b && dur && b.animate) { b.animate([{ transform: "translate(" + (m.x - t.x) + "px," + (m.y - t.y) + "px)" }, { transform: "none" }], { duration: dur, easing: MS_EZ }); if (c) c.animate([{ transform: "translate(" + (m.x - t.x) + "px," + (m.y - t.y) + "px)" }, { transform: "none" }], { duration: dur, easing: MS_EZ }); }
      m.x = t.x; m.y = t.y; if (isF(m)) { fTouch(m); if (m.g !== 3) { m.g = 3; delete m.gd; } delete m.al; } if (b) { b.style.left = m.x + "px"; b.style.top = m.y + "px"; } if (c) { c.style.left = m.x + "px"; c.style.top = (m.y + m.h + 10) + "px"; } });
    var gb = pg && pg.querySelector(".oe-msbox"); if (gb) gb.style.opacity = "0";
    setTimeout(function () { if (!E) return; imgsChanged(pi, true); if (one) imgPaint(); else msPaint(); }, dur + 20);
    toastUndo(k === "dh" || k === "dv" ? "간격을 맞췄어요" : "정렬했어요", function () { if (E) undo(); });
  }
  function msDel() {
    if (!E || !E.ms) return; var pi = E.ms.pi, ids = E.ms.ids.slice(), n = 0;
    ids.forEach(function (id) { var m = imgOf(pi, id); if (m) { imgDrop(pi, m); n++; } });
    E.ms = null; msPaint(); E.selId = null; imgsChanged(pi, true); toastUndo("사진 " + n + "개를 지웠어요", function () { if (E) undo(); });
  }
  /* 복사 · 잘라내기 · 붙여넣기(묶음째 — 이 편집 화면 안). #586 ⑥ Ctrl+V 연결:
     붙는 곳 = 커서가 있는 쪽(없으면 화면 가운데에 가장 가까운 쪽) · 자리 = 서로 자리 그대로, 복사는 원래 자리에서 오른쪽 16 · 아래 16(잘라내기는 원래 자리) →
     글 사이 · 글 옆 사진이 있으면 묶음을 한 덩어리로 글 칸 안 · 다른 사진과 16(먼저 글을 흘려 보고, 그래도 닿으면 가장 가까운 빈자리). 붙인 사진이 고른 상태.
     시스템 클립보드에는 표시 글(MSMARK)을 넣어 둠 — 그 뒤 다른 것을 복사했으면 붙여넣기는 그쪽(글 · 그림) 것 */
  var MSCLIP = null, MSMARK = "[온보딩북 사진]";
  function msCopy(cut) {
    if (!E) return false; var pi = E.ms ? E.ms.pi : E.selPi, L = E.ms ? msList() : (E.selId ? [imgOf(E.selPi, E.selId)] : []); if (!L.length || !L[0]) return false;
    var c5 = MSCLIP = { pi: pi, items: JSON.parse(JSON.stringify(L)), at: Date.now(), n: 0, cut: !!cut, sys: null };
    try { navigator.clipboard.writeText(MSMARK).then(function () { c5.sys = true; }, function () { c5.sys = false; }); } catch (e) { c5.sys = false; }
    if (cut) { L.forEach(function (m) { imgDrop(pi, m); }); E.ms = null; E.selId = null; msPaint(); imgsChanged(pi, true); toastUndo("사진 " + L.length + "개를 잘라냈어요", function () { if (E) undo(); }); }
    else A.H.toast("사진 " + L.length + "개를 복사했어요");
    return true;
  }
  function msPastePage() {
    var r = sel(), n = r && r.startContainer, f = n && flowOf(n.nodeType === 1 ? n : n.parentNode), i = f ? flows().indexOf(f) : -1; if (i > -1) return i;
    var pws = d.querySelectorAll("#oePgs .oe-pw"), sc = d.getElementById("oePgs"), vr = sc ? sc.getBoundingClientRect() : null, cy = vr ? (Math.max(0, vr.top) + Math.min(w.innerHeight, vr.bottom)) / 2 : w.innerHeight / 2, best = E.cur || 0, bd = 1e9;
    for (var q = 0; q < pws.length; q++) { var pr = pws[q].getBoundingClientRect(), dd = cy < pr.top ? pr.top - cy : cy > pr.bottom ? cy - pr.bottom : 0; if (dd < bd) { bd = dd; best = q; } }
    return best;
  }
  /* 붙여넣기 이벤트가 우리 사진 묶음을 뜻하는지: 시스템 클립보드에 표시 글이 그대로 있으면 예. 표시 글을 못 넣은 브라우저는 글 커서가 없을 때만 */
  function msClipOk(e) {
    if (!E || !MSCLIP || Date.now() - MSCLIP.at > 30 * 60000 || isC() || (E.ro && !E.ro.free)) return false;
    var t = e.target, cp = e.clipboardData; if (!t || /^(INPUT|TEXTAREA)$/.test(t.tagName || "") || !(t === d.body || t === d.documentElement || (t.closest && t.closest("#obEd"))) || d.querySelector("#modalBox .oa-mw")) return false;
    if (cp && Array.prototype.some.call(cp.files || [], function (x) { return /^image\//.test(x.type); })) return false;
    var tx = cp ? cp.getData("text/plain") : "";
    if (tx === MSMARK) return true;
    return MSCLIP.sys !== true && !tx && !(t && t.isContentEditable);
  }
  function msPaste() {
    if (!E || !MSCLIP || Date.now() - MSCLIP.at > 30 * 60000 || isC() || (E.ro && !E.ro.free)) return false;
    var pi = msPastePage(); if (!E.doc.pages[pi]) return false;
    flush(); clearTimeout(cmT); commit();
    MSCLIP.n++; var off = MSCLIP.cut ? 0 : FG * MSCLIP.n, list = pgImgs(pi), zmax = list.reduce(function (a, z) { return Math.max(a, z.z || 0); }, 0), news = [];
    MSCLIP.items.forEach(function (o, i) { var m = JSON.parse(JSON.stringify(o)); m.id = A.uid("i"); m.x = Math.round((+o.x || 0) + off); m.y = Math.round((+o.y || 0) + off); m.z = zmax + 1 + i; if (m.wrap !== "over") { m.g = 3; delete m.gd; delete m.al; } news.push(m); });
    var anyF = news.some(function (m) { return m.wrap !== "over"; }), shift = function (dx, dy) { if (dx || dy) news.forEach(function (m) { m.x = Math.round(m.x + dx); m.y = Math.round(m.y + dy); }); };
    var box = function () { var b = fBox(news); return { id: "\u0000grp", x: b.x, y: b.y, w: b.w, h: b.h, wrap: "side" }; };
    if (anyF) { var B = fCol(pi), R = box(), c = fClamp(B, R, R.x, R.y); shift(c[0] - R.x, c[1] - R.y); }
    else { var b0 = msBounds(news); shift(Math.max(-b0.x, Math.min(w.OBP.PW - b0.x - b0.w, 0)), Math.max(-b0.y, Math.min(PH - b0.y - b0.h, 0))); }
    news.forEach(function (m) { list.push(m); });
    if (MSCLIP.cut) news.forEach(function (m) { for (var q = list.length - 1; q >= 0; q--) { var z = list[q]; if (z.hole && z.x === m.x && z.y === m.y && z.w === m.w) list.splice(q, 1); } });   /* 잘라낸 자리에 그대로 붙이면 그 빈 자리는 없앰 */
    if (anyF) {   /* 먼저 글을 흘려 봄(붙인 사진은 그 자리에 둔 채 · 아래 사진은 붙은 글을 따라 내려감) → 그래도 닿으면 묶음이 가장 가까운 빈자리로 */
      E.dragL = news;
      try {
        if (imgsLayer(pi)) {
          fSettle();
          var R2 = box(), O = fOthers(pi, news);
          if (fHit(O, R2, R2.x, R2.y, FG)) { var r = fResolve(fCol(pi), O, R2, R2.x, R2.y); if (r) { shift(r[0] - R2.x, r[1] - R2.y); if (imgsLayer(pi)) fSettle(); } }
        }
      } finally { E.dragL = null; }
    }
    var at = fPageOf(news[0]); if (at < 0) at = pi;
    E.ms = null; E.selId = null; imgsChanged(at, true); if (at !== pi) imgsLayer(pi);
    var ids = news.filter(function (m) { return pgImgs(at).indexOf(m) > -1; }).map(function (m) { return m.id; });
    if (ids.length > 1) msSet(at, ids); else if (ids.length) imgSel(at, ids[0]);
    if (at !== E.cur) ctSet(at, "click");
    toastUndo("사진 " + news.length + "개를 붙여 넣었어요", function () { if (E) undo(); });
    return true;
  }
  /* 끌어서 고르기 — 글자가 없는 곳에서 시작(Alt = 어디서나) · 사각형에 닿으면 바로 고름 · Ctrl = 더하기 · 화면 끝이면 따라 스크롤 */
  function msCanStart(e) {
    if (!E || (E.ro && !E.ro.free) || e.button !== 0) return false;
    var t = e.target; if (!t.closest || !t.closest("#oePgs")) return false;
    if (t.closest(".ob-img, .ob-cap, .oe-ih, .oe-crui, .oe-pn, .oe-over, .oe-hole, .ob-dt.oe-named, button, a, input")) return false;
    if (e.altKey) return true;
    if (t.closest("table")) return false;
    var blk = t.closest(".oe-flow > *"); if (blk && !blk.classList.contains("ob-shim")) return false;   /* 글 위 = 글 고르기 */
    return true;
  }
  function msMarquee(e) {
    var pws = d.querySelectorAll("#oePgs .oe-pw"), pw0 = e.target.closest(".oe-pw"), y = e.clientY;
    if (!pw0) { var best = 1e9; Array.prototype.forEach.call(pws, function (p) { var r = p.getBoundingClientRect(), dd = y < r.top ? r.top - y : y > r.bottom ? y - r.bottom : 0; if (dd < best) { best = dd; pw0 = p; } }); }
    if (!pw0) return false; var pi = +pw0.dataset.i, pg = pw0.querySelector(".ob-page"); if (!pg) return false;
    var k = E.k || 1, x0 = e.clientX, y0 = e.clientY, sx0 = scrollX, sy0 = scrollY, add = e.ctrlKey || e.metaKey, base = add && E.ms && E.ms.pi === pi ? E.ms.ids.slice() : (add && E.selId && E.selPi === pi ? [E.selId] : []), box = null, on = false, last = null, raf = 0;
    function pt(cx, cy) { var r = pg.getBoundingClientRect(); return { x: (cx - r.left) / k, y: (cy - r.top) / k }; }
    var a0 = pt(x0, y0);
    function upd() {
      if (!last) return; var b0 = pt(last.clientX, last.clientY), rx = Math.min(a0.x, b0.x), ry = Math.min(a0.y, b0.y), rw = Math.abs(b0.x - a0.x), rh = Math.abs(b0.y - a0.y);
      a0 = pt(x0 - (scrollX - sx0), y0 - (scrollY - sy0));
      box.style.cssText = "left:" + rx + "px;top:" + ry + "px;width:" + rw + "px;height:" + rh + "px";
      var hit = pgImgs(pi).filter(function (m) { return !m.hole && m.x < rx + rw && m.x + m.w > rx && m.y < ry + rh && m.y + m.h > ry; }).map(function (m) { return m.id; });
      var ids = base.concat(hit.filter(function (id) { return base.indexOf(id) < 0; }));
      var key = ids.join(","); if (key !== upd.k) { upd.k = key; if (ids.length >= 2) { E.ms = { pi: pi, ids: ids }; E.selId = null; imgPaint(); msPaint(); } else { E.ms = null; msPaint(); if (ids.length === 1) imgSel(pi, ids[0]); else imgSel(null); } }
    }
    function edge() { raf = 0; if (!last || !on) return; var v = last.clientY < 90 ? -14 : last.clientY > innerHeight - 40 ? 14 : 0; if (v) { scrollBy(0, v); upd(); raf = requestAnimationFrame(edge); } }
    function mv1(ev) {
      if (!on && Math.abs(ev.clientX - x0) < 4 && Math.abs(ev.clientY - y0) < 4) return;
      if (!on) { on = true; d.body.classList.add("oe-msing"); pg.style.setProperty("--ik", 1 / (E.k || 1)); box = d.createElement("div"); box.className = "oe-mq"; pg.appendChild(box); if (!add) { E.ms = null; } }
      ev.preventDefault(); var sl = w.getSelection(); if (sl && sl.rangeCount) sl.removeAllRanges();
      last = ev; upd(); if (!raf) raf = requestAnimationFrame(edge);
    }
    function up1(ev) {
      w.removeEventListener("pointermove", mv1, true); w.removeEventListener("pointerup", up1, true); w.removeEventListener("pointercancel", up1, true);
      if (raf) cancelAnimationFrame(raf); raf = 0;
      if (!on) { if (E && E.ms && !add) msClear(); return; }
      if (box) box.remove(); d.body.classList.remove("oe-msing"); var sl = w.getSelection(); if (sl && sl.rangeCount) sl.removeAllRanges();
      ev.preventDefault(); MS_SUPPRESS = Date.now(); if (E && (E.ms || E.selId) && d.activeElement && d.activeElement.blur) d.activeElement.blur();   /* 고른 뒤 Delete가 글을 지우지 않게 */
    }
    w.addEventListener("pointermove", mv1, true); w.addEventListener("pointerup", up1, true); w.addEventListener("pointercancel", up1, true);
    return true;
  }
  var MS_SUPPRESS = 0;
  /* 함께 끌기 — 고른 묶음의 겹치기 사진 · 묶음 상자 기준으로 붙기 · 점선(#504) */
  function msDrag(e, pi, id) {
    var L = msList(); if (L.length < 2 || L.map(function (m) { return m.id; }).indexOf(id) < 0) return false;
    if (L.some(function (m) { return m.wrap !== "over"; })) { imgFlowDrag(e, pi, id, imgOf(pi, id), L); return true; }   /* #585 H */
    var pg = pageOf(pi), k = E.k || 1, x0 = e.clientX, y0 = e.clientY, o = L.map(function (m) { return { m: m, x: m.x, y: m.y }; }), b0 = msBounds(L), moved = false, cancel = false;
    var excl = L.map(function (m) { return m.id; }), G = guidesFor(pi, null, excl);
    function place(dx, dy) { o.forEach(function (q) { q.m.x = Math.round(q.x + dx); q.m.y = Math.round(q.y + dy); var b = pg.querySelector('.ob-img[data-img="' + q.m.id + '"]'), c = pg.querySelector('.ob-cap[data-cap="' + q.m.id + '"]'); if (b) { b.style.left = q.m.x + "px"; b.style.top = q.m.y + "px"; } if (c) { c.style.left = q.m.x + "px"; c.style.top = (q.m.y + q.m.h + 10) + "px"; } }); var gb = pg.querySelector(".oe-msbox"); if (gb) { gb.style.left = (b0.x + dx) + "px"; gb.style.top = (b0.y + dy) + "px"; } }
    function mv2(ev) {
      var dx = (ev.clientX - x0) / k, dy = (ev.clientY - y0) / k; if (!moved && Math.abs(dx) < 4 && Math.abs(dy) < 4) return; moved = true; ev.preventDefault(); d.body.classList.add("oe-grabbing");
      var nx = b0.x + dx, ny = b0.y + dy;
      if (!ev.altKey) { var gx = snapTo(nx, b0.w, G.xs, true), gy = snapTo(ny, b0.h, G.ys, true); if (gx) nx = gx.at; if (gy) ny = gy.at; }
      nx = Math.max(0, Math.min(w.OBP.PW - b0.w, nx)); ny = Math.max(0, Math.min(PH - b0.h, ny));
      place(nx - b0.x, ny - b0.y);
      drawGuides(pg, ev.altKey ? null : guideHits(pi, { x: Math.round(nx), y: Math.round(ny), w: b0.w, h: b0.h }, excl));
      var tb = d.getElementById("oeAlT"); if (tb) tb.style.opacity = "0";
    }
    function key2(ev) { if (ev.key === "Escape") { ev.preventDefault(); ev.stopPropagation(); cancel = true; place(0, 0); up2(); } }
    function up2() {
      w.removeEventListener("pointermove", mv2, true); w.removeEventListener("pointerup", up2, true); w.removeEventListener("pointercancel", up2, true); d.removeEventListener("keydown", key2, true);
      d.body.classList.remove("oe-grabbing"); drawGuides(pg, null); var tb = d.getElementById("oeAlT"); if (tb) tb.style.opacity = "";
      if (!moved) { msSet(pi, [id]); return; }   /* 그냥 누르기 = 그 사진 하나만 */
      imgsChanged(pi, true); msPaint(); if (!cancel) toastUndo("사진 " + L.length + "개를 옮겼어요", function () { if (E) undo(); });
    }
    d.addEventListener("keydown", key2, true);
    w.addEventListener("pointermove", mv2, true); w.addEventListener("pointerup", up2, true); w.addEventListener("pointercancel", up2, true);
    return true;
  }
  function msKey(e) {
    if (!E || !E.ms) return false;
    var t = e.target; if (t && (t.isContentEditable || /^(INPUT|SELECT|TEXTAREA)$/.test(t.tagName))) return false;
    var mod = e.ctrlKey || e.metaKey;
    if (!mod && (e.key === "Delete" || e.key === "Backspace")) { e.preventDefault(); msDel(); return true; }
    if (e.key === "Escape") { e.preventDefault(); msSet(null, []); return true; }
    if (mod && !e.shiftKey && !e.altKey && (e.code === "KeyC" || /^c$/i.test(e.key))) { e.preventDefault(); msCopy(false); return true; }
    if (mod && !e.shiftKey && !e.altKey && (e.code === "KeyX" || /^x$/i.test(e.key))) { e.preventDefault(); msCopy(true); return true; }
    var st = e.shiftKey ? 10 : 1, mvk = !mod && { ArrowLeft: [-st, 0], ArrowRight: [st, 0], ArrowUp: [0, -st], ArrowDown: [0, st] }[e.key];
    if (mvk) {
      e.preventDefault(); var L = msList(); if (!L.length) return true; var dx, dy;
      if (L.some(function (m) { return m.wrap !== "over"; })) {   /* #585 H 묶음을 한 덩어리로 — 글 칸 안 · 다른 사진 16 앞에서 멈춤 */
        var b5 = fBox(L), R5 = { id: "\u0000grp", x: b5.x, y: b5.y, w: b5.w, h: b5.h, wrap: "side" }, c5 = fClamp(fCol(E.ms.pi), R5, b5.x + mvk[0], b5.y + mvk[1]);
        if (fHit(fOthers(E.ms.pi, L), R5, c5[0], c5[1], FG)) return true; dx = c5[0] - b5.x; dy = c5[1] - b5.y; if (!dx && !dy) return true;
        L.forEach(function (m) { m.x = Math.round(m.x + dx); m.y = Math.round(m.y + dy); if (m.wrap !== "over") { if (m.g !== 3) { m.g = 3; delete m.gd; } delete m.al; } });
      } else { var bb = msBounds(L); dx = Math.max(-bb.x, Math.min(w.OBP.PW - bb.x - bb.w, mvk[0])); dy = Math.max(-bb.y, Math.min(PH - bb.y - bb.h, mvk[1])); L.forEach(function (m) { m.x += dx; m.y += dy; }); }
      imgsChanged(E.ms.pi, true); msPaint(); return true;
    }
    return false;
  }
  d.addEventListener("scroll", function () { if (E && E.ms) msPlace(); }, true); w.addEventListener("resize", function () { if (E && E.ms) msPlace(); });
  function imgKey(e) {   /* 고른 사진: Delete 지우기 · 화살표 1px(Shift 10px) · Esc 풀기 */
    if (msKey(e)) return true;
    if (!E || !E.selId) return false;
    var t = e.target; if (t && (t.isContentEditable || /^(INPUT|SELECT|TEXTAREA)$/.test(t.tagName))) return false;
    var m = imgOf(E.selPi, E.selId); if (!m) return false;
    if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); imgAct("del"); return true; }
    if (e.key === "Escape") { e.preventDefault(); imgSel(null); return true; }
    var st = e.shiftKey ? 10 : 1, mvk = { ArrowLeft: [-st, 0], ArrowRight: [st, 0], ArrowUp: [0, -st], ArrowDown: [0, st] }[e.key];
    if (mvk) {
      e.preventDefault();
      if (m.wrap !== "over") { var B5 = fCol(E.selPi), c5 = fClamp(B5, m, m.x + mvk[0], m.y + mvk[1]); if (fHit(fOthers(E.selPi, m), m, c5[0], c5[1], FG) || (c5[0] === m.x && c5[1] === m.y)) return true; m.x = c5[0]; m.y = c5[1]; if (m.g !== 3) { m.g = 3; delete m.gd; } delete m.al; }
      else { m.x = Math.max(0, Math.min(w.OBP.PW - m.w, m.x + mvk[0])); m.y = Math.max(0, Math.min(PH - m.h, m.y + mvk[1])); }
      imgsChanged(E.selPi, true); return true;
    }
    return false;
  }
  function dropBox(ps, e) {
    Array.prototype.forEach.call(d.querySelectorAll(".oe-drop"), function (n) { if (!ps || n.parentNode !== ps) n.remove(); });
    if (!ps) return;
    var b = ps.querySelector(".oe-drop"); if (!b) { b = d.createElement("div"); b.className = "oe-drop"; b.innerHTML = svg(IC.img, 20, 2.2) + '<span>여기에 놓으면 사진이 들어가요</span>'; ps.appendChild(b); }
    var r = ps.getBoundingClientRect(), W = 260, Hh = 150;
    b.style.left = Math.max(0, Math.min(r.width - W, e.clientX - r.left - W / 2)) + "px"; b.style.top = Math.max(0, Math.min(r.height - Hh, e.clientY - r.top - Hh / 2)) + "px";
  }

  /* ---------- 명령 ---------- */
  /* 버튼이 보이지 않으면(좁은 화면 · / 메뉴) 커서 자리 아래에 작은 창 */
  function anchorOf(btn) {
    if (btn === "caret") btn = null;
    var r = btn && btn.getBoundingClientRect ? btn.getBoundingClientRect() : null; if (r && r.width) return btn;
    var c = sel(); r = c ? c.getBoundingClientRect() : null; if (r && (r.width || r.height)) return r;
    var b = c && blockOf(c.startContainer); return b ? b.getBoundingClientRect() : { left: 40, top: 120, bottom: 120, right: 40 };
  }
  function run(cmd, btn) {
    if (cmd === "undo") return undo();
    if (cmd === "redo") return redo();
    if (cmd === "page") return addPage();
    if (cmd === "img") return pickImg();
    if (E.selId && imgOf(E.selPi, E.selId)) {   /* #548 사진을 고른 채 [왼쪽] [가운데] [오른쪽] [링크] = 그 사진에 */
      if (cmd === "al" || cmd === "ac" || cmd === "ar") return imgAlign(cmd.slice(1));
      if (cmd === "link") return linkPop(null, null, { pi: E.selPi, id: E.selId });
    }
    var c = cur();
    if (!c && !/^(tbl|call|path|hr)$/.test(cmd)) { var f0 = flows()[E.cur || 0]; if (f0) caretIn(f0.lastElementChild || f0, true); c = cur(); }
    if (E.xs && !E.xsIn && /^(h|p|al|ac|ar|ul|ol)$/.test(cmd)) return xsEach(function () { run(cmd, btn); }, true);   /* #583 문단 명령은 한 쪽 안에서 고를 때처럼 고른 범위의 첫 블록에 */
    if (cmd === "h" || cmd === "p") return setType(cmd);
    if (cmd === "fc") { keepSel(); return colorPop(cmd, btn); }
    if (cmd === "hl") { fmtToggle("h"); return; }
    if (cmd === "ind") { var li0 = c && (c.r.startContainer.nodeType === 1 ? c.r.startContainer : c.r.startContainer.parentNode).closest("li"); if (!li0) { A.H.toast("들여쓰기는 목록 안에서 쓸 수 있어요"); return; } if (!subLine(li0)) indent(li0); changed(true); tbState(); return; }
    if (cmd === "b") { fmtToggle("b"); return; }
    if (cmd === "u") { fmtToggle("u"); return; }
    if (cmd === "kc") return kcToggle(btn);
    if (cmd === "al" || cmd === "ac" || cmd === "ar") return align(cmd.slice(1) === "l" ? "" : cmd.slice(1));
    if (cmd === "ul" || cmd === "ol") return toList(cmd);
    if (cmd === "tbl") { keepSel(); return tblPick(anchorOf(btn === "caret" ? btn : btn || d.querySelector('[data-cmd="tbl"]'))); }
    if (cmd === "call") return insCall();
    if (cmd === "path") return insPath();
    if (cmd === "hr") return insHr();
    if (cmd === "link") return linkPop(anchorOf(btn === "caret" ? btn : btn || d.querySelector('[data-cmd="link"]')));
  }
  function tbState() {
    var c = cur(), tb = d.getElementById("oeTb"); if (!tb) return;
    var b = c && c.b, tag = b ? b.tagName : "";
    var on = { h: tag === "H3", p: tag === "P", ul: tag === "UL", ol: tag === "OL", al: b && /^(P|H3)$/.test(tag) && !alOf(b), ac: b && alOf(b) === "c", ar: b && alOf(b) === "r" };
    var cel = c && (c.r.startContainer.nodeType === 1 ? c.r.startContainer : c.r.startContainer.parentNode).closest("td, th");
    if (cel) { on.al = cel.classList.contains("ob-al-l"); on.ar = cel.classList.contains("ob-al-r"); on.ac = !on.al && !on.ar; }
    var fs = E.xs && !E.xsIn ? xsState() : c ? fmtState() : null;   /* #583 · #389 ⑧ 버튼 = 지금 커서 자리(고른 글) 서식 · 색 버튼 아래 줄 = 지금 색(섞이면 회색) */
    on.b = !!(fs && fs.b); on.u = !!(fs && fs.u); on.hl = !!(fs && fs.h); on.fc = !!(fs && fs.c && fs.c !== "mix"); on.kc = !!(fs && fs.k); kcSync(fs && fs.k);
    var bar = !fs ? "k" : fs.c === "mix" ? "mix" : (fs.c || "k"); E.fc = bar;
    Array.prototype.forEach.call(d.querySelectorAll("#oeFcBar, #oeMt .fcb"), function (x) { x.className = "fcb c-" + bar; });
    mtSync(on);
    if (E.selId && imgOf(E.selPi, E.selId)) { imBtns(); delete on.al; delete on.ac; delete on.ar; }   /* #548 사진을 골랐으면 정렬 버튼은 사진 것 */
    tb.querySelectorAll("[data-cmd]").forEach(function (x) { var k = x.dataset.cmd; if (k in on) { x.classList.toggle("on", !!on[k]); x.setAttribute("aria-pressed", !!on[k]); } });
    bcSync(b && b.classList && (b.classList.contains("ob-call") || b.classList.contains("ob-path")) && !E.ro ? b : null);
  }
  /* #465 상자 색 고르기: 커서가 상자 안 → 상자에 옅은 파란 선 + 오른쪽 위 [● 색] 알약(누르면 목록) · 쓰기 도구 '상자 색' 줄 */
  function bcSync(bx) {
    if (E.bcBox && E.bcBox !== bx && E.bcBox.classList) E.bcBox.classList.remove("oe-bxon");
    E.bcBox = bx && bx.isConnected ? bx : null;
    var r5 = sel(); phMark(r5 && r5.startContainer);   /* #505 상자를 오가면 빈 칸 안내 글도 따라감 */
    var g = d.getElementById("oeBcg"), p = d.getElementById("oeBcp"), m = d.getElementById("oeBcm"), c = E.bcBox ? bcIn(E.bcBox) || (E.bcBox.classList.contains("ob-path") ? "blue" : "gray") : "";
    if (g) { g.hidden = !E.bcBox; g.querySelectorAll("[data-bc]").forEach(function (x) { var on = x.dataset.bc === c; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); }); }
    if (m) m.querySelectorAll("[data-bc]").forEach(function (x) { x.setAttribute("aria-checked", x.dataset.bc === c); });
    if (!E.bcBox) { if (p) p.hidden = true; bcMenu(false); return; }
    E.bcBox.classList.add("oe-bxon");
    if (p) { p.querySelector(".bcd").className = "bcd bc-" + c; p.hidden = false; bcPlace(); }
  }
  function bcPlace() {
    var p = d.getElementById("oeBcp"), m = d.getElementById("oeBcm"); if (!p || p.hidden || !E || !E.bcBox) return;
    if (!E.bcBox.isConnected) { bcSync(null); return; }
    var r = E.bcBox.getBoundingClientRect(), pw = p.offsetWidth || 58;
    p.style.left = Math.round(r.right - pw - 8) + "px"; p.style.top = Math.round(r.top + 8) + "px";
    p.style.visibility = r.bottom < 60 || r.top > innerHeight - 20 ? "hidden" : "";
    if (m && !m.hidden) { m.style.left = Math.round(Math.min(innerWidth - 176, r.right - 168 - 8)) + "px"; m.style.top = Math.round(r.top + 8 + 34) + "px"; }
  }
  function bcMenu(open) {
    var p = d.getElementById("oeBcp"), m = d.getElementById("oeBcm"); if (!m) return;
    if (open == null) open = m.hidden;
    if (m.hidden === !open) return;
    m.hidden = !open; if (p) p.setAttribute("aria-expanded", open);
    if (open) { bcPlace(); if (mvOk() && m.animate) m.animate([{ opacity: 0, transform: "translateY(-4px)" }, { opacity: 1, transform: "none" }], { duration: 160, easing: "cubic-bezier(.16,1,.3,1)" }); }
  }
  function boxColor(c) {
    var bx = E.bcBox; if (!bx || !bx.isConnected || E.ro) return;
    var def = bx.classList.contains("ob-path") ? "blue" : "gray", was = bcIn(bx) || def; bcMenu(false); if (was === c) return;
    bx.classList.remove("bc-" + was); bx.classList.add("bc-" + c);
    changed(true); bcSync(bx);
  }

  /* ---------- #389 서식(워드 · 한글처럼) — 한 글자 묶음(span)이 굵게(ob-b) · 보통 굵기(ob-n, 제목 · 표 머리) · 밑줄(ob-u) · 색(tc-b/tc-r) · 형광펜(hl)을 같이 들고 다님
     · 누를 때마다 켜고 끄기 · 안 고르고 누르면 앞으로 쓸 글자에(보이지 않는 칸 ​에 걸어 둠 — 한글 입력도 그 칸 안으로) · 같은 서식끼리는 합침 ---------- */
  var ZW = "​", INL = /^(B|STRONG|U|SPAN|FONT|I|EM|A|S|SUB|SUP)$/;
  function fbox(n) { var el = n && (n.nodeType === 1 ? n : n.parentNode); var b = el && el.closest ? el.closest("td, th, li, h3, p, .oe-cx") : null; return b && flowOf(b) && !b.closest(".ob-path") ? b : null; }
  function baseB(box) { return box.tagName === "H3" || box.tagName === "TH"; }
  function fmtOf(t, box) {
    var f = { b: baseB(box), u: false, c: "", h: false, k: "" }, chain = [];
    for (var n = t.parentNode; n && n !== box; n = n.parentNode) chain.unshift(n);
    chain.forEach(function (n) {
      var tg = n.tagName, cl = n.classList, st = n.style;
      if (tg === "B" || tg === "STRONG") f.b = true;
      if (tg === "U") f.u = true;
      if (tg === "FONT") { var fc = hexOf(n.getAttribute("color")); f.c = fc === FC.b ? "b" : fc === FC.r ? "r" : f.c; }
      if (cl) { if (cl.contains("ob-b")) f.b = true; if (cl.contains("ob-n")) f.b = false; if (cl.contains("ob-u")) f.u = true; if (cl.contains("tc-b")) f.c = "b"; if (cl.contains("tc-r")) f.c = "r"; if (cl.contains("hl")) f.h = true; if (cl.contains("ob-kc")) f.k = n.getAttribute("data-c") || "blue"; }
      if (st && n.getAttribute("style")) {
        var col = hexOf(st.color); if (col === FC.b) f.c = "b"; else if (col === FC.r) f.c = "r"; else if (col) f.c = "";
        if (hexOf(st.backgroundColor) === HLC) f.h = true;
        if (/^(bold|bolder|[6-9]00)$/.test(st.fontWeight)) f.b = true; else if (/^(normal|[1-4]00)$/.test(st.fontWeight) && tg === "SPAN" && baseB(box)) f.b = false;
        if (/underline/.test(st.textDecoration || st.textDecorationLine || "")) f.u = true;
      }
    });
    return f;
  }
  function itemsOf(box) {
    var out = [];
    (function walk(n, href) {
      Array.prototype.forEach.call(n.childNodes, function (c) {
        if (c.nodeType === 3) { if (c.data) out.push({ t: c, x: c.data, f: fmtOf(c, box), a: href }); return; }
        if (c.nodeType !== 1) return;
        if (c.tagName === "BR") { out.push({ br: c, a: href }); return; }
        if (!INL.test(c.tagName)) { out.push({ blk: c }); return; }
        walk(c, c.tagName === "A" ? (c.getAttribute("href") || "") : href);
      });
    })(box, null);
    return out;
  }
  function kls(f, box) { var base = baseB(box), k = []; if (f.b && !base) k.push("ob-b"); if (!f.b && base) k.push("ob-n"); if (f.u) k.push("ob-u"); if (f.c) k.push("tc-" + f.c); if (f.h) k.push("hl"); return k.join(" "); }
  function nIdx(n) { return Array.prototype.indexOf.call(n.parentNode.childNodes, n); }
  function rebuild(box, items) {
    var frag = d.createDocumentFragment(), aEl = null, aHref = null, last = null, kEl = null, kKey = "", kHost = null;
    items.forEach(function (it) {
      if (it.blk) { aEl = null; last = null; kEl = null; frag.appendChild(it.blk); return; }
      var host = frag;
      if (it.a != null) { if (!aEl || aHref !== it.a) { aEl = d.createElement("a"); if (it.a) aEl.setAttribute("href", it.a); aHref = it.a; frag.appendChild(aEl); last = null; } host = aEl; } else aEl = null;
      if (it.br) { host.appendChild(it.br); last = null; kEl = null; return; }
      if (it.f.k) {   /* #507 글자 상자 = 이어진 같은 색 글자를 한 상자로(안에서 굵게 · 색이 달라도 상자는 하나) */
        if (!kEl || kKey !== it.f.k || kHost !== host) { kEl = d.createElement("span"); kEl.className = "ob-kc"; kEl.setAttribute("data-c", it.f.k); kKey = it.f.k; kHost = host; host.appendChild(kEl); last = null; }
        host = kEl;
      } else kEl = null;
      var k = kls(it.f, box);
      if (last && last.k === k && last.host === host) { it.node = last.t; it.off = last.t.data.length; last.t.data += it.x; return; }
      var t = d.createTextNode(it.x);
      if (k) { var s = d.createElement("span"); s.className = k; s.appendChild(t); host.appendChild(s); } else host.appendChild(t);
      last = { k: k, t: t, host: host }; it.node = t; it.off = 0;
    });
    while (box.firstChild) box.removeChild(box.firstChild);
    box.appendChild(frag);
    if (!box.firstChild && box.tagName !== "LI") box.appendChild(d.createElement("br"));
  }
  function posOf(items, node, off) {   /* 글자 칸 안 위치(글자 수 · 줄바꿈 1) */
    var r = d.createRange(); try { r.setStart(node, off); } catch (e) { return 0; } r.collapse(true); var n = 0;
    for (var i = 0; i < items.length; i++) {
      var it = items[i]; if (it.blk) continue;
      if (it.t) { if (it.t === node) return n + off; if (r.comparePoint(it.t, 0) >= 0) return n; n += it.x.length; }
      else { if (r.comparePoint(it.br.parentNode, nIdx(it.br)) >= 0) return n; n += 1; }
    }
    return n;
  }
  function nodeAt(box, items, n, late) {
    for (var i = 0; i < items.length; i++) {
      var it = items[i]; if (it.blk) continue;
      if (it.br) { if (n === 0) return [it.br.parentNode, nIdx(it.br)]; n -= 1; continue; }
      if (n < it.x.length || (n === it.x.length && !late)) return [it.node, it.off + n];
      if (n === it.x.length) { var nx = items[i + 1]; if (!nx || !nx.t) return [it.node, it.off + n]; }
      n -= it.x.length;
    }
    return [box, box.childNodes.length];
  }
  function boxesIn(r) {
    var out = [], add = function (b) { if (b && out.indexOf(b) < 0) out.push(b); };
    add(fbox(r.startContainer));
    var root = r.commonAncestorContainer.nodeType === 1 ? r.commonAncestorContainer : r.commonAncestorContainer.parentNode;
    var tw = d.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), t;
    while ((t = tw.nextNode())) if (r.intersectsNode(t) && t.data.replace(/​/g, "").length) add(fbox(t));
    add(fbox(r.endContainer));
    return out;
  }
  /* 고른 글의 조각들(칸마다 [시작, 끝)) */
  function spans(r) {
    return boxesIn(r).map(function (box) {
      var it = itemsOf(box), tot = it.reduce(function (n, x) { return n + (x.t ? x.x.length : x.br ? 1 : 0); }, 0);
      var s = box.contains(r.startContainer) || box === r.startContainer ? posOf(it, r.startContainer, r.startOffset) : 0;
      var e = box.contains(r.endContainer) || box === r.endContainer ? posOf(it, r.endContainer, r.endOffset) : tot;
      return { box: box, items: it, s: s, e: e };
    }).filter(function (z) { return z.e > z.s; });
  }
  function segs(sp) {   /* 고른 글자들의 서식 목록(보이지 않는 칸 · 띄어쓰기만 있는 조각은 빼고) */
    var out = [];
    sp.forEach(function (z) { var n = 0; z.items.forEach(function (it) { if (it.t) { var a = Math.max(z.s, n), b = Math.min(z.e, n + it.x.length); if (b > a && it.x.slice(a - n, b - n).replace(/[\s​]/g, "")) out.push(it.f); n += it.x.length; } else if (it.br) n += 1; }); });
    return out;
  }
  function splitSet(z, prop, val) {   /* 칸 하나: [s, e) 글자만 prop = val */
    var out = [], n = 0;
    z.items.forEach(function (it) {
      if (!it.t) { out.push(it); if (it.br) n += 1; return; }
      var L = it.x.length, a = Math.max(0, z.s - n), b = Math.min(L, z.e - n);
      if (b <= 0 || a >= L) { out.push(it); n += L; return; }
      if (a > 0) out.push({ t: it.t, x: it.x.slice(0, a), f: it.f, a: it.a });
      var f2 = { b: it.f.b, u: it.f.u, c: it.f.c, h: it.f.h, k: it.f.k }; f2[prop] = val;
      out.push({ t: it.t, x: it.x.slice(a, b), f: f2, a: it.a });
      if (b < L) out.push({ t: it.t, x: it.x.slice(b), f: it.f, a: it.a });
      n += L;
    });
    return out;
  }
  function caretFmt(r) {   /* 커서 자리 글자 서식 */
    var box = fbox(r.startContainer); if (!box) return null;
    if (E.pend && E.pend.node && E.pend.node.parentNode && r.startContainer === E.pend.node) return E.pend.f;
    var it = itemsOf(box), p = posOf(it, r.startContainer, r.startOffset), n = 0, prev = null, next = null;
    for (var i = 0; i < it.length; i++) { var x = it[i]; if (x.blk) continue; var L = x.t ? x.x.length : 1; if (x.t) { if (n < p) prev = x.f; if (n >= p && !next) next = x.f; if (n < p && n + L >= p) prev = x.f; } n += L; }
    return prev || next || { b: baseB(box), u: false, c: "", h: false, k: "" };
  }
  /* 지금 상태: 고른 글 = 모두 켜졌으면 켜짐 · 색은 섞이면 'mix' / 안 골랐으면 커서 자리 */
  function fmtState() {
    var r = sel(); if (!r || !fbox(r.startContainer)) return null;
    if (r.collapsed) { var f = caretFmt(r); return f ? { b: f.b, u: f.u, h: f.h, c: f.c, k: kcAt() ? f.k : "" } : null; }
    var sg = segs(spans(r)); if (!sg.length) { var f0 = caretFmt(r); return f0 ? { b: f0.b, u: f0.u, h: f0.h, c: f0.c, k: f0.k } : null; }
    var all = function (k) { return sg.every(function (x) { return x[k]; }); }, c0 = sg[0].c;
    return { b: all("b"), u: all("u"), h: all("h"), c: sg.every(function (x) { return x.c === c0; }) ? c0 : "mix", k: sg.every(function (x) { return x.k && x.k === sg[0].k; }) ? sg[0].k : all("k") ? "mix" : "" };
  }
  function pendDrop(keepCaret) {   /* 앞으로 쓸 글자 서식 풀기 — 보이지 않는 칸만 지움 */
    var p = E && E.pend; if (!p) return; E.pend = null;
    var t = p.node; if (!t || !t.parentNode) return;
    if (t.data.indexOf(ZW) < 0) return;
    var r = sel(), inT = r && r.startContainer === t, off = inT ? r.startOffset : 0, before = t.data.slice(0, off).split(ZW).length - 1;
    t.data = t.data.replace(/​/g, "");
    var host = t.parentNode;
    if (!t.data) { t.remove(); if (host && host.tagName === "SPAN" && !host.firstChild) host.remove(); }
    else if (inT && keepCaret) { var nr = d.createRange(); nr.setStart(t, Math.max(0, off - before)); nr.collapse(true); var s = w.getSelection(); s.removeAllRanges(); s.addRange(nr); }
  }
  function fmtSet(prop, val) {
    if (E.xs && !E.xsIn) return xsEach(function () { fmtSet(prop, val); });   /* #583 */
    var r = sel(); if (!r) return;
    var box0 = fbox(r.startContainer); if (!box0) { A.H.toast("이 칸에서는 글자 서식을 쓸 수 없어요"); return; }
    if (r.collapsed) {   /* ② 안 고르고 누름 → 앞으로 쓸 글자 */
      var f = caretFmt(r) || { b: baseB(box0), u: false, c: "", h: false, k: "" }, f2 = { b: f.b, u: f.u, c: f.c, h: f.h, k: f.k }; f2[prop] = val;
      var reuse = E.pend && E.pend.node && E.pend.node.parentNode && r.startContainer === E.pend.node && E.pend.node.data === ZW;
      if (!reuse) pendDrop(false);
      var z;
      if (reuse) { z = E.pend.node; } else { z = d.createTextNode(ZW); r = sel(); r.insertNode(z); }
      var it = itemsOf(box0); it.forEach(function (x) { if (x.t === z) x.f = f2; });
      rebuild(box0, it);
      var mine = it.filter(function (x) { return x.t === z; })[0], nr = d.createRange();
      nr.setStart(mine.node, mine.off + mine.x.length); nr.collapse(true); var s = w.getSelection(); s.removeAllRanges(); s.addRange(nr);
      E.pend = { f: f2, node: mine.node };
      flowOf(box0).focus({ preventScroll: true });
      tbState(); return;
    }
    pendDrop(false);
    var sp = spans(r); if (!sp.length) return;
    var first = sp[0], lastZ = sp[sp.length - 1], sPos = first.s, ePos = lastZ.e;
    sp.forEach(function (z) { z.items = splitSet(z, prop, val); rebuild(z.box, z.items); });
    var a = nodeAt(first.box, first.items, sPos, true), b = nodeAt(lastZ.box, lastZ.items, ePos, false), nr2 = d.createRange();
    try { nr2.setStart(a[0], a[1]); nr2.setEnd(b[0], b[1]); var s2 = w.getSelection(); s2.removeAllRanges(); s2.addRange(nr2); } catch (e) {}
    changed(true); tbState(); mtSoon();
  }
  function fmtToggle(prop) { if (E.xs && !E.xsIn) { var xst = xsState(); if (!xst) { A.H.toast("이 칸에서는 글자 서식을 쓸 수 없어요"); return; } return fmtSet(prop, !xst[prop]); }   /* #583 모든 쪽이 다 켜져 있을 때만 끔 */
    var st = fmtState(); if (!st) { A.H.toast("이 칸에서는 글자 서식을 쓸 수 없어요"); return; } fmtSet(prop, !st[prop]); }
  /* ---------- #507 글자 상자 — 고른 글자를 둥근 상자에. 기본 파랑 · 그 뒤로는 마지막에 고른 색 ---------- */
  function kcOf(n) { var el = n && (n.nodeType === 1 ? n : n.parentNode); var k = el && el.closest ? el.closest(".ob-kc") : null; return k && flowOf(k) ? k : null; }
  function kcAt() { var r = sel(); return r ? kcOf(r.startContainer) : null; }
  function kcLast() { var c = E.kc; if (!c) { try { c = localStorage.getItem("ob-kc"); } catch (e) {} } return BC.some(function (x) { return x[0] === c; }) ? c : "blue"; }
  function kcRemember(c) { E.kc = c; try { localStorage.setItem("ob-kc", c); } catch (e) {} }
  /* 커서만 있으면 그 상자 전체를 대상으로(글은 그대로, 커서도 그 글자 자리로) */
  function kcSet(c) {
    var r = sel(); if (!r) return; if (c) kcRemember(c);
    if (r.collapsed) {
      var k = kcOf(r.startContainer); if (!k) { if (c) fmtSet("k", c); return; }
      var box = fbox(k), it = itemsOf(box), p = posOf(it, r.startContainer, r.startOffset);
      it.forEach(function (x) { if (x.t && k.contains(x.t)) x.f.k = c || ""; });
      pendDrop(false); rebuild(box, it); var a = nodeAt(box, it, p, false), nr = d.createRange(); try { nr.setStart(a[0], a[1]); nr.collapse(true); var s = w.getSelection(); s.removeAllRanges(); s.addRange(nr); } catch (e) {}
      changed(true); tbState(); return;
    }
    if (c) { var q = r.cloneRange(), sp0 = /[\s\u00A0]/; while (q.endContainer.nodeType === 3 && q.endOffset > 0 && sp0.test(q.endContainer.data[q.endOffset - 1]) && q.toString().length > 1) q.setEnd(q.endContainer, q.endOffset - 1); while (q.startContainer.nodeType === 3 && sp0.test(q.startContainer.data[q.startOffset] || "") && q.toString().length > 1) q.setStart(q.startContainer, q.startOffset + 1); var s3 = w.getSelection(); s3.removeAllRanges(); s3.addRange(q); }   /* 앞뒤 띄어쓰기는 상자에 안 넣음 */
    fmtSet("k", c || "");
  }
  function kcToggle(btn) {
    var st = fmtState(), r = sel(); if (!st || (r && kcNo(r))) { A.H.toast("이 칸에서는 글자 상자를 쓸 수 없어요"); return; }
    var mt = btn && btn.closest && btn.closest("#oeMt");
    if (st.k && !mt) { kcSet(""); return; }
    if (!st.k) kcSet(kcLast());
    if (mt) { keepSel(); setTimeout(function () { mtShow(); kcPop(d.querySelector('#oeMt [data-cmd="kc"]') || btn); }, 0); }   /* 작은 도구 = 상자를 넣고 바로 아래 색 목록 */
  }
  function kcNo(r) { var a = r.startContainer, b = r.endContainer, q = function (n) { var el = n.nodeType === 1 ? n : n.parentNode; return !!(el && el.closest && el.closest(".ob-path, .ct")); }; return q(a) || q(b); }
  function kcPop(btn) {
    keepSel(); var st = fmtState(), now = st ? st.k : "";
    var p = pop(BC.map(function (x) { return '<button type="button" role="menuitemradio" aria-checked="' + (x[0] === now) + '" data-kc="' + x[0] + '"><i class="bcd bc-' + x[0] + '" aria-hidden="true"></i><span class="t">' + x[1] + '</span><span class="ck" aria-hidden="true">' + svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 16, 2.8) + '</span></button>'; }).join("") + '<i class="ksep"></i><button type="button" role="menuitem" class="er" data-kc="">상자 없애기</button>', btn, "oe-kcm");
    p.setAttribute("role", "menu"); p.setAttribute("aria-label", "글자 상자 색");
    p.onmousedown = function (e) { e.preventDefault(); };
    p.onclick = function (e) { var b = e.target.closest("[data-kc]"); if (!b) return; var k = b.dataset.kc; restoreSel(); popClose(); kcSet(k); };
  }
  function kcSync(k) {   /* 커서가 상자 안 = 쓰기 도구 [상자] 켜짐 + 아래 색 동그라미 */
    var g = d.getElementById("oeKcg"); if (!g) return; var on = !!k && !E.ro; if (g.hidden === on) g.hidden = !on;
    if (on) Array.prototype.forEach.call(g.querySelectorAll("[data-kc]"), function (b) { var y = b.dataset.kc === k; b.classList.toggle("on", y); b.setAttribute("aria-pressed", y); });
  }
  /* 상자 맨 끝에서 띄어쓰기 = 상자 밖으로 나가 이어 씀(문장이 상자를 따라 길어지지 않게) */
  function kcEndOut(e) {
    if (e.inputType !== "insertText" || e.data !== " ") return false; var r = sel(); if (!r || !r.collapsed) return false;
    var k = kcOf(r.startContainer); if (!k) return false; var t = d.createRange(); t.selectNodeContents(k); t.setStart(r.startContainer, r.startOffset); if (t.toString().replace(/\u200B/g, "").length) return false;
    e.preventDefault(); pendDrop(false); var nx = k.nextSibling, tn, last = !nx || (nx.nodeType === 3 && !nx.data) || nx.nodeName === "BR", ch = last ? "\u00A0" : " ";
    if (nx && nx.nodeType === 3) { nx.insertData(0, ch); tn = nx; } else { tn = d.createTextNode(ch); k.parentNode.insertBefore(tn, nx); }
    var nr = d.createRange(); nr.setStart(tn, 1); nr.collapse(true); var s = w.getSelection(); s.removeAllRanges(); s.addRange(nr); changed(); tbState(); return true;
  }
  /* 상자 끝에서 Enter → 새 줄은 상자 없이 */
  function kcAfterEnter(b) { if (!b || b.textContent.replace(/\u200B/g, "").trim()) return; Array.prototype.forEach.call(b.querySelectorAll(".ob-kc"), function (k) { k.remove(); }); if (!b.querySelector("br") && !b.textContent) b.appendChild(d.createElement("br")); caretIn(b); }

  /* 칸 하나를 새 모양(span 하나)으로 다시 — 붙여넣기 뒤 */
  function fmtNorm(box) {
    if (!box) return; var r = sel(), it = itemsOf(box), inB = r && box.contains(r.startContainer), p = inB ? posOf(it, r.startContainer, r.startOffset) : 0;
    rebuild(box, it);
    if (inB) { var a = nodeAt(box, it, p, false), nr = d.createRange(); nr.setStart(a[0], a[1]); nr.collapse(true); var s = w.getSelection(); s.removeAllRanges(); s.addRange(nr); }
  }
  /* ⑨ 붙여넣기: 굵게 · 밑줄 · 3색 · 형광펜만 남김 */
  function pasteNorm(html) {
    var t = d.createElement("template"); t.innerHTML = html;
    Array.prototype.slice.call(t.content.querySelectorAll("[style]")).reverse().forEach(function (n) {
      var st = n.style, k = [];
      if (/^(bold|bolder|[6-9]00)$/.test(st.fontWeight)) k.push("ob-b");
      if (/underline/.test(st.textDecoration || st.textDecorationLine || "")) k.push("ob-u");
      var col = hexOf(st.color); if (col === FC.b) k.push("tc-b"); else if (col === FC.r) k.push("tc-r");
      var bg = hexOf(st.backgroundColor); if (bg === HLC || bg === "#ffff00") k.push("hl");
      n.removeAttribute("style");
      if (k.length) { var sp = d.createElement("span"); sp.className = k.join(" "); while (n.firstChild) sp.appendChild(n.firstChild); n.appendChild(sp); }
    });
    return t.innerHTML;
  }

  /* ---------- 글자 색 작은 창(#366 ② · #389 ⑥ 맨 앞 [기본]) · 형광펜은 누를 때마다 켜고 끄기 ---------- */
  function colorPop(kind, btn) {
    var anc = btn && btn.getBoundingClientRect && btn.getBoundingClientRect().width ? btn : anchorOf("caret");
    var st = fmtState(), now = st ? (st.c === "mix" ? "" : (st.c || "k")) : "";
    var list = [["k", "기본"], ["b", "파랑"], ["r", "빨강"]];
    var p = pop('<div class="oe-ph">글자 색</div><div class="oe-cl" role="group" aria-label="글자 색">' + list.map(function (x) {
      return '<button type="button" class="oe-cc c-' + x[0] + (x[0] === now ? ' on' : '') + '" data-c="' + x[0] + '" title="' + x[1] + '" aria-label="' + x[1] + '"></button>';
    }).join("") + '</div>', anc, "clr");
    p.onmousedown = function (e) { e.preventDefault(); };
    p.onclick = function (e) { var b = e.target.closest("[data-c]"); if (!b) return; var k = b.dataset.c; restoreSel(); popClose(); applyColor(k); };
  }
  function applyColor(k) {
    var st = E.xs && !E.xsIn ? xsState() : fmtState();   /* #583 */ if (!st) { A.H.toast("이 칸에서는 글자 색을 쓸 수 없어요"); return; }
    var v = k === "k" ? "" : k; if (v && st.c === v) v = "";   /* ⑥ 지금 색을 한 번 더 = 기본 */
    fmtSet("c", v);
  }

  /* ---------- #366 ③ 글을 고르면 뜨는 작은 도구(검은 알약) ---------- */
  var mtT = 0;
  function mtHtml() {
    var b = function (cmd, ic, tip) { return '<button type="button" data-cmd="' + cmd + '" aria-pressed="false" title="' + tip + '" aria-label="' + tip + '">' + ic + '</button>'; };
    return '<span class="mseg">' + '<button type="button" data-cmd="h" aria-pressed="false">제목</button><button type="button" data-cmd="p" aria-pressed="false">본문</button></span><i class="msep"></i>' +
      b("b", '<b class="gl">가</b>', "굵게 (" + KM + "B)") + b("u", '<u class="gl">가</u>', "밑줄 (" + KM + "U)") + b("fc", '<span class="gl fcg">가<i class="fcb c-' + (E.fc || "k") + '"></i></span>', "글자 색") + b("hl", '<span class="gl hlg">가</span>', "형광펜") +
      '<i class="msep"></i>' + b("link", svg(IC.link, 17, 2.3), "링크 (" + KM + "K)") + b("ul", svg(IC.ul, 17, 2.3), "• 목록") +
      '<i class="msep"></i><button type="button" class="kcb" data-cmd="kc" aria-pressed="false" aria-haspopup="menu" title="글자 상자 (' + KM + (MAC ? "⇧K" : "Shift+K") + ')"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.3" aria-hidden="true"><rect x="3" y="6.5" width="18" height="11" rx="3.5"/></svg>상자</button>';
  }
  function mtHide() {   /* #415 ⑥ 움직임 31 — 사라짐 0.12초 */
    clearTimeout(mtT); var m = d.getElementById("oeMt"); if (!m || m.hidden || m._out) return;
    if (A.H.reduce || !m.animate) { m.hidden = true; m.classList.remove("up"); return; }
    m.classList.remove("up"); m._out = m.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(4px) scale(.98)" }], { duration: 120, easing: "ease" });
    m._out.onfinish = function () { m._out = null; m.hidden = true; };
  }
  function mtSoon() { clearTimeout(mtT); mtT = setTimeout(mtShow, 120); }
  var MT_TR = !!(w.CSS && CSS.supports && CSS.supports("translate", "1px 1px"));
  function mtShow() {
    var m = d.getElementById("oeMt"), c = cur(), xq = E && E.xs ? xsRanges().filter(function (q) { return !q.r.collapsed; }) : null; if (!m || !c || (c.r.collapsed && !(xq && xq.length)) || !E || !E.doc) { mtHide(); return; }
    var el = c.r.commonAncestorContainer; el = el.nodeType === 1 ? el : el.parentNode;
    if (!xq && (el.closest(".ob-path, .ct") || !(c.r.toString() || "").trim())) { mtHide(); return; }
    if (!m.innerHTML) m.innerHTML = mtHtml();
    var rs = c.r.getClientRects(), r = rs.length ? rs[0] : c.r.getBoundingClientRect(), all = c.r.getBoundingClientRect();
    if (xq && xq.length) {   /* #583 C 걸쳐 고른 범위의 첫 줄 위 · 그 줄이 화면 밖이면 화면에 보이는 범위의 맨 위 줄 위 */
      var lim9 = 8 + (parseFloat(getComputedStyle(d.getElementById("obEd")).getPropertyValue("--oeTop")) || 0), first9 = null, vis9 = null;
      xq.some(function (q) { var cr = q.r.getClientRects(); for (var i9 = 0; i9 < cr.length; i9++) { var z9 = cr[i9]; if (z9.width < 1 || z9.height < 1) continue; if (!first9) first9 = z9; if (z9.top - 60 >= lim9 && z9.bottom <= innerHeight) { vis9 = z9; return true; } } return false; });
      r = vis9 || first9 || r; all = r;
    }
    if (m._out) { var o9 = +getComputedStyle(m).opacity; m._out.cancel(); m._out = null; if (o9 < 0.98 && m.animate && !A.H.reduce) m.animate([{ opacity: o9 }, { opacity: 1 }], { duration: 120, easing: "ease" }); }   /* #575 ② 사라지던 중에 다시 뜨면 지금 보이는 진하기에서 이어감 */
    var wasHidden = m.hidden; m.hidden = false; tbState(); if (wasHidden) m.style.transition = "none";   /* 처음 뜰 땐 그 자리에서 · 떠 있는 동안 고른 범위를 따라 0.12초(#415 ⑥ 31) */
    var mw = m.offsetWidth, mh = m.offsetHeight, x = Math.max(8, Math.min(innerWidth - mw - 8, all.left + all.width / 2 - mw / 2)), top = r.top - mh - 12, below = top < 8 + (parseFloat(getComputedStyle(d.getElementById("obEd")).getPropertyValue("--oeTop")) || 0);
    if (below) top = all.bottom + 12;
    m.classList.toggle("below", below);
    if (MT_TR) { m.style.left = "0px"; m.style.top = "0px"; m.style.translate = Math.round(x) + "px " + Math.round(top) + "px"; }   /* #575 자리는 translate로(left · top을 움직이지 않음) */
    else { m.style.left = x + "px"; m.style.top = top + "px"; }
    m.style.setProperty("--ax", Math.max(14, Math.min(mw - 14, all.left + all.width / 2 - x)) + "px");
    if (wasHidden) { void m.offsetWidth; m.style.transition = ""; }
    if (wasHidden && !A.H.reduce) { m.classList.remove("up"); void m.offsetWidth; m.classList.add("up"); }
  }
  function mtSync(on) {
    var m = d.getElementById("oeMt"); if (!m || m.hidden) return;
    Array.prototype.forEach.call(m.querySelectorAll("[data-cmd]"), function (x) { var k = x.dataset.cmd; if (k in on) { x.classList.toggle("on", !!on[k]); x.setAttribute("aria-pressed", !!on[k]); } });
  }

  /* ---------- #366 ④ 표 · 안내 상자 · 경로 상자 = 한 번 누르면 블록 전체 고르기 — 파란 테두리 · ✕ · ⋮⋮(끌어 옮기기) · Del로 지우기 ---------- */
  function bselPick(e) {
    var t = e.target; if (!t || !t.closest) return null;
    var fl = t.closest(".oe-flow"); if (!fl) return null;
    var call = t.closest(".ob-call"); if (call && (t.closest(".ci") || t === call || t.classList.contains("oe-cb"))) return call;
    var path = t.closest(".ob-path"); if (path && (t.closest(".pi") || t === path)) return path;
    var tb = t.closest("table.ob-tbl");
    if (tb) { if (t === tb || /^(TBODY|THEAD|TR)$/.test(t.tagName)) return tb; var r = tb.getBoundingClientRect(), m = 6; if (e.clientX - r.left < m || r.right - e.clientX < m || e.clientY - r.top < m || r.bottom - e.clientY < m) return tb; }
    return null;
  }
  function bselSet(el) {
    var old = E && E.bsel; if (old && old !== el) old.classList.remove("oe-bsel");
    if (!E) return; E.bsel = el || null;
    var o = d.getElementById("oeBs"); if (!o) return;
    if (!el) { o.hidden = true; return; }
    el.classList.add("oe-bsel"); imgSel(null); mtHide();
    var sl = w.getSelection(); if (sl) sl.removeAllRanges();
    o.hidden = false; bsPlace();
  }
  function bsPlace() {
    var o = d.getElementById("oeBs"), el = E && E.bsel; if (!o || !el) return;
    if (!el.isConnected) { bselSet(null); return; }
    var r = el.getBoundingClientRect(); o.style.left = r.left + "px"; o.style.top = r.top + "px"; o.style.width = r.width + "px"; o.style.height = r.height + "px";
    var top = parseFloat(getComputedStyle(d.getElementById("obEd")).getPropertyValue("--oeTop")) || 0; o.classList.toggle("off", r.bottom < top + 8 || r.top > innerHeight);   /* 위 관리자 바 밑으로 들어가면 숨김 */
  }
  function bselDel() {
    var el = E.bsel; if (!el) return; var f = el.parentNode, nx = el.nextElementSibling, pv = el.previousElementSibling, nm = el.tagName === "TABLE" ? "표" : el.classList.contains("ob-call") ? "안내 상자" : "경로 상자";
    bselSet(null); el.remove(); normalize(f);
    var to = nx && !nx.classList.contains("ob-shim") ? nx : pv; if (to) caretIn(to, !nx || to === pv);
    changed(true); A.H.toast(nm + "를 지웠어요 · " + KM + "Z로 되돌려요");
  }
  function bselKey(e) {
    if (!E || !E.bsel) return false;
    if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); bselDel(); return true; }
    if (e.key === "Escape") { e.preventDefault(); bselSet(null); return true; }
    if (!/^(Shift|Control|Alt|Meta)$/.test(e.key)) bselSet(null);
    return false;
  }
  /* ---------- #511 블록 끌어 옮기기(같은 쪽 · 다른 쪽 · 왼쪽 쪽 목록) + #475 사진 끌기가 같이 쓰는 부품 ----------
     따라오는 복사본(.oe-gh, transform만) · 놓을 자리 선(#oeBl) · 화면 위/아래 끝 64px 자동 스크롤(프레임당 최대 18px) · 쪽 목록 위 = 테두리 + 말풍선.
     계산은 프레임당 한 번(포인터가 움직였거나 스크롤된 때만) */
  var DG = null;
  function blocksIn(f) { return Array.prototype.filter.call(f.children, function (c) { return !c.classList.contains("ob-shim"); }); }
  function prevB(b) { b = b.previousElementSibling; return b && !b.classList.contains("ob-shim") ? b : null; }
  function dragBegin(paint, x0, y0) {   /* x0 · y0 = 끌기 시작한 포인터 자리(#584 — 없으면 첫 프레임이 화면 왼쪽 위 (0, 0)으로 그려져 화면이 한 번 위로 밀림) */
    var g = DG = { x: x0 || 0, y: y0 || 0, dirty: true, on: true, paint: paint };
    d.body.classList.add("oe-grabbing"); hhHide(); mtHide(); ttHide0();
    (function f() {
      if (!g.on) return;
      var bar = d.querySelector(".abar"), top = bar ? Math.max(0, bar.getBoundingClientRect().bottom) : 0, th = d.getElementById("oeTh"), r = th && th.offsetWidth ? th.getBoundingClientRect() : null, z = 64, v = 0;
      if (r && g.x >= r.left && g.x <= r.right && g.y >= r.top - 20 && g.y <= r.bottom + 20) {   /* 쪽 목록 위에서는 목록이 움직임 */
        var row = getComputedStyle(th).flexDirection === "row", a = row ? r.left : r.top, b = row ? r.right : r.bottom, q = row ? g.x : g.y, z2 = Math.min(48, (b - a) / 4);
        v = q < a + z2 ? -Math.min(1, (a + z2 - q) / z2) : q > b - z2 ? Math.min(1, (q - b + z2) / z2) : 0;
        if (v) { CT.user = Date.now(); if (row) th.scrollLeft += v * 12; else th.scrollTop += v * 12; g.dirty = true; }
      } else {
        v = g.y < top + z ? -Math.min(1, (top + z - g.y) / z) : g.y > innerHeight - z ? Math.min(1, (g.y - innerHeight + z) / z) : 0;
        if (v) { var y0 = w.scrollY; w.scrollBy(0, Math.round(v * 18) || (v > 0 ? 1 : -1)); if (w.scrollY !== y0) g.dirty = true; }
      }
      if (g.dirty) { g.dirty = false; g.paint(g.x, g.y); }
      requestAnimationFrame(f);
    })();
    return g;
  }
  function dragEnd() { if (DG) DG.on = false; DG = null; d.body.classList.remove("oe-grabbing"); blHide(); thMark(-1); }
  function ttHide0() { var t = d.getElementById("oeTT"); if (t) t.hidden = true; }
  function blShow(x, y, len, vert) {
    var l = d.getElementById("oeBl"); if (!l) return; l.classList.toggle("v", !!vert); l.hidden = false;
    l.style.width = vert ? "2px" : len + "px"; l.style.height = vert ? len + "px" : "2px"; l.style.transform = "translate(" + (vert ? x - 1 : x).toFixed(1) + "px," + (vert ? y : y - 1).toFixed(1) + "px)";
  }
  function blHide() { var l = d.getElementById("oeBl"); if (l) l.hidden = true; }
  function thAt(hit) { var tw = hit && hit.closest && hit.closest("#oeTh .oe-tw"); return tw ? Array.prototype.indexOf.call(d.querySelectorAll("#oeTh .oe-tw"), tw) : -1; }
  function thMark(i, txt) {
    var tw = d.querySelectorAll("#oeTh .oe-tw"), tip = d.getElementById("oeThTip");
    Array.prototype.forEach.call(tw, function (x, j) { if (x.classList.contains("droph") !== (j === i)) x.classList.toggle("droph", j === i); });
    if (i < 0 || !tw[i]) { if (tip) tip.hidden = true; return; }
    if (!tip) { tip = d.createElement("div"); tip.id = "oeThTip"; tip.className = "oe-thtip"; tip.setAttribute("role", "status"); d.getElementById("obEd").appendChild(tip); }
    var r = tw[i].querySelector(".oe-tbtn").getBoundingClientRect(); tip.textContent = (i + 1) + "쪽 " + txt; tip.hidden = false;
    var x = Math.min(innerWidth - tip.offsetWidth - 8, r.right + 10), y = Math.max(8, Math.min(innerHeight - 40, r.top + Math.min(r.height, 60) / 2 - 15)); tip.style.transform = "translate(" + x + "px," + y + "px)";
  }
  /* 복사본: html 조각을 지금 배율로 · place(x, y) = 왼쪽 위 자리 */
  function ghostMake(nodes, wd, k, cls) {
    var g = d.createElement("div"), pg = d.createElement("div"); g.className = "oe-gh" + (cls ? " " + cls : ""); g.setAttribute("aria-hidden", "true");
    pg.className = "ob-page"; pg.style.cssText = "width:" + wd + "px;height:auto;transform:none;box-shadow:none;border-radius:8px";
    nodes.forEach(function (n) { var c = n.cloneNode(true); c.classList.remove("oe-bsel", "oe-src"); c.removeAttribute("contenteditable"); Array.prototype.forEach.call(c.querySelectorAll("[id],[contenteditable]"), function (q) { q.removeAttribute("id"); q.removeAttribute("contenteditable"); }); pg.appendChild(c); });
    if (pg.firstChild && pg.firstChild.style) { pg.firstChild.style.marginTop = "0"; pg.lastChild.style.marginBottom = "0"; }
    g.appendChild(pg); g._k = k; d.getElementById("obEd").appendChild(g); return g;
  }
  function ghostAt(g, x, y, s) { g._x = x; g._y = y; g.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0) scale(" + (g._k * (s || 1)).toFixed(4) + ")"; }
  function ghostFly(g, r, s, done) {   /* 놓은 뒤 새 자리로 0.24초(들어옴 곡선) → 진짜 블록으로 */
    var end = function () { if (!g.isConnected) return; g.remove(); if (done) done(); };
    var top = r && r.top < innerHeight && r.bottom > 0, a = null;
    if (top && mvOk() && g.animate) a = g.animate([{ transform: g.style.transform, opacity: .9 }, { transform: "translate3d(" + r.left.toFixed(1) + "px," + r.top.toFixed(1) + "px,0) scale(" + g._k.toFixed(4) + ")", opacity: 1 }], { duration: 240, easing: EZI, fill: "forwards" });
    else if (mvOk() && g.animate) a = g.animate([{ opacity: .9 }, { opacity: 0 }], { duration: 140, easing: EZO, fill: "forwards" });
    if (!a) return end(); a.onfinish = end; setTimeout(end, 400);
  }
  /* 같이 다니는 묶음(#383 · #400): 제목 + 바로 뒤 블록(그 뒤로 이어지는 짝까지) · 표 앞 한 줄 + 표 · Q + A */
  function dragGroup(el) {
    var a = [el], h = el.tagName === "H3", nx = el.nextElementSibling;
    while (nx && glued(a[a.length - 1], nx) && (h || nx.tagName === "TABLE" || (a.length === 1 && /^Q\s*[.)]/.test((el.textContent || "").trim())))) { a.push(nx); nx = nx.nextElementSibling; }
    return a;
  }
  /* 놓을 자리: 마우스가 있는 쪽의 블록 사이(위 반 = 위 · 아래 반 = 아래 · 빈 아래 = 마지막). 쪽 머리 · 쪽 아래 위에는 없음 */
  function dropSpot(hit, y, skip) {
    var pw = hit && hit.closest && hit.closest("#oePgs .oe-pw"), f = pw && pw.querySelector(".oe-flow"); if (!f) return null;
    var fr = f.getBoundingClientRect(), pr = f.parentNode.getBoundingClientRect(); if (y < fr.top - 14 || y > pr.bottom + 4) return null;
    var kids = blocksIn(f).filter(function (c) { return skip.indexOf(c) < 0; }), at = null;
    for (var i = 0; i < kids.length; i++) { var q = kids[i].getBoundingClientRect(); if (y < q.top + q.height / 2) { at = kids[i]; break; } }
    var pv = at ? prevB(at) : blocksIn(f).slice(-1)[0], ly = !pv ? (at ? at.getBoundingClientRect().top - 5 : fr.top) : at ? (pv.getBoundingClientRect().bottom + at.getBoundingClientRect().top) / 2 : pv.getBoundingClientRect().bottom + 5;
    return { f: f, at: at, first: at ? kids[0] === at : !kids.length, y: ly, x: fr.left, w: fr.width };
  }
  function bselDrag(e, el0) {
    var el = el0 || E.bsel; if (!el || e.button !== 0 || (E.ro && !E.ro.free)) return; e.preventDefault(); e.stopPropagation();
    var els = dragGroup(el), src = el.parentNode, k = E.k || 1, r0 = el.getBoundingClientRect(), x0 = e.clientX, y0 = e.clientY, on = false, gh = null, g = null, tgt = null, bs = d.getElementById("oeBs");
    function start() {
      on = true; clearTimeout(cmT); commit();
      gh = ghostMake(els, src.offsetWidth, k); els.forEach(function (n) { n.classList.add("oe-src"); }); if (bs) bs.classList.add("drag");
      g = dragBegin(function (x, y) {
        var hit = d.elementFromPoint(x, y), ti = thAt(hit), gs = ti > -1 ? .42 : .98; tgt = null;   /* 쪽 목록 위에서는 작게 — 작은 그림을 가리지 않게 */
        ghostAt(gh, x + (r0.left - x0) * gs, y + (r0.top - y0) * gs + (ti > -1 ? 18 : 0), gs);
        thMark(ti, "맨 위로");
        if (ti > -1) { tgt = { th: ti }; blHide(); return; }
        tgt = dropSpot(hit, y, els); if (tgt) blShow(tgt.x, tgt.y, tgt.w); else blHide();
      }, x0, y0);
    }
    function mvv(ev) { if (!on) { if (Math.abs(ev.clientX - x0) < 4 && Math.abs(ev.clientY - y0) < 4) return; start(); } ev.preventDefault(); g.x = ev.clientX; g.y = ev.clientY; g.dirty = true; }
    function esc0(ev) { if (ev.key === "Escape") { ev.preventDefault(); ev.stopPropagation(); fin(true); } }
    function off() { w.removeEventListener("pointermove", mvv, true); w.removeEventListener("pointerup", up, true); w.removeEventListener("pointercancel", cxl, true); d.removeEventListener("keydown", esc0, true); }
    function cxl() { fin(true); }
    function up(ev) { if (on) { g.x = ev.clientX; g.y = ev.clientY; g.paint(g.x, g.y); } fin(false); }
    function same(t) { return t.f === src && (t.at ? t.at === els[els.length - 1].nextElementSibling : !els[els.length - 1].nextElementSibling); }
    function fin(cancel) {
      off(); if (bs) bs.classList.remove("drag");
      if (!on) { if (!cancel) hhClick(el); return; }
      var t = cancel ? null : tgt; dragEnd(); E.dragJust = Date.now();
      if (t && t.th > -1) { var f1 = flows()[t.th], ks = f1 ? blocksIn(f1).filter(function (c) { return els.indexOf(c) < 0; }) : []; t = f1 ? { f: f1, at: ks[0] || null, first: true, th: t.th } : null; }
      if (!t || !src.isConnected || same(t)) { ghostFly(gh, el.getBoundingClientRect(), k, function () { els.forEach(function (n) { n.classList.remove("oe-src"); }); }); return; }
      var blank = blocksIn(t.f); blank = blank.length === 1 && blank[0].tagName === "P" && !blank[0].textContent.trim() && !blank[0].querySelector("img") ? blank[0] : null;
      els.forEach(function (n) { n.removeAttribute("data-spill"); t.f.insertBefore(n, t.at); });
      if (blank && els.indexOf(blank) < 0) blank.remove();
      if (!blocksIn(src).length) src.appendChild(newP());
      /* 다른 쪽 맨 위에 놓았는데 앞 쪽에 빈자리가 있어 도로 빨려 올라갈 때만 그 쪽을 '나눈 쪽'으로(#505 brk) — 놓은 자리에 남게 */
      var fi = flows().indexOf(t.f);
      if (t.first && t.f !== src && fi > 0 && !brkAt(t.f)) {
        var pf = flows()[fi - 1], pl = blocksIn(pf).slice(-1)[0], ls = els[els.length - 1]; while (ls.nextElementSibling && glued(ls, ls.nextElementSibling)) ls = ls.nextElementSibling;
        var room = pf.parentNode.clientHeight - (pl ? pf.offsetTop + pl.offsetTop + pl.offsetHeight : pf.offsetTop);
        if (ls.offsetTop + ls.offsetHeight - els[0].offsetTop <= room + 1) t.f.closest(".oe-pw").setAttribute("data-brk", "1");
      }
      var box = el.classList.contains("ob-call") || el.classList.contains("ob-path") || el.tagName === "TABLE";
      if (!box && el.tagName !== "HR") caretIn(el, true); else { var sl = w.getSelection(); if (sl) sl.removeAllRanges(); }
      changed(true);
      var pw = el.closest(".oe-pw"); if (pw) { var pn = +pw.dataset.i; if (t.th > -1) { CT.lock = Date.now() + (A.H.reduce ? 120 : 900); pw.scrollIntoView({ block: "start", behavior: A.H.reduce ? "auto" : "smooth" }); } if (pn !== E.cur) ctSet(pn, "click"); }
      var show = function () { els.forEach(function (n) { n.classList.remove("oe-src", "oe-src0"); }); if (box) bselSet(el); };
      els.forEach(function (n) { n.classList.remove("oe-src"); n.classList.add("oe-src0"); });
      if (t.th > -1) { ghostFly(gh, null, k); show(); els.forEach(function (n) { mv(n, [{ opacity: 0 }, { opacity: 1 }], 240); }); } else ghostFly(gh, el.getBoundingClientRect(), k, show);
    }
    w.addEventListener("pointermove", mvv, true); w.addEventListener("pointerup", up, true); w.addEventListener("pointercancel", cxl, true); d.addEventListener("keydown", esc0, true);
  }
  /* 문단 · 제목 · 목록 · 선 · 표 · 상자 왼쪽 손잡이(⠿) — 마우스를 올린 블록에만. 그냥 누르면 그 블록 고르기 */
  var HH = { el: null, raf: 0, x: 0, y: 0 };
  function hhEl() { return d.getElementById("oeHh"); }
  function hhHide() { HH.el = null; var h = hhEl(); if (h) h.classList.remove("on"); }
  function hhMove(e) {
    if (!E || !E.doc || DG || e.buttons || e.pointerType !== "mouse") return;
    HH.x = e.clientX; HH.y = e.clientY; if (HH.raf) return;
    HH.raf = requestAnimationFrame(function () {
      HH.raf = 0; if (!E || !E.doc || DG) return; if (E.ro && !E.ro.free) return hhHide();
      var hit = d.elementFromPoint(HH.x, HH.y); if (hit && hit.closest && hit.closest("#oeHh")) return;
      var pw = hit && hit.closest && hit.closest("#oePgs .oe-pw"), f = pw && pw.querySelector(".oe-flow"); if (!f || hit.closest(".ob-img,.ob-cap,.oe-crui")) return hhHide();
      var b = blocksIn(f).filter(function (c) { var r = c.getBoundingClientRect(); return HH.y >= r.top - 4 && HH.y <= r.bottom + 4; })[0];
      if (!b || b === E.bsel) return hhHide();
      if (HH.el === b && hhEl().classList.contains("on")) return;
      HH.el = b; hhPlace();
    });
  }
  function hhPlace() {
    var b = HH.el, h = hhEl(); if (!b || !h) return; if (!b.isConnected) return hhHide();
    var r = b.getBoundingClientRect(), k = E.k || 1, txt = /^(P|H3|UL|OL)$/.test(b.tagName), lh = parseFloat(getComputedStyle(b.tagName === "UL" || b.tagName === "OL" ? b.firstElementChild || b : b).lineHeight) || 26;
    var y = txt ? r.top + Math.min(r.height, lh * k) / 2 : r.top + r.height / 2;
    h.style.transform = "translate(" + (b.parentNode.getBoundingClientRect().left - Math.max(26, 34 * k)).toFixed(1) + "px," + (y - 15).toFixed(1) + "px)"; h.classList.add("on");
  }
  function hhClick(el) {   /* 끌지 않고 누름 = 블록 고르기 */
    if (!el || !el.isConnected) return;
    if (el.classList.contains("ob-call") || el.classList.contains("ob-path") || el.tagName === "TABLE") { bselSet(el); var fo = el.closest(".oe-flow"); if (fo) fo.focus({ preventScroll: true }); return; }
    if (el.tagName === "HR") return;
    var f = el.closest(".oe-flow"), r = d.createRange(); if (f) f.focus({ preventScroll: true }); r.selectNodeContents(el); var sl = w.getSelection(); sl.removeAllRanges(); sl.addRange(r); mtSoon();
  }

  /* ---------- 키 · 입력 ---------- */
  function onKey(e) {
    if (!E) return;
    if (zmKey(e)) return;
    if (covKey(e)) return;
    if (CR) { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); cropEnd(false); } else if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); cropEnd(true); } else if (!/^(Shift|Alt|Control|Meta)$/.test(e.key)) { e.preventDefault(); e.stopPropagation(); } return; }   /* #462 자르는 동안 */
    if (e.target && e.target.classList && e.target.classList.contains("ob-cap")) { capKey(e); return; }
    if (E.ro && E.doc && (e.ctrlKey || e.metaKey) && /^(z|y|b|u|s|k)$/i.test(e.key || "") && e.target.closest && e.target.closest("#obEd")) { e.preventDefault(); return; }   /* #388 보기만 */
    if (e.key === "Escape") { mtHide(); var bm = d.getElementById("oeBcm"); if (bm && !bm.hidden) { e.preventDefault(); e.stopPropagation(); bcMenu(false); return; } }   /* #465 색 목록 닫기 */
    var mod = e.ctrlKey || e.metaKey;
    if (xsKey(e)) return;   /* #583 */
    if (mod && E.ms && msKey(e)) return;
    if (e.altKey && e.shiftKey && !mod && E.ms && (e.code === "KeyH" || e.code === "KeyV")) { e.preventDefault(); var kk = e.code === "KeyH" ? "dh" : "dv"; msAlign(kk); return; }   /* #473 ⑥ */
    if (mod && !e.shiftKey && !e.altKey && E.selId && !(e.target && (e.target.isContentEditable || /^(INPUT|TEXTAREA)$/.test(e.target.tagName))) && (e.code === "KeyX" || /^x$/i.test(e.key))) { e.preventDefault(); msCopy(true); return; }
    if (!mod && E.selHole && (e.key === "Delete" || e.key === "Backspace" || e.key === "Escape")) { e.preventDefault(); e.stopPropagation(); var hp = -1; E.doc.pages.forEach(function (pg, k) { if ((pg.imgs || []).some(function (m) { return m.id === E.selHole; })) hp = k; }); if (e.key === "Escape" || hp < 0) holeSel(null); else holeAct(hp, E.selHole, "rm"); return; }   /* #543 ⑤ */
    if (E.selHole && !/^(Shift|Control|Alt|Meta)$/.test(e.key)) holeSel(null);
    if (!mod && imgKey(e)) return;
    if (e.key === "Escape") { var rp = d.getElementById("oeTb"); if (rp && rp.classList.contains("fl") && !d.getElementById("oePop").hidden === false) { e.preventDefault(); toolsFloat(false); var bt = d.querySelector('[data-oe="tools"]'); if (bt) bt.focus(); return; } }
    if (mod && !e.altKey && (e.key === "s" || e.key === "S" || e.code === "KeyS")) { e.preventDefault(); if (!d.querySelector("#modalBox .oe-q")) askUpload(); return; }
    if (!mod && !e.altKey && (e.key === " " || e.key === "Enter") && !e.isComposing && !E.ro && e.target.closest && e.target.closest(".oe-flow") && !E.slash && autoLink()) {   /* #394 ③ 저절로 링크 */
      if (e.key === " ") { e.preventDefault(); var lastA = E.alA, nx = lastA && lastA.nextSibling, tn;
        if (lastA) { if (nx && nx.nodeType === 3 && nx.data.length) { nx.insertData(0, " "); tn = nx; } else { tn = d.createTextNode("\u00a0"); lastA.parentNode.insertBefore(tn, nx); } var nr = d.createRange(); nr.setStart(tn, 1); nr.collapse(true); var s3 = w.getSelection(); s3.removeAllRanges(); s3.addRange(nr); }
        changed(); return; }
      changed();
    }
    if (bselKey(e)) return;   /* #366 ④ 고른 블록: Del · Backspace = 지우기 · Esc = 풀기 */
    if (mod && !e.altKey && e.shiftKey && (e.code === "KeyK" || e.key === "K" || e.key === "k") && cur()) { e.preventDefault(); kcToggle(null); return; }   /* #507 */
    if (mod && !e.altKey && !e.shiftKey && (e.key === "k" || e.key === "K" || e.code === "KeyK") && E.selId && imgOf(E.selPi, E.selId) && !(e.target && /^(INPUT|TEXTAREA)$/.test(e.target.tagName))) { e.preventDefault(); linkPop(null, null, { pi: E.selPi, id: E.selId }); return; }   /* #548 */
    if (mod && !e.altKey && !e.shiftKey && (e.key === "k" || e.key === "K" || e.code === "KeyK") && cur()) { e.preventDefault(); linkPop(anchorOf("caret")); return; }
    if (isC() && mod && !e.altKey && /^[zy]$/i.test(e.key || "") && !(e.target && e.target.tagName === "INPUT") && !WC.ti && !e.isComposing && e.target.closest && (e.target === d.body || e.target.closest("#obEd"))) { e.preventDefault(); if (/y/i.test(e.key) || e.shiftKey) redo(); else undo(); return; }
    var c = cur(), tg = e.target, free = !tg || !(tg.isContentEditable || /^(INPUT|SELECT|TEXTAREA)$/.test(tg.tagName));   /* 사진을 고른 채(글 칸 밖)에서도 되돌리기 */
    if (c || (free && E.doc)) {
      if (mod && (e.key === "z" || e.key === "Z") && !e.shiftKey) { e.preventDefault(); undo(); return; }
      if (mod && (e.key === "y" || e.key === "Y" || ((e.key === "z" || e.key === "Z") && e.shiftKey))) { e.preventDefault(); redo(); return; }
    }
    if (!c) return;
    if (E.slash) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); E.slash.on = (E.slash.on + (e.key === "ArrowDown" ? 1 : E.slash.list.length - 1)) % E.slash.list.length; slashDraw(); return; }
      if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); slashPick(E.slash.on); return; }
      if (e.key === "Escape") { e.preventDefault(); popClose(); return; }
    }
    if (mod && !e.altKey && !e.shiftKey && (e.code === "KeyB" || e.key === "b" || e.key === "B")) { e.preventDefault(); fmtToggle("b"); return; }   /* #389 ⑨ */
    if (mod && !e.altKey && !e.shiftKey && (e.code === "KeyU" || e.key === "u" || e.key === "U")) { e.preventDefault(); fmtToggle("u"); return; }
    var el = c.r.startContainer.nodeType === 1 ? c.r.startContainer : c.r.startContainer.parentNode;
    var li = el.closest("li"), cell = cellOf(el), b = c.b;
    if (e.key === "Tab") {
      e.preventDefault();
      if (cell) {   /* 표: 다음 칸 · 마지막 칸이면 새 줄 */
        var cells = Array.prototype.slice.call(cell.closest("table").querySelectorAll("td,th")), i = cells.indexOf(cell);
        if (e.shiftKey) { if (i > 0) caretIn(cells[i - 1], true); return; }
        if (i < cells.length - 1) caretIn(cells[i + 1], true); else { E.cell = cell; tt("rd"); }
        return;
      }
      if (li) { if (e.shiftKey) outdent(li); else if (!subLine(li)) indent(li); changed(true); }
      return;
    }
    if (e.key === "Enter" && !e.isComposing && !e.shiftKey) {
      /* #475 ③ 사진 줄 바로 아래 줄(예: 사진 이름을 가운데 글로 친 줄)에서 Enter → 새 줄은 왼쪽 본문 */
      if (b && b.tagName === "P" && (b.classList.contains("ob-al-c") || b.classList.contains("ob-al-r")) && caretOff(b) >= b.textContent.length && underImg(b)) {
        e.preventDefault(); var pL = newP(); b.parentNode.insertBefore(pL, b.nextSibling); caretIn(pL); changed(true); return;
      }
      if (b && b.tagName === "H3") {   /* 제목 끝에서 Enter → 본문 줄 */
        var off = caretOff(b), rh = sel();
        /* 12-30 소제목 맨 앞에서 Enter = 위에 '본문' 빈 줄(예전엔 빈 소제목 줄이 생겼는데 빈 소제목은 저장하지 않아서, 다시 열면 그 줄들이 없어져 글만 위로 가고 사진은 그 자리에 남아 차례가 바뀌었음) */
        if (off === 0 && rh && rh.collapsed && b.textContent.trim()) { e.preventDefault(); b.parentNode.insertBefore(newP(), b); caretSet(b, 0); changed(true); return; }
        if (off >= b.textContent.length) { e.preventDefault(); var p = newP(); b.parentNode.insertBefore(p, b.nextSibling); caretIn(p); changed(true); return; }
      }
      /* 12-30 항목이 하나뿐인 목록('8. 자료실'처럼 제목으로 쓴 번호)의 맨 앞에서 Enter = 위에 본문 빈 줄 — 번호는 그대로 두고 그 아래가 통째로 내려감(예전엔 빈 번호 줄이 생겨 8이 9로 바뀜). 항목이 둘 이상이면 예전처럼 새 항목 */
      if (b && (b.tagName === "OL" || b.tagName === "UL") && b.querySelectorAll("li").length === 1 && b.textContent.trim()) {
        var ro = sel(); if (ro && ro.collapsed && caretOff(b.querySelector("li")) === 0) { e.preventDefault(); b.parentNode.insertBefore(newP(), b); caretSet(b.querySelector("li"), 0); changed(true); return; }
      }
      if (b && b.classList.contains("ob-call")) {
        if (el.closest(".ct")) { e.preventDefault(); var cx = b.querySelector(".oe-cx"); caretIn(cx, true); return; }
        e.preventDefault(); d.execCommand("insertLineBreak"); changed(); return;
      }
      if (b && b.classList.contains("ob-path")) { e.preventDefault(); var p2 = newP(); b.parentNode.insertBefore(p2, b.nextSibling); caretIn(p2); changed(true); return; }
      if (cell) { e.preventDefault(); d.execCommand("insertLineBreak"); changed(); return; }
    }
    if (e.key === ">" && b && b.classList.contains("ob-path") && !e.isComposing) {   /* 경로 상자: > → 다음 단계 칸(앞뒤 띄어쓰기는 지움) */
      var pxk = b.querySelector(".oe-px"); e.preventDefault(); var r = sel(); if (r) r.deleteContents();
      var mk = pathSteps(pxk), ak = mk.at || [mk.steps.length - 1, mk.steps[mk.steps.length - 1].length], ck = mk.steps[ak[0]];
      var steps = mk.steps.slice(0, ak[0]).concat([ck.slice(0, ak[1]).replace(/\s+$/, ""), ck.slice(ak[1]).replace(/^\s+/, "")], mk.steps.slice(ak[0] + 1));
      pathBuild(pxk, steps, [ak[0] + 1, 0]); changed(); return;
    }
    if (b && b.classList.contains("ob-path") && (e.key === " " || e.key === "Backspace") && !e.isComposing) {
      var r3 = sel(), pxb = b.querySelector(".oe-px");
      if (r3 && r3.collapsed && pxb && pxb.contains(r3.startContainer)) {
        var mb = pathSteps(pxb);
        if (mb.at && mb.at[0] > 0 && mb.at[1] === 0) {   /* 단계 칸 맨 앞: 띄어쓰기는 안 넣고, Backspace는 앞 단계와 합침 */
          e.preventDefault();
          if (e.key === "Backspace") { var j = mb.at[0], pl = mb.steps[j - 1].length; var st2 = mb.steps.slice(0, j - 1).concat([mb.steps[j - 1] + mb.steps[j]], mb.steps.slice(j + 1)); pathBuild(pxb, st2, [j - 1, pl]); changed(); }
          return;
        }
      }
    }
    /* #510 목록 항목 맨 앞(번호 바로 뒤)에서 Backspace = 번호(점)만 없앰 → 같은 자리 보통 문단(하위면 먼저 한 단계 밖으로) · 한 번 더 누르면 그때 위 줄과 합침 */
    if (e.key === "Backspace" && b && !e.isComposing && (b.tagName === "UL" || b.tagName === "OL") && !mod) {
      var r6 = sel(), li6 = r6 && r6.collapsed && (r6.startContainer.nodeType === 1 ? r6.startContainer : r6.startContainer.parentNode).closest("li");
      /* 12-30 항목이 하나뿐인 목록 바로 위가 빈 줄이면 그 줄부터 지움 = 맨 앞 Enter의 반대(번호는 그대로). 빈 줄이 없으면 아래 #510대로 번호를 없앰 */
      if (li6 && b.contains(li6) && caretOff(li6) === 0 && b.querySelectorAll("li").length === 1 && b.textContent.trim()) {
        var fl6 = flowOf(b), pi6 = flows().indexOf(fl6), bs6 = binBlks(fl6), k6 = bs6.indexOf(b), bl6 = function (x) { return !!x && x.tagName === "P" && !x.textContent.trim() && !x.querySelector("img"); };
        if (k6 > 0 && bl6(bs6[k6 - 1])) { e.preventDefault(); bs6[k6 - 1].remove(); caretSet(li6, 0); changed(true); return; }
        if (k6 === 0 && pi6 > 0 && (!brkAt(fl6) || brkBack(fl6)) && !pgImgs(pi6).some(function (m) { var a = ANC.get(m); return ancIs(m) && a && !a.a && !a.side; })) { var pb6 = binBlks(flows()[pi6 - 1]); if (pb6.length > 1 && bl6(pb6[pb6.length - 1])) { e.preventDefault(); joinUp(pi6, false); return; } }
      }
      if (li6 && b.contains(li6) && caretOff(li6) === 0) {
        e.preventDefault(); clearTimeout(cmT); commit();
        var list6 = li6.parentNode;
        if (list6.parentNode && list6.parentNode.tagName === "LI") outdent(li6);
        else { unlist(list6, li6); var r7 = sel(), p7 = r7 && blockOf(r7.startContainer); if (p7) caretIn(p7, false); }
        changed(true); tbState(); return;
      }
    }
    if (e.key === "Delete" && b && !e.isComposing && !mod && !e.shiftKey && /^(P|H3|UL|OL)$/.test(b.tagName)) {
      var r8 = sel(), fl8 = flowOf(b), pi8 = flows().indexOf(fl8), bs8 = binBlks(fl8), nx8 = flows()[pi8 + 1];
      var li8 = (b.tagName === "UL" || b.tagName === "OL") ? Array.prototype.slice.call(b.querySelectorAll("li")).pop() : null, el8 = li8 || b;
      if (nx8 && r8 && r8.collapsed && bs8[bs8.length - 1] === b && el8.contains(r8.startContainer) && atEnd(el8, r8)) {
        e.preventDefault();
        var top8 = function (pi, want) { return pgImgs(pi).some(function (m) { var a = ANC.get(m); return ancIs(m) && !m.hole && a && !a.side && (want ? a.a === want : !a.a); }); };
        if (!top8(pi8, b) && !top8(pi8 + 1, null)) joinUp(pi8 + 1, true);   /* 바로 다음이 사진이면 그대로(글이 사진을 건너뛰어 앞으로 오지 않게) */
        return;
      }
    }
    /* 12-30 개발 요청 — 바로 위가 사진(글 사이)인 글의 맨 앞에서 Backspace · 바로 아래가 사진인 글의 맨 끝에서 Delete: 글이 사진을 건너뛰어 합쳐지지 않게(차례가 바뀜). 빈 줄이면 그 줄만 지움 */
    if ((e.key === "Backspace" || e.key === "Delete") && b && !e.isComposing && !mod && /^(P|H3|UL|OL)$/.test(b.tagName)) {
      var r9 = sel(), bk9 = e.key === "Backspace", fl9 = flowOf(b), pi9 = flows().indexOf(fl9), bs9 = fl9 ? binBlks(fl9) : [], k9 = bs9.indexOf(b), ls9 = b.tagName === "UL" || b.tagName === "OL", li9 = ls9 ? (bk9 ? b.firstElementChild : Array.prototype.slice.call(b.querySelectorAll("li")).pop()) : null, el9 = li9 || b;
      if (r9 && r9.collapsed && k9 > -1 && el9.contains(r9.startContainer) && (bk9 ? caretOff(el9) === 0 : atEnd(el9, r9))) {
        var up9 = bk9 ? (k9 > 0 ? bs9[k9 - 1] : null) : b, hit9 = function (pi, a) { return pgImgs(pi).some(function (m) { var an = ANC.get(m); return ancIs(m) && !m.hole && an && !an.side && an.a === a; }); };
        var pic9 = bk9 ? hit9(pi9, up9) || (k9 === 0 && pi9 > 0 && hit9(pi9 - 1, binBlks(flows()[pi9 - 1]).pop())) : hit9(pi9, b) || (k9 === bs9.length - 1 && pi9 + 1 < flows().length && hit9(pi9 + 1, null));
        if (pic9) {
          var nx9 = bk9 ? b : bs9[k9 + 1], em9 = nx9 && nx9.tagName === "P" && !nx9.textContent.trim() && !nx9.querySelector("img") && bs9.length > 1;
          e.preventDefault(); if (!em9) return;
          var go9 = bk9 ? (bs9[k9 + 1] || up9) : null; nx9.remove(); if (go9) caretIn(go9.tagName === "UL" || go9.tagName === "OL" ? (go9 === up9 ? go9.lastElementChild : go9.firstElementChild) : go9, go9 === up9); changed(true); return;
        }
      }
    }
    /* 12-22 사용자 — 쪽 맨 앞(첫 블록 맨 앞)에서 Backspace = 앞 쪽 끝으로 올림(앞 쪽 끝 빈 줄이 있으면 그 줄부터 지움). 앞 쪽에 자리가 없으면 넘침 규칙대로 다시 내려감 */
    if (e.key === "Backspace" && b && !e.isComposing && /^(P|H3|UL|OL)$/.test(b.tagName)) {
      var r4 = sel(), fl4 = flowOf(b), fs4 = flows(), pi4 = fs4.indexOf(fl4);
      var first4 = fl4 && Array.prototype.filter.call(fl4.children, function (c) { return !c.classList.contains("ob-shim"); })[0];
      var li4 = (b.tagName === "UL" || b.tagName === "OL") ? b.firstElementChild : null;
      var at0 = r4 && r4.collapsed && (li4 ? (li4.contains(r4.startContainer) && caretOff(li4) === 0) : caretOff(b) === 0);
      if (pi4 > 0 && first4 === b && at0) {
        e.preventDefault();
        joinUp(pi4, false); return;
      }
    }
    if (e.key === "Backspace" && b && b.tagName === "TABLE" === false) {
      /* 상자 · 구분선 바로 뒤 빈 줄에서 지우기 → 그 줄만 지우고 위로 */
      if (b.tagName === "P" && !b.textContent && caretOff(b) === 0) { var pv = b.previousElementSibling; if (pv && (pv.tagName === "HR" || pv.tagName === "TABLE" || pv.classList.contains("ob-call") || pv.classList.contains("ob-path"))) { e.preventDefault(); if (pv.tagName === "HR") { pv.remove(); } else { b.remove(); var tgt = pv.tagName === "TABLE" ? pv.querySelector("tr:last-child > :last-child") : pv.querySelector(".oe-cx,.oe-px"); if (tgt) caretIn(tgt, true); } changed(true); return; } }
    }
  }
  /* 쪽 맨 앞 Backspace · 쪽 맨 끝 Delete(12-30 개발 요청 — 예전엔 쪽 끝에서 Delete를 눌러도 아무 일이 없었음) = pi4쪽 첫 블록을 앞 쪽 끝과 이음. del이면 커서는 누른 자리(앞 글 끝) 그대로 */
  function atEnd(el, r) { var q = d.createRange(); q.selectNodeContents(el); q.setStart(r.startContainer, r.startOffset); return !q.toString().replace(/\u200B/g, "") && !q.cloneContents().querySelector("img,table,ul li,ol li"); }
  function joinUp(pi4, del) {
    var fs4 = flows(), fl4 = fs4[pi4], b = binBlks(fl4)[0]; if (!b) return;
    var li4 = (b.tagName === "UL" || b.tagName === "OL") ? b.firstElementChild : null, r0 = del ? sel() : null, back0 = r0 ? { n: r0.startContainer, o: r0.startOffset } : null;
    var pf = fs4[pi4 - 1], pb = Array.prototype.filter.call(pf.children, function (c) { return !c.classList.contains("ob-shim"); }), pl4 = pb[pb.length - 1];
    if (pl4 && pl4.tagName === "P" && !pl4.textContent.trim() && !pl4.querySelector("img") && pb.length > 1) { pl4.remove(); pl4 = null; }   /* 12-30 빈 줄이 있으면 그 줄 하나만 지움(예전엔 그 위 글과도 합쳐져 한 번에 두 줄이 지워짐) */
    var pw4 = fl4.closest(".oe-pw"), cut8 = !pl4; if (pw4 && !brkBack(fl4) && !(del && cut8)) pw4.removeAttribute("data-brk");   /* #505 ① 쪽 나누기 지우기 = 앞 쪽과 이어짐(워드처럼) */
    var bEmpty = !li4 && !b.textContent.trim() && !b.querySelector("img");
    if (cut8) { caretSet(li4 || b, 0); }
    else if (bEmpty && pl4) {   /* #505 빈 줄이면 그 줄을 지우고 앞 쪽 끝으로(예전엔 빈 줄이 앞 쪽에 안 들어가 다시 내려와 커서가 그 자리에 갇힘) */
      b.remove(); var tl = (pl4.tagName === "UL" || pl4.tagName === "OL") ? (pl4.querySelector("li:last-child") || pl4) : pl4; caretIn(tl, true);
    } else if (!li4 && pl4 && /^(P|H3)$/.test(pl4.tagName) && /^(P|H3)$/.test(b.tagName)) {   /* #505 글 줄 + 글 줄 = 한 줄로 합침(같은 쪽 안 Backspace와 같게) */
      var lb4 = pl4.lastChild; if (lb4 && lb4.nodeName === "BR") lb4.remove();
      var off4 = pl4.textContent.length; while (b.firstChild) { if (b.firstChild.nodeName === "BR" && !b.firstChild.nextSibling) { b.firstChild.remove(); break; } pl4.appendChild(b.firstChild); }
      b.remove(); if (!pl4.firstChild) pl4.innerHTML = "<br>"; caretSet(pl4, off4);
    } else {
      b.setAttribute("data-spill", "1");
      pf.appendChild(b);
      if (li4) caretSet(li4, 0); else caretSet(b, 0);
    }
    if (back0 && back0.n.isConnected) { try { var nr0 = d.createRange(); nr0.setStart(back0.n, Math.min(back0.o, back0.n.nodeType === 3 ? back0.n.length : back0.n.childNodes.length)); nr0.collapse(true); var s0 = w.getSelection(); s0.removeAllRanges(); s0.addRange(nr0); } catch (e) {} }
    ancNow(); reflow(); var cr4 = sel(); E.cur = Math.max(0, flows().indexOf(flowOf(cr4 && cr4.startContainer))); changed(true);
  }
  /* 12-30 문단을 소제목 · 목록과 합치면 브라우저가 글자 크기(16px) · 굵기를 글에 박아 둠 — 저장할 때는 빠지므로 편집 화면에서만 작게 보이다가 다시 열거나 자료실에서는 커져서, 줄 수가 달라지고 사진이 글과 어긋났음 → 합친 바로 그때 뺌(색 · 형광펜은 그대로) */
  function stripFs(b) {
    Array.prototype.forEach.call(b.querySelectorAll("[style]"), function (n) {
      if (n.tagName === "COL" || /^(TD|TH|TABLE|IMG)$/.test(n.tagName)) return;
      ["font-size", "font-weight", "font-family", "font-style", "line-height", "letter-spacing", "text-wrap-mode", "text-wrap", "white-space", "white-space-collapse", "word-break", "overflow-wrap", "text-align", "display"].forEach(function (k) { n.style.removeProperty(k); });
      if (!n.getAttribute("style")) n.removeAttribute("style");
    });
  }
  function onInput(e) {
    if (!E) return;
    var f = e.target.closest && e.target.closest(".oe-flow"); if (!f) return;
    if (E.comp) { dirty(); return; }
    if (E.pend && E.pend.node && E.pend.node.parentNode && E.pend.node.data.replace(/\u200B/g, "").length) pendDrop(true);   /* #389 쓴 글자가 들어오면 보이지 않는 칸은 지움(서식은 그 묶음에 남음) */
    var c = cur(), b = c && c.b;
    if (b && /^delete/.test(e.inputType || "")) stripFs(b);
    if (b && b.classList.contains("ob-path")) { var pxn = b.querySelector(".oe-px"); if (pxn) pathNorm(pxn); }   /* 단계 칸 모양이 깨지면 다시 맞춤 */
    /* 자동 목록: 줄 맨 앞 '1. ' · '- ' · '* ' */
    if (b && b.tagName === "P" && e.inputType === "insertText" && e.data === " ") {
      var tx = b.textContent.replace(/ /g, " "), m = tx.match(/^(\d{1,3})\. $/), m2 = /^[-*•] $/.test(tx);
      if ((m || m2) && caretOff(b) === tx.length) {
        var l = d.createElement(m ? "ol" : "ul"); l.className = m ? "ob-ol" : "ob-ul"; if (m && +m[1] > 1) l.setAttribute("start", +m[1]);
        var item = d.createElement("li"); item.innerHTML = "<br>"; l.appendChild(item); b.replaceWith(l); caretIn(item); changed(true); return;
      }
    }
    if (b && /^(P|H3)$/.test(b.tagName)) {
      var t2 = b.textContent;
      if (!E.slash && t2 === "/" && e.data === "/") slashOpen(b);
      else if (E.slash) { if (t2.charAt(0) !== "/" || E.slash.b !== b) popClose(); else slashDraw(); }
    } else if (E.slash) popClose();
    if (e.inputType === "insertParagraph") kcAfterEnter(c && (fbox(c.r.startContainer) || b));
    if (e.inputType === "insertParagraph" || e.inputType === "deleteContentBackward" || e.inputType === "insertFromPaste" || !b) normalize(f);
    changed();
    if (/^(insertParagraph|insertLineBreak|delete)/.test(e.inputType || "")) reflowNow();   /* 12-30 줄이 늘거나 준 것은 기다리지 않고 같은 프레임에 쪽 정리 — 0.12초씩 미루면 Enter를 누르고 있는 동안 글이 쪽 아래로 넘쳐 사진과 겹쳐 보였음 */
  }
  /* ---------- #583 쪽이 달라도 글 이어서 고르기 ----------
     글 칸은 쪽마다 따로 편집 칸이라 브라우저 고름은 시작한 쪽 안에 갇힘 → 쪽을 넘으면 범위(시작 a · 끝 f)를 직접 듦(E.xs).
     시작한 쪽 부분은 브라우저 고름 그대로(a ~ 그 쪽 글 칸 끝/처음), 다른 쪽 부분은 CSS.highlights로 같은 색으로 칠함.
     서식 · 문단 명령은 쪽마다 나눈 범위에 지금 함수를 차례로(xsEach — 그동안 쪽 다시 나눔 · 되돌리기 기록은 미뤘다 한 번).
     지우기 · 글자 치기 · 붙여넣기는 먼저 범위를 지우고 앞뒤 글을 이어 붙임(xsDelete). 복사는 쪽마다 범위를 차례로 이음 */
  var XR = null, XD = null;   /* XR = sel()이 잠깐 돌려줄 범위(상태 읽기) · XD = 끌어서 고르는 중 */
  function xsOk() { return !!(w.CSS && CSS.highlights && w.Highlight && E && E.doc && !isC() && !(E.ro && !E.ro.free)); }
  function xsIx(n) { var f = flowOf(n); return f ? flows().indexOf(f) : -1; }
  function xsOrder() {   /* 앞 · 뒤 순서로(쪽 번호) */
    var x = E && E.xs; if (!x) return null; var ai = xsIx(x.a.n), fi = xsIx(x.f.n); if (ai < 0 || fi < 0 || ai === fi) return null;
    return ai < fi ? { s: x.a, e: x.f, si: ai, ei: fi, back: false } : { s: x.f, e: x.a, si: fi, ei: ai, back: true };
  }
  function xsRanges() {   /* 쪽마다 범위: 시작 쪽 = 시작점 ~ 글 칸 끝 · 사이 쪽 = 글 칸 전체 · 끝 쪽 = 글 칸 처음 ~ 끝점 */
    var o = xsOrder(), out = [], fs = flows(); if (!o) return out;
    for (var i = o.si; i <= o.ei; i++) {
      var f = fs[i], r = d.createRange();
      try { var e0 = xsEdge(f, false), e1 = xsEdge(f, true); if (i === o.si) r.setStart(o.s.n, o.s.o); else r.setStart(e0.n, e0.o); if (i === o.ei) r.setEnd(o.e.n, o.e.o); else r.setEnd(e1.n, e1.o); } catch (er) { continue; }
      out.push({ pi: i, r: r });
    }
    return out;
  }
  function xsEdge(f, end) {   /* 글 칸의 첫 · 마지막 글자 자리(글자가 없으면 첫 · 마지막 블록) */
    var tw = d.createTreeWalker(f, NodeFilter.SHOW_TEXT, { acceptNode: function (t) { var pe = t.parentNode; return pe && pe.closest && pe.closest(".ob-shim, [contenteditable='false']") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; } }), t = null, last = null;
    if (!end) t = tw.nextNode(); else { while ((last = tw.nextNode())) t = last; }
    if (t) return { n: t, o: end ? t.data.length : 0 };
    var bs = blocksIn(f), b = bs[end ? bs.length - 1 : 0]; if (!b) return { n: f, o: end ? f.childNodes.length : xsFirst(f) };
    var r = d.createRange(); r.selectNodeContents(b); r.collapse(!end); return { n: r.startContainer, o: r.startOffset };
  }
  function xsFirst(f) { var k = 0; while (k < f.childNodes.length && f.childNodes[k].nodeType === 1 && f.childNodes[k].classList.contains("ob-shim")) k++; return k; }   /* 사진 자리(.ob-shim)는 글이 아님 */
  function xsNat() {   /* 시작한 쪽의 브라우저 고름 = 시작점 ~ 그 쪽 글 칸 끝(위로 고르면 처음) */
    var x = E.xs, o = xsOrder(); if (!o) return;
    var f = flowOf(x.a.n), s = w.getSelection(), r = d.createRange();
    try { var g0 = xsEdge(f, false), g1 = xsEdge(f, true); if (o.back) { r.setStart(g0.n, g0.o); r.setEnd(x.a.n, x.a.o); } else { r.setStart(x.a.n, x.a.o); r.setEnd(g1.n, g1.o); } } catch (er) { return; }
    x.nat = r.cloneRange();
    if (d.activeElement !== f) f.focus({ preventScroll: true });
    try { if (o.back) s.setBaseAndExtent(r.endContainer, r.endOffset, r.startContainer, r.startOffset); else s.setBaseAndExtent(r.startContainer, r.startOffset, r.endContainer, r.endOffset); } catch (er2) { s.removeAllRanges(); s.addRange(r); }
  }
  function xsPaint() {
    if (!w.CSS || !CSS.highlights) return;
    var x = E && E.xs, pg = d.getElementById("oePgs"); if (pg) pg.classList.toggle("oe-xs", !!x);   /* 걸쳐 고른 동안은 브라우저 고름 색을 감추고 모든 쪽을 같은 칠로(쪽마다 모양이 다르지 않게) */
    if (!x) { CSS.highlights.delete("oe-xsel"); return; }
    var rs = xsRanges().filter(function (q) { return !q.r.collapsed; }).map(function (q) { return q.r; });
    if (!rs.length) { CSS.highlights.delete("oe-xsel"); return; }
    var h = new Highlight(); rs.forEach(function (r) { h.add(r); }); CSS.highlights.set("oe-xsel", h);
  }
  function xsClear() { if (E && E.xs) { E.xs = null; xsPaint(); } }
  /* 시작 a · 끝 f를 정함. 같은 쪽이면 브라우저 고름만 */
  function xsSet(a, f, quiet) {
    if (!xsOk()) return false;
    var ai = xsIx(a.n), fi = xsIx(f.n); if (ai < 0 || fi < 0) return false;
    if (ai === fi) { xsClear(); try { w.getSelection().setBaseAndExtent(a.n, a.o, f.n, f.o); } catch (er) {} return false; }
    E.xs = { a: a, f: f, nat: null }; xsNat(); xsPaint();
    var tw = d.querySelectorAll("#oeTh .oe-tw"); if (fi !== E.cur) { E.cur = fi; tw.forEach(function (t, j) { t.classList.toggle("on", j === fi); }); }
    if (!quiet) { tbState(); mtSoon(); }
    return true;
  }
  /* 화면 자리 → 글 자리. 글이 없는 곳(쪽 사이 · 여백 · 사진 위)이면 그 높이에서 가장 가까운 글 칸 · 줄의 끝(위면 앞) */
  function xsCaret(x, y) { var r = null; if (d.caretRangeFromPoint) r = d.caretRangeFromPoint(x, y); else if (d.caretPositionFromPoint) { var cp = d.caretPositionFromPoint(x, y); if (cp) { r = d.createRange(); r.setStart(cp.offsetNode, cp.offset); } } return r; }
  function xsPoint(x, y) {
    var fs = flows(), best = null, bd = 1e9, br = null;
    fs.forEach(function (f) { var bs = blocksIn(f); if (!bs.length) return; var t = bs[0].getBoundingClientRect().top, b = bs[bs.length - 1].getBoundingClientRect().bottom, dy = y < t ? t - y : y > b ? y - b : 0; if (dy < bd) { bd = dy; best = f; br = { t: t, b: b }; } });
    if (!best) return null;
    var fr = best.getBoundingClientRect(), bs2 = blocksIn(best), ed0 = function (end) { var r0 = d.createRange(); if (end) { r0.selectNodeContents(bs2[bs2.length - 1]); r0.collapse(false); } else { r0.selectNodeContents(bs2[0]); r0.collapse(true); } return { n: r0.startContainer, o: r0.startOffset, fl: best }; };
    if (y < br.t) return ed0(false); if (y > br.b) return ed0(true);
    var cx = Math.max(fr.left + 2, Math.min(fr.right - 2, x)), r = xsCaret(cx, y);
    if (r && flowOf(r.startContainer) === best && !(r.startContainer === best)) return { n: r.startContainer, o: r.startOffset, fl: best };
    /* 사진 위 · 블록 사이 틈: 가장 가까운 블록의 그 줄 */
    var nb = null, nd = 1e9, above = false; bs2.forEach(function (b) { var q = b.getBoundingClientRect(), dd = y < q.top ? q.top - y : y > q.bottom ? y - q.bottom : 0; if (dd < nd) { nd = dd; nb = b; above = y < q.top; } });
    if (!nb) return ed0(true);
    var q2 = nb.getBoundingClientRect(), r2 = xsCaret(cx, Math.max(q2.top + 3, Math.min(q2.bottom - 3, y)));
    if (r2 && nb.contains(r2.startContainer)) return { n: r2.startContainer, o: r2.startOffset, fl: best };
    var r3 = d.createRange(); r3.selectNodeContents(nb); r3.collapse(above); return { n: r3.startContainer, o: r3.startOffset, fl: best };
  }
  /* 끌어서 고르기: 글 칸에서 누른 채 다른 쪽으로 넘어가면 직접 듦 · 화면 위아래 끝 64px = 따라 스크롤(프레임당 최대 18px) */
  function xsDown(e) {
    if (!xsOk() || e.button !== 0 || e.pointerType === "touch") return;
    var t = e.target, f = t.closest && t.closest(".oe-flow"), inPg = t.closest && t.closest("#oePgs");
    if (e.shiftKey && f && !t.closest("[contenteditable='false']")) {   /* Shift + 누르기: 지금 고름의 시작점부터 */
      var s0 = w.getSelection(), a0 = E.xs ? E.xs.a : (s0.rangeCount && flowOf(s0.anchorNode) ? { n: s0.anchorNode, o: s0.anchorOffset } : null), p0 = xsPoint(e.clientX, e.clientY);
      if (a0 && p0 && xsIx(a0.n) !== xsIx(p0.n)) { e.preventDefault(); e.stopPropagation(); xsSet(a0, { n: p0.n, o: p0.o }); return; }
      if (a0 && p0 && E.xs) { e.preventDefault(); e.stopPropagation(); xsSet(a0, { n: p0.n, o: p0.o }); mtSoon(); return; }
    }
    if (E.xs && inPg && !e.shiftKey) xsClear();
    if (!f || t.closest(".ob-img, .ob-cap, .oe-bh, .oe-bs")) return;
    XD = { f0: f, x: e.clientX, y: e.clientY, a: null, raf: 0 };
    w.addEventListener("pointermove", xsDragMove, true); w.addEventListener("pointerup", xsDragUp, true); w.addEventListener("pointercancel", xsDragUp, true);
  }
  function xsDragStep() {
    if (!XD) return; var x = XD.x, y = XD.y, p = xsPoint(x, y); if (!p) return;
    if (p.fl === XD.f0) { if (E.xs) { var a1 = E.xs.a; xsClear(); try { w.getSelection().setBaseAndExtent(a1.n, a1.o, p.n, p.o); } catch (er) {} } return; }   /* 시작한 쪽으로 돌아옴 = 브라우저 고름 그대로 */
    if (!XD.a) { var s = w.getSelection(); if (!s.rangeCount || flowOf(s.anchorNode) !== XD.f0) return; XD.a = { n: s.anchorNode, o: s.anchorOffset }; }
    xsSet(XD.a, { n: p.n, o: p.o }, true);
  }
  function xsDragMove(e) {
    if (!XD) return; if (!(e.buttons & 1)) return xsDragUp();
    XD.x = e.clientX; XD.y = e.clientY; xsDragStep();
    if (!XD.raf) XD.raf = requestAnimationFrame(xsDragScroll);
  }
  function xsDragScroll() {
    if (!XD) return; XD.raf = 0;
    var bar = d.querySelector(".abar"), top = bar ? Math.max(0, bar.getBoundingClientRect().bottom) : 0, z = 64, y = XD.y, v = y < top + z ? -Math.min(1, (top + z - y) / z) : y > innerHeight - z ? Math.min(1, (y - innerHeight + z) / z) : 0;
    if (v && (E.xs || xsPoint(XD.x, XD.y).fl !== XD.f0)) { var y0 = w.scrollY; w.scrollBy(0, Math.round(v * 18) || (v > 0 ? 1 : -1)); if (w.scrollY !== y0) xsDragStep(); XD.raf = requestAnimationFrame(xsDragScroll); }
  }
  function xsDragUp() {
    w.removeEventListener("pointermove", xsDragMove, true); w.removeEventListener("pointerup", xsDragUp, true); w.removeEventListener("pointercancel", xsDragUp, true);
    if (XD && XD.raf) cancelAnimationFrame(XD.raf); XD = null;
    if (E && E.xs) { xsNat(); xsPaint(); tbState(); mtSoon(); }
  }
  /* 쪽마다 나눈 범위에 fn을 차례로 — 브라우저 고름을 그 범위로 놓고 지금 명령을 그대로 부름. 쪽 다시 나눔 · 되돌리기 기록은 끝에 한 번 */
  function xsEach(fn, firstOnly) {
    var rs = xsRanges(), o = xsOrder(); if (!rs.length || !o) return;
    var s = w.getSelection(), out = [];
    clearTimeout(cmT); commit(); E.xsIn = true; E.xsDirty = false;
    try {
      rs.forEach(function (q) {
        if (q.r.collapsed || (firstOnly && out.length)) { out.push(q.r); return; }
        var fl = flows()[q.pi]; fl.focus({ preventScroll: true }); s.removeAllRanges(); s.addRange(q.r);
        try { fn(); } catch (er) {}
        var r2 = sel(); out.push(r2 && flowOf(r2.startContainer) === fl ? r2.cloneRange() : q.r);
      });
    } finally { E.xsIn = false; }
    var first = out[0], last = out[out.length - 1], sp = { n: first.startContainer, o: first.startOffset }, ep = { n: last.endContainer, o: last.endOffset };
    if (first.collapsed) sp = o.s; if (last.collapsed) ep = o.e;
    E.xs = o.back ? { a: ep, f: sp, nat: null } : { a: sp, f: ep, nat: null };
    if (E.xsDirty) { E.xsDirty = false; changed(true); }
    if (xsOrder()) { xsNat(); xsPaint(); } else xsClear();
    tbState(); mtSoon();
  }
  function xsState() {   /* 모든 쪽 범위의 글자 서식(다 굵을 때만 굵게 눌림) */
    var rs = xsRanges().filter(function (q) { return !q.r.collapsed; }), acc = null;
    rs.forEach(function (q) { XR = q.r; var st; try { st = fmtState(); } finally { XR = null; } if (!st) return; if (!acc) { acc = { b: st.b, u: st.u, h: st.h, c: st.c, k: st.k }; return; } acc.b = acc.b && st.b; acc.u = acc.u && st.u; acc.h = acc.h && st.h; if (acc.c !== st.c) acc.c = "mix"; if (acc.k !== st.k) acc.k = acc.k && st.k ? "mix" : ""; });
    return acc;
  }
  /* 범위를 지우고 앞뒤 글을 이어 붙임. 커서 = 이음 자리 */
  function xsDelete() {
    var rs = xsRanges(), o = xsOrder(); if (!rs.length || !o) { xsClear(); return false; }
    var s = w.getSelection(), fs = flows(), f0 = fs[o.si], f1 = fs[o.ei], startR = null, endR = null;
    clearTimeout(cmT); commit(); E.xsIn = true; E.xsDirty = false;
    try {
      for (var i = rs.length - 1; i >= 0; i--) {
        var q = rs[i], fl = fs[q.pi]; if (q.r.collapsed) continue;
        if (i > 0 && i < rs.length - 1) { blocksIn(fl).forEach(function (b) { b.remove(); }); continue; }   /* 사이 쪽 = 글 모두 */
        fl.focus({ preventScroll: true }); s.removeAllRanges(); s.addRange(q.r);
        if (!d.execCommand("delete")) q.r.deleteContents();
        var rr = sel(); if (rr && flowOf(rr.startContainer) === fl) { if (i === rs.length - 1) endR = rr.cloneRange(); if (i === 0) startR = rr.cloneRange(); }
      }
    } finally { E.xsIn = false; }
    E.xs = null; xsPaint();
    /* 지운 자리: 시작 쪽 = 커서가 있는 블록(그 뒤에 남은 빈 껍데기는 없앰) · 끝 쪽 = 커서가 있는 블록(그 앞 빈 껍데기 없앰) */
    var ptOf = function (r, pt, fl) { if (r) return { n: r.startContainer, o: r.startOffset }; return flowOf(pt.n) === fl && pt.n.isConnected ? pt : null; };
    var sp = ptOf(startR, o.s, f0), ep = ptOf(endR, o.e, f1);
    var hollow = function (b) { return !b.classList.contains("ob-shim") && !b.textContent.replace(/[\u200b\s]/g, "") && !b.querySelector("img, table, hr, .gt, .ob-call, .ob-path, .ci, .pi"); };
    var sb = sp ? blockOf(sp.n) : null, eb = ep ? blockOf(ep.n) : null, nx, pv;
    if (sb && sb.parentNode === f0) while ((nx = sb.nextElementSibling) && hollow(nx)) nx.remove();
    if (eb && eb.parentNode === f1) while ((pv = eb.previousElementSibling) && hollow(pv)) pv.remove();
    var textBox = function (pt) { var b = pt ? fbox(pt.n) : null; return b && /^(P|H3|LI)$/.test(b.tagName) ? b : null; };
    var db = sb && sb.parentNode === f0 && !sb.nextElementSibling ? textBox(sp) : null;   /* 시작 쪽 마지막 글 칸 */
    var xb = eb && eb.parentNode === f1 && !(eb.previousElementSibling && !eb.previousElementSibling.classList.contains("ob-shim")) ? textBox(ep) : null;   /* 끝 쪽 첫 글 칸 */
    if (xb && xb.tagName === "LI" && xb.previousElementSibling) xb = null; if (db && db.tagName === "LI" && db.nextElementSibling) db = null;
    if (db) {
      /* 남은 앞 글 칸에 뒤 글 칸의 글을 이어 붙임 */
      var lastN = db.lastChild; if (lastN && lastN.nodeName === "BR") db.removeChild(lastN);
      var mark = d.createTextNode(""); db.appendChild(mark);
      if (xb) {
        var tailT = function (el, last) { var tw9 = d.createTreeWalker(el, NodeFilter.SHOW_TEXT), t9, r9 = null; while ((t9 = tw9.nextNode())) { if (!t9.data) continue; r9 = t9; if (!last) break; } return r9; };
        var hT = tailT(db, true), xT = tailT(xb, false);   /* 브라우저가 지우면서 맨 앞 · 맨 뒤 빈칸을 줄 안 바뀌는 빈칸으로 바꿔 둔 것 → 보통 빈칸으로 */
        if (xT && xT.data.charAt(0) === "\u00a0" && hT && !/\s$/.test(hT.data)) xT.replaceData(0, 1, " ");
        if (hT && /\u00a0$/.test(hT.data) && xT && !/^\s/.test(xT.data)) hT.replaceData(hT.data.length - 1, 1, " ");
        while (xb.firstChild) { var c0 = xb.firstChild; if (c0.nodeName === "BR" && !c0.nextSibling) { xb.removeChild(c0); break; } if (c0.nodeType === 1 && (c0.tagName === "UL" || c0.tagName === "OL")) break; db.appendChild(c0); }
        if (!xb.firstChild) { var host = xb.parentNode; xb.remove(); if (host !== f1 && host && !host.querySelector("li")) host.remove(); }
      }
      if (!db.textContent && !db.querySelector("img, .gt")) db.appendChild(d.createElement("br"));
      var at = d.createRange(); at.setStart(mark, 0); at.collapse(true);
      f0.focus({ preventScroll: true }); s.removeAllRanges(); s.addRange(at);
    } else if (sp && sp.n.isConnected) { f0.focus({ preventScroll: true }); try { s.collapse(sp.n, sp.o); } catch (er) {} }
    else { if (!blocksIn(f0).length) f0.appendChild(newP()); caretIn(blocksIn(f0).pop(), true); }
    if (!blocksIn(f0).length) f0.appendChild(newP());
    changed(true);
    return true;
  }
  function xsCopy(e, cut) {
    var rs = xsRanges().filter(function (q) { return !q.r.collapsed; }); if (!rs.length || !e.clipboardData) return false;
    var box = d.createElement("div"); rs.forEach(function (q) { box.appendChild(q.r.cloneContents()); });
    Array.prototype.forEach.call(box.querySelectorAll(".ob-shim"), function (n) { n.remove(); });
    Array.prototype.forEach.call(box.querySelectorAll("[data-spill]"), function (n) { n.removeAttribute("data-spill"); });
    var txt = Array.prototype.map.call(box.children.length ? box.children : [box], function (b) { return /^(UL|OL)$/.test(b.tagName) ? Array.prototype.map.call(b.querySelectorAll("li"), function (li) { return li.textContent; }).join("\n") : b.textContent; }).join("\n");
    e.clipboardData.setData("text/html", box.innerHTML); e.clipboardData.setData("text/plain", txt); e.preventDefault();
    if (cut) xsDelete();
    return true;
  }
  /* 방향키로 끝점을 옮김(Shift) — 끝점에 커서를 잠깐 놓고 브라우저가 옮기게 한 뒤, 안 움직였으면 옆 쪽 글 칸으로 */
  function xsStep(pt, dir, gran, x0) {
    var s = w.getSelection(), fl = flowOf(pt.n); if (!fl) return null;
    try { s.collapse(pt.n, pt.o); s.modify("move", dir, gran); } catch (er) { return null; }
    var n1 = s.focusNode, o1 = s.focusOffset;
    if (flowOf(n1) === fl && !(n1 === pt.n && o1 === pt.o)) return { n: n1, o: o1 };
    var fs = flows(), i = fs.indexOf(fl), j = dir === "forward" ? i + 1 : i - 1; if (j < 0 || j >= fs.length) return null;
    var bs = blocksIn(fs[j]); if (!bs.length) return null;
    if (gran === "line" && x0 != null) { var q = (dir === "forward" ? bs[0] : bs[bs.length - 1]).getBoundingClientRect(), fr = fs[j].getBoundingClientRect(), rr = xsCaret(Math.max(fr.left + 2, Math.min(fr.right - 2, x0)), dir === "forward" ? q.top + 8 : q.bottom - 8); if (rr && flowOf(rr.startContainer) === fs[j] && rr.startContainer !== fs[j]) return { n: rr.startContainer, o: rr.startOffset }; }
    var r = d.createRange(); if (dir === "forward") { r.selectNodeContents(bs[0]); r.collapse(true); } else { r.selectNodeContents(bs[bs.length - 1]); r.collapse(false); }
    return { n: r.startContainer, o: r.startOffset };
  }
  function xsNavOf(e) {
    var k = e.key, mod = e.ctrlKey || e.metaKey;
    if (k === "ArrowLeft") return ["backward", mod ? "word" : "character", 1]; if (k === "ArrowRight") return ["forward", mod ? "word" : "character", 1];
    if (k === "ArrowUp") return ["backward", "line", 1]; if (k === "ArrowDown") return ["forward", "line", 1];
    if (k === "Home") return ["backward", mod ? "documentboundary" : "lineboundary", 1]; if (k === "End") return ["forward", mod ? "documentboundary" : "lineboundary", 1];
    if (k === "PageUp") return ["backward", "line", Math.max(6, Math.round(innerHeight / 34))]; if (k === "PageDown") return ["forward", "line", Math.max(6, Math.round(innerHeight / 34))];
    return null;
  }
  function xsExtend(a, f, nav) {
    var pt = f, x0 = null;
    if (nav[1] === "line") { try { var cr = d.createRange(); cr.setStart(f.n, f.o); cr.collapse(true); var rc = cr.getClientRects()[0] || cr.getBoundingClientRect(); if (rc && (rc.left || rc.top)) x0 = rc.left; } catch (er) {} }
    if (nav[1] === "documentboundary") { var fs = flows(), fl = nav[0] === "forward" ? fs[fs.length - 1] : fs[0], bs = blocksIn(fl), r = d.createRange(); if (!bs.length) return; if (nav[0] === "forward") { r.selectNodeContents(bs[bs.length - 1]); r.collapse(false); } else { r.selectNodeContents(bs[0]); r.collapse(true); } pt = { n: r.startContainer, o: r.startOffset }; }
    else for (var i = 0; i < nav[2]; i++) { var nx = xsStep(pt, nav[0], nav[1], x0); if (!nx) break; pt = nx; }
    if (!xsSet(a, pt)) { mtSoon(); }
    var el = pt.n.nodeType === 1 ? pt.n : pt.n.parentNode; if (el && el.scrollIntoView) { var q = el.getBoundingClientRect(); if (q.top < 90 || q.bottom > innerHeight - 40) el.scrollIntoView({ block: "nearest" }); }
  }
  /* 고른 채 누른 글쇠. true = 여기서 끝 */
  function xsKey(e) {
    if (!E.xs) {
      /* 한 쪽 안 고름을 Shift + 방향키로 늘리다 쪽 끝에 닿으면 옆 쪽으로 · Ctrl + A = 모든 쪽 */
      var tg = e.target, inF = tg && tg.closest && tg.closest(".oe-flow"); if (!inF || !xsOk() || e.isComposing) return false;
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && (e.code === "KeyA" || /^a$/i.test(e.key))) {
        var fs = flows(); if (fs.length < 2) return false; var b0 = blocksIn(fs[0]), b9 = blocksIn(fs[fs.length - 1]); if (!b0.length || !b9.length) return false;
        var r0 = d.createRange(), r9 = d.createRange(); r0.selectNodeContents(b0[0]); r0.collapse(true); r9.selectNodeContents(b9[b9.length - 1]); r9.collapse(false);
        e.preventDefault(); xsSet({ n: r0.startContainer, o: r0.startOffset }, { n: r9.startContainer, o: r9.startOffset }); return true;
      }
      var nav0 = e.shiftKey && !e.altKey ? xsNavOf(e) : null; if (!nav0) return false;
      var s = w.getSelection(); if (!s.rangeCount || flowOf(s.focusNode) !== inF) return false;
      var a = { n: s.anchorNode, o: s.anchorOffset }, f = { n: s.focusNode, o: s.focusOffset };
      if (nav0[1] === "documentboundary") { if (flows().length < 2) return false; e.preventDefault(); xsExtend(a, f, nav0); return true; }
      /* 브라우저가 먼저 옮기게 두고, 끝점이 그대로면(쪽 끝) 옆 쪽으로 */
      setTimeout(function () {
        if (!E || E.xs) return; var s2 = w.getSelection(); if (!s2.rangeCount || s2.focusNode !== f.n || s2.focusOffset !== f.o || s2.anchorNode !== a.n || s2.anchorOffset !== a.o) return;
        var fs2 = flows(), i = fs2.indexOf(inF), j = nav0[0] === "forward" ? i + 1 : i - 1; if (j < 0 || j >= fs2.length) return;
        xsExtend(a, f, [nav0[0], nav0[1], 1]);
      }, 0);
      return false;
    }
    var k = e.key, mod = e.ctrlKey || e.metaKey, tg9 = e.target;
    if (!(tg9 && tg9.closest && tg9.closest(".oe-flow"))) return false;   /* 창 · 입력 칸(링크 주소 · 이름 등)에서 누른 글쇠는 상관없음 */
    if (/^(Shift|Control|Alt|Meta|CapsLock|ContextMenu|F\d+)$/.test(k)) return false;
    if (k === "Escape") { var f1 = E.xs.f; xsClear(); try { w.getSelection().collapse(f1.n, f1.o); } catch (er) {} mtHide(); e.preventDefault(); return true; }
    var nav = !e.altKey ? xsNavOf(e) : null;
    if (nav) {
      e.preventDefault();
      if (e.shiftKey) { xsExtend(E.xs.a, E.xs.f, nav); return true; }
      var o = xsOrder(), to = nav[0] === "forward" ? o.e : o.s; xsClear(); var fl = flowOf(to.n); if (fl) fl.focus({ preventScroll: true }); try { w.getSelection().collapse(to.n, to.o); } catch (er2) {} mtHide(); return true;   /* 그냥 방향키 = 고름 풀고 그쪽 끝에 커서 */
    }
    if (mod && !e.altKey) {
      if (e.code === "KeyA" || /^a$/i.test(k)) { e.preventDefault(); return true; }
      return false;   /* 복사 · 잘라내기 · 붙여넣기 · 굵게 · 밑줄 · 되돌리기는 각자 길에서 */
    }
    if (k === "Backspace" || k === "Delete") { e.preventDefault(); e.stopPropagation(); xsDelete(); mtHide(); return true; }
    if (k === "Tab") { e.preventDefault(); return true; }
    if (k === "Enter" || k.length === 1 || k === "Process" || e.keyCode === 229) { xsDelete(); mtHide(); return false; }   /* 글자 · Enter · 한글 = 지운 자리에 이어서 */
    return false;
  }
  function onSelChange() {
    if (!E) return;
    if (E.xs && !XD && !E.xsIn) {   /* #583 우리가 놓은 고름이 아니게 바뀌면(글 칸 안에서) 풂. 창 · 입력 칸으로 간 것은 그대로 둠 */
      var s9 = w.getSelection(), n9 = E.xs.nat, r9 = s9.rangeCount ? s9.getRangeAt(0) : null;
      if (r9 && flowOf(r9.startContainer) && !(n9 && r9.compareBoundaryPoints(Range.START_TO_START, n9) === 0 && r9.compareBoundaryPoints(Range.END_TO_END, n9) === 0)) xsClear();
    }
    var r = sel(); if (E.pend && (!r || !r.collapsed || r.startContainer !== E.pend.node)) pendDrop(false);   /* #389 ② 커서를 옮기면 그 자리 글자 상태로 */
    if (!r || r.collapsed) mtHide(); if (!r) return; var f = flowOf(r.startContainer); if (!f || !d.getElementById("obEd") || !d.getElementById("obEd").contains(f)) return;
    var i = flows().indexOf(f); if (i > -1 && i !== E.cur) { E.cur = i; var tw = d.querySelectorAll("#oeTh .oe-tw"); tw.forEach(function (x, j) { x.classList.toggle("on", j === i); }); }
    E.lastPos = { f: f, b: blockOf(r.startContainer) };
    var la = r.collapsed ? lkA(r.startContainer) : null; if (la && !E.ro) lcShow(la); else lcHide();   /* #394 ④ */
    tbState(); ttShow();
  }

  /* ---------- 왼쪽 업무 목록(#333 · #334 · #340~#342 · #345)
     업무 줄 = 파란 바탕 · 이름 글자를 한 번 누르면 이름 고치기 · 그 밖을 누르면 접기/펴기 · 마우스를 올리면 리모컨(↑ ↓ 🗑)
     세부 업무 줄 = 누르면 이동 · 지금 연 줄은 이름 글자를 누르면 이름 고치기 + 리모컨 · 끌어서 순서/업무 바꾸기 ---------- */
  var CV = '<path d="M6 9l6 6 6-6"/>';
  function docById(id) { return A.M.docs.filter(function (z) { return z.id === id; })[0]; }
  function grpById(id) { return A.M.groups.filter(function (z) { return z.id === id; })[0]; }
  /* 업무는 파트마다 따로 — 편집 화면에는 내 파트 업무(와 주인 없는 빈 예전 업무)만 */
  function myGroups() { return A.groupsFor ? A.groupsFor(E.team) : A.M.groups; }
  function rc(kind, up, dn, del, x) {   /* 리모컨: 검은 작은 막대 · 24×24 버튼(#342 ② · #346 ② 맨 앞 👁 공개/비공개) */
    return '<span class="oe-rc">' + (x ? '<button type="button" data-oe="dvis" aria-label="' + (x.off ? '공개로 — 자료실에 보이기' : '비공개로 — 자료실에서 숨기기') + '" title="' + (x.off ? '공개로 — 자료실에 보이기' : '비공개로 — 자료실에서 숨기기') + '">' + svg(x.off ? IC.eyex : IC.eye, 14, 2.3) + '</button>' : '') + '<button type="button" data-oe="' + kind + 'up"' + (up ? '' : ' disabled') + ' aria-label="위로" title="위로">' + svg(IC.au, 14, 2.6) + '</button>' +
      '<button type="button" data-oe="' + kind + 'dn"' + (dn ? '' : ' disabled') + ' aria-label="아래로" title="아래로">' + svg(IC.ad, 14, 2.6) + '</button>' +
      (del ? '<button type="button" class="dg" data-oe="' + kind + 'del" aria-label="' + (kind === "g" ? '업무 지우기' : '세부 업무 지우기') + '" title="' + (kind === "g" ? '업무 지우기' : '세부 업무 지우기') + '">' + svg(IC.bin, 14, 2.4) + '<span class="oe-bub" role="status"></span></button>' : '') + '</span>';
  }
  function edBox(id, val, ph, kind) {
    var er = E.ed && E.ed.err;
    return '<span class="oe-ined"><input class="oe-din" data-ed="' + kind + '" data-id="' + esc(id) + '" value="' + esc(val || "") + '" placeholder="' + ph + '" aria-label="' + ph + '" autocomplete="off"' + (er ? ' aria-invalid="true"' : '') + '><button type="button" class="oe-isv" data-oe="edsave" hidden>확인</button></span>' +
      (er ? '<p class="oe-derr">' + esc(er) + '</p>' : '');
  }
  function groupHtml(g) {
    var shut = !(E.dq || "").trim() && A.isShut(E.team, g.id);
    if (E.ed && E.ed.k === "g" && E.ed.id === g.id) return '<div class="oe-dg ed' + (E.ed.err ? ' err' : '') + '" data-gid="' + esc(g.id) + '">' + edBox(g.id, E.ed.v != null ? E.ed.v : g.name, "업무 이름", "g") + '</div>';
    /* #356 · #357 업무 줄: [이름][✎] …… [▾] — 빈 곳 = 고르기(작은 카드가 업무용) · 이름/연필 = 이름 고치기 · ▾ = 접기 */
    var sel = isC() ? E.doc.gid === g.id : E.selG === g.id, has = !sel && !!(E.doc && E.doc.gid === g.id && E.doc.team === E.team), cx = docById("w-" + g.id);
    return '<div class="oe-dg' + (shut ? ' shut' : '') + (has ? ' has' : '') + (sel ? ' sel' : '') + '" data-oe="gsel" data-gid="' + esc(g.id) + '" role="button" tabindex="0" aria-pressed="' + sel + '" title="눌러서 업무 표지 열기"><span class="nm" title="' + esc(g.name) + '"><span class="tx">' + esc(g.name) + '</span></span>' +
      '<button type="button" class="oe-pen" data-oe="gren" aria-label="업무 이름 고치기" title="이름 고치기">' + svg(IC.pen, 14, 2.3) + '</button><span class="sp"></span>' + (cx ? '<span class="oe-gd">' + ydot(cx) + '</span>' : '') +
      '<button type="button" class="cv" data-oe="gfold" data-gid="' + esc(g.id) + '" aria-expanded="' + !shut + '" aria-label="' + (shut ? '펴기' : '접기') + '">' + svg(CV, 16, 2.6) + '</button></div>';
  }
  function ydot(x) { return unsaved(x) || (A.liveOf && A.liveOf(x.id)) ? dotHtml(x) : ''; }
  function liveTag(x) { var l = A.liveOf ? A.liveOf(x.id) : null; if (!l || (E.doc && E.doc.id === x.id && !E.ro)) return ''; return l.k === "edit" ? '<span class="oe-lv on" title="' + esc(pro(l.by)) + ' 고치는 중"><i class="av">' + svg('<circle cx="12" cy="8.5" r="3.6"/><path d="M5 20c1.2-3.6 3.8-5.4 7-5.4s5.8 1.8 7 5.4"/>', 11, 2.6) + '</i>' + esc(pro(l.by)) + ' 고치는 중</span>' : '<span class="oe-lv" title="자동 저장 · 업로드 전">' + esc(pro(l.by)) + ' · ' + esc(l.ago) + ' 자동 저장</span>'; }   /* #398 ① */   /* #350 ⑤ 노란 점(#349 ② '저장 전' 대신) */
  /* #506 하위 업무 5단계 — 같은 부모 안 형제 · 위 업무가 비공개인지 */
  function sibOf(x) { var p = A.upOf(x); return A.sibs(x.gid, p ? p.id : "").filter(function (z) { return z.team === x.team; }); }
  function inhOff(x) { var p = x && x.parent && A.upOf(x); return !!(p && A.offOf(p)); }
  function onWay(x) { for (var z = A.upOf(E.doc); z; z = A.upOf(z)) if (z.id === x.id) return true; return false; }   /* #553 ② 접힌 하위 업무 안에 지금 연 것이 있는지 */
  function rowMeta(x) {   /* 줄 하나만 다시 그릴 때: 지금 화면의 단계 · 가지 선 · 화살표를 그대로 이어 씀 */
    return (E.dm && E.dm[x.id]) || { x: x, lv: A.lvOf(x), kids: A.kidsOf(x).length, last: true, pass: [] };
  }
  function rowHtml(x) {
    var cur = E.doc && x.id === E.doc.id, m = rowMeta(x), st = ' style="--L:' + m.lv + '" data-lv="' + m.lv + '"';
    var tf = m.kids ? '<button type="button" class="oe-tf" data-oe="tfold" data-di="' + esc(x.id) + '" aria-expanded="' + !m.shut + '" aria-label="하위 업무 ' + (m.shut ? '펼치기' : '접기') + '">' + svg(CV, 14, 2.6) + '</button>' : '';
    if (cur && (!(x.title || "").trim() || (E.ed && E.ed.k === "d" && E.ed.id === x.id))) {   /* 이름이 빈 새 줄은 처음부터 이름 칸(#341 ②) */
      return '<div class="oe-di cur ed' + (E.ed && E.ed.err ? ' err' : '') + '" data-di="' + esc(x.id) + '" aria-current="true"' + st + '>' + tf + edBox(x.id, E.ed && E.ed.v != null ? E.ed.v : x.title, m.lv > 1 ? "하위 업무 이름" : "세부 업무 이름", "d") + '</div>';
    }
    /* #355 번호는 그때그때(공개만 1, 2, 3…) · #357 [번호. 이름][●] …… [비공개][✎] · #354 비공개는 회색 글자 칩 · #506 [접기][번호. 이름] …… [+ 하위][✎] */
    var no = A.upOf(x) ? 0 : w.OBP.pubNo(x, A.M.docs), nm = (no ? '<span class="oe-no">' + no + '.</span> ' : '') + (x.title ? esc(x.title) : '<em>세부 업무 이름</em>'), off = x.off || inhOff(x);
    return '<div class="oe-di' + (cur ? ' cur' : '') + (off ? ' off' : '') + (!cur && m.kids && m.shut && E.doc && onWay(x) ? ' has' : '') + '" data-di="' + esc(x.id) + '"' + (cur ? ' aria-current="true"' : '') + st + '>' + tf +
      '<button type="button" class="oe-dib" data-oe="' + (cur ? 'dren' : 'dgo') + '" data-di="' + esc(x.id) + '" title="' + esc((x.title || '세부 업무') + (x.off ? ' — 비공개(RC에게 안 보여요)' : off ? ' — 위 업무가 비공개라 안 보여요' : '')) + '"><span class="tx">' + (m.pre ? '<span class="oe-pup">' + esc(m.pre) + ' ›</span>' : '') + nm + '</span>' + ydot(x) + liveTag(x) + '</button>' +
      (x.off ? offIc() : '') + '<button type="button" class="oe-sub" data-oe="dsub" data-di="' + esc(x.id) + '"' + (m.lv >= 5 && A.lvOf(x) >= 5 ? ' aria-disabled="true" data-tip5="5단계까지 만들 수 있어요"' : ' title="하위 업무 추가"') + ' aria-label="아래에 하위 업무 추가">' + svg(IC.plus, 14, 2.6) + '</button>' +
      '<button type="button" class="oe-pen" data-oe="dpen" data-di="' + esc(x.id) + '" aria-label="이름 고치기" title="이름 고치기">' + svg(IC.pen, 14, 2.3) + '</button>' + '</div>';
  }
  function drawDocs(anim) {
    var box = d.getElementById("oeDl"); if (!box) return;
    var keepY = (box.querySelector(".oe-dll") || {}).scrollTop || 0, q = (E.dq || "").trim().toLowerCase(), team = E.team, tn = (A.teamOf(team) || {}).name || "", cur = E.doc;
    var mine = A.M.docs.filter(function (x) { return x.team === team; }), any = false, gs = A.sorted(myGroups()); E.dm = {};
    var html = gs.map(function (g) {
      var ds = A.docsIn(g.id).filter(function (x) { return mine.indexOf(x) > -1; });
      var shown = q ? ds.filter(function (x) { return (x.title || "").toLowerCase().indexOf(q) > -1 || x === cur; }) : ds;
      if (q && !shown.length) return "";
      any = true;
      var shut = !q && A.isShut(team, g.id);
      var tm = w.OBP.treeRows(shown, A.M.docs, !!q || shut); tm.forEach(function (m) { m.shut = m.kids > 0 && A.isShut(team, "d:" + m.x.id); E.dm[m.x.id] = m; });
      tm = tm.filter(function (m) { var z = m.up; while (z) { if (z.shut) return false; z = z.up; } return true; }); shown = tm.map(function (m) { return m.x; });
      if (shut) shown = [];   /* #553 ① 접으면 지금 연 것도 안 보임(#345 ② 없앰) — 업무 이름만 강조색 */
      return groupHtml(g) + '<div class="oe-ds' + (shut ? ' shut' : '') + (E.dropG === g.id ? ' oe-open' : '') + '" data-gid="' + esc(g.id) + '">' + shown.map(rowHtml).join("") +
        (q || shut ? '' : '<button type="button" class="oe-dadd" data-oe="dnew" data-gid="' + esc(g.id) + '">' + svg(IC.plus, 14, 2.6) + '세부 업무 추가</button>') + '</div>';
    }).join("");
    E.dropG = null;
    if (!gs.length && !E.gNew) html = '<div class="oe-dempty"><span class="ei">' + svg('<path d="M12 6.5C10.2 5.1 7.4 4.5 4 4.5v13c3.4 0 6.2.6 8 2 1.8-1.4 4.6-2 8-2v-13c-3.4 0-6.2.6-8 2z"/><path d="M12 6.5v13"/>', 26, 2) + '</span><b>아직 업무가 없어요</b><p>업무를 먼저 만들고, 그 안에 세부 업무를 추가해요.</p><button type="button" class="ob-btn ob-b1 ob-tnew" data-oe="gnew">' + svg(IC.plus, 17, 2.6) + '새 업무</button></div>';   /* #370 ① · #372 ⑥ */
    else if (!any && q) html = '<p class="oe-dno">찾는 세부 업무가 없어요</p>';
    box.classList.toggle("open", !!E.dlOpen || (!gs.length && !q));   /* 휴대폰: 업무가 없으면 목록을 펼쳐 [+ 새 업무]가 보이게 */
    var imeK = SC.paint(box, '<div class="oe-dlh"><b>업무 목록</b><span class="oe-dlt">' + esc(tn) + '</span><button type="button" class="oe-dlf" data-oe="dlt" aria-expanded="' + !!E.dlOpen + '" aria-label="업무 목록 펼치기">' + svg(IC.ad, 18, 2.4) + '</button></div>' +
      '<label class="oe-dls">' + svg('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>', 15, 2.3) + '<input type="search" id="oeDq" placeholder="세부 업무 찾기" value="' + esc(E.dq || "") + '" autocomplete="off" aria-label="세부 업무 찾기"></label>' +
      (gs.length ? '<div class="oe-dlf2"><button type="button" data-oe="foldall">' + svg('<path d="M6 15l6-6 6 6"/>', 13, 2.6) + '<span class="fx">모두 접기</span></button><button type="button" data-oe="openall">' + svg(CV, 13, 2.6) + '<span class="fx">모두 펴기</span></button></div>' : '') +
      '<div class="oe-dll">' + html + (E.gNew ? '<div class="oe-dg new"><input class="oe-din" id="oeGin" placeholder="새 업무 이름" aria-label="새 업무 이름" autocomplete="off"></div>' : '') + '</div>' +
      (gs.length || E.gNew ? '<button type="button" class="oe-dnewg" data-oe="gnew">' + svg(IC.plus, 15, 2.6) + '새 업무</button>' : '') +
      '<div class="oe-dlg"><span>' + dotHtml() + '업로드 전</span></div>');   /* #423 ⑥ '비공개 = RC에게 안 보여요' 없앰 */
    mini();
    var ll = box.querySelector(".oe-dll"); ll.scrollTop = keepY;
    var cr = ll.querySelector('.oe-di[aria-current="true"]'); if (cr && anim) cr.scrollIntoView({ block: "nearest" });
    var qi = box.querySelector("#oeDq");
    if (!imeK) qi.addEventListener("input", function () { if (!E) return; E.dq = qi.value; var pos = qi.selectionStart; drawDocs(); var n = d.getElementById("oeDq"); if (n && n !== qi) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) {} } });   /* #500 · 12-23 한글을 치는 중이면 이 칸은 안 바뀜(SC.paint) */
    wireEd(box, anim && anim === (cur && cur.id));
    var gin = box.querySelector("#oeGin");
    if (gin) {
      setTimeout(function () { gin.focus(); }, 30);
      var doneG = function (ok) {
        if (!E.gNew) return; E.gNew = false; var nm = gin.value.trim();
        if (ok && nm) {
          var ex = myGroups().filter(function (g) { return g.name === nm; })[0];
          if (!ex) { ex = { id: A.uid("g"), name: nm, icon: "", team: E.team, order: A.M.groups.length ? Math.max.apply(null, A.M.groups.map(function (z) { return z.order || 0; })) + 1 : 1 }; A.M.groups.push(ex); A.pushShape("새 업무 — " + nm); }
          A.setShut(E.team, ex.id, false); E.lastG = ex.id;
        }
        drawDocs();
        if (E.lastG) { var add = d.querySelector('#oeDl [data-oe="dnew"][data-gid="' + E.lastG + '"]'); if (add) { add.scrollIntoView({ block: "nearest" }); add.focus(); } E.lastG = null; }
      };
      gin.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); doneG(true); } if (e.key === "Escape") { e.preventDefault(); doneG(false); } });
      gin.addEventListener("blur", function () { doneG(true); });
    }
  }
  /* 이름 칸(#341): 글자를 바꾸면 칸 안 [저장] · Enter/[저장] = 저장 · Esc/바깥 = 바뀐 게 있으면 저장하고 닫힘 */
  function wireEd(root, focus) {
    var inp = root.querySelector(".oe-din[data-ed]"); if (!inp) return;
    var k = inp.dataset.ed, id = inp.dataset.id, obj = k === "g" ? grpById(id) : docById(id); if (!obj) return;
    var orig = (k === "g" ? obj.name : obj.title) || "", sv = inp.parentNode.querySelector(".oe-isv");
    function chg() { return inp.value.trim() !== orig.trim(); }
    function paint() { sv.hidden = !chg(); }
    function fail(msg) { E.ed = { k: k, id: id, err: msg, v: inp.value }; rowRefresh(k, id, true); }
    function commit(hard) {
      var v = inp.value.trim();
      if (!chg()) return stop();
      if (!v) return hard ? fail("이름을 적어 주세요") : stop();
      if (k === "g" && myGroups().some(function (g) { return g !== obj && g.name === v; })) return hard ? fail("같은 이름의 업무가 있어요") : stop();
      E.ed = null;
      if (k === "d") { setTitle(v); rowRefresh("d", id); if (A.isLive(obj)) A.pushTitle(obj).then(function () { if (E) { saveSync(); dotsSync(); head(); } }); if (hard && E.fresh === id) { var f = flows()[0], h = f && f.querySelector(".ob-h"); if (h && !h.textContent) caretIn(h, false); } }
      else {   /* #340 업무 이름: 그 업무 세부 업무의 1쪽 작은 글 · 머리 · 자료실 목록 · 인쇄 목차가 같이 바뀜 → 다시 올리기 전까지 '작성 중' */
        grpRename(obj, v);
      }
    }
    function stop() { E.ed = null; rowRefresh(k, id); }
    inp.addEventListener("input", function () { paint(); if (E.ed && E.ed.err) { E.ed.err = ""; var row = inp.closest(".oe-di,.oe-dg"); row.classList.remove("err"); inp.removeAttribute("aria-invalid"); var m = row.querySelector(".oe-derr"); if (m) m.remove(); } });
    inp.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); commit(true); }
      else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); commit(false); }
    });
    sv.addEventListener("mousedown", function (e) { e.preventDefault(); });
    sv.addEventListener("click", function () { commit(true); });
    inp.addEventListener("blur", function () { setTimeout(function () { if (!E || !inp.isConnected || d.activeElement === inp) return; commit(false); }, 0); });
    paint();
    if (focus || (E.ed && E.ed.k === k && E.ed.id === id)) { inp.focus(); var n = inp.value.length; try { inp.setSelectionRange(E.ed && E.ed.err ? n : 0, n); } catch (e) {} }
  }
  function rowRefresh(k, id, keep) {
    var el = k === "g" ? d.querySelector('#oeDl .oe-dg[data-gid="' + id + '"]') : d.querySelector('#oeDl .oe-di[data-di="' + id + '"]'); if (!el) return;
    var obj = k === "g" ? grpById(id) : docById(id); if (!obj) return;
    var t = d.createElement("div"); t.innerHTML = k === "g" ? groupHtml(obj) : rowHtml(obj); var nw = t.firstElementChild; el.replaceWith(nw);
    if (nw.querySelector(".oe-din[data-ed]")) wireEd(nw, keep);
  }
  /* #577 ⑤ 업무 목록에서 업무(또는 하위가 있는 세부 업무)를 펴면 그 줄과 펴진 줄 전체가 목록 안에 보이게 — 자료실 왼쪽 메뉴와 같은 규칙 · 펴지는 움직임(0.28초)과 같은 곡선 */
  function dlReveal(head, last) {
    var ll = d.querySelector("#oeDl .oe-dll"); if (!ll || !head || !last || !w.OBP || !w.OBP.reveal) return;
    if (ll.scrollHeight <= ll.clientHeight + 1) return;
    /* 줄이 움직이는 중(transform)이라 화면 좌표 대신 배치 좌표로 — 다 움직인 뒤의 자리 */
    var lay = function (el) { var y = 0; while (el && el !== ll) { y += el.offsetTop; el = el.offsetParent; } return y; };
    var base = ll.getBoundingClientRect().top + ll.clientTop - ll.scrollTop;
    w.OBP.reveal(ll, base + lay(head), base + lay(last) + last.offsetHeight, null, 280);
  }
  function tfAnim(b4) {   /* 펴고 접을 때: 아래 줄이 따라 움직이고 새 줄만 살짝 나타남(투명 · 위치만) */
    if (A.H.reduce) return; mvFlip(b4, "#oeDl [data-di]", ""); var n = 0;
    Array.prototype.forEach.call(d.querySelectorAll("#oeDl [data-di].oe-di"), function (el) { if (!(el.dataset.di in b4)) mv(el, [{ opacity: 0, transform: "translateY(-6px)" }, { opacity: 1, transform: "none" }], 240, { delay: Math.min(n++, 10) * 18, fill: "backwards" }); });
  }
  function markOff() { if (E && !E.ed) drawDocs(); }   /* 공개/비공개가 바뀌면 번호가 밀리니 목록을 다시(#355) */
  function offIc() { return '<span class="oe-offc" title="비공개 — RC에게 안 보여요">비공개</span>'; }
  function startEd(k, id) {
    E.ed = { k: k, id: id };
    rowRefresh(k, id, true);
  }
  /* 리모컨 지우기: 한 번 누르면 빨간 바탕 + 말풍선 → 3초 안에 한 번 더 */
  /* #361 지우기 = '삭제할까요?' 창(#350 ⑥ 창 모양 · [취소] 먼저 초점 · Esc/바깥 = 취소 · [삭제] 빨강) */
  function iga(t) { var c = String(t).charCodeAt(String(t).length - 1); return c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 ? "이" : "가"; }
  function josa(t) { var c = String(t).charCodeAt(String(t).length - 1); return c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 ? "을" : "를"; }
  function confirmDel(title, text, ok) {   /* #403 ④ 묻는 창 한 모양 */
    qDlg({ cls: "oe-del", icon: IC.bin, danger: true, title: esc(title), raw: true, desc: text, no: "취소", ok: "삭제", okIc: IC.bin, onOk: ok });
  }
  /* #402 ① · #403 ④ 묻는 창(폭 360 · 모서리 20 · 제목 18 · 설명 14 두 줄 · 버튼 아래 꽉 1 : 1.7 · 높이 46) */
  function qDlg(o) {
    var t = o.raw ? o.title : esc(o.title).replace(/&lt;br&gt;/g, "<br>");
    A.H.modal.show('<div class="oa-mw oe-q' + (o.cls ? ' ' + o.cls : '') + '"><h3 id="modalT">' + t + '</h3>' + (o.desc ? '<p>' + o.desc + '</p>' : '') + (o.body || '') +
      '<div class="bt"><button type="button" class="bb g rp" data-oqx>' + (o.noIc ? svg(o.noIc, 16, 2.2) : '') + o.no + '</button><button type="button" class="bb p rp' + (o.danger ? ' er' : '') + '" data-oqo' + (o.focusOk ? ' data-ok' : '') + '>' + (o.okIc ? svg(o.okIc, 16, 2.4) : '') + '<span class="ql">' + o.ok + '</span></button></div></div>', "");
    var mb = d.getElementById("modalBox"), cx = mb.querySelector("[data-oqx]"), ob = mb.querySelector("[data-oqo]");
    cx.addEventListener("click", function () { A.H.modal.close(); if (o.onNo) o.onNo(); });
    ob.addEventListener("click", function () { if (ob.disabled) return; A.H.modal.close(); if (o.onOk) o.onOk(); });
    if (o.wire) o.wire(mb, ob);
    setTimeout(function () { (o.focusOk ? ob : cx).focus(); }, 30);
    return mb;
  }
  function armDel(btn, key, msg) {
    if (E.arm && E.arm.key === key && Date.now() - E.arm.t < 3000) { E.arm = null; return true; }
    E.arm = { key: key, t: Date.now() }; btn.classList.add("arm"); var bub = btn.querySelector(".oe-bub"); if (bub) bub.textContent = msg || "한 번 더 누르면 지워져요";
    clearTimeout(E.armT); E.armT = setTimeout(function () { if (btn.isConnected) btn.classList.remove("arm"); if (E) E.arm = null; }, 3000);
    return false;
  }
  /* #572 [위로] [아래로] — 같은 단계끼리 자리만 바꾸는 게 아니라 하위 업무도 지나감:
     옆 형제가 있으면 그 밑으로(아래로 = 첫째 · 위로 = 마지막 · 하위가 없는 형제여도), 접혀 있거나 5단계를 넘으면 자리 바꿈, 형제가 더 없으면 위 업무 밖으로(아래로 = 바로 다음 · 위로 = 바로 위). 위로 + 아래로 = 제자리 */
  function moveDoc(x, dir) {
    var P = A.upOf(x), pid = P ? P.id : "", L0 = sibOf(x), to = L0[L0.indexOf(x) + dir], snap = A.posSnap(), into = false, ok;
    if (!to && !P) return; var b4 = mvRects("#oeDl [data-di]"); flush();
    if (to && !(A.kidsOf(to).length && A.isShut(E.team, "d:" + to.id)) && A.canPlace(x, x.gid, to.id)) { ok = A.place(x, x.gid, dir > 0 ? 1 : 0, to.id); into = true; if (ok !== false) A.setShut(E.team, "d:" + to.id, false); }   /* 하위가 없는 형제여도 그 밑으로(들어간 형제는 펼침) · 접힌 형제 · 5단계를 넘으면 통째로 지나감 */
    else if (to) ok = A.place(x, x.gid, A.sibs(x.gid, pid).indexOf(to) + 1, pid);
    else { var Q = A.upOf(P), qid = Q ? Q.id : ""; ok = A.place(x, x.gid, A.sibs(x.gid, qid).indexOf(P) + (dir > 0 ? 2 : 1), qid); into = true; }
    if (ok === false) return drawDocs();
    A.touch([x]); A.pushShape((into ? "세부 업무 옮기기 — " : "순서 — ") + (x.title || "")); keep();
    if (E.doc) { crumb(); refreshHeads(); drawThumbs(true); } drawDocs(); head();
    var ids = [x.id].concat(A.subOf(x).map(function (z) { return z.id; })), row = null;   /* 옮긴 줄(하위째)만 0.18초, 다른 줄은 바로 */
    ids.forEach(function (id) { var el = d.querySelector('#oeDl .oe-di[data-di="' + id + '"]'); if (!el) return; if (id === x.id) row = el; if (!(id in b4)) return; var dy = b4[id] - el.getBoundingClientRect().top; if (Math.abs(dy) >= 1) mv(el, [{ transform: "translateY(" + dy + "px)" }, { transform: "none" }], 180, { ease: "cubic-bezier(.16,1,.3,1)" }); });
    if (row) { var l = row.closest(".oe-dll"), q = row.getBoundingClientRect(), p = l && l.getBoundingClientRect(); if (p && (q.top < p.top + 8 || q.bottom > p.bottom - 8)) l.scrollTop += q.top - p.top - (p.height - q.height) / 2; }
    if (into) A.H.toastAct(A.moveMsg(x, snap), function () { var b5 = E ? mvRects("#oeDl [data-di]") : null; if (E) flush(); A.posBack(snap); if (E) moved(x, b5, "세부 업무 옮기기 되돌림 — "); else { A.pushShape("세부 업무 옮기기 되돌림"); if (w.OBAdmin) w.OBAdmin.redraw(); } }, 6000);
    var nb = d.querySelector('#oeMini [data-oe="d' + (dir < 0 ? "up" : "dn") + '"]:not([disabled])'); if (nb) nb.focus({ preventScroll: true });
  }
  function treeMoved(x, b4, snap) {
    for (var z = A.upOf(x); z; z = A.upOf(z)) A.setShut(E.team, "d:" + z.id, false); if (A.isShut(E.team, x.gid)) A.setShut(E.team, x.gid, false); moved(x, b4, "세부 업무 옮기기 — ");
    A.H.toastAct(A.moveMsg(x, snap), function () { var b5 = E ? mvRects("#oeDl [data-di]") : null; if (E) flush(); A.posBack(snap); if (E) moved(x, b5, "세부 업무 옮기기 되돌림 — "); else { A.pushShape("세부 업무 옮기기 되돌림"); if (w.OBAdmin) w.OBAdmin.redraw(); } }, 6000);
  }
  function moveGroup(g, dir) {
    var b4 = mvRects("#oeDl [data-gid], #oeDl [data-di]");
    A.sorted(A.M.groups).forEach(function (z, k) { z.order = k + 1; }); var gs = A.sorted(myGroups());
    var i = gs.indexOf(g), j = i + dir; if (j < 0 || j >= gs.length) return;
    var o = gs[j]; var t = g.order; g.order = o.order; o.order = t;
    A.touch(A.M.docs.filter(function (z) { return z.gid === g.id || z.gid === o.id; })); A.pushShape("업무 순서");
    if (E.doc) { refreshHeads(); drawThumbs(true); head(); } drawDocs(); mvFlip(b4, "#oeDl [data-gid], #oeDl [data-di]", g.id);
    var nb = d.querySelector('#oeMini [data-oe="g' + (dir < 0 ? "up" : "dn") + '"]:not([disabled])'); if (nb) nb.focus();
  }
  /* #356 업무 지우기 = 안의 (내 파트) 세부 업무도 같이 · 다른 파트 세부 업무가 있는 업무는 못 지움 */
  function gdocs(g) { return A.M.docs.filter(function (z) { return !z.cv && z.gid === g.id && z.team === E.team; }); }
  function gOther(g) { return A.M.docs.some(function (z) { return !z.cv && z.gid === g.id && z.team !== E.team; }); }
  function gdelMsg(g) { var n = gdocs(g).length; return n ? "안의 세부 업무 " + n + "개도 같이 지워져요 · 한 번 더 누르면 지워져요" : "한 번 더 누르면 지워져요"; }
  function delGroup(g) {
    if (gOther(g)) return A.H.toast("다른 파트 세부 업무가 있는 업무라서 지울 수 없어요");
    var ds = gdocs(g), cx = docById("w-" + g.id), hadCur = ds.indexOf(E.doc) > -1 || !!cx && E.doc === cx;
    if (cx) { if (E.doc === cx) { clearTimeout(E.drT); lockFree(); E.doc = null; } A.M.docs = A.M.docs.filter(function (z) { return z !== cx; }); A.forget(cx); if (A.draftDel) A.draftDel(cx); }   /* 표지도 같이 */
    A.M.docs = A.M.docs.filter(function (z) { return ds.indexOf(z) < 0; }); ds.forEach(function (x) { A.forget(x); });
    A.M.groups = A.M.groups.filter(function (z) { return z !== g; }); A.setShut(E.team, g.id, false); A.forgetGroup(g.id); A.pushShape("업무 지우기 — " + (g.name || ""));
    E.selG = null; A.H.toast("'" + (g.name || "업무") + "'" + (ds.length ? " 업무와 세부 업무 " + ds.length + "개를" : " 업무를") + " 지웠어요");
    if (hadCur) { var next = firstDoc(E.team); SV.st = "saved"; E.fresh = null; mount(next || null, next ? "swap" : ""); return; }
    drawDocs();
  }
  /* #339 ③ 세부 업무 줄을 끌어 순서 바꾸기 · 다른 업무 아래로 놓으면 업무가 바뀜 — 놓일 자리에 파란 선 */
  function firstDoc(team) { var out = null; A.sorted(A.M.groups).some(function (g) { out = A.docsIn(g.id).filter(function (z) { return z.team === team; })[0] || null; return !!out; }); return out; }
  function docDrag(e) {
    var row = e.target.closest && e.target.closest("#oeDl .oe-di"); if (!row || e.button !== 0 || e.pointerType === "touch" || E.ro && !E.doc) return;
    if (e.target.closest(".oe-rc,.oe-pen,.oe-sub,.oe-tf,input,.oe-isv") || row.classList.contains("ed") || (E.dq || "").trim()) return;
    var x = docById(row.dataset.di); if (!x) return; var snap = A.posSnap(), box = function () { return d.querySelector("#oeDl .oe-dll"); };
    /* #542 줄 가운데 = 그 줄의 하위로 · 줄 사이 = 그 자리(좌우로 단계) — 관리자 목록과 같은 부품 */
    A.treeDrag(e, { x: x, host: box, scr: box, sel: ".oe-dg[data-gid], .oe-di[data-di]", attr: "data-di", b: 56, st: 16, cancel: function () { E.dragJust = Date.now(); },
      expand: function (k, z) { if (z && !A.kidsOf(z).filter(function (q) { return q !== x; }).length || !A.isShut(E.team, k)) return false; A.setShut(E.team, k, false); drawDocs(); return true; },
      done: function (t, y1) {
        E.dragJust = Date.now(); var b4 = mvRects("#oeDl [data-di]"); if (y1 != null) b4[x.id] = y1; flush();
        if (!A.place(x, t.gid, t.n, t.pid)) return drawDocs();
        treeMoved(x, b4, snap);
      } });
  }
  function moved(x, b4, msg) {
    A.touch([x]); A.pushShape(msg + (x.title || "")); keep();
    if (E.doc) { crumb(); refreshHeads(); drawThumbs(true); head(); } drawDocs(); if (b4) mvFlip(b4, "#oeDl [data-di]", x.id);
  }
  function delDoc(x, now) {
    var row = d.querySelector('#oeDl .oe-di[data-di="' + x.id + '"]');
    if (!now && row && row.animate && !A.H.reduce) { A.subOf(x).forEach(function (z) { var r1 = d.querySelector('#oeDl .oe-di[data-di="' + z.id + '"]'); if (r1) mv(r1, [{ transform: "none", opacity: 1 }, { transform: "translateX(24px)", opacity: 0 }], 240, { fill: "forwards" }); }); row.style.overflow = "hidden"; row.animate([{ transform: "none", opacity: 1, height: row.offsetHeight + "px" }, { transform: "translateX(24px)", opacity: 0, height: "0px" }], { duration: 260, easing: "cubic-bezier(.4,0,1,1)", fill: "forwards" }).onfinish = function () { delDoc(x, true); }; return; }
    /* #506 ⑥ 하위가 있으면 같이 지움 · [되돌리기] 5초(자료실에 있던 것은 버전까지 그대로 다시) */
    var gid = x.gid, xs = [x].concat(A.subOf(x)), cur = xs.indexOf(E.doc) > -1, live = xs.some(function (z) { return A.isLive(z); }), team = E.team;
    var bk = A.dropDocs(xs), pr = Promise.resolve(live ? A.pushShape("세부 업무 지우기 — " + (x.title || "")) : A.save());
    var msg = "'" + (x.title || "세부 업무") + "'" + (xs.length > 1 ? " 업무와 하위 " + (xs.length - 1) + "개를" : josa(x.title || "업무")) + " 지웠어요";
    if (A.H.toastAct) A.H.toastAct(msg, function () { pr.then(function () { return A.undrop(bk); }).then(function (ok) { if (ok === false) return; A.H.toast("되돌렸어요"); if (E && E.team === team) { E.needDl = true; if (docById(x.id) && (!E.doc || cur)) switchTo(x); else { drawDocs(); if (E.doc) refreshHeads(); } } else if (w.OBAdmin && w.OBAdmin.redraw) w.OBAdmin.redraw(); }); }); else A.H.toast(msg);
    if (!cur) { drawDocs(); if (E.doc && E.doc.gid === gid) refreshHeads(); return; }
    var next = firstDoc(x.team);
    SV.st = "saved"; E.needDl = true;
    if (next) { E.fresh = null; mount(next, "swap"); } else { E.fresh = null; mount(null, ""); }
  }
  /* 이름(목록 칸)을 저장하면 머리 제목 · 1쪽 제목 · 목록이 같이 */
  function setTitle(v) {
    E.doc.title = v.trim(); A.touch([E.doc]); E.titleErr = false;
    crumb(); refreshHeads(); dirty(); head(); ancNow(); drawThumbs(true); reflowSoon();   /* #582 제목 줄 수가 바뀌면 글과 사진이 같이 */
  }
  function newDoc(team, gid, pid) {
    var gs = A.sorted(A.groupsFor ? A.groupsFor(team) : A.M.groups); gid = gid || (gs[0] && gs[0].id) || "";
    var t = A.now(), x = { id: A.uid("d"), gid: gid, no: 0, title: "", desc: "", team: team, owner: "", rank: "", tel: "", pages: [{ blocks: [], imgs: [] }], pub: "", created: t, createdBy: A.me(), edited: t, updated: t, editedBy: A.me(), log: [["add", A.me(), t]] };
    A.M.docs.push(x); if (gid) A.place(x, gid, 0, pid);
    return x;
  }
  /* 아무것도 안 쓴 채 떠난 새 세부 업무는 목록에 남기지 않음 */
  function dropBlank(x, dry) {
    if (!x || x.cv || A.isLive(x) || (x.title || "").trim() || ownersOf(x).length || (x.desc || "").trim()) return false;
    if ((x.pages || []).some(function (pg) { return (pg.blocks || []).length || realN(pg); })) return false;
    if (A.kidsOf(x).some(function (k) { return !dropBlank(k, true); })) return false;   /* #506 쓴 하위가 있으면 빈 것이 아님(하위도 빈 줄이면 같이 빈 것) */
    if (dry) return true;
    var gid = x.gid, up0 = A.upOf(x); A.M.docs = A.M.docs.filter(function (z) { return z !== x; }); A.renum(gid, up0 ? up0.id : "");
    return true;
  }
  /* #551 ① 이름 없는 새 줄: 편집 화면 안에서는 남겨 두고(누르면 다시 열림) 나갈 때만 지움 · 같은 자리에 이미 있으면 [+]는 그 줄을 엶 */
  function blankAt(team, gid, pid) { return A.M.docs.filter(function (x) { var u = A.upOf(x); return x.team === team && x.gid === gid && (u ? u.id : "") === (pid || "") && dropBlank(x, true); })[0] || null; }
  function addAt(team, gid, pid) {
    var old = blankAt(team, gid, pid), x = old || newDoc(team, gid, pid); E.needDl = true;
    if (x === E.doc) { nameFocus(); return; }
    switchTo(x, { fresh: true, isNew: !old });
  }
  function openWay(x) {   /* #553 지금 여는 줄까지의 길을 폄(다른 세부 업무로 옮길 때 · 이름을 적어야 할 때만) */
    var hit = false; if (x && A.isShut(E.team, x.gid)) { A.setShut(E.team, x.gid, false); hit = true; }
    for (var z = x && A.upOf(x); z; z = A.upOf(z)) if (A.isShut(E.team, "d:" + z.id)) { A.setShut(E.team, "d:" + z.id, false); hit = true; }
    return hit;
  }
  function nameFocus() { if (E && E.doc && openWay(E.doc)) drawDocs(); setTimeout(function () { var din = d.querySelector('#oeDl .oe-din[data-ed="d"]'); if (din) { din.focus(); din.scrollIntoView({ block: "nearest" }); } else if (E && E.doc) startEd("d", E.doc.id); }, 30); }
  function sweepBlank() {
    if (!E || !A || !A.M) return 0; var n = 0, hit = true;
    while (hit) { hit = false; A.M.docs.filter(function (x) { return x.team === E.team && !x._drAt && dropBlank(x, true) && !A.kidsOf(x).length; }).forEach(function (x) { if (dropBlank(x)) { n++; hit = true; } }); }
    if (n) A.save(); return n;
  }
  function switchTo(x, opt) {
    opt = opt || {}; if (!opt.fresh && dropBlank(x, true)) { opt.fresh = true; E.needDl = true; }   /* 이름 칸을 다시 그려 바로 쓰게 */
    var go = function () {
      var was = E.doc;
      if (opt.fresh) E.fresh = x.id; else if (E.fresh && E.fresh !== x.id) E.fresh = null;
      E.ed = null; E.selG = null; if (openWay(x)) E.needDl = true;
      mount(x, opt.isNew ? x.id : "swap");
      if (was && was !== x && A.settle) A.settle(was);   /* #551 ② 쪽 나누기만 달라졌으면 저장본 쪽 그대로(mount가 앞 세부 업무를 마지막으로 읽은 뒤에) */
    };
    if (E.doc === x) { if (opt.fresh && !E.swapT) nameFocus(); if (E.swapT) { clearTimeout(E.swapT); E.swapT = 0; var fa9 = E.fadeAn || [], fe9 = [d.getElementById("oePgs"), d.getElementById("oeTh")], fo9 = fa9.map(function (a, i) { return a && fe9[i] ? +getComputedStyle(fe9[i]).opacity : 1; }); E.fadeAn = null;
      fa9.forEach(function (a, i) { if (!a) return; a.cancel(); if (fe9[i] && fo9[i] < 0.98) mv(fe9[i], [{ opacity: fo9[i] }, { opacity: 1 }], 120, { ease: "ease" }); }); } return; }   /* #575 ② 옅어지던 진하기에서 다시 진해짐 */   /* #508 빨리 눌러 지금 것으로 돌아오면 바꾸기 취소 */
    clearTimeout(E.swapT);
    if (E.doc) { flush(); A.save(); }   /* #350 ⑤ 옮겨 다닐 때는 묻지 않음 — 고친 내용은 그대로 남고 노란 점 */
    /* #575 ② 옅어지는 중에 또 다른 세부 업무를 누름 — 가던 옅어짐을 그대로 두고(처음부터 다시 옅어지지 않음) 끝나면 마지막에 누른 것으로 */
    if (E.swapT && E.fadeAn && E.fadeAn[0] && E.fadeAn[0].playState !== "idle") { var left9 = 120 - (+E.fadeAn[0].currentTime || 0); E.swapT = setTimeout(function () { E.swapT = 0; go(); }, Math.max(0, Math.min(120, left9))); return; }
    var pg0 = E.doc && d.getElementById("oePgs"), th0 = d.getElementById("oeTh"), an0 = pg0 && mv(pg0, [{ opacity: 1 }, { opacity: 0 }], 120, { ease: EZO, fill: "forwards" });   /* #508 ② 쪽 나감 0.12(투명도만) → 들어옴 0.24 */
    E.fadeAn = [an0, th0 && mv(th0, [{ opacity: 1 }, { opacity: 0 }], 120, { ease: EZO, fill: "forwards" })];
    if (an0) { E.swapT = setTimeout(function () { E.swapT = 0; go(); }, 120); return; }
    go();
  }
  function crumb() {
    if (!E.doc) return;
    var t = A.teamOf(E.doc.team) || {}, g = A.groupOf(E.doc.gid) || {};
    if (isC()) { d.getElementById("oeCrumb").textContent = (t.name || "") + " ›"; d.getElementById("oeTt").textContent = g.name || ""; return; }
    d.getElementById("oeCrumb").textContent = (t.name || "") + " · " + (g.name || "") + " ›";
    d.getElementById("oeTt").textContent = E.doc.title || "";
  }

  /* ---------- #557 업무 표지 편집 — 업무 이름을 누르면 가운데가 표지. 자리는 자료실과 같은 계산(OBP.wcHtml), 그 위에 소개 글 칸 · 이름 연필 · 사진 도구만 얹음.
     저장 단위는 세부 업무와 같음(E.doc = 표지 한 줄 → dirty() · draftNow() · 업로드 · 버전 · 두 창 확인이 그대로 돎) ---------- */
  var WC = { tl: null, hid: 0, drag: null, sel: [], mq: false }, WCMAX = 150, WCN = 8;
  function isC(x) { x = x === undefined ? E && E.doc : x; return !!(x && x.cv); }
  function nmX(x) { return x && x.cv ? A.nmOf(x) : (x && x.title) || ""; }
  function selGrp() { return isC() ? grpById(E.doc.gid) : E && E.selG ? grpById(E.selG) : null; }
  function cov() { var c = E.doc.cover || (E.doc.cover = {}); if (c.desc == null) c.desc = ""; c.size = c.size || "auto"; c.pics = c.pics || []; return c; }
  function covRo() { return !!E.ro; }
  /* 누르는 중에 다시 그리면 눌린 것이 사라져 클릭이 안 먹음 → 손을 뗀 뒤에 */
  function covLater(anim) { clearTimeout(WC.lt); WC.lt = setTimeout(function go() { if (PTR) { WC.lt = setTimeout(go, 60); return; } if (E && isC()) covDraw(anim); }, 0); }
  function covRows(x) { return w.OBP.wcRows(A.docsIn(x.gid).filter(function (z) { return A.isLive(z) && z.pages && z.pages.length; }), A.M.docs); }
  function covOpen(gid) { var x = A.covOf(gid); if (!x) return; if (E.doc !== x && A.isShut(E.team, gid)) { A.setShut(E.team, gid, false); E.needDl = true; } switchTo(x); }
  function covCard() {
    return '<div class="oe-card oe-cvc" id="oeCvc"><div class="oe-cardh">' + svg('<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M9 8h6M9 12h6"/>', 17, 2.2) + '업무 표지</div><button type="button" class="ob-btn ob-b2 oe-cva" data-cva="add">' + svg(IC.img, 18, 2.2) + '<span>사진 추가</span></button>' +
      '<div class="oe-cvs" id="oeCvs"><span>사진 크기</span><div class="oe-tseg" role="group" aria-label="사진 크기">' + [["auto", "자동"], ["big", "크게"], ["small", "작게"]].map(function (z) { return '<button type="button" class="oe-sb" data-cva="' + z[0] + '" aria-pressed="false">' + z[1] + '</button>'; }).join("") + '</div></div></div>';
  }
  function covSync(L) {
    var c = d.getElementById("oeCvc"); if (!c) return; var v = cov(), n = v.pics.length, ro = covRo(), add = c.querySelector('[data-cva="add"]');
    add.disabled = ro || n >= WCN; add.title = n >= WCN ? "사진은 " + WCN + "장까지 넣을 수 있어요" : "사진 추가(끌어다 놓거나 붙여 넣어도 돼요)"; d.getElementById("oeCvs").hidden = !n;
    ["auto", "big", "small"].forEach(function (k) { var b = c.querySelector('[data-cva="' + k + '"]'), no = !!(L && !L.bigOk), off = k === "big" && no; b.setAttribute("aria-pressed", (v.size === "big" && no ? "small" : v.size) === k);   /* 크게로 저장돼 있어도 자리가 없으면 지금 보이는 대로 작게가 눌림 */ b.disabled = ro; b.classList.toggle("dim", !!off); b.setAttribute("aria-disabled", !!off); b.title = off ? "세부 업무가 많아 작게만 가능" : ""; });
  }
  function covPage() { return d.querySelector("#oePgs .oe-wc .cvf"); }
  function covRects() { var o = {}; Array.prototype.forEach.call(d.querySelectorAll("#oePgs .cvf .cvp, #oePgs .cvf [data-nm], #oePgs .cvf .cvr, #oePgs .cvf .ln"), function (e, i) { var k = e.dataset.img ? "i" + e.dataset.img : e.dataset.nm ? "n" + e.dataset.nm : (e.getAttribute("href") || "l" + e.className) + (e.classList.contains("ln") ? i : ""); o[k] = e.getBoundingClientRect(); }); return o; }
  function covDraw(anim) {
    var box = d.getElementById("oePgs"), x = E && E.doc; if (!box || !isC(x)) return;
    var c = cov(), g = A.groupOf(x.gid) || { name: "" }, b4 = anim && mvOk() && covPage() ? covRects() : null, ae = d.activeElement, foc = ae && ae.classList && ae.classList.contains("wcd") ? [ae.selectionStart, ae.selectionEnd] : null;
    if (WC.ti || d.querySelector("#oePgs .cvf [data-nm] input:focus")) return;   /* 이름 고치는 중엔 그대로 */
    if (w.OBP.wcFont) w.OBP.wcFont(g.name); covTlOff(true);
    var h = w.OBP.wcHtml({ g: g, team: (A.teamOf(x.team) || {}).name || "", cover: c, rows: covRows(x), root: "", ed: true }), L = h.lay, pg = covPage();
    if (!pg) { box.innerHTML = '<div class="oe-pw oe-wc" data-i="0"><div class="oe-pn"><b>업무 표지</b><em class="oe-pnro">보기만 하는 중</em></div><div class="oe-ps"><div class="ob-page"><div class="cvf"></div></div></div></div>'; pg = covPage(); }
    var last = L.T.L[L.T.L.length - 1], D = L.D;
    WC.dr = true;   /* 다시 그릴 때 글 칸이 사라지며 나는 blur는 '나감'이 아님(안 막으면 끝없이 다시 그림) */
    pg.innerHTML = h[0] + '<div class="a wcb" style="top:' + (D.y - 8) + 'px;height:' + (D.lh * D.L.length + 16) + 'px"><textarea class="wcd" maxlength="' + WCMAX + '" spellcheck="false" aria-label="업무 소개 글" placeholder="어떤 업무인지 적어 주세요" style="font-size:' + D.s + 'px;line-height:' + D.lh + 'px"' + (covRo() ? ' readonly' : '') + '>' + esc(c.desc) + '</textarea><span class="ct"></span></div>' +
      '<button type="button" class="a wpen" data-cva="name" aria-label="업무 이름 고치기" title="업무 이름 고치기" style="top:' + (100 + L.T.lh * (L.T.L.length - 1) + (L.T.lh - 34) / 2 + 2) + 'px">' + svg(IC.pen, 18, 2.2) + '</button><div class="a wcs" id="wcS" hidden></div>';
    WC.dr = false; if ((E.k || 1) < .8) { var pz = pg.querySelector(".wpen"); if (pz) { pz.style.transformOrigin = "0 50%"; pz.style.transform = "scale(" + Math.min(2, 1 / E.k).toFixed(2) + ")"; } } var te = pg.querySelectorAll(".ti"), lt = te[te.length - 1], pen = pg.querySelector(".wpen"); if (lt) pen.style.left = Math.min(PW - 40, lt.offsetLeft + lt.offsetWidth + 16) + "px";
    Array.prototype.forEach.call(pg.querySelectorAll("a.cvr"), function (a) { a.setAttribute("tabindex", "-1"); });
    sizePages(); fillEd(pg); covSync(L); WC.L = L;
    var ta = pg.querySelector(".wcd"); covTa(ta); if (foc) { ta.focus({ preventScroll: true }); try { ta.setSelectionRange(foc[0], foc[1]); } catch (e) {} covCt(ta); }
    ta.addEventListener("focus", function () { covCt(ta); });
    ta.addEventListener("input", function () { covDesc(ta); }); ta.addEventListener("compositionstart", function () { E.comp = true; }); ta.addEventListener("compositionend", function () { if (E) E.comp = false; });
    ta.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.isComposing && (ta.value.match(/\n/g) || []).length >= 5) e.preventDefault(); if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); ta.blur(); } });
    ta.addEventListener("blur", function () { if (WC.dr || !E || !isC() || E.doc !== x || d.activeElement === ta) return; var v = ta.value.replace(/[ \t]+$/gm, "").replace(/\s+$/, ""); if (v !== cov().desc) { cov().desc = v; covCh(); } commit(); covLater(true); });   /* 다 쓰고 나갈 때 사진 자리가 맞춰짐 */
    if (b4) covFlip(b4); covSelDraw(!!b4);
  }
  function covFlip(b4) {   /* 자리가 바뀐 것만 0.28초(위치 · 크기 · 투명도만) */
    var af = covRects(), k = E.k || 1; Array.prototype.forEach.call(d.querySelectorAll("#oePgs .cvf .cvp, #oePgs .cvf [data-nm], #oePgs .cvf .cvr, #oePgs .cvf .ln"), function (e, i) {
      var key = e.dataset.img ? "i" + e.dataset.img : e.dataset.nm ? "n" + e.dataset.nm : (e.getAttribute("href") || "l" + e.className) + (e.classList.contains("ln") ? i : ""), a = b4[key], b = af[key]; if (!b) return;
      if (!a) { mv(e, [{ opacity: 0 }, { opacity: 1 }], 280); return; } var dx = (a.left - b.left) / k, dy = (a.top - b.top) / k, sx = e.dataset.img ? a.width / (b.width || 1) : 1; if (Math.abs(dx) < .5 && Math.abs(dy) < .5 && Math.abs(sx - 1) < .005) return;
      e.style.transformOrigin = "0 0"; mv(e, [{ transform: "translate(" + dx.toFixed(1) + "px," + dy.toFixed(1) + "px) scale(" + sx.toFixed(4) + ")" }, { transform: "none" }], 280);
    });
  }
  function covTa(ta) { var b = ta.parentNode; ta.style.height = "0px"; var hh = Math.max(ta.scrollHeight, parseFloat(ta.style.lineHeight) || 32); ta.style.height = hh + "px"; b.style.height = (hh + 16) + "px"; }
  function covCt(ta) { var c = ta.parentNode.querySelector(".ct"); if (c) c.textContent = ta.value.length + " / " + WCMAX; }
  function covDesc(ta) {
    if (E.ro) return; var v = ta.value; if ((v.match(/\n/g) || []).length > 5) { var at = ta.selectionStart, p = v.split("\n"); v = p.slice(0, 6).join("\n") + (p.length > 6 ? " " + p.slice(6).join(" ") : ""); ta.value = v; try { ta.setSelectionRange(at, at); } catch (e) {} }   /* 붙여 넣은 글의 줄 바꿈은 5번까지 */
    cov().desc = v; covTa(ta); covCt(ta); covCh(); commitSoon();
  }
  function covCh() { A.touch([E.doc]); dirty(); }   /* 고침 = 노란 점 · 자동 저장 */
  function covDone() { covCh(); commit(); covDraw(true); }
  function covSnap() { E.srcs = E.srcs || {}; var c = cov(); return JSON.stringify({ cv: { desc: c.desc, size: c.size, pics: c.pics.map(function (m) { var o = {}; for (var k in m) o[k] = m[k]; if (o.src) { E.srcs[o.id] = o.src; o.src = "#"; } return o; }) } }); }
  function covBack(s) {
    var o = JSON.parse(s).cv, foc = d.activeElement && d.activeElement.classList.contains("wcd"); o.pics.forEach(function (m) { if (m.src === "#") m.src = (E.srcs || {})[m.id]; }); E.doc.cover = o; covCh();
    if (foc) { var ta0 = d.querySelector("#oePgs .wcd"); if (ta0) { ta0.value = o.desc; } } covDraw(true); undoBtns();
    if (foc) { var t1 = d.querySelector("#oePgs .wcd"); if (t1) { t1.focus({ preventScroll: true }); t1.setSelectionRange(t1.value.length, t1.value.length); } }
  }
  /* 이름: 제목 옆 연필 → 그 자리에서 고침. 넘치면 두 줄로 · Enter / 바깥 = 저장 · Esc = 취소 */
  function covName() {
    if (E.ro || WC.ti) return; var pg = covPage(), g = grpById(E.doc.gid); if (!pg || !g) return;
    var ti = d.createElement("textarea"); ti.className = "a ti wct"; ti.rows = 1; ti.maxLength = 40; ti.value = g.name || ""; ti.setAttribute("aria-label", "업무 이름"); ti.spellcheck = false;
    pg.querySelectorAll(".ti").forEach(function (e) { e.style.visibility = "hidden"; }); pg.querySelector(".wpen").hidden = true; pg.appendChild(ti); WC.ti = ti;
    var fit = function () { var T = w.OBP.wcName(ti.value || " "); ti.style.cssText = "left:" + (56 + T.L[0].x) + "px;top:100px;width:" + (T.L.length > 1 ? 690 : 720) + "px;font-size:" + T.s + "px;line-height:" + T.lh + "px;letter-spacing:" + T.ls + "em;height:" + T.lh * T.L.length + "px"; var L0 = WC.L.T, dy = T.lh * T.L.length - L0.lh * L0.L.length, wb = pg.querySelector(".wcb"); if (wb) wb.style.transform = dy > 0 ? "translateY(" + dy + "px)" : ""; };   /* 두 줄이 되면 소개 글을 그만큼 내려 겹치지 않게 */
    var end = function (ok) {
      if (WC.ti !== ti) return; var v = ti.value.replace(/\s+/g, " ").trim(); WC.ti = null; ti.remove(); if (!E || !isC()) return;
      if (ok && v && v !== g.name) { if (myGroups().some(function (z) { return z !== g && z.name === v; })) A.H.toast("같은 이름의 업무가 있어요"); else grpRename(g, v); }
      covDraw(true);
    };
    fit(); ti.addEventListener("input", function () { if (/\n/.test(ti.value)) ti.value = ti.value.replace(/\n/g, " "); fit(); });
    ti.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); end(true); } else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); end(false); } });
    ti.addEventListener("blur", function () { end(true); }); ti.focus({ preventScroll: true }); ti.select();
  }
  function grpRename(g, v) { g.name = v; A.touch(A.M.docs.filter(function (z) { return z.gid === g.id && !z.cv; })); A.pushShape("업무 이름 — " + v); rowRefresh("g", g.id); if (E.doc) { crumb(); refreshHeads(); drawThumbs(true); head(); } }
  function covM(id) { return cov().pics.filter(function (m) { return m.id === id; })[0]; }
  /* 사진 도구: 230 넘으면 글자 버튼 · 160 ~ 230은 아이콘만(글자가 사진 밖으로 넘쳐서) · 160보다 작으면 [⋯] 하나 */
  var WTB = [["rep", "바꾸기", '<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5"/><path d="M20 4v4.5h-4.5M20 12a8 8 0 0 1-13.7 5.6L4 15.5"/><path d="M4 20v-4.5h4.5"/>'], ["crop", "자르기", '<path d="M7 2v15h15M2 7h15v15"/>'], ["link", "링크", '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'], ["del", "빼기", '<path d="M6 6l12 12M18 6L6 18"/>']];
  function covTl(el, menu) {
    if (!el || covRo() || WC.drag || WC.mq || WC.sel.length > 1) return; clearTimeout(WC.hid); var pg = covPage(), id = el.dataset.img, zz = (E.k || 1) < .8 ? 1 / E.k : 1, s = el.offsetWidth / zz, big = s >= 230, mid = s >= 160;
    if (WC.tl && WC.tl.id === id && WC.tl.menu === !!menu) return; covTlOff(true);
    var S = d.getElementById("wcS"); S.hidden = false; S.style.cssText = "left:" + el.style.left + ";top:" + el.style.top + ";width:" + el.style.width + ";height:" + el.style.height;
    var t = d.createElement("div"); t.className = "a wtl" + (big ? "" : mid ? " ic" : menu ? " mn" : " ic"); t.setAttribute("role", "toolbar"); t.setAttribute("aria-label", "사진 도구"); var lk = !!w.OBP.linkOf(covM(id));
    t.innerHTML = !mid && !menu ? '<button type="button" class="i" data-cvp="more" aria-label="사진 도구" title="사진 도구">' + svg('<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>', 16, 2.6) + '</button>'
      : WTB.map(function (z) { return '<button type="button" class="' + (z[0] === "del" ? "i dg" : big || menu ? "" : "i") + (z[0] === "link" && lk ? " on" : "") + '" data-cvp="' + z[0] + '" title="' + z[1] + '" aria-label="' + z[1] + '">' + (z[0] === "del" || !(big || menu) ? svg(z[2], 16, 2.3) + (menu ? "빼기" : "") : z[1]) + '</button>'; }).join("");
    pg.appendChild(t); var pad = big ? 12 : 8; if (zz > 1) { t.style.transformOrigin = "0 0"; t.style.transform = "scale(" + zz.toFixed(3) + ")"; } /* 좁은 화면은 쪽이 작아지므로 단추만 원래 크기로 */ t.style.left = Math.min(PW - 8 - t.offsetWidth * zz, parseFloat(el.style.left) + pad) + "px"; t.style.top = (parseFloat(el.style.top) + pad) + "px"; WC.tl = { id: id, el: t, menu: !!menu };
  }
  function covTlOff(now) { clearTimeout(WC.hid); if (!now) { WC.hid = setTimeout(function () { covTlOff(true); covSelDraw(); }, 160); return; } if (WC.tl) { WC.tl.el.remove(); WC.tl = null; } var S = d.getElementById("wcS"); if (S) S.hidden = true; }
  function covPick(multi, cb) { var f = d.createElement("input"); f.type = "file"; f.accept = "image/*"; f.multiple = !!multi; f.onchange = function () { if (f.files && f.files.length) cb(Array.prototype.slice.call(f.files)); }; f.click(); }
  function covAdd(files, repId) {
    if (!E || !isC() || E.ro) return; files = files.filter(function (f) { return /^image\//.test(f.type); }); if (!files.length) { A.H.toast("사진 파일(jpg · png · webp · gif)만 넣을 수 있어요"); return; }
    var x = E.doc, room = repId ? 1 : WCN - cov().pics.length, over = files.length > room; if (room < 1) { A.H.toast("사진은 " + WCN + "장까지 넣을 수 있어요"); return; } files = files.slice(0, room); var got = [];
    files.reduce(function (p, f) { return p.then(function () { return shrink(f, 1400); }).then(function (r) {
      if (!E || E.doc !== x) return; var m = { id: A.uid("i"), src: r.src, w: r.w, h: r.h, name: "" }, old = repId && covM(repId); if (A.keepOrig) A.keepOrig(m.id, f);
      if (old) { m.name = old.name || ""; if (old.link) m.link = old.link; cov().pics.splice(cov().pics.indexOf(old), 1, m); } else cov().pics.push(m); got.push(m);
    }).catch(function () { A.H.toast("'" + f.name + "' 사진을 열지 못했어요"); }); }, Promise.resolve()).then(function () {
      if (!E || E.doc !== x || !got.length) return; covDone(); if (over) A.H.toast("사진은 " + WCN + "장까지 넣을 수 있어요");
      if (got.length === 1 && Math.abs(got[0].w / got[0].h - 1) > .01) covCrop(got[0].id);   /* 정사각형이 아니면 1:1 자르기 창(여러 장은 가운데로 자르고 나중에) */
    });
  }
  function covEdge(im) {   /* 사진 가장자리 색(전체 보이기에서 남는 자리) */
    try { var c = d.createElement("canvas"); c.width = c.height = 24; var x = c.getContext("2d", { willReadFrequently: true }); x.fillStyle = "#fff"; x.fillRect(0, 0, 24, 24); x.drawImage(im, 0, 0, 24, 24); var q = x.getImageData(0, 0, 24, 24).data, s = [0, 0, 0], n = 0, wide = im.naturalWidth > im.naturalHeight;
      for (var i = 0; i < 24; i++) [0, 23].forEach(function (e) { var k = (wide ? e * 24 + i : i * 24 + e) * 4; s[0] += q[k]; s[1] += q[k + 1]; s[2] += q[k + 2]; n++; }); return "#" + s.map(function (v) { return ("0" + Math.round(v / n).toString(16)).slice(-2); }).join(""); } catch (e) { return "#ffffff"; }
  }
  function covCrop(id) {
    var m = covM(id), u = m && (m.src || w.OBP.IMGURL[m.id]); if (!m || !u || E.ro) return; var x = E.doc, S = 300, z = 1, cx = .5, cy = .5, fit = !!m.fit, iw = 1, ih = 1, bs = 1, im = new Image();
    var mb = qDlg({ cls: "oe-wcc", title: "정사각형으로 자르기", desc: "사진을 끌어 보일 곳을 맞춰 주세요.", body: '<div class="wst" id="wcSt" tabindex="0" aria-label="사진 — 끌어서 옮기기"><i></i></div><div class="wzr"><button type="button" class="wft" data-wft aria-pressed="false">전체 보이기</button><input type="range" min="100" max="400" value="100" aria-label="확대"><span class="wzv">100%</span></div>', no: "취소", ok: "자르기", okIc: IC.ok, focusOk: true,
      onOk: function () {
        if (!E || E.doc !== x || !covM(id)) return; var m1 = covM(id); delete m1.crop; delete m1.fit; delete m1.bg;
        if (fit) { m1.fit = 1; m1.bg = covEdge(im); } else { var r = reg(); if (r.w < .999 || r.h < .999) m1.crop = { x: +r.x.toFixed(4), y: +r.y.toFixed(4), w: +r.w.toFixed(4), h: +r.h.toFixed(4) }; } covDone();
      } });
    var st = mb.querySelector("#wcSt"), rg = mb.querySelector("input[type=range]"), fb = mb.querySelector("[data-wft]"), zv = mb.querySelector(".wzv");
    function reg() { var W = S / (iw * bs * z), H0 = S / (ih * bs * z); cx = Math.max(W / 2, Math.min(1 - W / 2, cx)); cy = Math.max(H0 / 2, Math.min(1 - H0 / 2, cy)); return { x: cx - W / 2, y: cy - H0 / 2, w: W, h: H0 }; }
    function draw() {
      var k; if (fit) { k = Math.min(S / iw, S / ih); im.style.cssText = "width:" + iw * k + "px;height:" + ih * k + "px;left:" + (S - iw * k) / 2 + "px;top:" + (S - ih * k) / 2 + "px"; st.style.backgroundColor = covEdge(im); }
      else { var r = reg(); k = bs * z; im.style.cssText = "width:" + iw * k + "px;height:" + ih * k + "px;left:" + (-r.x * iw * k) + "px;top:" + (-r.y * ih * k) + "px"; st.style.backgroundColor = ""; }
      fb.setAttribute("aria-pressed", fit); rg.disabled = fit; rg.value = Math.round(z * 100); zv.textContent = Math.round(z * 100) + "%"; st.classList.toggle("fit", fit);
    }
    im.onload = function () { iw = im.naturalWidth; ih = im.naturalHeight; bs = Math.max(S / iw, S / ih); var c = m.crop; if (c && c.w) { cx = c.x + c.w / 2; cy = c.y + c.h / 2; z = Math.max(1, Math.min(4, S / (iw * bs * c.w))); } st.insertBefore(im, st.firstChild); draw(); }; im.draggable = false; im.alt = ""; im.src = u;
    rg.addEventListener("input", function () { z = rg.value / 100; draw(); }); fb.addEventListener("click", function () { fit = !fit; draw(); });
    st.addEventListener("wheel", function (e) { e.preventDefault(); if (fit) return; z = Math.max(1, Math.min(4, z * (e.deltaY < 0 ? 1.08 : .926))); draw(); }, { passive: false });
    st.addEventListener("pointerdown", function (e) { if (fit || e.button) return; e.preventDefault(); st.focus({ preventScroll: true }); st.setPointerCapture(e.pointerId); var x0 = e.clientX, y0 = e.clientY, a = cx, b = cy, k = bs * z; st.classList.add("mv");
      function mvv(v) { cx = a - (v.clientX - x0) / (iw * k); cy = b - (v.clientY - y0) / (ih * k); draw(); } function up() { st.classList.remove("mv"); st.removeEventListener("pointermove", mvv); st.removeEventListener("pointerup", up); st.removeEventListener("pointercancel", up); }
      st.addEventListener("pointermove", mvv); st.addEventListener("pointerup", up); st.addEventListener("pointercancel", up); });
    st.addEventListener("keydown", function (e) { var D = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!D || fit) return; e.preventDefault(); cx += D[0] * .02; cy += D[1] * .02; draw(); });
  }
  /* #562 표지 사진 고르기 — WC.sel = 고른 사진 id. 한 장 = 테두리 + 도구가 남음 · 두 장부터 = 테두리 + 'N장 선택됨 · 빼기' 막대. 화면에만 있고 저장 · 미리 보기 · 인쇄에는 없음 */
  function covSel(ids) { WC.sel = covRo() ? [] : cov().pics.map(function (m) { return m.id; }).filter(function (id) { return ids.indexOf(id) > -1; }); covTlOff(true); covSelDraw(); }
  function covSelClr() { if (WC.sel.length) covSel([]); }
  function covPicEl(id) { return d.querySelector('#oePgs .cvf .cvp[data-img="' + id + '"]'); }
  function covSelDraw(fade) {
    var pg = covPage(); if (!pg) return; Array.prototype.forEach.call(pg.querySelectorAll(".wcx,.wtl.ms"), function (e) { e.remove(); });
    if (!WC.sel.length) return; if (covRo()) { WC.sel = []; return; } WC.sel = WC.sel.filter(function (id) { return covM(id) && covPicEl(id); }); var els = WC.sel.map(covPicEl); if (!els.length) return;
    els.forEach(function (el) { var b = d.createElement("div"); b.className = "a wcs wcx"; b.style.cssText = "left:" + el.style.left + ";top:" + el.style.top + ";width:" + el.style.width + ";height:" + el.style.height; pg.appendChild(b); if (fade) mv(b, [{ opacity: 0 }, { opacity: 0, offset: .6 }, { opacity: 1 }], 300); });
    if (WC.mq || WC.drag) return;
    if (els.length === 1) { if (!WC.tl) covTl(els[0], covSm(els[0])); return; }
    var zz = (E.k || 1) < .8 ? 1 / E.k : 1, t = d.createElement("div"); t.className = "a wtl ms"; t.setAttribute("role", "toolbar"); t.setAttribute("aria-label", "고른 사진"); t.innerHTML = '<span>' + els.length + '장 선택됨</span><button type="button" class="dg" data-cvp="dels" title="빼기 (Delete)">' + svg('<path d="M6 6l12 12M18 6L6 18"/>', 14, 2.2) + '빼기</button>';
    pg.appendChild(t); if (zz > 1) { t.style.transformOrigin = "0 0"; t.style.transform = "scale(" + zz.toFixed(3) + ")"; } t.style.left = Math.min(PW - 8 - t.offsetWidth * zz, parseFloat(els[0].style.left) + 8) + "px"; t.style.top = (parseFloat(els[0].style.top) + 8) + "px";
  }
  function covSm(p) { return p.offsetWidth * Math.min(1, (E.k || 1) < .8 ? E.k : 1) < 160; }
  function covIn(t) { return !!(t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || ""))); }
  function covKey(e) {   /* 고른 사진이 있을 때만: Delete · Backspace = 빼기, Esc = 풀기, Ctrl+A = 모두. 글 칸에서는 글자만 */
    if (!isC() || !WC.sel.length || E.ro || e.isComposing || covIn(e.target) || covIn(d.activeElement) || d.querySelector("#modal:not([hidden]), .oe-pv")) return false;
    var mod = e.ctrlKey || e.metaKey, pop = d.getElementById("oePop"); if (pop && !pop.hidden && pop.contains(e.target)) return false;
    if (!mod && !e.altKey && (e.key === "Delete" || e.key === "Backspace")) covDel(WC.sel.slice());
    else if (!mod && e.key === "Escape") covSelClr();
    else if (mod && !e.altKey && !e.shiftKey && (e.code === "KeyA" || /^a$/i.test(e.key))) covSel(cov().pics.map(function (m) { return m.id; }));
    else return false;
    e.preventDefault(); e.stopImmediatePropagation(); return true;
  }
  /* 빈 곳에서 끌면 네모 — 화면 좌표로 견주므로 확대와 상관없이 마우스와 맞음 · 조금이라도 닿은 사진이 끄는 동안 바로 골라짐 */
  function covMq(e) {
    if (e.button || E.ro || e.pointerType === "touch" || WC.ti) return; var t = e.target, no = ".cvp,[data-nm],.wpen,.wtl,.wct,.oe-twb,button,input" + (e.altKey ? "" : ",.ti,.wcb,.cvr"); if (t.closest(no)) return;
    var cv = d.getElementById("oeCv"); if (!cv) return; if (e.altKey) e.preventDefault();
    var x0 = e.clientX, y0 = e.clientY, s0 = w.scrollY, on = false, last = null, raf = 0, box = null, base = e.ctrlKey || e.metaKey ? WC.sel.slice() : [], key = "";
    function upd() {
      var ya = y0 - (w.scrollY - s0), l = Math.min(x0, last.clientX), r = Math.max(x0, last.clientX), tp = Math.min(ya, last.clientY), b = Math.max(ya, last.clientY), c = cv.getBoundingClientRect();
      box.style.cssText = "left:" + (l - c.left) + "px;top:" + (tp - c.top) + "px;width:" + (r - l) + "px;height:" + (b - tp) + "px";
      var ids = base.slice(); Array.prototype.forEach.call(d.querySelectorAll("#oePgs .cvf .cvp"), function (p) { var q = p.getBoundingClientRect(); if (q.left <= r && q.right >= l && q.top <= b && q.bottom >= tp && ids.indexOf(p.dataset.img) < 0) ids.push(p.dataset.img); });
      var k2 = ids.slice().sort().join(); if (k2 !== key) { key = k2; covSel(ids); }
    }
    function edge() { raf = 0; if (!on || !last) return; var v = last.clientY < 90 ? -14 : last.clientY > innerHeight - 40 ? 14 : 0; if (v) { var y = w.scrollY; w.scrollBy(0, v); if (w.scrollY !== y) { upd(); raf = requestAnimationFrame(edge); } } }
    function mvv(v) {
      if (!E || !isC()) return up(); last = v; if (!on) { if (Math.abs(v.clientX - x0) <= 4 && Math.abs(v.clientY - y0) <= 4) return; on = true; WC.mq = true; key = WC.sel.slice().sort().join(); covTlOff(true); d.body.classList.add("oe-msing"); var ae = d.activeElement; if (ae && covIn(ae)) ae.blur(); box = d.createElement("div"); box.className = "oe-mq oe-cmq"; cv.appendChild(box); if (!base.length) covSelClr(); key = base.slice().sort().join(); covSelDraw(); }
      v.preventDefault(); var sl = w.getSelection(); if (sl && sl.rangeCount) sl.removeAllRanges(); upd(); if (!raf) raf = requestAnimationFrame(edge);
    }
    function up() {
      w.removeEventListener("pointermove", mvv); w.removeEventListener("pointerup", up); w.removeEventListener("pointercancel", up); if (raf) cancelAnimationFrame(raf); if (!on) return; on = false; WC.mq = false; if (box) box.remove(); d.body.classList.remove("oe-msing"); if (!E) return; E.dragJust = Date.now(); if (isC()) covSelDraw();
    }
    w.addEventListener("pointermove", mvv); w.addEventListener("pointerup", up); w.addEventListener("pointercancel", up);
  }
  /* 빼기: 여러 장도 저장 · 되돌리기 한 번 · [되돌리기]는 원래 순서 자리로 */
  function covDel(ids) {
    ids = [].concat(ids); var x = E.doc, P = cov().pics, out = []; if (E.ro) return; P.forEach(function (m, i) { if (ids.indexOf(m.id) > -1) out.push({ at: i, m: m }); }); if (!out.length) return;
    WC.sel = []; E.doc.cover.pics = P.filter(function (m) { return ids.indexOf(m.id) < 0; }); covDone();
    if (A.H.toastAct) A.H.toastAct(out.length > 1 ? "사진 " + out.length + "장을 뺐어요" : "사진을 뺐어요", function () { if (!E || E.doc !== x || E.ro) return; var n = 0; out.forEach(function (o) { if (covM(o.m.id) || cov().pics.length >= WCN) return; cov().pics.splice(Math.min(o.at, cov().pics.length), 0, o.m); n++; }); if (n) covDone(); }, 6000);
  }
  function covAct(k, id) {
    if (k === "dels") return covDel(WC.sel.slice());
    var el = d.querySelector('#oePgs .cvp[data-img="' + id + '"]'), m = covM(id); if (!m) return;
    if (k === "more") { covTl(el, true); return; } covTlOff(true);
    if (k === "rep") covPick(false, function (fs) { covAdd(fs, id); }); else if (k === "crop") covCrop(id); else if (k === "del") covDel(id);
    else if (k === "link") linkPop(null, null, { m: m, el: el, set: function (h) { if (!E || !isC() || !covM(id)) return; if (h) covM(id).link = h; else delete covM(id).link; covDone(); A.H.toast(h ? "링크를 넣었어요" : "링크를 뺐어요"); } });
  }
  function covNm(lb) { covSelClr();   /* 사진 이름: 이름표를 누르면 그 자리에서 */
    if (E.ro || lb.querySelector("input")) return; var id = lb.dataset.nm, m = covM(id); if (!m) return; covTlOff(true);
    lb.innerHTML = '<input maxlength="40" aria-label="사진 이름" placeholder="이름" spellcheck="false">'; lb.classList.add("on"); var i = lb.firstChild, done = false; i.value = m.name || "";
    if (lb.classList.contains("nm")) lb.style.width = Math.max(120, Math.min(parseFloat(lb.style.maxWidth) || 200, 200)) + "px";
    var end = function (ok) { if (done) return; done = true; if (d.activeElement === i) i.blur(); var v = i.value.replace(/\s+/g, " ").trim(); if (!E || !isC() || !covM(id)) return; if (ok && v !== (covM(id).name || "")) { covM(id).name = v; covCh(); commit(); } covLater(); };
    i.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); end(true); } else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); end(false); } }); i.addEventListener("blur", function () { if (!WC.dr) end(true); }); i.focus({ preventScroll: true }); i.select();
  }
  /* 끌어서 순서 바꾸기 */
  function covDrag(e, el) {
    if (e.button || E.ro || e.pointerType === "touch") return; var id = el.dataset.img, x0 = e.clientX, y0 = e.clientY, on = false, to = null, lab = d.querySelector('#oePgs .cvf [data-nm="' + id + '"]'); e.preventDefault();
    var mvv = function (v) {
      var dx = v.clientX - x0, dy = v.clientY - y0; if (!on) { if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return; on = true; WC.drag = id; covSel([]); el.classList.add("lift"); if (lab) lab.style.visibility = "hidden"; }
      var k = E.k || 1; el.style.transform = "translate(" + dx / k + "px," + dy / k + "px) scale(.94)"; var hit = null;
      Array.prototype.forEach.call(d.querySelectorAll("#oePgs .cvf .cvp"), function (q) { if (q === el) return; var r = q.getBoundingClientRect(), in1 = v.clientX >= r.left && v.clientX <= r.right && v.clientY >= r.top && v.clientY <= r.bottom; q.classList.toggle("dropb", in1); if (in1) hit = q; }); to = hit && hit.dataset.img;
    }, up = function () {
      w.removeEventListener("pointermove", mvv); w.removeEventListener("pointerup", up); w.removeEventListener("pointercancel", up); WC.drag = null; if (!on || !E || !isC()) return; E.dragJust = Date.now();
      var P = cov().pics, i = P.indexOf(covM(id)), j = to ? P.indexOf(covM(to)) : -1; if (j > -1 && i > -1 && i !== j) { var m = P.splice(i, 1)[0]; P.splice(j, 0, m); covCh(); commit(); } var b4 = covRects(); covDraw(); if (mvOk()) covFlip(b4);
    };
    w.addEventListener("pointermove", mvv); w.addEventListener("pointerup", up); w.addEventListener("pointercancel", up);
  }
  function covWire(ed) {
    ed.addEventListener("pointerover", function (e) { if (!isC() || e.pointerType === "touch" || !e.target.closest) return; if (e.target.closest(".wtl")) { clearTimeout(WC.hid); return; } var p = e.target.closest("#oePgs .cvf .cvp"); if (p) covTl(p); else if (WC.tl && !(WC.sel.length === 1 && WC.tl.id === WC.sel[0]) && !e.target.closest("#oePgs .cvf [data-nm]")) covTlOff(); });
    ed.addEventListener("pointerdown", function (e) { if (!isC() || !e.target.closest || !e.target.closest("#oeCv")) return; e.stopImmediatePropagation(); var p = e.target.closest("#oePgs .cvf .cvp"); if (p) covDrag(e, p); else covMq(e); }, true);   /* 쪽 편집용 네모 고르기 · 사진 끌기는 표지에서 안 켜짐 */
    ed.addEventListener("click", function (e) {
      if (!isC() || !e.target.closest) return; var t = e.target, a = t.closest("#oePgs .cvf a"); if (a) e.preventDefault();   /* 편집 화면에선 목록 · 링크로 옮겨 가지 않음 */
      var b = t.closest("[data-cva]"); if (b) { e.stopPropagation(); if (b.disabled) return; var k = b.dataset.cva; if (k === "add") return covPick(true, function (fs) { covAdd(fs); }); if (k === "name") return covName(); if (E.ro || b.getAttribute("aria-disabled") === "true" && k === "big") { if (!E.ro) A.H.toast("세부 업무가 많아 작게만 가능"); return; } if (cov().size !== k) { cov().size = k; covDone(); } return; }
      var q = t.closest("[data-cvp]"); if (q) { e.stopPropagation(); return covAct(q.dataset.cvp, WC.tl && WC.tl.id); }
      if (E.dragJust && Date.now() - E.dragJust < 300) return; var n = t.closest("#oePgs .cvf [data-nm]"); if (n) { e.stopPropagation(); return covNm(n); }
      var p = t.closest("#oePgs .cvf .cvp"); if (p) {
        e.stopPropagation(); if (E.ro) return; var ae = d.activeElement; if (covIn(ae) && ae !== p) ae.blur(); var id = p.dataset.img, has = WC.sel.indexOf(id) > -1;
        if (e.ctrlKey || e.metaKey) covSel(has ? WC.sel.filter(function (z) { return z !== id; }) : WC.sel.concat(id)); else if (e.shiftKey) covSel(WC.sel.concat(id)); else covSel([id]);
        return;
      }
      if (t.closest("#oeCv") && !t.closest(".wtl")) { covTlOff(true); if (!e.ctrlKey && !e.metaKey) covSelClr(); if (t.closest("#oePgs .oe-wc") && !t.closest(".wcb,.wct")) e.stopPropagation(); }
    }, true);
    var df = function (e) { return e.dataTransfer && Array.prototype.some.call(e.dataTransfer.items || [], function (it) { return it.kind === "file"; }); }, off = function () { ed.querySelectorAll(".wdrop,.dropb").forEach(function (z) { z.classList.remove("wdrop", "dropb"); }); };
    ed.addEventListener("dragover", function (e) { if (!isC() || !df(e)) return; e.preventDefault(); e.stopPropagation(); off(); if (E.ro) return; var p = e.target.closest && e.target.closest("#oePgs .cvf .cvp"), pg = e.target.closest && e.target.closest("#oePgs .oe-ps"); if (p) p.classList.add("dropb"); else if (pg) pg.classList.add("wdrop"); e.dataTransfer.dropEffect = p || pg ? "copy" : "none"; }, true);
    ed.addEventListener("dragleave", function (e) { if (isC() && (!e.relatedTarget || !ed.contains(e.relatedTarget))) off(); });
    ed.addEventListener("drop", function (e) { if (!isC()) return; var fs = Array.prototype.slice.call((e.dataTransfer && e.dataTransfer.files) || []); if (!fs.length) return; e.preventDefault(); e.stopPropagation(); off(); var p = e.target.closest && e.target.closest("#oePgs .cvf .cvp"); if (p) covAdd(fs.slice(0, 1), p.dataset.img); else if (e.target.closest && e.target.closest("#oePgs")) covAdd(fs); }, true);
  }
  d.addEventListener("paste", function (e) { if (msClipOk(e)) { e.preventDefault(); e.stopImmediatePropagation(); msPaste(); } }, true);   /* #586 ⑥ 복사 · 잘라낸 사진 묶음 붙여넣기(글 커서가 없어 body가 받는 붙여넣기도) */
  d.addEventListener("paste", function (e) { if (!E || !isC() || E.ro || d.querySelector("#modalBox .oa-mw") || !(e.target && e.target.closest && (e.target === d.body || e.target.closest("#obEd")))) return; var fs = Array.prototype.filter.call((e.clipboardData && e.clipboardData.files) || [], function (f) { return /^image\//.test(f.type); }); if (!fs.length) return; e.preventDefault(); e.stopPropagation(); covAdd(fs); }, true);
  w.addEventListener("ob-wcfont", function () { if (E && isC() && !WC.ti && !(d.activeElement && d.activeElement.classList.contains("wcd"))) covDraw(); });

  /* ---------- 1쪽 머리에서 바로(#339 ④ ⑤ ⑥) ---------- */
  var DESC_PH = "한 줄 설명을 적어 주세요";
  /* #353 ① ② 고칠 수 있는 곳 = 연필 칩(1쪽 제목 · 한 줄 설명 · 담당자 칸) — 편집 화면에서만 */
  function decorate(page) {
    var dt = page.querySelector(".ob-dt"); if (!dt) return;   /* 1쪽만 */
    if (!E.doc.title) dt.innerHTML = '<span class="oe-hint">세부 업무 이름</span>';
    dt.classList.add("oe-ped", "oe-ptl"); 
    dt.insertAdjacentHTML("beforeend", pcHtml("t"));
    /* #549 ③ 이름이 정해지면 제목 옆 연필 칩만 버튼(글자는 그냥 글자 — 골라서 복사할 수 있음) · 이름이 없을 때는 제목 전체 */
    var tb = E.doc.title ? dt.querySelector(".oe-pc") : dt; dt.classList.toggle("oe-named", !!E.doc.title);
    if (tb) { tb.dataset.oe = "title"; tb.tabIndex = 0; tb.setAttribute("role", "button"); tb.setAttribute("aria-label", "세부 업무 이름 고치기"); tb.title = "이름 고치기"; tb.removeAttribute("aria-hidden"); }
    var dd = page.querySelector(".ob-dd"); if (dd && dd.classList.contains("ob-dde")) { dd.remove(); dd = null; }   /* 빈 자리(#604) 대신 안내 글 */
    if (!dd) { dt.insertAdjacentHTML("afterend", '<div class="ob-dd oe-ped oe-hint" data-oe="desc" title="눌러서 한 줄 설명 적기">' + DESC_PH + '</div>'); dd = page.querySelector(".ob-dd"); }
    else { dd.classList.add("oe-ped"); dd.dataset.oe = "desc"; dd.title = "눌러서 한 줄 설명 고치기"; }
    dd.insertAdjacentHTML("beforeend", pcHtml());
    var vs = page.querySelectorAll(".ob-dinfo .v");
    if (vs[0]) vs[0].insertAdjacentHTML("beforeend", '<i class="oe-tlk" title="내 파트로 정해져요 · 소희수 프로만 바꿀 수 있어요">' + svg(IC.lock, 12, 2.4) + '</i>');
    if (vs[1]) {
      var o = vs[1]; o.classList.add("oe-own"); o.dataset.oe = "own"; o.setAttribute("role", "button"); o.tabIndex = 0; o.title = "눌러서 담당자 고르기";
      if (!ownersOf(E.doc).length) o.innerHTML = '<span class="oe-hint">담당자를 입력해주세요</span>';
      if (E.ownErr && !ownersOf(E.doc).length) o.classList.add("oe-err");
      o.insertAdjacentHTML("beforeend", pcHtml("o"));
    }
  }
  function descEdit(el) {
    if (el.isContentEditable) return;
    var pc0 = el.querySelector(".oe-pc"); if (pc0) pc0.remove();
    if (el.classList.contains("oe-hint")) { el.classList.remove("oe-hint"); el.textContent = ""; }
    el.contentEditable = "true"; el.classList.add("oe-on"); el.focus();
    var r = d.createRange(); r.selectNodeContents(el); r.collapse(false); var s = w.getSelection(); s.removeAllRanges(); s.addRange(r);
    el.oninput = function () { var v = el.textContent.replace(/\s+/g, " ").trim(); if (v === (E.doc.desc || "")) return; E.doc.desc = v; A.touch([E.doc]); dirty(); head(); ancNow(); drawThumbs(true); reflowSoon(); };   /* #582 쪽 머리 줄 수가 바뀌어 글이 움직이면 사진도 같이 */
    el.onkeydown = function (e) { if ((e.key === "Enter" && !e.isComposing) || e.key === "Escape") { e.preventDefault(); el.blur(); } };
    el.onpaste = function (e) { e.preventDefault(); var t = ((e.clipboardData && e.clipboardData.getData("text/plain")) || "").replace(/\s+/g, " "); d.execCommand("insertText", false, t); };
    el.onblur = function () {
      el.contentEditable = "false"; el.classList.remove("oe-on"); el.oninput = el.onkeydown = el.onpaste = el.onblur = null;
      if (!E || !E.doc) return;
      if (!E.doc.desc) { el.classList.add("oe-hint"); el.textContent = DESC_PH; } else el.textContent = E.doc.desc;
      el.insertAdjacentHTML("beforeend", pcHtml());
    };
  }
  /* #353 ① 1쪽 제목에서 바로 이름 고치기(목록 이름 칸과 같은 저장: Enter/떠나면 저장 · Esc = 그대로 · 비우면 원래 이름) */
  function titleEdit(el) {
    if (el.isContentEditable) return;
    var orig = E.doc.title || "", pc0 = el.querySelector(".oe-pc"); if (pc0) pc0.remove();
    if (!orig) el.textContent = "";
    el.contentEditable = "true"; el.classList.add("oe-on"); el.focus();
    var r = d.createRange(); r.selectNodeContents(el); if (!orig) r.collapse(false);   /* 이름이 모두 골라진 채 */ var s = w.getSelection(); s.removeAllRanges(); s.addRange(r);
    var esc0 = false;
    el.onkeydown = function (e) { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); el.blur(); } else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); esc0 = true; el.blur(); } };
    el.onpaste = function (e) { e.preventDefault(); var t = ((e.clipboardData && e.clipboardData.getData("text/plain")) || "").replace(/\s+/g, " "); d.execCommand("insertText", false, t); };
    el.onblur = function () {
      el.contentEditable = "false"; el.classList.remove("oe-on"); el.onkeydown = el.onpaste = el.onblur = null;
      if (!E || !E.doc) return;
      var v = esc0 ? orig : el.textContent.replace(/\s+/g, " ").trim(), x = E.doc;
      if (v && v !== orig) { setTitle(v); rowRefresh("d", x.id); if (A.isLive(x)) A.pushTitle(x).then(function () { if (E) { saveSync(); dotsSync(); head(); } }); }
      else refreshHeads();
    };
  }
  /* #338 · #339 ④ · #352 담당자(최대 10명): 1쪽 표 담당자 칸 = 고른 사람 칩 + 뒤에 입력 칸 → 자동 목록은 body 위 맨 위 층(칸 오른쪽 끝에 맞춤 · 너비 350 · 최대 320 · 아래가 좁으면 위로).
     칩 × = 빼기 · 빈 칸 Backspace = 마지막 칩 빼기 · 칩 끌기 = 순서 바꾸기 · 10명이 차면 입력 칸 대신 흐린 글 */
  var OMAX = 10, OW = null;
  function ownersOf(x) { return w.OBP.owners(x); }
  function chipsHtml() {
    var os = ownersOf(E.doc);
    return os.map(function (o, i) { return '<span class="oe-chip" data-ci="' + i + '" title="끌어서 순서 바꾸기"><b>' + esc(o.name) + (o.rank ? ' ' + esc(o.rank) : '') + '</b><button type="button" data-cx="' + i + '" aria-label="' + esc(o.name) + ' 빼기" tabindex="-1">' + svg(IC.x, 12, 2.8) + '</button></span>'; }).join("") +
      (os.length >= OMAX ? '<span class="oe-cfull">담당자는 10명까지 등록 가능합니다.</span>' : '<input class="oe-pin2" id="oeOwnIn" value="" placeholder="' + '이름을 입력하세요' + '" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="false" aria-autocomplete="list" aria-controls="oeAcl" aria-label="담당자 이름">');
  }
  function ownEdit(cell) {
    if (OW) return;
    cell.classList.remove("oe-err"); E.ownErr = false;
    cell.innerHTML = '<div class="oe-chips">' + chipsHtml() + '</div>';
    var box = d.createElement("div");
    box.className = "oe-acl"; box.id = "oeAcl"; box.setAttribute("role", "listbox"); box.hidden = true; d.body.appendChild(box);
    OW = { cell: cell, inp: null, box: box, list: [], on: 0, man: false };
    var me = OW;
    function wireInp() {
      var inp = cell.querySelector("#oeOwnIn"); me.inp = inp;
      if (!inp) { var cf = cell.querySelector(".oe-chips"); cf.tabIndex = -1; cf.focus({ preventScroll: true }); return; }
      inp.focus({ preventScroll: true });
      inp.addEventListener("input", function () { me.man = false; show(); });
      inp.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") { if (!me.list.length) return; e.preventDefault(); me.on = (me.on + (e.key === "ArrowDown" ? 1 : me.list.length - 1)) % me.list.length; paintOn(); }
        else if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); if (me.list.length && !box.hidden) pick(me.on); else if (inp.value.trim()) settle(); else ownDone(); }
        else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); ownDone(); }
        else if (e.key === "Backspace" && !inp.value && !e.isComposing) { var os = ownersOf(E.doc); if (os.length) { e.preventDefault(); setOwners(os.slice(0, -1)); redraw(); } }
        else if (e.key === "Tab") { if (inp.value.trim()) { settle(); if (OW === me && (me.man || !box.hidden)) e.preventDefault(); } else ownDone(); }
      });
      inp.addEventListener("blur", function () { setTimeout(function () { if (OW === me && !me.hold && !me.tel && !box.contains(d.activeElement) && !cell.contains(d.activeElement)) { if (me.inp && me.inp.value.trim()) settle(); else if (!me.man) ownDone(); } }, 0); });
    }
    function redraw() { var cb = cell.querySelector(".oe-chips"); cb.innerHTML = chipsHtml(); box.hidden = true; box.innerHTML = ""; me.mrk = me.mtel = ""; me.list = []; me.man = false; wireInp(); reflowSoon(); }
    me.redraw = redraw; me.manOk = function () { return manOk(true); };
    wireInp();
    A.people().then(function () { if (OW === me && me.inp && d.activeElement === me.inp && me.inp.value.trim()) show(); }, function () { if (OW === me) me.noList = true; });
    A.roster().then(function () { if (OW === me && !box.hidden && !me.man) show(); });
    cell.addEventListener("click", function (e) { if (OW !== me) return; var x = e.target.closest("[data-cx]"); if (x) { e.stopPropagation(); var os = ownersOf(E.doc).slice(); os.splice(+x.dataset.cx, 1); setOwners(os); redraw(); return; } if (me.inp && !e.target.closest(".oe-chip")) me.inp.focus(); });
    cell.addEventListener("pointerdown", chipDrag);
    box.addEventListener("mousedown", function (e) { if (!e.target.closest("input,select")) e.preventDefault(); });
    box.addEventListener("click", function (e) {
      var te = e.target.closest("[data-tedit]"); if (te) { e.stopPropagation(); return telEdit(+te.dataset.tedit); }
      if (e.target.closest("[data-tsave]")) { e.stopPropagation(); return telSave(); }
      if (e.target.closest(".oe-tin")) return;
      var b = e.target.closest("[data-pi]"); if (b) return pick(+b.dataset.pi); if (e.target.closest("[data-mok]")) manOk(); if (e.target.closest("[data-mx]")) ownDone(); });
    w.addEventListener("scroll", ownPlace, true); w.addEventListener("resize", ownPlace); d.addEventListener("mousedown", ownOutside, true);
    function paintOn() { box.querySelectorAll("[data-pi]").forEach(function (b, i) { b.classList.toggle("on", i === me.on); b.setAttribute("aria-selected", i === me.on); if (i === me.on) b.scrollIntoView({ block: "nearest" }); }); }
    function has(p) { return ownersOf(E.doc).some(function (o) { return o.name === p.name && (o.tel || "") === (p.tel || ""); }); }
    function show() {
      var inp = me.inp; if (!inp) return;
      var q = inp.value.trim(), P = A.peopleNow(); me.list = []; me.on = 0;
      if (!q) { box.hidden = true; inp.setAttribute("aria-expanded", "false"); return; }
      if (!P) { if (me.noList) { manShow(); return open(); } box.innerHTML = '<span class="hint">담당자 목록을 불러오는 중…</span>'; return open(); }
      var a = P.filter(function (p) { return p.name.indexOf(q) === 0; }), b = P.filter(function (p) { return p.name.indexOf(q) > 0; });
      me.list = a.concat(b).filter(function (p) { return !has(p) || (A.isMe && A.isMe(p)); }).slice(0, 20);   /* #427 나는 이미 담당자여도 목록에 나옴(번호 고치기) — 고르면 아무 일 없음 */
      var dup = {}, twin = false; me.list.forEach(function (p) { if (dup[p.name]) twin = true; dup[p.name] = 1; });
      if (!me.list.length) { manShow(); return open(); }   /* #436 ① 목록에 없는 이름 — Enter를 기다리지 않고 그 자리에 바로 직급 · 전화 칸 */
      var anyMe = me.list.some(function (p) { return A.isMe && A.isMe(p); }); box.classList.toggle("has-me", anyMe);   /* #455 ② 내 줄이 있으면 모든 줄에 [수정] 자리 74px — 번호가 같은 세로줄 */
      manKeep(); box.innerHTML = (me.list.length ? me.list.map(function (p, i) {
        var k = p.name.indexOf(q), nm = esc(p.name.slice(0, k)) + '<mark>' + esc(p.name.slice(k, k + q.length)) + '</mark>' + esc(p.name.slice(k + q.length));
        var mine = A.isMe && A.isMe(p), tg = mine ? 'div' : 'button';   /* #427 로그인한 나 자신의 줄에만 [✎ 수정] — 번호 칸이 입력 칸으로 바뀌어야 해서 버튼 대신 div */
        return '<' + tg + (mine ? ' tabindex="-1"' : ' type="button"') + ' role="option" data-pi="' + i + '" class="' + (i === 0 ? 'on' : '') + (mine ? ' oe-ome' : '') + '" aria-selected="' + (i === 0) + '"><span class="nm"><span class="n1">' + nm + '<span class="rk">' + esc(p.rank) + '</span></span>' + A.partHtml(p.name, p.tel).replace(/>\[([^\]]*)\]</, ">$1<") + '</span><span class="tel">' + esc(p.tel) + '</span>' +   /* #455 ① 이름 · 직급 / 파트(대괄호 없음) 두 줄 + 오른쪽 번호 */
          (mine ? '<span class="oe-tedit" role="button" tabindex="-1" data-tedit="' + i + '" title="내 전화번호 고치기">' + svg(IC.pen, 12, 2.6) + '수정</span>' : '') + '</' + tg + '>';
      }).join("") : '') + (me.list.length ? '<span class="ft">담당자는 10명까지 등록 가능합니다.</span>' : '');   /* #423 ⑫ 다른 작은 설명 글 없앰 */
      open();
    }
    function open() { box.hidden = false; if (me.inp) me.inp.setAttribute("aria-expanded", "true"); ownPlace(); }
    /* #427 내 전화번호 고치기: [수정] → 번호 칸이 입력 칸(지금 번호 · 전체 선택) + [저장] · Enter = 저장 · Esc = 취소 → 묻는 창 → 내 정보에 저장 */
    function telRow(i) { return box.querySelector('[data-pi="' + i + '"]'); }
    function telEdit(i) {
      var p = me.list[i], row = telRow(i); if (!p || !row) return; me.tel = { i: i, p: p };
      var tc = row.querySelector(".tel"), tb = row.querySelector(".oe-tedit");
      tc.outerHTML = '<span class="oe-tin"><input class="k-in" id="oeTelIn" value="' + esc(p.tel) + '" inputmode="tel" autocomplete="off" aria-label="내 전화번호"></span>';   /* #455 ③ 번호 자리에 입력 칸 · [수정] 자리에 [저장] */
      if (tb) tb.outerHTML = '<button type="button" class="ob-btn ob-b1 oe-tsv" data-tsave>저장</button>';
      row.insertAdjacentHTML("afterend", '<p class="oe-terr" id="oeTelErr" hidden>전화번호를 확인해 주세요.</p>');
      var ti = row.querySelector("#oeTelIn"); ti.focus(); ti.select();
      ti.addEventListener("input", function () { var v = ti.value.replace(/[^\d-]/g, ""); if (v !== ti.value) ti.value = v; var er = d.getElementById("oeTelErr"); if (er) er.hidden = true; ti.classList.remove("bad"); });
      ti.addEventListener("keydown", function (e) { e.stopPropagation(); if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); telSave(); } else if (e.key === "Escape") { e.preventDefault(); telBack(); } });
    }
    function telNorm(v) { var n = String(v || "").replace(/\D/g, ""); if (/^02\d{7,8}$/.test(n)) return "02-" + n.slice(2, n.length - 4) + "-" + n.slice(-4); if (/^0\d{9,10}$/.test(n)) return n.slice(0, 3) + "-" + n.slice(3, n.length - 4) + "-" + n.slice(-4); return ""; }
    function telBack(done) { var t = me.tel; me.tel = null; show(); if (t && me.inp) { me.inp.focus({ preventScroll: true }); } if (done && t) { var i = me.list.indexOf(t.p), row = telRow(i); if (row) { var tc = row.querySelector(".tel"); tc.classList.add("oe-tnew"); row.insertAdjacentHTML("afterend", '<p class="oe-tok" id="oeTelOk">' + svg(IC.ok || '<path d="M5 12.5l4.5 4.5L19 7.5"/>', 13, 2.8) + '전화번호를 바꿨어요.</p>'); setTimeout(function () { var o = d.getElementById("oeTelOk"); if (o) { o.classList.add("out"); setTimeout(function () { if (o.isConnected) o.remove(); }, 200); } }, 2000); } } }
    function telSave() {
      var t = me.tel, ti = d.getElementById("oeTelIn"); if (!t || !ti) return;
      var nv = telNorm(ti.value), er = d.getElementById("oeTelErr");
      if (!nv) { if (er) er.hidden = false; ti.classList.add("bad"); ti.focus(); return; }
      if (nv === t.p.tel) { telBack(); return; }
      me.hold = true;   /* 묻는 창이 떠 있는 동안 담당자 목록이 닫히지 않게 */
      qDlg({ title: "전화번호를 수정하시겠습니까?", desc: esc(t.p.tel) + ' → <b>' + esc(nv) + '</b><br>담당자로 나오는 모든 곳에 이 번호가 나와요.', no: "취소", ok: "수정", focusOk: true,
        onNo: function () { me.hold = false; var x = d.getElementById("oeTelIn"); if (x) { x.focus(); x.select(); } },
        onOk: function () {
          A.setMyTel(t.p, nv).then(function () { me.hold = false; refreshHeads(); if (OW !== me) return; telBack(true); },
            function (e) { me.hold = false; A.H.toast(e && e.message === "notoken" ? "저장소에 연결되지 않아 바꾸지 못했어요" : e && e.busy ? "다른 업로드와 겹침 · 잠시 뒤 다시 시도" : "전화번호를 바꾸지 못했어요. 인터넷 연결을 확인하고 다시 해 주세요"); var x = d.getElementById("oeTelIn"); if (x) x.focus(); });
        } });
    }
    function add(o) { var os = ownersOf(E.doc).slice(); if (os.length >= OMAX || has(o)) return; os.push(o); setOwners(os); redraw(); }
    function pick(i) { var p = me.list[i]; if (!p) return; add({ name: p.name, rank: p.rank, tel: p.tel }); }
    function settle() {   /* 칸을 떠날 때 · Enter: 목록에 딱 한 명이면 그 사람 · 동명이인은 고르게 · 없으면 직급 · 전화 칸 */
      if (OW !== me || me.man || !me.inp) return;
      var q = me.inp.value.trim(), P = A.peopleNow() || [];
      if (!q) return;
      var hit = P.filter(function (p) { return p.name === q && !has(p); });
      if (hit.length === 1) return add({ name: q, rank: hit[0].rank, tel: hit[0].tel });
      if (hit.length > 1) { me.inp.focus(); show(); return; }
      me.man = true;   /* 칸을 떠남 · Enter — 직급 · 전화 칸이 이미 떠 있으면 전화 칸으로 */
      if (!box.querySelector("#oeOwnTel")) manShow();
      open(); var t = box.querySelector("#oeOwnTel"); if (manOk(true)) return; t.focus();
    }
    /* #436 ① 보드 OB-Editor-States 담당자 ③: 주황 한 줄 + [직급 ▾] [02-0000-0000] — 조작 설명 없음. Enter = 넣기 · 바깥을 누르면 번호가 맞을 때 넣음 */
    function manKeep() { var rk = box.querySelector("#oeOwnRk"), t = box.querySelector("#oeOwnTel"); if (rk) me.mrk = rk.value; if (t) me.mtel = t.value; }
    function manShow() {
      manKeep();
      box.innerHTML = '<div class="oe-man"><p class="w">' + (me.noList ? '담당자 목록을 불러오지 못했어요. ' : '') + '목록에 없는 이름이에요. 직급과 전화번호를 입력해 주세요.</p><div class="g"><select class="k-in k-sel" id="oeOwnRk" aria-label="직급">' + A.RANKS.map(function (r) { return '<option' + (r === (me.mrk || "프로") ? ' selected' : '') + '>' + r + '</option>'; }).join("") + '</select>' +
        '<input class="k-in" id="oeOwnTel" placeholder="02-0000-0000" inputmode="tel" autocomplete="off" aria-label="전화번호" value="' + esc(me.mtel || "") + '"></div><p class="e" id="oeOwnTe" hidden></p></div>';
      var t = box.querySelector("#oeOwnTel");
      t.addEventListener("input", function () { var v = t.value.replace(/[^\d-]/g, ""); if (v !== t.value) t.value = v; me.mtel = v; t.classList.remove("bad"); box.querySelector("#oeOwnTe").hidden = true; });
      box.querySelector("#oeOwnRk").addEventListener("change", function (e) { me.mrk = e.target.value; });
      t.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); manOk(); } if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); me.man = false; box.hidden = true; if (me.inp) me.inp.focus(); } });
    }
    function manOk(quiet) {
      var t = box.querySelector("#oeOwnTel"); if (!t) return false; var n = t.value.replace(/\D/g, ""), m = box.querySelector("#oeOwnTe");
      if (/^02\d{7,8}$/.test(n)) n = n.slice(2);   /* 02부터 다 적어도 */
      if (n.length === 4) n = "2174" + n;
      var tel = n.length === 7 || n.length === 8 ? "02-" + n.slice(0, n.length - 4) + "-" + n.slice(-4) : "";
      if (!tel) { if (quiet) return false; t.classList.add("bad"); m.hidden = false; m.textContent = n ? "번호 4자리(예: 2309) 또는 8자리(예: 21742309)로 적어 주세요." : "전화번호를 적어 주세요."; t.focus(); return false; }
      me.mrk = me.mtel = ""; add({ name: me.inp ? me.inp.value.trim() : "", rank: box.querySelector("#oeOwnRk").value, tel: tel }); return true;
    }
  }
  /* 칩 끌기 = 순서 바꾸기(놓을 자리 앞 칩 왼쪽에 파란 세로선) */
  function chipDrag(e) {
    var chip = e.target.closest && e.target.closest(".oe-chip"); if (!chip || e.button !== 0 || e.target.closest("[data-cx]") || !OW) return;
    var wrap = chip.parentNode, from = +chip.dataset.ci, x0 = e.clientX, y0 = e.clientY, on = false, to = from;
    e.preventDefault();
    function mv(ev) {
      if (!on) { if (Math.abs(ev.clientX - x0) < 5 && Math.abs(ev.clientY - y0) < 5) return; on = true; chip.classList.add("lift"); d.body.classList.add("oe-thdrag"); }
      var cs = Array.prototype.slice.call(wrap.querySelectorAll(".oe-chip")); to = cs.length;
      cs.forEach(function (c) { c.classList.remove("dropb"); });
      for (var k = 0; k < cs.length; k++) { var r = cs[k].getBoundingClientRect(); if (ev.clientY < r.bottom && (ev.clientY < r.top || ev.clientX < r.left + r.width / 2)) { to = k; break; } }
      if (cs[to] && cs[to] !== chip) cs[to].classList.add("dropb");
    }
    function up() {
      w.removeEventListener("pointermove", mv); w.removeEventListener("pointerup", up); w.removeEventListener("pointercancel", up);
      d.body.classList.remove("oe-thdrag"); chip.classList.remove("lift"); wrap.querySelectorAll(".dropb").forEach(function (c) { c.classList.remove("dropb"); });
      if (!on) { if (OW && OW.inp) OW.inp.focus(); return; }
      var os = ownersOf(E.doc).slice(), o = os.splice(from, 1)[0]; if (to > from) to--; os.splice(to, 0, o);
      if (to !== from) { setOwners(os); } if (OW && OW.redraw) OW.redraw();
    }
    w.addEventListener("pointermove", mv); w.addEventListener("pointerup", up); w.addEventListener("pointercancel", up);
  }
  function ownPlace() {
    if (!OW || OW.box.hidden) return;
    var r = OW.cell.getBoundingClientRect(), b = OW.box, W = Math.min(350, innerWidth - 16), hb = Math.min(b.scrollHeight, 320);
    b.style.width = W + "px"; b.style.left = Math.max(8, Math.min(r.right - W, innerWidth - W - 8)) + "px";
    var below = innerHeight - r.bottom - 12, above = r.top - 12;
    b.style.top = (below < hb && above > below ? Math.max(8, r.top - 6 - hb) : r.bottom + 6) + "px";
  }
  function ownOutside(e) { if (!OW) return; if (OW.hold || (e.target.closest && e.target.closest("#modalBox, .modal"))) return; if (OW.box.contains(e.target) || OW.cell.contains(e.target)) return; if (OW.tel) OW.tel = null; var me = OW; setTimeout(function () { if (OW !== me) return; if (me.manOk && me.manOk()) { ownDone(); return; } if (me.man || !me.inp || !me.inp.value.trim()) ownDone(); else me.inp.blur(); }, 0); }   /* #436 ① 번호가 맞게 적혀 있으면 넣고 닫음 */
  function ownDone() {
    if (!OW) return; var me = OW; OW = null;
    me.box.remove(); w.removeEventListener("scroll", ownPlace, true); w.removeEventListener("resize", ownPlace); d.removeEventListener("mousedown", ownOutside, true);
    if (E && E.doc) refreshHeads();
  }
  /* 담당자 목록 저장: owners(순서) + 첫 사람은 예전 칸(owner · rank · tel)에도 — 예전 화면 · 검색이 그대로 읽게 */
  function setOwners(list) {
    var x = E.doc, os = (list || []).filter(function (o) { return o && o.name; }).slice(0, OMAX).map(function (o) { return { name: o.name, rank: o.rank || "", tel: o.tel || "" }; });
    if (JSON.stringify(os) === JSON.stringify(ownersOf(x))) return;
    x.owners = os; x.owner = os[0] ? os[0].name : ""; x.rank = os[0] ? os[0].rank : ""; x.tel = os[0] ? os[0].tel : ""; if (A.logAdd) A.logAdd(x, "own");   /* #514 */
    A.touch([x]); dirty(); head(); drawThumbs(true);
  }

  /* ---------- 미리 보기(#319 ① — 자료실 화면 그대로, PC · 휴대폰) ---------- */
  /* peek = 보기만(#348 ③ 대표 [👁 보기]) — [저장] 버튼 없음 · 닫으면 버튼으로 */
  var PEEK = "";
  function preview(peek) {
    var x = peek ? peek.doc : E.doc;
    var go = function () {
      var ov = d.createElement("div"); ov.className = "oe-pv"; ov.id = "oePv"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", "미리 보기");
      var src = "index.html?o=" + encodeURIComponent(x.id) + "&obpv=1";
      ov.innerHTML = '<div class="oe-pvh"><span class="oe-pvi">' + svg(IC.eye, 20, 2.2) + '</span><span class="oe-pvt"><b>미리 보기</b><span>' + esc(nmX(x)) + '</span></span>' +
        '<div class="oe-seg" role="tablist"><button type="button" role="tab" class="on" aria-selected="true" data-pvm="pc">' + svg(IC.pc, 16, 2.2) + 'PC</button><button type="button" role="tab" aria-selected="false" data-pvm="ph">' + svg(IC.ph, 16, 2.2) + '휴대폰</button></div>' +
        '<span class="oe-pvb"><span class="oe-pvesc" aria-hidden="true">Esc 닫기</span><button type="button" class="ob-btn oe-pvx" data-pvx>' + svg(IC.back, 17, 2.5) + (peek ? '닫기' : '편집으로') + '</button>' + (peek ? '' : '<button type="button" class="ob-btn ob-b1" data-pvpub>' + svg(IC.up, 17, 2.6) + '업로드</button>') + '</span></div>' +
        '<div class="oe-pvs"><div class="oe-pvf pc" id="oePvF"><div class="oe-pvwin"><iframe title="자료실 미리 보기" id="oePvI" src="' + src + '"></iframe></div></div></div>' +
        '';
      d.body.appendChild(ov); d.body.classList.add("oe-pvon");
      var fr = ov.querySelector("#oePvF"), ifr = ov.querySelector("iframe"), btn = peek ? peek.btn : d.querySelector('[data-oe="pv"]');
      /* #324 ⑬ 버튼 자리에서 창이 커지며 화면을 덮음 0.5초 · 닫으면 버튼으로 0.32초 */
      function fromBtn() { var r = btn && btn.getBoundingClientRect(); if (!r || !r.width) return null; var vw = innerWidth, vh = innerHeight; return "translate(" + (r.left + r.width / 2 - vw / 2) + "px," + (r.top + r.height / 2 - vh / 2) + "px) scale(" + Math.max(.05, r.width / vw) + "," + Math.max(.03, r.height / vh) + ")"; }
      var t0 = fromBtn(); if (t0 && !A.H.reduce && ov.animate) ov.animate([{ transform: t0, opacity: 0, borderRadius: "40px" }, { transform: "none", opacity: 1, borderRadius: "0px" }], { duration: 500, easing: "cubic-bezier(.16,1,.3,1)" });
      /* #495 최대한 크게 — PC 틀 = 남는 자리 꽉(#530 여백 0), 안 화면 너비 1280 이상이면 실제 크기(1배, 글자 선명) · 좁으면 1280을 줄임(위 왼쪽 기준).
         휴대폰 틀 = 위아래 꽉, 390 : 844 비율로 너비 따라감(최대 1.4배). 창 크기 바꾸면 바로 다시 */
      function fit() {
        var ph = fr.classList.contains("ph"), sv = ov.querySelector(".oe-pvs"), win = ov.querySelector(".oe-pvwin");
        /* #530 PC = 맨 위 버튼 줄 아래를 꽉(여백 · 주소 줄 없음) · 휴대폰 틀은 여백 48 · 32 그대로 */
        var aw = Math.max(200, sv.clientWidth - (ph ? 48 : 0)), ah = Math.max(200, sv.clientHeight - (ph ? 32 : 0)), k, iw, ih;
        if (ph) { var bz = 20; k = Math.max(.2, Math.min(1.4, (ah - bz) / 844, (aw - bz) / 390)); iw = 390; ih = 844; win.style.width = Math.round(390 * k) + "px"; win.style.height = Math.round(844 * k) + "px"; }
        else { var ww = aw, wh = ah; k = ww >= 1280 ? 1 : ww / 1280; iw = k === 1 ? ww : 1280; ih = wh / k; win.style.width = ww + "px"; win.style.height = wh + "px"; }
        ifr.style.width = iw + "px"; ifr.style.height = ih + "px"; ifr.style.transform = k === 1 ? "none" : "scale(" + k + ")";
      }
      fit(); w.addEventListener("resize", fit);
      ov.querySelector(".oe-seg").addEventListener("click", function (e) { var b = e.target.closest("[data-pvm]"); if (!b) return; ov.querySelectorAll("[data-pvm]").forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b); }); fr.className = "oe-pvf " + b.dataset.pvm; fit(); ifr.src = src;
        if (!A.H.reduce && fr.animate) fr.animate([{ opacity: 0, transform: "translateY(18px) scale(.97)" }, { opacity: 1, transform: "none" }], { duration: 700, easing: "cubic-bezier(.16,1,.3,1)" }); });   /* 기기 바꿈 0.7초 */
      var shut = false, root = d.documentElement;
      /* #530 창이 다 덮은 동안만 페이지 스크롤 막대 자리(오른쪽 10px 띠)를 없앰 — 덮인 뒤 켜고 닫기 직전에 되돌려 뒤 화면이 밀리는 게 안 보임 */
      setTimeout(function () { if (!shut) root.classList.add("oe-pvfull"); }, A.H.reduce ? 0 : 520);
      function close() {
        if (shut) return; shut = true; root.classList.remove("oe-pvfull"); w.removeEventListener("resize", fit); d.removeEventListener("keydown", key, true);
        var end = function () { ov.remove(); d.body.classList.remove("oe-pvon"); PEEK = ""; if (A && A.pvOver) A.pvOver(null); if (peek) { if (btn && btn.isConnected) btn.focus({ preventScroll: true }); return; } var f = flows()[E.cur || 0]; if (f) f.focus({ preventScroll: true }); };
        var t1 = fromBtn(); if (!t1 || A.H.reduce || !ov.animate) return end();
        ov.style.pointerEvents = "none"; ov.animate([{ transform: "none", opacity: 1 }, { transform: t1, opacity: 0, borderRadius: "40px" }], { duration: 320, easing: "cubic-bezier(.4,0,1,1)", fill: "forwards" }).onfinish = end;
      }
      function key(e) { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); } }
      d.addEventListener("keydown", key, true);
      /* #422 ① 미리 보기 속 자료실 화면(iframe)에 포커스가 있어도 Esc 한 번 = 닫기 · ③ 확대 숫자 칸에서 쓰는 중이면 첫 Esc는 숫자 칸 취소만 */
      function inKey(e) { if (e.key !== "Escape" || shut) return; var t = e.target; if (t && t.id === "obZn" && t.ownerDocument.activeElement === t) return; e.preventDefault(); e.stopPropagation(); close(); }
      function hook() { try { var cd = ifr.contentDocument; if (cd && !cd.__pvEsc) { cd.__pvEsc = 1; cd.addEventListener("keydown", inKey, true); } } catch (er) {} }
      ifr.addEventListener("load", hook); hook();
      ov.querySelector("[data-pvx]").addEventListener("click", close);
      var pb = ov.querySelector("[data-pvpub]"); if (pb) pb.addEventListener("click", function () { close(); doSave(); });
      ov.querySelector("[data-pvx]").focus();
    };
    if (peek) { PEEK = x.id; return go(); }
    keep().then(go);
  }
  function peek(doc, api, btn) { A = api; preview({ doc: doc, btn: btn }); }
  /* #346 ② 공개 스위치 — 끄면 저장을 안 눌러도 바로 자료실에서 빠짐 · 켜면 마지막 저장 내용이 바로 보임 */
  function toggleVis() {
    var x = E.doc, was = !!x.off; x.off = !was; head(); drawDocs(); refreshHeads(); drawThumbs(true);
    mvList(d.querySelectorAll(".oe-offt, #oeDl .oe-di.on .oe-offc, #oeMini .oe-offc"), 200, 0, [{ opacity: 0, transform: "scale(.9)" }, { opacity: 1, transform: "none" }]); mvList(d.querySelectorAll("#oePgs .ob-page"), 260, 0, [{ opacity: .55 }, { opacity: 1 }]);   /* 30 빗금 0.26 · 꼬리표 0.2 */ var vb = d.querySelector('#oeMini [data-oe="dvis"]'); if (vb) vb.focus({ preventScroll: true });
    A.setOff(x, !was).then(function (ok) {
      if (!ok) { x.off = was; if (E && E.doc === x) { drawDocs(); refreshHeads(); drawThumbs(true); } } else A.H.toast(!A.isLive(x) ? (x.off ? "업로드해도 RC에게 안 보여요" : "업로드하면 RC에게 보여요") : x.off ? "비공개로 했어요 · RC에게 안 보여요" : "공개로 했어요 · RC에게 보여요");
      if (E && E.doc === x) { head(); var vb2 = d.querySelector('#oeMini [data-oe="dvis"]'); if (vb2 && d.activeElement === d.body) vb2.focus({ preventScroll: true }); }
    });
  }
  function need() { if (isC()) return true;   /* #339 ⑨ 빈 이름 · 담당자는 목록 줄 · 1쪽 담당자 칸이 빨갛게(#326 ⑦ 규칙) */
    var bad = 0, noT = !(E.doc.title || "").trim(), noO = !ownersOf(E.doc).length;
    if (noO) { bad++; E.ownErr = true; var o = d.querySelector('#oePgs .oe-own'); if (o) o.classList.add("oe-err"); }
    if (noT) { bad++; E.ed = { k: "d", id: E.doc.id, err: "이름을 적어 주세요" }; rowRefresh("d", E.doc.id, true); }
    else if (noO) { var c = d.querySelector('#oePgs .oe-own'); if (c) { c.scrollIntoView({ block: "center", behavior: A.H.reduce ? "auto" : "smooth" }); c.focus({ preventScroll: true }); } }
    if (bad) A.H.toast("빨간 칸 " + bad + "개를 채워야 업로드할 수 있어요");
    return !bad;
  }
  /* ---------- 나가기 ---------- */
  function close(force) {
    if (!E) return;
    var go = function () { if (!E) return; var fl = E.doc && A.M.docs.indexOf(E.doc) > -1 ? E.doc.id : ""; var was = E.doc; if (E.doc) { sweepBlank(); if (A.M.docs.indexOf(E.doc) < 0) fl = ""; } teardown(); if (was && A.settle) A.settle(was); A.back(fl); };
    if (force) return go();
    askLeave(go);
  }
  function onHide() { if (E) { draftNow(); lockFree(); } }
  function onBefore(e) { if (E) { keep(); draftNow(); if (saveList().some(function (x) { return x._uns || (A.drSt && A.drSt() !== "ok"); })) { e.preventDefault(); e.returnValue = ""; } } }   /* #388 서버에 남았으면 묻지 않음 */
  function onHash() { if (E && !/^#\/onboarding/.test(location.hash)) keep(); }
  function onResize() { if (!E) return; sizePages(); ttShow(); if (E.selId) imgPaint(); mtHide(); bsPlace(); }
  var autoT = 0;
  function teardown() {
    if (!E) return;
    lockFree(draftNow()); w.removeEventListener("pagehide", onHide);
    clearInterval(autoT); clearTimeout(kpT); clearTimeout(cmT); clearTimeout(rfT); rfT = 0; clearTimeout(thT); if (OW) ownDone(); toolsFloat(false);
    d.removeEventListener("keydown", onKey, true); d.removeEventListener("selectionchange", onSelChange); w.removeEventListener("scroll", onEdScroll, true); w.removeEventListener("wheel", zmWheel, ZMO);
    w.removeEventListener("beforeunload", onBefore); w.removeEventListener("hashchange", onHash); w.removeEventListener("resize", onResize);
    d.body.classList.remove("oe-on"); E = null; SV.st = "saved";
  }

  /* 편집 화면 그리기(처음 · 다른 세부 업무로 옮길 때) · doc 없음 = 업무가 하나도 없을 때(#339 ⑦) */
  /* #508 ① 세부 업무 바꾸기 = 가운데만 바꿈 — 왼쪽 업무 목록 · 작은 카드 · 쪽 목록 틀 · 오른쪽 칸은 그대로 두고 바뀌는 것만 제자리에서.
     ② 쪽들 0.12초 사라짐(switchTo) → 맨 위로(안 보일 때) → 새 쪽들 0.24초 나타남(투명도 + 위로 8px) · 작은 그림 0.16초.
     ⑤ 첫 프레임엔 쪽만 — 다시 흘리기 · 작은 그림은 다음 프레임 뒤 */
  function mountLite(doc, prev, pk0) {
    /* 앞 세부 업무에 떠 있던 것 정리(사진 서식 · 여러 개 고르기 · 자르기 · 작은 창들) — 전체를 다시 그리던 때는 저절로 지워졌던 것 */
    try { if (d.querySelector(".oe-crui")) cropEnd(false); } catch (e) {}
    E.ms = null; popClose(); lcHide(); try { mtHide(); } catch (e) {}
    ["oeImgC", "oeMsC", "oeAlT"].forEach(function (k) { var n = d.getElementById(k); if (n) n.remove(); });
    ["oeTT", "oeIT", "oeMt", "oeBcp", "oeBcm", "oeBs"].forEach(function (k) { var n = d.getElementById(k); if (n) n.hidden = true; });
    E.bcBox = null; d.getElementById("obEd").classList.toggle("oe-cvm", isC(doc));
    crumb();
    var mi = d.getElementById("oeMini"); if (mi) mi.innerHTML = miniHtml();
    var sc = d.getElementById("oeSvc"); if (sc) { var t0 = d.createElement("div"); t0.innerHTML = saveCard(false); sc.replaceWith(t0.firstElementChild); }
    var pa = d.querySelector('#obEd [data-oe="padd"]'); if (pa) pa.disabled = false;
    if (E.needDl) { E.needDl = false; drawDocs("swap"); }
    else [prev, doc].forEach(function (x) { if (!x) return; var r = d.querySelector('#oeDl .oe-di[data-di="' + x.id + '"]'); if (!r) return; var t1 = d.createElement("div"); t1.innerHTML = rowHtml(x); if (t1.firstElementChild && r.outerHTML !== t1.innerHTML) r.replaceWith(t1.firstElementChild); });
    var pg = d.getElementById("oePgs"), th = d.getElementById("oeTh");
    pg.style.opacity = "0"; (E.fadeAn || []).forEach(function (a) { if (a) a.cancel(); }); E.fadeAn = null;   /* 나감 움직임은 기억해 둔 것만 끔(getAnimations는 느림) */
    w.scrollTo(0, 0);   /* 안 보일 때 맨 위로 */
    E.noTh = true; drawPages(); E.noTh = false;
    E.hist = [snap()]; E.hi = 0; undoBtns(); E.peak = { s: E.hist[0], n: E.hist[0].length, p: flows().length, srcs: E.srcs };
    if (pk0 && pk0.n >= 2500 && E.peak.n < pk0.n * 0.6) { E.peak = { s: pk0.s, n: pk0.n, p: pk0.p, srcs: pk0.srcs }; shrinkCheck(E.hist[0]); }
    SV.st = "saved"; saveSync(); E.live = false; lockFor(doc); head();
    pg.style.opacity = "";
    mv(pg, [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], 240, { fill: "backwards" });
    if (th) th.style.opacity = "0";
    requestAnimationFrame(function () { setTimeout(function () {
      if (!E || E.doc !== doc) return;
      reflow(); setTimeout(function () { if (E) E.live = true; }, 600);
      if (th) setTimeout(function () { if (!E || E.doc !== doc) return; Array.prototype.forEach.call(th.querySelectorAll(".oe-tw"), function (x) { x._h = null; }); drawThumbs(); th.style.opacity = ""; mv(th, [{ opacity: 0 }, { opacity: 1 }], 160, { fill: "backwards" }); }, 0);   /* 작은 그림은 다음 일로(한 번에 50ms 안 넘게) */
      if (d.fonts && d.fonts.ready) d.fonts.ready.then(function () { if (E && E.doc === doc) reflow(); });
    }, 0); });
    if ((doc.title || "").trim()) { var f0 = flows()[0]; if (f0 && !(f0.textContent || "").trim()) { var first = f0.querySelector(".ob-h,.ob-p,li,td,th") || f0; caretIn(first, false); } }
    else { var din = d.querySelector('#oeDl .oe-din[data-ed="d"]'); if (din) setTimeout(function () { din.focus(); }, 30); }
    edTourSoon();
  }
  function mount(doc, anim) {
    var pk0 = (E.doc && doc && E.doc.id === doc.id && E.peak && !E.repaging) ? E.peak : null;   /* 12-22 같은 세부 업무를 다시 그릴 때 내용이 크게 줄면 알림(밖에서 덮인 경우) */
    if (OW) ownDone(); toolsFloat(false);
    if (doc && !doc.cv && (!doc.pages || !doc.pages.length)) doc.pages = [{ blocks: [], imgs: [] }];
    if (E.hold && (!doc || E.hold !== doc.id)) lockFree(draftNow());
    if (E.ro) { E.ro = null; clearInterval(E.roT); var ed0 = d.getElementById("obEd"); if (ed0) ed0.classList.remove("oe-ro"); }
    var lite = anim === "swap" && doc && E.doc && E.doc.team === doc.team && E.view && d.getElementById("obEd") && E.view.contains(d.getElementById("obEd")) && !d.querySelector("#obEd.oe-empty") && d.getElementById("oePgs");
    var prevDoc = E.doc; WC.ti = null; WC.tl = null; WC.drag = null; WC.sel = []; WC.mq = false; clearTimeout(WC.lt); if (isC(doc) || isC(prevDoc)) E.needDl = true;
    E.touched = false; E.ancLive = false;   /* 12-30 앞 문서를 고치던 표시가 남은 채 다른 문서를 열면, 새로 연 문서의 사진에 붙을 글이 안 정해져 그 뒤로 글을 지우거나 늘려도 사진이 제자리에 남아 글과 차례가 바뀌거나 겹쳤음 */
    E.doc = doc || null; E.bsel = null; if (doc) E.team = doc.team; E.cur = 0; E.hist = []; E.hi = -1; E.slash = null; E.cell = null; E.pdel = null; E.ed = null; E.ownErr = false; E.reverted = false; E.selId = null; E.selPi = null; E.srcs = {};
    if (lite) return mountLite(doc, prevDoc, pk0);
    var view = E.view, dlY = (d.querySelector("#oeDl .oe-dll") || {}).scrollTop || 0;
    view.innerHTML = shell();
    var ed = d.getElementById("obEd"), bar = d.querySelector(".abar"), bs = bar && getComputedStyle(bar).position;   /* 위 관리자 바가 붙어 있으면 그 아래에 붙게 */
    ed.classList.toggle("oe-cvm", isC(doc)); E.needDl = false;
    ed.style.setProperty("--oeTop", (bar && (bs === "fixed" || bs === "sticky") ? bar.offsetHeight : 0) + "px");
    topStick(ed);
    drawDocs(anim); var ll = d.querySelector("#oeDl .oe-dll"); if (ll && anim === "swap") ll.scrollTop = dlY;
    wire(ed); zmWire(ed);
    if (E.first) { E.first = false; mvList(d.querySelectorAll("#obEd .oe-dl, #obEd .oe-mini, #obEd .oe-pl, #oePgs, #oeRp"), 420, 60, [{ opacity: 0, transform: "translateY(14px) scale(.985)" }, { opacity: 1, transform: "none" }]); }   /* 21 목록 → 편집: 칸이 60ms씩 */
    else if (anim === "swap") setTimeout(function () { mvList(d.querySelectorAll("#oeTh .oe-tw"), 300, 40, [{ opacity: 0, transform: "translateX(-8px)" }, { opacity: 1, transform: "none" }]); }, 0);   /* 23 썸네일 40ms씩 */
    if (!doc) { saveSync(); if (anim !== "swap") w.scrollTo(0, 0); edTourSoon(); return; }
    drawPages(); E.hist = [snap()]; E.hi = 0; undoBtns(); E.peak = { s: E.hist[0], n: E.hist[0].length, p: flows().length, srcs: E.srcs };
    if (pk0 && pk0.n >= 2500 && E.peak.n < pk0.n * 0.6) { E.peak = { s: pk0.s, n: pk0.n, p: pk0.p, srcs: pk0.srcs }; shrinkCheck(E.hist[0]); }
    SV.st = "saved"; saveSync(); E.live = false; reflow(); setTimeout(function () { if (E) E.live = true; }, 600);
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(function () { if (E && E.doc === doc) reflow(); });   /* #505 글꼴이 늦게 오면 쪽 나누기 · 사진 자리 다시 */
    lockFor(doc);
    if (anim && !A.H.reduce) { var pg = d.getElementById("oePgs"); pg.classList.add("oe-swap"); setTimeout(function () { pg.classList.remove("oe-swap"); }, 520); }   /* 쪽은 아래에서 18px 올라오며 0.5초(#333 ③) */
    if ((doc.title || "").trim()) { var f0 = flows()[0]; if (f0 && !(f0.textContent || "").trim()) { var first = f0.querySelector(".ob-h,.ob-p,li,td,th") || f0; caretIn(first, false); } }
    else { var din = d.querySelector('#oeDl .oe-din[data-ed="d"]'); if (din) setTimeout(function () { din.focus(); }, 30); }
    if (anim !== "swap") w.scrollTo(0, 0);
    edTourSoon();
  }
  /* 좁은 화면(1500 아래): 쪽 오른쪽 위 ✎ → 쓰기 도구가 떠 있는 창으로(#343 ④) */
  function toolsFloat(on) {
    var tb = d.getElementById("oeTb"), b = d.querySelector('[data-oe="tools"]'); if (!tb) return;
    tb.classList.toggle("fl", !!on); if (b) b.setAttribute("aria-expanded", !!on);
    d.removeEventListener("mousedown", floatOut, true);
    if (on && b && innerWidth > 900) { var br = b.getBoundingClientRect(); tb.style.top = Math.round(br.bottom + 8) + "px"; } else tb.style.top = "";
    if (on) { d.addEventListener("mousedown", floatOut, true); var f = tb.querySelector(".oe-sb:not([disabled])"); if (f) f.focus({ preventScroll: true }); }
  }
  function floatOut(e) { var tb = d.getElementById("oeTb"); if (!tb || tb.contains(e.target) || e.target.closest('[data-oe="tools"],#oePop,#modal')) return; toolsFloat(false); }
  /* #324 ⑭ 쪽 목록 썸네일을 끌어 순서 바꾸기: 들고 있는 동안 그림자 + 1.03배, 다른 쪽은 0.26초에 자리를 비킴 */
  function thumbDrag(e) {
    if (E && E.ro) return;
    var tw = e.target.closest && e.target.closest(".oe-tw"); if (!tw || e.button !== 0 || e.target.closest(".oe-tact")) return;
    var list = Array.prototype.slice.call(d.querySelectorAll("#oeTh .oe-tw")); if (list.length < 2) return;
    var i = list.indexOf(tw), y0 = e.clientY, x0 = e.clientX, on = false, j = i, rects = list.map(function (x) { return x.getBoundingClientRect(); }), step = list.length > 1 ? rects[1].top - rects[0].top : 0;
    function mv(ev) {
      var dy = ev.clientY - y0, dx = ev.clientX - x0;
      if (!on) { if (Math.abs(dy) < 6 && Math.abs(dx) < 6) return; on = true; tw.classList.add("lift"); d.body.classList.add("oe-thdrag"); }
      ev.preventDefault();
      tw.style.transform = "translateY(" + dy + "px) scale(1.03)";
      var mid = rects[i].top + rects[i].height / 2 + dy; j = 0;
      rects.forEach(function (r, k) { if (k !== i && mid > r.top + r.height / 2) j++; });
      list.forEach(function (x, k) { if (k === i) return; var sh = (i < j && k > i && k <= j) ? -step : (i > j && k >= j && k < i) ? step : 0; x.style.transform = sh ? "translateY(" + sh + "px)" : ""; });
    }
    function up() {
      w.removeEventListener("pointermove", mv); w.removeEventListener("pointerup", up); w.removeEventListener("pointercancel", up);
      d.body.classList.remove("oe-thdrag");
      if (!on) return;
      E.dragJust = Date.now(); list.forEach(function (x) { x.style.transform = ""; x.classList.remove("lift"); });
      if (j === i) return;
      flush(); var P = E.doc.pages, pg = P.splice(i, 1)[0]; P.splice(j, 0, pg); brkFix(P, [j, j + 1, i < j ? i : i + 1]); drawPages(); E.cur = j; drawThumbs(); changed(true); CT.lock = Date.now() + (A.H.reduce ? 120 : 900); ctSet(j, "click");
      var pw = d.querySelectorAll("#oePgs .oe-pw")[j]; if (pw) pw.scrollIntoView({ block: "start", behavior: A.H.reduce ? "auto" : "smooth" });
    }
    w.addEventListener("pointermove", mv, { passive: false }); w.addEventListener("pointerup", up); w.addEventListener("pointercancel", up);
  }
  function onEdScroll() { if (!DG) hhHide(); mtHide(); bsPlace(); bcPlace(); crPlace(); if (E && E.lcA && E.lcA.isConnected) lcShow(E.lcA); }
  function selDragged() { var s0 = w.getSelection && w.getSelection(); if (!s0 || s0.isCollapsed || !s0.rangeCount) return false; var n = s0.anchorNode; n = n && (n.nodeType === 1 ? n : n.parentNode); return !!(n && n.closest && n.closest("#oePgs .oe-flow")); }
  function wire(ed) {
    covWire(ed);   /* #557 표지 — 먼저(capture) */
    ed.addEventListener("mouseup", function (e) { if ((e.target.closest && e.target.closest(".oe-flow")) || selDragged()) mtSoon(); });   /* 글 밖에서 손을 떼도 고른 글이 있으면 글자 도구 */
    ed.addEventListener("keyup", function (e) { if (e.shiftKey || e.key === "Shift" || ((e.ctrlKey || e.metaKey) && (e.key === "a" || e.key === "A"))) mtSoon(); });
    ed.addEventListener("pointerdown", thumbDrag);
    ed.addEventListener("pointerdown", docDrag);
    ed.addEventListener("mousedown", function (e) {
      if (E.ro && E.doc && e.target.closest("#oePgs")) return;   /* #388 보기만 */
      if (e.target.closest("#oeTb button, #oeTT button, .oe-twb, #oeMt button")) { e.preventDefault(); mv(e.target.closest("button, .oe-twb"), [{ transform: "scale(1)" }, { transform: "scale(.9)", offset: .4 }, { transform: "scale(1)" }], 200); }   /* 32 누름 0.9배 */   /* 누르는 동안 글 칸 커서를 그대로 */
      if (e.target.closest("#oeBcp, #oeBcm")) { e.preventDefault(); return; }   /* #465 상자 색: 커서를 상자 안에 둔 채 */
      bcMenu(false);
      if (e.target.closest("#oeHh")) { var hb = HH.el; if (E.bsel) bselSet(null); if (hb) bselDrag(e, hb); else e.preventDefault(); return; }
      if (e.target.closest(".oe-bh")) { bselDrag(e); return; }
      if (e.target.closest(".oe-bx2")) { e.preventDefault(); return; }
      var pk = e.button === 0 ? bselPick(e) : null;
      if (pk) { e.preventDefault(); bselSet(pk); var fo = pk.closest(".oe-flow"); if (fo && d.activeElement !== fo) fo.focus({ preventScroll: true }); return; }
      if (E.bsel && !e.target.closest("#oeBs")) bselSet(null);
      if (colDrag(e)) return;
      var p = d.getElementById("oePop"); if (!p.hidden && !p.contains(e.target) && !e.target.closest('[data-cmd="tbl"],[data-cmd="link"],[data-cmd="fc"],[data-cmd="hl"],[data-cmd="kc"]')) popClose();
    });
    ed.addEventListener("pointermove", hhMove); ed.addEventListener("pointerleave", hhHide); ed.addEventListener("keydown", hhHide, true);   /* #511 */
    ed.addEventListener("pointermove", function (e) { var c = e.target.closest && e.target.closest(".oe-flow td, .oe-flow th"); ed.classList.toggle("oe-colhover", !!(c && c.nextElementSibling && c.getBoundingClientRect().right - e.clientX <= 5)); });
    ed.addEventListener("click", function (e) {
      var la0 = e.target.closest && e.target.closest(".oe-flow a[href]"); if (la0) { e.preventDefault(); if (e.ctrlKey || e.metaKey) { lkOpen(la0); return; } }   /* #394 ④ Ctrl+누르기 = 바로 열기 · 그냥 누르면 커서만 */
      if (E.ro && E.doc) {   /* #388 ④ 보기만: 고치는 버튼은 안 먹음 */
        var ob = e.target.closest("[data-oe]"), oa = ob && ob.dataset.oe;
        if (e.target.closest("#oeTb [data-cmd], #oeMt [data-cmd], .oe-bx2, #oeTT, #oeIT, #oeImgC, #oePgs .oe-bx, #oePgs .ob-img") || /^(dren|dvis|dup|ddn|ddel|desc|title|own|save|padd)$/.test(oa || "") || (oa === "dpen" && ob.dataset.di === E.doc.id)) { e.preventDefault(); return; }
      }
      if (e.target.closest("#oeBcp")) { bcMenu(); return; }   /* #465 */
      var bcb = e.target.closest("#oeBcm [data-bc], #oeBcg [data-bc]"); if (bcb) { if (E.doc && !E.ro) boxColor(bcb.dataset.bc); return; }
      var tb = e.target.closest("#oeTb [data-cmd], #oeMt [data-cmd]"); if (tb) { if (E.doc && !tb.disabled) run(tb.dataset.cmd, tb); if (tb.closest("#oeMt") && !/^(fc|hl|link|kc)$/.test(tb.dataset.cmd)) setTimeout(mtShow, 0); return; }
      var kcb = e.target.closest("#oeKcg [data-kc]"); if (kcb) { if (E.doc && !E.ro) kcSet(kcb.dataset.kc); return; }   /* #507 */
      if (e.target.closest(".oe-bx2")) { bselDel(); return; }
      var t2 = e.target.closest("#oeTT [data-tt]"); if (t2) { tt(t2.dataset.tt); return; }
      var t3 = e.target.closest("#oeIT [data-im], #oeImgC [data-im], #oePgs .oe-bx"); if (t3) { imgAct(t3.dataset.im); return; }
      if (e.target.closest("#oePgs .ob-img")) return;
      var cpc = e.target.closest("#oePgs .ob-cap"); if (cpc) { if (!E.ro || E.ro.free) { var pwc = cpc.closest(".oe-pw"); capEdit(pwc ? +pwc.dataset.i : E.selPi, cpc.dataset.cap); } return; }   /* #462 사진 아래 칸 바로 누르기 */
      var b = e.target.closest("[data-oe]"); if (!b) { var pg = e.target.closest(".oe-ps"); if (pg && !e.target.closest(".oe-flow, .ob-dt.oe-named, .oe-hole") && !selDragged()) { var f = pg.querySelector(".oe-flow"); if (f) caretIn(f.lastElementChild || f, true); } return; }   /* 12-15 끌어 고르다 글 밖(쪽 여백)에서 손을 떼도 고른 것 그대로 — 빈 곳 누름일 때만 커서를 끝으로 */
      var a = b.dataset.oe, i = +b.dataset.pi;
      if (a === "back") return close();
      if (a === "tools") return toolsFloat(!d.getElementById("oeTb").classList.contains("fl"));
      if (a === "toolsx") return toolsFloat(false);
      if (a === "keys") return keysDlg();
      if (a === "gren") { e.stopPropagation(); return startEd("g", b.closest(".oe-dg").dataset.gid); }
      if (a === "gsel") { if (E.dragJust && Date.now() - E.dragJust < 400) return; return covOpen(b.dataset.gid); }   /* #557 업무 이름 · 빈 곳 = 표지(화살표만 접고 펴기) */
      if (a === "gsel0") { var gs0 = b.dataset.gid; E.selG = E.selG === gs0 ? null : gs0; d.querySelectorAll("#oeDl .oe-dg").forEach(function (z) { var on = z.dataset.gid === E.selG; z.classList.toggle("sel", on); z.setAttribute("aria-pressed", on); }); mini(); return; }
      if (a === "gfold") { var gid0 = b.dataset.gid, sh = !A.isShut(E.team, gid0); A.setShut(E.team, gid0, sh); if (!sh) E.dropG = gid0; drawDocs(); var nb0 = d.querySelector('#oeDl .oe-dg[data-gid="' + gid0 + '"]'); if (nb0) nb0.focus({ preventScroll: true }); if (!sh) dlReveal(nb0, d.querySelector('#oeDl .oe-ds[data-gid="' + gid0 + '"]')); return; }
      if (a === "foldall" || a === "openall") { A.setShut(E.team, A.M.groups.map(function (g) { return g.id; }).concat(A.M.docs.map(function (x) { return "d:" + x.id; })), a === "foldall"); drawDocs(); mvList(d.querySelectorAll(a === "openall" ? "#oeDl .oe-di" : "#oeDl .oe-dg"), 260, a === "openall" ? 50 : 30, [{ opacity: 0, transform: "translateY(-6px)" }, { opacity: 1, transform: "none" }]); return; }   /* 24 50ms씩 */
      if (a === "gup" || a === "gdn") { var g1 = selGrp(); if (g1) moveGroup(g1, a === "gup" ? -1 : 1); return; }
      if (a === "gdel") { var g2 = selGrp(); if (!g2) return; var gn = gdocs(g2).length; confirmDel("‘" + (g2.name || "업무") + "’ 업무를 삭제할까요?", (gn ? "안에 있는 세부 업무 " + gn + "개도 같이 지워져요.<br>" : "") + "되돌릴 수 없어요.", function () { delGroup(g2); }); return; }
      if (a === "vfold") { E.vOpen = !E.vOpen; b.setAttribute("aria-expanded", E.vOpen); var vb = d.getElementById("oeVb"); if (vb) { vb.classList.toggle("on", E.vOpen); vb.inert = !E.vOpen; } return; }   /* #540 */
      if (a === "dpen") { var xp = docById(b.dataset.di); if (!xp) return; E.selG = null; if (xp !== E.doc) switchTo(xp); return startEd("d", xp.id); }
      if (!E.doc && !/^(dnew|gnew|dlt)$/.test(a)) return;
      if (a === "dren") { if (E.dragJust && Date.now() - E.dragJust < 400) return; if (E.swapT) { switchTo(E.doc); return; } if (E.selG) { E.selG = null; drawDocs(); } return; }   /* #549 이름은 연필로만 · #508 다른 업무로 바뀌는 중에 지금 것을 누르면 바꾸기 취소 */
      if (a === "dvis") return inhOff(E.doc) ? A.tip5(b, "위 업무가 비공개라 안 보여요", 1600) : toggleVis();
      if (a === "tfold") { var idf = b.dataset.di, shf = !A.isShut(E.team, "d:" + idf), b4f = mvRects("#oeDl [data-di]"); A.setShut(E.team, "d:" + idf, shf); drawDocs(); tfAnim(b4f); var nf = d.querySelector('#oeDl .oe-tf[data-di="' + idf + '"]'); if (nf) nf.focus({ preventScroll: true });
        if (!shf) { var xf = docById(idf), lastF = null; if (xf) A.subOf(xf).forEach(function (z) { var el = d.querySelector('#oeDl .oe-di[data-di="' + z.id + '"]'); if (el) lastF = el; }); dlReveal(d.querySelector('#oeDl .oe-di[data-di="' + idf + '"]'), lastF); }
        return; }
      if (a === "dsub") { if (b.getAttribute("aria-disabled") === "true") return A.tip5(b, "5단계까지 만들 수 있어요", 1600); var xs = docById(b.dataset.di); if (!xs) return; if (E.doc) { flush(); A.save(); } A.setShut(E.team, "d:" + xs.id, false); E.selG = null; addAt(E.team, xs.gid, xs.id); return; }
      if (a === "dup" || a === "ddn") return moveDoc(E.doc, a === "dup" ? -1 : 1);
      if (a === "ddel") { var xd = E.doc, nk = A.subOf(xd).length;
        if (nk) return void qDlg({ cls: "oe-del", icon: IC.bin, danger: true, title: "‘" + esc(xd.title || "이름 없는 세부 업무") + "’" + josa(xd.title || "업무") + " 삭제할까요?", raw: true, desc: "하위 업무 " + nk + "개도 같이 지워져요", no: "취소", ok: "같이 지우기", okIc: IC.bin, onOk: function () { if (E && A.M.docs.indexOf(xd) > -1) delDoc(xd); } });
        confirmDel("‘" + (xd.title || "이름 없는 세부 업무") + "’" + josa(xd.title || "업무") + " 삭제할까요?", "지우면 자료실에서도 바로 사라져요.<br>지운 뒤 5초 동안 되돌릴 수 있어요.", function () { if (E && A.M.docs.indexOf(xd) > -1) delDoc(xd); }); return; }
      if (a === "desc") return descEdit(b);
      if (a === "title") return titleEdit(b.closest(".ob-dt") || b);
      if (a === "own") return ownEdit(b);
      if (a === "edsave") return;
      if (a === "save") { if (SV.st === "drfail") { if (A.draftRetry && E && !E.drRetry) { E.drRetry = true; saveBtn("drfail"); drUi(); var e1 = E; A.draftRetry().then(function () { if (E && E === e1) { E.drRetry = false; if (!(E.doc && E.doc._drFail)) { E.drOkAt = Date.now(); } saveSync(); dbx(); dotsSync(); drFlash(); } }, function () { if (E && E === e1) { E.drRetry = false; saveSync(); dbx(); } }); } return; } return askUpload(); }   /* #498 누르면 바로 다시 저장 → 되면 자동 저장됨 · 안 되면 그대로 */
      if (a === "lockgo") return lockFor(E.doc);
      if (a === "drretry") { if (A.draftRetry) A.draftRetry().then(function () { if (E) { saveSync(); dotsSync(); } }); return; }
      if (a === "drdrop") return drDrop();
      if (a === "ver") return verView(+b.dataset.vi);
      if (a === "pv") return preview();
      if (a === "padd") { if (!E.doc) return; return addPage(flows().length); }
      if (a === "dgo") { if (E.dragJust && Date.now() - E.dragJust < 400) return; var x = docById(b.dataset.di); if (x) { E.selG = null; switchTo(x); } return; }
      if (a === "dnew") { var gid = b.dataset.gid; if (E.doc) { flush(); A.save(); } addAt(E.team, gid); return; }
      if (a === "gnew") { E.gNew = true; E.dq = ""; E.dlOpen = true; drawDocs(); return; }
      if (a === "dlt") { var dl = d.getElementById("oeDl"); E.dlOpen = !dl.classList.contains("open"); dl.classList.toggle("open", E.dlOpen); b.setAttribute("aria-expanded", E.dlOpen); return; }
      if (a === "pgo" && E.dragJust && Date.now() - E.dragJust < 400) return;
      if (a === "pgo") { var pw = d.querySelectorAll("#oePgs .oe-pw")[i]; if (pw) { CT.lock = Date.now() + (A.H.reduce ? 120 : 900); ctSet(i, "click"); pw.scrollIntoView({ block: "start", behavior: A.H.reduce ? "auto" : "smooth" }); (function (pg1) { setTimeout(function () { mv(pg1, [{ filter: "drop-shadow(0 0 0 rgba(79,91,255,0))" }, { filter: "drop-shadow(0 0 5px rgba(79,91,255,.75))", offset: .35 }, { filter: "drop-shadow(0 0 0 rgba(79,91,255,0))" }], 700, { ease: "ease-out" }); }, A.H.reduce ? 0 : 450); })(pw.querySelector(".ob-page"));   /* 25 스크롤 0.6 → 테두리 */ E.cur = i; var fl = pw.querySelector(".oe-flow"); caretIn(fl.firstElementChild || fl, false); } return; }
      if (a === "pup" || a === "pdn") {
        flush(); var j = a === "pup" ? i - 1 : i + 1, P = E.doc.pages, z = P[i]; P[i] = P[j]; P[j] = z; brkFix(P, [Math.min(i, j), Math.max(i, j), Math.max(i, j) + 1]); drawPages(); E.cur = j; drawThumbs(); changed(true); (function (pw) { if (pw) { CT.lock = Date.now() + (A.H.reduce ? 120 : 900); ctSet(j, "click"); pw.scrollIntoView({ block: "start", behavior: A.H.reduce ? "auto" : "smooth" }); } })(d.querySelectorAll("#oePgs .oe-pw")[j]); return;   /* #505 옮긴 쪽으로 화면도 따라감(지금 쪽 = 옮긴 쪽) */
      }
      if (a === "pdel") {
        flush(); var has = (E.doc.pages[i].blocks || []).length || realN(E.doc.pages[i]);
        var dodel = function () { if (!E || !E.doc || !E.doc.pages[i]) return; flush(); E.doc.pages.splice(i, 1); drawPages(); E.cur = Math.max(0, i - 1); changed(true); };
        if (has) { confirmDel((i + 1) + "쪽을 삭제할까요?", "이 쪽의 글 · 사진이 모두 지워져요.<br>되돌릴 수 없어요.", dodel); return; }
        dodel(); return;
      }
    });
    ed.addEventListener("keydown", function (e) {   /* 업무 줄 · 담당자 칸: Enter · 스페이스로 누르기 */
      var t = e.target; if ((e.key === "Enter" || e.key === " ") && !e.isComposing && t.matches && !t.isContentEditable && t.matches('.oe-dg[data-oe="gsel"], .oe-own, .ob-dt[data-oe], .oe-pc[data-oe]')) { e.preventDefault(); t.click(); }
    });
    ed.addEventListener("input", function (e) { if (e.target.closest(".oe-flow")) onInput(e); });
    ed.addEventListener("beforeinput", function (e) {
      if (E && E.xs && !E.xsIn && e.target.closest && e.target.closest(".oe-flow")) {   /* #583 글쇠 없이 들어오는 글(붙여 넣는 입력기 · 받아쓰기) · 지우기도 걸쳐 고른 글을 먼저 지움 */
        var it9 = e.inputType || "";
        if (/^insert(Text|ReplacementText|FromYank|FromDrop)$/.test(it9) && e.data != null && !e.isComposing) { e.preventDefault(); xsDelete(); d.execCommand("insertText", false, e.data); return; }
        if (/^delete/.test(it9)) { e.preventDefault(); xsDelete(); return; }
      }
      if (e.target.closest && e.target.closest(".oe-flow") && !(E && E.ro) && (lkEndOut(e) || kcEndOut(e))) return; if (/^format(Bold|Underline|Italic|FontColor|BackColor|Strike)/.test(e.inputType || "") && e.target.closest && e.target.closest(".oe-flow")) { e.preventDefault(); if (e.inputType === "formatBold") fmtToggle("b"); else if (e.inputType === "formatUnderline") fmtToggle("u"); } });   /* #389 브라우저 자체 서식은 안 씀 */
    ed.addEventListener("paste", function (e) { if (e.target.closest(".oe-flow")) { if (E && E.xs) xsDelete(); onPaste(e); } });   /* #583 걸쳐 고른 글은 먼저 지움 */
    ed.addEventListener("copy", function (e) { if (E && E.xs) xsCopy(e, false); });
    ed.addEventListener("cut", function (e) { if (E && E.xs) xsCopy(e, true); });
    ed.addEventListener("pointerdown", xsDown, true);
    ed.addEventListener("compositionstart", function (e) { if (e.target.closest(".oe-flow")) E.comp = true; });
    ed.addEventListener("compositionend", function (e) { if (!e.target.closest(".oe-flow")) return; E.comp = false; changed(); });
    /* ④ 사진 끌어다 놓기: 쪽 위에서 놓을 자리 점선 상자 + 안내 */
    ed.addEventListener("dragover", function (e) {
      var ib = e.target.closest && e.target.closest("#oePgs .ob-img, #oePgs .oe-hole"), hasF = e.dataTransfer && Array.prototype.some.call(e.dataTransfer.items || [], function (it) { return it.kind === "file"; });
      rplMark(ib && hasF ? ib : null); if (ib && hasF) { e.preventDefault(); e.dataTransfer.dropEffect = "copy"; dropBox(null); return; }   /* #396 ③ 사진 위 = 바꾸기 */
      var ps = e.target.closest && e.target.closest(".oe-ps"), files = e.dataTransfer && Array.prototype.some.call(e.dataTransfer.items || [], function (it) { return it.kind === "file"; });
      if (!ps || !files) { if (e.target.closest && e.target.closest(".oe-flow")) e.preventDefault(); return; }
      e.preventDefault(); e.dataTransfer.dropEffect = "copy"; dropBox(ps, e);
    });
    ed.addEventListener("dragleave", function (e) { if (!e.relatedTarget || !ed.contains(e.relatedTarget)) { dropBox(null); rplMark(null); } });
    ed.addEventListener("drop", function (e) {
      var ib = e.target.closest && e.target.closest("#oePgs .ob-img, #oePgs .oe-hole"); rplMark(null);
      if (ib) { var f1 = Array.prototype.slice.call((e.dataTransfer && e.dataTransfer.files) || [])[0]; if (f1) { e.preventDefault(); dropBox(null); var pw1 = ib.closest(".oe-pw"); imgReplace(+pw1.dataset.i, ib.dataset.img || ib.dataset.hole, f1); return; } }
      var ps = e.target.closest && e.target.closest(".oe-ps"); dropBox(null);
      var fl = Array.prototype.slice.call((e.dataTransfer && e.dataTransfer.files) || []); if (!fl.length) return;
      e.preventDefault(); if (!ps) return;
      var r = ps.getBoundingClientRect(), k = E.k || 1;
      addImgs(fl, +ps.closest(".oe-pw").dataset.i, { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k });
    });
    ed.addEventListener("pointerdown", holeDown, true);
    ed.addEventListener("mousedown", function (e) { if (e.target.closest && e.target.closest("#oePgs .oe-hole")) { e.preventDefault(); e.stopPropagation(); } }, true);
    ed.addEventListener("click", function (e) { var hb = e.target.closest && e.target.closest("#oePgs [data-hb]"); if (!hb) return; e.preventDefault(); e.stopPropagation(); var hh = hb.closest(".oe-hole"); holeAct(+hb.closest(".oe-pw").dataset.i, hh.dataset.hole, hb.dataset.hb); }, true);
    ed.addEventListener("pointerdown", imgDown, true);
    ed.addEventListener("dblclick", function (e) {   /* #462 ① 사진 두 번 누르기 = 자르기 */
      var box = e.target.closest && e.target.closest("#oePgs .ob-img"); if (!box || (E.ro && !E.ro.free)) return;
      e.preventDefault(); var pw = box.closest(".oe-pw"); cropStart(pw ? +pw.dataset.i : E.selPi || 0, box.dataset.img);
    });
    ed.addEventListener("contextmenu", function (e) {   /* #396 ① 사진에서 오른쪽 버튼(휴대폰은 길게 누르기) */
      var box = e.target.closest && e.target.closest("#oePgs .ob-img"); if (!box) return;
      e.preventDefault(); if (Date.now() - LP.at < 900) return;   /* 길게 누르기로 이미 연 메뉴(안드로이드는 contextmenu도 옴) */
      var pw = box.closest(".oe-pw"); imMenu(pw ? +pw.dataset.i : E.selPi || 0, box.dataset.img, e.clientX, e.clientY);
    });
    /* 12-16 확인: iPhone · iPad(사파리)는 길게 눌러도 contextmenu가 안 와서 메뉴가 안 떴음 — 손가락으로 0.5초 누르고 있으면(8px 안 움직임) 같은 메뉴(보드 OB-Image-Menu ④) */
    function lpOff() { clearTimeout(LP.t); LP.t = 0; }
    ed.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "touch") return; var box = e.target.closest && e.target.closest("#oePgs .ob-img"); if (!box) return;
      lpOff(); LP.x = e.clientX; LP.y = e.clientY;
      LP.t = setTimeout(function () { LP.t = 0; if (!box.isConnected) return; LP.at = Date.now(); var pw = box.closest(".oe-pw"); imMenu(pw ? +pw.dataset.i : E.selPi || 0, box.dataset.img, LP.x, LP.y); LP.arm = (E.ro && !E.ro.free) ? null : { box: box, x: LP.x, y: LP.y }; }, 500);
    }, true);
    /* #475 ④ 휴대폰 = 길게 누른 채 움직이면 메뉴가 닫히고 사진이 따라옴 */
    ed.addEventListener("touchmove", function (e) { if (LP.arm || LP.go) e.preventDefault(); }, { passive: false });
    ed.addEventListener("pointermove", function (e) {
      var a = LP.arm; if (!a || (Math.abs(e.clientX - a.x) < 6 && Math.abs(e.clientY - a.y) < 6)) return;
      LP.arm = null; LP.go = true; LP.at = 0; imClose(); if (!a.box.isConnected) return;
      imgDown({ button: 0, target: a.box, clientX: a.x, clientY: a.y, pointerType: "hold", preventDefault: function () {}, stopPropagation: function () {} });
    }, true);
    ["pointerup", "pointercancel"].forEach(function (k) { ed.addEventListener(k, function () { LP.arm = null; setTimeout(function () { LP.go = false; }, 0); }, true); });
    ed.addEventListener("pointermove", function (e) { if (LP.t && (Math.abs(e.clientX - LP.x) > 8 || Math.abs(e.clientY - LP.y) > 8)) lpOff(); }, true);
    ["pointerup", "pointercancel"].forEach(function (k) { ed.addEventListener(k, lpOff, true); });
    ed.addEventListener("paste", function (e) {   /* #396 ③ 사진을 고른 채 Ctrl+V(복사한 그림) = 바꾸기 */
      if (!E || !E.selId || (E.ro && !E.ro.free)) return;
      var f = Array.prototype.filter.call((e.clipboardData && e.clipboardData.files) || [], function (x) { return /^image\//.test(x.type); })[0];
      if (!f) { if (/^(INPUT|TEXTAREA)$/.test(e.target.tagName || "")) return; var tx = ((e.clipboardData && e.clipboardData.getData("text/plain")) || "").trim(), u = lkLooks(tx) ? lkNorm(tx) : null; if (!u) return; e.preventDefault(); e.stopPropagation(); imgLinkSet(E.selPi, E.selId, u); return; }   /* #548 주소를 붙여 넣으면 링크 */
      e.preventDefault(); e.stopPropagation(); imgReplace(E.selPi, E.selId, f);
    }, true);
  }
  /* doc = 고칠 세부 업무, 없으면 opt.team 팀에 새로(#333 ⑥ — 목록의 + 세부 업무 추가) */
  function open(doc, api, view, opt) {
    A = api; teardown(); ZM.v = 110; ZM.first = true; ZM.lv = 0; ZM.run = false; ZM.side = [];
    E = { doc: null, team: doc ? doc.team : "", cur: 0, hist: [], hi: -1, comp: false, slash: null, view: view, fresh: null, dq: "", gNew: false, ed: null };
    try { d.execCommand("defaultParagraphSeparator", false, "p"); d.execCommand("styleWithCSS", false, false); } catch (e) {}
    d.body.classList.add("oe-on");
    var anim = "";
    if (!doc) {
      var mt = A.myTeam(), team = (A.wide ? A.wide() : A.master()) ? ((opt && opt.team) || (mt && mt.id) || (A.sorted(A.M.teams)[0] || {}).id) : (opt && opt.team && A.canTeam && A.canTeam(opt.team) ? opt.team : (mt && mt.id));   /* #444 받은 파트에도 새 세부 업무 */
      if (!team) { E = null; A.H.toast("소속 파트가 비어 있어요. 소희수 프로에게 문의해 주세요."); A.back(); return; }
      E.team = team;
      if ((A.groupsFor ? A.groupsFor(team) : A.M.groups).length) { doc = (opt && opt.gid && blankAt(team, opt.gid, "")) || newDoc(team, opt && opt.gid); E.fresh = doc.id; anim = doc.id; }   /* 업무가 하나도 없으면 빈 화면에서 [+ 새 업무]부터 */
    }
    if (doc) openWay(doc);   /* #506 · #553 접힌 업무 · 하위를 바로 열면 그 길을 펼침 */
    E.first = true; mount(doc, anim);
    d.addEventListener("keydown", onKey, true); d.addEventListener("selectionchange", onSelChange); w.addEventListener("scroll", onEdScroll, true); w.addEventListener("wheel", zmWheel, ZMO);
    w.addEventListener("beforeunload", onBefore); w.addEventListener("hashchange", onHash); w.addEventListener("resize", onResize); w.addEventListener("pagehide", onHide);
    /* #346 ⑤ 자동 저장(자료실 반영)은 없음 — 쓰는 내용은 keepSoon()으로 이 브라우저에만 */
    if (repageNeed()) setTimeout(repageRun, 400);
  }
  /* #387 ③ 쪽 다시 나눔 — 쪽 글 값(줄 간격 · 간격 · 표)이 바뀌면 PAGE_REV를 올림. 마스터 관리자가 편집 화면을 열면 한 번,
     저장된 세부 업무 전부(모든 파트 · 비공개 포함)를 편집 화면과 같은 규칙으로 다시 나눠 한 번에 저장(버전 · 마지막 수정은 그대로, 저장 기록 '쪽 다시 나눔') */
  var PAGE_REV = "20261224a";   /* #579 B 글과 사진 간격(위 · 아래 16 · 옆 20) → 저장된 세부 업무를 한 번 다시 나눔(버전 그대로) · 앞: 20261215b #400 ②③ 목록 행간 · 쪽 나누기 규칙 */
  function repageNeed() { return !!(E && A.master && A.master() && A.pageRev && !A.ro() && A.pageRev() !== PAGE_REV); }
  function repageRun() {
    if (!repageNeed() || E.repaging || pendingDocs().length) return Promise.resolve(false);   /* 저장 안 한 것이 있으면 다음에 */
    var cur = E.doc, fresh = E.fresh, list = A.M.docs.filter(function (x) { return A.isLive(x) && x.pages && x.pages.length && !(A.drMeta && A.drMeta(x.id)) && !unsaved(x); }), out = [], i = 0;
    var ov = d.createElement("div"); ov.className = "oe-rpg"; ov.setAttribute("role", "status"); ov.innerHTML = '<div class="bx"><b>쪽을 다시 나누는 중이에요</b><span id="oeRpgN">0 / ' + list.length + '</span></div>'; d.body.appendChild(ov);
    E.repaging = true;
    function step() {
      if (!E) return Promise.resolve();
      if (i >= list.length) return Promise.resolve();
      var x = list[i++], cx = JSON.parse(JSON.stringify(x));
      mount(cx, "");
      var pages = flows().map(function (f, k) { return pgOf(f, k, cx.pages); });
      while (pages.length > 1 && !pages[pages.length - 1].blocks.length && !realN(pages[pages.length - 1])) pages.pop();
      if (JSON.stringify(pages) !== JSON.stringify(x.pages)) out.push({ x: x, pages: pages });
      var n = d.getElementById("oeRpgN"); if (n) n.textContent = i + " / " + list.length;
      return new Promise(function (r) { setTimeout(r, 0); }).then(step);
    }
    return (d.fonts && d.fonts.ready ? d.fonts.ready : Promise.resolve()).then(step).then(function () {
      if (!E) return false;
      out.forEach(function (o) { o.x.pages = o.pages; });
      return A.publishDocs(out.map(function (o) { return o.x; }), { repage: PAGE_REV }).then(function () { return true; }, function (er) {
        try { console.error("쪽 다시 나눔 저장 실패", er && (er.message || er)); } catch (e) {} return false;
      }).then(function (ok) {
        if (!E) return ok;
        E.repaging = false; ov.remove(); E.fresh = fresh;
        mount(cur && (A.M.docs.indexOf(cur) > -1) ? cur : null, "swap");
        if (ok && out.length) A.H.toast("쪽 글 값이 바뀌어 세부 업무 " + out.length + "개의 쪽을 다시 나눴어요");
        return ok;
      });
    }).catch(function (e) { if (E) { E.repaging = false; } ov.remove(); try { console.error(e); } catch (x) {} return false; });
  }
  /* #363 ⑤ 새 세부 업무 화면 가이드 5단계 — 그 관리자가 처음 열었을 때 한 번 */
  var etT = 0;
  /* #363 · #370 · #372 가이드 — 업무 없는 편집 화면('empty') · 새 세부 업무('editor') — 화면마다 처음 한 번(계정 기억) */
  function edTourSoon() {
    clearTimeout(etT); if (!w.OBTour || !E || isC() || E.repaging || w.OBTour.isOn()) return;
    var kind = !E.doc ? "empty" : E.fresh === E.doc.id ? "editor" : E.ro ? "" : "edit"; if (!kind) return;   /* #547 ④ 있는 세부 업무 = 새 가이드 edit(보기만 되는 중에는 안 띄움) */
    var sab = ((A.H.who && A.H.who()) || {}).sabun || "", doc0 = E.doc;
    (A.tourReady ? A.tourReady() : Promise.resolve()).then(function () {
      var saw = function (k) { return w.OBTour.seen(k, sab); };
      if (!E || E.doc !== doc0 || (kind === "empty" ? saw("empty") : saw("editor") || saw("edit"))) return;   /* editor · edit 중 하나를 봤으면 다른 하나는 저절로 안 뜸 */
      clearTimeout(etT); etT = setTimeout(function () { if (E && E.doc === doc0 && !w.OBTour.isOn() && !(kind === "edit" && E.ro)) edTour(sab, kind); }, 900);
    });
  }
  function edTour(sab, kind, again) {
    if (!w.OBTour || !E) return;
    if (sab == null) sab = ((A.H.who && A.H.who()) || {}).sabun || "";
    kind = kind || (!E.doc ? "empty" : E.fresh === E.doc.id ? "editor" : "edit");
    if (kind === "edit" && E.ro) return A.H.toast("지금은 보기만 할 수 있어요");
    var q = function (sel) { return function () { return d.querySelector(sel); }; };
    var tools = function () { var t = d.getElementById("oeTb"); return t && t.offsetWidth ? t : d.querySelector(".oe-twb"); };
    var PVS = { el: q('[data-oe="pv"]'), side: "left", title: "미리 보기", text: "업로드하기 전에\n어떻게 보이는지 먼저 볼 수 있어요." },
      UPS = { el: q("#oeSave"), side: "left", title: "업로드", text: "쓰는 동안 자동으로 저장돼요.\n저장만으로는 RC에게 안 보여요.\n[업로드]를 해야 RC가 볼 수 있어요." };
    /* #567 왼쪽 세 단계: 업무 목록의 줄 부분(짧으면 마지막 줄 아래까지만) · 지금 업무 묶음의 [세부 업무 추가](안 보이면 [새 업무]) · 작은 카드 */
    var DLL = function () { return d.querySelector("#oeDl .oe-dll"); };
    var rows = function () {
      var l = DLL(); if (!l || !l.offsetWidth || !l.children.length) return null;
      var box = function () { var l = DLL(), r = l.getBoundingClientRect(), z = l.lastElementChild.getBoundingClientRect(); return new DOMRect(r.left, r.top, r.width, Math.max(40, Math.min(r.bottom, z.bottom) - r.top)); };
      return { offsetWidth: l.offsetWidth, offsetHeight: l.offsetHeight, getClientRects: function () { return [box()]; }, getBoundingClientRect: box };
    };
    var adds = function () {
      var g = E && (E.doc || {}).gid, b = g && d.querySelector('#oeDl .oe-dadd[data-gid="' + g + '"]'), l = DLL(); if (b && b.offsetWidth && l) { var r = b.getBoundingClientRect(), p = l.getBoundingClientRect(); if (r.top >= p.top - 1 && r.bottom <= p.bottom + 1) return b; }
      return d.querySelector("#oeDl .oe-dnewg");
    };
    var cv = isC(), GA = { el: rows, side: "right", title: "업무 고르기", text: "세부 업무를 누르면 내용을,\n큰 업무를 누르면 표지를 고칠 수 있어요." },
      GB = { el: adds, side: "right", title: "업무 추가", text: "세부 업무는 [세부 업무 추가],\n큰 업무는 맨 아래 [새 업무]를 누르세요." },
      GC = { el: q("#oeMini"), side: "right", title: "공개 · 순서 · 지우기", text: cv ? "순서를 바꿀 수 있어요." /* #580 E */ : "업무를 공개/비공개로 전환하거나\n순서를 바꿀 수 있어요." };
    var vers = E.doc && A.remoteDoc && A.remoteDoc(E.doc.id);
    var steps = kind === "empty" ? [
      { el: function () { return d.querySelector("#oeDl .ob-tnew") || d.querySelector("#oeDl .oe-dnewg"); }, side: "right", title: "업무 만들기", text: "[+ 새 업무]를 누르고\n업무 이름을 적어 주세요. (예: 경비 · 회계)" },
      { el: tools, side: "left", title: "쓰기 도구", text: "글자 굵기 · 색을 바꾸고 표 · 사진을 넣는 곳이에요.\n세부 업무를 만들면 쓸 수 있어요." },
      UPS
    ] : kind === "editor" ? [
      { el: q("#oeDl .oe-di.cur .oe-din"), side: "right", title: "세부 업무 이름", text: "이름을 적고\nEnter를 누르세요." },
      { el: q("#oePgs .oe-own"), side: "bottom", title: "담당자", text: "이름을 입력하면 목록에서 찾아 줘요.\n최대 10명까지 넣을 수 있어요." },
      GA, GC, PVS, UPS
    ] : [
      GA, GB, GC, PVS, UPS,
      { el: q(".oe-vh"), skip: function () { return !vers || cv; }, side: "left", title: "이전 버전", text: "업로드한 내용이 여기 쌓여요.\n최근 2개의 버전까지만 남아요." }
    ];
    w.OBTour.start(kind, steps.filter(function (s) { return s.el(); }).concat(w.OBTour.tail()), { sabun: sab, onEnd: function () { var n = d.querySelector("#oeDl .oe-di.cur .oe-din"); if (n && E && E.doc && !E.doc.title) n.focus(); } });
  }
  /* #371 처음 [저장]이 된 직후 한 번: 맨 위 '사이트 반영' 표시 설명(실패했을 땐 안 띄움) */
  function saveTourSoon() {
    if (!w.OBTour) return; var sab = ((A.H.who && A.H.who()) || {}).sabun || "";
    if (w.OBTour.seen("save", sab)) return;
    setTimeout(function () { if (!w.OBTour.isOn() && !w.OBTour.seen("save", sab)) w.OBTour.start("save", [Object.assign(w.OBTour.saveStep(), { solo: true, btn: "확인" })], { sabun: sab }); }, 600);
  }
  function quiet() { if (!E) return; keep(); w.removeEventListener("beforeunload", onBefore); }
  /* #398 같은 파트에서 바뀐 것 — 목록 · 노란 점 · 보기만 화면 · 버전 줄 바로 */
  function rtSync(o) {
    if (!E) return; o = o || {};
    if (E.doc && o.got && o.got.indexOf(E.doc.id) > -1 && E.ro && !E.ro.free) roShow();   /* 이미 받아 옴 — 다시 묻지 않음 */
    else if (E.doc && o.ids && o.ids.indexOf(E.doc.id) > -1 && E.ro && !E.ro.free) roPull();
    if (E.doc && o.freed && o.freed.indexOf(E.doc.id) > -1 && E.ro) roPoll();
    if (!(o.ids && o.ids.length) && !(o.got && o.got.length) && !(o.freed && o.freed.length) && !o.up) { dotsSync(); saveSync(); return; }   /* 12-15 바뀐 것이 없으면 목록을 다시 그리지 않음 */
    if (rtBusy()) { clearTimeout(E.rtT); E.rtT = setTimeout(function () { rtSync(o); }, 900); return; }   /* 쓰는 중 · 끌어 고르는 중 · 이름 칸 → 손 뗀 뒤에 */
    if (!E.ed) drawDocs(); dotsSync(); dbx(); if (o.up) { head(); markOff(); } saveSync();
  }
  var PTR = false; d.addEventListener("pointerdown", function () { PTR = true; }, true); ["pointerup", "pointercancel"].forEach(function (k) { w.addEventListener(k, function () { PTR = false; }, true); });
  function rtBusy() {
    if (PTR || E.comp) return true;
    var ae = d.activeElement; if (ae && ae.closest && ae.closest("#oeDl") && /^(INPUT|TEXTAREA)$/.test(ae.tagName)) return true;
    var s0 = w.getSelection && w.getSelection(); if (s0 && !s0.isCollapsed) return true;
    return false;
  }
  w.OBEdit = { rtSync: rtSync, other: other, isRo: function () { return !!(E && E.ro && !E.ro.free); }, drState: function (st, by) { if (!E) return; if (st === "locked" && by && E.doc && !E.ro) roOn(by); if (st === "ok" && E.drSaving && !E.drPend) { E.drSaving = false; E.drOkAt = Date.now(); setTimeout(drFlash, 0); } if (st === "fail") E.drSaving = false; saveSync(); dbx(); }   /* #496 뒤에서 다시 보내기가 되면 자동 저장됨 */, repage: function () { return repageRun(); }, PAGE_REV: PAGE_REV, tour: function () { edTour(null, null, true); }, quiet: quiet, curId: function () { return PEEK || (E && E.doc ? E.doc.id : ""); }, peek: peek, open: open, close: close, flush: function () { return E ? flush() : false; }, isOpen: function () { return !!E; }, save: doSave, pending: pending, xsInfo: function () { return E && E.xs ? xsRanges().map(function (q) { return { pi: q.pi, t: q.r.toString() }; }) : null; }, pvN: function () { return E ? (E.pvN | 0) : 0; }, pvBack: function () { return E ? (E.pvBack | 0) : 0; }, pvMax: function () { return E ? Math.round(E.pvMax || 0) : 0; }, pvSkip: function () { return E ? (E.pvSkip | 0) : 0; }, askLeave: function (go) { if (!E) return go(); askLeave(go); } };
})(window);
