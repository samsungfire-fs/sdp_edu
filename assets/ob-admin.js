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
  /* #444 ③ 정식 오픈 전에 켬: 마스터 포함 모두 본인 파트만 고침(받은 파트 = 보기만). 지금(테스트)은 꺼 둠 — 창구 OB_OWN_EDIT_ONLY와 같이 */
  var OWN_EDIT_ONLY = false;
  function wide() { return master() || (SALES_ALL && orgTeam((H.who() || {}).org) === "영업개발파트"); }
  /* #444 이 파트를 고칠 수 있는지: 마스터 · 영업개발 임시 = 모두, 아니면 내 파트 + (테스트 동안) 받은 파트 */
  function canTeam(tid) { if (wide()) return true; var t = (M && M.teams || []).filter(function (z) { return z.id === tid; })[0], mt = myTeam(); if (!t) return false; if (mt && mt.id === tid) return true; if (OWN_EDIT_ONLY || isCeo()) return false; var gv = (H.who() || {}).obv; return gv === "*" || (Array.isArray(gv) && gv.map(orgTeam).indexOf(orgTeam(t.name)) > -1); }
  function grantedTeams() { var gv = (H.who() || {}).obv, all = gv === "*", got = Array.isArray(gv) ? gv.map(orgTeam) : []; if (master() || isCeo()) return []; return sorted(M && M.teams || []).filter(function (t) { return all || got.indexOf(orgTeam(t.name)) > -1; }).sort(function (a, b) { var ia = PARTS.indexOf(orgTeam(a.name)), ib = PARTS.indexOf(orgTeam(b.name)); return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib); }); }   /* #448 받은 파트(소속 없음일 때) */
  function isCeo() { var who = H.who() || {}; return !master() && who.name === "김문주"; }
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
    return xs.reduce(function (p, x, i) { return p.then(function () { return upImgs(x, sent[i]); }); }, Promise.resolve()).then(function () { return push(function (r) {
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
    else CONTENT.forEach(function (k) { if (o[k] === undefined) delete x[k]; else x[k] = clone(o[k]); });
    x._drAt = z.at; x._drBy = z.by; x._drMine = !!z.mine; x._eds = z.eds || []; DRS.sent[x.id] = JSON.stringify(draftBody(x)); synSet(x);
    return true;
  }
  /* 서버의 작성 중 내용을 받아 모델에(skip = 지금 내가 고치는 세부 업무) — 바뀐 id 목록 */
  function draftPull(skip, only) {
    if (!drOk() || !M) return Promise.resolve([]);
    return draftList().then(function () {
      var need = Object.keys(DR).filter(function (id) {
        if (id === skip || (only && only !== id)) return false;
        var x = M.docs.filter(function (q) { return q.id === id; })[0];
        return !(x && (x._uns || x._drAt === DR[id].at));
      });
      var gone = M.docs.filter(function (x) { return x._drAt && !DR[x.id] && x.id !== skip && (!only || only === x.id) && !x._uns; });   /* 남이 버리거나 저장한 것 → 저장소 최신본으로 */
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
        return list.reduce(function (p, z) { return p.then(function () { return openK(JSON.parse(z.data)).then(function (o) { if (applyDraft(z, o)) got.push(z.id); }).catch(function () {}); }); }, Promise.resolve()).then(function () { stash(); return got.concat(gone.map(function (x) { return x.id; })); });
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
      var z = r.draft || { id: x.id, by: me(), at: now(), eds: [me()], mine: true }; DRS.sent[x.id] = sig; SYN[x.id] = syn; DR[x.id] = z; x._drAt = z.at; x._drBy = z.by; x._drMine = true; x._eds = z.eds || []; x._uns = false; x._drFail = false; drSt("ok"); return true;
    }).catch(function (e) {
      x._uns = true; stash();
      if (e && e.message === "stale") { delete DRS.busy[x.id]; delete DRS.again[x.id]; OTH[x.id] = OTH[x.id] || 1; if (ed0 && ed0.isOpen() && ed0.curId() === x.id && ed0.other) ed0.other(); return false; }   /* 창구 v72: 다른 창이 먼저 저장함 */
      if (e && e.message === "locked") { drSt("locked", e); return false; }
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
      if (w.OBTour && r && r.ok) w.OBTour.remote(r.seen || {}, function (n) { try { H.gate("tourSet", { name: n }).catch(function () {}); } catch (e) {} });
    }, function () {});
    return TOURP;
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
    if (q) isOpen = true; if (ST.mineOnly && !q) isOpen = !MC[t.id + "|@"]; var ro = ceo && ST.mineOnly;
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
    Array.prototype.forEach.call(V.querySelectorAll(".oa-ttl > span, .oa-hd2 .oa-hb, .oa-scope"), function (e, i) { go(e, [{ transform: "translateY(14px)", opacity: 0 }, { transform: "none", opacity: 1 }], 720, 60 + i * 110); });
    go(V.querySelector(".oa-tools"), [{ transform: "translateY(12px)", opacity: 0 }, { transform: "none", opacity: 1 }], 600, 460);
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
        '<div><span class="t">파트 목록</span><span class="v">9개 파트가 처음부터 다 있어요.<br>더 볼 파트는 <b>설정 › 온보딩북</b>에서 정해요.</span></div>' +
        '<div><span class="t">김문주 대표</span><span class="v">소속과 상관없이<br><b>9개 파트를 모두</b> 봐요.<br>보기만 해요.</span></div>' +
        '<div><span class="t">소속이 비어 있음</span><span class="v">목록 대신 이 글이 보여요.<br><b>“소속 파트가 비어 있어요.<br>소희수 프로에게 문의해 주세요.”</b></span></div></div></div>';
    } else if (!mine && grantedTeams().length) {
      /* #448 ③ 소속 파트 없음(직접 지정 포함) + 설정 › 온보딩북에서 받은 파트 = 받은 파트만 */
      var op2 = openSet(), gt = grantedTeams(), sd2 = RD().filter(function (x) { return gt.some(function (t) { return t.id === x.team; }); }), gh = 0;
      scope = '<span class="ob-me-sub">받은 파트만 보여요.</span>';
      ST.none = !sd2.length;
      cntTxt = '파트 ' + gt.length + '개 · 세부 업무 ' + sd2.length + '개';
      var gc = gt.map(function (t) { var c = teamCard(t, q, !!op2[t.id], OWN_EDIT_ONLY, false); gh += c.n; return c.h; }).join("");
      body = q && !gh ? '<div class="oa-empty"><b>찾는 업무가 없어요</b><span>다른 단어로 검색해 보세요.</span><button type="button" class="ob-btn ob-b2" data-oa="qclr">검색어 지우기</button></div>' : gc;
    } else if (!mine) {
      /* #347 ③ 소속 글이 비어 있을 때만 */
      scope = '<span class="ob-me-sub">회원 정보의 소속으로 파트가 정해져요.</span>';
      srch = ""; ST.noOrg = true;
      body = '<div class="oa-empty"><b>소속 파트가 비어 있어요.</b><span>소희수 프로에게 문의해 주세요.</span></div>';
    } else {
      /* #368 ① 일반 관리자: 내 파트 카드(업무 0개여도 늘) · #444 그 아래 '다른 파트' + 설정 › 온보딩북에서 받은 파트만(9개 파트 순서) — 테스트 동안은 받은 파트도 고침.
         OWN_EDIT_ONLY(정식 오픈 전에 켬)면 받은 파트는 보기만. 영업개발파트 임시(SALES_ALL)는 지금처럼 모든 파트 */
      var op = openSet(), wd = wide(), gv = (H.who() || {}).obv, gotAll = wd || gv === "*", got = Array.isArray(gv) ? gv.map(orgTeam) : [];
      var others = sorted(M.teams).filter(function (t) { return t.id !== mine.id && (gotAll || got.indexOf(orgTeam(t.name)) > -1); }).sort(function (a, b) { var ia = PARTS.indexOf(orgTeam(a.name)), ib = PARTS.indexOf(orgTeam(b.name)); return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib); });
      if (op[mine.id] === undefined) op[mine.id] = true;
      var shown = [mine].concat(others), sd = RD().filter(function (x) { return shown.some(function (t) { return t.id === x.team; }); });
      scope = '<span class="ob-me">' + svg(IC.team, 15, 2.3) + esc(mine.name) + '</span>' + (others.length ? '' : '<span class="ob-me-sub">내 파트 업무만 보여요.</span>');
      ST.none = !sd.length;
      cntTxt = '파트 ' + shown.length + '개 · 세부 업무 ' + sd.length + '개';
      var mc = teamCard(mine, q, !!op[mine.id], false, false), oh = 0;
      var oc = others.map(function (t) { var c = teamCard(t, q, !!op[t.id], OWN_EDIT_ONLY, false); oh += c.n; return c.h; }).join("");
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
    var imeK = SC.paint(V, '<div class="oa" id="obAdm"><div class="oa-hd2"><h1 class="oa-ttl">' + (ptn ? '<span class="pt">' + esc(ptn) + '</span> ' : '') + '<span class="ob">온보딩북</span></h1>' +
      (btns ? '<div class="oa-hb">' + btns + '</div>' : '') + '</div>' +
      (ST.noOrg ? '<div class="oa-scope">' + scope + '</div>' : '') +
      (srch ? '<div class="oa-tools">' + srch + flt + '<span class="oa-fold"' + (ST.none && !ST.mineOnly ? ' hidden' : '') + '><button type="button" class="oa-fb" data-oa="foldall">' + svg('<path d="M6 15l6-6 6 6"/>', 15, 2.6) + '<span class="fx">모두 접기</span></button><button type="button" class="oa-fb" data-oa="openall">' + svg('<path d="M6 9l6 6 6-6"/>', 15, 2.6) + '<span class="fx">모두 펴기</span></button></span></div>' : '') +
      '<div class="oa-teams">' + body + '</div>' +
      (ST.ro ? '<p class="oa-note">' + svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>', 16, 2.3) + '<span>저장소에 연결되지 않아 보기만 할 수 있어요. 설정에서 연결을 확인해 주세요.</span></p>' : '') + '</div>');   /* 한글을 치는 중이면 검색칸은 그대로 */
    if (ST.nw) nwWire();
    ttlFit(); if (d.fonts && d.fonts.ready && !ST.fontFit) { ST.fontFit = 1; d.fonts.ready.then(function () { ttlFit(); }); }   /* 글꼴이 늦게 오면 다시 잼 */
    if (focusQ && !imeK) { var qi = d.getElementById("oaQ"); if (qi) { qi.focus(); try { qi.setSelectionRange(selS, selS); } catch (e) {} } }
    if (ST.enter) { var nowE = performance.now(); if (!ST.enterAt) ST.enterAt = nowE; var elE = nowE - ST.enterAt; if (elE < 1400) enterAnim(elE); else ST.enter = false; }
    ST.drop = "";
    if (ST.flash) { var nr = V.querySelector(".oa-new"); if (nr && nr.scrollIntoView) nr.scrollIntoView({ block: "center", behavior: H.reduce ? "auto" : "smooth" }); ST.flash = ""; }
    if (w.OBTour) w.OBTour.setAgain(function () { if (w.OBEdit && w.OBEdit.isOpen() && w.OBEdit.tour) return w.OBEdit.tour(); if (V && !V.hidden) listTour(true); });
    tourSoon();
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
      ["assets/onboard.css?v=20261228c", "assets/ob-edit.css?v=" + SELF_V].forEach(function (h) { if (!d.querySelector('link[href="' + h + '"]')) { var l = d.createElement("link"); l.rel = "stylesheet"; l.href = h; d.head.appendChild(l); } });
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
    g.gh.getAnimations().forEach(function (a) { a.cancel(); });
    g.gh.firstChild.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, fill: "forwards" });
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
  function onInput(e) { if (e.target && e.target.id === "oaQ") { ST.q = e.target.value; draw(); } }
  var bound = false, PVOVER = null;   /* #362 [박유진 프로 것 보기] — 미리 보기에서 그 사람 최신본으로 */
  w.OBAdmin = {
    show: function (view, hooks) {
      H = hooks; V = view;
      if (!bound) { bound = true; if (w.MutationObserver) new MutationObserver(function () { if (V.hidden && !(w.OBEdit && w.OBEdit.isOpen())) { LO = {}; MC = {}; ST.nw = null; ST.backY = 0; } }).observe(V, { attributes: true, attributeFilter: ["hidden"] });   /* #544 ① 다른 메뉴로 나가면 모두 접힘으로 */ d.addEventListener("pointerdown", onGrip); d.addEventListener("keydown", onRowKey); d.addEventListener("click", onClick); d.addEventListener("input", onInput); d.addEventListener("keydown", function (e) { var t = e.target; if (e.key === "Enter" && t && t.classList && t.classList.contains("ob-trow") && t.classList.contains("sub") && V && V.contains(t)) { var g = t.querySelector(".oa-go"); if (g) { e.preventDefault(); g.click(); } } }); }   /* #512 줄 Enter = 편집 */
      if (w.OBEdit && w.OBEdit.isOpen() && V.querySelector("#obEd")) return;   /* 편집 중에 다른 메뉴에 갔다 오면 편집 화면 그대로 */
      ST.enter = true; ST.enterAt = 0;   /* #467 처음 들어올 때 움직임(다른 메뉴 → 온보딩북 · 새로고침 · 주소로 열기) */
      if (!M) V.innerHTML = '<div class="oa-wait">온보딩북 불러오는 중…</div>';
      (M ? refresh() : load()).then(function () { if (canDraw() || V.querySelector(".oa-wait:not(.ed)")) draw(); rtStart(); verWatch(); setTimeout(reLock, 1500);   /* #482 예전 열쇠로 잠긴 파일 · 사진 다시 잠그기(뒤에서) */ Promise.all([people().catch(function () {}), roster()]).then(function () { PART = {}; if (canDraw()) draw(); }); }, function (e) {
        V.innerHTML = '<div class="oa-wait">' + (e && e.message === "nokey" ? "온보딩북 열쇠가 없어서 열 수 없어요. 사번으로 다시 로그인해 주세요." : "온보딩북을 불러오지 못했어요. 새로고침해 주세요.") + '</div>';
      });
    },
    /* #454 설정 › 내 계정 › 내선번호 = #427과 같은 값(담당자 목록에서 '나' 줄의 번호) */
    myTel: function (hooks) { if (!H) H = hooks; return load().then(function () { return people(); }).then(function () { var p = (PEOPLE || []).filter(isMe)[0]; return p ? { ok: true, tel: p.tel || "" } : { ok: false, tel: "" }; }); },
    setMyTelNow: function (tel) { var p = (PEOPLE || []).filter(isMe)[0]; if (!p) return Promise.reject(new Error("notme")); return setMyTel(p, tel); },
    _m: function () { return M; }, redraw: function () { if (M && canDraw()) draw(); },   /* #444 받은 파트가 바뀌면 */ _reset: function () { M = null; ST.open = null; },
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
    else if (e.key === "Tab") { e.preventDefault(); var bs = CUR.root.querySelectorAll(".obt-bub button"); var i = Array.prototype.indexOf.call(bs, d.activeElement); bs[(i + (e.shiftKey ? bs.length - 1 : 1)) % bs.length].focus(); }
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
      if (mob()) { if (r0.top < 70 || r0.bottom > innerHeight - 260) w.scrollBy(0, r0.top - 110); }   /* 휴대폰: 대상은 위쪽, 말풍선은 아래 시트 */
      else if (r0.top < 70 || r0.bottom > innerHeight - 40) el.scrollIntoView({ block: "center" });
    }
    var inn = T.root.querySelector(".obt-in");
    var solo = s.solo || n === 1, LG = { y: "노랑", g: "초록", r: "빨강" };
    inn.innerHTML = (solo ? '' : '<span class="obt-n">' + (i + 1) + ' / ' + n + '</span>') + '<b class="obt-t">' + esc(s.title) + '</b><p class="obt-p">' + esc(s.text).replace(/\n/g, '<br>') + '</p>' +
      (s.lg ? '<ul class="obt-lg">' + s.lg.map(function (l) { return '<li><i class="' + l[0] + '"></i><span><b>' + LG[l[0]] + '</b> · ' + esc(l[1]).replace(/\n/g, "<br>") + '</span></li>'; }).join("") + '</ul>' : '') +
      '<div class="obt-ft' + (solo ? ' solo' : '') + '">' + (solo ? '' : '<span class="obt-dots">' + T.steps.map(function (z, k) { return '<i class="' + (k === i ? 'on' : '') + '"></i>'; }).join("") + '</span>' +
      '<button type="button" class="obt-sk" data-obt="skip">건너뛰기</button>') + '<button type="button" class="obt-nx" data-obt="next">' + esc(s.btn || (i === n - 1 ? '시작하기' : '다음')) + '</button></div>';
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
    var H = { l: !none ? r.left - 8 : innerWidth / 2, t: !none ? r.top - 8 : innerHeight / 2, w: !none ? r.width + 16 : 0, h: !none ? r.height + 16 : 0 };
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
      if (side === "top") { x = H.l + H.w / 2 - BW / 2; y = H.t - G - bh; ax = H.l + H.w / 2 - 30; ay = H.t - 64; rot = 90; }
      else if (side === "left") { x = H.l - G - BW; y = H.t + H.h / 2 - bh / 2; ax = H.l - 64; ay = H.t + H.h / 2 - 30; rot = 0; }
      else if (side === "right") { x = H.l + H.w + G; y = H.t + H.h / 2 - bh / 2; ax = H.l + H.w + 4; ay = H.t + H.h / 2 - 30; rot = 180; }
      else { x = H.l + H.w / 2 - BW / 2; y = H.t + H.h + G; ax = H.l + H.w / 2 - 30; ay = H.t + H.h + 4; rot = -90; }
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
    if (T.opt.sabun != null) { mark(T.name, T.opt.sabun); T.onces.forEach(function (o) { mark(o, T.opt.sabun); }); }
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
  w.OBTour = { remote: function (m, saver) { REMOTE = m || {}; SAVER = saver || null; }, start: start, seen: seen, stop: function () { stop(true); }, isOn: function () { return !!CUR; },
    tail: tail, saveStep: saveStep, setAgain: function (fn) { AGAIN = fn; }, again: function () { if (AGAIN) AGAIN(); } };
})(window);
