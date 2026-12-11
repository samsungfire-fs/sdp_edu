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
    spin: '<path d="M12 3a9 9 0 1 1-9 9"/>', retry: '<path d="M4 12a8 8 0 1 0 2.3-5.7"/><path d="M4 4v4.5h4.5"/>',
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
  function status() { return A.status(E.doc); }
  function chip() { return status() === "pub" ? '<span class="ob-chip ob-pub">' + svg(IC.ok, 13, 2.8) + '공개됨</span>' : '<span class="ob-chip ob-wip">작성 중</span>'; }
  function meta(total) { return { g: A.groupOf(E.doc.gid) || {}, doc: E.doc, team: A.teamOf(E.doc.team) || {}, total: total || E.doc.pages.length }; }
  function whoHtml() {
    var x = E.doc, e = A.when(x.edited || x.updated), c = A.when(x.created);
    if (E.fresh === x.id) return '<span><b>' + esc(x.createdBy || "") + '</b> 등록 · ' + (c || "—") + '</span><span>방금 만들었어요</span>';   /* #333 ④ */
    return '<span><b>' + esc(x.editedBy || "") + '</b> 마지막 수정 · ' + (e || "—") + '</span>' + (c ? '<span>' + esc(x.createdBy || "") + ' 등록 · ' + c + '</span>' : '');
  }
  function pubLabel() { var s = status(); if (s === "pub") return { t: "공개됨", dis: true, cls: "ob-b2 oe-done" }; return { t: E.doc.pub ? "다시 올리기" : "자료실에 올리기", dis: false, cls: "ob-b1" }; }
  function tbBtn(cmd, label, ic, extra) { return '<button type="button" class="oe-tbb" data-cmd="' + cmd + '"' + (extra || "") + '>' + (ic ? svg(ic, 17, 2.2) : '') + '<span>' + label + '</span></button>'; }
  function shell() {
    var x = E.doc, g = A.groupOf(x.gid) || {}, t = A.teamOf(x.team) || {}, pb = pubLabel();
    var boss = A.master(), gs = A.sorted(A.M.groups);
    var tf = boss ? '<select class="k-in k-sel oe-in" id="oeTeam">' + A.sorted(A.M.teams).map(function (z) { return '<option value="' + esc(z.id) + '"' + (z.id === x.team ? ' selected' : '') + '>' + esc(z.name) + '</option>'; }).join("") + '</select>'
      : '<div class="k-in oe-in oe-lock" title="내 소속 팀으로 정해져요 · 마스터만 바꿀 수 있어요" aria-disabled="true"><span>' + esc(t.name || "") + '</span>' + svg(IC.lock, 15, 2.3) + '</div>';
    return '<div class="oe" id="obEd">' +
      '<div class="oe-hd"><button type="button" class="oe-back" data-oe="back">' + svg(IC.back, 18, 2.5) + '온보딩북 목록</button>' +
      '<div class="oe-crumb"><span class="pa" id="oeCrumb">' + esc(t.name || "") + ' · ' + esc(g.name || "") + ' ›</span><h1 class="oe-tt" id="oeTt">' + esc(x.title || "") + '</h1><span id="oeChip">' + chip() + '</span></div>' +
      '<div class="oe-who" id="oeWho">' + whoHtml() + '</div><span class="oe-sep"></span>' +
      '<button type="button" class="oe-save" id="oeSave" data-oe="save" disabled>' + svg(IC.ok, 16, 2.6) + '<span class="l">저장됨</span><kbd>' + (/Mac|iPhone|iPad/.test(navigator.platform) ? '⌘S' : 'Ctrl+S') + '</kbd><i class="dot"></i></button>' +
      '<button type="button" class="ob-btn ob-b2 oe-hb" data-oe="pv">' + svg(IC.eye, 18, 2.2) + '미리 보기</button>' +
      '<button type="button" class="ob-btn oe-hb ' + pb.cls + '" id="oePub" data-oe="pub"' + (pb.dis ? ' disabled' : '') + '>' + svg(pb.dis ? IC.ok : IC.up, 18, 2.3) + '<span>' + pb.t + '</span></button></div>' +
      /* 업무 정보 줄(#326 '편집 화면 위 업무 정보 줄도 같아요') */
      '<div class="oe-info oa-m" id="oeInfo">' +
      '<div class="oa-f" id="oeFt"><span class="oa-fl">세부 업무 이름</span><input class="k-in oe-in" id="oeT" value="' + esc(x.title || "") + '" placeholder="예) 출장비 정산" autocomplete="off"><p class="ob-emsg" hidden></p></div>' +
      '<div class="oa-f"><span class="oa-fl">업무</span><select class="k-in k-sel oe-in" id="oeG">' + gs.map(function (z) { return '<option value="' + esc(z.id) + '"' + (z.id === x.gid ? ' selected' : '') + '>' + esc(z.name) + '</option>'; }).join("") + '</select></div>' +
      '<div class="oa-f oe-no"><span class="oa-fl">' + (E.fresh === x.id ? '몇 번째' : '순서') + '</span><select class="k-in k-sel oe-in" id="oeN"></select></div>' +
      '<div class="oa-f"><span class="oa-fl">담당 팀</span>' + tf + '</div>' +
      A.ownerField(x) +
      '<div class="oa-f"><span class="oa-fl">한 줄 설명 <span class="oa-thin">(선택)</span></span><input class="k-in oe-in" id="oeD" value="' + esc(x.desc || "") + '" placeholder="예) 매달 쓴 출장비 모아서 청구" autocomplete="off"></div></div>' +
      /* 도구 줄 — 글자 이름 붙은 큰 버튼(#319 · OB-Editor-States) */
      '<div class="oe-tb" role="toolbar" aria-label="글 도구" id="oeTb">' +
      '<span class="oe-tg">' + tbBtn("h", "제목") + tbBtn("p", "본문") + '</span>' +
      '<span class="oe-tg">' + '<button type="button" class="oe-tbb" data-cmd="b"><b class="gl">가</b><span>굵게</span></button><button type="button" class="oe-tbb" data-cmd="u"><u class="gl">가</u><span>밑줄</span></button></span>' +
      '<span class="oe-tg">' + tbBtn("al", "왼쪽", IC.al) + tbBtn("ac", "가운데", IC.ac) + tbBtn("ar", "오른쪽", IC.ar) + '</span>' +
      '<span class="oe-tg">' + tbBtn("ul", "• 목록", IC.ul) + tbBtn("ol", "1. 목록", IC.ol) + '</span>' +
      '<span class="oe-tg">' + tbBtn("img", "사진", IC.img) + tbBtn("tbl", "표", IC.tbl) + tbBtn("call", "안내 상자", IC.call) + tbBtn("path", "경로 상자", IC.path) + tbBtn("hr", "구분선", IC.hr) + tbBtn("link", "링크", IC.link) + '</span>' +
      '<span class="oe-tg">' + tbBtn("page", "쪽 추가", IC.plus) + '</span>' +
      '<span class="oe-tg">' + tbBtn("undo", "되돌리기", IC.undo, ' disabled') + tbBtn("redo", "다시", IC.redo, ' disabled') + '</span>' +
      '<span class="oe-slh"><kbd>/</kbd>빠른 추가</span></div>' +
      '<div class="oe-body"><aside class="oe-dl" id="oeDl"></aside><aside class="oe-pl"><div class="oe-plh"><b>쪽</b><span id="oePc"></span></div><div class="oe-th" id="oeTh"></div>' +
      '<button type="button" class="oe-padd" data-oe="padd">' + svg(IC.plus, 17, 2.6) + '쪽 추가</button></aside>' +
      '<div class="oe-cv" id="oeCv"><div class="oe-pgs" id="oePgs"></div></div>' +
      '<aside class="oe-rp">' + (E.fresh === x.id ? '<div class="oe-card oe-newc"><div class="oe-cardh">' + svg(IC.plus, 18, 2.4) + '새 세부 업무</div><p>왼쪽 목록에 이름을 쓰면 위 칸과 쪽 제목이 같이 바뀌어요. 담당자를 고르고 내용을 쓰면 돼요.</p></div>' : '') +
      '<div class="oe-card"><div class="oe-cardh">' + svg(IC.info, 18, 2.3) + '단축키</div>' +
      '<div class="oe-kr"><span><kbd>1</kbd><kbd>.</kbd><kbd>스페이스</kbd></span><em>번호 목록</em></div>' +
      '<div class="oe-kr"><span><kbd>-</kbd><kbd>스페이스</kbd></span><em>점 목록</em></div>' +
      '<div class="oe-kr"><span><kbd>Tab</kbd></span><em>목록 들여쓰기</em></div>' +
      '<div class="oe-kr"><span><kbd>Shift</kbd><kbd>Tab</kbd></span><em>내어쓰기</em></div>' +
      '<div class="oe-kr"><span><kbd>/</kbd></span><em>넣을 것 고르기</em></div>' +
      '<div class="oe-kr"><span><kbd>' + (/Mac|iPhone|iPad/.test(navigator.platform) ? '⌘' : 'Ctrl') + '</kbd><kbd>Z</kbd></span><em>되돌리기</em></div></div></aside></div>' +
      '<div class="oe-pop" id="oePop" hidden></div><div class="oe-ttools" id="oeTT" hidden></div></div>';
  }

  /* ---------- 쪽 그리기 ---------- */
  function scale() { var cv = d.getElementById("oeCv"); if (!cv) return 1; var avail = cv.clientWidth - 8; return Math.min(1, Math.max(0.3, avail / PW)); }
  function pageEl(i, blocks) {
    var m = meta(), pg = E.doc.pages[i] || { blocks: [], imgs: [] };
    var tmp = d.createElement("div");
    tmp.innerHTML = w.OBP.pageHtml(m, i, { root: "" }).replace('<div class="ob-flow">', '<div class="ob-flow oe-flow" contenteditable="true" spellcheck="false" data-ph="' + (i === 0 ? '여기를 눌러 내용을 적어 주세요' : '내용을 적어 주세요') + '">');
    var page = tmp.firstElementChild, flow = page.querySelector(".oe-flow");
    flow.innerHTML = (blocks || pg.blocks || []).map(editHtml).join("") || (i === 0 ? '<h3 class="ob-h"><br></h3><p class="ob-p"><br></p>' : '<p class="ob-p"><br></p>');
    hints(page);
    var wrapEl = d.createElement("div"); wrapEl.className = "oe-pw"; wrapEl.dataset.i = i;
    wrapEl.innerHTML = '<div class="oe-pn"><b>' + (i + 1) + '쪽</b><span> / ' + E.doc.pages.length + '쪽</span></div><div class="oe-ps"></div><div class="oe-over" hidden>' + svg(IC.info, 15, 2.4) + '이 쪽에 다 안 들어가요. 표나 상자를 나눠 주세요.</div>';
    wrapEl.querySelector(".oe-ps").appendChild(page);
    return wrapEl;
  }
  /* 쪽 머리 빈 칸에 흐린 안내 글(OB-Editor-New) — 화면에서만, 저장 · 자료실에는 안 감 */
  function hints(page) {
    if (!E.doc.desc) { var dt = page.querySelector(".ob-dt"); if (dt && !page.querySelector(".ob-dd")) dt.insertAdjacentHTML("afterend", '<div class="ob-dd oe-hint">한 줄 설명을 적으면 여기에 나와요</div>'); }
    if (!E.doc.owner) { var v = page.querySelectorAll(".ob-dinfo .v")[1]; if (v) v.innerHTML = '<span class="oe-hint">담당자를 고르면 나와요</span>'; }
    if (!E.doc.title) { var t2 = page.querySelector(".ob-dt"); if (t2) t2.innerHTML = '<span class="oe-hint">세부 업무 이름</span>'; }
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
      hints(op);
    });
    numPages(); reflow();
  }
  /* 쪽 목록(왼쪽) — 작은 그림 · 위로/아래로/지우기 */
  var thT = 0;
  function drawThumbs(soon) {
    clearTimeout(thT);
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
  function dirty() { if (SV.st !== "dirty") saveBtn("dirty"); }
  /* 화면의 글 칸 → 초안(쪽마다 글 · 사진 자리는 그대로) */
  function flush() {
    if (!E) return false;
    var fs = flows(), old = JSON.stringify(E.doc.pages), pages = fs.map(function (f, i) { return { blocks: parseFlow(f), imgs: ((E.doc.pages[i] || {}).imgs) || [] }; });
    var changed = JSON.stringify(pages) !== old;
    if (changed) { E.doc.pages = pages; A.touch([E.doc]); }
    return changed;
  }
  function doSave() {
    if (!E) return Promise.resolve(true);
    flush(); saveBtn("saving");
    return A.save().then(function (ok) {
      if (!E) return ok;
      saveBtn(ok ? "saved" : "fail"); head(); return ok;
    });
  }
  function head() {   /* 머리 줄: 상태 칩 · 수정/등록 · 올리기 버튼 */
    var c = d.getElementById("oeChip"); if (c) c.innerHTML = chip();
    var wh = d.getElementById("oeWho"); if (wh) wh.innerHTML = whoHtml();
    var dot = d.querySelector('#oeDl [data-di="' + E.doc.id + '"] i'); if (dot) dot.className = status() === "pub" ? "pub" : "wip";
    var pb = d.getElementById("oePub"); if (pb) { var p = pubLabel(); pb.className = "ob-btn oe-hb " + p.cls; pb.disabled = p.dis; pb.innerHTML = svg(p.dis ? IC.ok : IC.up, 18, 2.3) + '<span>' + p.t + '</span>'; }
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
    run(it[0], d.querySelector('[data-cmd="' + it[0] + '"]'));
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
    if (cmd === "tbl") { keepSel(); return tblPick(btn || d.querySelector('[data-cmd="tbl"]')); }
    if (cmd === "call") return insCall();
    if (cmd === "path") return insPath();
    if (cmd === "hr") return insHr();
    if (cmd === "link") return linkPop(btn || d.querySelector('[data-cmd="link"]'));
  }
  function tbState() {
    var c = cur(), tb = d.getElementById("oeTb"); if (!tb) return;
    var b = c && c.b, tag = b ? b.tagName : "";
    var on = { h: tag === "H3", p: tag === "P", ul: tag === "UL", ol: tag === "OL", al: b && /^(P|H3)$/.test(tag) && !alOf(b), ac: b && alOf(b) === "c", ar: b && alOf(b) === "r" };
    try { on.b = !!c && d.queryCommandState("bold"); on.u = !!c && d.queryCommandState("underline"); } catch (e) {}
    tb.querySelectorAll("[data-cmd]").forEach(function (x) { var k = x.dataset.cmd; if (k in on) x.classList.toggle("on", !!on[k]); });
  }

  /* ---------- 키 · 입력 ---------- */
  function onKey(e) {
    if (!E) return;
    var mod = e.ctrlKey || e.metaKey;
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

  /* ---------- 왼쪽 업무 목록(#333 · #334) — 업무 줄 아래 세부 업무 · 점(작성 중/공개됨) · + 세부 업무 추가 · + 새 업무 ---------- */
  function drawDocs(anim) {
    var box = d.getElementById("oeDl"); if (!box) return;
    var keepY = (box.querySelector(".oe-dll") || {}).scrollTop || 0, q = (E.dq || "").trim().toLowerCase(), team = E.doc.team, tn = (A.teamOf(team) || {}).name || "";
    var mine = A.M.docs.filter(function (x) { return x.team === team; }), any = false;
    var groups = A.sorted(A.M.groups).map(function (g) {
      var ds = mine.filter(function (x) { return x.gid === g.id; }).sort(function (a, b) { return (a.no || 0) - (b.no || 0); });
      var shown = q ? ds.filter(function (x) { return (x.title || "").toLowerCase().indexOf(q) > -1 || x.id === E.naming; }) : ds;
      if (q && !shown.length) return "";
      any = true;
      return '<div class="oe-dg"><span>' + esc(g.name) + '</span></div><div class="oe-ds">' + shown.map(function (x) {
        var st = A.status(x) === "pub" ? "pub" : "wip", cur = x.id === E.doc.id;
        if (x.id === E.naming) return '<div class="oe-di new' + (anim === x.id ? ' oe-in' : '') + '" data-di="' + esc(x.id) + '"><input class="oe-din" id="oeDin" value="' + esc(x.title || "") + '" placeholder="세부 업무 이름" aria-label="세부 업무 이름" autocomplete="off"><i class="' + st + '"></i></div>';
        return rowHtml(x);
      }).join("") + (q ? '' : '<button type="button" class="oe-dadd" data-oe="dnew" data-gid="' + esc(g.id) + '">' + svg(IC.plus, 14, 2.6) + '세부 업무 추가</button>') + '</div>';
    }).join("");
    if (!any && q) groups = '<p class="oe-dno">찾는 세부 업무가 없어요</p>';
    box.classList.toggle("open", !!E.dlOpen);
    box.innerHTML = '<div class="oe-dlh"><b>업무 목록</b><span class="oe-dlt">' + esc(tn) + '</span><button type="button" class="oe-dlf" data-oe="dlt" aria-expanded="' + !!E.dlOpen + '" aria-label="업무 목록 펼치기">' + svg(IC.ad, 18, 2.4) + '</button></div>' +
      '<label class="oe-dls">' + svg('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>', 15, 2.3) + '<input type="search" id="oeDq" placeholder="세부 업무 찾기" value="' + esc(E.dq || "") + '" autocomplete="off" aria-label="세부 업무 찾기"></label>' +
      '<div class="oe-dll">' + groups + (E.gNew ? '<div class="oe-dg new"><input class="oe-din" id="oeGin" placeholder="새 업무 이름" aria-label="새 업무 이름" autocomplete="off"></div>' : '') + '</div>' +
      '<button type="button" class="oe-dnewg" data-oe="gnew">' + svg(IC.plus, 15, 2.6) + '새 업무</button>' +
      '<div class="oe-dlg"><span><i class="wip"></i>작성 중</span><span><i class="pub"></i>공개됨</span></div>';
    var ll = box.querySelector(".oe-dll"); ll.scrollTop = keepY;
    var cur = ll.querySelector('[aria-current="true"], .oe-di.new'); if (cur && anim) cur.scrollIntoView({ block: "nearest" });
    var qi = box.querySelector("#oeDq");
    qi.addEventListener("input", function () { E.dq = qi.value; var pos = qi.selectionStart; drawDocs(); var n = d.getElementById("oeDq"); n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) {} });
    var din = box.querySelector("#oeDin");
    if (din) {
      if (anim === E.naming) setTimeout(function () { din.focus(); din.select(); }, 30);
      din.addEventListener("input", function () {
        if (E.naming === E.doc.id) return setTitle(din.value);
        var x = A.M.docs.filter(function (z) { return z.id === E.naming; })[0]; if (x) { x.title = din.value.trim(); A.touch([x]); E.renamed = true; }   /* 다른 세부 업무 이름 바꾸기(⋯ 메뉴) */
      });
      din.addEventListener("keydown", function (e) { if ((e.key === "Enter" && !e.isComposing) || e.key === "Escape") { e.preventDefault(); din.blur(); } });
      din.addEventListener("blur", function () {   /* 이름 칸만 보통 줄로(목록 전체를 다시 그리면 지금 누른 줄이 사라져 눌림이 안 먹음) */
        if (!E || !E.naming) return; var id = E.naming; E.naming = null; if (E.renamed) { E.renamed = false; A.save(); }
        var row = din.closest(".oe-di"), x = A.M.docs.filter(function (z) { return z.id === id; })[0]; if (!row || !x) return;
        var st = A.status(x) === "pub" ? "pub" : "wip";
        row.outerHTML = rowHtml(x);
      });
      din.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.isComposing && E.doc.title) { setTimeout(function () { var f = flows()[0], h = f && f.querySelector(".ob-h"); if (h && !h.textContent) caretIn(h, false); }, 0); } });
    }
    var gin = box.querySelector("#oeGin");
    if (gin) {
      setTimeout(function () { gin.focus(); }, 30);
      var doneG = function (ok) {
        if (!E.gNew) return; E.gNew = false; var nm = gin.value.trim();
        if (ok && nm) {
          var ex = A.M.groups.filter(function (g) { return g.name === nm; })[0];
          if (!ex) { ex = { id: A.uid("g"), name: nm, icon: "", order: A.M.groups.length ? Math.max.apply(null, A.M.groups.map(function (z) { return z.order || 0; })) + 1 : 1 }; A.M.groups.push(ex); A.save(); }
          E.lastG = ex.id;
        }
        drawDocs(); infoGroups();
        if (E.lastG) { var add = d.querySelector('#oeDl [data-oe="dnew"][data-gid="' + E.lastG + '"]'); if (add) { add.scrollIntoView({ block: "nearest" }); add.focus(); } E.lastG = null; }
      };
      gin.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); doneG(true); } if (e.key === "Escape") { e.preventDefault(); doneG(false); } });
      gin.addEventListener("blur", function () { doneG(true); });
    }
  }
  function rowHtml(x) {   /* 세부 업무 줄: 누르면 이동 · 오른쪽 상태 점 · 마우스를 올리거나 고른 줄은 ⋯(#337 ②) */
    var st = A.status(x) === "pub" ? "pub" : "wip", cur = x.id === E.doc.id;
    return '<div class="oe-di" data-di="' + esc(x.id) + '" aria-current="' + cur + '"><button type="button" class="oe-dib" data-oe="dgo" data-di="' + esc(x.id) + '" title="' + (st === "pub" ? "공개됨" : "작성 중") + '"' + (cur ? ' aria-current="page"' : '') + '><span>' + (x.no || 1) + '. ' + (x.title ? esc(x.title) : '<em>(이름 없음)</em>') + '</span></button>' +
      '<i class="' + st + '"></i><button type="button" class="oe-dmore" data-oe="dmore" data-di="' + esc(x.id) + '" aria-label="' + esc(x.title || "세부 업무") + ' 더 보기" aria-haspopup="menu">' + svg('<circle cx="5.5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="18.5" cy="12" r="1.4"/>', 16, 2) + '</button></div>';
  }
  /* ⋯ 메뉴: 이름 바꾸기 · 위로 · 아래로 · 세부 업무 지우기(3초 안에 한 번 더) */
  function dmore(btn) {
    var id = btn.dataset.di, x = A.M.docs.filter(function (z) { return z.id === id; })[0]; if (!x) return;
    var list = A.docsIn(x.gid).filter(function (z) { return z.team === x.team; }), i = list.indexOf(x);
    var p = d.getElementById("oePop"); p.className = "oe-pop dm"; p.hidden = false; p.setAttribute("role", "menu");
    p.innerHTML = '<button type="button" role="menuitem" data-dm="ren">' + svg('<path d="M4 20h4L19 9l-4-4L4 16z"/>', 15, 2.3) + '이름 바꾸기</button>' +
      '<button type="button" role="menuitem" data-dm="up"' + (i > 0 ? '' : ' disabled') + '>' + svg(IC.au, 15, 2.5) + '위로</button>' +
      '<button type="button" role="menuitem" data-dm="dn"' + (i > -1 && i < list.length - 1 ? '' : ' disabled') + '>' + svg(IC.ad, 15, 2.5) + '아래로</button><span class="sp"></span>' +
      '<button type="button" role="menuitem" class="er" data-dm="del">' + svg(IC.bin, 15, 2.3) + '세부 업무 지우기</button><p class="oe-dmh">한 번 더 누르면 지워져요</p>';
    var ed = d.getElementById("obEd").getBoundingClientRect(), row = btn.closest(".oe-di").getBoundingClientRect(), ll = d.querySelector("#oeDl .oe-dll").getBoundingClientRect();
    p.style.left = (ll.right - ed.left - p.offsetWidth) + "px"; p.style.top = (row.bottom - ed.top + 4) + "px";
    var armAt = 0;
    p.onclick = function (e) {
      var b = e.target.closest("[data-dm]"); if (!b || b.disabled) return; var a = b.dataset.dm;
      if (a === "ren") { popClose(); E.naming = id; E.renamed = false; drawDocs(); var din = d.getElementById("oeDin"); if (din) { din.focus(); din.select(); } return; }
      if (a === "up" || a === "dn") {
        popClose(); flush(); A.place(x, x.gid, Math.max(1, (x.no || 1) + (a === "up" ? -1 : 1))); A.touch([x]); A.save();
        if (x === E.doc || x.gid === E.doc.gid) { ordOpts(); refreshHeads(); drawThumbs(true); } drawDocs(); head();
        var nb = d.querySelector('#oeDl .oe-dmore[data-di="' + id + '"]'); if (nb) nb.focus(); return;
      }
      if (a === "del") {
        if (Date.now() - armAt > 3000) { armAt = Date.now(); b.classList.add("arm"); p.classList.add("armed"); return; }
        popClose(); delDoc(x);
      }
    };
    p.onkeydown = function (e) { if (e.key === "Escape") { e.preventDefault(); popClose(); btn.focus(); } };
    var f = p.querySelector("button:not([disabled])"); if (f) f.focus();
  }
  function delDoc(x, now) {
    var row = d.querySelector('#oeDl .oe-di[data-di="' + x.id + '"]');
    if (!now && row && row.animate && !A.H.reduce) { row.style.overflow = "hidden"; row.animate([{ transform: "none", opacity: 1, height: row.offsetHeight + "px" }, { transform: "translateX(24px)", opacity: 0, height: "0px" }], { duration: 260, easing: "cubic-bezier(.4,0,1,1)", fill: "forwards" }).onfinish = function () { delDoc(x, true); }; return; }
    var gid = x.gid, cur = x === E.doc;
    A.M.docs = A.M.docs.filter(function (z) { return z !== x; });
    A.docsIn(gid).forEach(function (z, i) { z.no = i + 1; });
    if (x.pub) (A.M.removed = A.M.removed || []).push(x.id);   /* 자료실에 올라간 것이면 다음 올리기 때 빠짐 */
    A.save(); A.H.toast("'" + (x.title || "세부 업무") + "'을(를) 지웠어요");
    if (!cur) { drawDocs(); if (E.doc.gid === gid) { ordOpts(); refreshHeads(); } return; }
    var next = A.M.docs.filter(function (z) { return z.team === x.team; }).sort(function (a, b) { var ga = (A.groupOf(a.gid) || {}).order || 0, gb = (A.groupOf(b.gid) || {}).order || 0; return ga - gb || (a.no || 0) - (b.no || 0); })[0];
    SV.st = "saved";
    if (next) { E.fresh = null; E.naming = null; mount(next, "swap"); } else { teardown(); A.back(); }
  }
  function infoGroups() {   /* 업무 고르기 칸에 새 업무 반영 */
    var g = d.getElementById("oeG"); if (!g) return;
    g.innerHTML = A.sorted(A.M.groups).map(function (z) { return '<option value="' + esc(z.id) + '"' + (z.id === E.doc.gid ? ' selected' : '') + '>' + esc(z.name) + '</option>'; }).join("");
  }
  /* 이름 칸(목록 · 위 칸) 하나를 고치면 머리 제목 · 1쪽 제목 · 목록이 같이 */
  function setTitle(v) {
    E.doc.title = v.trim(); A.touch([E.doc]);
    var T = d.getElementById("oeT"); if (T && d.activeElement !== T) T.value = v;
    if (E.doc.title) { var Ft = d.getElementById("oeFt"); Ft.classList.remove("ob-err"); Ft.querySelector(".ob-emsg").hidden = true; }
    crumb(); refreshHeads(); dirty(); head(); drawThumbs(true);
    var row = d.querySelector('#oeDl [data-di="' + E.doc.id + '"] .oe-dib span'); if (row) row.innerHTML = (E.doc.no || 1) + '. ' + (E.doc.title ? esc(E.doc.title) : '<em>(이름 없음)</em>');
  }
  function newDoc(team, gid) {
    var gs = A.sorted(A.M.groups); gid = gid || (gs[0] && gs[0].id) || "";
    var t = A.now(), x = { id: A.uid("d"), gid: gid, no: 0, title: "", desc: "", team: team, owner: "", rank: "", tel: "", pages: [{ blocks: [], imgs: [] }], pub: "", created: t, createdBy: A.me(), edited: t, updated: t, editedBy: A.me() };
    A.M.docs.push(x); if (gid) A.place(x, gid, 0);
    return x;
  }
  /* 아무것도 안 쓴 채 떠난 새 세부 업무는 목록에 남기지 않음 */
  function dropBlank(x) {
    if (!x || x.pub || (x.title || "").trim() || (x.owner || "").trim() || (x.desc || "").trim()) return false;
    if ((x.pages || []).some(function (pg) { return (pg.blocks || []).length || (pg.imgs || []).length; })) return false;
    var gid = x.gid; A.M.docs = A.M.docs.filter(function (z) { return z !== x; }); A.M.docs.length && A.docsIn(gid).forEach(function (z, i) { z.no = i + 1; });
    return true;
  }
  function switchTo(x, opt) {
    opt = opt || {};
    var go = function () {
      var prev = E.doc; if (prev !== x && dropBlank(prev)) { A.save(); }
      if (opt.fresh) E.fresh = x.id; else if (E.fresh && E.fresh !== x.id) E.fresh = null;
      E.naming = opt.fresh ? x.id : null;
      mount(x, opt.fresh ? x.id : "swap");
    };
    if (E.doc === x) return;
    flush(); if (SV.st === "saved") go(); else doSave().then(go);
  }

  /* ---------- 업무 정보 줄 ---------- */
  function ordOpts() {
    var s = d.getElementById("oeN"); if (!s) return;
    var n = A.docsIn(E.doc.gid, E.doc).length + 1, h = "";
    for (var i = 1; i <= n; i++) h += '<option value="' + i + '"' + (i === E.doc.no ? ' selected' : '') + '>' + (i === n && E.fresh === E.doc.id ? '맨 뒤 (' + i + '번째)' : i + '번째') + '</option>';
    s.innerHTML = h;
  }
  function crumb() {
    var t = A.teamOf(E.doc.team) || {}, g = A.groupOf(E.doc.gid) || {};
    d.getElementById("oeCrumb").textContent = (t.name || "") + " · " + (g.name || "") + " ›";
    d.getElementById("oeTt").textContent = E.doc.title || "";
  }
  function infoChanged() { A.touch([E.doc]); crumb(); refreshHeads(); dirty(); head(); drawThumbs(true); }
  function wireInfo() {
    var box = d.getElementById("oeInfo"), T = d.getElementById("oeT"), Ft = d.getElementById("oeFt");
    T.addEventListener("input", function () {
      var v = T.value.trim(), m = Ft.querySelector(".ob-emsg");
      if (!v) { if (E.fresh === E.doc.id) { setTitle(""); return; } Ft.classList.add("ob-err"); m.hidden = false; m.innerHTML = svg(IC.info, 15, 2.4) + '<span>세부 업무 이름을 적어 주세요.</span>'; return; }
      Ft.classList.remove("ob-err"); m.hidden = true;
      if (v !== E.doc.title) setTitle(T.value);
    });
    d.getElementById("oeG").addEventListener("change", function (e) { A.place(E.doc, e.target.value, 0); A.touch([E.doc]); ordOpts(); infoChanged(); drawDocs(); });
    d.getElementById("oeN").addEventListener("change", function (e) { A.place(E.doc, E.doc.gid, +e.target.value); A.touch([E.doc]); ordOpts(); infoChanged(); drawDocs(); });
    var tm = d.getElementById("oeTeam"); if (tm) tm.addEventListener("change", function () { E.doc.team = tm.value; infoChanged(); drawDocs(); });
    d.getElementById("oeD").addEventListener("input", function (e) { E.doc.desc = e.target.value.trim(); infoChanged(); });
    var lastOwn = [E.doc.owner, E.doc.rank, E.doc.tel].join("|");
    var own = A.ownerWire(box, E.doc, function () {
      if (!own) return; var s = own.sel(); if (!s) return;
      var k = [s.name, s.rank, s.tel].join("|"); if (k === lastOwn) return;
      lastOwn = k; E.doc.owner = s.name; E.doc.rank = s.rank; E.doc.tel = s.tel; infoChanged();
      var Fo = d.getElementById("oaOwn"); if (Fo) { Fo.classList.remove("ob-err"); d.getElementById("oaDoE").hidden = true; }
    });
    var telIn = d.getElementById("oaTel");
    function manual() {
      if (own.sel()) return; var nm = own.typed(), tel = A.telFix(telIn.value), rk = d.getElementById("oaRk").value;
      if (!nm || !/^0\d{1,2}-\d{3,4}-\d{4}$/.test(tel)) return;
      var k = [nm, rk, tel].join("|"); if (k === lastOwn) return; lastOwn = k; E.doc.owner = nm; E.doc.rank = rk; E.doc.tel = tel; infoChanged();
    }
    telIn.addEventListener("blur", function () { setTimeout(manual, 0); }); d.getElementById("oaRk").addEventListener("change", manual);
    ordOpts();
  }

  /* ---------- 미리 보기(#319 ① — 자료실 화면 그대로, PC · 휴대폰) ---------- */
  function preview() {
    var go = function () {
      var ov = d.createElement("div"); ov.className = "oe-pv"; ov.id = "oePv"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", "미리 보기");
      var src = "index.html?o=" + encodeURIComponent(E.doc.id) + "&obpv=1";
      ov.innerHTML = '<div class="oe-pvh"><span class="oe-pvi">' + svg(IC.eye, 20, 2.2) + '</span><span class="oe-pvt"><b>미리 보기</b><span>' + esc(E.doc.title || "") + '</span></span>' +
        '<div class="oe-seg" role="tablist"><button type="button" role="tab" class="on" aria-selected="true" data-pvm="pc">' + svg(IC.pc, 16, 2.2) + 'PC</button><button type="button" role="tab" aria-selected="false" data-pvm="ph">' + svg(IC.ph, 16, 2.2) + '휴대폰</button></div>' +
        '<span class="oe-pvb"><button type="button" class="ob-btn oe-pvx" data-pvx>' + svg(IC.back, 17, 2.5) + '편집으로</button><button type="button" class="ob-btn ob-b1" data-pvpub>' + svg(IC.up, 17, 2.3) + (E.doc.pub ? '다시 올리기' : '자료실에 올리기') + '</button></span></div>' +
        '<div class="oe-pvs"><div class="oe-pvf pc" id="oePvF"><div class="oe-pvbar"><i></i><i></i><i></i><span>' + svg(IC.lock, 12, 2.4) + '교육 자료실 › 온보딩북 › ' + esc(E.doc.title || "") + '</span></div><div class="oe-pvwin"><iframe title="자료실 미리 보기" id="oePvI" src="' + src + '"></iframe></div></div></div>' +
        '<p class="oe-pvn">Esc를 누르면 닫혀요</p>';
      d.body.appendChild(ov); d.body.classList.add("oe-pvon");
      var fr = ov.querySelector("#oePvF"), ifr = ov.querySelector("iframe"), btn = d.querySelector('[data-oe="pv"]');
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
        var end = function () { ov.remove(); d.body.classList.remove("oe-pvon"); var f = flows()[E.cur || 0]; if (f) f.focus({ preventScroll: true }); };
        var t1 = fromBtn(); if (!t1 || A.H.reduce || !ov.animate) return end();
        ov.style.pointerEvents = "none"; ov.animate([{ transform: "none", opacity: 1 }, { transform: t1, opacity: 0, borderRadius: "40px" }], { duration: 320, easing: "cubic-bezier(.4,0,1,1)", fill: "forwards" }).onfinish = end;
      }
      function key(e) { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); } }
      d.addEventListener("keydown", key, true);
      ov.querySelector("[data-pvx]").addEventListener("click", close);
      ov.querySelector("[data-pvpub]").addEventListener("click", function () { close(); publish(); });
      ov.querySelector("[data-pvx]").focus();
    };
    doSave().then(go);
  }
  function need() {   /* 이름 · 담당자가 비면 위 업무 정보 줄의 그 칸만 빨갛게(#326 ⑦ 규칙) */
    var bad = [], Ft = d.getElementById("oeFt"), Fo = d.getElementById("oaOwn");
    function mark(f, msg, m) { f.classList.add("ob-err"); m = m || f.querySelector(".ob-emsg"); m.hidden = false; m.innerHTML = svg(IC.info, 15, 2.4) + '<span>' + esc(msg) + '</span>'; }
    if (!(E.doc.title || "").trim()) { mark(Ft, "세부 업무 이름을 적어 주세요."); bad.push("oeT"); }
    if (!(E.doc.owner || "").trim()) { mark(Fo, "담당자를 적어 주세요.", d.getElementById("oaDoE")); bad.push("oaDo"); }
    if (bad.length) { var f = d.getElementById(bad[0]); if (f) { f.scrollIntoView({ block: "center", behavior: A.H.reduce ? "auto" : "smooth" }); f.focus(); } A.H.toast("빨간 칸 " + bad.length + "개를 채워야 올릴 수 있어요"); }
    return !bad.length;
  }
  function publish() {
    if (!need()) return;
    doSave().then(function () {
      A.H.modal.show('<div class="oa-mw"><span class="mi">' + svg(IC.up, 22, 2.3) + '</span><h3 id="modalT">자료실에 올리기는 다음 단계에서 열려요</h3><p>지금 쓴 내용은 이 브라우저에 저장돼 있어요. 올리기가 열리면 여기서 바로 올릴 수 있어요.</p><div class="bt"><button type="button" class="bb p rp" data-close data-ok>알겠어요</button></div></div>', "");
    });
  }

  /* ---------- 나가기 ---------- */
  function close(force) {
    if (!E) return;
    var go = function () { var fl = E.fresh === E.doc.id ? E.doc.id : ""; if (dropBlank(E.doc)) { A.save(); fl = ""; } teardown(); A.back(fl); };
    if (force) return go();
    doSave().then(function (ok) {
      if (ok) return go();
      A.H.modal.show('<div class="oa-mw"><span class="mi">' + svg(IC.info, 22, 2.3) + '</span><h3 id="modalT">저장하지 않은 내용이 있어요.</h3><p>이대로 나가면 마지막으로 저장한 뒤 쓴 내용이 없어져요.</p><div class="bt"><button type="button" class="bb g rp" data-oelv="x">그냥 나가기</button><button type="button" class="bb p rp" data-ok data-oelv="s">저장하고 나가기</button></div></div>', "");
      var mb = d.getElementById("modalBox");
      mb.querySelector('[data-oelv="x"]').addEventListener("click", function () { A.H.modal.close(); teardown(); A.back(true); });
      mb.querySelector('[data-oelv="s"]').addEventListener("click", function () { A.H.modal.close(); close(); });
    });
  }
  function onBefore(e) { if (E && SV.st !== "saved") { flush(); A.save(); e.preventDefault(); e.returnValue = ""; } }
  function onHash() { if (E && !/^#\/onboarding/.test(location.hash)) doSave(); }
  function onResize() { if (!E) return; sizePages(); ttShow(); }
  var autoT = 0;
  function teardown() {
    if (!E) return;
    clearInterval(autoT); clearTimeout(cmT); clearTimeout(rfT); clearTimeout(thT);
    d.removeEventListener("keydown", onKey, true); d.removeEventListener("selectionchange", onSelChange);
    w.removeEventListener("beforeunload", onBefore); w.removeEventListener("hashchange", onHash); w.removeEventListener("resize", onResize);
    d.body.classList.remove("oe-on"); E = null; SV.st = "saved";
  }

  /* 편집 화면 그리기(처음 · 다른 세부 업무로 옮길 때) */
  function mount(doc, anim) {
    if (!doc.pages || !doc.pages.length) doc.pages = [{ blocks: [], imgs: [] }];
    E.doc = doc; E.cur = 0; E.hist = []; E.hi = -1; E.slash = null; E.cell = null; E.pdel = null;
    var view = E.view, dlY = (d.querySelector("#oeDl .oe-dll") || {}).scrollTop || 0;
    view.innerHTML = shell();
    var ed = d.getElementById("obEd"), bar = d.querySelector(".abar"), bs = bar && getComputedStyle(bar).position;   /* 위 관리자 바가 붙어 있으면 그 아래에 도구 줄이 붙게 */
    ed.style.setProperty("--oeTop", (bar && (bs === "fixed" || bs === "sticky") ? bar.offsetHeight : 0) + "px");
    drawDocs(anim); var ll = d.querySelector("#oeDl .oe-dll"); if (ll && anim === "swap") ll.scrollTop = dlY;
    drawPages(); wireInfo(); E.hist = [snap()]; E.hi = 0; undoBtns();
    wire(ed);
    saveBtn("saved"); reflow();
    if (anim && !A.H.reduce) { var pg = d.getElementById("oePgs"); pg.classList.add("oe-swap"); setTimeout(function () { pg.classList.remove("oe-swap"); }, 520); }   /* 쪽은 아래에서 18px 올라오며 0.5초(#333 ③) */
    if (!E.naming) { var f0 = flows()[0]; if (f0 && !(f0.textContent || "").trim()) { var first = f0.querySelector(".ob-h,.ob-p,li,td,th") || f0; caretIn(first, false); } }
    if (anim !== "swap") w.scrollTo(0, 0);
  }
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
    ed.addEventListener("mousedown", function (e) {
      if (e.target.closest("#oeTb button, #oeTT button")) e.preventDefault();   /* 누르는 동안 글 칸 커서를 그대로 */
      if (colDrag(e)) return;
      var p = d.getElementById("oePop"); if (!p.hidden && !p.contains(e.target) && !e.target.closest('[data-cmd="tbl"],[data-cmd="link"],[data-oe="dmore"]')) popClose();
    });
    ed.addEventListener("pointermove", function (e) { var c = e.target.closest && e.target.closest(".oe-flow td, .oe-flow th"); ed.classList.toggle("oe-colhover", !!(c && c.nextElementSibling && c.getBoundingClientRect().right - e.clientX <= 5)); });
    ed.addEventListener("click", function (e) {
      var tb = e.target.closest("#oeTb [data-cmd]"); if (tb) { run(tb.dataset.cmd, tb); return; }
      var t2 = e.target.closest("#oeTT [data-tt]"); if (t2) { tt(t2.dataset.tt); return; }
      var b = e.target.closest("[data-oe]"); if (!b) { var pg = e.target.closest(".oe-ps"); if (pg && !e.target.closest(".oe-flow")) { var f = pg.querySelector(".oe-flow"); caretIn(f.lastElementChild || f, true); } return; }
      var a = b.dataset.oe, i = +b.dataset.pi;
      if (a === "back") return close();
      if (a === "save") return doSave();
      if (a === "pv") return preview();
      if (a === "pub") return publish();
      if (a === "padd") return addPage(flows().length);
      if (a === "dgo") { var x = A.M.docs.filter(function (z) { return z.id === b.dataset.di; })[0]; if (x) switchTo(x); return; }
      if (a === "dnew") { var gid = b.dataset.gid; flush(); var go = function () { var nx = newDoc(E.doc.team, gid); switchTo(nx, { fresh: true }); }; if (SV.st === "saved") go(); else doSave().then(go); return; }
      if (a === "gnew") { E.gNew = true; E.dq = ""; drawDocs(); return; }
      if (a === "dmore") { var pp = d.getElementById("oePop"); if (!pp.hidden && pp.classList.contains("dm") && E.dmFor === b.dataset.di) { popClose(); return; } E.dmFor = b.dataset.di; return dmore(b); }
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
    E = { doc: null, cur: 0, hist: [], hi: -1, comp: false, slash: null, view: view, fresh: null, naming: null, dq: "", gNew: false };
    try { d.execCommand("defaultParagraphSeparator", false, "p"); d.execCommand("styleWithCSS", false, false); } catch (e) {}
    d.body.classList.add("oe-on");
    var anim = "";
    if (!doc) {
      var mt = A.myTeam(), team = A.master() ? ((opt && opt.team) || (mt && mt.id) || (A.sorted(A.M.teams)[0] || {}).id) : (mt && mt.id);
      if (!team) { E = null; A.H.toast("소속 팀을 찾지 못했어요. 마스터에게 확인을 부탁해 주세요."); A.back(); return; }
      doc = newDoc(team, opt && opt.gid); E.fresh = doc.id; E.naming = doc.id; anim = doc.id;
    }
    mount(doc, anim);
    d.addEventListener("keydown", onKey, true); d.addEventListener("selectionchange", onSelChange);
    w.addEventListener("beforeunload", onBefore); w.addEventListener("hashchange", onHash); w.addEventListener("resize", onResize);
    autoT = setInterval(function () { if (E && SV.st === "dirty") doSave(); }, 30000);   /* 30초마다 자동 저장 */
  }
  w.OBEdit = { open: open, close: close, flush: function () { return E ? flush() : false; }, isOpen: function () { return !!E; }, save: doSave };
})(window);
