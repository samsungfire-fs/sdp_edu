/* 온보딩북 — 관리자 페이지 [온보딩북] (#303 ② 목록 · 업무 관리 · 팀 추가 · 세부 업무 추가/정보 · #325 내 소속 팀만 · #326 추가 창 · #328 이름 · #329 상태 2개 · #330 파트)
   쓰는 중인 내용(초안)은 이 브라우저에 사이트 열쇠로 잠가 보관(sc-ob-draft). 자료실 반영은 [자료실에 올리기](⑤단계)에서.
   데이터 모양은 자료실과 같음: { v, groups:[{id,name,icon,order}], teams:[{id,name,order}], docs:[{id,gid,no,title,desc,team,owner,ext,updated,pages,edited,pub}] } */
(function (w) {
  "use strict";
  var d = document, H = null, V = null, M = null, LOADING = null, ST = { q: "", open: null, flash: "" };
  var DKEY = "sc-ob-draft", GKEY = "sc-oba-guide2:", OKEY = "sc-oba-open";
  function esc(s) { return H.esc(s); }
  function svg(p, s, sw) { return w.OBP.svg(p, s || 18, sw || 2.2); }
  var IC = {
    grip: '<circle cx="9" cy="6" r="1.2"/><circle cx="15" cy="6" r="1.2"/><circle cx="9" cy="12" r="1.2"/><circle cx="15" cy="12" r="1.2"/><circle cx="9" cy="18" r="1.2"/><circle cx="15" cy="18" r="1.2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', srch: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    cv: '<path d="M6 9l6 6 6-6"/>', pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>', ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    up: '<path d="M6 15l6-6 6 6"/>', dn: '<path d="M6 9l6 6 6-6"/>', bin: '<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/>',
    team: '<circle cx="9" cy="8.5" r="3.4"/><path d="M2.8 19.5c1-3.1 3.4-4.8 6.2-4.8s5.2 1.7 6.2 4.8"/><path d="M15.5 5.6a3.3 3.3 0 0 1 0 6.1M17.6 14.9c1.8.6 3 2.2 3.6 4.6"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 7.6v.4"/>', lock: '<rect x="5" y="11" width="14" height="9.5" rx="2"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>'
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
  function master() { return !!(H.isMaster ? H.isMaster() : (H.who() || {}).master); }
  /* #325 · #330 소속 → 팀 이름: 'A > B > 영업개발P'의 끝 칸, ○○P는 ○○파트로 읽음(센터 · 추진단은 그대로) */
  function orgTeam(org) {
    var p = String(org || "").split(">").map(function (z) { return z.trim(); }).filter(Boolean), t = (p[p.length - 1] || "").replace(/\s+/g, "");
    if (/[^A-Za-z]P$/.test(t)) t = t.slice(0, -1) + "파트";
    return t;
  }
  function myTeam() { var n = orgTeam((H.who() || {}).org); if (!n) return null; return M.teams.filter(function (t) { return orgTeam(t.name) === n; })[0] || null; }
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
      M = o; LOADING = null;
      M.docs.forEach(function (x) { if (x.pub && !x.pubSig && !(x.edited && x.edited > x.pub)) x.pubSig = sig(x); });   /* #329 올라간 그대로인 것 표시 */
      return M;
    }, function (e) { LOADING = null; throw e; }));
  }
  var saveT = 0;
  function save() {
    clearTimeout(saveT);
    var snap = JSON.parse(JSON.stringify(M));
    return SC.box.lock(snap, H.key(), "").then(function (s) { LSset(DKEY, s); return true; }).catch(function () { H.toast("이 브라우저에 저장하지 못했어요. 저장 공간을 확인해 주세요"); return false; });
  }
  /* #329 상태 2개 — 자료실에 올라간 내용(pubSig)과 지금 내용이 같으면 '공개됨', 한 번도 안 올렸거나 올린 뒤 고쳤으면 '작성 중' */
  function sig(x) {
    var g = groupOf(x.gid) || {}, t = teamOf(x.team) || {};
    return JSON.stringify([x.title || "", x.gid || "", x.no || 0, t.name || "", g.name || "", g.icon || "", g.order || 0, x.owner || "", x.rank || "", x.tel || "", x.desc || "", x.pages || []]);
  }
  function status(x) { if (!x.pub) return "wip"; if (x.pubSig) return sig(x) === x.pubSig ? "pub" : "wip"; return x.edited && x.edited > x.pub ? "wip" : "pub"; }
  function touch(docs) { var t = now(), by = me(); docs.forEach(function (x) { x.edited = t; x.updated = t; x.editedBy = by; }); }   /* 마지막 수정 = 바꾼 사람 · 때 */
  function teamOf(id) { return M.teams.filter(function (t) { return t.id === id; })[0]; }
  function groupOf(id) { return M.groups.filter(function (g) { return g.id === id; })[0]; }
  function docsIn(gid, skip) { return M.docs.filter(function (x) { return x.gid === gid && x !== skip; }).sort(function (a, b) { return (a.no || 0) - (b.no || 0); }); }
  /* 업무 안 순서: n번째 자리에 넣고 나머지는 1, 2, 3…으로 다시 매김(번호가 바뀐 세부 업무는 '작성 중'으로) */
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
  /* #330 파트: 배치도에 적힌 소속 → 없으면 회원 정보(사번 명단)에서 같은 이름의 소속(한 파트로만 나올 때만). 못 찾으면 빈 글 */
  var MLOAD = null;
  function roster() {
    if (w.__scMem) return Promise.resolve(w.__scMem);
    return MLOAD || (MLOAD = H.gate("memberAll").then(function (r) { MLOAD = null; if (r && r.ok && r.m) w.__scMem = w.__scMem || r; return w.__scMem || null; }, function () { MLOAD = null; return null; }));
  }
  var PART = {};
  function partOf(name, tel) {
    if (!name) return "";
    var k = name + "|" + (tel || ""); if (k in PART) return PART[k];
    var hit = (PEOPLE || []).filter(function (p) { return p.name === name && (!tel || p.tel === tel); })[0];
    var v = hit && hit.org ? orgTeam(hit.org) : "";
    var twins = (PEOPLE || []).filter(function (p) { return p.name === name; }).length > 1;   /* 동명이인은 사번 명단으로 누가 누군지 못 가림 → 배치도 소속만 */
    if (!v && !twins && w.__scMem && w.__scMem.m) {
      var seen = {}, list = [];
      w.__scMem.m.forEach(function (a) { if (a[1] === name) { var t = orgTeam(a[2]); if (t && !seen[t]) { seen[t] = 1; list.push(t); } } });
      if (list.length === 1) v = list[0];
    }
    if (PEOPLE && w.__scMem) PART[k] = v;   /* 둘 다 받은 뒤에만 기억 */
    return v;
  }
  function partHtml(name, tel, cls) { var v = partOf(name, tel); return v ? '<span class="' + (cls || "pt") + '">[' + esc(v) + ']</span>' : ''; }
  var RANKS = ["프로", "파트장", "단장", "대표"];
  function telFix(v) {   /* 숫자만 치면 02-2174-2309 꼴로 */
    var n = String(v || "").replace(/[^\d]/g, "");
    if (/^02\d{7,8}$/.test(n)) return "02-" + n.slice(2, n.length - 4) + "-" + n.slice(-4);
    if (/^0\d{9,10}$/.test(n)) return n.slice(0, 3) + "-" + n.slice(3, n.length - 4) + "-" + n.slice(-4);
    if (/^\d{8}$/.test(n)) return "02-" + n.slice(0, 4) + "-" + n.slice(4);
    return String(v || "").trim();
  }
  /* 담당자 칸(#326 ⑥ · #330): 고른 사람은 '이름 [파트] … 프로 · 02-… ×' 한 칸 — ×를 누르면 비우고 이름을 침(↑↓ Enter로 고름) / 목록에 없으면 직급 · 전화 칸 */
  function ownerField(x) {
    return '<div class="oa-f ob-ac" id="oaOwn"><span class="oa-fl" id="oaOwnL">담당자</span>' +
      '<div class="oa-pk" id="oaPk" hidden><span class="nm" id="oaPkN"></span><span class="ob-auto" id="oaAuto"></span><button type="button" class="oa-clr" id="oaClr" aria-label="담당자 지우고 다시 고르기">' + svg(IC.x, 14, 2.6) + '</button></div>' +
      '<div class="oa-acw" id="oaAcw"><input class="k-in oa-in" id="oaDo" value="' + esc(x.owner || "") + '" placeholder="이름을 치면 찾아 줘요" autocomplete="off" role="combobox" aria-expanded="false" aria-autocomplete="list" aria-controls="oaAcl" aria-labelledby="oaOwnL"></div>' +
      '<div class="ob-acl" id="oaAcl" role="listbox" hidden></div>' +
      '<p class="ob-emsg" id="oaDoE" hidden></p>' +
      '<div class="oa-man" id="oaMan" hidden><p class="oa-warn" id="oaWarn">목록에 없는 이름이에요. 직급과 전화번호를 입력해 주세요.</p><div class="oa-mang">' +
      '<select class="k-in k-sel oa-in" id="oaRk" aria-label="직급">' + RANKS.map(function (r) { return '<option' + (r === (x.rank || "프로") ? ' selected' : '') + '>' + r + '</option>'; }).join("") + '</select>' +
      '<span class="oa-telw" id="oaTelW"><input class="k-in oa-in" id="oaTel" value="' + esc(x.tel || "") + '" placeholder="02-0000-0000" inputmode="tel" autocomplete="off" aria-label="전화번호"></span></div><p class="ob-emsg" id="oaTelE" hidden></p></div>' +
      '<span class="oa-fh" id="oaOwnH"></span></div>';
  }
  function ownerWire(box, x, onChange) {
    var inp = box.querySelector("#oaDo"), acl = box.querySelector("#oaAcl"), auto = box.querySelector("#oaAuto"), man = box.querySelector("#oaMan"), warn = box.querySelector("#oaWarn");
    var pk = box.querySelector("#oaPk"), pkN = box.querySelector("#oaPkN"), acw = box.querySelector("#oaAcw"), hint = box.querySelector("#oaOwnH");
    var st = { sel: x.owner && x.tel ? { name: x.owner, rank: x.rank || "프로", tel: x.tel } : null, list: [], on: 0, manual: false, noList: false };
    function paint() {
      var on = !!st.sel;
      pk.hidden = !on; acw.hidden = on;
      if (on) { pkN.innerHTML = esc(st.sel.name) + partHtml(st.sel.name, st.sel.tel); auto.textContent = st.sel.rank + " · " + st.sel.tel; }
      man.hidden = on || !st.manual;
      hint.textContent = on || inp.value.trim() ? "처음엔 나로 채워져요. 다른 사람이면 × 누르고 이름을 쳐요." : "이름 한 글자만 쳐도 목록이 떠요.";
      if (onChange) onChange();
    }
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
        return '<button type="button" role="option" data-pi="' + i + '" class="' + (i === st.on ? 'on' : '') + '" aria-selected="' + (i === st.on) + '"><span class="av">' + esc(p.name[0]) + '</span><span>' + nm + ' <span class="rk">' + esc(p.rank) + '</span>' + partHtml(p.name, p.tel) + '</span><span class="tel">' + esc(p.tel) + '</span></button>';
      }).join("") + (twin ? '<span class="hint">동명이인이 있어요. 파트 · 번호로 골라 주세요.</span>' : '');
      acl.hidden = false; inp.setAttribute("aria-expanded", "true");
    }
    function pick(i) { var p = st.list[i]; if (!p) return; inp.value = p.name; st.sel = { name: p.name, rank: p.rank, tel: p.tel }; st.manual = false; close(); paint(); }
    function settle() {   /* 칸을 떠날 때: 목록에 딱 한 명이면 그 사람, 없으면 직접 입력 칸(새로 열었으면 true) */
      var q = inp.value.trim(), was = st.manual && !man.hidden;
      if (st.sel && st.sel.name === q) return false;
      st.sel = null;
      if (!q) { st.manual = false; paint(); return false; }
      var hit = (PEOPLE || []).filter(function (p) { return p.name === q; });
      if (hit.length === 1) { st.sel = { name: q, rank: hit[0].rank, tel: hit[0].tel }; st.manual = false; }
      else if (!hit.length) { st.manual = true; warn.textContent = st.noList ? "담당자 목록을 불러오지 못했어요. 직급과 전화번호를 입력해 주세요." : "목록에 없는 이름이에요. 직급과 전화번호를 입력해 주세요."; }
      else { st.manual = false; acl.hidden || close(); show(); }   /* 동명이인: 파트 · 번호로 고르게 목록을 다시 펼침 */
      paint();
      return !!(st.manual && !was) || hit.length > 1;
    }
    inp.addEventListener("input", function () { if (st.sel && st.sel.name !== inp.value.trim()) st.sel = null; show(); paint(); });
    inp.addEventListener("keydown", function (e) {
      if (acl.hidden || !st.list.length) return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); st.on = (st.on + (e.key === "ArrowDown" ? 1 : st.list.length - 1)) % st.list.length; acl.querySelectorAll("[data-pi]").forEach(function (b, i) { b.classList.toggle("on", i === st.on); b.setAttribute("aria-selected", i === st.on); }); }
      else if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); e.stopPropagation(); pick(st.on); }
      else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); }
    }, true);
    acl.addEventListener("mousedown", function (e) { e.preventDefault(); });   /* 고르는 동안 칸 포커스 유지 */
    acl.addEventListener("click", function (e) { var b = e.target.closest("[data-pi]"); if (b) pick(+b.dataset.pi); });
    inp.addEventListener("blur", function () { setTimeout(function () { close(); if (!pk.hidden) return; settle(); }, 120); });
    box.querySelector("#oaClr").addEventListener("click", function () { st.sel = null; st.manual = false; inp.value = ""; paint(); inp.focus(); });
    box.querySelector("#oaTel").addEventListener("blur", function (e) { e.target.value = telFix(e.target.value); });
    people().then(function () { if (!st.sel && inp.value.trim()) { var hit = PEOPLE.filter(function (p) { return p.name === inp.value.trim(); }); if (hit.length === 1) st.sel = { name: hit[0].name, rank: hit[0].rank, tel: hit[0].tel }; } paint(); if (document.activeElement === inp) show(); }, function () { st.noList = true; });
    roster().then(function () { PART = {}; paint(); });
    paint();
    return {
      sel: function () { return st.sel; },
      typed: function () { return inp.value.trim(); },
      value: function () {
        if (!st.sel && settle()) return { pending: true };   /* 직급 · 전화 칸을 막 열었거나 동명이인 → 한 번 확인하게 */
        var name = st.sel ? st.sel.name : inp.value.trim();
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
    return st === "pub" ? '<span class="ob-chip ob-pub">' + svg(IC.ok, 14, 2.8) + '공개됨</span>' : '<span class="ob-chip ob-wip">작성 중</span>';
  }
  /* #321 목록 '수정 · 등록' 칸: 1줄 '<b>이름</b> 수정 · 때' / 2줄 '이름 등록 · 때'(휴대폰은 1줄만) */
  function whoHtml(x) {
    var e = when(x.edited || x.updated), c = when(x.created);
    return '<span class="ob-who"><span>' + (x.editedBy ? '<b>' + esc(x.editedBy) + '</b> ' : '') + '수정 · ' + (e || "—") + '</span>' +
      (c ? '<span class="rg">' + (x.createdBy ? esc(x.createdBy) + ' ' : '') + '등록 · ' + c + '</span>' : '') + '</span>';
  }
  function guideKey() { return GKEY + ((H.who() || {}).sabun || ""); }
  /* #325 ⑤ 처음 안내 상자 4칸 + 상태 보는 법 — 닫으면 그 관리자에게는 계속 닫힘, 제목 옆 ⓘ로 다시 */
  function guideHtml() {
    if (LSget(guideKey())) return "";
    var k = function (t, ic, p) { return '<span class="k' + (p ? ' p' : '') + '">' + (ic ? svg(ic, 13, 2.4) : '') + t + '</span>'; };
    var st = function (n, t, a, b) { return '<div class="ob-gd-st"><span class="n"><i>' + n + '</i>' + t + '</span><p>' + a + '</p><p class="s">' + b + '</p></div>'; };
    return '<div class="ob-gd" id="oaGuide"><div class="ob-gd-h">처음이라면 이 순서로 해 보세요<button type="button" class="ob-gd-x" data-oa="guidex" aria-label="안내 닫기">' + svg(IC.x, 20, 2.4) + '</button></div>' +
      '<div class="ob-gd-steps">' +
      st(1, "세부 업무 고르기", "목록에서 쓸 세부 업무의 " + k("편집", IC.pen) + "을 눌러요.", "없으면 맨 아래 " + k("+ 세부 업무 추가")) +
      st(2, "내용 쓰기", "워드처럼 쓰면 저절로 저장돼요.", "표 · 사진은 위 버튼으로 넣어요.") +
      st(3, "보이는 모양 확인", k("미리 보기", IC.eye) + "로 직원 화면을 봐요.", "PC · 휴대폰 둘 다 볼 수 있어요.") +
      st(4, "자료실에 올리기", k("자료실에 올리기", "", 1) + "를 눌러야 보여요.", "올린 뒤 고치면 한 번 더 올려요.") + '</div>' +
      '<div class="ob-gd-ft"><b>상태 보는 법</b><span>' + chip("wip") + '자료실에 아직 안 올라간 내용이 있어요</span><span>' + chip("pub") + '자료실에 올라간 그대로예요</span>' +
      '<span class="rt">닫아도 제목 옆 ' + svg(IC.info, 14, 2.3) + '를 누르면 다시 보여요</span></div></div>';
  }
  function hit(x, q) { return !q || (x.title || "").toLowerCase().indexOf(q) > -1 || (x.owner || "").toLowerCase().indexOf(q) > -1; }
  function tableRows(docs) {
    var rows = '<div class="ob-trow hd"><span>세부 업무</span><span>담당자</span><span>쪽 수</span><span>수정 · 등록</span><span>상태</span><span></span></div>';
    sorted(M.groups).forEach(function (g) {
      var gd = docs.filter(function (x) { return x.gid === g.id; }).sort(function (a, b) { return (a.no || 0) - (b.no || 0); });
      if (!gd.length) return;
      rows += '<div class="ob-grow"><span class="oa-gname">' + esc(g.name) + '</span></div>';   /* #334 아이콘 · 숫자 없이 이름만, 줄 강조 */
      rows += gd.map(function (x) {
        return '<div class="ob-trow sub' + (ST.flash === x.id ? ' oa-new' : '') + '" data-doc="' + esc(x.id) + '"><span class="w">' + (x.no || 1) + '. ' + esc(x.title || "(이름 없음)") + '</span>' +
          '<span class="m ob-whop"><span class="on">' + esc(x.owner || "—") + '</span>' + partHtml(x.owner, x.tel) + '</span><span class="m">' + ((x.pages || []).length ? x.pages.length + '쪽' : '—') + '</span>' + whoHtml(x) +
          '<span>' + chip(status(x)) + '</span><button type="button" class="ob-eb" data-oa="edit" data-id="' + esc(x.id) + '">' + svg(IC.pen, 17, 2.3) + '편집</button></div>';
      }).join("");
    });
    return rows;
  }
  function counts(docs) { var c = { pub: 0, wip: 0 }; docs.forEach(function (x) { c[status(x)]++; }); return '세부 업무 ' + docs.length + '개 · 공개 ' + c.pub + ' · 작성 중 ' + c.wip; }
  function draw() {
    if (!V || !M) return;
    var q = ST.q.trim().toLowerCase(), boss = master(), mine = boss ? null : myTeam(), body = "", cntTxt = "", scope = "", btns = "";
    var srch = '<label class="ob-srch">' + svg(IC.srch, 18, 2.3) + '<input type="search" id="oaQ" placeholder="업무 · 담당자 검색" autocomplete="off" value="' + esc(ST.q) + '" aria-label="업무 · 담당자 검색"></label>';
    if (boss) {
      /* 마스터: 모든 팀 — 팀별로 접고 펼침 · [팀 추가] · 업무 없는 팀은 '아직 업무 없음' */
      var open = openSet(), teams = sorted(M.teams), hits = 0;
      scope = '<span class="ob-master">' + svg(IC.lock, 13, 2.4) + '마스터</span><span class="ob-me-sub">모든 팀 업무를 보고, 팀을 추가할 수 있어요.</span>';
      btns = '<button type="button" class="ob-btn ob-b2" data-oa="groups">' + svg(IC.grip, 18, 2.2) + '업무 관리</button><button type="button" class="ob-btn ob-b1" data-oa="tadd">' + svg(IC.plus, 18, 2.6) + '팀 추가</button>';
      body = teams.map(function (t) {
        var all = M.docs.filter(function (x) { return x.team === t.id; }), docs = all.filter(function (x) { return hit(x, q); });
        if (q && !docs.length) return "";
        hits += docs.length;
        var isOpen = q ? true : !!open[t.id], rows = "";
        if (isOpen) {
          rows = all.length ? tableRows(docs) : '<div class="oa-tempty">아직 업무가 없어요.</div>';
          rows += '<div class="ob-add"><button type="button" class="oa-addb" data-oa="add" data-team="' + esc(t.id) + '">' + svg(IC.plus, 18, 2.6) + esc(t.name) + '에 세부 업무 추가</button>' +
            '<span class="oa-tact"><button type="button" class="oa-lnk" data-oa="trename" data-team="' + esc(t.id) + '">팀 이름 바꾸기</button></span></div>';
        }
        return '<div class="ob-team" data-open="' + isOpen + '" data-team="' + esc(t.id) + '"><button type="button" class="ob-th" data-oa="toggle" data-team="' + esc(t.id) + '" aria-expanded="' + isOpen + '">' +
          '<span class="oa-tic">' + svg(IC.team, 20, 2.2) + '</span><span class="nm">' + esc(t.name) + '</span><span class="ct">' + (all.length ? '세부 업무 ' + (q ? docs.length + ' / ' : '') + all.length + '개' : '아직 업무 없음') + '</span><span class="cv">' + svg(IC.cv, 20, 2.4) + '</span></button>' +
          (isOpen ? '<div class="oa-tb">' + rows + '</div>' : '') + '</div>';
      }).join("");
      if (!teams.length) body = '<div class="oa-empty"><span class="ei">' + svg(IC.team, 30, 2) + '</span><b>팀을 먼저 추가해 주세요</b><span>세부 업무는 팀별로 나눠 써요.</span><button type="button" class="ob-btn ob-b1" data-oa="tadd">' + svg(IC.plus, 18, 2.6) + '팀 추가</button></div>';
      else if (q && !hits) body = '<div class="oa-empty"><b>찾는 업무가 없어요</b><span>다른 단어로 검색해 보세요.</span><button type="button" class="ob-btn ob-b2" data-oa="qclr">검색어 지우기</button></div>';
      cntTxt = '팀 ' + teams.length + '개 · 세부 업무 ' + M.docs.length + '개';
      body += '<div class="oa-rules"><p class="ob-cap">마스터만 보는 안내 — 일반 관리자는 회원 정보의 소속으로 팀이 정해져요</p><div class="ob-rule">' +
        '<div><span class="t">소속이 ○○파트 · ○○P</span><span class="v"><b>그 파트</b> 업무만 보여요.<br>‘영업개발P’도 영업개발파트로 읽어요.</span></div>' +
        '<div><span class="t">소속이 센터 · 추진단</span><span class="v">고객관리센터 · 하이브리드추진단도<br><b>한 팀</b>으로 봐요.</span></div>' +
        '<div><span class="t">소속이 없거나 팀 목록에 없음</span><span class="v">목록 대신 이 글이 보여요.<br><b>“소속 팀을 찾지 못했어요.<br>마스터에게 확인을 부탁해 주세요.”</b></span></div></div></div>';
    } else if (!mine) {
      /* 일반 관리자인데 소속 팀을 못 찾음 */
      scope = '<span class="ob-me-sub">회원 정보의 소속으로 팀이 정해져요.</span>';
      srch = "";
      body = '<div class="oa-empty"><span class="ei">' + svg(IC.team, 30, 2) + '</span><b>소속 팀을 찾지 못했어요.</b><span>마스터에게 확인을 부탁해 주세요.</span></div>';
    } else {
      /* 일반 관리자: 내 소속 팀 표만(팀 접기 줄 없이) · 검색도 그 안에서 */
      var allM = M.docs.filter(function (x) { return x.team === mine.id; }), dm = allM.filter(function (x) { return hit(x, q); });
      scope = '<span class="ob-me">' + svg(IC.team, 15, 2.3) + esc(mine.name) + '</span><span class="ob-me-sub">내 소속 팀 업무만 보여요.</span>';
      btns = '<button type="button" class="ob-btn ob-b2" data-oa="groups">' + svg(IC.grip, 18, 2.2) + '업무 관리</button>';
      cntTxt = counts(allM);
      if (q && !dm.length) body = '<div class="oa-empty"><b>찾는 업무가 없어요</b><span>다른 단어로 검색해 보세요.</span><button type="button" class="ob-btn ob-b2" data-oa="qclr">검색어 지우기</button></div>';
      else body = '<div class="ob-team ob-one" data-open="true" data-team="' + esc(mine.id) + '">' + (allM.length ? tableRows(dm) : '<div class="oa-tempty">아직 세부 업무가 없어요.</div>') +
        '<div class="ob-add"><button type="button" class="oa-addb" data-oa="add" data-team="' + esc(mine.id) + '">' + svg(IC.plus, 18, 2.6) + '세부 업무 추가</button></div></div>';
    }
    var focusQ = d.activeElement && d.activeElement.id === "oaQ", selS = focusQ ? d.activeElement.selectionStart : 0;
    V.innerHTML = '<div class="oa" id="obAdm"><div class="oa-hd"><div class="oa-ht"><div class="oa-tt"><h1 class="k-h1">온보딩북</h1><span class="ob-chip ob-test">테스트 중 · 관리자만</span>' +
      '<button type="button" class="ob-btn oa-ib" data-oa="guide" aria-label="처음 안내 다시 보기" title="처음 안내 다시 보기">' + svg(IC.info, 18, 2.3) + '</button></div>' +
      '<div class="oa-scope">' + scope + '</div></div>' +
      (btns ? '<div class="oa-hb">' + btns + '</div>' : '') + '</div>' +
      guideHtml() +
      (srch ? '<div class="oa-tools">' + srch + '<span class="oa-cnt">' + cntTxt + '</span></div>' : '') +
      '<div class="oa-teams">' + body + '</div>' +
      '<p class="oa-note">' + svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>', 16, 2.3) + '<span>지금은 이 브라우저에만 저장돼요. 자료실 올리기는 다음 단계에서 열려요.</span></p></div>';
    if (focusQ) { var qi = d.getElementById("oaQ"); if (qi) { qi.focus(); try { qi.setSelectionRange(selS, selS); } catch (e) {} } }
    if (ST.flash) { var nr = V.querySelector(".oa-new"); if (nr && nr.scrollIntoView) nr.scrollIntoView({ block: "center", behavior: H.reduce ? "auto" : "smooth" }); ST.flash = ""; }
  }

  /* ---------- 창(모달) ---------- */
  function field(label, inner, hint, id) { return '<div class="oa-f"' + (id ? ' id="' + id + '"' : '') + '><span class="oa-fl">' + label + '</span>' + inner + (id ? '<p class="ob-emsg" hidden></p>' : '') + (hint ? '<span class="oa-fh">' + hint + '</span>' : '') + '</div>'; }
  function inp(id, val, ph, extra) { return '<input class="k-in oa-in" id="' + id + '" value="' + esc(val || "") + '" placeholder="' + esc(ph || "") + '" autocomplete="off"' + (extra || "") + '>'; }
  function modal(title, inner, okLabel, cls) {
    /* 창 틀(#modalBox)은 관리자 페이지가 같이 쓰는 것 — 이벤트는 창마다 새로 생기는 안쪽 틀(.oa-mw)에 붙여야 쌓이지 않음 */
    H.modal.show('<div class="oa-mw"><h3 id="modalT">' + esc(title) + '<button type="button" class="xx rp" data-close aria-label="닫기">' + svg(IC.x, 18, 2.4) + '</button></h3>' + inner +
      '<p class="oa-merr" id="oaErr" role="alert"></p><div class="bt"><button type="button" class="bb g rp" data-close>취소</button><button type="button" class="bb p rp" data-oaok>' + esc(okLabel) + '</button></div></div>', "how oa-m" + (cls ? " " + cls : ""));
    bindClose(); var box = d.querySelector("#modalBox .oa-mw"), f = box.querySelector("input:not([type=hidden])"); if (f) setTimeout(function () { f.focus(); }, 30);
    return box;
  }
  function err(msg) {   /* 버튼 위 빨간 줄(#326 ⑦) — 다시 띄울 때마다 살짝 흔들림 */
    var e = d.getElementById("oaErr"); if (!e) return;
    e.innerHTML = msg ? svg(IC.info, 16, 2.4) + '<span>' + esc(msg) + '</span>' : "";
    e.classList.remove("sh"); if (msg) { void e.offsetWidth; e.classList.add("sh"); }
  }
  function mclose(after) {   /* #324 ⑩ 닫을 땐 더 빠르게 0.16초(온보딩북 창만) */
    var wrap = d.getElementById("modal"), box = d.getElementById("modalBox");
    if (H.reduce || !box || !box.classList.contains("oa-m") || wrap.hidden) { H.modal.close(); if (after) after(); return; }
    wrap.classList.add("oa-out"); setTimeout(function () { wrap.classList.remove("oa-out"); H.modal.close(); if (after) after(); }, 160);
  }
  var mBound = false;
  function bindClose() {
    if (mBound) return; mBound = true;
    var wrap = d.getElementById("modal");
    wrap.addEventListener("click", function (e) { var box = d.getElementById("modalBox"); if (!box.classList.contains("oa-m") || wrap.classList.contains("oa-out")) return; if (e.target === wrap || e.target.closest("[data-close]")) { e.stopImmediatePropagation(); mclose(); } }, true);
    w.addEventListener("keydown", function (e) { var box = d.getElementById("modalBox"); if (e.key === "Escape" && !wrap.hidden && box.classList.contains("oa-m")) { e.preventDefault(); e.stopImmediatePropagation(); mclose(); } }, true);
  }
  function done(msg) { mclose(); save(); draw(); if (msg) H.toast(msg); }

  function teamAdd() {
    if (!master()) return H.toast("팀은 마스터만 추가할 수 있어요");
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
    var t = teamOf(id); if (!t || !master()) return;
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
  function enterOk(box) { box.addEventListener("keydown", function (e) { if (e.key === "Enter" && e.target.tagName === "INPUT" && !e.isComposing) { e.preventDefault(); box.querySelector("[data-oaok]").click(); } }); }

  /* ③ 편집 화면(ob-edit.js · ob-edit.css · 쪽 모양 onboard.css는 처음 [편집]을 누를 때 불러옴) */
  var SELF_V = (function () { var c = d.currentScript; var m = c && c.src.match(/[?&]v=([\w]+)/); return m ? m[1] : String(Date.now()); })(), EDL = null;
  function edLoad() {
    if (w.OBEdit) return Promise.resolve();
    return EDL || (EDL = new Promise(function (ok, no) {
      ["assets/onboard.css?v=20261211i", "assets/ob-edit.css?v=" + SELF_V].forEach(function (h) { if (!d.querySelector('link[href="' + h + '"]')) { var l = d.createElement("link"); l.rel = "stylesheet"; l.href = h; d.head.appendChild(l); } });
      var sc = d.createElement("script"); sc.src = "assets/ob-edit.js?v=" + SELF_V; sc.onload = ok; sc.onerror = function () { EDL = null; no(new Error("load")); }; d.head.appendChild(sc);
    }));
  }
  function edApi() {
    return { M: M, H: H, save: save, touch: touch, status: status, teamOf: teamOf, groupOf: groupOf, docsIn: docsIn, place: place, sorted: sorted, master: master, when: when,
      ownerField: ownerField, ownerWire: ownerWire, telFix: telFix, myTeam: myTeam, uid: uid, now: now, me: me, partOf: partOf,
      back: function (flash) { ST.flash = flash || ""; draw(); if (!flash) w.scrollTo(0, 0); } };
  }
  function openEditor(x, teamId) {
    V.innerHTML = '<div class="oa-wait">편집 화면 불러오는 중…</div>';
    edLoad().then(function () { w.OBEdit.open(x, edApi(), V, x ? null : { team: teamId }); }, function () { draw(); H.toast("편집 화면을 불러오지 못했어요. 새로고침해 주세요"); });
  }

  /* 업무 관리(#328 '큰 업무' → '업무'): 이름 · 아이콘 · 순서 · 지우기(세부 업무가 없을 때만) — 사본에서 고치고 [저장하기] */
  function groupsDlg() {
    var list = sorted(M.groups).map(function (g) { return { id: g.id, name: g.name, icon: g.icon || "", src: g }; }), pick = null;   /* #334 아이콘 고르기 없음(예전 값은 그대로 둠) */
    function count(id) { return M.docs.filter(function (x) { return x.gid === id; }).length; }
    function rows() {
      return list.map(function (g, i) {
        var n = g.src ? count(g.id) : 0;
        return '<div class="oa-grow2" data-i="' + i + '">' +
          '<input class="k-in oa-in" data-gname="' + i + '" value="' + esc(g.name) + '" placeholder="예) 경비 · 회계" aria-label="업무 이름">' +
          '<span class="oa-gc">세부 업무 ' + n + '개</span>' +
          '<button type="button" class="oa-sq" data-gmv="-1" data-i="' + i + '"' + (i ? '' : ' disabled') + ' aria-label="위로">' + svg(IC.up, 18, 2.5) + '</button>' +
          '<button type="button" class="oa-sq" data-gmv="1" data-i="' + i + '"' + (i < list.length - 1 ? '' : ' disabled') + ' aria-label="아래로">' + svg(IC.dn, 18, 2.5) + '</button>' +
          '<button type="button" class="oa-sq er" data-gdel="' + i + '"' + (n ? ' disabled title="세부 업무가 있는 업무는 지울 수 없어요"' : '') + ' aria-label="지우기">' + svg(IC.bin, 17, 2.3) + '</button></div>' +
          '';
      }).join("") || '<p class="oa-fh">아직 업무가 없어요. 아래 [+ 새 업무 만들기]로 만들어요.</p>';
    }
    var box = modal("업무 관리", '<p class="oa-sub">위에 있을수록 자료실에서 먼저 보여요.</p><div class="oa-glist" id="oaGl">' + rows() + '</div>' +
      '<button type="button" class="oa-addb oa-gadd" data-gadd>' + svg(IC.plus, 18, 2.6) + '새 업무 만들기</button>', "저장하기", "oa-groups");
    var gl = d.getElementById("oaGl");
    function sync() { gl.querySelectorAll("[data-gname]").forEach(function (el) { list[+el.dataset.gname].name = el.value; }); }
    function redraw(focus) { gl.innerHTML = rows();   /* 부르기 전에 sync() — 순서를 바꾼 뒤 다시 읽으면 이름이 엇갈림 */ if (focus != null) { var f = gl.querySelector('[data-gname="' + focus + '"]'); if (f) f.focus(); } }
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.hasAttribute("data-gmv")) { sync(); var k = +b.dataset.i, t = k + (+b.dataset.gmv), z = list[k]; list[k] = list[t]; list[t] = z; pick = null; redraw(); var mv = gl.querySelector('[data-gmv="' + b.dataset.gmv + '"][data-i="' + t + '"]'); if (mv && !mv.disabled) mv.focus(); return; }
      if (b.hasAttribute("data-gdel")) { sync(); list.splice(+b.dataset.gdel, 1); pick = null; redraw(); return; }
      if (b.hasAttribute("data-gadd")) { sync(); list.push({ id: uid("g"), name: "", icon: "", src: null }); pick = null; redraw(list.length - 1); return; }
    });
    box.querySelector("[data-oaok]").addEventListener("click", function () {
      sync();
      for (var i = 0; i < list.length; i++) {
        var nm = list[i].name.trim(); if (!nm) return err((i + 1) + "번째 업무 이름을 적어 주세요.");
        for (var j = 0; j < i; j++) if (list[j].name.trim() === nm) return err("'" + nm + "' 이름이 두 번 있어요.");
      }
      var old = {}; M.groups.forEach(function (g) { old[g.id] = g; });
      var next = list.map(function (g, i) {
        var o = old[g.id], ng = { id: g.id, name: g.name.trim(), icon: g.icon || "", order: i + 1 };
        if (o && (o.name !== ng.name || o.icon !== ng.icon || (o.order || 0) !== ng.order)) touch(M.docs.filter(function (x) { return x.gid === g.id; }));
        return ng;
      });
      M.groups = next;
      done("업무를 저장했어요");
    });
  }

  /* ---------- 이벤트 ---------- */
  function onClick(e) {
    if (!V || V.hidden) return;
    var b = e.target.closest("[data-oa]"); if (!b || !V.contains(b)) return;
    var a = b.dataset.oa;
    if (a === "toggle") { var o = openSet(); o[b.dataset.team] = !o[b.dataset.team]; keepOpen(); var keepY = b.getBoundingClientRect().top; draw(); var nb = V.querySelector('[data-oa="toggle"][data-team="' + b.dataset.team + '"]'); if (nb) { w.scrollBy(0, nb.getBoundingClientRect().top - keepY); nb.focus({ preventScroll: true }); if (o[b.dataset.team] && !H.reduce) nb.parentNode.classList.add("oa-anim"); } return; }
    if (a === "guidex") { LSset(guideKey(), "1"); var g = d.getElementById("oaGuide"); if (g) g.remove(); return; }
    if (a === "guide") { LSset(guideKey(), ""); draw(); var g2 = d.getElementById("oaGuide"); if (g2) { if (!H.reduce) g2.classList.add("oa-gin"); g2.scrollIntoView({ block: "nearest", behavior: H.reduce ? "auto" : "smooth" }); } return; }
    if (a === "tadd") return teamAdd();
    if (a === "groups") return groupsDlg();
    if (a === "add") { if (!M.teams.length) return master() ? teamAdd() : H.toast("소속 팀을 찾지 못했어요"); return openEditor(null, b.dataset.team); }
    if (a === "edit") { var x = M.docs.filter(function (z) { return z.id === b.dataset.id; })[0]; if (x) openEditor(x); return; }
    if (a === "trename") return teamRename(b.dataset.team);
    if (a === "qclr") { ST.q = ""; draw(); var q = d.getElementById("oaQ"); if (q) q.focus(); return; }
  }
  function onInput(e) { if (e.target && e.target.id === "oaQ") { ST.q = e.target.value; draw(); } }
  var bound = false;
  w.OBAdmin = {
    show: function (view, hooks) {
      H = hooks; V = view;
      if (!bound) { bound = true; d.addEventListener("click", onClick); d.addEventListener("input", onInput); }
      if (w.OBEdit && w.OBEdit.isOpen() && V.querySelector("#obEd")) return;   /* 편집 중에 다른 메뉴에 갔다 오면 편집 화면 그대로 */
      if (!M) V.innerHTML = '<div class="oa-wait">온보딩북 불러오는 중…</div>';
      load().then(function () { draw(); Promise.all([people().catch(function () {}), roster()]).then(function () { PART = {}; if (V && !V.hidden && !d.querySelector("#modalBox .oa-mw")) draw(); }); }, function (e) {
        V.innerHTML = '<div class="oa-wait">' + (e && e.message === "nokey" ? "사이트 열쇠가 없어서 온보딩북을 열 수 없어요. 사번으로 다시 로그인해 주세요." : "온보딩북을 불러오지 못했어요. 새로고침해 주세요.") + '</div>';
      });
    },
    _m: function () { return M; }, _reset: function () { M = null; ST.open = null; },
    /* #319 ① [미리 보기] — 같은 사이트의 자료실 화면(index.html?obpv=1)이 이 창에서 초안을 받아 그대로 그림(저장소 · 창구에는 안 감) */
    _pv: function () {
      if (!M || !H) return null;
      if (w.OBEdit && w.OBEdit.isOpen()) w.OBEdit.flush();
      var who = H.who() || {};
      return { key: H.key(), sabun: who.sabun || "", name: who.name || "", master: master(), model: function () { return JSON.parse(JSON.stringify(M)); } };
    }
  };
})(window);
