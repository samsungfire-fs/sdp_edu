/* 온보딩북 — 관리자 페이지 [온보딩북] (#303 ② 목록 · 큰 업무 관리 · 팀 추가 · 업무 추가/정보)
   쓰는 중인 내용(초안)은 이 브라우저에 사이트 열쇠로 잠가 보관(sc-ob-draft). 자료실 반영은 [자료실에 올리기](⑤단계)에서.
   데이터 모양은 자료실과 같음: { v, groups:[{id,name,icon,order}], teams:[{id,name,order}], docs:[{id,gid,no,title,desc,team,owner,ext,updated,pages,edited,pub}] } */
(function (w) {
  "use strict";
  var d = document, H = null, V = null, M = null, LOADING = null, ST = { q: "", open: null, flash: "" };
  var DKEY = "sc-ob-draft", GKEY = "sc-oba-guide", OKEY = "sc-oba-open";
  var ICONS = ["card", "edu", "mega", "bldg", "people", "gear", "doc", "cal", "chart", "phone", "shield", "box", "folder"];
  function esc(s) { return H.esc(s); }
  function svg(p, s, sw) { return w.OBP.svg(p, s || 18, sw || 2.2); }
  var IC = {
    grip: '<circle cx="9" cy="6" r="1.2"/><circle cx="15" cy="6" r="1.2"/><circle cx="9" cy="12" r="1.2"/><circle cx="15" cy="12" r="1.2"/><circle cx="9" cy="18" r="1.2"/><circle cx="15" cy="18" r="1.2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', srch: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    cv: '<path d="M6 9l6 6 6-6"/>', pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>', ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    up: '<path d="M6 15l6-6 6 6"/>', dn: '<path d="M6 9l6 6 6-6"/>', bin: '<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/>',
    team: '<circle cx="9" cy="8.5" r="3.4"/><path d="M2.8 19.5c1-3.1 3.4-4.8 6.2-4.8s5.2 1.7 6.2 4.8"/><path d="M15.5 5.6a3.3 3.3 0 0 1 0 6.1M17.6 14.9c1.8.6 3 2.2 3.6 4.6"/>'
  };
  function LSget(k) { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } }
  function LSset(k, v) { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch (e) {} }
  function uid(p) { return p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function now() { return new Date().toISOString(); }
  function sorted(a) { return (a || []).slice().sort(function (x, y) { return (x.order || 0) - (y.order || 0); }); }
  /* #321 26/12/08(화) 15:40 */
  var DAYS = "일월화수목금토";
  function when(iso) { if (!iso) return ""; var t = new Date(iso); if (isNaN(t)) return ""; var p = function (n) { return ("0" + n).slice(-2); }; return p(t.getFullYear() % 100) + "/" + p(t.getMonth() + 1) + "/" + p(t.getDate()) + "(" + DAYS[t.getDay()] + ") " + p(t.getHours()) + ":" + p(t.getMinutes()); }
  function me() { return (H.who() || {}).name || ""; }
  function stamp(iso) { if (!iso) return "—"; var t = new Date(iso); if (isNaN(t)) return "—"; var p = function (n) { return ("0" + n).slice(-2); }; return p(t.getMonth() + 1) + "." + p(t.getDate()) + " " + p(t.getHours()) + ":" + p(t.getMinutes()); }

  /* ---------- 초안 보관(이 브라우저 · 잠금) ---------- */
  function blank() { return { v: 1, groups: [], teams: [], docs: [] }; }
  function load() {
    if (M) return Promise.resolve(M);
    if (LOADING) return LOADING;
    var key = H.key();
    if (!key || !(w.SC && SC.box && SC.box.ok)) return Promise.reject(new Error("nokey"));
    var raw = LSget(DKEY);
    var fromLocal = raw ? Promise.resolve().then(function () { return SC.box.open(JSON.parse(raw), key); }).catch(function () { return null; }) : Promise.resolve(null);
    return (LOADING = fromLocal.then(function (o) {
      if (o) return o;
      /* 처음: 자료실에 올라가 있는 것을 가져와 시작(모두 '공개됨') */
      return fetch("data/onboarding.enc.json?t=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
        .then(function (wr) { return wr ? SC.box.open(wr, key).catch(function () { return null; }) : null; })
        .then(function (pub) {
          var o2 = pub || blank();
          (o2.docs || []).forEach(function (x) { x.pub = x.pub || x.updated || now(); x.edited = x.edited || x.pub; x.created = x.created || x.pub; });
          return o2;
        });
    }).then(function (o) {
      o.groups = o.groups || []; o.teams = o.teams || []; o.docs = o.docs || [];
      M = o; LOADING = null; return M;
    }, function (e) { LOADING = null; throw e; }));
  }
  var saveT = 0;
  function save() {
    clearTimeout(saveT);
    var snap = JSON.parse(JSON.stringify(M));
    return SC.box.lock(snap, H.key(), "").then(function (s) { LSset(DKEY, s); return true; }).catch(function () { H.toast("이 브라우저에 저장하지 못했어요. 저장 공간을 확인해 주세요"); return false; });
  }
  function status(x) { return !x.pub ? "wip" : (x.edited && x.edited > x.pub ? "chg" : "pub"); }
  function touch(docs) { var t = now(), by = me(); docs.forEach(function (x) { x.edited = t; x.updated = t; x.editedBy = by; }); }   /* 마지막 수정 = 바꾼 사람 · 때 */
  function teamOf(id) { return M.teams.filter(function (t) { return t.id === id; })[0]; }
  function groupOf(id) { return M.groups.filter(function (g) { return g.id === id; })[0]; }
  function docsIn(gid, skip) { return M.docs.filter(function (x) { return x.gid === gid && x !== skip; }).sort(function (a, b) { return (a.no || 0) - (b.no || 0); }); }
  /* 큰 업무 안 순서: n번째 자리에 넣고 나머지는 1, 2, 3…으로 다시 매김(번호가 바뀐 업무는 '고친 내용 있음') */
  function place(doc, gid, n) {
    var oldG = doc.gid, list = docsIn(gid, doc), moved = [];
    n = Math.max(1, Math.min(list.length + 1, n || list.length + 1));
    list.splice(n - 1, 0, doc); doc.gid = gid;
    list.forEach(function (x, i) { if (x.no !== i + 1 && x !== doc) moved.push(x); x.no = i + 1; });
    if (oldG && oldG !== gid) docsIn(oldG).forEach(function (x, i) { if (x.no !== i + 1) moved.push(x); x.no = i + 1; });
    touch(moved);
  }

  /* ---------- #320 담당자 목록(사무실 배치도 · 창구에서 받아 이 창에서만 씀) ---------- */
  var PEOPLE = null, PLOAD = null;
  function people() {
    if (PEOPLE) return Promise.resolve(PEOPLE);
    return PLOAD || (PLOAD = H.gate("obPeople").then(function (r) {
      PLOAD = null; if (!r || !r.ok || !r.people) throw new Error("nolist");
      PEOPLE = r.people.map(function (x) { return { name: x[0], rank: x[1], tel: x[2], org: x[3] || "", memo: x[4] || "" }; }); return PEOPLE;
    }, function (e) { PLOAD = null; throw e; }));
  }
  var RANKS = ["프로", "파트장", "단장", "대표"];
  function telFix(v) {   /* 숫자만 치면 02-2174-2309 꼴로 */
    var n = String(v || "").replace(/[^\d]/g, "");
    if (/^02\d{7,8}$/.test(n)) return "02-" + n.slice(2, n.length - 4) + "-" + n.slice(-4);
    if (/^0\d{9,10}$/.test(n)) return n.slice(0, 3) + "-" + n.slice(3, n.length - 4) + "-" + n.slice(-4);
    if (/^\d{8}$/.test(n)) return "02-" + n.slice(0, 4) + "-" + n.slice(4);
    return String(v || "").trim();
  }
  /* 담당자 칸: 치는 대로 목록에서 찾아 펼침(↑↓ Enter) → 고르면 오른쪽 칩 '프로 · 02-…' / 목록에 없으면 직급 · 전화 칸 */
  function ownerField(x) {
    return '<div class="oa-f ob-ac" id="oaOwn"><span class="oa-fl">담당자</span><div class="oa-acw"><input class="k-in oa-in" id="oaDo" value="' + esc(x.owner || "") + '" placeholder="예) 홍길동" autocomplete="off" role="combobox" aria-expanded="false" aria-autocomplete="list" aria-controls="oaAcl">' +
      '<span class="ob-auto" id="oaAuto" hidden></span></div><div class="ob-acl" id="oaAcl" role="listbox" hidden></div>' +
      '<div class="oa-man" id="oaMan" hidden><p class="oa-warn" id="oaWarn">목록에 없는 이름이에요. 직급과 전화번호를 입력해 주세요.</p><div class="oa-mang">' +
      '<select class="k-in k-sel oa-in" id="oaRk" aria-label="직급">' + RANKS.map(function (r) { return '<option' + (r === (x.rank || "프로") ? ' selected' : '') + '>' + r + '</option>'; }).join("") + '</select>' +
      '<input class="k-in oa-in" id="oaTel" value="' + esc(x.tel || "") + '" placeholder="02-0000-0000" inputmode="tel" autocomplete="off" aria-label="전화번호"></div></div></div>';
  }
  function ownerWire(box, x) {
    var inp = box.querySelector("#oaDo"), acl = box.querySelector("#oaAcl"), auto = box.querySelector("#oaAuto"), man = box.querySelector("#oaMan"), warn = box.querySelector("#oaWarn");
    var st = { sel: x.owner && x.tel ? { name: x.owner, rank: x.rank || "프로", tel: x.tel } : null, list: [], on: 0, manual: !!(x.owner && x.tel && false), noList: false };
    function chip() { auto.hidden = !st.sel; if (st.sel) auto.textContent = st.sel.rank + " · " + st.sel.tel; man.hidden = !!st.sel || !st.manual; }
    function close() { acl.hidden = true; inp.setAttribute("aria-expanded", "false"); }
    function show() {
      var q = inp.value.trim(); st.list = []; st.on = 0;
      if (!q || !PEOPLE) { close(); return; }
      var a = PEOPLE.filter(function (p) { return p.name.indexOf(q) === 0; }), b = PEOPLE.filter(function (p) { return p.name.indexOf(q) > 0; });
      st.list = a.concat(b).slice(0, 7);
      if (!st.list.length) { close(); return; }
      var dup = {}, twin = false; st.list.forEach(function (p) { if (dup[p.name]) twin = true; dup[p.name] = 1; });
      acl.innerHTML = st.list.map(function (p, i) {
        var k = p.name.indexOf(q), nm = esc(p.name.slice(0, k)) + '<mark>' + esc(p.name.slice(k, k + q.length)) + '</mark>' + esc(p.name.slice(k + q.length));
        return '<button type="button" role="option" data-pi="' + i + '" class="' + (i === st.on ? 'on' : '') + '" aria-selected="' + (i === st.on) + '"><span class="av">' + esc(p.name[0]) + '</span><span>' + nm + ' <span class="rk">' + esc(p.rank) + '</span></span><span class="tel">' + esc(p.tel) + '</span></button>';
      }).join("") + (twin ? '<span class="hint">동명이인이 있어요. 번호로 골라 주세요.</span>' : '');
      acl.hidden = false; inp.setAttribute("aria-expanded", "true");
    }
    function pick(i) { var p = st.list[i]; if (!p) return; inp.value = p.name; st.sel = { name: p.name, rank: p.rank, tel: p.tel }; st.manual = false; close(); chip(); }
    function settle() {   /* 칸을 떠날 때: 목록에 딱 한 명이면 그 사람, 없으면 직접 입력 칸(새로 열었으면 true) */
      var q = inp.value.trim(), was = st.manual && !man.hidden;
      if (st.sel && st.sel.name === q) return false;
      st.sel = null;
      if (!q) { st.manual = false; chip(); return; }
      var hit = (PEOPLE || []).filter(function (p) { return p.name === q; });
      if (hit.length === 1) { st.sel = { name: q, rank: hit[0].rank, tel: hit[0].tel }; st.manual = false; }
      else if (!hit.length) { st.manual = true; warn.textContent = st.noList ? "담당자 목록을 불러오지 못했어요. 직급과 전화번호를 입력해 주세요." : "목록에 없는 이름이에요. 직급과 전화번호를 입력해 주세요."; }
      else { st.manual = false; acl.hidden || close(); show(); }   /* 동명이인: 번호로 고르게 목록을 다시 펼침 */
      chip();
      return !!(st.manual && !was) || hit.length > 1;
    }
    inp.addEventListener("input", function () { if (st.sel && st.sel.name !== inp.value.trim()) { st.sel = null; chip(); } show(); });
    inp.addEventListener("keydown", function (e) {
      if (acl.hidden || !st.list.length) return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); st.on = (st.on + (e.key === "ArrowDown" ? 1 : st.list.length - 1)) % st.list.length; acl.querySelectorAll("[data-pi]").forEach(function (b, i) { b.classList.toggle("on", i === st.on); b.setAttribute("aria-selected", i === st.on); }); }
      else if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); e.stopPropagation(); pick(st.on); }
      else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); }
    }, true);
    acl.addEventListener("mousedown", function (e) { e.preventDefault(); });   /* 고르는 동안 칸 포커스 유지 */
    acl.addEventListener("click", function (e) { var b = e.target.closest("[data-pi]"); if (b) pick(+b.dataset.pi); });
    inp.addEventListener("blur", function () { setTimeout(function () { close(); settle(); }, 120); });
    box.querySelector("#oaTel").addEventListener("blur", function (e) { e.target.value = telFix(e.target.value); });
    people().then(function () { if (document.activeElement === inp) show(); }, function () { st.noList = true; });
    chip();
    return {
      value: function () {
        if (settle()) return { pending: true };   /* 직급 · 전화 칸을 막 열었거나 동명이인 → 한 번 확인하게 */
        var name = inp.value.trim();
        if (!name) return { owner: "", rank: "", tel: "" };
        if (st.sel) return { owner: name, rank: st.sel.rank, tel: st.sel.tel };
        return { owner: name, rank: box.querySelector("#oaRk").value, tel: telFix(box.querySelector("#oaTel").value), manual: true };
      }
    };
  }

  /* ---------- 목록 ---------- */
  function openSet() {
    if (ST.open) return ST.open;
    var o = {}; try { o = JSON.parse(sessionStorage.getItem(OKEY) || "null") || null; } catch (e) {}
    if (!o) { o = {}; var t = sorted(M.teams)[0]; if (t) o[t.id] = true; }   /* 처음엔 첫 팀만 펼침 */
    return (ST.open = o);
  }
  function keepOpen() { try { sessionStorage.setItem(OKEY, JSON.stringify(ST.open)); } catch (e) {} }
  function chip(st) {
    return st === "pub" ? '<span class="ob-chip ob-pub">' + svg(IC.ok, 14, 2.8) + '공개됨</span>' : st === "chg" ? '<span class="ob-chip ob-chg">수정됨</span>' : '<span class="ob-chip ob-wip">작성 중</span>';
  }
  /* #321 목록 '수정 · 등록' 칸: 1줄 '<b>이름</b> 수정 · 때' / 2줄 '이름 등록 · 때'(휴대폰은 1줄만) */
  function whoHtml(x) {
    var e = when(x.edited || x.updated), c = when(x.created);
    return '<span class="ob-who"><span>' + (x.editedBy ? '<b>' + esc(x.editedBy) + '</b> ' : '') + '수정 · ' + (e || "—") + '</span>' +
      (c ? '<span class="rg">' + (x.createdBy ? esc(x.createdBy) + ' ' : '') + '등록 · ' + c + '</span>' : '') + '</span>';
  }
  function draw() {
    if (!V || !M) return;
    var q = ST.q.trim().toLowerCase(), open = openSet(), teams = sorted(M.teams);
    var cnt = { pub: 0, wip: 0, chg: 0 }; M.docs.forEach(function (x) { cnt[status(x)]++; });
    var usedG = {}; M.docs.forEach(function (x) { usedG[x.gid] = 1; });
    var guide = LSget(GKEY) ? '' : '<div class="ob-guide" id="oaGuide"><div class="ob-gs"><span class="ob-gn">1</span><span><b>업무 고르기</b><i>팀을 펼치고 [편집]을 눌러요.</i></span></div>' +
      '<div class="ob-gs"><span class="ob-gn">2</span><span><b>작성하기</b><i>워드처럼 쓰면 돼요. 자동으로 저장돼요.</i></span></div>' +
      '<div class="ob-gs"><span class="ob-gn">3</span><span><b>자료실에 올리기</b><i>올리기 전에는 자료실에 안 보여요.</i></span></div>' +
      '<button type="button" class="ob-btn oa-gx" data-oa="guidex" aria-label="안내 닫기">' + svg(IC.x, 20, 2.4) + '</button></div>';
    var hits = 0, body = teams.map(function (t) {
      var all = M.docs.filter(function (x) { return x.team === t.id; });
      var docs = q ? all.filter(function (x) { return (x.title || "").toLowerCase().indexOf(q) > -1 || (x.owner || "").toLowerCase().indexOf(q) > -1; }) : all;
      if (q && !docs.length) return "";
      hits += docs.length;
      var isOpen = q ? true : !!open[t.id], rows = "";
      if (isOpen) {
        rows = '<div class="ob-trow hd"><span>업무</span><span>담당자</span><span>쪽 수</span><span>수정 · 등록</span><span>상태</span><span></span></div>';
        sorted(M.groups).forEach(function (g) {
          var gd = docs.filter(function (x) { return x.gid === g.id; }).sort(function (a, b) { return (a.no || 0) - (b.no || 0); });
          if (!gd.length) return;
          rows += '<div class="ob-grow"><span class="oa-gname">' + w.OBP.icon(g, 18) + esc(g.name) + '</span></div>';
          rows += gd.map(function (x) {
            return '<div class="ob-trow' + (ST.flash === x.id ? ' oa-new' : '') + '" data-doc="' + esc(x.id) + '"><span class="w">' + (x.no || 1) + '. ' + esc(x.title || "(이름 없음)") + '</span>' +
              '<span class="m oa-own">' + esc(x.owner || "—") + '</span><span class="m">' + ((x.pages || []).length ? x.pages.length + '쪽' : '—') + '</span>' + whoHtml(x) +
              '<span>' + chip(status(x)) + '</span><button type="button" class="ob-eb" data-oa="edit" data-id="' + esc(x.id) + '">' + svg(IC.pen, 17, 2.3) + '편집</button></div>';
          }).join("");
        });
        if (!all.length) rows = '<div class="oa-tempty">아직 업무가 없어요.</div>';
        rows += '<div class="ob-add"><button type="button" class="oa-addb" data-oa="add" data-team="' + esc(t.id) + '">' + svg(IC.plus, 18, 2.6) + '업무 추가</button>' +
          '<span class="oa-tact"><button type="button" class="oa-lnk" data-oa="trename" data-team="' + esc(t.id) + '">팀 이름 바꾸기</button>' +
          (all.length ? '' : '<button type="button" class="oa-lnk er" data-oa="tdel" data-team="' + esc(t.id) + '">팀 지우기</button>') + '</span></div>';
      }
      return '<div class="ob-team" data-open="' + isOpen + '" data-team="' + esc(t.id) + '"><button type="button" class="ob-th" data-oa="toggle" data-team="' + esc(t.id) + '" aria-expanded="' + isOpen + '">' +
        '<span class="oa-tic">' + svg(IC.team, 20, 2.2) + '</span><span class="nm">' + esc(t.name) + '</span><span class="ct">업무 ' + (q ? docs.length + ' / ' : '') + all.length + '개</span><span class="cv">' + svg(IC.cv, 20, 2.4) + '</span></button>' +
        (isOpen ? '<div class="oa-tb">' + rows + '</div>' : '') + '</div>';
    }).join("");
    if (!teams.length) body = '<div class="oa-empty"><span class="ei">' + svg(IC.team, 30, 2) + '</span><b>팀을 먼저 추가해 주세요</b><span>업무는 팀별로 나눠 써요.</span><button type="button" class="ob-btn ob-b1" data-oa="tadd">' + svg(IC.plus, 18, 2.6) + '팀 추가</button></div>';
    else if (q && !hits) body = '<div class="oa-empty"><b>찾는 업무가 없어요</b><span>다른 단어로 검색해 보세요.</span><button type="button" class="ob-btn ob-b2" data-oa="qclr">검색어 지우기</button></div>';
    var cntTxt = '업무 ' + M.docs.length + '개 · 공개 ' + cnt.pub + ' · 작성 중 ' + cnt.wip + ' · 수정됨 ' + cnt.chg;
    var focusQ = d.activeElement && d.activeElement.id === "oaQ", selS = focusQ ? d.activeElement.selectionStart : 0;
    V.innerHTML = '<div class="oa" id="obAdm"><div class="oa-hd"><div class="oa-ht"><div class="oa-tt"><h1 class="k-h1">온보딩북</h1><span class="ob-chip ob-test">테스트 중 · 관리자만</span></div>' +
      '<p class="k-lead">팀별로 업무 안내서를 쓰고 관리해요.</p></div>' +
      '<div class="oa-hb"><button type="button" class="ob-btn ob-b2" data-oa="groups">' + svg(IC.grip, 18, 2.2) + '큰 업무 관리</button><button type="button" class="ob-btn ob-b1" data-oa="tadd">' + svg(IC.plus, 18, 2.6) + '팀 추가</button></div></div>' +
      guide +
      '<div class="oa-tools"><label class="ob-srch">' + svg(IC.srch, 18, 2.3) + '<input type="search" id="oaQ" placeholder="업무 · 담당자 검색" autocomplete="off" value="' + esc(ST.q) + '" aria-label="업무 · 담당자 검색"></label><span class="oa-cnt">' + cntTxt + '</span></div>' +
      '<div class="oa-teams">' + body + '</div>' +
      '<p class="oa-note">' + svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>', 16, 2.3) + '<span>지금은 이 브라우저에만 저장돼요. 자료실 올리기는 다음 단계에서 열려요.</span></p></div>';
    if (focusQ) { var qi = d.getElementById("oaQ"); qi.focus(); try { qi.setSelectionRange(selS, selS); } catch (e) {} }
    if (ST.flash) { var nr = V.querySelector(".oa-new"); if (nr && nr.scrollIntoView) nr.scrollIntoView({ block: "center", behavior: H.reduce ? "auto" : "smooth" }); ST.flash = ""; }
  }

  /* ---------- 창(모달) ---------- */
  function iconBtns(sel, name) {
    return '<div class="oa-icons" role="radiogroup" aria-label="아이콘">' + ICONS.map(function (k) {
      return '<button type="button" role="radio" class="oa-ic" data-icon="' + k + '" aria-checked="' + (k === sel) + '" aria-label="' + k + '">' + w.OBP.icon({ icon: k }, 20) + '</button>';
    }).join("") + '</div>';
  }
  function field(label, inner, hint) { return '<label class="oa-f"><span class="oa-fl">' + label + '</span>' + inner + (hint ? '<span class="oa-fh">' + hint + '</span>' : '') + '</label>'; }
  function inp(id, val, ph, extra) { return '<input class="k-in oa-in" id="' + id + '" value="' + esc(val || "") + '" placeholder="' + esc(ph || "") + '" autocomplete="off"' + (extra || "") + '>'; }
  function modal(title, inner, okLabel, cls) {
    /* 창 틀(#modalBox)은 관리자 페이지가 같이 쓰는 것 — 이벤트는 창마다 새로 생기는 안쪽 틀(.oa-mw)에 붙여야 쌓이지 않음 */
    H.modal.show('<div class="oa-mw"><h3 id="modalT">' + esc(title) + '<button type="button" class="xx rp" data-close aria-label="닫기">' + svg(IC.x, 18, 2.4) + '</button></h3>' + inner +
      '<p class="oa-merr" id="oaErr" role="alert"></p><div class="bt"><button type="button" class="bb g rp" data-close>취소</button><button type="button" class="bb p rp" data-oaok>' + esc(okLabel) + '</button></div></div>', "how oa-m" + (cls ? " " + cls : ""));
    var box = d.querySelector("#modalBox .oa-mw"), f = box.querySelector("input"); if (f) setTimeout(function () { f.focus(); }, 30);
    return box;
  }
  function err(msg) { var e = d.getElementById("oaErr"); if (e) e.textContent = msg || ""; }
  function done(msg) { H.modal.close(); save(); draw(); if (msg) H.toast(msg); }

  function teamAdd() {
    var box = modal("팀 추가", field("팀 이름", inp("oaTn", "", "예) 영업개발파트")), "추가하기");
    box.querySelector("[data-oaok]").addEventListener("click", function () {
      var n = d.getElementById("oaTn").value.trim();
      if (!n) return err("팀 이름을 적어 주세요.");
      if (M.teams.some(function (t) { return t.name === n; })) return err("같은 이름의 팀이 있어요.");
      var t = { id: uid("t"), name: n, order: M.teams.length ? Math.max.apply(null, M.teams.map(function (x) { return x.order || 0; })) + 1 : 1 };
      M.teams.push(t); openSet()[t.id] = true; keepOpen();
      done("'" + n + "' 팀을 추가했어요");
    });
    enterOk(box);
  }
  function teamRename(id) {
    var t = teamOf(id); if (!t) return;
    var box = modal("팀 이름 바꾸기", field("팀 이름", inp("oaTn", t.name, "예) 영업개발파트")), "바꾸기");
    box.querySelector("[data-oaok]").addEventListener("click", function () {
      var n = d.getElementById("oaTn").value.trim();
      if (!n) return err("팀 이름을 적어 주세요.");
      if (M.teams.some(function (x) { return x !== t && x.name === n; })) return err("같은 이름의 팀이 있어요.");
      if (n !== t.name) { t.name = n; touch(M.docs.filter(function (x) { return x.team === t.id; })); }
      done("팀 이름을 바꿨어요");
    });
    enterOk(box);
  }
  var tArm = { id: "", at: 0, el: null };
  function teamDel(id, btn) {   /* #322 두 번 눌러야 지워짐(빨간 글자) */
    var t = teamOf(id); if (!t) return;
    if (M.docs.some(function (x) { return x.team === id; })) { H.toast("업무가 있는 팀은 지울 수 없어요"); return; }
    if (tArm.id !== id || Date.now() - tArm.at > 3000) {
      if (tArm.el && tArm.el !== btn) { tArm.el.classList.remove("arm"); tArm.el.textContent = "팀 지우기"; }
      tArm = { id: id, at: Date.now(), el: btn }; btn.classList.add("arm"); btn.textContent = "한 번 더 누르면 지워져요";
      setTimeout(function () { if (tArm.el === btn && Date.now() - tArm.at >= 2900) { btn.classList.remove("arm"); btn.textContent = "팀 지우기"; tArm = { id: "", at: 0, el: null }; } }, 3000);
      return;
    }
    tArm = { id: "", at: 0, el: null };
    M.teams = M.teams.filter(function (x) { return x !== t; }); delete openSet()[id]; keepOpen(); save(); draw(); H.toast("팀을 지웠어요");
  }
  function enterOk(box) { box.addEventListener("keydown", function (e) { if (e.key === "Enter" && e.target.tagName === "INPUT" && !e.isComposing) { e.preventDefault(); box.querySelector("[data-oaok]").click(); } }); }

  /* 업무 추가 · 업무 정보(편집 화면은 ③단계 — 지금은 정보만) */
  function docForm(doc, teamId) {
    var isNew = !doc, x = doc || { team: teamId, gid: "", no: 0, title: "", owner: "", rank: "", tel: "", desc: "" };
    var gs = sorted(M.groups);
    var gOpts = '<option value="">큰 업무를 골라요</option>' + gs.map(function (g) { return '<option value="' + esc(g.id) + '"' + (g.id === x.gid ? ' selected' : '') + '>' + esc(g.name) + '</option>'; }).join("") + '<option value="+new">+ 새 큰 업무 만들기</option>';
    var tOpts = sorted(M.teams).map(function (t) { return '<option value="' + esc(t.id) + '"' + (t.id === x.team ? ' selected' : '') + '>' + esc(t.name) + '</option>'; }).join("");
    var inner = field("업무 이름", inp("oaDt", x.title, "예) 법인카드 경비 처리")) +
      '<div class="oa-row2">' + field("큰 업무", '<select class="k-in k-sel oa-in" id="oaDg">' + gOpts + '</select>') + field("순서", '<input class="k-in oa-in oa-no" id="oaDn" type="number" min="1" inputmode="numeric" value="' + (x.no || "") + '" placeholder="맨 뒤">') + '</div>' +
      '<div class="oa-newg" id="oaNewG" hidden>' + field("새 큰 업무 이름", inp("oaGn", "", "예) 경비 · 회계")) + iconBtns("doc") + '</div>' +
      field("담당 팀", '<select class="k-in k-sel oa-in" id="oaDteam">' + tOpts + '</select>') +
      ownerField(x) +
      field("한 줄 설명 (선택)", inp("oaDd", x.desc, "예) 매달 사용 내역 정리와 청구")) +
      (isNew ? '' : '<div class="oa-danger"><span>지우면 다음에 올릴 때 자료실에서도 빠져요.</span><button type="button" class="bb g rp oa-del" data-oadel>' + svg(IC.bin, 16, 2.3) + '업무 지우기</button></div>') +
      (isNew ? '' : '<p class="oa-fh oa-later">글 · 사진 편집은 다음 단계에서 열려요.</p>');
    var box = modal(isNew ? "업무 추가" : "업무 정보", inner, isNew ? "추가하기" : "저장하기", "oa-doc");
    var gSel = d.getElementById("oaDg"), newG = d.getElementById("oaNewG"), gIcon = "doc", own = ownerWire(box, x);
    function noHint() { var gid = gSel.value, n = d.getElementById("oaDn"); if (gid && gid !== "+new") n.placeholder = "맨 뒤(" + (docsIn(gid, doc).length + 1) + ")"; else n.placeholder = "1"; }
    gSel.addEventListener("change", function () { newG.hidden = gSel.value !== "+new"; noHint(); if (!newG.hidden) d.getElementById("oaGn").focus(); });
    newG.addEventListener("click", function (e) { var b = e.target.closest("[data-icon]"); if (!b) return; gIcon = b.dataset.icon; newG.querySelectorAll("[data-icon]").forEach(function (z) { z.setAttribute("aria-checked", z === b); }); });
    noHint();
    if (!gs.length) { gSel.value = "+new"; newG.hidden = false; }
    var armed = 0, del = box.querySelector("[data-oadel]");
    if (del) del.addEventListener("click", function () {
      if (Date.now() - armed > 3000) { armed = Date.now(); del.classList.add("arm"); del.lastChild.textContent = "한 번 더 누르면 지워져요"; return; }
      var gid = doc.gid; M.docs = M.docs.filter(function (z) { return z !== doc; });
      var moved = []; docsIn(gid).forEach(function (z, i) { if (z.no !== i + 1) moved.push(z); z.no = i + 1; }); touch(moved);
      if (doc.pub) (M.removed = M.removed || []).push(doc.id);
      done("'" + (doc.title || "업무") + "'을(를) 지웠어요");
    });
    box.querySelector("[data-oaok]").addEventListener("click", function () {
      var title = d.getElementById("oaDt").value.trim(), gid = gSel.value, team = d.getElementById("oaDteam").value, no = parseInt(d.getElementById("oaDn").value, 10) || 0;
      if (!title) return err("업무 이름을 적어 주세요.");
      if (!gid) return err("큰 업무를 골라 주세요.");
      if (gid === "+new") {
        var gn = d.getElementById("oaGn").value.trim();
        if (!gn) return err("새 큰 업무 이름을 적어 주세요.");
        var ex = M.groups.filter(function (g) { return g.name === gn; })[0];
        if (ex) gid = ex.id;
        else { var g = { id: uid("g"), name: gn, icon: gIcon, order: M.groups.length ? Math.max.apply(null, M.groups.map(function (z) { return z.order || 0; })) + 1 : 1 }; M.groups.push(g); gid = g.id; }
      }
      var o = own.value();
      if (o.pending) { var hit2 = (PEOPLE || []).filter(function (p) { return p.name === d.getElementById("oaDo").value.trim(); }).length > 1; err(hit2 ? "동명이인이 있어요. 번호로 골라 주세요." : "직급과 전화번호를 확인해 주세요."); (hit2 ? d.getElementById("oaDo") : d.getElementById("oaTel")).focus(); return; }
      if (o.manual && o.tel && !/^0\d{1,2}-\d{3,4}-\d{4}$/.test(o.tel)) return err("전화번호를 02-0000-0000 꼴로 적어 주세요.");
      var y = doc || { id: uid("d"), pages: [{ blocks: [], imgs: [] }], pub: "", created: now(), createdBy: me() };
      var desc = d.getElementById("oaDd").value.trim();
      var changed = !doc || y.title !== title || y.gid !== gid || y.team !== team || y.owner !== o.owner || (y.rank || "") !== o.rank || (y.tel || "") !== o.tel || y.desc !== desc || (no && no !== y.no);
      y.title = title; y.team = team; y.owner = o.owner; y.rank = o.rank; y.tel = o.tel; delete y.ext; y.desc = desc;
      if (!doc) M.docs.push(y);
      if (!doc || y.gid !== gid || (no && no !== y.no)) place(y, gid, no || 0);
      if (changed) touch([y]);
      openSet()[team] = true; keepOpen(); ST.flash = y.id;
      done(doc ? "업무 정보를 저장했어요" : "'" + title + "' 업무를 추가했어요");
    });
    enterOk(box);
  }

  /* 큰 업무 관리: 이름 · 아이콘 · 순서 · 지우기(업무가 없을 때만) — 사본에서 고치고 [저장하기] */
  function groupsDlg() {
    var list = sorted(M.groups).map(function (g) { return { id: g.id, name: g.name, icon: g.icon || "doc", src: g }; }), pick = null;
    function count(id) { return M.docs.filter(function (x) { return x.gid === id; }).length; }
    function rows() {
      return list.map(function (g, i) {
        var n = g.src ? count(g.id) : 0;
        return '<div class="oa-grow2" data-i="' + i + '"><button type="button" class="oa-ic cur" data-gicon="' + i + '" aria-label="아이콘 바꾸기" aria-expanded="' + (pick === i) + '">' + w.OBP.icon({ icon: g.icon }, 20) + '</button>' +
          '<input class="k-in oa-in" data-gname="' + i + '" value="' + esc(g.name) + '" placeholder="예) 경비 · 회계" aria-label="큰 업무 이름">' +
          '<span class="oa-gc">업무 ' + n + '개</span>' +
          '<button type="button" class="oa-sq" data-gmv="-1" data-i="' + i + '"' + (i ? '' : ' disabled') + ' aria-label="위로">' + svg(IC.up, 18, 2.5) + '</button>' +
          '<button type="button" class="oa-sq" data-gmv="1" data-i="' + i + '"' + (i < list.length - 1 ? '' : ' disabled') + ' aria-label="아래로">' + svg(IC.dn, 18, 2.5) + '</button>' +
          '<button type="button" class="oa-sq er" data-gdel="' + i + '"' + (n ? ' disabled title="업무가 있는 큰 업무는 지울 수 없어요"' : '') + ' aria-label="지우기">' + svg(IC.bin, 17, 2.3) + '</button></div>' +
          (pick === i ? '<div class="oa-pick">' + iconBtns(g.icon) + '</div>' : '');
      }).join("") || '<p class="oa-fh">아직 큰 업무가 없어요. 아래 [+ 큰 업무 추가]로 만들어요.</p>';
    }
    var box = modal("큰 업무 관리", '<p class="oa-sub">위에 있을수록 자료실에서 먼저 보여요.</p><div class="oa-glist" id="oaGl">' + rows() + '</div>' +
      '<button type="button" class="oa-addb oa-gadd" data-gadd>' + svg(IC.plus, 18, 2.6) + '큰 업무 추가</button>', "저장하기", "oa-groups");
    var gl = d.getElementById("oaGl");
    function sync() { gl.querySelectorAll("[data-gname]").forEach(function (el) { list[+el.dataset.gname].name = el.value; }); }
    function redraw(focus) { gl.innerHTML = rows();   /* 부르기 전에 sync() — 순서를 바꾼 뒤 다시 읽으면 이름이 엇갈림 */ if (focus != null) { var f = gl.querySelector('[data-gname="' + focus + '"]'); if (f) f.focus(); } }
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.hasAttribute("data-gicon")) { sync(); var i = +b.dataset.gicon; pick = pick === i ? null : i; redraw(); return; }
      if (b.hasAttribute("data-icon") && pick != null) { sync(); list[pick].icon = b.dataset.icon; pick = null; redraw(); return; }
      if (b.hasAttribute("data-gmv")) { sync(); var k = +b.dataset.i, t = k + (+b.dataset.gmv), z = list[k]; list[k] = list[t]; list[t] = z; pick = null; redraw(); var mv = gl.querySelector('[data-gmv="' + b.dataset.gmv + '"][data-i="' + t + '"]'); if (mv && !mv.disabled) mv.focus(); return; }
      if (b.hasAttribute("data-gdel")) { sync(); list.splice(+b.dataset.gdel, 1); pick = null; redraw(); return; }
      if (b.hasAttribute("data-gadd")) { sync(); list.push({ id: uid("g"), name: "", icon: "doc", src: null }); pick = null; redraw(list.length - 1); return; }
    });
    box.querySelector("[data-oaok]").addEventListener("click", function () {
      sync();
      for (var i = 0; i < list.length; i++) {
        var nm = list[i].name.trim(); if (!nm) return err((i + 1) + "번째 큰 업무 이름을 적어 주세요.");
        for (var j = 0; j < i; j++) if (list[j].name.trim() === nm) return err("'" + nm + "' 이름이 두 번 있어요.");
      }
      var old = {}; M.groups.forEach(function (g) { old[g.id] = g; });
      var next = list.map(function (g, i) {
        var o = old[g.id], ng = { id: g.id, name: g.name.trim(), icon: g.icon, order: i + 1 };
        if (o && (o.name !== ng.name || o.icon !== ng.icon || (o.order || 0) !== ng.order)) touch(M.docs.filter(function (x) { return x.gid === g.id; }));
        return ng;
      });
      M.groups = next;
      done("큰 업무를 저장했어요");
    });
  }

  /* ---------- 이벤트 ---------- */
  function onClick(e) {
    if (!V || V.hidden) return;
    var b = e.target.closest("[data-oa]"); if (!b || !V.contains(b)) return;
    var a = b.dataset.oa;
    if (a === "toggle") { var o = openSet(); o[b.dataset.team] = !o[b.dataset.team]; keepOpen(); var keepY = b.getBoundingClientRect().top; draw(); var nb = V.querySelector('[data-oa="toggle"][data-team="' + b.dataset.team + '"]'); if (nb) { w.scrollBy(0, nb.getBoundingClientRect().top - keepY); nb.focus({ preventScroll: true }); if (o[b.dataset.team] && !H.reduce) nb.parentNode.classList.add("oa-anim"); } return; }
    if (a === "guidex") { LSset(GKEY, "1"); var g = d.getElementById("oaGuide"); if (g) g.remove(); return; }
    if (a === "tadd") return teamAdd();
    if (a === "groups") return groupsDlg();
    if (a === "add") { if (!M.teams.length) return teamAdd(); return docForm(null, b.dataset.team); }
    if (a === "edit") { var x = M.docs.filter(function (z) { return z.id === b.dataset.id; })[0]; if (x) docForm(x); return; }
    if (a === "trename") return teamRename(b.dataset.team);
    if (a === "tdel") return teamDel(b.dataset.team, b);
    if (a === "qclr") { ST.q = ""; draw(); var q = d.getElementById("oaQ"); if (q) q.focus(); return; }
  }
  function onInput(e) { if (e.target && e.target.id === "oaQ") { ST.q = e.target.value; draw(); } }
  var bound = false;
  w.OBAdmin = {
    show: function (view, hooks) {
      H = hooks; V = view;
      if (!bound) { bound = true; d.addEventListener("click", onClick); d.addEventListener("input", onInput); }
      if (!M) V.innerHTML = '<div class="oa-wait">온보딩북 불러오는 중…</div>';
      load().then(draw, function (e) {
        V.innerHTML = '<div class="oa-wait">' + (e && e.message === "nokey" ? "사이트 열쇠가 없어서 온보딩북을 열 수 없어요. 사번으로 다시 로그인해 주세요." : "온보딩북을 불러오지 못했어요. 새로고침해 주세요.") + '</div>';
      });
    },
    _m: function () { return M; }, _reset: function () { M = null; ST.open = null; }
  };
})(window);
