/* 온보딩북(기획 P9 · 디자인 #303) — ① 자료실 보기
   데이터: data/onboarding.enc.json(사이트 열쇠로 잠금 · 관리자 [저장] 때 저장소에 씀 · #346 off = 비공개). 테스트 기간엔 관리자 사번만 봄.
   모양:  { v:1, groups:[{id,name,icon,order}], teams:[{id,name,order}],
            docs:[{id,gid,no,title,desc,team,owner,ext,updated,pages:[{blocks:[{t,html,al}], imgs:[{id,src,x,y,w,h,z,wrap}]}]}] }
   OBP(쪽 그리기)는 관리자 편집 화면도 같이 씀. */
(function (w) {
  "use strict";
  var d = document;
  /* ---------- 쪽 그리기(화면 · 인쇄 · 편집 같은 모양) ---------- */
  var PW = 794, PH = 1123, MG = 75.6;
  var ICON = {
    card: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18M7 15h3"/>',
    edu: '<path d="M2.5 9L12 4.5 21.5 9 12 13.5z"/><path d="M6.5 11v4.5c1.5 1.5 3.5 2.2 5.5 2.2s4-.7 5.5-2.2V11M21.5 9v5"/>',
    mega: '<path d="M4 10v4a1 1 0 0 0 1 1h2l6 4V5L7 9H5a1 1 0 0 0-1 1z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"/>',
    bldg: '<path d="M4.5 20.5V5a1.5 1.5 0 0 1 1.5-1.5h8A1.5 1.5 0 0 1 15.5 5v15.5M15.5 9.5H18a1.5 1.5 0 0 1 1.5 1.5v9.5M3 20.5h18M8 7.5h4M8 11h4M8 14.5h4"/>',
    doc: '<path d="M7 3.5h7l4.5 4.5v11A1.5 1.5 0 0 1 17 20.5H7A1.5 1.5 0 0 1 5.5 19V5A1.5 1.5 0 0 1 7 3.5z"/><path d="M14 3.5V8h4.5M9 12.5h6M9 16h6"/>',
    people: '<circle cx="9" cy="8.5" r="3.3"/><path d="M3 19c.9-3 3.2-4.6 6-4.6s5.1 1.6 6 4.6M16 5.6a3 3 0 0 1 0 5.8M18 14.6c1.6.6 2.6 2 3 4.4"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    shield: '<path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6z"/><path d="M8.8 12.2l2.2 2.2 4.2-4.4"/>',
    box: '<path d="M3.5 7.5L12 3.5l8.5 4v9L12 20.5l-8.5-4z"/><path d="M3.5 7.5L12 11.5l8.5-4M12 11.5v9"/>',
    folder: '<path d="M3.5 6.5A1.5 1.5 0 0 1 5 5h4.5l2 2.5H19a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 19 19.5H5A1.5 1.5 0 0 1 3.5 18z"/>',
    /* #326 새 업무 아이콘 6칸 × 2줄(OB-Admin-Add) */
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    table: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M3.5 14.5h17M9.5 9.5v10"/>',
    book: '<path d="M12 6.5c-1.8-1.4-4.6-2-8-2v13c3.4 0 6.2.6 8 2 1.8-1.4 4.6-2 8-2v-13c-3.4 0-6.2.6-8 2z"/><path d="M12 6.5v13"/>',
    person: '<circle cx="12" cy="8" r="3.6"/><path d="M5 20c1.2-3.6 3.8-5.4 7-5.4s5.8 1.8 7 5.4"/>',
    link: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/>',
    route: '<circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8.2 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.8"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 7.6v.4"/>',
  };
  function svg(path, s, sw) { return '<svg class="ob-ic" width="' + (s || 18) + '" height="' + (s || 18) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (sw || 2.1) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + '</svg>'; }
  function gIcon(g, s) { return svg(ICON[g && g.icon] || ICON.doc, s); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  /* 저장된 글은 편집기가 정리한 것만 들어오지만, 보기에서도 한 번 더 허용 태그만 남김 */
  var OKTAG = { B: 1, STRONG: 1, U: 1, BR: 1, A: 1, UL: 1, OL: 1, LI: 1, SPAN: 1, TABLE: 1, THEAD: 1, TBODY: 1, TR: 1, TH: 1, TD: 1, COLGROUP: 1, COL: 1 };
  var TCLS = { "tc-b": 1, "tc-r": 1, "hl": 1, "ob-b": 1, "ob-u": 1, "ob-n": 1, "ob-kc": 1 }, KCOL = /^(blue|green|orange|pink|gray)$/;   /* #507 글자 상자 = <span class="ob-kc" data-c="색"> */   /* #389 굵게 · 밑줄 · 보통 굵기도 글자 묶음 class */
  function clean(html) {
    var t = d.createElement("template"); t.innerHTML = String(html || "");
    (function walk(n) {
      Array.prototype.slice.call(n.childNodes).forEach(function (c) {
        if (c.nodeType === 3) return;
        if (c.nodeType !== 1 || !OKTAG[c.tagName]) { if (c.nodeType === 1 && !/^(SCRIPT|STYLE|IFRAME|OBJECT)$/.test(c.tagName)) { walk(c); while (c.firstChild) n.insertBefore(c.firstChild, c); } n.removeChild(c); return; }
        if (c.tagName === "A") { var hv = (c.getAttribute("href") || "").trim(); if (/^(www\.)?[a-z0-9가-힣-]+(\.[a-z0-9가-힣-]+)+([\/?#]\S*)?$/i.test(hv)) c.setAttribute("href", "https://" + hv); }   /* #395 https:// 없는 주소도 열리게 */
        Array.prototype.slice.call(c.attributes).forEach(function (a) {
          if ((c.tagName === "TD" || c.tagName === "TH") && a.name === "class") { var ac = a.value.split(/\s+/).filter(function (k) { return /^ob-al-[lcr]$/.test(k); }); if (ac.length) { c.setAttribute("class", ac[0]); return; } }   /* #383 ③ 표 칸 정렬 */
          if (c.tagName === "SPAN" && a.name === "class") { var cs = a.value.split(/\s+/).filter(function (k) { return TCLS[k]; }); if (cs.length) { c.setAttribute("class", cs.join(" ")); return; } }   /* #366 ② 글자 색 · 형광펜 */
          if (c.tagName === "SPAN" && a.name === "data-c" && KCOL.test(a.value) && /(^|\s)ob-kc(\s|$)/.test(c.getAttribute("class") || "")) return;   /* #507 */
          var ok = (c.tagName === "A" && a.name === "href" && (/^(https?:|mailto:|tel:)/i.test(a.value) || /^#ob:[\w-]{1,40}$/.test(a.value))) || ((c.tagName === "TD" || c.tagName === "TH") && /^(colspan|rowspan)$/.test(a.name)) || (c.tagName === "OL" && a.name === "start" && /^\d{1,3}$/.test(a.value)) || (c.tagName === "COL" && a.name === "style" && /^width:\s*[\d.]+%;?$/.test(a.value));
          if (!ok) c.removeAttribute(a.name);
        });
        if (c.tagName === "A") { if (/^#ob:/.test(c.getAttribute("href") || "")) { c.removeAttribute("target"); c.removeAttribute("rel"); } else { c.setAttribute("target", "_blank"); c.setAttribute("rel", "noopener"); } }   /* #394 ⑦ 바깥 주소 = 새 탭 · 안쪽(#ob:세부 업무 id) = 그 세부 업무로 */
        walk(c);
      });
    })(t.content);
    return t.innerHTML;
  }
  /* #355 번호는 저장값이 아니라 그때그때: 같은 업무 안에서 위에서부터 공개 세부 업무만 1, 2, 3… · 비공개는 0(번호 없음) */
  /* #506 하위 업무(5단계까지) — 세부 업무의 parent(부모 id · 1단계는 없음) · no = 같은 부모 안 순서. 부모가 없거나(지움 · 아직 안 올라옴) 다른 업무에 있으면 1단계로 봄 */
  var MAXLV = 5;
  function allDocs(all) { return all || (DATA && DATA.docs) || []; }
  function rawUp(x, all) { var p = x && x.parent; if (!p || p === x.id) return null; for (var i = 0; i < all.length; i++) if (all[i] && all[i].id === p) return all[i].gid === x.gid ? all[i] : null; return null; }
  function upOf(x, all) {   /* 서로 물린 부모(돌고 도는 자료)는 끊음 */
    all = allDocs(all); var p = rawUp(x, all), z = p, n = 0; while (z && n++ < 20) { if (z.id === x.id) return null; z = rawUp(z, all); } return n > 19 ? null : p;
  }
  function lvOf(x, all) { all = allDocs(all); var n = 1, z = x; while ((z = upOf(z, all)) && n < 20) n++; return n; }
  function chainOf(x, all) { all = allDocs(all); var out = [], z = x; while ((z = upOf(z, all)) && out.length < 20) out.unshift(z); return out; }
  function offOf(x, all) { if (!x) return false; if (x.off) return true; return !!x.parent && chainOf(x, all).some(function (z) { return z.off; }); }   /* ⑦ 위 업무가 비공개면 하위도 */
  function byNo(a, b) { return (a.no || 0) - (b.no || 0) || (String(a.id) < String(b.id) ? -1 : 1); }
  /* 나무를 위에서 아래로 편 순서(메뉴 · 쪽 넘김 · 인쇄 목차가 모두 이 순서). list = 한 업무 안 세부 업무, 부모가 list에 없으면 맨 바깥 */
  function dfs(list, all) {
    if (!list.some(function (x) { return x.parent; })) return list.slice().sort(byNo);
    all = allDocs(all); var has = {}, kids = {}, out = [], seen = {}; list.forEach(function (x) { has[x.id] = 1; });
    list.forEach(function (x) { var p = upOf(x, all), k = p && has[p.id] ? p.id : ""; (kids[k] = kids[k] || []).push(x); });
    (function go(k) { (kids[k] || []).sort(byNo).forEach(function (x) { if (seen[x.id]) return; seen[x.id] = 1; out.push(x); go(x.id); }); })("");
    return out;
  }
  /* 줄마다 단계 · 하위 있음 · 가지 선: lines[i] = i단계 세로선이 이 줄을 지나가는지(그 단계에 아래 형제가 더 있음), last = 형제 중 마지막 */
  function treeRows(list, all, flat) {
    var L = flat ? list : dfs(list, all), has = {}, meta = {}; all = allDocs(all); L.forEach(function (x) { has[x.id] = 1; });
    var out = L.map(function (x) { var p = upOf(x, all), pm = p && has[p.id] ? meta[p.id] || null : null, m = { x: x, pid: pm ? p.id : "", up: pm, lv: pm ? pm.lv + 1 : 1, kids: 0, last: true, pre: flat && p && !pm ? p.title || "(이름 없음)" : "" }; if (pm && !flat) pm.kids++;   /* #553 ④ 찾는 중(flat) = 위 업무도 보이면 그 아래로 들여쓰고, 안 보이면 1단계 자리 + '위 업무 ›' · 접기 화살표 없음 */ meta[x.id] = m; return m; });
    var tail = {}; for (var i = out.length - 1; i >= 0; i--) { out[i].last = !tail[out[i].pid]; tail[out[i].pid] = 1; }
    out.forEach(function (m) { m.pass = []; var z = m.up; while (z) { if (!z.last) m.pass.unshift(z.lv); z = z.up; } });
    return out;
  }
  /* 번호 = 공개된 형제끼리 1, 2, 3… 를 단계마다 이은 글: '2' · '2.1' · '2.1.1' … 비공개(위 업무가 비공개인 것도)는 0 */
  function sibNo(doc, pid, all) {
    var n = 1, me = doc.no || 0;
    all.forEach(function (x) { if (x && x.id !== doc.id && x.gid === doc.gid && !x.off && x.pages && x.pages.length && ((x.no || 0) < me || ((x.no || 0) === me && String(x.id) < String(doc.id)))) { var q = x.parent ? upOf(x, all) : null; if ((q ? q.id : "") === pid) n++; } });
    return n;
  }
  function pubNo(doc, all) {
    if (!doc) return "1"; all = all || (DATA && DATA.docs) || [doc]; if (offOf(doc, all)) return 0;
    var c = chainOf(doc, all).concat([doc]); return c.map(function (x, i) { return sibNo(x, i ? c[i - 1].id : "", all); }).join(".");
  }
  function docNo(g, doc, all) { var nm = String(g && (g.code || g.name) || "OB").replace(/[^0-9A-Za-z가-힣]/g, ""), n = pubNo(doc, all); return "OB-" + (nm.slice(0, 2) || "OB") + "-" + (n ? nn(n) : "—"); }
  function day(s) { if (!s) return "—"; var m = String(s).match(/(\d{4})-(\d\d)-(\d\d)/); return m ? m[1] + "." + m[2] + "." + m[3] : String(s); }
  function nn(n) { n = String(n || 1); return n.indexOf(".") > -1 ? n : ("0" + n).slice(-2); }   /* 1단계 2 → 02(예전 그대로) · 하위는 2.1 · 2.1.1 그대로 */
  /* 담당자 = 이름 + 내선(#317): 이름은 굵게, ' · 내선 1234'는 보통 굵기 · 흐린 글자. 내선이 비면 이름만 */
  /* #320 담당자 = 이름 + 직급(굵게) · 전화(보통 굵기 · 흐리게). 예전 자료(내선만 있음)는 ' · 내선 1234' */
  /* #352 담당자 여러 명(최대 10명 · 순서 있음). 예전 한 명짜리(owner · rank · tel)는 1명짜리 목록으로 읽음 */
  function owners(doc) {
    var os = doc && Array.isArray(doc.owners) ? doc.owners.filter(function (o) { return o && o.name; }).slice(0, 10) : doc && doc.owner ? [{ name: doc.owner, rank: doc.rank || "", tel: doc.tel || "", ext: doc.ext || "" }] : [];
    /* #427 사람이 고친 전화번호(자료의 tels: 이름 + 원래 번호 → 새 번호)를 읽을 때 바꿔 보여 줌 — 문서에는 따로 저장하지 않음 */
    var T = (w.OBP && w.OBP.telsSrc ? w.OBP.telsSrc() : (typeof DATA !== "undefined" && DATA && DATA.tels)) || [];
    if (!T.length) return os;
    return os.map(function (o) { for (var i = 0; i < T.length; i++) { var t = T[i]; if (t && t.name === o.name && (o.tel === t.from || o.tel === t.tel)) return Object.assign({}, o, { tel: t.tel }); } return o; });
  }
  function ownerHtml(doc, cls) {
    var os = owners(doc);
    if (!os.length) return "";   /* #399 담당자가 없으면 값은 빈칸(이름표만) */
    return os.map(function (o) {
      var nm = esc(o.name) + (o.rank ? " " + esc(o.rank) : ""), tel = o.tel ? esc(o.tel) : o.ext ? "내선 " + esc(o.ext) : "";
      if (cls === "ext") return '<span class="ob-ow"><span class="onm">' + nm + '</span>' + (tel ? '<span class="ext tl">' + tel + '</span>' : "") + '</span>';   /* 담당 카드: PC는 두 줄, 휴대폰은 한 줄(CSS) */
      return '<span class="ob-ow">' + nm + (tel ? '<span class="' + cls + '"> · ' + tel + '</span>' : "") + '</span>';   /* 1쪽 표: 한 사람에 한 줄 */
    }).join("");
  }
  var CI = "assets/ob-ci.png?v=1";
  /* #465 경로 상자 · 안내 상자 색 5가지(blue · green · orange · pink · gray) — 저장된 색이 없으면 경로 = 파랑, 안내 = 회색 */
  var BOXC = { blue: 1, green: 1, orange: 1, pink: 1, gray: 1 };
  function boxC(b, def) { return BOXC[b && b.color] ? b.color : def; }
  /* #509 목록 항목 글이 모두 굵게면 번호 · 점도 굵게(li.lb) — 저장하지 않고 글 굵기로 그때 계산 */
  /* 12-30 개발 요청 — 색도 같이: 항목 글이 모두 파랑(tc-b) · 빨강(tc-r)이면 번호 · 점도 그 색(li.lcb · li.lcr). 하위 목록의 글은 그 항목 것이 아니라서 빼고 봄 */
  function liFmt(li) {
    var w0 = d.createTreeWalker(li, NodeFilter.SHOW_TEXT, null), n, any = false, ab = true, ac = null;
    while ((n = w0.nextNode())) {
      if (!n.data.replace(/[\s\u200b\u00a0]/g, "")) continue;
      var p = n.parentNode, sub = false, bold = null, col = "";
      while (p && p !== li) {
        if (p.tagName === "UL" || p.tagName === "OL") { sub = true; break; }
        var cl = p.classList; if (bold === null) { if (cl && cl.contains("ob-n")) bold = false; else if (p.tagName === "B" || p.tagName === "STRONG" || (cl && cl.contains("ob-b"))) bold = true; }
        if (!col && cl) col = cl.contains("tc-b") ? "b" : cl.contains("tc-r") ? "r" : ""; p = p.parentNode;
      }
      if (sub) continue; any = true; if (!bold) ab = false; if (ac === null) ac = col; else if (ac !== col) ac = "";
      if (!ab && !ac) break;
    }
    return { b: any && ab, c: any ? ac || "" : "" };
  }
  function liBold(root) {
    if (!root) return;
    Array.prototype.forEach.call(root.querySelectorAll(".ob-ul li, .ob-ol li"), function (li) {
      var f = liFmt(li), k = li.classList; [["lb", f.b], ["lcb", f.c === "b"], ["lcr", f.c === "r"]].forEach(function (x) { if (k.contains(x[0]) !== x[1]) k.toggle(x[0], x[1]); });
    });
  }
  function liBoldHtml(h) { if (!/(<b>|<strong>|ob-b|tc-b|tc-r)/.test(h)) return h; var t = d.createElement("div"); t.innerHTML = '<ul class="ob-ul">' + h + '</ul>'; liBold(t); return t.firstChild.innerHTML; }
  function blockHtml(b) {
    var al = b.al === "c" ? " ob-al-c" : b.al === "r" ? " ob-al-r" : "";
    switch (b.t) {
      case "h": return '<h3 class="ob-h' + al + '">' + clean(b.html) + '</h3>';
      case "ul": return '<ul class="ob-ul">' + liBoldHtml(clean(b.html)) + '</ul>';
      case "ol": return '<ol class="ob-ol"' + (b.start > 1 ? ' start="' + (+b.start) + '"' : '') + '>' + liBoldHtml(clean(b.html)) + '</ol>';
      case "tbl": return '<table class="ob-tbl">' + clean(b.html) + '</table>';
      case "call": return '<div class="ob-call bc-' + boxC(b, "gray") + '"><span class="ci">' + svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.1"/>', 18, 2.2) + '</span><div>' + (b.title ? '<b class="ct">' + esc(b.title) + '</b>' : '') + clean(b.html) + '</div></div>';
      case "path": return '<div class="ob-path bc-' + boxC(b, "blue") + '"><span class="pi">' + svg('<circle cx="12" cy="12" r="9"/><path d="M8 12.3l2.7 2.7L16 9.5"/>', 18, 2.4) + '</span><div class="ob-pst">' + (b.steps || []).map(function (t) { return '<span class="ob-ps">' + esc(t) + '</span>'; }).join('<span class="gt">' + svg('<path d="M9 5.5l6.5 6.5L9 18.5"/>', 16, 3) + '<i>›</i></span>') + '</div></div>';   /* #384 ② 단계 칸 + 꺾쇠 */
      case "hr": return '<hr class="ob-hr">';
      default: return '<p class="ob-p' + al + '">' + clean(b.html) + '</p>';
    }
  }
  /* 쪽 하나(k=1). meta = { g, doc, team, total } · opt.root = 사이트 주소 */
  function pageHtml(meta, i, opt) {
    if (isWc(meta.doc)) return wcPage(meta, opt);   /* #557 업무 표지 */
    var g = meta.g || {}, doc = meta.doc || {}, team = meta.team || {}, no = pubNo(doc, meta.all), kk = esc(g.name || "") + (no ? ' · ' + no : ''), pg = (doc.pages || [])[i] || { blocks: [], imgs: [] }, root = (opt && opt.root) || "";
    var head = i === 0
      ? '<div class="ob-dh1"><img src="' + root + CI + '" alt="삼성화재금융서비스"><span class="r">삼성화재금융서비스 온보딩북 · 업무 안내서<span class="ob-int">사내 업무용</span></span></div>' +
        '<div class="ob-dk">' + kk + '</div><div class="ob-dt">' + esc(doc.title || "") + '</div>' + (doc.desc ? '<div class="ob-dd">' + esc(doc.desc) + '</div>' : '<div class="ob-dd ob-dde" aria-hidden="true">&nbsp;</div>') +   /* #604 ② 한 줄 설명이 비어도 그 높이(25)를 비움 — 편집 화면과 글 · 사진 자리가 같게 */
        '<div class="ob-dinfo"><span class="l">담당 파트</span><span class="v">' + esc(team.name || "—") + '</span><span class="l">담당자</span><span class="v">' + ownerHtml(doc, "ob-ext") + '</span>' +
        '<span class="l">마지막 수정</span><span class="v n">' + day(doc.updated) + '</span><span class="l">문서 번호</span><span class="v n">' + docNo(g, doc, meta.all) + '</span></div>'
      : '';
    var run = i > 0 ? '<div class="ob-rh"><span>' + kk + ' &nbsp; ' + esc(doc.title || "") + '</span><img src="' + root + CI + '" alt="삼성화재금융서비스"></div>' : '';
    var imgs = (pg.imgs || []).slice().sort(function (a, b) { return (a.z || 0) - (b.z || 0); }).map(function (m) {
      return imgHtml(m);
    }).join("");
    var tot = meta.total || (doc.pages || []).length || 1;
    return '<div class="ob-page" data-pg="' + i + '"' + (i >= tot - 1 ? ' data-last="1"' : '') + '>' + (i === 0 ? '<div class="ob-acc"></div>' : '') + run + '<div class="ob-pin' + (i === 0 ? ' p1' : '') + '">' + head + '<div class="ob-flow">' + (pg.blocks || []).map(blockHtml).join("") + '</div></div>' + imgs +
      '<div class="ob-pfoot"><span><img src="' + root + CI + '" alt="삼성화재금융서비스">온보딩북 · 사내 업무용</span><span>' + (opt && opt.pno ? opt.pno + 'p' : (i + 1) + ' / ' + (meta.total || (doc.pages || []).length || 1)) + '</span></div></div>';   /* #380 ④ 인쇄 = 책 전체 번호 */
  }
  /* ---------- ④ 사진: 쪽에 떠 있는 층. 저장한 사진은 사이트 열쇠로 잠근 파일(data/ob-img/<id>.json · 12-08 결정 — 긴 변 1,600 · WebP)로 저장소에.
     보는 곳에서 받아 열어 blob 주소로(IMGURL에 기억) · 저장 전 사진은 src(data: 주소)를 그대로 ---------- */
  var IMGURL = {}, IMGP = {};
  /* #462 사진 자르기(원본은 그대로, 범위 = 원본에 대한 비율 x · y · w · h) · 사진 제목(사진 아래 10 · 가운데 · 최대 2줄 · 40자) */
  function cropOf(m) { var c = m && m.crop; return c && c.w > 0 && c.h > 0 && (c.w < .999 || c.h < .999 || c.x > .001 || c.y > .001) ? c : null; }
  function capOf(m) { return String((m && m.cap) || "").replace(/\s+/g, " ").trim().slice(0, 40); }
  var CAPG = 10, CAPLH = 21;
  function capH(m) {   /* 글이 사진을 피할 때 제목까지 한 덩어리로 — 줄 수는 글 폭으로 어림(1 · 2줄) */
    var t = capOf(m) || (m && w.OBP.capOpen === m.id ? "제목" : ""); if (!t) return 0;
    var cx = capH.cx || (capH.cx = d.createElement("canvas").getContext("2d")); cx.font = "14px RoundWind, 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif";
    return CAPG + (cx.measureText(t).width > (+m.w || 100) - 4 ? 2 : 1) * CAPLH;
  }
  /* #548 사진 링크 — 바깥 주소(http · https · mailto · tel) 또는 안쪽 세부 업무(#ob:id)만. 사진 전체를 덮는 <a> + 오른쪽 아래 안쪽 10 동그라미(인쇄 · PDF에는 없음) */
  function linkOf(m) { var h = String((m && m.link) || ""); return /^(https?:\/\/|mailto:|tel:|#ob:)\S+$/i.test(h) ? h : ""; }
  function ilkHtml(m, cap) {
    var h = linkOf(m); if (!h) return ""; var ob = /^#ob:/.test(h), sm = (+m.w || 0) < 72 || (+m.h || 0) < 72;
    return '<a class="ob-ilk" href="' + esc(h) + '"' + (ob ? '' : ' target="_blank" rel="noopener noreferrer"') + ' aria-label="' + esc(cap || (ob ? "세부 업무로 가기" : h.replace(/^mailto:/i, ""))) + '"></a><span class="ob-ilb' + (sm ? ' sm' : '') + '" aria-hidden="true">' + svg('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>', sm ? 12 : 16, 2.3) + '</span>';
  }
  function imgHtml(m) {
    if (m.hole) return "";   /* #543 사진을 지운 빈 자리 — 글만 피하고 아무것도 안 그림 */
    var u = m.src || IMGURL[m.id] || "", c = cropOf(m), cap = capOf(m);
    var ist = c ? ' style="position:absolute;max-width:none;object-fit:fill;width:' + (100 / c.w) + '%;height:' + (100 / c.h) + '%;left:' + (-c.x / c.w * 100) + '%;top:' + (-c.y / c.h * 100) + '%" data-crop="' + [c.x, c.y, c.w, c.h].join(",") + '"' : '';
    return '<div class="ob-img' + (m.wrap === "over" ? ' over' : '') + (m.rd ? ' rd' : '') + (c ? ' crop' : '') + '" data-img="' + esc(m.id || "") + '" style="left:' + (+m.x || 0) + 'px;top:' + (+m.y || 0) + 'px;width:' + (+m.w || 100) + 'px;height:' + (+m.h || 100) + 'px;z-index:' + (2 + (m.z || 0)) + '">' +
      (u || m.f ? '<img' + (u ? ' src="' + esc(u) + '"' : '') + (m.f ? ' data-obf="' + esc(m.f) + '"' : '') + ' alt="' + esc(cap) + '" draggable="false"' + ist + '>' : '') + ilkHtml(m, cap) + '</div>' +
      (cap ? '<div class="ob-cap" data-cap="' + esc(m.id || "") + '" style="left:' + (+m.x || 0) + 'px;top:' + ((+m.y || 0) + (+m.h || 100) + CAPG) + 'px;width:' + (+m.w || 100) + 'px;z-index:' + (2 + (m.z || 0)) + '">' + esc(cap) + '</div>' : '');
  }
  function b64e(u) { var s = "", i; for (i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); }
  function b64d(t) { var s = atob(String(t || "")), u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; }
  function aes(k) { return crypto.subtle.importKey("raw", b64d(k), "AES-GCM", false, ["encrypt", "decrypt"]); }
  function imgLock(bytes, type, key) {
    var iv = crypto.getRandomValues(new Uint8Array(12));
    return aes(key).then(function (k) { return crypto.subtle.encrypt({ name: "AES-GCM", iv: iv }, k, bytes); })
      .then(function (ct) { return JSON.stringify({ v: 1, t: type || "image/webp", iv: b64e(iv), ct: b64e(new Uint8Array(ct)) }) + "\n"; });
  }
  function imgOpen1(wr, key) { return aes(key).then(function (k) { return crypto.subtle.decrypt({ name: "AES-GCM", iv: b64d(wr.iv) }, k, b64d(wr.ct)); }).then(function (pt) { return new Blob([pt], { type: wr.t || "image/webp" }); }); }
  /* #482 key = 열쇠 하나 또는 여러 개(관리자 전용 → 예전 사이트 열쇠 순서로 맞는 것) */
  function imgOpen(wr, key) {
    var ks = [].concat(key).filter(Boolean), i = 0;
    function next(e) { if (i >= ks.length) return Promise.reject(e || new Error("nokey")); return imgOpen1(wr, ks[i++]).catch(next); }
    return next();
  }
  /* root 안 아직 안 열린 사진을 열어 넣음. alt(path) = 사이트에 아직 없을 때(막 저장한 직후) 다른 곳에서 받기 */
  function fillImgs(root, key, base, alt) {
    if (!root || ![].concat(key).filter(Boolean).length || !(w.crypto && crypto.subtle)) return Promise.resolve();
    var list = Array.prototype.slice.call(root.querySelectorAll("img[data-obf]:not([src])"));
    return Promise.all(list.map(function (im) {
      var f = im.getAttribute("data-obf"), box = im.closest(".ob-img, .cvp"), id = box && box.dataset.img;
      if (id && IMGURL[id]) { im.src = IMGURL[id]; return; }
      var pr = IMGP[f] || (IMGP[f] = fetch((base || "") + f, { cache: "force-cache" }).then(function (r) { if (!r.ok) throw new Error("img " + r.status); return r.json(); })
        .catch(function (e) { if (alt) return alt(f); throw e; })
        .then(function (wr) { return imgOpen(wr, key); }).then(function (b) { return URL.createObjectURL(b); }, function (e) { delete IMGP[f]; throw e; }));
      return pr.then(function (u) { if (id) IMGURL[id] = u; im.src = u; return im.decode ? im.decode().catch(function () {}) : null; }, function () {});
    }));
  }
  /* 글이 사진을 피해 흐름(사용자 12-11): 쪽 왼쪽 반 사진 → 글이 오른쪽으로, 오른쪽 반 → 왼쪽으로, 가운데(양옆 다 좁음) → 위 · 아래로만.
     사진 자리만큼 보이지 않는 상자(float)를 글 맨 앞에 쌓음: 높이 0~y 밀개 + 사진 높이 상자(clear로 세로로 쌓임). 'over'(글 위에)는 상자 없음 */
  /* #579 B(12-24) 글과 사진 간격: 위 · 아래 16 · 옆 20 · 옆 글 폭이 200 이상 남을 때만 글 옆(예전 위 6 · 아래 12 · 옆 12 · 120).
     글이 피하는 자리는 사진 위 15(GAPZ)부터 — 사진은 위 글 아래 + 16에 놓는데 자리 값이 정수라 반올림으로 0.5까지 올라갈 수 있고, 그때 피하는 자리가 위 줄에 닿으면 그 줄이 사진 아래로 밀리기 때문(1 여유).
     예전 사진(g 없음)은 자료를 읽을 때 한 번 gapNorm으로 표시(g = 1)하고, 글 사이 사진은 9 내림(그 아래 사진들도 글이 밀리는 만큼 같이) — 글이 피하는 자리의 위끝(y − 6 = (y + 9) − 15)은 그대로라
     사진 위 글은 한 줄도 안 움직이고 사진만 내려와 위 간격이 16(예전 7 + 9)이 됨. 새 규칙으로 놓은 사진은 g = 2.
     자료실 · 미리 보기 · 인쇄 · PDF(편집 화면이 아닌 곳)는 쪽 안이 잘리는 칸이라, 새 간격으로 그 쪽이 넘치면 그 쪽의 예전 사진만 예전 간격 · 자리로 그림(글이 잘려 안 보이는 일이 없게).
     편집 화면은 늘 새 간격 — 넘친 글은 편집 화면이 다음 쪽으로 넘김 */
  var GAPT = 16, GAPZ = GAPT - 1, GAPB = 16, GAPS = 20, MIN_SIDE = 200, GAPSD = 5 /* #585 글 옆 사진의 위쪽: 사진 위끝 − 5부터 글이 비켜남(첫 줄 글자 위끝에 맞춘 사진) */, GOLD = { t: 6, b: 12, s: 12, min: 120, dy: 9 };
  /* #585 C 글 사이 · 글 옆 사진끼리는 안 겹침. 여기는 '이미 겹쳐 저장된 사진'용 — 읽을 때 실제로 겹친 것만 아래 사진을 16 떼어 내림(쪽 아래를 넘게 되면 그대로 둠).
     hg · vg = 이 값보다 가까우면 겹친 것으로 봄(읽을 때 0 · 0 = 실제로 겹친 것만. 예전 '같은 줄 나란히'는 사이가 14라 건드리지 않음) */
  function sep(pg, hg, vg) {
    var L = (pg && pg.imgs || []).filter(function (m) { return m && m.wrap !== "over" && !m.hole; }), hit = false; if (L.length < 2) return false;
    hg = hg || 0; vg = vg || 0;
    L.slice().sort(function (a, b) { return (+a.y || 0) - (+b.y || 0) || (+a.x || 0) - (+b.x || 0); }).forEach(function (m, i, S) {
      for (var n = 0; n < 12; n++) {
        var o = null;
        for (var q = 0; q < i; q++) { var z = S[q], zb = (+z.y || 0) + (+z.h || 0) + capH(z), mb = (+m.y || 0) + (+m.h || 0) + capH(m);
          if ((+m.x || 0) < (+z.x || 0) + (+z.w || 0) + hg - 0.01 && (+m.x || 0) + (+m.w || 0) > (+z.x || 0) - hg + 0.01 && (+m.y || 0) < zb + vg - 0.01 && mb > (+z.y || 0) - vg + 0.01) { if (!o || zb > o) o = zb; } }
        if (o == null) break;
        var ny = Math.round(o + GAPT); if (ny + (+m.h || 0) + capH(m) > PH - MG) break;
        m.y = ny; if (m.g === 1) delete m.gd; hit = true;
      }
    });
    return hit;
  }
  /* ed = 편집 화면에서 읽을 때(#585 C 겹쳐 저장된 사진을 떼어 놓음 — 쪽 넘김은 편집 화면이 다시 함).
     자료실 · 인쇄는 저장된 자리 그대로(떼어 놓으면 글이 밀려 쪽 아래에서 잘릴 수 있음 — 편집 화면에서 열어 다시 올리면 반영) */
  function gapNorm(o, ed) {
    if (!o) return o;
    function pages(P, now) { (P || []).forEach(function (pg) {
      old1(pg); if (ed && now) { up3(pg); sep(pg, 0, 0); }
    }); }
    /* #586 ⑦ 글 사이 사진 위도 16: 사진 위 15로 놓여 있던 사진(g 2 — 배포 163 ~ 169에서 놓은 것)은 1px 내리고 g 3으로.
       글이 피하는 위끝(예전 사진 위 15 = 내린 사진 위 16)이 그대로라 위 글은 안 움직임 · 사진과 그 아래 글만 1px 내려감. 편집 화면에서 읽을 때만(자료실은 다시 올리기 전 모습 그대로) */
    function up3(pg) { (pg && pg.imgs || []).forEach(function (m) { if (!m || m.g !== 2 || m.hole) return; if (m.wrap === "line") { if ((+m.y || 0) + (+m.h || 0) + capH(m) + 1 > PH - MG) return; m.y = (+m.y || 0) + 1; } m.g = 3; }); }
    function old1(pg) {
      var old = (pg && pg.imgs || []).filter(function (m) { return m && !m.g; }); if (!old.length) return;
      /* 위에서부터: 글 사이 사진(한 줄 = 세로 40 안)은 9 내리고, 그 아래 글이 9 + 4(아래 12 → 16) 밀리므로 그 아래 사진들도 그만큼 같이 내림 — 사진과 옆 글의 짝이 안 어긋나게.
         내린 만큼은 gd에 적어 둠(넘쳐서 예전 간격으로 그릴 때 그만큼 올려 그림) */
      var acc = 0, rowY = null, rowD = 0;
      old.slice().sort(function (a, b) { return (+a.y || 0) - (+b.y || 0); }).forEach(function (m) {
        var y0 = +m.y || 0, dy; m.g = 1;
        if (m.wrap === "line") { if (rowY != null && Math.abs(y0 - rowY) <= 40) dy = rowD; else { dy = acc + GOLD.dy; acc += GOLD.dy + GAPB - GOLD.b; rowY = y0; rowD = dy; } }
        else dy = acc;
        var ny = Math.max(0, Math.min(PH - (+m.h || 0), y0 + dy)); if (ny !== y0) { m.y = ny; m.gd = ny - y0; }
      });
    }
    (o.docs || (o.pages ? [o] : [])).forEach(function (x) { if (!x) return; pages(x.pages, true); (x.vers || []).forEach(function (v) { if (v) pages(v.pages); }); });   /* 이전 버전은 그때 모습 그대로 */
    return o;
  }
  function flowOver(pageEl) {
    var flow = pageEl.querySelector(".ob-flow"), pin = flow && flow.parentNode; if (!flow || !pin || !pin.clientHeight) return false;
    var last = null; for (var c = flow.lastElementChild; c; c = c.previousElementSibling) if (!c.classList.contains("ob-shim") && !(c.tagName === "P" && !c.firstChild)) { last = c; break; }   /* 맨 끝 빈 줄은 넘쳐도 잘리는 글이 없음 */
    return !!last && flow.offsetTop + last.offsetTop + last.offsetHeight > pin.clientHeight + 0.5;
  }
  function wrap(pageEl, pg, again) {
    var old = false, was = pageEl.hasAttribute("data-gapold"), view = !pageEl.closest("#obEd");
    if (was) pageEl.removeAttribute("data-gapold");   /* 표시가 있으면 빈 줄이 예전 규칙(CSS)으로 재지므로 먼저 뗌 */
    wrap0(pageEl, pg, false); listFix(pageEl);
    /* 자료실 · 미리 보기 · 인쇄 · PDF: 새 규칙(간격 #579 · 빈 줄은 사진 아래 #582)으로 넘치면 그 쪽만 예전 규칙으로 */
    if (view && pg && (pg.imgs || []).length && flowOver(pageEl)) { old = true; pageEl.setAttribute("data-gapold", "1"); wrap0(pageEl, pg, true); listFix(pageEl); }
    imgOldPut(pageEl, pg, old, was);
    spread(pageEl, pg);
    if (!again && view && pg && (pg.imgs || []).length) gapLater(pageEl, pg);
  }
  /* 글꼴이 다 오기 전에 잰 쪽(예전 사진이 있는 쪽만)은 글꼴이 온 뒤 한 번 다시 잼 — 줄 수가 달라져 넘침 판단이 바뀔 수 있어서 */
  var GAPQ = [];
  function gapLater(pageEl, pg) {
    if (!d.fonts || !d.fonts.ready || d.fonts.status === "loaded") return;
    if (!GAPQ.length) d.fonts.ready.then(function () { var q = GAPQ; GAPQ = []; q.forEach(function (a) { if (a[0].isConnected) wrap(a[0], a[1], true); }); });
    GAPQ.push([pageEl, pg]);
  }
  /* 예전 간격으로 그리는 쪽: 예전 사진(g 1)을 내린 만큼(gd) 위 = 예전 자리에 그림 · 새 간격으로 돌아가면 제자리 */
  function imgOldPut(pageEl, pg, old, was) {
    if (!old && !was) return;
    (pg && pg.imgs || []).forEach(function (m) {
      if (m.g !== 1 || !m.gd) return;
      var y = (+m.y || 0) - (old ? m.gd : 0), b = pageEl.querySelector('.ob-img[data-img="' + m.id + '"]'), c = pageEl.querySelector('.ob-cap[data-cap="' + m.id + '"]');
      if (b) b.style.top = y + "px"; if (c) c.style.top = (y + (+m.h || 100) + CAPG) + "px";
    });
  }
  /* #579 B ③ 왼쪽 사진 옆에서 시작하는 맨 위 목록: 점 · 번호가 사진 쪽 간격으로 들어오지 않게 목록 전체를 사진에서 띄운 칸으로(display:flow-root — onboard.css .ob-sf) */
  function listFix(pageEl) {
    var flow = pageEl.querySelector(".ob-flow"); if (!flow) return;
    var ls = flow.querySelectorAll(":scope > .ob-ul, :scope > .ob-ol"); if (!ls.length) return;
    var sh = Array.prototype.filter.call(flow.querySelectorAll(":scope > .ob-shim"), function (e) { return e.style.cssFloat === "left" && parseFloat(e.style.width) > 0 && parseFloat(e.style.height) > 0; });
    Array.prototype.forEach.call(ls, function (l) { if (l.classList.contains("ob-sf")) l.classList.remove("ob-sf"); });
    if (!sh.length) return;
    var fw = flow.clientWidth, box = sh.map(function (e) { return { t: e.offsetTop, b: e.offsetTop + e.offsetHeight, w: e.offsetWidth }; }).filter(function (q) { return q.w < fw - 1; });
    if (!box.length) return;
    Array.prototype.forEach.call(ls, function (l) { var t = l.offsetTop; if (box.some(function (q) { return t >= q.t - 1 && t < q.b - 1; })) l.classList.add("ob-sf"); });
  }
  /* #384 ① 남는 자리 = 그 쪽 소제목 앞 간격마다 똑같이 나눠 더함(한 곳 +64px까지) — 소제목이 하나뿐이면 그대로 · 마지막 쪽은 70% 넘게 찼을 때만 ·
     자료실 · 미리 보기 · 인쇄 · PDF만(편집 화면은 늘 24px) · 글 옆 사진이 있는 쪽은 사진 자리와 어긋나지 않게 그대로 */
  function spread(pageEl, pg) {
    var flow = pageEl.querySelector(".ob-flow"), pin = flow && flow.parentNode; if (!flow || pageEl.closest("#obEd")) return;
    var gs = Array.prototype.slice.call(flow.querySelectorAll(":scope > :not(.ob-shim) ~ .ob-h"));
    gs.forEach(function (h) { h.style.removeProperty("--obg"); });
    if (!gs.length || flow.querySelectorAll(":scope > .ob-h").length < 2 || flow.querySelector(":scope > .ob-shim")) return;
    var kids = Array.prototype.filter.call(flow.children, function (c) { return !c.classList.contains("ob-shim"); }), last = kids[kids.length - 1]; if (!last) return;
    var lim = pin.clientHeight, used = flow.offsetTop + last.offsetTop + last.offsetHeight;
    if (!lim || used > lim) return;
    if (pageEl.getAttribute("data-last") && used / lim <= 0.7) return;
    var add = Math.min(64, (lim - used - 1) / gs.length); if (add < 1) return;
    for (var k = 0; k < 3; k++) {   /* 줄이 다시 나뉘어 넘치면 줄여서 다시 */
      gs.forEach(function (h) { h.style.setProperty("--obg", add.toFixed(1) + "px"); });
      if (flow.offsetTop + last.offsetTop + last.offsetHeight <= lim) return;
      add = add / 2;
    }
    gs.forEach(function (h) { h.style.removeProperty("--obg"); });
  }
  function wrap0(pageEl, pg, legacy) {
    var flow = pageEl.querySelector(".ob-flow"); if (!flow) return;
    /* #585 글 칸 자리 · 높이는 띄움 칸(shim)을 떼기 전에 잼 — 뗀 뒤에 재면 사진 자리 없이 글을 한 번 통째로 다시 흘려야 해서(값은 같음) 긴 쪽에서 느림 */
    /* 12-30 쪽 끝에서 Enter를 치면 브라우저가 글 칸을 잠깐 굴려 놓음(넘침 숨김) — 그대로 재면 글 칸 위가 굴린 만큼 틀려서 글이 사진 자리를 못 피하고 겹쳤음 → 재기 전에 제자리로 */
    if (flow.parentNode && flow.parentNode.scrollTop) flow.parentNode.scrollTop = 0;
    var pin = flow.parentNode, had = (pg && pg.imgs || []).length > 0, pr5 = had ? pageEl.getBoundingClientRect() : null, k5 = pr5 && pr5.width > 0 ? pr5.width / PW : 0,
      /* #586 ⑦ 글 칸 위는 반올림 안 한 값으로(offsetTop은 0.5까지 틀림 — 줄 통째 칸을 사진 위 16으로 딱 맞추려면 그 0.5가 위 문단 마지막 줄에 닿아 그 줄이 사진 아래로 밀림) */
      fTop = !had ? 0 : k5 ? (flow.getBoundingClientRect().top - pr5.top) / k5 : (pin ? pin.offsetTop : MG) + flow.offsetTop, maxB = had && pin && pin.clientHeight ? pin.clientHeight - flow.offsetTop : 1e9;
    Array.prototype.slice.call(flow.querySelectorAll(":scope > .ob-shim")).forEach(function (n) { n.remove(); });
    /* #475 ① 어느 배치에서도 글이 사진 뒤 · 아래로 깔리지 않음 — 자유 배치(예전 '겹치기')도 글이 사진 사각형을 피함.
       글 사이(line) = 사진이 줄을 차지(옆으로 글 안 감) · 글 옆(side) · 자유 배치(over) = 왼쪽/오른쪽 자리가 있으면 감싸고, 없으면 줄 차지 */
    var imgs = (pg && pg.imgs || []).slice();
    if (!imgs.length) return;
    var L = MG, R = PW - MG, CW = R - L;
    var lanes = { left: [], right: [] }, modern = !legacy;   /* modern = 이 쪽 사진이 모두 새 규칙(g 2) → #585 칸 나누기 */
    imgs.forEach(function (m) {
      var x = +m.x || 0, y = +m.y || 0, wd = +m.w || 0, ht = (+m.h || 0) + capH(m);   /* #462 제목까지 · #543 빈 자리(hole)도 사진과 똑같이 자리를 차지 */
      /* #579 표시 없는 사진(읽을 때 표시를 못 한 길) · 넘쳐서 예전 간격으로 그리는 쪽의 예전 사진 = 예전 값 */
      /* 예전 사진(g 1) 가운데 글 옆 · 자유 배치는 위쪽만 예전 값(6) — 사람이 손으로 맞춰 둔 자리라, 위를 넓히면 바로 위 문단의 마지막 줄만 사진 옆으로 좁아짐. 다시 끌어 놓으면(g 2) 위도 새 값 */
      var o = !m.g || (legacy && m.g === 1), gb = o ? GOLD.b : GAPB, gs = o ? GOLD.s : GAPS, mn = o ? GOLD.min : MIN_SIDE;
      if (legacy && m.g === 1 && m.gd) y -= m.gd;
      var leftRoom = x - gs - L, rightRoom = R - (x + wd + gs);
      var lane = m.wrap === "line" ? "full" : rightRoom >= mn && (x + wd / 2) < PW / 2 ? "left" : leftRoom >= mn && (x + wd / 2) >= PW / 2 ? "right" : "full";
      /* 위쪽: 예전 사진 = 예전 값 · 새 사진(g 2) = 줄 통째면 15(16에서 반올림 1 뺌) · 옆으로 글이 흐르면 5(#585) */
      var gt = o || (m.g === 1 && m.wrap !== "line") ? GOLD.t : lane === "full" ? (m.g >= 3 ? GAPT : GAPZ) : GAPSD;   /* #586 ⑦ g 3(편집 화면이 위 글 아래끝을 올림해서 놓은 사진) = 위도 16 · g 2 이하는 15 그대로(다시 올리기 전 모습) */
      var top = y - gt - fTop, bot = y + ht + gb - fTop; if (bot <= 0) return;
      top = Math.max(0, top); if (!(m.g >= 2)) modern = false;
      if (lane === "full") lanes.left.push({ top: top, bot: bot, w: CW, full: true });
      else if (lane === "left") lanes.left.push({ top: top, bot: bot, w: Math.min(CW, Math.max(0, x + wd + gs - L)) });
      else lanes.right.push({ top: top, bot: bot, w: Math.min(CW, Math.max(0, R - x + gs)) });
    });
    /* #475 ① 칸 순서 문제 고침: 예전엔 왼쪽 칸을 다 넣고 오른쪽 칸을 넣어, 줄 차지(전체 폭) 칸 뒤의 오른쪽 칸이 아래로 밀려 글이 사진 밑으로 들어갔음.
       → 모든 칸을 위끝 순서로 한 줄에 세우고, 칸마다 '바로 앞 칸 위끝 · 같은 쪽 아래끝 · 전체 폭 칸 아래끝' 중 가장 낮은 곳부터 띄움.
       양쪽이 겹치는데 폭이 모자라거나 전체 폭 칸과 겹치면 하나의 전체 폭 칸으로 합침 */
    var segs = [];
    lanes.left.forEach(function (s) { segs.push({ side: s.full ? "full" : "left", top: s.top, bot: s.bot, w: s.full ? CW : s.w }); });
    lanes.right.forEach(function (s) { segs.push({ side: "right", top: s.top, bot: s.bot, w: s.w }); });
    segs.sort(function (a, b) { return a.top - b.top; });
    var mg = [];
    /* #585 D 사진 여러 장의 높이가 겹칠 때(새 사진만 있는 쪽): 높이를 사진 위 · 아래끝마다 잘라 칸마다 정함 — 줄 통째인 사진이 하나라도 걸치면 통째,
       아니면 왼쪽 폭 = 왼쪽에 붙은 사진 중 가장 넓은 것 · 오른쪽도 같게 · 가운데 남는 폭이 200보다 좁으면 통째(보드 OB-Image-Side layout과 같은 식).
       예전 사진이 섞인 쪽은 아래 예전 식(겹치는 칸을 한 덩어리로 합침) 그대로 — 손으로 맞춰 둔 모습이 안 바뀌게 */
    if (modern && segs.length) {
      var ys = []; segs.forEach(function (e) { ys.push(e.top, e.bot); }); ys.sort(function (a, b) { return a - b; });
      for (var yi = 0; yi < ys.length - 1; yi++) {
        var ya = ys[yi], yb = ys[yi + 1]; if (yb - ya < 0.01) continue;
        var mid = (ya + yb) / 2, band = false, lw = 0, rw = 0;
        segs.forEach(function (e) { if (e.top <= mid && mid < e.bot) { if (e.side === "full") band = true; else if (e.side === "left") lw = Math.max(lw, e.w); else rw = Math.max(rw, e.w); } });
        if (!band && lw && rw && CW - lw - rw < MIN_SIDE) band = true;
        if (!band && !lw && !rw) continue;
        var put1 = function (side, wd1) { var last = null; for (var q1 = mg.length - 1; q1 >= 0; q1--) if (mg[q1].side === side) { last = mg[q1]; break; } if (last && Math.abs(last.bot - ya) < 0.01 && Math.abs(last.w - wd1) < 0.01 && !mg.some(function (z) { return z.side === "full" && z.top >= last.bot - 0.01 && z.top < ya + 0.01 && side !== "full"; })) last.bot = yb; else mg.push({ side: side, top: ya, bot: yb, w: wd1 }); };
        if (band) put1("full", CW); else { if (lw) put1("left", lw); if (rw) put1("right", rw); }
      }
      segs = [];
    }
    segs.forEach(function (s) {
      var hit = true;
      while (hit) {
        hit = false;
        for (var q = mg.length - 1; q >= 0; q--) {
          var p = mg[q]; if (s.top >= p.bot || s.bot <= p.top) continue;
          var same = p.side === s.side, full = p.side === "full" || s.side === "full", tight = !same && p.w + s.w > CW - 200;   /* 가운데 남는 폭이 좁으면 글이 끼지 않게 한 칸으로 */
          if (same || full || tight) {
            mg.splice(q, 1); s = { side: same ? s.side : "full", top: Math.min(p.top, s.top), bot: Math.max(p.bot, s.bot), w: same ? Math.max(p.w, s.w) : CW };
            hit = true; break;
          }
        }
      }
      mg.push(s);
    });
    mg.sort(function (a, b) { return a.top - b.top; });
    /* #582 사진 자리는 글 칸 아래끝을 넘지 않게 — 넘는 만큼 글 칸(넘침 숨김)에 굴릴 자리가 생겨, 쪽 아래에서 글을 치면 브라우저가 글 칸을 그만큼 굴려 글만 위로 올라가 사진과 어긋났음 */
    var frag = d.createDocumentFragment(), bottom = { left: 0, right: 0 }, lastTop = 0, fullBot = 0;
    function fl(side, clr, wd, ht) { var e = d.createElement("i"); e.className = "ob-shim"; e.style.cssText = "float:" + side + ";clear:" + clr + ";width:" + wd + "px;height:" + Math.max(0, ht) + "px"; frag.appendChild(e); }
    mg.forEach(function (s0) {
      var s = { side: s0.side, w: s0.w, top: Math.min(s0.top, maxB), bot: Math.min(s0.bot, maxB) }; if (s.bot <= s.top) return;
      /* #585 줄 통째 칸(왼쪽으로 띄운 전체 폭) 바로 다음의 오른쪽 칸: 예전엔 clear:right라 폭 0인 띄움 칸이 전체 폭 칸 '옆'(그 칸 위끝)에 놓여, 오른쪽 칸이 둘 사이 간격만큼 위로 올라갔음(글이 사진 옆이 아닌 줄에서 좁아지고 사진 옆 줄은 사진 밑으로).
         → 전체 폭 칸 다음 첫 칸은 clear:both(전체 폭 칸 아래끝부터 띄움). bottom = 실제로 그 쪽에 놓인 띄움 칸의 아래끝 */
      var side = s.side === "full" ? "left" : s.side, both, from;
      if (legacy) {   /* 자료실 · 인쇄에서 새 식으로 넘치는 쪽만: 지금까지 보이던 그대로(예전 식) — 글이 잘리는 것보다 나음 */
        both = s.side === "full" || fullBot > bottom[side]; from = Math.max(both ? Math.max(bottom.left, bottom.right, fullBot) : bottom[side], lastTop);
      } else { both = s.side === "full" || lastTop < fullBot; from = Math.max(both ? Math.max(bottom.left, bottom.right) : bottom[side], lastTop); }
      fl(side, both ? "both" : side, 0, s.top - from);
      fl(side, both ? "both" : side, s.w, s.bot - s.top);
      bottom[side] = s.bot; lastTop = s.top;
      if (s.side === "full") { fullBot = s.bot; if (legacy) bottom.left = bottom.right = s.bot; }
    });
    flow.insertBefore(frag, flow.firstChild);
  }

  function el(tag, cls, html) { var e = d.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  /* ---------- #557 업무 표지 — 자료 = docs 안의 숨은 한 줄 { id: "w-" + 업무 id, cv: 1, gid, team, pages: [], cover: { desc, size, pics } }(자동 저장 · 잠금 · 버전이 세부 업무와 똑같이 돌게).
     자리는 모두 계산(wcLay) — 왼쪽 56 · 오른쪽 738 · 맨 아래 선 1067. 글자 폭은 캔버스로 재므로 글꼴이 늦게 오면 wcAgain이 다시 그림 ---------- */
  var WX = 56, WR = 738, WW = 682, WB = 1067, WGAP = 10, WKO = /[ㄱ-ㆎ가-힣]/, WCX = null;
  function wcId(gid) { return "w-" + gid; }
  function isWc(x) { return !!(x && x.cv); }
  function wcCtx(s, wt) { var x = WCX || (WCX = d.createElement("canvas").getContext("2d")); x.font = wt + " " + s + 'px Freesentation, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'; try { x.fontKerning = wt === 500 ? "none" : "auto"; } catch (e) {} return x; }
  function wcW(t, s, wt, ls) { return wcCtx(s, wt).measureText(t).width + (ls || 0) * s * Array.from(t).length; }
  function wcName(nm, W, S1, S2) {   /* 업무 이름: 한 줄 88 · 넘치면 낱말 사이에서 두 줄 76(긴 쪽이 가장 짧게) · 그래도 넘치면 맞을 때까지 줄임 */
    nm = String(nm || "").replace(/\s+/g, " ").trim() || "업무"; W = W || WW; S1 = S1 || 88; S2 = S2 || 76;
    var ls = WKO.test(nm) ? 0.002 : -0.035, k = S1 === 88 ? 0 : 1;
    var pack = function (L, s, lh) { var x = wcCtx(1000, 500); return { s: s, lh: lh, ls: ls, L: L.map(function (t) { return { t: t, x: (x.measureText(Array.from(t)[0]).actualBoundingBoxLeft || 0) * s / 1000 }; }) };   /* 크게 재서 줄임(작게 재면 정수로 깎이는 브라우저가 있음) */ };
    if (wcW(nm, S1, 500, ls) <= W) return pack([nm], S1, k ? Math.round(S1 * 1.125) : 99);
    var ws = nm.split(" "), best = null, s = S2, i;
    var cut = ws.length > 1 ? ws.slice(1).map(function (_, j) { return [ws.slice(0, j + 1).join(" "), ws.slice(j + 1).join(" ")]; }) : [];
    cut.forEach(function (c) { var m = Math.max(wcW(c[0], 100, 500, ls), wcW(c[1], 100, 500, ls)); if (!best || m < best.m) best = { m: m, L: c }; });
    if (!best) {   /* 띄어쓰기가 없는 긴 이름 — 조금만 넘치면 한 줄로 줄이고, 많이 넘치면 가운데서 나눔 */
      var one = wcW(nm, 100, 500, ls); if (W / one * 100 >= S2 * .7) { s = Math.floor(W / one * 100); return pack([nm], s, Math.round(s * 1.125)); }
      var A0 = Array.from(nm); i = Math.ceil(A0.length / 2); best = { L: [A0.slice(0, i).join(""), A0.slice(i).join("")] }; best.m = Math.max(wcW(best.L[0], 100, 500, ls), wcW(best.L[1], 100, 500, ls));
    }
    s = Math.min(S2, Math.floor(W / best.m * 100)); return pack(best.L, s, Math.round(s * 85 / 76));
  }
  function wcWrap(t, s, W) {   /* 소개 글 줄 나누기 — 쓴 줄 바꿈 그대로 · 낱말 사이에서만(낱말 하나가 한 줄보다 길 때만 글자 사이) */
    var out = []; String(t || "").replace(/\s+$/, "").split("\n").forEach(function (p) {
      var cur = ""; p.split(" ").forEach(function (wd, i) {
        var nx = i ? cur + " " + wd : wd; if (wcW(nx, s, 400) <= W) { cur = nx; return; }
        if (i && cur) out.push(cur); cur = wd;
        while (wcW(cur, s, 400) > W) { var a = Array.from(cur), n = a.length; while (n > 1 && wcW(a.slice(0, n).join(""), s, 400) > W) n--; out.push(a.slice(0, n).join("")); cur = a.slice(n).join(""); }
      }); out.push(cur);
    }); return out;
  }
  function wcBig(n) {   /* 크게: 사진 자리 [x, y, 크기](왼쪽 위 0, 0) */
    var a = 2 * (WW - 2 * WGAP) / 3 + WGAP, b = (WW - 2 * WGAP) / 3, q = 163, row = function (m, s, y) { var o = []; for (var i = 0; i < m; i++) o.push([i * (s + WGAP), y, s]); return o; };
    switch (n) {
      case 1: return { h: 424, P: [[0, 0, 424]] };
      case 2: return { h: 336, P: row(2, 336, 0) };
      case 3: return { h: a, P: [[0, 0, a], [a + WGAP, 0, b], [a + WGAP, b + WGAP, b]] };
      case 4: return { h: 509, P: [[0, 0, 509], [519, 0, q], [519, q + WGAP, q], [519, 2 * (q + WGAP), q]] };
      case 5: return { h: 336, P: [[0, 0, 336], [346, 0, q], [346 + q + WGAP, 0, q], [346, q + WGAP, q], [346 + q + WGAP, q + WGAP, q]] };
      case 6: return { h: 2 * b + WGAP, P: row(3, b, 0).concat(row(3, b, b + WGAP)) };
      case 7: return { h: b + WGAP + q, P: row(3, b, 0).concat(row(4, q, b + WGAP)) };
      case 8: return { h: 336, P: row(4, q, 0).concat(row(4, q, q + WGAP)) };
    } return { h: 0, P: [] };
  }
  function wcSmall(n) { var s = (WW - WGAP * (Math.max(3, n) - 1)) / Math.max(3, n), o = []; for (var i = 0; i < n; i++) o.push([i * (s + WGAP), 0, s]); return { s: s, h: s + 29, P: o }; }
  function wcPics(c) { return ((c && c.pics) || []).filter(function (m) { return m && (m.src || m.f || m.id); }).slice(0, 8); }
  /* o = { nm, cover, n(세부 업무 수), print } → 자리 */
  function wcLay(o) {
    var c = o.cover || {}, pics = wcPics(c), N = pics.length, T = wcName(o.nm), desc = String(c.desc || "").replace(/\s+$/, ""), E = 100 + T.lh * T.L.length, D = null, MIN = o.print ? 40 : 46;
    if (desc.trim()) { var big = !N && Array.from(desc).length <= 90, s = big ? 24 : 20, lh = big ? 38 : 32, L = wcWrap(desc, s, WW); D = { y: E + (big ? 18 : 14), s: s, lh: lh, L: L }; E = D.y + lh * L.length; }
    else if (o.keepDesc) { D = { y: E + (N ? 14 : 18), s: N ? 20 : 24, lh: N ? 32 : 38, L: [""] }; E = D.y + D.lh; }   /* 편집 화면: 빈 소개 자리 한 줄 */
    var n = o.n, m = Math.max(1, n), R = WB - E, B = N ? wcBig(N) : null, S = N ? wcSmall(N) : null, bigOk = N ? (R - B.h - 80) / m >= MIN : false, sz = c.size || "auto", mode = "", H = 0, h = 0;
    if (N) { mode = sz === "big" ? (bigOk ? "big" : "small") : sz === "small" ? "small" : (R - B.h - 80) / m >= 54 ? "big" : "small"; if (o.print && mode === "big" && !bigOk) mode = "small"; H = mode === "big" ? B.h : S.h; }
    var pad = N ? 80 : 120, cap = N ? (mode === "big" ? 68 : 84) : 88;
    if (N) { h = Math.min(cap, (R - H - 168) / m); if (h < 54) h = Math.min(cap, (R - H - 80) / m); } else h = Math.min(cap, (R - pad) / m);
    var show = m, more = 0;
    if (h < MIN) { show = Math.max(1, Math.floor((R - H - pad) / MIN)); if (show < m) { h = (R - H - pad) / show; more = m - show + (o.print ? 0 : 1); } else h = Math.max(h, (R - H - pad) / show); }
    var top = WB - h * show, py = N ? E + (top - E - H) / 2 : 0;
    return { T: T, D: D, E: E, N: N, mode: mode, bigOk: bigOk, h: h, show: show, more: more, top: top, py: py, P: N ? (mode === "big" ? B : S).P.map(function (p) { return [WX + p[0], py + p[1], p[2]]; }) : [], pics: pics };
  }
  var WARR = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5.5l6.5 6.5L9 18.5"/></svg>';
  function px(v) { return (Math.round(v * 100) / 100) + "px"; }
  function n2(i) { return ("0" + i).slice(-2); }
  function wcOwn(dd) { var os = owners(dd); return os.length ? esc(os[0].name) + (os[0].rank ? " " + esc(os[0].rank) : "") + (os.length > 1 ? " +" + (os.length - 1) : "") : ""; }
  function wcNmOf(m) { return String((m && m.name) || "").replace(/\s+/g, " ").trim().slice(0, 40); }
  function wcImg(m, at) {   /* 사진 = 늘 정사각형. crop = 원본에 대한 비율 · fit = 안 자르고 전체 보이기(남는 자리는 bg) · 둘 다 없으면 가운데를 자름 */
    var u = m.src || IMGURL[m.id] || "", c = m.fit ? null : cropOf(m), ist = m.fit ? ' style="object-fit:contain"' : c ? ' style="position:absolute;max-width:none;object-fit:fill;width:' + (100 / c.w) + '%;height:' + (100 / c.h) + '%;left:' + (-c.x / c.w * 100) + '%;top:' + (-c.y / c.h * 100) + '%" data-crop="' + [c.x, c.y, c.w, c.h].join(",") + '"' : '';
    return '<div class="' + (at ? 'a ' : '') + 'cvp' + (m.fit ? ' fit' : '') + '" data-img="' + esc(m.id || "") + '" style="' + (at || "") + (m.fit && /^#[0-9a-f]{6}$/i.test(m.bg || "") ? ';background-color:' + m.bg : '') + '">' + (u || m.f ? '<img' + (u ? ' src="' + esc(u) + '"' : '') + (m.f ? ' data-obf="' + esc(m.f) + '"' : '') + ' alt="' + esc(wcNmOf(m)) + '" draggable="false"' + ist + '>' : '') + '<i class="rg"></i>' + ilkHtml(m, wcNmOf(m)) + '</div>';
  }
  /* o = { g, team, cover, rows(1단계 · 공개), root, print, pp(doc) = 쪽 글, ed } → .cvf 안쪽 HTML 목록(인쇄에서 다 안 들어가면 목록만 이어지는 장이 더 있음) */
  function wcHtml(o) {
    var L = wcLay({ nm: o.g.name, cover: o.cover, n: o.rows.length, print: o.print, keepDesc: o.ed }), h = [], rowAt = function (y, ht, i, dd) {
      if (!dd) return '<div class="a cvr no" style="top:' + px(y) + ';height:' + px(ht) + '"><span class="n"></span><span class="t">세부 업무 준비 중</span></div>';
      return '<' + (o.print ? 'div data-tod="' + esc(dd.id) + '"' : 'a href="#ob:' + esc(dd.id) + '"') + ' class="a cvr' + (ht < 54 ? ' lo' : '') + '" style="top:' + px(y) + ';height:' + px(ht) + '"><span class="n">' + n2(i + 1) + '</span><span class="t">' + esc(dd.title || "") + '</span><span class="o">' + wcOwn(dd) + '</span>' + (o.print ? '<span class="p">' + (o.pp ? o.pp(dd) : "") + '</span></div>' : '<span class="w">' + WARR + '</span></a>');
    }, line = function (y, k) { return '<i class="a ln' + (k ? '' : ' f') + '" style="top:' + px(y) + '"></i>'; };
    var hd = '<img class="a wlg" src="' + (o.root || "") + CI + '" alt="삼성화재금융서비스"><div class="a hr">온보딩북' + (o.team ? ' · ' + esc(o.team) : '') + '</div>';
    h.push(hd); L.T.L.forEach(function (t, i) { h.push('<div class="a ti" style="left:' + px(WX + t.x) + ';top:' + px(100 + i * L.T.lh) + ';font-size:' + L.T.s + 'px;line-height:' + L.T.lh + 'px;letter-spacing:' + L.T.ls + 'em !important">' + esc(t.t) + '</div>'); });
    if (L.D && !o.ed) h.push('<div class="a ds" style="top:' + px(L.D.y) + ';font-size:' + L.D.s + 'px;line-height:' + L.D.lh + 'px">' + L.D.L.map(function (t) { return esc(t) || "&nbsp;"; }).join("<br>") + '</div>');
    L.pics.forEach(function (m, i) {
      var p = L.P[i], nm = wcNmOf(m), t = esc(nm); h.push(wcImg(m, "left:" + px(p[0]) + ";top:" + px(p[1]) + ";width:" + px(p[2]) + ";height:" + px(p[2])));
      if (!nm && !o.ed) return; var ds = ' data-nm="' + esc(m.id || "") + '"' + (nm ? '' : ' data-e="1"'); if (!nm) t = "이름";
      if (L.mode === "small") h.push('<div class="a cap"' + ds + ' style="left:' + px(p[0]) + ';top:' + px(p[1] + p[2] + 9) + ';width:' + px(p[2]) + '">' + t + '</div>');
      else if (L.N === 1) h.push('<div class="a sn"' + ds + ' style="left:' + px(p[0] + p[2] + 24) + ';bottom:' + px(PH - p[1] - p[2] - 2) + '">' + t + '</div>');
      else h.push('<div class="a nm"' + ds + ' style="left:' + px(p[0] + 12) + ';top:' + px(p[1] + p[2] - 40) + ';max-width:' + px(p[2] - 24 - (linkOf(m) ? 34 : 0)) + '">' + t + '</div>');
    });
    var n = o.rows.length, k = L.more && !o.print ? L.show - 1 : Math.min(L.show, Math.max(1, n)), i;
    for (i = 0; i < k; i++) h.push(line(L.top + i * L.h, i), rowAt(L.top + i * L.h, L.h, i, o.rows[i]));
    if (L.more && !o.print) h.push(line(L.top + k * L.h, k), '<a class="a cvr mo" role="button" tabindex="0" data-cvmore="' + esc(o.g.id) + '" style="top:' + px(L.top + k * L.h) + ';height:' + px(L.h) + '"><span class="n"></span><span class="t">외 ' + L.more + '개</span><span class="o"></span><span class="w">' + WARR + '</span></a>');
    h.push(line(WB, 1));
    var out = [h.join("")]; out.lay = L;
    if (o.print && k < n) { var left = o.rows.slice(k), at = k, MX = Math.floor((WB - 120) / 40); while (left.length) { var g0 = left.splice(0, MX), hh = Math.min(68, (WB - 120) / g0.length), tp = WB - hh * g0.length, q = [hd]; g0.forEach(function (dd, j) { q.push(line(tp + j * hh, j), rowAt(tp + j * hh, hh, at + j, dd)); }); at += g0.length; q.push(line(WB, 1)); out.push(q.join("")); } }   /* 빠지는 세부 업무 없게 */
    return out;
  }
  /* 화면 · 미리 보기 · 이전 버전의 표지 한 쪽. 글꼴이 아직 없으면 온 뒤 자리를 다시 계산(WCM) */
  var WCM = {}, WCN = 0, WCF = 0;
  function wcPage(meta, opt) {
    var doc = meta.doc, o = { g: meta.g || {}, team: (meta.team || {}).name || "", cover: doc.cover || {}, rows: doc._rows || [], root: (opt && opt.root) || "" }, id = "c" + (++WCN % 400); WCM[id] = o; wcFont(o.g.name);
    return '<div class="ob-page" data-cv="' + id + '" data-pg="0" data-last="1"><div class="cvf">' + wcHtml(o)[0] + '</div></div>';
  }
  function wcFont(nm) {
    if (WCF === 2 || !d.fonts || !d.fonts.load) return; if (WCF === 1) return; WCF = 1;
    Promise.all([d.fonts.load('500 88px "Freesentation"', "가A"), d.fonts.load('400 20px "Freesentation"', "가A")]).then(function (a) { WCF = a[0].length && a[1].length ? 2 : 0; if (WCF === 2) wcAgain(); }, function () { WCF = 0; });
  }
  function wcAgain() {
    Array.prototype.forEach.call(d.querySelectorAll(".ob-page[data-cv]"), function (p) { var o = WCM[p.dataset.cv], f = p.querySelector(".cvf"); if (o && f) { f.innerHTML = wcHtml(o)[0]; Array.prototype.forEach.call(f.querySelectorAll("img[data-obf]:not([src])"), function (im) { var id = im.parentNode.dataset.img; if (IMGURL[id]) im.src = IMGURL[id]; }); if (H && H.key) fillSite(f); } });
    w.dispatchEvent(new Event("ob-wcfont"));
  }
  function wcRows(docs, all) { return (docs || []).filter(function (x) { return !x.cv && !upOf(x, all) && !offOf(x, all); }); }
  /* 휴대폰: A4를 줄이지 않고 화면 너비에 다시 놓음 */
  function wcMob(meta, root, W) {
    var doc = meta.doc, c = doc.cover || {}, pics = wcPics(c), rows = doc._rows || [], T = wcName((meta.g || {}).name, W, 44, 44), small = c.size === "small";
    return '<div class="cvf cvm"><div class="mh"><img class="wlg" src="' + (root || "") + CI + '" alt="삼성화재금융서비스"><span class="hr">온보딩북' + (meta.team && meta.team.name ? ' · ' + esc(meta.team.name) : '') + '</span></div>' +
      '<div class="mt">' + T.L.map(function (t) { return '<div class="ti" style="margin-left:' + px(t.x) + ';font-size:' + T.s + 'px;line-height:' + Math.round(T.s * 1.14) + 'px;letter-spacing:' + T.ls + 'em !important">' + esc(t.t) + '</div>'; }).join("") + '</div>' +
      (String(c.desc || "").trim() ? '<div class="ds">' + esc(String(c.desc).replace(/\s+$/, "")) + '</div>' : '') +
      (pics.length ? '<div class="mp ' + (small ? 's' : 'b') + '">' + pics.map(function (m, i) { var nm = wcNmOf(m); return '<div class="mi' + (!small && (!i || (i === pics.length - 1 && pics.length % 2 === 0)) ? ' f' : '') + '">' + wcImg(m) + (nm ? '<div class="' + (small ? 'cap' : 'nm') + '">' + esc(nm) + '</div>' : '') + '</div>'; }).join("") + '</div>' : '') +
      '<div class="ml">' + (rows.length ? rows.map(function (dd, i) { return '<a class="cvr" href="#ob:' + esc(dd.id) + '"><span class="n">' + n2(i + 1) + '</span><span class="t">' + esc(dd.title || "") + '</span><span class="o">' + wcOwn(dd) + '</span><span class="w">' + WARR + '</span></a>'; }).join("") : '<div class="cvr no"><span class="n"></span><span class="t">세부 업무 준비 중</span></div>') + '</div></div>';
  }
  /* ---------- 인쇄 · PDF의 책(#557 G) — 범위 g = 이 업무만(표지부터 1쪽) · all = 파트마다 [전체 목차] → 업무마다 [표지] → 세부 업무. 표지 · 목차도 한 쪽으로 셈 ---------- */
  function wcPrint(x, pp) { return wcHtml({ g: x.g, team: teamOf(x.cov).name || "", cover: x.cov.cover, rows: x.cov._rows, root: H.root, print: true, pp: pp }); }
  function ptPages(sec, B) {   /* 파트 전체 목차: 업무 한 묶음 = 58 + 36 × 세부 업무 + 14, 맨 아래 1067 · 다 안 들어가면 업무 단위로 다음 장(한 업무가 한 장보다 길 때만 나눔) */
    var ROOM = WB - 285, bl = [], pgs = [], cur = [], sum = 0, T = wcName(sec.nm), hh = function (b) { return 72 + 36 * b.ds.length; }, MX = Math.floor((ROOM - 72) / 36);
    sec.gs.forEach(function (x, i) { for (var a = 0; a === 0 || a < x.docs.length; a += MX) bl.push({ x: x, no: i + 1, ds: x.docs.slice(a, a + MX), more: a > 0 }); });
    bl.forEach(function (b) { if (cur.length && sum + hh(b) > ROOM) { pgs.push(cur); cur = []; sum = 0; } cur.push(b); sum += hh(b); }); if (cur.length) pgs.push(cur);
    return pgs.map(function (L) {
      var h = ['<img class="a wlg" src="' + H.root + CI + '" alt="삼성화재금융서비스"><div class="a hr">온보딩북</div>'], y = WB - L.reduce(function (n, b) { return n + hh(b); }, 0);
      T.L.forEach(function (t, i) { h.push('<div class="a ti" style="left:' + px(WX + t.x) + ';top:' + px(100 + i * T.lh) + ';font-size:' + T.s + 'px;line-height:' + T.lh + 'px;letter-spacing:' + T.ls + 'em !important">' + esc(t.t) + '</div>'); });
      h.push('<div class="a ds" style="top:' + px(100 + T.lh * T.L.length + 14) + ';font-size:20px;line-height:32px">업무 목차</div>');
      L.forEach(function (b, i) {
        h.push('<i class="a ln' + (i ? '' : ' f') + '" style="top:' + px(y) + '"></i><div class="a pg1" data-tog="' + esc(b.x.g.id) + '" style="top:' + px(y + 9) + '"><span class="n">' + n2(b.no) + '</span><span class="t">' + esc(b.x.g.name) + (b.more ? ' (이어서)' : '') + '</span><span class="p">' + (B ? B.cov[b.x.g.id + "|" + sec.id] + "p" : "") + '</span></div>');
        b.ds.forEach(function (dd, j) { h.push('<div class="a pg2" data-tod="' + esc(dd.id) + '" style="top:' + px(y + 52 + j * 36) + ';padding-left:' + (40 + 16 * (lvOf(dd) - 1)) + 'px"><span class="t">' + esc(dd.title) + '</span><span class="p">' + (B ? B.pp(dd) : "") + '</span></div>'); });
        y += hh(b);
      });
      h.push('<i class="a ln" style="top:' + WB + 'px"></i>'); return h.join("");
    });
  }
  function bookOf(f, sc) {
    var secs = sc === "all" ? teamsAll().map(function (t) { return { id: t.id, nm: t.name, toc: true, gs: treeTeam(t.id) }; }) : sc === "t" ? [{ id: f.doc.team, nm: teamOf(f.doc).name || "", toc: true, gs: treeTeam(f.doc.team) }] : [{ id: f.doc.team, nm: "", gs: treeTeam(f.doc.team).filter(function (x) { return x.g.id === f.g.id; }) }];
    secs = secs.filter(function (s) { return s.gs.length; });
    var at = 1, map = {}, B = { secs: secs, cov: {}, docs: 0, pg: function (dd) { return map[dd.id] || null; }, pp: function (dd) { var r = map[dd.id]; return !r ? "" : r[1] > r[0] ? r[0] + "p~" + r[1] + "p" : r[0] + "p"; } };
    secs.forEach(function (s) {
      if (s.toc) { s.at = at; at += ptPages(s, null).length; }
      s.gs.forEach(function (x) { B.cov[x.g.id + "|" + s.id] = at; at += wcPrint(x, null).length; x.docs.forEach(function (dd) { var n = Math.max(1, (dd.pages || []).length); map[dd.id] = [at, at + n - 1]; at += n; B.docs++; }); });
    });
    B.total = at - 1; return B;
  }
  /* 표지 바탕을 PDF용 그림 한 장으로(그라데이션 그대로) */
  function wcBg() {
    var k = 1.5, cv = d.createElement("canvas"); cv.width = PW * k; cv.height = PH * k; var x = cv.getContext("2d"); x.scale(k, k); x.fillStyle = "#fff"; x.fillRect(0, 0, PW, PH);
    [[520, 420, .96, 1, "222,214,255", .55], [620, 520, 0, .78, "205,220,255", .72], [640, 600, 1, .38, "214,198,255", .8], [700, 560, .06, .08, "176,190,255", .78]].forEach(function (g) {
      x.save(); x.translate(PW * g[2], PH * g[3]); x.scale(g[0], g[1]); var r = x.createRadialGradient(0, 0, 0, 0, 0, 1); r.addColorStop(0, "rgba(" + g[4] + "," + g[5] + ")"); r.addColorStop(.74, "rgba(" + g[4] + ",0)"); x.fillStyle = r; x.beginPath(); x.arc(0, 0, 1, 0, Math.PI * 2); x.fill(); x.restore();
    });
    return canvasBytes(cv, "image/jpeg", 0.95);
  }
  /* ---------- PDF(#315) — 화면에 그린 A4 쪽(k=1)의 칸 · 선 · 그림 · 글자 자리를 그대로 PDF에 옮김.
     글은 그림으로 굽지 않고 글자로(고르기 · 찾기 됨) · Freesentation을 쓴 글자만 넣음(subset). 라이브러리 · 글꼴은 처음 누를 때만 받음 ---------- */
  var PREP = null;
  function script(src) { return new Promise(function (ok, no) { var s = d.createElement("script"); s.src = src; s.onload = ok; s.onerror = function () { no(new Error("script")); }; d.head.appendChild(s); }); }
  function bytes(u) { return fetch(u).then(function (r) { if (!r.ok) throw new Error("fetch " + r.status); return r.arrayBuffer(); }); }
  function pdfPrep(root) {
    return PREP || (PREP = Promise.all([
      w.PDFLib ? 0 : script(root + "assets/ob-pdflib.min.js?v=1.17.1"),
      w.fontkit ? 0 : script(root + "assets/ob-fontkit.min.js?v=1.1.1"),
      bytes(root + "assets/fs4.woff?v=2"), bytes(root + "assets/fs7.woff?v=2"), bytes(root + "assets/fs5.woff?v=1")
    ]).then(function (a) { return { r: a[2], b: a[3], m: a[4] }; }, function (e) { PREP = null; throw e; }));
  }
  /* 목록 점 · 번호를 진짜 글자/모양으로(브라우저 목록 표시는 화면 요소가 아니라서 위치를 잴 수 없음) — PDF용 사본에만 */
  function roman(n) { var v = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1], s = ["m", "cm", "d", "cd", "c", "xc", "l", "xl", "x", "ix", "v", "iv", "i"], o = ""; v.forEach(function (x, i) { while (n >= x) { o += s[i]; n -= x; } }); return o; }
  function markers(box) {
    Array.prototype.forEach.call(box.querySelectorAll(".ob-ul li, .ob-ol li"), function (li) {
      var t = getComputedStyle(li).listStyleType, n = (li.parentNode && +li.parentNode.getAttribute("start")) || 1, p = li; while ((p = p.previousElementSibling)) if (p.tagName === "LI") n++;   /* 12-30 3.부터 시작하는 목록이 PDF에서는 1.로 나오던 것 */
      var m = el("span", "ob-mk");
      if (t === "decimal") m.textContent = n + ".";
      else if (t === "lower-alpha" || t === "lower-latin") m.textContent = String.fromCharCode(96 + ((n - 1) % 26) + 1) + ".";
      else if (t === "lower-roman") m.textContent = roman(n) + ".";
      else m.className = "ob-mk ob-mk-" + (t === "circle" ? "c" : t === "square" ? "s" : "d");
      li.classList.add("ob-mkli"); li.insertBefore(m, li.firstChild);
    });
  }
  function rgbOf(s) {
    var m = /rgba?\(([^)]+)\)/.exec(String(s)); if (!m) return null;
    var p = m[1].split(/[\s,\/]+/).filter(Boolean).map(parseFloat), a = p.length > 3 ? p[3] : 1;
    return a > 0.001 ? { c: w.PDFLib.rgb(p[0] / 255, p[1] / 255, p[2] / 255), a: a } : null;
  }
  function rr(W, Hh, r) { r = Math.max(0, Math.min(r, W / 2, Hh / 2)); return "M" + r + ",0 H" + (W - r) + " A" + r + "," + r + " 0 0 1 " + W + "," + r + " V" + (Hh - r) + " A" + r + "," + r + " 0 0 1 " + (W - r) + "," + Hh + " H" + r + " A" + r + "," + r + " 0 0 1 0," + (Hh - r) + " V" + r + " A" + r + "," + r + " 0 0 1 " + r + ",0 Z"; }
  function canvasBytes(cv, type, q) { return new Promise(function (ok, no) { cv.toBlob(function (b) { b ? b.arrayBuffer().then(ok, no) : no(new Error("blob")); }, type, q); }); }
  var A4W = 595.28, A4H = 841.89;
  function pdfPage(pdf, pg, F, cache) {
    var L = w.PDFLib, page = pdf.addPage([A4W, A4H]), S = A4W / PW, B = pg.getBoundingClientRect(), memo = new Map();
    function X(v) { return (v - B.left) * S; }
    function Y(v) { return A4H - (v - B.top) * S; }
    function clipOf(e) {
      if (!e || e === pg || !pg.contains(e)) return { l: B.left, t: B.top, r: B.right, b: B.bottom };
      if (memo.has(e)) return memo.get(e);
      var c = clipOf(e.parentElement), cs = getComputedStyle(e);
      if (cs.overflowX !== "visible" || cs.overflowY !== "visible") { var r = e.getBoundingClientRect(); c = { l: Math.max(c.l, r.left), t: Math.max(c.t, r.top), r: Math.min(c.r, r.right), b: Math.min(c.b, r.bottom) }; }
      memo.set(e, c); return c;
    }
    function out(r, c) { return r.right <= c.l + 0.5 || r.left >= c.r - 0.5 || r.bottom <= c.t + 0.5 || r.top >= c.b - 0.5; }
    var all = [pg].concat(Array.prototype.slice.call(pg.querySelectorAll("*"))).filter(function (e) {
      return !(e.closest("svg") && e.tagName.toLowerCase() !== "svg") && !e.classList.contains("ob-shim") && !e.classList.contains("cvf");   /* 표지 바탕(.cvf)은 그림 한 장으로 */
    });
    var boxesA = [], boxesB = [], svgs = [], imgs = [];
    all.forEach(function (e) {
      var cs = getComputedStyle(e); if (cs.display === "none" || cs.visibility === "hidden") return;
      var r = e.getBoundingClientRect(); if (r.width < 0.1 || r.height < 0.1) return;
      if (out(r, clipOf(e.parentElement))) return;
      var inImg = !!e.closest(".ob-img, .cvp");
      if (e.tagName.toLowerCase() === "svg") { svgs.push({ e: e, r: r, color: cs.color }); return; }
      var cr = null; if (e.tagName === "IMG" && inImg && e.getAttribute("data-crop")) { cr = e.getAttribute("data-crop").split(",").map(Number); r = e.closest(".ob-img, .cvp").getBoundingClientRect(); }   /* #462 자른 사진 = 사진 칸 자리에 자른 부분만 */
      (inImg ? boxesB : boxesA).push({ e: e, r: r, cs: cs });
      if (e.tagName === "IMG") imgs.push({ e: e, r: r, photo: inImg, crop: cr, fit: inImg && cs.objectFit === "contain", rad: inImg && e.closest(".cvp") ? 14 : 0 });
    });
    /* 1) 그림 · 아이콘을 먼저 PDF에 넣어 둠(비동기) */
    var jobs = [], wcv = !!pg.querySelector(".cvf"); if (wcv) { if (!cache.wcbg) cache.wcbg = wcBg().then(function (b) { return pdf.embedJpg(b); }); jobs.push(cache.wcbg); }
    svgs.forEach(function (s) {
      var c = s.e.cloneNode(true); c.setAttribute("xmlns", "http://www.w3.org/2000/svg"); c.setAttribute("width", s.r.width); c.setAttribute("height", s.r.height); c.removeAttribute("class"); c.removeAttribute("style");
      var str = new XMLSerializer().serializeToString(c).replace(/currentColor/g, s.color), key = "s" + str;
      s.key = key; if (cache[key]) return;
      cache[key] = new Promise(function (ok, no) {
        var im = new Image(); im.onload = function () {
          var k = 4, cv = d.createElement("canvas"); cv.width = Math.max(1, Math.ceil(s.r.width * k)); cv.height = Math.max(1, Math.ceil(s.r.height * k));
          cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height); canvasBytes(cv, "image/png").then(function (b) { return pdf.embedPng(b); }).then(ok, no);
        }; im.onerror = function () { no(new Error("svg")); }; im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(str);
      });
      jobs.push(cache[key]);
    });
    imgs.forEach(function (m) {
      var im = m.e, src = im.currentSrc || im.src;
      if (!m.photo) {   /* 로고: 원본 PNG 그대로 */
        m.key = "f" + src; if (!cache[m.key]) cache[m.key] = bytes(src).then(function (b) { return pdf.embedPng(b); });
        jobs.push(cache[m.key]); return;
      }
      m.key = "p" + src + "|" + Math.round(m.r.width) + "x" + Math.round(m.r.height) + (m.crop ? "|c" + m.crop.join(",") : m.fit ? "|fit" : "");
      if (m.crop && !cache[m.key]) cache[m.key] = (im.decode ? im.decode() : Promise.resolve()).then(function () {   /* #462 자른 부분만 원래 해상도로(긴 변 최대 2400) */
        var nw = im.naturalWidth, nh = im.naturalHeight, sx = m.crop[0] * nw, sy = m.crop[1] * nh, sw = m.crop[2] * nw, sh = m.crop[3] * nh, sc = Math.min(1, 2400 / Math.max(sw, sh));
        var cv = d.createElement("canvas"); cv.width = Math.max(1, Math.round(sw * sc)); cv.height = Math.max(1, Math.round(sh * sc));
        var x = cv.getContext("2d"); x.fillStyle = "#FFFFFF"; x.fillRect(0, 0, cv.width, cv.height); x.drawImage(im, sx, sy, sw, sh, 0, 0, cv.width, cv.height);
        return canvasBytes(cv, "image/jpeg", 0.9);
      }).then(function (b) { return pdf.embedJpg(b); });
      if (!cache[m.key]) cache[m.key] = (im.decode ? im.decode() : Promise.resolve()).then(function () {   /* 사진: 칸에 맞춰 가운데 자르기(object-fit:cover), 2배 크기 JPEG */
        var nw = im.naturalWidth, nh = im.naturalHeight, bw = m.r.width, bh = m.r.height, sc = Math.max(bw / nw, bh / nh), sw = bw / sc, sh = bh / sc;
        if (m.fit) {   /* #557 전체 보이기: 안 자르고 가운데, 남는 자리는 칸 바탕색 */
          var fk = Math.min(2, Math.max(nw / bw, nh / bh)), fs = Math.min(bw / nw, bh / nh) * fk, fc = d.createElement("canvas"); fc.width = Math.round(bw * fk); fc.height = Math.round(bh * fk); var fx = fc.getContext("2d"); fx.fillStyle = getComputedStyle(im.closest(".cvp")).backgroundColor; fx.fillRect(0, 0, fc.width, fc.height); fx.drawImage(im, (fc.width - nw * fs) / 2, (fc.height - nh * fs) / 2, nw * fs, nh * fs); return canvasBytes(fc, "image/jpeg", 0.9);
        }
        var cw = Math.min(Math.round(bw * 2), Math.round(sw)), ch = Math.round(cw * bh / bw), cv = d.createElement("canvas"); cv.width = Math.max(1, cw); cv.height = Math.max(1, ch);
        var x = cv.getContext("2d"); x.fillStyle = "#FFFFFF"; x.fillRect(0, 0, cv.width, cv.height); x.drawImage(im, (nw - sw) / 2, (nh - sh) / 2, sw, sh, 0, 0, cv.width, cv.height);
        return canvasBytes(cv, "image/jpeg", 0.9);
      }).then(function (b) { return pdf.embedJpg(b); });
      jobs.push(cache[m.key]);
    });
    return Promise.all(jobs).then(function () {
      var got = {}; return Promise.all(Object.keys(cache).map(function (k) { return cache[k].then(function (v) { got[k] = v; }); })).then(function () { return got; });
    }).then(function (got) {
      function drawBox(b) {
        var e = b.e, r = b.r, cs = b.cs, rad = parseFloat(cs.borderTopLeftRadius) || 0, bg = rgbOf(cs.backgroundColor);
        if (bg && e !== pg && cs.display === "inline") {   /* #366 형광펜처럼 줄을 넘는 글 칸 바탕 = 줄마다 따로 */
          if (e.classList.contains("ob-kc")) {   /* #507 글자 상자 = 줄마다 둥근 상자 + 아래 선 + 얇은 테두리 */
            var kt = rgbOf(cs.outlineColor) || bg;
            Array.prototype.forEach.call(e.getClientRects(), function (q) {
              if (q.width < 1) return; page.drawSvgPath(rr(q.width, q.height, rad), { x: X(q.left), y: Y(q.top), scale: S, color: kt.c, opacity: .26, borderWidth: 0 });
              page.drawSvgPath(rr(q.width - 1, q.height - 2, Math.max(0, rad - .5)), { x: X(q.left + .5), y: Y(q.top + .5), scale: S, color: bg.c, opacity: 1, borderWidth: 0 });
            });
            return;
          }
          Array.prototype.forEach.call(e.getClientRects(), function (q) { page.drawRectangle({ x: X(q.left), y: Y(q.bottom), width: q.width * S, height: q.height * S, color: bg.c, opacity: bg.a }); });
          return;
        }
        if (bg && e !== pg) {
          if (rad > 0.5) page.drawSvgPath(rr(r.width, r.height, rad), { x: X(r.left), y: Y(r.top), scale: S, color: bg.c, opacity: bg.a, borderWidth: 0 });
          else page.drawRectangle({ x: X(r.left), y: Y(r.bottom), width: r.width * S, height: r.height * S, color: bg.c, opacity: bg.a });
        }
        var sh = /(rgba?\([^)]*\))\s+([\d.]+)px\s+0px\s+0px(?:\s+0px)?\s+inset/.exec(cs.boxShadow), shc;
        if (sh && (shc = rgbOf(sh[1]))) page.drawRectangle({ x: X(r.left), y: Y(r.bottom), width: parseFloat(sh[2]) * S, height: r.height * S, color: shc.c, opacity: shc.a });
        var ins = /(rgba?\([^)]*\))\s+0px\s+0px\s+0px\s+([\d.]+)px\s+inset/.exec(cs.boxShadow), ic;   /* 안쪽 테두리(칩) */
        if (ins && (ic = rgbOf(ins[1])) && e !== pg) { var iw = parseFloat(ins[2]); page.drawSvgPath(rr(r.width - iw, r.height - iw, Math.max(0, rad - iw / 2)), { x: X(r.left + iw / 2), y: Y(r.top + iw / 2), scale: S, borderColor: ic.c, borderOpacity: ic.a, borderWidth: iw * S }); }
        var ring = /(rgba?\([^)]*\))\s+0px\s+0px\s+0px\s+([\d.]+)px$/.exec(cs.boxShadow), rc;
        if (ring && (rc = rgbOf(ring[1])) && e !== pg && rad > 0.5) { var rw0 = parseFloat(ring[2]); page.drawSvgPath(rr(r.width + rw0, r.height + rw0, rad + rw0 / 2), { x: X(r.left - rw0 / 2), y: Y(r.top - rw0 / 2), scale: S, borderColor: rc.c, borderOpacity: rc.a, borderWidth: rw0 * S }); ring = null; }   /* 둥근 바깥 고리(파트 색 원) */
        if (ring && (rc = rgbOf(ring[1])) && e !== pg) { var rw = parseFloat(ring[2]); page.drawRectangle({ x: X(r.left - rw / 2), y: Y(r.bottom + rw / 2), width: (r.width + rw) * S, height: (r.height + rw) * S, borderColor: rc.c, borderOpacity: rc.a, borderWidth: rw * S }); }
        var sides = ["Top", "Right", "Bottom", "Left"].map(function (k) { return { w: parseFloat(cs["border" + k + "Width"]) || 0, s: cs["border" + k + "Style"], cs: cs["border" + k + "Color"] }; });
        var same = sides.every(function (x) { return x.w > 0 && x.s !== "none" && x.w === sides[0].w && x.s === sides[0].s && x.cs === sides[0].cs; });
        if (same && rad > 0.5) {
          var bc = rgbOf(sides[0].cs), bw = sides[0].w;
          if (bc) page.drawSvgPath(rr(r.width - bw, r.height - bw, rad - bw / 2), { x: X(r.left + bw / 2), y: Y(r.top + bw / 2), scale: S, borderColor: bc.c, borderOpacity: bc.a, borderWidth: bw * S });
          return;
        }
        var cell = (e.tagName === "TD" || e.tagName === "TH") && e.closest("table"), tr = cell && getComputedStyle(cell).borderCollapse === "collapse" ? cell.getBoundingClientRect() : null;
        sides.forEach(function (x, k) {
          var c = rgbOf(x.cs); if (!x.w || x.s === "none" || x.s === "hidden" || !c) return;
          if (tr && ((k === 1 && r.right < tr.right - 1.5) || (k === 2 && r.bottom < tr.bottom - 1.5))) return;   /* 붙은 표 선은 한 번만 */
          var x0, x1, y0, y1;
          if (k === 0) { x0 = r.left; x1 = r.right; y0 = y1 = r.top + x.w / 2; }
          else if (k === 2) { x0 = r.left; x1 = r.right; y0 = y1 = r.bottom - x.w / 2; }
          else if (k === 3) { y0 = r.top; y1 = r.bottom; x0 = x1 = r.left + x.w / 2; }
          else { y0 = r.top; y1 = r.bottom; x0 = x1 = r.right - x.w / 2; }
          var o = { start: { x: X(x0), y: Y(y0) }, end: { x: X(x1), y: Y(y1) }, thickness: x.w * S, color: c.c, opacity: c.a };
          if (x.s === "dotted") o.dashArray = [x.w * S, x.w * S]; else if (x.s === "dashed") o.dashArray = [x.w * 3 * S, x.w * 2 * S];
          page.drawLine(o);
        });
      }
      function drawPhotos() {
        boxesB.forEach(function (b) {
          if (b.e.tagName !== "IMG" || !b.e.closest(".cvp")) { if (b.e.classList.contains("cvp")) return; drawBox(b); }
          if (b.e.tagName === "IMG") { var m = imgs.filter(function (x) { return x.e === b.e; })[0], im = m && got[m.key]; if (!im) return;
            var q = b.e.closest(".cvp"), br = q ? q.getBoundingClientRect() : b.r, at = { x: X(br.left), y: Y(br.bottom), width: br.width * S, height: br.height * S };
            if (!m.rad) { page.drawImage(im, at); return; }
            var rd = m.rad * S, kk = rd * 0.5523, x0 = at.x, y0 = at.y, x1 = x0 + at.width, y1 = y0 + at.height;   /* 모서리 14 둥글게 */
            page.pushOperators(L.pushGraphicsState(), L.moveTo(x0 + rd, y0), L.lineTo(x1 - rd, y0), L.appendBezierCurve(x1 - rd + kk, y0, x1, y0 + rd - kk, x1, y0 + rd), L.lineTo(x1, y1 - rd), L.appendBezierCurve(x1, y1 - rd + kk, x1 - rd + kk, y1, x1 - rd, y1), L.lineTo(x0 + rd, y1), L.appendBezierCurve(x0 + rd - kk, y1, x0, y1 - rd + kk, x0, y1 - rd), L.lineTo(x0, y0 + rd), L.appendBezierCurve(x0, y0 + rd - kk, x0 + rd - kk, y0, x0 + rd, y0), L.closePath(), L.clip(), L.endPath());
            page.drawImage(im, at); page.pushOperators(L.popGraphicsState()); }
        });
      }
      if (wcv) { page.drawImage(got.wcbg, { x: 0, y: 0, width: A4W, height: A4H }); drawPhotos(); }   /* 표지는 이름표가 사진 위 — 사진 먼저 */
      boxesA.forEach(drawBox);
      svgs.forEach(function (s) { var im = got[s.key]; if (im) page.drawImage(im, { x: X(s.r.left), y: Y(s.r.bottom), width: s.r.width * S, height: s.r.height * S }); });
      /* 글자: 한 줄 안에서 붙어 있는 글자끼리 묶어서, 화면에서 잰 자리에 그대로 */
      var tw = d.createTreeWalker(pg, NodeFilter.SHOW_TEXT, null), node, rg = d.createRange();
      while ((node = tw.nextNode())) {
        var pe = node.parentElement; if (!node.data.trim() || !pe || pe.closest("svg, .ob-img, .ob-shim")) continue;
        var cs = getComputedStyle(pe); if (cs.visibility === "hidden" || cs.display === "none") continue;
        var fwt = parseInt(cs.fontWeight, 10), bold = fwt >= 600, med = fwt >= 450 && !bold, font = bold ? F.b : med ? F.m : F.r, asc = (bold ? 0.945 : med ? 0.941 : 0.939) / 1.171, size = parseFloat(cs.fontSize), col = rgbOf(cs.color);
        if (!col) continue;
        var ls = Math.abs(parseFloat(cs.letterSpacing) || 0) > 0.01, ul = !!pe.closest("u, a") && !wcv, clip = clipOf(pe), txt = node.data, word = null;
        var flush = function () {
          if (!word) return;
          var base = word.t + word.h * asc;
          page.drawText(word.s, { x: X(word.x), y: Y(base), size: size * S, font: word.f, color: word.c.c, opacity: word.c.a });
          if (word.u) page.drawLine({ start: { x: X(word.x), y: Y(base + Math.max(2, size * 0.13)) }, end: { x: X(word.r), y: Y(base + Math.max(2, size * 0.13)) }, thickness: Math.max(1, size / 16) * S, color: word.c.c, opacity: word.c.a });
          word = null;
        };
        for (var i = 0; i < txt.length; i++) {
          var n = (txt.charCodeAt(i) & 0xFC00) === 0xD800 ? 2 : 1, ch = txt.substr(i, n);
          if (/\s/.test(ch)) { flush(); i += n - 1; continue; }
          rg.setStart(node, i); rg.setEnd(node, i + n); i += n - 1;
          var r = rg.getBoundingClientRect();
          if (r.width < 0.01) { flush(); continue; }
          var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
          if (cx < clip.l || cx > clip.r || cy < clip.t || cy > clip.b) { flush(); continue; }
          if (word && (ls || Math.abs(r.top - word.t) > 1.5 || Math.abs(r.left - word.r) > 1.5)) flush();
          if (!word) word = { x: r.left, t: r.top, h: r.height, r: r.right, s: "", f: font, c: col, u: ul };
          word.s += ch; word.r = r.right;
        }
        flush();
      }
      /* 쪽 위에 떠 있는 사진(앞뒤 순서대로) */
      if (!wcv) { boxesB.sort(function (a, b) { var za = parseInt(getComputedStyle(a.e.closest(".ob-img")).zIndex, 10) || 0, zb = parseInt(getComputedStyle(b.e.closest(".ob-img")).zIndex, 10) || 0; return za - zb; }); drawPhotos(); }
      imgs.forEach(function (m) { if (m.photo) return; var im = got[m.key]; if (im) page.drawImage(im, { x: X(m.r.left), y: Y(m.r.bottom), width: m.r.width * S, height: m.r.height * S }); });
    });
  }
  /* #394 ⑧ PDF 받기 — 링크가 살아 있게(바깥 주소 = URI · 안쪽 = 그 세부 업무 첫 쪽으로) */
  function pdfLinks(pdf, pages) {
    try {
      var L = w.PDFLib, ps = pdf.getPages(), first = {}, S = A4W / PW;
      var tocAt = {}; pages.forEach(function (pg, i) { var id = pg.getAttribute("data-obdoc"); if (id && !(id in first)) first[id] = i; var tg = pg.getAttribute("data-obtoc"); if (tg && !(tg in tocAt)) tocAt[tg] = i; });
      pages.forEach(function (pg, i) {
        var B = pg.getBoundingClientRect(), refs = [];
        Array.prototype.forEach.call(pg.querySelectorAll("a[href]"), function (a) {
          var h = a.getAttribute("href") || "", m = /^#ob:(.+)$/.exec(h), act;
          if (m) { if (!(m[1] in first)) return; act = { Type: "Action", S: "GoTo", D: [ps[first[m[1]]].ref, "XYZ", null, null, null] }; }
          else if (/^(https?:|mailto:|tel:)/i.test(h)) act = { Type: "Action", S: "URI", URI: L.PDFString.of(h) };
          else return;
          Array.prototype.forEach.call(a.getClientRects(), function (r) {
            if (!r.width) return;
            refs.push(pdf.context.register(pdf.context.obj({ Type: "Annot", Subtype: "Link", Rect: [(r.left - B.left) * S, A4H - (r.bottom - B.top) * S, (r.right - B.left) * S, A4H - (r.top - B.top) * S], Border: [0, 0, 0], A: act })));
          });
        });
        /* #433 ② 목차 줄 전체 = 안쪽 링크(겉모양 그대로) — 세부 업무 줄 → 그 첫 쪽 · 업무 제목 줄 → 그 업무 표지 + 목차 장 */
        Array.prototype.forEach.call(pg.querySelectorAll("[data-tod], [data-tog]"), function (row) {
          var to = row.hasAttribute("data-tod") ? first[row.getAttribute("data-tod")] : tocAt[row.getAttribute("data-tog")]; if (to == null) return;
          var r = row.getBoundingClientRect(); if (!r.width) return;
          refs.push(pdf.context.register(pdf.context.obj({ Type: "Annot", Subtype: "Link", Rect: [(r.left - B.left) * S, A4H - (r.bottom - B.top) * S, (r.right - B.left) * S, A4H - (r.top - B.top) * S], Border: [0, 0, 0], A: { Type: "Action", S: "GoTo", D: [ps[to].ref, "XYZ", null, null, null] } })));
        });
        if (refs.length) ps[i].node.set(L.PDFName.of("Annots"), pdf.context.obj(refs));
      });
    } catch (e) { try { console.warn("PDF 링크", e); } catch (x) {} }
    try { pdfOutline(pdf, pages); } catch (e) { try { console.warn("PDF 책갈피", e); } catch (x) {} }
  }
  /* #433 ③ · #557 G④ 책갈피(PDF 옆 목차): 파트 목차 → 업무 표지 → 세부 업무(파트 목차가 없는 범위는 업무 표지부터) · 누르면 그 쪽 */
  function pdfOutline(pdf, pages) {
    var L = w.PDFLib, ctx = pdf.context, ps = pdf.getPages(), top = [], pt = null, gp = null;
    pages.forEach(function (pg, i) {
      var nm = pg.getAttribute("data-obnm"); if (!nm) return; var it = { t: nm, p: i, kids: [] };
      if (pg.hasAttribute("data-obpt")) { top.push(pt = it); gp = null; } else if (pg.hasAttribute("data-obtoc")) { (pt ? pt.kids : top).push(gp = it); } else (gp ? gp.kids : pt ? pt.kids : top).push(it);
    });
    if (!top.length) return;
    function dest(p) { return ctx.obj([ps[p].ref, L.PDFName.of("XYZ"), L.PDFNull, L.PDFNull, L.PDFNull]); }
    function put(list, parent) {
      var refs = list.map(function () { return ctx.nextRef(); });
      list.forEach(function (it, i) {
        var o = { Title: L.PDFHexString.fromText(it.t), Parent: parent, Dest: dest(it.p) }; if (i > 0) o.Prev = refs[i - 1]; if (i < refs.length - 1) o.Next = refs[i + 1];
        if (it.kids.length) { var k = put(it.kids, refs[i]); o.First = k[0]; o.Last = k[k.length - 1]; o.Count = k.length; }
        ctx.assign(refs[i], ctx.obj(o));
      }); return refs;
    }
    var root = ctx.nextRef(), R0 = put(top, root);
    ctx.assign(root, ctx.obj({ Type: "Outlines", First: R0[0], Last: R0[R0.length - 1], Count: R0.length }));
    pdf.catalog.set(L.PDFName.of("Outlines"), root); pdf.catalog.set(L.PDFName.of("PageMode"), L.PDFName.of("UseOutlines"));
  }
  /* pages = 화면에 그린 .ob-page들(k=1) · onPage(i, n) = 쪽마다 알림 → Promise<Uint8Array> */
  function makePdf(pages, fonts, onPage, title) {
    var L = w.PDFLib;
    return L.PDFDocument.create().then(function (pdf) {
      pdf.registerFontkit(w.fontkit);
      pdf.setTitle(title || "삼성화재금융서비스 온보딩북"); pdf.setAuthor("삼성화재금융서비스"); pdf.setCreator("교육 자료실 온보딩북"); pdf.setProducer("교육 자료실");
      return Promise.all([pdf.embedFont(fonts.r, { subset: true }), pdf.embedFont(fonts.b, { subset: true }), pdf.embedFont(fonts.m, { subset: true })]).then(function (f) {
        var F = { r: f[0], b: f[1], m: f[2] }, cache = {}, i = 0;
        function next() {
          if (i >= pages.length) { pdfLinks(pdf, pages); return pdf.save(); }
          onPage && onPage(i + 1, pages.length);
          return new Promise(function (ok) { setTimeout(ok, 0); }).then(function () { return pdfPage(pdf, pages[i++], F, cache); }).then(next);
        }
        return next();
      });
    });
  }
  /* #577 업무를 펴면 그 업무 줄과 하위 업무가 다 보이게 목록을 굴림(자료실 왼쪽 메뉴 · 휴대폰 목차 · 편집 화면 업무 목록이 같이 씀).
     gTop · gBot = 다 펴진 뒤의 자리(화면 좌표). 보이는 범위 = 칸 위 +8 ~ 아래 −12. 아래로 나가면 업무 줄이 위로 잘리지 않는 데까지만 내리고, 위로 나가 있으면 업무 줄을 +8로.
     an = 펴지는 Animation — 프레임마다 그 진행 값을 읽어 scrollTop = 처음 + 차이 × 진행(따로 놀지 않게). 없으면 같은 길이 · 곡선으로. 사용자가 굴리면 멈춤 */
  var RVL = null, RVQ = 0;
  function reveal(sc, gTop, gBot, an, ms) {
    if (RVL) RVL();
    if (!sc) return 0;
    ms = ms || 320; RVQ = performance.now() + ms + 400;
    var b = sc.getBoundingClientRect(), top = b.top + sc.clientTop + 8, bot = b.top + sc.clientTop + sc.clientHeight - 12, dy = 0;
    if (gTop < top) dy = gTop - top; else if (gBot > bot) dy = Math.min(gBot - bot, gTop - top);
    if (Math.abs(dy) < 1) return 0;
    var from = sc.scrollTop, reduce = false; try { reduce = w.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (er) {}
    if (reduce || !sc.animate) { sc.scrollTop = from + dy; return dy; }
    if (!an) an = sc.animate(null, { duration: ms, easing: "cubic-bezier(.16,1,.3,1)" });   /* 화면은 안 바뀌고 진행 값만 */
    var live = true, ev = ["wheel", "touchstart", "pointerdown", "keydown"];
    var oa = sc.style.overflowAnchor; sc.style.overflowAnchor = "none";   /* 따라가는 동안은 브라우저의 '보던 줄 붙잡기'를 끔(둘이 같이 굴리면 어긋남) */
    var stop = function () { if (!live) return; live = false; ev.forEach(function (n) { sc.removeEventListener(n, stop); }); sc.style.overflowAnchor = oa; if (RVL === stop) RVL = null; };
    ev.forEach(function (n) { sc.addEventListener(n, stop, { passive: true }); }); RVL = stop;
    (function tick() {
      if (!live) return;
      var t = null; try { t = an.effect.getComputedTiming(); } catch (er) {}
      var done = !t || t.progress == null || an.playState === "finished" || an.playState === "idle";
      sc.scrollTop = from + dy * (done ? 1 : t.progress);
      if (done) return stop();
      requestAnimationFrame(tick);
    })();
    return dy;
  }
  function revealBusy() { return performance.now() < RVQ; }   /* 따라가는 동안 + 끝난 뒤 0.4초 — 이때는 '지금 줄 보이게 굴리기'를 하지 않음 */
  w.OBP = { gapNorm: gapNorm, sep: sep, GAPSD: GAPSD, GAPT: GAPT, GAPB: GAPB, GAPS: GAPS, MIN_SIDE: MIN_SIDE, reveal: reveal, revealBusy: revealBusy, liBold: liBold, cropOf: cropOf, linkOf: linkOf, capOf: capOf, capH: capH, pubNo: pubNo, MAXLV: MAXLV, upOf: upOf, lvOf: lvOf, chainOf: chainOf, offOf: offOf, dfs: dfs, treeRows: treeRows, owners: owners, ownerHtml: ownerHtml, imgHtml: imgHtml, imgLock: imgLock, imgOpen: imgOpen, fillImgs: fillImgs, IMGURL: IMGURL, pageHtml: pageHtml, wrap: wrap, blockHtml: blockHtml, clean: clean, docNo: docNo, isWc: isWc, wcId: wcId, wcLay: wcLay, wcHtml: wcHtml, wcName: wcName, wcWrap: wcWrap, wcRows: wcRows, wcFont: wcFont, wcPics: wcPics, wcImg: wcImg, icon: gIcon, ICON: ICON, svg: svg, esc: esc, day: day, markers: markers, pdfPrep: pdfPrep, makePdf: makePdf, PW: PW, PH: PH, MG: MG };

  /* ---------- 자료실 보기 ---------- */
  var H = null;   /* index.html이 넘겨줌: root · isAdm · getJson · open(wrap) · toast · reduce · menuUrl */
  var DATA = null, LOADING = null, ST = { id: "", q: "", open: {}, auto: {}, cur: 0, big: false, pct: "w", lock: 0, zlock: 0 }, ON = false, barT = 0, mvT = 0, VP_H = 0, INTRO = false, GLIDE = 0, SWAP = 0;
  var ICO = {
    print: '<path d="M7 9V4h10v5"/><rect x="4" y="9" width="16" height="8" rx="2"/><path d="M7 14h10v6H7z"/>',
    pdf: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M12 10.5v6.5M9.3 14.3L12 17l2.7-2.7"/>',
    zoom: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5M11 8v6M8 11h6"/>',
    fit: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5M8 11h6"/>',
    spin: '<path d="M12 3a9 9 0 1 1-9 9"/>', ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>'
  };
  function sorted(a) { return (a || []).slice().sort(function (x, y) { return (x.order || 0) - (y.order || 0); }); }
  function load() {
    if (DATA) return Promise.resolve(DATA);
    return LOADING || (LOADING = H.getJson("data/onboarding.enc.json").then(function (wr) {
      if (!wr) return { groups: [], teams: [], docs: [] };
      return H.open(wr).then(function (o) { return o || { groups: [], teams: [], docs: [] }; });
    }).then(function (o) { DATA = permCut(gapNorm(o)); LOADING = null; return DATA; }, function () { LOADING = null; return (DATA = { groups: [], teams: [], docs: [] }); }));
  }
  /* #438 ⑦ 볼 수 있는 파트만 — 마스터 · '모든 파트' = 다, 아니면 자기 파트 + 마스터 설정 › 온보딩북에서 받은 파트(창구 obv). 메뉴 · 검색 · 이어 읽기 · 인쇄/PDF · 주소 모두 이 목록으로 */
  var FULL = null, PERM_LATER = false;
  function orgTeam(org) {
    var p = String(org || "").split(">").map(function (z) { return z.trim(); }).filter(Boolean), t = (p[p.length - 1] || "").replace(/\s+/g, "");
    if (/[^A-Za-z]P$/.test(t)) t = t.slice(0, -1) + "파트";
    if (t === "고객관리센터") t = "마케팅파트";
    return t;
  }
  function permOf() {
    var p = H.perm ? H.perm() : "*"; if (p === "*") return null;
    var own = orgTeam(H.org ? H.org() : ""); if (!own) return null;   /* 소속을 못 읽은 사람은 막지 않음(창구와 같은 규칙) */
    var ok = {}; ok[own] = 1; (Array.isArray(p) ? p : []).forEach(function (n) { ok[orgTeam(n)] = 1; });
    return ok;
  }
  /* #481 ① 교육 자료실에서는 파트로 거르지 않음 — 업로드된 공개 세부 업무는 모든 파트(볼 수 있는 사람 = 지금처럼 관리자만, #482).
     관리자 페이지는 본인 파트 + 받은 파트만(ob-admin.js). permOf는 다시 쓸 때를 위해 남겨 둠 */
  var CUT_BY_PART = false;
  function permCut(o) {
    FULL = o; var ok = CUT_BY_PART ? permOf() : null; if (!ok || !o) return o;
    var tids = {}; (o.teams || []).forEach(function (t) { if (ok[orgTeam(t.name)]) tids[t.id] = 1; });
    var docs = (o.docs || []).filter(function (x) { return x && tids[x.team]; }), gids = {}; docs.forEach(function (x) { gids[x.gid] = 1; });
    var n = {}; Object.keys(o).forEach(function (k) { n[k] = o[k]; });
    n.teams = (o.teams || []).filter(function (t) { return tids[t.id]; }); n.docs = docs; n.groups = (o.groups || []).filter(function (g) { return gids[g.id]; });
    return n;
  }
  function hiddenDoc(id) { return !!(id && FULL && FULL !== DATA && (FULL.docs || []).some(function (x) { return x && x.id === id; }) && !(DATA.docs || []).some(function (x) { return x && x.id === id; })); }
  /* #377 ① 파트 고르기 — 고른 파트의 업무만 나무에(처음엔 내 파트 · 소속 '○○P'는 ○○파트로) */
  var TEAM_IC = '<circle cx="9" cy="8.5" r="3.4"/><path d="M2.8 19.5c1-3.1 3.4-4.8 6.2-4.8s5.2 1.7 6.2 4.8"/><path d="M15.5 5.6a3.3 3.3 0 0 1 0 6.1M17.6 14.9c1.8.6 3 2.2 3.6 4.6"/>';
  /* #479 ④ 같은 파트 관리자가 자료실에서 볼 때만 비공개 세부 업무도(흐리게 + 칩) — RC(관리자 아님) · 다른 파트에는 업로드된 공개본만 */
  var MYT = { k: null, m: {} };
  function myTeams() {
    var own = orgTeam(H.org ? H.org() : ""), k = own + "|" + (DATA && DATA.teams ? DATA.teams.length : 0);
    if (MYT.k === k) return MYT.m; MYT.k = k; MYT.m = {};
    if (own && own !== "-") (DATA.teams || []).forEach(function (t) { if (orgTeam(t.name) === own) MYT.m[t.id] = 1; });
    return MYT.m;
  }
  function privMine(x) { return !!(x && offOf(x) && !PV_ON() && H.isAdm && H.isAdm() && myTeams()[x.team]); }
  function PV_ON() { return !!(H.pv && H.pv()); }
  function pubDocs() { return (DATA.docs || []).filter(function (x) { return x && (!offOf(x) || privMine(x)) && x.pages && x.pages.length; }); }
  function pvTag(dd) { return dd && offOf(dd) ? '<span class="ob-pvt">비공개 · 같은 파트만</span>' : ''; }
  function noTxt(dd) { return dd && offOf(dd) ? '–' : pubNo(dd) + '.'; }
  /* #386 처음엔 '전체'(모든 파트) · 파트는 가나다순(새 파트도 가나다순 자리) */
  var ALL = "*";
  function koName(a, b) { return String(a.name || "").localeCompare(String(b.name || ""), "ko"); }
  function teamsAll() { return (DATA.teams || []).slice().sort(koName); }
  function teamIdx() { var o = {}; teamsAll().forEach(function (t, i) { o[t.id] = i; }); return o; }
  function curTeam() {
    if (ST.team === ALL) return ALL;
    if (ST.team && teamsAll().some(function (t) { return t.id === ST.team; })) return ST.team;
    return (ST.team = ALL);
  }
  function teamsMenu() {
    var cur = curTeam(), ck = svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 16, 2.6);
    var row = function (id, name) { var on = id === cur; return '<button type="button" class="ob-pm' + (on ? ' on' : '') + '" role="option" aria-selected="' + on + '" data-obteam="' + esc(id) + '"><span class="pn">' + esc(name) + '</span>' + (on ? ck : '') + '</button>'; };
    return '<div class="ob-pmenu" id="obPm" role="listbox" aria-label="파트 고르기">' + row(ALL, "전체") + '<div class="ob-pmsep" role="separator"></div>' + teamsAll().map(function (t) { return row(t.id, t.name); }).join("") + '</div>';
  }
  function pickTeam(id) {
    var m = d.getElementById("obPm"); if (m) m.remove();
    if (id === curTeam()) return;
    if (mOn()) { ST.team = id; ST.q = ""; ST.open = {}; ST.auto = {}; mTeam(); return; }   /* #452 */
    ST.team = id; ST.q = ""; ST.open = {};
    ST.auto = {};
    var t = tree(), keep = ST.id && t.some(function (x) { return x.cov.id === ST.id || x.docs.some(function (dd) { return dd.id === ST.id; }); });   /* 지금 보던 업무가 그 목록에 있으면 그대로 */
    var first = keep ? ST.id : ((t[0] && t[0].cov) || {}).id || "";
    if (!mobile()) history.pushState(null, "", url(first)); ST.id = first;   /* 휴대폰 목록 화면은 목록 그대로 */
    draw(first);
  }
  /* #382 ② 온보딩북 전체 = 모든 파트(파트 순서 → 큰 업무 순서) */
  function treeAll() {
    var to = teamIdx();   /* #386 파트 가나다순 → 큰 업무 순서 */
    var docs = pubDocs();
    return sorted(DATA.groups).map(function (g) {
      return { g: g, docs: dfs(docs.filter(function (x) { return x.gid === g.id; })) };
    }).filter(function (x) { return x.docs.length; }).map(covOn).sort(function (a, b) { return koName(a.g, b.g) || (a.g.order || 0) - (b.g.order || 0); });   /* #405 ① 모든 파트를 섞어 업무 가나다순 */
  }
  /* #557 업무마다 표지 한 쪽 — 저장된 표지가 없어도(안 넣음) 늘 있음. 이어 읽기 · 주소 · 인쇄에서 세부 업무처럼 다룸 */
  var CVD = { d: null, m: {} };
  function covOn(x) {
    if (CVD.d !== DATA) { CVD = { d: DATA, m: {} }; (DATA.docs || []).forEach(function (z) { if (isWc(z)) CVD.m[z.gid] = z; }); }
    var c = CVD.m[x.g.id], up = (c && c.updated) || ""; x.docs.forEach(function (z) { if (String(z.updated || "") > up) up = z.updated; });
    x.cov = { id: wcId(x.g.id), cv: 1, gid: x.g.id, team: x.docs[0].team, title: x.g.name, pages: [{ blocks: [], imgs: [] }], cover: (c && c.cover) || {}, updated: up, n: x.docs.length, _rows: wcRows(x.docs) }; return x;
  }
  function tree() { var t = curTeam(); return t === ALL ? treeAll() : treeTeam(t); }
  function treeTeam(team) {
    var docs = pubDocs().filter(function (x) { return x.team === team; });   /* #346 ⑦ 공개인 세부 업무만(목록 · 인쇄 목차) · #377 고른 파트만 */
    return sorted(DATA.groups).map(function (g) {
      return { g: g, docs: dfs(docs.filter(function (x) { return x.gid === g.id; })) };
    }).filter(function (x) { return x.docs.length; }).map(covOn).sort(function (a, b) { return koName(a.g, b.g); });   /* #405 ① 업무 가나다순 */
  }
  function findDoc(id) {
    var any = id && pubDocs().filter(function (x) { return x.id === id; })[0]; if (any && curTeam() !== ALL && any.team !== curTeam()) ST.team = any.team;   /* 다른 파트 업무 주소로 바로 들어오면 그 파트로 */
    if (/^w-/.test(id || "") && curTeam() !== ALL && !treeTeam(curTeam()).some(function (x) { return x.cov.id === id; })) { var gx = pubDocs().filter(function (x) { return wcId(x.gid) === id; })[0]; if (gx) ST.team = gx.team; }
    var t = tree();
    for (var c0 = 0; c0 < t.length; c0++) if (t[c0].cov.id === id) return { g: t[c0].g, doc: t[c0].cov };
    for (var i = 0; i < t.length; i++) for (var j = 0; j < t[i].docs.length; j++) if (t[i].docs[j].id === id) return { g: t[i].g, doc: t[i].docs[j] };
    return t.length ? { g: t[0].g, doc: t[0].cov } : null;
  }
  function teamOf(doc) { return (DATA.teams || []).filter(function (t) { return t.id === doc.team; })[0] || {}; }
  function url(id) { return H.root + "onboarding/" + (id ? encodeURIComponent(id) + "/" : ""); }
  function mobile() { return w.innerWidth < 1024; }   /* #452 휴대폰(< 768) · 태블릿(768 ~ 1023)은 새 모바일 화면, 1024 이상(가로 태블릿 포함)은 PC 그대로 */
  function rm() { return !!H.reduce; }
  function later(fn, ms) { return setTimeout(fn, rm() ? 0 : ms); }

  var INIT = false;
  function render(r) {
    var app = d.getElementById("app");
    if (!H.isAdm()) { bootOff(); leave(); return H.menuUrl("all"); }   /* #336 관리자에게만(index.html이 먼저 전체 강의로 보냄) */
    var boot = d.documentElement.classList.contains("ob-boot"), pos = boot && r.id ? posGet(r.id) : null;   /* #435 새로고침 · 주소로 바로 열기 */
    if (!ON) d.documentElement.style.setProperty("--sbw", Math.max(0, w.innerWidth - d.documentElement.clientWidth) + "px");   /* #531 ③ 스크롤 막대 자리가 없어져도 메뉴 캡슐은 다른 메뉴와 같은 자리(그 폭의 반만큼 왼쪽) */
    d.body.classList.add("ob-on");
    var box = d.getElementById("obView"); if (box && box.classList.contains("leave")) { box.remove(); box = null; }
    var fresh = !box;
    if (!box) { app.innerHTML = ""; box = d.createElement("div"); box.id = "obView"; box.className = "ob mo"; d.body.appendChild(box); }   /* #374 ① #app 안이면 #app에 transform이 걸린 동안 좁은 상자에 갇혀 보임 → body에 */
    if (fresh || !ON) { INTRO = true; ST.pct = PCT0; }   /* #528 · 12-23 사용자 '기본 110%' 새로 들어올 때 PCT0(화면이 좁으면 그 화면 최대 — pctNow가 자름) */
    if (fresh && !boot && !d.body.classList.contains("ob-pv") && INIT) { ST.open = {}; ST.auto = {}; ST.q = ""; if (r.id) r = { ob: true, id: "" }; }   /* #439 ④ ⑤ 다른 메뉴 · 뒤로/앞으로 가기로 들어오면 늘 첫 화면(표지) — 보던 쪽 · 확대 · 펼친 메뉴 기억 안 함(새로고침 · 주소로 바로 열기는 #435) */
    INIT = true;   /* 이 페이지에서 처음 그리는 온보딩북(주소로 바로 열기 · 로그인 직후)은 주소 그대로 */
    if (boot && r.id) { INTRO = false; NOINTRO = true; if (pos && pos.pct && !mobile()) ST.pct = pos.pct; }   /* #435 ④ 큰 움직임 없이 — 보던 확대 그대로 */
    ST.big = bigNow();   /* 온보딩북에 들어온 순간 한 번만 차례 등장(#316 ①) */
    if (mobile()) {   /* #452 휴대폰 · 태블릿 */
      cvHide(); CV.want = false; enter();
      var mGo = function () { mShow(r.id || "", fresh || !box.querySelector("#mfHome"), boot, pos); if (boot) bootOff(); };
      if (!DATA) { if (!box.querySelector("#mfHome")) box.innerHTML = '<div class="ob-empty"><span>불러오는 중…</span></div>'; load().then(function () { if (ON && mobile()) mGo(); }); } else mGo();
      return url(r.id || "");
    }
    if (box.classList.contains("mf")) { box.className = "ob mo"; box.innerHTML = ""; d.body.classList.remove("ob-mf"); MV.el = null; }
    /* 뒤로 · 앞으로 가기로 다른 업무 → 화면을 다시 만들지 않고 업무만 바꿈 */
    if (!fresh && DATA && ON && !mobile() && r.id && r.id !== ST.id && d.getElementById("obVp")) { switchDoc(r.id); return url(r.id); }
    if (!fresh && ON && CV.on && !CV.leaving && !r.id && !mobile()) return url();   /* 첫 화면에서 [온보딩북]을 또 누름 — 그대로 */
    /* #411 읽는 중 메뉴 [온보딩북]을 다시 누름 → 그 탭에서 원이 퍼지며 첫 화면 */
    if (!fresh && DATA && ON && !mobile() && !r.id && d.getElementById("obVp")) { if (!CV.on) cvShow(obTab()); return url(); }
    if (mobile()) box.classList.toggle("ob-m-page", !!r.id);
    var pre = !!(CV.pre && CV.on && CV.el && CV.el.isConnected); CV.pre = false;
    CV.want = cvWant(r);
    if (!pre || !CV.want) cvHide();
    box.classList.remove("ob-cvon", "ob-cvlv");
    if (CV.want) NOINTRO = true;   /* 읽기 화면 차례 등장은 첫 화면 뒤에서 하지 않음 */
    var cvAfter = function () {
      if (!CV.want || !ON) return;
      if (CALMN) { cvCalm(); return; }
      if (pre && CV.el) { cvFill(); box.classList.add("ob-cvon"); cvPreDraw(); return; }   /* 누르는 순간 이미 열린 첫 화면 — 뒤 장만 채움 */
      cvGet(); cvFill(); if (!CV.el) return; cvPreDraw(); cvOpen(cvPt(obTab()), true);
    };
    enter();
    CV.lazy = null;
    var drawIt = function () { if (CV.want) { CV.lazy = r.id || ""; box.innerHTML = ""; } else { if (boot) { box.classList.add("ob-notr"); setTimeout(function () { box.classList.remove("ob-notr"); }, 400); } draw(r.id); if (boot) posPut(pos); else if (r.id && ST.big && !mobile()) posPut(null); }   /* #545 ⑤ 들어올 때 크게 보기(#528)라 미리 보기 · 주소로 연 업무가 맨 첫 업무 쪽에 서 있던 것 고침 */   /* #435 처음 자리에서 미끄러져 오지 않게 */ if (boot) { bootOff(); if (r.id && !rm() && box.animate) Array.prototype.forEach.call(box.children, function (x) { x.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, easing: "ease-out" }); }); } };   /* #435 ④ 쪽 · 메뉴 · 카드 0.25초 투명 → 보임만 */   /* 첫 화면이면 읽기 화면은 [시작하기] 때 그림 — 첫 화면 움직이는 동안 무거운 일 없음 */
    if (!DATA) { box.innerHTML = '<div class="ob-empty"><span>불러오는 중…</span></div>'; load().then(function () { if (ON) { drawIt(); cvAfter(); } }); }
    else { drawIt(); cvAfter(); }
    return url(r.id || (mobile() || CV.want ? "" : ST.id));
  }
  /* #435 새로고침해도 보던 업무 · 쪽 · 확대 그대로 — 이 탭에서만(sessionStorage) */
  function bootOff() { d.documentElement.classList.remove("ob-boot"); }
  function pvIn() { return d.documentElement.classList.contains("obpv"); }   /* #560 A 관리자 미리 보기 창은 이 탭의 보던 자리(ob-pos)를 읽지도 쓰지도 않음 — 늘 110%부터 */
  function posGet(id) { if (pvIn()) return null; try { var p = JSON.parse(sessionStorage.getItem("ob-pos") || "null"); return p && p.id === id ? p : null; } catch (e) { return null; } }
  function posSave() {
    if (!ON || !ST.id || CV.on || pvIn() || !d.getElementById("obVp") && !d.getElementById("mfVp")) return;
    var p = { id: ST.id, pct: ST.pct };
    if (mobile()) { if (!mOn() || !MV.rd) return; var mv = mVp(); p.y = Math.round(mv.scrollTop); p.x = Math.round(mv.scrollLeft); p.zi = MV.zi; p.fp = MV.fitP; }
    else if (ST.big && BIG.slots[BIG.idx]) { p.pg = BIG.slots[BIG.idx].pg; p.fr = +bigFrac().toFixed(4); }
    else p.pg = ST.cur;
    try { sessionStorage.setItem("ob-pos", JSON.stringify(p)); } catch (e) {}
  }
  w.addEventListener("pagehide", posSave);
  function posPut(p) {
    if (mobile()) { if (p && p.y && d.getElementById("obMp")) w.scrollTo(0, p.y); return; }
    var vp = d.getElementById("obVp"); if (!vp) return;
    if (ST.big) {
      var i = p ? BIG.slots.findIndex(function (s0) { return s0.id === p.id && s0.pg === p.pg; }) : -1;
      if (i > -1) { bigTo(i, true, p.fr); return; }
      var el = vp.children[BIG.idx]; if (el) { vp.scrollTop = Math.max(0, el.offsetTop - 10); bigTrack(); }   /* 저장된 자리가 없으면 그 업무 1쪽 */
    } else if (p && p.pg) go(p.pg, true);
  }
  function draw(id) {
    var box = d.getElementById("obView"); if (!box) return;
    var t = tree(), hid = hiddenDoc(id), f = hid ? null : findDoc(id);
    if (f) ST.id = f.doc.id;
    if (f && id && !ST.q && !ST.open[f.g.id]) { ST.open[f.g.id] = true; ST.auto[f.g.id] = true; }   /* #551 ⑥ 주소 · 미리 보기로 바로 연 업무는 펴진 채(움직임 없이) */
    var nDocs = t.reduce(function (n, x) { return n + x.docs.length; }, 0);
    var ct = curTeam() === ALL ? { name: "전체" } : (DATA.teams || []).filter(function (z) { return z.id === curTeam(); })[0] || {};
    var side = '<aside class="ob-side"><div class="ob-sideT"><div class="ob-ttl"><b' + (mobile() ? '' : ' class="oc-home" title="온보딩북 첫 화면"') + '>온보딩북</b><span class="ob-chip ob-test">테스트 중</span></div>' +
      '<div class="ob-psw"><button type="button" class="ob-psel" data-obpsel aria-haspopup="listbox" aria-expanded="false"><span class="pi">' + svg(TEAM_IC, 18, 2.2) + '</span><span class="pn">' + esc(ct.name || "파트") + '</span><span class="cv">' + svg('<path d="M6 9l6 6 6-6"/>', 16, 2.6) + '</span></button></div>' +
      '<label class="ob-srch">' + svg('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>', 18, 2.3) + '<input type="search" id="obQ" placeholder="업무 검색" autocomplete="off" value="' + esc(ST.q) + '" aria-label="업무 검색"></label>' +
      (mobile() ? '' : '<div class="ob-fold"><button type="button" data-obfold="0">' + svg('<path d="M6 15l6-6 6 6"/>', 13, 2.6) + '<span class="fx">모두 접기</span></button><button type="button" data-obfold="1">' + svg('<path d="M6 9l6 6 6-6"/>', 13, 2.6) + '<span class="fx">모두 펴기</span></button></div>') +   /* #426 B */
      '</div><div class="ob-scroll"><nav class="ob-tree" id="obTree" aria-label="업무"></nav></div></aside>';
    var intro = INTRO && !rm() && !NOINTRO; INTRO = false; NOINTRO = false;
    box.classList.remove("ob-intro", "ob-mintro"); void box.offsetWidth;
    var mpage = mobile() && box.classList.contains("ob-m-page");
    if (intro) box.classList.add(mpage ? "ob-mintro" : "ob-intro");
    clearTimeout(box._it); box._it = setTimeout(function () { box.classList.remove("ob-intro", "ob-mintro"); }, 2200);
    if (!nDocs || hid) {
      box.innerHTML = side + (hid ? '<div class="ob-empty"><span class="ei">' + svg('<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>', 30, 2) + '</span><b>볼 수 없는 업무예요.</b><span>이 업무는 볼 수 있는 파트가 아니에요.</span></div>'   /* #438 ⑦ */
        : '<div class="ob-empty"><span class="ei">' + svg(ICON.doc, 30, 2) + '</span><b>아직 올라온 업무가 없어요</b><span>업무가 올라오면 여기서 볼 수 있어요.</span></div>');
      drawTree(); return;
    }
    box.innerHTML = side + '<div class="ob-vp" id="obVp" tabindex="-1"></div><div class="ob-info" id="obInfo"></div><div class="ob-rail" id="obRail"></div><div class="ob-mp" id="obMp"></div>' + (mobile() ? '' : zcHtml());
    tfOpen(f.doc.id); drawTree(); drawDoc(f); if (id && !mobile()) menuShow(true);
  }
  /* #506 · #546 세부 업무 줄(PC 메뉴 · 휴대폰 목록 · 서랍 같은 모양) — 선 · 긴 번호 없이 단계마다 16 들여쓰기 · 하위가 있는 줄만 오른쪽 끝에 접기 화살표.
     처음엔 1단계까지만(지금 보는 줄까지의 길만 펴 둠) · 번호는 1단계만 · 찾는 중에는 맞는 줄만 납작하게 */
  var TOPEN = {};
  function subHtml(docs, q, gm, idx) {
    var flat = !!q && !gm, rows = treeRows(docs, null, flat), way = {}; for (var c0 = docs.filter(function (z) { return z.id === ST.id; })[0], z0 = c0 && upOf(c0); z0; z0 = upOf(z0)) way[z0.id] = 1;   /* #553 ② 지금 업무까지의 길 */
    return rows.map(function (m) {
      var dd = m.x, z = m.up, hid = false, op = !!q || !!TOPEN[dd.id]; while (z) { if (!q && !TOPEN[z.x.id]) hid = true; z = z.up; }
      return '<li data-t="' + esc(dd.id) + '" data-up="' + esc(m.pid) + '"' + (hid ? ' class="fh"' : '') + ' style="--L:' + m.lv + '">' +
        '<a class="ob-si' + (m.lv > 1 ? ' k' : '') + (m.kids ? ' hk' : '') + (offOf(dd) ? ' pv' : '') + (way[dd.id] ? ' way' : '') + '" href="' + url(dd.id) + '" data-ob="' + esc(dd.id) + '" title="' + esc(dd.title) + '" aria-current="' + (dd.id === ST.id) + '"' + (idx ? ' style="--i:' + idx() + '"' : '') + '>' + (upOf(dd) ? '' : '<span class="no">' + noTxt(dd) + '</span>') + '<span class="nm">' + (m.pre ? '<span class="ob-pup">' + esc(m.pre) + ' ›</span>' : '') + mk(dd.title, gm ? "" : q) + '</span>' + pvTag(dd) + '</a>' +
        (m.kids ? '<button type="button" class="ob-tf" data-obtf="' + esc(dd.id) + '" aria-expanded="' + op + '" aria-label="' + esc(dd.title) + ' 하위 업무">' + svg('<path d="M6 9l6 6 6-6"/>', 16, 2.4) + '</button>' : '') + '</li>';
    }).join("");
  }
  /* 접기 상태에 맞춰 줄 보이기 · 숨기기(다시 그리지 않음) — 새로 보이는 줄만 살짝 나타남(투명 · 위치만) */
  function tfSync(root, anim) {
    if (!root || ST.q.trim()) return;
    Array.prototype.forEach.call(root.querySelectorAll(".ob-sub"), function (ul) {
      var par = {}, n = 0; Array.prototype.forEach.call(ul.children, function (li) { par[li.dataset.t] = li.dataset.up; });
      Array.prototype.forEach.call(ul.children, function (li) {
        var z = li.dataset.up, hid = false, g = 0; while (z && g++ < 9) { if (!TOPEN[z]) hid = true; z = par[z]; }
        var was = li.classList.contains("fh"); li.classList.toggle("fh", hid);
        if (was && !hid && anim && !rm() && li.animate) li.animate([{ opacity: 0, transform: "translateY(-6px)" }, { opacity: 1, transform: "none" }], { duration: 220, delay: Math.min(n++, 10) * 16, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" });
        var b = li.querySelector(".ob-tf"); if (b) b.setAttribute("aria-expanded", !!TOPEN[li.dataset.t]);
      });
    });
  }
  function ghSync(gid) { Array.prototype.forEach.call(d.querySelectorAll("#obView .ob-gh"), function (x) { var g = x.parentNode.dataset.g; x.classList.toggle("cur", g === gid); x.classList.toggle("sel", ST.id === wcId(g)); }); }   /* #557 표지를 보는 중 = 업무 줄 안쪽 테두리 */
  function waySync() { var way = {}, c0 = (DATA && DATA.docs || []).filter(function (z) { return z && z.id === ST.id; })[0]; for (var z0 = c0 && upOf(c0); z0; z0 = upOf(z0)) way[z0.id] = 1; Array.prototype.forEach.call(d.querySelectorAll("#obView .ob-sub .ob-si"), function (x) { x.classList.toggle("way", !!way[x.dataset.ob]); }); }   /* #553 ② */
  function tfRoots(anim) { Array.prototype.forEach.call(d.querySelectorAll("#obView .ob-tree"), function (r) { tfSync(r, anim); }); }
  function tfToggle(btn) { var id = btn.dataset.obtf; if (TOPEN[id]) delete TOPEN[id]; else TOPEN[id] = 1; tfRoots(true); placeInd(false); }
  function tfAll(on) { TOPEN = {}; if (on) (DATA && DATA.docs || []).forEach(function (x) { if (x) TOPEN[x.id] = 1; }); tfRoots(false); }   /* 모두 펴기 · 모두 접기 */
  function tfOpen(id) {   /* 지금 업무가 접힌 하위에 있으면 위 업무를 펼침 */
    var x = (DATA && DATA.docs || []).filter(function (z) { return z && z.id === id; })[0], hit = false; if (!x || !x.parent) return;
    chainOf(x).forEach(function (z) { if (!TOPEN[z.id]) { TOPEN[z.id] = 1; hit = true; } }); if (hit) tfRoots(false);
  }
  function drawTree() {
    var nav = d.getElementById("obTree"); if (!nav) return;
    var q = ST.q.trim().toLowerCase(), t = tree(), html = "", hit = 0, k = 0, all = curTeam() === ALL, lastT = null;
    t.forEach(function (x) {
      var gm = q && x.g.name.toLowerCase().indexOf(q) > -1;
      var docs = q && !gm ? x.docs.filter(function (dd) { return dd.title.toLowerCase().indexOf(q) > -1; }) : x.docs;
      if (!docs.length) return; hit += docs.length;
      var open = q ? true : !!ST.open[x.g.id], sel = ST.id === x.cov.id, cur = sel || docs.some(function (dd) { return dd.id === ST.id; });
      html += '<div class="ob-grp" data-g="' + esc(x.g.id) + '" data-open="' + open + '"><button type="button" class="ob-gh' + (cur ? ' cur' : '') + (sel ? ' sel' : '') + '" aria-expanded="' + open + '" title="' + esc(x.g.name) + ' 표지 보기" style="--i:' + (k++) + '"><span class="gn">' + mk(x.g.name, gm ? q : "") + '</span><span class="gc">' + docs.length + '</span><span class="cv" title="접기 · 펴기">' + svg('<path d="M6 9l6 6 6-6"/>', 16, 2.4) + '</span></button>' +
        '<ul class="ob-sub">' + subHtml(docs, q, gm, function () { return open ? k++ : k; }) + '</ul></div>';
    });
    nav.innerHTML = '<div class="ob-ind" aria-hidden="true"></div>' + (hit ? html : (q ? '<div class="ob-nomatch"><b>찾는 업무가 없어요</b><span>다른 단어로 검색해 보세요.</span><button type="button" class="ob-btn ob-b2" data-obclr>검색어 지우기</button></div>' : ''));
    placeInd(true);
  }
  /* 업무 줄 펼치기 · 접기 — #324 ⑤ 높이 0 ↔ 내용 0.32초 · 줄 차례 30ms · 화살표 0.26초(CSS) · 고른 판도 같이 따라감 */
  var GA = {};   /* #577 지금 펴지거나 접히는 중인 업무 — 다른 업무를 펼 때 '다 끝난 뒤 자리'를 셈하는 데 씀 */
  function grpSet(gid, open, still, cur) {   /* still = 목록을 굴리지 않음([모두 펴기] · [모두 접기]) · cur = 읽다가 저절로 펴질 때(지금 보는 줄이 안 보이게 되면 굴리지 않고 menuShow에 맡김) */
    var grp = d.querySelector('#obTree .ob-grp[data-g="' + gid + '"]'), a = grp && grp.querySelector(".ob-gh"), sub = grp && grp.querySelector(".ob-sub"); if (!grp) return;
    if ((a.getAttribute("aria-expanded") === "true") === open) return;
    ST.open[gid] = open; a.setAttribute("aria-expanded", open);
    if (rm() || !sub || !sub.animate) { grp.dataset.open = open; placeInd(false); if (open && !still && sub) revealGrp(grp, a, sub, null, null, cur); return; }
    /* #575 ② 움직이던 중에 다시 누르면 지금 보이는 높이에서 이어감(끝 자리로 건너뛰었다가 다시 시작하지 않음) */
    var was = sub.getAnimations ? sub.getAnimations() : [], mid = was.length > 0, hNow = mid ? sub.getBoundingClientRect().height : 0, cs = mid ? getComputedStyle(sub) : null, mbNow = mid ? cs.marginBottom : "0px", opNow = mid ? cs.opacity : 1;
    was.forEach(function (x) { x.cancel(); });
    var an;
    if (open) {
      grp.dataset.open = true; grp.classList.add("anim");
      Array.prototype.forEach.call(sub.children, function (li, j) { li.style.setProperty("--j", j); });
      var h = sub.offsetHeight; sub.style.overflow = "hidden";
      GA[gid] = { open: true, full: grp.getBoundingClientRect().height };
      an = sub.animate([{ height: hNow + "px", marginBottom: mbNow, opacity: opNow }, { height: h + "px", opacity: 1 }], { duration: 320, easing: "cubic-bezier(.16,1,.3,1)" });
      an.onfinish = function () { delete GA[gid]; sub.style.overflow = ""; grp.classList.remove("anim"); placeInd(false); };
      if (!still) revealGrp(grp, a, sub, an, h, cur);
    } else {
      grp.classList.remove("anim"); sub.style.overflow = "hidden";
      GA[gid] = { open: false };
      an = sub.animate([{ height: (mid ? hNow : sub.offsetHeight) + "px", opacity: opNow }, { height: "0px", marginBottom: "0px", opacity: 0 }], { duration: 320, easing: "cubic-bezier(.16,1,.3,1)" });
      an.onfinish = function () { delete GA[gid]; if (a.getAttribute("aria-expanded") !== "true") grp.dataset.open = false; sub.style.overflow = ""; placeInd(false); };
    }
    an.oncancel = function () { if (GA[gid] && GA[gid].an === an) delete GA[gid]; }; if (GA[gid]) GA[gid].an = an;
    var t0 = performance.now(); (function follow() { placeInd(false); if (performance.now() - t0 < 340) requestAnimationFrame(follow); })();
  }
  /* #577 ① 펴진 업무 줄 + 하위 업무 전체가 메뉴 안에 보이게 — 자리는 '다 펴진 뒤'로 셈(위에서 같이 접히거나 펴지는 업무가 있으면 그만큼 더하고 뺌) */
  function revealGrp(grp, a, sub, an, h, cur) {
    var sc = d.querySelector("#obView .ob-scroll"); if (!sc || mobile()) return;
    var adj = 0;
    Array.prototype.some.call(d.querySelectorAll("#obTree .ob-grp"), function (g) {
      if (g === grp) return true; var z = GA[g.dataset.g]; if (!z) return false;
      var gh = g.getBoundingClientRect().height, ah = (g.querySelector(".ob-gh") || g).getBoundingClientRect().height;
      adj += z.open ? Math.max(0, z.full - gh) : -Math.max(0, gh - ah); return false;
    });
    var r = a.getBoundingClientRect(), gTop = r.top + adj, mt = parseFloat(getComputedStyle(sub).marginTop) || 0, gBot = gTop + r.height + mt + (h == null ? sub.offsetHeight : h);
    if (cur) {   /* 읽다가 넘어온 업무가 칸보다 길고 지금 보는 줄이 아래쪽이면(위로 읽어 올라온 경우) 업무 줄을 맨 위로 올리면 그 줄이 안 보임 → 예전처럼 지금 줄을 38% 자리로(menuShow) */
      var row = sub.querySelector('.ob-si[aria-current="true"]'), b = sc.getBoundingClientRect(), top = b.top + sc.clientTop + 8, bot = b.top + sc.clientTop + sc.clientHeight - 12;
      var dy = gTop < top ? gTop - top : gBot > bot ? Math.min(gBot - bot, gTop - top) : 0;
      if (row) { var q = row.getBoundingClientRect(), y = gTop + (q.top - r.top) - dy; if (y < top || y + q.height > bot) return; }
    }
    w.OBP.reveal(sc, gTop, gBot, an, 320);
  }
  /* #408 ① 이어 읽기로 들어간 업무가 접혀 있으면 저절로 펼치고, 떠날 때 저절로 펼친 것만 다시 접음 */
  function menuFollow(gid, prevGid) {
    tfOpen(ST.id);
    Array.prototype.forEach.call(d.querySelectorAll(".ob-si"), function (x) { x.setAttribute("aria-current", x.dataset.ob === ST.id); });
    ghSync(gid); waySync();
    /* #447 ① 다른 큰 업무로 넘어가면 바로 전에 보던 큰 업무만 접고 새 큰 업무를 펼침(사람이 직접 펼친 다른 업무는 그대로) · 같은 큰 업무 안에선 아무것도 안 함 */
    var bigChg = !!prevGid && prevGid !== gid;
    if (bigChg && ST.open[prevGid] && !ST.q) { delete ST.auto[prevGid]; grpSet(prevGid, false); }
    if (!ST.open[gid] && !ST.q) { ST.auto[gid] = true; grpSet(gid, true, false, true); }
    placeInd(false);
    if (bigChg) setTimeout(menuShow, rm() ? 0 : 340);   /* ② 메뉴 스크롤은 큰 업무가 바뀔 때만 */
  }
  /* 고른 업무 표시(#316 ③): 줄마다 바탕을 껐다 켜지 않고, 판 하나가 옮겨 감 */
  /* ---------- #575 배치 값(left · top · 폭 · 높이)은 시간에 따라 바꾸지 않음 ----------
     배치는 한 번에 바꾸고, 바꾸기 전에 화면에 보이던 자리 → 새 자리를 transform으로 이음(길이 · 곡선은 예전 그대로).
     움직이는 중에 또 바뀌면 지금 보이는 자리에서 이어감 — 멈추기(cancel) 전에 자리를 먼저 읽음 */
  var FLA = w.WeakMap ? new WeakMap() : null, FEZ = "cubic-bezier(.16,1,.3,1)";
  function flipRun(el, fn, ms, sc, skip) {
    if (!el || skip || !el.animate || !FLA || rm() || !el.offsetParent) { var o0 = el && FLA && FLA.get(el); if (o0) o0.cancel(); fn(); return; }
    var a = el.getBoundingClientRect(), old = FLA.get(el); if (old) old.cancel();
    fn();
    var b = el.getBoundingClientRect(), dx = sc === "y" ? 0 : a.left - b.left, dy = a.top - b.top, sx = sc === true && b.width ? a.width / b.width : 1, sy = sc && b.height ? a.height / b.height : 1;   /* sc "y" = 세로 자리 · 높이만(가로는 예전처럼 바로) */
    if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5 && Math.abs(sx - 1) < 0.004 && Math.abs(sy - 1) < 0.004) return;
    var an = el.animate([{ transformOrigin: "0 0", transform: "translate(" + dx + "px," + dy + "px) scale(" + sx + "," + sy + ")" }, { transformOrigin: "0 0", transform: "translate(0px,0px) scale(1,1)" }], { duration: ms, easing: FEZ });
    FLA.set(el, an); an.onfinish = an.oncancel = function () { if (FLA.get(el) === an) FLA.delete(el); };
  }
  /* 메뉴 폭(320 · 260 · 216): 폭은 한 번에 바꾸고 '끝 선'만 움직임 — 좁아질 땐 메뉴 색 띠가 메뉴 밑으로 밀려 들어가고, 넓어질 땐 바탕색 띠가 줄어듦(단색 띠라 늘이고 줄여도 모양이 같음) */
  var SDX = null;
  function sideEdge(box, fn) {
    var side = box && box.querySelector(".ob-side");
    if (!side || !side.animate || rm() || mobile() || !side.offsetParent) { if (SDX) { SDX.an.cancel(); } fn(); return; }
    var e0 = side.getBoundingClientRect().right; if (SDX && SDX.el.isConnected) { var r = SDX.el.getBoundingClientRect(); e0 = SDX.out ? r.right : r.left; }   /* 지금 보이는 끝 선 */
    if (SDX) SDX.an.cancel();
    fn();
    var e1 = side.getBoundingClientRect().right, dd = e0 - e1; if (Math.abs(dd) < 0.5) return;
    var el = d.createElement("i"), out = dd > 0; el.className = "ob-sdx " + (out ? "o" : "c"); el.setAttribute("aria-hidden", "true"); el.style.width = Math.abs(dd) + "px";
    if (out) { el.style.left = e1 + "px"; box.insertBefore(el, side); } else side.appendChild(el);
    var an = el.animate(out ? [{ transform: "translateX(0)" }, { transform: "translateX(" + (-dd) + "px)" }] : [{ transform: "scaleX(1)" }, { transform: "scaleX(0)" }], { duration: 320, easing: FEZ, fill: "forwards" });
    var me = SDX = { el: el, an: an, out: out }; an.onfinish = an.oncancel = function () { el.remove(); if (SDX === me) SDX = null; };
  }
  function placeInd(instant) {
    var nav = d.getElementById("obTree"), ind = nav && nav.querySelector(".ob-ind"); if (!ind) return;
    var a = nav.querySelector('.ob-si[aria-current="true"]');
    if (!a || !a.offsetParent) { ind.style.opacity = 0; return; }
    ind.style.setProperty("--i", a.style.getPropertyValue("--i") || 0);
    /* 자리는 화면 좌표가 아니라 배치 좌표(offset)로 — 줄이 등장 움직임 중이어도 판은 제자리 */
    var top = 0, left = 0, e = a; while (e && e !== nav) { top += e.offsetTop; left += e.offsetLeft; e = e.offsetParent; }
    var was = ind.style.opacity === "1" && ind.dataset.put === "1";
    flipRun(ind, function () { ind.style.opacity = 1; ind.style.transform = ""; ind.style.top = top + "px"; ind.style.height = a.offsetHeight + "px"; ind.style.left = left + "px"; ind.style.width = a.offsetWidth + "px"; ind.dataset.put = "1"; }, 460, "y", instant || !was);   /* #575 높이 · 자리는 한 번에 → transform으로 이음 */
  }
  function mk(s, q) { s = String(s || ""); if (!q) return esc(s); var i = s.toLowerCase().indexOf(q); return i < 0 ? esc(s) : esc(s.slice(0, i)) + '<mark>' + esc(s.slice(i, i + q.length)) + '</mark>' + esc(s.slice(i + q.length)); }
  function metaOf(f) { return { g: f.g, doc: f.doc, team: teamOf(f.doc), total: f.doc.pages.length }; }
  function infoHtml(f, mob) {
    var team = teamOf(f.doc);
    if (isWc(f.doc)) return '<div class="tt wc">' + esc(f.g.name) + '</div><dl class="ob-kv"><dt>담당 파트</dt><dd><span class="ob-tm">' + svg(TEAM_IC, 15, 2.3) + esc(team.name || "—") + '</span></dd><dt>세부 업무</dt><dd>' + f.doc.n + '개</dd><dt>마지막 수정</dt><dd>' + day(f.doc.updated) + '</dd></dl>' + (mob ? '' : infoBtns());   /* #557 A② */
    var ow = ownerHtml(f.doc, "ext");
    return '<div class="ob-ptop"><span class="ob-tm big">' + svg(TEAM_IC, 17, 2.2) + esc(team.name || "—") + '</span></div>' +   /* #405 ⑤ 파트를 맨 위에 크게 */
      '<div class="k1">' + esc(f.g.name) + (offOf(f.doc) ? '' : ' · ' + pubNo(f.doc)) + '</div><div class="tt">' + esc(f.doc.title) + '</div>' + (f.doc.desc ? '<div class="ds">' + esc(f.doc.desc) + '</div>' : '') +
      '<dl class="ob-kv"><dt class="top">담당자</dt><dd class="ob-ows">' + (ow || '<span class="ob-none">아직 정해지지 않았어요</span>') + '</dd><dt>마지막 수정</dt><dd>' + day(f.doc.updated) + '</dd></dl>' +
      (mob ? '' : infoBtns());   /* #414 ④ [크게 보기] · [원래 크기로] 없앰 — 확대 막대로 */
  }
  function infoBtns() { return '<div class="ob-btns"><button type="button" class="ob-btn ob-b2" data-obprint title="인쇄할 범위를 골라 A4로 인쇄">' + svg(ICO.print, 17, 2.3) + '인쇄</button><button type="button" class="ob-btn ob-b2 ob-pdfb" data-obpdf title="인쇄할 범위를 골라 A4 PDF로 받기">' + pdfLabel(false) + '</button></div>'; }
  function pdfLabel(mob) { return svg(ICO.pdf, 17, 2.3) + (mob ? 'PDF' : 'PDF 받기'); }
  function pagesHtml(f, k, css) {
    var meta = metaOf(f), out = [];
    for (var i = 0; i < f.doc.pages.length; i++) out.push('<div class="ob-sw" style="width:' + (PW * k) + 'px;height:' + (PH * k) + 'px;' + (css || "") + '">' + pageHtml(meta, i, { root: H.root }).replace('class="ob-page"', 'class="ob-page" style="transform:scale(' + k + ')"') + '</div>');
    return out;
  }
  function wrapAll(root, f) { Array.prototype.slice.call(root.querySelectorAll(".ob-page")).forEach(function (el) { wrap(el, f.doc.pages[+el.dataset.pg]); }); }
  /* PC 배치: k = (화면 높이 − 32) ÷ 1123, 가운데 칸 = 왼쪽 목록(320) ~ 담당 카드(272 · 오른쪽 24) 사이 */
  /* #377 ③ 메뉴 줄이 늘 보이니까 쪽은 메뉴 줄(66) 아래 칸 가운데 — 쪽 높이 = 화면 − 66 − 32 */
  function barH() { var b = d.querySelector(".bar"); var h = b ? Math.round(b.offsetHeight) : 66; return h > 20 && h < 140 ? h : 66; }
  function geo() {
    /* #420 화면 오른쪽 끝 96px 줄 = 쪽 점 · 확대 막대 자리(늘 같은 자리) · 카드는 그 왼쪽(카드 오른쪽 끝 = 화면 − 96) · 쪽은 메뉴와 카드 사이 가운데(사이 24) */
    var TB = barH(), W = w.innerWidth, Hh = w.innerHeight - TB, cardL = W - 24 - 272, room = cardL - 24 - 84 - 348;
    if (ST.big) {   /* #414 ② · #420 ③ 이어 보기: 쪽이 들어갈 때까지 메뉴 · 카드가 작아짐 — [320 · 272] → [260 · 272] → [260 · 236] → [216 · 236]까지(카드는 안 숨김) */
      var wpx = PW * pctNow() / 100, o, L, R, i;
      for (i = 0; i < ZOP.length; i++) { o = ZOP[i]; L = o[0] + 28; R = W - RC - o[1] - 24; if (wpx <= R - L) break; }
      if (i === ZOP.length) { o = ZOP[ZOP.length - 1]; L = o[0] + 28; R = W - RC - o[1] - 24; }   /* #424 ③ R = 카드 왼쪽 − 24 − 84(쪽 점 자리) */
      var bl = wpx <= R - L ? L + (R - L - wpx) / 2 : L;
      return { W: W, H: Hh, TB: TB, k: wpx / PW, pw: wpx, ph: PH * wpx / PW, left: bl, side: o[0], card: o[1], cardL: W - 24 - o[1], rail: Math.min(W - 62, bl + wpx + 24) };
    }
    var k = Math.min((Hh - 32) / PH, room / PW);
    var pw = PW * k, left = 320 + Math.max(24, (cardL - 320 - pw) / 2);
    return { W: W, H: Hh, TB: TB, k: k, pw: pw, ph: PH * k, left: left, side: 320, card: 272, cardL: cardL, rail: Math.min(W - 62, left + pw + 24) };
  }
  /* #414 · #416 확대 = A4 실제 크기(794px) 대비 % — 쪽 맞춤(한 쪽씩) · 폭 맞춤(처음) · 50 ~ 최대(메뉴 216 · 카드 숨김일 때 남은 칸, 200까지) */
  var PCT0 = 110;   /* 온보딩북 처음 확대(#528 117 → 12-23 사용자 110) */
  var RC = 84 + 24, ZOP = [[320, 272], [260, 272], [216, 272]];   /* #446 카드 · 막대는 늘 272 — 크게 키울 땐 메뉴만 줄임 */   /* #424 ③ 카드 오른쪽 끝 = 화면 − 24 · 쪽 점 자리 84 · #420 ③ 카드 안 숨김 */
  function pctP() { var TB = barH(), W = w.innerWidth, Hh = w.innerHeight - TB, room = W - RC - 272 - 24 - 348; return Math.min((Hh - 32) / PH, room / PW) * 100; }
  function pctW() { return Math.max(50, Math.floor((w.innerWidth - RC - 272 - 24 - (320 + 28)) / PW * 100)); }   /* #424 1440 ≈ 86% */
  function pctMax() { return Math.max(Math.ceil(pctP()), Math.min(200, Math.floor((w.innerWidth - RC - 272 - 24 - (216 + 28)) / PW * 100))); }   /* #446 1440 = 99% */
  function pctNow() { var p = ST.pct === "p" ? pctP() : ST.pct === "w" ? pctW() : (+ST.pct || pctW()); return Math.min(pctMax(), Math.max(pctP(), p)); }
  function bigNow() { return !mobile(); }   /* #425 ① 한 쪽씩 넘기기 없앰 — PC는 모든 확대에서 이어 붙인 보통 스크롤(한 쪽 맞춤은 크기일 뿐) */
  function zcHtml() {
    var b = function (cls, title, aria, ic, em) { return '<button type="button" class="zb3 ' + cls + '" data-zc="' + cls + '" title="' + title + '" aria-label="' + aria + '">' + ic + (em ? '<em>' + em + '</em>' : '') + '</button>'; };
    return '<div class="ob-zc" id="obZc" role="toolbar" aria-label="확대">' + b("zdn", "작게 (Ctrl + -)", "작게", svg('<path d="M5 12h14"/>', 16, 2.8)) +
      '<label class="zn" title="숫자를 치고 Enter"><input type="number" id="obZn" min="' + Math.round(pctP()) + '" max="' + pctMax() + '" step="10" value="90" aria-label="확대 %"><span>%</span></label>' +
      b("zup", "크게 (Ctrl + +)", "크게", svg('<path d="M5 12h14M12 5v14"/>', 16, 2.8)) +   /* #445 두 줄: [−] [n %] [+] / [확대] [쪽맞춤] */
      b("zw", "확대 — 메뉴와 카드 사이를 꽉 채워 보기", "확대", svg(ICO.zoom, 17, 2.3), "확대") + b("zp", "쪽맞춤 — 한 쪽이 화면에 다 들어오게", "쪽맞춤", svg('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', 17, 2.3), "쪽맞춤") + '</div>';
  }
  function zcSync() {   /* 숫자 · 지금 상태 — 자리는 #420 ① 오른쪽 끝 줄에 고정(CSS right:20px · bottom:20px) */
    var zc = d.getElementById("obZc"); if (!zc) return;
    var p = Math.round(pctNow()), inp = d.getElementById("obZn");
    if (inp && d.activeElement !== inp) inp.value = p;
    if (inp) { inp.min = Math.round(pctP()); inp.max = pctMax(); }
    zc.querySelector(".zp").classList.toggle("on", p <= Math.ceil(pctP()));
    zc.querySelector(".zw").classList.toggle("on", p === Math.min(pctMax(), pctW()));
    zc.querySelector(".zdn").disabled = p <= Math.ceil(pctP()); zc.querySelector(".zup").disabled = p >= pctMax();
    zcPlace();
  }
  /* #424 ① 확대 막대 = 오른쪽 카드 바로 밑(12px) · 가로 · 카드와 같은 폭 · 카드 높이가 바뀌면 0.32초 따라감 */
  function zcPlace() {
    var zc = d.getElementById("obZc"), info = d.getElementById("obInfo"); if (!zc || !info || mobile()) return;
    var cw = 272, was = zc.dataset.put === "1";
    flipRun(zc, function () { zc.style.width = cw + "px";   /* #446 늘 272 */
      zc.style.left = (w.innerWidth - 24 - cw) + "px"; zc.style.top = Math.round(info.offsetTop + info.offsetHeight + 12) + "px"; zc.dataset.put = "1"; }, 320, false, !was);   /* #575 */
  }
  function drawDoc(f) {
    if (!f) return;
    ST.cur = 0;
    var info = d.getElementById("obInfo"), vp = d.getElementById("obVp"), rail = d.getElementById("obRail"), mp = d.getElementById("obMp");
    if (mobile()) {
      if (!mp) return;
      var mk2 = (Math.min(w.innerWidth, d.documentElement.clientWidth) - 24) / PW;
      mp.innerHTML = '<div class="ob-mtop"><button type="button" class="bk" data-obback>' + svg('<path d="M15 5l-7 7 7 7"/>', 20, 2.4) + '업무 목록</button><span class="sp"></span>' +
        '<button type="button" class="ob-btn ob-b2 ob-pdfb" data-obpdf data-mob="1" title="인쇄할 범위를 골라 A4 PDF로 받기">' + pdfLabel(true) + '</button><button type="button" class="ob-btn ob-b2" data-obprint>' + svg(ICO.print, 17, 2.3) + '인쇄</button></div>' +
        '<div class="ob-info ob-mcard">' + infoHtml(f, true) + '</div><div class="ob-mpages">' + pagesHtml(f, mk2).join("") + '</div><div class="ob-mno" id="obMno">1 / ' + f.doc.pages.length + '</div>';
      wrapAll(mp, f); mobileCounter(mp, f.doc.pages.length); fillSite(mp);
      return;
    }
    var g = geo();
    if (ST.big) return drawBig(f, g);
    sideEdge(d.getElementById("obView"), function () { d.getElementById("obView").classList.remove("ob-bigm", "ob-zhi", "sd-m", "sd-s", "if-c", "if-h"); });
    info.innerHTML = infoHtml(f); flipRun(info, function () { info.style.left = g.cardL + "px"; info.style.top = "86px"; }, 320, false, !info.style.top); zcPlace();
    var ps = pagesHtml(f, g.k, "left:" + (g.left - 320) + "px");
    vp.classList.remove("ob-big");
    vp.innerHTML = ps.map(function (p) { return '<div class="ob-slot" style="height:' + g.H + 'px">' + p + '</div>'; }).join("");
    vp.style.top = g.TB + "px"; info.style.top = (g.TB + 20) + "px";
    GLIDE++; VP_H = g.H; vp.scrollTop = 0; wrapAll(vp, f); fillSite(vp);
    markAway(true);
    rail.dataset.n = ""; drawRail(f.doc.pages.length, g, 0); zcSync();
  }
  /* 지금 쪽이 아닌 쪽은 살짝 작게 · 흐리게 물러나 있음(#316 ②) — [크게 보기]에선 안 씀 */
  function markAway(instant) {
    var vp = d.getElementById("obVp"); if (!vp) return;
    if (instant) vp.classList.add("still");
    Array.prototype.forEach.call(vp.children, function (s, j) { s.classList.toggle("away", !ST.big && j !== ST.cur); });
    if (instant) { void vp.offsetWidth; vp.classList.remove("still"); }
  }
  function drawRail(n, g, dir) {
    var rail = d.getElementById("obRail"); if (!rail) return;
    if (n < 2 && !nbr(1) && !nbr(-1)) { rail.hidden = true; rail.innerHTML = ""; rail.dataset.n = ""; return; }
    rail.hidden = false;
    var wcv = /^w-/.test(ST.id);
    if (rail.dataset.n !== String(n)) {
      var dots = ""; for (var i = 0; i < n; i++) dots += '<button type="button" class="ob-dot" data-obdot="' + i + '" aria-label="' + (i + 1) + '쪽"></button>';
      rail.innerHTML = '<button type="button" class="ar" data-obstep="-1" aria-label="앞 쪽">' + svg('<path d="M6 15l6-6 6 6"/>', 18, 2.4) + '</button>' + dots +
        '<button type="button" class="ar" data-obstep="1" aria-label="다음 쪽">' + svg('<path d="M6 9l6 6 6-6"/>', 18, 2.4) + '</button><div class="n">' + (wcv ? '<span>표지</span>' : '<span class="pn"><i>' + (ST.cur + 1) + '</i></span> <span>/ ' + n + '</span>') + '</div>';
      rail.dataset.n = String(n);
    } else if (dir && !wcv) {   /* 쪽 번호 숫자가 아래로 넘기면 아래에서, 위로 넘기면 위에서 굴러 들어옴 */
      rail.querySelector(".pn").innerHTML = '<i class="' + (dir < 0 ? "dn" : "") + '">' + (ST.cur + 1) + '</i>';
    } else { var pi = rail.querySelector(".pn i"); if (pi && pi.textContent !== String(ST.cur + 1)) pi.textContent = String(ST.cur + 1);   /* #405 이전 세부 업무 마지막 쪽으로 바로 */
    }
    var dots = Array.prototype.slice.call(rail.querySelectorAll(".ob-dot")), dch = dots.some(function (b, j) { return (b.getAttribute("aria-current") === "true") !== (j === ST.cur); });
    var setDots = function () { dots.forEach(function (b, j) { b.setAttribute("aria-current", j === ST.cur ? "true" : "false"); }); };
    if (dch && dots.length <= 40 && !rm() && rail.offsetParent && dots[0].animate) {   /* #575 지금 쪽 점(10 → 24): 높이는 한 번에 바꾸고 점마다 예전 자리 · 크기에서 transform으로 */
      var r0 = dots.map(function (b) { return b.getBoundingClientRect(); }); dots.forEach(function (b) { var o = FLA && FLA.get(b); if (o) o.cancel(); });
      setDots();
      dots.forEach(function (b, j) { var r1 = b.getBoundingClientRect(), dy = r0[j].top - r1.top, sy = r1.height ? r0[j].height / r1.height : 1; if (Math.abs(dy) < 0.5 && Math.abs(sy - 1) < 0.01) return;
        var an = b.animate([{ transformOrigin: "50% 0", transform: "translateY(" + dy + "px) scaleY(" + sy + ")" }, { transformOrigin: "50% 0", transform: "translateY(0px) scaleY(1)" }], { duration: 340, easing: FEZ }); if (FLA) { FLA.set(b, an); an.onfinish = an.oncancel = function () { if (FLA.get(b) === an) FLA.delete(b); }; } });
    } else setDots();
    var ar = rail.querySelectorAll(".ar"); ar[0].disabled = !ST.cur && !nbr(-1); ar[1].disabled = ST.cur >= n - 1 && !nbr(1);   /* #405 ④ 맨 처음 · 맨 마지막에서만 꺼짐 */
    flipRun(rail, function () { rail.style.left = Math.round(g.rail) + "px"; rail.style.top = (g.TB || 66) + "px"; }, 320, false, !rail.style.left);   /* #424 ② 쪽 오른쪽 + 24px로 따라감 · 세로는 화면 가운데(CSS bottom:0 · margin:auto 0) · #575 left는 한 번에 → transform으로 */
    if (ST.big) { var bi = BIG.slots.length ? BIG.idx : 0; ar[0].disabled = bi <= 0; ar[1].disabled = bi >= BIG.slots.length - 1; }
  }
  function curDocPages() { var f = findDoc(ST.id); return f ? f.doc.pages.length : 0; }
  /* 쪽 넘김: 브라우저 기본 부드러운 스크롤 대신 0.62초 easeInOutCubic */
  function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function glide(vp, y) {
    var id = ++GLIDE;
    if (rm()) { vp.scrollTop = y; return; }
    var y0 = vp.scrollTop, dy = y - y0, t0 = performance.now();
    vp.classList.add("moving"); clearTimeout(vp._mv); vp._mv = setTimeout(function () { vp.classList.remove("moving"); }, 760);
    (function st(now) {
      if (id !== GLIDE) return;
      var t = Math.min(1, (now - t0) / 620); vp.scrollTop = y0 + dy * ease(t);
      if (t < 1) requestAnimationFrame(st);
    })(t0);
  }
  /* #405 ③ 이어 읽기 — 세부 업무 끝에서 더 내리면 다음 세부 업무(업무 끝이면 다음 업무) 첫 쪽 · 위로는 거꾸로 */
  function flat() { var out = []; tree().forEach(function (x) { out.push({ g: x.g, doc: x.cov }); x.docs.forEach(function (dd) { out.push({ g: x.g, doc: dd }); }); }); return out; }
  function nbr(dir) { var L = flat(), i = -1; L.forEach(function (z, j) { if (z.doc.id === ST.id) i = j; }); return i < 0 ? null : L[i + dir] || null; }
  function go(i, instant) {
    var vp = d.getElementById("obVp"), n = curDocPages(); if (!vp) return;
    if (ST.big) { var ti = BIG.idx + (i - ST.cur); if (ti > BIG.slots.length - 1) { endCard(); return; } if (ti < 0) ti = 0; bigTo(ti); return; }   /* #425 ③ 마지막 쪽에서 더 = '마지막 페이지예요' */
    if (!instant && i > n - 1) { var nx = nbr(1); if (nx) cross(nx, 1); else endCard(); return; }
    if (!instant && i < 0) { var pv = nbr(-1); if (pv) cross(pv, -1); else cvShow(); return; }   /* #411 맨 첫 쪽에서 위로 → 첫 화면 */
    i = Math.max(0, Math.min(n - 1, i)); if (i === ST.cur && !instant) return;
    var dir = i > ST.cur ? 1 : -1; ST.cur = i; barShade();
    if (instant) { GLIDE++; vp.scrollTop = i * VP_H; markAway(true); } else { glide(vp, i * VP_H); markAway(false); }
    drawRail(n, geo(), instant ? 0 : dir);
  }
  function mobileCounter(mp, n) {
    var el = d.getElementById("obMno"), pages = mp.querySelectorAll(".ob-sw");
    if (!w.IntersectionObserver || !el) return;
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) el.textContent = (Array.prototype.indexOf.call(pages, e.target) + 1) + " / " + n; }); }, { rootMargin: "-45% 0px -45% 0px" });
    Array.prototype.forEach.call(pages, function (p) { io.observe(p); });
  }
  /* 업무 바꿈(#316 ④): 지금 쪽 · 담당 카드가 0.2초에 위로 흐려지며 나가고 → 새 업무 1쪽이 들어옴. 맨 위로 바로 */
  function switchDoc(id) {
    ST.id = id; BIG.lock = Date.now() + 700;   /* 굴러가던 스크롤이 옮기기 직전에 지금 업무를 되돌리지 않게 */
    Array.prototype.forEach.call(d.querySelectorAll(".ob-si"), function (x) { x.setAttribute("aria-current", x.dataset.ob === ST.id); });
    ghSync(((findDoc(id) || {}).g || {}).id); waySync();
    placeInd(false);
    var box = d.getElementById("obView"), vp = d.getElementById("obVp"), info = d.getElementById("obInfo"), tok = ++SWAP;
    if (box) box.classList.remove("ob-intro");
    if (!vp || !info) { drawDoc(findDoc(id)); return; }
    [vp, info].forEach(function (e) { e.classList.remove("swap"); e.classList.add("out"); });
    later(function () {
      if (tok !== SWAP) return;
      var bi = ST.big && vp.classList.contains("ob-big") ? BIG.slots.findIndex(function (s0) { return s0.id === id && s0.pg === 0; }) : -1;
      if (bi > -1) bigJump(bi, findDoc(id)); else drawDoc(findDoc(id));   /* #421 ①② 이어 보기: 다시 그리지 않고 그 세부 업무 1쪽 위끝으로 바로(메뉴 줄 아래 20px) */
      [vp, info].forEach(function (e) { e.classList.remove("out"); void e.offsetWidth; e.classList.add("swap"); });
      clearTimeout(vp._sw); vp._sw = setTimeout(function () { vp.classList.remove("swap"); info.classList.remove("swap"); }, 1100);
    }, 200);
  }

  /* ---------- #408 ② · #410 크게 보기 = 모든 세부 업무 쪽을 20px 사이로 이어 붙인 보통 스크롤 ---------- */
  var BIG = { slots: [], idx: 0 };
  function drawBig(f, g) {
    var vp = d.getElementById("obVp"), info = d.getElementById("obInfo"), box = d.getElementById("obView");
    bigCls(box, g);
    vp.classList.add("ob-big"); vp.style.top = g.TB + "px";
    /* 쪽 자리만 먼저(크기 그대로) — 쪽 내용은 화면 가까이 올 때 그림(bigFill). 모든 업무 쪽을 한 번에 그리던 것이 무거웠음 */
    var L = flat(), html = [], slots = [], st = "width:" + g.pw + "px;height:" + g.ph + "px;margin-left:" + g.left + "px";
    L.forEach(function (z) { (z.doc.pages || []).forEach(function (p, i) { slots.push({ id: z.doc.id, g: z.g, pg: i, z: z }); html.push('<div class="ob-slot" data-sd="' + esc(z.doc.id) + '" data-sp="' + i + '"><div class="ob-sw" style="' + st + '"></div></div>'); }); });
    vp.innerHTML = html.join(""); BIG.slots = slots;
    BIG.idx = Math.max(0, slots.findIndex(function (s) { return s.id === f.doc.id && s.pg === ST.cur; }));
    ST.topAt = Date.now(); bigWatch(vp); [BIG.idx, BIG.idx + 1].forEach(function (i) { if (vp.children[i]) bigFill(vp.children[i]); });
    flipRun(info, function () { info.style.left = g.cardL + "px"; info.style.top = (g.TB + 20) + "px"; }, 320, false, !info.style.top); info.innerHTML = infoHtml(f); zcPlace();
    var rail = d.getElementById("obRail"); rail.dataset.n = ""; drawRail(f.doc.pages.length, g, 0); zcSync();
  }
  /* 이어 보기 쪽: 화면 위아래 한 화면 반 안에 들어오면 그때 그림 */
  function bigFill(slot) {
    var i = Array.prototype.indexOf.call(slot.parentNode.children, slot), sv = BIG.slots[i], sw = slot.firstChild; if (!sv || !sw || sw.firstChild) return;
    var k = parseFloat(sw.style.width) / PW || 1, meta = metaOf(sv.z);
    sw.innerHTML = pageHtml(meta, sv.pg, { root: H.root }).replace('class="ob-page"', 'class="ob-page" style="transform:scale(' + k + ')"');
    var pe = sw.querySelector(".ob-page"); if (pe) wrap(pe, sv.z.doc.pages[sv.pg]); fillSite(sw);
  }
  function bigWatch(vp) {
    if (BIG.io) BIG.io.disconnect();
    if (!w.IntersectionObserver) { Array.prototype.forEach.call(vp.children, bigFill); return; }
    BIG.io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { bigFill(e.target); BIG.io.unobserve(e.target); } }); }, { root: vp, rootMargin: "150% 0px 150% 0px" });
    Array.prototype.forEach.call(vp.children, function (c) { BIG.io.observe(c); });
  }
  function bigCls(box, g) { sideEdge(box, function () { box.classList.remove("ob-bigm", "ob-zhi"); box.classList.toggle("sd-m", g.side === 260); box.classList.toggle("sd-s", g.side === 216); box.classList.toggle("if-c", g.card === 236); box.classList.remove("if-h"); }); }
  /* 이어 보기에서 % 만 바뀜 = 다시 그리지 않고 크기 · 자리만(가벼움) */
  function bigScale() {
    var vp = d.getElementById("obVp"), box = d.getElementById("obView"), info = d.getElementById("obInfo"); if (!vp || !vp.classList.contains("ob-big")) return false;
    var g = geo(), fr = bigFrac(), sw = vp.querySelectorAll(".ob-slot > .ob-sw");
    bigCls(box, g);
    Array.prototype.forEach.call(sw, function (x) { x.style.width = g.pw + "px"; x.style.height = g.ph + "px"; x.style.marginLeft = g.left + "px"; var pg = x.querySelector(".ob-page"); if (pg) pg.style.transform = "scale(" + g.k + ")"; });
    info.style.left = g.cardL + "px";
    drawRail(curDocPages(), g, 0); bigTo(BIG.idx, true, fr); zcSync(); setTimeout(zcPlace, 340); return true;   /* 카드 폭이 바뀌면 높이도 바뀜 — 끝난 뒤 한 번 더 */
  }
  function bigFrac() { var vp = d.getElementById("obVp"), el = vp && vp.children[BIG.idx]; if (!el) return 0; var line = vp.scrollTop + vp.clientHeight * 0.35; return Math.max(0, Math.min(1, (line - el.offsetTop) / Math.max(1, el.offsetHeight))); }
  function bigTo(i, instant, frac) {
    var vp = d.getElementById("obVp"); if (!vp || !BIG.slots.length) return;
    i = Math.max(0, Math.min(BIG.slots.length - 1, i)); var el = vp.children[i]; if (!el) return; bigFill(el); if (el.nextElementSibling) bigFill(el.nextElementSibling);
    var y = frac == null ? el.offsetTop : el.offsetTop + el.offsetHeight * frac - vp.clientHeight * 0.35;
    if (frac == null) y = Math.max(0, y);
    if (instant || rm()) vp.scrollTop = y; else vp.scrollTo({ top: y, behavior: "smooth" });
    if (instant) bigTrack();
  }
  /* #421 메뉴로 옮김 — 옮기는 동안(0.45초)은 스크롤 처리(35% 줄)가 지금 쪽을 바꾸지 않음 */
  function bigJump(i, f) {
    var vp = d.getElementById("obVp"), el = vp && vp.children[i]; if (!el || !f) return;
    BIG.lock = Date.now() + 450; BIG.idx = i; ST.cur = 0; ST.topAt = 0;
    bigFill(el); if (el.nextElementSibling) bigFill(el.nextElementSibling);
    vp.scrollTop = Math.max(0, el.offsetTop - 10);   /* 쪽 자리 위아래 10px — 쪽 위끝이 메뉴 줄 아래 20px */
    var info = d.getElementById("obInfo"); info.innerHTML = infoHtml(f); zcPlace();
    var rail = d.getElementById("obRail"); rail.dataset.n = ""; drawRail(f.doc.pages.length, geo(), 0); zcSync();
  }
  function bigTrack() {
    var vp = d.getElementById("obVp"); if (!vp || !BIG.slots.length) return;
    if (BIG.lock && Date.now() < BIG.lock) return;
    var line = vp.scrollTop + vp.clientHeight * 0.35, kids = vp.children, i = 0;
    for (var j = 0; j < kids.length; j++) { if (kids[j].offsetTop <= line) i = j; else break; }
    var s = BIG.slots[i], prev = BIG.slots[BIG.idx] || s, dir = i > BIG.idx ? 1 : -1; if (!s) return;
    var docCh = s.id !== ST.id, pgCh = s.pg !== ST.cur || docCh; BIG.idx = i;
    if (docCh) {
      var newG = s.g.id !== prev.g.id, f = findDoc(s.id); ST.id = s.id; ST.cur = s.pg;
      try { history.replaceState(null, "", url(s.id)); } catch (e) {}
      menuFollow(s.g.id, prev.g.id);
      var info = d.getElementById("obInfo"); info.innerHTML = infoHtml(f); zcPlace(); info.classList.remove("xin"); void info.offsetWidth; info.classList.add("xin");
      d.getElementById("obRail").dataset.n = ""; drawRail(f.doc.pages.length, geo(), 0);
      return;
    }
    if (pgCh) { ST.cur = s.pg; drawRail(curDocPages(), geo(), dir); }
  }
  /* #414 ③ 확대 바꾸기 — 보던 자리 그대로. 쪽 맞춤 ↔ 이어 보기는 흐려졌다 나타남, 이어 보기 안에서는 크기만 */
  function setPct(p) {
    var vp = d.getElementById("obVp"), info = d.getElementById("obInfo"); if (!vp || mobile()) return;
    var wasBig = ST.big, f = findDoc(ST.id), fr = wasBig ? bigFrac() : 0, old = pctNow();
    ST.pct = p === "w" || p === "p" ? p : Math.max(50, Math.min(pctMax(), Math.round(+p || pctW())));
    if (ST.pct !== "w" && ST.pct !== "p" && ST.pct <= pctP() + 0.5) ST.pct = "p";
    var nb = bigNow(); if (nb === wasBig && Math.abs(pctNow() - old) < 0.5) { zcSync(); return; }
    endOff();
    if (nb && wasBig) { bigScale(); setTimeout(function () { placeInd(true); }, 340); return; }
    var apply = function () {
      ST.big = nb;
      var c = ST.cur;
      if (nb) { drawDoc(f); BIG.idx = Math.max(0, BIG.slots.findIndex(function (s0) { return s0.id === f.doc.id && s0.pg === c; })); bigTo(BIG.idx, true, null); } else { drawDoc(findDoc(ST.id)); go(c, true); }
      setTimeout(function () { placeInd(true); }, 340);
    };
    if (!rm()) {   /* 쪽 맞춤 ↔ 이어 보기 = 흐려졌다 나타남 */
      vp.classList.add("zout"); info.classList.add("xout");
      setTimeout(function () { vp.classList.remove("zout"); info.classList.remove("xout"); apply(); vp.classList.add("zin"); info.classList.add("xin"); setTimeout(function () { vp.classList.remove("zin"); info.classList.remove("xin"); }, 760); }, 200);
    } else apply();
  }
  function cross(z, dir) {
    var id = z.doc.id, prevG = (findDoc(ST.id) || {}).g, newG = z.g.id !== (prevG && prevG.id);
    try { history.replaceState(null, "", url(id)); } catch (e) {}
    ST.id = id; endOff(); menuFollow(z.g.id, prevG && prevG.id);
    var vp = d.getElementById("obVp"), info = d.getElementById("obInfo"), tok = ++SWAP;
    if (!vp || !info) { drawDoc(z); return; }
    ST.lock = Date.now() + 700;
    info.classList.remove("swap", "xin"); info.classList.add("xout");
    vp.classList.remove("swap", "xup", "xdn"); vp.classList.add(dir > 0 ? "xgo" : "xback");
    later(function () {
      if (tok !== SWAP) return;
      vp.classList.remove("xgo", "xback"); info.classList.remove("xout");
      drawDoc(findDoc(id));
      if (dir < 0) go(curDocPages() - 1, true);
      void vp.offsetWidth; vp.classList.add(dir > 0 ? "xup" : "xdn"); info.classList.add("xin");
      clearTimeout(vp._sw); vp._sw = setTimeout(function () { vp.classList.remove("xup", "xdn"); info.classList.remove("xin"); }, 800);
    }, 180);
  }
  function menuShow(now) {   /* 메뉴 밖이면 저절로 굴러서 보이게 */
    if (now !== true && w.OBP.revealBusy()) return;   /* #577 ③ 업무를 펴며 따라 내려가는 동안 · 끝난 뒤 0.4초는 하지 않음(두 스크롤이 싸우지 않게) */
    var sc = d.querySelector("#obView .ob-scroll"), a = d.querySelector('.ob-si[aria-current="true"]'), row = a && a.offsetParent ? a : d.querySelector(".ob-gh.cur"); if (!sc || !row) return;
    var r = row.getBoundingClientRect(), b = sc.getBoundingClientRect();
    if (r.top < b.top + b.height * 0.25 || r.bottom > b.bottom - b.height * 0.25) sc.scrollTo({ top: sc.scrollTop + (r.top - b.top) - b.height * 0.38, behavior: now || rm() ? "auto" : "smooth" });   /* #447 ② 위 25% ~ 아래 25% 밖이면 위에서 38% 자리로 */
  }
  /* #417 쪽이 바뀔 때 위에 뜨던 '다음 · 이전 업무' 알약 없앰 — 메뉴 표시 · 오른쪽 카드로만 */

  function endCard() {   /* ④ 맨 마지막 쪽에서 더 내리면 */
    if (d.getElementById("obEnd")) return;
    var g = geo(), el = d.createElement("div"); el.id = "obEnd"; el.className = "ob-end"; el.setAttribute("role", "status");
    el.innerHTML = '<span class="ck">' + svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 20, 2.8) + '</span><b>마지막 페이지예요</b><span class="tx">모든 업무를 다 봤어요.</span><button type="button" class="ob-btn ob-b2" data-obfirst>' + svg('<path d="M12 19V5M6 11l6-6 6 6"/>', 16, 2.4) + '맨 처음으로</button>';
    el.style.left = (g.left + g.pw / 2) + "px"; el.style.bottom = "28px";
    (d.getElementById("obView") || d.body).appendChild(el);
    var ar = d.querySelectorAll("#obRail .ar"); if (ar[1]) ar[1].disabled = true;
    clearTimeout(endCard.t); endCard.t = setTimeout(endOff, 4000);
  }
  function endOff() { clearTimeout(endCard.t); var el = d.getElementById("obEnd"); if (!el || el.classList.contains("off")) return; el.classList.add("off"); setTimeout(function () { el.remove(); }, 260); }

  /* ---------- 보기 화면 동작 ---------- */
  function onWheel(e) {
    if (!ON || mobile() || !e.target.closest) return;
    if (CV.on) { if (e.target.closest("#obCover")) { e.preventDefault(); if (!e.ctrlKey && !e.metaKey && e.deltaY > 8 && Date.now() >= ST.lock) cvStart(); } return; }   /* #411 첫 화면: 아래로 휠 = 읽기로 */
    if (e.ctrlKey || e.metaKey) {   /* #410 · #420 ⑤ Ctrl(⌘) + 휠 = 언제나 확대 · 축소만(쪽 넘김으로 안 감 · 더 못 바뀌어도 아무 일 없음) — capture로 먼저 받음 */
      e.preventDefault(); e.stopPropagation(); if (!d.getElementById("obVp")) return;
      var tn = Date.now(); if (tn < ST.zlock || Math.abs(e.deltaY) < 1) return;
      ST.zlock = tn + 90; setPct(Math.round(pctNow()) + (e.deltaY < 0 ? 10 : -10)); return;   /* #414 Ctrl + 휠 = 10%씩 */
    }
    if (ST.big) {
      if (e.deltaY > 0 && e.target.closest("#obVp, .ob-rail")) { var vb = d.getElementById("obVp"); if (vb && vb.scrollTop + vb.clientHeight >= vb.scrollHeight - 2) endCard(); }
      else if (e.deltaY < 0) { endOff(); var vt = d.getElementById("obVp"); if (vt && vt.scrollTop <= 0 && ST.topAt && Date.now() - ST.topAt > 500 && e.target.closest("#obVp, .ob-rail")) { ST.topAt = 0; cvShow(null); } }   /* #411 맨 위에서 한 번 더 위로 = 첫 화면(빨리 올라오다 닿은 건 아님) */
      return;
    }
    if (!e.target.closest("#obVp, .ob-rail")) return;
    e.preventDefault();
    if (Math.abs(e.deltaY) < 4) return;
    var now = Date.now(); if (now < ST.lock) return;
    ST.lock = now + 650;   /* 한 번 넘긴 뒤 650ms 잠금(트랙패드 연속 휠) */
    if (e.deltaY < 0) endOff();
    go(ST.cur + (e.deltaY > 0 ? 1 : -1));
  }
  function onKey(e) {
    if (ON && mOn() && e.key === "Escape") { if (d.getElementById("obPm") || d.getElementById("obPrm")) return; if (MV.el.classList.contains("sh")) { e.preventDefault(); mShClose(); } else if (MV.rd) { e.preventDefault(); mBackBtn(); } return; }   /* #452 */
    if (!ON || mobile()) return;
    if (e.target && e.target.id === "obZn") {   /* #414 ③ 숫자 칸: Enter = 그 % · Esc = 취소 */
      if (e.key === "Enter") { e.preventDefault(); setPct(e.target.value); e.target.blur(); }
      else if (e.key === "Escape") { e.preventDefault(); e.target.value = Math.round(pctNow()); e.target.blur(); }
      if (!(e.ctrlKey || e.metaKey)) return;
    }
    if (CV.on) {   /* #411 첫 화면: ↓ · Space · Enter = 읽기로 */
      var tg = e.target; if (CV.leaving || e.altKey || e.ctrlKey || e.metaKey) return;
      if (tg && (tg.tagName === "INPUT" || tg.tagName === "TEXTAREA" || tg.isContentEditable)) return;
      if (tg && tg.closest && tg.closest("a,button") && !tg.closest("#obCover")) return;
      if (["ArrowDown", "PageDown", " ", "Enter"].indexOf(e.key) > -1) { e.preventDefault(); cvStart(); }
      return;
    }
    if ((e.ctrlKey || e.metaKey) && !e.altKey && d.getElementById("obVp")) {   /* #410 Ctrl + + · - · 0 */
      var zk = e.key === "+" || e.key === "=" ? 1 : e.key === "-" || e.key === "_" ? -1 : e.key === "0" ? 0 : null;
      if (zk !== null) { e.preventDefault(); setPct(zk === 0 ? "w" : Math.round(pctNow()) + zk * 10); return; }   /* Ctrl + 0 = 폭 맞춤 */
    }
    if (e.altKey || e.ctrlKey || e.metaKey) return;   /* #425 ③ 이어 보기에서도 ↓ · PageDown · Space = 다음 쪽 위끝으로 부드럽게, ↑ · PageUp = 앞 쪽 */
    var t = e.target; if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
    if (t && t.closest && t.closest("button, a, [role=menu], #obPrm, #obPm")) { if (e.key === " ") return; }
    var k = e.key, dir = k === "ArrowDown" || k === "PageDown" || (k === " " && !e.shiftKey) ? 1 : k === "ArrowUp" || k === "PageUp" || (k === " " && e.shiftKey) ? -1 : 0;
    if (!dir) return; e.preventDefault(); go(ST.cur + dir);
  }
  function onScroll(e) {
    var vp = d.getElementById("obVp"); if (vp && e.target === vp && ST.big) { ST.topAt = vp.scrollTop <= 0 ? (ST.topAt || Date.now()) : 0; return bigTrack(); }
    if (!vp || e.target !== vp || ST.big || !VP_H || vp.classList.contains("moving")) return;
    var i = Math.round(vp.scrollTop / VP_H); if (i !== ST.cur && Math.abs(vp.scrollTop - i * VP_H) < 4) { var dir = i > ST.cur ? 1 : -1; ST.cur = i; barShade(); markAway(false); drawRail(curDocPages(), geo(), dir); }
  }
  /* #359 ① 메뉴 줄은 늘 제자리 — 쪽이 메뉴 줄 밑으로 지나가기 시작하면(첫 쪽이 아니면) 아래 옅은 그림자 */
  function barShade() { d.body.classList.toggle("ob-sh", ON && ST.cur > 0); }
  function onMove() {}
  function onClick(e) {
    if (!ON) return;
    var t = e.target, a;
    if (t.closest && t.closest("[data-ocgo]")) { cvStart(); return; }   /* #411 */
    if (t.closest && t.closest(".ob-ttl b.oc-home")) { cvShow(null); return; }
    if ((a = t.closest && t.closest("#obView .ob-page a[href^='#ob:'], #obView .cvm a[href^='#ob:']"))) { e.preventDefault(); linkTipOff(); linkGo(a.getAttribute("href").slice(4)); return; }
    if (d.getElementById("obPrm") && !t.closest("#obPrm, [data-obprint], [data-obpdf]")) prmClose();
    if (!t.closest("#obPm, [data-obpsel]")) { var pm2 = d.getElementById("obPm"); if (pm2) { pm2.remove(); Array.prototype.forEach.call(d.querySelectorAll("[data-obpsel]"), function (sb) { sb.setAttribute("aria-expanded", "false"); }); } }
    if (mOn() && mClick(e)) return;   /* #452 휴대폰 · 태블릿 */
    if ((a = t.closest("[data-obfold]"))) { var on1 = a.dataset.obfold === "1"; ST.auto = {}; tfAll(on1); Array.prototype.forEach.call(d.querySelectorAll("#obTree .ob-grp"), function (g) { grpSet(g.dataset.g, on1, true); }); return; }   /* #426 B 모두 접기 · 모두 펴기 */
    if ((a = t.closest(".ob-tf"))) { e.preventDefault(); tfToggle(a); return; }   /* #506 ④ */
    if ((a = t.closest("[data-cvmore]"))) { var gm0 = a.dataset.cvmore; delete ST.auto[gm0]; if (ST.open[gm0]) { var gq = d.querySelector('#obTree .ob-grp[data-g="' + gm0 + '"]'); if (gq && gq.querySelector(".ob-sub")) revealGrp(gq, gq.querySelector(".ob-gh"), gq.querySelector(".ob-sub"), null); } else grpSet(gm0, true); return; }   /* #557 '외 N개' = 왼쪽 메뉴 펴기 */
    if ((a = t.closest(".ob-gh"))) {   /* #557 이름 · 빈 곳 = 그 업무 표지(접혀 있으면 펴짐 · 또 눌러도 안 접힘) · 오른쪽 화살표만 접고 펴기 */
      var gid0 = a.parentNode.dataset.g, cid = wcId(gid0); delete ST.auto[gid0];
      if (t.closest(".cv")) { grpSet(gid0, a.getAttribute("aria-expanded") !== "true"); return; }
      if (!ST.q) grpSet(gid0, true); if (ST.id === cid) { if (ST.cur || ST.big) go(0); return; }
      history.pushState(null, "", url(cid)); switchDoc(cid); return;
    }
    if ((a = t.closest("[data-ob]"))) {
      e.preventDefault(); if (a.dataset.ob === ST.id && !mobile()) return;
      history.pushState(null, "", url(a.dataset.ob));
      if (mobile()) {
        ST.id = a.dataset.ob;
        Array.prototype.forEach.call(d.querySelectorAll(".ob-si"), function (x) { x.setAttribute("aria-current", x.dataset.ob === ST.id); });
        var box = d.getElementById("obView"), from = a.getBoundingClientRect(); box.classList.add("ob-m-page"); w.scrollTo(0, 0); zoomable(true); tipOnce();
        drawDoc(findDoc(ST.id));
        /* #324 ⑨ 휴대폰 목록 → 쪽: 누른 줄 자리에서 쪽이 커지며 0.42초 */
        var mp = d.getElementById("obMp");
        if (!rm() && mp && mp.animate) { box.classList.remove("ob-intro", "ob-mintro"); var to = mp.getBoundingClientRect(), dy = from.top - to.top; mp.animate([{ opacity: 0.2, transform: "translateY(" + dy + "px) scale(.9)", transformOrigin: "50% 0" }, { opacity: 1, transform: "none", transformOrigin: "50% 0" }], { duration: 420, easing: "cubic-bezier(.16,1,.3,1)" }); }
        return;
      }
      switchDoc(a.dataset.ob); return;
    }
    if ((a = t.closest("[data-obteam]"))) { pickTeam(a.dataset.obteam); return; }
    if ((a = t.closest("[data-obpsel]"))) { var pm = d.getElementById("obPm"); if (pm) { pm.remove(); a.setAttribute("aria-expanded", "false"); } else { a.parentNode.insertAdjacentHTML("beforeend", teamsMenu()); a.setAttribute("aria-expanded", "true"); var on = d.querySelector("#obPm .on"); if (on) on.focus(); } return; }
    if (t.closest("[data-obclr]")) { ST.q = ""; var q = d.getElementById("obQ"); if (q) q.value = ""; drawTree(); return; }
    if ((a = t.closest("[data-obdot]"))) { go(+a.dataset.obdot); return; }
    if (t.closest("[data-obfirst]")) { var L0 = flat(); endOff(); if (L0.length) { if (L0[0].doc.id === ST.id) go(0); else { history.pushState(null, "", url(L0[0].doc.id)); switchDoc(L0[0].doc.id); } } return; }
    if ((a = t.closest("[data-obstep]"))) { go(ST.cur + (+a.dataset.obstep)); return; }
    if ((a = t.closest("[data-zc]"))) { var zk2 = a.dataset.zc; if (zk2 === "zup") setPct(Math.round(pctNow()) + 10); else if (zk2 === "zdn") setPct(Math.round(pctNow()) - 10); else setPct(zk2 === "zw" ? "w" : "p"); return; }
    if ((a = t.closest("[data-obscope]"))) { var mm = d.getElementById("obPrm"); if (mm) { mm.querySelectorAll("[data-obscope]").forEach(function (x) { var on = x === a; x.classList.toggle("on", on); x.setAttribute("aria-checked", on); }); } return; }
    if ((a = t.closest("[data-obgo]"))) { var m2 = d.getElementById("obPrm"), sc2 = (m2.querySelector("[data-obscope].on") || {}).dataset; sc2 = sc2 ? sc2.obscope : "g"; try { localStorage.setItem("ob-print-scope", sc2); } catch (er) {} var kind = m2.dataset.kind, src = PRM.btn; prmClose(); if (kind === "pdf") pdfDoc(src, sc2); else printDoc(sc2); return; }
    if ((a = t.closest("[data-obprint]"))) { prmOpen(a, "print"); return; }
    if ((a = t.closest("[data-obpdf]"))) { if (!PDFBUSY) prmOpen(a, "pdf"); return; }

    if (t.closest("[data-obback]")) {
      var bx = d.getElementById("obView"); bx.classList.remove("ob-m-page"); zoomable(false); history.pushState(null, "", url());
      /* #324 ⑨ 뒤로: 쪽이 다시 그 줄로 — 목록이 0.36초에 돌아오고 그 줄이 살짝 커졌다 제자리 */
      if (!rm()) {
        bx.classList.remove("ob-intro", "ob-mintro");
        var sd = bx.querySelector(".ob-side"), row = bx.querySelector('.ob-si[aria-current="true"]');
        if (sd && sd.animate) sd.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 360, easing: "cubic-bezier(.16,1,.3,1)" });
        if (row && row.animate) { row.scrollIntoView({ block: "center" }); row.animate([{ transform: "scale(1.06)", backgroundColor: "var(--acs)" }, { transform: "none" }], { duration: 360, easing: "cubic-bezier(.16,1,.3,1)" }); }
      }
      return;
    }
  }
  function onGes(e) { if (mOn()) e.preventDefault(); }
  function onOver(e) { var b = e.target.closest && e.target.closest("[data-obpdf]"); if (b) pdfPrep(H.root).catch(function () {}); }   /* 버튼에 손이 가면 미리 받아 둠 */
  function onZn(e) { if (!ON || !e.target || e.target.id !== "obZn") return; if (e.type === "focusin") { try { e.target.select(); } catch (er) {} } else if (e.type === "change") setPct(e.target.value); }   /* 누르면 전체 선택 · 바깥 누르면 적용 */
  function onInput(e) { if (e.target && e.target.id === "obQ") { ST.q = e.target.value; if (mOn()) mTrees("h"); else drawTree(); } }
  var rzT = 0;
  function onResize() {
    if (!ON) return;
    var wasM = !!(MV.el && MV.el.isConnected), nowM = mobile();
    if (wasM !== nowM && d.getElementById("obView")) { var id0 = wasM ? (MV.rd ? ST.id : "") : ST.id; clearTimeout(rzT); rzT = setTimeout(function () { if (!ON || !!(MV.el && MV.el.isConnected) === mobile()) return; try { history.replaceState(null, "", url(id0)); } catch (e) {} render({ ob: true, id: id0 }); }, 120); return; }   /* #452 PC ↔ 휴대폰 · 태블릿 */
    if (nowM) { clearTimeout(rzT); rzT = setTimeout(mResize, 120); return; }
    onResizePC();
  }
  function onResizePC() { cvFit(); clearTimeout(rzT); rzT = setTimeout(function () { var f = findDoc(ST.id); if (f && d.getElementById("obVp")) { var wb = ST.big, fr = wb ? bigFrac() : 0, c = ST.cur; ST.big = bigNow(); if (ST.big) { drawDoc(f); if (wb) bigTo(BIG.idx, true, fr); else { BIG.idx = Math.max(0, BIG.slots.findIndex(function (s0) { return s0.id === f.doc.id && s0.pg === c; })); bigTo(BIG.idx, true); } placeInd(true); return; } drawDoc(f); if (c) go(c, true); placeInd(true); } }, 120); }
  /* 휴대폰 쪽 보기: 두 손가락 확대 허용(사이트는 평소 막아 둠) */
  var VPMETA = null;
  function zoomable(on) {
    var m = d.querySelector('meta[name="viewport"]'); if (!m) return;
    if (VPMETA == null) VPMETA = m.getAttribute("content");
    m.setAttribute("content", on ? "width=device-width, initial-scale=1, viewport-fit=cover" : VPMETA);
  }
  function tipOnce() {
    try { if (localStorage.getItem("sc-ob-tip")) return; localStorage.setItem("sc-ob-tip", "1"); } catch (e) { return; }
    var tip = d.createElement("div"); tip.className = "ob-tip"; tip.textContent = "두 손가락으로 벌리면 크게 볼 수 있어요."; d.body.appendChild(tip);
    setTimeout(function () { tip.remove(); }, 3200);
  }
  /* 인쇄 · PDF 쪽 = 업무 목차(#314) + 지금 업무 쪽. k=1로 화면 밖에 그려서 목차를 나누고 사진 글 흐름을 맞춤 */
  /* #382 ② 인쇄 범위: g = 지금 업무만(번호는 지금 파트 기준) · t = 지금 파트 전체(그 파트 큰 업무만 목차 · 1p부터) · all = 온보딩북 전체(모든 파트) */
  function printBox() { var p = d.getElementById("obPrint"); if (!p) { p = d.createElement("div"); p.id = "obPrint"; d.body.appendChild(p); } p.className = "ob-measure"; p.innerHTML = ""; return p; }
  function scopeInfo(f, sc) { var B = bookOf(f, sc); return { docs: B.docs, total: B.total }; }   /* 쪽 수 = 전체 목차 · 표지 포함 */
  function buildPrint(f, sc) {
    sc = sc === true ? "t" : sc || "g";
    var p = printBox(), B = bookOf(f, sc), tmp = d.createElement("div");
    function add(html, at) { var pe = el("div", "ob-page", '<div class="cvf">' + html + '</div>'); Object.keys(at || {}).forEach(function (k) { pe.setAttribute(k, at[k]); }); p.appendChild(pe); }
    B.secs.forEach(function (s0) {
      if (s0.toc) ptPages(s0, B).forEach(function (h, i) { add(h, i ? null : { "data-obpt": s0.id, "data-obnm": s0.nm }); });
      s0.gs.forEach(function (x) {
        wcPrint(x, B.pp).forEach(function (h, i) { add(h, i ? null : { "data-obtoc": x.g.id, "data-obnm": x.g.name }); });
        x.docs.forEach(function (dd) {
          var meta = metaOf({ g: x.g, doc: dd }), r = B.pg(dd), no = pubNo(dd);
          for (var i = 0; i < dd.pages.length; i++) { tmp.innerHTML = pageHtml(meta, i, { root: H.root, pno: r ? r[0] + i : 0 }); var pe = tmp.firstChild; if (!i) { pe.setAttribute("data-obdoc", dd.id); pe.setAttribute("data-obnm", (no ? no + ". " : "– ") + (dd.title || "")); } p.appendChild(pe); wrap(pe, dd.pages[i]); }
        });
      });
    });
    linkNotes(p, B);
    return p;
  }
  /* #394 ⑧ 종이 인쇄: 링크 글 뒤 작은 회색 '(주소 앞 40자)' · 안쪽 링크는 '(→ 9쪽)'(그 세부 업무 첫 쪽 · 책 번호) — 글은 @media print에서만 보임(PDF는 링크가 살아 있음) */
  function linkNotes(p, B) {
    Array.prototype.forEach.call(p.querySelectorAll(".ob-flow a[href]:not(.ob-ilk)"), function (a) {
      var h = a.getAttribute("href") || "", m = /^#ob:(.+)$/.exec(h);
      if (m) { var r = B && B.pg({ id: m[1] }); if (r) a.setAttribute("data-pn", "→ " + r[0] + "쪽"); return; }
      var u = h.replace(/^mailto:/i, "").replace(/^https?:\/\//i, "").replace(/\/$/, ""); if (u.length > 40) u = u.slice(0, 40) + "…";
      var tt = a.textContent.replace(/\s/g, "").replace(/^mailto:/i, "").replace(/^https?:\/\//i, "").replace(/\/$/, ""); if (u && tt !== u.replace(/\s/g, "") && tt + "…" !== u.replace(/\s/g, "")) a.setAttribute("data-pn", u);
    });
  }
  function linkGo(id) {   /* #394 ⑤ 자료실에서 안쪽 링크 → 그 세부 업무로(업무 바꿀 때 움직임) · 없어진 세부 업무면 알림 */
    if (!/^w-/.test(id) && !pubDocs().some(function (x) { return x.id === id; })) { H.toast("없어진 업무예요"); return; }
    var f = findDoc(id); if (!f || f.doc.id !== id) { ST.team = ALL; f = findDoc(id); }
    history.pushState(null, "", url(id));
    if (mOn()) { ST.id = id; if (MV.rd) mJump(id, false); else mOpen(id, false); return; }   /* #452 */
    if (!d.getElementById("obVp")) { draw(id); return; }
    switchDoc(id);
  }
  /* #394 ⑦ 바깥 링크에 마우스를 올리면 작은 검정 말풍선(도메인 + ↗) */
  var LT = null;
  function linkTip(a) {
    if (!LT) { LT = d.createElement("div"); LT.className = "ob-ltip"; LT.setAttribute("role", "tooltip"); d.body.appendChild(LT); }
    var h = a.getAttribute("href") || "", dom = /^mailto:/i.test(h) ? h.replace(/^mailto:/i, "") : (h.replace(/^https?:\/\//i, "").split(/[\/?#]/)[0] || h);
    LT.textContent = dom + " ↗"; LT.hidden = false;
    var r = a.getBoundingClientRect(), tw = LT.offsetWidth; LT.style.left = Math.max(8, Math.min(w.innerWidth - tw - 8, r.left + r.width / 2 - tw / 2)) + "px"; LT.style.top = (r.top - LT.offsetHeight - 8 < 4 ? r.bottom + 8 : r.top - LT.offsetHeight - 8) + "px";
    LT.classList.remove("on"); void LT.offsetWidth; LT.classList.add("on");
  }
  function linkTipOff() { if (LT) { LT.classList.remove("on"); LT.hidden = true; } }
  function fillSite(root) { return fillImgs(root, H.key ? H.key() : "", H.root); }
  function fontsReady() {
    if (!d.fonts || !d.fonts.load) return Promise.resolve();
    return Promise.all([d.fonts.load('400 16px "Freesentation"', "가"), d.fonts.load('700 16px "Freesentation"', "가"), d.fonts.load('500 88px "Freesentation"', "가")]).catch(function () {});
  }
  /* #382 ② [인쇄] · [PDF 받기] 바로 아래 '어디까지 인쇄할까요?' — 3줄(지금 업무만 · 지금 파트 전체 · 온보딩북 전체) · 고른 범위는 이 기기에 기억 · 휴대폰은 아래 시트 */
  var PRM = { btn: null };
  function prmClose() { var m = d.getElementById("obPrm"); if (m) m.remove(); if (PRM.btn) { PRM.btn.classList.remove("ob-prmon"); PRM.btn.setAttribute("aria-expanded", "false"); } var sh = d.getElementById("obPrmDim"); if (sh) sh.remove(); d.removeEventListener("keydown", prmKey, true); w.removeEventListener("scroll", prmPlace, true); w.removeEventListener("resize", prmPlace); PRM.btn = null; }
  function prmKey(e) { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); var b = PRM.btn; prmClose(); if (b) b.focus(); } }
  /* #385 ① 버튼 줄 위에서 52px · 너비 = 버튼 줄 + 좌우 8px · 위 꼬리가 누른 버튼 가운데를 가리킴(아래 자리가 모자라면 버튼 줄 위로 · 꼬리는 아래) */
  function prmPlace() {
    var m = d.getElementById("obPrm"), btn = PRM.btn; if (!m || !btn || m.classList.contains("sheet")) return;
    var row = btn.closest(".ob-btns") || btn.parentNode, r = row.getBoundingClientRect(), b = btn.getBoundingClientRect();
    var left = r.left - 8, wd = r.width + 16; m.style.left = left + "px"; m.style.width = wd + "px";
    var top = r.top + 52, hh = m.offsetHeight, up = top + hh > w.innerHeight - 8 && r.top - 8 - hh >= 8;
    m.classList.toggle("up", up); m.style.top = (up ? r.top - 8 - hh : top) + "px";
    var tl = m.querySelector(".tl"); if (tl) tl.style.left = (b.left + b.width / 2 - left - 7) + "px"; m.style.setProperty("--tlx", (b.left + b.width / 2 - left) + "px");
  }
  function prmOpen(btn, kind) {
    var was = PRM.btn; prmClose(); if (was === btn) return;
    var f = findDoc(ST.id); if (!f) return;
    var sc0 = "g"; try { sc0 = localStorage.getItem("ob-print-scope") || "g"; } catch (e) {} if (!/^(g|all)$/.test(sc0)) sc0 = "g";   /* #434 '파트 전체' 없앰 — 예전에 고른 't'는 지금 업무만으로 */
    var A1 = scopeInfo(f, "g"), A3 = scopeInfo(f, "all");
    var row = function (k, t1, t2) { return '<button type="button" class="ob-prr' + (k === sc0 ? ' on' : '') + '" role="radio" aria-checked="' + (k === sc0) + '" data-obscope="' + k + '"><i class="rd" aria-hidden="true"></i><span class="tx"><b>' + t1 + '</b><span>' + t2 + '</span></span></button>'; };
    var html = '<div class="ob ob-prm' + (mobile() ? ' sheet' : '') + '" id="obPrm" role="dialog" aria-label="인쇄 범위" data-kind="' + kind + '"><div class="hd">어디까지 인쇄할까요?</div><div class="rl" role="radiogroup">' +
      row("g", esc(f.g.name) + '만', '세부 업무 ' + A1.docs + '개 · 모두 ' + A1.total + '쪽') +   /* #385 ② 쪽 수는 목차 포함 */
      row("all", '온보딩북 전체', '모든 파트 · 모두 ' + A3.total + '쪽') +
      '</div><button type="button" class="ob-btn ob-b1 go" data-obgo>' + (kind === "pdf" ? svg(ICO.pdf, 17, 2.3) + '이 범위로 PDF 받기' : svg(ICO.print, 17, 2.3) + '이 범위로 인쇄') + '</button>' + (mobile() ? '' : '<i class="tl" aria-hidden="true"></i>') + '</div>';
    PRM.btn = btn; btn.classList.add("ob-prmon"); btn.setAttribute("aria-expanded", "true");
    if (mobile()) { d.body.insertAdjacentHTML("beforeend", '<div class="ob-prmdim" id="obPrmDim"></div>' + html); }
    else { d.body.insertAdjacentHTML("beforeend", html); prmPlace(); w.addEventListener("scroll", prmPlace, true); w.addEventListener("resize", prmPlace); }
    d.addEventListener("keydown", prmKey, true);
    var on = d.querySelector("#obPrm .ob-prr.on"); if (on) on.focus({ preventScroll: true });
  }
  function printDoc(sc) {
    var f = findDoc(ST.id); if (!f) return;
    fontsReady().then(function () { var p0 = buildPrint(f, sc); return fillSite(p0).then(function () { return p0; }); }).then(function (p) {
      p.className = "";
      d.body.classList.add("ob-printing");
      var done = function () { d.body.classList.remove("ob-printing"); w.removeEventListener("afterprint", done); };
      w.addEventListener("afterprint", done);
      setTimeout(function () { w.print(); setTimeout(done, 1500); }, 60);
    });
  }
  /* [PDF 받기](#315): ① 기본 → ② 도는 원 + 'PDF 만드는 중 2 / 4'(휴대폰은 '2 / 4'만) → ③ 초록 '받았어요' 2초 → ①. 만드는 동안 다시 누르면 무시 */
  var PDFBUSY = false, PDFNAME = "삼성화재금융서비스_온보딩북.pdf";
  function pdfState(btn, st, i, n) {
    var mob = btn.dataset.mob === "1";
    btn.classList.toggle("busy", st === "busy"); btn.classList.toggle("done", st === "done");
    /* PC 카드의 반 칸(114px)에는 'PDF 만드는 중 2 / 4'가 안 들어가서 '만드는 중 2 / 4'(읽는 이름은 전부) */
    if (st === "busy") { btn.innerHTML = svg(ICO.spin, 17, 2.6).replace('class="ob-ic"', 'class="ob-ic ob-spin"') + '<span class="tnum">' + (mob ? "" : "만드는 중 ") + (n ? i + " / " + n : "") + '</span>'; btn.setAttribute("aria-label", "PDF 만드는 중" + (n ? " " + i + " / " + n : "")); }
    else if (st === "done") btn.innerHTML = svg(ICO.ok, 17, 2.8) + '받았어요';
    else btn.innerHTML = pdfLabel(mob);
    if (st !== "busy") btn.removeAttribute("aria-label");
  }
  function pdfDoc(btn, sc) {
    if (PDFBUSY) return;
    var f = findDoc(ST.id); if (!f) return;
    PDFBUSY = true; pdfState(btn, "busy", 0, 0);
    var sel = btn.dataset.mob === "1" ? '[data-obpdf][data-mob="1"]' : '[data-obpdf]:not([data-mob])';
    function cur() { return btn.isConnected ? btn : d.querySelector(sel) || btn; }   /* #452 휴대폰 · 태블릿은 카드마다 버튼 — 누른 그 버튼에 */   /* 만드는 중 화면을 다시 그려도 지금 버튼에 표시 */
    var t0 = Date.now();
    Promise.all([pdfPrep(H.root), fontsReady()]).then(function (a) {
      var p = buildPrint(f, sc); return fillSite(p).then(function () { return [a, p]; });
    }).then(function (ap) {
      var a = ap[0], p = ap[1], pages = Array.prototype.slice.call(p.querySelectorAll(".ob-page"));
      markers(p);
      return makePdf(pages, a[0], function (i, n) { pdfState(cur(), "busy", i, n); }, "삼성화재금융서비스 온보딩북 — " + f.doc.title);
    }).then(function (u8) {
      var p = d.getElementById("obPrint"); if (p) { p.innerHTML = ""; p.className = ""; }
      var blob = new Blob([u8], { type: "application/pdf" }), u = URL.createObjectURL(blob), a = d.createElement("a");
      a.href = u; a.download = PDFNAME; a.rel = "noopener"; d.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(u); }, 60000);
      w.__obPdf = { ms: Date.now() - t0, bytes: u8.length };
      PDFBUSY = false; pdfState(cur(), "done");
      setTimeout(function () { var b = cur(); if (!PDFBUSY && b.classList.contains("done")) pdfState(b, ""); }, 2000);
    }).catch(function (e) {
      w.__obPdfErr = String(e && (e.stack || e.message) || e);
      var p = d.getElementById("obPrint"); if (p) { p.innerHTML = ""; p.className = ""; }
      PDFBUSY = false; pdfState(cur(), "");
      H.toast("PDF를 만들지 못했어요. [인쇄]에서 'PDF로 저장'을 골라 주세요");
    });
  }
  function enter() {
    if (mobile()) { d.documentElement.style.overflow = "hidden"; }   /* #452 목록 · 읽기가 각자 스크롤 — 페이지는 그대로 */
    if (!mobile()) { d.documentElement.style.overflow = "hidden"; d.documentElement.style.scrollbarGutter = "auto"; }   /* #415 PC 온보딩북은 화면 꽉 채움 — 페이지 스크롤 막대 없음(보드와 같게) */
    if (ON) return; ON = true;
    if (w.SC && SC.obThemeEnter) SC.obThemeEnter();   /* #379 온보딩북은 라이트가 기본 */
    w.addEventListener("wheel", onWheel, { passive: false, capture: true }); w.addEventListener("keydown", onKey); w.addEventListener("mousemove", onMove);
    d.addEventListener("click", onClick); d.addEventListener("input", onInput); d.addEventListener("mouseover", function (e) { if (!ON) return; var a = e.target.closest && e.target.closest("#obView .ob-page a[href]"); if (a && !/^#ob:/.test(a.getAttribute("href"))) linkTip(a); else if (LT && !LT.hidden) linkTipOff(); }); w.addEventListener("scroll", linkTipOff, true); w.addEventListener("resize", onResize);
    d.addEventListener("pointerover", onOver); d.addEventListener("scroll", onScroll, true); d.addEventListener("focusin", onZn); d.addEventListener("change", onZn);
    d.addEventListener("gesturestart", onGes); d.addEventListener("gesturechange", onGes);   /* #452 브라우저 자체 확대는 막고 쪽만(아이폰) */
    barShade();   /* #359 ① 메뉴 줄 숨김 없앰(#303-① 취소) */
  }
  function leaveView() {
    d.documentElement.style.overflow = ""; d.documentElement.style.scrollbarGutter = "";
    if (!ON) return; ON = false;
    if (w.SC && SC.obThemeLeave && !d.body.classList.contains("ob-pv")) SC.obThemeLeave();
    w.removeEventListener("wheel", onWheel, { passive: false, capture: true }); w.removeEventListener("keydown", onKey); w.removeEventListener("mousemove", onMove);
    d.removeEventListener("click", onClick); d.removeEventListener("input", onInput); w.removeEventListener("resize", onResize);
    d.removeEventListener("pointerover", onOver); d.removeEventListener("scroll", onScroll, true); d.removeEventListener("focusin", onZn); d.removeEventListener("change", onZn);
    d.removeEventListener("gesturestart", onGes); d.removeEventListener("gesturechange", onGes);
    if (MV.io) MV.io.disconnect(); MV.el = null; MV.rd = false; MV.built = false; MV.pushed = false; d.body.classList.remove("ob-mf");
    clearTimeout(barT); clearTimeout(mvT); zoomable(false); GLIDE++;
  }
  function leave() {
    leaveView();
    CV.want = false; CV.lazy = null; cvHide();
    Array.prototype.forEach.call(d.querySelectorAll(".oc-fly"), function (x) { x.remove(); });
    d.body.classList.remove("ob-on", "ob-barup", "ob-sh");
    if (PERM_LATER) { PERM_LATER = false; DATA = null; if (CV.el) delete CV.el.dataset.fill; }   /* #438 읽는 중에 권한이 바뀌었으면 나갈 때 다시 만들게 */
    var b = d.getElementById("obView"); if (!b) return;
    /* #324 ② 나올 때: 다음 화면이 그려지는 동안 0.28초 흐려지며 빠짐(#app 밖으로 옮겨 두고 지움) */
    if (rm() || b.classList.contains("leave")) { b.remove(); return; }
    b.classList.add("leave"); d.body.appendChild(b);
    setTimeout(function () { b.remove(); }, 300);
  }

  /* ---------- #411 온보딩북 첫 화면(표지) — OB-Reader-Flow. PC만(휴대폰은 다음에) ---------- */
  var CV = { want: false, on: false, leaving: false, pend: false, el: null };
  var CV_PT = [[272,3,14.2,-2.9,.31],[631,2,17.2,-13.6,.31],[1169,3,18,-7.4,.55],[128,2,17.2,-12.4,.52],[1088,2,15.7,-6.3,.57],[928,4,15,-5,.35],[499,2,11.9,-6,.52],[703,3,19,-5.8,.79],[241,4,16.6,-3.3,.44],[1001,2,15.6,-19.2,.29],[1142,4,17.3,-17.5,.42],[1423,2,14.9,-9.9,.69],[140,2,20.2,-18.9,.51],[1360,2,11.7,-14.6,.42],[1183,3,21.9,-16.4,.41],[790,3,20.8,-6.9,.77],[727,2,12.8,-2.3,.28],[588,2,12.4,-5,.47],[1016,2,11.9,-9,.55],[280,4,20,-17.3,.4],[850,3,21.9,-13.7,.46],[472,2,12.7,-3.5,.38],[477,4,11.1,-16.6,.35],[577,2,11,-8.4,.45],[1159,2,14.5,-2.5,.72],[1264,4,18.2,-14.8,.5],[1393,2,19.8,-7.8,.47],[212,4,16.3,-8,.35],[427,4,15.8,-2.2,.58],[209,3,11,-3,.31],[744,2,17.8,-1.4,.36],[770,2,12.6,-5,.44],[745,2,16.2,-2.3,.52],[954,4,16.3,-6.2,.33]];
  var CV_L1 = ["#FFFFFF", "#F5F9FF", "#ECF3FF", "#E2EDFF", "#D9E7FF", "#CFE0FF", "#C6DAFF", "#BCD4FF", "#B3CEFF", "#A9C8FF"], CV_L2 = ["#7FE7FF", "#9CC6FF", "#B9B6FF", "#D6B2FF"];
  var CV_T = ["translate3d(0,0,0) rotateZ(-3deg)", "translate3d(70px,-30px,-90px) rotateZ(5deg)", "translate3d(-74px,22px,-140px) rotateZ(-11deg)", "translate3d(138px,-58px,-210px) rotateZ(12deg)", "translate3d(-140px,-34px,-260px) rotateZ(-18deg)"];
  function cvFonts() {   /* 첫 화면 글꼴은 관리자 PC에서 미리 받아 둠(처음 열 때 글자가 늦게 뜨지 않게) */
    if (mobile() || !d.fonts || !d.fonts.load || (H.isAdm && !H.isAdm())) return;
    setTimeout(function () { try { d.fonts.load("800 78px OBUnbounded", "ONBOARDINGBOOKSCRL·"); d.fonts.load("800 58px OBPretendard", "온보딩북시작하기"); d.fonts.load("600 12px OBPretendard", "삼성화재금융서비스사내업무용"); } catch (e) {} }, 800);
  }
  function cvWant(r) { return !mobile() && !(r && r.id); }
  function cvCard() { return '<i class="oc-cvb"></i><img src="' + H.root + CI + '" alt=""><div class="oc-cvm"><span class="oc-cve">ONBOARDING BOOK</span><b>온보딩북</b></div><div class="oc-cvf"><span>삼성화재금융서비스</span><em>사내 업무용</em></div><i class="oc-cvc1"></i><i class="oc-cvc2"></i>'; }
  function cvFit() { var el = CV.el; if (!el) return; el.style.top = barH() + "px"; el.style.setProperty("--s", Math.max(.5, Math.min(1.25, el.clientWidth / 1440, el.clientHeight / 834)).toFixed(4)); }
  function cvBuild() {
    var old = d.getElementById("obCover"); if (old) old.remove();
    var mq = function (t) { var x = '<span>' + t + '</span>'; return x + x + x + x; };
    var pts = CV_PT.map(function (p) { return '<i class="oc-pt" style="left:' + (p[0] / 14.4).toFixed(2) + '%;width:' + p[1] + 'px;height:' + p[1] + 'px;--d:' + p[2] + 's;--dl:' + p[3] + 's;--o:' + p[4] + '"></i>'; }).join("");
    var cards = '<div class="oc-sc oc-f0" style="--i:0;--t:' + CV_T[0] + ';z-index:10"><div class="oc-cv">' + cvCard() + '</div></div>';
    for (var i = 0; i < 4; i++) cards += '<div class="oc-sc oc-f' + (i + 1) + '" style="--i:' + (i + 1) + ';--t:' + CV_T[i + 1] + ';z-index:' + (9 - i) + '" data-ocd="' + i + '"></div>';   /* 뒤 4장 — 업무 파일을 받으면 채움(cvFill) */
    var el = d.createElement("div"); el.id = "obCover"; el.className = rm() ? "oc-rm" : ""; el.setAttribute("role", "region"); el.setAttribute("aria-label", "온보딩북 첫 화면");
    el.innerHTML = '<div class="oc-mb"><i class="oc-b oc-b1"></i><i class="oc-b oc-b2"></i><i class="oc-b oc-b3"></i><div class="oc-grid"></div>' +
      '<div class="oc-mq oc-m1"><div class="oc-mqi">' + mq("삼성화재금융서비스&nbsp;·&nbsp;ONBOARDING BOOK&nbsp;·&nbsp;온보딩북&nbsp;·&nbsp;") + '</div></div><div class="oc-mq oc-m2"><div class="oc-mqi">' + mq("ONBOARDING BOOK&nbsp;·&nbsp;온보딩북&nbsp;·&nbsp;삼성화재금융서비스&nbsp;·&nbsp;") + '</div></div><div class="oc-sw"></div>' + pts + '</div>' +
      '<div class="oc-fr"><div class="oc-ring"><b></b></div><div class="oc-hero"><div class="oc-co"><img class="oc-lg" src="' + H.root + 'assets/samsungfs-logo-white.png" alt="삼성화재금융서비스"></div>' +
      '<div class="oc-en" aria-hidden="true"><div class="oc-l1">' + "ONBOARDING".split("").map(function (c, i) { return '<span style="--i:' + i + ';color:' + CV_L1[i] + '">' + c + '</span>'; }).join("") + '</div><div class="oc-l2">' + "BOOK".split("").map(function (c, i) { return '<span style="--i:' + i + ';color:' + CV_L2[i] + '" data-c="' + c + '">' + c + '</span>'; }).join("") + '</div></div>' +
      '<h1 class="oc-tt" aria-label="삼성화재금융서비스 온보딩북">' + "온보딩북".split("").map(function (c, i) { return '<span class="oc-ch" style="--i:' + i + '">' + c + '</span>'; }).join("") + '</h1>' +
      '<div class="oc-cta"><button type="button" class="oc-go" data-ocgo>시작하기' + svg('<path d="M9 5l7 7-7 7"/>', 20, 2.6) + '</button></div></div>' +
      '<div class="oc-stk"><div class="oc-glow"></div><div class="oc-par"><div class="oc-flo">' + cards + '</div></div></div></div>' +
      '<div class="oc-hn" aria-hidden="true"><span class="oc-ms"><i></i></span><span class="oc-cvr">' + svg('<path d="M6 9l6 6 6-6"/>', 16, 2.6) + '</span><b>SCROLL</b></div>';
    d.body.appendChild(el); CV.el = el; cvFit(); cvFill();   /* #412 ③ 메뉴를 누르는 순간 열 수 있게 #obView 밖(body)에 둠 */
    var par = el.querySelector(".oc-par");   /* 마우스 쪽으로 기울어짐(±8°) */
    var pm = null, praf = 0;   /* 한 프레임에 한 번만 */
    el.addEventListener("pointermove", function (e) {
      if (rm() || CV.leaving) return; pm = e; if (praf) return;
      praf = requestAnimationFrame(function () { praf = 0; var q = el.getBoundingClientRect(), mx = (pm.clientX - q.left) / q.width - .5, my = (pm.clientY - q.top) / q.height - .5; par.style.transform = "rotateY(" + (-16 + mx * 16).toFixed(2) + "deg) rotateX(" + (7 - my * 16).toFixed(2) + "deg)"; });
    });
    el.addEventListener("pointerleave", function () { par.style.transform = ""; });
    return el;
  }
  /* 첫 화면은 한 번만 만들어 숨겨 두고 다시 씀 — 누르는 순간엔 보이기만(무거운 그리기 없음) */
  function cvGet() {
    var el = CV.el && CV.el.isConnected ? CV.el : cvBuild();
    el.getAnimations().forEach(function (x) { x.cancel(); });
    el.classList.remove("oc-out", "oc-in"); el.style.clipPath = ""; el.style.display = "";
    var f0 = el.querySelector(".oc-sc.oc-f0"), pr = el.querySelector(".oc-par"); if (f0) f0.style.visibility = ""; if (pr) pr.style.transform = "";
    cvFit(); return el;
  }
  function cvHide() {
    var el = CV.el; CV.on = false; CV.leaving = false; CV.pend = false; CV.pre = false;
    if (!el) return; el.getAnimations().forEach(function (x) { x.cancel(); }); el.classList.remove("oc-out", "oc-in"); el.style.clipPath = ""; el.style.display = "none";
  }
  function cvPrep() { if (H && !mobile() && (!H.isAdm || H.isAdm()) && !(CV.el && CV.el.isConnected)) { cvBuild(); CV.el.style.display = "none"; } }
  /* 뒤 장 4장 = 업무마다 첫 세부 업무 첫 쪽(흐리게 — 글이 안 읽힘). 화면 밖에서 맞춘 뒤 옮김(첫 화면이 숨어 있어도 쪽이 바르게 짜이게) */
  function cvFill() {
    var el = CV.el; if (!el || !DATA || el.dataset.fill) return;
    var L = flat().filter(function (z) { return !isWc(z.doc); }), seen = {}, picks = [], k = 300 / PW;   /* 첫 화면은 그대로(표지 말고 본문 쪽) */ el.dataset.fill = "1";
    L.forEach(function (z) { if (picks.length < 4 && !seen[z.g.id] && z.doc.pages && z.doc.pages.length) { seen[z.g.id] = 1; picks.push(z); } });
    L.forEach(function (z) { if (picks.length < 4 && picks.indexOf(z) < 0 && z.doc.pages && z.doc.pages.length) picks.push(z); });
    var tmp = d.createElement("div"); tmp.style.cssText = "position:fixed;left:-20000px;top:0;width:320px"; d.body.appendChild(tmp);
    Array.prototype.forEach.call(el.querySelectorAll(".oc-sc[data-ocd]"), function (sc) {
      var z = picks.length ? picks[+sc.dataset.ocd % picks.length] : null; if (!z) { sc.innerHTML = ""; return; }   /* 세부 업무가 4개보다 적으면 돌려 씀(빈 장 없게) */
      tmp.innerHTML = pagesHtml(z, k)[0]; var pe = tmp.querySelector(".ob-page"); if (pe) wrap(pe, z.doc.pages[0]);
      sc.innerHTML = ""; while (tmp.firstChild) sc.appendChild(tmp.firstChild);
    });
    tmp.remove(); fillSite(el.querySelector(".oc-stk"));
  }
  function cvPt(a) {   /* 원 가운데 = 메뉴 탭 가운데(표지 기준 좌표) · 탭이 없으면 위 가운데 */
    var el = CV.el, r = el.getBoundingClientRect();
    if (!a) return { x: r.width / 2, y: 0 };
    var q = a.getBoundingClientRect(); return { x: q.left + q.width / 2 - r.left, y: q.top + q.height / 2 - r.top };
  }
  function obTab() { return d.querySelector('#menu a[href$="onboarding/"]'); }
  function cvOpen(pt, hide, past) {
    var box = d.getElementById("obView"), el = CV.el && CV.el.isConnected ? CV.el : cvGet(); if (!el) return;
    CV.on = true; CV.pend = false; CV.leaving = false;
    if (hide && box) box.classList.add("ob-cvon");
    el.getAnimations().forEach(function (a) { a.cancel(); });
    el.classList.remove("oc-out", "oc-in"); el.style.clipPath = ""; void el.offsetWidth; el.classList.add("oc-in");
    if (rm() || !pt || !el.animate) { if (box) box.classList.add("ob-cvon"); return; }
    var at = " at " + pt.x.toFixed(1) + "px " + pt.y.toFixed(1) + "px)";
    var ca = el.animate([{ clipPath: "circle(0px" + at }, { clipPath: "circle(2200px" + at }], { duration: 1000, easing: "cubic-bezier(.65,0,.35,1)" });
    if (past > 0) ca.currentTime = Math.min(999, past);
    ca.onfinish = function () { var bx = d.getElementById("obView"); if (bx && CV.on && !CV.leaving && CV.el === el) bx.classList.add("ob-cvon"); };
  }
  /* 첫 화면이 다 열리고 나서 한가할 때 뒤에 읽기 화면을 미리 그려 둠 — [시작하기]가 바로 넘어가게 */
  function cvPreDraw() {
    clearTimeout(CV.pdT);
    CV.pdT = setTimeout(function () { (w.requestIdleCallback || function (f) { f(); })(function () { if (CV.on && !CV.leaving && CV.lazy != null && ON && DATA) { NOINTRO = true; ST.pct = PCT0; ST.big = bigNow(); draw(CV.lazy); CV.lazy = null; } }, { timeout: 1500 }); }, 2700);
  }
  /* #532 메뉴에서 들어올 때: 원 없이 — index.html이 투명도로 들임. 다 펼쳐진 표지가 바로, 화려한 등장(#411)은 탭을 연 뒤 처음 한 번만(나타나기 시작할 때부터) */
  var CALMN = false;
  function cvCalm() { var box = d.getElementById("obView"); cvGet(); cvFill(); CV.on = true; CV.pend = false; CV.leaving = false; if (box) box.classList.add("ob-cvon"); cvPreDraw(); }
  function calm(v) { if (v) { CALMN = true; return; } CALMN = false; if (CV.on && CV.el && !rm()) { CV.el.classList.remove("oc-in"); void CV.el.offsetWidth; CV.el.classList.add("oc-in"); } }   /* #558 ⑤ 첫 화면도 들어갈 때마다 */
  /* 읽기 중 첫 쪽에서 위로 휠 · 왼쪽 위 '온보딩북' 글자 → 다시 첫 화면(위 가운데에서 원) */
  function cvShow(tab) {
    if (CV.on || mobile() || !DATA || !d.getElementById("obVp")) return;
    endOff(); CV.want = true;
    cvGet();
    try { history.replaceState(null, "", url()); } catch (e) {}
    if (tab && !rm() && CV.el.animate) { cvCalm(); CV.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" }); return; }   /* #532 메뉴 [온보딩북]을 다시 누름 = 원 없이 투명도만 */
    cvOpen(cvPt(null), false);
  }
  /* 첫 화면 → 읽기: [시작하기] · 아래로 휠 · ↓ · Space · Enter — 표지 카드가 첫 업무 첫 쪽 자리로 날아가 그 쪽이 됨 */
  function cvStart() {
    if (!CV.on || CV.leaving || !CV.el) return;
    if (!DATA) { load().then(function () { if (DATA) cvStart(); }); return; }   /* #482 열쇠를 막 받아 다시 읽는 중이면 다 읽은 뒤 */
    var box = d.getElementById("obView"), el = CV.el, L = flat(); if (!box || !L.length) return;
    CV.leaving = true; CV.want = false; ST.lock = Date.now() + 1300; endOff();
    var wasBig = ST.big; ST.pct = PCT0; ST.big = bigNow();   /* 읽기로 들어오면 PCT0 */
    if (CV.lazy != null) { NOINTRO = true; draw(CV.lazy); CV.lazy = null; wasBig = ST.big; }   /* 아직 안 그린 읽기 화면을 지금(첫 화면 뒤에서) */
    var same = ST.big === wasBig && ST.id === L[0].doc.id && d.getElementById("obVp") && d.querySelector("#obVp .ob-slot");
    var q = d.getElementById("obQ"); if (q && ST.q) { ST.q = ""; q.value = ""; }
    ST.open = {}; ST.auto = {}; ST.id = L[0].doc.id; ST.open[L[0].g.id] = true; ST.auto[L[0].g.id] = true;   /* #405 처음 모습 + 지금 업무 저절로 펼침(#408) */
    drawTree(); if (!same) drawDoc(findDoc(ST.id)); if (ST.big) { ST.cur = 0; bigTo(0, true); } else go(0, true); var scr = box.querySelector(".ob-scroll"); if (scr) scr.scrollTop = 0;   /* 같은 업무가 이미 그려져 있으면 다시 그리지 않음 */
    try { history.replaceState(null, "", url(ST.id)); } catch (e) {}
    var vp = d.getElementById("obVp"), sw = vp && vp.querySelector(".ob-slot .ob-sw"), f0 = el.querySelector(".oc-sc.oc-f0");
    var end = function () { cvHide(); box.classList.remove("ob-cvon", "ob-cvlv"); };   /* 지우지 않고 숨김 — 다시 열 때 바로 */
    if (rm() || !sw || !f0 || !el.animate) { end(); return; }
    var a = f0.getBoundingClientRect(), b = sw.getBoundingClientRect(), S = parseFloat(el.style.getPropertyValue("--s")) || 1;
    var fw = 300 * S, fh = 425 * S, fx = a.left + a.width / 2 - fw / 2, fy = a.top + a.height / 2 - fh / 2;
    var fly = d.createElement("div"); fly.className = "oc-fly";
    fly.style.cssText = "left:" + b.left + "px;top:" + b.top + "px;width:" + b.width + "px;height:" + b.height + "px";
    Array.prototype.forEach.call(sw.childNodes, function (n) { fly.appendChild(n.cloneNode(true)); });
    fly.insertAdjacentHTML("beforeend", '<div class="oc-flc" style="transform:scale(' + (b.width / 300).toFixed(4) + ')">' + cvCard() + '</div>');
    fly.style.transform = "translate(" + (fx - b.left).toFixed(1) + "px," + (fy - b.top).toFixed(1) + "px) scale(" + (fw / b.width).toFixed(4) + ") rotate(-3deg)";
    d.body.appendChild(fly); f0.style.visibility = "hidden"; sw.style.opacity = "0.001";   /* 12-16 사용자 PC 측정: 끝에 진짜 쪽을 그때 처음 그리느라 0.28초 멈춤 → 날아오는 동안 미리 그려 두게 visibility 대신 거의 투명 */
    box.classList.remove("ob-cvon"); box.classList.add("ob-cvlv"); el.classList.add("oc-out");
    void fly.offsetWidth;
    setTimeout(function () { fly.classList.add("oc-go"); fly.style.transform = "none"; fly.style.boxShadow = "0 18px 40px -24px rgba(18,18,26,.35)"; }, 120);
    setTimeout(function () {   /* 바탕이 걷히며 왼쪽 메뉴 · 오른쪽 카드가 들어옴 */
      box.classList.remove("ob-cvlv");
      var side = box.querySelector(".ob-side"), o = { duration: 580, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" };
      if (side) side.animate([{ transform: "translateX(-24px)", opacity: 0 }, { transform: "none", opacity: 1 }], o);
      [d.getElementById("obInfo"), d.getElementById("obRail")].forEach(function (x) { if (x && !x.hidden) x.animate([{ transform: "translateY(16px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 580, delay: 60, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" }); });
      placeInd(true);
    }, 520);
    setTimeout(function () { sw.style.opacity = ""; fly.remove(); end(); }, 1060);
  }
  /* ---------- #452 · #453 휴대폰(< 768) · 태블릿(768 ~ 1023) — 목록 ↔ 읽기가 옆으로 밀림 · 업무 카드 + 쪽이 한 줄로 · 확대 막대 · 두 손가락 확대 · 목차 서랍 ---------- */
  var MV = { el: null, kind: "", built: false, rd: false, pushed: false, cur: -1, docs: [], slots: [], mk: [], k: 1, zi: 0, fitP: false, z: 1, dOpen: {}, io: null, raf: 0, ztT: 0, sig: "" };
  var MZ = [1, 1.25, 1.5, 2];
  var MI = {
    back: '<path d="M15 5l-7 7 7 7"/>', toc: '<path d="M4 7h16M4 12h16M4 17h10"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', go: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    srch: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>', up: '<path d="M6 15l6-6 6 6"/>', dn: '<path d="M6 9l6 6 6-6"/>', ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    fit: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', zoom: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5M11 8v6M8 11h6"/>'
  };
  function phone() { return w.innerWidth < 768; }
  function mTop() { var b = d.querySelector(".bar"); var y = b ? Math.round(b.getBoundingClientRect().bottom) : 52; return y > 20 && y < 160 ? y : barH(); }   /* 맨 위 사이트 메뉴 줄 바로 아래부터 */
  function mOn() { return !!(MV.el && MV.el.isConnected && mobile()); }
  function mVp() { return d.getElementById("mfVp"); }
  function mPad() { return MV.kind === "t" ? 32 : 12; }
  function mPselHtml() {
    var ct = curTeam() === ALL ? { name: "전체" } : (DATA.teams || []).filter(function (z) { return z.id === curTeam(); })[0] || {};
    return '<div class="ob-psw"><button type="button" class="ob-psel" data-obpsel aria-haspopup="listbox" aria-expanded="false"><span class="pi">' + svg(TEAM_IC, 18, 2.2) + '</span><span class="pn">' + esc(ct.name || "파트") + '</span><span class="cv">' + svg(MI.dn, 16, 2.6) + '</span></button></div>';
  }
  function mFoldHtml() { return '<div class="ob-fold"><button type="button" data-mff="0">' + svg(MI.up, 13, 2.6) + '<span class="fx">모두 접기</span></button><button type="button" data-mff="1">' + svg(MI.dn, 13, 2.6) + '<span class="fx">모두 펴기</span></button></div>'; }
  function mHomeHtml() {
    var one = '<span>삼성화재금융서비스<i>·</i></span><span>ONBOARDING BOOK<i>·</i></span><span>온보딩북<i>·</i></span>', mq = "";
    for (var i = 0; i < 6; i++) mq += one;   /* 짝수 번 — 반 바퀴(-50%)가 처음과 같은 모습 */
    return '<section class="mf-home" id="mfHome" aria-label="온보딩북 목록"><div class="mf-col">' +
      '<div class="ob-ttl mf-ttl"><b>온보딩북</b><span class="ob-chip ob-test">테스트 중</span></div>' +
      '<div class="mf-hero"><i class="rg a"></i><i class="rg b"></i><span class="co">삼성화재금융서비스</span><span class="tt">온보딩북</span><span class="en">ONBOARDING BOOK</span>' +
      '<button type="button" class="go" data-mfgo>처음부터 읽기' + svg(MI.go, 18, 2.6) + '</button><div class="mq" aria-hidden="true"><div>' + mq + '</div></div></div>' +
      '<div class="mf-ctl">' + mPselHtml() + '<label class="mf-srch">' + svg(MI.srch, 18, 2.3) + '<input type="search" id="obQ" placeholder="업무 검색" autocomplete="off" enterkeyhint="search" value="' + esc(ST.q) + '" aria-label="업무 검색"></label>' + mFoldHtml() + '</div>' +
      '<nav class="ob-tree" id="mfTree" aria-label="업무"></nav><div class="mf-none" id="mfNone">찾는 업무가 없어요.</div></div></section>';
  }
  function mReadHtml(kind) {
    var tab = kind === "t", zb = function (cls, aria, ic, txt) { return '<button type="button" class="zb ' + cls + '" data-mz="' + cls + '" aria-label="' + aria + '">' + ic + (txt || "") + '</button>'; };
    var pm = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>', pp = pm.replace('d="M5 12h14"', 'd="M5 12h14M12 5v14"');
    return '<section class="mf-read" id="mfRead" aria-hidden="true"><header class="mf-hd"><button type="button" class="mf-ib" data-mfback aria-label="목록으로">' + svg(MI.back, 22, 2.6) + '</button>' +
      (tab ? '<button type="button" class="mf-tb" data-mftoc aria-haspopup="dialog">' + svg(MI.toc, 20, 2.4) + '목차</button>' : '') +
      '<div class="mf-ht" id="mfHt"><span class="g"></span><span class="t"></span></div>' + (tab ? '' : '<button type="button" class="mf-ib" data-mftoc aria-label="목차" aria-haspopup="dialog">' + svg(MI.toc, 22, 2.4) + '</button>') + '</header>' +
      '<div class="mf-vp" id="mfVp"><div class="mf-pg" id="mfPg"></div></div>' +
      '<div class="mf-pn" id="mfPn"><b class="pn">1</b><span>/ 1</span></div>' +
      '<div class="mf-zb" id="mfZb" role="toolbar" aria-label="확대">' + zb("zdn", "작게", pm) + '<span class="zn"><b class="zv">100</b><small>%</small></span>' + zb("zup", "크게", pp) + '<i></i>' +
      (tab ? zb("zw", "확대", svg(MI.zoom, 16, 2.3), "확대") + zb("zp", "쪽맞춤", svg(MI.fit, 16, 2.3), "쪽맞춤") : zb("zw", "폭맞춤", svg(MI.fit, 16, 2.3), "폭맞춤")) + '</div>' +
      '<div class="mf-zt" id="mfZt" role="status"></div><div class="mf-bd" data-mfbd></div>' +
      '<aside class="mf-sh" id="mfSh" role="dialog" aria-label="목차" aria-hidden="true"><div class="sht"><b>목차</b><button type="button" class="mf-ib" data-mfshx aria-label="닫기">' + svg(MI.x, 20, 2.4) + '</button></div>' +
      '<div class="shc">' + mPselHtml() + mFoldHtml() + '</div><div class="shs" id="mfShs"><nav class="ob-tree" id="mfTreeS" aria-label="목차"></nav></div></aside></section>';
  }
  /* 업무 목록(목록 화면 · 서랍 같은 모양) — 검색어가 있으면 맞는 업무만 펼쳐서 · 숫자도 맞는 개수 */
  function mTreeHtml(open, q) {
    var t = tree(), html = "", hit = 0, cv = svg(MI.dn, 16, 2.4);
    t.forEach(function (x) {
      var gm = q && x.g.name.toLowerCase().indexOf(q) > -1;
      var docs = q && !gm ? x.docs.filter(function (dd) { return dd.title.toLowerCase().indexOf(q) > -1; }) : x.docs;
      if (!docs.length) return; hit += docs.length;
      var op = q ? true : !!open[x.g.id], sel = ST.id === x.cov.id, cur = sel || docs.some(function (dd) { return dd.id === ST.id; });
      html += '<div class="ob-grp" data-g="' + esc(x.g.id) + '" data-open="' + op + '"><button type="button" class="ob-gh' + (cur ? ' cur' : '') + (sel ? ' sel' : '') + '" aria-expanded="' + op + '"><span class="gn">' + mk(x.g.name, gm ? q : "") + '</span><span class="gc">' + docs.length + '</span><span class="cv">' + cv + '</span></button>' +
        '<ul class="ob-sub">' + subHtml(docs, q, gm) + '</ul></div>';
    });
    return { html: html, hit: hit };
  }
  function mTrees(which) {
    var h = d.getElementById("mfTree"), s = d.getElementById("mfTreeS"), q = ST.q.trim().toLowerCase();
    if (h && which !== "s") {
      var none = !flat().length, r = mTreeHtml(ST.open, q), no = d.getElementById("mfNone");
      h.innerHTML = r.html; h.hidden = !r.hit;
      if (no) { no.textContent = none ? "아직 올라온 업무가 없어요." : "찾는 업무가 없어요."; no.classList.toggle("on", !r.hit); }
      var go = MV.el && MV.el.querySelector("[data-mfgo]"); if (go) go.disabled = none;
    }
    if (s && which !== "h") s.innerHTML = mTreeHtml(MV.dOpen, "").html;
  }
  function mPselSync() { Array.prototype.forEach.call(d.querySelectorAll("#obView.mf .ob-psel .pn"), function (x) { var ct = curTeam() === ALL ? { name: "전체" } : (DATA.teams || []).filter(function (z) { return z.id === curTeam(); })[0] || {}; x.textContent = ct.name || "파트"; }); }
  /* 업무 줄 펼치기 · 접기(PC grpSet과 같은 움직임 — 높이 0 ↔ 내용 0.32초 · 줄 차례 30ms) */
  function mGrp(grp, open, set, still) {   /* still = 목록을 굴리지 않음([모두 펴기] · [모두 접기]) */
    var a = grp.querySelector(".ob-gh"), sub = grp.querySelector(".ob-sub"); if (!a) return;
    set[grp.dataset.g] = open;
    if ((a.getAttribute("aria-expanded") === "true") === open) return;
    a.setAttribute("aria-expanded", open);
    if (rm() || !sub || !sub.animate || !grp.offsetParent) { grp.dataset.open = open; if (open && !still && sub && grp.offsetParent) mReveal(grp, a, sub, null); return; }
    /* #575 ② 움직이던 중이면 지금 보이는 높이에서 이어감 */
    var was = sub.getAnimations(), mid = was.length > 0, hNow = mid ? sub.getBoundingClientRect().height : 0, cs = mid ? getComputedStyle(sub) : null, mtNow = mid ? cs.marginTop : "0px", mbNow = mid ? cs.marginBottom : "0px", opNow = mid ? cs.opacity : 1;
    was.forEach(function (x) { x.cancel(); });
    var an;
    if (open) {
      grp.dataset.open = true; grp.classList.add("anim");
      Array.prototype.forEach.call(sub.children, function (li, j) { li.style.setProperty("--j", j); });
      var h = sub.offsetHeight, mt0 = parseFloat(getComputedStyle(sub).marginTop) || 0; sub.style.overflow = "hidden";
      grp.__ga = { open: true, full: grp.getBoundingClientRect().height };
      an = sub.animate([{ height: hNow + "px", marginTop: mtNow, marginBottom: mbNow, opacity: opNow }, { height: h + "px", opacity: 1 }], { duration: 320, easing: "cubic-bezier(.16,1,.3,1)" });
      an.onfinish = function () { grp.__ga = null; sub.style.overflow = ""; grp.classList.remove("anim"); };
      if (!still) mReveal(grp, a, sub, an, h, mt0);
    } else {
      grp.classList.remove("anim"); sub.style.overflow = "hidden";
      grp.__ga = { open: false };
      an = sub.animate([{ height: (mid ? hNow : sub.offsetHeight) + "px", opacity: opNow }, { height: "0px", marginTop: "0px", marginBottom: "0px", opacity: 0 }], { duration: 280, easing: "cubic-bezier(.16,1,.3,1)" });
      an.onfinish = function () { grp.__ga = null; if (a.getAttribute("aria-expanded") !== "true") grp.dataset.open = false; sub.style.overflow = ""; };
    }
    grp.__ga.an = an; an.oncancel = function () { if (grp.__ga && grp.__ga.an === an) grp.__ga = null; };
  }
  /* #577 ⑤ 휴대폰 · 태블릿 목차 시트: 업무를 펴면 하위 업무가 다 보이게(PC 왼쪽 메뉴와 같은 규칙). 첫 화면 목록은 화면 전체가 굴러가는 곳이라 해당 없음 */
  function mReveal(grp, a, sub, an, h, mt0) {
    var sc = grp.closest("#mfShs"); if (!sc) return;
    var adj = 0;
    Array.prototype.some.call(sc.querySelectorAll(".ob-grp"), function (g) {
      if (g === grp) return true; var z = g.__ga; if (!z) return false;
      var gh = g.getBoundingClientRect().height, ah = (g.querySelector(".ob-gh") || g).getBoundingClientRect().height;
      adj += z.open ? Math.max(0, z.full - gh) : -Math.max(0, gh - ah); return false;
    });
    var r = a.getBoundingClientRect(), gTop = r.top + adj, mt = mt0 == null ? parseFloat(getComputedStyle(sub).marginTop) || 0 : mt0;
    w.OBP.reveal(sc, gTop, gTop + r.height + mt + (h == null ? sub.offsetHeight : h), an, 320);
  }
  function mBuild(box, kind) {
    MV.io && MV.io.disconnect();
    box.className = "ob mf " + kind + (rm() ? "" : " mf-in");
    box.style.setProperty("--bt", mTop() + "px");
    box.innerHTML = mHomeHtml() + mReadHtml(kind);
    MV.el = box; MV.kind = kind; MV.built = false; MV.rd = false; MV.cur = -1; MV.docs = []; MV.slots = []; MV.mk = []; MV.zi = 0; MV.fitP = false; MV.z = 1;
    d.body.classList.add("ob-mf");
    mTrees();
    clearTimeout(MV.inT); MV.inT = setTimeout(function () { box.classList.remove("mf-in"); }, 900);   /* 처음 한 번만 카드 → 조절 줄 → 목록이 차례로 떠오름 */
    var vp = mVp();
    vp.addEventListener("scroll", function () { if (!MV.raf) MV.raf = requestAnimationFrame(mTrack); }, { passive: true });
    mPinch(vp); mSwipe(d.getElementById("mfSh"));
  }
  /* 읽기 = 모든 세부 업무(지금 고른 파트)가 업무 카드 + A4 쪽으로 한 줄. 쪽 내용은 화면 가까이 올 때 그림 */
  function mK() { var vp = mVp(), W = (vp && vp.clientWidth) || d.documentElement.clientWidth || w.innerWidth; return Math.max(0.2, (W - 2 * mPad()) / PW); }
  function mOwners(doc) {
    var os = owners(doc); if (!os.length) return '<span class="no">아직 정해지지 않았어요</span>';
    return os.map(function (o) {
      var nm = esc(o.name) + (o.rank ? " " + esc(o.rank) : ""), tel = o.tel ? '<a href="tel:' + esc(String(o.tel).replace(/[^\d+]/g, "")) + '">' + esc(o.tel) + '</a>' : o.ext ? '<span class="ex">내선 ' + esc(o.ext) + '</span>' : "";
      return '<span class="w"><span class="nm">' + nm + '</span>' + (tel ? ' ' + tel : '') + '</span>';
    }).join("");
  }
  function mCard(z, di) {
    var team = teamOf(z.doc), tab = MV.kind === "t";
    var l = '<div class="pt"><span class="ob-tm">' + svg(TEAM_IC, 16, 2.2) + esc(team.name || "—") + '</span></div><div class="g">' + esc(z.g.name) + (offOf(z.doc) ? '' : ' · ' + pubNo(z.doc)) + '</div><div class="tt">' + esc(z.doc.title) + pvTag(z.doc) + '</div>';
    var r = '<dl><dt>담당자</dt><dd>' + mOwners(z.doc) + '</dd><dt>마지막 수정</dt><dd>' + day(z.doc.updated) + '</dd></dl>' +
      '<div class="bt"><button type="button" class="ob-btn ob-b2" data-obprint title="인쇄할 범위를 골라 A4로 인쇄">' + svg(ICO.print, 16, 2.3) + '인쇄</button><button type="button" class="ob-btn ob-b2 ob-pdfb" data-obpdf title="인쇄할 범위를 골라 A4 PDF로 받기">' + pdfLabel(false) + '</button></div>';
    return '<div class="mf-dc" data-di="' + di + '">' + (tab ? '<div class="l">' + l + '</div><div class="r">' + r + '</div>' : l + r) + '</div>';
  }
  function mBody() {
    var pg = d.getElementById("mfPg"); if (!pg) return;
    var L = flat(), html = [], slots = [];
    L.forEach(function (z, di) {
      if (isWc(z.doc) && MV.kind === "m") { html.push('<div class="mf-wc" data-di="' + di + '"></div>'); return; }   /* #557 H 휴대폰: 화면 너비에 다시 놓은 표지 */
      if (!isWc(z.doc)) html.push(mCard(z, di));
      (z.doc.pages || []).forEach(function (p, i) { slots.push({ di: di, pg: i, z: z }); html.push('<div class="ob-sw mf-sl" data-di="' + di + '" data-sp="' + i + '"></div>'); });
    });
    html.push('<div class="mf-end"><span class="ei">' + svg(MI.ok, 20, 2.6) + '</span><b>마지막 페이지예요</b><span>모든 업무를 다 봤어요.</span><button type="button" class="ob-btn ob-b2" data-mftop>' + svg(MI.up, 17, 2.6) + '맨 처음으로</button></div>');
    pg.innerHTML = L.length ? html.join("") : '<div class="mf-end"><b>아직 올라온 업무가 없어요</b><span>업무가 올라오면 여기서 볼 수 있어요.</span></div>';
    MV.docs = L; MV.slots = slots; MV.built = true; MV.cur = -1; MV.sig = curTeam();
    var sl = pg.querySelectorAll(".mf-sl"), cs = {}, mkA = []; Array.prototype.forEach.call(pg.querySelectorAll(".mf-dc, .mf-wc"), function (c) { cs[c.dataset.di] = c; });
    slots.forEach(function (s, i) { s.el = sl[i]; });
    /* 지금 업무 · 쪽을 고르는 표시: 업무 카드 위끝 = 그 업무 1쪽, 쪽 위끝 = 그 쪽 */
    var si = 0; L.forEach(function (z, di) { if (cs[di]) mkA.push({ el: cs[di], di: di, pg: 0 }); while (si < slots.length && slots[si].di === di) { mkA.push({ el: slots[si].el, di: di, pg: slots[si].pg }); si++; } });
    MV.mk = mkA;
    var ht = d.getElementById("mfHt"), pn = d.getElementById("mfPn"); if (!L.length && ht) { ht.querySelector(".g").textContent = ""; ht.querySelector(".t").textContent = "업무 없음"; } if (pn) pn.hidden = !L.length;
    mSize(); mWatch();
  }
  function mWc() { Array.prototype.forEach.call(d.querySelectorAll("#mfPg .mf-wc"), function (e) { var z = MV.docs[+e.dataset.di]; if (!z) return; e.innerHTML = wcMob(metaOf(z), H.root, (parseFloat(e.style.width) || 351) - 40); fillSite(e); }); wcFont(); }
  w.addEventListener("ob-wcfont", function () { if (MV.el && MV.el.isConnected && MV.built) mWc(); });
  function mZ() { return MV.fitP ? mZP() : MZ[MV.zi]; }
  function mZP() { var vp = mVp(); return Math.min(1, (((vp && vp.clientHeight) || w.innerHeight) - 24) / (PH * MV.k)); }
  function mSize() {
    MV.k = mK(); MV.z = mZ();
    var k = MV.k, s = k * MV.z, cw = Math.round(PW * k) + "px", sw = (PW * s).toFixed(2) + "px", sh = (PH * s).toFixed(2) + "px";
    MV.slots.forEach(function (x) { var e = x.el; e.style.width = sw; e.style.height = sh; var p = e.firstChild; if (p) p.style.transform = "scale(" + s.toFixed(5) + ")"; });
    Array.prototype.forEach.call(d.querySelectorAll("#mfPg .mf-dc, #mfPg .mf-end, #mfPg .mf-wc"), function (c) { c.style.width = cw; });
    if (MV.wcw !== cw || !d.querySelector("#mfPg .mf-wc .cvf")) { MV.wcw = cw; mWc(); }
    MV.el.classList.toggle("zin", MV.z > 1.001);
    mZbSync();
  }
  function mFill(e) {
    if (!e || e.firstChild) return;
    var x = MV.slots[+e.dataset.slot] || MV.slots.filter(function (q) { return q.el === e; })[0]; if (!x) return;
    var s = MV.k * MV.z;
    e.innerHTML = pageHtml(metaOf(x.z), x.pg, { root: H.root }).replace('class="ob-page"', 'class="ob-page" style="transform:scale(' + s.toFixed(5) + ')"');
    var pe = e.querySelector(".ob-page"); if (pe) wrap(pe, x.z.doc.pages[x.pg]); fillSite(e);
  }
  function mWatch() {
    MV.slots.forEach(function (x, i) { x.el.dataset.slot = i; });
    if (MV.io) MV.io.disconnect();
    var vp = mVp();
    if (!w.IntersectionObserver) { MV.slots.forEach(function (x) { mFill(x.el); }); return; }
    MV.io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { mFill(e.target); MV.io.unobserve(e.target); } }); }, { root: vp, rootMargin: "150% 100% 150% 100%" });
    MV.slots.forEach(function (x) { MV.io.observe(x.el); });
  }
  /* 스크롤: 화면 위에서 35% 줄에 걸린 업무 · 쪽 — 머리 두 줄 · 쪽 알약 · 목차 표시가 따라감 */
  function mAt(line) { var a = MV.mk, lo = 0, hi = a.length - 1, i = 0; while (lo <= hi) { var m = (lo + hi) >> 1; if (a[m].el.offsetTop <= line) { i = m; lo = m + 1; } else hi = m - 1; } return a[i]; }
  function mTrack() {
    MV.raf = 0; var vp = mVp(); if (!vp || !MV.mk.length) return;
    var m = mAt(vp.scrollTop + vp.clientHeight * 0.35); if (!m) return;
    var n = (MV.docs[m.di].doc.pages || []).length || 1, pn = d.getElementById("mfPn");
    if (pn) { var b = pn.querySelector(".pn"), sp = pn.querySelector("span"), wv = isWc(MV.docs[m.di].doc), t1 = wv ? "표지" : String(m.pg + 1), t2 = wv ? "" : "/ " + n; if (b.textContent !== t1) b.textContent = t1; if (sp.textContent !== t2) sp.textContent = t2; }
    if (m.di !== MV.cur) mDoc(m.di, true);
  }
  function mDoc(di, anim) {
    var z = MV.docs[di]; if (!z) return;
    var prevG = MV.cur > -1 && MV.docs[MV.cur] ? MV.docs[MV.cur].g.id : null;
    MV.cur = di; ST.id = z.doc.id; tfOpen(ST.id);
    var ht = d.getElementById("mfHt");
    if (ht) { ht.querySelector(".g").textContent = isWc(z.doc) ? teamOf(z.doc).name || "" : z.g.name + (offOf(z.doc) ? "" : " · " + pubNo(z.doc)); ht.querySelector(".t").textContent = z.doc.title; if (anim && !rm()) { ht.classList.remove("sw"); void ht.offsetWidth; ht.classList.add("sw"); } }
    if (MV.rd) { try { history.replaceState(null, "", url(z.doc.id)); } catch (e) {} }
    Array.prototype.forEach.call(d.querySelectorAll("#obView.mf .ob-si"), function (x) { x.setAttribute("aria-current", x.dataset.ob === ST.id); });
    ghSync(z.g.id);
    /* 서랍: 큰 업무가 바뀌면 전 것 접고 새 것 펼침(#447처럼) */
    if (prevG !== z.g.id) {
      var S = d.getElementById("mfTreeS");
      if (S) {
        if (prevG) { var og = S.querySelector('.ob-grp[data-g="' + prevG + '"]'); if (og) mGrp(og, false, MV.dOpen); }
        var ng = S.querySelector('.ob-grp[data-g="' + z.g.id + '"]'); if (ng) mGrp(ng, true, MV.dOpen);
      }
    }
  }
  function mJump(id, smooth) {
    var vp = mVp(), di = -1; MV.docs.forEach(function (z, i) { if (z.doc.id === id) di = i; }); if (di < 0) di = 0;
    var c = MV.mk.filter(function (m) { return m.di === di; })[0]; if (!vp || !c) return;
    var y = Math.max(0, c.el.offsetTop - mPad());
    vp.scrollLeft = 0;
    if (smooth && !rm()) vp.scrollTo({ top: y, behavior: "smooth" }); else vp.scrollTop = y;
    mDoc(di, false); mTrack();
  }
  /* 목록 → 읽기: 읽기가 오른쪽에서 들어오고 목록은 왼쪽으로 22% 밀리며 사라짐(0.42초) */
  function mOpen(id, instant, pos) {
    var box = MV.el; if (!box) return;
    if (!MV.built || MV.sig !== curTeam()) mBody();
    if (pos && pos.zi != null) { MV.zi = Math.max(0, Math.min(MZ.length - 1, +pos.zi || 0)); MV.fitP = !!pos.fp && MV.kind === "t"; mSize(); }
    if (pos && pos.y != null) { var vp = mVp(); vp.scrollTop = pos.y; vp.scrollLeft = pos.x || 0; MV.cur = -1; mTrack(); } else mJump(id);
    d.getElementById("mfRead").setAttribute("aria-hidden", "false"); d.getElementById("mfHome").setAttribute("aria-hidden", "true");
    if (!MV.rd) {
      MV.rd = true;
      if (instant || rm()) { box.classList.add("mf-nt"); box.classList.add("rd"); void box.offsetWidth; box.classList.remove("mf-nt"); } else box.classList.add("rd");
    }
    try { history.replaceState(null, "", url(ST.id)); } catch (e) {}
  }
  function mBack(instant) {
    var box = MV.el; if (!box) return;
    mShClose(true);
    if (!MV.rd) return;
    MV.rd = false; MV.pushed = false;
    d.getElementById("mfRead").setAttribute("aria-hidden", "true"); d.getElementById("mfHome").setAttribute("aria-hidden", "false");
    mTrees("h");   /* 읽은 데까지 목록에 표시 */
    if (instant || rm()) { box.classList.add("mf-nt"); box.classList.remove("rd"); void box.offsetWidth; box.classList.remove("mf-nt"); } else box.classList.remove("rd");
  }
  function mBackBtn() {
    if (MV.pushed) { MV.pushed = false; history.back(); return; }   /* 목록에서 들어온 것 = 뒤로 가기와 같음(주소 기록이 쌓이지 않게) */
    try { history.pushState(null, "", url()); } catch (e) {}
    mBack(false);
  }
  /* 목차 서랍: 휴대폰 = 오른쪽 · 태블릿 = 왼쪽(0.38초) · 뒤는 어둡게 · 지금 업무만 펼치고 지금 줄이 위에서 35% 자리 */
  function mShOpen() {
    var box = MV.el, sh = d.getElementById("mfSh"); if (!box || !sh || box.classList.contains("sh")) return;
    var z = MV.docs[MV.cur]; MV.dOpen = {}; if (z) MV.dOpen[z.g.id] = true;
    mTrees("s");
    var s = d.getElementById("mfShs"), a = s && s.querySelector('.ob-si[aria-current="true"]');
    if (s) { s.scrollTop = 0; if (a) { var r = a.getBoundingClientRect(), sr = s.getBoundingClientRect(); s.scrollTop = Math.max(0, r.top - sr.top - s.clientHeight * 0.35); } }
    sh.style.transform = ""; box.classList.add("sh"); sh.setAttribute("aria-hidden", "false");
    var x = sh.querySelector("[data-mfshx]"); if (x) try { x.focus({ preventScroll: true }); } catch (e) {}
  }
  function mShClose(quiet) {
    var box = MV.el, sh = d.getElementById("mfSh"); if (!box || !box.classList.contains("sh")) return;
    box.classList.remove("sh"); if (sh) { sh.setAttribute("aria-hidden", "true"); sh.style.transform = ""; }
    var pm = d.getElementById("obPm"); if (pm) pm.remove();
    if (!quiet) { var b = box.querySelector("[data-mftoc]"); if (b) try { b.focus({ preventScroll: true }); } catch (e) {} }
  }
  /* 서랍을 바깥쪽(휴대폰 오른쪽 · 태블릿 왼쪽)으로 밀면 닫힘 */
  function mSwipe(sh) {
    if (!sh) return; var S = null;
    sh.addEventListener("touchstart", function (e) { if (e.touches.length !== 1) { S = null; return; } S = { x: e.touches[0].clientX, y: e.touches[0].clientY, t: Date.now(), dx: 0, on: false }; }, { passive: true });
    sh.addEventListener("touchmove", function (e) {
      if (!S) return; var dx = e.touches[0].clientX - S.x, dy = e.touches[0].clientY - S.y, dir = MV.kind === "t" ? -1 : 1;
      if (!S.on) { if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy) * 1.2) { if (Math.abs(dy) > 12) S = null; return; } S.on = true; sh.style.transition = "none"; }
      S.dx = dir > 0 ? Math.max(0, dx) : Math.min(0, dx); sh.style.transform = "translateX(" + S.dx + "px)"; e.preventDefault();
    }, { passive: false });
    sh.addEventListener("touchend", function () {
      if (!S || !S.on) { S = null; return; } sh.style.transition = "";
      var v = Math.abs(S.dx) / Math.max(1, Date.now() - S.t);
      if (Math.abs(S.dx) > Math.min(90, sh.offsetWidth * 0.3) || v > 0.5) mShClose(); else sh.style.transform = "";
      S = null;
    });
  }
  /* 확대: 폭맞춤 → ×1.25 → ×1.5 → ×2(태블릿은 폭맞춤 아래 쪽맞춤) · % = 쪽 실제 폭 ÷ 794 · 보던 쪽 · 자리 그대로 */
  function mZbSync() {
    var zb = d.getElementById("mfZb"); if (!zb) return;
    zb.querySelector(".zv").textContent = Math.round(MV.k * MV.z * 100);
    zb.querySelector(".zdn").disabled = MV.kind === "t" ? MV.fitP : MV.zi === 0;
    zb.querySelector(".zup").disabled = !MV.fitP && MV.zi >= MZ.length - 1;
    var p = zb.querySelector(".zp"), wb = zb.querySelector(".zw");
    if (p) { p.classList.toggle("on", MV.fitP); p.setAttribute("aria-pressed", MV.fitP); }
    if (wb) { var on = !MV.fitP && MV.zi === 0; wb.classList.toggle("on", on); wb.setAttribute("aria-pressed", on); }
  }
  function mZoomTo(zi, fitP, msg, ax, ay) {
    var vp = mVp(); if (!vp) return;
    if (ax == null) { ax = vp.clientWidth / 2; ay = vp.clientHeight * 0.35; }
    var cy = vp.scrollTop + ay, cx = vp.scrollLeft + ax, m = mAt(cy), el = m && m.el, fy = 0, fx = 0;
    if (el) { fy = (cy - el.offsetTop) / Math.max(1, el.offsetHeight); fx = (cx - el.offsetLeft) / Math.max(1, el.offsetWidth); }
    MV.zi = zi; MV.fitP = fitP; mSize();
    if (el) { vp.scrollTop = el.offsetTop + fy * el.offsetHeight - ay; vp.scrollLeft = MV.z > 1.001 ? Math.max(0, el.offsetLeft + fx * el.offsetWidth - ax) : 0; }
    mTrack();
    if (msg) { var zt = d.getElementById("mfZt"); if (zt) { zt.textContent = msg; zt.classList.add("on"); clearTimeout(MV.ztT); MV.ztT = setTimeout(function () { zt.classList.remove("on"); }, 1100); } }
  }
  function mPct(z) { return Math.round(MV.k * z * 100) + "%"; }
  function mZbClick(k) {
    var tab = MV.kind === "t";
    if (k === "zup") { if (MV.fitP) mZoomTo(0, false, mPct(1)); else if (MV.zi < MZ.length - 1) mZoomTo(MV.zi + 1, false, mPct(MZ[MV.zi + 1])); }
    else if (k === "zdn") { if (MV.zi > 0) mZoomTo(MV.zi - 1, false, mPct(MZ[MV.zi - 1])); else if (tab && !MV.fitP) mZoomTo(0, true, "쪽맞춤"); }
    else if (k === "zw") mZoomTo(0, false, tab ? "확대" : "폭맞춤");
    else if (k === "zp") mZoomTo(0, !MV.fitP, MV.fitP ? "확대" : "쪽맞춤");
  }
  /* 두 손가락 벌리기 · 오므리기 = 같은 단계 확대(손가락 사이 지점 기준) — 움직이는 동안은 그 자리에서 미리 보여 주고, 손을 떼면 가까운 단계로 */
  function mPinch(vp) {
    var P = null, pg = d.getElementById("mfPg");
    var dist = function (t) { var a = t[0], b = t[1]; return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) || 1; };
    vp.addEventListener("touchstart", function (e) {
      if (e.touches.length !== 2) return; e.preventDefault();
      var a = e.touches[0], b = e.touches[1], r = vp.getBoundingClientRect();
      P = { d0: dist(e.touches), ax: (a.clientX + b.clientX) / 2 - r.left, ay: (a.clientY + b.clientY) / 2 - r.top, r: 1 };
      pg.style.transformOrigin = (vp.scrollLeft + P.ax).toFixed(1) + "px " + (vp.scrollTop + P.ay).toFixed(1) + "px"; pg.style.willChange = "transform";
    }, { passive: false });
    vp.addEventListener("touchmove", function (e) {
      if (!P || e.touches.length !== 2) return; e.preventDefault();
      var lo = (MV.kind === "t" ? mZP() : 1) / MV.z, hi = MZ[MZ.length - 1] / MV.z;
      P.r = Math.max(lo * 0.85, Math.min(hi * 1.15, dist(e.touches) / P.d0));
      pg.style.transform = "scale(" + P.r.toFixed(4) + ")";
    }, { passive: false });
    var end = function (e) {
      if (!P || (e.touches && e.touches.length >= 2)) return;
      var tz = MV.z * P.r, opts = MZ.map(function (z, i) { return { zi: i, fp: false, z: z }; }), ax = P.ax, ay = P.ay, moved = Math.abs(Math.log(P.r)) > Math.log(1.08);
      if (MV.kind === "t") opts.unshift({ zi: 0, fp: true, z: mZP() });
      var best = opts[0]; opts.forEach(function (o) { if (Math.abs(Math.log(o.z / tz)) < Math.abs(Math.log(best.z / tz))) best = o; });
      pg.style.transform = ""; pg.style.transformOrigin = ""; pg.style.willChange = ""; P = null;
      if (!moved || (best.zi === MV.zi && best.fp === MV.fitP)) return;
      mZoomTo(best.zi, best.fp, best.fp ? "쪽맞춤" : mPct(best.z), ax, ay);
    };
    vp.addEventListener("touchend", end); vp.addEventListener("touchcancel", end);
  }
  /* 화면 폭이 바뀜(돌리기 등): 휴대폰 ↔ 태블릿이면 다시 만들고, 아니면 크기만 */
  function mResize() {
    if (!mOn()) return;
    var kind = phone() ? "m" : "t", box = MV.el;
    box.style.setProperty("--bt", mTop() + "px");
    if (kind !== MV.kind) { var rd = MV.rd, id = ST.id; mBuild(box, kind); if (rd) mOpen(id, true); return; }
    if (MV.built) { var c = MV.cur; mZoomTo(MV.zi, MV.fitP, ""); if (c > -1 && MV.cur !== c) mDoc(c, false); }
  }
  function mShow(id, build, boot, pos) {
    var box = d.getElementById("obView"); if (!box || !DATA) return;
    var kind = phone() ? "m" : "t";
    if (build || MV.kind !== kind || !box.querySelector("#mfHome")) mBuild(box, kind);
    if (id && hiddenDoc(id)) { H.toast("볼 수 있는 파트의 업무가 아니에요"); id = ""; try { history.replaceState(null, "", url()); } catch (e) {} }
    if (id) {
      var f = findDoc(id); if (f && f.doc.id !== id) f = null;
      if (f) { mPselSync(); mOpen(id, !MV.rd || !!boot, boot ? pos : null); return; }
      try { history.replaceState(null, "", url()); } catch (e) {}
    }
    mBack(true);
  }
  function mTeam() {
    mPselSync();
    var q = d.getElementById("obQ"); if (q) q.value = "";
    var keep = ST.id && flat().some(function (z) { return z.doc.id === ST.id; });
    mTrees();
    if (MV.rd) { mBody(); mJump(keep ? ST.id : ((flat()[0] || { doc: {} }).doc.id || "")); var sh = d.getElementById("mfSh"); if (MV.el.classList.contains("sh")) mTrees("s"); }
    else MV.built = false;
  }
  function mClick(e) {
    var t = e.target, a;
    if (!t.closest || !t.closest("#obView.mf")) return false;
    if ((a = t.closest(".mf-dc[data-di]"))) { var z0 = MV.docs[+a.dataset.di]; if (z0) ST.id = z0.doc.id; return false; }   /* 카드의 [인쇄] · [PDF 받기] = 그 세부 업무 */
    if (t.closest("[data-mfgo]")) { var L = flat(); if (!L.length) return true; history.pushState(null, "", url(L[0].doc.id)); MV.pushed = true; mOpen(L[0].doc.id, false); return true; }
    if (t.closest("[data-mfback]")) { mBackBtn(); return true; }
    if (t.closest("[data-mftoc]")) { mShOpen(); return true; }
    if (t.closest("[data-mfbd], [data-mfshx]")) { mShClose(); return true; }
    if (t.closest("[data-mftop]")) { var vp = mVp(); if (vp) vp.scrollTo({ top: 0, left: 0, behavior: rm() ? "auto" : "smooth" }); return true; }
    if ((a = t.closest("[data-mz]"))) { mZbClick(a.dataset.mz); return true; }
    var inSh = !!t.closest(".mf-sh"), set = inSh ? MV.dOpen : ST.open, root = inSh ? d.getElementById("mfTreeS") : d.getElementById("mfTree");
    if ((a = t.closest("[data-mff]"))) { var on = a.dataset.mff === "1"; ST.auto = {}; tfAll(on); if (root) Array.prototype.forEach.call(root.querySelectorAll(".ob-grp"), function (g) { mGrp(g, on, set, true); }); return true; }
    if ((a = t.closest(".ob-tf"))) { e.preventDefault(); tfToggle(a); return true; }
    if ((a = t.closest("[data-cvmore]"))) { mShOpen(); return true; }
    if ((a = t.closest(".ob-gh"))) {   /* #557 이름 = 표지 · 화살표 = 접고 펴기 */
      var g = a.parentNode; if (t.closest(".cv")) { mGrp(g, a.getAttribute("aria-expanded") !== "true", set); return true; }
      var ci = wcId(g.dataset.g); if (inSh) { mShClose(true); mJump(ci, false); return true; }
      history.pushState(null, "", url(ci)); MV.pushed = true; mOpen(ci, false); return true;
    }
    if ((a = t.closest("[data-ob]"))) {
      e.preventDefault(); var id = a.dataset.ob;
      if (inSh) { mShClose(true); mJump(id, false); return true; }   /* 서랍이 닫히며 그 업무 맨 위로 */
      history.pushState(null, "", url(id)); MV.pushed = true; mOpen(id, false); return true;
    }
    return false;
  }
  var NOINTRO = false;   /* #392 메뉴에서 들어올 때는 index.html이 왼쪽 칸 · 쪽을 한 번에 들임 */
  w.OBView = { noIntro: function () { NOINTRO = true; }, init: function (hooks) { H = hooks; cvFonts(); setTimeout(cvPrep, 1200); }, render: render, leave: leave, reset: function () { DATA = null; if (CV.el) delete CV.el.dataset.fill; }, permLater: function () { PERM_LATER = true; }, calm: calm, loaded: function () { return load(); }, prefetch: function () { if (!H || mobile()) return; cvPrep(); if (DATA) cvFill(); else load().then(function () { cvFill(); }); }, isCover: function () { return CV.want || CV.on; }, _st: ST, _cv: CV };
})(window);
