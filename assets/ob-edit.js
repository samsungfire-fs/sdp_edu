/* 온보딩북 — 관리자 편집 화면(#303 ③ · 캔버스 OB-Editor · OB-Editor-States · OB-Editor-Preview)
   워드처럼 쓰는 화면: 쪽(A4)마다 글 칸 · 도구 줄 · / 빠른 추가 · 자동 목록 · 표 · 안내/경로 상자 · 되돌리기 · [저장](#327) · [미리 보기](#319 ①).
   쓰는 내용은 ob-admin.js의 초안(이 브라우저 · 잠금)에 저장. 사진(④) · 자료실에 올리기(⑤)는 다음 단계. */
(function (w) {
  "use strict";
  var d = document, A = null, E = null;
  var IC = {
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
      case "call": return '<div class="ob-call"><span class="ci" contenteditable="false">' + svg(CI_CALL, 18, 2.2) + '</span><div class="oe-cb"><b class="ct" data-ph="제목(예: 물어볼 곳)">' + esc(b.title || "") + '</b><div class="oe-cx" data-ph="설명을 적어 주세요">' + (cl(b.html) || '') + '</div></div></div>';
      case "path": return '<div class="ob-path"><span class="pi" contenteditable="false">' + svg(CI_PATH, 18, 2.4) + '</span><div class="oe-px" data-ph="메뉴 이름을 적고 > 를 치면 › 로 바뀌어요">' + (b.steps || []).map(esc).join('<span class="gt">›</span>') + '</div></div>';
      case "hr": return '<hr class="ob-hr" contenteditable="false">';
      default: return '<p class="ob-p' + al(b) + '">' + (cl(b.html) || '<br>') + '</p>';
    }
  }
  function alOf(el) { return el.classList.contains("ob-al-c") ? "c" : el.classList.contains("ob-al-r") ? "r" : ""; }
  function inner(el) { var h = w.OBP.clean(el.innerHTML).replace(/^(\s|<br>)+$/, "").replace(/<br>$/, ""); return h; }
  function parseFlow(flow) {
    var out = [];
    Array.prototype.forEach.call(flow.children, function (c) {
      if (c.classList.contains("ob-shim")) return;
      var t = c.tagName, b;
      if (t === "H3") b = { t: "h", html: inner(c) };
      else if (t === "UL" || t === "OL") { b = { t: t === "UL" ? "ul" : "ol", html: w.OBP.clean(c.innerHTML) }; if (t === "OL" && +c.getAttribute("start") > 1) b.start = +c.getAttribute("start"); }
      else if (t === "TABLE") b = { t: "tbl", html: w.OBP.clean(c.innerHTML) };
      else if (t === "HR") b = { t: "hr" };
      else if (c.classList.contains("ob-call")) { var ct = c.querySelector(".ct"), cx = c.querySelector(".oe-cx"); b = { t: "call", title: ct ? ct.textContent.trim() : "", html: cx ? inner(cx) : "" }; }
      else if (c.classList.contains("ob-path")) { var px = c.querySelector(".oe-px"); b = { t: "path", steps: (px ? px.textContent : "").split("›").map(function (s) { return s.trim(); }).filter(Boolean) }; }
      else b = { t: "p", html: inner(c) };
      var a = (b.t === "p" || b.t === "h") ? alOf(c) : ""; if (a) b.al = a;
      if (b.t === "h" && !b.html) return;   /* 빈 제목 자리는 저장하지 않음 */
      out.push(b);
    });
    while (out.length && (out[out.length - 1].t === "p" || out[out.length - 1].t === "h") && !out[out.length - 1].html) out.pop();   /* 쪽 끝 빈 줄(빈 제목 자리 포함)은 저장하지 않음 */
    return out;
  }

  /* ---------- 커서 ---------- */
  function sel() { var s = w.getSelection(); return s && s.rangeCount ? s.getRangeAt(0) : null; }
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

  /* ---------- 화면 ---------- */
  function offTag() { return E.doc && E.doc.off ? '<span class="oe-offt">' + svg(IC.eyex, 14, 2.2) + '비공개 · 자료실에 안 보여요</span>' : ''; }
  function meta(total) { return { g: A.groupOf(E.doc.gid) || {}, doc: E.doc, team: A.teamOf(E.doc.team) || {}, total: total || E.doc.pages.length }; }
  function whoHtml() {
    var x = E.doc, e = A.when(x.edited || x.updated), c = A.when(x.created);
    if (E.fresh === x.id) return '<span><b>' + esc(x.createdBy || "") + '</b> 등록 · ' + (c || "—") + '</span><span>방금 만들었어요</span>';   /* #333 ④ */
    return '<span><b>' + esc(x.editedBy || "") + '</b> 마지막 수정 · ' + (e || "—") + '</span>' + (c ? '<span>' + esc(x.createdBy || "") + ' 등록 · ' + c + '</span>' : '');
  }
  function sb(cmd, label, ic, extra) { return '<button type="button" class="oe-sb" data-cmd="' + cmd + '" aria-pressed="false"' + (extra || "") + '>' + (ic ? svg(ic, 16, 2.2) : '') + '<span>' + label + '</span></button>'; }
  var MAC = /Mac|iPhone|iPad/.test(navigator.platform);
  /* #343 오른쪽 '쓰기 도구' 카드(위 도구 줄 대신) — 좁은 화면에서는 쪽 오른쪽 위 ✎ 버튼으로 떠 있는 창 */
  function toolsCard() {
    return '<div class="oe-card oe-tools" id="oeTb" role="toolbar" aria-label="쓰기 도구"><div class="oe-cardh">' + svg('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>', 17, 2.3) + '쓰기 도구<button type="button" class="oe-twx" data-oe="toolsx" aria-label="쓰기 도구 닫기">' + svg(IC.x, 16, 2.4) + '</button></div>' +
      '<div class="oe-sg"><span class="lb">글 모양</span><div class="g2">' + sb("h", "제목") + sb("p", "본문") +
      '<button type="button" class="oe-sb" data-cmd="b" aria-pressed="false"><b class="gl">가</b><span>굵게</span></button><button type="button" class="oe-sb" data-cmd="u" aria-pressed="false"><u class="gl">가</u><span>밑줄</span></button></div></div>' +
      '<div class="oe-sg"><span class="lb">정렬 · 목록</span><div class="g3">' + sb("al", "왼쪽", IC.al) + sb("ac", "가운데", IC.ac) + sb("ar", "오른쪽", IC.ar) + '</div><div class="g2">' + sb("ul", "• 목록", IC.ul) + sb("ol", "1. 목록", IC.ol) + '</div></div>' +
      '<div class="oe-sg"><span class="lb">넣기</span><div class="g2">' + sb("img", "사진", IC.img) + sb("tbl", "표", IC.tbl) + sb("call", "안내 상자", IC.call) + sb("path", "경로 상자", IC.path) + sb("hr", "구분선", IC.hr) + sb("link", "링크", IC.link) + '</div>' +
      '<button type="button" class="oe-sb full" data-cmd="page">' + svg(IC.plus, 16, 2.6) + '<span>쪽 추가</span></button></div>' +
      '<div class="oe-sft">' + sb("undo", "되돌리기", IC.undo, ' disabled') + sb("redo", "다시", IC.redo, ' disabled') +
      '<span class="sl"><kbd>/</kbd> 빠른 추가 · <button type="button" class="oe-kl" data-oe="keys">단축키</button></span></div></div>';
  }
  function newCard() {
    return '<div class="oe-card oe-newc"><div class="oe-cardh">' + svg(IC.plus, 18, 2.4) + '새 세부 업무</div>' +
      '<p><b>이름 · 순서</b> — 왼쪽 목록에서. 끌어서 순서 바꾸기</p><p><b>담당자 · 한 줄 설명</b> — 1쪽 표에서 바로</p><p><b>담당 파트</b> — 내 파트로 고정</p></div>';
  }
  function shell() {
    var x = E.doc, empty = !x, g = x ? A.groupOf(x.gid) || {} : {}, t = A.teamOf(E.team) || {};
    return '<div class="oe' + (empty ? ' oe-empty' : '') + '" id="obEd">' +
      '<div class="oe-hd"><button type="button" class="oe-back" data-oe="back">' + svg(IC.back, 18, 2.5) + '온보딩북 목록</button>' +
      '<div class="oe-crumb"><span class="pa" id="oeCrumb">' + esc(t.name || "") + (empty ? '' : ' · ' + esc(g.name || "") + ' ›') + '</span><h1 class="oe-tt" id="oeTt">' + esc(x ? x.title || "" : "") + '</h1><span id="oeChip">' + (x ? offTag() : '') + '</span></div>' +
      (empty ? '' : '<div class="oe-who" id="oeWho">' + whoHtml() + '</div><span class="oe-sep"></span>' +
      '<span id="oeVis">' + A.visBtn(x, false, ' data-oe="vis"') + '</span>' +
      '<button type="button" class="ob-btn ob-b2 oe-hb" data-oe="pv">' + svg(IC.eye, 18, 2.2) + '미리 보기</button>' +
      '<button type="button" class="oe-save" id="oeSave" data-oe="save" title="누르면 자료실에 바로 반영돼요" disabled>' + svg(IC.ok, 16, 2.6) + '<span class="l">저장됨</span><kbd>' + (MAC ? '⌘S' : 'Ctrl+S') + '</kbd><i class="dot"></i></button>') + '</div>' +
      '<div class="oe-body"><aside class="oe-dl" id="oeDl"></aside><aside class="oe-pl"><div class="oe-plh"><b>쪽</b><span id="oePc"></span></div><div class="oe-th" id="oeTh"></div>' +
      '<button type="button" class="oe-padd" data-oe="padd"' + (empty ? ' disabled' : '') + '>' + svg(IC.plus, 17, 2.6) + '쪽 추가</button></aside>' +
      '<div class="oe-cv" id="oeCv"><div class="oe-twbw"><button type="button" class="oe-twb" data-oe="tools" aria-label="쓰기 도구" aria-expanded="false" title="쓰기 도구">' + svg('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>', 19, 2.3) + '</button></div>' +
      (empty ? '<div class="oe-nodoc">' + svg(IC.info, 20, 2.3) + '<span>왼쪽에서 <b>[+ 새 업무]</b>를 눌러 시작해요</span></div>' : '') + '<div class="oe-pgs" id="oePgs"></div></div>' +
      '<aside class="oe-rp" id="oeRp">' + toolsCard() + (x && E.fresh === x.id ? newCard() : '') + '</aside></div>' +
      '<div class="oe-pop" id="oePop" hidden></div><div class="oe-ttools" id="oeTT" hidden></div></div>';
  }
  function keysDlg() {
    var k = function (keys, t) { return '<div class="oe-kr"><span>' + keys.map(function (z) { return '<kbd>' + z + '</kbd>'; }).join("") + '</span><em>' + t + '</em></div>'; };
    A.H.modal.show('<div class="oa-mw oe-keys"><h3 id="modalT">단축키</h3>' + k(["1", ".", "스페이스"], "번호 목록") + k(["-", "스페이스"], "점 목록") + k(["Tab"], "목록 들여쓰기") + k(["Shift", "Tab"], "내어쓰기") + k(["/"], "넣을 것 고르기") +
      k([MAC ? "⌘" : "Ctrl", "B"], "굵게") + k([MAC ? "⌘" : "Ctrl", "Z"], "되돌리기") + k([MAC ? "⌘" : "Ctrl", "S"], "저장") + '<div class="bt"><button type="button" class="bb p rp" data-close data-ok>닫기</button></div></div>', "");
  }

  /* ---------- 쪽 그리기 ---------- */
  function scale() { var cv = d.getElementById("oeCv"); if (!cv) return 1; var avail = cv.clientWidth - 8; return Math.min(1, Math.max(0.3, avail / PW)); }
  function pageEl(i, blocks) {
    var m = meta(), pg = E.doc.pages[i] || { blocks: [], imgs: [] };
    var tmp = d.createElement("div");
    tmp.innerHTML = w.OBP.pageHtml(m, i, { root: "" }).replace('<div class="ob-flow">', '<div class="ob-flow oe-flow" contenteditable="true" spellcheck="false" data-ph="' + (i === 0 ? '여기를 눌러 내용을 적어 주세요' : '내용을 적어 주세요') + '">');
    var page = tmp.firstElementChild, flow = page.querySelector(".oe-flow");
    flow.innerHTML = (blocks || pg.blocks || []).map(editHtml).join("") || (i === 0 ? '<h3 class="ob-h"><br></h3><p class="ob-p"><br></p>' : '<p class="ob-p"><br></p>');
    decorate(page);
    var wrapEl = d.createElement("div"); wrapEl.className = "oe-pw"; wrapEl.dataset.i = i;
    wrapEl.innerHTML = '<div class="oe-pn"><b>' + (i + 1) + '쪽</b><span> / ' + E.doc.pages.length + '쪽</span></div><div class="oe-ps"></div><div class="oe-over" hidden>' + svg(IC.info, 15, 2.4) + '이 쪽에 다 안 들어가요. 표나 상자를 나눠 주세요.</div>';
    wrapEl.querySelector(".oe-ps").appendChild(page);
    return wrapEl;
  }
  function flows() { return Array.prototype.slice.call(d.querySelectorAll("#oePgs .oe-flow")); }
  function drawPages(keepCaret) {
    var box = d.getElementById("oePgs"); if (!box) return;
    box.innerHTML = "";
    E.doc.pages.forEach(function (pg, i) { box.appendChild(pageEl(i)); });
    sizePages(); E.doc.pages.forEach(function (pg, i) { var p = box.children[i].querySelector(".ob-page"); w.OBP.wrap(p, pg); });
    numPages(); drawThumbs();
  }
  function sizePages() {
    var k = scale(); E.k = k;
    Array.prototype.forEach.call(d.querySelectorAll("#oePgs .oe-ps"), function (ps) { ps.style.width = (PW * k) + "px"; ps.style.height = (1123 * k) + "px"; var p = ps.firstElementChild; p.style.transform = "scale(" + k + ")"; });
  }
  function numPages() {
    var n = d.querySelectorAll("#oePgs .oe-pw").length, pc = d.getElementById("oePc"); if (pc) pc.textContent = n + "쪽";
    Array.prototype.forEach.call(d.querySelectorAll("#oePgs .oe-pw"), function (pw, i) {
      pw.dataset.i = i; pw.querySelector(".oe-pn").innerHTML = '<b>' + (i + 1) + '쪽</b><span> / ' + n + '쪽</span>';
      var f = pw.querySelector(".ob-pfoot span:last-child"); if (f) f.textContent = (i + 1) + " / " + n;
    });
  }
  /* 머리(1쪽 제목 · 담당 칸) · 쪽 머리 줄은 업무 정보에서 오므로 바뀌면 그것만 다시 */
  function refreshHeads() {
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
  function drawThumbs(soon) {
    clearTimeout(thT); if (!E || !E.doc) return;
    if (soon) { thT = setTimeout(function () { drawThumbs(); }, 700); return; }
    var th = d.getElementById("oeTh"); if (!th) return;
    var blocks = flows().map(parseFlow), n = blocks.length, m = meta(n), k = 0.2, cur = E.cur || 0;
    th.innerHTML = blocks.map(function (b, i) {
      var pg = { blocks: b, imgs: (E.doc.pages[i] || {}).imgs || [] }, md = { g: m.g, team: m.team, total: n, doc: Object.assign({}, E.doc, { pages: blocks.map(function (bb, j) { return j === i ? pg : { blocks: [], imgs: [] }; }) }) };
      return '<div class="oe-tw' + (i === cur ? ' on' : '') + '" data-pi="' + i + '"><span class="no">' + (i + 1) + '</span><button type="button" class="oe-tbtn" data-oe="pgo" data-pi="' + i + '" aria-label="' + (i + 1) + '쪽으로"><span class="oe-tsc" style="width:' + PW * k + 'px;height:' + 1123 * k + 'px"><span style="transform:scale(' + k + ');transform-origin:0 0;display:block">' + w.OBP.pageHtml(md, i, { root: "" }) + '</span></span></button>' +
        '<span class="oe-tact"><button type="button" data-oe="pup" data-pi="' + i + '"' + (i ? '' : ' disabled') + ' aria-label="위로">' + svg(IC.au, 16, 2.5) + '</button><button type="button" data-oe="pdn" data-pi="' + i + '"' + (i < n - 1 ? '' : ' disabled') + ' aria-label="아래로">' + svg(IC.ad, 16, 2.5) + '</button>' +
        '<button type="button" class="er" data-oe="pdel" data-pi="' + i + '"' + (n > 1 ? '' : ' disabled') + ' aria-label="이 쪽 지우기">' + svg(IC.bin, 15, 2.3) + '</button></span></div>';
    }).join("");
  }

  /* ---------- 넘치면 다음 쪽으로(#303 · onboard.css '넘친 글은 편집기가 다음 쪽으로 옮김') ---------- */
  function reflow() {
    var r = sel(), keep = r ? { sc: r.startContainer, so: r.startOffset, ec: r.endContainer, eo: r.endOffset } : null, moved = false;
    for (var i = 0; i < flows().length; i++) {
      var fl = flows()[i], pin = fl.parentNode, lim = pin.clientHeight, pw = fl.closest(".oe-pw");
      var blks = function () { return Array.prototype.filter.call(fl.children, function (c) { return !c.classList.contains("ob-shim"); }); };
      var guard = 0;
      while (guard++ < 200) {
        var bs = blks(), last = bs[bs.length - 1]; if (!last) break;
        if (fl.offsetTop + last.offsetTop + last.offsetHeight <= lim + 0.5) break;
        if (bs.length < 2) break;
        var next = flows()[i + 1];
        if (!next) { addPage(i + 1, true); next = flows()[i + 1]; }
        var nf = next.firstElementChild;
        if (nf && nf.tagName === "P" && !nf.textContent && next.children.length === 1) nf.remove();   /* 빈 쪽의 빈 줄 자리 */
        next.insertBefore(last, next.firstChild); moved = true;
      }
      var b2 = blks(), l2 = b2[b2.length - 1];
      pw.querySelector(".oe-over").hidden = !(l2 && fl.offsetTop + l2.offsetTop + l2.offsetHeight > lim + 0.5);
    }
    if (moved && keep) { try { var nr = d.createRange(); nr.setStart(keep.sc, keep.so); nr.setEnd(keep.ec, keep.eo); var f = flowOf(keep.sc); if (f) { f.focus({ preventScroll: true }); var s = w.getSelection(); s.removeAllRanges(); s.addRange(nr); var be = blockOf(keep.sc); if (be && be.scrollIntoView) be.scrollIntoView({ block: "nearest" }); } } catch (e) {} }
    if (moved) drawThumbs(true);
  }

  /* ---------- 고친 것 · 저장(#327) ---------- */
  var SV = { st: "saved", t: 0 };
  function saveBtn(st) {
    var prev = SV.st; SV.st = st; var b = d.getElementById("oeSave"); if (!b) return;
    b.className = "oe-save st-" + st + (st === "saved" && prev === "saving" ? " just" : ""); b.disabled = st === "saved" || st === "saving";
    var l = b.querySelector(".l"), ic = b.firstElementChild;
    if (st === "dirty") { l.textContent = "저장"; ic.outerHTML = svg(IC.ok, 16, 2.6); }
    else if (st === "saving") { l.textContent = "저장하는 중…"; ic.outerHTML = svg(IC.spin, 16, 2.6).replace('class="ob-ic"', 'class="ob-ic oe-spin"'); }
    else if (st === "saved") { l.textContent = "저장됨"; ic.outerHTML = svg(IC.ok, 16, 2.6); }
    else { l.textContent = "다시 저장"; ic.outerHTML = svg(IC.retry, 16, 2.4); }
  }
  function dirty() { if (SV.st !== "dirty") saveBtn("dirty"); keepSoon(); }
  /* 화면의 글 칸 → 초안(쪽마다 글 · 사진 자리는 그대로) */
  function flush() {
    if (!E || !E.doc || E.reverted) return false;
    var fs = flows(), old = JSON.stringify(E.doc.pages), pages = fs.map(function (f, i) { return { blocks: parseFlow(f), imgs: ((E.doc.pages[i] || {}).imgs) || [] }; });
    var changed = JSON.stringify(pages) !== old;
    if (changed) { E.doc.pages = pages; A.touch([E.doc]); }
    return changed;
  }
  /* #346 [저장] = 자료실에 바로 반영(빈 이름 · 담당자는 빨갛게 — #339 ⑨) */
  function doSave() {
    if (!E || !E.doc) return Promise.resolve(true);
    flush();
    if (!A.isDirty(E.doc) && SV.st !== "fail") { saveBtn("saved"); return Promise.resolve(true); }
    if (!need()) return Promise.resolve(false);
    var x = E.doc; saveBtn("saving");
    return A.publishDoc(x).then(function () {
      if (!E || E.doc !== x) return true;
      E.fresh = null; saveBtn("saved"); head(); markOff(); var nc = d.querySelector("#oeRp .oe-newc"); if (nc) nc.remove(); A.H.toast("저장했어요 · 자료실에 바로 반영돼요"); return true;
    }, function (er) {
      if (E && E.doc === x) saveBtn("fail");
      A.H.toast(er && er.message === "notoken" ? "저장소에 연결되지 않아 저장하지 못했어요. 설정에서 연결을 확인해 주세요" : "저장하지 못했어요. 인터넷 연결을 확인하고 [다시 저장]을 눌러 주세요");
      return false;
    });
  }
  /* 저장 안 한 내용은 이 브라우저에만 몰래(#346 ⑤ — 화면 표시 없음) */
  var kpT = 0;
  function keep() { clearTimeout(kpT); if (!E || !E.doc) return Promise.resolve(true); flush(); if (SV.st === "dirty" && !A.isDirty(E.doc)) saveBtn("saved"); return A.save(); }
  function keepSoon() { clearTimeout(kpT); kpT = setTimeout(keep, 1200); }
  /* 저장 안 하고 다른 세부 업무 · 목록으로 가려 하면 */
  function leave(go) {
    if (!E || !E.doc || E.reverted || A.M.docs.indexOf(E.doc) < 0) return go();
    flush();
    if (!A.isDirty(E.doc) || (E.fresh === E.doc.id && dropBlank(E.doc, true))) return go();
    A.H.modal.show('<div class="oa-mw"><span class="mi">' + svg(IC.info, 22, 2.3) + '</span><h3 id="modalT">저장하지 않은 내용이 있어요.</h3><p>저장하면 자료실에 바로 반영돼요. 저장하지 않으면 마지막으로 저장한 내용으로 돌아가요.</p><div class="bt"><button type="button" class="bb g rp" data-oelv="x">저장 안 함</button><button type="button" class="bb p rp" data-ok data-oelv="s">저장하고 이동</button></div></div>', "");
    var mb = d.getElementById("modalBox");
    mb.querySelector('[data-oelv="x"]').addEventListener("click", function () { A.H.modal.close(); var x = E.doc; A.revert(x); E.reverted = true; SV.st = "saved"; go(); });
    mb.querySelector('[data-oelv="s"]').addEventListener("click", function () { A.H.modal.close(); doSave().then(function (ok) { if (ok) go(); }); });
  }
  function head() {   /* 머리 줄: 상태 칩 · 수정/등록 · 올리기 버튼 */
    if (!E || !E.doc) return;
    var c = d.getElementById("oeChip"); if (c) c.innerHTML = offTag();
    var wh = d.getElementById("oeWho"); if (wh) wh.innerHTML = whoHtml();
    var vb = d.getElementById("oeVis"); if (vb) vb.innerHTML = A.visBtn(E.doc, false, ' data-oe="vis"');
  }

  /* ---------- 되돌리기(쪽 전체 사진첩) ---------- */
  function snap() { return JSON.stringify(flows().map(parseFlow)); }
  function commit() {
    var s = snap(); if (E.hist[E.hi] === s) return;
    E.hist = E.hist.slice(0, E.hi + 1); E.hist.push(s); if (E.hist.length > 120) E.hist.shift(); E.hi = E.hist.length - 1; undoBtns();
  }
  var cmT = 0; function commitSoon() { clearTimeout(cmT); cmT = setTimeout(commit, 500); }
  function undoBtns() { var u = d.querySelector('[data-cmd="undo"]'), r = d.querySelector('[data-cmd="redo"]'); if (u) u.disabled = E.hi <= 0; if (r) r.disabled = E.hi >= E.hist.length - 1; }
  function restore(s) {
    var bl = JSON.parse(s), ci = E.cur || 0;
    E.doc.pages = bl.map(function (b, i) { return { blocks: b, imgs: ((E.doc.pages[i] || {}).imgs) || [] }; });
    if (!E.doc.pages.length) E.doc.pages = [{ blocks: [], imgs: [] }];
    drawPages(); var f = flows()[Math.min(ci, flows().length - 1)]; if (f) caretIn(f.lastElementChild || f, true);
    reflow(); dirty(); undoBtns();
  }
  function undo() { clearTimeout(cmT); commit(); if (E.hi > 0) { E.hi--; restore(E.hist[E.hi]); } }
  function redo() { if (E.hi < E.hist.length - 1) { E.hi++; restore(E.hist[E.hi]); } }
  function changed(structural) { dirty(); if (structural) { clearTimeout(rfT); reflow(); commit(); } else { commitSoon(); reflowSoon(); } drawThumbs(true); }
  var rfT = 0; function reflowSoon() { clearTimeout(rfT); rfT = setTimeout(function () { if (!E.comp) reflow(); }, 120); }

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
    var c = cur(); if (!c || !c.b || !/^(P|H3)$/.test(c.b.tagName)) { A.H.toast("정렬은 제목 · 본문 줄에서 쓸 수 있어요"); return; }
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
    if (after.length) { var nl = d.createElement(list.tagName); nl.className = list.className; after.forEach(function (x) { nl.appendChild(x); }); p.parentNode.insertBefore(nl, p.nextSibling); }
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
    changed(true);
  }
  function tableHtml(r, c) {
    var h = '<tbody>'; for (var i = 0; i < r; i++) { h += '<tr>'; for (var j = 0; j < c; j++) h += i === 0 ? '<th><br></th>' : '<td><br></td>'; h += '</tr>'; } return h + '</tbody>';
  }
  function insTable(r, c) { var t = d.createElement("table"); t.className = "ob-tbl"; t.innerHTML = tableHtml(r, c); insertBlock(t, t.querySelector("th")); }
  function insCall() { var t = d.createElement("div"); t.innerHTML = editHtml({ t: "call", title: "", html: "" }); var el = t.firstElementChild; insertBlock(el, el.querySelector(".ct")); }
  function insPath() { var t = d.createElement("div"); t.innerHTML = editHtml({ t: "path", steps: [] }); var el = t.firstElementChild; insertBlock(el, el.querySelector(".oe-px")); }
  function insHr() { var t = d.createElement("hr"); t.className = "ob-hr"; t.setAttribute("contenteditable", "false"); insertBlock(t); }
  function addPage(at, silent) {
    var box = d.getElementById("oePgs"), n = flows().length; at = at == null ? (E.cur || 0) + 1 : at;
    E.doc.pages.splice(at, 0, { blocks: [], imgs: [] });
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
    g.addEventListener("click", function (e) { var t = e.target.closest("i"); if (!t) return; popClose(); restoreSel(); insTable(+t.dataset.r, +t.dataset.c); });
  }
  function keepSel() { var r = sel(); E.popSave = r && flowOf(r.startContainer) ? r.cloneRange() : null; }
  function restoreSel() { var r = E.popSave; if (!r) return; var f = flowOf(r.startContainer); if (f) f.focus({ preventScroll: true }); var s = w.getSelection(); s.removeAllRanges(); s.addRange(r); }
  function linkPop(btn) {
    var c = cur(); if (!c) { A.H.toast("링크를 걸 글자를 먼저 골라 주세요"); return; }
    keepSel(); var a0 = (c.r.startContainer.nodeType === 1 ? c.r.startContainer : c.r.startContainer.parentNode).closest("a");
    var p = pop('<div class="oe-ph">링크</div><div class="oe-lk"><input class="k-in" id="oeLk" placeholder="https://" value="' + esc(a0 ? a0.getAttribute("href") : "") + '" autocomplete="off"><button type="button" class="ob-btn ob-b1" id="oeLkGo">넣기</button></div>' +
      (a0 ? '<button type="button" class="oe-lnk" id="oeLkX">링크 빼기</button>' : '<p class="oe-pn2">' + (c.r.collapsed ? '고른 글자가 없으면 주소가 글자로 들어가요' : '고른 글자에 링크가 걸려요') + '</p>'), btn, "lk");
    var inp = p.querySelector("#oeLk"); setTimeout(function () { inp.focus(); }, 20);
    function go() {
      var u = inp.value.trim(); if (!u) return;
      if (!/^(https?:|mailto:|tel:)/i.test(u)) u = /@/.test(u) && !/\//.test(u) ? "mailto:" + u : "https://" + u;
      popClose(); restoreSel(); var r = sel();
      if (r && r.collapsed && !a0) { var a = d.createElement("a"); a.href = u; a.textContent = u.replace(/^mailto:|^https?:\/\//, ""); r.insertNode(a); r.setStartAfter(a); r.collapse(true); var s = w.getSelection(); s.removeAllRanges(); s.addRange(r); }
      else if (a0 && r && r.collapsed) a0.setAttribute("href", u);
      else d.execCommand("createLink", false, u);
      changed(true);
    }
    p.querySelector("#oeLkGo").addEventListener("click", go);
    inp.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); go(); } if (e.key === "Escape") { e.preventDefault(); popClose(); restoreSel(); } });
    var x = p.querySelector("#oeLkX"); if (x) x.addEventListener("click", function () { popClose(); restoreSel(); var t = d.createTextNode(a0.textContent); a0.replaceWith(t); changed(true); });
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
      var t = d.createElement("template"); t.innerHTML = html;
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
          var hh = w.OBP.clean(c.innerHTML).replace(/<a>|<\/a>/g, "").trim(); if (hh && hh !== "<br>") out.push({ t: "p", html: hh });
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
    var cd = e.clipboardData, html = cd.getData("text/html"), text = cd.getData("text/plain");
    var inCell = cellOf(c.r.startContainer), inBox = c.b && (c.b.classList.contains("ob-call") || c.b.classList.contains("ob-path"));
    if (inCell || inBox || (!html && text.indexOf("\n") < 0 && text.indexOf("\t") < 0)) { d.execCommand("insertText", false, text.replace(/\r?\n/g, " ")); changed(true); return; }
    var bl = blocksFrom(html, text);
    if (bl.length === 1 && bl[0].t === "p") { d.execCommand("insertHTML", false, bl[0].html); changed(true); return; }
    var frag = d.createElement("div"); frag.innerHTML = bl.map(editHtml).join("");
    var ref = c.b, lastEl = null;
    Array.prototype.slice.call(frag.children).forEach(function (el) { if (ref && ref.tagName === "P" && !ref.textContent.trim()) { ref.replaceWith(el); ref = el; } else { ref.parentNode.insertBefore(el, ref.nextSibling); ref = el; } lastEl = el; });
    if (lastEl) caretIn(lastEl.tagName === "TABLE" ? lastEl.rows[lastEl.rows.length - 1].cells[0] : lastEl, true);
    changed(true);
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
    if (cmd === "img") { A.H.toast("사진 넣기는 다음 단계에서 열려요"); return; }
    var c = cur();
    if (!c && !/^(tbl|call|path|hr)$/.test(cmd)) { var f0 = flows()[E.cur || 0]; if (f0) caretIn(f0.lastElementChild || f0, true); c = cur(); }
    if (cmd === "h" || cmd === "p") return setType(cmd);
    if (cmd === "b") { d.execCommand("bold"); changed(true); tbState(); return; }
    if (cmd === "u") { d.execCommand("underline"); changed(true); tbState(); return; }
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
    try { on.b = !!c && d.queryCommandState("bold"); on.u = !!c && d.queryCommandState("underline"); } catch (e) {}
    tb.querySelectorAll("[data-cmd]").forEach(function (x) { var k = x.dataset.cmd; if (k in on) { x.classList.toggle("on", !!on[k]); x.setAttribute("aria-pressed", !!on[k]); } });
  }

  /* ---------- 키 · 입력 ---------- */
  function onKey(e) {
    if (!E) return;
    var mod = e.ctrlKey || e.metaKey;
    if (e.key === "Escape") { var rp = d.getElementById("oeRp"); if (rp && rp.classList.contains("fl") && !d.getElementById("oePop").hidden === false) { e.preventDefault(); toolsFloat(false); var bt = d.querySelector('[data-oe="tools"]'); if (bt) bt.focus(); return; } }
    if (mod && !e.altKey && (e.key === "s" || e.key === "S" || e.code === "KeyS")) { e.preventDefault(); doSave(); return; }
    var c = cur(); if (!c) return;
    if (mod && (e.key === "z" || e.key === "Z") && !e.shiftKey) { e.preventDefault(); undo(); return; }
    if (mod && (e.key === "y" || e.key === "Y" || ((e.key === "z" || e.key === "Z") && e.shiftKey))) { e.preventDefault(); redo(); return; }
    if (E.slash) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); E.slash.on = (E.slash.on + (e.key === "ArrowDown" ? 1 : E.slash.list.length - 1)) % E.slash.list.length; slashDraw(); return; }
      if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); slashPick(E.slash.on); return; }
      if (e.key === "Escape") { e.preventDefault(); popClose(); return; }
    }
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
      if (li) { if (e.shiftKey) outdent(li); else indent(li); changed(true); }
      return;
    }
    if (e.key === "Enter" && !e.isComposing && !e.shiftKey) {
      if (b && b.tagName === "H3") {   /* 제목 끝에서 Enter → 본문 줄 */
        var off = caretOff(b); if (off >= b.textContent.length) { e.preventDefault(); var p = newP(); b.parentNode.insertBefore(p, b.nextSibling); caretIn(p); changed(true); return; }
      }
      if (b && b.classList.contains("ob-call")) {
        if (el.closest(".ct")) { e.preventDefault(); var cx = b.querySelector(".oe-cx"); caretIn(cx, true); return; }
        e.preventDefault(); d.execCommand("insertLineBreak"); changed(); return;
      }
      if (b && b.classList.contains("ob-path")) { e.preventDefault(); var p2 = newP(); b.parentNode.insertBefore(p2, b.nextSibling); caretIn(p2); changed(true); return; }
      if (cell) { e.preventDefault(); d.execCommand("insertLineBreak"); changed(); return; }
    }
    if (e.key === ">" && b && b.classList.contains("ob-path")) {   /* 경로 상자: > → › */
      e.preventDefault(); var r = sel(); r.deleteContents(); var gt = d.createElement("span"); gt.className = "gt"; gt.textContent = "›"; r.insertNode(gt); r.setStartAfter(gt); r.collapse(true); var s = w.getSelection(); s.removeAllRanges(); s.addRange(r); changed(); return;
    }
    if (e.key === "Backspace" && b && b.tagName === "TABLE" === false) {
      /* 상자 · 구분선 바로 뒤 빈 줄에서 지우기 → 그 줄만 지우고 위로 */
      if (b.tagName === "P" && !b.textContent && caretOff(b) === 0) { var pv = b.previousElementSibling; if (pv && (pv.tagName === "HR" || pv.tagName === "TABLE" || pv.classList.contains("ob-call") || pv.classList.contains("ob-path"))) { e.preventDefault(); if (pv.tagName === "HR") { pv.remove(); } else { b.remove(); var tgt = pv.tagName === "TABLE" ? pv.querySelector("tr:last-child > :last-child") : pv.querySelector(".oe-cx,.oe-px"); if (tgt) caretIn(tgt, true); } changed(true); return; } }
    }
  }
  function onInput(e) {
    if (!E) return;
    var f = e.target.closest && e.target.closest(".oe-flow"); if (!f) return;
    if (E.comp) { dirty(); return; }
    var c = cur(), b = c && c.b;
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
    if (e.inputType === "insertParagraph" || e.inputType === "deleteContentBackward" || e.inputType === "insertFromPaste" || !b) normalize(f);
    changed();
  }
  function onSelChange() {
    if (!E) return;
    var r = sel(); if (!r) return; var f = flowOf(r.startContainer); if (!f || !d.getElementById("obEd") || !d.getElementById("obEd").contains(f)) return;
    var i = flows().indexOf(f); if (i > -1 && i !== E.cur) { E.cur = i; var tw = d.querySelectorAll("#oeTh .oe-tw"); tw.forEach(function (x, j) { x.classList.toggle("on", j === i); }); }
    E.lastPos = { f: f, b: blockOf(r.startContainer) };
    tbState(); ttShow();
  }

  /* ---------- 왼쪽 업무 목록(#333 · #334 · #340~#342 · #345)
     업무 줄 = 파란 바탕 · 이름 글자를 한 번 누르면 이름 고치기 · 그 밖을 누르면 접기/펴기 · 마우스를 올리면 리모컨(↑ ↓ 🗑)
     세부 업무 줄 = 누르면 이동 · 지금 연 줄은 이름 글자를 누르면 이름 고치기 + 리모컨 · 끌어서 순서/업무 바꾸기 ---------- */
  var CV = '<path d="M6 9l6 6 6-6"/>';
  function docById(id) { return A.M.docs.filter(function (z) { return z.id === id; })[0]; }
  function grpById(id) { return A.M.groups.filter(function (z) { return z.id === id; })[0]; }
  function rc(kind, up, dn, del, x) {   /* 리모컨: 검은 작은 막대 · 24×24 버튼(#342 ② · #346 ② 맨 앞 👁 공개/비공개) */
    return '<span class="oe-rc">' + (x ? '<button type="button" data-oe="dvis" aria-label="' + (x.off ? '공개로 — 자료실에 보이기' : '비공개로 — 자료실에서 숨기기') + '" title="' + (x.off ? '공개로 — 자료실에 보이기' : '비공개로 — 자료실에서 숨기기') + '">' + svg(x.off ? IC.eyex : IC.eye, 14, 2.3) + '</button>' : '') + '<button type="button" data-oe="' + kind + 'up"' + (up ? '' : ' disabled') + ' aria-label="위로" title="위로">' + svg(IC.au, 14, 2.6) + '</button>' +
      '<button type="button" data-oe="' + kind + 'dn"' + (dn ? '' : ' disabled') + ' aria-label="아래로" title="아래로">' + svg(IC.ad, 14, 2.6) + '</button>' +
      (del ? '<button type="button" class="dg" data-oe="' + kind + 'del" aria-label="' + (kind === "g" ? '업무 지우기' : '세부 업무 지우기') + '" title="' + (kind === "g" ? '업무 지우기' : '세부 업무 지우기') + '">' + svg(IC.bin, 14, 2.4) + '<span class="oe-bub" role="status"></span></button>' : '') + '</span>';
  }
  function edBox(id, val, ph, kind) {
    var er = E.ed && E.ed.err;
    return '<span class="oe-ined"><input class="oe-din" data-ed="' + kind + '" data-id="' + esc(id) + '" value="' + esc(val || "") + '" placeholder="' + ph + '" aria-label="' + ph + '" autocomplete="off"' + (er ? ' aria-invalid="true"' : '') + '><button type="button" class="oe-isv" data-oe="edsave" hidden>저장</button></span>' +
      (er ? '<p class="oe-derr">' + esc(er) + '</p>' : '');
  }
  function groupHtml(g) {
    var gs = A.sorted(A.M.groups), gi = gs.indexOf(g), shut = !(E.dq || "").trim() && A.isShut(E.team, g.id), used = A.M.docs.some(function (z) { return z.gid === g.id; });
    if (E.ed && E.ed.k === "g" && E.ed.id === g.id) return '<div class="oe-dg ed' + (E.ed.err ? ' err' : '') + '" data-gid="' + esc(g.id) + '">' + edBox(g.id, E.ed.v != null ? E.ed.v : g.name, "업무 이름", "g") + '</div>';
    return '<div class="oe-dg' + (shut ? ' shut' : '') + '" data-oe="gfold" data-gid="' + esc(g.id) + '" role="button" tabindex="0" aria-expanded="' + !shut + '"><span class="nm" data-oe="gren" title="눌러서 이름 고치기">' + esc(g.name) + '</span>' +
      rc("g", gi > 0, gi < gs.length - 1, !used) + '<i class="cv">' + svg(CV, 16, 2.6) + '</i></div>';
  }
  function rowHtml(x) {
    var cur = E.doc && x.id === E.doc.id;
    if (cur && (!(x.title || "").trim() || (E.ed && E.ed.k === "d" && E.ed.id === x.id))) {   /* 이름이 빈 새 줄은 처음부터 이름 칸(#341 ②) */
      return '<div class="oe-di cur ed' + (E.ed && E.ed.err ? ' err' : '') + '" data-di="' + esc(x.id) + '" aria-current="true">' + edBox(x.id, E.ed && E.ed.v != null ? E.ed.v : x.title, "세부 업무 이름", "d") + '</div>';
    }
    if (cur) {
      var list = A.docsIn(x.gid).filter(function (z) { return z.team === x.team; }), i = list.indexOf(x);
      return '<div class="oe-di cur' + (x.off ? ' off' : '') + '" data-di="' + esc(x.id) + '" aria-current="true"><span class="nm" data-oe="dren" title="눌러서 이름 고치기">' + (x.no || 1) + '. ' + esc(x.title) + '</span>' + rc("d", i > 0, i > -1 && i < list.length - 1, true, x) + '</div>';
    }
    return '<div class="oe-di' + (x.off ? ' off' : '') + '" data-di="' + esc(x.id) + '"><button type="button" class="oe-dib" data-oe="dgo" data-di="' + esc(x.id) + '"' + (x.off ? ' title="비공개 — 자료실에 안 보여요"' : '') + '><span>' + (x.no || 1) + '. ' + (x.title ? esc(x.title) : '<em>세부 업무 이름</em>') + '</span></button>' + (x.off ? offIc() : '') + '</div>';
  }
  function drawDocs(anim) {
    var box = d.getElementById("oeDl"); if (!box) return;
    var keepY = (box.querySelector(".oe-dll") || {}).scrollTop || 0, q = (E.dq || "").trim().toLowerCase(), team = E.team, tn = (A.teamOf(team) || {}).name || "", cur = E.doc;
    var mine = A.M.docs.filter(function (x) { return x.team === team; }), any = false, gs = A.sorted(A.M.groups);
    var html = gs.map(function (g) {
      var ds = mine.filter(function (x) { return x.gid === g.id; }).sort(function (a, b) { return (a.no || 0) - (b.no || 0); });
      var shown = q ? ds.filter(function (x) { return (x.title || "").toLowerCase().indexOf(q) > -1 || x === cur; }) : ds;
      if (q && !shown.length) return "";
      any = true;
      var shut = !q && A.isShut(team, g.id);
      if (shut) shown = shown.filter(function (x) { return x === cur; });   /* 접어도 지금 연 세부 업무는 그 줄만 보임(#345 ②) */
      return groupHtml(g) + '<div class="oe-ds' + (shut ? ' shut' : '') + (E.dropG === g.id ? ' oe-open' : '') + '" data-gid="' + esc(g.id) + '">' + shown.map(rowHtml).join("") +
        (q || shut ? '' : '<button type="button" class="oe-dadd" data-oe="dnew" data-gid="' + esc(g.id) + '">' + svg(IC.plus, 14, 2.6) + '세부 업무 추가</button>') + '</div>';
    }).join("");
    E.dropG = null;
    if (!gs.length && !E.gNew) html = '<div class="oe-dempty"><p>아직 업무가 없어요</p><button type="button" class="ob-btn ob-b1" data-oe="gnew">' + svg(IC.plus, 16, 2.6) + '새 업무</button></div>';
    else if (!any && q) html = '<p class="oe-dno">찾는 세부 업무가 없어요</p>';
    box.classList.toggle("open", !!E.dlOpen);
    box.innerHTML = '<div class="oe-dlh"><b>업무 목록</b><span class="oe-dlt">' + esc(tn) + '</span><button type="button" class="oe-dlf" data-oe="dlt" aria-expanded="' + !!E.dlOpen + '" aria-label="업무 목록 펼치기">' + svg(IC.ad, 18, 2.4) + '</button></div>' +
      '<label class="oe-dls">' + svg('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>', 15, 2.3) + '<input type="search" id="oeDq" placeholder="세부 업무 찾기" value="' + esc(E.dq || "") + '" autocomplete="off" aria-label="세부 업무 찾기"></label>' +
      (gs.length ? '<div class="oe-dlf2"><button type="button" data-oe="foldall">' + svg('<path d="M6 15l6-6 6 6"/>', 13, 2.6) + '모두 접기</button><button type="button" data-oe="openall">' + svg(CV, 13, 2.6) + '모두 펴기</button></div>' : '') +
      '<div class="oe-dll">' + html + (E.gNew ? '<div class="oe-dg new"><input class="oe-din" id="oeGin" placeholder="새 업무 이름" aria-label="새 업무 이름" autocomplete="off"></div>' : '') + '</div>' +
      (gs.length || E.gNew ? '<button type="button" class="oe-dnewg" data-oe="gnew">' + svg(IC.plus, 15, 2.6) + '새 업무</button>' : '') +
      '<div class="oe-dlg"><span>' + svg(IC.eyex, 14, 2.2) + '비공개 = 자료실에 안 보여요</span></div>';
    var ll = box.querySelector(".oe-dll"); ll.scrollTop = keepY;
    var cr = ll.querySelector('.oe-di[aria-current="true"]'); if (cr && anim) cr.scrollIntoView({ block: "nearest" });
    var qi = box.querySelector("#oeDq");
    qi.addEventListener("input", function () { E.dq = qi.value; var pos = qi.selectionStart; drawDocs(); var n = d.getElementById("oeDq"); n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) {} });
    wireEd(box, anim && anim === (cur && cur.id));
    var gin = box.querySelector("#oeGin");
    if (gin) {
      setTimeout(function () { gin.focus(); }, 30);
      var doneG = function (ok) {
        if (!E.gNew) return; E.gNew = false; var nm = gin.value.trim();
        if (ok && nm) {
          var ex = A.M.groups.filter(function (g) { return g.name === nm; })[0];
          if (!ex) { ex = { id: A.uid("g"), name: nm, icon: "", order: A.M.groups.length ? Math.max.apply(null, A.M.groups.map(function (z) { return z.order || 0; })) + 1 : 1 }; A.M.groups.push(ex); A.pushShape("새 업무 — " + nm); }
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
      if (k === "g" && A.M.groups.some(function (g) { return g !== obj && g.name === v; })) return hard ? fail("같은 이름의 업무가 있어요") : stop();
      E.ed = null;
      if (k === "d") { setTitle(v); rowRefresh("d", id); if (hard && E.fresh === id) { var f = flows()[0], h = f && f.querySelector(".ob-h"); if (h && !h.textContent) caretIn(h, false); } }
      else {   /* #340 업무 이름: 그 업무 세부 업무의 1쪽 작은 글 · 머리 · 자료실 목록 · 인쇄 목차가 같이 바뀜 → 다시 올리기 전까지 '작성 중' */
        obj.name = v; A.touch(A.M.docs.filter(function (z) { return z.gid === obj.id; })); A.pushShape("업무 이름 — " + v);
        rowRefresh("g", id); if (E.doc) { crumb(); refreshHeads(); drawThumbs(true); head(); }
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
  function markOff() { A.M.docs.forEach(function (x) { var r = d.querySelector('#oeDl .oe-di[data-di="' + x.id + '"]'); if (!r || r.classList.contains("cur")) return; var i = r.querySelector(":scope > .oe-off"); if (x.off && !i) r.insertAdjacentHTML("beforeend", offIc()); if (!x.off && i) i.remove(); r.classList.toggle("off", !!x.off); }); }
  function offIc() { return '<i class="oe-off" title="비공개 — 자료실에 안 보여요">' + svg(IC.eyex, 14, 2.2) + '</i>'; }
  function startEd(k, id) {
    E.ed = { k: k, id: id };
    rowRefresh(k, id, true);
  }
  /* 리모컨 지우기: 한 번 누르면 빨간 바탕 + 말풍선 → 3초 안에 한 번 더 */
  function armDel(btn, key) {
    if (E.arm && E.arm.key === key && Date.now() - E.arm.t < 3000) { E.arm = null; return true; }
    E.arm = { key: key, t: Date.now() }; btn.classList.add("arm"); var bub = btn.querySelector(".oe-bub"); if (bub) bub.textContent = "한 번 더 누르면 지워져요";
    clearTimeout(E.armT); E.armT = setTimeout(function () { if (btn.isConnected) btn.classList.remove("arm"); if (E) E.arm = null; }, 3000);
    return false;
  }
  function moveDoc(x, dir) {
    flush(); A.place(x, x.gid, Math.max(1, (x.no || 1) + dir)); A.touch([x]); A.pushShape("순서 — " + (x.title || "")); keep();
    if (E.doc && x.gid === E.doc.gid) { refreshHeads(); drawThumbs(true); } drawDocs(); head();
    var nb = d.querySelector('#oeDl .oe-di[data-di="' + x.id + '"] [data-oe="d' + (dir < 0 ? "up" : "dn") + '"]:not([disabled])'); if (nb) nb.focus();
  }
  function moveGroup(g, dir) {
    var gs = A.sorted(A.M.groups); gs.forEach(function (z, i) { z.order = i + 1; });
    var i = gs.indexOf(g), j = i + dir; if (j < 0 || j >= gs.length) return;
    var o = gs[j]; var t = g.order; g.order = o.order; o.order = t;
    A.touch(A.M.docs.filter(function (z) { return z.gid === g.id || z.gid === o.id; })); A.pushShape("업무 순서");
    if (E.doc) { refreshHeads(); drawThumbs(true); head(); } drawDocs();
    var nb = d.querySelector('#oeDl .oe-dg[data-gid="' + g.id + '"] [data-oe="g' + (dir < 0 ? "up" : "dn") + '"]:not([disabled])'); if (nb) nb.focus();
  }
  function delGroup(g) {
    A.M.groups = A.M.groups.filter(function (z) { return z !== g; }); A.setShut(E.team, g.id, false); A.forgetGroup(g.id); A.pushShape("업무 지우기 — " + (g.name || ""));
    A.H.toast("'" + (g.name || "업무") + "'을(를) 지웠어요"); drawDocs();
  }
  /* #339 ③ 세부 업무 줄을 끌어 순서 바꾸기 · 다른 업무 아래로 놓으면 업무가 바뀜 — 놓일 자리에 파란 선 */
  function docDrag(e) {
    var row = e.target.closest && e.target.closest("#oeDl .oe-di"); if (!row || e.button !== 0 || e.target.closest(".oe-rc,input,.oe-isv")) return;
    var x = docById(row.dataset.di); if (!x) return;
    var ll = d.querySelector("#oeDl .oe-dll"), y0 = e.clientY, x0 = e.clientX, on = false, tgt = null, line = null;
    function groups() {
      return Array.prototype.map.call(ll.querySelectorAll(".oe-dg[data-gid]"), function (gEl) {
        var gid = gEl.dataset.gid, ds = ll.querySelector('.oe-ds[data-gid="' + gid + '"]'), gr = gEl.getBoundingClientRect();
        return { gid: gid, top: gr.top, gr: gr, shut: gEl.classList.contains("shut"), rows: ds ? Array.prototype.filter.call(ds.querySelectorAll(".oe-di"), function (el) { return el !== row; }).map(function (el) { return el.getBoundingClientRect(); }) : [] };
      });
    }
    function mv(ev) {
      var dy = ev.clientY - y0;
      if (!on) { if (Math.abs(dy) < 6 && Math.abs(ev.clientX - x0) < 6) return; on = true; row.classList.add("lift"); d.body.classList.add("oe-thdrag"); line = d.createElement("div"); line.className = "oe-dropl"; ll.appendChild(line); }
      ev.preventDefault();
      var lr = ll.getBoundingClientRect();
      if (ev.clientY < lr.top + 28) ll.scrollTop -= 8; else if (ev.clientY > lr.bottom - 28) ll.scrollTop += 8;
      row.style.transform = "translateY(" + (ev.clientY - y0) + "px)";
      var G = groups(); if (!G.length) return;
      var g = G[0]; G.forEach(function (z) { if (ev.clientY >= z.top - 4) g = z; });
      var idx, ref;
      if (g.shut) { idx = A.docsIn(g.gid, x).filter(function (z) { return z.team === x.team; }).length; ref = g.gr.bottom + 3; }
      else {
        idx = g.rows.filter(function (r) { return r.top + r.height / 2 < ev.clientY; }).length;
        ref = idx < g.rows.length ? g.rows[idx].top - 1 : (g.rows.length ? g.rows[g.rows.length - 1].bottom + 1 : g.gr.bottom + 4);
      }
      tgt = { gid: g.gid, n: idx + 1 };
      line.style.top = (ref - lr.top + ll.scrollTop) + "px";
    }
    function up() {
      w.removeEventListener("pointermove", mv); w.removeEventListener("pointerup", up); w.removeEventListener("pointercancel", up);
      d.body.classList.remove("oe-thdrag"); if (line) line.remove();
      if (!on) return;
      E.dragJust = Date.now(); row.classList.remove("lift"); row.style.transform = "";
      if (!tgt) return;
      var same = A.docsIn(x.gid).filter(function (z) { return z.team === x.team; });
      if (tgt.gid === x.gid && tgt.n === same.indexOf(x) + 1) return;
      /* 다른 팀 세부 업무 사이 자리까지 맞춰 넣음(같은 업무 안 번호는 팀마다 따로 보이지 않으므로 팀 목록 기준) */
      var mineIn = A.docsIn(tgt.gid, x).filter(function (z) { return z.team === x.team; }), before = mineIn[tgt.n - 1], all = A.docsIn(tgt.gid, x);
      var n = before ? all.indexOf(before) + 1 : all.length + 1;
      flush(); A.place(x, tgt.gid, n); A.touch([x]); A.pushShape("세부 업무 옮기기 — " + (x.title || "")); keep();
      if (A.isShut(E.team, tgt.gid)) A.setShut(E.team, tgt.gid, false);
      if (E.doc) { crumb(); refreshHeads(); drawThumbs(true); head(); } drawDocs();
    }
    w.addEventListener("pointermove", mv, { passive: false }); w.addEventListener("pointerup", up); w.addEventListener("pointercancel", up);
  }
  function delDoc(x, now) {
    var row = d.querySelector('#oeDl .oe-di[data-di="' + x.id + '"]');
    if (!now && row && row.animate && !A.H.reduce) { row.style.overflow = "hidden"; row.animate([{ transform: "none", opacity: 1, height: row.offsetHeight + "px" }, { transform: "translateX(24px)", opacity: 0, height: "0px" }], { duration: 260, easing: "cubic-bezier(.4,0,1,1)", fill: "forwards" }).onfinish = function () { delDoc(x, true); }; return; }
    var gid = x.gid, cur = x === E.doc;
    A.M.docs = A.M.docs.filter(function (z) { return z !== x; });
    A.docsIn(gid).forEach(function (z, i) { z.no = i + 1; });
    var live = A.isLive(x); A.forget(x);   /* 자료실에 있던 것이면 자료실에서도 바로 빠짐 */
    (live ? A.pushShape("세부 업무 지우기 — " + (x.title || "")) : A.save()); A.H.toast("'" + (x.title || "세부 업무") + "'을(를) 지웠어요");
    if (!cur) { drawDocs(); if (E.doc && E.doc.gid === gid) refreshHeads(); return; }
    var next = A.M.docs.filter(function (z) { return z.team === x.team; }).sort(function (a, b) { var ga = (A.groupOf(a.gid) || {}).order || 0, gb = (A.groupOf(b.gid) || {}).order || 0; return ga - gb || (a.no || 0) - (b.no || 0); })[0];
    SV.st = "saved";
    if (next) { E.fresh = null; mount(next, "swap"); } else { E.fresh = null; mount(null, ""); }
  }
  /* 이름(목록 칸)을 저장하면 머리 제목 · 1쪽 제목 · 목록이 같이 */
  function setTitle(v) {
    E.doc.title = v.trim(); A.touch([E.doc]); E.titleErr = false;
    crumb(); refreshHeads(); dirty(); head(); drawThumbs(true);
  }
  function newDoc(team, gid) {
    var gs = A.sorted(A.M.groups); gid = gid || (gs[0] && gs[0].id) || "";
    var t = A.now(), x = { id: A.uid("d"), gid: gid, no: 0, title: "", desc: "", team: team, owner: "", rank: "", tel: "", pages: [{ blocks: [], imgs: [] }], pub: "", created: t, createdBy: A.me(), edited: t, updated: t, editedBy: A.me() };
    A.M.docs.push(x); if (gid) A.place(x, gid, 0);
    return x;
  }
  /* 아무것도 안 쓴 채 떠난 새 세부 업무는 목록에 남기지 않음 */
  function dropBlank(x, dry) {
    if (!x || A.isLive(x) || (x.title || "").trim() || (x.owner || "").trim() || (x.desc || "").trim()) return false;
    if ((x.pages || []).some(function (pg) { return (pg.blocks || []).length || (pg.imgs || []).length; })) return false;
    if (dry) return true;
    var gid = x.gid; A.M.docs = A.M.docs.filter(function (z) { return z !== x; }); A.M.docs.length && A.docsIn(gid).forEach(function (z, i) { z.no = i + 1; });
    return true;
  }
  function switchTo(x, opt) {
    opt = opt || {};
    var go = function () {
      var prev = E.doc; if (prev && prev !== x && A.M.docs.indexOf(prev) > -1 && dropBlank(prev)) { A.save(); }
      if (opt.fresh) E.fresh = x.id; else if (E.fresh && E.fresh !== x.id) E.fresh = null;
      E.ed = null; if (A.isShut(E.team, x.gid)) A.setShut(E.team, x.gid, false);
      mount(x, opt.fresh ? x.id : "swap");
    };
    if (E.doc === x) return;
    if (!E.doc) return go();
    leave(go);
  }
  function crumb() {
    if (!E.doc) return;
    var t = A.teamOf(E.doc.team) || {}, g = A.groupOf(E.doc.gid) || {};
    d.getElementById("oeCrumb").textContent = (t.name || "") + " · " + (g.name || "") + " ›";
    d.getElementById("oeTt").textContent = E.doc.title || "";
  }

  /* ---------- 1쪽 머리에서 바로(#339 ④ ⑤ ⑥) ---------- */
  var DESC_PH = "여기를 눌러 한 줄 설명을 적어 주세요 (선택)";
  function decorate(page) {
    var dt = page.querySelector(".ob-dt"); if (!dt) return;   /* 1쪽만 */
    if (!E.doc.title) dt.innerHTML = '<span class="oe-hint">세부 업무 이름</span>';
    var dd = page.querySelector(".ob-dd");
    if (!dd) { dt.insertAdjacentHTML("afterend", '<div class="ob-dd oe-ped oe-hint" data-oe="desc" title="눌러서 한 줄 설명 적기">' + DESC_PH + '</div>'); }
    else { dd.classList.add("oe-ped"); dd.dataset.oe = "desc"; dd.title = "눌러서 한 줄 설명 고치기"; }
    var vs = page.querySelectorAll(".ob-dinfo .v");
    if (vs[0]) vs[0].insertAdjacentHTML("beforeend", '<i class="oe-tlk" title="내 파트로 정해져요 · 소희수 프로만 바꿀 수 있어요">' + svg(IC.lock, 12, 2.4) + '</i>');
    if (vs[1]) {
      var o = vs[1]; o.classList.add("oe-own"); o.dataset.oe = "own"; o.setAttribute("role", "button"); o.tabIndex = 0; o.title = "눌러서 담당자 고르기";
      if (!E.doc.owner) o.innerHTML = '<span class="oe-hint">누르면 담당자를 골라요</span>';
      if (E.ownErr && !E.doc.owner) o.classList.add("oe-err");
    }
  }
  function descEdit(el) {
    if (el.isContentEditable) return;
    if (el.classList.contains("oe-hint")) { el.classList.remove("oe-hint"); el.textContent = ""; }
    el.contentEditable = "true"; el.classList.add("oe-on"); el.focus();
    var r = d.createRange(); r.selectNodeContents(el); r.collapse(false); var s = w.getSelection(); s.removeAllRanges(); s.addRange(r);
    el.oninput = function () { var v = el.textContent.replace(/\s+/g, " ").trim(); if (v === (E.doc.desc || "")) return; E.doc.desc = v; A.touch([E.doc]); dirty(); head(); drawThumbs(true); reflowSoon(); };
    el.onkeydown = function (e) { if ((e.key === "Enter" && !e.isComposing) || e.key === "Escape") { e.preventDefault(); el.blur(); } };
    el.onpaste = function (e) { e.preventDefault(); var t = ((e.clipboardData && e.clipboardData.getData("text/plain")) || "").replace(/\s+/g, " "); d.execCommand("insertText", false, t); };
    el.onblur = function () {
      el.contentEditable = "false"; el.classList.remove("oe-on"); el.oninput = el.onkeydown = el.onpaste = el.onblur = null;
      if (!E || !E.doc) return;
      if (!E.doc.desc) { el.classList.add("oe-hint"); el.textContent = DESC_PH; } else el.textContent = E.doc.desc;
    };
  }
  /* #338 · #339 ④ 담당자: 1쪽 표 담당자 칸이 입력 칸 → 자동 목록은 body 위 맨 위 층(칸 오른쪽 끝에 맞춤 · 너비 350 · 최대 320 · 아래가 좁으면 위로) */
  var OW = null;
  function ownEdit(cell) {
    if (OW) return;
    cell.classList.remove("oe-err"); E.ownErr = false;
    cell.innerHTML = '<input class="oe-pin2" id="oeOwnIn" value="' + esc(E.doc.owner || "") + '" placeholder="이름을 치면 찾아 줘요" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="false" aria-autocomplete="list" aria-controls="oeAcl" aria-label="담당자">';
    var inp = cell.querySelector("input"), box = d.createElement("div");
    box.className = "oe-acl"; box.id = "oeAcl"; box.setAttribute("role", "listbox"); box.hidden = true; d.body.appendChild(box);
    OW = { cell: cell, inp: inp, box: box, list: [], on: 0, man: false };
    inp.focus(); inp.select();
    var me = OW;
    A.people().then(function () { if (OW === me && d.activeElement === inp) show(); }, function () { if (OW === me) me.noList = true; });
    A.roster().then(function () { if (OW === me && !box.hidden && !me.man) show(); });
    inp.addEventListener("input", function () { me.man = false; show(); });
    inp.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { if (!me.list.length) return; e.preventDefault(); me.on = (me.on + (e.key === "ArrowDown" ? 1 : me.list.length - 1)) % me.list.length; paintOn(); }
      else if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); if (me.list.length && !box.hidden) pick(me.on); else settle(); }
      else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); ownDone(); }
      else if (e.key === "Tab") { settle(); if (OW === me && (me.man || !box.hidden)) e.preventDefault(); }
    });
    inp.addEventListener("blur", function () { setTimeout(function () { if (OW === me && !box.contains(d.activeElement) && d.activeElement !== inp) settle(); }, 0); });
    box.addEventListener("mousedown", function (e) { if (!e.target.closest("input,select")) e.preventDefault(); });
    box.addEventListener("click", function (e) { var b = e.target.closest("[data-pi]"); if (b) return pick(+b.dataset.pi); if (e.target.closest("[data-mok]")) manOk(); if (e.target.closest("[data-mx]")) ownDone(); });
    w.addEventListener("scroll", ownPlace, true); w.addEventListener("resize", ownPlace); d.addEventListener("mousedown", ownOutside, true);
    function paintOn() { box.querySelectorAll("[data-pi]").forEach(function (b, i) { b.classList.toggle("on", i === me.on); b.setAttribute("aria-selected", i === me.on); if (i === me.on) b.scrollIntoView({ block: "nearest" }); }); }
    function show() {
      var q = inp.value.trim(), P = A.peopleNow(); me.list = []; me.on = 0;
      if (!q) { box.hidden = true; inp.setAttribute("aria-expanded", "false"); return; }
      if (!P) { box.innerHTML = '<span class="hint">' + (me.noList ? '담당자 목록을 불러오지 못했어요. 칸을 나가면 직급 · 전화를 적어요.' : '담당자 목록을 불러오는 중…') + '</span>'; return open(); }
      var a = P.filter(function (p) { return p.name.indexOf(q) === 0; }), b = P.filter(function (p) { return p.name.indexOf(q) > 0; });
      me.list = a.concat(b).slice(0, 20);
      var dup = {}, twin = false; me.list.forEach(function (p) { if (dup[p.name]) twin = true; dup[p.name] = 1; });
      box.innerHTML = (me.list.length ? me.list.map(function (p, i) {
        var k = p.name.indexOf(q), nm = esc(p.name.slice(0, k)) + '<mark>' + esc(p.name.slice(k, k + q.length)) + '</mark>' + esc(p.name.slice(k + q.length));
        return '<button type="button" role="option" data-pi="' + i + '" class="' + (i === 0 ? 'on' : '') + '" aria-selected="' + (i === 0) + '"><span class="av">' + esc(p.name[0]) + '</span><span class="nm">' + nm + ' <span class="rk">' + esc(p.rank) + '</span>' + A.partHtml(p.name, p.tel) + '</span><span class="tel">' + esc(p.tel) + '</span></button>';
      }).join("") : '<span class="hint">목록에 없는 이름이에요. 칸을 나가면 직급 · 전화를 적어요.</span>') + (twin ? '<span class="hint">동명이인이 있어요. 파트 · 번호로 골라 주세요.</span>' : '') +
        (me.list.length ? '<span class="ft">↑↓로 고르고 Enter</span>' : '');
      open();
    }
    function open() { box.hidden = false; inp.setAttribute("aria-expanded", "true"); ownPlace(); }
    function pick(i) { var p = me.list[i]; if (!p) return; setOwner(p.name, p.rank, p.tel); ownDone(); }
    function settle() {   /* 칸을 떠날 때: 비우면 담당자 없음 · 목록에 딱 한 명이면 그 사람 · 없으면 직급 · 전화 칸 */
      if (OW !== me || me.man) return;
      var q = inp.value.trim(), P = A.peopleNow() || [];
      if (!q) { setOwner("", "", ""); return ownDone(); }
      if (q === E.doc.owner && E.doc.tel) return ownDone();
      var hit = P.filter(function (p) { return p.name === q; });
      if (hit.length === 1) { setOwner(q, hit[0].rank, hit[0].tel); return ownDone(); }
      if (hit.length > 1) { inp.focus(); show(); return; }   /* 동명이인: 파트 · 번호로 고르게 */
      me.man = true;
      box.innerHTML = '<div class="oe-man"><p class="w">' + (me.noList ? '담당자 목록을 불러오지 못했어요.' : '목록에 없는 이름이에요.') + ' <b>' + esc(q) + '</b>의 직급과 전화번호를 적어 주세요.</p><div class="g"><select class="k-in k-sel" id="oeOwnRk" aria-label="직급">' + A.RANKS.map(function (r) { return '<option' + (r === (E.doc.rank || "프로") ? ' selected' : '') + '>' + r + '</option>'; }).join("") + '</select>' +
        '<input class="k-in" id="oeOwnTel" placeholder="02-0000-0000" inputmode="tel" autocomplete="off" aria-label="전화번호" value="' + esc(q === E.doc.owner ? E.doc.tel || "" : "") + '"></div><p class="e" id="oeOwnTe" hidden></p><div class="b"><button type="button" class="ob-btn ob-b2" data-mx>취소</button><button type="button" class="ob-btn ob-b1" data-mok>넣기</button></div></div>';
      open(); var t = box.querySelector("#oeOwnTel"); t.focus();
      t.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); manOk(); } if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); ownDone(); } });
    }
    function manOk() {
      var t = box.querySelector("#oeOwnTel"), tel = A.telFix(t.value), m = box.querySelector("#oeOwnTe");
      if (!/^0\d{1,2}-\d{3,4}-\d{4}$/.test(tel)) { m.hidden = false; m.textContent = "전화번호를 02-0000-0000 꼴로 적어 주세요."; t.focus(); return; }
      setOwner(inp.value.trim(), box.querySelector("#oeOwnRk").value, tel); ownDone();
    }
  }
  function ownPlace() {
    if (!OW || OW.box.hidden) return;
    var r = OW.cell.getBoundingClientRect(), b = OW.box, W = Math.min(350, innerWidth - 16), hb = Math.min(b.scrollHeight, 320);
    b.style.width = W + "px"; b.style.left = Math.max(8, Math.min(r.right - W, innerWidth - W - 8)) + "px";
    var below = innerHeight - r.bottom - 12, above = r.top - 12;
    b.style.top = (below < hb && above > below ? Math.max(8, r.top - 6 - hb) : r.bottom + 6) + "px";
  }
  function ownOutside(e) { if (!OW) return; if (OW.box.contains(e.target) || OW.cell.contains(e.target)) return; var me = OW; setTimeout(function () { if (OW === me) { if (me.man) ownDone(); else me.inp.blur(); } }, 0); }
  function ownDone() {
    if (!OW) return; var me = OW; OW = null;
    me.box.remove(); w.removeEventListener("scroll", ownPlace, true); w.removeEventListener("resize", ownPlace); d.removeEventListener("mousedown", ownOutside, true);
    if (E && E.doc) refreshHeads();
  }
  function setOwner(name, rank, tel) {
    var x = E.doc; if (x.owner === name && x.rank === rank && x.tel === tel) return;
    x.owner = name; x.rank = name ? rank : ""; x.tel = name ? tel : ""; A.touch([x]); dirty(); head(); drawThumbs(true);
  }

  /* ---------- 미리 보기(#319 ① — 자료실 화면 그대로, PC · 휴대폰) ---------- */
  /* peek = 보기만(#348 ③ 대표 [👁 보기]) — [저장] 버튼 없음 · 닫으면 버튼으로 */
  var PEEK = "";
  function preview(peek) {
    var x = peek ? peek.doc : E.doc;
    var go = function () {
      var ov = d.createElement("div"); ov.className = "oe-pv"; ov.id = "oePv"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", "미리 보기");
      var src = "index.html?o=" + encodeURIComponent(x.id) + "&obpv=1";
      ov.innerHTML = '<div class="oe-pvh"><span class="oe-pvi">' + svg(IC.eye, 20, 2.2) + '</span><span class="oe-pvt"><b>미리 보기</b><span>' + esc(x.title || "") + '</span></span>' +
        '<div class="oe-seg" role="tablist"><button type="button" role="tab" class="on" aria-selected="true" data-pvm="pc">' + svg(IC.pc, 16, 2.2) + 'PC</button><button type="button" role="tab" aria-selected="false" data-pvm="ph">' + svg(IC.ph, 16, 2.2) + '휴대폰</button></div>' +
        '<span class="oe-pvb"><button type="button" class="ob-btn oe-pvx" data-pvx>' + svg(IC.back, 17, 2.5) + (peek ? '닫기' : '편집으로') + '</button>' + (peek ? '' : '<button type="button" class="ob-btn ob-b1" data-pvpub>' + svg(IC.ok, 17, 2.6) + '저장</button>') + '</span></div>' +
        '<div class="oe-pvs"><div class="oe-pvf pc" id="oePvF"><div class="oe-pvbar"><i></i><i></i><i></i><span>' + svg(IC.lock, 12, 2.4) + '교육 자료실 › 온보딩북 › ' + esc(x.title || "") + '</span></div><div class="oe-pvwin"><iframe title="자료실 미리 보기" id="oePvI" src="' + src + '"></iframe></div></div></div>' +
        '<p class="oe-pvn">Esc를 누르면 닫혀요</p>';
      d.body.appendChild(ov); d.body.classList.add("oe-pvon");
      var fr = ov.querySelector("#oePvF"), ifr = ov.querySelector("iframe"), btn = peek ? peek.btn : d.querySelector('[data-oe="pv"]');
      /* #324 ⑬ 버튼 자리에서 창이 커지며 화면을 덮음 0.5초 · 닫으면 버튼으로 0.32초 */
      function fromBtn() { var r = btn && btn.getBoundingClientRect(); if (!r || !r.width) return null; var vw = innerWidth, vh = innerHeight; return "translate(" + (r.left + r.width / 2 - vw / 2) + "px," + (r.top + r.height / 2 - vh / 2) + "px) scale(" + Math.max(.05, r.width / vw) + "," + Math.max(.03, r.height / vh) + ")"; }
      var t0 = fromBtn(); if (t0 && !A.H.reduce && ov.animate) ov.animate([{ transform: t0, opacity: 0, borderRadius: "40px" }, { transform: "none", opacity: 1, borderRadius: "0px" }], { duration: 500, easing: "cubic-bezier(.16,1,.3,1)" });
      function fit() {
        var ph = fr.classList.contains("ph"), W = ph ? 390 : 1296, Hh = ph ? 844 : 810, sv = ov.querySelector(".oe-pvs");
        var k = Math.min(1, (sv.clientWidth - 48) / W, (sv.clientHeight - (ph ? 24 : 60)) / Hh);
        ifr.style.width = W + "px"; ifr.style.height = Hh + "px"; ifr.style.transform = "scale(" + k + ")";
        var win = ov.querySelector(".oe-pvwin"); win.style.width = W * k + "px"; win.style.height = Hh * k + "px";
      }
      fit(); w.addEventListener("resize", fit);
      ov.querySelector(".oe-seg").addEventListener("click", function (e) { var b = e.target.closest("[data-pvm]"); if (!b) return; ov.querySelectorAll("[data-pvm]").forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b); }); fr.className = "oe-pvf " + b.dataset.pvm; fit(); ifr.src = src;
        if (!A.H.reduce && fr.animate) fr.animate([{ opacity: 0, transform: "translateY(18px) scale(.97)" }, { opacity: 1, transform: "none" }], { duration: 700, easing: "cubic-bezier(.16,1,.3,1)" }); });   /* 기기 바꿈 0.7초 */
      var shut = false;
      function close() {
        if (shut) return; shut = true; w.removeEventListener("resize", fit); d.removeEventListener("keydown", key, true);
        var end = function () { ov.remove(); d.body.classList.remove("oe-pvon"); PEEK = ""; if (peek) { if (btn && btn.isConnected) btn.focus({ preventScroll: true }); return; } var f = flows()[E.cur || 0]; if (f) f.focus({ preventScroll: true }); };
        var t1 = fromBtn(); if (!t1 || A.H.reduce || !ov.animate) return end();
        ov.style.pointerEvents = "none"; ov.animate([{ transform: "none", opacity: 1 }, { transform: t1, opacity: 0, borderRadius: "40px" }], { duration: 320, easing: "cubic-bezier(.4,0,1,1)", fill: "forwards" }).onfinish = end;
      }
      function key(e) { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); } }
      d.addEventListener("keydown", key, true);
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
    var x = E.doc, was = !!x.off; x.off = !was; head(); rowRefresh("d", x.id);
    A.setOff(x, !was).then(function (ok) {
      if (!ok) { x.off = was; } else A.H.toast(!A.isLive(x) ? (x.off ? "저장해도 자료실에 안 보여요" : "저장하면 자료실에 보여요") : x.off ? "자료실에서 숨겼어요" : "자료실에 다시 보여요");
      if (E && E.doc === x) { head(); rowRefresh("d", x.id); }
    });
  }
  function need() {   /* #339 ⑨ 빈 이름 · 담당자는 목록 줄 · 1쪽 담당자 칸이 빨갛게(#326 ⑦ 규칙) */
    var bad = 0, noT = !(E.doc.title || "").trim(), noO = !(E.doc.owner || "").trim();
    if (noO) { bad++; E.ownErr = true; var o = d.querySelector('#oePgs .oe-own'); if (o) o.classList.add("oe-err"); }
    if (noT) { bad++; E.ed = { k: "d", id: E.doc.id, err: "이름을 적어 주세요" }; rowRefresh("d", E.doc.id, true); }
    else if (noO) { var c = d.querySelector('#oePgs .oe-own'); if (c) { c.scrollIntoView({ block: "center", behavior: A.H.reduce ? "auto" : "smooth" }); c.focus({ preventScroll: true }); } }
    if (bad) A.H.toast("빨간 칸 " + bad + "개를 채워야 저장할 수 있어요");
    return !bad;
  }
  /* ---------- 나가기 ---------- */
  function close(force) {
    if (!E) return;
    var go = function () { if (!E) return; var fl = E.doc && A.M.docs.indexOf(E.doc) > -1 ? E.doc.id : ""; if (E.doc && A.M.docs.indexOf(E.doc) > -1 && dropBlank(E.doc)) { A.save(); fl = ""; } teardown(); A.back(fl); };
    if (force) return go();
    leave(go);
  }
  function onBefore(e) { if (E && E.doc) { keep(); if (A.isDirty(E.doc) && !dropBlank(E.doc, true)) { e.preventDefault(); e.returnValue = ""; } } }
  function onHash() { if (E && !/^#\/onboarding/.test(location.hash)) keep(); }
  function onResize() { if (!E) return; sizePages(); ttShow(); }
  var autoT = 0;
  function teardown() {
    if (!E) return;
    clearInterval(autoT); clearTimeout(kpT); clearTimeout(cmT); clearTimeout(rfT); clearTimeout(thT); if (OW) ownDone(); toolsFloat(false);
    d.removeEventListener("keydown", onKey, true); d.removeEventListener("selectionchange", onSelChange);
    w.removeEventListener("beforeunload", onBefore); w.removeEventListener("hashchange", onHash); w.removeEventListener("resize", onResize);
    d.body.classList.remove("oe-on"); E = null; SV.st = "saved";
  }

  /* 편집 화면 그리기(처음 · 다른 세부 업무로 옮길 때) · doc 없음 = 업무가 하나도 없을 때(#339 ⑦) */
  function mount(doc, anim) {
    if (OW) ownDone(); toolsFloat(false);
    if (doc && (!doc.pages || !doc.pages.length)) doc.pages = [{ blocks: [], imgs: [] }];
    E.doc = doc || null; if (doc) E.team = doc.team; E.cur = 0; E.hist = []; E.hi = -1; E.slash = null; E.cell = null; E.pdel = null; E.ed = null; E.ownErr = false; E.reverted = false;
    var view = E.view, dlY = (d.querySelector("#oeDl .oe-dll") || {}).scrollTop || 0;
    view.innerHTML = shell();
    var ed = d.getElementById("obEd"), bar = d.querySelector(".abar"), bs = bar && getComputedStyle(bar).position;   /* 위 관리자 바가 붙어 있으면 그 아래에 붙게 */
    ed.style.setProperty("--oeTop", (bar && (bs === "fixed" || bs === "sticky") ? bar.offsetHeight : 0) + "px");
    drawDocs(anim); var ll = d.querySelector("#oeDl .oe-dll"); if (ll && anim === "swap") ll.scrollTop = dlY;
    wire(ed);
    if (!doc) { if (anim !== "swap") w.scrollTo(0, 0); return; }
    drawPages(); E.hist = [snap()]; E.hi = 0; undoBtns();
    saveBtn(A.isDirty(doc) && !dropBlank(doc, true) ? "dirty" : "saved"); reflow();
    if (anim && !A.H.reduce) { var pg = d.getElementById("oePgs"); pg.classList.add("oe-swap"); setTimeout(function () { pg.classList.remove("oe-swap"); }, 520); }   /* 쪽은 아래에서 18px 올라오며 0.5초(#333 ③) */
    if ((doc.title || "").trim()) { var f0 = flows()[0]; if (f0 && !(f0.textContent || "").trim()) { var first = f0.querySelector(".ob-h,.ob-p,li,td,th") || f0; caretIn(first, false); } }
    else { var din = d.querySelector('#oeDl .oe-din[data-ed="d"]'); if (din) setTimeout(function () { din.focus(); }, 30); }
    if (anim !== "swap") w.scrollTo(0, 0);
  }
  /* 좁은 화면(1500 아래): 쪽 오른쪽 위 ✎ → 쓰기 도구가 떠 있는 창으로(#343 ④) */
  function toolsFloat(on) {
    var rp = d.getElementById("oeRp"), b = d.querySelector('[data-oe="tools"]'); if (!rp) return;
    rp.classList.toggle("fl", !!on); if (b) b.setAttribute("aria-expanded", !!on);
    d.removeEventListener("mousedown", floatOut, true);
    if (on && b && innerWidth > 900) { var br = b.getBoundingClientRect(); rp.style.top = Math.round(br.bottom + 8) + "px"; } else rp.style.top = "";
    if (on) { d.addEventListener("mousedown", floatOut, true); var f = rp.querySelector(".oe-sb:not([disabled])"); if (f) f.focus({ preventScroll: true }); }
  }
  function floatOut(e) { var rp = d.getElementById("oeRp"); if (!rp || rp.contains(e.target) || e.target.closest('[data-oe="tools"],#oePop,#modal')) return; toolsFloat(false); }
  /* #324 ⑭ 쪽 목록 썸네일을 끌어 순서 바꾸기: 들고 있는 동안 그림자 + 1.03배, 다른 쪽은 0.26초에 자리를 비킴 */
  function thumbDrag(e) {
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
      flush(); var P = E.doc.pages, pg = P.splice(i, 1)[0]; P.splice(j, 0, pg); drawPages(); E.cur = j; drawThumbs(); changed(true);
      var pw = d.querySelectorAll("#oePgs .oe-pw")[j]; if (pw) pw.scrollIntoView({ block: "start", behavior: A.H.reduce ? "auto" : "smooth" });
    }
    w.addEventListener("pointermove", mv, { passive: false }); w.addEventListener("pointerup", up); w.addEventListener("pointercancel", up);
  }
  function wire(ed) {
    ed.addEventListener("pointerdown", thumbDrag);
    ed.addEventListener("pointerdown", docDrag);
    ed.addEventListener("mousedown", function (e) {
      if (e.target.closest("#oeTb button, #oeTT button, .oe-twb")) e.preventDefault();   /* 누르는 동안 글 칸 커서를 그대로 */
      if (colDrag(e)) return;
      var p = d.getElementById("oePop"); if (!p.hidden && !p.contains(e.target) && !e.target.closest('[data-cmd="tbl"],[data-cmd="link"]')) popClose();
    });
    ed.addEventListener("pointermove", function (e) { var c = e.target.closest && e.target.closest(".oe-flow td, .oe-flow th"); ed.classList.toggle("oe-colhover", !!(c && c.nextElementSibling && c.getBoundingClientRect().right - e.clientX <= 5)); });
    ed.addEventListener("click", function (e) {
      var tb = e.target.closest("#oeTb [data-cmd]"); if (tb) { if (E.doc && !tb.disabled) run(tb.dataset.cmd, tb); return; }
      var t2 = e.target.closest("#oeTT [data-tt]"); if (t2) { tt(t2.dataset.tt); return; }
      var b = e.target.closest("[data-oe]"); if (!b) { var pg = e.target.closest(".oe-ps"); if (pg && !e.target.closest(".oe-flow")) { var f = pg.querySelector(".oe-flow"); caretIn(f.lastElementChild || f, true); } return; }
      var a = b.dataset.oe, i = +b.dataset.pi;
      if (a === "back") return close();
      if (a === "tools") return toolsFloat(!d.getElementById("oeRp").classList.contains("fl"));
      if (a === "toolsx") return toolsFloat(false);
      if (a === "keys") return keysDlg();
      if (a === "gren") { e.stopPropagation(); return startEd("g", b.closest(".oe-dg").dataset.gid); }
      if (a === "gfold") { var gid0 = b.dataset.gid, sh = !A.isShut(E.team, gid0); A.setShut(E.team, gid0, sh); if (!sh) E.dropG = gid0; drawDocs(); var nb0 = d.querySelector('#oeDl .oe-dg[data-gid="' + gid0 + '"]'); if (nb0) nb0.focus({ preventScroll: true }); return; }
      if (a === "foldall" || a === "openall") { A.setShut(E.team, A.M.groups.map(function (g) { return g.id; }), a === "foldall"); drawDocs(); return; }
      if (a === "gup" || a === "gdn") { var g1 = grpById(b.closest(".oe-dg").dataset.gid); if (g1) moveGroup(g1, a === "gup" ? -1 : 1); return; }
      if (a === "gdel") { var g2 = grpById(b.closest(".oe-dg").dataset.gid); if (g2 && armDel(b, "g" + g2.id)) delGroup(g2); return; }
      if (!E.doc && !/^(dnew|gnew|dlt)$/.test(a)) return;
      if (a === "dren") return startEd("d", E.doc.id);
      if (a === "vis" || a === "dvis") return toggleVis();
      if (a === "dup" || a === "ddn") return moveDoc(E.doc, a === "dup" ? -1 : 1);
      if (a === "ddel") { if (armDel(b, "d" + E.doc.id)) delDoc(E.doc); return; }
      if (a === "desc") return descEdit(b);
      if (a === "own") return ownEdit(b);
      if (a === "edsave") return;
      if (a === "save") return doSave();
      if (a === "pv") return preview();
      if (a === "padd") return addPage(flows().length);
      if (a === "dgo") { if (E.dragJust && Date.now() - E.dragJust < 400) return; var x = docById(b.dataset.di); if (x) switchTo(x); return; }
      if (a === "dnew") { var gid = b.dataset.gid; leave(function () { var nx = newDoc(E.team, gid); switchTo(nx, { fresh: true }); }); return; }
      if (a === "gnew") { E.gNew = true; E.dq = ""; drawDocs(); return; }
      if (a === "dlt") { var dl = d.getElementById("oeDl"); E.dlOpen = !dl.classList.contains("open"); dl.classList.toggle("open", E.dlOpen); b.setAttribute("aria-expanded", E.dlOpen); return; }
      if (a === "pgo" && E.dragJust && Date.now() - E.dragJust < 400) return;
      if (a === "pgo") { var pw = d.querySelectorAll("#oePgs .oe-pw")[i]; if (pw) { pw.scrollIntoView({ block: "start", behavior: A.H.reduce ? "auto" : "smooth" }); E.cur = i; var fl = pw.querySelector(".oe-flow"); caretIn(fl.firstElementChild || fl, false); } return; }
      if (a === "pup" || a === "pdn") {
        flush(); var j = a === "pup" ? i - 1 : i + 1, P = E.doc.pages, z = P[i]; P[i] = P[j]; P[j] = z; drawPages(); E.cur = j; drawThumbs(); changed(true); return;
      }
      if (a === "pdel") {
        flush(); var has = (E.doc.pages[i].blocks || []).length || (E.doc.pages[i].imgs || []).length;
        if (has && !(E.pdel === i && Date.now() - E.pdelAt < 3000)) { E.pdel = i; E.pdelAt = Date.now(); b.classList.add("arm"); b.setAttribute("aria-label", "한 번 더 누르면 지워져요"); A.H.toast("한 번 더 누르면 " + (i + 1) + "쪽이 지워져요"); return; }
        E.pdel = null; E.doc.pages.splice(i, 1); drawPages(); E.cur = Math.max(0, i - 1); changed(true); return;
      }
    });
    ed.addEventListener("keydown", function (e) {   /* 업무 줄 · 담당자 칸: Enter · 스페이스로 누르기 */
      var t = e.target; if ((e.key === "Enter" || e.key === " ") && !e.isComposing && t.matches && t.matches('.oe-dg[data-oe="gfold"], .oe-own')) { e.preventDefault(); t.click(); }
    });
    ed.addEventListener("input", function (e) { if (e.target.closest(".oe-flow")) onInput(e); });
    ed.addEventListener("paste", function (e) { if (e.target.closest(".oe-flow")) onPaste(e); });
    ed.addEventListener("compositionstart", function (e) { if (e.target.closest(".oe-flow")) E.comp = true; });
    ed.addEventListener("compositionend", function (e) { if (!e.target.closest(".oe-flow")) return; E.comp = false; changed(); });
    ed.addEventListener("dragover", function (e) { if (e.target.closest(".oe-flow")) e.preventDefault(); });
    ed.addEventListener("drop", function (e) { if (e.target.closest(".oe-flow") && e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) { e.preventDefault(); A.H.toast("사진 넣기는 다음 단계에서 열려요"); } });
  }
  /* doc = 고칠 세부 업무, 없으면 opt.team 팀에 새로(#333 ⑥ — 목록의 + 세부 업무 추가) */
  function open(doc, api, view, opt) {
    A = api; teardown();
    E = { doc: null, team: doc ? doc.team : "", cur: 0, hist: [], hi: -1, comp: false, slash: null, view: view, fresh: null, dq: "", gNew: false, ed: null };
    try { d.execCommand("defaultParagraphSeparator", false, "p"); d.execCommand("styleWithCSS", false, false); } catch (e) {}
    d.body.classList.add("oe-on");
    var anim = "";
    if (!doc) {
      var mt = A.myTeam(), team = A.master() ? ((opt && opt.team) || (mt && mt.id) || (A.sorted(A.M.teams)[0] || {}).id) : (mt && mt.id);
      if (!team) { E = null; A.H.toast("소속 파트가 비어 있어요. 소희수 프로에게 확인을 부탁해 주세요."); A.back(); return; }
      E.team = team;
      if (A.M.groups.length) { doc = newDoc(team, opt && opt.gid); E.fresh = doc.id; anim = doc.id; }   /* 업무가 하나도 없으면 빈 화면에서 [+ 새 업무]부터 */
    }
    mount(doc, anim);
    d.addEventListener("keydown", onKey, true); d.addEventListener("selectionchange", onSelChange);
    w.addEventListener("beforeunload", onBefore); w.addEventListener("hashchange", onHash); w.addEventListener("resize", onResize);
    /* #346 ⑤ 자동 저장(자료실 반영)은 없음 — 쓰는 내용은 keepSoon()으로 이 브라우저에만 */
  }
  w.OBEdit = { curId: function () { return PEEK || (E && E.doc ? E.doc.id : ""); }, peek: peek, open: open, close: close, flush: function () { return E ? flush() : false; }, isOpen: function () { return !!E; }, save: doSave };
})(window);
