/* 온보딩북 — 관리자 페이지 [온보딩북] (#303 ② 목록 · 업무 관리 · 팀 추가 · 세부 업무 추가/정보 · #325 내 소속 팀만 · #326 추가 창 · #328 이름 · #329 상태 2개 · #330 파트)
   #346 [저장] = 자료실(저장소 data/onboarding.enc.json, 사이트 열쇠로 잠금)에 바로 반영 · 세부 업무마다 공개 스위치(off) ·
   저장 전 쓰는 내용은 이 브라우저에만 몰래 보관(sc-ob-draft — 고친 세부 업무만). 업무 이름 · 순서 · 지우기 같은 목록 바꿈은 그때그때 자료실에 반영.
   데이터 모양: { v, groups:[{id,name,icon,order}], teams:[{id,name,order}], docs:[{id,gid,no,title,desc,team,owner,rank,tel,pages,off,created,createdBy,edited,editedBy,updated}] } */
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
  /* #482 열쇠: 쓰기 = 관리자 전용 열쇠(H.key) · 읽기 = 관리자 전용 → 안 되면 예전 사이트 열쇠(H.oldKey, 다시 잠그기 전 파일 · 사진 · 작성 중 내용) */
  function rkeys() { return [H.key(), H.oldKey ? H.oldKey() : ""]; }
  function openK(wrap, which) { return SC.box.openAny(wrap, rkeys(), which); }
  /* #474 올린 사람이 나인지 — 사번(savedSa)이 있으면 사번으로, 예전 저장본은 이름으로 */
  function mySa() { return String((H.who() || {}).sabun || ""); }
  function byMe(sa, nm) { return sa ? String(sa) === mySa() : !!nm && nm === me(); }
  /* #474 내가 시작한 버전(bv) 뒤에 '내가 아닌 사람'이 올린 버전들 — 저장본 o 와 o.vers(앞 2개). bv를 모르면 지금 저장본만 봄. 기록이 빠진 버전이 있으면 모름 = 남으로 침 */
  function lenOf(x) { return (x.pages || []).reduce(function (n, p) { return n + JSON.stringify(p.blocks || []).length + (p.imgs || []).length * 200; }, x.cover ? String(x.cover.desc || "").length + (x.cover.pics || []).length * 200 : 0); }
  function othersSince(o, bv) {
    if (!o) return [];
    var ov = o.ver || 1, out = [];
    if (!byMe(o.savedSa, o.savedBy || o.editedBy)) out.push(ov);
    if (bv == null) return out;
    var seen = { }; seen[ov] = 1;
    (o.vers || []).forEach(function (v) { var n = v.ver || 1; seen[n] = 1; if (n > bv && !byMe(v.ss, v.sb || v.by)) out.push(n); });
    for (var n = bv + 1; n < ov; n++) if (!seen[n]) out.push(n);
    return out;
  }
  /* #387 ② 저장하는 사람 직급 — 담당자 목록에서 이름 + 소속 파트로(같은 이름이 같은 파트에 둘이면 '프로') */
  function myRank() { var who = H.who() || {}, n = orgTeam(who.org), ps = (PEOPLE || []).filter(function (z) { return z.name === who.name; }); if (ps.length > 1 && n) ps = ps.filter(function (z) { return orgTeam(z.org) === n; }); return ps.length === 1 ? ps[0].rank || "프로" : (who.name ? "프로" : ""); }
  function master() { return !!(H.isMaster ? H.isMaster() : (H.who() || {}).master); }
  /* #325 · #330 소속 → 팀 이름: 'A > B > 영업개발P'의 끝 칸, ○○P는 ○○파트로 읽음(센터 · 추진단은 그대로) */
  function orgTeam(org) {
    var p = String(org || "").split(">").map(function (z) { return z.trim(); }).filter(Boolean), t = (p[p.length - 1] || "").replace(/\s+/g, "");
    if (/[^A-Za-z]P$/.test(t)) t = t.slice(0, -1) + "파트";
    if (t === "고객관리센터") t = "마케팅파트";   /* #347 ④ */
    return t;
  }
  /* #345 업무 접기 · 펴기 — 그 관리자 브라우저에 기억(팀 + 업무마다). 관리자 목록 · 편집 화면이 같이 씀 */
  function foldKey() { return "sc-ob-fold:" + ((H.who() || {}).sabun || ""); }
  var FOLD = null;
  function folds() { if (!FOLD) { try { FOLD = JSON.parse(LSget(foldKey()) || "{}") || {}; } catch (e) { FOLD = {}; } } return FOLD; }
  /* 편집 화면 왼쪽 목록이 쓰는 접힘 — 큰 업무는 브라우저에 기억, 하위 업무("d:" + id)는 편집 화면을 열 때마다 접힌 채 시작(#546 ⑦ 지금 여는 줄까지의 길만 펴 둠) */
  var DO = {};
  function isShut(team, gid) { return String(gid).indexOf("d:") === 0 ? !DO[gid] : !!folds()[team + "|" + gid]; }
  function setShut(team, gids, on) { var f = folds(), hit = false; [].concat(gids).forEach(function (g) { if (String(g).indexOf("d:") === 0) { if (on) delete DO[g]; else DO[g] = 1; return; } hit = true; if (on) f[team + "|" + g] = 1; else delete f[team + "|" + g]; }); if (hit) LSset(foldKey(), JSON.stringify(f)); }
  /* #544 관리자 목록의 접힘은 따로 — 메모리에만(새로고침 · 다른 메뉴에 갔다 오면 모두 접힘 · 편집 화면에서 돌아오면 그대로). LO = 펴 둔 줄 · MC = '담당 업무만 보기'에서 접은 줄 */
  var LO = {}, MC = {};
  function lShut(team, k) { return ST.mineOnly ? !!MC[team + "|" + k] : !LO[team + "|" + k]; }
  function lSet(team, ks, on) { [].concat(ks).forEach(function (k) { k = team + "|" + k; if (ST.mineOnly) { if (on) MC[k] = 1; else delete MC[k]; } else if (on) delete LO[k]; else LO[k] = 1; }); }
  function lOpenTo(x) { if (!x) return; lSet(x.team, x.gid, false); for (var z = upOf(x); z; z = upOf(z)) lSet(x.team, "d:" + z.id, false); }
  /* #339 ⑦ 내 소속 팀은 처음부터 있음 — 회원 정보 소속(#325 규칙)으로 팀이 없으면 만들어 둠 */
  function ensureMyTeam() {
    var n = orgTeam((H.who() || {}).org); if (!n || !M) return null;
    var t = M.teams.filter(function (x) { return orgTeam(x.name) === n; })[0];
    if (!t && PARTS.indexOf(n) < 0) return null;   /* #603 소속이 회사 이름뿐인 사람(대표 등) = 소속 파트 없음 — 회사 이름으로 된 파트를 만들지 않음 */
    if (!t) { t = { id: uid("t"), name: n, order: M.teams.length ? Math.max.apply(null, M.teams.map(function (x) { return x.order || 0; })) + 1 : 1 }; M.teams.push(t); save(); }
    return t;
  }
  /* #348 ① 9개 파트는 처음부터 다 있음(순서 그대로) · 빠진 파트는 열 때 채움 */
  var PARTS = ["영업개발파트", "마케팅파트", "경영지원파트", "인사총무파트", "준법지원파트", "계약관리파트", "리스크관리파트", "시스템파트", "하이브리드추진단"];
  function fillParts(m) {
    var hit = false;
    PARTS.forEach(function (n, i) { if (!m.teams.some(function (t) { return orgTeam(t.name) === n; })) { m.teams.push({ id: "p" + (i + 1), name: n, order: i + 1 }); hit = true; } });
    return hit;
  }
  /* #348 ③ 김문주 대표: 소속과 상관없이 9개 파트 모두 보기(보기만) */
  /* 사용자 12-15 10:35 '일시적으로 영업개발파트 인원은 모든 파트 업무를 고칠 수 있게' — 끝낼 때 SALES_ALL = false (창구 v61 OB_SALES_ALL도 같이) */
  var SALES_ALL = false;   // #481 ③ 끔(12-21) — 영업개발파트도 본인 파트 + 받은 파트만(창구 v69 OB_SALES_ALL도 false)
  /* #603 ② 다른 파트마다 안 보임 / 뷰어 / 에디터(설정 › 권한 · 창구 v76 로그인 답의 lv = { al: 다른 파트 모두, p: { 파트: v | e } }). 본인 파트 = 늘 에디터 · 뷰어 = 보기 전용(#545의 모양 · 마지막 업로드본). 창구에서도 같은 규칙으로 막음 */
  function LV() { var l = (H.who() || {}).lv; return l && typeof l === "object" ? l : null; }
  function lvAt(nm) { var l = LV(); return l ? l.al || (l.p || {})[orgTeam(nm)] || "" : ""; }
  function g76() { return !!(H.who() || {}).g76; }   /* 창구가 v76 이상 */
  function wide() { return master() || (SALES_ALL && orgTeam((H.who() || {}).org) === "영업개발파트"); }
  /* #444 이 파트를 고칠 수 있는지: 마스터 · 영업개발 임시 = 모두, 아니면 내 파트 + (테스트 동안) 받은 파트 */
  function canTeam(tid) { if (wide()) return true; var t = (M && M.teams || []).filter(function (z) { return z.id === tid; })[0], mt = myTeam(); if (!t) return false; if (mt && mt.id === tid) return true; if (LV()) return lvAt(t.name) === "e"; if (isCeo()) return false; var gv = (H.who() || {}).obv; return gv === "*" || (Array.isArray(gv) && gv.map(orgTeam).indexOf(orgTeam(t.name)) > -1); }
  function grantedTeams() { var gv = (H.who() || {}).obv, all = gv === "*", got = Array.isArray(gv) ? gv.map(orgTeam) : []; if (master() || isCeo()) return []; return sorted(M && M.teams || []).filter(function (t) { return all || got.indexOf(orgTeam(t.name)) > -1; }).sort(function (a, b) { var ia = PARTS.indexOf(orgTeam(a.name)), ib = PARTS.indexOf(orgTeam(b.name)); return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib); }); }   /* #448 받은 파트(소속 없음일 때) */
  function isCeo() { var who = H.who() || {}, l = LV(); return !master() && who.name === "김문주" && (!l || l.al === "v"); }   /* #603 ④ 대표 = '다른 파트 모두 뷰어'일 때의 화면(9개 파트를 한 번에 · 보기만). 마스터가 권한을 다르게 정하면 보통 사람과 같은 길 */
  function myTeam() { var n = orgTeam((H.who() || {}).org); if (!n) return null; return M.teams.filter(function (t) { return orgTeam(t.name) === n; })[0] || null; }
  function stamp(iso) { if (!iso) return "—"; var t = new Date(iso); if (isNaN(t)) return "—"; var p = function (n) { return ("0" + n).slice(-2); }; return p(t.getMonth() + 1) + "." + p(t.getDate()) + " " + p(t.getHours()) + ":" + p(t.getMinutes()); }

  /* ---------- 자료실(저장소) · 이 브라우저 보관 ---------- */
  var PATH = "data/onboarding.enc.json", R = null, SAVED = {}, GONE = {}, BASE = {}, BASEV = {}, ONTOP = null;   /* #474 BASEV = 그 BASE의 버전 번호 · ONTOP = 마지막 업로드가 다른 창에서 내가 올린 것 위에 이어 올렸으면 그 버전 */   /* BASE = 내가 고치기 시작한 저장본(#362 먼저 저장 알아채기) */
  function blank() { var o = { v: 2, groups: [], teams: [], docs: [] }; fillParts(o); return o; }
  function norm(o) { o = o || blank(); o.v = 2; o.groups = o.groups || []; o.teams = o.teams || []; o.docs = (o.docs || []).filter(Boolean); delete o.removed; o.docs.forEach(function (x) { delete x.pub; delete x.pubSig; }); if (w.OBP && w.OBP.gapNorm) w.OBP.gapNorm(o, true); return o; }   /* #579 B 예전 사진 표시(읽을 때 한 번 — 저장본과 견주기 전에) */
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function owns(x) { return w.OBP && w.OBP.owners ? w.OBP.owners(x) : (x.owner ? [{ name: x.owner, rank: x.rank || "", tel: x.tel || "" }] : []); }
  /* #557 업무 표지 = docs 안의 숨은 한 줄(cv: 1 · id "w-" + 업무 id · pages 없음 · cover {desc, size, pics}). 자동 저장 · 잠금 · 두 창 확인 · 버전이 세부 업무와 같은 길로 돎.
     id가 정해져 있으므로 새로 만들 때 BASE(빈 표지)를 꼭 넣어 둠 — 그사이 남이 먼저 만든 표지를 모르고 덮지 않게 */
  function isCv(x) { return !!(x && x.cv); }
  function cvBody(c) { c = c || {}; return { desc: String(c.desc || ""), size: c.size || "auto", pics: c.pics || [] }; }
  function cvNew(gid, team) { var t = now(); return { id: "w-" + gid, cv: 1, gid: gid, team: team, title: "", desc: "", pages: [], cover: cvBody(), created: t, createdBy: me(), log: [] }; }
  function cvBase(x) { if (!(x.id in BASE)) { BASE[x.id] = x.id in SAVED ? SAVED[x.id] : body(cvNew(x.gid, x.team)); BASEV[x.id] = x.id in SAVED ? remoteVer(x.id) : 0; } }
  function covOf(gid) {   /* 업무의 표지 — 없으면 빈 표지(고치기 전엔 저장 안 함) */
    var x = docOf("w-" + gid); if (!x) { var g = groupOf(gid); if (!g) return null; x = cvNew(gid, groupTeam(g)); M.docs.push(x); cvBase(x); SYN[x.id] = body(x); } else cvBase(x); x.cover = cvBody(x.cover); return x;
  }
  function RD() { return M.docs.filter(function (x) { return !x.cv; }); }   /* 표지를 뺀 진짜 세부 업무 — 목록 · 개수 · 순서는 모두 이것으로 */
  function nmOf(x) { return isCv(x) ? ((groupOf(x.gid) || {}).name || "업무") + " 표지" : x.title || ""; }
  function body(x) { var b = [x.title || "", x.desc || "", owns(x).map(function (o) { return [o.name, o.rank || "", o.tel || ""]; }), x.pages || []]; if (x.cv || x.cover) b.push(cvBody(x.cover)); return JSON.stringify(b); }   /* 저장해야 자료실에 가는 것(이름 · 설명 · 담당자 · 쪽) */
  function remember(r) { R = r; SAVED = {}; r.docs.forEach(function (x) { SAVED[x.id] = body(x); }); }
  /* #551 ② 쪽 나누기만 달라진 것 = 고친 게 아님: 쪽 경계(저절로 이어진 쪽)를 빼고 블록 차례 · 직접 나눈 쪽(brk) · 사진만 견줌. 이어지는 빈 쪽은 없는 것과 같음 */
  function flatPages(ps) {
    var bl = [], im = [], k = 0;
    (ps || []).forEach(function (p, i) {
      var bs = p.blocks || [], ig = p.imgs || [];
      if (i && !p.brk && !ig.length && bs.every(function (b) { return b && b.t === "p" && !String(b.html || "").replace(/<br[^>]*>|&nbsp;|\s/gi, ""); })) return;
      if (i && p.brk) bl.push("|"); bs.forEach(function (b) { bl.push(b); }); ig.forEach(function (m) { im.push([k, m]); }); k++;
    });
    return JSON.stringify([bl, im]);
  }
  var SAME = {};
  function samePages(a, b) { if (a === b) return true; try { return flatPages(JSON.parse(a)) === flatPages(JSON.parse(b)); } catch (e) { return false; } }
  function sameBody(id, a, b) {
    if (a === b) return true; if (!a || !b) return false; var c = SAME[id]; if (c && c.a === a && c.b === b) return c.r;
    var r = false; try { var x = JSON.parse(a), y = JSON.parse(b); r = JSON.stringify([x.slice(0, 3), x[4] || 0]) === JSON.stringify([y.slice(0, 3), y[4] || 0]) && flatPages(x[3]) === flatPages(y[3]); } catch (e) {}
    SAME[id] = { a: a, b: b, r: r }; return r;
  }
  function settle(x) {   /* 안 고치고 떠난 세부 업무는 쪽 수도 저장본 그대로(목록의 6p가 5p로 바뀌지 않게) */
    if (!x || x.cv || !(x.id in SAVED)) return; var b = body(x), s = SAVED[x.id]; if (b === s || !sameBody(x.id, s, b)) return;
    try { x.pages = JSON.parse(s)[3]; } catch (e) {}
  }
  function isDirty(x) { if (!x) return true; var b = body(x); if (SAVED[x.id] === b || BASE[x.id] === b) return false; return !(sameBody(x.id, SAVED[x.id], b) || BASE[x.id] !== SAVED[x.id] && sameBody(x.id + "|b", BASE[x.id], b)); }   /* 안 고쳤는데 남이 저장한 것은 '저장 안 됨'이 아님 */
  /* #362 같은 파트 관리자끼리 같이 씀: 저장소 최신본을 받아 → 내가 안 고친 세부 업무는 최신본으로(열려 있는 것은 그대로) · 내가 고친 것은 내 것 위에 */
  var CONTENT = ["title", "desc", "owner", "rank", "tel", "owners", "pages", "cover", "edited", "editedBy", "editedSa", "editedRk", "eds", "savedBy", "savedSa", "updated", "created", "createdBy"];
  function absorb(r) {
    var open = w.OBEdit && w.OBEdit.isOpen() ? w.OBEdit.curId() : "";
    M.docs.forEach(function (x) {
      var o = r.docs.filter(function (z) { return z.id === x.id; })[0]; if (!o) return;
      var bx = body(x), bo = body(o), untouched = !(x.id in BASE) ? bx === bo : sameBody(x.id + "|m", BASE[x.id], bx);
      if (untouched && bx !== bo && x.id !== open) { CONTENT.forEach(function (k) { if (o[k] === undefined) delete x[k]; else x[k] = clone(o[k]); }); }
      if (untouched && x.id !== open){ BASE[x.id] = bo; BASEV[x.id] = o.ver || 1; }
    });
  }
  function refresh() {
    if (!M || LOADING) return load();
    if (w.OBEdit && w.OBEdit.isOpen()) return Promise.resolve(M);
    return readRemote().then(function (f) {
      var r = f.m, oldR = R, keep = {};
      M.docs.forEach(function (x) { if ((!isLive(x) && !x.cv) || isDirty(x)) keep[x.id] = x; });   /* 안 고친 빈 표지는 새로 받은 것으로(남이 먼저 만든 표지가 가려지지 않게) */
      var nx = clone(r); fillParts(nx);
      var had = function (list, id) { return !!(oldR && oldR[list].some(function (z) { return z.id === id; })); };
      M.teams.forEach(function (t) { if (!had("teams", t.id) && !nx.teams.some(function (z) { return z.id === t.id; })) nx.teams.push(t); });
      M.groups.forEach(function (g) { if (!had("groups", g.id) && !GONE["g:" + g.id] && !nx.groups.some(function (z) { return z.id === g.id; })) nx.groups.push(g); });
      nx.docs = nx.docs.map(function (o) { var x = keep[o.id]; if (!x) { BASE[o.id] = body(o); BASEV[o.id] = o.ver || 1; return o; } x.gid = o.gid; x.no = o.no; x.off = !!o.off; par(x, o.parent); return x; });
      Object.keys(keep).forEach(function (id) { var x = keep[id]; if (!nx.docs.some(function (z) { return z.id === id; }) && !(id in SAVED) && nx.groups.some(function (g) { return g.id === x.gid; })) nx.docs.push(x); });
      nx.docs = nx.docs.filter(function (x) { return !GONE[x.id]; });
      remember(clone(r)); ST.ro = !!f.ro; M = nx; telsPeople(); if (w.OBP) w.OBP.telsSrc = telsOf;
      return M;
    }).catch(function () { return M; });
  }
  function isLive(x) { return !!x && x.id in SAVED; }   /* 자료실에 한 번이라도 저장된 세부 업무 */
  function readRemote() {   /* 저장소에서 바로(사이트 캐시 없이) · 토큰이 없으면 사이트 파일로 */
    var key = H.key();
    var get = H.repoRead ? H.repoRead(PATH) : Promise.reject(new Error("norepo"));
    return get.then(function (f) {
      if (!f) return { sha: null, m: blank() };
      var old = false;
      return openK(JSON.parse(f.text), function (n) { old = n > 0; }).then(function (m) { if (old) ST.oldEnc = true; return { sha: f.sha, m: norm(m), old: old }; });
    }, function (e) {
      if (e && e.message === "notoken") return fetch(PATH + "?t=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
        .then(function (wr) { return wr ? openK(wr).then(function (m) { return { sha: null, m: norm(m), ro: true }; }) : { sha: null, m: blank(), ro: true }; });
      throw e;
    });
  }
  function load() {
    if (M) return Promise.resolve(M);
    if (LOADING) return LOADING;
    var key = H.key();
    if (!key || !(w.SC && SC.box && SC.box.ok)) return Promise.reject(new Error("nokey"));
    var raw = LSget(DKEY);
    var local = raw ? Promise.resolve().then(function () { return openK(JSON.parse(raw)); }).catch(function () { return null; }) : Promise.resolve(null);
    return (LOADING = Promise.all([readRemote(), local]).then(function (a) {
      var r = a[0].m, st = a[1]; remember(clone(r)); ST.ro = !!a[0].ro;
      M = clone(r); fillParts(M); telsPeople(); if (w.OBP) w.OBP.telsSrc = telsOf; BASE = {}; BASEV = {}; M.docs.forEach(function (x) { BASE[x.id] = SAVED[x.id]; BASEV[x.id] = x.ver || 1; });
      if (st && st.base) Object.keys(st.base).forEach(function (id) { BASE[id] = st.base[id]; if (st.basev && st.basev[id] != null) BASEV[id] = st.basev[id]; else delete BASEV[id]; });
      /* #474 ③ 보관본의 BASE가 지금 저장본보다 오래됐고 그 사이 올린 사람이 모두 나면 → 지금 저장본으로 맞춤(내 것에 내가 막히지 않게) */
      r.docs.forEach(function (o) { if (o.id in BASE && BASE[o.id] !== SAVED[o.id] && !othersSince(o, BASEV[o.id]).length) { BASE[o.id] = SAVED[o.id]; BASEV[o.id] = o.ver || 1; } });
      if (st) {
        /* 예전(올리기 전) 초안: 모양이 {groups, teams, docs} — 자료실과 다른 세부 업무 · 없는 업무 · 팀을 그대로 이어 씀(처음 한 번) */
        var docs = st.stash === 2 ? (st.docs || []) : (st.docs || []), gs = st.groups || [], ts = st.teams || [];
        var tmap = {}; ts.forEach(function (t) { var same = M.teams.filter(function (z) { return z.id === t.id || z.name === t.name; })[0]; if (same) tmap[t.id] = same.id; else M.teams.push(t); });
        docs.forEach(function (x) { if (tmap[x.team]) x.team = tmap[x.team]; });
        gs.forEach(function (g) { if (!M.groups.some(function (z) { return z.id === g.id; })) M.groups.push(g); });
        (st.gone || []).forEach(function (id) { GONE[id] = 1; });
        docs.forEach(function (x) {
          delete x.pub; delete x.pubSig;
          if (GONE[x.id] || !M.groups.some(function (g) { return g.id === x.gid; })) return;
          var i = -1; M.docs.forEach(function (z, k) { if (z.id === x.id) i = k; });
          if (i > -1) { if (SAVED[x.id] !== body(x) && !(!x._uns && st.basev && st.basev[x.id] != null && st.basev[x.id] < (M.docs[i].ver || 1) && String(x.edited || "") <= String(M.docs[i].updated || M.docs[i].edited || ""))) {   /* 12-23 그 뒤에 더 새 버전이 올라온 예전 보관본은 안 덮음 */ var keep = M.docs[i]; x.off = keep.off; x.gid = keep.gid; x.no = keep.no; par(x, keep.parent); M.docs[i] = x; } }
          else if (st.stash === 2 || !(x.id in SAVED)) { if (!(x.id in SAVED) && !x._drAt && !x.cv && !(x.title || "").trim() && !(x.desc || "").trim() && !owns(x).length && !(x.pages || []).some(function (p) { return (p.blocks || []).length || (p.imgs || []).length; }) && !docs.some(function (z) { return z.parent === x.id; })) return;   /* #551 ① 편집 창을 닫아 남은 이름 없는 빈 줄 */ M.docs.push(x); }
        });
        M.docs = M.docs.filter(function (x) { return !GONE[x.id]; });
      }
      LOADING = null; return M;
    }, function (e) { LOADING = null; throw e; }));
  }
  /* 저장 안 한 세부 업무만 이 브라우저에 몰래(잠가서) — 화면 표시 없음 */
  var stT = 0;
  function save() { clearTimeout(stT); return stash(); }
  function stash() {
    if (!M) return Promise.resolve(true);
    var keep = M.docs.filter(function (x) { return isDirty(x) || (!isLive(x) && !x.cv); }), live = R ? R.groups.map(function (g) { return g.id; }) : [];
    var bmap = {}, vmap = {}; keep.forEach(function (x) { if (x.id in BASE) { bmap[x.id] = BASE[x.id]; if (BASEV[x.id] != null) vmap[x.id] = BASEV[x.id]; } });
    var snap = clone({ stash: 2, base: bmap, basev: vmap, docs: keep, groups: M.groups.filter(function (g) { return live.indexOf(g.id) < 0; }), teams: M.teams, gone: Object.keys(GONE) });
    if (!keep.length && !snap.groups.length && !snap.gone.length) { LSset(DKEY, ""); return Promise.resolve(true); }
    return SC.box.lock(snap, H.key(), "").then(function (s) { LSset(DKEY, s); return true; }).catch(function () { return false; });
  }
  /* 자료실에 반영: 저장소의 최신본을 다시 받아 → 목록 모양(업무 · 팀 · 순서 · 공개 · 지운 것)을 맞추고 → 고른 세부 업무 내용을 넣어 → 잠가서 씀.
     다른 관리자가 그사이 저장한 다른 세부 업무는 그대로 둠. 저장소가 그사이 바뀌었으면(409) 한 번 더 */
  function shape(r) {
    M.teams.forEach(function (t) { var o = r.teams.filter(function (z) { return z.id === t.id; })[0]; if (o) { o.name = t.name; o.order = t.order; } else r.teams.push(clone(t)); });
    var mine = {}; M.groups.forEach(function (g) { mine[g.id] = g; });
    r.groups = r.groups.filter(function (g) { return mine[g.id] || !GONE["g:" + g.id]; });
    M.groups.forEach(function (g) { var o = r.groups.filter(function (z) { return z.id === g.id; })[0]; if (o) { o.name = g.name; o.order = g.order; o.icon = g.icon || ""; if (g.team) o.team = g.team; } else r.groups.push(clone(g)); });
    r.docs = r.docs.filter(function (x) { return !GONE[x.id]; });
    r.docs.forEach(function (x) { var m = M.docs.filter(function (z) { return z.id === x.id; })[0]; if (m) { x.gid = m.gid; x.no = m.no; x.off = !!m.off; par(x, m.parent); } });
  }
  var PQ = Promise.resolve(), UPQ = 120000, UPR = [400, 800, 1500, 2500, 4000, 6000, 8000];
  function rest(i) { return new Promise(function (ok) { setTimeout(ok, UPR[Math.min(i, UPR.length - 1)] * (0.6 + Math.random() * 0.8)); }); }
  function push(put, msg, kind, ids, team) {
    if (ST.ro || !H.repoWrite) return Promise.reject(new Error("notoken"));
    var key = H.key(), tries = 0;
    function go() {
      return readRemote().then(function (f) {
        var r = f.m; shape(r); if (put) put(r);
        r.docs = r.docs.filter(function (x) { return !x.cv || r.groups.some(function (g) { return g.id === x.gid; }); });   /* 업무가 없어진 표지는 같이 없앰(다른 업무로 옮기지 않음) */
        r.docs.forEach(function (x) { if (!r.groups.some(function (g) { return g.id === x.gid; })) x.gid = (sorted(r.groups)[0] || {}).id || x.gid; });
        return SC.box.lock(r, key, "").then(function (txt) { return H.repoWrite(PATH, txt, f.sha, msg); }).then(function () { remember(clone(r)); absorb(r); M.docs.forEach(function (x) { if (ids && ids.indexOf(x.id) > -1 && SAVED[x.id] === body(x)) synSet(x); }); GONE = {}; rtBump(kind || "s", ids, team); return stash(); });
      }).catch(function (e) {   /* #571 ① 남이 먼저 썼으면(409 · 422) 기다렸다 다시 — 최대 8번, 매번 최신본을 다시 받아 합침 */
        if (e && (e.status === 409 || e.status === 422) && tries < UPR.length) { return rest(tries++).then(go); }
        if (e && (e.status === 409 || e.status === 422)) e.busy = true; throw e;
      });
    }
    /* 한 창에서는 한 번에 하나 — 앞 올리기가 끝난 뒤 이어서 */
    var run = PQ.then(go), fin = function () {};
    PQ = Promise.race([run.then(fin, fin), new Promise(function (ok) { setTimeout(ok, UPQ); })]); return run;   /* 앞 올리기가 응답 없이 멈춰 있어도 2분 뒤에는 다음 것이 나감 */
  }
  /* 사진 원본(줄이기 전 파일)은 넣을 때 기억해 두고, 자료실에 올린 뒤 창구가 드라이브 '온보딩/파트/업무' 폴더에 보관.
     창을 새로 열면 기억이 사라짐(그 사진은 원본 없이 줄인 것만). 실패해도 저장은 그대로 — 알림은 한 번만 */
  var ORIG = {}, OQ = Promise.resolve(), OWARN = false;
  function keepOrig(id, f) { if (f && f.size) ORIG[id] = f; }
  function sendOrig(x, id) {
    var f = ORIG[id]; if (!f || !H.gate) return;
    var t = teamOf(x.team), g = groupOf(x.gid);
    OQ = OQ.then(function () {
      return new Promise(function (ok, no) { var r = new FileReader(); r.onload = function () { ok(String(r.result).replace(/^data:[^,]*,/, "")); }; r.onerror = no; r.readAsDataURL(f); })
        .then(function (b64) { return H.gate("obOrig", { id: id, part: t ? orgTeam(t.name) || t.name : "파트 없음", group: g ? g.name : "분류 없음", doc: nmOf(x) || "제목 없음", name: f.name || (id + ".jpg"), type: f.type, data: b64 }); })
        .then(function (r) { if (r && r.error === "unknown") { delete ORIG[id]; return; } if (!r || !r.ok) throw new Error(r && r.error || "fail"); delete ORIG[id]; })   /* 창구가 아직 v56 전이면 조용히 넘어감 */
        .catch(function () { if (!OWARN) { OWARN = true; setTimeout(function () { H.toast("사진 원본을 드라이브에 보관하지 못했어요 · 업로드는 됐어요"); }, 2600); } });
    });
  }
  /* ④ 저장 전 사진(data: 주소)은 잠가서 data/ob-img/<id>.json으로 먼저 올리고, 쪽에는 파일 이름(f)만 */
  function upImgs(x, sent) {
    var key = H.key(), todo = []; sent = sent || [];
    (x.pages || []).forEach(function (pg) { (pg.imgs || []).forEach(function (m) { if (m.src && /^data:/.test(m.src)) todo.push(m); }); });
    ((x.cover && x.cover.pics) || []).forEach(function (m) { if (m.src && /^data:/.test(m.src)) todo.push(m); });
    return todo.reduce(function (p, m) {
      return p.then(function () {
        var mm = /^data:([^;]+);base64,(.*)$/.exec(m.src); if (!mm) return;
        var bin = atob(mm[2]), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
        var path = "data/ob-img/" + m.id + ".json";
        return w.OBP.imgLock(u, mm[1], key).then(function (txt) { var n = 0, put = function () { return H.repoWrite(path, txt, null, "온보딩북 사진: " + nmOf(x)).catch(function (e) { if (e && e.status === 409 && n < UPR.length) return rest(n++).then(put); if (e && e.status === 409) e.busy = true; throw e; }); }; return put(); })   /* #571 ② 같은 때에 남이 쓰면 기다렸다 다시 */
          .catch(function (e) { if (!(e && e.status === 422)) throw e; })   /* 이미 올라간 같은 사진 */
          .then(function () { w.OBP.IMGURL[m.id] = m.src; m.f = path; delete m.src; if (ORIG[m.id]) sent.push(m.id); });
      });
    }, Promise.resolve());
  }
  /* [저장] — 이 세부 업무 내용을 자료실에 */
  /* [저장] — #350 ⑤ 노란 점(저장 안 됨) 세부 업무를 한 번에 자료실에(사진 먼저 · 글은 커밋 하나) */
  function publishDocs(xs, opt) {
    if (ST.ro || !H.repoWrite) return Promise.reject(new Error("notoken"));
    xs = [].concat(xs).filter(Boolean); opt = opt || {};
    if (!opt.repage && xs.some(function (x) { return x.team && !canTeam(x.team); })) { H.toast("이 파트 업무는 보기만 할 수 있어요"); return Promise.reject(new Error("notpart")); } var sent = xs.map(function () { return []; }), UPAT = {}, upDrop = function (x) { var e = UPAT[x.id]; if (e) { x.log = (x.log || []).filter(function (z) { return z !== e && !(z[0] === e[0] && z[1] === e[1] && z[2] === e[2]); }); delete UPAT[x.id]; } };
    var okp = opt.repage ? Promise.resolve() : lvStill(xs); okp.catch(function () {});
    return xs.reduce(function (p, x, i) { return p.then(function () { return upImgs(x, sent[i]); }); }, Promise.resolve()).then(function () { return okp; }).then(function () { return push(function (r) {
      /* #362 ③ 내가 연 뒤에 다른 사람이 같은 세부 업무를 먼저 저장했으면 묻기(다른 세부 업무만이면 그냥 합침) */
      if (!opt.force) {
        /* #474 ① 충돌 = 내가 시작한 버전 뒤에 '내가 아닌 사람'이 올렸을 때만(사번 기준). 나 혼자(다른 창 · 다른 PC) 올린 것이면 창 없이 그 위에 이어서 */
        ONTOP = null;
        var cf = xs.map(function (x) { var o = r.docs.filter(function (z) { return z.id === x.id; })[0]; if (!(o && (x.id in BASE) && body(o) !== BASE[x.id] && body(o) !== body(x))) return null;
          if (!othersSince(o, BASEV[x.id]).length && !(BASEV[x.id] < (o.ver || 1) && lenOf(x) < lenOf(o) * 0.7)) { ONTOP = o.ver || 1; return null; }   /* 12-23 내가 다른 창에서 올린 것이라도 글이 30% 넘게 줄어들면 물음 */
          return { x: x, o: clone(o), by: o.savedBy || o.editedBy || "" }; }).filter(Boolean);
        if (cf.length) { var er = new Error("conflict"); er.conflict = cf; throw er; }
      }
      xs.forEach(function (x) {
        if (!opt.repage) { var o0 = r.docs.filter(function (z) { return z.id === x.id; })[0]; upDrop(x); x.log = logMerge(o0 && o0.log, x.log); logAdd(x, "up"); UPAT[x.id] = x.log[x.log.length - 1]; }   /* #514 · #571 겹쳐서 다시 올릴 때 기록은 한 줄만 */
        var c = clone(x); c.off = !!x.off; delete c.vers; delete c.rev; delete c.revFrom; delete c.ver; Object.keys(c).forEach(function (k) { if (k.charAt(0) === "_") delete c[k]; });
        if (!opt.repage) {   /* #388 ⑦ · #390 ④ 버전 줄 이름 = 고친 사람만(여럿이면 모두) · 누른 사람은 savedBy('저장: ○○○ 프로') */
          var eds = (x._eds || []).slice(), mine = x._mine || !eds.length; if (mine && eds.indexOf(me()) < 0) eds.push(me());
          c.editedBy = mine ? me() : eds[eds.length - 1]; c.savedBy = me(); if (mySa()) c.savedSa = mySa(); else delete c.savedSa;
          if (c.editedBy === me()) { var sa0 = (H.who() || {}).sabun || "", rk0 = myRank(); if (sa0) c.editedSa = sa0; else delete c.editedSa; if (rk0) c.editedRk = rk0; else delete c.editedRk; } else { delete c.editedSa; delete c.editedRk; }
          if (eds.length > 1) c.eds = eds; else delete c.eds;
          x.editedBy = c.editedBy; x.savedBy = c.savedBy; if (c.savedSa) x.savedSa = c.savedSa; else delete x.savedSa; if (c.eds) x.eds = c.eds; else delete x.eds;
        }
        var i = -1; r.docs.forEach(function (z, k) { if (z.id === x.id) i = k; });
        /* #373 · #376 저장할 때마다 버전 v1, v2, … — 지금(이 문서) + 앞의 2개(vers)만 남김 · 되돌린 것도 새 번호('v6에서 되돌림') */
        var o = i > -1 ? r.docs[i] : null;
        if (o) {
          var vs = (o.vers || []).slice(), same = body(o) === body(c), ov = o.ver || 1;
          if (opt.repage) { c.ver = ov; if (o.revFrom) c.revFrom = o.revFrom; ["edited", "editedBy", "editedSa", "editedRk", "updated"].forEach(function (k) { if (o[k] === undefined) delete c[k]; else c[k] = o[k]; }); }   /* #387 ③ 쪽 다시 나눔 = 버전 · 마지막 수정 그대로 */
          else if (!same || opt.revert) { vs.unshift(verOf(o)); c.ver = ov + 1; } else { c.ver = ov; if (o.revFrom) c.revFrom = o.revFrom; }
          if (vs.length) c.vers = vs.slice(0, 2);
        } else c.ver = 1;
        if (opt.revert) c.revFrom = +opt.revert || 1;
        x.vers = c.vers; x.ver = c.ver; if (c.revFrom) x.revFrom = c.revFrom; else delete x.revFrom; delete x.rev;
        if (i > -1) r.docs[i] = c; else if (!opt.repage) r.docs.push(c);
      });
      if (opt.repage) r.pageRev = opt.repage;
    }, opt.repage ? "온보딩북: 쪽 다시 나눔 — 세부 업무 " + xs.length + "개" : "온보딩북 저장: " + xs.map(function (x) { return nmOf(x) || "세부 업무"; }).join(", "), opt.repage ? "s" : "u", xs.map(function (x) { return x.id; }), xs[0] ? tname(xs[0]) : ""); }).then(function (res) { xs.forEach(function (x, i) { BASE[x.id] = body(x); BASEV[x.id] = x.ver || 1; sent[i].forEach(function (id) { sendOrig(x, id); }); }); return res; }, function (e) { xs.forEach(upDrop); throw e; });   /* 못 올렸으면 업로드 기록도 남기지 않음 */
  }
  /* ---------- #388 작성 중 내용 = 창구(서버)에 세부 업무마다 한 벌(같은 파트 공용, 잠근 채) · 한 번에 한 사람만 고치기 ----------
     DR[id] = { id, team, by, at, base(그때 저장 버전), eds(고친 사람들), mine } · 이 브라우저 보관(stash)은 못 보냈을 때만 쓰는 예비(x._uns) */
  var DR = {}, DRS = { st: "ok", busy: {}, again: {}, sent: {} };
  function drOk() { return !!(H && H.gate && !ST.ro); }
  function tname(x) { return String(((teamOf(x.team) || {}).name) || "").replace(/\s+/g, ""); }
  function draftBody(x) { var c = clone(x); Object.keys(c).forEach(function (k) { if (k.charAt(0) === "_") delete c[k]; }); delete c.vers; delete c.rev; return c; }
  function remoteVer(id) { var o = R && R.docs.filter(function (z) { return z.id === id; })[0]; return o ? (o.ver || 1) : 0; }
  function drSt(st, e) { DRS.st = st; DRS.by = e && e.by || ""; if (w.OBEdit && w.OBEdit.drState) w.OBEdit.drState(st, DRS.by); }
  function draftList() {
    if (!drOk()) return Promise.resolve(DR);
    return H.gate("obDraftList").then(function (r) { if (r && r.ok) { DR = {}; (r.drafts || []).forEach(function (z) { DR[z.id] = z; }); } return DR; }, function () { return DR; });
  }
  /* ⛔ 12-23 글 유실의 뿌리(재현함): 같은 사번으로 창 · PC를 두 개 열면 잠금(사번 기준)이 서로를 안 막음 → 예전 글이 떠 있는 창에서 한 글자만 쳐도
     그 창의 예전 글 전체가 자동 저장돼 다른 창의 새 글(4쪽)을 덮음(1쪽). 그래서 —
     ① 다른 창이 자동 저장 · 업로드하면 이 창도 바로 받음(이 창에 안 보낸 글이 없을 때)  ② 보내기 전에 다른 창의 새 글이 있는지 꼭 확인
     ③ 두 창에서 따로 고쳤으면 자동 저장을 멈추고 어느 글을 남길지 물음(그 전엔 아무것도 안 덮음)
     SYN = 이 창의 글이 서버와 마지막으로 같았던 모습 */
  var SYN = {}, OTH = {};
  function synSet(x) { if (x) { SYN[x.id] = body(x); delete OTH[x.id]; } }
  function unsent(x) { var b = body(x), s0 = SYN[x.id]; if (x._uns || DRS.busy[x.id]) return true; if (s0 !== undefined) return !sameBody(x.id + "|y", s0, b); return x._drAt ? false : isDirty(x); }
  function drSeen(x) { var z = DR[x.id]; return !z || z.at === x._drAt; }
  /* 다른 창의 더 새 글: {k:"d", z, o} 자동 저장 · {k:"u", o} 업로드 · null 없음 */
  function latest(x, deep) {
    var id = x.id;
    var ls = H.gate("obDraftList").then(function (r) { if (!r || !r.ok) throw new Error("net"); DR = {}; (r.drafts || []).forEach(function (z) { DR[z.id] = z; }); });   /* 못 받으면 '새 글 없음'으로 보지 않음 */
    return Promise.all([ls, deep ? rtRemote() : null]).then(function () {
      var z = DR[id];
      if (z && z.at !== x._drAt && (z.base || 0) === remoteVer(id)) return H.gate("obDraftGet", { ids: [id] }).then(function (r) {
        var q = r && r.ok && (r.drafts || [])[0]; if (!q) return null;
        return openK(JSON.parse(q.data)).then(function (o) { DR[id] = { id: q.id, team: q.team, by: q.by, at: q.at, base: q.base, eds: q.eds, mine: q.mine }; return { k: "d", z: q, o: o, at: q.at, by: q.by, own: !!q.mine }; });
      });
      if ((SAVED[id] !== undefined && BASE[id] !== undefined && SAVED[id] !== BASE[id]) || (x._drAt && !z)) {
        var ro = R && R.docs.filter(function (q) { return q.id === id; })[0]; if (ro) return { k: "u", o: clone(ro), at: ro.updated || ro.edited || "", by: ro.savedBy || ro.editedBy || "", own: byMe(ro.savedSa, ro.savedBy || ro.editedBy) };
      }
      return null;
    });
  }
  function takeLatest(x, L) {   /* 다른 창의 글로 바꿈 */
    var keep = CONTENT.reduce(function (o, k) { o[k] = x[k] === undefined ? undefined : clone(x[k]); return o; }, {});
    if (L.k === "d") { if (!applyDraft(L.z, L.o)) return null; }
    else { CONTENT.concat(["ver", "vers", "revFrom"]).forEach(function (k) { if (L.o[k] === undefined) delete x[k]; else x[k] = clone(L.o[k]); }); ["_drAt", "_drBy", "_drMine", "_eds", "_uns", "_mine", "_drFail"].forEach(function (k) { delete x[k]; }); delete DRS.sent[x.id]; BASE[x.id] = SAVED[x.id]; BASEV[x.id] = L.o.ver || 1; }
    delete x._uns; synSet(x); stash(); return keep;
  }
  function keepMine(x, L) {   /* 이 창의 글을 남기기로 고름 — 다른 창의 글을 본 것으로 치고 그 위에 */
    if (L.k === "d") { x._drAt = L.at; DR[x.id] = DR[x.id] || L.z; } else { BASE[x.id] = SAVED[x.id]; BASEV[x.id] = L.o.ver || 1; delete x._drAt; }
    delete OTH[x.id]; x._uns = true; return stash();
  }
  function applyDraft(z, o) {
    if (!o || o.id !== z.id || GONE[z.id]) return false;
    if (w.OBP && w.OBP.gapNorm) w.OBP.gapNorm(o, true);   /* #579 B 작성 중 글도 같은 표시 */
    var live = z.id in SAVED;
    if ((live && (z.base || 0) !== remoteVer(z.id)) || (!live && z.base)) {   /* 그 뒤에 저장됐거나 지운 것 = 오래된 작성 중 → 버림 */
      H.gate("obDraftDel", { id: z.id, saved: 1 }).catch(function () {}); delete DR[z.id]; return false;
    }
    var x = M.docs.filter(function (q) { return q.id === z.id; })[0];
    if (!x) { if (!M.groups.some(function (g) { return g.id === o.gid; })) return false; x = o; delete x.vers; M.docs.push(x); if (x.cv) cvBase(x); }
    else { Object.defineProperty(x, "_pgWas", { value: x.pages, enumerable: false, configurable: true, writable: true }); CONTENT.forEach(function (k) { if (o[k] === undefined) delete x[k]; else if (JSON.stringify(x[k]) !== JSON.stringify(o[k])) x[k] = clone(o[k]); }); }   /* 12-30 받은 내용이 같으면 그대로 둠 — 같은 내용이라도 새것으로 갈아 끼우면 열려 있는 편집 화면의 사진이 '붙은 글'을 잃어 글을 지우거나 늘릴 때 제자리에 남았음 · _pgWas = 갈기 전 쪽(편집 화면이 되돌릴 때만 씀 · 저장 · 복사에는 안 들어감) */
    x._drAt = z.at; x._drBy = z.by; x._drMine = !!z.mine; x._eds = z.eds || []; DRS.sent[x.id] = JSON.stringify(draftBody(x)); synSet(x);
    return true;
  }
  /* 서버의 작성 중 내용을 받아 모델에(skip = 지금 내가 고치는 세부 업무) — 바뀐 id 목록 */
  function draftPull(skip, only) {
    if (!drOk() || !M) return Promise.resolve([]);
    /* ⛔ 12-30 글 유실 막기: 이 창에서 고친 글을 보내는 중이거나(busy) 아직 안 보냈거나, 목록을 부른 뒤에 보내기가 끝난 세부 업무는 받아 오지 않음 — 방금 고친 글 위에 한 발 늦은 예전 글이 덮일 수 있음(고치고 바로 다른 업무에 갔다 돌아올 때) */
    var t0 = Date.now(), hot = function (x) { return !!(DRS.busy[x.id] || (DRS.last && DRS.last[x.id] >= t0) || (SYN[x.id] !== undefined && !sameBody(x.id + "|y", SYN[x.id], body(x)))); };
    return draftList().then(function () {
      var need = Object.keys(DR).filter(function (id) {
        if (id === skip || (only && only !== id)) return false;
        var x = M.docs.filter(function (q) { return q.id === id; })[0];
        return !(x && (x._uns || x._drAt === DR[id].at || hot(x)));
      });
      var gone = M.docs.filter(function (x) { return x._drAt && !DR[x.id] && x.id !== skip && (!only || only === x.id) && !x._uns && !hot(x); });   /* 남이 버리거나 저장한 것 → 저장소 최신본으로 */
      var p0 = !gone.length ? Promise.resolve() : readRemote().then(function (f) {
        remember(clone(f.m));
        gone.forEach(function (x) { delete x._drAt; delete x._drBy; delete x._eds; delete x._drMine; delete DRS.sent[x.id]; var o = f.m.docs.filter(function (z) { return z.id === x.id; })[0];
          if (o) { CONTENT.forEach(function (k) { if (o[k] === undefined) delete x[k]; else x[k] = clone(o[k]); }); ["ver", "vers", "revFrom"].forEach(function (k) { if (o[k] === undefined) delete x[k]; else x[k] = clone(o[k]); }); BASE[x.id] = body(o); BASEV[x.id] = o.ver || 1; }
          else { M.docs = M.docs.filter(function (z) { return z !== x; }); } });
      }).catch(function () {});
      return p0.then(function () {
      if (!need.length) return gone.map(function (x) { return x.id; });
      return H.gate("obDraftGet", { ids: need.slice(0, 30) }).then(function (r) {
        var list = (r && r.ok && r.drafts) || [], key = H.key(), got = [];
        return list.reduce(function (p, z) { return p.then(function () { return openK(JSON.parse(z.data)).then(function (o) { var x8 = M.docs.filter(function (q) { return q.id === z.id; })[0]; if (x8 && (x8._uns || hot(x8))) return; if (applyDraft(z, o)) got.push(z.id); }).catch(function () {}); }); }, Promise.resolve()).then(function () { stash(); return got.concat(gone.map(function (x) { return x.id; })); });
      });
      });
    }).catch(function () { return []; });
  }
  var RETRY = [2000, 5000, 10000];   /* #390 ② 한 번 실패로 바로 빨강 아님 — 2초 · 5초 · 10초 세 번 더 보내 보고 */
  function draftPut(x, tries, passed) {
    if (!drOk() || !x) return Promise.resolve(false);
    var ed0 = w.OBEdit, mineOpen = !!(ed0 && ed0.isOpen() && ed0.curId() === x.id);
    if (mineOpen && ed0.flush && !ed0.isRo()) ed0.flush();   /* 다시 보내기도 지금 화면의 글로 */
    if (OTH[x.id] === "ask") return Promise.resolve(false);   /* 어느 글을 남길지 묻는 중 = 아무것도 안 보냄 */
    if (mineOpen && ed0.other && !passed) {
      var old = d.visibilityState === "visible" && !RT.dead && RT.on && Date.now() - RT.ok > 6000;
      if (OTH[x.id] || !drSeen(x) || old) {   /* 다른 창이 고쳤거나, 6초 넘게 서버를 못 봄(자다 깬 창 · 끊김) → 보내기 전에 꼭 확인 */
        if (old) OTH[x.id] = "deep";
        return ed0.other().then(function (go) {
          if (go === true) return draftPut(x, tries, true);
          if (go === "net") { var n = tries || 0; x._uns = true; stash(); if (n < RETRY.length) { DRS.rt = DRS.rt || {}; DRS.rt[x.id] = setTimeout(function () { draftPut(x, n + 1); }, RETRY[n]); } else { x._drFail = true; drSt("fail"); } }   /* 확인 못 하면 안 보내고 이 컴퓨터에 두었다 다시 */
          return false;
        });
      }
    }
    tries = tries || 0; clearTimeout(DRS.rt && DRS.rt[x.id]);
    if (DRS.busy[x.id]) { DRS.again[x.id] = 1; return Promise.resolve(false); }
    var b = draftBody(x), sig = JSON.stringify(b), syn = body(x);
    if (DRS.sent[x.id] === sig && !x._uns) return Promise.resolve(true);
    if (!x._noLog) { logAdd(x, "edit"); b = draftBody(x); sig = JSON.stringify(b); }   /* #514 고친 사람 · 시각(30분 안 이어 고침은 한 줄) */
    if (DRS.busy[x.id] === 1 && tries) return Promise.resolve(false);
    DRS.busy[x.id] = 1;
    return SC.box.lock(b, H.key(), "").then(function (enc) { return H.gate("obDraftPut", { id: x.id, team: tname(x), base: remoteVer(x.id), data: enc, cid: RT.cid, seen: x._drAt || "" }); }).then(function (r) {
      if (!r || !r.ok) { var e = new Error((r && r.error) || "fail"); e.by = r && r.by; e.msg = r && r.msg; throw e; }
      var z = r.draft || { id: x.id, by: me(), at: now(), eds: [me()], mine: true }; DRS.sent[x.id] = sig; SYN[x.id] = syn; DR[x.id] = z; x._drAt = z.at; x._drBy = z.by; x._drMine = true; x._eds = z.eds || []; x._uns = false; x._drFail = false; drSt("ok"); (DRS.last = DRS.last || {})[x.id] = Date.now(); return true;
    }).catch(function (e) {
      x._uns = true; stash();
      if (e && e.message === "stale") { delete DRS.busy[x.id]; delete DRS.again[x.id]; OTH[x.id] = OTH[x.id] || 1; if (ed0 && ed0.isOpen() && ed0.curId() === x.id && ed0.other) ed0.other(); return false; }   /* 창구 v72: 다른 창이 먼저 저장함 */
      if (e && e.message === "locked") { drSt("locked", e); return false; }
      if (e && e.message === "notpart") { x._drFail = true; drSt("fail", e); lvLost(); return false; }   /* #603 고치던 중에 뷰어 · 안 보임으로 바뀜 — 다시 보내지 않음 */
      try { console.warn("작성 중 내용 보내기 실패", tries + 1, e && (e.message || e)); } catch (er) {}
      if (tries < RETRY.length) { DRS.rt = DRS.rt || {}; DRS.rt[x.id] = setTimeout(function () { draftPut(x, tries + 1); }, RETRY[tries]); return false; }
      x._drFail = true; drSt("fail", e); return false;
    })
      .then(function (ok) { delete DRS.busy[x.id]; if (DRS.again[x.id]) { delete DRS.again[x.id]; return draftPut(x); } return ok; });
  }
  function draftDel(x, saved) {
    if (!x) return Promise.resolve(true);
    var had = !!(DR[x.id] || x._drAt || x._uns); delete DR[x.id]; delete DRS.sent[x.id]; delete x._drAt; delete x._drBy; delete x._drMine; delete x._eds; delete x._uns; delete x._mine; delete x._drFail;
    if (!had || !drOk()) return Promise.resolve(true);
    return H.gate("obDraftDel", { id: x.id, saved: saved ? 1 : 0, cid: RT.cid }).then(function (r) { return !!(r && r.ok); }, function () { return false; });
  }
  function lockOp(x, op) {
    if (!drOk() || !x) return Promise.resolve({ ok: true, held: true, off: true });
    if (op === "free" && H.beacon && DRS.unloading) { H.beacon("obLock", { id: x.id, team: tname(x), op: "free", cid: RT.cid }); return Promise.resolve({ ok: true }); }
    return H.gate("obLock", { id: x.id, team: tname(x), op: op, cid: RT.cid }).then(function (r) { return r || { ok: false }; }, function () { return { ok: false, net: true }; });
  }
  var LVL = 0;
  function lvLost() { if (Date.now() - LVL > 4000) H.toast("이 파트 업무는 보기만 할 수 있어요"); LVL = Date.now(); if (H.meAgain) H.meAgain(); }
  /* 올리기 직전에 창구에 다시 물음(받은 파트만 — 본인 파트 · 마스터는 안 물음). 사진을 올리는 동안 같이 확인하므로 더 기다리지 않음 */
  function lvStill(xs) {
    if (!LV() || wide()) return Promise.resolve(); var mt = myTeam(), ts = {}; xs.forEach(function (x) { if (x.team && !(mt && mt.id === x.team)) ts[x.team] = x; });
    return Promise.all(Object.keys(ts).map(function (k) { return lockOp(ts[k], "peek").then(function (r) { if (r && r.ok && r.view === true) { lvLost(); throw new Error("notpart"); } }); }));
  }
  function draftRetry() { var xs = M ? M.docs.filter(function (x) { return x._uns; }) : []; return Promise.all(xs.map(function (x) { return draftPut(x, RETRY.length); })); }   /* 손으로 [다시 저장] = 한 번만 */
  w.addEventListener("online", function () { if (M) draftRetry(); });
  w.addEventListener("pagehide", function () { DRS.unloading = true; });
  /* ---------- #398 같은 파트 실시간 — 창구 '바뀜 번호'를 보이는 동안 1초마다(가벼운 요청) · 바뀌었을 때만 내용 받기 ·
     탭이 안 보이면 멈춤 · 여러 탭은 BroadcastChannel로 나눠 줌 · 창구가 늦으면 2초 → 5초로 늘렸다 다시 줄임 ---------- */
  var RT = { v: -1, t: 0, ms: 1000, act: Date.now(), on: false, busy: false, dead: false, ok: 0, cid: Math.random().toString(36).slice(2, 10), locks: {}, bc: null };
  function rtLive() { return !!(V && M && drOk() && /^#\/onboarding/.test(location.hash || "") && (!V.hidden || (w.OBEdit && w.OBEdit.isOpen()))); }
  function rtStart() {
    if (RT.on) return; RT.on = true;
    try { RT.bc = new BroadcastChannel("ob-rt"); RT.bc.onmessage = function (e) { if (e.data && e.data.ev && d.visibilityState !== "visible") rtApply(e.data.ev); }; } catch (e) {}
    d.addEventListener("visibilitychange", function () { if (d.visibilityState === "visible") { clearTimeout(RT.t); RT.t = setTimeout(rtTick, 50); } });
    w.addEventListener("hashchange", function () { clearTimeout(RT.t); RT.t = setTimeout(rtTick, 300); });
    var wake = function () { var was = Date.now() - RT.act > 60000; RT.act = Date.now(); if (was && !RT.busy) { clearTimeout(RT.t); RT.t = setTimeout(rtTick, 50); } };
    ["pointerdown", "keydown", "wheel", "touchstart"].forEach(function (k) { d.addEventListener(k, wake, true); });
    d.addEventListener("pointerdown", function () { RT.ptr = true; }, true); ["pointerup", "pointercancel"].forEach(function (k) { w.addEventListener(k, function () { RT.ptr = false; }, true); });
    var mmT = 0; d.addEventListener("mousemove", function () { var t = Date.now(); if (t - mmT > 2000) { mmT = t; wake(); } }, true);
    rtTick();
  }
  function rtLocks(lk) { RT.locks = {}; var t = Date.now(); Object.keys(lk || {}).forEach(function (id) { var o = lk[id]; if (!o.mine) RT.locks[id] = { by: o.by, until: t + (o.left || 90000) }; }); }
  function rtTick() {
    clearTimeout(RT.t);
    if (!RT.on || d.visibilityState !== "visible" || !rtLive()) return;   /* 안 보이면 멈춤 — 돌아오면 바로 한 번 */
    if (RT.busy) return; RT.busy = true;
    var t0 = Date.now(), first = RT.v < 0, wt = w.OBEdit && w.OBEdit.isOpen() && w.OBEdit.isRo && w.OBEdit.isRo() ? w.OBEdit.curId() : "", call = RT.dead ? H.gate("obDraftList") : first ? H.gate("obDraftList") : H.gate("obPing", { since: RT.v, watch: wt });
    call.then(function (r) {
      RT.busy = false; if (r && r.ok) RT.ok = t0;
      if (r && r.ok && (first || RT.dead)) {
        DR = {}; (r.drafts || []).forEach(function (z) { DR[z.id] = z; }); rtLocks(r.locks);
        if (!RT.dead) RT.v = r.v || 0; rtRepaint({}); otherSoon(first && !!RT.gap); RT.gap = false;
        if (first && r.v === undefined) RT.dead = true;   /* 창구가 v62 전이면 5초마다 목록만 */
      } else if (r && r.ok && r.v === undefined) { RT.dead = true;
      } else if (r && r.ok) {
        if (r.gap) { RT.v = -1; RT.gap = true; }
        else { var ev = r.ev || []; RT.v = r.v; if (ev.length) { RT.evAt = Date.now(); (r.dr ? rtDr(r.dr) : Promise.resolve([])).then(function (pre) { rtApply(ev, pre); }); try { if (RT.bc) RT.bc.postMessage({ ev: ev }); } catch (e) {} } }
      } else if (r && r.error === "unknown") RT.dead = true;
      var dt = Date.now() - t0, now = Date.now(), rest = now - RT.act, idle = rest > 300000,
        calm = rest > 60000 && !wt && now - (RT.evAt || 0) > 60000 && !Object.keys(RT.locks).some(function (k) { return RT.locks[k].until > now; });   /* 1분 넘게 안 만졌고 · 남의 글을 보고 있지 않고 · 고치는 사람도 바뀐 것도 없음 → 4초에 한 번(창구 부담 줄이기) · 만지면 바로 한 번 */
      RT.ms = RT.dead ? 5000 : !r || !r.ok ? Math.min(5000, Math.max(2000, RT.ms * 2)) : idle ? 15000 : calm ? 4000 : dt > 6000 ? 5000 : Math.max(150, 1000 - dt);   /* 5분 동안 안 만진 화면 = 15초에 한 번(돌아오면 바로) */   /* 창구 한 번 왕복이 2~3초라 1초 간격 = 받자마자 다음(한 번에 하나만) · 6초 넘게 걸리면 5초로 */
      RT.t = setTimeout(rtTick, RT.v < 0 && !RT.dead ? 50 : RT.ms);
    }, function () { RT.busy = false; RT.ms = Math.min(5000, Math.max(2000, RT.ms * 2)); RT.t = setTimeout(rtTick, RT.ms); });
  }
  /* 내가 고치는 세부 업무를 다른 창이 고쳤는지 → 편집 화면에 알림 */
  function otherSoon(deep, id) {
    var ed = w.OBEdit; if (!ed || !ed.isOpen() || !ed.other || (ed.isRo && ed.isRo())) return; var cur = ed.curId(); if (id && id !== cur) return;
    var x = M && M.docs.filter(function (q) { return q.id === cur; })[0]; if (!x || OTH[cur] === "ask") return;
    if (deep || id) { OTH[cur] = deep ? "deep" : OTH[cur] || 1; } else if (drSeen(x) && !(x._drAt && !DR[cur])) return;
    if (!DRS.busy[cur]) ed.other(); else setTimeout(function () { otherSoon(false, OTH[cur] ? cur : ""); }, 700);
  }
  function rtDr(z) {   /* v63 보고 있는 세부 업무의 글이 확인 답에 같이 옴 — 한 번 덜 왕복 */
    DR[z.id] = { id: z.id, team: z.team, by: z.by, at: z.at, base: z.base, eds: z.eds, mine: z.mine };
    return openK(JSON.parse(z.data)).then(function (o) { return applyDraft(z, o) ? [z.id] : []; }, function () { return []; });
  }
  function rtApply(ev, pre) {
    var pulls = {}, freed = [], up = [], shape = false, t = Date.now();
    ev.forEach(function (e) {
      if (e.c && e.c === RT.cid) return;   /* 내 화면이 보낸 것 */
      if (e.k === "l") RT.locks[e.id] = { by: e.by, until: t + 90000 };
      else if (e.k === "f") { delete RT.locks[e.id]; freed.push(e.id); }
      else if (e.k === "d") { pulls[e.id] = 1; RT.locks[e.id] = { by: e.by, until: t + 90000 }; }
      else if (e.k === "x") pulls[e.id] = 1;
      else if (e.k === "u") { up.push(e); if (e.id) delete RT.locks[e.id]; }
      else if (e.k === "s") shape = true;
    });
    var foreign = ev.filter(function (e) { return !(e.c && e.c === RT.cid); });
    if (!foreign.length && !(pre && pre.length)) return;   /* 12-15 내 화면이 보낸 것뿐이면 아무것도 다시 그리지 않음(쓰던 글 · 끌어 고르기가 풀리던 문제) */
    var ids = Object.keys(pulls), open = w.OBEdit && w.OBEdit.isOpen(), cur = open && w.OBEdit.curId ? w.OBEdit.curId() : "";
    var p = Promise.resolve();
    if (up.length || shape) p = p.then(rtRemote);
    var gone = ev.some(function (e) { return e.k === "x" && e.c !== RT.cid; }), got = [];
    var mineOpen = open && cur && !(w.OBEdit.isRo && w.OBEdit.isRo());   /* 내가 고치는 세부 업무는 여기서 받지 않고 → otherSoon(같은 사번의 다른 창) */
    if (mineOpen && foreign.some(function (e) { return e.id === cur && /^[dx]$/.test(e.k) || e.k === "u"; })) { var up0 = foreign.some(function (e) { return e.k === "u" || e.k === "x"; }); setTimeout(function () { otherSoon(up0, cur); }, 0); }
    pre = pre || []; got = pre.slice();
    var want = ids.filter(function (id) { return !(mineOpen && id === cur) && pre.indexOf(id) < 0; });
    if (gone) p = p.then(function () { return draftPull(mineOpen ? cur : null); });
    else if (want.length) p = p.then(function () { return rtGet(want).then(function (g) { got = got.concat(g); }); });   /* 목록 다시 묻지 않고 바뀐 것만 바로(한 번 왕복) */
    p.then(function () {
      if (up.length) { var by = up[up.length - 1].by; H.toast(pro0(by) + "가 업로드했어요"); }
      rtRepaint({ ids: ids, got: got, freed: freed, up: !!up.length });
    }).catch(function () {});
  }
  function rtGet(ids) {
    return H.gate("obDraftGet", { ids: ids.slice(0, 30) }).then(function (r) {
      var list = (r && r.ok && r.drafts) || [], key = H.key(), got = [];
      return list.reduce(function (p, z) { return p.then(function () {
        var x = M && M.docs.filter(function (q) { return q.id === z.id; })[0]; if (x && x._uns) return;   /* 이 컴퓨터에만 있는 고친 것 = 그대로 */
        DR[z.id] = { id: z.id, team: z.team, by: z.by, at: z.at, base: z.base, eds: z.eds, mine: z.mine };
        return openK(JSON.parse(z.data)).then(function (o) { if (applyDraft(z, o)) got.push(z.id); }).catch(function () {});
      }); }, Promise.resolve()).then(function () { stash(); return got; });
    }, function () { return []; });
  }
  function iga0(t) { var c = String(t).charCodeAt(String(t).length - 1); return c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 ? "이" : "가"; }
  function pro0(n) { var ps = (PEOPLE || []).filter(function (z) { return z.name === n; }), r = ps.length === 1 ? ps[0].rank : "프로"; return n + " " + (/^(파트장|대표|단장)$/.test(r) ? r : "프로"); }
  function rtRemote() {   /* 남이 업로드 · 목록을 바꿈 → 저장소 최신본(편집 화면이 열려 있어도) */
    if (!(w.OBEdit && w.OBEdit.isOpen())) return refresh();
    return readRemote().then(function (f) {
      var r = f.m, had = {}; (R ? R.docs : []).forEach(function (x) { had[x.id] = 1; });
      remember(clone(r)); absorb(r);
      r.groups.forEach(function (g) { var o = M.groups.filter(function (z) { return z.id === g.id; })[0]; if (!o) M.groups.push(clone(g)); else { o.name = g.name; o.order = g.order; } });
      r.docs.forEach(function (x) { var o = M.docs.filter(function (z) { return z.id === x.id; })[0]; if (!o && !GONE[x.id]) { M.docs.push(clone(x)); BASE[x.id] = body(x); BASEV[x.id] = x.ver || 1; } else if (o) { o.gid = x.gid; o.no = x.no; o.off = !!x.off; par(o, x.parent); ["ver", "vers", "revFrom"].forEach(function (k) { if (x[k] === undefined) delete o[k]; else o[k] = clone(x[k]); }); } });
      var open = w.OBEdit.curId ? w.OBEdit.curId() : "";
      M.docs = M.docs.filter(function (x) { return !had[x.id] || r.docs.some(function (z) { return z.id === x.id; }) || isDirty(x) || x.id === open; });
    }).catch(function () {});
  }
  function rtRepaint(o) {
    if (w.OBEdit && w.OBEdit.isOpen()) { if (w.OBEdit.rtSync) w.OBEdit.rtSync(o); return; }
    if (!canDraw()) return;   /* 편집 화면을 여는 중 · 창이 떠 있음 */
    if (RT.ptr) { clearTimeout(RT.rpT); RT.rpT = setTimeout(function () { rtRepaint(o); }, 800); return; }   /* 누르고 끄는 중이면 뗀 뒤에 */
    var ae = d.activeElement; if (ae && V.contains(ae) && /^(INPUT|TEXTAREA)$/.test(ae.tagName) && ae.id !== "oaQ") return;   /* 고치는 칸이 있으면 다음에 */
    var y = w.scrollY; draw(); if (Math.abs(w.scrollY - y) > 2) w.scrollTo(0, y);
  }
  /* 12-15 새 버전이 올라왔는데 예전 코드로 남아 있는 탭(실시간 · 잠금이 예전 방식) — 3분마다 확인해서 목록 화면이면 바로, 편집 중이면 목록으로 나갈 때 새로 고침 */
  var VER = { t: 0, stale: false };
  function verWatch() {
    if (VER.t) return;
    var mine = (function () { var sc = d.querySelector('script[src*="admin.js?v="]'); var m = sc && sc.src.match(/admin\.js\?v=(\w+)/); return m ? m[1] : ""; })(); if (!mine) return;
    var chk = function () {
      if (d.visibilityState !== "visible") return;
      fetch("admin.html?t=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.ok ? r.text() : ""; }).then(function (t) {
        var m = t.match(/admin\.js\?v=(\w+)/); if (!m || m[1] === mine) return;
        VER.stale = true; if (canDraw() && !(d.activeElement && /^(INPUT|TEXTAREA)$/.test(d.activeElement.tagName))) location.reload();
      }).catch(function () {});
    };
    VER.t = setInterval(chk, 180000); d.addEventListener("visibilitychange", function () { if (d.visibilityState === "visible") chk(); });
  }
  function rtBump(k, ids, team) { if (!drOk() || RT.dead) return; H.gate("obBump", { k: k, ids: ids || [], team: team || "", cid: RT.cid }).catch(function () {}); }
  function ago(iso) { iso = String(iso || ""); if (/T\d\d:\d\d/.test(iso) && !/(Z|[+-]\d\d:?\d\d)$/.test(iso)) iso += "+09:00"; var t = new Date(iso).getTime();   /* 창구 시각 = 한국 시간(오프셋 없음) */ if (!t) return ""; var s0 = Math.max(0, (Date.now() - t) / 1000); if (s0 < 60) return "방금"; if (s0 < 3600) return Math.floor(s0 / 60) + "분 전"; if (s0 < 86400) return Math.floor(s0 / 3600) + "시간 전"; var dd = new Date(t); return (dd.getMonth() + 1) + "/" + dd.getDate(); }
  function liveOf(id) {   /* 같은 파트 누가: 고치는 중(잠금) · 손 뗀 뒤 자동 저장 */
    var me0 = me(), l = RT.locks[id]; if (l && l.until > Date.now() && l.by !== me0) return { k: "edit", by: l.by };
    var z = DR[id]; if (z && z.by && !z.mine && z.by !== me0) return { k: "auto", by: z.by, ago: ago(z.at) };
    return null;
  }
  function liveHtml(x) {
    var l = liveOf(x.id), mineDr = DR[x.id] && (DR[x.id].mine || DR[x.id].by === me());
    if (!l && !mineDr) return "";
    var dot = '<i class="oa-ydot" title="' + (l ? esc(pro0(l.by)) + "가 고침 · 업로드 전" : "자동 저장됨 · 업로드 전") + '"></i>';
    if (!l) return dot;
    return dot + (l.k === "edit" ? '<span class="oa-lv on" title="두명이 동시에 작업을 할 수 없어요. ' + esc(pro0(l.by)) + iga0(pro0(l.by)) + ' 나가면 작업해주세요"><i class="av">' + svg('<circle cx="12" cy="8.5" r="3.6"/><path d="M5 20c1.2-3.6 3.8-5.4 7-5.4s5.8 1.8 7 5.4"/>', 11, 2.6) + '</i>' + esc(pro0(l.by)) + ' 고치는 중</span>' : '<span class="oa-lv">' + esc(pro0(l.by)) + ' · ' + esc(l.ago) + ' 자동 저장</span>');
  }
  /* #515 · #519 마지막 수정 = 월/일 시:분 · 이름(프로 빼고) · [로그] — 같은 파트 작성 중이 더 최근이면 그것 */
  function lastMod(x) {
    var at = x.edited || x.updated || "", by = x.editedBy || "", dr = DR[x.id];
    if (dr && dr.at && (!at || dr.at > at)) { at = dr.at; by = dr.by || by; }
    var p2 = function (n) { return ("0" + n).slice(-2); }, t = at ? new Date(at) : null, ts = t && !isNaN(t) ? p2(t.getMonth() + 1) + "/" + p2(t.getDate()) + " " + p2(t.getHours()) + ":" + p2(t.getMinutes()) : "—";
    var nm = String(by || "—").replace(/\s*(프로|파트장|단장|대표)$/, "");
    return '<span class="oa-lm"><span class="d">' + ts + '</span><span class="n" title="' + esc(nm) + '">' + esc(nm) + '</span></span><span class="oa-lgc"><button type="button" class="oa-logb" data-oa="log" data-id="' + esc(x.id) + '" aria-haspopup="dialog" aria-expanded="false">' + svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', 14, 2.4) + '로그</button></span>';
  }
  /* #512 상태 칩 하나: 다른 사람이 지금 고치는 중(초록) > 업로드 전(노랑) */
  function stChip(x) {
    var l = liveOf(x.id), mineDr = DR[x.id] && (DR[x.id].mine || DR[x.id].by === me());
    if (l && l.k === "edit") return '<span class="oa-st on"><i></i>' + esc(l.by) + ' 고치는 중</span>';
    if (l || mineDr || (isLive(x) && isDirty(x)) || !isLive(x)) return '<span class="oa-st"><i></i>업로드 전</span>';
    return "";
  }
  function cvChip(gid) {   /* #561 ④ 표지를 고치고 업로드 안 했을 때만(빈 표지를 열어 보기만 한 것은 아님) */
    var x = docOf("w-" + gid); if (!x) return liveOf("w-" + gid) || DR["w-" + gid] ? '<span class="oa-st"><i></i>업로드 전</span>' : ""; if (!isLive(x) && !isDirty(x) && !liveOf(x.id) && !DR[x.id]) return ""; return stChip(x);
  }
  /* #514 로그 — 세부 업무마다 log = [[종류, 이름, 시각]] (add 등록 · edit 수정 · up 업로드 · on 공개로 · off 비공개로 · own 담당자) · 수정은 한 사람이 30분 안에 이어 고치면 한 줄 */
  function logAdd(x, t, by) {
    if (!x) return; by = by || me(); var at = now(), L = x.log = (x.log || []).slice(), last = L[L.length - 1];
    if (t === "edit" && last && last[0] === "edit" && last[1] === by && (new Date(at) - new Date(last[2])) < 30 * 60000) { L[L.length - 1] = ["edit", by, at]; return; }
    L.push([t, by, at]); if (L.length > 80) L.splice(0, L.length - 80);
  }
  function logMerge(a, b) { var seen = {}, out = []; (a || []).concat(b || []).forEach(function (e) { if (!e || !e[2]) return; var k = e.join("|"); if (seen[k]) return; seen[k] = 1; out.push(e); }); out.sort(function (p, q) { return p[2] < q[2] ? -1 : p[2] > q[2] ? 1 : 0; }); return out.slice(-80); }
  function logOf(x) {   /* 기록이 없던 예전 업무는 등록 · 업로드(버전) 정보로 채움 */
    var L = (x.log || []).slice(), has = function (t, at) { return L.some(function (e) { return e[0] === t && Math.abs(new Date(e[2]) - new Date(at)) < 120000; }); };
    if (x.created && !L.some(function (e) { return e[0] === "add"; })) L.push(["add", x.createdBy || "", x.created]);
    (function () { var o = R && R.docs.filter(function (z) { return z.id === x.id; })[0]; return ((o && o.vers) || x.vers || []).concat(o ? [{ at: o.edited || o.updated, by: o.savedBy || o.editedBy }] : []); })().forEach(function (v) { var at = v.at || v.edited; if (at && !has("up", at)) L.push(["up", v.sb || v.by || "", at]); });
    return L.filter(function (e) { return e[2]; }).sort(function (p, q) { return p[2] < q[2] ? 1 : p[2] > q[2] ? -1 : 0; });
  }
  var LOGT = { add: ["등록", ""], edit: ["수정", ""], up: ["업로드", "up"], on: ["공개로 바꿈", "on"], off: ["비공개로 바꿈", ""], own: ["담당자 바꿈", ""] };
  function logClose() { var p = d.getElementById("oaLogP"); if (p) p.remove(); Array.prototype.forEach.call(d.querySelectorAll('.oa-logb[aria-expanded="true"]'), function (b0) { b0.setAttribute("aria-expanded", "false"); b0.classList.remove("on"); }); d.removeEventListener("mousedown", logOut, true); d.removeEventListener("keydown", logKey, true); w.removeEventListener("scroll", logClose, true); }
  function logOut(e) { var p = d.getElementById("oaLogP"); if (p && !p.contains(e.target) && !e.target.closest(".oa-logb")) logClose(); }
  function logKey(e) { if (e.key === "Escape") { e.preventDefault(); logClose(); } }
  function logOpen(btn, x) {
    var was = btn.getAttribute("aria-expanded") === "true"; logClose(); if (was) return;
    var L = logOf(x), p2 = function (n) { return ("0" + n).slice(-2); }, tm = function (iso) { var t = new Date(iso); return p2(t.getMonth() + 1) + "/" + p2(t.getDate()) + " " + p2(t.getHours()) + ":" + p2(t.getMinutes()); };
    var el = d.createElement("div"); el.className = "oa-logp"; el.id = "oaLogP"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", (x.title || "세부 업무") + " 로그");
    el.innerHTML = '<div class="hd"><b>' + esc(x.title || "세부 업무") + ' 로그</b><span>' + L.length + '건</span></div><div class="ls">' + (L.length ? L.map(function (e) { var k = LOGT[e[0]] || [e[0], ""]; return '<div class="r"><span class="t">' + tm(e[2]) + '</span><span class="n">' + esc(String(e[1] || "—").replace(/\s*(프로|파트장|단장|대표)$/, "")) + '</span><span><em class="k ' + k[1] + '">' + k[0] + '</em></span></div>'; }).join("") : '<p class="no">기록이 없어요</p>') + '</div>';
    ((V && V.querySelector(".oa")) || V || d.body).appendChild(el); btn.setAttribute("aria-expanded", "true");   /* 관리자 화면 색 변수 안에 */ btn.classList.add("on");
    var r = btn.getBoundingClientRect(), mob = innerWidth <= 900;
    if (mob) el.classList.add("sheet");
    else { var h = el.offsetHeight, up = r.bottom + 8 + h > innerHeight - 8 && r.top - 8 - h > 8; el.style.left = Math.max(8, Math.round(r.right - el.offsetWidth)) + "px"; el.style.top = Math.round(up ? r.top - 8 - h : r.bottom + 8) + "px"; }
    if (el.animate) el.animate([{ opacity: 0, transform: mob ? "translateY(16px)" : "translateY(-4px)" }, { opacity: 1, transform: "none" }], { duration: 180, easing: "cubic-bezier(.16,1,.3,1)" });
    setTimeout(function () { d.addEventListener("mousedown", logOut, true); d.addEventListener("keydown", logKey, true); if (!mob) w.addEventListener("scroll", logClose, true); }, 0);
  }
  function publishDoc(x) { return publishDocs([x]); }
  /* #482 ⛔ 다시 잠그기: 저장소의 온보딩북 파일 · 사진이 아직 예전 사이트 열쇠(RC도 받는 열쇠)로 잠겨 있으면 관리자 전용 열쇠로 다시 잠가 덮어씀.
     저장소 쓰기 권한이 있는 관리자가 온보딩북을 열 때 한 번(뒤에서). 사진은 하나씩(이미 새 열쇠면 건너뜀) */
  var RL = null, RLD = false;
  function reLock() {
    if (RLD || RL || ST.ro || !H.repoWrite || !H.key() || !H.oldKey || !H.oldKey() || !M) return RL || Promise.resolve(false);
    RL = (ST.oldEnc ? push(null, "온보딩북: 관리자 전용 열쇠로 다시 잠금", "s").then(function () { ST.oldEnc = false; }) : Promise.resolve()).then(reLockImgs)
      .then(function (n) { RLD = true; RL = null; return n; }, function (e) { RL = null; try { console.warn("온보딩북 다시 잠그기 못 함", e && (e.message || e)); } catch (er) {} return false; });
    return RL;
  }
  function reLockImgs() {
    var paths = {}, nk = H.key(), ok0 = H.oldKey(), n = 0;
    (R ? R.docs : []).forEach(function (x) { (x.pages || []).forEach(function (pg) { (pg.imgs || []).forEach(function (m) { if (m.f && /^data\/ob-img\//.test(m.f)) paths[m.f] = 1; }); }); ((x.cover && x.cover.pics) || []).forEach(function (m) { if (m.f && /^data\/ob-img\//.test(m.f)) paths[m.f] = 1; }); });
    return Object.keys(paths).reduce(function (p, path) {
      return p.then(function () {
        return H.repoRead(path).then(function (f) {
          if (!f) return; var wr = JSON.parse(f.text);
          return w.OBP.imgOpen(wr, nk).then(function () {}, function () {   /* 새 열쇠로 안 열림 = 예전 열쇠 → 다시 잠금 */
            return w.OBP.imgOpen(wr, ok0).then(function (b) { return b.arrayBuffer(); }).then(function (buf) { return w.OBP.imgLock(new Uint8Array(buf), wr.t, nk); })
              .then(function (txt) { return H.repoWrite(path, txt, f.sha, "온보딩북 사진: 관리자 전용 열쇠로 다시 잠금"); }).then(function () { n++; });
          });
        }).catch(function () {});   /* 한 장이 안 돼도 나머지는 계속(다음에 열 때 다시) */
      });
    }, Promise.resolve()).then(function () { return n; });
  }
  function verOf(o) { var v = { ver: o.ver || 1, at: o.edited || o.updated || "", by: o.editedBy || "" }; if (o.eds && o.eds.length > 1) v.eds = o.eds.slice(); if (o.savedBy) v.sb = o.savedBy; if (o.savedSa) v.ss = o.savedSa; if (o.editedSa) v.sa = o.editedSa; if (o.editedRk) v.rk = o.editedRk; ["title", "desc", "owner", "rank", "tel", "owners", "pages", "cover"].forEach(function (k) { if (o[k] !== undefined) v[k] = clone(o[k]); }); if (o.revFrom) v.revFrom = o.revFrom; return v; }
  function remoteDoc(id) { return R ? R.docs.filter(function (z) { return z.id === id; })[0] || null : null; }
  /* 목록 바꿈(업무 이름 · 순서 · 세부 업무 옮기기 · 지우기 · 공개 스위치) — 그때그때 */
  function pushShape(msg) { return push(null, "온보딩북: " + (msg || "목록 바꿈")).then(function () { return true; }, function (e) { H.toast(e && e.message === "notoken" ? "저장소에 연결되지 않아 자료실에 반영하지 못했어요" : e && e.busy ? "다른 업로드와 겹침 · 잠시 뒤 다시 시도" : "자료실에 반영하지 못했어요. 인터넷 연결을 확인하고 다시 해 주세요"); return false; }); }   /* #580 D ① 8번 모두 겹쳐서 못 올린 것은 인터넷 글 대신 */
  /* #349 ② 한 번이라도 저장한 세부 업무는 목록에서 이름만 바꿔도 자료실 이름이 바로 바뀜 */
  function pushTitle(x) { return push(function (r) { var o = r.docs.filter(function (z) { return z.id === x.id; })[0]; if (o) { o.title = x.title; o.edited = x.edited; o.editedBy = x.editedBy; if (x.editedSa) o.editedSa = x.editedSa; if (x.editedRk) o.editedRk = x.editedRk; } }, "온보딩북: 이름 — " + (x.title || "")).then(function () { return true; }, function () { H.toast("자료실 이름을 바꾸지 못했어요. [업로드]를 눌러 주세요"); return false; }); }
  function setOff(x, off) { if (x.team && (!canTeam(x.team) || roTeam(x.team))) { H.toast("이 파트 업무는 보기만 할 수 있어요"); return Promise.resolve(false); } x.off = !!off; logAdd(x, off ? "off" : "on"); if (!isLive(x)) { stash(); return Promise.resolve(true); }
    return push(function (r) { var o = r.docs.filter(function (z) { return z.id === x.id; })[0]; if (o) { o.log = logMerge(o.log, x.log); x.log = o.log; } }, "온보딩북: " + (off ? "비공개 — " : "공개 — ") + (x.title || "")).then(function () { return true; }, function (e) { H.toast(e && e.message === "notoken" ? "저장소에 연결되지 않아 자료실에 반영하지 못했어요" : e && e.busy ? "다른 업로드와 겹침 · 잠시 뒤 다시 시도" : "자료실에 반영하지 못했어요. 인터넷 연결을 확인해 주세요"); return false; }); }
  function forget(x) { GONE[x.id] = 1; }
  function revert(x) {   /* [저장 안 함] — 마지막으로 저장한 내용으로(저장한 적 없으면 없앰) */
    var o = R && R.docs.filter(function (z) { return z.id === x.id; })[0];
    if (!o) { kidsOf(x).forEach(function (k) { par(k, x.parent); }); M.docs = M.docs.filter(function (z) { return z !== x; }); renum(x.gid, x.parent || ""); }
    else ["title", "desc", "owner", "rank", "tel", "owners", "pages", "cover", "edited", "editedBy", "editedSa", "editedRk", "updated"].forEach(function (k) { x[k] = clone(o[k] === undefined ? null : o[k]); if (x[k] === null) delete x[k]; });
    return stash();
  }
  function status(x) { return x && x.off ? "off" : "on"; }
  function touch(docs) { var t = now(), by = me(), sa = (H.who() || {}).sabun || "", rk = myRank(); docs.forEach(function (x) { x.edited = t; x.updated = t; x.editedBy = by; if (sa) x.editedSa = sa; else delete x.editedSa; if (rk) x.editedRk = rk; else delete x.editedRk; }); }   /* 마지막 수정 = 바꾼 사람 · 때 */
  function teamOf(id) { return M.teams.filter(function (t) { return t.id === id; })[0]; }
  function groupOf(id) { return M.groups.filter(function (g) { return g.id === id; })[0]; }
  /* #506 하위 업무(5단계까지): parent = 부모 id(1단계는 없음) · no = 같은 부모 안 순서 */
  function P0() { return w.OBP; }
  function par(x, p) { if (p) x.parent = p; else delete x.parent; }
  function upOf(x) { return P0().upOf(x, M.docs); }
  function lvOf(x) { return P0().lvOf(x, M.docs); }
  function offOf(x) { return P0().offOf(x, M.docs); }
  function kidsOf(x) { return x.cv ? [] : M.docs.filter(function (z) { return z !== x && z.parent === x.id && z.gid === x.gid; }).sort(function (a, b) { return (a.no || 0) - (b.no || 0); }); }
  function subOf(x) { var out = [], seen = {}; seen[x.id] = 1; (function go(z) { kidsOf(z).forEach(function (k) { if (seen[k.id]) return; seen[k.id] = 1; out.push(k); go(k); }); })(x); return out; }   /* 모든 하위(나무 순서) */
  function deepOf(x) { var b = lvOf(x), n = 1; subOf(x).forEach(function (z) { n = Math.max(n, lvOf(z) - b + 1); }); return n; }   /* 자기 포함 몇 단계 */
  function sibs(gid, pid, skip) { pid = pid || ""; return M.docs.filter(function (x) { if (x.cv || x.gid !== gid || x === skip) return false; var p = x.parent ? upOf(x) : null; return (p ? p.id : "") === pid; }).sort(function (a, b) { return (a.no || 0) - (b.no || 0); }); }
  function renum(gid, pid) { var mv = []; sibs(gid, pid).forEach(function (x, i) { if (x.no !== i + 1) mv.push(x); x.no = i + 1; }); return mv; }
  function docsIn(gid, skip) { return P0().dfs(M.docs.filter(function (x) { return !x.cv && x.gid === gid && x !== skip; }), M.docs); }   /* 나무를 위에서 아래로 편 순서 */
  /* 업무 안 순서: n번째 자리에 넣고 나머지는 1, 2, 3…으로 다시 매김(번호가 바뀐 세부 업무는 '작성 중'으로) */
  /* 업무는 파트마다 따로(사용자 12-14 15:15 ~ 15:22 '각 팀마다 고유의 업무 · 관리자 페이지는 내 소속 파트만') — 업무 주인 파트 = g.team, 없으면(예전 것) 안의 세부 업무 파트 */
  function groupTeam(g) { if (!g) return ""; if (g.team) return g.team; var x = M.docs.filter(function (z) { return z.gid === g.id; })[0]; return x ? x.team : ""; }
  /* 주인 파트가 남아 있지 않은 예전 빈 업무는 소희수 프로에게만(지우거나 세부 업무를 넣으면 그 파트 것) — 새 업무는 만든 파트를 늘 기억 */
  function groupsFor(team) { var boss = wide(); return M.groups.filter(function (g) { var t = groupTeam(g); return t ? t === team : boss; }); }
  /* pid = 들어갈 부모('' = 1단계) · 하위가 있으면 통째로 따라감. 5단계를 넘거나 제 하위로 들어가면 false */
  function canPlace(doc, gid, pid) {
    if (!pid) return deepOf(doc) <= 5; var p = docOf(pid); if (!p || p === doc || p.gid !== gid) return false;
    return subOf(doc).indexOf(p) < 0 && lvOf(p) + deepOf(doc) <= 5;
  }
  function docOf(id) { return M.docs.filter(function (z) { return z.id === id; })[0] || null; }
  function place(doc, gid, n, pid) {
    pid = pid || ""; if (!canPlace(doc, gid, pid)) return false;
    var gg = groupOf(gid); if (gg && !gg.team && doc.team) gg.team = doc.team;
    var op = upOf(doc), oldG = doc.gid, oldP = op ? op.id : "", list = sibs(gid, pid, doc), moved = [], sub = subOf(doc);
    n = Math.max(1, Math.min(list.length + 1, n || list.length + 1));
    list.splice(n - 1, 0, doc); doc.gid = gid; par(doc, pid); sub.forEach(function (x) { x.gid = gid; });
    list.forEach(function (x, i) { if (x.no !== i + 1 && x !== doc) moved.push(x); x.no = i + 1; });
    if (oldG && (oldG !== gid || oldP !== pid)) moved = moved.concat(renum(oldG, oldP));
    touch(moved); return true;
  }
  /* Tab = 바로 위 형제의 하위로 · Shift+Tab = 부모 바로 다음 자리로. 못 옮기면 그 까닭('top' · 'deep') */
  function indent(x) { var p = upOf(x), L = sibs(x.gid, p ? p.id : "").filter(function (z) { return z.team === x.team; }), i = L.indexOf(x); if (i < 1) return "top"; if (!place(x, x.gid, 0, L[i - 1].id)) return "deep"; (w.OBEdit && w.OBEdit.isOpen() ? setShut : lSet)(x.team, "d:" + L[i - 1].id, false); touch([x]); return ""; }
  function outdent(x) { var p = upOf(x); if (!p) return "top"; var q = upOf(p); place(x, x.gid, (p.no || 1) + 1, q ? q.id : ""); touch([x]); return ""; }
  function posSnap() { return M.docs.map(function (z) { return [z.id, z.gid, z.no, z.parent || ""]; }); }
  function posBack(L) { L.forEach(function (o) { var x = docOf(o[0]); if (x) { x.gid = o[1]; x.no = o[2]; par(x, o[3]); } }); }
  /* #542 ⑦ 옮긴 뒤 알림 글 */
  function moveMsg(x, b4) { var o = b4.filter(function (z) { return z[0] === x.id; })[0] || [], p = upOf(x), op = o[3] || "", lv0 = 1, z = op && docOf(op); while (z) { lv0++; z = upOf(z); } if (p && p.id !== op) return "‘" + (p.title || "세부 업무") + "’ 하위로 이동"; if (op && lvOf(x) < lv0) return p ? "‘" + (p.title || "세부 업무") + "’ 하위로 이동" : "1단계로 이동"; return x.gid !== o[1] ? "‘" + ((groupOf(x.gid) || {}).name || "업무") + "’ 업무로 이동" : "순서를 바꿨어요"; }
  /* 지우기(하위째) + 되돌리기 — 자료실에 있던 것은 버전까지 그대로 다시 넣음 */
  function dropDocs(xs) {
    var ids = xs.map(function (x) { return x.id; }), bk = { m: xs.slice(), r: (R ? R.docs : []).filter(function (z) { return ids.indexOf(z.id) > -1; }).map(clone), base: {}, basev: {}, nos: M.docs.map(function (z) { return [z.id, z.gid, z.no, z.parent || ""]; }) };
    ids.forEach(function (id) { if (id in BASE) bk.base[id] = BASE[id]; if (id in BASEV) bk.basev[id] = BASEV[id]; });
    bk.t = setTimeout(function () { xs.forEach(function (x) { if (GONE[x.id] || !docOf(x.id)) draftDel(x); }); }, 7000);   /* 되돌릴 틈이 지나면 창구에 남은 작성 중 내용도 치움 */
    var gid = xs[0].gid, p = upOf(xs[0]); M.docs = M.docs.filter(function (z) { return ids.indexOf(z.id) < 0; }); renum(gid, p ? p.id : ""); xs.forEach(function (x) { forget(x); });
    return bk;
  }
  function undrop(bk) {
    clearTimeout(bk.t);
    bk.m.forEach(function (x) { delete GONE[x.id]; if (!docOf(x.id)) M.docs.push(x); if (x.id in bk.base) BASE[x.id] = bk.base[x.id]; if (x.id in bk.basev) BASEV[x.id] = bk.basev[x.id]; });
    bk.nos.forEach(function (o) { var x = docOf(o[0]); if (x) { x.gid = o[1]; x.no = o[2]; par(x, o[3]); } });
    if (!bk.r.length) return stash().then(function () { return true; });
    return push(function (r) { bk.r.forEach(function (o) { if (!r.docs.some(function (z) { return z.id === o.id; })) r.docs.push(clone(o)); }); }, "온보딩북: 지운 세부 업무 되돌리기 — " + (bk.m[0].title || "")).then(function () { return true; }, function (e) { H.toast(e && e.busy ? "다른 업로드와 겹침 · 잠시 뒤 다시 시도" : "되돌리지 못했어요. 인터넷 연결을 확인하고 다시 해 주세요"); return false; });
  }

  /* ---------- #320 담당자 목록(사무실 배치도 · 창구에서 받아 이 창에서만 씀) ---------- */
  var PEOPLE = null, PLOAD = null;
  function people() {
    if (PEOPLE) return Promise.resolve(PEOPLE);
    return PLOAD || (PLOAD = H.gate("obPeople").then(function (r) {
      PLOAD = null; if (!r || !r.ok || !r.people) throw new Error("nolist");
      PEOPLE = r.people.map(function (x) { return { name: x[0], rank: x[1], tel: x[2], orig: x[2], org: x[3] || "", memo: x[4] || "" }; }); telsPeople(); return PEOPLE;
    }, function (e) { PLOAD = null; throw e; }));
  }
  /* #427 내 전화번호 고치기 — 자료(온보딩북 저장 파일)의 tels 목록에 '이 사람(이름 + 원래 번호) → 새 번호'로 한 줄. 문서마다 따로 저장하지 않고
     담당자로 나오는 모든 곳(담당자 목록 · 칩 · 쪽 머리 · 자료실 카드 · 인쇄)이 읽을 때 바꿔 보여 줌(onboard.js owners). 배치도 원본(창구)은 그대로 */
  function telsOf() { return (M && Array.isArray(M.tels)) ? M.tels : []; }
  function telsPeople() { if (!PEOPLE) return; var T = telsOf(); PEOPLE.forEach(function (p) { p.tel = p.orig; T.forEach(function (t) { if (t.name === p.name && t.from === p.orig) p.tel = t.tel; }); }); }
  function isMe(p) {
    var who = H.who() || {}; if (!p || !who.name || p.name !== who.name) return false;
    var same = (PEOPLE || []).filter(function (z) { return z.name === who.name; }); if (same.length < 2) return true;
    var n = orgTeam(who.org); return !!n && orgTeam(p.org) === n;   /* 동명이인이면 내 소속 파트와 같은 줄만 */
  }
  function setMyTel(p, tel) {
    if (!isMe(p)) return Promise.reject(new Error("notme"));
    var row = { name: p.name, from: p.orig || p.tel, tel: tel, at: now(), by: me() };
    function put(r) { r.tels = (Array.isArray(r.tels) ? r.tels : []).filter(function (t) { return !(t.name === row.name && t.from === row.from); }); r.tels.push(row); }
    return push(put, "온보딩북: 전화번호 — " + p.name).then(function () { if (M) put(M); telsPeople(); return true; });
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
  /* #352 ⑤ 관리자 목록 담당자 칸: 첫 사람 + 아래 작은 글 '외 N명'(1명이면 [파트]) */
  function whoOwn(x) { var os = owns(x); if (!os.length) return '<span class="on"></span>'; return '<span class="on">' + esc(os[0].name) + '</span>' + (os.length > 1 ? '<span class="pt">외 ' + (os.length - 1) + '명</span>' : partHtml(os[0].name, os[0].tel)); }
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
      '<div class="oa-acw" id="oaAcw"><input class="k-in oa-in" id="oaDo" value="' + esc(x.owner || "") + '" placeholder="이름을 입력하면 찾아 줘요" autocomplete="off" role="combobox" aria-expanded="false" aria-autocomplete="list" aria-controls="oaAcl" aria-labelledby="oaOwnL"></div>' +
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
      var on = !!st.sel, was = !pk.hidden;
      pk.hidden = !on; acw.hidden = on;
      if (on && !was && pk.animate && !(H && H.reduce)) pk.animate([{ opacity: 0, transform: "scale(.9)" }, { opacity: 1, transform: "none" }], { duration: 220, easing: "cubic-bezier(.34,1.56,.64,1)" });   /* #391 44 담당자 칩 0.22 살짝 튕김 */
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
        return '<button type="button" role="option" data-pi="' + i + '" class="' + (i === st.on ? 'on' : '') + '" aria-selected="' + (i === st.on) + '"><span class="nm"><span class="n1">' + nm + '<span class="rk">' + esc(p.rank) + '</span></span>' + partHtml(p.name, p.tel).replace(/>\[([^\]]*)\]</, ">$1<") + '</span><span class="tel">' + esc(p.tel) + '</span></button>';   /* #455 ① 이름 · 직급 / 파트 두 줄 + 오른쪽 번호 */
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
    if (!o) { o = {}; var t = sorted(M.teams)[0]; if (t && (master() || isCeo())) o[t.id] = true; }   /* 처음엔 첫 팀만 펼침(마스터 · 대표) — 일반 관리자는 내 파트만 펼치고 다른 파트는 접힘(#377) */
    return (ST.open = o);
  }
  function keepOpen() { try { sessionStorage.setItem(OKEY, JSON.stringify(ST.open)); } catch (e) {} }
  /* #346 ② 공개 스위치(켜짐 = 초록 34×20 + '공개' · 꺼짐 = 회색 + '비공개') */
  function visBtn(x, sm, attrs) {
    var off = !!(x && x.off), inh = !!(x && x.parent && upOf(x) && offOf(upOf(x)));   /* #506 ⑦ 위 업무가 비공개 */
    return '<button type="button" class="ob-vis' + (sm ? ' sm' : '') + (off ? ' off' : '') + (inh ? ' inh' : '') + '" role="switch" aria-checked="' + !off + '"' + (inh ? ' data-tip5="위 업무가 비공개라 안 보여요"' : '') + ' title="' + (inh ? '' : off ? '켜면 RC에게 보여요' : '끄면 RC에게 안 보여요') + '"' + (attrs || '') + '><span class="ob-swt"><span class="ob-knob"></span></span><span class="lb">' + (off ? '비공개' : '공개') + '</span></button>';
  }
  /* #321 목록 '수정 · 등록' 칸: 1줄 '<b>이름</b> 수정 · 때' / 2줄 '이름 등록 · 때'(휴대폰은 1줄만) */
  function whoHtml(x) {
    var e = when(x.edited || x.updated), c = when(x.created);
    return '<span class="ob-who"><span>' + (x.editedBy ? '<b>' + esc(x.editedBy) + '</b> ' : '') + '수정 · ' + (e || "—") + '</span>' +
      (c ? '<span class="rg">' + (x.createdBy ? esc(x.createdBy) + ' ' : '') + '등록 · ' + c + '</span>' : '') + '</span>';
  }
  /* #363 ④ 관리자 목록 가이드 4단계(세부 업무 0개면 2 · 3 건너뜀) — 처음 열었을 때 한 번 · ⓘ = 다시 보기 */
  var tourT = 0;
  var TOURP = null;
  function tourRemote() {   /* 계정(사번)으로 본 기록 — 창구에서 한 번 받아 둠(창구가 v57 전이거나 안 되면 이 브라우저 기록만) */
    if (!TOURP) TOURP = (H.gate ? H.gate("tourGet", {}) : Promise.resolve(null)).then(function (r) {
      if (w.OBTour && r && r.ok) w.OBTour.remote(r.seen || {}, tourSave);
    }, function () {});
    return TOURP;
  }
  /* #597 ⑤ 본 단계 이름을 모아서 한 번에 적음(창구 v75 = names). 예전 창구(v74 — 답에 n 없음)면 나머지를 하나씩 차례로 */
  var TOURQ = [], TOURQT = 0;
  function tourSave(n) {
    if (TOURQ.indexOf(n) < 0) TOURQ.push(n);
    clearTimeout(TOURQT); TOURQT = setTimeout(function () {
      var ns = TOURQ.splice(0, TOURQ.length); if (!ns.length) return;
      try {
        H.gate("tourSet", { name: ns[0], names: ns.join(",") }).then(function (r) {
          if (r && r.ok && r.n == null && ns.length > 1) ns.slice(1).reduce(function (p, m) { return p.then(function () { return H.gate("tourSet", { name: m }); }); }, Promise.resolve()).catch(function () {});
        }).catch(function () {});
      } catch (e) {}
    }, 0);
  }
  function tourSoon() { clearTimeout(tourT); if (!w.OBTour || isCeo() || ST.noOrg || w.OBTour.isOn()) return; tourRemote().then(function () { if (w.OBTour.seen("list", (H.who() || {}).sabun || "")) return; clearTimeout(tourT); tourT = setTimeout(function () { if (V && !V.hidden && V.querySelector("#obAdm") && !d.querySelector("#modalBox .oa-mw") && !(w.OBEdit && w.OBEdit.isOpen())) listTour(false); }, 700); }); }
  /* #547 목록 가이드 7단계 — 내 파트 카드를 펴고 그 안에서만 찾음(보기 전용 파트는 안 짚음) · 업무는 2단계에서 가이드가 펴고, 끝나도 펴 둠 */
  function listTour(again) {
    if (!w.OBTour || !V || !M) return;
    if (ST.mineOnly || ST.q) { ST.mineOnly = false; ST.q = ""; draw(); }
    var mt = myTeam(), live = function (tid) { return sorted(M.groups.filter(function (g) { return g.team === tid; })).filter(function (g) { return RD().some(function (x) { return x.gid === g.id; }); }); };
    var tid = mt && canTeam(mt.id) && live(mt.id).length ? mt.id : "";
    if (!tid) sorted(M.teams).some(function (t) { if (canTeam(t.id) && live(t.id).length && V.querySelector('.ob-team[data-team="' + t.id + '"]')) { tid = t.id; return true; } return false; });
    if (!tid) tid = mt ? mt.id : ((V.querySelector(".ob-team") || {}).dataset || {}).team || "";
    var gid = (live(tid)[0] || {}).id || "";
    var card = function (sel) { return V.querySelector('.ob-team[data-team="' + tid + '"] ' + sel); };
    var gRow = function () { return gid ? card('[data-oa="fold"][data-gid="' + gid + '"]') : null; };
    var row = function () { return Array.prototype.filter.call(V.querySelectorAll('.ob-team[data-team="' + tid + '"] .ob-trow.sub[data-doc]'), function (r) { return (docOf(r.dataset.doc) || {}).gid === gid; })[0] || null; };
    var press = function (b) { if (b) b.click(); return !!b; };
    var team = function () { var b = card('[data-oa="toggle"]'); return b && b.getAttribute("aria-expanded") !== "true" ? press(b) : false; };
    var fold = function (open) { var g = gRow(); return g && (g.getAttribute("aria-expanded") === "true") !== open ? press(g) : false; };
    var opened = false, none = function () { return !gid; };
    /* 줄을 길게 누르는 기기(휴대폰 · 태블릿)는 [+ 하위 추가] 단추가 없음 → 줄을 짚고 첫 줄만 바꿈 */
    var touch = innerWidth <= 900 || (w.matchMedia && w.matchMedia("(hover: none)").matches);
    var sub = function () { var r = row(); if (!r) return null; r.classList.add("gdh"); var b = r.querySelector(".oa-sadd"); return !touch && b && b.offsetWidth ? b : r; };
    var unhov = function () { Array.prototype.forEach.call(V.querySelectorAll(".gdh"), function (r) { r.classList.remove("gdh"); }); };
    w.OBTour.start("list", [
      { el: gRow, keep: true, skip: none, pre: function () { var a = team(); var g = gRow(); if (g && g.getAttribute("aria-expanded") === "true") { opened = true; a = fold(false) || a; } return a; }, side: "bottom", title: "업무 펼치기", text: "업무를 누르면 세부 업무가 보여요." },
      { el: row, keep: true, skip: none, pre: function () { return fold(true); }, side: "bottom", title: "내용 고치기", text: "세부 업무를 누르면\n편집 화면이 열려요." },
      { el: sub, keep: true, skip: none, off: unhov, side: "bottom", title: "하위 업무 추가", text: (touch ? "줄을 길게 누르면 나와요.\n" : "") + "최대 5단계까지 넣을 수 있어요.\n드래그로 순서를 바꿀 수도 있어요." },
      { el: function () { var r = row(); return r && r.querySelector('[data-oa="vis"]'); }, keep: true, skip: none, side: "bottom", title: "공개 / 비공개", text: "끄면 RC는 못 봐요.\n아직 다 안 썼으면 꺼 두세요." },
      { el: function () { return card('.oa-cvb[data-gid="' + gid + '"]'); }, keep: true, skip: function () { return !gid || !canTeam(tid) || roTeam(tid); }, pre: team, side: "bottom", title: "표지 편집", text: "누르면 표지가 열려요.\n소개 글과 사진을 넣을 수 있어요." }
    ].concat(w.OBTour.tail()), { sabun: (H.who() || {}).sabun || "", onEnd: function () { unhov(); if (opened) fold(true); } });
  }
  /* #355 번호는 저장된 값이 아니라 그때그때: 업무 안에서 위에서부터 공개 세부 업무만 1, 2, 3… (비공개는 번호 없음) */
  function pno(x) { return w.OBP && w.OBP.pubNo ? w.OBP.pubNo(x, M.docs) : (x.no || 1); }
  /* #545 ② 담당자가 '나'인지 — 사번이 적혀 있으면 사번, 없으면 이름 + (같은 이름이 있으면 전화번호로 사람을 찾아 소속까지) */
  function ownIsMe(o, x) {
    var who = H.who() || {}; if (!o || !who.name) return false; if (o.sa || o.sabun) return String(o.sa || o.sabun) === String(who.sabun || ""); if (o.name !== who.name) return false;
    var tw = (PEOPLE || []).filter(function (z) { return z.name === who.name; }); if (tw.length < 2) return true;
    var hit = tw.filter(function (z) { return o.tel && (z.tel === o.tel || z.orig === o.tel); }); if (hit.length) return hit.some(isMe);
    var mt = myTeam(); return !!(x && mt && x.team === mt.id);   /* 번호도 없으면 내 파트 업무일 때만 나로 */
  }
  function mineDoc(x) { return owns(x).some(function (o) { return ownIsMe(o, x); }); }
  function mineOk(x) { return !ST.mineOnly || mineDoc(x); }
  function roTeam(tid) { var mt = myTeam(); return !!ST.mineOnly && !(mt && mt.id === tid); }   /* 이 보기에서 다른 파트 = 누구든 보기 전용 */
  function hit(x, q) { if (!mineOk(x)) return false; return !q || (x.title || "").toLowerCase().indexOf(q) > -1 || owns(x).some(function (o) { return o.name.toLowerCase().indexOf(q) > -1; }); }
  /* #524 개수 괄호: (업무 N개 · 세부 업무 N개 · 비공개 N개) — 세부 업무 = 공개된 것만, 비공개는 따로(0이면 안 씀) */
  function cntHtml(nG, ds, part) {
    var on = ds.filter(function (x) { return !offOf(x); }).length, off = ds.length - on;
    return '<span class="oa-cn' + (part ? ' pt' : '') + '">(' + (part ? '업무 ' + nG + '개<span class="dt">·</span>' : '') + '세부 업무 ' + on + '개' + (off ? '<span class="dt">·</span><span class="of">비공개 ' + off + '개</span>' : '') + ')</span>';
  }
  function inUp(m, id) { var z = m.up; while (z) { if (z.x.id === id) return true; z = z.up; } return false; }
  /* ① [+ 하위 추가] → 바로 아래에 새 줄 + 이름 칸 · Enter = 만들기 · Esc = 그만 */
  function nwRow(n) {
    var p = n.pid && docOf(n.pid), lv = p ? lvOf(p) + 1 : 1;
    return '<div class="ob-trow sub oa-l2 oa-t5 oa-nwr" style="--L:' + lv + '"><span class="w"><input id="oaNin" class="oa-nin" placeholder="하위 업무 이름" aria-label="하위 업무 이름" autocomplete="off" maxlength="80" value="' + esc(n.v || "") + '"><span class="oa-nhk"><kbd>Enter</kbd> 만들기<kbd>Esc</kbd> 그만</span></span></div>';
  }
  function nwOpen(x) { ST.nw = { gid: x.gid, team: x.team, pid: x.id, n: sibs(x.gid, x.id).length + 1, v: "" }; lOpenTo(x); lSet(x.team, "d:" + x.id, false); draw(); }
  function nwEnd(ok) {
    var n = ST.nw, inp = d.getElementById("oaNin"); if (!n) return; var v = inp ? inp.value.trim() : ""; ST.nw = null;
    if (!ok || !v) { draw(); if (!ok) rowFocus(n.pid); return; }
    var x = newRow(n.team, n.gid, n.pid, n.n, v); ST.flash = x.id; draw(); ST.flash = ""; rowFocus(x.id); save(); draftPut(x); 
  }
  function nwWire() {
    var inp = d.getElementById("oaNin"); if (!inp) { ST.nw = null; return; }
    inp.focus({ preventScroll: true }); var l = inp.value.length; try { inp.setSelectionRange(l, l); } catch (e) {}
    var r = inp.getBoundingClientRect(); if (r.bottom > innerHeight - 20 || r.top < 120) inp.scrollIntoView({ block: "center", behavior: H.reduce ? "auto" : "smooth" });
    inp.addEventListener("keydown", function (e) {
      if (e.isComposing || e.keyCode === 229) return;
      if (e.key === "Enter") { e.preventDefault(); nwEnd(true); } else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); nwEnd(false); }
    });
    inp.addEventListener("blur", function () { setTimeout(function () { if (ST.nw && inp.isConnected && d.activeElement !== inp) nwEnd(true); }, 0); });
  }
  function rowFocus(id) { var r = V && V.querySelector('.ob-trow.sub[data-doc="' + id + '"]'); if (r) r.focus({ preventScroll: true }); return r; }
  function newRow(team, gid, pid, n, title) {
    var t = now(), x = { id: uid("d"), gid: gid, no: 0, title: title || "", desc: "", team: team, owner: "", rank: "", tel: "", pages: [{ blocks: [], imgs: [] }], pub: "", created: t, createdBy: me(), edited: t, updated: t, editedBy: me(), log: [["add", me(), t]] };
    M.docs.push(x); place(x, gid, n || 0, pid); return x;
  }
  /* 작은 말풍선(왜 안 되는지) — 손을 올리면 · ms를 주면 잠깐만 */
  var T5 = null, T5T = 0;
  function tip5(el, txt, ms, at) {
    clearTimeout(T5T); if (!el && !at) { if (T5) T5.classList.remove("on"); return; }
    if (!T5) { T5 = d.createElement("div"); T5.className = "oa-tip5"; T5.setAttribute("role", "status"); d.body.appendChild(T5); }
    if (T5.textContent !== txt) T5.textContent = txt;
    var x, y; if (at) { x = at.x; y = at.y - 14; } else { var r = el.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top - 8; }
    var hw = T5.offsetWidth / 2; x = Math.max(hw + 8, Math.min(innerWidth - hw - 8, x)); T5.style.transform = "translate(" + Math.round(x - hw) + "px," + Math.round(y - T5.offsetHeight) + "px)"; T5.classList.add("on");
    if (ms) T5T = setTimeout(function () { T5.classList.remove("on"); }, ms);
  }
  d.addEventListener("pointerover", function (e) { var b = e.target.closest && e.target.closest("[data-tip5]"); if (b) { T5EL = b; tip5(b, b.getAttribute("data-tip5")); } else if (T5EL) { T5EL = null; tip5(); } });
  d.addEventListener("focusin", function (e) { var b = e.target.closest && e.target.closest("[data-tip5]"); if (b) { T5EL = b; tip5(b, b.getAttribute("data-tip5")); } else if (T5EL) { T5EL = null; tip5(); } });
  var T5EL = null;
  /* #542 · #568 끌어 옮기기(관리자 목록 · 편집 화면 왼쪽 목록이 같이 씀) — 줄 가운데 40% = 그 줄의 하위 맨 끝(바탕 + 테두리) · 위 30% / 아래 30% = 줄 사이 파란 선.
     좌우로 끌어 단계를 정함(1단계 ~ 바로 윗줄 한 단계 안): 제자리(위아래 반 줄 안)는 10px, 옮기는 중은 24px부터 한 단계, 그다음 16px마다. 밖으로 나가면 원래 위 업무의 하위가 끝난 바로 아래로 가고 파란 선도 그 자리에. 접힌 줄 위에 0.6초 = 펼침 · 5단계 넘으면 빨강 + 말풍선 · Esc = 그만.
     끌기 시작할 때(펼칠 때) 자리를 한 번만 재고, 움직이는 동안은 transform만 바꿈 */
  function treeDrag(e, o) {
    var x = o.x, sx = e.clientX, sy = e.clientY, px = sx, py = sy, on = false, raf = 0, T = null, items = [], line = null, scr = null, host = null, row = null, s0 = 0, ht = 0, hv = null, skip = {}, HH = 0, gh = null, skN = 0, lv0 = lvOf(x), dwT = 0, own = null, y00 = null, pid0 = (upOf(x) || {}).id || "", rs = null;
    skip[x.id] = 1; subOf(x).forEach(function (z) { skip[z.id] = 1; skN++; });   /* 끄는 동안 줄은 제자리에 흐리게, 이름표만 손을 따라감(놓을 줄을 가리지 않게) */
    function sc() { return scr ? scr.scrollTop : w.scrollY; }
    function collect() {
      host = o.host(); scr = o.scr ? o.scr() : null; items = []; row = null; own = null; if (!host) return false;
      s0 = sc(); ht = host.getBoundingClientRect().top; HH = scr ? scr.scrollHeight - scr.clientHeight : d.documentElement.scrollHeight - innerHeight;
      Array.prototype.forEach.call(host.querySelectorAll(o.sel), function (el) {
        var id = el.getAttribute(o.attr), r = el.getBoundingClientRect(); if (id && skip[id]) { var t1 = r.top - ht + (scr ? s0 : 0), b1 = r.bottom - ht + (scr ? s0 : 0); if (id === x.id) { row = el; own = { i: items.length, top: t1, h: r.height, bot: b1 }; } else if (own) own.bot = b1; el.classList.add("tsub"); return; }
        var z = id ? docOf(id) : null; if (id && !z) return;
        items.push({ el: el, doc: z, gid: z ? z.gid : el.getAttribute("data-gid"), lv: z ? lvOf(z) : 0, top: r.top - ht + (scr ? s0 : 0), bot: r.bottom - ht + (scr ? s0 : 0) });
      });
      if (!line) { line = d.createElement("div"); line.className = "oa-tline"; } line._w = 0; host.appendChild(line); if (own && y00 == null) y00 = sy - ht + (scr ? s0 : 0) - own.top; return true;
    }
    function begin() {
      on = true; if (o.start) o.start(); if (!collect()) return end(false);
      gh = d.createElement("div"); gh.className = "oa-tghost"; gh.innerHTML = '<span></span>' + (skN ? '<em>외 ' + skN + '개</em>' : '') + '<em class="rs" hidden></em>'; rs = gh.lastChild; gh.firstChild.textContent = x.title || "세부 업무"; d.body.appendChild(gh); d.body.classList.add("oa-tdrag");
      raf = requestAnimationFrame(tick);
    }
    function idx(z, pid) { return sibs(z.gid, pid, x).indexOf(z) + 1; }
    function step(t) { var v = px - sx, a = Math.abs(v); return a < t ? 0 : (v < 0 ? -1 : 1) * (1 + Math.floor((a - t) / 16)); }
    function gap(i, t) {   /* items[i - 1]과 items[i] 사이 · t = 한 단계가 바뀌는 첫 거리(px) */
      var P = items[i - 1], N = items[i], y = P ? P.bot : N.top; if (!P) P = N; if (!P.doc) return { gid: P.gid, pid: "", n: 1, lv: 1, y: P.bot };
      var hi = P.lv + 1, L0 = Math.max(N && N.doc ? N.lv : 1, Math.min(hi, lv0)), L = Math.max(1, Math.min(hi, L0 + step(t))), z = P.doc, l = P.lv;   /* 손을 옆으로 안 움직였으면 그 틈에 맞는 단계 */
      if (L > P.lv) return { gid: P.gid, pid: z.id, n: N && N.doc && N.lv === L ? 1 : 0, lv: L, y: y };
      while (l > L) { z = upOf(z); l--; }
      var k = i; while (items[k] && items[k].doc && items[k].lv > L) k++; if (k > i) y = items[k - 1].bot; if (own && k === own.i && L < lv0) y = own.bot;   /* 선 = 실제로 들어갈 자리(그 위 업무의 마지막 하위 아래) */
      var p = upOf(z), pid = p ? p.id : ""; return { gid: P.gid, pid: pid, n: idx(z, pid) + 1, lv: L, y: y };
    }
    function find(y) {
      if (own && y00 != null && Math.abs(y - own.top - y00) <= own.h / 2 && items[own.i - 1]) return gap(own.i, 10);   /* 제자리 — 좌우만 */
      var k = -1; for (var i = 0; i < items.length; i++) if (items[i].top <= y) k = i; if (k < 0) k = 0; var it = items[k]; if (!it) return null;
      var f = (y - it.top) / Math.max(1, it.bot - it.top);
      if (!it.doc) return f > 1 ? gap(k + 1, 24) : { gid: it.gid, pid: "", n: 0, lv: 1, into: it.el };   /* 큰 업무 줄 = 그 업무의 1단계 맨 끝 */
      if (f < .3) return gap(k, 24); if (f > .7) return gap(k + 1, 24);
      return { gid: it.gid, pid: it.doc.id, n: 0, lv: it.lv + 1, into: it.el, doc: it.doc };
    }
    function said() {   /* 이름표에 결과를 글로 — 순서만 바뀌면 없음 */
      if (!T.ok) return "최대 5단계"; if (T.gid !== x.gid) return T.pid ? up1(T.pid) : ""; if (T.pid === pid0) return "";
      return T.pid ? up1(T.pid) : "";   /* #572 1단계로 나오거나 순서만 바뀌면 이름만 */
    }
    function up1(id) { return "‘" + ((docOf(id) || {}).title || "세부 업무") + "’ 하위로"; }
    function tick() {
      raf = 0; if (!on) return;
      var top = scr ? ht : (o.top || 0), bot = scr ? ht + scr.clientHeight : innerHeight, v = 0;
      if (py < top + 56) v = -Math.min(16, (top + 56 - py) / 3.5); else if (py > bot - 56) v = Math.min(16, (py - bot + 56) / 3.5);
      if (v) { var c = sc(), nx = Math.max(0, Math.min(HH, c + v)); if (nx !== c) { if (scr) scr.scrollTop = nx; else w.scrollTo(0, nx); } }
      gh.style.transform = "translate(" + (px + 14) + "px," + (py + 12) + "px)";
      T = find(py - ht + (scr ? sc() : sc() - s0)); if (T) {
        T.ok = canPlace(x, T.gid, T.pid);
        if (T.into) line.classList.remove("on");
        else { var l0 = o.b + o.st * (T.lv - 1), W = host.clientWidth - 12 - l0; line.style.transform = "translate(" + l0 + "px," + (T.y - 1) + "px)"; if (line._w !== W) { line._w = W; line.style.width = W + "px"; } line.classList.toggle("no", !T.ok); line.classList.add("on"); }
        if (hv !== (T.into || null)) { if (hv) hv.classList.remove("tin", "tno"); hv = T.into || null; dwT = performance.now(); if (hv) hv.classList.add(T.ok ? "tin" : "tno"); }
        var tx = said(); if (rs && rs._t !== tx) { rs._t = tx; rs.textContent = tx; rs.hidden = !tx; } if (gh._no !== !T.ok) { gh._no = !T.ok; gh.classList.toggle("no", !T.ok); }
        if (hv && o.expand && performance.now() - dwT > 600) { var k0 = T.doc ? "d:" + T.doc.id : T.gid; dwT = Infinity; if (o.expand(k0, T.doc)) { hv = null; collect(); } }
      }
      raf = requestAnimationFrame(tick);
    }
    function mv(ev) { px = ev.clientX; py = ev.clientY; if (!on) { if (o.now ? false : Math.abs(px - sx) < 6 && Math.abs(py - sy) < 6) return; begin(); } if (ev.cancelable) ev.preventDefault(); }
    function end(ok) {
      w.removeEventListener("pointermove", mv); w.removeEventListener("pointerup", up); w.removeEventListener("pointercancel", no); d.removeEventListener("keydown", kd, true); cancelAnimationFrame(raf);
      if (!on) return; on = false; tip5(); if (hv) hv.classList.remove("tin", "tno"); if (line) line.remove(); if (gh) gh.remove(); d.body.classList.remove("oa-tdrag");
      if (host) Array.prototype.forEach.call(host.querySelectorAll(".tsub"), function (z) { z.classList.remove("tsub"); });
      var p = upOf(x), pid = p ? p.id : "", good = ok && T && T.ok, cur = sibs(x.gid, pid).indexOf(x) + 1, m = good ? sibs(T.gid, T.pid, x).length + 1 : 0, n = good ? (T.n || m) : 0;
      if (good && !(T.gid === x.gid && T.pid === pid && n === cur)) return o.done({ gid: T.gid, pid: T.pid, n: n }, row ? row.getBoundingClientRect().top : null);
      if (o.cancel) o.cancel();
    }
    function up() { end(true); } function no() { end(false); } function kd(ev) { if (ev.key === "Escape") { ev.preventDefault(); ev.stopPropagation(); end(false); } }
    w.addEventListener("pointermove", mv, { passive: false }); w.addEventListener("pointerup", up); w.addEventListener("pointercancel", no); d.addEventListener("keydown", kd, true);
    if (o.now) begin();
  }
  function rowTops() { var o = {}; Array.prototype.forEach.call(V.querySelectorAll(".ob-trow.sub[data-doc]"), function (r) { o[r.dataset.doc] = r.getBoundingClientRect().top; }); return o; }
  function rowFlip(b4) {
    if (H.reduce) return; var L = []; Array.prototype.forEach.call(V.querySelectorAll(".ob-trow.sub[data-doc]"), function (r) { var id = r.dataset.doc; if (!r.animate || !(id in b4)) return; var dy = b4[id] - r.getBoundingClientRect().top; if (Math.abs(dy) > 1 && Math.abs(dy) < 1600) L.push([r, dy]); });
    L.forEach(function (a) { a[0].animate([{ transform: "translateY(" + a[1] + "px)" }, { transform: "none" }], { duration: 260, easing: "cubic-bezier(.16,1,.3,1)" }); });
  }
  function gripFocus(id) { var g = V && V.querySelector('.ob-trow.sub[data-doc="' + id + '"] .oa-grip'); if (g) g.focus({ preventScroll: true }); }
  function rowMoved(x, y1, snap) {
    var b4 = rowTops(); if (y1 != null) b4[x.id] = y1; var sy = w.scrollY; draw(); if (Math.abs(w.scrollY - sy) > 1) w.scrollTo(0, sy); rowFlip(b4); gripFocus(x.id);
    pushShape("세부 업무 옮기기 — " + (x.title || "")); stash();
    H.toastAct(moveMsg(x, snap), function () { var b5 = rowTops(); posBack(snap); draw(); rowFlip(b5); pushShape("세부 업무 옮기기 되돌림 — " + (x.title || "")); stash(); }, 6000);
  }
  function dragRow(e, x, now) {
    logClose(); var team = x.team, snap = posSnap();
    treeDrag(e, { x: x, now: now, host: function () { return V.querySelector('.ob-team[data-team="' + team + '"] .oa-tb'); }, sel: ".ob-grow, .ob-trow.sub[data-doc]", attr: "data-doc", b: innerWidth <= 900 ? 60 : 92, st: innerWidth <= 900 ? 14 : 28, top: 110,
      expand: function (k, z) { if (z && !kidsOf(z).filter(function (q) { return q !== x; }).length || !lShut(team, k)) return false; lSet(team, k, false); var sy = w.scrollY; draw(); if (Math.abs(w.scrollY - sy) > 1) w.scrollTo(0, sy); return true; },
      done: function (t, y1) { if (!place(x, t.gid, t.n, t.pid)) return draw(); touch([x]); lOpenTo(x); rowMoved(x, y1, snap); } });
  }
  function onGrip(e) {
    var g = e.target.closest && e.target.closest("[data-oagrip]"); if (!V || V.hidden) return;
    if (g && V.contains(g) && !e.button) {
      var x = docOf(g.closest(".ob-trow").dataset.doc); if (!x) return; e.preventDefault(); g.focus({ preventScroll: true });
      if (e.pointerType !== "touch") return dragRow(e, x);
      return hold(e, 320, function (ev) { if (navigator.vibrate) navigator.vibrate(12); dragRow(ev, x, true); });   /* 휴대폰 = 손잡이를 길게 눌러 끌기 */
    }
    var r = e.pointerType === "touch" && e.target.closest && e.target.closest(".ob-trow.sub[data-doc]"); if (!r || !V.contains(r) || e.target.closest("button, a, input") || !r.querySelector(".oa-sadd")) return;
    hold(e, 480, function () { lpMenu(r); });
  }
  function hold(e, ms, go) {   /* 손가락: 제자리에서 길게 누르면 */
    var x0 = e.clientX, y0 = e.clientY, last = e, t = setTimeout(function () { off(); go(last); }, ms);
    function mv(ev) { last = ev; if (Math.abs(ev.clientX - x0) > 8 || Math.abs(ev.clientY - y0) > 8) off(); }
    function off() { clearTimeout(t); w.removeEventListener("pointermove", mv); w.removeEventListener("pointerup", off); w.removeEventListener("pointercancel", off); }
    w.addEventListener("pointermove", mv); w.addEventListener("pointerup", off); w.addEventListener("pointercancel", off);
  }
  /* #541 ④ 휴대폰: 줄을 길게 누르면 나오는 메뉴 */
  var LPT = 0;
  function lpMenu(r) {
    lpClose(); var x = docOf(r.dataset.doc); if (!x) return; LPT = Date.now(); if (navigator.vibrate) navigator.vibrate(12);
    var m = d.createElement("div"), deep = lvOf(x) >= 5; m.id = "oaLpm"; m.className = "oa-lpm"; m.setAttribute("role", "menu");
    m.innerHTML = '<b>' + esc(x.title || "세부 업무") + '</b><button type="button" role="menuitem" data-lp="edit">' + svg(IC.pen, 17, 2.2) + '편집하기</button><button type="button" role="menuitem" data-lp="sub"' + (deep ? ' disabled' : '') + '>' + svg(IC.plus, 17, 2.4) + '하위 업무 추가' + (deep ? '<em>최대 5단계</em>' : '') + '</button>';
    (V.querySelector(".oa") || V).appendChild(m); r.classList.add("lp");
    var q = r.getBoundingClientRect(), up = q.bottom + 8 + m.offsetHeight > innerHeight - 90; m.style.top = Math.round(up ? q.top - 8 - m.offsetHeight : q.bottom + 8) + "px"; m.style.left = Math.round(Math.min(innerWidth - m.offsetWidth - 12, q.left + 40)) + "px";
    if (m.animate && !H.reduce) m.animate([{ opacity: 0, transform: "translateY(-4px)" }, { opacity: 1, transform: "none" }], { duration: 160, easing: "cubic-bezier(.16,1,.3,1)" });
    m.addEventListener("click", function (e) { var b = e.target.closest("[data-lp]"); if (!b) return; lpClose(); if (b.dataset.lp === "sub") nwOpen(x); else { var g = r.querySelector(".oa-go"); if (g) g.click(); } });
    setTimeout(function () { d.addEventListener("pointerdown", lpOut, true); w.addEventListener("scroll", lpClose, { capture: true, once: true }); }, 0);
  }
  function lpOut(e) { var m = d.getElementById("oaLpm"); if (m && !m.contains(e.target)) { lpClose(); LPT = Date.now(); } }
  function lpClose() { var m = d.getElementById("oaLpm"); if (m) m.remove(); Array.prototype.forEach.call(d.querySelectorAll(".ob-trow.lp"), function (z) { z.classList.remove("lp"); }); d.removeEventListener("pointerdown", lpOut, true); }
  function onRowKey(e) {   /* #542 ⑧ 손잡이에 초점이 있을 때만 Tab = 한 단계 안으로 · Shift+Tab = 밖으로 */
    if (e.key !== "Tab" || !V || V.hidden) return; var g = d.activeElement; if (!g || !g.matches || !g.matches("[data-oagrip]")) return;
    var x = docOf(g.closest(".ob-trow").dataset.doc); if (!x) return; var snap = posSnap(), why = e.shiftKey ? outdent(x) : indent(x); if (why === "top") return;
    e.preventDefault(); if (why) return tip5(g, "최대 5단계", 1600); rowMoved(x, null, snap);
  }
  /* #551 ⑦ 찾는 중 · '담당 업무만' — 접기 없이 맞는 줄만. 위 업무도 보이면 그 아래로 들여쓰고, 안 보이면 1단계 자리 + 이름 앞에 '위 업무 ›' */
  function flatRows(gid, gd) {
    var meta = {};
    return P0().dfs(docsIn(gid), M.docs).filter(function (x) { return gd.indexOf(x) > -1; }).map(function (x) {
      var u = upOf(x), pm = u && meta[u.id] || null; return (meta[x.id] = { x: x, pid: pm ? u.id : "", up: pm, lv: pm ? pm.lv + 1 : 1, kids: 0, pre: u && !pm ? u.title || "(이름 없음)" : "" });
    });
  }
  function tableRows(docs, team, q, view) {
    var rows = '<div class="ob-trow hd oa-l2"><span>세부 업무</span><span class="oa-hl o">담당자</span><span class="c">페이지</span><span class="c">마지막 수정</span><span></span><span class="c">공개</span><span></span></div>';   /* #520 머리 줄(칸 7) */
    sorted(M.groups).forEach(function (g) {
      var gd = docsIn(g.id).filter(function (x) { return docs.indexOf(x) > -1; });
      if (!gd.length) return;
      /* #334 아이콘 · 숫자 없이 이름만, 줄 강조 · #345 줄 전체가 접기/펴기 버튼(검색 중에는 다 펼침) */
      var shut = !q && lShut(team, g.id), drop = ST.drop === team + "|" + g.id;
      /* #484 큰 업무 줄 = [접기 화살표(이름 왼쪽)] [큰 업무 이름] [N개 알약] — 접혀 있어도 같은 모양 */
      rows += '<div class="ob-grow' + (shut ? ' shut' : '') + (view ? ' ro' : '') + '" data-team="' + esc(team) + '" data-gid="' + esc(g.id) + '"><button type="button" class="oa-gf" data-oa="fold" data-team="' + esc(team) + '" data-gid="' + esc(g.id) + '" aria-expanded="' + !shut + '" aria-label="' + esc(g.name) + ' · 세부 업무 ' + gd.length + '개 ' + (shut ? '펼치기' : '접기') + '"><span class="oa-gcv">' + svg(IC.cv, 20, 2.4) + '</span><span class="oa-gname">' + esc(g.name) + '</span>' + cntHtml(0, M.docs.filter(function (x) { return x.team === team && x.gid === g.id && mineOk(x); })) + '</button>' + (view ? '' : cvChip(g.id) + '<button type="button" class="oa-cvb" data-oa="cvedit" data-gid="' + esc(g.id) + '" aria-label="' + esc(g.name) + ' 표지 편집">' + svg('<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M9 8h6M9 12h6"/>', 14, 2.4) + '<span class="tx">표지 편집</span></button>') + '</div>';   /* #561 줄 = div(접기 버튼 + 업로드 전 칩 + [표지 편집]) */   /* #522 · #524 (세부 업무 N개 · 비공개 N개) — 검색어와 상관없음 */
      if (shut) return;
      /* #506 · #546 나무: 접힌 줄 아래는 안 그림 · 찾는 중 · '담당 업무만'은 맞는 줄만 납작하게 · 번호는 1단계만 */
      var flat = !!q || !!ST.mineOnly, TR = flat ? flatRows(g.id, gd) : P0().treeRows(gd, M.docs, false), nw = !view && !flat && ST.nw && ST.nw.gid === g.id && ST.nw.team === team ? ST.nw : null, nwAt = -1;
      TR = TR.filter(function (m) { m.shut = m.kids > 0 && lShut(team, "d:" + m.x.id); var z = m.up; while (z) { if (z.shut) return false; z = z.up; } return true; });
      if (nw) { var sb = sibs(g.id, nw.pid)[nw.n - 2], ak = sb ? sb.id : nw.pid; TR.forEach(function (m, i) { var z = m, ok = m.x.id === ak; if (sb) while (z && !ok) { ok = z.x.id === ak; z = z.up; } if (ok) nwAt = i; }); }
      rows += TR.map(function (m, ri) {
        var x = m.x, offE = offOf(x);
        /* #512 줄 간단히: 이름 + 상태 칩 하나 · 담당자 한 명(+N) · N쪽 · [로그](#514) · 스위치만 · › (줄 아무 데나 = 편집 · Enter) */
        var os = owns(x), go = view ? "peek" : "edit"; if (ST.mineOnly) os = os.filter(function (o) { return ownIsMe(o, x); }).concat(os.filter(function (o) { return !ownIsMe(o, x); }));
        return '<div class="ob-trow sub oa-l2 oa-t5' + (ST.flash === x.id ? ' oa-new' : '') + (drop || (ST.dropD && m.up && inUp(m, ST.dropD)) ? ' oa-drop' : '') + '" data-doc="' + esc(x.id) + '" data-lv="' + m.lv + '" data-gid="' + esc(g.id) + '" style="--L:' + m.lv + '" tabindex="0"><span class="w' + (offE ? ' oa-offn' : '') + '">' +
          (m.kids ? '<button type="button" class="oa-tf" data-oa="tfold" data-team="' + esc(team) + '" data-id="' + esc(x.id) + '" aria-expanded="' + !m.shut + '" aria-label="' + esc(x.title) + ' 하위 업무 ' + (m.shut ? '펼치기' : '접기') + '">' + svg(IC.cv, 14, 2.6) + '</button>' : '') +
          '<span class="oa-nm" title="' + esc(x.title || "") + '">' + (offE || upOf(x) ? '' : '<span class="oa-no">' + pno(x) + '.</span>') + (m.pre ? '<span class="oa-pre">' + esc(m.pre) + ' ›</span>' : '') + esc(x.title || "(이름 없음)") + '</span>' + stChip(x) +
          (view || flat ? '' : '<button type="button" class="oa-sadd" data-oa="sadd" data-id="' + esc(x.id) + '"' + (lvOf(x) >= 5 ? ' aria-disabled="true" data-tip5="5단계까지 만들 수 있어요"' : '') + ' aria-label="' + esc(x.title) + ' 아래에 하위 업무 추가">' + svg(IC.plus, 14, 2.6) + '<span class="tx">하위 추가</span></button>') + '</span>' +
          '<span class="oa-own"><span class="on">' + (os.length ? esc(os[0].name) : '—') + '</span><span class="oa-more' + (os.length > 1 ? '' : ' no') + '">' + (os.length > 1 ? '+' + (os.length - 1) : '') + '</span></span>' +
          '<span class="m c oa-pg">' + ((x.pages || []).length ? x.pages.length + 'p' : '—') + '</span>' +
          lastMod(x) +
          (view ? '<span class="oa-vc c"><span class="oa-vt' + (x.off ? ' off' : '') + '">' + (x.off ? '비공개' : '공개') + '</span></span>' : '<span class="oa-vc c">' + visBtn(x, true, ' data-oa="vis" data-id="' + esc(x.id) + '"') + '</span>') +
          '<span class="oa-go" data-oa="' + go + '" data-id="' + esc(x.id) + '" aria-hidden="true">' + svg(IC.cr || '<path d="M9 6l6 6-6 6"/>', 18, 2.4) + '</span>' + (view || flat ? '' : '<button type="button" class="oa-grip" data-oagrip tabindex="-1" aria-label="끌어서 옮기기 — Tab 하위로 넣기, Shift+Tab 빼기" title="끌어서 옮기기">' + svg(IC.grip, 16, 2.4) + '</button>') + '</div>' + (ri === nwAt ? nwRow(nw) : '');
      }).join("");
    });
    return rows;
  }
  function counts(docs) { var off = docs.filter(function (x) { return x.off; }).length; return '세부 업무 ' + docs.length + '개' + (off ? ' · 비공개 ' + off : ''); }
  /* 파트 카드 하나 — 마스터 · 대표 · 일반 관리자 모두 같은 모양(#368 ①). ceo = 보기만, boss = '파트 이름 바꾸기' */
  function teamCard(t, q, isOpen, ceo, boss) {
    var all = RD().filter(function (x) { return x.team === t.id; }), docs = all.filter(function (x) { return hit(x, q); });
    if ((q || ST.mineOnly) && !docs.length) return { h: "", n: 0 };
    if (q) isOpen = true; if (ST.mineOnly && !q) isOpen = !MC[t.id + "|@"]; var ro = ceo && (ST.mineOnly || !isCeo());   /* 보기 전용 칩 · 모양: '담당 업무만 보기'의 다른 파트 · 뷰어인 파트 */
    var rows = "";
    if (isOpen) {
      rows = all.length ? tableRows(docs, t.id, q, ceo) : '<div class="oa-tempty">아직 업무가 없어요.</div>';
      if (!ceo) rows += '<div class="ob-add"><button type="button" class="oa-addb" data-oa="add" data-team="' + esc(t.id) + '">' + svg(IC.plus, 18, 2.6) + esc(t.name) + '에 세부 업무 추가</button>' +
        (boss ? '<span class="oa-tact"><button type="button" class="oa-lnk" data-oa="trename" data-team="' + esc(t.id) + '">파트 이름 바꾸기</button></span>' : '') + '</div>';
    }
    return { n: docs.length, h: '<div class="ob-team' + (ro ? ' oa-ro' : '') + '" data-open="' + isOpen + '" data-team="' + esc(t.id) + '"><button type="button" class="ob-th" data-oa="toggle" data-team="' + esc(t.id) + '" aria-expanded="' + isOpen + '">' +
      '<span class="oa-tic">' + svg(IC.team, 20, 2.2) + '</span><span class="nm">' + esc(t.name) + '</span>' + (function () { var al = all.filter(mineOk); if (!all.length) return '<span class="ct">아직 업무 없음</span>'; var gs = {}; al.forEach(function (x) { if (x.gid && M.groups.some(function (g) { return g.id === x.gid; })) gs[x.gid] = 1; }); return cntHtml(Object.keys(gs).length, al, true); })() + (ro ? '<span class="oa-roc">' + svg('<path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>', 13, 2.2) + '보기 전용</span>' : '') + '<span class="cv">' + svg(IC.cv, 20, 2.4) + '</span></button>' +
      (isOpen ? '<div class="oa-tb">' + rows + '</div>' : '') + '</div>' };
  }
  /* #467 관리자 [온보딩북] 처음 들어올 때(보드 OB-Admin-Enter) — 곡선 (.16,1,.3,1) · 약 1.3초. 움직이는 것에는 흐림을 쓰지 않음(사용자 규칙 — 제목은 투명 · 위치만).
     목록이 늦게 한 번 더 그려지면(담당자 · 사번 명단을 받은 뒤) 그때까지 흐른 시간만큼 앞당겨 이어서 재생 — 끊기지 않게 */
  function enterAnim(el) {
    if (!V || !V.animate || (H && H.reduce) || (w.matchMedia && w.matchMedia("(prefers-reduced-motion: reduce)").matches)) { ST.enter = false; return; }
    var EZ = "cubic-bezier(.16,1,.3,1)", vh = innerHeight, k = 0;
    /* 화면 안에 있는지 먼저 다 재 두고(레이아웃 한 번) 그다음 움직임을 붙임 */
    var cards = Array.prototype.filter.call(V.querySelectorAll(".oa-teams > .ob-team, .oa-teams > .oa-oth, .oa-teams > .oa-empty, .oa-rules"), function (c) { return c.getBoundingClientRect().top <= vh; });
    var rows = Array.prototype.filter.call(V.querySelectorAll(".ob-team .ob-th, .ob-team .ob-grow, .ob-team .ob-trow, .ob-team .ob-add"), function (row) { var r = row.getBoundingClientRect(); return r.height && r.top <= vh && r.bottom >= 0; });
    function go(e, kf, dur, delay) { if (!e || !e.animate) return; e.animate(kf, { duration: dur, delay: delay - el, easing: EZ, fill: "backwards" }); }
    /* #526 제목 두 낱말이 차례로(투명 · 위치만) */
    Array.prototype.forEach.call(V.querySelectorAll(".oa-ttl > span, .oa-hd2 .oa-hb, .oa-scope"), function (e, i) { var t0 = e.style.transform || "";   /* 제목 줄 오른쪽 칸(탭 · [파트 추가])은 ttlFit이 세로로 맞춰 둔 자리에서 끝나야 함(끝에서 튀지 않게) */
      go(e, [{ transform: (t0 ? t0 + " " : "") + "translateY(14px)", opacity: 0 }, { transform: t0 || "none", opacity: 1 }], 720, 60 + i * 110); });
    if (ST.tab === "req" || ST.tab === "rev") rqEnter(460 - el);   /* 업무요청으로 처음 들어올 때: 제목 뒤에 검색 줄 → 칩 → 줄 머리 → 카드(#593 A) */
    go(V.querySelector(".oa-tools:not(.rq-bar)"), [{ transform: "translateY(12px)", opacity: 0 }, { transform: "none", opacity: 1 }], 600, 460);
    cards.forEach(function (c, i) { go(c, [{ transform: "translateY(18px)", opacity: 0 }, { transform: "none", opacity: 1 }], 700, 540 + i * 90); });
    rows.forEach(function (row) { go(row, [{ transform: "translateX(-10px)", opacity: 0 }, { transform: "none", opacity: 1 }], 460, 640 + 28 * k++); });
  }
  /* #526 ② 제목 첫 글자 잉크 왼쪽 = 검색창 · 파트 상자 왼쪽 — 첫 글자 왼쪽 여백을 재서 당김 · [파트 추가]는 글자 잉크 가운데 */
  function ttlFit() {
    var h = V && V.querySelector(".oa-ttl"); if (!h) return;
    try {
      var cs = getComputedStyle(h), cv = ttlFit.c || (ttlFit.c = d.createElement("canvas")), cx = cv.getContext("2d"), t = (h.textContent || "").trim();
      cx.font = cs.fontStyle + " " + cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily;
      var m = cx.measureText(t.charAt(0)), ml = -(m.actualBoundingBoxLeft < 0 ? -m.actualBoundingBoxLeft : 0);
      var mm = cx.measureText(t); h.style.marginLeft = (ml ? ml : -Math.max(0, -mm.actualBoundingBoxLeft)) + "px";
      var hb = V.querySelector(".oa-hd2 .oa-hb"); if (hb) { var fs = parseFloat(cs.fontSize), asc = mm.actualBoundingBoxAscent, des = mm.actualBoundingBoxDescent, fa = mm.fontBoundingBoxAscent || fs * .88, fd = mm.fontBoundingBoxDescent || fs * .12, lh = parseFloat(cs.lineHeight) || fs, base = (lh - (fa + fd)) / 2 + fa, inkMid = base - (asc - des) / 2; hb.style.transform = "translateY(" + (inkMid - lh / 2).toFixed(2) + "px)"; }
    } catch (e) {}
  }
  function draw() {
    if (!V || !M) return;
    /* #590 업무요청 탭: 이미 그려 둔 화면은 뒤에서 도는 다시 그리기(실시간 · 명단)로 덮지 않음 — 쓰던 글이 지워지지 않게. 요청 글 쪽 일(RQ.force)만 다시 그림 */
    if ((ST.tab === "req" || ST.tab === "rev") && tabsOn() && !RQ.force && V.querySelector(".rq-wrap") && !ST.enter) return;
    RQ.force = false;
    ST.none = false; ST.noOrg = false; if (ST.nw) { var nin0 = d.getElementById("oaNin"); if (nin0) ST.nw.v = nin0.value; }
    if (fillParts(M)) save();
    var ceo = isCeo(); if (!ceo) ensureMyTeam();
    var q = ST.q.trim().toLowerCase(), boss = master() || (ceo ? "ceo" : false), mine = boss ? null : myTeam(), body = "", cntTxt = "", scope = "", btns = "";
    var srch = '<label class="ob-srch">' + svg(IC.srch, 18, 2.3) + '<input type="search" id="oaQ" placeholder="업무 · 담당자 검색" autocomplete="off" value="' + esc(ST.q) + '" aria-label="업무 · 담당자 검색"></label>';
    if (boss) {
      /* 마스터: 모든 파트 — 파트별로 접고 펼침 · [파트 추가] · 업무 없는 파트는 '아직 업무 없음' / #348 ③ 김문주 대표: 같은 모양 · 보기만 */
      var open = openSet(), teams = sorted(M.teams), hits = 0, ceo = boss === "ceo";
      scope = ceo ? '<span class="ob-master">김문주 대표</span><span class="ob-me-sub">' + teams.length + '개 파트 업무를 모두 볼 수 있어요.</span>'
        : '<span class="ob-master">' + svg(IC.lock, 13, 2.4) + '마스터</span><span class="ob-me-sub">' + teams.length + '개 파트 업무를 모두 봐요. 새 파트가 생기면 추가해요.</span>';
      btns = ceo ? '' : '<button type="button" class="ob-btn ob-b1" data-oa="tadd">' + svg(IC.plus, 18, 2.6) + '파트 추가</button>';
      body = teams.map(function (t) { var c = teamCard(t, q, !!open[t.id], ceo, true); hits += c.n; return c.h; }).join("");
      if (!teams.length) body = '<div class="oa-empty"><span class="ei">' + svg(IC.team, 30, 2) + '</span><b>파트를 먼저 추가해 주세요</b><span>세부 업무는 파트별로 나눠 써요.</span><button type="button" class="ob-btn ob-b1" data-oa="tadd">' + svg(IC.plus, 18, 2.6) + '파트 추가</button></div>';
      else if (q && !hits) body = '<div class="oa-empty"><b>찾는 업무가 없어요</b><span>다른 단어로 검색해 보세요.</span><button type="button" class="ob-btn ob-b2" data-oa="qclr">검색어 지우기</button></div>';
      cntTxt = '파트 ' + teams.length + '개 · 세부 업무 ' + RD().length + '개';
      /* #518 '마스터만 보는 안내' 없앰(규칙은 그대로 동작) */
        '<div><span class="t">소속이 ○○파트 · ○○P</span><span class="v"><b>그 파트</b> 업무만 보여요.<br>‘영업개발P’도 영업개발파트로 읽어요.</span></div>' +
        '<div><span class="t">소속이 센터 · 추진단</span><span class="v">고객관리센터는 <b>마케팅파트</b>로 봐요.<br>하이브리드추진단은 <b>한 파트</b>로 봐요.</span></div>' +
        '<div><span class="t">파트 목록</span><span class="v">9개 파트가 처음부터 다 있어요.<br>더 볼 파트는 <b>설정 › 권한</b>에서 정해요.</span></div>' +
        '<div><span class="t">김문주 대표</span><span class="v">소속과 상관없이<br><b>9개 파트를 모두</b> 봐요.<br>보기만 해요.</span></div>' +
        '<div><span class="t">소속이 비어 있음</span><span class="v">목록 대신 이 글이 보여요.<br><b>“소속 파트가 비어 있어요.<br>소희수 프로에게 문의해 주세요.”</b></span></div></div></div>';
    } else if (!mine && grantedTeams().length) {
      /* #448 ③ 소속 파트 없음(직접 지정 포함) + 설정 › 온보딩북에서 받은 파트 = 받은 파트만 */
      var op2 = openSet(), gt = grantedTeams(), sd2 = RD().filter(function (x) { return gt.some(function (t) { return t.id === x.team; }); }), gh = 0;
      scope = '<span class="ob-me-sub">받은 파트만 보여요.</span>';
      ST.none = !sd2.length;
      cntTxt = '파트 ' + gt.length + '개 · 세부 업무 ' + sd2.length + '개';
      var gc = gt.map(function (t) { var c = teamCard(t, q, !!op2[t.id], !canTeam(t.id), false); gh += c.n; return c.h; }).join("");
      body = q && !gh ? '<div class="oa-empty"><b>찾는 업무가 없어요</b><span>다른 단어로 검색해 보세요.</span><button type="button" class="ob-btn ob-b2" data-oa="qclr">검색어 지우기</button></div>' : gc;
    } else if (!mine) {
      /* #347 ③ 소속 글이 비어 있을 때만 */
      scope = '<span class="ob-me-sub">회원 정보의 소속으로 파트가 정해져요.</span>';
      srch = ""; ST.noOrg = true;
      body = '<div class="oa-empty"><b>소속 파트가 비어 있어요.</b><span>소희수 프로에게 문의해 주세요.</span></div>';
    } else {
      /* #368 ① 일반 관리자: 내 파트 카드(업무 0개여도 늘) · #444 그 아래 '다른 파트' + 설정 › 온보딩북에서 받은 파트만(9개 파트 순서) — 테스트 동안은 받은 파트도 고침.
         #603 뷰어인 파트는 보기 전용 카드. 영업개발파트 임시(SALES_ALL)는 지금처럼 모든 파트 */
      var op = openSet(), wd = wide(), gv = (H.who() || {}).obv, gotAll = wd || gv === "*", got = Array.isArray(gv) ? gv.map(orgTeam) : [];
      var others = sorted(M.teams).filter(function (t) { return t.id !== mine.id && (gotAll || got.indexOf(orgTeam(t.name)) > -1); }).sort(function (a, b) { var ia = PARTS.indexOf(orgTeam(a.name)), ib = PARTS.indexOf(orgTeam(b.name)); return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib); });
      if (op[mine.id] === undefined) op[mine.id] = true;
      var shown = [mine].concat(others), sd = RD().filter(function (x) { return shown.some(function (t) { return t.id === x.team; }); });
      scope = '<span class="ob-me">' + svg(IC.team, 15, 2.3) + esc(mine.name) + '</span>' + (others.length ? '' : '<span class="ob-me-sub">내 파트 업무만 보여요.</span>');
      ST.none = !sd.length;
      cntTxt = '파트 ' + shown.length + '개 · 세부 업무 ' + sd.length + '개';
      var mc = teamCard(mine, q, !!op[mine.id], false, false), oh = 0;
      var oc = others.map(function (t) { var c = teamCard(t, q, !!op[t.id], !canTeam(t.id), false); oh += c.n; return c.h; }).join("");
      body = q && !mc.n && !oh ? '<div class="oa-empty"><b>찾는 업무가 없어요</b><span>다른 단어로 검색해 보세요.</span><button type="button" class="ob-btn ob-b2" data-oa="qclr">검색어 지우기</button></div>'
        : mc.h + (oc ? '<p class="oa-oth">다른 파트</p>' + oc : '');
    }
    /* #545 '담당 업무만 보기' = 내 파트(고칠 수 있음) → 다른 파트(9개 순서 · 보기 전용) — 마스터도 여기서는 다른 파트를 못 고침 */
    var anyMine = !ceo && RD().some(function (x) { return mineDoc(x) && M.groups.some(function (g) { return g.id === x.gid; }); });
    if (!anyMine) ST.mineOnly = false;
    if (ST.mineOnly && srch) {
      var mt0 = myTeam(), ord = sorted(M.teams).filter(function (t) { return !(mt0 && t.id === mt0.id); }).sort(function (a, b) { var ia = PARTS.indexOf(orgTeam(a.name)), ib = PARTS.indexOf(orgTeam(b.name)); return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib); });
      var c0 = mt0 ? teamCard(mt0, q, true, false, false) : { h: "", n: 0 }, c1 = ord.map(function (t) { return teamCard(t, q, true, true, false).h; }).join("");
      body = c0.h + (c1 ? '<p class="oa-oth">다른 파트</p>' + c1 : '') || '<div class="oa-empty"><b>찾는 업무가 없어요</b><span>다른 단어로 검색해 보세요.</span><button type="button" class="ob-btn ob-b2" data-oa="qclr">검색어 지우기</button></div>';
    }
    var focusQ = d.activeElement && d.activeElement.id === "oaQ", selS = focusQ ? d.activeElement.selectionStart : 0;
    /* #526 머리 = 큰 글자 제목 `{파트} 온보딩북`(카드 · 숫자 칸 · 칩 · 설명 없앰) · 검색창 오른쪽 필터 [전체] [{이름} 프로님 담당 업무만 보기] */
    var my0 = mine, ptn = boss ? "전체 파트" : (my0 ? my0.name : "");
    var hon = /파트장/.test(myRank() || "") ? "파트장님" : "프로님", meN = me();
    var flt = (!ceo && !boss || boss === true) && anyMine && !ST.noOrg && srch && meN ? '<span class="oa-flt" role="group" aria-label="보기"><button type="button" class="oa-fl" data-oa="fall" aria-pressed="' + !ST.mineOnly + '">전체</button><button type="button" class="oa-fl" data-oa="fmine" aria-pressed="' + !!ST.mineOnly + '">' + svg('<circle cx="12" cy="8.5" r="3.6"/><path d="M5 20c1.2-3.6 3.8-5.4 7-5.4s5.8 1.8 7 5.4"/>', 16, 2.3) + esc(meN) + ' ' + hon + ' 담당 업무만 보기</button></span>' : "";
    if (ceo) flt = "";
    var isRev = ST.tab === "rev" && rvCan(), isReq = (ST.tab === "req" && tabsOn()) || isRev;   /* #596 검수 탭도 같은 틀(둘째 줄 = 검색 + 버튼) */
    if (isReq) { btns = ""; srch = ""; }   /* 업무요청 화면: 둘째 줄 = 검색 + [요청 남기기](업무 목록 검색 줄과 같은 자리) · [파트 추가] 없음 */
    var tabsH = tabsHtml(), focusR = isReq && d.activeElement && (d.activeElement.id === "rqQ" || d.activeElement.id === "rvQ"), selR = focusR ? d.activeElement.selectionStart : 0;
    var imeK = SC.paint(V, '<div class="oa" id="obAdm"><div class="oa-hd2"><h1 class="oa-ttl">' + (ptn ? '<span class="pt">' + esc(ptn) + '</span> ' : '') + '<span class="ob">온보딩북</span></h1>' +
      (btns || tabsH ? '<div class="oa-hb">' + btns + tabsH + '</div>' : '') + '</div>' +   /* #591 ① 탭 = 큰 제목 줄 오른쪽 끝 */
      (ST.noOrg && !isReq ? '<div class="oa-scope">' + scope + '</div>' : '') +
      (isRev ? rvBarHtml() + '<div class="rq-wrap rv-wrap">' + rvHtml() + '</div>' : isReq ? rqBarHtml() + '<div class="rq-wrap' + (rqPfHtml() ? ' pf' : '') + '">' + reqHtml() + '</div>' : '') +
      (srch ? '<div class="oa-tools">' + srch + flt + '<span class="oa-fold"' + (ST.none && !ST.mineOnly ? ' hidden' : '') + '><button type="button" class="oa-fb" data-oa="foldall">' + svg('<path d="M6 15l6-6 6 6"/>', 15, 2.6) + '<span class="fx">모두 접기</span></button><button type="button" class="oa-fb" data-oa="openall">' + svg('<path d="M6 9l6 6 6-6"/>', 15, 2.6) + '<span class="fx">모두 펴기</span></button></span></div>' : '') +
      (isReq ? '' : '<div class="oa-teams">' + body + '</div>') +
      (ST.ro && !isReq ? '<p class="oa-note">' + svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>', 16, 2.3) + '<span>저장소에 연결되지 않아 보기만 할 수 있어요. 설정에서 연결을 확인해 주세요.</span></p>' : '') + '</div>');   /* 한글을 치는 중이면 검색칸은 그대로 */
    if (ST.nw) nwWire();
    tabInd(); if (isReq) { rqThumbs(); if (focusR && !imeK) { var rqi = d.getElementById(isRev ? "rvQ" : "rqQ"); if (rqi) { rqi.focus(); try { rqi.setSelectionRange(selR, selR); } catch (e) {} } } }
    ttlFit(); if (d.fonts && d.fonts.ready && !ST.fontFit) { ST.fontFit = 1; d.fonts.ready.then(function () { ttlFit(); }); }   /* 글꼴이 늦게 오면 다시 잼 */
    if (focusQ && !imeK) { var qi = d.getElementById("oaQ"); if (qi) { qi.focus(); try { qi.setSelectionRange(selS, selS); } catch (e) {} } }
    if (ST.enter) { var nowE = performance.now(); if (!ST.enterAt) ST.enterAt = nowE; var elE = nowE - ST.enterAt; if (elE < 1400) enterAnim(elE); else ST.enter = false; }
    ST.drop = "";
    if (ST.flash) { var nr = V.querySelector(".oa-new"); if (nr && nr.scrollIntoView) nr.scrollIntoView({ block: "center", behavior: H.reduce ? "auto" : "smooth" }); ST.flash = ""; }
    if (w.OBTour) w.OBTour.setAgain(function () { if (w.OBEdit && w.OBEdit.isOpen() && w.OBEdit.tour) return w.OBEdit.tour(); if (V && !V.hidden && (ST.tab === "req" || ST.tab === "rev")) return gtAgain();   /* #597 ⑥ */ if (V && !V.hidden) listTour(true); });
    if (!isReq) tourSoon();
  }

  /* ---------- #590 · #591 · #592 온보딩북 › 업무요청(둘째 탭) ----------
     탭 = 주소(#/onboarding · #/onboarding/req). 글은 창구가 로그인한 사람의 파트를 보고 줌(같은 파트끼리 · 영업개발파트 · 마스터 · 대표님은 모든 파트) — 여기서는 받은 것만 그림.
     RQ.d = 창구 답({ me: { part, all, ro, adm, name, rank }, items: [{ id, part, title, body, by, rank, at, mine, done, canMore, log: [{ k: 'done' | 'more', at, by, rank, body, mine }] }] })
     화면: 둘째 줄(검색 + [요청 남기기]) → 파트 고르기(모든 파트를 보는 사람만) → 두 줄(요청 | 완료) 카드. 카드를 누르면 글 보기 창 · [요청 남기기] = 쓰는 창(둘 다 body 아래 .rq-ov).
     본문 속 사진 = {{img:번호:가로x세로}} — 사진 파일은 창구가 파트를 확인한 뒤에만 내려 줌(reqImg) · 카드의 작은 사진은 한 번에 묶어서(reqThumbs) */
  var RQ = { d: null, P: null, err: "", q: "", pf: "", col: "req", view: "", cmp: null, w: null, ov: null, IM: {}, TH: {}, thP: null, force: false, ind: null, back: null };
  var RQ_CK = '<path d="M5 12.5l4.5 4.5L19 7.5"/>', RQ_PIC = '<rect x="3.5" y="5" width="17" height="14" rx="3"/><circle cx="9" cy="10.5" r="1.6"/><path d="M5 17l4.6-4.4 3.2 3 2.6-2.4 3.6 3.4"/>';
  var RQ_TOK = /\{\{img:(i[0-9a-f]{12})(?::(\d{1,5})x(\d{1,5})(?::(\d{2,4}))?)?\}\}/g;   /* #595 ⑤ 맨 뒤 = 보이는 폭 */
  var RQ_EZ = "cubic-bezier(0.23,1,0.32,1)";
  /* 움직임(#593 · #594): transform · opacity(와 색)만 — 높이 · 폭 · 자리는 한 번에 바꿈(#575). 움직임 줄이기 설정이면 모두 바로 */
  function rqAn(el, kf, dur, delay, ez, fill) { if (!el || !el.animate || H.reduce) return null; return el.animate(kf, { duration: dur, delay: delay || 0, easing: ez || RQ_EZ, fill: fill || "backwards" }); }
  function rqUp(el, px, dur, delay) { return rqAn(el, [{ opacity: 0, transform: "translateY(" + px + "px)" }, { opacity: 1, transform: "none" }], dur, delay); }
  function rqBump(el) { return rqAn(el, [{ transform: "scale(1.22)" }, { transform: "none" }], 240); }
  function rqStop(el) { if (el && el.getAnimations) el.getAnimations().forEach(function (a) { a.onfinish = null; a.oncancel = null; a.cancel(); }); }
  function rqNext(fn) { if (w.requestAnimationFrame && !d.hidden) w.requestAnimationFrame(function () { if (rqOn()) fn(); }); else fn(); }   /* 다음 프레임에(무거운 일을 한 프레임에 몰지 않게) */
  function rqNarrow() { return !!(w.matchMedia && w.matchMedia("(max-width:980px)").matches); }
  function rqOn() { return ST.tab === "req" && !!V && !V.hidden && canDraw(); }
  function tabNow() { var h = location.hash || ""; return /^#\/onboarding\/req(\/|$)/.test(h) ? "req" : /^#\/onboarding\/rev(\/|$)/.test(h) && rvCan() ? "rev" : "list"; }   /* #596 ① 검수 = 검수 담당 · 마스터만(아니면 업무 목록) */
  function tabsOn() { return true; }   /* #591 ⑩ 대표님도 탭이 보임(보기만) */
  function tabsHtml() {
    if (!tabsOn()) return "";
    var rv = rvCan(), t = ST.tab === "req" ? "req" : ST.tab === "rev" && rv ? "rev" : "list", bt = function (k, n) { return '<button type="button" role="tab" data-oa="tab" data-tab="' + k + '" aria-selected="' + (t === k) + '"' + (rv && NB_L[k] ? ' aria-label="' + esc(nbLabel(k)) + '"' : '') + '>' + (rv ? '<span class="tl">' + n + '</span>' + (NB_L[k] ? nbHtml(k) : '') : n) + '</button>'; };
    return '<div class="obtab' + (rv ? ' n3' : '') + '" role="tablist" aria-label="온보딩북 화면"><i class="obtab-i" aria-hidden="true"></i>' + bt("list", "업무 목록") + bt("req", "업무요청") + (rv ? bt("rev", "개발") : "")   /* #598 화면 이름 검수 → 개발(주소 · 코드 이름은 rev 그대로) */ + '</div>';   /* #596 ① 검수 담당 · 마스터에게만 3칸(틀 316) */
  }
  /* #601 ③ ④ 탭 숫자(온보딩북 · 개발 권한이 있는 사람 · 마스터에게만 = 탭이 3칸일 때): 업무요청 = 개발로 넘어가지 않은 요청 · 개발 = 확인하지 않은 글(미확인 줄 개수). 검색 · 파트 칩과 상관없는 전체 수.
     두 탭의 글을 미리 받지 않고 창구가 숫자 두 개만 줌(revCnt) · 글 목록 답에도 같이 옴(cnt) · 내가 바꾼 것은 답을 기다리지 않고 화면의 글로 바로 셈. 못 받으면 숫자만 안 보임 */
  var NB = { req: null, rev: null, P: null, who: "" }, NB_L = { req: ["업무요청", "개발로 넘기지 않은 요청"], rev: ["개발", "확인하지 않은 글"] };
  function nbN(k) { return NB.who === String((H.who() || {}).sabun || "") && NB[k] > 0 ? NB[k] : 0; }
  function nbLabel(k) { var n = nbN(k); return NB_L[k][0] + (n ? ", " + NB_L[k][1] + " " + n + "건" : ""); }
  function nbHtml(k) { var n = nbN(k); return '<span class="tnum" data-v="' + n + '" title="' + NB_L[k][1] + '" aria-hidden="true">' + (n > 99 ? "99+" : n) + '</span>'; }
  function nbPut(k, n) {
    var sb = String((H.who() || {}).sabun || ""); if (NB.who !== sb) { NB.who = sb; NB.req = NB.rev = null; } if (n == null || NB[k] === n) return; NB[k] = n;
    var b = V && V.querySelector('.obtab.n3 [data-tab="' + k + '"]'), e = b && b.querySelector(".tnum"); if (!e || e.getAttribute("data-v") === String(n)) return;
    var l = b.querySelector(".tl"), x0 = l.getBoundingClientRect().left, was = e.getAttribute("data-v");
    e.setAttribute("data-v", n); e.textContent = n > 99 ? "99+" : n; b.setAttribute("aria-label", nbLabel(k));
    if (V.hidden || !b.offsetParent) return;
    var dx = x0 - l.getBoundingClientRect().left; if (Math.abs(dx) > .5) rqAn(l, [{ transform: "translateX(" + dx + "px)" }, { transform: "none" }], 220);   /* 숫자가 생기거나 없어지면(칸 수가 바뀌어도) 탭 글이 제자리로 */
    if (n && !(was === "0" && H.reduce)) rqBump(e);
  }
  function nbTake(c) { if (!c || !rvCan()) return; nbPut("req", +c.q || 0); nbPut("rev", +c.v || 0); }
  function nbLoad() {   /* 온보딩북에 들어올 때 · 업무 목록 탭으로 바꿀 때(다른 두 탭은 글 목록 답에 같이 옴) */
    if (!rvCan() || !g76() || NB.P) return; NB.P = H.gate("revCnt").then(function (r) { NB.P = null; if (r && r.ok) nbTake(r.cnt); }, function () { NB.P = null; });
  }
  function nbReq() { if (rvCan() && RQ.d && (RQ.d.me || {}).rev && nbKnown()) nbPut("req", rqItems().filter(function (x) { return !x.done && !(x.rv && x.rv.st !== "draft"); }).length); }
  function nbRev() { if (RV.d && nbKnown()) nbPut("rev", rvItems().filter(function (x) { return !(RV_COL[x.st] || 0); }).length); }
  function nbKnown() { return g76() && NB.rev != null; }
  /* 고른 탭 판(.obtab-i) = 고른 탭 자리(두 탭 폭 100). 화면을 다시 그려도 미끄러지던 판 · 바뀌던 글자색은 그 시각에서 이어감 */
  function tabInd() {
    var box = V && V.querySelector(".obtab"), i = box && box.querySelector(".obtab-i"), b = box && box.querySelector('[aria-selected="true"]'); if (!i || !b) return;
    i.style.left = b.offsetLeft + "px"; i.style.width = b.offsetWidth + "px";
    var sl = RQ.sl, el = sl ? performance.now() - sl.t0 : 1e9;
    if (!sl || el >= 220 || H.reduce || !i.animate) { RQ.sl = null; return; }
    var a = i.animate([{ transform: "translateX(" + sl.dx + "px)" }, { transform: "none" }], { duration: 220, easing: RQ_EZ }); a.currentTime = el;
    tabInk(box, el, sl.prev);
  }
  function tabInk(box, el, prev) {   /* 탭 글자색 0.16초(방금까지 골랐던 탭 → 옅게 · 새로 고른 탭 → 진하게) */
    var on = box.querySelector('[aria-selected="true"]'), off = (prev && box.querySelector('[data-tab="' + prev + '"]')) || box.querySelector('[aria-selected="false"]'); if (!on || !off || off === on || !on.animate || el >= 160) return;
    rqStop(on); rqStop(off); var c1 = getComputedStyle(on).color, c0 = getComputedStyle(off).color;
    var a = on.animate([{ color: c0 }, { color: c1 }], { duration: 160, easing: "ease" }), b = off.animate([{ color: c1 }, { color: c0 }], { duration: 160, easing: "ease" }); a.currentTime = el; b.currentTime = el;
  }
  /* 누른 때 바로(지금 탭 줄에서): 고른 판이 보이던 자리에서 옆 탭으로 0.22초 */
  function tabSlide(tab) {
    var box = V && V.querySelector(".obtab"), i = box && box.querySelector(".obtab-i"), b = box && box.querySelector('[data-tab="' + tab + '"]'); if (!i || !b || b.getAttribute("aria-selected") === "true") return;
    var r0 = i.getBoundingClientRect(), pv = box.querySelector('[aria-selected="true"]'), pvt = pv ? pv.getAttribute("data-tab") : ""; rqStop(i);
    Array.prototype.forEach.call(box.querySelectorAll("button"), function (z) { z.setAttribute("aria-selected", String(z === b)); });
    i.style.left = b.offsetLeft + "px"; i.style.width = b.offsetWidth + "px";
    var dx = r0.left - i.getBoundingClientRect().left; RQ.sl = { dx: dx, t0: performance.now(), prev: pvt };
    if (H.reduce || !i.animate) { RQ.sl = null; return; }
    i.animate([{ transform: "translateX(" + dx + "px)" }, { transform: "none" }], { duration: 220, easing: RQ_EZ }); tabInk(box, 0, pvt);
  }
  function tabGo(tab) {
    if (tab === tabNow() && !RQ.tswT) return;
    location.hash = tab === "req" ? "#/onboarding/req" : tab === "rev" ? "#/onboarding/rev" : "#/onboarding";   /* 주소가 바뀌면 관리자 페이지가 show()를 다시 부름 → tabSet */
  }
  function tabOuts() { return V ? V.querySelectorAll("#obAdm > .oa-tools, #obAdm > .oa-teams, #obAdm > .rq-wrap, #obAdm > .oa-scope, #obAdm > .oa-note") : []; }
  /* #594 ① 탭 바꾸기: 나가는 화면은 6px 위로 옅어짐 0.12초(ease-in) → 들어오는 화면(업무요청 = #593 A · 업무 목록 = 검색 줄 → 파트 카드). 쓰던 창은 탭을 바꿔도 남김 */
  function tabSet(tab) {
    tabSlide(tab);
    var outs = tabOuts(), pend = !!RQ.tswT; clearTimeout(RQ.tswT); RQ.tswT = 0;
    if (tab === ST.tab) {   /* 나가던 중에 원래 탭을 다시 누름 → 보이던 진하기에서 돌아옴 */
      Array.prototype.forEach.call(outs, function (e) { var cs = getComputedStyle(e), o = cs.opacity, t = cs.transform; rqStop(e); rqAn(e, [{ opacity: o, transform: t }, { opacity: 1, transform: "none" }], 160); });
      rqOvSync(); return;
    }
    var go = function () {
      RQ.tswT = 0; ST.tab = tab; RQ.force = true; ST.enter = false; draw(); rqOvSync();
      if (tab === "req") { rqEnter(0); reqLoad(true); } else if (tab === "rev") { rqEnter(0); rvLoad(true); } else { listEnter(); nbLoad(); }
    };
    if (H.reduce || !outs.length || !outs[0].animate) { go(); return; }
    if (!pend) Array.prototype.forEach.call(outs, function (e) { rqStop(e); e.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-6px)" }], { duration: 120, easing: "ease-in", fill: "forwards" }); });
    RQ.tswT = setTimeout(go, 120);
  }
  function listEnter() {   /* 업무 목록으로 들어올 때: 검색 줄 10px 아래에서 0.32초 → 파트 카드 14px 아래에서 0.36초(0.05초부터 0.06초씩) */
    if (!V || H.reduce) return; var vh = innerHeight, k = 0;
    rqUp(V.querySelector("#obAdm > .oa-tools"), 10, 320, 0);
    Array.prototype.forEach.call(V.querySelectorAll("#obAdm > .oa-teams > *"), function (c) { if (c.getBoundingClientRect().top <= vh) rqUp(c, 14, 360, 50 + 60 * k++); });
  }
  /* #593 A 업무요청을 열 때: 검색 줄 → 파트 칩 줄 → 줄 머리(요청 · 완료) 차례로 10px 아래에서 0.32초(0.04초씩 늦게) · 카드는 14px 아래에서 0.36초(왼쪽 줄 0.14초부터 · 오른쪽 줄 0.17초부터 · 카드마다 0.05초씩).
     only = "cards": 글을 받은 뒤(뼈대 다음) 파트 칩 · 줄 머리 · 카드만. base = 늦출 시간(처음 들어올 때 제목 뒤에 · 음수면 그만큼 지난 데서 이어감) */
  function rqEnter(base, only) {
    if (!V || H.reduce) return; base = base || 0;
    var k = 0, vh = innerHeight, top = only === "cards" ? [] : [V.querySelector(".rq-bar")];
    Array.prototype.push.apply(top, V.querySelectorAll(".rq-wrap > .rq-pf, .rq-wrap > .rq-seg, .rq-wrap > .oa-empty"));
    Array.prototype.push.apply(top, V.querySelectorAll(".rq-cols:not(.rq-skel) .rq-colh"));
    top.forEach(function (e) { if (e && e.offsetParent) { rqStop(e); rqUp(e, 10, 320, base + 40 * k++); } });
    var c0 = only === "cards" ? 60 : 140;
    Array.prototype.forEach.call(V.querySelectorAll(".rq-cols:not(.rq-skel) .rq-col"), function (col, ci) {
      var n = 0; Array.prototype.forEach.call(col.children, function (c) { if (c.classList.contains("rq-colh") || !c.offsetParent || c.getBoundingClientRect().top > vh) return; rqStop(c); rqUp(c, 14, 360, base + c0 + ci * 30 + 50 * n++); });
    });
  }
  /* 로그인한 사람이 바뀌었으면(로그아웃 → 다른 사번) 받아 둔 글 · 사진 · 쓰던 창을 모두 버림 — 다른 파트 글이 잠깐이라도 보이면 안 됨 */
  function rqGuard() {
    var sb = String((H.who() || {}).sabun || "");
    if (RQ.who === sb) return;
    RQ.who = sb; RQ.d = null; RQ.err = ""; RQ.q = ""; RQ.pf = ""; RQ.col = "req"; RQ.view = ""; RQ.cmp = null; RQ.w = null; RQ.P = null; RQ.at = 0;
    Object.keys(RQ.IM).forEach(function (k) { var u = RQ.IM[k] && RQ.IM[k].url; if (u) { try { URL.revokeObjectURL(u); } catch (e) {} } }); RQ.IM = {}; RQ.TH = {};
    if (RQ.ov) { Array.prototype.forEach.call(RQ.ov.querySelectorAll(".rq-sheet"), function (n) { n.remove(); }); RQ.ov.hidden = true; d.body.classList.remove("rq-open"); }
  }
  function reqLoad(quiet) {
    rqGuard();
    if (RQ.P) return RQ.P;
    var who0 = RQ.who, had = !!RQ.d; RQ.at = Date.now();
    clearTimeout(RQ.skT);   /* #594 ② 0.3초 안에 받으면 뼈대 없이 바로 카드 */
    if (!had) RQ.skT = setTimeout(function () { if (!RQ.d && !RQ.err && RQ.P && !RQ.sk) { RQ.sk = true; if (rqOn()) rqRepaint({ still: true }); } }, 300);
    return (RQ.P = H.gate("reqList").then(function (r) { RQ.P = null; if (!r || !r.ok) throw new Error((r && r.error) || "fail"); if (!r.items) throw new Error("unknown"); if (RQ.who !== who0) return; rqTake(r); RQ.err = ""; })
      .catch(function (e) { RQ.P = null; if (RQ.who !== who0) return; if (!RQ.d) RQ.err = String(e && e.message) === "unknown" ? "unknown" : "fail"; })   /* 창구 답이 ok 가 아닐 때도 여기서 받음 · 이미 보이는 글이 있으면 그대로 둠 */
      .then(function () {
        clearTimeout(RQ.skT); RQ.sk = false; if (RQ.who !== who0 || !rqOn()) return;
        if (!had) { rqRepaint({ still: true }); if (RQ.d) rqEnter(0, "cards"); else rqUp(V.querySelector(".rq-wrap > .oa-empty"), 8, 220); }   /* 처음 받은 것: 줄 머리 · 카드가 차례로(#593 A) · 못 받았으면 알림 상자가 8px 아래에서 */
        else rqRepaint();   /* 다시 받은 것: 달라진 것만 움직임(#594 ⑬ — 목록이 통째로 깜빡이지 않음) */
        if (RQ.view) rqViewPaint();
        if (RQ.d) gtSoon(1300);   /* #597 ④ 검수 표시(검수 담당 · 마스터에게만) — 카드가 다 들어온 뒤 */
      }));
  }
  /* 창구 답을 받아 둠 — 열어 둔 글이 그사이 없어졌으면 창을 닫음 */
  function rqTake(r) { RQ.d = r; nbTake(r.cnt); if (RQ.view && !rqItem(RQ.view)) rqViewClose(true); if (RQ.pf && !rqItems().some(function (x) { return x.part === RQ.pf; })) RQ.pf = ""; }
  function rqItems() { return (RQ.d && RQ.d.items) || []; }
  function rqItem(id) { return rqItems().filter(function (x) { return x.id === id; })[0] || null; }
  function rqMe() { return (RQ.d && RQ.d.me) || {}; }
  function rqJosa(t) { var c = String(t || "").charCodeAt(String(t || "").length - 1); return c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 ? "과" : "와"; }
  function rqHint() { return (rqMe().part || "영업개발파트") + "만 볼 수 있어요."; }   /* #595 ⑦ 내 파트 이름만(누가 보는지는 그대로) */
  function rqDay(at) { var m = /^\d{4}-(\d\d)-(\d\d)[T ](\d\d:\d\d)/.exec(String(at || "")); return m ? m[1] + "/" + m[2] + " " + m[3] : ""; }
  function rqNowAt() { return new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 19); }   /* 화면에 먼저 보여 줄 때만(창구 답이 오면 그 값으로) */
  function rqLast(x) { return x.log && x.log.length ? x.log[x.log.length - 1] : null; }
  function rqMoreOf(x) { var z = rqLast(x); return !x.done && z && z.k === "more" ? z : null; }   /* 보완요청 상태면 그 보완요청 */
  function rqKey(x) { if (x.done) return x.done; var m = rqMoreOf(x); return m ? m.at : x.at; }   /* 요청 줄 = 남긴 날(보완요청이면 그때) · 완료 줄 = 완료한 때 — 새 것이 위 */
  function rqNewer(a, b) { return String(rqKey(b)).slice(0, 19).localeCompare(String(rqKey(a)).slice(0, 19)) || ((b.lr || 0) - (a.lr || 0)) || ((b.r || 0) - (a.r || 0)); }   /* 같은 초면 나중에 적힌 것이 위(lr = 마지막 기록 줄 · r = 글 줄) */
  function rqSegs(body) {   /* 본문 → [글 | 사진] 조각 */
    var out = [], s = String(body || ""), i = 0, m; RQ_TOK.lastIndex = 0;
    while ((m = RQ_TOK.exec(s))) { if (m.index > i) out.push({ t: s.slice(i, m.index) }); out.push({ img: m[1], w: +m[2] || 0, h: +m[3] || 0, dw: +m[4] || 0 }); i = m.index + m[0].length; }
    if (i < s.length) out.push({ t: s.slice(i) });
    return out;
  }
  function rqPlain(body) { return String(body || "").replace(RQ_TOK, " ").replace(/[ \t]*\n\s*/g, "\n").replace(/[ \t]{2,}/g, " ").trim(); }
  function rqImgIds(body) { return rqSegs(body).filter(function (g) { return g.img; }).map(function (g) { return g.img; }); }
  function rqWho(by, rank) { return '<span class="rq-wn">' + esc(by) + (rank ? '<i>' + esc(rank) + '</i>' : '') + '</span>'; }
  function rqShown() {
    var q = RQ.q.trim().toLowerCase();
    return rqItems().filter(function (x) { return (!RQ.pf || x.part === RQ.pf) && (!q || String(x.title).toLowerCase().indexOf(q) > -1 || String(x.by).toLowerCase().indexOf(q) > -1); });
  }
  function rqCardHtml(x) {
    var me = rqMe(), m = rqMoreOf(x), src = m || x, by = m ? m.by : x.by, rank = m ? m.rank : x.rank, at = m ? m.at : x.at;
    var txt = rqPlain(src.body), ids = rqImgIds(src.body), top = (me.all ? '<span class="rq-pt">' + esc(x.part) + '</span>' : '') + (m ? '<span class="rq-mt">보완요청</span>' : '') + (me.rev && x.rv && !x.done ? '<span class="rv-mk">' + svg(RV_BX, 14, 2.4) + (x.rv.st === "req" ? "개발 요청" : '개발 · ' + (RV_ST[x.rv.st] || "")) + '</span>' : '');   /* #596 ⑩ 검수 담당 · 마스터에게만 */
    return '<article class="rq-c' + (x.done ? ' rqd' : '') + '" tabindex="0" role="button" data-oa="rqopen" data-id="' + esc(x.id) + '" aria-label="' + esc(x.title) + '">' +
      (top ? '<div class="rq-c-top">' + top + '</div>' : '') + '<h3 class="rq-c-t">' + esc(x.title) + '</h3>' + (txt ? '<p class="rq-c-b">' + esc(txt) + '</p>' : '') +
      (ids.length ? '<div class="rq-c-th">' + ids.slice(0, 3).map(function (id, k) { return '<span class="rq-im"><img alt="" data-rqth="' + esc(id) + '">' + (k === 2 && ids.length > 3 ? '<span class="rq-pl">+' + (ids.length - 3) + '</span>' : '') + '</span>'; }).join("") + '</div>' : '') +
      '<div class="rq-c-ft">' + rqWho(by, rank) + '<span class="rq-dot"></span><span class="rq-tm">' + esc(rqDay(at)) + '</span><span class="sp"></span>' +
      (x.done ? '<span class="rq-dnl">' + svg(RQ_CK, 14, 3) + '<span>완료 ' + esc(rqDay(x.done)) + '</span></span>' : me.adm ? '<button type="button" class="rq-ok" data-oa="rqdone" data-id="' + esc(x.id) + '">' + svg(RQ_CK, 14, 3) + '완료</button>' : '') + '</div></article>';
  }
  function rqColsHtml() {
    var L = rqShown(), A = L.filter(function (x) { return !x.done; }), B = L.filter(function (x) { return !!x.done; });
    A.sort(rqNewer); B.sort(rqNewer);
    var col = function (cls, name, list, none) { return '<section class="rq-col' + cls + '" data-n="' + list.length + '"><div class="rq-colh"><span class="tt">' + name + '</span><span class="n">' + list.length + '</span></div>' + (list.length ? list.map(rqCardHtml).join("") : '<div class="rq-none">' + none + '</div>') + '</section>'; };
    var f = !!(RQ.q.trim() || RQ.pf);   /* 검색 · 파트 칩으로 거른 결과가 0개인 줄 = 찾는 글이 없어요.(#594 ③) */
    return '<div class="rq-seg" role="group" aria-label="보기" data-col="' + (RQ.col === "done" ? "done" : "req") + '"><i class="rq-seg-i" aria-hidden="true"></i><button type="button" data-oa="rqcol" data-col="req" aria-pressed="' + (RQ.col !== "done") + '">요청<span class="n">' + A.length + '</span></button><button type="button" data-oa="rqcol" data-col="done" aria-pressed="' + (RQ.col === "done") + '">완료<span class="n">' + B.length + '</span></button></div>' +
      '<div class="rq-cols" data-col="' + (RQ.col === "done" ? "done" : "req") + '">' + col("", "요청", A, f ? "찾는 글이 없어요." : "아직 요청 글이 없어요.") + col(" rqd", "완료", B, f ? "찾는 글이 없어요." : "아직 완료한 요청이 없어요.") + '</div>';
  }
  function rqPfHtml() {
    if (!rqMe().all) return "";
    var cnt = {}, all = rqItems(); all.forEach(function (x) { cnt[x.part] = (cnt[x.part] || 0) + 1; });
    var names = PARTS.filter(function (p) { return cnt[p]; }).concat(Object.keys(cnt).filter(function (p) { return PARTS.indexOf(p) < 0; }));
    if (!names.length) return "";
    return '<div class="rq-pf" role="group" aria-label="파트"><button type="button" data-oa="rqpf" data-p="" aria-pressed="' + !RQ.pf + '">전체<span class="n">' + all.length + '</span></button>' +
      names.map(function (p) { return '<button type="button" data-oa="rqpf" data-p="' + esc(p) + '" aria-pressed="' + (RQ.pf === p) + '">' + esc(p) + '<span class="n">' + cnt[p] + '</span></button>'; }).join("") + '</div>';
  }
  function rqBarHtml() {
    var me = rqMe(), can = RQ.d && !me.ro && me.part;
    return '<div class="oa-tools rq-bar"><label class="ob-srch">' + svg(IC.srch, 18, 2.3) + '<input type="search" id="rqQ" placeholder="제목 · 작성자 검색" autocomplete="off" value="' + esc(RQ.q) + '" aria-label="제목 · 작성자 검색"></label><span class="sp"></span>' +
      (can ? '<button type="button" class="rq-new" data-oa="rqnew">' + svg(IC.plus, 18, 2.6) + '요청 남기기</button>' : '') + '</div>';
  }
  function reqHtml() {
    var D = RQ.d;
    if (D) return rqPfHtml() + rqColsHtml();
    if (RQ.err) return '<div class="oa-empty rq-fail"><b>' + (RQ.err === "unknown" ? "사번 목록 코드를 새 버전(v74)으로 배포해야 돼요" : "요청 글을 불러오지 못했어요.") + '</b>' + (RQ.err === "unknown" ? '' : '<button type="button" class="ob-btn ob-b2" data-oa="rqretry">다시 시도</button>') + '</div>';
    /* #594 ② 불러오는 중: 0.3초가 지나면 뼈대 카드(왼쪽 3 · 오른쪽 2 · 높이 172 · 줄 머리 자리 48 비움) */
    var sk = function (n) { var h = '<div class="rq-col"><i class="rq-skh"></i>'; for (var i = 0; i < n; i++) h += '<i class="rq-skc"></i>'; return h + '</div>'; };
    return '<p class="rq-vh" role="status">요청 글 불러오는 중…</p>' + (RQ.sk ? '<div class="rq-cols rq-skel" aria-hidden="true">' + sk(3) + sk(2) + '</div>' : '');
  }
  /* 업무요청 화면의 아래쪽(파트 고르기 · 두 줄)만 다시 그림 — 제목 · 탭 · 검색칸(한글을 치는 중일 수 있음)은 건드리지 않음 */
  /* opt.still = 움직임 없이 · opt.filter = 검색 · 파트 칩으로 거른 것(새로 보이는 카드는 8px 아래에서 0.22초 · 빠지는 카드는 바로) */
  function rqRepaint(opt) {
    opt = opt || {}; nbReq();
    var box = V && V.querySelector(".rq-wrap"), bar = V && V.querySelector(".rq-bar"); if (!box || !bar) { RQ.force = true; draw(); return; }
    var anim = !opt.still && !H.reduce && !!box.animate && !V.hidden, cols = box.querySelector(":scope > .rq-cols:not(.rq-skel)");
    /* 지워진 글(목록에 아예 없는 카드)은 먼저 0.97배로 옅어지고(0.16초) 그 뒤에 나머지를 옮김 — #594 ⑩ ⑬ */
    if (anim && cols && RQ.d && !opt._g) {
      var have = {}; rqItems().forEach(function (x) { have[x.id] = 1; });
      var gone = Array.prototype.filter.call(cols.querySelectorAll(".rq-c"), function (c) { return !have[c.getAttribute("data-id")] && c.offsetParent; });
      if (gone.length) {
        if (!RQ.goneT) {
          gone.forEach(function (c) { var o = getComputedStyle(c).opacity; rqStop(c); c.style.pointerEvents = "none"; c.animate([{ opacity: o, transform: "none" }, { opacity: 0, transform: "scale(.97)" }], { duration: 160, easing: "ease-in", fill: "forwards" }); });
          RQ.goneT = setTimeout(function () { RQ.goneT = 0; if (rqOn()) rqRepaint({ _g: 1 }); }, 160);
        }
        return;
      }
    }
    var old = null, oldN = null;
    if (anim && cols) {
      old = {}; Array.prototype.forEach.call(cols.querySelectorAll(".rq-c"), function (c) { if (!c.offsetParent) return; var r = c.getBoundingClientRect(); old[c.getAttribute("data-id")] = { l: r.left, t: r.top, col: rqColOf(c) }; });   /* 지금 보이는 자리(움직이던 중이면 그 자리) */
      oldN = Array.prototype.map.call(cols.querySelectorAll(".rq-colh .n"), function (n) { return n.textContent; });
    }
    var me = rqMe(), can = RQ.d && !me.ro && me.part, nb = bar.querySelector(".rq-new");
    if (can && !nb) { bar.insertAdjacentHTML("beforeend", '<button type="button" class="rq-new" data-oa="rqnew">' + svg(IC.plus, 18, 2.6) + '요청 남기기</button>'); rqUp(bar.querySelector(".rq-new"), 10, 320); } else if (!can && nb) nb.remove();
    box.className = "rq-wrap" + (rqPfHtml() ? " pf" : ""); rqPatch(box, reqHtml()); rqThumbs();
    if (old) rqFlip(box, old, oldN, opt); else Array.prototype.forEach.call(box.querySelectorAll(".rq-none"), function (n) { n._seen = 1; });
  }
  /* 다시 그린 뒤: 예전 자리 → 새 자리(#593 D E I). 줄을 옮긴 카드는 날아감 0.38초(다른 카드 위로) · 나머지 0.28초 · 새 카드는 14px 위에서 0.3초 · 줄 머리 숫자는 1.22배 → 1배 0.24초 · 비게 된 줄의 빈 상자는 8px 아래에서 0.22초 */
  function rqFlip(box, old, oldN, opt) {
    var cols = box.querySelector(":scope > .rq-cols:not(.rq-skel)"); if (!cols) return;
    var fly = false, vh = innerHeight;
    Array.prototype.forEach.call(cols.querySelectorAll(".rq-c"), function (c) {
      if (!c.offsetParent) return;
      var id = c.getAttribute("data-id"), o = old[id]; rqStop(c); c.classList.remove("rq-fly");
      var r = c.getBoundingClientRect(), col = rqColOf(c);
      if (o) {
        var dx = o.l - r.left, dy = o.t - r.top; if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return;
        var kf = [{ transform: "translate(" + dx + "px," + dy + "px)" }, { transform: "none" }];
        if (o.col !== col) { fly = true; c.classList.add("rq-fly"); var a = c.animate(kf, { duration: 380, easing: RQ_EZ }); a.onfinish = a.oncancel = function () { c.classList.remove("rq-fly"); }; }
        else c.animate(kf, { duration: 280, easing: RQ_EZ });
      } else if (r.top <= vh) { if (opt.filter) rqUp(c, 8, 220); else rqAn(c, [{ opacity: 0, transform: "translateY(-14px)" }, { opacity: 1, transform: "none" }], 300); }
    });
    Array.prototype.forEach.call(cols.querySelectorAll(".rq-colh .n"), function (n, k) { if (oldN && oldN[k] != null && oldN[k] !== n.textContent) rqBump(n); });
    Array.prototype.forEach.call(cols.querySelectorAll(".rq-none"), function (n) { if (!n._seen) { n._seen = 1; if (n.offsetParent) rqUp(n, 8, 220); } });
    if (fly) { var mine = RQ.mvP = new Promise(function (ok) { setTimeout(function () { if (RQ.mvP === mine) RQ.mvP = null; ok(); }, 400); }); }   /* 날아가는 동안 온 창구 답은 끝난 뒤에 반영(rqSettled) */
  }
  /* 바뀐 것만 바꿈 — 그대로인 카드는 같은 요소를 그대로 둠(다시 만들면 마우스를 올린 카드가 2px 튀고 작은 사진이 깜빡임 · #575) */
  function rqColOf(c) { return Array.prototype.indexOf.call(c.parentNode.parentNode.children, c.parentNode); }   /* 카드가 몇째 줄에 있나(업무요청 2줄 · 검수 3줄) */
  function rqPatch(box, html) {
    var tmp = d.createElement("div"); tmp.innerHTML = html;
    var a = box.querySelector(":scope > .rq-cols:not(.rq-skel)"), b = tmp.querySelector(":scope > .rq-cols:not(.rq-skel)");
    Array.prototype.forEach.call(tmp.querySelectorAll(".rq-c"), function (c) { c._h = c.outerHTML; });
    if (!a || !b) { while (box.firstChild) box.removeChild(box.firstChild); while (tmp.firstChild) box.appendChild(tmp.firstChild); return; }
    /* 두 줄 위의 것(파트 고르기 · 좁은 화면 고르기): 버튼이 같으면 그 자리에서 눌림 · 숫자만 바꿈(색 0.16초 · 고른 판이 미끄러짐) · 다르면 그 요소만 바꿈 */
    var top = function (sel) {
      var o = box.querySelector(":scope > " + sel), n = tmp.querySelector(":scope > " + sel);
      if (o && n) {
        var ob = o.querySelectorAll("button"), nb = n.querySelectorAll("button"), key = function (z) { return z.getAttribute("data-p") || z.getAttribute("data-col") || ""; };
        if (ob.length === nb.length && Array.prototype.every.call(ob, function (z, i) { return key(z) === key(nb[i]); })) {
          Array.prototype.forEach.call(ob, function (z, i) { z.setAttribute("aria-pressed", nb[i].getAttribute("aria-pressed")); var x = z.querySelector(".n"), y = nb[i].querySelector(".n"); if (x && y && x.textContent !== y.textContent) { x.textContent = y.textContent; if (sel === ".rq-seg") rqBump(x); } });
          if (n.hasAttribute("data-col")) o.setAttribute("data-col", n.getAttribute("data-col"));
        } else { var f = d.activeElement && o.contains(d.activeElement); o.replaceWith(n); if (f) { var z = n.querySelector('[aria-pressed="true"]'); if (z) z.focus({ preventScroll: true }); } }
      } else if (o) o.remove(); else if (n) box.insertBefore(n, a);
    };
    top(".rq-pf"); top(".rq-seg"); if (box.querySelector(":scope > .rq-pf") && box.querySelector(":scope > .rq-seg")) box.insertBefore(box.querySelector(":scope > .rq-pf"), box.querySelector(":scope > .rq-seg"));
    a.setAttribute("data-col", b.getAttribute("data-col"));
    var pool = {}; Array.prototype.forEach.call(a.querySelectorAll(".rq-c"), function (c) { pool[c.getAttribute("data-id")] = c; });
    for (var k = 0; k < a.children.length && k < b.children.length; k++) {
      var ca = a.children[k], cb = b.children[k]; ca.setAttribute("data-n", cb.getAttribute("data-n"));
      var ha = ca.querySelector(".rq-colh .n"), hb = cb.querySelector(".rq-colh .n"); if (ha.textContent !== hb.textContent) ha.textContent = hb.textContent;
      var fin = Array.prototype.slice.call(cb.children, 1).map(function (n) {
        var id = n.getAttribute("data-id"), o = id && pool[id]; if (o && o._h === n._h) return o;
        if (!id) { var e = ca.querySelector(":scope > .rq-none"); if (e && e.textContent === n.textContent) return e; }   /* 빈 줄 상자 */
        return n;
      });
      var cur = ca.children[1] || null;
      fin.forEach(function (u) { if (u === cur) cur = cur.nextSibling; else ca.insertBefore(u, cur); });   /* 자리가 같은 요소는 건드리지 않음 */
      while (cur) { var nx = cur.nextSibling; ca.removeChild(cur); cur = nx; }
    }
  }
  /* 카드의 작은 사진: 받아 둔 것은 바로 · 없는 것은 한 번에 묶어 창구에 */
  function rqThumbs() {
    var need = [];
    Array.prototype.forEach.call(V.querySelectorAll("img[data-rqth]"), function (im) { var id = im.getAttribute("data-rqth"); if (RQ.TH[id]) { im.src = RQ.TH[id]; im.classList.add("on"); } else if (need.indexOf(id) < 0) need.push(id); });
    if (!need.length || RQ.thP) return;
    RQ.thP = H.gate("reqThumbs", { ids: need.slice(0, 90) }).then(function (r) { RQ.thP = null; var got = (r && r.ok && r.thumbs) || {}; need.forEach(function (id) { RQ.TH[id] = got[id] ? "data:image/jpeg;base64," + got[id] : RQ.TH[id] || "data:,"; }); if (V && !V.hidden && (ST.tab === "req" || ST.tab === "rev")) rqThumbs(); }, function () { RQ.thP = null; });
  }
  /* 사진 원본: 번호 → 주소(blob:). 같은 사진은 한 번만 받음 */
  function rqImgUrl(id) {
    var c = RQ.IM[id]; if (c) return c.P;
    c = RQ.IM[id] = { P: null };
    c.P = H.gate("reqImg", { id: id }).then(function (r) {
      if (!r || !r.ok || !r.data) throw new Error("none");
      var bin = atob(r.data), n = bin.length, u8 = new Uint8Array(n); for (var i = 0; i < n; i++) u8[i] = bin.charCodeAt(i);
      return (c.url = URL.createObjectURL(new Blob([u8], { type: "image/jpeg" })));
    });
    c.P.catch(function () { delete RQ.IM[id]; });
    return c.P;
  }
  function rqImgFill(root) {
    Array.prototype.forEach.call(root.querySelectorAll("img[data-rqimg]"), function (im) {
      if (im.getAttribute("src")) return;
      rqImgUrl(im.getAttribute("data-rqimg")).then(function (u) { im.onload = function () { im.classList.add("on"); }; im.src = u; }, function () {});
    });
  }
  function rqImSrc(id) { var c = RQ.IM[id]; return c && c.url ? ' class="on" src="' + c.url + '"' : ' data-rqimg="' + esc(id) + '"'; }   /* 받아 둔 사진은 바로(다시 그릴 때 깜빡이지 않게) */
  function rqImStyle(g) { var W = g.w || 0, Hh = g.h || 0; return W && Hh ? ' style="width:' + (g.dw || Math.min(360, W)) + 'px;aspect-ratio:' + W + '/' + Hh + '"' : g.dw ? ' style="width:' + g.dw + 'px"' : ''; }   /* #595 ⑤ 저장한 폭으로(없는 예전 글은 360 · 본문 폭보다 넓으면 본문 폭까지 = CSS max-width) */
  function rqBodyHtml(body) {
    var S = rqSegs(body);
    return S.map(function (g, i) { return g.img ? '<span class="rq-im" data-rq="zoom"' + rqImStyle(g) + '><img alt="본문 사진"' + rqImSrc(g.img) + '></span>' : esc(g.t.replace(i ? /^\n/ : /^$/, "").replace(i < S.length - 1 ? /\n$/ : /^$/, "")); }).join("");   /* 사진은 한 줄을 차지하니 그 앞뒤 줄바꿈 하나는 뺌 */
  }
  function rqSettled() { return RQ.mvP || Promise.resolve(); }
  /* 보내는 차례를 지킴(앞 요청의 답이 온 뒤에 다음 것을 보냄 — 스위치를 빠르게 여러 번 눌러도 마지막에 누른 상태로 끝남) · 마지막 답만 화면에 반영 */
  function rqSend(act, body, fail) {
    var my = RQ.sq = (RQ.sq || 0) + 1, who0 = RQ.who;
    var p = (RQ.chain || Promise.resolve()).then(function () { return H.gate(act, body); }).then(function (r) {
      if (!r || !r.ok) throw new Error((r && r.error) || "fail");
      return rqSettled().then(function () { if (my === RQ.sq && who0 === RQ.who) { rqTake(r); if (V && !V.hidden && ST.tab === "req") rqRepaint(); if (RQ.view) rqViewPaint(); } return r; });
    });
    RQ.chain = p.catch(function () {});
    return p.catch(function (e) { return rqSettled().then(function () { if (who0 === RQ.who) { H.toast(fail || "바꾸지 못했어요. 다시 시도해 주세요."); RQ.P = null; reqLoad(true).then(function () { if (RQ.view) rqViewPaint(); }); } throw e; }); });
  }
  function rqSetDone(id, to) {
    var x = rqItem(id), me = rqMe(); if (!x || !me.adm || !!x.done === !!to) return;
    /* 누르면 바로 바뀜(창구 답을 기다리지 않음): 창(머리 딱지 · 기록 · 스위치) · 뒤 카드 모두 곧바로 */
    if (to) { var at = rqNowAt(); x.log.push({ k: "done", at: at, by: me.name, rank: me.rank, body: "", mine: false }); x.done = at; x.log.forEach(function (e) { e.mine = false; }); x.lr = RQ.lr = Math.max(RQ.lr || 0, 1e9) + 1; }   /* 방금 완료한 것이 맨 위(창구 답이 와도 같은 차례) */
    else { x.log.pop(); x.done = ""; }
    x.canMore = !!x.done && !me.ro && !!me.part && me.part === x.part;
    if (RQ.view === id) rqViewPaint();
    rqRepaint();   /* 뒤 카드: 줄을 옮겨 날아감(#593 D) */
    rqSend("reqState", { id: id, done: !!to }, "바꾸지 못했어요. 다시 시도해 주세요.").catch(function () {});
  }
  /* ---- 창 ---- */
  function rqOv() {
    if (RQ.ov) return RQ.ov;
    var o = RQ.ov = d.createElement("div"); o.className = "rq-ov"; o.hidden = true; o.innerHTML = '<i class="rq-gap" aria-hidden="true"></i>';
    d.body.appendChild(o);
    o.addEventListener("mousedown", function (e) { o._down = e.target === o || e.target.classList.contains("rq-gap"); });
    o.addEventListener("click", function (e) {
      if (RQ.closing) return;
      if ((e.target === o || e.target.classList.contains("rq-gap")) && o._down) { rqEscape(); return; }   /* 바깥을 눌렀을 때만(창 안에서 끌다 밖에서 뗀 것은 아님) */
      var v = e.target.closest ? e.target.closest("[data-rv]") : null; if (v && o.contains(v)) { rvAct(v.getAttribute("data-rv"), v, e); return; }   /* #596 검수 창 버튼 */
      var b = e.target.closest ? e.target.closest("[data-rq]") : null; if (b && o.contains(b)) rqAct(b.getAttribute("data-rq"), b, e);
    });
    d.addEventListener("keydown", function (e) {
      if (!RQ.ov || RQ.ov.hidden) return;
      var cm = d.getElementById("modal"); if (cm && !cm.hidden) return;   /* 확인 창이 떠 있으면 그 창이 받음 */
      if (e.key === "Escape") { e.preventDefault(); rqEscape(); return; }
      if (e.key === "Tab") { var sh = RQ.ov.querySelector(".rq-sheet:not([hidden]):not(.rq-bye)"); if (!sh) return; var fs = Array.prototype.filter.call(sh.querySelectorAll('button:not([disabled]), input, [contenteditable="true"]'), function (n) { return n.offsetParent; }); if (!fs.length) return; var a = fs[0], z = fs[fs.length - 1]; if (!sh.contains(d.activeElement)) { e.preventDefault(); a.focus(); } else if (e.shiftKey && d.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && d.activeElement === z) { e.preventDefault(); a.focus(); } }
    });
    return o;
  }
  /* 창을 보일지: 업무요청 화면을 보고 있을 때만(다른 메뉴 · 업무 목록 탭에 가 있는 동안은 숨겨 두고 쓰던 글은 그대로) */
  function rqVS() { return RQ.ov ? RQ.ov.querySelector(".rq-view:not(.rq-bye)") : null; }   /* 글 보기 창(닫히는 중인 것은 뺌) */
  function rqOvSync() {
    var o = RQ.ov; if (!o) return;
    var here = (ST.tab === "req" || ST.tab === "rev") && V && !V.hidden && !(w.OBEdit && w.OBEdit.isOpen());
    if (!here && RQ.outFin) RQ.outFin();
    var on = !!((ST.tab === "rev" ? (RV.view || RV.w) : (RQ.view || RQ.w)) || RQ.closing) && here;   /* 업무요청 창은 업무요청 탭에서만 · 검수 창은 검수 탭에서만 보임(다른 탭에 가 있는 동안은 숨겨 둠) */
    o.setAttribute("data-tab", ST.tab === "rev" ? "rev" : "req");
    if (o.hidden === !on) return;
    o.hidden = !on; d.body.classList.toggle("rq-open", on);
    if (!on) { rqZoomClose(true); rqStop(o); o.style.pointerEvents = ""; }
  }
  /* #593 C 창 열기: 뒤 어둠 옅음 → 또렷 0.18초 + 창이 14px 아래 · 0.985배에서 제자리로 0.26초(980px 이하는 화면 아래에서 올라옴 0.3초 — #594 ⑭) */
  function rqSheetIn(sh) { if (!sh) return; rqStop(sh); if (rqNarrow()) rqAn(sh, [{ transform: "translateY(100%)" }, { transform: "none" }], 300); else rqAn(sh, [{ opacity: 0, transform: "translateY(14px) scale(.985)" }, { opacity: 1, transform: "none" }], 260); }
  function rqDim(on) {
    var o = RQ.ov; if (!o || !o.animate || H.reduce) return;
    var cur = getComputedStyle(o).backgroundColor; rqStop(o); var full = getComputedStyle(o).backgroundColor, zero = "rgba(18,18,26,0)";
    if (on) o.animate([{ backgroundColor: zero }, { backgroundColor: full }], { duration: 180, easing: "ease" });
    else o.animate([{ backgroundColor: cur }, { backgroundColor: zero }], { duration: 160, easing: "ease", fill: "forwards" });
  }
  /* 창 닫기: 창이 8px 아래 · 0.99배로 옅어짐 0.16초(ease-in · 좁은 화면은 아래로 0.2초) + (남는 창이 없으면) 어둠 0.16초 → 끝난 뒤에 치움 */
  function rqSheetOut(sh, last, after) {
    if (RQ.outFin) RQ.outFin();
    if (!sh) { rqOvSync(); if (after) after(); return; }
    sh.classList.add("rq-bye");
    if (H.reduce || !sh.animate || !RQ.ov || RQ.ov.hidden) { sh.remove(); rqOvSync(); if (after) after(); return; }
    var fin = function () { if (RQ.outFin !== fin) return; RQ.outFin = null; RQ.closing = 0; sh.remove(); if (last && RQ.ov) { rqStop(RQ.ov); RQ.ov.style.pointerEvents = ""; } rqOvSync(); if (after) after(); };
    RQ.closing = 1; RQ.outFin = fin; sh.style.pointerEvents = "none"; if (last) { RQ.ov.style.pointerEvents = "none"; rqDim(false); }
    var nar = rqNarrow(), cs = getComputedStyle(sh), o0 = cs.opacity, t0 = cs.transform; rqStop(sh);
    var a = sh.animate(nar ? [{ transform: t0 }, { transform: "translateY(100%)" }] : [{ opacity: o0, transform: t0 }, { opacity: 0, transform: "translateY(8px) scale(.99)" }], { duration: nar ? 200 : 160, easing: "ease-in", fill: "forwards" });
    a.onfinish = fin; setTimeout(fin, nar ? 280 : 240);
  }
  /* 창 바꾸기(#594 ⑥ 글 보기 → 수정 · 수정 취소 → 글 보기): 나가는 창이 6px 위로 옅어짐 0.12초 → 같은 자리에 들어오는 창(뒤 어둠은 그대로) */
  function rqSwap(out, then) {
    if (!out || H.reduce || !out.animate) { then(); return; }
    var done = false, nx = function () { if (done) return; done = true; rqStop(out); out.style.pointerEvents = ""; then(); };
    out.style.pointerEvents = "none"; rqStop(out);
    out.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-6px)" }], { duration: 120, easing: "ease-in", fill: "forwards" }).onfinish = nx; setTimeout(nx, 200);
  }
  function rqEscape() {
    if (RQ.drag) { RQ.drag(); return; }   /* #595 ③ 끄는 중 Esc = 원래 자리로 */
    if (rqZoomClose()) return;
    if (edDesel()) return;   /* #595 ② 고른 사진이 있으면 창을 닫지 않고 고르기만 풂 */
    if (RQ.closing) return;
    if (ST.tab === "rev") { rvEscape(); return; }
    if (RQ.w) { rqWriteClose(); return; }
    if (RQ.cmp) { rqCmpClose(); return; }
    rqViewClose();
  }
  /* ---- 글 보기 창 ---- */
  function rqViewOpen(id, from) {
    var x = rqItem(id); if (!x) return;
    if (RQ.outFin) RQ.outFin();
    var o = rqOv(), was = !o.hidden; RQ.view = id; RQ.cmp = null; RQ.back = from || d.activeElement;
    var old = rqVS(); if (old) old.remove();
    var sh = d.createElement("section"); sh.className = "rq-sheet rq-view"; sh.setAttribute("role", "dialog"); sh.setAttribute("aria-modal", "true"); sh.setAttribute("aria-labelledby", "rqVT"); sh.tabIndex = -1;
    o.appendChild(sh); rqViewPaint(); rqOvSync();
    if (!was) rqDim(true); rqSheetIn(sh); sh.focus({ preventScroll: true });
  }
  function rqViewClose(silent) {
    if (!RQ.view) return;
    RQ.view = ""; RQ.cmp = null; var sh = rqVS(), b = RQ.back; RQ.back = null;
    if (silent) { if (sh) sh.remove(); rqOvSync(); return; }
    rqSheetOut(sh, !RQ.w);
    if (b && b.focus && d.contains(b)) b.focus({ preventScroll: true });
  }
  function rqViewPaint() {
    var sh = rqVS(), x = rqItem(RQ.view); if (!sh) return; if (!x) { rqViewClose(true); return; }
    var me = rqMe(), m = rqMoreOf(x), top = sh.scrollTop, cmp = RQ.cmp && RQ.cmp.el;
    var log = x.log.map(function (e, i) {
      if (e.k === "done") return '<div class="rq-ev">' + svg(RQ_CK, 14, 3) + '완료<i>' + esc(rqDay(e.at)) + ' · ' + esc(e.by) + '</i></div>';
      return '<div class="rq-more"><div class="rq-more-h"><span class="rq-mt">보완요청</span>' + rqWho(e.by, e.rank) + '<span class="rq-dot"></span><span class="rq-tm">' + esc(rqDay(e.at)) + '</span><span class="sp"></span>' +
        (e.mine && i === x.log.length - 1 && !x.done ? '<button type="button" class="rq-md" data-rq="moredel">삭제</button>' : '') + '</div><div class="rq-more-b">' + rqBodyHtml(e.body) + '</div></div>';
    }).join("");
    var L = (x.mine && !x.done ? '<button type="button" class="ob-btn ob-b2" data-rq="edit">수정</button>' : '') + (x.mine ? '<button type="button" class="ob-btn ob-b2 del" data-rq="del">삭제</button>' : '');
    var R = (me.rev && !x.done ? '<button type="button" class="ob-btn ob-b2 rvb" data-rq="rvw">' + svg(RV_BX, 14, 2.4) + '<span>' + (x.rv ? "개발 요청 보기" : "개발 요청") + '</span></button>' : '') +   /* #596 ⑩ */
      (x.done && x.canMore ? '<button type="button" class="ob-btn ob-b2" data-rq="more">보완요청</button>' : '') +
      (me.adm ? '<span class="swl" id="rqSwL">상태</span><span class="rq-sw" role="group" aria-labelledby="rqSwL" data-done="' + (x.done ? 1 : 0) + '"><i class="rq-sw-i" aria-hidden="true"></i><button type="button" data-rq="state" data-s="req" aria-pressed="' + !x.done + '">요청</button><button type="button" data-rq="state" data-s="done" aria-pressed="' + !!x.done + '">' + svg(RQ_CK, 14, 3) + '완료</button></span>' : '');
    sh.setAttribute("data-id", x.id);
    var html = '<div class="rq-sh">' + (me.all ? '<span class="rq-pt">' + esc(x.part) + '</span>' : '') + (m ? '<span class="rq-mt">보완요청</span>' : x.done ? '<span class="rq-st rqd">완료 ' + esc(rqDay(x.done)) + '</span>' : '<span class="rq-st">요청</span>') +
      '<span class="sp"></span><button type="button" class="rq-x" data-rq="close" aria-label="닫기">' + svg(IC.x, 18, 2.4) + '</button></div>' +
      '<h2 class="rq-sht" id="rqVT">' + esc(x.title) + '</h2><div class="rq-shm">' + rqWho(x.by, x.rank) + '<span class="rq-dot"></span><span class="rq-tm">' + esc(rqDay(x.at)) + '</span></div>' +
      '<div class="rq-shb"><div class="rq-org">' + rqBodyHtml(x.body) + '</div>' + log + '</div>' +
      (cmp ? '' : (L || R ? '<div class="rq-shf">' + L + '<span class="sp"></span>' + R + '</div>' : ''));
    if (sh._h === html && !!cmp === !!sh.querySelector(".rq-cmp")) return;   /* 바뀐 것이 없으면 그대로(사진 · 초점이 안 깜빡임) */
    var fa = d.activeElement && sh.contains(d.activeElement) && !(cmp && cmp.contains(d.activeElement)) ? d.activeElement.getAttribute("data-rq") : "", fs = fa === "state" ? d.activeElement.getAttribute("data-s") : "";
    if (cmp && cmp.parentNode === sh) sh.removeChild(cmp);
    /* 스위치 판 · 글자색: 다시 그리기 전 모습을 적어 둠(다시 그린 뒤 거기서 이어감 — #593 F) */
    var pl0 = sh.querySelector(".rq-sw-i"), plx = pl0 ? pl0.getBoundingClientRect().left : null, plc = pl0 ? getComputedStyle(pl0).backgroundColor : "", bc = {};
    Array.prototype.forEach.call(sh.querySelectorAll(".rq-sw button"), function (z) { bc[z.getAttribute("data-s")] = getComputedStyle(z).color; });
    var p0 = sh._sig, p1 = { done: !!x.done, more: !!m, n: x.log.length, cmp: !!cmp }; sh._sig = p1;
    sh._h = html; sh.innerHTML = html;
    if (p0 && !H.reduce) {
      if (p0.done !== p1.done || p0.more !== p1.more) rqBump(sh.querySelector(".rq-sh .rq-st, .rq-sh .rq-mt"));   /* 머리 줄 상태 딱지 1.22배 → 1배 0.24초 */
      if (p1.n > p0.n) { var lastE = sh.querySelector(".rq-shb > :last-child"); if (lastE && lastE.classList.contains("rq-more")) rqUp(lastE, 10, 260); else if (lastE && lastE.classList.contains("rq-ev")) rqUp(lastE, 6, 220); }   /* 새 보완요청 상자 10px 아래에서 0.26초 · 새 완료 줄 6px 아래에서 0.22초 */
      if (p0.cmp && !p1.cmp) rqUp(sh.querySelector(".rq-shf"), 6, 200);   /* 쓰는 칸이 닫히고 버튼 줄이 6px 아래에서 0.2초 */
      var pl = sh.querySelector(".rq-sw-i");
      if (pl && plx != null && p0.done !== p1.done && pl.animate) {   /* 고른 판(84 × 36)이 옆 칸으로 0.22초 + 판 색 · 글자 색 0.22초 */
        pl.animate([{ transform: "translateX(" + (plx - pl.getBoundingClientRect().left) + "px)", backgroundColor: plc }, { transform: "none", backgroundColor: getComputedStyle(pl).backgroundColor }], { duration: 220, easing: RQ_EZ });
        Array.prototype.forEach.call(sh.querySelectorAll(".rq-sw button"), function (z) { var c0 = bc[z.getAttribute("data-s")]; if (c0) z.animate([{ color: c0 }, { color: getComputedStyle(z).color }], { duration: 220, easing: "ease" }); });
      }
    }
    if (fa) { var fb = sh.querySelector('[data-rq="' + fa + '"]' + (fs ? '[data-s="' + fs + '"]' : '')); if (fb) fb.focus({ preventScroll: true }); else sh.focus({ preventScroll: true }); }
    if (cmp) { if (x.done && x.canMore) sh.appendChild(cmp); else RQ.cmp = null; }
    rqImgFill(sh); sh.scrollTop = top;
  }
  /* ---- #595 쓰는 칸 사진: 고르기 · 옮기기 · 크기 ----
     고르기 = 한 번 누름(테두리 2px + 오른쪽 아래 손잡이) · 다른 곳 · Esc로 풀림 · Delete · Backspace로 빼기.
     옮기기 = 누른 채 5px 넘게 끌면 진짜 사진이 1.03배로 떠서 손을 따라오고, 원래 자리에는 빈 자리(.rq-slot)만 남음. 빈 자리는 사진 위끝과 가장 가까운 '줄 사이'로 바로 옮겨 감
       (맨 위 · 줄바꿈 뒤 · 다른 사진의 위 · 아래 · 맨 아래 — 한 문단이 접힌 가운데에는 안 들어감). 놓으면 0.2초에 그 자리로. 글자는 한 글자도 안 바뀜(사진이 빠진 자리의 두 줄이 붙지 않게 줄바꿈을 둠).
     크기 = 손잡이를 끌면 비율 그대로 폭이 손을 따라 바뀜(120 ~ 칸 안쪽 폭 · 오른쪽 끝 8px 안이면 끝에 붙음) · 끄는 동안 크기 딱지 */
  function edDef() { return 360; }   /* #601 ⑥ 쓰는 칸에 처음 놓이는 폭 = 어느 화면에서나 360으로 저장 — 칸이 좁으면 CSS(max-width)가 보이는 폭만 칸까지 줄임(휴대폰에서 넣은 사진이 PC에서 작아지지 않게) */
  function edDw(g) { var df = edDef(); return g.dw || Math.min(df, g.w || df); }
  function edImIn() { return '<button type="button" class="x" contenteditable="false" data-rq="imgx" aria-label="사진 빼기" title="사진 빼기">' + svg(IC.x, 14, 2.8) + '</button><i class="rh" contenteditable="false" aria-hidden="true"></i><span class="rq-sz" contenteditable="false" aria-hidden="true"></span>'; }
  function edDesel() { var s = d.querySelector(".rq-ed .rq-im.rq-sel"); if (s) s.classList.remove("rq-sel"); return !!s; }
  function edSel(sp, ed) {
    if (sp.classList.contains("rq-sel")) return; edDesel(); sp.classList.add("rq-sel");
    rqAn(sp.querySelector(".rh"), [{ transform: "scale(.5)" }, { transform: "none" }], 160);
    try { ed.focus({ preventScroll: true }); var s = w.getSelection(); if (s) s.removeAllRanges(); } catch (e) {}   /* 글쇠(Delete)를 이 칸이 받게 · 커서는 치움 */
    if (!RQ.selOn) { RQ.selOn = true; d.addEventListener("pointerdown", function (e) { var s2 = d.querySelector(".rq-ed .rq-im.rq-sel"); if (s2 && !(e.target && e.target.closest && e.target.closest(".rq-im") === s2)) s2.classList.remove("rq-sel"); }, true); }
  }
  function edInW(ed) { var cs = getComputedStyle(ed); return Math.max(120, Math.floor(ed.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight))); }
  function edResize(box, sp, e) {
    var ed = box.querySelector(".rq-ed"), x0 = e.clientX, w0 = sp.getBoundingClientRect().width, W = +sp.getAttribute("data-w") || 0, Hh = +sp.getAttribute("data-h") || 0, lb = sp.querySelector(".rq-sz"), mx = edInW(ed), moved = false;
    var mv = function (ev) {
      var v = Math.max(120, Math.min(mx, w0 + ev.clientX - x0)); if (mx - v <= 8) v = mx; v = Math.round(v);
      if (!moved) { moved = true; sp.classList.add("rsz"); rqStop(lb); rqAn(lb, [{ opacity: 0 }, { opacity: 1 }], 120, 0, "ease"); }
      sp.style.width = v + "px"; sp.setAttribute("data-dw", v);
      if (lb) lb.textContent = v + " × " + (W && Hh ? Math.round(v * Hh / W) : Math.round(sp.getBoundingClientRect().height));
    };
    var up = function () {
      w.removeEventListener("pointermove", mv, true); w.removeEventListener("pointerup", up, true); w.removeEventListener("pointercancel", up, true);
      if (!moved) return;
      var end = function () { sp.classList.remove("rsz"); rqStop(lb); }, a = rqAn(lb, [{ opacity: 1 }, { opacity: 0 }], 200, 0, "ease", "forwards"); if (a) { a.onfinish = end; setTimeout(end, 280); } else end();
      if (box._sync) box._sync();
    };
    w.addEventListener("pointermove", mv, true); w.addEventListener("pointerup", up, true); w.addEventListener("pointercancel", up, true);
  }
  function edGrab(box, sp, e) {
    var ed = box.querySelector(".rq-ed"), sc = box.closest ? box.closest(".rq-sheet") : null, x0 = e.clientX, y0 = e.clientY, lx = x0, ly = y0;
    var on = false, done = false, slot = null, mark = null, tmp = null, sep = false, r0 = null, t0 = 0, raf = 0, scY = 0;
    var skip = function (x) { while (x && (x === slot || x === mark || x === tmp)) x = x.nextSibling; return x || null; };
    var endsLine = function (n) { return !n || (n.nodeType === 1 ? true : /\n$/.test(n.nodeValue) || !n.nodeValue); }, startsLine = function (n) { return !n || (n.nodeType === 1 ? true : /^\n/.test(n.nodeValue) || !n.nodeValue); };
    /* 들어갈 수 있는 자리들: { n: 그 앞에 넣을 노드(null = 맨 끝), o: 글 조각 안이면 몇 글자 뒤 } */
    var cands = function () {
      var out = [], add = function (n, o) { if (!o) n = skip(n); else if (o >= n.nodeValue.length) { n = skip(n.nextSibling); o = 0; } if (!out.some(function (p) { return p.n === n && p.o === (o || 0); })) out.push({ n: n, o: o || 0 }); };
      add(ed.firstChild, 0);
      for (var n = ed.firstChild; n; n = n.nextSibling) {
        if (n === slot || n === mark) continue;
        if (n.nodeType === 3) { var v = n.nodeValue, i = -1; while ((i = v.indexOf("\n", i + 1)) > -1) add(n, i + 1); }
        else if (n.tagName === "BR") add(n.nextSibling, 0);
        else if (n.classList.contains("rq-im") && !n.classList.contains("out")) { add(n, 0); add(n.nextSibling, 0); }
      }
      add(mark.nextSibling, 0); add(null, 0);
      return out;
    };
    var yOf = function (p) {
      var er = ed.getBoundingClientRect(), n = p.n, r, c;
      if (!n) { n = ed.lastChild; while (n && (n === slot || n === mark || (n.nodeType === 3 && !n.nodeValue))) n = n.previousSibling; if (!n) return er.top; if (n.nodeType === 1) return n.getBoundingClientRect().bottom; r = d.createRange(); r.selectNodeContents(n); c = r.getClientRects(); return c.length ? c[c.length - 1].bottom : er.top; }
      if (n.nodeType === 1) return n.getBoundingClientRect().top;
      r = d.createRange(); r.setStart(n, p.o); r.setEnd(n, Math.min(n.nodeValue.length, p.o + 1)); c = r.getClientRects(); if (c.length) return c[0].top;
      r.setStart(n, Math.max(0, p.o - 1)); r.setEnd(n, p.o); c = r.getClientRects(); return c.length ? c[c.length - 1].bottom : er.top;
    };
    var isHome = function (p) { if (p.o) return false; var q = p.n ? p.n.previousSibling : ed.lastChild; while (q && (q === slot || q === tmp)) q = q.previousSibling; return q === mark; };
    var put = function (p) {
      if (isHome(p)) { if (tmp) { tmp.remove(); tmp = null; } ed.insertBefore(slot, mark); return; }
      if (sep && !tmp) { tmp = d.createElement("br"); ed.insertBefore(tmp, mark); }   /* 사진이 빠진 자리의 앞뒤 글이 한 줄로 붙지 않게 */
      var n = p.n; if (p.o && n) n = n.splitText(p.o);
      ed.insertBefore(slot, n);
    };
    var place = function (home) {   /* 빈 자리를 사진 위끝과 가장 가까운 줄 사이로(지금 보이는 자리 기준 — 놓였을 때 모습 그대로) */
      raf = 0; if (!on || done) return;
      var C = cands(), ty = r0.top + (ly - y0), best = -1, bd = 1e9, st = slot.getBoundingClientRect().top;
      C.forEach(function (p, i) {
        var q = p.n ? p.n.previousSibling : ed.lastChild; while (q && (q === mark || q === tmp)) q = q.previousSibling; p.at = !p.o && q === slot;   /* 지금 빈 자리가 있는 곳 */
        if (home) { if (best < 0 && isHome(p)) best = i; return; }
        var dd = Math.abs((p.at ? st : yOf(p)) - ty); if (dd < bd) { bd = dd; best = i; }
      });
      if (best < 0 || C[best].at) return;
      put(C[best]); rqStop(slot); rqAn(slot, [{ opacity: 0 }, { opacity: 1 }], 120, 0, "ease");   /* 자리는 바로 · 옅음 → 또렷 0.12초 */
    };
    var paint = function () {
      var k = H.reduce ? 1 : Math.min(1, (performance.now() - t0) / 140), s = 1 + 0.03 * (1 - Math.pow(1 - k, 3));
      sp.style.transform = "translate(" + (lx - x0) + "px," + (ly - y0) + "px) scale(" + s + ")";
    };
    var tick = function () {   /* 칸 위아래 끝 40px 안에서는 창 안 스크롤이 따라감 */
      scY = 0; if (!on || done) return; paint();
      if (sc) { var sr = sc.getBoundingClientRect(), v = ly < sr.top + 40 ? -Math.ceil((sr.top + 40 - ly) / 4) : ly > sr.bottom - 40 ? Math.ceil((ly - (sr.bottom - 40)) / 4) : 0; if (v) { var b = sc.scrollTop; sc.scrollTop = b + Math.max(-14, Math.min(14, v)); if (sc.scrollTop !== b) { place(); } } }
      scY = w.requestAnimationFrame(tick);
    };
    var start = function () {
      on = true; RQ.drag = cancel; r0 = sp.getBoundingClientRect(); t0 = performance.now();
      var hp = sp.previousSibling, hn = sp.nextSibling; sep = !endsLine(hp) && !startsLine(hn);
      mark = d.createElement("i"); mark.className = "rq-home"; mark.hidden = true; ed.insertBefore(mark, sp);
      slot = d.createElement("span"); slot.className = "rq-slot"; slot.contentEditable = "false"; slot.style.width = Math.round(r0.width) + "px"; slot.style.height = Math.round(r0.height) + "px"; ed.insertBefore(slot, mark);
      sp.classList.add("fly"); sp.style.left = r0.left + "px"; sp.style.top = r0.top + "px"; sp.style.width = r0.width + "px"; sp.style.height = r0.height + "px"; (RQ.ov || d.body).appendChild(sp);
      ed.classList.add("mv"); rqAn(slot, [{ opacity: 0 }, { opacity: 1 }], 120, 0, "ease"); paint(); scY = w.requestAnimationFrame(tick);
    };
    var finish = function (home) {
      if (done) return; done = true; RQ.drag = null;
      w.removeEventListener("pointermove", mv, true); w.removeEventListener("pointerup", up, true); w.removeEventListener("pointercancel", cancel, true);
      if (raf) w.cancelAnimationFrame(raf); if (scY) w.cancelAnimationFrame(scY);
      if (!on) return;
      if (home) { on = true; done = false; place(true); done = true; }
      var cur = sp.getBoundingClientRect();
      ed.insertBefore(sp, slot); slot.remove(); mark.remove(); ed.classList.remove("mv");
      sp.classList.remove("fly"); sp.style.left = ""; sp.style.top = ""; sp.style.height = ""; sp.style.transform = ""; sp.style.width = (+sp.getAttribute("data-dw") || Math.round(r0.width)) + "px";
      ed.normalize();
      var r1 = sp.getBoundingClientRect();
      rqAn(sp, [{ transform: "translate(" + (cur.left + cur.width / 2 - r1.left - r1.width / 2) + "px," + (cur.top + cur.height / 2 - r1.top - r1.height / 2) + "px) scale(" + (cur.width / Math.max(1, r1.width)) + ")" }, { transform: "none" }], 200, 0, RQ_EZ, "none");   /* 놓으면 빈 자리로 0.2초 */
      if (box._sync) box._sync();
    };
    var mv = function (ev) {
      lx = ev.clientX; ly = ev.clientY;
      if (!on) { if (Math.hypot(lx - x0, ly - y0) < 5) return; if (sp.classList.contains("up") && !sp.getAttribute("data-w")) return; start(); }
      if (!raf) raf = w.requestAnimationFrame(function () { place(); });
    };
    var up = function () { finish(false); };
    var cancel = function () { finish(true); };   /* 끄는 중 Esc = 원래 자리로 0.2초 */
    w.addEventListener("pointermove", mv, true); w.addEventListener("pointerup", up, true); w.addEventListener("pointercancel", cancel, true);
  }
  /* ---- 쓰는 칸(요청 남기기 · 수정 · 보완요청이 같이 씀) ---- */
  function edText(ed) {   /* 칸 → 본문 글자(사진 = {{img:번호:가로x세로}} 한 줄) */
    var out = "";
    (function walk(n) {
      for (var c = n.firstChild; c; c = c.nextSibling) {
        if (c.nodeType === 3) out += c.nodeValue;
        else if (c.nodeType === 1) {
          if (c.classList.contains("rq-im")) { var id = c.classList.contains("out") ? "" : c.getAttribute("data-id"); if (id) { if (out && !/\n$/.test(out)) out += "\n"; var dw = +c.getAttribute("data-dw") || 0; out += "{{img:" + id + ":" + (c.getAttribute("data-w") || 0) + "x" + (c.getAttribute("data-h") || 0) + (dw >= 10 && (H.who() || {}).g75 ? ":" + dw : "") + "}}\n"; } }   /* 폭은 창구 v75부터 알아봄 — 예전 창구(v74)에는 예전 꼴로 보내야 사진으로 셈(사이트가 창구보다 먼저 올라가도 사진이 안 깨지게) */
          else if (c.tagName === "BR") out += "\n";
          else { var blk = /^(DIV|P|LI)$/.test(c.tagName); if (blk && out && !/\n$/.test(out)) out += "\n"; walk(c); if (blk && out && !/\n$/.test(out)) out += "\n"; }
        }
      }
    })(ed);
    return out.replace(/\u00a0/g, " ").replace(/\u200b/g, "");
  }
  function edLen(ed) { return edText(ed).replace(RQ_TOK, "").replace(/^\s+|\s+$/g, "").length; }
  function edImgs(ed) { return ed.querySelectorAll(".rq-im:not(.out)").length; }
  function edBusy(ed) { return !!ed.querySelector(".rq-im.up:not(.out), .rq-im.fail:not(.out)"); }   /* 올리는 중 · 못 올린 사진이 있으면 [남기기] 꺼짐 */
  function edHas(ed) { return edLen(ed) > 0 || !!ed.querySelector(".rq-im[data-id]:not(.out)"); }
  /* 사진 빼기: 0.96배로 옅어짐 0.14초 뒤 치움(#593 H) — 그동안에도 글자 수 · 본문에서는 이미 뺀 것으로 */
  function edOut(sp, box) {
    if (!sp || sp.classList.contains("out")) return;
    var pv = sp.previousSibling, nx = sp.nextSibling;   /* #595 사진 앞뒤 글이 한 줄로 붙지 않게: 둘 다 글이고 그 사이에 줄바꿈이 없으면 줄바꿈을 둠(다시 연 글은 사진 앞뒤 줄바꿈이 사진에 들어 있음) */
    if (pv && nx && pv.nodeType === 3 && nx.nodeType === 3 && pv.nodeValue && nx.nodeValue && !/\n$/.test(pv.nodeValue) && !/^\n/.test(nx.nodeValue)) sp.parentNode.insertBefore(d.createTextNode("\n"), sp);
    sp.classList.add("out"); edErr(box, ""); if (box && box._sync) box._sync();
    var end = function () { if (sp.parentNode) sp.remove(); if (box && box._sync) box._sync(); }, o = getComputedStyle(sp).opacity; rqStop(sp);
    var a = rqAn(sp, [{ opacity: o, transform: "none" }, { opacity: 0, transform: "scale(.96)" }], 140, 0, "ease-in", "forwards"); if (a) { a.onfinish = end; setTimeout(end, 220); } else end();
  }
  function edImHtml(g) { var dw = edDw(g); return '<span class="rq-im" contenteditable="false" data-id="' + esc(g.img) + '" data-w="' + (g.w || 0) + '" data-h="' + (g.h || 0) + '" data-dw="' + dw + '" style="width:' + dw + 'px' + (g.w && g.h ? ';aspect-ratio:' + g.w + '/' + g.h : '') + '"><img alt="넣은 사진" draggable="false"' + rqImSrc(g.img) + '>' + edImIn() + '</span>'; }
  function edFill(ed, body) { var S = rqSegs(body); ed.innerHTML = S.map(function (g, i) { return g.img ? edImHtml(g) : esc(g.t.replace(i ? /^\n/ : /^$/, "").replace(i < S.length - 1 ? /\n$/ : /^$/, "")); }).join(""); rqImgFill(ed); }
  function edHtml(ph, label) {
    return '<div class="rq-ed rq-e0" contenteditable="true" role="textbox" aria-multiline="true" aria-label="' + label + '" data-ph="' + ph + '"></div>' +
      '<div class="rq-tools"><button type="button" class="pic" data-rq="pic" title="사진 파일을 골라요. 내용 칸에 붙여넣거나 끌어다 놓아도 돼요">' + svg(RQ_PIC, 16, 2.2) + '사진 넣기</button><span class="sp"></span><span class="rq-cnt">0 / 5,000</span></div><p class="rq-er" role="alert"></p>';
  }
  function edMax() { return (RQ.d && RQ.d.max && RQ.d.max.b) || 5000; }
  function edImgMax() { return (RQ.d && RQ.d.max && RQ.d.max.img) || 10; }
  /* 빨간 글(도구 줄 · 버튼 줄 아래): 6px 아래에서 0.2초 · 4초 뒤 0.2초에 사라짐(#594 ⑪) */
  function rqErr(e, msg) {
    if (!e) return; clearTimeout(e._t); rqStop(e); if (e.textContent === (msg || "") && !msg) return; e.textContent = msg || ""; if (!msg) return;
    rqUp(e, 6, 200);
    e._t = setTimeout(function () { var end = function () { e.textContent = ""; rqStop(e); }, a = rqAn(e, [{ opacity: 1 }, { opacity: 0 }], 200, 0, "ease", "forwards"); if (a) a.onfinish = end; else end(); }, 4000);
  }
  function edErr(box, msg) { if (box) rqErr(box.querySelector(".rq-er:not(.r)"), msg); }
  /* 칸에 이벤트를 붙임. box = 칸 · 도구 줄을 품은 틀 · onChange = 글 · 사진이 바뀔 때마다 */
  function edWire(box, post, onChange) {
    var ed = box.querySelector(".rq-ed"), cnt = box.querySelector(".rq-cnt"), comp = false;
    var sync = function () { var n = edLen(ed), mx = edMax(); var raw = edText(ed); ed.classList.toggle("rq-e0", !ed.querySelector(".rq-im:not(.out)") && (!raw || raw === "\n"));   /* 아무것도 없을 때만 안내 글(다 지우면 브라우저가 남기는 빈 줄 하나는 없는 것으로) */ cnt.textContent = n.toLocaleString("en-US") + " / " + mx.toLocaleString("en-US"); cnt.classList.toggle("over", n >= mx); if (onChange) onChange(); };
    var room = function () { var s = w.getSelection(), sel = s && s.rangeCount && ed.contains(s.anchorNode) ? String(s).length : 0; return edMax() - edLen(ed) + sel; };
    var ins = function (t) { t = String(t).replace(/\r\n?/g, "\n"); var r = room(); if (r <= 0) { cnt.classList.add("over"); return; } if (t.length > r) t = t.slice(0, r); d.execCommand("insertText", false, t); };
    ed.addEventListener("compositionstart", function () { comp = true; });
    ed.addEventListener("compositionend", function () { comp = false; var over = edLen(ed) - edMax(); for (var k = 0; k < over && k < 50; k++) d.execCommand("delete"); sync(); });
    ed.addEventListener("beforeinput", function (e) {
      if (comp || e.isComposing) return;
      var t = e.inputType || "";
      if (t === "insertParagraph" || t === "insertLineBreak") { e.preventDefault(); if (room() > 0) d.execCommand("insertLineBreak"); else cnt.classList.add("over"); return; }   /* 줄바꿈은 늘 한 가지 모양(<br>)으로 */
      if (/^insert/.test(t) && t !== "insertFromPaste" && t !== "insertFromDrop" && e.data && e.data.length > room()) { e.preventDefault(); cnt.classList.add("over"); }
      if (/^format/.test(t)) e.preventDefault();   /* 굵게 · 기울임 같은 꾸밈은 안 받음 */
    });
    ed.addEventListener("input", function () { if (!comp) { var over = edLen(ed) - edMax(); for (var k = 0; k < over && k < 200; k++) d.execCommand("delete"); } sync(); });
    ed.addEventListener("paste", function (e) {
      var cd = e.clipboardData; if (!cd) return; e.preventDefault();
      var fs = Array.prototype.filter.call(cd.files || [], function (f) { return /^image\//.test(f.type); });
      if (fs.length) { edAdd(box, post, fs, sync); return; }
      ins(cd.getData("text/plain") || "");
    });
    ed.addEventListener("dragover", function (e) { if (e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types || [], "Files") > -1) { e.preventDefault(); ed.classList.add("drop"); } });
    ed.addEventListener("dragleave", function () { ed.classList.remove("drop"); });
    ed.addEventListener("drop", function (e) {
      ed.classList.remove("drop"); var dt = e.dataTransfer; if (!dt) return; e.preventDefault();
      var fs = Array.prototype.filter.call(dt.files || [], function (f) { return /^image\//.test(f.type); });
      if (fs.length) { if (d.caretRangeFromPoint) { var r = d.caretRangeFromPoint(e.clientX, e.clientY); if (r && ed.contains(r.startContainer)) { var s = w.getSelection(); s.removeAllRanges(); s.addRange(r); } } edAdd(box, post, fs, sync); }
      else { var t = dt.getData("text/plain"); if (t) { ed.focus(); ins(t); } }
    });
    ed.addEventListener("keydown", function (e) {
      if (e.key !== "Backspace" || comp) return;
      var s = w.getSelection(); if (!s || !s.rangeCount || !s.isCollapsed) return;
      var n = s.anchorNode, o = s.anchorOffset, prev = null;
      if (n === ed) prev = ed.childNodes[o - 1]; else if (n.nodeType === 3 && o === 0 && n.parentNode === ed) prev = n.previousSibling;
      while (prev && prev.nodeType === 3 && !prev.nodeValue) prev = prev.previousSibling;
      while (prev && prev.nodeType === 1 && prev.classList.contains("rq-im") && prev.classList.contains("out")) prev = prev.previousSibling;
      if (prev && prev.nodeType === 1 && prev.classList.contains("rq-im")) { e.preventDefault(); edOut(prev, box); }   /* 사진 바로 뒤에서 Backspace = 사진 빼기 */
    });
    /* #595 ① 칸 안에서 시작한 끌기는 막음(브라우저 기본 끌기에 사진 파일이 실려 사진이 하나 더 생기던 것) · 사진을 누르면 고르기 → 끌면 옮기기 · 손잡이는 크기 */
    ed.addEventListener("dragstart", function (e) { e.preventDefault(); });
    ed.addEventListener("pointerdown", function (e) {
      if (e.button || e.isPrimary === false) return;
      var t = e.target, sp = t && t.closest ? t.closest(".rq-im") : null;
      if (!sp || !ed.contains(sp) || sp.classList.contains("out") || t.closest(".x") || t.closest(".rq-imf")) return;
      e.preventDefault(); edSel(sp, ed);
      if (t.classList.contains("rh")) edResize(box, sp, e); else edGrab(box, sp, e);
    });
    ed.addEventListener("keydown", function (e) {
      if ((e.key !== "Delete" && e.key !== "Backspace") || comp) return;
      var ss = ed.querySelector(".rq-im.rq-sel:not(.out)"); if (ss) { e.preventDefault(); e.stopImmediatePropagation(); edOut(ss, box); }
    }, true);
    box._post = post || ""; box._sync = sync; sync();
    return sync;
  }
  /* 사진 넣기: 파일들 → 커서 자리에 한 줄씩. 올리는 동안은 옅게 + 도는 원 */
  function edAdd(box, post, files, sync) {
    var ed = box.querySelector(".rq-ed"), mx = edImgMax(); edErr(box, "");
    files = Array.prototype.slice.call(files);
    var bad = files.filter(function (f) { return !/^image\/(jpeg|png|gif|webp)$/.test(f.type); }); files = files.filter(function (f) { return bad.indexOf(f) < 0; });
    var big = files.filter(function (f) { return f.size > 10 * 1024 * 1024; }); files = files.filter(function (f) { return big.indexOf(f) < 0; });
    var left = mx - edImgs(ed), cut = files.length > left; if (cut) files = files.slice(0, Math.max(0, left));
    if (cut) edErr(box, "사진은 " + mx + "장까지 넣을 수 있어요."); else if (big.length) edErr(box, "10MB가 넘는 사진은 넣을 수 없어요."); else if (bad.length) edErr(box, "jpg · png · gif · webp 사진만 넣을 수 있어요.");
    if (!files.length) return;
    var s = w.getSelection(), r = s && s.rangeCount && ed.contains(s.anchorNode) ? s.getRangeAt(0) : null;
    if (!r) { r = d.createRange(); r.selectNodeContents(ed); r.collapse(false); }
    r.deleteContents();
    /* #595 줄 끝에서 넣으면 그 줄의 줄바꿈 뒤에 넣음(사진은 한 줄을 혼자 차지 — 줄바꿈 앞에 넣으면 사진 아래에 빈 줄이 하나 생겼음) */
    (function () {
      var n = r.startContainer, o = r.startOffset; if (n.nodeType !== 3 || !o || n.nodeValue.charAt(o - 1) === "\n") return;
      if (n.nodeValue.charAt(o) === "\n") r.setStart(n, o + 1);
      else if (o === n.nodeValue.length) { var nx = n.nextSibling; if (nx && nx.nodeType === 1 && nx.tagName === "BR" && nx.nextSibling) r.setStartAfter(nx); else if (nx && nx.nodeType === 3 && nx.nodeValue.charAt(0) === "\n") r.setStart(nx, 1); else return; }
      else return;
      r.collapse(true);
    })();
    files.forEach(function (f) {
      var sp = d.createElement("span"); sp.className = "rq-im up"; sp.contentEditable = "false"; sp.innerHTML = '<img alt="넣은 사진" draggable="false">' + edImIn();
      r.insertNode(sp); r.setStartAfter(sp); r.collapse(true);
      rqAn(sp, [{ opacity: 0, transform: "scale(.96)" }, { opacity: 1, transform: "none" }], 200);   /* 넣을 때 0.96배 · 옅음 → 제자리 0.2초 */
      rqShrink(f).then(function (im) {
        if (!box.contains(sp) || sp.classList.contains("out")) return;
        sp._im = im; sp.setAttribute("data-w", im.w); sp.setAttribute("data-h", im.h); sp.style.aspectRatio = im.w + "/" + im.h; var dw0 = Math.min(edDef(), im.w); sp.setAttribute("data-dw", dw0); sp.style.width = dw0 + "px";   /* #595 ④ 처음 폭 360(원래 사진이 더 작으면 그 크기) */
        var img = sp.querySelector("img"); img.src = im.url; img.classList.add("on");
        edUp(box, post, sp);
      }, function () { if (box.contains(sp)) sp.remove(); edErr(box, "사진을 올리지 못했어요. 다시 시도해 주세요."); if (box._sync) box._sync(); });
    });
    if (!r.endContainer || r.endContainer === ed && !ed.childNodes[r.endOffset]) { var br = d.createElement("br"); r.insertNode(br); r.setStartBefore(br); r.collapse(true); }   /* 사진이 맨 끝이면 그 아래 줄에 커서가 설 자리 */
    s.removeAllRanges(); s.addRange(r); ed.focus(); sync();
  }
  /* 올리기(처음 · [다시]): 올리는 동안 사진 진하기 0.5 + 가운데 도는 원 → 다 올라가면 진하기 1로 0.2초. 실패하면 사진 자리에 '올리지 못했어요' + [다시](#594 ⑧) */
  function edUp(box, post, sp) {
    var im = sp._im; if (!im) return;
    sp.classList.remove("fail"); sp.classList.add("up"); var f0 = sp.querySelector(".rq-imf"); if (f0) f0.remove(); if (box._sync) box._sync();
    var ub = post ? { data: im.data, thumb: im.thumb, post: post } : { data: im.data, thumb: im.thumb }; if (box._rev) ub.rev = 1;   /* #596 검수 글 사진 */
    H.gate("reqImgAdd", ub).then(function (g) {
      if (!g || !g.ok || !g.id) throw new Error("fail");
      RQ.IM[g.id] = { P: Promise.resolve(im.url), url: im.url }; RQ.TH[g.id] = "data:image/jpeg;base64," + im.thumb;
      sp.setAttribute("data-id", g.id); sp.classList.remove("up"); if (box._sync) box._sync();
    }).catch(function () {
      if (!box.contains(sp)) return;
      sp.classList.remove("up"); sp.classList.add("fail");
      sp.insertAdjacentHTML("beforeend", '<span class="rq-imf" contenteditable="false">올리지 못했어요<button type="button" contenteditable="false" data-rq="imgre">다시</button></span>');
      rqAn(sp.querySelector(".rq-imf"), [{ opacity: 0 }, { opacity: 1 }], 160, 0, "ease"); if (box._sync) box._sync();
    });
  }
  /* 사진 줄이기: 긴 쪽 1,920px · jpeg(바탕 흰색) · 약 0.9MB 아래로 + 작은 사진(208 x 117 · 가운데를 16:9로) */
  function rqShrink(file) {
    return new Promise(function (ok, no) {
      var u = URL.createObjectURL(file), im = new Image();
      im.onload = function () {
        try {
          var W = im.naturalWidth, Hh = im.naturalHeight, k = Math.min(1, 1920 / Math.max(W, Hh)), cw = Math.max(1, Math.round(W * k)), ch = Math.max(1, Math.round(Hh * k));
          var cv = d.createElement("canvas"), draw = function () { cv.width = cw; cv.height = ch; var c = cv.getContext("2d"); c.fillStyle = "#FFFFFF"; c.fillRect(0, 0, cw, ch); c.drawImage(im, 0, 0, cw, ch); };
          draw();
          var b64 = function (q) { return cv.toDataURL("image/jpeg", q).split(",")[1] || ""; }, qs = [.86, .78, .7, .6, .5], data = "", i = 0;
          for (;;) { data = b64(qs[Math.min(i, qs.length - 1)]); if (data.length <= 1200000) break; i++; if (i >= qs.length) { cw = Math.round(cw * .8); ch = Math.round(ch * .8); draw(); } if (i > 12) break; }
          var tv = d.createElement("canvas"); tv.width = 208; tv.height = 117; var tc = tv.getContext("2d"), s = Math.max(208 / W, 117 / Hh), sw = 208 / s, sh2 = 117 / s; tc.fillStyle = "#FFFFFF"; tc.fillRect(0, 0, 208, 117); tc.drawImage(im, (W - sw) / 2, (Hh - sh2) / 2, sw, sh2, 0, 0, 208, 117);
          var bin = atob(data), n = bin.length, u8 = new Uint8Array(n); for (var j = 0; j < n; j++) u8[j] = bin.charCodeAt(j);
          URL.revokeObjectURL(u);
          ok({ data: data, thumb: tv.toDataURL("image/jpeg", .72).split(",")[1] || "", w: cw, h: ch, url: URL.createObjectURL(new Blob([u8], { type: "image/jpeg" })) });
        } catch (e) { URL.revokeObjectURL(u); no(e); }
      };
      im.onerror = function () { URL.revokeObjectURL(u); no(new Error("read")); };
      im.src = u;
    });
  }
  function rqPick(box, post) {
    var f = d.createElement("input"); f.type = "file"; f.accept = "image/jpeg,image/png,image/gif,image/webp"; f.multiple = true;
    f.addEventListener("change", function () { if (f.files && f.files.length) edAdd(box, post, f.files, box._sync || function () {}); });
    f.click();
  }
  /* 저장 중: 버튼 글자 자리에 도는 원(18 · 버튼 폭은 그대로 — 글자는 자리만 지킴) */
  function rqBusy(b, on) { if (!b) return; b.classList.toggle("rq-busy", !!on); var sp = b.querySelector(".rq-spn"); if (on && !sp) b.insertAdjacentHTML("beforeend", '<i class="rq-spn" aria-hidden="true"></i>'); else if (!on && sp) sp.remove(); }
  /* ---- 요청 남기기 · 수정 창 ---- */
  function rqWriteOpen(id) {
    var x = id ? rqItem(id) : null, me = rqMe(); if (id && (!x || !x.mine || x.done)) return; if (!id && (me.ro || !me.part)) return;
    if (RQ.outFin) RQ.outFin();
    var o = rqOv(), was = !o.hidden;
    if (RQ.w) { rqOvSync(); var t0 = RQ.w.el.querySelector(".rq-ti"); if (t0) t0.focus(); return; }   /* 쓰던 창이 있으면 그 창을 다시 */
    var sh = d.createElement("section"); sh.className = "rq-sheet rq-write"; sh.setAttribute("role", "dialog"); sh.setAttribute("aria-modal", "true"); sh.setAttribute("aria-labelledby", "rqWT");
    sh.innerHTML = '<div class="rq-sh"><span class="rq-hh" id="rqWT">' + (x ? "요청 수정" : "요청 남기기") + '</span><span class="sp"></span><button type="button" class="rq-x" data-rq="wclose" aria-label="닫기">' + svg(IC.x, 18, 2.4) + '</button></div>' +
      '<input class="rq-ti" id="rqT" maxlength="' + ((RQ.d.max && RQ.d.max.t) || 60) + '" aria-label="제목" placeholder="제목" autocomplete="off" value="' + esc(x ? x.title : "") + '">' + edHtml("요청할 내용", "내용") +
      '<div class="rq-shf"><span class="rq-hint">' + esc(rqHint()) + '</span><span class="sp"></span><button type="button" class="ob-btn ob-b2" data-rq="wclose">취소</button><button type="button" class="ob-btn ob-b1" data-rq="wsave" disabled>' + (x ? "저장" : "남기기") + '</button></div><p class="rq-er r" role="alert"></p>';
    var vs = rqVS(), swap = !!(vs && !vs.hidden); if (swap) sh.hidden = true;
    o.appendChild(sh);
    var W = RQ.w = { id: id || "", el: sh, busy: false, t0: x ? x.title : "", b0: "" }, ed = sh.querySelector(".rq-ed"), ti = sh.querySelector(".rq-ti");
    if (x) edFill(ed, x.body);
    var chk = function () { var b = sh.querySelector('[data-rq="wsave"]'); if (b && !W.busy) b.disabled = !(ti.value.trim() && edHas(ed)) || edBusy(ed); var er = sh.querySelector(".rq-er.r"); if (er && er.textContent && !W.busy) rqErr(er, ""); };
    edWire(sh, id || "", chk); ti.addEventListener("input", chk); ti.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); ed.focus(); } });
    W.b0 = edText(ed).trim();
    var show = function () { if (RQ.w !== W) return; if (vs) vs.hidden = true; sh.hidden = false; rqOvSync(); if (!was) rqDim(true); rqSheetIn(sh); ti.focus({ preventScroll: true }); };
    if (swap) rqSwap(vs, show); else show();   /* 글 보기 → 수정: 글 보기 창이 6px 위로 옅어진 뒤 같은 자리에 수정 창(뒤 어둠은 그대로) */
  }
  function rqWriteDirty() { var W = RQ.w; if (!W) return false; var ed = W.el.querySelector(".rq-ed"), ti = W.el.querySelector(".rq-ti"); return ti.value.trim() !== String(W.t0).trim() || edText(ed).trim() !== W.b0 || edBusy(ed); }
  function rqWriteDrop() {
    var W = RQ.w; if (!W) return; RQ.w = null; var vs = rqVS();
    if (vs) { W.el.classList.add("rq-bye"); rqSwap(W.el, function () { W.el.remove(); vs.hidden = false; rqOvSync(); rqSheetIn(vs); vs.focus({ preventScroll: true }); }); return; }   /* 수정을 그만둠 → 글 보기 창으로 */
    rqSheetOut(W.el, true); var nb = V && V.querySelector(".rq-new"); if (nb) nb.focus({ preventScroll: true });
  }
  function rqWriteClose() {
    var W = RQ.w; if (!W || W.busy) return;
    if (!rqWriteDirty()) { rqWriteDrop(); return; }
    H.modal.ask({ title: "쓰던 글을 지울까요?", body: "닫으면 쓰던 글이 사라져요.", cancel: "계속 쓰기", ok: "지우기", danger: true, onOk: rqWriteDrop });
  }
  function rqWriteSave() {
    var W = RQ.w; if (!W || W.busy) return;
    var sh = W.el, ed = sh.querySelector(".rq-ed"), ti = sh.querySelector(".rq-ti"), title = ti.value.trim(), body = edText(ed).trim(), er = sh.querySelector(".rq-er.r"), ok = sh.querySelector('[data-rq="wsave"]');
    if (!title || !edHas(ed) || edBusy(ed)) return;
    W.busy = true; ok.disabled = true; rqBusy(ok, true); rqErr(er, ""); Array.prototype.forEach.call(sh.querySelectorAll('[data-rq="wclose"]'), function (b) { b.disabled = true; });
    H.gate(W.id ? "reqEdit" : "reqAdd", W.id ? { id: W.id, title: title, body: body } : { title: title, body: body }).then(function (r) {
      if (!r || !r.ok) throw new Error((r && r.error) || "fail");
      var id = r.added || r.saved || "", was = W.id; rqTake(r); RQ.w = null;
      if (was) { RQ.view = ""; RQ.cmp = null; RQ.back = null; var vs = rqVS(); if (vs) vs.remove(); }   /* 수정: 창이 모두 닫힘(#594 ⑥) */
      else { RQ.q = ""; var qi = d.getElementById("rqQ"); if (qi) qi.value = ""; if (RQ.pf && rqItem(id) && rqItem(id).part !== RQ.pf) RQ.pf = ""; RQ.col = "req"; }
      rqSheetOut(sh, true);
      rqNext(function () {   /* 창 닫기와 카드 다시 그리기를 한 프레임에 몰지 않음 */
        rqRepaint();   /* 새 글 = 요청 줄 맨 위에 14px 위에서 0.3초 · 나머지 0.28초 · 숫자(#593 I) */
        var c = V.querySelector('.rq-c[data-id="' + id + '"]');
        if (c) { if (was) rqAn(c, [{ opacity: .35 }, { opacity: 1 }], 320, 0, "ease"); c.focus({ preventScroll: true }); }   /* 고친 카드는 진하기 0.35 → 1 0.32초 */
        H.toast(was ? "저장했어요" : "요청 글을 남겼어요");
      });
    }).catch(function () {
      if (RQ.w !== W) return;
      W.busy = false; rqBusy(ok, false); ok.disabled = false; Array.prototype.forEach.call(sh.querySelectorAll('[data-rq="wclose"]'), function (b) { b.disabled = false; });
      rqErr(er, "저장하지 못했어요. 다시 시도해 주세요.");
    });
  }
  /* ---- 보완요청 쓰기(글 보기 창 아래 버튼 줄 자리) ---- */
  function rqCmpOpen() {
    var x = rqItem(RQ.view), sh = rqVS(); if (!x || !sh || !x.done || !x.canMore || RQ.cmp) return;
    var el = d.createElement("div"); el.className = "rq-cmp";
    el.innerHTML = '<div class="rq-hh"><span class="rq-mt">보완요청</span></div>' + edHtml("보완할 내용", "보완할 내용") +
      '<div class="rq-bt"><span class="sp"></span><button type="button" class="ob-btn ob-b2" data-rq="mcancel">취소</button><button type="button" class="ob-btn ob-b1" data-rq="msave" disabled>보완요청 남기기</button></div><p class="rq-er r" role="alert"></p>';
    var C = RQ.cmp = { el: el, busy: false }, ed = el.querySelector(".rq-ed");
    rqViewPaint();
    edWire(el, x.id, function () { var b = el.querySelector('[data-rq="msave"]'); if (b && !C.busy) b.disabled = !edHas(ed) || edBusy(ed); var er = el.querySelector(".rq-er.r"); if (er && er.textContent && !C.busy) rqErr(er, ""); });
    rqUp(el, 10, 240);   /* 버튼 줄은 바로 빠지고 쓰는 칸이 10px 아래에서 0.24초(#593 G) */
    ed.focus({ preventScroll: true }); if (el.scrollIntoView) el.scrollIntoView({ block: "nearest", behavior: H.reduce ? "auto" : "smooth" });
  }
  function rqCmpDrop() { RQ.cmp = null; rqViewPaint(); var sh = rqVS(), b = sh && sh.querySelector('[data-rq="more"]'); if (b) b.focus({ preventScroll: true }); else if (sh) sh.focus({ preventScroll: true }); }
  function rqCmpClose() {
    var C = RQ.cmp; if (!C || C.busy) return; var ed = C.el.querySelector(".rq-ed");
    if (!edHas(ed) && !edBusy(ed) && !ed.querySelector(".rq-im:not(.out)")) { rqCmpDrop(); return; }
    H.modal.ask({ title: "쓰던 글을 지울까요?", body: "닫으면 쓰던 글이 사라져요.", cancel: "계속 쓰기", ok: "지우기", danger: true, onOk: rqCmpDrop });
  }
  function rqCmpSave() {
    var C = RQ.cmp, id = RQ.view; if (!C || C.busy || !id) return;
    var el = C.el, ed = el.querySelector(".rq-ed"), ok = el.querySelector('[data-rq="msave"]'), er = el.querySelector(".rq-er.r"), body = edText(ed).trim();
    if (!edHas(ed) || edBusy(ed)) return;
    C.busy = true; ok.disabled = true; rqBusy(ok, true); rqErr(er, ""); el.querySelector('[data-rq="mcancel"]').disabled = true;
    H.gate("reqMore", { id: id, body: body }).then(function (r) {
      if (!r || !r.ok) throw new Error((r && r.error) || "fail");
      RQ.cmp = null; RQ.col = "req"; rqTake(r);
      if (RQ.view) rqViewPaint();   /* 새 보완요청 상자 10px 아래에서 · 머리 딱지 · 버튼 줄 */
      rqRepaint();   /* 뒤 카드가 요청 줄 맨 위로 날아감(#593 D) */
      var sh = rqVS(); if (sh) { sh.focus({ preventScroll: true }); var box = sh.querySelector(".rq-shb > .rq-more:last-child"); if (box && box.scrollIntoView) box.scrollIntoView({ block: "nearest", behavior: H.reduce ? "auto" : "smooth" }); }
      H.toast("보완요청을 남겼어요");
    }).catch(function () {
      if (RQ.cmp !== C) return;
      C.busy = false; rqBusy(ok, false); ok.disabled = false; el.querySelector('[data-rq="mcancel"]').disabled = false; rqErr(er, "저장하지 못했어요. 다시 시도해 주세요.");
    });
  }
  /* 삭제(#594 ⑩): 확인 → 글 보기 창 닫힘 → 카드가 0.97배로 옅어짐 0.16초 → 나머지 카드 0.28초 · 숫자. 화면 먼저 · 창구가 못 지우면 되돌림 */
  function rqDel(id) {
    var x = rqItem(id); if (!x || !x.mine) return;
    H.modal.ask({ title: "요청 글을 삭제할까요?", body: "삭제하면 되돌릴 수 없어요.", ok: "삭제", danger: true, onOk: function () {
      if (!rqItem(id)) return;
      RQ.d.items = rqItems().filter(function (z) { return z.id !== id; }); if (RQ.pf && !rqItems().some(function (z) { return z.part === RQ.pf; })) RQ.pf = "";
      rqNext(function () {   /* 확인 창이 치워진 다음 프레임에 글 보기 창을 닫고, 그다음 프레임에 카드를 옮김(한 프레임에 몰지 않음) */
        if (RQ.view === id) rqViewClose();
        rqNext(function () { rqRepaint(); var nb = V.querySelector(".rq-new"); if (nb) nb.focus({ preventScroll: true }); });
      });
      rqSend("reqDel", { id: id }).then(function () { H.toast("요청 글을 삭제했어요"); }, function () {});
    } });
  }
  function rqMoreDel(id) {
    H.modal.ask({ title: "보완요청을 삭제할까요?", body: "삭제하면 글이 완료로 돌아가요.", ok: "삭제", danger: true, onOk: function () {
      rqSend("reqMoreDel", { id: id }).then(function () { H.toast("보완요청을 삭제했어요"); }, function () {});   /* 답이 오면 창 · 카드가 같이 바뀜(카드는 완료 줄로 날아감) */
    } });
  }
  /* 사진 크게 보기: 어둠 0.18초 + 사진 0.96배 → 1배 0.22초 · 닫기 0.16초(바깥 · Esc) */
  function rqZoom(el) {
    var im = el.querySelector("img"); if (!im || !im.getAttribute("src") || d.querySelector(".rq-lb")) return;
    var lb = d.createElement("div"); lb.className = "rq-lb"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-label", "사진 크게 보기"); lb.innerHTML = '<img alt="본문 사진" src="' + im.getAttribute("src") + '">';
    lb.addEventListener("click", function () { rqZoomClose(); }); d.body.appendChild(lb);
    rqAn(lb, [{ opacity: 0 }, { opacity: 1 }], 180, 0, "ease"); rqAn(lb.firstChild, [{ transform: "scale(.96)" }, { transform: "none" }], 220);
  }
  function rqZoomClose(now) {
    var lb = d.querySelector(".rq-lb:not(.rq-bye)"); if (!lb) { if (now) { var z = d.querySelector(".rq-lb"); if (z) z.remove(); } return false; }
    lb.classList.add("rq-bye"); lb.style.pointerEvents = "none";
    var end = function () { if (lb.parentNode) lb.remove(); }, o = getComputedStyle(lb).opacity; rqStop(lb);
    var a = now ? null : rqAn(lb, [{ opacity: o }, { opacity: 0 }], 160, 0, "ease", "forwards"); if (a) { a.onfinish = end; setTimeout(end, 240); } else end();
    return true;
  }
  /* 창 안에서 누른 것 */
  function rqAct(a, b, e) {
    if (a === "close") { rqViewClose(); return; }
    if (a === "zoom") { rqZoom(b); return; }
    if (a === "state") { var to = b.getAttribute("data-s") === "done"; rqSetDone(RQ.view, to); return; }
    if (a === "edit") { rqWriteOpen(RQ.view); return; }
    if (a === "del") { rqDel(RQ.view); return; }
    if (a === "more") { rqCmpOpen(); return; }
    if (a === "rvw") { rvFromReq(RQ.view); return; }
    if (a === "moredel") { rqMoreDel(RQ.view); return; }
    if (a === "mcancel") { rqCmpClose(); return; }
    if (a === "msave") { rqCmpSave(); return; }
    if (a === "wclose") { rqWriteClose(); return; }
    if (a === "wsave") { rqWriteSave(); return; }
    if (a === "pic") { var box = b.closest(".rq-cmp") || b.closest(".rq-write"); if (box) rqPick(box, box._post || ""); return; }
    if (a === "imgx") { e.preventDefault(); edOut(b.closest(".rq-im"), b.closest(".rq-cmp") || b.closest(".rq-write")); return; }
    if (a === "imgre") { e.preventDefault(); var bx = b.closest(".rq-cmp") || b.closest(".rq-write"), sp = b.closest(".rq-im"); if (bx && sp) edUp(bx, bx._post || "", sp); return; }
  }
  /* 화면(창 밖)에서 누른 것 */
  function rqClick(a, b, e) {
    if (a === "tab") { tabGo(b.dataset.tab); return true; }
    if (a === "rqretry") { RQ.err = ""; rqRepaint({ still: true }); reqLoad(); return true; }
    if (!RQ.d) return true;
    if (a === "rqdone") { rqSetDone(b.dataset.id, true); return true; }
    if (a === "rqopen") { rqViewOpen(b.dataset.id, b); return true; }
    if (a === "rqnew") { rqWriteOpen(""); return true; }
    if (a === "rqpf") { RQ.pf = b.dataset.p || ""; rqRepaint({ filter: true }); return true; }   /* #593 E 남는 카드는 새 자리로 · 새로 보이는 카드는 8px 아래에서 */
    if (a === "rqcol") {   /* #594 ⑭ 980px 이하: 고른 판 0.22초 · 나가는 줄 0.12초 → 들어오는 카드 */
      var to = b.dataset.col === "done" ? "done" : "req"; if (to === RQ.col) return true;
      var cur = V.querySelector(".rq-cols:not(.rq-skel) .rq-col" + (RQ.col === "done" ? ".rqd" : ":not(.rqd)")), seg = V.querySelector(".rq-seg"); RQ.col = to;
      if (seg) { seg.setAttribute("data-col", to); Array.prototype.forEach.call(seg.querySelectorAll("button"), function (z) { z.setAttribute("aria-pressed", String(z.getAttribute("data-col") === to)); }); }
      var go = function () { RQ.colT = 0; if (cur) rqStop(cur); rqRepaint({ still: true }); var n = 0, vh = innerHeight; Array.prototype.forEach.call(V.querySelectorAll(".rq-cols .rq-col" + (to === "done" ? ".rqd" : ":not(.rqd)") + " > :not(.rq-colh)"), function (c) { if (c.offsetParent && c.getBoundingClientRect().top <= vh) rqUp(c, 14, 360, 50 * n++); }); };
      clearTimeout(RQ.colT);
      if (H.reduce || !cur || !cur.animate) go(); else { rqStop(cur); cur.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-6px)" }], { duration: 120, easing: "ease-in", fill: "forwards" }); RQ.colT = setTimeout(go, 120); }
      return true;
    }
    return true;
  }

  /* ---------- #596 온보딩북 › 검수(셋째 탭 · 검수 담당과 마스터에게만) ----------
     사용자가 자리를 비우는 동안: 검수 담당이 업무요청을 검수해 '고칠 내용'을 남기고([개발 요청]을 눌러야 개발팀이 읽음), 개발팀이 답(반영됨 · 질문 · 보류)을 남김. 요청 없이 직접 추가도 됨.
     RV.d = 창구 답({ me: { rev, master, name, rank }, items: [{ id, req, rq(연결된 요청 글 · 없으면 null), title, body, by, rank, at, st, ch, sig, log: [{ k: go|add|ans|re|dev|ok, t, dep, at, by, rank, body }] }] })
     (#598 화면에 보이는 이름은 '개발' 페이지 — 탭 개발 · [+ 개발 요청] · 미확인 / 진행 중 / 완료 · 보완요청. 코드 · 주소 · 창구 이름은 rev · 검수 그대로)
     화면: 둘째 줄(검색 + [개발 요청]) → 세 줄(미확인 = 질문 · 반영됨 · 작성 중 | 진행 중 = 개발 요청 · 보류 | 완료 = 확인 완료). 카드를 누르면 글 보기 창(요청에 연결된 글은 두 칸 — 왼쪽 검수 글 · 오른쪽 요청 글).
     카드 · 창 · 쓰는 칸 · 사진 · 움직임은 업무요청 것(rq…)을 같이 씀. 창 안 버튼 = data-rv */
  var RV = { d: null, P: null, err: "", q: "", col: "todo", view: "", cmp: null, w: null, who: "", at: 0, sk: false, jump: null };
  var RV_ST = { draft: "작성 중", req: "개발 요청", ask: "질문", hold: "보류", done: "반영됨", ok: "확인 완료" }, RV_COL = { ask: 0, done: 0, draft: 0, req: 1, hold: 1, ok: 2 }, RV_ORD = { ask: 0, done: 1, draft: 2, req: 0, hold: 1, ok: 0 }, RV_CK = ["todo", "dev", "end"];
  var RV_NK = { add: "추가", ans: "답", re: "보완요청", dev: "개발팀 답" }, RV_PH = { add: "추가할 내용", ans: "답할 내용", re: "다시 고칠 내용", done: "무엇을 바꿨는지", ask: "물어볼 내용", hold: "기다리는 까닭" };
  var RV_LK = '<path d="M10 13.5a4.5 4.5 0 0 0 6.4.3l2.8-2.8a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2"/><path d="M14 10.5a4.5 4.5 0 0 0-6.4-.3l-2.8 2.8a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2"/>', RV_AR = '<path d="M5 12h13M12.5 6.5L18 12l-5.5 5.5"/>', RV_BX = '<rect x="5" y="4.5" width="14" height="16" rx="3"/><path d="M9 4.5h6M9 12.5l2.2 2.2L15.2 10.6"/>', RV_DN = '<path d="M6 9l6 6 6-6"/>';
  function rvCan() { return !!(H && (H.who() || {}).rev); }   /* 검수 탭을 보는 사람(창구 로그인 답 — 글은 창구가 요청마다 다시 확인) */
  function rvOn() { return ST.tab === "rev" && !!V && !V.hidden && canDraw(); }
  function rvGuard() { var sb = String((H.who() || {}).sabun || ""); if (RV.who === sb) return; RV.who = sb; RV.d = null; RV.err = ""; RV.q = ""; RV.col = "todo"; RV.view = ""; RV.cmp = null; RV.w = null; RV.P = null; RV.at = 0; RV.jump = null; }
  function rvItems() { return (RV.d && RV.d.items) || []; }
  function rvItem(id) { return rvItems().filter(function (x) { return x.id === id; })[0] || null; }
  function rvMe() { return (RV.d && RV.d.me) || {}; }
  function rvTake(r) { RV.d = r; nbTake(r.cnt); if (RV.view && !rvItem(RV.view)) rvViewClose(true); }
  function rvLoad(quiet) {
    rvGuard();
    if (RV.P) return RV.P;
    var who0 = RV.who, had = !!RV.d; RV.at = Date.now();
    clearTimeout(RV.skT);
    if (!had) RV.skT = setTimeout(function () { if (!RV.d && !RV.err && RV.P && !RV.sk) { RV.sk = true; if (rvOn()) rvRepaint({ still: true }); } }, 300);
    return (RV.P = H.gate("revList").then(function (r) { RV.P = null; if (!r || !r.ok) throw new Error((r && r.error) || "fail"); if (!r.items) throw new Error("unknown"); if (RV.who !== who0) return; rvTake(r); RV.err = ""; })
      .catch(function (e) { RV.P = null; if (RV.who !== who0) return; var m = String(e && e.message); if (!RV.d) RV.err = m === "unknown" || m === "no" ? m : "fail"; })
      .then(function () {
        clearTimeout(RV.skT); RV.sk = false; if (RV.who !== who0 || !rvOn()) return;
        if (!had) { rvRepaint({ still: true }); if (RV.d) rqEnter(0, "cards"); else rqUp(V.querySelector(".rq-wrap > .oa-empty"), 8, 220); }
        else rvRepaint();
        if (RV.view) rvViewPaint();
        rvPend();
        if (RV.d) gtSoon(1300);   /* #597 ① 카드가 다 들어온 뒤(들어오는 움직임 #593 A 약 0.6초 + 0.7초) */
      }));
  }
  function rvNewer(a, b) { return (RV_ORD[a.st] - RV_ORD[b.st]) || String(b.ch).slice(0, 19).localeCompare(String(a.ch).slice(0, 19)) || ((b.lr || 0) - (a.lr || 0)) || ((b.r || 0) - (a.r || 0)); }   /* 줄 안 차례: 상태 → 마지막으로 바뀐 때가 새 것이 위 */
  function rvShown() { var q = RV.q.trim().toLowerCase(); return rvItems().filter(function (x) { return !q || String(x.title).toLowerCase().indexOf(q) > -1 || String(x.by).toLowerCase().indexOf(q) > -1; }); }
  function rvStHtml(st) { return '<span class="rv-st" data-s="' + st + '">' + (st === "ok" ? svg(RQ_CK, 14, 3) : '') + RV_ST[st] + '</span>'; }
  function rvCardHtml(x) {
    var txt = rqPlain(x.body), ids = rqImgIds(x.body);
    return '<article class="rq-c rv-c" tabindex="0" role="button" data-oa="rvopen" data-id="' + esc(x.id) + '" data-st="' + x.st + '" aria-label="' + esc(x.title) + '">' +
      '<div class="rv-top">' + rvStHtml(x.st) + (x.rq ? '<span class="rq-pt">' + esc(x.rq.part) + '</span>' : '<span class="rv-self">직접 추가</span>') + '</div>' +
      '<h3 class="rq-c-t">' + esc(x.title) + '</h3>' + (txt ? '<p class="rq-c-b">' + esc(txt) + '</p>' : '') +
      (ids.length ? '<div class="rq-c-th">' + ids.slice(0, 3).map(function (id, k) { return '<span class="rq-im"><img alt="" data-rqth="' + esc(id) + '">' + (k === 2 && ids.length > 3 ? '<span class="rq-pl">+' + (ids.length - 3) + '</span>' : '') + '</span>'; }).join("") + '</div>' : '') +
      (x.rq ? '<div class="rv-lk">' + svg(RV_LK, 14, 2.4) + '<span>요청 · ' + esc(x.rq.title) + '</span></div>' : '') +
      '<div class="rq-c-ft">' + rqWho(x.by, x.rank) + '<span class="rq-dot"></span><span class="rq-tm">' + esc(rqDay(x.at)) + '</span></div></article>';
  }
  function rvColsHtml() {
    var L = rvShown(), C = [[], [], []]; L.forEach(function (x) { C[RV_COL[x.st] || 0].push(x); }); C.forEach(function (c) { c.sort(rvNewer); });
    var f = !!RV.q.trim(), nm = ["미확인", "진행 중", "완료"], none = ["확인할 글이 없어요.", "진행 중인 글이 없어요.", "아직 완료된 글이 없어요."], ci = Math.max(0, RV_CK.indexOf(RV.col));
    return '<div class="rq-seg rv-seg" role="group" aria-label="보기" data-col="' + RV_CK[ci] + '"><i class="rq-seg-i" aria-hidden="true"></i>' + nm.map(function (n, i) { return '<button type="button" data-oa="rvcol" data-col="' + RV_CK[i] + '" aria-pressed="' + (i === ci) + '">' + n + '<span class="n">' + C[i].length + '</span></button>'; }).join("") + '</div>' +
      '<div class="rq-cols rv-cols" data-col="' + RV_CK[ci] + '">' + C.map(function (list, i) { return '<section class="rq-col rv-col" data-k="' + RV_CK[i] + '" data-n="' + list.length + '"><div class="rq-colh"><span class="tt">' + nm[i] + '</span><span class="n">' + list.length + '</span></div>' + (list.length ? list.map(rvCardHtml).join("") : '<div class="rq-none">' + (f ? "찾는 글이 없어요." : none[i]) + '</div>') + '</section>'; }).join("") + '</div>';
  }
  function rvBarHtml() {
    return '<div class="oa-tools rq-bar rv-bar"><label class="ob-srch">' + svg(IC.srch, 18, 2.3) + '<input type="search" id="rvQ" placeholder="제목 · 작성자 검색" autocomplete="off" value="' + esc(RV.q) + '" aria-label="개발 요청 글 검색"></label><span class="sp"></span>' +
      (RV.d ? '<button type="button" class="rq-new" data-oa="rvnew">' + svg(IC.plus, 18, 2.6) + '개발 요청</button>' : '') + '</div>';
  }
  function rvHtml() {
    if (RV.d) return rvColsHtml();
    if (RV.err) return '<div class="oa-empty rq-fail"><b>' + (RV.err === "unknown" ? "사번 목록 코드를 새 버전(v75)으로 배포해야 돼요" : RV.err === "no" ? "개발 페이지 권한이 있어야 볼 수 있어요." : "개발 요청 글을 불러오지 못했어요.") + '</b>' + (RV.err === "fail" ? '<button type="button" class="ob-btn ob-b2" data-oa="rvretry">다시 시도</button>' : '') + '</div>';
    var sk = function (n) { var h = '<div class="rq-col"><i class="rq-skh"></i>'; for (var i = 0; i < n; i++) h += '<i class="rq-skc"></i>'; return h + '</div>'; };
    return '<p class="rq-vh" role="status">개발 요청 글 불러오는 중…</p>' + (RV.sk ? '<div class="rq-cols rv-cols rq-skel" aria-hidden="true">' + sk(3) + sk(2) + sk(1) + '</div>' : '');
  }
  /* 아래쪽(세 줄)만 다시 그림 — 업무요청과 같은 식(rqPatch · rqFlip): 그대로인 카드는 그 요소 그대로 · 줄을 옮긴 카드는 날아감 · 지워진 카드는 먼저 옅어짐. 상태가 바뀐 카드는 딱지가 튐 */
  function rvRepaint(opt) {
    opt = opt || {}; nbRev();
    var box = V && V.querySelector(".rv-wrap"), bar = V && V.querySelector(".rv-bar"); if (!box || !bar) { RQ.force = true; draw(); return; }
    var anim = !opt.still && !H.reduce && !!box.animate && !V.hidden, cols = box.querySelector(":scope > .rq-cols:not(.rq-skel)");
    if (anim && cols && RV.d && !opt._g) {
      var have = {}; rvItems().forEach(function (x) { have[x.id] = 1; });
      var gone = Array.prototype.filter.call(cols.querySelectorAll(".rq-c"), function (c) { return !have[c.getAttribute("data-id")] && c.offsetParent; });
      if (gone.length) {
        if (!RV.goneT) {
          gone.forEach(function (c) { var o = getComputedStyle(c).opacity; rqStop(c); c.style.pointerEvents = "none"; c.animate([{ opacity: o, transform: "none" }, { opacity: 0, transform: "scale(.97)" }], { duration: 160, easing: "ease-in", fill: "forwards" }); });
          RV.goneT = setTimeout(function () { RV.goneT = 0; if (rvOn()) rvRepaint({ _g: 1 }); }, 160);
        }
        return;
      }
    }
    var old = null, oldN = null, oldS = {};
    if (cols) Array.prototype.forEach.call(cols.querySelectorAll(".rq-c"), function (c) { oldS[c.getAttribute("data-id")] = c.getAttribute("data-st"); });
    if (anim && cols) {
      old = {}; Array.prototype.forEach.call(cols.querySelectorAll(".rq-c"), function (c) { if (!c.offsetParent) return; var r = c.getBoundingClientRect(); old[c.getAttribute("data-id")] = { l: r.left, t: r.top, col: rqColOf(c) }; });
      oldN = Array.prototype.map.call(cols.querySelectorAll(".rq-colh .n"), function (n) { return n.textContent; });
    }
    var nb = bar.querySelector(".rq-new");
    if (RV.d && !nb) { bar.insertAdjacentHTML("beforeend", '<button type="button" class="rq-new" data-oa="rvnew">' + svg(IC.plus, 18, 2.6) + '개발 요청</button>'); rqUp(bar.querySelector(".rq-new"), 10, 320); } else if (!RV.d && nb) nb.remove();
    rqPatch(box, rvHtml()); rqThumbs();
    if (old) { rqFlip(box, old, oldN, opt); Array.prototype.forEach.call(box.querySelectorAll(".rq-c"), function (c) { var s0 = oldS[c.getAttribute("data-id")]; if (s0 && s0 !== c.getAttribute("data-st")) rqBump(c.querySelector(".rv-st")); }); }
    else Array.prototype.forEach.call(box.querySelectorAll(".rq-none"), function (n) { n._seen = 1; });
  }
  function rvSend(act, body, fail) {
    var my = RV.sq = (RV.sq || 0) + 1, who0 = RV.who;
    var p = (RV.chain || Promise.resolve()).then(function () { return H.gate(act, body); }).then(function (r) {
      if (!r || !r.ok) { var er = new Error((r && r.error) || "fail"); er.r = r; throw er; }
      return rqSettled().then(function () { if (my === RV.sq && who0 === RV.who) { rvTake(r); if (rvOn()) rvRepaint(); if (RV.view) rvViewPaint(); } return r; });
    });
    RV.chain = p.catch(function () {});
    return p.catch(function (e) { return rqSettled().then(function () { if (who0 === RV.who) { H.toast(String(e && e.message) === "stale" ? "글이 바뀌어서 새로 불러왔어요." : fail || "바꾸지 못했어요. 다시 시도해 주세요."); RV.P = null; rvLoad(true); } throw e; }); });   /* 창을 열어 둔 사이 글이 바뀌었으면 누른 일은 하지 않고 새 내용으로 */
  }
  /* ---- 글 보기 창 ---- */
  function rvVS() { return RQ.ov ? RQ.ov.querySelector(".rv-view:not(.rq-bye)") : null; }
  function rvViewOpen(id, from) {
    var x = rvItem(id); if (!x) return;
    if (RQ.outFin) RQ.outFin();
    var o = rqOv(), was = !o.hidden; RV.view = id; RV.cmp = null; RV.back = from || d.activeElement;
    var old = rvVS(); if (old) old.remove();
    var sh = d.createElement("section"); sh.className = "rq-sheet rv-sheet rv-view"; sh.setAttribute("role", "dialog"); sh.setAttribute("aria-modal", "true"); sh.setAttribute("aria-labelledby", "rvVT"); sh.tabIndex = -1;
    o.appendChild(sh); rvViewPaint(); rqOvSync();
    if (!was) rqDim(true); rqSheetIn(sh); sh.focus({ preventScroll: true });
  }
  function rvViewClose(silent) {
    if (!RV.view) return;
    RV.view = ""; RV.cmp = null; var sh = rvVS(), b = RV.back; RV.back = null;
    if (silent) { if (sh) sh.remove(); rqOvSync(); return; }
    rqSheetOut(sh, !RV.w);
    if (b && b.focus && d.contains(b)) b.focus({ preventScroll: true });
  }
  function rvEdt(e) { return e.eby ? '<span class="rv-edt">(' + esc(e.eby) + ' 수정)</span>' : ''; }   /* #601 ② 마지막에 고친 사람 */
  function rvLogHtml(x) {
    var ba = function (i) { return g76() ? '<span class="rv-ba"><button type="button" data-rv="ledit" data-i="' + i + '">수정</button><button type="button" class="bd" data-rv="ldel" data-i="' + i + '">삭제</button></span>' : ''; };
    return x.log.map(function (e, i) {
      if (e.k === "st") return '<div class="rv-ln mv">' + svg(RV_AR, 14, 2.6) + '<b>' + (RV_ST[e.t] || "") + '</b><span>' + esc(rqDay(e.at)) + ' · ' + esc(e.by) + '</span></div>';
      if (e.k === "go") return '<div class="rv-ln">' + svg(RV_AR, 14, 2.6) + '<b>개발 요청</b><span>' + esc(rqDay(e.at)) + ' · ' + esc(e.by) + '</span></div>';
      if (e.k === "ok") return '<div class="rv-ln ok">' + svg(RQ_CK, 14, 3) + '<b>확인 완료</b><span>' + esc(rqDay(e.at)) + ' · ' + esc(e.by) + '</span></div>';
      if (e.k === "dev") return '<div class="rv-bk dev" data-t="' + esc(e.t) + '" data-i="' + i + '"><div class="rv-bk-h"><span class="rv-tg" data-t="' + esc(e.t) + '">' + (RV_ST[e.t] || "") + '</span><span class="rq-wn"><b>개발팀</b></span><span class="rq-dot"></span><span class="rq-tm">' + esc(rqDay(e.at)) + '</span>' + rvEdt(e) + (e.t === "done" && e.dep ? '<span class="rv-dep">배포 ' + esc(e.dep) + '</span>' : '') + ba(i) + '</div><div class="rv-bk-b">' + rqBodyHtml(e.body) + '</div></div>';
      return '<div class="rv-bk" data-i="' + i + '"><div class="rv-bk-h"><span class="rv-tg">' + (RV_NK[e.k] || "") + '</span>' + rqWho(e.by, e.rank) + '<span class="rq-dot"></span><span class="rq-tm">' + esc(rqDay(e.at)) + '</span>' + rvEdt(e) + ba(i) + '</div><div class="rv-bk-b">' + rqBodyHtml(e.body) + '</div></div>';
    }).join("");
  }
  /* 연결된 요청 글(읽기만): 넓은 화면 = 오른쪽 칸(.rv-r) · 980px 이하 = 쓴 사람 줄 아래 접힌 줄(.rv-fold — 누르면 펼쳐짐) */
  function rvReqIn(q) {
    return '<div class="rv-rh"><span class="lb">요청 글</span><span class="rq-pt">' + esc(q.part) + '</span></div><h3 class="rv-rt">' + esc(q.title) + '</h3><div class="rq-shm">' + rqWho(q.by, q.rank) + '<span class="rq-dot"></span><span class="rq-tm">' + esc(rqDay(q.at)) + '</span></div>' +
      '<div class="rv-rb"><div class="rq-org">' + rqBodyHtml(q.body) + '</div>' + (q.log || []).map(function (e) {
        if (e.k === "done") return '<div class="rq-ev">' + svg(RQ_CK, 14, 3) + '완료<i>' + esc(rqDay(e.at)) + ' · ' + esc(e.by) + '</i></div>';
        return '<div class="rq-more"><div class="rq-more-h"><span class="rq-mt">보완요청</span>' + rqWho(e.by, e.rank) + '<span class="rq-dot"></span><span class="rq-tm">' + esc(rqDay(e.at)) + '</span></div><div class="rq-more-b">' + rqBodyHtml(e.body) + '</div></div>';
      }).join("") + '</div>';
  }
  function rvReqHtml(q, open) {
    if (!q) return { side: "", fold: "" };
    var inn = rvReqIn(q);
    return { side: '<aside class="rv-r" aria-label="연결된 요청 글">' + inn + '</aside>',
      fold: '<div class="rv-fold' + (open ? ' on' : '') + '"><button type="button" class="rv-fh" data-rv="fold" aria-expanded="' + !!open + '">' + svg(RV_LK, 14, 2.4) + '<span>요청 · ' + esc(q.title) + '</span>' + svg(RV_DN, 16, 2.6) + '</button><div class="rv-fb">' + inn + '</div></div>' };
  }
  /* #601 ② (라) 상태 바꾸기: 맨 위 딱지 + 꺾쇠 → 메뉴(작성 중 · 개발 요청 · 보류 · 확인 완료 · 지금 상태에 체크). 질문 · 반영됨은 개발팀 답으로만 되므로 없음 */
  function rvMnHtml(st) {
    return '<span class="rv-sb"><button type="button" data-rv="stm" aria-haspopup="menu" aria-expanded="false" title="상태 바꾸기">' + rvStHtml(st) + svg(RV_DN, 14, 2.6) + '</button><span class="rv-mn" role="menu" aria-label="상태 바꾸기">' +
      ["draft", "req", "hold", "ok"].map(function (s) { return '<button type="button" role="menuitemradio" aria-checked="' + (s === st) + '" data-rv="stv" data-s="' + s + '">' + rvStHtml(s) + svg(RQ_CK, 14, 3) + '</button>'; }).join("") + '</span></span>';
  }
  function rvMn(on) {   /* 열림 -6px 에서 0.16초 · 닫힘 0.11초 · 꺾쇠 180도(CSS). 돌려주는 값 = 바뀌었는지 */
    var sh = rvVS(), sb = sh && sh.querySelector(".rv-sb"); if (!sb || sb.classList.contains("on") === !!on) return false;
    var mn = sb.querySelector(".rv-mn"); sb.classList.toggle("on", !!on); sb.firstChild.setAttribute("aria-expanded", String(!!on)); rqStop(mn);
    if (on) { sb.classList.add("mo"); rqAn(mn, [{ opacity: 0, transform: "translateY(-6px)" }, { opacity: 1, transform: "none" }], 160); if (!rvMn.b) { rvMn.b = 1; d.addEventListener("mousedown", function (e) { if (!(e.target.closest && e.target.closest(".rv-sb"))) rvMn(false); }, true); } return true; }
    var a = rqAn(mn, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-4px)" }], 110, 0, "ease-in", "forwards"), fin = function () { if (!sb.classList.contains("on")) { sb.classList.remove("mo"); rqStop(mn); } };
    if (a) { a.onfinish = fin; setTimeout(fin, 180); } else fin(); return true;
  }
  function rvSetSt(t) {
    var id = RV.view, x = rvItem(id); rvMn(false); if (!x || x.st === t) return;
    var go = function () { var z = rvItem(id); if (!z || z.st === t) return; RV.col = RV_CK[RV_COL[t] || 0]; rvSend("revState", { id: id, t: t, seen: z.sig }).then(function () { H.toast("상태를 바꿨어요"); }, function () {}); };
    if (t === "req") rvAskGo(go); else go();
  }
  function rvViewPaint() {
    var sh = rvVS(), x = rvItem(RV.view); if (!sh) return; if (!x) { rvViewClose(true); return; }
    var me = rvMe(), st = x.st, top = sh.scrollTop, cmp = RV.cmp && RV.cmp.el, Q = rvReqHtml(x.rq, RV.fold === x.id);
    var b2 = function (a, t) { return '<button type="button" class="ob-btn ob-b2' + (a === "del" ? " del" : "") + '" data-rv="' + a + '">' + t + '</button>'; }, b1 = function (a, t, ic) { return '<button type="button" class="ob-btn ob-b1" data-rv="' + a + '">' + (ic || "") + t + '</button>'; };
    var L = (st === "draft" || g76() ? b2("edit", "수정") + b2("del", "삭제") : "") + (st === "req" ? '<span class="rv-hint">개발팀이 영업일 오전 9시에 읽어요.</span>' : "");   /* #601 ② 여섯 상태 모두 */
    var R = st === "draft" ? b1("go", "개발 요청") : st === "req" || st === "hold" ? b2("add", "추가") + (me.master ? b1("dev", "개발팀 답") : "") : st === "ask" ? b1("ans", "답하기") : st === "done" ? b2("re", "보완요청") + b1("ok", "확인 완료", svg(RQ_CK, 14, 3)) : b2("re", "보완요청");
    sh.setAttribute("data-id", x.id); sh.setAttribute("data-st", st); sh.setAttribute("data-link", x.rq ? "1" : "0");
    var html = '<button type="button" class="rv-q" data-rv="guide" aria-label="가이드 다시 보기" title="이 창 가이드를 다시 봐요"><i>?</i></button><button type="button" class="rq-x" data-rv="close" aria-label="닫기">' + svg(IC.x, 18, 2.4) + '</button><div class="rv-2"><div class="rv-l">' +
      '<div class="rq-sh">' + (g76() ? rvMnHtml(st) : rvStHtml(st)) + (x.rq ? '<span class="rq-pt">' + esc(x.rq.part) + '</span>' : '<span class="rv-self">직접 추가</span>') + '</div>' +
      '<h2 class="rq-sht" id="rvVT">' + esc(x.title) + '</h2><div class="rq-shm">' + rqWho(x.by, x.rank) + '<span class="rq-dot"></span><span class="rq-tm">' + esc(rqDay(x.at)) + '</span>' + rvEdt(x) + '</div>' + Q.fold +
      '<div class="rq-shb"><div class="rq-org">' + rqBodyHtml(x.body) + '</div>' + rvLogHtml(x) + '</div>' +
      (cmp ? '' : '<div class="rq-shf">' + L + '<span class="sp"></span>' + R + '</div>') + '</div>' + Q.side + '</div>';
    if (sh._h === html && !!cmp === !!sh.querySelector(".rq-cmp")) return;
    var fa = d.activeElement && sh.contains(d.activeElement) && !(cmp && cmp.contains(d.activeElement)) ? d.activeElement.getAttribute("data-rv") : "";
    if (cmp && cmp.parentNode) cmp.parentNode.removeChild(cmp);
    var p0 = sh._sig, p1 = { st: st, n: x.log.length, cmp: !!cmp, id: x.id }; sh._sig = p1;
    sh._h = html; sh.innerHTML = html;
    if (p0 && p0.id === p1.id && !H.reduce) {
      if (p0.st !== p1.st) rqBump(sh.querySelector(".rq-sh .rv-st"));   /* 상태 딱지 1.22배 → 1배 0.24초 */
      if (p1.n > p0.n) { var lastE = sh.querySelector(".rq-shb > :last-child"); if (lastE && lastE.classList.contains("rv-bk")) rqUp(lastE, 10, 240); else if (lastE && lastE.classList.contains("rv-ln")) rqUp(lastE, 6, 220); }   /* #596 ⑬ 기록 상자가 붙을 때 10px 아래에서 0.24초 */
      if ((p0.cmp && !p1.cmp) || p0.st !== p1.st) rqUp(sh.querySelector(".rq-shf"), 6, 200);
    }
    if (fa) { var fb = sh.querySelector('[data-rv="' + fa + '"]'); if (fb) fb.focus({ preventScroll: true }); else sh.focus({ preventScroll: true }); }
    sh.setAttribute("data-compose", cmp ? "1" : "0");
    if (cmp && RV.cmp.k === "edit") {   /* #601 ② (다) 고치는 칸은 그 상자 자리에 · 그사이 글이 바뀌었으면 닫음 */
      var bx = x.sig === RV.cmp.sig ? sh.querySelector('.rq-shb > .rv-bk[data-i="' + RV.cmp.i + '"]') : null; if (bx) { bx.style.display = "none"; bx.parentNode.insertBefore(cmp, bx.nextSibling); } else RV.cmp = null;
    } else if (cmp) { var okK = RV.cmp.k === "add" ? (st === "req" || st === "hold") : RV.cmp.k === "ans" ? st === "ask" : RV.cmp.k === "re" ? (st === "done" || st === "ok") : (st === "req" || st === "hold") && me.master; if (okK) sh.querySelector(".rv-l").appendChild(cmp); else RV.cmp = null; }
    if (!RV.cmp && cmp) { sh._h = ""; rvViewPaint(); return; }
    rqImgFill(sh); sh.scrollTop = top;
  }
  /* ---- 남기는 칸(추가 · 답 · 다시 요청 · 개발팀 답) — 업무요청의 보완요청 쓰는 칸과 같은 것 ---- */
  function rvCmpOpen(k, i) {
    var x = rvItem(RV.view), sh = rvVS(); if (!x || !sh || RV.cmp) return;
    var e0 = k === "edit" ? x.log[i] : null; if (k === "edit" && !e0) return;   /* #601 ② (다) 기록 고치기 — 머리 딱지는 그 상자 그대로 */
    var el = d.createElement("div"); el.className = "rq-cmp"; el.setAttribute("data-k", k); if (k === "dev") el.setAttribute("data-t", "done");
    el.innerHTML = '<div class="rq-hh"><span class="rv-tg"' + (e0 && e0.k === "dev" ? ' data-t="' + esc(e0.t) + '"' : '') + '>' + (e0 ? (e0.k === "dev" ? RV_ST[e0.t] || "" : RV_NK[e0.k]) : RV_NK[k]) + '</span>' + (k === "dev" ? '<span class="rv-ty" role="group" aria-label="답 종류"><i class="ind" aria-hidden="true"></i><button type="button" data-rv="ty" data-t="done" aria-pressed="true">반영됨</button><button type="button" data-rv="ty" data-t="ask" aria-pressed="false">질문</button><button type="button" data-rv="ty" data-t="hold" aria-pressed="false">보류</button></span>' : '') + '</div>' +
      edHtml(k === "dev" ? RV_PH.done : e0 ? "내용" : RV_PH[k], k === "dev" ? "개발팀 답" : e0 ? "내용" : RV_PH[k]).replace('<span class="sp"></span>', (k === "dev" ? '<label class="rv-depw"><span>배포</span><input class="rv-depi" aria-label="배포 번호" placeholder="번호" inputmode="numeric" maxlength="4" autocomplete="off"></label>' : '') + '<span class="sp"></span>') +
      '<div class="rq-bt"><span class="sp"></span><button type="button" class="ob-btn ob-b2" data-rv="ccancel">취소</button><button type="button" class="ob-btn ob-b1" data-rv="csave" disabled>' + (e0 ? "저장" : "남기기") + '</button></div><p class="rq-er r" role="alert"></p>';
    var C = RV.cmp = { el: el, busy: false, k: k, t: k === "dev" ? "done" : "", i: i, sig: x.sig, b0: "" }, ed = el.querySelector(".rq-ed"), dp = el.querySelector(".rv-depi");
    el._rev = 1; if (e0) { edFill(ed, e0.body); C.b0 = edText(ed).trim(); }
    rvViewPaint();
    edWire(el, x.id, function () { var b = el.querySelector('[data-rv="csave"]'); if (b && !C.busy) b.disabled = !edHas(ed) || edBusy(ed); var er = el.querySelector(".rq-er.r"); if (er && er.textContent && !C.busy) rqErr(er, ""); });
    if (e0) rqImgFill(el);
    if (dp) dp.addEventListener("input", function () { var v = dp.value.replace(/\D/g, "").slice(0, 4); if (v !== dp.value) dp.value = v; });
    rqUp(el, 10, 240);
    ed.focus({ preventScroll: true }); if (el.scrollIntoView) el.scrollIntoView({ block: "nearest", behavior: H.reduce ? "auto" : "smooth" });
  }
  function rvCmpType(t) {   /* 답 종류 고르기: 고른 판이 옆 칸으로 0.22초(CSS) · 빈 칸 글이 바뀜 */
    var C = RV.cmp; if (!C || C.k !== "dev" || C.busy || C.t === t) return; C.t = t; C.el.setAttribute("data-t", t);
    Array.prototype.forEach.call(C.el.querySelectorAll(".rv-ty button"), function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-t") === t)); });
    C.el.querySelector(".rq-ed").setAttribute("data-ph", RV_PH[t]);
  }
  function rvCmpDrop() { RV.cmp = null; rvViewPaint(); var sh = rvVS(); if (sh) sh.focus({ preventScroll: true }); }
  function rvCmpClose() {
    var C = RV.cmp; if (!C || C.busy) return; var ed = C.el.querySelector(".rq-ed");
    if (C.k === "edit" ? edText(ed).trim() === C.b0 && !edBusy(ed) : !edHas(ed) && !edBusy(ed) && !ed.querySelector(".rq-im:not(.out)")) { rvCmpDrop(); return; }
    H.modal.ask({ title: "쓰던 글을 지울까요?", body: "닫으면 쓰던 글이 사라져요.", cancel: "계속 쓰기", ok: "지우기", danger: true, onOk: rvCmpDrop });
  }
  function rvCmpSave() {
    var C = RV.cmp, id = RV.view, x = rvItem(id); if (!C || C.busy || !x) return;
    var el = C.el, ed = el.querySelector(".rq-ed"), ok = el.querySelector('[data-rv="csave"]'), er = el.querySelector(".rq-er.r"), body = edText(ed).trim(), dp = el.querySelector(".rv-depi");
    if (!edHas(ed) || edBusy(ed)) return;
    C.busy = true; ok.disabled = true; rqBusy(ok, true); rqErr(er, ""); el.querySelector('[data-rv="ccancel"]').disabled = true;
    var req = { id: id, k: C.k, body: body, seen: x.sig }; if (C.k === "dev") { req.t = C.t; if (C.t === "done" && dp && dp.value) req.dep = dp.value; }
    var edi = C.k === "edit"; if (edi) req = { id: id, i: C.i, body: body, seen: C.sig };
    H.gate(edi ? "revLogEdit" : "revNote", req).then(function (r) {
      if (!r || !r.ok) throw new Error((r && r.error) || "fail");
      RV.cmp = null; rvTake(r);
      if (edi) { if (RV.view) rvViewPaint(); rvRepaint(); var s9 = rvVS(); if (s9) { s9.focus({ preventScroll: true }); rqAn(s9.querySelector('.rq-shb > .rv-bk[data-i="' + C.i + '"]'), [{ opacity: .35 }, { opacity: 1 }], 320, 0, "ease"); } H.toast("저장했어요"); return; }
      if (RV.view) rvViewPaint();
      rvRepaint();
      var sh = rvVS(); if (sh) { sh.focus({ preventScroll: true }); var box = sh.querySelector(".rq-shb > :last-child"); if (box && box.scrollIntoView) box.scrollIntoView({ block: "nearest", behavior: H.reduce ? "auto" : "smooth" }); }
      H.toast(C.k === "add" ? "추가를 남겼어요" : C.k === "ans" ? "답을 남겼어요" : C.k === "re" ? "보완요청을 남겼어요" : "개발팀 답을 남겼어요");
    }).catch(function (e) {
      if (RV.cmp !== C) return;
      if (/^(stale|state|none)$/.test(String(e && e.message))) { RV.cmp = null; H.toast("글이 바뀌어서 새로 불러왔어요."); RV.P = null; rvLoad(true); return; }
      C.busy = false; rqBusy(ok, false); ok.disabled = false; el.querySelector('[data-rv="ccancel"]').disabled = false; rqErr(er, edi ? "저장하지 못했어요. 다시 시도해 주세요." : "남기지 못했어요. 다시 시도해 주세요.");
    });
  }
  /* #601 ② (다) 기록 지우기: 확인 → 그 상자가 옅어지고(0.14초) 아래 것들이 올라옴(0.24초). 상태는 그대로 · 개발 요청 · 확인 완료 같은 줄은 못 지움 */
  function rvLogDel(i) {
    var id = RV.view, x = rvItem(id); if (!x || !x.log[i] || RV.cmp) return; var sig = x.sig;
    H.modal.ask({ title: "이 글을 삭제할까요?", body: "삭제하면 되돌릴 수 없어요.", ok: "삭제", danger: true, onOk: function () {
      var sh = rvVS(), bx = sh && sh.querySelector('.rq-shb > .rv-bk[data-i="' + i + '"]'), t0 = {};
      rqNext0(function () { if (bx) { bx.style.pointerEvents = "none"; rqAn(bx, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(.98)" }], 140, 0, "ease-in", "forwards"); } });
      var tops = function () { return sh ? Array.prototype.map.call(sh.querySelectorAll(".rq-shb > *, .rv-l > .rq-shf"), function (e) { return e.getBoundingClientRect().top; }) : []; };
      H.gate("revLogDel", { id: id, i: i, seen: sig }).then(function (r) {
        if (!r || !r.ok) throw new Error((r && r.error) || "fail");
        return new Promise(function (ok) { setTimeout(ok, 150); }).then(function () {
          var a = tops(), k = bx ? Array.prototype.indexOf.call(bx.parentNode.children, bx) : -1; rvTake(r); if (RV.view) rvViewPaint(); rvRepaint();
          if (k > -1) { a.splice(k, 1); var b = sh.querySelectorAll(".rq-shb > *, .rv-l > .rq-shf"); Array.prototype.forEach.call(b, function (e, q) { var dy = a[q] - e.getBoundingClientRect().top; if (Math.abs(dy) > .5) rqAn(e, [{ transform: "translateY(" + dy + "px)" }, { transform: "none" }], 240); }); }
          H.toast("삭제했어요");
        });
      }).catch(function (e) { H.toast(/^(stale|state|none)$/.test(String(e && e.message)) ? "글이 바뀌어서 새로 불러왔어요." : "삭제하지 못했어요. 다시 시도해 주세요."); if (bx) { rqStop(bx); bx.style.pointerEvents = ""; } RV.P = null; rvLoad(true); });
    } });
  }
  /* ---- 검수 남기기 · 수정 창 ---- id = 고칠 글 · rq = 새 글에 연결할 요청 글({ id, part, title, body, by, rank, at, log }) */
  function rvWriteOpen(id, rq) {
    var x = id ? rvItem(id) : null; if (id && (!x || (x.st !== "draft" && !g76()))) return;
    var keep = !!x && x.st !== "draft";   /* #601 ② (나) 작성 중이 아닌 글: [취소] [저장] 둘뿐 · 저장해도 상태는 그대로 */
    if (RQ.outFin) RQ.outFin();
    var o = rqOv(), was = !o.hidden;
    if (RV.w) { rqOvSync(); var t0 = RV.w.el.querySelector(".rq-ti"); if (t0) t0.focus(); return; }
    var q = x ? x.rq : rq || null, Q = rvReqHtml(q, false);
    var sh = d.createElement("section"); sh.className = "rq-sheet rq-write rv-sheet rv-write"; sh.setAttribute("role", "dialog"); sh.setAttribute("aria-modal", "true"); sh.setAttribute("aria-labelledby", "rvWT"); sh.setAttribute("data-link", q ? "1" : "0");
    sh.innerHTML = '<button type="button" class="rv-q" data-rv="guide" aria-label="가이드 다시 보기" title="이 창 가이드를 다시 봐요"><i>?</i></button><button type="button" class="rq-x" data-rv="wclose" aria-label="닫기">' + svg(IC.x, 18, 2.4) + '</button><div class="rv-2"><div class="rv-l">' +
      '<div class="rq-sh"><span class="rq-hh" id="rvWT">' + (x ? "개발 요청 수정" : "개발 요청") + '</span>' + (q ? '' : '<span class="rv-self">직접 추가</span>') + '</div>' +
      '<input class="rq-ti" id="rvT" maxlength="' + ((RV.d && RV.d.max && RV.d.max.t) || 60) + '" aria-label="제목" placeholder="제목" autocomplete="off" value="' + esc(x ? x.title : "") + '">' + Q.fold + edHtml("고칠 내용", "내용") +
      '<div class="rq-shf"><span class="rq-hint">' + (keep ? (x.st === "req" ? "개발팀은 고친 글로 읽어요." : "저장해도 상태는 그대로예요.") : "개발 요청을 누르면 개발팀이 읽어요.") + '</span><span class="sp"></span><button type="button" class="ob-btn ob-b2" data-rv="wclose">취소</button>' + (keep ? '<button type="button" class="ob-btn ob-b1" data-rv="wsave" disabled>저장</button>' : '<button type="button" class="ob-btn ob-b2" data-rv="wsave" disabled>임시 저장</button><button type="button" class="ob-btn ob-b1" data-rv="wgo" disabled>개발 요청</button>') + '</div><p class="rq-er r" role="alert"></p></div>' + Q.side + '</div>';
    var vs = rvVS(), swap = !!(vs && !vs.hidden); if (swap) sh.hidden = true;
    o.appendChild(sh); sh._rev = 1;
    var W = RV.w = { id: id || "", req: q && !x ? q.id : "", el: sh, busy: false, keep: keep, t0: x ? x.title : "", b0: "", sig: x ? x.sig : "" }, ed = sh.querySelector(".rq-ed"), ti = sh.querySelector(".rq-ti");
    if (x) edFill(ed, x.body);
    var chk = function () { var off = !(ti.value.trim() && edHas(ed)) || edBusy(ed); if (!W.busy) Array.prototype.forEach.call(sh.querySelectorAll('[data-rv="wsave"], [data-rv="wgo"]'), function (b) { b.disabled = off; }); var er = sh.querySelector(".rq-er.r"); if (er && er.textContent && !W.busy) rqErr(er, ""); };
    edWire(sh, id || "", chk); ti.addEventListener("input", chk); ti.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); ed.focus(); } });
    W.b0 = edText(ed).trim(); rqImgFill(sh);
    var show = function () { if (RV.w !== W) return; if (vs) vs.hidden = true; sh.hidden = false; rqOvSync(); if (!was) rqDim(true); rqSheetIn(sh); ti.focus({ preventScroll: true }); };
    if (swap) rqSwap(vs, show); else show();
  }
  function rvWriteDirty() { var W = RV.w; if (!W) return false; var ed = W.el.querySelector(".rq-ed"), ti = W.el.querySelector(".rq-ti"); return ti.value.trim() !== String(W.t0).trim() || edText(ed).trim() !== W.b0 || edBusy(ed); }
  function rvWriteDrop() {
    var W = RV.w; if (!W) return; RV.w = null; var vs = rvVS();
    if (vs) { W.el.classList.add("rq-bye"); rqSwap(W.el, function () { W.el.remove(); vs.hidden = false; rqOvSync(); rqSheetIn(vs); vs.focus({ preventScroll: true }); }); return; }
    rqSheetOut(W.el, true); var nb = V && V.querySelector(".rq-new"); if (nb) nb.focus({ preventScroll: true });
  }
  function rvWriteClose() {
    var W = RV.w; if (!W || W.busy) return;
    if (!rvWriteDirty()) { rvWriteDrop(); return; }
    H.modal.ask({ title: "쓰던 글을 지울까요?", body: "닫으면 쓰던 글이 사라져요.", cancel: "계속 쓰기", ok: "지우기", danger: true, onOk: rvWriteDrop });
  }
  function rvWriteSave(go) {
    var W = RV.w; if (!W || W.busy) return;
    var sh = W.el, ed = sh.querySelector(".rq-ed"), ti = sh.querySelector(".rq-ti"), title = ti.value.trim(), body = edText(ed).trim(), er = sh.querySelector(".rq-er.r"), ok = sh.querySelector('[data-rv="' + (go ? "wgo" : "wsave") + '"]'), all = sh.querySelectorAll('[data-rv="wclose"], [data-rv="wsave"], [data-rv="wgo"]');
    if (!title || !edHas(ed) || edBusy(ed)) return;
    W.busy = true; Array.prototype.forEach.call(all, function (b) { b.disabled = true; }); rqBusy(ok, true); rqErr(er, "");
    var req = W.id ? { id: W.id, title: title, body: body, seen: W.sig } : { title: title, body: body }; if (!W.id && W.req) req.req = W.req; if (go) req.go = true;
    H.gate(W.id ? "revEdit" : "revAdd", req).then(function (r) {
      if (!r || !r.ok) { var e0 = new Error((r && r.error) || "fail"); e0.r = r; throw e0; }
      var id = r.added || r.saved || "", was = W.id; rvTake(r); RV.w = null;
      if (was) { RV.view = ""; RV.cmp = null; RV.back = null; var vs = rvVS(); if (vs) vs.remove(); }
      RV.q = ""; var qi = d.getElementById("rvQ"); if (qi) qi.value = ""; if (!W.keep) RV.col = go ? "dev" : "todo";
      rqSheetOut(sh, true);
      rqNext0(function () {
        if (rvOn()) rvRepaint();
        var c = V.querySelector('.rv-c[data-id="' + id + '"]');
        if (c) { if (was && !go) rqAn(c, [{ opacity: .35 }, { opacity: 1 }], 320, 0, "ease"); c.focus({ preventScroll: true }); }
        H.toast(go ? "개발팀에 요청했어요" : W.keep ? "저장했어요" : "임시 저장했어요");
      });
    }).catch(function (e) {
      if (RV.w !== W) return;
      var m = String(e && e.message);
      if (m === "dup" || m === "stale" || m === "state") {   /* 다른 분이 먼저 썼거나 · 그사이 바뀜 → 쓰던 창을 닫고 새로 받아 그 글을 보여 줌 */
        var tid = m === "dup" ? ((e.r && e.r.id) || "") : W.id; RV.w = null; RV.view = ""; RV.cmp = null; var vs = rvVS(); if (vs) vs.remove(); sh.remove(); rqOvSync();
        H.toast(m === "dup" ? "이미 개발 요청 글이 있어요." : "글이 바뀌어서 새로 불러왔어요."); RV.P = null; rvLoad(true).then(function () { if (tid && rvItem(tid) && rvOn()) rvViewOpen(tid); });
        return;
      }
      W.busy = false; rqBusy(ok, false); Array.prototype.forEach.call(all, function (b) { b.disabled = false; }); chkOff(sh, ed, ti);
      rqErr(er, "저장하지 못했어요. 다시 시도해 주세요.");
    });
  }
  function chkOff(sh, ed, ti) { var off = !(ti.value.trim() && edHas(ed)) || edBusy(ed); Array.prototype.forEach.call(sh.querySelectorAll('[data-rv="wsave"], [data-rv="wgo"]'), function (b) { b.disabled = off; }); }
  function rqNext0(fn) { if (w.requestAnimationFrame && !d.hidden) w.requestAnimationFrame(fn); else fn(); }
  function rvAskGo(fn) { H.modal.ask({ title: "개발팀에 요청할까요?", body: "요청하면 개발팀이 읽고 고치기 시작해요.", cancel: "취소", ok: "요청", onOk: fn }); }
  function rvGo(id) { var x = rvItem(id); if (!x || x.st !== "draft") return; rvAskGo(function () { var z = rvItem(id); if (!z) return; RV.col = "dev"; rvSend("revGo", { id: id, seen: z.sig }).then(function () { H.toast("개발팀에 요청했어요"); }, function () {}); }); }
  function rvOk(id) { var x = rvItem(id); if (!x || x.st !== "done") return; RV.col = "end"; rvSend("revOk", { id: id, seen: x.sig }).then(function () { H.toast("확인 완료로 바꿨어요"); }, function () {}); }
  function rvDel(id) {
    var x = rvItem(id); if (!x || (x.st !== "draft" && !g76())) return;
    H.modal.ask({ title: "개발 요청 글을 삭제할까요?", body: (RV_COL[x.st] === 1 ? "개발팀이 진행 중인 글이에요. " : "") + "삭제하면 되돌릴 수 없어요.", ok: "삭제", danger: true, onOk: function () {
      var z = rvItem(id); if (!z) return;
      RV.d.items = rvItems().filter(function (k) { return k.id !== id; });   /* 화면 먼저(확인 → 창 닫힘 → 카드가 옅어짐) · 창구가 못 지우면 되돌림 */
      rqNext0(function () { if (RV.view === id) rvViewClose(); rqNext0(function () { if (rvOn()) rvRepaint(); var nb = V.querySelector(".rq-new"); if (nb) nb.focus({ preventScroll: true }); }); });
      rvSend("revDel", { id: id, seen: z.sig }).then(function () { H.toast("삭제했어요"); }, function () {});
    } });
  }
  /* 업무요청 글에서 [검수 쓰기] · [검수 보기]: 검수 탭으로 넘어가서(탭 바꾸는 움직임 그대로) 쓰는 창(두 칸) 또는 그 글 보기 창 */
  function rvFromReq(rid) {
    var x = rqItem(rid); if (!x || !rvCan()) return;
    RV.jump = x.rv ? { view: x.rv.id } : { write: { id: x.id, part: x.part, title: x.title, body: x.body, by: x.by, rank: x.rank, at: x.at, log: (x.log || []).map(function (e) { return { k: e.k, at: e.at, by: e.by, rank: e.rank, body: e.body }; }) } };
    rqViewClose(true); tabGo("rev");
  }
  function rvPend() {
    var j = RV.jump; if (!j || !rvOn() || !RV.d) return; RV.jump = null;
    if (j.view) { if (rvItem(j.view)) rvViewOpen(j.view); return; }
    var dup = rvItems().filter(function (z) { return z.req === j.write.id; })[0];
    if (dup) { H.toast("이미 개발 요청 글이 있어요."); rvViewOpen(dup.id); } else rvWriteOpen("", j.write);
  }
  function rvEscape() { if (rvMn(false)) { var b9 = rvVS(); if (b9) b9 = b9.querySelector(".rv-sb > button"); if (b9) b9.focus({ preventScroll: true }); return; } if (RV.w) { rvWriteClose(); return; } if (RV.cmp) { rvCmpClose(); return; } rvViewClose(); }
  function rvAct(a, b, e) {
    if (a === "close") { rvViewClose(); return; }
    if (a === "guide") { gtAgainWin(); return; }   /* #597 ⑥ 창 오른쪽 위 [?] */
    if (a === "fold") { var f = b.closest(".rv-fold"), on = !f.classList.contains("on"); f.classList.toggle("on", on); b.setAttribute("aria-expanded", String(on)); if (RV.view) RV.fold = on ? RV.view : ""; if (on) { rqImgFill(f); rqUp(f.querySelector(".rv-fb"), 6, 200); } return; }
    if (a === "edit") { rvWriteOpen(RV.view); return; }
    if (a === "del") { rvDel(RV.view); return; }
    if (a === "stm") { rvMn(b.getAttribute("aria-expanded") !== "true"); return; }   /* #601 ② */
    if (a === "stv") { rvSetSt(b.getAttribute("data-s")); return; }
    if (a === "ledit") { rvCmpOpen("edit", +b.getAttribute("data-i")); return; }
    if (a === "ldel") { rvLogDel(+b.getAttribute("data-i")); return; }
    if (a === "go") { rvGo(RV.view); return; }
    if (a === "ok") { rvOk(RV.view); return; }
    if (a === "add" || a === "ans" || a === "re" || a === "dev") { rvCmpOpen(a); return; }
    if (a === "ty") { rvCmpType(b.getAttribute("data-t")); return; }
    if (a === "ccancel") { rvCmpClose(); return; }
    if (a === "csave") { rvCmpSave(); return; }
    if (a === "wclose") { rvWriteClose(); return; }
    if (a === "wsave") { rvWriteSave(false); return; }
    if (a === "wgo") { rvAskGo(function () { rvWriteSave(true); }); return; }
  }
  function rvClick(a, b, e) {
    if (a === "rvretry") { RV.err = ""; rvRepaint({ still: true }); rvLoad(); return true; }
    if (!RV.d) return true;
    if (a === "rvopen") { rvViewOpen(b.dataset.id, b); return true; }
    if (a === "rvnew") { rvWriteOpen("", null); return true; }
    if (a === "rvcol") {   /* 980px 이하: 세 줄 가운데 하나만 보임 — 고른 판 0.22초 · 나가는 줄 0.12초 → 들어오는 카드 */
      var to = RV_CK.indexOf(b.dataset.col) > -1 ? b.dataset.col : "todo"; if (to === RV.col) return true;
      var cur = V.querySelector('.rv-cols:not(.rq-skel) .rv-col[data-k="' + RV.col + '"]'), seg = V.querySelector(".rv-seg"); RV.col = to;
      if (seg) { seg.setAttribute("data-col", to); Array.prototype.forEach.call(seg.querySelectorAll("button"), function (z) { z.setAttribute("aria-pressed", String(z.getAttribute("data-col") === to)); }); }
      var go = function () { RV.colT = 0; if (cur) rqStop(cur); rvRepaint({ still: true }); var n = 0, vh = innerHeight; Array.prototype.forEach.call(V.querySelectorAll('.rv-cols .rv-col[data-k="' + to + '"] > :not(.rq-colh)'), function (c) { if (c.offsetParent && c.getBoundingClientRect().top <= vh) rqUp(c, 14, 360, 50 * n++); }); };
      clearTimeout(RV.colT);
      if (H.reduce || !cur || !cur.animate) go(); else { rqStop(cur); cur.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-6px)" }], { duration: 120, easing: "ease-in", fill: "forwards" }); RV.colT = setTimeout(go, 120); }
      return true;
    }
    return true;
  }
  /* 개발팀이 읽는 길(마스터 로그인으로 · 화면을 거치지 않고 창구에 바로): 개발 요청 상태인 글만 + 연결된 요청 글. 작성 중 글은 여기에 안 나옴 */
  function rvDevRead() {
    return H.gate("revList").then(function (r) {
      if (!r || !r.ok) return { ok: false, error: (r && r.error) || "fail" };
      return { ok: true, master: !!(r.me && r.me.master), items: (r.items || []).filter(function (x) { return x.st === "req"; }).map(function (x) { return { id: x.id, sig: x.sig, title: x.title, body: x.body, by: x.by, at: x.at, log: x.log, req: x.rq ? { id: x.rq.id, part: x.rq.part, title: x.rq.title, body: x.rq.body, by: x.rq.by, at: x.rq.at, log: x.rq.log } : null }; }) };
    }, function () { return { ok: false, error: "net" }; });
  }
  function rvDevAnswer(id, t, body, dep, sig) {
    var req = { id: String(id || ""), k: "dev", t: String(t || ""), body: String(body || "") }; if (dep) req.dep = String(dep); if (sig) req.seen = String(sig);
    return H.gate("revNote", req).then(function (r) {
      if (!r || !r.ok) return { ok: false, error: (r && r.error) || "fail" };
      if (RV.who === String((H.who() || {}).sabun || "")) { rvTake(r); if (rvOn()) rvRepaint(); if (RV.view) rvViewPaint(); }
      return { ok: true, id: r.noted };
    }, function () { return { ok: false, error: "net" }; });
  }

  /* ===== #597 검수 가이드 — 목록 · 쓰는 창 · 글 보기 창(상태마다) · 업무요청 화면(검수 담당 · 마스터에게만) =====
     모양 · 움직임은 OBTour 그대로. 단계마다 이름을 따로 기억(창구 tourSet 은 이름에 영어 소문자만 받음):
     #601 ① 저절로 뜨는 때는 딱 두 번 — 개발 탭에 처음 들어왔을 때(revtab) · 업무요청 탭에 처음 들어왔을 때(rqrvmark). 그 화면의 단계를 하나라도 본 계정은 본 것으로 침 · 봤음은 뜨는 순간 적음.
     그 뒤로는(글 보기 창 · 쓰는 창은 처음부터) [?]를 눌러야만 뜸 — 지금 화면에 있는 단계 전부 */
  var GTT = 0, GTN = 0, GT_L = /^(rev|rvw|rvv|rvs)/, GT_Q = /^rqrv/;
  function gtSab() { return String((H.who() || {}).sabun || ""); }
  function gtVis(el) { return el && el.getClientRects().length && (el.offsetWidth || el.offsetHeight) ? el : null; }
  /* 여러 요소를 한 구멍으로: 묶은 네모를 돌려주는 가짜 요소(엔진은 자리 · 보임 · 스크롤만 물어봄). more = 구멍 여백에 더할 값 · clip = 그 요소의 보이는 범위 안으로 자름 */
  function gtBox(list, more, clip) {
    var a = list.filter(gtVis); if (!a.length) return null; more = more || 0;
    return { offsetWidth: 1, offsetHeight: 1, getClientRects: function () { return [1]; }, scrollIntoView: function (o) { a[0].scrollIntoView(o); },
      getBoundingClientRect: function () {
        var l = 1e9, t = 1e9, r = -1e9, b = -1e9; a.forEach(function (e) { var q = e.getBoundingClientRect(); l = Math.min(l, q.left); t = Math.min(t, q.top); r = Math.max(r, q.right); b = Math.max(b, q.bottom); });
        var c = clip && clip.getBoundingClientRect ? clip.getBoundingClientRect() : null; if (c) { t = Math.max(t, c.top + 16); b = Math.max(t + 24, Math.min(b, c.bottom - 16)); }
        l -= more; t -= more; r += more; b += more;
        return { left: l, top: t, right: r, bottom: b, width: r - l, height: b - t };
      } };
  }
  function gtCtx() {
    if (!V || V.hidden || !canDraw() || !rvCan() || (w.OBEdit && w.OBEdit.isOpen())) return "";
    if (ST.tab === "rev") return RV.w ? "write" : RV.view ? "view" : "list";
    if (ST.tab === "req") return RQ.w || RQ.view ? "" : "rqlist";
    return "";
  }
  function gtBusy(ctx) {
    var cm = d.getElementById("modal"); if (cm && !cm.hidden) return true;   /* 확인 창 */
    if (d.querySelector(".rq-lb")) return true;   /* 크게 보기 */
    if (RV.cmp || RQ.cmp || RQ.closing || RQ.tswT) return true;   /* 남기는 칸이 열려 있음 · 창이 닫히는 중 · 탭이 바뀌는 중 */
    if (ctx === "list") return !RV.d || RV.sk || !!(RQ.ov && !RQ.ov.hidden);
    if (ctx === "rqlist") return !RQ.d || RQ.sk || !!(RQ.ov && !RQ.ov.hidden);
    if (ctx === "view") return !rvVS() || !rvItem(RV.view);
    if (ctx === "write") return !RV.w || RV.w.busy || RV.w.el.hidden;
    return false;
  }
  function gtSteps(ctx, again) {
    var S = [], add = function (nm, el, side, title, text, x) { var s = { nm: nm, el: el, side: side, title: title, text: text }; if (x) Object.keys(x).forEach(function (k) { s[k] = x[k]; }); S.push(s); };
    var first = function (sel, root) { return Array.prototype.filter.call((root || V).querySelectorAll(sel), gtVis)[0] || null; };
    var tab = function (k) { return function () { return gtVis(V.querySelector('.obtab [data-tab="' + k + '"]')); }; }, num = function (k) { return function () { return gtVis(V.querySelector('.obtab [data-tab="' + k + '"] .tnum:not([data-v="0"])')) || tab(k)(); }; };
    if (ctx === "list") {
      /* 줄 머리 위끝 ~ 첫 카드 아래끝(카드가 없으면 빈 상자까지) · 구멍 여백 10. 980px 이하(세 줄 가운데 하나만 보임)에서 안 보이는 줄은 위쪽 고르는 칸의 그 버튼 */
      var col = function (k) { return function () { var c = gtVis(V.querySelector('.rv-cols:not(.rq-skel) .rv-col[data-k="' + k + '"]')); return c ? gtBox([c.querySelector(".rq-colh"), c.querySelector(".rv-c") || c.querySelector(".rq-none")], 2) : gtVis(V.querySelector('.rv-seg [data-col="' + k + '"]')); }; };
      add("revtab", tab("rev"), "bottom", "개발", "온보딩북에서 고칠 것을 남기는 곳이에요.");
      if (g76()) add("revnum", num("rev"), "bottom", "확인할 글", nbN("rev") ? "아직 확인하지 않은 글이\n몇 건인지 보여요." : "확인하지 않은 글이 있으면\n여기에 숫자가 보여요.");   /* #601 ⑤ 숫자가 0이면 탭 전체 */
      add("revnew", function () { return gtVis(V.querySelector('[data-oa="rvnew"]')); }, "bottom", "개발 요청", "고치고 싶은 내용을 남길 수 있어요.");
      add("revreqtab", tab("req"), "bottom", "업무요청에서 개발 요청", "업무요청 페이지를 열고\n[개발 요청]을 눌러도 돼요.");
      add("revtodo", col("todo"), "right", "미확인", "검수가 필요한 글이에요.", { lg: [["ask", "질문", "개발팀 질문에 답해 주세요"], ["done", "반영됨", "고친 내용을 확인해 주세요"], ["draft", "작성 중", "다 쓰고 개발 요청을 눌러 주세요"]] });   /* #598 ⑥ 상태 목록 = 딱지 모양 · 글은 #599 */
      add("revdev", col("dev"), "right", "진행 중", "개발팀이 고치는 중이라 기다리면 돼요.", { lg: [["req", "개발 요청", "개발 요청이 완료된 글이에요"], ["hold", "보류", "보류 사유를 확인해 주세요"]] });   /* 글은 #599 · #600 */
      add("revend", col("end"), "left", "완료", "완료된 건들이지만\n보완요청을 할 수 있어요.");
      add("revcard", function () { return first(".rv-cols:not(.rq-skel) .rv-c"); }, "right", "글 열기", "카드를 누르면\n글과 기록이 열려요.");
      add("revlink", function () { return first(".rv-cols:not(.rq-skel) .rv-c .rv-lk"); }, "bottom", "연결된 요청", "업무요청 페이지에서 넘어온 글이에요.\n없으면 직접 추가한 글이에요.");
      if (!again) add("again", function () { return gtVis(d.getElementById("barGd")); }, "bottom", "가이드 다시 보기", "설명을 다시 보고 싶으면 눌러 주세요.\n글을 열면 창 안에도 있어요.");   /* #601 ⑤ 처음 저절로 뜰 때만 */
    } else if (ctx === "write") {
      var ws = function () { return RV.w ? RV.w.el : null; }, wq = function (sel) { return function () { var sh = ws(); return sh ? gtVis(sh.querySelector(sel)) : null; }; };
      add("revreq", function () { var sh = ws(); return sh ? gtVis(sh.querySelector(".rv-r")) || gtVis(sh.querySelector(".rv-fold .rv-fh")) : null; }, "left", "요청 글", "요청 내용을 옆에 두고\n쓸 수 있어요.");
      add("rvwtitle", wq(".rq-ti"), "bottom", "제목", "무엇을 고칠지\n한 줄로 적어 주세요.");
      add("rvwbody", wq(".rq-ed"), "right", "고칠 내용", "어디를 어떻게 바꿀지 적어 주세요.\n개발팀은 이 글대로 고쳐요.");
      add("rvwpic", wq('.rq-tools [data-rq="pic"]'), "bottom", "사진", "화면을 찍어 넣으면 더 정확해요.\n붙여넣거나 끌어다 놓아도 돼요.");
      add("rvwsave", wq('[data-rv="wsave"]'), "top", "임시 저장", "쓰는 중이면 눌러 주세요.\n개발팀은 아직 읽지 않아요.");
      add("rvwgo", wq('[data-rv="wgo"]'), "top", "개발 요청", "다 썼으면 눌러 주세요.\n누른 뒤에도 고치거나 지울 수 있어요.");
    } else if (ctx === "view") {
      var x = rvItem(RV.view), st = x ? x.st : "", vq = function (sel) { return function () { var sh = rvVS(); return sh ? gtVis(sh.querySelector(sel)) : null; }; };
      var lastBox = function (t) { return function () { var sh = rvVS(); if (!sh) return null; var a = sh.querySelectorAll('.rq-shb > .rv-bk.dev[data-t="' + t + '"]'); return a.length ? gtVis(a[a.length - 1]) : null; }; };
      add("rvvst", function () { return vq(".rv-l > .rq-sh .rv-sb > button")() || vq(".rv-l > .rq-sh .rv-st")(); }, "bottom", "상태", "이 글이 어디까지 왔는지 보여요." + (g76() ? "\n누르면 상태를 바꿀 수 있어요." : ""));
      add("revreq", function () { var sh = rvVS(); return sh ? gtVis(sh.querySelector(".rv-r")) || gtVis(sh.querySelector(".rv-fold .rv-fh")) : null; }, "left", "요청 글", "업무요청 페이지에서 넘어온 글이에요.\n옆에 두고 볼 수 있어요.");
      add("rvvlog", function () { var sh = rvVS(); return sh ? gtBox(Array.prototype.slice.call(sh.querySelectorAll(".rq-shb > .rv-ln, .rq-shb > .rv-bk")), 0, sh) : null; }, "right", "기록", "개발 요청, 개발팀 답, 추가한 글이\n차례로 쌓여요.");
      add("rvvedit", function () { var sh = rvVS(); return sh && g76() ? gtBox([sh.querySelector('.rq-shf [data-rv="edit"]'), sh.querySelector('.rq-shf [data-rv="del"]')], 0, sh) : null; }, "top", "수정 · 삭제", "누가 쓴 글이든\n언제든 고치거나 지울 수 있어요.");   /* #601 ⑤ */
      if (st === "draft") add("rvsdraft", vq('.rq-shf [data-rv="go"]'), "top", "개발 요청", "눌러야 개발팀이 읽어요.\n안 누르면 작성 중으로 남아요.");
      else if (st === "req") add("rvsreq", vq('.rq-shf [data-rv="add"]'), "top", "추가", "더 시킬 것이 생기면 남겨 주세요.\n개발팀은 영업일 오전 9시에 읽어요.");
      else if (st === "ask") { add("rvsaskbox", lastBox("ask"), "right", "질문", "개발팀이 고치다가\n물어본 내용이에요."); add("rvsaskbtn", vq('.rq-shf [data-rv="ans"]'), "top", "답하기", "답을 남기면\n개발팀이 다시 읽어요."); }
      else if (st === "hold") add("rvshold", lastBox("hold"), "right", "보류", "까닭이 있어 기다리는 글이에요.\n더 알릴 것은 [추가]로 남겨 주세요.");
      else if (st === "done") { add("rvsdonebox", lastBox("done"), "right", "반영됨", "개발팀이 고친 내용이에요.\n사이트에서 직접 확인해 주세요."); add("rvsdoneok", vq('.rq-shf [data-rv="ok"]'), "top", "확인 완료", "잘 고쳐졌으면 눌러 주세요.\n글이 완료로 가요."); add("rvsdonere", vq('.rq-shf [data-rv="re"]'), "top", "보완요청", "덜 고쳐졌으면\n다시 고칠 내용을 남겨 주세요."); }
      else if (st === "ok") add("rvsok", vq('.rq-shf [data-rv="re"]'), "top", "보완요청", "완료된 글도 고칠 것이 생기면\n보완요청을 할 수 있어요.");
    } else if (ctx === "rqlist") {
      if (g76()) add("rqrvnum", num("req"), "bottom", "넘기지 않은 요청", nbN("req") ? "아직 개발로 넘기지 않은 요청이\n몇 건인지 보여요." : "개발로 넘기지 않은 요청이 있으면\n여기에 숫자가 보여요.");   /* #601 ⑤ 업무요청 3단계 */
      add("rqrvgo", function () { return Array.prototype.filter.call(V.querySelectorAll(".rq-cols:not(.rq-skel) .rq-c:not(.rqd)"), function (c) { return gtVis(c) && !c.querySelector(".rv-mk"); })[0] || null; }, "right", "개발로 넘기기", "글을 열고 [개발 요청]을 누르면\n개발로 넘어가요.");
      add("rqrvmark", function () { return first(".rq-cols:not(.rq-skel) .rq-c .rv-mk"); }, "bottom", "개발 표시", "개발 요청을 한 글이에요.\n지금 상태가 같이 보여요.");
    }
    return S;
  }
  /* again = 다시 보기(지금 화면에 있는 단계 전부). 돌려주는 값 = 띄웠는지 */
  function gtRun(ctx, again) {
    if (!w.OBTour || !ctx || w.OBTour.isOn()) return false;
    var sab = gtSab(), inwin = ctx === "write" || ctx === "view";
    var S = gtSteps(ctx, again).filter(function (s) { return s.el(); }); if (!S.length) return false;
    var n = S.length, back = d.activeElement;
    var steps = S.map(function (s) { var o = { el: s.el, keep: true, side: s.side, title: s.title, text: s.text, inwin: inwin }; if (s.lg) o.lg = s.lg; return o; });
    w.OBTour.mark(ctx === "rqlist" ? ["rqrvmark"] : ctx === "list" ? ["revtab"] : [], sab);   /* 봤음은 뜨는 순간 적음(중간에 창을 닫아도 다시 안 뜨게) */
    w.OBTour.start("rev", steps, { sabun: sab, noName: true, last: n > 1 && (ctx === "list" || ctx === "write") ? "시작하기" : "확인",
      onEnd: function () {
        var sh = ctx === "write" ? (RV.w && RV.w.el) : ctx === "view" ? rvVS() : null;   /* 가이드가 끝나면 초점을 창으로(Esc · Tab 이 창에서 이어지게) */
        if (sh && d.contains(sh)) { var ti = ctx === "write" ? sh.querySelector(".rq-ti") : null; (back && back !== sh && sh.contains(back) ? back : ti || sh).focus({ preventScroll: true }); }   /* 쓰던 자리(또는 누른 [?])로 */
      } });
    return w.OBTour.isOn();
  }
  /* 저절로: ms 뒤에 지금 화면을 보고 띄움. 다른 가이드 · 확인 창 · 크게 보기 · 남기는 칸 · 뼈대가 있는 동안은 기다렸다가(0.6초마다 · 15초까지) 닫힌 뒤에 */
  function gtSoon(ms) { if (!w.OBTour || !H || !rvCan()) return; clearTimeout(GTT); GTN = 0; GTT = setTimeout(gtTick, ms == null ? 700 : ms); }
  function gtTick() {
    GTT = 0; var ctx = gtCtx(); if (ctx !== "list" && ctx !== "rqlist") { if ((ST.tab === "rev" || ST.tab === "req") && ++GTN < 25) GTT = setTimeout(gtTick, 600); return; }   /* #601 ① 저절로 뜨는 것은 두 탭의 목록에서만 */
    var wait = function () { if (++GTN < 25) GTT = setTimeout(gtTick, 600); };
    if (w.OBTour.isOn() || gtBusy(ctx)) return wait();
    tourRemote().then(function () { if (GTT || w.OBTour.seenAny(ctx === "list" ? GT_L : GT_Q, gtSab())) return; if (gtCtx() !== ctx || w.OBTour.isOn() || gtBusy(ctx)) return wait(); gtRun(ctx, false); });
  }
  /* 맨 위 바 [?]: 검수 목록 = ①을 처음부터 · 업무요청 탭 = 검수 담당 · 마스터에게 '검수 표시'(담당이 아닌 사람은 예전처럼 아무 일도 없음) */
  function gtAgain() {
    if (!rvCan() || (RQ.ov && !RQ.ov.hidden)) return;
    clearTimeout(GTT); GTT = 0; gtRun(ST.tab === "rev" ? "list" : "rqlist", true);   /* #601 [?]로 볼 때는 '가이드 다시 보기' 단계가 빠짐 */
  }
  function gtAgainWin() { clearTimeout(GTT); GTT = 0; gtRun(RV.w ? "write" : "view", true); }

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
  function done(msg) { mclose(); draw(); pushShape(msg || "목록 바꿈").then(function (ok) { if (ok && msg) H.toast(msg); }); }

  function teamAdd() {
    if (!master()) return H.toast("파트는 소희수 프로만 추가할 수 있어요");
    var box = modal("파트 추가", field("파트 이름", inp("oaTn", "", "예) 영업개발파트")), "추가하기");
    box.querySelector("[data-oaok]").addEventListener("click", function () {
      var n = d.getElementById("oaTn").value.trim();
      if (!n) return err("파트 이름을 적어 주세요.");
      if (M.teams.some(function (t) { return t.name === n; })) return err("같은 이름의 파트가 있어요.");
      var t = { id: uid("t"), name: n, order: M.teams.length ? Math.max.apply(null, M.teams.map(function (x) { return x.order || 0; })) + 1 : 1 };
      M.teams.push(t); openSet()[t.id] = true; keepOpen();
      done("'" + n + "'를 추가했어요");
    });
    enterOk(box);
  }
  function teamRename(id) {
    var t = teamOf(id); if (!t || !master()) return;
    var box = modal("파트 이름 바꾸기", field("파트 이름", inp("oaTn", t.name, "예) 영업개발파트")), "바꾸기");
    box.querySelector("[data-oaok]").addEventListener("click", function () {
      var n = d.getElementById("oaTn").value.trim();
      if (!n) return err("파트 이름을 적어 주세요.");
      if (M.teams.some(function (x) { return x !== t && x.name === n; })) return err("같은 이름의 파트가 있어요.");
      if (n !== t.name) { t.name = n; touch(M.docs.filter(function (x) { return x.team === t.id; })); }
      done("파트 이름을 바꿨어요");
    });
    enterOk(box);
  }
  function enterOk(box) { box.addEventListener("keydown", function (e) { if (e.key === "Enter" && e.target.tagName === "INPUT" && !e.isComposing) { e.preventDefault(); box.querySelector("[data-oaok]").click(); } }); }

  /* ③ 편집 화면(ob-edit.js · ob-edit.css · 쪽 모양 onboard.css는 처음 [편집]을 누를 때 불러옴) */
  var SELF_V = (function () { var c = d.currentScript; var m = c && c.src.match(/[?&]v=([\w]+)/); return m ? m[1] : String(Date.now()); })(), EDL = null;
  function edLoad() {
    if (w.OBEdit) return Promise.resolve();
    return EDL || (EDL = new Promise(function (ok, no) {
      ["assets/onboard.css?v=20261230d", "assets/ob-edit.css?v=" + SELF_V].forEach(function (h) { if (!d.querySelector('link[href="' + h + '"]')) { var l = d.createElement("link"); l.rel = "stylesheet"; l.href = h; d.head.appendChild(l); } });
      var sc = d.createElement("script"); sc.src = "assets/ob-edit.js?v=" + SELF_V; sc.onload = ok; sc.onerror = function () { EDL = null; no(new Error("load")); }; d.head.appendChild(sc);
    }));
  }
  function edApi() {
    return { get M() { return M; }, covOf: covOf, nmOf: nmOf, logAdd: logAdd, H: H, save: save, remoteDoc: remoteDoc, body: body, touch: touch, status: status, isDirty: isDirty, unsent: unsent, latest: latest, takeLatest: takeLatest, keepMine: keepMine, synSet: synSet, othGet: function (id) { return OTH[id]; }, othSet: function (id, v) { if (v) OTH[id] = v; else delete OTH[id]; }, samePages: samePages, settle: settle, isLive: isLive, publishDoc: publishDoc, publishDocs: publishDocs, onTop: function () { return ONTOP; }, pushShape: pushShape, pushTitle: pushTitle, setOff: setOff, upOf: upOf, lvOf: lvOf, offOf: offOf, kidsOf: kidsOf, subOf: subOf, sibs: sibs, renum: renum, canPlace: canPlace, indent: indent, outdent: outdent, dropDocs: dropDocs, undrop: undrop, treeDrag: treeDrag, posSnap: posSnap, posBack: posBack, moveMsg: moveMsg, tip5: tip5, par: par, forget: forget, forgetGroup: function (id) { GONE["g:" + id] = 1; }, revert: revert, visBtn: visBtn, ro: function () { return !!ST.ro; }, teamOf: teamOf, groupOf: groupOf, docsIn: docsIn, place: place, sorted: sorted, groupsFor: groupsFor, groupTeam: groupTeam, master: master, when: when,
      ownerField: ownerField, ownerWire: ownerWire, telFix: telFix, myTeam: function () { return ensureMyTeam() && myTeam(); }, wide: wide, canTeam: canTeam, uid: uid, now: now, me: me, partOf: partOf,
      keepOrig: keepOrig, imgFetch: function (path) { return H.repoRead ? H.repoRead(path).then(function (f) { if (!f) throw new Error("noimg"); return JSON.parse(f.text); }) : Promise.reject(new Error("norepo")); }, people: people, peopleNow: function () { return PEOPLE; }, isMe: isMe, setMyTel: setMyTel, roster: roster, partHtml: partHtml, isShut: isShut, setShut: setShut, RANKS: RANKS,
      back: function (flash) { ST.flash = flash || ""; if (flash && !docOf(flash)) flash = ST.flash = ""; if (flash && docOf(flash).cv) { if (!ST.cvShut) lSet(docOf(flash).team, docOf(flash).gid, false); ST.cvShut = 0; flash = ST.flash = ""; } if (flash) lOpenTo(docOf(flash)); draw(); var y9 = ST.backY || 0; w.scrollTo(0, y9); if (flash) { var fr = V.querySelector('.ob-trow[data-doc="' + flash + '"]'); if (fr) fr.scrollIntoView({ block: "nearest" }); } refresh().then(function () { if (canDraw()) draw(); }); if (VER.stale) setTimeout(function () { if (canDraw()) location.reload(); }, 300); },
      pvOver: function (o) { PVOVER = o || null; }, liveOf: liveOf, rtOn: function () { return RT.on && !RT.dead; }, pageRev: function () { return (R && R.pageRev) || ""; }, draftPull: draftPull, draftPut: draftPut, draftDel: draftDel, draftRetry: draftRetry, lockOp: lockOp, drMeta: function (id) { return DR[id] || null; }, drSt: function () { return DRS.st; }, drOn: drOk, tourReady: function () { return tourRemote(); },
      rankOf: function (nm, rk) { if (rk) return rk; var ps = (PEOPLE || []).filter(function (z) { return z.name === nm; }); return ps.length === 1 ? ps[0].rank : "프로"; } };   /* #387 ② 새 기록 = 저장할 때 남긴 직급(사번 · 소속으로 찾은 것) · 예전 기록 = 이름으로(동명이인은 '프로') */
  }
  /* 12-15 사용자 '편집을 누르면 목록으로 되돌아감 · 다시 편집으로' — 늦게 끝난 불러오기가 목록을 다시 그리지 않게: 편집 화면이 열렸거나 여는 중이면 그리지 않음 */
  function canDraw() { return !!(V && !V.hidden && !(w.OBEdit && w.OBEdit.isOpen()) && !ST.edLoading && !V.querySelector(".oa-wait.ed") && !d.querySelector("#modalBox .oa-mw")); }
  /* #391 · #415 ⑥ 움직임 21: 누른 줄이 그대로 커지며 가운데 쪽이 되고 다른 줄은 0.2초에 흐려짐(줄 → 쪽 0.48초) — 목록을 떼어 위에 띄워 두고 편집 화면은 바로 엶 */
  function rowGrow(row) {
    if (!row || H.reduce || !row.animate) return null;
    var r0 = row.getBoundingClientRect(); if (r0.bottom < 0 || r0.top > innerHeight || !r0.width) return null;
    var gh = d.createElement("div"), tx = ((row.querySelector(".oa-nm, .oa-gname") || row.querySelector(".w") || row) || {}).textContent || ""; tx = String(tx).trim().slice(0, 60); gh.setAttribute("aria-hidden", "true"); gh.className = "oa-grow";
    gh.style.cssText = "left:" + r0.left + "px;top:" + r0.top + "px;width:" + r0.width + "px;height:" + r0.height + "px";
    gh.innerHTML = '<span>' + esc(tx) + '</span>'; d.body.appendChild(gh);
    gh.animate([{ transform: "none" }, { transform: "scale(1.015)" }], { duration: 160, easing: "cubic-bezier(.16,1,.3,1)", fill: "forwards" });   /* 누른 줄이 살짝 들림 */
    Array.prototype.forEach.call((V || d).querySelectorAll(".ob-trow"), function (el) { if (el !== row) el.animate([{ opacity: 1 }, { opacity: .25 }], { duration: 200, easing: "ease", fill: "forwards" }); });   /* 다른 줄 0.2초 흐려짐 */
    return { gh: gh, r0: r0 };
  }
  function rowGrowTo(g) {
    if (!g) return;
    var pg = d.querySelector("#oePgs .oe-pw") || d.getElementById("oePgs"), r1 = pg ? pg.getBoundingClientRect() : null;
    if (!r1 || !r1.width) { g.gh.remove(); return; }
    var h1 = Math.min(r1.height, innerHeight - r1.top - 8);
    /* #575 ② 살짝 들리던(1.015배) 배율을 끊어 1배로 건너뛰지 않고 지금 보이는 배율에서 이어감 */
    var s9 = 1, m9 = getComputedStyle(g.gh).transform, q9 = m9 && m9.match(/matrix\(([^,]+),/); if (q9) s9 = +q9[1] || 1;
    g.gh.getAnimations().forEach(function (a) { a.cancel(); });
    g.gh.firstChild.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, fill: "forwards" });
    if (s9 !== 1) g.gh.animate([{ transform: "scale(" + s9 + ")" }, { transform: "none" }], { duration: 160, easing: "ease-out" });
    g.gh.animate([{ left: g.r0.left + "px", top: g.r0.top + "px", width: g.r0.width + "px", height: g.r0.height + "px", opacity: 1 }, { opacity: 1, offset: .75 },
      { left: r1.left + "px", top: r1.top + "px", width: r1.width + "px", height: h1 + "px", opacity: 0 }], { duration: 480, easing: "cubic-bezier(.16,1,.3,1)", fill: "forwards" });
    setTimeout(function () { g.gh.remove(); }, 500);
  }
  function openEditor(x, teamId, row) {
    if (x && x.team && (!canTeam(x.team) || roTeam(x.team))) { var rv = remoteDoc(x.id); if (!rv) return H.toast("업로드 전"); PVOVER = clone(rv); return edLoad().then(function () { w.OBEdit.peek(x, edApi(), row); }); }   /* #545 ⑥ 못 고치는 파트는 어떻게 열어도 미리 보기 */
    PVOVER = null; ST.backY = w.scrollY; DO = {};   /* #544 ② 돌아올 때 그 자리 그대로 · #546 ⑦ 편집 목록은 지금 줄까지의 길만 펴 둠 */
    var id = x && x.id;
    if (x && x.team && drOk() && !isCeo()) lockOp(x, "hold");   /* #398 같은 파트에 '고치는 중'을 화면이 뜨기 전에 먼저 알림(남이 잡고 있으면 편집 화면이 다시 확인해 보기만으로) */
    /* 12-15 사용자 '편집이 바로 안 들어가짐' — 목록에 이미 있는 내용으로 바로 염(저장소 · 창구를 기다리지 않음). 작성 중 글은 편집 화면이 잠금 뒤 그 세부 업무만 받아 옴 · 남이 올린 것은 실시간으로 */
    var go = function () { ST.edLoading = 0; if (id) x = x.cv ? covOf(x.gid) : M.docs.filter(function (z) { return z.id === id; })[0] || null; if (id && !x) { draw(); return H.toast("그사이 다른 관리자가 지운 세부 업무예요"); } var gr = gw; gw = null; w.OBEdit.open(x, edApi(), V, x ? null : { team: teamId }); rowGrowTo(gr); };
    var gw = rowGrow(row);   /* 편집 화면 파일을 받는 중이어도 누른 순간 시작 */
    if (w.OBEdit && M) return go();
    V.innerHTML = '<div class="oa-wait ed">편집 화면 불러오는 중…</div>'; ST.edLoading = Date.now();
    (M ? edLoad() : Promise.all([edLoad(), refresh()])).then(go, function () { ST.edLoading = 0; if (gw) { gw.gh.remove(); gw = null; } draw(); H.toast("편집 화면을 불러오지 못했어요. 새로고침해 주세요"); });
  }

  /* ---------- 이벤트 ---------- */
  function onClick(e) {
    if (!V || V.hidden) return;
    var b = e.target.closest("[data-oa]");
    /* #471 세부 업무 줄 아무 데나 누르면 [편집](보기 전용 줄은 [보기])과 똑같이 — 공개 스위치 · 버튼 · 칩은 그대로 제 동작, 글자를 끌어 고르는 중이면 안 엶 */
    if (!b || !V.contains(b)) {
      if (LPT && Date.now() - LPT < 700) return;   /* 길게 누르기 뒤의 클릭은 무시 */
      var row = e.target.closest(".ob-trow.sub"); if (!row || !V.contains(row) || e.target.closest("button, a, input, label")) return;
      var sel = w.getSelection && w.getSelection(); if (sel && !sel.isCollapsed && row.contains(sel.anchorNode)) return;
      var eb = row.querySelector('[data-oa="edit"], [data-oa="peek"]'); if (!eb) return;
      b = eb;
    }
    var a = b.dataset.oa;
    if (/^rv/.test(a) && rvClick(a, b, e)) return;   /* #596 */
    if (/^(tab|rq)/.test(a) && rqClick(a, b, e)) return;   /* #590 */
    if (a === "toggle") { var o = openSet(), mk0 = b.dataset.team + "|@"; if (ST.mineOnly) { if (MC[mk0]) delete MC[mk0]; else MC[mk0] = 1; } else { o[b.dataset.team] = !o[b.dataset.team]; keepOpen(); } var keepY = b.getBoundingClientRect().top; draw(); var nb = V.querySelector('[data-oa="toggle"][data-team="' + b.dataset.team + '"]'); if (nb) { w.scrollBy(0, nb.getBoundingClientRect().top - keepY); nb.focus({ preventScroll: true }); if (o[b.dataset.team] && !H.reduce) nb.parentNode.classList.add("oa-anim"); } return; }
    if (a === "fold") {   /* #345 업무 줄: 접기 ↔ 펴기(펼칠 때 세부 업무가 6px 내려오며 0.28초) */
      var on = !lShut(b.dataset.team, b.dataset.gid); lSet(b.dataset.team, b.dataset.gid, on); if (!on) ST.drop = b.dataset.team + "|" + b.dataset.gid;
      var y0 = b.getBoundingClientRect().top; draw(); var nb2 = V.querySelector('[data-oa="fold"][data-team="' + b.dataset.team + '"][data-gid="' + b.dataset.gid + '"]');
      if (nb2) { w.scrollBy(0, nb2.getBoundingClientRect().top - y0); nb2.focus({ preventScroll: true }); } return;
    }
    if (a === "tfold") {   /* #506 ④ */
      var idf = b.dataset.id, shf = !lShut(b.dataset.team, "d:" + idf); lSet(b.dataset.team, "d:" + idf, shf); ST.dropD = shf ? "" : idf; var b4f = rowTops(), yf = w.scrollY; draw(); ST.dropD = ""; if (Math.abs(w.scrollY - yf) > 1) w.scrollTo(0, yf); rowFlip(b4f);
      var nf = V.querySelector('.oa-tf[data-id="' + idf + '"]'); if (nf) nf.focus({ preventScroll: true }); return;
    }
    if (a === "sadd") { if (b.getAttribute("aria-disabled") === "true") return tip5(b, "5단계까지 만들 수 있어요", 1600); var xs = docOf(b.dataset.id); if (xs) nwOpen(xs); return; }
    if (a === "foldall" || a === "openall") {
      var teamsV = Array.prototype.map.call(V.querySelectorAll(".ob-team"), function (t) { return t.dataset.team; });
      teamsV.forEach(function (tid) { lSet(tid, M.groups.map(function (g) { return g.id; }).concat(M.docs.map(function (x) { return "d:" + x.id; })), a === "foldall"); });
      var fy = b.getBoundingClientRect().top; draw(); var fb = V.querySelector('[data-oa="' + a + '"]'); if (fb) { w.scrollBy(0, fb.getBoundingClientRect().top - fy); fb.focus({ preventScroll: true }); } return;
    }
    if (a === "tadd") return teamAdd();
    if (a === "add") { if (!M.teams.length) return master() ? teamAdd() : H.toast("소속 파트가 비어 있어요. 소희수 프로에게 문의해 주세요."); return openEditor(null, b.dataset.team); }
    if (a === "vis") {   /* #346 ② 끄면 저장을 안 눌러도 바로 자료실에서 빠짐 · 켜면 마지막 저장 내용이 바로 보임 */
      var xv = M.docs.filter(function (z) { return z.id === b.dataset.id; })[0]; if (!xv) return; if (upOf(xv) && offOf(upOf(xv))) return tip5(b, "위 업무가 비공개라 안 보여요", 1600);
      var was = !!xv.off; setOff(xv, !was).then(function (ok) { if (!ok) xv.off = was; else H.toast(xv.off ? "'" + (xv.title || "세부 업무") + "'을(를) 비공개로 했어요 · " + (subOf(xv).length ? "하위 " + subOf(xv).length + "개도 " : "") + "RC에게 안 보여요" : "'" + (xv.title || "세부 업무") + "'이(가) RC에게 보여요"); draw(); var nb3 = V.querySelector('[data-oa="vis"][data-id="' + xv.id + '"]'); if (nb3) nb3.focus({ preventScroll: true }); });
      b.classList.toggle("off", !was); b.querySelector(".lb").textContent = !was ? "비공개" : "공개"; return;
    }
    if (a === "fall" || a === "fmine") { ST.mineOnly = a === "fmine"; MC = {}; draw(); return; }   /* #526 ③ 필터 */
    if (a === "log") { var xl = M.docs.filter(function (z) { return z.id === b.dataset.id; })[0]; if (xl) logOpen(b, xl); return; }
    if (a === "peek") { var xp = M.docs.filter(function (z) { return z.id === b.dataset.id; })[0]; if (!xp) return; var rv = remoteDoc(xp.id); if (!rv) return H.toast("업로드 전"); PVOVER = clone(rv); edLoad().then(function () { w.OBEdit.peek(xp, edApi(), b); }); return; }   /* #545 ⑤ 마지막 업로드본만 */
    if (a === "edit") { ST.cvShut = 0; var x = M.docs.filter(function (z) { return z.id === b.dataset.id; })[0]; if (x) openEditor(x, null, b.closest(".ob-trow")); return; }
    if (a === "cvedit") { var xc = covOf(b.dataset.gid); if (xc) { ST.cvShut = lShut(xc.team, xc.gid); openEditor(xc, null, b.closest(".ob-grow")); } return; }   /* #561 ② */
    if (a === "trename") return teamRename(b.dataset.team);
    if (a === "qclr") { ST.q = ""; draw(); var q = d.getElementById("oaQ"); if (q) q.focus(); return; }
  }
  function tabsOnSafe() { try { return tabsOn(); } catch (e) { return true; } }
  function onInput(e) {
    if (e.target && e.target.id === "oaQ") { ST.q = e.target.value; draw(); }
    else if (e.target && e.target.id === "rqQ") { RQ.q = e.target.value; if (RQ.d) rqRepaint({ filter: true }); }
    else if (e.target && e.target.id === "rvQ") { RV.q = e.target.value; if (RV.d) rvRepaint({ filter: true }); }   /* #591 ② 치는 대로 카드를 거름(검색칸은 다시 안 그림 — 한글을 치는 중에도 그대로) */
  }
  var bound = false, PVOVER = null;   /* #362 [박유진 프로 것 보기] — 미리 보기에서 그 사람 최신본으로 */
  w.OBAdmin = {
    revRead: function () { return H ? rvDevRead() : Promise.resolve({ ok: false, error: "nologin" }); },   /* #596 개발팀이 읽는 길 · 답 남기는 길(마스터 로그인일 때만 창구가 받아 줌) */
    revAnswer: function (id, t, body, dep, sig) { return H ? rvDevAnswer(id, t, body, dep, sig) : Promise.resolve({ ok: false, error: "nologin" }); },
    show: function (view, hooks) {
      H = hooks; V = view;
      if (!bound) { bound = true; if (w.MutationObserver) new MutationObserver(function () { if (V.hidden && !(w.OBEdit && w.OBEdit.isOpen())) { LO = {}; MC = {}; ST.nw = null; ST.backY = 0; } if (V.hidden) RQ.away = true; rqOvSync(); }).observe(V, { attributes: true, attributeFilter: ["hidden"] });   /* #544 ① 다른 메뉴로 나가면 모두 접힘으로 · #591 업무요청 창은 숨겨 둠(쓰던 글은 그대로) */
        d.addEventListener("visibilitychange", function () { if (!d.hidden && V && !V.hidden && ST.tab === "req" && RQ.d && !RQ.P && !RQ.mvP && (!RQ.ov || RQ.ov.hidden) && Date.now() - (RQ.at || 0) > 60000) reqLoad(true);
          if (!d.hidden && V && !V.hidden && ST.tab === "rev" && RV.d && !RV.P && !RQ.mvP && (!RQ.ov || RQ.ov.hidden) && Date.now() - (RV.at || 0) > 60000) rvLoad(true); });   /* 창을 다시 볼 때 1분이 지났으면 뒤에서 다시 받음(다른 사람이 남긴 글) */
        d.addEventListener("keydown", function (e) { var t = e.target; if ((e.key === "Enter" || e.key === " ") && t && t.classList && t.classList.contains("rq-c") && V && V.contains(t)) { e.preventDefault(); rqViewOpen(t.getAttribute("data-id"), t); } });   /* #591 ⑤ 카드 = 버튼(Enter · Space) */ d.addEventListener("pointerdown", onGrip); d.addEventListener("keydown", onRowKey); d.addEventListener("click", onClick); d.addEventListener("input", onInput); d.addEventListener("keydown", function (e) { var t = e.target; if (e.key === "Enter" && t && t.classList && t.classList.contains("ob-trow") && t.classList.contains("sub") && V && V.contains(t)) { var g = t.querySelector(".oa-go"); if (g) { e.preventDefault(); g.click(); } } }); }   /* #512 줄 Enter = 편집 */
      if (w.OBEdit && w.OBEdit.isOpen() && V.querySelector("#obEd")) return;   /* 편집 중에 다른 메뉴에 갔다 오면 편집 화면 그대로 */
      /* #590 같은 화면에서 탭만 바뀐 것(주소 #/onboarding ↔ #/onboarding/req · 뒤로 · 앞으로 가기 포함) = 처음 들어올 때 움직임 없이 탭만 바꿈 */
      var tab9 = tabsOnSafe() ? tabNow() : "list";
      if (tab9 === "list" && /^#\/onboarding\/rev(\/|$)/.test(location.hash || "")) { try { history.replaceState(null, "", "#/onboarding"); } catch (e) {} }   /* #596 ① 담당이 아닌 사람이 검수 주소로 들어오면 업무 목록으로 */
      if (M && ST.tab && (tab9 !== ST.tab || RQ.tswT) && V.querySelector("#obAdm") && canDraw()) { tabSet(tab9); return; }
      if (M && ST.tab && tab9 === ST.tab && (tab9 === "req" || tab9 === "rev") && !RQ.away && RQ.ov && !RQ.ov.hidden && V.querySelector("#obAdm .rq-wrap")) return;   /* 창을 열어 둔 채 같은 주소로 다시 불리면 그대로(다른 메뉴에 갔다 온 것은 아래로 — 글을 다시 받음) */
      RQ.away = false;
      ST.tab = tab9; rqGuard(); rvGuard(); if (tab9 === "req") RQ.err = ""; if (tab9 === "rev") RV.err = "";   /* 받아 둔 글은 그대로 보여 주고 뒤에서 다시 받음 · 쓰던 창도 다른 메뉴에 갔다 와도 남김 */
      ST.enter = true; ST.enterAt = 0;   /* #467 처음 들어올 때 움직임(다른 메뉴 → 온보딩북 · 새로고침 · 주소로 열기) */
      if (!M) V.innerHTML = '<div class="oa-wait">온보딩북 불러오는 중…</div>';
      (M ? refresh() : load()).then(function () { if (canDraw() || V.querySelector(".oa-wait:not(.ed)")) { RQ.force = true; draw(); rqOvSync(); if (ST.tab === "req" && tabsOn()) reqLoad(true); else if (ST.tab === "rev" && rvCan()) rvLoad(true); else nbLoad(); } rtStart(); verWatch(); setTimeout(reLock, 1500);   /* #482 예전 열쇠로 잠긴 파일 · 사진 다시 잠그기(뒤에서) */ Promise.all([people().catch(function () {}), roster()]).then(function () { PART = {}; if (canDraw()) draw(); }); }, function (e) {
        V.innerHTML = '<div class="oa-wait">' + (e && e.message === "nokey" ? "온보딩북 열쇠가 없어서 열 수 없어요. 사번으로 다시 로그인해 주세요." : "온보딩북을 불러오지 못했어요. 새로고침해 주세요.") + '</div>';
      });
    },
    /* #454 설정 › 내 계정 › 내선번호 = #427과 같은 값(담당자 목록에서 '나' 줄의 번호) */
    myTel: function (hooks) { if (!H) H = hooks; return load().then(function () { return people(); }).then(function () { var p = (PEOPLE || []).filter(isMe)[0]; return p ? { ok: true, tel: p.tel || "" } : { ok: false, tel: "" }; }); },
    setMyTelNow: function (tel) { var p = (PEOPLE || []).filter(isMe)[0]; if (!p) return Promise.reject(new Error("notme")); return setMyTel(p, tel); },
    _m: function () { return M; }, redraw: function () { if (!M || !canDraw()) return; if (ST.tab === "rev" && !rvCan()) { location.hash = "#/onboarding"; return; } RQ.force = true; draw(); if (ST.tab === "list") nbLoad(); },   /* #444 · #603 권한이 바뀌면(탭 · 카드 · 보기 전용까지 다시) */ _reset: function () { M = null; ST.open = null; },
    /* #319 ① [미리 보기] — 같은 사이트의 자료실 화면(index.html?obpv=1)이 이 창에서 초안을 받아 그대로 그림(저장소 · 창구에는 안 감) */
    _pv: function () {
      if (!M || !H) return null;
      if (w.OBEdit && w.OBEdit.isOpen()) w.OBEdit.flush();
      var who = H.who() || {};
      var curId = w.OBEdit && w.OBEdit.curId ? w.OBEdit.curId() : "";
      return { key: H.key(), okey: H.oldKey ? H.oldKey() : "", dkey: H.oldKey ? H.oldKey() : H.key(),   /* #493 사이트 자료 열쇠(관리자 로그인의 k) — 미리 보기 창이 이것으로 사이트를 엶 */ sabun: who.sabun || "", name: who.name || "", org: who.org || "", master: master(), model: function () { var c = JSON.parse(JSON.stringify(M)), ov = PVOVER; c.docs = c.docs.map(function (x) { if (ov && x.id === ov.id) { x = JSON.parse(JSON.stringify(ov)); } if (x.id === curId) delete x.off; return x; }); var cx = c.docs.filter(function (x) { return x.id === curId; })[0]; if (cx && cx.parent) P0().chainOf(cx, c.docs).forEach(function (x) { delete x.off; }); return c; } };
    }
  };
})(window);

/* #363 게임식 가이드 — 화면 어둡게(rgba(6,9,24,.74)) · 누를 곳만 둥근 구멍(대상 + 8px · 반지름 12 · 흰 테두리 2 · 파란 빛 · 퍼지는 고리)
   · 노란 화살표(말풍선 쪽 → 대상, 8px 까딱) · 흰 말풍선 340(단계 · 제목 · 설명 · 점 · [건너뛰기] [다음]/[시작하기]).
   단계 사이 0.55초(.16,1,.3,1)로 미끄러짐 · Enter/→ = 다음 · Esc = 건너뛰기 · 뒤 화면은 못 누름(구멍 안도) · 휴대폰(900 아래)은 아래 시트.
   사번별로 '봤음'을 계정(창구) + 이 브라우저에 기억(한 번만) — 다시 보기는 맨 위 바 [? 가이드 다시 보기](#372)
   #370 ④ once 단계(라이트 · 다크 · 가이드 다시 보기)는 처음 본 가이드 하나에서만 · #371 lg(점 목록) · btn(버튼 글) · solo(단계 점 · 건너뛰기 없음) */
(function (w) {
  "use strict";
  var d = document, CUR = null;
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function rm() { return w.matchMedia && w.matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function mob() { return innerWidth <= 900; }
  function key(name, sabun) { return "sc-ob-tour:" + name + ":" + (sabun || ""); }
  /* 사용자 12-14 16:31 '가이드를 본 건 계정으로 기억' — 창구(사번별) 기록 + 이 브라우저 */
  var REMOTE = {}, SAVER = null;
  function seen(name, sabun) { if (REMOTE[name]) return true; try { return !!localStorage.getItem(key(name, sabun)); } catch (e) { return false; } }
  function seenAny(re, sabun) {   /* #601 ① 이름이 이 꼴인 것을 하나라도 봤는지(계정 기록 · 이 브라우저) */
    if (Object.keys(REMOTE).some(function (k) { return re.test(k); })) return true;
    try { var tl = ":" + (sabun || ""), hd = "sc-ob-tour:"; for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i) || ""; if (k.indexOf(hd) === 0 && k.slice(-tl.length) === tl && re.test(k.slice(hd.length))) return true; } } catch (e) {}
    return false;
  }
  function mark(name, sabun) { try { localStorage.setItem(key(name, sabun), "1"); } catch (e) {} if (!REMOTE[name] && SAVER) SAVER(name); REMOTE[name] = 1; }
  var ARROW = '<svg viewBox="0 0 60 60" width="60" height="60" aria-hidden="true"><path d="M8 30h34M30 14l16 16-16 16" fill="none" stroke="#10131F" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 30h34M30 14l16 16-16 16" fill="none" stroke="#FFD84D" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function start(name, steps, opt) {
    opt = opt || {}; stop(true);
    steps = steps.filter(function (s) { if (s.skip && s.skip()) return false; if (s.once && seen(s.once, opt.sabun)) return false; if (s.keep) return true; var e = s.el && s.el(); return !!(e && e.getClientRects().length && (e.offsetWidth || e.offsetHeight)); });   /* 안 보이는 대상(접힌 목록 등)은 건너뜀 */
    if (!steps.length) return;
    var root = d.createElement("div"); root.className = "obt" + (rm() ? " rm" : ""); root.setAttribute("role", "dialog"); root.setAttribute("aria-modal", "true"); root.setAttribute("aria-label", "가이드");
    var old = !(w.CSS && CSS.supports && CSS.supports("translate", "1px 1px") && CSS.supports("scale", "1 1")); if (old) root.classList.add("obt-old");   /* #575 */
    root.innerHTML = '<div class="obt-block"></div><div class="obt-scr" aria-hidden="true"><i class="p t"></i><i class="p b"></i><i class="p l"></i><i class="p r"></i><i class="c tl"></i><i class="c tr"></i><i class="c bl"></i><i class="c br"></i></div><div class="obt-hole"><i class="obt-ring"></i></div><div class="obt-arr">' + ARROW + '</div><div class="obt-bub"><div class="obt-in"></div></div>';
    d.body.appendChild(root);
    var T = { name: name, steps: steps, i: 0, root: root, opt: opt, old: old, onces: steps.filter(function (s) { return s.once; }).map(function (s) { return s.once; }) };
    CUR = T;
    root.addEventListener("click", function (e) {
      var b = e.target.closest("[data-obt]"); if (!b) return;
      if (b.dataset.obt === "skip") return end(false);
      if (b.dataset.obt === "next") return next();
    });
    w.addEventListener("keydown", onKey, true); w.addEventListener("resize", place); w.addEventListener("scroll", place, true);
    if (!rm()) root.classList.add("obt-on");   /* "in"은 관리자 화면 입력칸 클래스와 겹쳐서(위 바가 하얗게 덮였음) */
    show(0, true);
    return T;
  }
  function onKey(e) {
    if (!CUR) return;
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); end(false); }
    else if ((e.key === "Enter" && !e.isComposing) || e.key === "ArrowRight") { e.preventDefault(); e.stopPropagation(); next(); }
    else if (e.key === "Tab") { e.preventDefault(); e.stopPropagation();   /* #597 창 안 가이드: 창의 Tab 가두기가 초점을 창으로 도로 가져가지 않게 */ var bs = CUR.root.querySelectorAll(".obt-bub button"); var i = Array.prototype.indexOf.call(bs, d.activeElement); bs[(i + (e.shiftKey ? bs.length - 1 : 1)) % bs.length].focus(); }
  }
  function next() { if (!CUR || CUR.wait) return; if (CUR.i >= CUR.steps.length - 1) return end(true); show(CUR.i + 1); }
  /* #547 대상이 움직이는 중(펴는 움직임)이면 멈춘 뒤에 자리를 잼 — 4프레임 같은 자리 · 길어도 1초 */
  function settle(get, cb) {
    var t0 = performance.now(), last = "", same = 0;
    (function tick() {
      var e = get(), r = e && e.getBoundingClientRect(), k = r ? [r.left, r.top, r.width, r.height].map(Math.round).join() : "";
      same = k && k === last ? same + 1 : 0; last = k; var t = performance.now() - t0;
      if (same >= 4 && t > 90 || t > 1000) return cb(); requestAnimationFrame(tick);
    })();
  }
  function show(i, first) {
    var T = CUR, s = T.steps[i], was = T.on == null ? null : T.steps[T.on];
    if (was && was.off && T.on !== i) was.off();
    T.on = i;
    if (s.pre && s.pre() || first && s.keep) { T.wait = true; settle(function () { return s.el(); }, function () { if (CUR !== T) return; T.wait = false; paint(i, first); }); return; }
    paint(i, first);
  }
  function paint(i, first) {
    var T = CUR, s = T.steps[i], n = T.steps.length; T.i = i;
    var el = s.el && s.el();
    if (el && el.scrollIntoView) {
      var r0 = el.getBoundingClientRect();
      if (mob()) { if (r0.top < 70 || r0.bottom > innerHeight - 260) { if (s.inwin) el.scrollIntoView({ block: "center" }); else w.scrollBy(0, r0.top - 110); } }   /* 휴대폰: 대상은 위쪽, 말풍선은 아래 시트 · #597 창 안 대상은 그 창 안에서 스크롤 */
      else if (r0.top < 70 || r0.bottom > innerHeight - 40) el.scrollIntoView({ block: "center" });
    }
    var inn = T.root.querySelector(".obt-in");
    var solo = s.solo || n === 1, LG = { y: "노랑", g: "초록", r: "빨강" };
    inn.innerHTML = (solo ? '' : '<span class="obt-n">' + (i + 1) + ' / ' + n + '</span>') + '<b class="obt-t">' + esc(s.title) + '</b><p class="obt-p">' + esc(s.text).replace(/\n/g, '<br>') + '</p>' +
      (s.lg ? (s.lg[0] && s.lg[0].length > 2   /* #598 ⑥ 세 칸 [상태, 딱지 글, 설명] = 상태 딱지 + 설명(두 칸 격자) · 두 칸 [색, 글] = 예전 점 목록 */
        ? '<ul class="obt-lg st">' + s.lg.map(function (l) { return '<li><span class="obt-bd" data-s="' + esc(l[0]) + '">' + esc(l[1]) + '</span><span class="obt-ld">' + esc(l[2]) + '</span></li>'; }).join("") + '</ul>'
        : '<ul class="obt-lg">' + s.lg.map(function (l) { return '<li><i class="' + l[0] + '"></i><span><b>' + LG[l[0]] + '</b> · ' + esc(l[1]).replace(/\n/g, "<br>") + '</span></li>'; }).join("") + '</ul>') : '') +
      '<div class="obt-ft' + (solo ? ' solo' : '') + '">' + (solo ? '' : '<span class="obt-dots">' + T.steps.map(function (z, k) { return '<i class="' + (k === i ? 'on' : '') + '"></i>'; }).join("") + '</span>' +
      '<button type="button" class="obt-sk" data-obt="skip">건너뛰기</button>') + '<button type="button" class="obt-nx" data-obt="next">' + esc(s.btn || (i === n - 1 ? (T.opt.last || '시작하기') : '다음')) + '</button></div>';
    if (!rm() && !first) { inn.classList.remove("up"); void inn.offsetWidth; inn.classList.add("up"); }
    if (first && !rm()) inn.classList.add("up");
    place();
    setTimeout(function () { var nx = T.root.querySelector(".obt-nx"); if (nx && CUR === T) nx.focus({ preventScroll: true }); }, 30);
  }
  function place() {
    if (!CUR) return;
    var T = CUR, s = T.steps[T.i], el = s.el && s.el(), root = T.root, hole = root.querySelector(".obt-hole"), bub = root.querySelector(".obt-bub"), arr = root.querySelector(".obt-arr");
    var r = el && el.getBoundingClientRect && el.getBoundingClientRect();
    var none = !r || (!r.width && !r.height), t0 = gT0();
    var pd = s.pad == null ? 8 : s.pad;   /* #597 구멍 여백(기본 8) */
    var H = { l: !none ? r.left - pd : innerWidth / 2, t: !none ? r.top - pd : innerHeight / 2, w: !none ? r.width + pd * 2 : 0, h: !none ? r.height + pd * 2 : 0 };
    arr.style.opacity = none ? "0" : "1";
    if (T.old) {
      if (none) hole.style.cssText = "left:50%;top:50%;width:0;height:0";
      else { hole.style.left = H.l + "px"; hole.style.top = H.t + "px"; hole.style.width = H.w + "px"; hole.style.height = H.h + "px"; }
    } else holePut(T, hole, H, t0);
    var side = s.side || "bottom", BW = Math.min(340, innerWidth - 32), bh = bub.offsetHeight || 190, G = 72, x, y, ax, ay, rot;
    if (mob()) {   /* 휴대폰: 말풍선은 아래 시트 · 화살표는 구멍 위/아래 */
      bub.style.width = ""; bub.style.left = ""; bub.style.top = ""; if (bub.__ga) { try { bub.__ga.cancel(); } catch (er) {} } bub.style.translate = ""; T.bk = null;
      var topSheet = H.t + H.h > innerHeight - bh - 40; bub.classList.toggle("top", topSheet);   /* 대상이 아래쪽이면 시트를 위로 */
      if (!topSheet) { ax = H.l + H.w / 2 - 30; ay = H.t + H.h + 4; rot = -90; } else { ax = H.l + H.w / 2 - 30; ay = H.t - 64; rot = 90; }
    } else {
      /* #597 ⑦ (라) 정한 쪽이 화면 끝에 눌리면(말풍선이 구멍을 덮음) 반대쪽 → 나머지 두 쪽 차례로, 안 눌리는 첫 자리. 정한 쪽에 자리가 있으면 예전과 똑같음 */
      var calc = function (sd) {
        var o = {};
        if (sd === "top") { o.x = H.l + H.w / 2 - BW / 2; o.y = H.t - G - bh; o.ax = H.l + H.w / 2 - 30; o.ay = H.t - 64; o.rot = 90; o.bad = o.y < 16; }
        else if (sd === "left") { o.x = H.l - G - BW; o.y = H.t + H.h / 2 - bh / 2; o.ax = H.l - 64; o.ay = H.t + H.h / 2 - 30; o.rot = 0; o.bad = o.x < 16; }
        else if (sd === "right") { o.x = H.l + H.w + G; o.y = H.t + H.h / 2 - bh / 2; o.ax = H.l + H.w + 4; o.ay = H.t + H.h / 2 - 30; o.rot = 180; o.bad = o.x + BW > innerWidth - 16; }
        else { o.x = H.l + H.w / 2 - BW / 2; o.y = H.t + H.h + G; o.ax = H.l + H.w / 2 - 30; o.ay = H.t + H.h + 4; o.rot = -90; o.bad = o.y + bh > innerHeight - 16; }
        return o;
      };
      var OPP = { top: "bottom", bottom: "top", left: "right", right: "left" }, c = calc(side);
      if (c.bad && !none) [OPP[side] || "top"].concat(["bottom", "right", "top", "left"].filter(function (z) { return z !== side && z !== OPP[side]; })).some(function (sd) { var c2 = calc(sd); if (c2.bad) return false; c = c2; return true; });
      x = c.x; y = c.y; ax = c.ax; ay = c.ay; rot = c.rot;
      x = Math.max(16, Math.min(innerWidth - BW - 16, x)); y = Math.max(16, Math.min(innerHeight - bh - 16, y));
      bub.style.width = BW + "px";
      if (T.old) { bub.style.left = x + "px"; bub.style.top = y + "px"; }
      else { var bt = x + "px " + y + "px"; if (T.bk !== bt) { gMove(bub, { translate: bt }, t0, T.bk == null || rm()); T.bk = bt; } }   /* 처음 놓을 때는 (0, 0)에서 날아오지 않게 */
    }
    var axx = Math.max(4, Math.min(innerWidth - 64, ax)), ayy = Math.max(4, Math.min(innerHeight - 64, ay));
    if (T.old) { arr.style.left = axx + "px"; arr.style.top = ayy + "px"; }
    else { var at = axx + "px " + ayy + "px"; if (T.ak !== at) { gMove(arr, { translate: at }, t0, T.ak == null || rm()); T.ak = at; } }
    arr.style.setProperty("--rot", rot + "deg");
  }
  /* #575 가이드 움직임 — translate · scale만, 0.55초 cubic-bezier(.16,1,.3,1)(예전 left / top / 폭 / 높이와 같은 길이 · 곡선).
     한 번에 움직이는 것들(판 네 장 · 모서리 넷 · 흰 테두리 · 말풍선 · 화살표)에 같은 시작 시각을 줘서 같은 프레임에 같은 자리.
     움직이는 중에 다시 부르면 지금 보이는 값에서 이어감(끝 자리로 건너뛰지 않음) */
  var GEZ = "cubic-bezier(.16,1,.3,1)", GMS = 550;
  function gT0() { return d.timeline ? d.timeline.currentTime : null; }
  function gMove(el, to, t0, instant, from) {   /* to · from = { translate, scale } */
    var cs = instant ? null : getComputedStyle(el), f = from || (cs ? { translate: cs.translate, scale: to.scale ? cs.scale : undefined } : null);
    if (el.__ga) { try { el.__ga.cancel(); } catch (er) {} el.__ga = null; }
    el.style.translate = to.translate; if (to.scale) el.style.scale = to.scale;
    if (instant || !el.animate || !f || f.translate === "none" && !from) return;
    var k0 = { translate: f.translate }, k1 = { translate: to.translate }; if (to.scale) { k0.scale = f.scale === "none" || !f.scale ? "1 1" : f.scale; k1.scale = to.scale; }
    var an = el.animate([k0, k1], { duration: GMS, easing: GEZ }); if (t0 != null) try { an.startTime = t0; } catch (er) {}
    el.__ga = an; an.onfinish = an.oncancel = function () { if (el.__ga === an) el.__ga = null; };
  }
  /* 구멍 놓기: 어두운 판 · 모서리는 translate만, 흰 테두리는 크기를 한 번에 바꾸고 지금 보이는 모습에서 scale로 이어 옴 */
  function holePut(T, hole, H, t0) {
    var k = [H.l, H.t, H.w, H.h].map(function (n) { return Math.round(n * 100) / 100; }).join();
    if (T.hk === k) return;   /* 같은 자리면 그대로(움직이는 중에 다시 시작하지 않음) */
    var first = T.hk == null, scr = T.root.querySelector(".obt-scr"), q = function (c) { return scr.querySelector(c); };
    var cur = hole.getBoundingClientRect(), instant = first || rm() || H.w < 1 || H.h < 1 || cur.width < 1 || cur.height < 1;
    T.hk = k;
    [[q(".p.t"), "0px calc(" + H.t + "px - 100%)"], [q(".p.b"), "0px " + (H.t + H.h) + "px"], [q(".p.l"), "calc(" + H.l + "px - 100%) 0px"], [q(".p.r"), (H.l + H.w) + "px 0px"],
      [q(".c.tl"), (H.l - 2) + "px " + (H.t - 2) + "px"], [q(".c.tr"), (H.l + H.w - 12) + "px " + (H.t - 2) + "px"], [q(".c.bl"), (H.l - 2) + "px " + (H.t + H.h - 12) + "px"], [q(".c.br"), (H.l + H.w - 12) + "px " + (H.t + H.h - 12) + "px"]]
      .forEach(function (x) { gMove(x[0], { translate: x[1] }, t0, instant); });
    hole.style.width = H.w + "px"; hole.style.height = H.h + "px";
    gMove(hole, { translate: H.l + "px " + H.t + "px", scale: "1 1" }, t0, instant, instant ? null : { translate: cur.left + "px " + cur.top + "px", scale: (cur.width / H.w) + " " + (cur.height / H.h) });
  }
  function end(done) {
    var T = CUR; if (!T) return; stop(false);
    if (T.opt.sabun != null) { if (!T.opt.noName) mark(T.name, T.opt.sabun);   /* #597 ⑤ 단계마다 따로 기억하는 가이드는 이름 하나로는 안 적음 */ T.onces.forEach(function (o) { mark(o, T.opt.sabun); }); }
    if (T.opt.onEnd) T.opt.onEnd(done);
  }
  function stop(silent) {
    var T = CUR; CUR = null; if (T && T.on != null && T.steps[T.on].off) T.steps[T.on].off();
    w.removeEventListener("keydown", onKey, true); w.removeEventListener("resize", place); w.removeEventListener("scroll", place, true);
    if (!T) return;
    var root = T.root;
    if (silent || rm()) { root.remove(); return; }
    root.classList.add("out"); setTimeout(function () { root.remove(); }, 260);
  }
  /* #370 ④ · #372 ③ 모든 가이드 끝에 붙는 한 번짜리 단계(처음 본 가이드 하나에서만) */
  function vis(el) { return el && el.getClientRects().length && (el.offsetWidth || el.offsetHeight) ? el : null; }
  function tail() {
    return [
      { el: function () { return vis(d.getElementById("thBox")) || vis(d.getElementById("thIc")); }, side: "bottom", once: "theme", title: "라이트 · 다크 모드", text: "화면 색은\n여기서 바꿀 수 있어요." },
      { el: function () { return vis(d.getElementById("barGd")); }, side: "bottom", once: "again", title: "가이드 다시 보기", text: "설명을 다시 보고 싶으면\n언제든 눌러 주세요." }
    ];
  }
  /* #371 저장 상태(맨 위 '사이트 반영') 설명 한 단계 */
  function saveStep() {
    return { el: function () { return vis(d.getElementById("svs")); }, side: "bottom", title: "업로드 상태 확인", text: "업로드하면 교육 자료실에 올라갔는지\n여기서 알려 줘요.",
      lg: [["y", "올라가는 중이에요. 1~2분 걸려요."], ["g", "올라갔어요. 이제 RC도 볼 수 있어요."], ["r", "실패했어요. 쓴 내용은 그대로 있어요.\n소희수 프로에게 알려 주세요."]] };
  }
  var AGAIN = null;
  w.OBTour = { remote: function (m, saver) { REMOTE = m || {}; SAVER = saver || null; }, start: start, seen: seen, seenAny: seenAny, stop: function () { stop(true); }, isOn: function () { return !!CUR; },
    tail: tail, saveStep: saveStep, setAgain: function (fn) { AGAIN = fn; }, again: function () { if (AGAIN) AGAIN(); },
    mark: function (names, sabun) { (names || []).forEach(function (n) { mark(n, sabun); }); } };   /* #597 다시 보기로 본 단계도 봤음으로 */
})(window);
