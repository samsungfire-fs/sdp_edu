/* 교육 자료실 관리자 — data/videos.json 을 편집해 GitHub에 바로 저장합니다. */
(function(){
  var esc = SC.esc, $ = function(id){ return document.getElementById(id); };
  /* 11-19: common.js가 예전 것으로 남아 있어도(사이트 업데이트에서 빠졌거나 브라우저에 남은 경우) 멈추지 않게 — 없으면 여기서 채움 */
  if (!SC.upPic) SC.upPic = function(p){ p = String(p || ""); return /^assets\/research\/u-/.test(p) ? p : ""; };
  if (!SC.ageKey) SC.ageKey = function(a){ var b = (SC.ageBand ? SC.ageBand(a) : "") || String((a && a.title) || ""), m = /(\d{1,3})/.exec(b); return m ? +m[1] + (/이상|초과/.test(b) ? 0.5 : 0) : 1e6; };
  if (!SC.bandFix) SC.bandFix = function(x){ return String(x == null ? "" : x).trim().replace(/^(\d{1,3})(?=\s|$)/, "$1세"); };   /* #225 */
  if (!SC.sortAges) SC.sortAges = function(l){ return (l || []).map(function(a, i){ return [a, i, SC.ageKey(a)]; }).sort(function(x, y){ return x[2] - y[2] || x[1] - y[1]; }).map(function(x){ return x[0]; }); };

  var REDUCE = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* 11-16 사용자: 표 머리 글자를 누르면 그 칸으로 정렬, 한 번 더 누르면 오름차순 ↔ 내림차순(회원 관리 · 분석 · 관리자 표) */
  var TS = (function(){
    var st = {}, on = {}, COL = window.Intl && Intl.Collator ? new Intl.Collator("ko", { numeric:true }) : null;
    var SV = function(cl, d){ return '<svg class="' + cl + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>'; };
    var ARW = SV("ud", "M8 10l4-4 4 4M8 14l4 4 4-4") + SV("up", "M12 18V6M7 11l5-5 5 5") + SV("dn", "M12 6v12M7 13l5 5 5-5");
    function cmpS(a, b){ return COL ? COL.compare(a, b) : (a < b ? -1 : a > b ? 1 : 0); }
    function blank(v){ return v == null || v === ""; }
    function sortWith(rows, key, dir, get){
      var g = get[key]; if (!g) return rows;
      var m = dir === "asc" ? 1 : -1;
      return rows.slice().sort(function(a, b){
        var x = g(a), y = g(b);
        if (blank(x) !== blank(y)) return blank(x) ? 1 : -1;           /* 빈 값(접속 전 등)은 어느 쪽이든 맨 아래 */
        var c = typeof x === "number" && typeof y === "number" ? x - y : cmpS(String(x), String(y));
        return c ? c * m : cmpS(String(a.name || ""), String(b.name || ""));
      });
    }
    function th(id, key, label, opt){
      opt = opt || {}; var s = st[id] || {}, act = s.k === key, d = act ? s.d : "";
      return '<span class="' + (opt.r ? "r" : "") + '" role="columnheader" aria-sort="' + (act ? (d === "asc" ? "ascending" : "descending") : "none") + '">' +
        '<button type="button" class="thb' + (act ? " on " + d : "") + '" data-ts="' + id + '" data-tk="' + key + '" data-td="' + (opt.d || "asc") + '" title="' + label + ' 기준으로 정렬">' + label + '<i class="sa" aria-hidden="true">' + ARW + '</i></button></span>';
    }
    function set(id, key, defD){ var s = st[id]; st[id] = s && s.k === key ? { k: key, d: s.d === "asc" ? "desc" : "asc" } : { k: key, d: defD || "asc" }; return st[id]; }
    document.addEventListener("click", function(e){
      var b = e.target.closest("[data-ts]"); if (!b) return;
      e.preventDefault(); e.stopPropagation();
      var id = b.dataset.ts; set(id, b.dataset.tk, b.dataset.td); if (on[id]) on[id](st[id]);
    }, true);
    return { st: st, on: on, th: th, set: set, sortWith: sortWith, sort: function(rows, id, get){ var s = st[id]; return s ? sortWith(rows, s.k, s.d, get) : rows; } };
  })();
  var LS = {
    get: function(k){ try { return localStorage.getItem(k) || ""; } catch(e){ return ""; } },
    set: function(k, v){ try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch(e){} }
  };
  var IC = {
    up:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 15 6-6 6 6"/></svg>',
    down:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    del:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
    plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    grip:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="9" cy="6" r="1.7"/><circle cx="15" cy="6" r="1.7"/><circle cx="9" cy="12" r="1.7"/><circle cx="15" cy="12" r="1.7"/><circle cx="9" cy="18" r="1.7"/><circle cx="15" cy="18" r="1.7"/></svg>',
    cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4.5" y="10.5" width="15" height="10" rx="3"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></svg>',
    refresh:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/></svg>',
    pen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/></svg>',
    img:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="m4 17 5-4.5 4 3.5 3-2.5 4 3.5"/></svg>',
    upload:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V4m0 0L7.5 8.5M12 4l4.5 4.5M5 19.5h14"/></svg>',
    tri:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 7 19 16H5z"/></svg>'
  };

  /* ---------- 상태 ---------- */
  var data = { site:{}, videos:[] }, sha = null, branch = "main";
  var SS = {
    get: function(k){ try { return sessionStorage.getItem(k) || ""; } catch(e){ return ""; } },
    set: function(k, v){ try { v ? sessionStorage.setItem(k, v) : sessionStorage.removeItem(k); } catch(e){} }
  };
  /* 로그인 정보: '로그인 유지'면 localStorage, 아니면 이 탭(sessionStorage)에만 */
  var token = LS.get("sc-gh-token") || SS.get("sc-gh-token"), apiKey = LS.get("sc-api-key") || SS.get("sc-api-key");
  function keepSession(tok, key, remember){
    token = tok; apiKey = key || "";
    LS.set("sc-gh-token", remember ? token : ""); LS.set("sc-api-key", remember ? apiKey : "");
    SS.set("sc-gh-token", token); SS.set("sc-api-key", apiKey);
  }
  function clearSession(){ keepSession("", "", false); SS.set("sc-gh-token", ""); SS.set("sc-api-key", ""); setDKey(""); setOKey(""); try { localStorage.removeItem("sc-admin-cache"); } catch(e){} SS.set("sc-audit", ""); SS.set("sc-gate-st", ""); }
  /* 기획 P2 (11-11): 강의 · 상품연구 목록을 잠그는 열쇠 — 사번 목록이 로그인한 관리자에게만 줌, 이 탭에만 보관 */
  var DKEY = SS.get("sc-data-key") || "";
  function setDKey(k){ DKEY = k || ""; SS.set("sc-data-key", DKEY); }
  /* #482 온보딩북 전용 열쇠 — 창구가 관리자 로그인 답에만 줌(사이트 열쇠와 다름 · RC는 못 받음). 이 탭에만 보관 */
  var OKEY = SS.get("sc-ob-key") || "";
  function setOKey(k){ var was = OKEY; OKEY = k || ""; SS.set("sc-ob-key", OKEY); if (OKEY && !was && window.OBAdmin && document.body.dataset.view === "onboarding" && typeof OBAdm !== "undefined" && OBAdm && OBAdm.show) OBAdm.show(); }
  var VPATH = "data/videos.json", RPATH = "data/research.json";   /* 지금 sha가 가리키는 파일 (잠근 뒤엔 .enc.json) */
  var ENC_V = "data/videos.enc.json", ENC_R = "data/research.enc.json", needLock = false;
  /* 기획 P5: 관리자 사번 로그인 — 창구(Apps Script) 주소 · 로그인한 관리자 · 세션(그날 밤 12시까지) */
  var GATE_URL = "", gateInfo = null, adminSes = null, SID_KEY = "sdp-admin-sid";
  var canSave = false, dirty = false, openV = null, armedDel = null, saving = false;
  /* 상품연구 전략자료 (data/research.json): 월 → 연령 → 자료. 새로 올린 썸네일은 저장 때까지 pendingImgs에 */
  var rdata = { months:[] }, rsha = null, openM = null, openA = null, pendingImgs = {};
  /* 저장된 상태와 비교: 바꿨다가 원래대로 되돌리면 저장할 필요 없음 */
  var baseline = "";

  /* 저장소 자동 인식: 계정.github.io/저장소/admin.html */
  var owner = "", repo = "";
  (function(){
    var h = location.hostname, seg = location.pathname.split("/").filter(Boolean);
    if (/\.github\.io$/i.test(h)){
      owner = h.split(".")[0];
      repo = (seg.length && !/\.html?$/i.test(seg[0])) ? seg[0] : h;
    } else {
      $("repoFields").hidden = false;
      owner = LS.get("sc-owner") || $("ghOwner").value; repo = LS.get("sc-repo") || $("ghRepo").value;
      $("ghOwner").value = owner; $("ghRepo").value = repo;
    }
    $("repoName").textContent = repo;
    $("keyRef").textContent = "https://" + owner + ".github.io/*";
  })();

  var toastT;
  function toast(msg){ var t = $("toast"); t.textContent = msg; t.classList.remove("act"); t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(function(){ t.classList.remove("show"); }, 2600); }
  /* #51 바로 저장한 뒤 토스트: 초록 체크 · 문구 · [되돌리기] 5초 */
  function toastAct(msg, undo, ms){
    var t = $("toast"), hide = function(){ t.classList.remove("show"); };
    t.innerHTML = '<svg class="t-ok" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><span class="t-m">' + esc(msg) + '</span>' + (undo ? '<button type="button" class="t-undo">되돌리기</button>' : '');
    t.classList.add("show", "act"); clearTimeout(toastT); toastT = setTimeout(hide, ms || 5000);
    var b = t.querySelector(".t-undo"); if (b) b.addEventListener("click", function(){ clearTimeout(toastT); hide(); undo(); });
  }
  /* #57 최신 목록 확인 중: 체크 대신 도는 하늘색 화살표, 버튼 없음, 3초 */
  function toastSpin(msg){
    var t = $("toast");
    t.innerHTML = '<svg class="t-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.34-5.66M20 4v4.5h-4.5"/></svg><span class="t-m">' + esc(msg) + '</span>';
    t.classList.add("show", "act"); clearTimeout(toastT); toastT = setTimeout(function(){ t.classList.remove("show"); }, 3000);
  }
  /* #52 확인 창 · 설명 팝업: [취소] · Esc · 바깥 누르기 = 닫기. 휴대폰은 아래에서 올라오는 시트 */
  var IC_OUT = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h4.5A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5H14M10 16l-4-4 4-4M6 12h10"/></svg>';
  var IC_BIN = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>';
  var IC_DRIVE = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" aria-hidden="true"><path d="M8.6 3.5h6.8l6.1 10.6-3.4 5.9H5.9L2.5 14.1z"/><path d="M8.6 3.5l6.5 11.2M15.4 3.5 9 14.7M2.5 14.1h19"/></svg>';
  var IC_X = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  var Modal = (function(){
    var wrap = $("modal"), box = $("modalBox"), back = null;
    var onNo = null;   /* #578 확인을 누르지 않고 닫힘(취소 버튼 · Esc · 바깥)일 때 한 번 부름 */
    function close(){
      if (wrap.hidden) return;
      wrap.hidden = true; box.innerHTML = ""; document.body.classList.remove("modal-open");
      if (back && back.focus && document.contains(back)) back.focus({ preventScroll:true });
      if (onNo){ var f = onNo; onNo = null; f(); }
    }
    function open(html, cls, label){
      onNo = null;
      back = document.activeElement;
      box.className = "modal" + (cls ? " " + cls : ""); box.innerHTML = html;
      box.setAttribute("role", cls === "how" ? "dialog" : "alertdialog");
      wrap.hidden = false; document.body.classList.add("modal-open");
      var f = box.querySelector("[data-ok]") || box.querySelector("button"); if (f) f.focus({ preventScroll:true });
    }
    wrap.addEventListener("click", function(e){ if (e.target === wrap || e.target.closest("[data-close]")) close(); });
    document.addEventListener("keydown", function(e){
      if (wrap.hidden) return;
      if (e.key === "Escape"){ e.preventDefault(); e.stopImmediatePropagation(); close(); return; }
      if (e.key === "Tab"){
        var bs = box.querySelectorAll("button:not(:disabled), a[href], input:not(:disabled), textarea"); if (!bs.length) return;
        var a = bs[0], z = bs[bs.length - 1];
        if (e.shiftKey && document.activeElement === a){ e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z){ e.preventDefault(); a.focus(); }
      }
    }, true);
    function ask(o){
      open('<span class="mi">' + (o.icon || IC_BIN) + '</span><h3 id="modalT">' + esc(o.title) + '</h3>' + (o.body ? '<p>' + esc(o.body) + '</p>' : '') +
        '<div class="bt"><button type="button" class="bb g rp" data-close>' + esc(o.cancel || "취소") + '</button><button type="button" class="bb p rp' + (o.danger ? ' er' : '') + '" data-ok>' + esc(o.ok) + '</button></div>', "");
      onNo = o.onCancel || null;
      box.querySelector("[data-ok]").addEventListener("click", function(){ onNo = null; close(); o.onOk(); });
    }
    function howto(){
      open('<h3 id="modalT">교육자료 올리는 방법<button type="button" class="xx rp" data-close aria-label="닫기">' + IC_X + '</button></h3>' +
        '<ol><li><span><b>구글 드라이브에 파일을 올려요</b>PDF · PPT · 엑셀 등 받게 할 파일 그대로요.</span></li>' +
        '<li><span><b>링크로 볼 수 있게 바꿔요</b>파일 오른쪽 클릭 → <span class="ui">공유</span> → 일반 액세스를 <span class="nowrap"><span class="ui">링크가 있는 모든 사용자</span>로.</span></span></li>' +
        '<li><span><b>링크를 복사해요</b>같은 창에서 <span class="ui">링크 복사</span>.</span></li>' +
        '<li><span><b>[자료 추가]를 누르고 붙여 넣어요</b>파일 이름 · 용량을 가져오고, 누르면 바로 받아지는 링크로 바꿔 줘요.</span></li></ol>' +
        '<p class="tip"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg><span>‘제한됨’으로 두면 설계사가 받을 수 없어요. 사이트에서 받기가 안 되면 2번을 다시 확인해 주세요.</span></p>' +
        '<div class="bt2"><a class="bb g rp" href="https://drive.google.com/drive/my-drive" target="_blank" rel="noopener">' + IC_DRIVE + '구글 드라이브로 가기<span class="ext" aria-hidden="true">↗</span></a>' +
        '<button type="button" class="bb p rp" data-close data-ok>알겠어요</button></div>', "how");
    }
    return { ask: ask, howto: howto, close: close, show: open };
  })();

  /* ---------- GitHub ---------- */
  function gh(path, opts){
    opts = opts || {};
    var headers = { "Accept":"application/vnd.github+json", "X-GitHub-Api-Version":"2022-11-28" };
    if (token) headers.Authorization = "Bearer " + token;
    if (opts.body) headers["Content-Type"] = "application/json";
    return fetch("https://api.github.com/repos/" + owner + "/" + repo + path, { method: opts.method || "GET", headers: headers, body: opts.body, cache:"no-store" })
      .then(function(r){
        return r.text().then(function(t){
          var j = null; try { j = t ? JSON.parse(t) : null; } catch(e){}
          if (!r.ok){ var err = new Error((j && j.message) || ("HTTP " + r.status)); err.status = r.status; throw err; }
          return j;
        });
      });
  }
  function b64enc(str){ var b = new TextEncoder().encode(str), s = ""; for (var i = 0; i < b.length; i++) s += String.fromCharCode(b[i]); return btoa(s); }
  function b64dec(b64){ var s = atob(String(b64).replace(/\s/g, "")), b = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return new TextDecoder().decode(b); }

  function setConn(cls, text, note){ var n = $("meNote"); n.textContent = cls === "ok" ? "" : text + (note ? " · " + note : ""); n.hidden = cls === "ok" || !note; if (typeof Auth !== "undefined") Auth.paintMe(); }

  /* 11-12 속도: 마지막으로 받은 강의 · 상품연구 목록을 이 브라우저에 '잠근 채로'(데이터 열쇠로 암호화) 보관 →
     새로고침하면 그걸로 바로 그리고, 저장소의 최신본은 뒤에서 확인(같으면 그대로, 다르면 새로 그림) */
  var CACHE_K = "sc-admin-cache", verifying = false;
  function cacheSave(){
    if (!DKEY || !SC.box.ok || !baseline || !sha) return;
    var B = JSON.parse(baseline);
    SC.box.lock({ v: B.v, r: B.r, sha: sha, rsha: rsha, vp: VPATH, rp: RPATH, br: branch, repo: owner + "/" + repo }, DKEY, "")
      .then(function(t){ LS.set(CACHE_K, t); }).catch(function(){});
  }
  function cacheOpen(){
    var t = LS.get(CACHE_K), w = null;
    if (!t || !DKEY || !SC.box.ok) return Promise.resolve(null);
    try { w = JSON.parse(t); } catch(e){ return Promise.resolve(null); }
    return SC.box.open(w, DKEY).then(function(c){ return c && c.repo === owner + "/" + repo ? c : null; }).catch(function(){ return null; });
  }
  function load(){
    canSave = false; updateSaveBar("강의 꺼내 오는 중…");
    var cached = null, first = !baseline;
    var pre = (token && first ? cacheOpen() : Promise.resolve(null)).then(function(c){
      if (!c || baseline) return;
      cached = c; verifying = true; branch = c.br || branch; sha = c.sha; rsha = c.rsha; VPATH = c.vp || VPATH; RPATH = c.rp || RPATH;
      useData(c.v, c.r);
    });
    if (!token){
      setConn("warn", "보기만", "토큰이 없어서 저장할 수 없어요.");
      Route.go("#/settings/me");
      return siteJson().then(function(r){ useData(r[0] || { site:{}, videos:[] }, r[1]); updateSaveBar(); });
    }
    /* 11-11 속도: 사번 목록(설정 칸 · 누가 언제 기록)도 데이터와 동시에 부름 */
    Gate.load(); Audit.load();
    /* 11-11 속도: 저장소 정보와 강의 · 상품연구 데이터를 한꺼번에 받음(예전엔 차례로) */
    /* 기획 P2: 잠근 목록(.enc.json)이 있으면 그걸 열쇠로 열고, 아직이면 예전 목록(.json)을 읽은 뒤 잠가 둠 */
    function files4(){ return Promise.all([repoJson(ENC_V), repoJson(ENC_R), repoJson("data/videos.json"), repoJson("data/research.json")]); }
    return Promise.all([gh(""), files4()])
      .then(function(all){
        var info = all[0];
        if (info.permissions && info.permissions.push === false) throw Object.assign(new Error("no push"), { status:403 });
        if ((info.default_branch || "main") !== branch){ branch = info.default_branch || "main"; return files4(); }
        return all[1];
      })
      .then(function(f){
        var ev = f[0], er = f[1], pv = f[2], pr = f[3];
        if ((ev || er) && !DKEY) throw Object.assign(new Error("nokey"), { status:"nokey" });
        function open(x){ return x ? SC.box.open(x.json, DKEY).then(function(j){ return { sha: x.sha, json: j }; }) : Promise.resolve(null); }
        return Promise.all([open(ev), open(er)]).then(function(o){
          VPATH = ev ? ENC_V : "data/videos.json"; RPATH = er ? ENC_R : "data/research.json";
          needLock = !!(DKEY && SC.box.ok && (pv || pr || !ev));
          return [o[0] || pv, er ? o[1] : pr];
        });
      })
      .then(function(r){ return pre.then(function(){ return r; }); })
      .then(function(r){
        var file = r[0], rf = r[1];
        var same = !!cached && !!file && cached.sha === file.sha && (rf ? rf.sha : null) === (cached.rsha || null) && cached.vp === VPATH && cached.rp === RPATH;
        sha = file ? file.sha : null; rsha = rf ? rf.sha : null; verifying = false;
        if (!same){
          var lost = !!cached && touched();
          useData(file ? file.json : { site:{ title:"교육 자료실" }, videos:[] }, rf ? rf.json : null);
          if (lost) toast("다른 곳에서 바뀐 내용이 있어 최신 목록으로 다시 불러왔어요");
          cacheSave();
        }
        canSave = true; setTimeout(function(){ if (nextLoad) nextLoad(); }, 0); setTimeout(boostReg, 0); setConn("ok", "연결됨", (adminSes ? "로그인 " + adminSes.name + (adminSes.master ? "(마스터)" : "") + " · 사번 " + adminSes.sabun + " · 오늘 밤 12시까지\n" : "") + "저장소 " + owner + "/" + repo);
        lastUpdate(); Deploy.start();
        if (apiKey){
          data.videos.forEach(function(v){ v.files.forEach(function(f){ if (f.link.trim()) fetchFile(f, true); }); });
          rdata.months.forEach(function(m){ m.ages.forEach(function(a){ a.files.forEach(function(f){ if (f.link.trim() && !SC.isFolder(f)) fetchFile(f, true); }); }); });
        }
        /* 강의별 공유 페이지·메뉴 주소가 빠져 있으면 조용히 만들어 둠 (저장 버튼은 건드리지 않음) */
        if (needLock) setTimeout(lockNow, 1500); else autoPages();
        setTimeout(durFix, 4000);   /* #201 */
        setTimeout(function(){ data.videos.forEach(function(v){ if (v.id && !thumbCache[v.id]) bestThumb(v.id); }); }, 2500);   /* 첫 저장이 썸네일 확인을 기다리지 않게 */
        Auth.afterLoad();
        updateSaveBar();
      })
      .catch(function(e){
        verifying = false;
        if (e.status === "nokey"){ setConn("bad", "열쇠 없음", "강의 목록이 잠겨 있어요. 사번으로 로그인해야 열 수 있어요."); updateSaveBar(); return; }
        if (e.status !== 401) Route.go("#/settings/me");
        if (e.status === 401){ clearSession(); showGate(authInfo ? "change" : "first", "저장된 토큰이 만료됐거나 지워졌어요. 새 토큰을 넣어 주세요."); return; }
        else if (e.status === 403) setConn("bad", "권한 없음", "토큰에 쓰기 권한이 없어요.");
        else if (e.status === 404) setConn("bad", "저장소 없음", "저장소를 찾을 수 없어요. 토큰의 저장소 선택을 확인해 주세요.");
        else setConn("bad", "연결 안 됨", "연결하지 못했어요. 인터넷 연결을 확인해 주세요.");
        return siteJson().then(function(r){ useData(r[0] || { site:{}, videos:[] }, r[1]); updateSaveBar(); });
      });
  }
  /* 저장소에서 JSON 파일 읽기 (sha 포함) / 사이트에서 바로 읽기 */
  function repoJson(path){
    return gh("/contents/" + path + "?ref=" + encodeURIComponent(branch))
      .then(function(f){ return { sha: f.sha, json: JSON.parse(b64dec(f.content)) }; })
      .catch(function(e){ if (e.status === 404) return null; throw e; });
  }
  function siteJson(){
    function one(p){ return fetch(p + "?t=" + Date.now(), { cache:"no-store" }).then(function(r){ return r.ok ? r.json() : null; }).catch(function(){ return null; }); }
    return Promise.all([one("data/videos.json"), one("data/research.json")]);
  }

  function fileIn(f){
    if (SC.isFolder(f)){   /* #304 드라이브 폴더 */
      var it = function(x){ return { name: x.name || "", type: x.type || "", link: x.link || "", size: x.size || "", off: !!x.off }; };
      return { type: "folder", name: f.name || "", link: f.link || "", size: f.size || "", at: f.at || "", _st: (f.items || []).length || (f.subs || []).length ? "ok" : "empty",
        items: (f.items || []).map(it), subs: (f.subs || []).map(function(sb){ return { name: sb.name || "", link: sb.link || "", on: !!sb.on, items: (sb.items || []).map(it) }; }) };
    }
    return { name: f.name || "", type: f.type || "", link: f.link || "", size: f.size || "", _st: "" };
  }
  function useData(j, rj, quiet){
    data = { site: j.site || {}, videos: (j.videos || []).map(function(v){
      return {
        id: v.id || "", _url: v.id ? "https://youtu.be/" + v.id : "", title: v.title || "", channel: v.channel || "",
        description: v.description || "", duration: v.duration || "", date: v.date || "", _st: v.id ? "ok" : "",
        category: SC.catOf(v), visible: v.visible !== false, publishedAt: v.publishedAt || "", pubAt: v.pubAt || "", _oid: v.id || "", tv: v.tv || "",
        openAt: v.openAt || "", openWas: v.openWas || "", _sv: v.id ? svOf(v) : null,   /* #578 공개된 날짜 · _sv = 저장돼 있는 모습(다시 공개할 때 견줌) */
        files: (v.files || []).map(fileIn)
      };
    }) };
    rdata = { months: ((rj && rj.months) || []).map(function(m){
      var mo = { ym: m.ym || "", _oym: m.ym || "", title: m.title || "", by: m.by || "", thumb: m.thumb || "", visible: m.visible !== false, ages: [] };
      mo.ages = SC.sortAges((m.ages || []).map(function(a){ return { id: a.id || newAgeId(mo), band: SC.bandFix(a.band), title: a.title || "", by: a.by || "", thumb: a.thumb || "", visible: a.visible !== false, files: (a.files || []).map(fileIn) }; }));   /* #182 적은 나이부터 */
      return mo;
    }) };
    openM = openA = null; pendingImgs = {};
    /* 사이트 이름 변경: 시그니처클래스 → 영개파 (저장하면 사이트에 반영) */
    var renamed = false;
    if (/^\s*시그니처클래스\s*교육\s*자료실\s*$/.test(data.site.title || "")){ data.site.title = "영개파 교육 자료"; renamed = true; }
    /* 고지 문구를 디자인팀 새 문구로 (예전 기본 문구였거나 비어 있으면) */
    var nt = SC.noticeText(data.site.notice);
    if (nt !== (data.site.notice || "")){ data.site.notice = nt; renamed = true; }
    document.querySelectorAll("[data-site]").forEach(function(el){ el.value = data.site[el.dataset.site] || ""; });
    paintNtp();
    /* #51 저장 바가 없으니: 이름 바꾸기 같은 자동 정리는 다음 저장 때 함께 올라감(처음부터 '바뀜'으로 보이지 않게) */
    baseline = snap();
    openV = null; dirty = false; if (!quiet) render(!!document.querySelector("#videos .ld-li"));   /* #105 '강의 꺼내 오는 중…' 끝난 직후 첫 목록은 M10 */
  }
  /* #51 되돌리기: 마지막 저장 상태로 (보던 편집 칸은 keep 이면 그대로 다시 엶) */
  function revert(keep){
    var st = {}, vk = keep && openV ? openV._oid : null, mk = keep && openM ? openM._oym : null, ak = keep && openA ? openA.id : null;
    function keepSt(f){ if (f.link) st[f.link] = { s: f._st, z: f.size }; }
    data.videos.forEach(function(v){ v.files.forEach(keepSt); });
    rdata.months.forEach(function(m){ m.ages.forEach(function(a){ a.files.forEach(keepSt); }); });
    var B = JSON.parse(baseline); useData(B.v, B.r, true);
    function back(f){ var o = st[f.link]; if (o && o.s && (!f.size || f.size === o.z)) f._st = o.s; }
    data.videos.forEach(function(v){ v.files.forEach(back); });
    rdata.months.forEach(function(m){ m.ages.forEach(function(a){ a.files.forEach(back); }); });
    openV = vk ? data.videos.filter(function(v){ return v._oid === vk; })[0] || null : null;
    openM = mk ? rdata.months.filter(function(m){ return m._oym === mk; })[0] || null : null;
    openA = openM && ak ? openM.ages.filter(function(a){ return a.id === ak; })[0] || null : null;
    armedDel = null; render(); updateSaveBar();
  }
  /* 저장 안 한 새 강의(유튜브 주소 전) — 닫거나 다른 걸 고르면 조용히 뺌 */
  function dropBlank(except){ data.videos = data.videos.filter(function(v){ return v.id || v._oid || v === except; }); }   /* #296 저장된 강의는 주소가 비어도 절대 빼지 않음 */
  /* #296 유튜브 주소 · 제목은 필수(새 강의 · 이미 있는 강의 모두). 비었거나 · 못 알아보거나 · 정보를 못 가져오면 저장 · 예약 못 함 */
  function vMsg(v){
    if (!v) return "";
    if (!String(v._url || "").trim()) return "유튜브 주소를 넣어 주세요";
    if (!v.id || v._st === "bad") return "유튜브 주소를 인식하지 못했어요. 주소를 확인해 주세요";
    if (v._st === "loading") return "유튜브에서 영상 정보 가져오는 중…";
    if (v._st === "fail") return "영상 정보를 가져오지 못했어요. 주소를 확인하거나 [다시 가져오기]를 눌러 주세요";
    if (!String(v.title || "").trim()) return "제목을 넣어 주세요";
    return "";
  }
  function vBad(v){ return !!vMsg(v); }
  /* 저장 전에 막을 강의: 저장된 강의 전부 + 지금 연 강의(새 강의는 주소를 넣기 시작했을 때) */
  function vProblem(){
    for (var i = 0; i < data.videos.length; i++){ var v = data.videos[i]; if ((v._oid || (v === openV && String(v._url || "").trim())) && vBad(v)) return v; }
    return null;
  }
  function touched(){ var v = openV; return dirty || !!(v && !v.id && (v._url || v.title || v.description || v.files.some(function(f){ return f.link; }))); }
  /* 편집 칸을 닫거나 바꿀 때: 저장 안 한 변경이 있으면 묻고 되돌림. 나가도 되면 true */
  /* #296 ③ 확인 창 [계속 편집] / [버리고 닫기] — 버리면 마지막으로 저장된 내용으로 되돌림(강의가 지워지거나 숨겨지는 일 없음). go = 나가도 될 때 할 일 */
  function leaveEdit(go){
    if (saving){ toast("저장하는 중이에요. 잠시 후 다시 시도해 주세요"); return; }
    if (!touched()){ go(); return; }
    Modal.ask({ title: "저장하지 않은 변경이 있어요", body: "닫으면 마지막으로 저장된 내용으로 돌아가요", cancel: "계속 편집", ok: "버리고 닫기", danger: true, onOk: function(){ revert(); go(); } });
  }

  /* ---------- 유튜브 / 드라이브 정보 가져오기 ---------- */
  /* #201 영상 길이 = 분:초 두 자리씩(17:42 · 04:10), 1시간 넘으면 H:MM:SS — 반올림해서 '분'으로 만들지 않음 */
  function fmtDur(iso){
    var m = String(iso || "").match(/P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/); if (!m || !m[0] || m[0] === "P") return "";
    var h = +(m[1] || 0) * 24 + +(m[2] || 0), mi = +(m[3] || 0), s = +(m[4] || 0), d2 = function(n){ return (n < 10 ? "0" : "") + n; };
    return h ? h + ":" + d2(mi) + ":" + d2(s) : d2(mi) + ":" + d2(s);
  }
  /* #201 예전에 '17분'처럼 저장된 강의: 관리자를 열면 유튜브에서 길이만 다시 받아 조용히 한 번 저장(고치던 내용이 있으면 하지 않음) */
  var DUR_RE = /^\d+:\d{2}(:\d{2})?$/, durBusy = false, durTried = false;
  function durFix(){
    if (durTried || durBusy || !apiKey || !canSave || !baseline) return;
    if (saving || autoBusy || locking || needLock){ setTimeout(durFix, 2500); return; }
    if (dirty) return;
    var ids = data.videos.filter(function(v){ return v.id && !DUR_RE.test(v.duration || ""); }).map(function(v){ return v.id; });
    if (!ids.length){ durTried = true; return; }
    durBusy = true; durTried = true;
    var chunks = []; for (var i = 0; i < ids.length; i += 50) chunks.push(ids.slice(i, i + 50));
    Promise.all(chunks.map(function(c){
      return fetch("https://www.googleapis.com/youtube/v3/videos?part=contentDetails&id=" + c.join(",") + "&key=" + encodeURIComponent(apiKey))
        .then(function(r){ if (!r.ok) throw new Error(r.status); return r.json(); });
    })).then(function(rs){
      var map = {}; rs.forEach(function(j){ (j.items || []).forEach(function(it){ var d = fmtDur(it.contentDetails && it.contentDetails.duration); if (d) map[it.id] = d; }); });
      if (dirty || saving) return;
      var n = 0; data.videos.forEach(function(v){ if (map[v.id] && v.duration !== map[v.id]){ v.duration = map[v.id]; n++; } });
      if (!n) return;
      render(); return save({ msg: "영상 길이를 분:초(" + n + "개)로 바꿨어요" });
    }).catch(function(){}).then(function(){ durBusy = false; });
  }
  function ytMeta(id){
    var watch = "https://www.youtube.com/watch?v=" + id;
    function api(){
      if (!apiKey) return Promise.reject(new Error("no key"));
      return fetch("https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails&id=" + id + "&key=" + encodeURIComponent(apiKey))
        .then(function(r){ if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function(j){
          var it = j.items && j.items[0]; if (!it) throw new Error("not found");
          return { title: it.snippet.title, channel: it.snippet.channelTitle, description: (it.snippet.description || "").replace(/\r/g, "").trim(),
                   duration: fmtDur(it.contentDetails.duration), date: (it.snippet.publishedAt || "").slice(0, 10), publishedAt: it.snippet.publishedAt || "", full: true };
        });
    }
    function oembed(){
      return fetch("https://www.youtube.com/oembed?format=json&url=" + encodeURIComponent(watch))
        .then(function(r){ if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function(d){ return { title: d.title, channel: d.author_name }; });
    }
    function noembed(){
      return new Promise(function(res, rej){
        var cb = "__ne" + Date.now() + Math.floor(Math.random() * 1e4), s = document.createElement("script"), done = false;
        var t = setTimeout(function(){ fin(); rej(new Error("timeout")); }, 8000);
        function fin(){ if (done) return; done = true; clearTimeout(t); try { delete window[cb]; } catch(e){ window[cb] = undefined; } s.remove(); }
        window[cb] = function(d){ var ok = d && d.title; fin(); ok ? res({ title: d.title, channel: d.author_name }) : rej(new Error("no title")); };
        s.onerror = function(){ fin(); rej(new Error("load")); };
        s.src = "https://noembed.com/embed?callback=" + cb + "&url=" + encodeURIComponent(watch);
        document.head.appendChild(s);
      });
    }
    return api().catch(oembed).catch(noembed);
  }
  function fetchVideo(v, force){
    var id = SC.ytId(v._url);
    if (!id){ v.id = ""; v._st = v._url.trim() ? "bad" : ""; markDirty(); render(); return; }   /* #296 주소를 지운 것도 '바꾼 것'(닫을 때 묻고 되돌림) */
    if (v.id === id && !force && v._st === "ok") return;
    v.id = id; v._st = "loading"; render();
    ytMeta(id).then(function(m){
      if (SC.ytId(v._url) !== id) return;
      v.title = m.title || v.title; v.channel = m.channel || v.channel;
      if (m.full){ v.description = m.description; v.duration = m.duration; if (m.date) v.date = m.date; if (m.publishedAt) v.publishedAt = m.publishedAt; }
      if (!v.date) v.date = SC.today();
      if (force) v.tv = Date.now().toString(36);   /* 11-24 [다시 가져오기] = 썸네일도 새로(유튜브 스튜디오에서 바꾼 썸네일) */
      v._st = m.full ? "ok" : "partial"; markDirty(); render();
    }).catch(function(){
      if (SC.ytId(v._url) !== id) return;
      if (!v.date) v.date = SC.today();
      if (force) v.tv = Date.now().toString(36);
      v._st = "fail"; markDirty(); render();
    });
  }
  var MIME = { "application/pdf":"pdf", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":"xlsx", "application/vnd.ms-excel":"xlsx",
    "application/vnd.openxmlformats-officedocument.presentationml.presentation":"pptx", "application/vnd.ms-powerpoint":"pptx",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document":"docx", "application/msword":"docx",
    "application/x-hwp":"hwp", "application/haansofthwp":"hwp", "application/zip":"zip", "video/mp4":"mp4",
    "application/vnd.google-apps.document":"pdf", "application/vnd.google-apps.spreadsheet":"xlsx", "application/vnd.google-apps.presentation":"pptx" };
  function fmtSize(b){ b = +b; if (!b) return ""; return b >= 1048576 ? (b / 1048576).toFixed(b >= 10485760 ? 0 : 1) + "MB" : Math.max(1, Math.round(b / 1024)) + "KB"; }
  /* 드라이브 파일 정보(이름·종류·용량)를 가져와 자료 이름을 채움. silent: 불러올 때 조용히 맞춤 */
  var fileMemo = null;
  function fileMemoGet(){ if (!fileMemo){ try { fileMemo = JSON.parse(LS.get("sc-file-info") || "{}"); } catch(e){ fileMemo = {}; } } return fileMemo; }
  function fileMemoPut(id, o){ var m = fileMemoGet(), now = Date.now(); m[id] = o; o.at = now; Object.keys(m).forEach(function(k){ if (now - m[k].at > 864e5) delete m[k]; }); LS.set("sc-file-info", JSON.stringify(m)); }
  function fetchFile(f, silent){
    var id = SC.driveId(f.link);
    if (!id){ f._st = ""; render(); return; }
    if (!apiKey){ f._st = "nokey"; render(); return; }
    /* 11-12 속도: 처음 불러올 때(silent)는 하루 안에 확인한 파일이면 다시 묻지 않음. 링크를 새로 넣으면 바로 확인 */
    var mm = silent && fileMemoGet()[id];
    if (mm && Date.now() - mm.at < 864e5 && mm.st === "ok" && mm.size === f.size){ f._st = "ok"; return; }
    f._st = "loading"; if (!silent) render();
    fetch("https://www.googleapis.com/drive/v3/files/" + id + "?fields=name,size,mimeType&supportsAllDrives=true&key=" + encodeURIComponent(apiKey))
      .then(function(r){
        return r.json().catch(function(){ return {}; }).then(function(j){
          if (r.ok) return j;
          var er = (j && j.error) || {}, reasons = JSON.stringify(er);
          var kind = r.status === 404 ? "private"
            : /accessNotConfigured|SERVICE_DISABLED|has not been used|is disabled/i.test(reasons) ? "api"
            : /API_KEY_HTTP_REFERRER_BLOCKED|referer|API_KEY_SERVICE_BLOCKED|keyInvalid|API_KEY_INVALID|ipRefererBlocked/i.test(reasons) ? "key"
            : r.status === 403 ? "private" : "error";
          throw Object.assign(new Error(r.status), { kind: kind });
        });
      })
      .then(function(j){
        var before = f.name + "|" + f.type + "|" + f.size;
        if (j.name){ var sn = SC.splitName(j.name); f.name = sn.name; f.type = sn.type || MIME[j.mimeType] || f.type; }
        else if (MIME[j.mimeType]) f.type = MIME[j.mimeType];
        f.size = fmtSize(j.size);
        f._st = "ok"; fileMemoPut(id, { st: "ok", size: f.size });
        if (before !== f.name + "|" + f.type + "|" + f.size) markDirty();
        render();
      })
      .catch(function(e){ f._st = e.kind || "error"; render(); });
  }

  /* ---------- #304 상품연구 드라이브 폴더 링크 ---------- */
  var IC_FOLD = '<svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true"><path d="M4 11a4 4 0 0 1 4-4h8.2a4 4 0 0 1 2.9 1.2l2.2 2.3H32a4 4 0 0 1 4 4V30a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill="#6670FF"/><path d="M4 15h32v15a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill="#6E8BFF"/></svg>';
  function folderIdOf(l){ var m = String(l || "").match(/\/folders\/([\w-]{10,})/); return m ? m[1] : ""; }
  function szB(x){ var m = /([\d.]+)\s*(KB|MB|GB|B)/i.exec(String(x || "")); return m ? +m[1] * ({ b: 1, kb: 1024, mb: 1048576, gb: 1073741824 })[m[2].toLowerCase()] : 0; }
  /* 바뀐 것 세기용: 파일 = 링크, 폴더 = 링크 + 안 파일(뺀 것) + 안쪽 폴더(같이 넣기) */
  function fSig(f){
    if (!SC.isFolder(f)) return String(f.link || "").trim();
    var it = function(x){ return x.link + (x.off ? "-" : ""); };
    return f.link + "|" + (f.items || []).map(it).join(",") + "|" + (f.subs || []).map(function(sb){ return sb.link + (sb.on ? "+" : "") + ":" + (sb.items || []).map(it).join(","); }).join(";");
  }
  function folderSize(f){ return fmtSize(SC.folderFiles(f).reduce(function(n, x){ return n + szB(x.size); }, 0)); }
  function newFolder(link){ return { type: "folder", name: "", link: link, size: "", at: "", items: [], subs: [], _st: "loading", _n: [0, 1] }; }
  function driveErr(r, j){
    var er = (j && j.error) || {}, reasons = JSON.stringify(er);
    return r.status === 404 ? "private"
      : /accessNotConfigured|SERVICE_DISABLED|has not been used|is disabled/i.test(reasons) ? "api"
      : /API_KEY_HTTP_REFERRER_BLOCKED|referer|API_KEY_SERVICE_BLOCKED|keyInvalid|API_KEY_INVALID|ipRefererBlocked/i.test(reasons) ? "key"
      : r.status === 403 ? "private" : "error";
  }
  function gdrive(path){
    return fetch("https://www.googleapis.com/drive/v3/" + path + (path.indexOf("?") < 0 ? "?" : "&") + "supportsAllDrives=true&key=" + encodeURIComponent(apiKey))
      .then(function(r){ return r.json().catch(function(){ return {}; }).then(function(j){ if (r.ok) return j; throw Object.assign(new Error(r.status), { kind: driveErr(r, j) }); }); });
  }
  function gList(id){
    var out = [];
    function page(tok){
      return gdrive("files?q=" + encodeURIComponent("'" + id + "' in parents and trashed=false") + "&fields=" + encodeURIComponent("nextPageToken,files(id,name,size,mimeType)") +
        "&pageSize=200&orderBy=name_natural&includeItemsFromAllDrives=true" + (tok ? "&pageToken=" + encodeURIComponent(tok) : ""))
        .then(function(j){ out = out.concat(j.files || []); return j.nextPageToken ? page(j.nextPageToken) : out; });
    }
    return page("");
  }
  var G_LINK = { "application/vnd.google-apps.document": "document", "application/vnd.google-apps.spreadsheet": "spreadsheets", "application/vnd.google-apps.presentation": "presentation" };
  function gItem(x){
    var sn = SC.splitName(x.name), g = G_LINK[x.mimeType];
    return { name: sn.name || x.name, type: sn.type || MIME[x.mimeType] || "", size: fmtSize(x.size),
      link: g ? "https://docs.google.com/" + g + "/d/" + x.id + "/edit" : "https://drive.google.com/file/d/" + x.id + "/view" };
  }
  /* 폴더 이름 + 바로 안 파일(이름순) + 안의 폴더(한 단계로 묶음 — 더 깊은 폴더의 파일은 그 안의 폴더 묶음에 같이). 다시 가져와도 '뺀 파일' · '포함하기'는 그대로.
     #304 12-09 사용자: 안의 폴더는 기본 '포함하기' 켜짐(새로 생긴 안의 폴더도 켜짐, 관리자가 끈 폴더만 꺼진 채로) */
  var G_DIR = "application/vnd.google-apps.folder", G_SC = "application/vnd.google-apps.shortcut";
  function gDeep(id, depth, onList){
    return gList(id).then(function(list){
      if (onList) onList(list);
      var files = list.filter(function(x){ return x.mimeType !== G_DIR && x.mimeType !== G_SC; }), dirs = list.filter(function(x){ return x.mimeType === G_DIR; });
      if (depth >= 4 || !dirs.length) return files;
      return Promise.all(dirs.map(function(d){ return gDeep(d.id, depth + 1).catch(function(){ return []; }); }))
        .then(function(deep){ return deep.reduce(function(a, b){ return a.concat(b); }, files); });
    });
  }
  function fetchFolder(f){
    var id = folderIdOf(f.link);
    if (!id){ f._st = "error"; render(); return; }
    if (!apiKey){ f._st = "nokey"; render(); return; }
    var off = {}, on = {}; (f.items || []).concat.apply(f.items || [], (f.subs || []).map(function(sb){ return sb.items || []; })).forEach(function(x){ if (x.off) off[x.link] = 1; });
    (f.subs || []).forEach(function(sb){ on[sb.link] = !!sb.on; });
    var tok = f._tok = {}; f._st = "loading"; f._n = [0, 1]; render();
    var name;
    gdrive("files/" + id + "?fields=name,mimeType").then(function(j){ name = j.name; return gList(id); }).then(function(list){
      if (f._tok !== tok) return;
      var dirs = list.filter(function(x){ return x.mimeType === G_DIR; }), files = list.filter(function(x){ return x.mimeType !== G_DIR && x.mimeType !== G_SC; });
      f._n = [1, 1 + dirs.length]; f._nd = dirs.length; render();
      return Promise.all(dirs.map(function(d){
        return gDeep(d.id, 1).then(function(sub){ if (f._tok === tok){ f._n[0]++; render(); } return { d: d, sub: sub }; }, function(){ return { d: d, sub: [] }; });
      })).then(function(ds){
        if (f._tok !== tok) return;
        var mark = function(x){ var o = gItem(x); if (off[o.link]) o.off = true; return o; };
        f.name = name || "폴더"; f.items = files.map(mark);
        f.subs = ds.map(function(r){ var link = "https://drive.google.com/drive/folders/" + r.d.id; return { name: r.d.name, link: link, on: link in on ? on[link] : true, items: r.sub.map(mark) }; });
        f.at = new Date(Date.now() + 324e5).toISOString().slice(0, 16);   /* 한국 시각 */
        f._st = f.items.length || f.subs.some(function(sb){ return sb.items.length; }) ? "ok" : "empty";
        f.size = folderSize(f); markDirty(); render();
      });
    }).catch(function(e){ if (f._tok !== tok) return; f._st = e.kind || "error"; render(); });
  }
  /* #311 파일 빼기 = 원 안 가로줄(−) */
  var IC_MINUS = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M8 12h8"/></svg>';
  function folderCard(f, j, attrs, delAct){
    var A = attrs + ' data-f="' + j + '"', st = f._st || "ok", all = (f.items || []).length + (f.subs || []).reduce(function(n, sb){ return n + (sb.on ? sb.items.length : 0); }, 0);
    var shown = SC.folderFiles(f).length, outN = all - shown, at = String(f.at || "");
    var nSub = (f.subs || []).length;
    var meta = st === "ok" ? '<span class="fo-m">' + [nSub ? '폴더 ' + nSub + '개' : '', '파일 ' + all + '개', outN ? outN + '개 뺌' : '', folderSize(f), at ? at.slice(5, 7) + '.' + at.slice(8, 10) + ' ' + at.slice(11, 16) + '에 가져옴' : '']
        .filter(Boolean).map(function(x){ return '<span class="nowrap">' + esc(x) + '</span>'; }).join(' · ') + '</span>' : '';
    var row = function(x, k, sb){
      var t = x.type || SC.splitName(x.name).type || "", cls = ({ pdf:"pdf", xlsx:"xls", xls:"xls", pptx:"ppt", ppt:"ppt", docx:"doc", hwp:"doc" }[t] || "etc"), ok = !!SC.download(x.link, t).url;
      return '<li class="fo-i' + (x.off ? ' off' : '') + '"><span class="ftp ' + cls + '">' + SC.typeLabel(t || "pdf") + '</span>' +
        '<span class="fo-nm"><span class="nm">' + esc(x.name || "자료") + '</span>' + (x.size ? '<span class="sz">' + esc(x.size) + '</span>' : '') +
          (x.off ? '<span class="fo-out">자료실에 안 보여요</span>' : ok ? '<span class="fo-ok">✓ 바로 받기</span>' : '<span class="fo-out">받기 링크를 못 만들어요</span>') + '</span>' +
        (x.off ? '<button type="button" class="bb g sm rp" data-act="rfoff" ' + A + ' data-it="' + k + '" data-sb="' + sb + '">다시 넣기</button>'
               : '<button type="button" class="icb fo-x rp" data-act="rfoff" ' + A + ' data-it="' + k + '" data-sb="' + sb + '" aria-label="' + esc(x.name) + ' 자료실에서 빼기" title="이 파일만 자료실에서 빼기">' + IC_MINUS + '</button>') + '</li>';
    };
    var body = "";
    if (st === "loading") body = '<div class="fo-ld"><i class="spin" aria-hidden="true"></i>' + (f._nd ? '폴더 ' + f._nd + '개 · 파일을 가져오는 중… ' : '폴더 안 파일을 가져오는 중… ') + '' + (f._n ? f._n[0] + ' / ' + f._n[1] : '') + '</div><ul class="fo-l"><li class="fo-sk"></li><li class="fo-sk"></li><li class="fo-sk"></li></ul>';
    else if (st === "empty") body = '<div class="fo-em">폴더 안에 파일이 없어요. 드라이브 폴더에 파일을 넣은 뒤 [다시 가져오기]를 눌러 주세요. 파일이 생기기 전까지 자료실에 이 폴더는 안 보여요.</div>';
    else if (st !== "ok") body = '<div class="fo-er"><b>' + (st === "private" ? "이 폴더는 열 수 없어요" : "폴더를 가져오지 못했어요") + '</b><span>' +
        (st === "private" ? "드라이브에서 폴더 우클릭 → 공유 → 일반 액세스를 ‘링크가 있는 모든 사용자’로 바꾼 뒤 [다시 가져오기]를 눌러 주세요."
          : st === "nokey" || st === "key" || st === "api" ? fileStatus({ link: "x", name: "", _st: st }).replace(/<[^>]+>/g, "") : "잠시 후 [다시 가져오기]를 눌러 주세요.") + '</span>' +
        '<span class="fo-erb"><button type="button" class="bb g sm rp" data-act="rfold" ' + A + '>' + IC.refresh + '다시 가져오기</button>' + HOWTO_BTN + '</span></div>';
    else {
      body = '<ul class="fo-l">' + (f.items || []).map(function(x, k){ return row(x, k, -1); }).join("") +
        (f.subs || []).map(function(sb, si){
          /* #304 12-09 안의 폴더 카드: 흰 바탕 · 테두리 · 이름 · 칩 '안의 폴더' · 파일 N개 · N개 뺌 · 용량 · 오른쪽 [● 포함하기]. 끄면 파일 줄은 흐리게 남음 */
          var sAll = (sb.items || []).length, sOut = (sb.items || []).filter(function(x){ return x.off; }).length;
          var sSz = fmtSize((sb.items || []).filter(function(x){ return !x.off; }).reduce(function(n, x){ return n + szB(x.size); }, 0));
          return '<li class="fo-sub' + (sb.on ? '' : ' out') + '"><div class="fo-sh"><span class="fo-sic">' + IC_FOLD + '</span><div class="fo-st"><div class="fo-tt"><b>' + esc(sb.name) + '</b></div>' +
            '<span class="fo-m">' + ['파일 ' + sAll + '개', sOut ? sOut + '개 뺌' : '', sb.on ? sSz : '자료실에 안 보여요'].filter(Boolean).map(function(x){ return '<span class="nowrap">' + esc(x) + '</span>'; }).join(' · ') + '</span></div>' +
            '<button type="button" class="vs lsw fo-sw rp' + (sb.on ? ' y' : '') + '" role="switch" aria-checked="' + !!sb.on + '" data-act="rfsub" ' + A + ' data-sb="' + si + '" aria-label="안의 폴더 ' + esc(sb.name) + ' 포함하기"><i aria-hidden="true"></i><span class="vs-t">포함하기</span></button></div>' +
            (sAll ? '<ul class="fo-l fo-l2">' + sb.items.map(function(x, k){ return row(x, k, si); }).join("") + '</ul>' : '<p class="fo-sem">이 폴더 안에 파일이 없어요</p>') + '</li>';
        }).join("") + '</ul>';
    }
    return '<div class="fold" data-st="' + st + '">' +
      '<div class="fo-h"><span class="fo-ic">' + IC_FOLD + '</span><div class="fo-t"><div class="fo-tt"><b>' + esc(f.name || (st === "loading" ? "폴더 이름 가져오는 중…" : "폴더")) + '</b><span class="fo-chip">폴더</span></div>' + meta +
        '<a class="fo-go" href="' + esc(f.link) + '" target="_blank" rel="noopener">드라이브에서 보기 ↗</a></div>' +
        '<span class="fo-b">' + (st === "ok" || st === "empty" ? '<button type="button" class="bb g sm rp" data-act="rfold" ' + A + '>' + IC.refresh + '다시 가져오기</button>' : '') +
          '<button type="button" class="bb g sm rp" data-act="' + delAct + '" ' + A + '>' + IC.del + '폴더 빼기</button></span></div>' + body + '</div>';
  }

  /* ---------- 화면 ---------- */
  function fileStatus(f){
    var sn = SC.splitName(f.name), d = SC.download(f.link, sn.type || f.type);
    if (!f.link.trim()) return '';
    if (d.kind === "folder") return '<span class="pill bad">폴더 링크예요. 파일 하나의 링크를 넣어 주세요</span>';
    if (d.kind === "bad") return '<span class="pill bad">링크 형식을 확인해 주세요</span>';
    var errs = {
      "private": "파일을 열 수 없어요 · 드라이브 공유를 ‘링크가 있는 모든 사용자’로 바꿔 주세요",
      "api": "구글 콘솔에서 Google Drive API를 ‘사용’으로 켜 주세요",
      "key": "API 키 제한에 막혔어요 · 키의 API 제한에 Google Drive API가 있는지, 웹사이트 제한 주소가 맞는지 확인해 주세요",
      "nokey": "계정 설정에 Google API 키를 넣어야 자료 이름을 가져올 수 있어요",
      "error": "파일 정보를 가져오지 못했어요 · 잠시 후 링크를 다시 붙여 넣어 주세요"
    };
    if (errs[f._st]) return '<span class="pill bad">' + errs[f._st] + '</span>';
    var s = d.kind === "other" ? '<span class="pill warn">드라이브 링크가 아니에요. 그대로 연결돼요</span>' : '<span class="pill ok">바로 다운로드 링크로 바뀌었어요</span>';
    if (f._st === "loading") s += '<span>드라이브에서 파일 살펴보는 중…</span>';
    return s + '<a href="' + esc(d.url) + '" target="_blank" rel="noopener">받아보기 ↗</a>';
  }
  function videoStatus(v){
    if (!v._url.trim()) return '<span class="pill idle">유튜브 주소를 넣어 주세요</span>';
    return {
      bad: '<span class="pill bad">유튜브 주소를 인식하지 못했어요</span>',
      loading: '<span class="pill idle">유튜브에서 영상 정보 가져오는 중…</span>',
      ok: '<span class="pill ok">영상 정보를 가져왔어요</span>',
      partial: '<span class="pill warn">제목만 가져왔어요 · API 키를 넣으면 소개·길이도 채워져요</span>',
      fail: '<span class="pill bad">영상 정보를 못 가져왔어요 · 비공개 영상이면 ‘일부 공개’로 바꿔 주세요</span>'
    }[v._st] || "";
  }
  function badges(v){
    var p = ['<span class="bdg priv">비공개</span>'];
    if (!v.id){ p.push('<span class="bdg new dim">새 강의</span>'); return p.join(""); }
    var n = v.files.length, miss = v.files.filter(function(f){ return !SC.download(f.link, f.type).url; }).length;
    if (v.date) p.push('<span class="bdg date dim">' + IC.cal + SC.fmtDate(SC.upDate(v)) + '</span>');
    if (v.duration) p.push('<span class="bdg dim">' + esc(v.duration) + '</span>');
    p.push(n ? '<span class="bdg files dim">자료 ' + n + '개</span>' : '<span class="bdg dim">자료 없음</span>');
    if (miss) p.push('<span class="bdg miss dim">링크 없음 ' + miss + '</span>');
    p.push(Audit.rowWho("v:" + v.id));
    return p.join("");
  }
  function seg(act, i, val, on, label, icon){
    return '<button type="button" class="seg rp" role="radio" aria-checked="' + on + '" data-act="' + act + '" data-i="' + i + '" data-val="' + val + '">' + (icon || "") + esc(label) + '</button>';
  }
  /* 강의 줄: 오른쪽 [✎ 편집] → 오른쪽 편집 칸에서 고침 (#20) */
  function edBtn(on, attrs){
    return '<button type="button" class="ed-btn rp" ' + attrs + ' aria-pressed="' + on + '">' + IC.pen + '<span>' + (on ? "편집 중" : "편집") + '</span></button>';
  }
  /* #31 목록 줄 제목: 앞의 [메뉴명📖] 머리말은 빼고(메뉴 칸에 이미 보임), 전체 제목은 마우스를 올리면 */
  function listTitle(t){ var s = String(t || "").replace(/^\[[^\]]*\]\s*/, ""); return s || t || "제목 없음"; }
  /* #52 메뉴 색 표시 */
  function catColor(id){ return SC.menuVar(id); }   /* #110 사이트와 같은 메뉴 색(라이트/다크 따라감) */
  function lsw(on, attrs, label){
    return '<button type="button" class="vs lsw' + (on ? " y" : "") + '" role="switch" aria-checked="' + on + '" ' + attrs + ' aria-label="' + (label || "사이트에 공개") + '"><i aria-hidden="true"></i><span class="vs-t">' + (on ? "공개" : "비공개") + '</span></button>';
  }
  /* ===== #287 (12-02) 공개 예약 — 비공개 강의에 pubAt(시각)을 적어 두면 그 시각부터 사이트에 보임(SC.isPublic). 상태: 공개 · 예약 · 비공개 ===== */
  var WDK = ["일", "월", "화", "수", "목", "금", "토"];
  function z2(n){ return (n < 10 ? "0" : "") + n; }
  function schAt(v){ var t = v && v.pubAt ? Date.parse(v.pubAt) : NaN; return isNaN(t) ? 0 : t; }
  function vState(v){ if (!v) return "priv"; if (v.visible !== false) return "pub"; var t = schAt(v); return t ? (t <= Date.now() ? "pub" : "sch") : "priv"; }
  function isPubV(v){ return vState(v) === "pub"; }
  function setVis(v, on){ v.pubAt = ""; v.visible = !!on; if (!on) delete v._keep; }   /* #578 스위치를 끄면 날짜 고른 것도 잊음(다시 켜면 다시 물음) */
  /* ===== #578(12-24) 강의 날짜 = 사이트에 공개된 날짜 =====
     openAt = 공개된 때(ISO) · openWas = 예약 중에만 쓰는 '예약 전 날짜'. 저장할 때 저장돼 있는 모습(_sv)과 견줘 정함 — 상태가 안 바뀐 저장은 건드리지 않음.
     _keep = 다시 공개 · 예약할 때 [기존 날짜 유지]를 고름 · _openForce = [되돌리기]로 예전 값 그대로 */
  var NOWISO = new Date().toISOString();
  function svOf(x){ return { visible: x.visible !== false, pubAt: x.pubAt || "", openAt: x.openAt || "", openWas: x.openWas || "", date: x.date || "", publishedAt: x.publishedAt || "" }; }
  function shownIso(b){   /* 기존 강의가 그때 보이던 날짜 → 시각으로(유튜브 올린 시각, 없으면 그 날짜 오전 0시 한국 시각) */
    var okD = /^\d{4}-\d{2}-\d{2}$/.test(b.date || ""), p = b.publishedAt ? Date.parse(b.publishedAt) : NaN;
    if (!isNaN(p) && (!okD || SC.kstDate(p) === b.date)) return new Date(p).toISOString();
    /* 유튜브 시각의 한국 날짜가 지금 보이는 날짜(UTC로 자른 날짜)와 다르면(한국 0 ~ 9시에 올린 영상) 보이던 날짜가 하루 밀리지 않게 그 날짜의 끝으로 */
    var t = okD ? Date.parse(b.date + (isNaN(p) ? "T00:00:00+09:00" : "T23:59:59+09:00")) : NaN; return isNaN(t) ? "" : new Date(t).toISOString();
  }
  function openPrior(v){   /* 전에 공개했던 강의를 다시 공개 · 예약하려 할 때의 '기존 날짜'(없으면 묻지 않음) */
    var b = v && v._sv; if (!b) return "";
    var bs = vState(b);
    if (bs === "priv") return b.openAt || "";
    if (bs === "sch") return b.openWas || (b.openAt && b.openAt !== b.pubAt ? b.openAt : "");
    return "";
  }
  function openCalc(v){
    var b = v._sv, oa = b ? b.openAt : "", ow = b ? b.openWas : "";
    if (v._openForce) return { a: v._openForce.a || "", w: v._openForce.w || "" };
    if (!v.id) return { a: "", w: "" };
    var bs = b ? vState(b) : "priv", vs = vState(v), now = NOWISO, keep = v._keep === true, prior = openPrior(v);
    if (bs === "sch" && vs === "sch"){ if (b.pubAt !== v.pubAt && oa && oa === b.pubAt) oa = v.pubAt; return { a: oa, w: ow }; }   /* ⓒ 예약 시간을 바꿈 */
    if (bs === vs) return { a: oa, w: ow };   /* ⓖ */
    if (bs === "pub"){   /* ⓕ 공개 → 비공개: 기존 강의는 그때 보이던 날짜를 적어 둠 */
      if (!oa) oa = shownIso(b); ow = "";
      if (vs === "sch"){ ow = oa; oa = v.pubAt; }
      return { a: oa, w: ow };
    }
    if (vs === "pub"){ oa = keep && prior ? prior : now; return { a: oa, w: "" }; }   /* ⓐ 비공개 → 공개 · ⓔ 예약 중에 바로 공개 */
    if (vs === "sch"){ if (keep && prior) return { a: oa, w: ow }; return { a: v.pubAt, w: oa }; }   /* ⓑ 공개 예약을 넣음(bs = priv) */
    if (bs === "sch"){ if (oa && oa === b.pubAt) oa = ow; return { a: oa, w: "" }; }   /* ⓓ 예약 취소 */
    return { a: oa, w: ow };
  }
  var IC_CAL24 = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>';
  /* ② 다시 공개 · 공개 예약할 때 날짜를 바꿀지 묻기 — t = 예약 시각(ms), 지금 공개면 0. 처음 공개하는 강의 · 같은 날이면 묻지 않음. 어느 쪽을 골라도 done()은 그대로 진행 */
  function askOpen(v, t, done){
    var prior = openPrior(v);
    if (!prior || SC.kstDate(prior) === SC.kstDate(t || Date.now())){ delete v._keep; done(); return; }
    Modal.ask({ icon: IC_CAL24, title: t ? "업로드 날짜를 예약일로 바꿀까요?" /* #580 A ② 한 줄에 들어가게 */ : "업로드 날짜를 오늘로 바꿀까요?",
      body: "전에 공개했던 강의예요. 바꾸지 않으면 기존 날짜 " + SC.fmtDate(SC.kstDate(prior)) + "로 보여요.",
      cancel: "기존 날짜 유지", ok: t ? "예약 날짜로 변경" : "오늘 날짜로 변경",
      onOk: function(){ v._keep = false; done(); }, onCancel: function(){ v._keep = true; done(); } });
  }
  /* #291 시간 글은 모두 '오전/오후 N시 M분'(00분이면 '오전 9시') */
  function hmK(h, m){ return (h < 12 ? "오전 " : "오후 ") + (h % 12 || 12) + "시" + (m ? " " + z2(m) + "분" : ""); }
  function schHm(t){ var d = new Date(t); return hmK(d.getHours(), d.getMinutes()); }
  function schDay(t){ var d = new Date(t); return z2(d.getMonth() + 1) + "." + z2(d.getDate()) + "(" + WDK[d.getDay()] + ")"; }
  function schShort(t){ return schDay(t) + " " + schHm(t); }
  function schLong(t){ var d = new Date(t); return (d.getMonth() + 1) + "월 " + d.getDate() + "일(" + WDK[d.getDay()] + ") " + schHm(t); }
  function schSw(v, attrs){
    var t = schAt(v);
    return '<button type="button" class="lsw sch" role="switch" aria-checked="mixed" ' + attrs + ' title="' + esc(schLong(t)) + '에 공개돼요" aria-label="공개 예약 ' + esc(schLong(t)) + '. 누르면 지금 공개할지 물어봐요"><i aria-hidden="true"></i>' +
      '<span class="sch-t"><b>' + IC_CLK + '예약</b><small>' + esc(schDay(t)) + '<br>' + esc(schHm(t)) + '</small></span></button>';
  }
  /* #287 · #288 · #289 공개 예약 고르는 창 — PC: 버튼 밑 팝오버(400px) · 980px 이하: 아래에서 올라오는 시트.
     날짜 = 처음부터 한 달 달력(일요일부터 · 오늘 테두리 · 일요일·공휴일 빨강 · 토요일 블루), 시간 = 정각 드롭다운(00~23시, 처음 오전 9시).
     고를 수 있는 범위: 지금부터 10분 뒤 ~ 60일 */
  /* 공휴일(대체 · 임시 포함) — 우주항공청 월력요항 기준. 해마다 다음 해 것을 더해 주세요 */
  var HOLI = {
    "2026-01-01":"신정","2026-02-16":"설날","2026-02-17":"설날","2026-02-18":"설날","2026-03-01":"삼일절","2026-03-02":"대체공휴일",
    "2026-05-01":"노동절","2026-05-05":"어린이날","2026-05-24":"부처님오신날","2026-05-25":"대체공휴일","2026-06-03":"지방선거","2026-06-06":"현충일",
    "2026-07-17":"제헌절","2026-08-15":"광복절","2026-08-17":"대체공휴일","2026-09-24":"추석","2026-09-25":"추석","2026-09-26":"추석",
    "2026-10-03":"개천절","2026-10-05":"대체공휴일","2026-10-09":"한글날","2026-12-25":"성탄절",
    "2027-01-01":"신정","2027-02-06":"설날","2027-02-07":"설날","2027-02-08":"설날","2027-02-09":"대체공휴일","2027-03-01":"삼일절",
    "2027-05-01":"노동절","2027-05-03":"대체공휴일","2027-05-05":"어린이날","2027-05-13":"부처님오신날","2027-06-06":"현충일",
    "2027-07-17":"제헌절","2027-07-19":"대체공휴일","2027-08-15":"광복절","2027-08-16":"대체공휴일","2027-09-14":"추석","2027-09-15":"추석","2027-09-16":"추석",
    "2027-10-03":"개천절","2027-10-04":"대체공휴일","2027-10-09":"한글날","2027-10-11":"대체공휴일","2027-12-25":"성탄절","2027-12-27":"대체공휴일"
  };
  var Sch = (function(){
    /* #291 시 · 분 드롭다운 따로(분 = 5분 단위) · 달력 밑 안내 줄 없음 · 아무것도 안 골랐으면 요약 칸 없음.
       #292 요약 둘째 줄 = 'N일 뒤에요' / 'N시간 M분 뒤에요'(창이 열린 동안 1분마다 다시 셈).
       #295 저장 안 한 변경이 있거나 새 강의면 버튼 '저장하고 예약' → 저장 성공 뒤 바로 예약(실패면 창은 그대로) */
    var box = null, scrim = null, v = null, back = null, st = null, timer = 0, busy = false;
    var IC_L = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>';
    var IC_R = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
    var MINS = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];
    function ymd(d){ return d.getFullYear() + "-" + z2(d.getMonth() + 1) + "-" + z2(d.getDate()); }
    function dOf(day){ var p = day.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
    function tOf(day, h, m){ if (!day || h == null) return NaN; var p = day.split("-"); return new Date(+p[0], +p[1] - 1, +p[2], +h, +(m || 0)).getTime(); }
    function minT(){ return Date.now() + 600000; }
    function maxT(){ return Date.now() + 60 * 864e5; }
    function okT(t){ return !isNaN(t) && t >= minT() && t <= maxT(); }
    function okH(day, h){ return MINS.some(function(m){ return okT(tOf(day, h, m)); }); }
    function dayOk(day){ for (var h = 0; h < 24; h++) if (okH(day, h)) return true; return false; }
    function mKey(d){ return d.getFullYear() * 12 + d.getMonth(); }
    function later(t){   /* #292 */
      var d = new Date(t), now = new Date();
      if (ymd(d) !== ymd(now)) return Math.round((dOf(ymd(d)) - dOf(ymd(now))) / 864e5) + "일 뒤에요";
      var mm = Math.max(0, Math.floor((t - now.getTime()) / 60000)), h = Math.floor(mm / 60), m = mm % 60;
      return (h ? h + "시간" + (m ? " " + m + "분" : "") : m + "분") + " 뒤에요";
    }
    function cal(){
      var y = Math.floor(st.mon / 12), m = st.mon % 12, first = new Date(y, m, 1), n = new Date(y, m + 1, 0).getDate();
      var today = ymd(new Date()), lo = mKey(new Date()), hi = mKey(new Date(maxT()));
      var h = '<div class="sch-mh"><button type="button" class="sch-nav rp" data-mv="-1" aria-label="이전 달"' + (st.mon <= lo ? ' disabled' : '') + '>' + IC_L + '</button>' +
        '<b id="schM" aria-live="polite">' + y + '년 ' + (m + 1) + '월</b>' +
        '<button type="button" class="sch-nav rp" data-mv="1" aria-label="다음 달"' + (st.mon >= hi ? ' disabled' : '') + '>' + IC_R + '</button></div>' +
        '<div class="sch-wk" aria-hidden="true">' + WDK.map(function(w, i){ return '<span' + (i === 0 ? ' class="su"' : i === 6 ? ' class="sa"' : '') + '>' + w + '</span>'; }).join("") + '</div>' +
        '<div class="sch-cal" role="group" aria-labelledby="schM">';
      for (var i = 0; i < first.getDay(); i++) h += '<span></span>';
      for (var d = 1; d <= n; d++){
        var dt = new Date(y, m, d), k = ymd(dt), hol = HOLI[k], wd = dt.getDay();
        var cls = "sch-d rp" + (wd === 0 || hol ? " su" : wd === 6 ? " sa" : "") + (k === today ? " td" : "") + (k === st.day ? " on" : "");
        var al = (m + 1) + "월 " + d + "일 " + WDK[wd] + "요일" + (k === today ? " 오늘" : "") + (hol ? " " + hol : "");
        h += '<button type="button" class="' + cls + '" data-day="' + k + '" aria-label="' + al + '" aria-pressed="' + (k === st.day) + '"' + (dayOk(k) ? '' : ' disabled') + '><b>' + d + '</b>' +
          (hol ? '<small>' + esc(hol) + '</small>' : k === today ? '<small>오늘</small>' : '') + '</button>';
      }
      return h + '</div>';
    }
    function sumHtml(){
      var t = tOf(st.day, st.h, st.m);
      if (!st.day || !okT(t)) return "";
      return '<b>' + esc(schLong(t)) + '에 공개돼요</b><small>' + later(t) + '</small>';
    }
    function goLabel(){ return schAt(v) ? "바꾸기" : "예약하기"; }
    function draw(){
      var ok = !!st.day && okT(tOf(st.day, st.h, st.m)), hs = "", ms = "";
      for (var h = 0; h < 24; h++) hs += '<option value="' + h + '"' + (h === st.h ? ' selected' : '') + (st.day && !okH(st.day, h) ? ' disabled' : '') + '>' + (h < 12 ? "오전 " : "오후 ") + (h % 12 || 12) + '시</option>';
      MINS.forEach(function(m){ ms += '<option value="' + m + '"' + (m === st.m ? ' selected' : '') + (st.day && !okT(tOf(st.day, st.h, m)) ? ' disabled' : '') + '>' + z2(m) + '분</option>'; });
      var sum = sumHtml(), bm = vMsg(v);
      box.innerHTML = '<div class="sch-h"><h3 id="schT">공개 예약</h3><button type="button" class="xx rp" data-sx aria-label="닫기">' + IC_X + '</button></div>' +
        cal() +
        '<div class="sch-l" id="schTl">업로드 시간</div><div class="sch-tm" role="group" aria-labelledby="schTl">' +
          '<select class="k-in k-sel sch-sel" id="schH" aria-label="시">' + hs + '</select><select class="k-in k-sel sch-sel" id="schMi" aria-label="분">' + ms + '</select></div>' +
        '<div class="sch-sum" id="schSum" aria-live="polite"' + (sum ? '' : ' hidden') + '>' + sum + '</div>' +
        '<p class="sch-er" role="alert"' + (st.er || bm ? '' : ' hidden') + '>' + esc(bm ? (bm === "제목을 넣어 주세요" ? "제목을 넣어야 예약할 수 있어요" : "유튜브 주소를 넣어야 예약할 수 있어요") : st.er || "") + '</p>' +
        '<div class="bt"><button type="button" class="bb g rp" data-sx>닫기</button><button type="button" class="bb p rp" data-sgo' + (ok && !bm ? '' : ' disabled') + '>' + goLabel() + '</button></div>';
    }
    function place(){
      if (!box) return;
      if (!wide.matches){ box.classList.add("sheet"); box.style.top = box.style.left = ""; return; }
      if (!back || !document.contains(back)){ if (!box.style.top) box.classList.add("sheet"); return; }   /* 저장하며 버튼이 다시 그려지면 자리는 그대로 */
      box.classList.remove("sheet");
      var r = back.getBoundingClientRect(), w = Math.min(400, innerWidth - 32), h = box.offsetHeight;
      var left = Math.max(16, Math.min(r.left, innerWidth - w - 16)), top = r.bottom + 8;
      if (top + h > innerHeight - 16) top = Math.max(16, innerHeight - 16 - h);
      box.style.left = left + "px"; box.style.top = top + "px";
    }
    function redraw(focusSel){ var a = document.activeElement, aid = a && box && box.contains(a) ? (a.id ? "#" + a.id : a.dataset.day ? '[data-day="' + a.dataset.day + '"]' : a.dataset.mv ? '[data-mv="' + a.dataset.mv + '"]' : "") : "";
      draw(); place(); var f = box.querySelector(focusSel || aid || "[data-sgo]"); if (f && !f.disabled) f.focus({ preventScroll:true }); }
    function close(){ if (!box) return; clearInterval(timer); box.remove(); scrim.remove(); box = scrim = null; document.removeEventListener("keydown", key, true); if (back && document.contains(back)) back.focus({ preventScroll:true }); v = null; }
    function key(e){ if (e.key === "Escape" && !busy){ e.preventDefault(); e.stopImmediatePropagation(); close(); } }
    /* 고른 날에 고른 시 · 분이 못 고르는 시각이면 → 그날 고를 수 있는 가장 이른 시각(고른 것보다 뒤 먼저) */
    function fix(){
      if (!st.day || okT(tOf(st.day, st.h, st.m))) return;
      var all = []; for (var h = 0; h < 24; h++) MINS.forEach(function(m){ if (okT(tOf(st.day, h, m))) all.push([h, m]); });
      if (!all.length) return;
      var cur = st.h * 60 + st.m, pick = all.filter(function(x){ return x[0] * 60 + x[1] >= cur; })[0] || all[0];
      st.h = pick[0]; st.m = pick[1];
    }
    /* #292 1분마다: 요약 '얼마 뒤' 다시 셈 · 자정을 넘기거나 고른 시각이 지나면 다시 그림 */
    function tick(){
      if (!box || busy) return;
      var today = ymd(new Date());
      if (today !== st.today || (st.day && !okT(tOf(st.day, st.h, st.m)))){ st.today = today; fix(); redraw(); return; }
      var s = $("schSum"); if (s){ var h = sumHtml(); s.hidden = !h; if (h) s.innerHTML = h; }
    }
    function open(video, btn){
      if (box) close();
      v = video; back = btn; busy = false;
      var cur = schAt(v), d0 = cur ? new Date(cur) : null;
      st = d0 ? { day: ymd(d0), h: d0.getHours(), m: d0.getMinutes() - d0.getMinutes() % 5, mon: mKey(d0) } : { day: "", h: 9, m: 0, mon: mKey(new Date()) };
      st.today = ymd(new Date()); fix();
      scrim = document.createElement("div"); scrim.className = "sch-scrim"; document.body.appendChild(scrim);
      box = document.createElement("div"); box.className = "sch-pop"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-labelledby", "schT");
      document.body.appendChild(box); draw(); place();
      scrim.addEventListener("click", function(){ if (!busy) close(); });
      document.addEventListener("keydown", key, true);
      box.addEventListener("click", function(e){
        e.stopPropagation();
        var b = e.target.closest("button"); if (!b || b.disabled || busy) return;
        if (b.hasAttribute("data-sx")){ close(); return; }
        if (b.dataset.mv){ st.mon += +b.dataset.mv; redraw('[data-mv="' + b.dataset.mv + '"]'); return; }
        if (b.dataset.day){ st.day = b.dataset.day; st.er = ""; fix(); redraw('[data-day="' + st.day + '"]'); return; }
        if (b.hasAttribute("data-sgo")) go();
      });
      box.addEventListener("change", function(e){
        if (e.target.id === "schH"){ st.h = +e.target.value; st.er = ""; if (st.day && !okT(tOf(st.day, st.h, st.m))){ var mm = MINS.filter(function(m){ return okT(tOf(st.day, st.h, m)); })[0]; if (mm != null) st.m = mm; } redraw("#schH"); }
        if (e.target.id === "schMi"){ st.m = +e.target.value; st.er = ""; redraw("#schMi"); }
      });
      clearInterval(timer); timer = setInterval(tick, 60000);
      var f = box.querySelector(".sch-d.on") || box.querySelector(".sch-d.td:not([disabled])") || box.querySelector(".sch-d:not([disabled])"); if (f) f.focus({ preventScroll:true });
    }
    /* 12-04 사용자: 예약해도 바로 저장하지 않음 — 편집 중인 내용으로 기억만 하고, 강의 편집의 [저장]을 눌러야 최종 저장(그때 창구 · 기록도) */
    function go(){
      var t = tOf(st.day, st.h, st.m);
      if (!okT(t)){ fix(); st.er = "지금부터 10분 뒤부터 고를 수 있어요"; redraw(); return; }
      if (vBad(v)){ redraw(); return; }   /* #296 */
      var x = v, had = schAt(x); close();
      var fin = function(){
        var k = x._keep; x.visible = false; x.pubAt = new Date(t).toISOString(); if (k !== undefined) x._keep = k; markDirty();
        if (openV !== x){ openV = x; openM = openA = null; }   /* 카드에서 예약했으면 그 강의 편집 칸을 열어 저장 버튼이 보이게 */
        render();
        toast((had ? "예약 시간을 바꿨어요 · " : "공개를 예약했어요 · ") + schShort(t) + " · 저장을 눌러야 반영돼요");
      };
      /* #578 ② 비공개로 돌려 둔(전에 공개했던) 강의를 예약할 때만 물음 — 예약 시간을 바꿀 때는 다시 묻지 않음 */
      if (!had && x._sv && vState(x._sv) === "priv") askOpen(x, t, fin); else fin();
    }
    window.addEventListener("resize", function(){ place(); });
    return { open: open, close: close };
  })();
  /* #66 목록 카드 셋째 줄: 조회수 · 다운로드 수 (분석과 같은 숫자, 1분 보관) */
  var CST = { s: null, at: 0, busy: false };
  try { var cst0 = JSON.parse(SS.get("sc-cstats") || "null"); if (cst0){ CST.s = cst0.s; CST.at = cst0.at; } } catch(e){}
  /* v46 12-02 사용자: 조회수 보정의 '올린 때' = 그 강의를 올린 때 — 유튜브에 올린 시각(publishedAt), 없으면 날짜 오전 10시. 오늘 날짜면 보내지 않음(창구가 지금을 올린 때로) */
  function boostUps(list){
    var o = {}, today = SC.today();
    (list || []).forEach(function(v){
      if (!v.id) return;
      if (v.publishedAt && String(v.publishedAt).slice(0, 10) !== today) o["v:" + v.id] = v.publishedAt;
      else if (!v.publishedAt && v.date && v.date !== today && /^\d{4}-\d{2}-\d{2}$/.test(v.date)) o["v:" + v.id] = v.date + "T10:00:00+09:00";
    });
    return o;
  }
  /* 12-02 고침: 예전엔 없는 이름(S)을 써서 늘 조용히 건너뛰었음 → 불러온 강의 목록(data)으로. 강의 목록을 다 불러온 뒤 · 숫자를 받은 뒤 둘 다에서 부름(이 페이지에서 한 번) */
  function boostReg(){
    try {
      if (CST.reg || !(GATE_URL && adminSes && adminSes.sid) || !canSave || !data || !data.videos || !data.videos.length) return;
      CST.reg = 1;
      var pub = data.videos.filter(function(v){ return v.id && v.visible !== false; }), bk = pub.map(function(v){ return "v:" + v.id; });
      if (bk.length) gateFetch({ action:"boostNew", sid: adminSes.sid, keys: bk, ups: boostUps(pub) }).then(function(r){ if (r && r.ok && r.moved){ CST.at = 0; cstLoad(); } }).catch(function(){ CST.reg = 0; });
    } catch (er) {}
  }
  function cstLoad(){
    if (CST.busy || Date.now() - CST.at < 60000 || !(GATE_URL && adminSes && adminSes.sid)) return;
    CST.busy = true;
    gateFetch({ action:"contentStats", sid: adminSes.sid }).then(function(r){
      CST.busy = false; if (!r.ok) return; CST.s = r.stats || {}; CST.at = Date.now();
      /* v36 12-02 이미 있던 강의도 새 강의 규칙으로: 창구가 아직 모르는 공개 강의(본 사람 0명이라 기록이 없는 것 포함)를 알려 줌 — 이미 등록된 강의는 창구가 그대로 둠. 이 페이지에서 한 번만 */
      boostReg();
      try { SS.set("sc-cstats", JSON.stringify({ s: CST.s, at: CST.at })); } catch(e){}
      if (document.body.dataset.view === "courses") render();
    }).catch(function(){ CST.busy = false; CST.at = Date.now() - 45000; });
  }
  function cstOf(key, prefix){
    if (!CST.s) return null;
    var o = { views: 0, downs: 0, bv: 0 };
    Object.keys(CST.s).forEach(function(k){ if (k === key || (prefix && k.indexOf(key + "/") === 0)){ var c = CST.s[k]; o.views += c.views || 0; o.downs += c.downs || 0; o.bv += c.bv != null ? c.bv : (c.views || 0); } });
    return o;
  }
  function fmtV(n){ return Math.max(0, Math.floor(n || 0)).toLocaleString("ko-KR"); }   /* #297 (12-04) #286 취소 — 줄임 없이 쉼표 */
  function fmtK(n){ n = n || 0; if (n >= 10000){ var x = Math.round(n / 1000) / 10; return (x % 1 ? x.toFixed(1) : String(x)) + "만"; } return nf(n); }
  var IC_DN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v12M7 11l5 5 5-5M5 20h14"/></svg>';
  function statLine(st, noV){
    if (!st && CST.busy) return '<div class="sl"><span class="sl-ld">세는 중…</span></div>';   /* #103 숫자 받는 동안 */
    /* v34 #283 조회수 = 사이트에 보이는 숫자(실제 + 보정) · 뒤에 흐린 '실제 N'(보정 뺀 값) — 관리자 모두 */
    /* #286 (12-02) 조회수 단위 1천 · 1.2천 · 1만 · 2.1만(버림) — 눈 아이콘 숫자 · '실제 N' 둘 다. 화면 읽기는 정확한 숫자 · 다운로드 수는 지금처럼 */
    var v = st ? (st.bv != null ? st.bv : st.views) : null, rv = st ? st.views : null, d = st ? st.downs : null, t = function(x){ return x == null ? "—" : fmtV(x) + "회"; }, tv = function(x){ return x == null ? "—" : fmtV(x) + "회"; }, tn = function(x){ return x == null ? "—" : nf(x); };
    return '<div class="sl">' + (noV ? '' : '<span title="조회수(사이트에 보이는 숫자)" aria-label="조회 ' + tn(v) + '회, 실제 ' + tn(rv) + '회">' + IC.eye + tv(v) + (st ? '<span class="vreal" title="실제 조회수(보정 뺀 값)">실제 ' + tv(rv) + '</span>' : '') + '</span>') +
      '<span title="다운로드 수(교육자료 받은 횟수 합)" aria-label="다운로드 ' + t(d) + '">' + IC_DN + t(d) + '</span></div>';
  }
  function whoLine(html){ return '<div class="wh">' + IC_CLK + html + '</div>'; }
  /* #290 · #293 링크 복사 = 사이트에서 회원이 그 강의를 여는 주소. 아직 저장 전(새 강의)이면 흐리게 */
  var IC_LNK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13.5a4.5 4.5 0 0 0 6.4.4l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2"/><path d="M14 10.5a4.5 4.5 0 0 0-6.4-.4l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2"/></svg>';
  function siteUrl(v){ return v && v._oid ? location.href.replace(/[?#].*$/, "").replace(/[^\/]*$/, "") + "v/" + encodeURIComponent(v._oid) + "/" : ""; }
  function linkBtn(v, cls, attrs, label, short){
    var ok = !!siteUrl(v);
    return '<button type="button" class="' + cls + ' rp" ' + attrs + (ok ? '' : ' disabled title="저장한 뒤에 복사할 수 있어요"') + ' aria-label="' + (ok ? "회원용 강의 주소 복사" : "링크 복사 — 저장한 뒤에 복사할 수 있어요") + '">' + IC_LNK +
      (short ? '<span class="t-lg">' + label + '</span><span class="t-sh">' + short + '</span>' : '<span>' + label + '</span>') + '</button>';
  }
  /* 12-21 카톡 미리보기(썸네일)가 꼭 나오게 — 공유 페이지(v/영상ID/)가 열리는지 확인한 주소(?k=)를 복사.
     저장 직후라 아직 안 생겼으면 홈 주소(?v=영상ID — 카톡에 로고 카드)를 복사하고 알려 줌. common.js SC.ogCheck */
  /* #456 [↗ 공유하기] — 교육자료실 강의 페이지와 같은 공유 창(PC = 카카오톡 · QR 코드, 휴대폰 · 태블릿 = 기기 공유 시트). common.js SC.makeShare */
  var IC_SHR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="M8.2 10.8l7.6-4.1M8.2 13.2l7.6 4.1"/></svg>';
  function shareBtn(v, attrs){
    var ok = !!siteUrl(v);
    return '<button type="button" class="lb2 rp" ' + attrs + ' aria-haspopup="dialog"' + (ok ? '' : ' disabled title="저장한 뒤에 공유할 수 있어요"') + ' aria-label="' + (ok ? "강의 공유하기" : "공유하기 — 저장한 뒤에 공유할 수 있어요") + '">' + IC_SHR +
      '<span class="t-lg">공유하기</span><span class="t-sh">공유</span></button>';
  }
  var SHA = null;
  function shareOpen(v, btn){
    if (!siteUrl(v) || !SC.makeShare) return;
    SHA = SHA || SC.makeShare({ root: siteRoot(), toast: function(m){ toast(m); }, esc: esc });
    if (!isPubV(v)) toast("아직 비공개라 회원은 못 열어요");
    SHA.open({ id: v._oid, title: v.title, files: v.files || [], tv: v.tv }, btn);
  }
  function copyLink(v){
    var u0 = siteUrl(v); if (!u0) return;
    if (!SC.shareLink || !isPubV(v)) return copyLink2(v, u0, false);
    var fb = u0.replace(/v\/[^\/]+\/$/, "") + "?v=" + encodeURIComponent(v._oid);
    SC.shareLink(u0, fb, 2500).then(function(u){ copyLink2(v, u, u === fb); });
  }
  function copyLink2(v, u, early){
    var msg = "링크를 복사했어요" + (isPubV(v) ? (early ? " · 공유 페이지가 아직 준비 중이라 카톡엔 로고가 보여요. 1~2분 뒤 다시 복사하면 썸네일이 나와요" : "") : " · 아직 비공개라 회원은 못 열어요");
    var old = function(){
      try { var ta = document.createElement("textarea"); ta.value = u; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;top:0;left:0;opacity:0"; document.body.appendChild(ta); ta.select(); var ok = document.execCommand("copy"); ta.remove(); if (ok){ toast(msg); return; } } catch(e){}
      /* 브라우저가 막으면 주소를 고를 수 있는 작은 칸 */
      Modal.show('<span class="mi">' + IC_LNK + '</span><h3 id="modalT">강의 주소</h3><p>주소를 길게 누르거나 Ctrl+C로 복사해 주세요' + (isPubV(v) ? "" : " · 아직 비공개라 회원은 못 열어요") + '</p>' +
        '<input type="text" class="k-in lcp-in" id="lcpIn" readonly value="' + esc(u) + '" aria-label="강의 주소">' +
        '<div class="bt"><button type="button" class="bb p rp" data-close data-ok>닫기</button></div>', "lcp");
      var inp = $("lcpIn"); if (inp){ inp.focus(); inp.select(); }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u).then(function(){ toast(msg); }, old); else old();
  }
  var IC_CLK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>';
  function itemHtml(v, i){
    var ed = v === openV, st = vState(v), pub = st === "pub", n = v.files.length, miss = v.files.filter(function(f){ return !SC.download(f.link, f.type).url; }).length;
    var th = v.id ? '<div class="vthumb dim">' + SC.thumbImg(v.id, false, null, v.tv) + (v.duration ? '<span class="dur">' + esc(v.duration) + '</span>' : '') + '</div>' : '<div class="vthumb blank dim' + (v._oid ? ' noinfo' : '') + '">' + (v._oid ? '영상 정보 없음' : '영상 없음') + '</div>';
    var mm = !v.id ? '<span class="new">새 강의 · 유튜브 주소를 넣어 주세요</span>'
      : (v.date ? '<span>' + IC.cal + SC.fmtDate(SC.upDate(v)) + '</span>' : '') + (v.duration ? '<span>' + esc(v.duration) + '</span>' : '') +
        (n ? '<span class="fl">자료 ' + n + '개</span>' : '<span>자료 없음</span>') + (miss ? '<span class="miss">링크 없음 ' + miss + '</span>' : '');
    return '<li class="vitem lrow' + (ed ? " editing" : "") + (pub ? "" : " off") + '" data-v="' + i + '" data-vis="' + pub + '">' +
      '<div class="vrow" data-act="toggle" data-i="' + i + '">' + th +
      '<div class="vtext"><h3 class="dim vtitle" title="' + esc(v.title || "") + '">' + esc(listTitle(v.title)) + '</h3><div class="mm">' + mm + '</div>' +
        statLine(v._oid ? cstOf("v:" + v._oid) : { views: 0, downs: 0 }) + '</div>' +
      '<div class="lac">' + (st === "sch" ? schSw(v, 'data-act="vis" data-i="' + i + '"') : lsw(pub, 'data-act="vis" data-i="' + i + '"')) + '</div>' +
      /* #290 아래 줄: [링크 복사] [공개 예약](비공개 · 예약일 때) ··· 수정 정보(#294) [편집] */
      '<div class="lft">' + linkBtn(v, "lb2", 'data-act="lcopyI" data-i="' + i + '"', "링크 복사", "링크") + shareBtn(v, 'data-act="shareI" data-i="' + i + '"') +   /* #456 */
        (st === "pub" ? '' : '<button type="button" class="lb2 ac rp" data-act="schI" data-i="' + i + '" aria-haspopup="dialog">' + IC_CLK + '<span class="t-lg">' + (st === "sch" ? "예약 바꾸기" : "공개 예약") + '</span><span class="t-sh">예약</span></button>') +
        '<span class="wh2">' + IC_CLK + (v._oid ? (Audit.rowWho("v:" + v._oid) || '<span class="am-who">업로드' + (v.date ? " " + esc(fmtAt(SC.upDate(v) + "T00:00", "md")) : "") + '</span>') : '<span class="am-who">아직 저장 전</span>') + '</span>' +
        edBtn(ed, 'data-act="toggle" data-i="' + i + '"') + '</div>' +
      '</div></li>';
  }
  /* 교육자료 줄 (강의·연령 공통). attrs: 어느 강의/연령인지, idp: 입력칸 id 앞부분 */
  /* 저장된 자료(파일 키) — 아직 저장 안 한 새 자료를 가려 '추가 · 방금'으로 */
  var baseCache = { s: null, o: null };
  function savedKeys(kind, id, ageId){
    if (baseCache.s !== baseline){ baseCache.s = baseline; try { baseCache.o = JSON.parse(baseline); } catch(e){ baseCache.o = null; } }
    var B = baseCache.o, out = {}, files = [];
    if (!B || !id) return out;
    if (kind === "v"){ var v = B.v.videos.filter(function(x){ return x.id === id; })[0]; files = v ? v.files : []; }
    else { var m = B.r.months.filter(function(x){ return x.ym === id; })[0], a = m && m.ages.filter(function(x){ return x.id === ageId; })[0]; files = a ? SC.flatFiles(a.files) : []; }
    files.forEach(function(f){ out[fileKey(f)] = 1; });
    return out;
  }
  /* #52 자료 카드: 종류 40 · 이름 + 용량 · 링크 칸 · 상태 · 업로드 누가·언제 · 오른쪽 🗑 */
  function filesHtml(files, attrs, idp, delAct, ft, saved){
    return files.map(function(f, j){
      if (SC.isFolder(f)) return folderCard(f, j, attrs, delAct);
      var t = f.type || SC.splitName(f.name).type || "", has = !!f.link.trim();
      var cls = ({ pdf:"pdf", xlsx:"xls", xls:"xls", pptx:"ppt", ppt:"ppt", docx:"doc", hwp:"doc" }[t] || (has ? "etc" : "no"));
      return '<div class="frow">' +
        '<span class="ftp ' + cls + '">' + (has || t ? SC.typeLabel(t || "pdf") : IC.upload) + '</span>' +
        '<div class="fcol">' +
          (f.name ? '<div class="fnm"><span class="nm">' + esc(f.name) + '</span>' + (f.size ? '<span class="sz">' + esc(f.size) + '</span>' : '') + '</div>'
                  : '<div class="fnm"><span class="nm ph">' + (has ? "드라이브에서 파일 살펴보는 중…" : "새 자료") + '</span></div>') +
          '<input type="url" id="' + idp + 'f' + j + 'l" class="ip mono" ' + attrs + ' data-f="' + j + '" data-fk="link" value="' + esc(f.link) + '" placeholder="드라이브 파일 링크를 붙여 넣어 주세요" aria-label="자료 ' + (j+1) + ' 드라이브 링크" autocomplete="off">' +
          '<div class="fstat" id="' + idp + 'f' + j + 's">' + fileStatus(f) + '</div>' +
          (ft && has ? Audit.fileWho(ft + ":" + fileKey(f), !saved[fileKey({ link: f.link.trim() })]) : '') +
        '</div>' +
        '<button type="button" class="icb fdel rp" data-act="' + delAct + '" ' + attrs + ' data-f="' + j + '" aria-label="자료 ' + (j+1) + ' 삭제" title="자료 삭제">' + IC.del + '</button>' +
      '</div>';
    }).join("");
  }
  function delAsk(on, q, yes, no, del, label){
    return on
      ? '<span class="del-ask">' + q + '<button type="button" class="del-yes rp" ' + yes + '>정말 삭제</button><button type="button" class="del-no rp" ' + no + '>취소</button></span>'
      : '<button type="button" class="del-btn rp" ' + del + '>' + IC.del + label + '</button>';
  }
  /* #52 편집 칸 = 번호 구역 4개 (유튜브 영상 → 제목 → 강의 소개 → 교육자료) */
  function fsec(n, name, help, inner, extra){
    return '<section class="fs"><div class="flb"><span class="n"><em>' + n + '</em>' + name + '</span><span class="hp">' + help + (extra || '') + '</span></div><div class="fc">' + inner + '</div></section>';
  }
  function cnt(val, max){ return '<span class="cnt" data-cnt="' + max + '">' + nf2(String(val || "").length) + ' / ' + nf2(max) + '</span>'; }
  function nf2(n){ return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  var HOWTO_BTN = '<button type="button" class="howto rp" data-act="howto"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.1-2.4 3.6M12 17v.4"/></svg>업로드하는 방법</button>';
  var NEWWIN = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-8.5 8.5M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/></svg>';
  function ytCard(v, i){
    if (!v.id) return videoStatus(v) ? '<div class="url-row">' + videoStatus(v) + '</div>' : '';
    return '<div class="ytc"><span class="th">' + SC.thumbImg(v.id, false, null, v.tv) + '</span><span class="i">' + videoStatus(v) +
      openLine(v) + (v.date ? '<span>유튜브에 올린 날짜 <b>' + longDate(v.publishedAt || v.date) + '</b></span>' : '') + (v.duration ? '<span>길이 <b>' + esc(v.duration) + '</b></span>' : '') + '</span></div>' +
      '<button type="button" class="bb g rp" data-act="refetch" data-i="' + i + '">' + IC.refresh + '다시 가져오기</button>';
  }
  function edFoot(t, merge, siteHref, moveSel, delAttrs, delLabel, title){
    return Audit.histLine(t, merge) +
      '<div class="ftr">' + (siteHref ? '<a class="lk rp" href="' + siteHref + '" target="_blank" rel="noopener">' + NEWWIN + '사이트에서 보기</a>' : '') + (moveSel || '') +
      '<span class="ftr-r">' + (t ? Audit.logBtn(t, merge, title) : '') + '<button type="button" class="lk dg rp" ' + delAttrs + '>' + IC.del + delLabel + '</button></span></div>';
  }
  function videoBody(v, i){
    var id = "v" + i, pub = v.visible !== false, cat = SC.catOf(v), n = v.files.length;
    /* #296 빨간 테두리 + 칸 밑 안내: 저장된 강의이거나 주소를 넣기 시작한 새 강의(가져오는 중은 빼고) */
    var vm = vMsg(v), shownE = !!(v._oid || String(v._url || "").trim() || v._urlT) && v._st !== "loading", tErr = shownE && vm === "제목을 넣어 주세요", uErr = shownE && !!vm && !tErr;
    return fsec(1, "유튜브 영상", "영상 주소를 넣으면 제목·설명·날짜·길이를 가져와요.",
        '<input type="url" id="' + id + 'url" class="ip mono' + (uErr ? ' er' : '') + '" data-i="' + i + '" data-k="_url" value="' + esc(v._url) + '" placeholder="https://youtu.be/… 또는 https://www.youtube.com/watch?v=…" aria-label="유튜브 영상 주소" autocomplete="off"' + (uErr ? ' aria-invalid="true" aria-describedby="' + id + 'urlE"' : '') + '>' +
        (uErr ? '<p class="fe" id="' + id + 'urlE">' + esc(vm) + '</p>' : '') + ytCard(v, i)) +
      fsec(2, "제목", "유튜브 제목을 그대로 가져와요.",
        '<input type="text" id="' + id + 'title" class="ip' + (tErr ? ' er' : '') + '" data-i="' + i + '" data-k="title" value="' + esc(v.title) + '" aria-label="제목" maxlength="200"' + (tErr ? ' aria-invalid="true" aria-describedby="' + id + 'titleE"' : '') + '>' +
        (tErr ? '<p class="fe" id="' + id + 'titleE">제목을 넣어 주세요</p>' : '') + cnt(v.title, 80)) +
      fsec(3, "강의 소개", "유튜브 설명을 그대로 가져와요.",
        '<textarea id="' + id + 'desc" class="ta2" data-i="' + i + '" data-k="description" aria-label="강의 소개">' + esc(v.description) + '</textarea>' + cnt(v.description, 1000)) +
      fsec(4, '교육자료 <b class="fn">' + n + '</b>', "드라이브 링크를 붙여 넣으면 이름·용량을 가져와요.",
        filesHtml(v.files, 'data-i="' + i + '"', id, "fdel", "f:" + (v._oid || v.id), savedKeys("v", v._oid)) +
        '<button type="button" class="add rp" data-act="addFile" data-i="' + i + '">' + IC.plus + '자료 추가</button>', HOWTO_BTN) +
      '<div class="ed-end">' + edFoot(v._oid ? "v:" + v._oid : "", false, v.id && pub && v._oid ? 'v/' + esc(v.id) + '/' : '',
        '<label class="lk amove">' + '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h15M14 7l5 5-5 5"/></svg>' + '<span>메뉴 옮기기</span><select data-move="' + i + '" aria-label="메뉴 옮기기">' +
          SC.CATS.map(function(c){ return '<option value="' + c.id + '"' + (c.id === cat ? ' selected' : '') + '>' + esc(c.label) + '</option>'; }).join("") + '</select></label>',
        'data-act="del" data-i="' + i + '"', "강의 삭제", v.title) + '</div>';
  }
  /* ---------- 목록 보기: 메뉴 칸 · 검색 · 정렬 · 공개 필터 (보기만 바뀌고 저장되지 않음) ---------- */
  var RID = "research";
  var view = { cat: "signature", q: "", sort: "new", vf: "all" };
  try { var vc = LS.get("sc-admin-cat"); if (vc === RID || SC.CATS.some(function(c){ return c.id === vc; })) view.cat = vc; } catch(e){}
  function norm(t){ return String(t || "").toLowerCase().replace(/\s+/g, ""); }
  function ts(v){ var t = Date.parse(SC.openPast(v) || v.publishedAt || v.date); return isNaN(t) ? Infinity : t; }   /* #578 지난 openAt → 유튜브 올린 시각 → 날짜 */   /* 날짜 없는(새) 강의는 맨 위 */
  function bare(t){ return String(t || "").replace(/^\s*[\[【(][^\]】)]*[\]】)]\s*/, "").trim(); }
  /* #578 ⑥ 공개한 날짜(예약 중이면 공개될 날짜) — 저장하면 적힐 값으로. openAt이 없으면 줄 없음 */
  function openLine(v){ var a = openCalc(v).a, t = a ? Date.parse(a) : NaN; if (isNaN(t)) return ""; return '<span>' + (t > Date.now() ? "공개될 날짜" : "공개한 날짜") + ' <b>' + longDate(SC.kstDate(t)) + '</b></span>'; }
  function longDate(d){ var m = String(d || "").match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? m[1] + "년 " + (+m[2]) + "월 " + (+m[3]) + "일" : ""; }
  function shown(){
    var q = norm(view.q);
    var list = data.videos.map(function(v, i){ return { v:v, i:i }; }).filter(function(x){
      var v = x.v;
      if (SC.catOf(v) !== view.cat) return false;
      if (v === openV && !v.id) return true;
      if (view.vf !== "all" && vState(v) !== view.vf) return false;   /* #287 공개 · 예약 · 비공개 */
      return !q || norm(v.title).indexOf(q) > -1;
    });
    var byNew = function(a, b){ var ta = ts(a.v), tb = ts(b.v); return ta === tb ? a.i - b.i : (tb > ta ? 1 : -1); };
    list.sort(view.sort === "old" ? function(a, b){ var ta = ts(a.v), tb = ts(b.v); if (ta === Infinity || tb === Infinity) return byNew(a, b); return ta === tb ? a.i - b.i : ta - tb; }
      : view.sort === "title" ? function(a, b){ return bare(a.v.title).localeCompare(bare(b.v.title), "ko") || byNew(a, b); }
      : view.sort === "files" ? function(a, b){ return (b.v.files.length - a.v.files.length) || byNew(a, b); }
      : byNew);
    return list;
  }
  var NORES = '<li class="nores"><span class="nores-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></span><h2>찾는 강의가 없어요</h2><p>검색어나 공개 상태를 바꿔 보세요.</p><button type="button" class="btn-main sm rp press" id="clearCond">조건 지우기</button></li>';
  /* M9: 다시 그릴 때 등장 모션 (요소에 클래스를 다시 붙여 애니메이션을 처음부터) */
  function replay(el, cls, ms){
    if (!el) return;
    el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
    clearTimeout(el["_t" + cls]); el["_t" + cls] = setTimeout(function(){ el.classList.remove(cls); }, ms || 900);
  }
  /* #105 M10 빛 라인 리빌을 관리자 곳곳에 — 같은 덩어리를 0.6초 안에 또 그리면 다시 재생하지 않음 · 줄이기 설정이면 효과 없음
     lrGo: 이미 .lr 구조인 상자(강의 목록) / LRX: 아무 상자 — 상자는 위에서부터 펼치고(clip), 빛 줄은 화면 위 덮개로 그려 배치를 건드리지 않음 */
  var LR_RM = window.matchMedia ? matchMedia("(prefers-reduced-motion: reduce)") : null;
  function lrDup(el){ var t = Date.now(); if (el._lr0 && t - el._lr0 < 600) return true; el._lr0 = t; return false; }
  function lrGo(box){ if (!box || lrDup(box)) return; SC.lineReveal(box); }
  /* #468 ① 빛 라인 리빌 → 소프트 라이즈(SC.softRise): 상자 안 줄들이 투명 + 14px 아래에서 제자리로, 36ms씩 · 흐림 · 덮개 없음 */
  function LRX(el){
    if (!el || (LR_RM && LR_RM.matches) || el.hidden || !el.getClientRects().length) return;
    var r = el.getBoundingClientRect(); if (r.height < 12 || r.bottom < 0 || r.top > window.innerHeight) return;
    if (lrDup(el)) return;
    if (SC.softRise) SC.softRise(el);
  }
  function render(anim){
    if (document.body.dataset.view === "courses") cstLoad();
    var a = document.activeElement, fid = a && a.id, s0 = a && a.selectionStart, s1 = a && a.selectionEnd;
    /* #26 편집 칸이 새로 열리면: 바뀌기 전 자리를 재 두었다가 목록이 왼쪽 칸으로 스르륵 (FLIP) */
    var target = view.cat === RID ? openM : openV, first = ($("edWrap").hidden && target && motionOk()) ? flipFirst() : null;
    /* #463 목록 자리 그대로: ① 편집 칸이 열린 채 다시 그릴 때(다른 강의 · 저장 · 공개 스위치 등) 스크롤 값 그대로 — 그리는 동안 페이지가 잠깐 짧아져 맨 위로 밀리지 않게 높이도 잠깐 붙잡음
       ③ 처음 열 때(4열 → 왼쪽 한 줄)는 누른 카드가 화면에서 보이던 높이에 오게 */
    var app = $("app"), wasEd = app.classList.contains("is-edit"), sy0 = window.scrollY, kSel = first ? cardSel(target) : null, kEl = kSel && document.querySelector(kSel), kTop = kEl ? kEl.getBoundingClientRect().top : null;
    if (wasEd){ clearTimeout(render._mh); app.style.minHeight = app.offsetHeight + "px"; }
    edFrom = kEl ? kEl.getBoundingClientRect() : null;   /* #464 판이 출발할 자리(처음 열 때 = 4열 카드) */
    var V = data.videos, isR = view.cat === RID, label = isR ? SC.RESEARCH.label : SC.catLabel(view.cat);
    /* #52 메뉴 칸 = 밑줄 탭: 색 표시 + 메뉴 이름만(숫자 없음, 휴대폰은 색 표시도 없음) */
    $("mtabs").innerHTML = SC.MENUS.filter(function(c){ return c.id !== "all"; }).map(function(c){   /* #243 메뉴 순서 */
      return '<button type="button" class="mtab" role="tab" aria-selected="' + (c.id === view.cat) + '" data-cat="' + c.id + '" style="--c:' + catColor(c.id) + '"><span class="mk" aria-hidden="true"></span>' + esc(c.label) + '</button>';
    }).join("");
    $("aqBox").hidden = isR; $("asortBox").hidden = isR; $("rnote").hidden = !isR;
    $("addLabel").textContent = isR ? "월 추가" : "강의 추가";
    $("catName").textContent = label;
    var all = isR ? rdata.months : V.filter(function(v){ return SC.catOf(v) === view.cat; }), on = all.filter(function(v){ return isR ? v.visible !== false : isPubV(v); }).length;
    $("count").textContent = all.length;
    $("visCount").innerHTML = "<b>" + all.length + "</b>개" + (all.length ? " · 공개 " + on + " · 비공개 " + (all.length - on) : "");
    /* #88 개수는 [전체 · 공개 · 비공개] 칸 안에 — 메뉴 · 검색 기준(공개 고르기와 상관없이) */
    var qn = isR ? "" : norm(view.q), base = all.filter(function(v){ return !qn || norm(v.title).indexOf(qn) > -1; }), bOn = base.filter(function(v){ return isR ? v.visible !== false : isPubV(v); }).length;
    var bSch = isR ? 0 : base.filter(function(v){ return vState(v) === "sch"; }).length;   /* #287 '예약 N'은 예약이 1개 이상일 때만 */
    $("vfnAll").textContent = base.length; $("vfnPub").textContent = bOn; $("vfnSch").textContent = bSch; $("vfnPriv").textContent = base.length - bOn - bSch;
    var vfS = document.querySelector('#vfilter [data-vf="sch"]'); if (vfS){ vfS.hidden = !bSch; if (!bSch && view.vf === "sch"){ view.vf = "all"; syncVf(); } }
    placeAdd();
    if (isR){
      $("aresult").hidden = true;
      var ms = rShown();
      $("videos").innerHTML = ms.length ? ms.map(function(x){ return rItemHtml(x.m, x.i); }).join("")
        : (view.vf !== "all" ? NORES.replace("찾는 강의가 없어요", "찾는 달이 없어요").replace("검색어나 공개 상태를", "공개 상태를")
          : '<li class="empty-list">아직 등록된 달이 없어요.<br>‘월 추가’를 눌러 첫 달을 만들어 주세요.</li>');
    } else {
      var list = shown(), cond = view.q || view.vf !== "all";
      $("aresult").hidden = !view.q;
      if (view.q) $("aresult").innerHTML = "‘<b>" + esc(view.q) + "</b>’ 검색 결과 <b class=\"num\">" + list.length + "</b>개";
      $("videos").innerHTML = list.length ? list.map(function(x){ return itemHtml(x.v, x.i); }).join("")
        : (cond ? NORES : '<li class="empty-list">아직 ' + esc(label) + ' 강의가 없어요.<br>‘' + esc(label) + '에 강의 추가’를 눌러 첫 강의를 넣어 주세요.</li>');
    }
    SC.menuLr($("listLr"), view.cat);   /* #114 강의 관리 메뉴 탭 라인 리빌 = 고른 메뉴 색 */
    if (anim) lrGo($("listLr"));   /* 메뉴 칸·정렬·공개 필터 · #105 처음 목록 · 검색 결과 바뀔 때: M10 (#28 다른 등장 효과 없음) */
    renderEditor(); updateSaveBar();
    if (wasEd){ if (Math.abs(window.scrollY - sy0) > 1) window.scrollTo(0, sy0); render._mh = setTimeout(function(){ app.style.minHeight = ""; }, 900); }
    if (kTop != null){ var kE2 = document.querySelector(kSel); if (kE2){ var kd = kE2.getBoundingClientRect().top - kTop; if (Math.abs(kd) > 1) window.scrollBy(0, kd); } }
    if (first) flipPlay(first, 420);   /* #464 ③ 4열 → 왼쪽 한 줄 0.42초 */
    if (fid && $(fid)){ var el = $(fid); el.focus({ preventScroll:true }); try { if (s0 != null) el.setSelectionRange(s0, s1); } catch(e){} }
  }

  /* ---------- 화면 3개 (#44 · 기획 P6): #/courses · #/analytics · #/settings/<메뉴> — 아래 Route 에서 ---------- */
  var Theme = SC.themeUI({ sw: $("thSw"), ic: $("thIc"), bar: { light: "#4F5BFF", dark: "#0B0B10" } });

  /* ---------- 편집 칸 (#20): 980px 넘으면 오른쪽, 이하는 화면 전체 시트 ---------- */
  var edKey = null;
  var wide = window.matchMedia ? matchMedia("(min-width:981px)") : { matches: true };
  /* 넓은 화면 + 동작 줄이기 꺼짐일 때만 FLIP · 거꾸로 닫기 */
  function motionOk(){ return wide.matches && !REDUCE; }
  /* #181 목록 순서가 바뀔 때: 바뀌기 전 자리를 재고 → 새 순서로 그리고 → 차이만큼 되돌려 놓고 0으로(450ms, 위아래 동시).
     움직이는 줄만 가운데쯤 옅은 그림자, 화면 밖에서 들어오는 줄 · 새 줄은 150ms 페이드, 정렬 칸은 파랑 2px 한 번 */
  var EZF = "cubic-bezier(.16,1,.3,1)", SH0 = "0 0 0 0 rgba(16,24,64,0)", SH1 = "0 10px 24px rgba(16,24,64,.16)";
  function flipSort(box, sel, keyOf, draw, ctl){
    if (ctl && !REDUCE){ ctl.classList.remove("sort-ping"); void ctl.offsetWidth; ctl.classList.add("sort-ping"); }
    if (!box || REDUCE || !box.animate){ draw(); if (box && REDUCE && box.animate) box.animate([{ opacity: .4 }, { opacity: 1 }], { duration: 150 }); return; }
    var old = {}, vh = innerHeight;
    box.querySelectorAll(sel).forEach(function(e){ var k = keyOf(e); if (k) old[k] = e.getBoundingClientRect().top; });
    draw();
    box.querySelectorAll(sel).forEach(function(e){
      var k = keyOf(e), r = e.getBoundingClientRect(), y0 = old[k], seen = r.bottom > 0 && r.top < vh;
      if (y0 == null || y0 > vh || y0 + r.height < 0){ if (seen) e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: "ease" }); return; }
      var d = y0 - r.top; if (Math.abs(d) < 1 || (!seen && Math.abs(d) > vh)) return;
      e.animate([{ transform: "translateY(" + d + "px)", boxShadow: SH0, zIndex: 2 }, { boxShadow: SH1, zIndex: 2, offset: .5 }, { transform: "none", boxShadow: SH0, zIndex: 2 }], { duration: 450, easing: EZF });
    });
  }
  /* #181 · #182 연령 저장 뒤: 새 연령은 맨 아래에 300ms 나타났다가(10px 아래 · 노란 바탕 + '새 연령') 제자리로 560ms(살짝 들리며),
     밀리는 줄은 60ms 간격으로 한 칸씩 · 1.8~2.4초에 노란 바탕 사라짐. 연령대만 바뀐 연령은 바로 450ms */
  /* 새 연령 노란 바탕은 저장 뒤 다시 그려져도 이어짐(ageHtml이 시각을 보고 붙임) */
  var ageHi = null;
  function ageHiOn(id){
    ageHi = { id: id, t: Date.now() };
    var q = function(){ return document.querySelector('.aitem[data-aid="' + id + '"]'); };
    setTimeout(function(){ var e = q(); if (e) e.classList.add("anew-out"); }, 1800);
    setTimeout(function(){ var e = q(); if (e) e.classList.remove("anew", "anew-out"); if (ageHi && ageHi.id === id) ageHi = null; }, 2500);
  }
  function ageFlip(before, mover, isNew){
    var list = document.querySelector(".mstep .ages"); if (!list || REDUCE || !list.animate) return;
    var rows = Array.prototype.slice.call(list.querySelectorAll(".aitem")); if (!rows.length) return;
    var slot = rows.map(function(e){ return e.getBoundingClientRect().top; }), byId = {};
    rows.forEach(function(e){ byId[e.dataset.aid] = e; });
    var lead = isNew ? 300 : 0, k = 0;
    before.forEach(function(o, oi){
      var e = byId[o.id]; if (!e) return; var ni = rows.indexOf(e); if (ni === oi) return;
      var d = slot[oi] - slot[ni];
      if (o === mover){
        if (isNew){
          e.classList.add("anew"); ageHiOn(mover.id);
          /* 0~300 맨 아래 자리에 10px 아래에서 나타남 → 300~860 제자리로 올라감(가운데쯤 살짝 들림 + 그림자) */
          e.animate([{ transform: "translateY(" + (d + 10) + "px)", opacity: 0, boxShadow: SH0, zIndex: 3, easing: EZF }, { transform: "translateY(" + d + "px)", opacity: 1, boxShadow: SH0, zIndex: 3, offset: 300 / 860, easing: "ease-in-out" },
            { transform: "translateY(" + d * .5 + "px) scale(1.015)", boxShadow: SH1, zIndex: 3, offset: 580 / 860, easing: EZF }, { transform: "none", opacity: 1, boxShadow: SH0, zIndex: 3 }], { duration: 860 });
        } else
          e.animate([{ transform: "translateY(" + d + "px)", boxShadow: SH0, zIndex: 3 }, { transform: "translateY(" + d * .5 + "px) scale(1.015)", boxShadow: SH1, zIndex: 3, offset: .5 }, { transform: "none", boxShadow: SH0, zIndex: 3 }],
            { duration: 450, easing: EZF });
      } else {
        e.animate([{ transform: "translateY(" + d + "px)" }, { transform: "none" }], { duration: 450, delay: lead + (isNew ? 60 * k++ : 0), easing: EZF, fill: "backwards" });
      }
    });
    if (isNew && before.indexOf(mover) === rows.indexOf(byId[mover.id])){   /* 이미 맨 아래가 제자리 → 나타나기만 */
      var e2 = byId[mover.id]; e2.classList.add("anew"); ageHiOn(mover.id);
      e2.animate([{ transform: "translateY(10px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 300, easing: EZF, fill: "backwards" });
    }
  }
  /* #463 카드 찾기(강의 = data-v · 상품연구 월 = data-m) */
  function cardSel(o){
    if (!o) return null;
    var i = view.cat === RID ? rdata.months.indexOf(o) : data.videos.indexOf(o);
    return i < 0 ? null : "#videos > li[data-" + (view.cat === RID ? "m" : "v") + '="' + i + '"]';
  }
  function flipKey(el){ return el.dataset.flip || (el.dataset.v != null ? "v" + el.dataset.v : el.dataset.m != null ? "m" + el.dataset.m : ""); }
  function flipEls(){ return Array.prototype.slice.call(document.querySelectorAll(".amain [data-flip], .videos > li[data-v], .videos > li[data-m]")); }
  function flipFirst(){ var m = {}; flipEls().forEach(function(el){ var k = flipKey(el); if (k) m[k] = el.getBoundingClientRect(); }); return m; }
  function flipPlay(first, dur){
    flipEls().forEach(function(el){
      var a = first[flipKey(el)]; if (!a || !el.animate) return;
      var r = el.getBoundingClientRect(), dx = a.left - r.left, dy = a.top - r.top;
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
      el.animate([{ transform: "translate(" + dx + "px," + dy + "px)" }, { transform: "none" }], { duration: dur || 520, easing: dur ? "cubic-bezier(.16,1,.3,1)" : "cubic-bezier(.16,1,.3,1)" });
    });
  }
  var closing = null, lastEd = null;   /* #463 lastEd = 마지막으로 열려 있던 강의 · 월(닫을 때 그 카드를 화면 안에) */
  function renderEditor(){
    var wrap = $("edWrap"), isR = view.cat === RID, obj = isR ? openM : openV, lay = document.querySelector(".admin");
    if (obj) lastEd = obj;
    if (!obj){
      if (wrap.hidden || closing) return;
      edKey = null;
      var finish = function(){
        closing = null;
        var f = motionOk() ? flipFirst() : null, ks = cardSel(lastEd), ke = ks && document.querySelector(ks), kt = ke ? ke.getBoundingClientRect().top : null;
        wrap.hidden = true; wrap.classList.remove("is-out", "go"); lay.classList.remove("is-edit"); document.body.classList.remove("sheet-open"); placeAdd();
        /* #463 닫을 때도 방금 고친 카드가 화면 안에 남게 */
        var ke2 = ks && document.querySelector(ks); if (ke2 && kt != null){ var kr = ke2.getBoundingClientRect(), tt = Math.max(100, Math.min(kt, innerHeight - kr.height - 24)); if (Math.abs(kr.top - tt) > 1) window.scrollBy(0, kr.top - tt); }
        if (f) flipPlay(f, 420);
      };
      if (!motionOk()){ finish(); return; }
      /* #464 ⑤ 닫기(#391 카드 22): 편집 칸 아래 10px · 0.98배 · 투명 0.2초 → 목록 원래 배치 FLIP 0.42초 → 방금 고친 카드 바탕 옅은 파랑 → 원래 색 1.2초 */
      var edEl = $("editor"), fin0 = finish;
      finish = function(){ fin0(); var ks2 = cardSel(lastEd), c2 = ks2 && document.querySelector(ks2); if (c2 && !REDUCE){ var gl = document.createElement("i"); gl.className = "ed-glow"; c2.appendChild(gl); gl.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 1200, delay: 380, easing: "ease", fill: "both" }).onfinish = function(){ gl.remove(); }; } };
      if (edEl.animate) edEl.animate([{ transform: "none", opacity: 1 }, { transform: "translateY(10px) scale(.98)", opacity: 0 }], { duration: 200, easing: "cubic-bezier(.4,0,1,1)", fill: "forwards" });
      closing = setTimeout(function(){ finish(); if (edEl.getAnimations) edEl.getAnimations().forEach(function(a){ a.cancel(); }); }, 200);
      return;
    }
    var edKeep = null;   /* #575 ② 닫히던 중에 다시 열면 지금 보이는 진하기 · 자리에서 이어감 */
    if (closing){ clearTimeout(closing); closing = null; wrap.classList.remove("is-out"); edKey = null; var e9 = $("editor"), c9 = e9 && getComputedStyle(e9); if (c9) edKeep = { o: +c9.opacity, t: c9.transform }; }
    var opening = wrap.hidden, swap = !opening && edKey !== obj;
    wrap.hidden = false; lay.classList.add("is-edit"); document.body.classList.toggle("sheet-open", !wide.matches); placeAdd();
    var cid = isR ? RID : SC.catOf(openV), isNew = isR ? !!openM._new : !openV._oid, pub = obj.visible !== false;
    $("edPill").innerHTML = '<span class="mk" aria-hidden="true" style="--c:' + catColor(cid) + '"></span>' + esc(isR ? SC.RESEARCH.label : SC.catLabel(cid));
    var est = isR ? (pub ? "pub" : "priv") : vState(obj);
    if (!isR) pub = est === "pub";
    $("edSwBox").innerHTML = est === "sch"
      ? '<span class="schp" title="' + esc(schLong(schAt(obj))) + '에 공개돼요">' + IC_CLK + '<span>' + esc(schShort(schAt(obj))) + ' 공개 예약</span></span>' +
        '<button type="button" class="schl rp" data-act="schEdit">바꾸기</button><button type="button" class="schl rp" data-act="schCancel">취소</button>' + (isR ? '' : linkBtn(obj, "lb2 sm", 'data-act="lcopy"', "링크 복사"))
      : lsw(pub, 'data-act="edvis"', isR ? "이 달을 사이트에 공개" : "이 강의를 사이트에 공개") +
        (!isR && est === "priv" ? '<button type="button" class="schb rp" data-act="schOpen" aria-haspopup="dialog">' + IC_CLK + '<span>공개 예약</span></button>' : '') +   /* #287 비공개 강의에만 */
        (isR ? '' : linkBtn(obj, "lb2 sm", 'data-act="lcopy"', "링크 복사"));   /* #293 머리에도 링크 복사 */
    $("edSheetT").textContent = isR ? "월 편집" : "강의 편집";
    var ageOn = isR && !!openA && openM.ages.indexOf(openA) > -1;
    $("editor").classList.toggle("age-mode", ageOn); $("editor").classList.toggle("month-mode", isR && !ageOn); $("edSteps").hidden = !ageOn;
    if (isR){
      var mi = rdata.months.indexOf(openM), mt = openM.title.trim();
      /* #215 월 화면 머리 = 연령 화면과 같은 모양: '{월 제목} · 월 편집' + 단계 줄 '① 월 정보 —— ② 연령 설정'(①이 지금 단계) */
      $("edTitle").innerHTML = '<span data-msname>' + esc(mt || (isNew ? "새 달" : "제목 없음")) + '</span> <em class="as-em">· ' + (isNew ? "월 추가" : "월 편집") + '</em>';
      $("edTitle").classList.toggle("ph", !mt);
      $("edNewH").hidden = true;
      if (!ageOn){
        $("edSteps").hidden = false;
        $("edSteps").innerHTML = '<ol class="as-steps ms" aria-label="단계"><li class="on" aria-current="step"><i aria-hidden="true">1</i>월 정보</li><li class="ln" aria-hidden="true"></li><li class="nx"><button type="button" class="as-jump" data-act="ageJump" data-m="' + rdata.months.indexOf(openM) + '" aria-label="연령 설정으로 이동"><i aria-hidden="true">2</i>연령 설정<svg class="cv" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button></li></ol>';   /* #485 ② = 누르면 ⑥ 연령으로 */
      }
      if (ageOn){   /* #184 · #185 연령 화면 머리: 연령 제목 · 그 아래 단계 줄 '✓ (월 제목) —— ② 연령 설정' */
        var an = SC.ageName(openA), lab2 = mt || SC.ymLabel(openM.ym) || "이 달";
        $("edTitle").innerHTML = '<span data-asname>' + esc(an || (openA._new ? "새 연령" : "제목 없음")) + '</span> <em class="as-em">· ' + (openA._new ? "연령 추가" : "연령 편집") + '</em>';
        $("edTitle").classList.toggle("ph", !an);
        $("edSteps").innerHTML = '<ol class="as-steps" aria-label="단계"><li class="ok"><i aria-hidden="true">✓</i><span class="mt">' + esc(lab2) + '</span></li><li class="ln" aria-hidden="true"></li><li class="on" aria-current="step"><i aria-hidden="true">2</i>연령 설정</li></ol>';
      }
    } else {
      var i = data.videos.indexOf(openV);
      $("edTitle").textContent = openV.title || "새 강의";
      $("edTitle").classList.toggle("ph", !openV.title);
      $("edNewH").hidden = !(isNew && !openV.id);
      $("edNewH").textContent = "유튜브 주소를 넣으면 제목을 가져오고 [저장]이 켜져요.";
    }
    /* #215 · 11-23 사용자: '‹ 뒤로가기'는 편집 칸 머리(스크롤해도 붙어 있는 곳)에 — 월 화면 = ✕와 같음 · 연령 화면 = 월 정보로 */
    var bk = $("edBack");
    if (isR && ageOn){   /* #221 월 편집 · 새 달에는 뒤로가기 없음(닫기는 ✕) — 연령 화면에만 */
      var bmi = rdata.months.indexOf(openM), bai = openM.ages.indexOf(openA);
      bk.innerHTML = '<button type="button" class="as-back rp" data-act="rageBack" data-m="' + bmi + '" data-a="' + bai + '" aria-label="월 정보로 뒤로가기">' + IC_BK + '<span>뒤로가기</span></button>';
      bk.hidden = false;
    } else { bk.innerHTML = ""; bk.hidden = true; }
    var body = $("edBody"), st = body.scrollTop, ghost = swap && motionOk() ? body.cloneNode(true) : null;
    body.innerHTML = isR ? monthBody(openM, mi) : videoBody(openV, i);
    body.scrollTop = swap || opening ? 0 : st;
    ageFoot();
    /* #463 편집 칸은 화면 위에 붙어 있어서(sticky) 열거나 바꿀 때 페이지를 움직이지 않음(예전 11-18 scrollBy 없앰) */
    SC.menuLr(wrap, view.cat);   /* #115 */
    /* #464 열기 · 바꾸기 = 온보딩북 [편집]과 같은 움직임(#391 카드 21 · 23) — 라인 리빌은 뺌 */
    if ((opening || swap) && motionOk()) edMotion(opening, obj, ghost, edKeep);
    edKey = obj;
  }
  /* #464 ① 누른 카드 위 옅은 판(--acs + 1.5px --ac 안쪽 선)이 카드 자리 → 편집 칸 자리로 커지며 옮겨 감(0.5초 · 바꿀 땐 0.42초, (.16,1,.3,1))
     → 판이 다 커지면 편집 칸이 그 자리에 나타나고 판은 0.18초에 사라짐 · ② 편집 칸 덩어리(머리 · 1 · 2 · 3 …) 아래 14px · 투명 → 제자리 0.5초, 60ms씩
     ④ 바꿀 땐 앞 내용이 위로 8px · 투명 0.2초에 나감(흐림은 쓰지 않음 — 움직이는 것에 흐림 금지 규칙) · transform · opacity만 */
  var edFrom = null;
  function edMotion(opening, obj, ghost, keep){
    var ed = $("editor"), EZ = "cubic-bezier(.16,1,.3,1)", dur = opening ? 500 : 420;
    ed.getAnimations && ed.getAnimations().forEach(function(a){ a.cancel(); });
    if (keep && !(keep.o < 0.98)) keep = null;
    if (keep && ed.animate) ed.animate([{ opacity: keep.o, transform: keep.t && keep.t !== "none" ? keep.t : "none" }, { opacity: 1, transform: "none" }], { duration: 180, easing: "ease" });
    var from = opening ? edFrom : null; edFrom = null;
    requestAnimationFrame(function(){
      if (!from){ var cs = cardSel(obj), ce = cs && document.querySelector(cs); from = ce ? ce.getBoundingClientRect() : null; }
      var to = ed.getBoundingClientRect();
      if (from && to.width && to.height){
        var pl = document.createElement("div"); pl.className = "ed-plate"; pl.style.left = to.left + "px"; pl.style.top = to.top + "px"; pl.style.width = to.width + "px"; pl.style.height = to.height + "px";
        document.body.appendChild(pl);
        pl.animate([{ transform: "translate(" + (from.left - to.left) + "px," + (from.top - to.top) + "px) scale(" + (from.width / to.width) + "," + (from.height / to.height) + ")" }, { transform: "none" }], { duration: dur, easing: EZ });
        pl.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, delay: dur, fill: "forwards" }).onfinish = function(){ pl.remove(); };
        if (!keep) ed.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, delay: opening ? dur : 0, easing: "ease", fill: "backwards" });
      } else dur = 0;
      if (ghost){
        var bd = $("edBody"); ghost.removeAttribute("id"); ghost.classList.add("ed-ghost"); ghost.style.top = bd.offsetTop + "px"; ghost.style.height = bd.offsetHeight + "px"; ed.appendChild(ghost);
        ghost.animate([{ transform: "none", opacity: 1 }, { transform: "translateY(-8px)", opacity: 0 }], { duration: 200, easing: "cubic-bezier(.4,0,1,1)", fill: "forwards" }).onfinish = function(){ ghost.remove(); };
      }
      var start = opening ? dur : 200, chunks = [ed.querySelector(".ed-head")].concat(Array.prototype.slice.call($("edBody").children));
      chunks.forEach(function(c, i){ if (c && c.animate) c.animate([{ transform: "translateY(14px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 500, delay: start + 60 * Math.min(i, 8), easing: EZ, fill: "backwards" }); });
    });
  }
  function closeEditor(){ leaveEdit(function(){ dropBlank(); openV = openM = openA = null; armedDel = null; render(); }); }
  $("edClose").addEventListener("click", closeEditor);
  document.addEventListener("keydown", function(e){
    if (e.key !== "Escape" || e.target.closest("select")) return;
    if (document.body.dataset.view === "courses" && !$("edWrap").hidden) closeEditor();
  });
  if (wide.addEventListener) wide.addEventListener("change", function(){ if (!$("edWrap").hidden) document.body.classList.toggle("sheet-open", !wide.matches); });

  $("mtabs").addEventListener("click", function(e){
    var b = e.target.closest("[data-cat]"); if (!b || b.dataset.cat === view.cat) return;
    leaveEdit(function(){ dropBlank(); catGo(b); });
  });
  function catGo(b){
    view.cat = b.dataset.cat; view.q = ""; view.vf = "all"; $("aq").value = ""; syncVf(); armedDel = null;
    openV = openM = openA = null;
    LS.set("sc-admin-cat", view.cat); render("lr");
    /* 11-16: 메뉴 탭이 맨 위 바 밑으로 숨어 있으면 바로 밑에 보이게 */
    requestAnimationFrame(function(){
      var bar = document.querySelector(".abar"), top = bar ? bar.getBoundingClientRect().bottom : 0, r = $("mrow").getBoundingClientRect();
      if (r.top < top + 4) { try { window.scrollBy({ top: r.top - top - 12, behavior: "smooth" }); } catch (er) { window.scrollBy(0, r.top - top - 12); } }
    });
  }
  var aqSig = "";
  $("aq").addEventListener("input", function(){ view.q = this.value.trim(); var sg = view.cat === RID ? "" : shown().map(function(x){ return x.i; }).join(","); render(sg !== aqSig); aqSig = sg; });   /* #105 검색 결과가 바뀔 때만 M10 */
  $("asort").addEventListener("change", function(){ view.sort = this.value; render(true); });
  /* #88 [+ 강의 추가] 자리: 넓을 때(편집 칸 닫힘 · 981px 이상) = 메뉴 탭 줄 오른쪽 끝, 좁을 때 = 공개 고르기 줄 오른쪽 */
  function placeAdd(){
    var btn = $("addVideo"), wideL = window.innerWidth > 980 && !$("app").classList.contains("is-edit");
    /* #457 ④ PC(1280~) 편집 칸이 닫힌 목록 = 머리 카드(제목 · 메뉴 탭 | 공개 거르기 숫자 카드) + 검색 · 정렬 · [+ 강의 추가] 줄 + 세로 카드 4열 */
    var heroL = window.innerWidth >= 1280 && !$("app").classList.contains("is-edit"), tools = document.querySelector("#app .tools"), vf = $("vfilter");
    $("app").classList.toggle("hero-l", heroL);
    $("app").classList.toggle("cat-r", view.cat === RID);
    if (heroL){ if (vf.parentNode !== $("cHero")) $("cHero").appendChild(vf); }
    else if (tools && vf.parentNode !== tools) tools.insertBefore(vf, $("rnote"));
    var to = heroL ? tools : wideL ? $("mrow") : tools;
    if (to && (btn.parentNode !== to || (heroL && btn.nextSibling))) to.appendChild(btn);
    $("app").classList.toggle("wide-l", wideL);
    stkPlace();
    /* 휴대폰 정렬 칸(120px): 짧은 이름 */
    var sm = window.innerWidth <= 640, L = sm ? ["최신순", "오래된순", "제목순", "자료 많은순"] : ["최신 업로드순", "오래된 업로드순", "제목 가나다순", "자료 많은순"];
    Array.prototype.forEach.call($("asort").options, function(o, i){ if (L[i] && o.textContent !== L[i]) o.textContent = L[i]; });
  }
  window.addEventListener("resize", function(){ placeAdd(); });
  /* #472 편집 칸이 열린 PC · 태블릿(981~): 메뉴 탭 줄 + 공개 거르기 · [+ 강의 추가] · 검색 · 정렬 묶음을 한 상자(#cStk)에 모아 맨 위 바 아래에 고정.
     닫히면 원래 자리로. 붙는 순간은 IntersectionObserver(스크롤마다 계산 안 함) → .stuck = 아래 1px 선 + 옅은 그림자 0.2초 */
  var STK = { io: null, top: -1, t: 0, go: false };
  function stkPlace(){
    var app = $("app"), on = app.classList.contains("is-edit") && window.innerWidth > 980, mrow = $("mrow"), tools = document.querySelector("#app .tools"), lr = document.querySelector("#app .list-row");
    if (!mrow || !tools || !lr) return;
    var stk = $("cStk");
    /* 편집 칸이 열리는 움직임(#464 0.5초) 동안은 옮기지 않음 — 그 사이 배치를 다시 계산하면 끊겨서. 다 열린 뒤 같은 자리로 옮김 */
    if (on && !(stk && mrow.parentNode === stk) && !STK.go){ clearTimeout(STK.t); STK.t = setTimeout(function(){ STK.go = true; try { stkPlace(); } finally { STK.go = false; } }, 600); return; }
    if (!on) clearTimeout(STK.t);
    if (on){
      if (!stk){ stk = document.createElement("div"); stk.id = "cStk"; stk.className = "cstk"; }
      if (stk.parentNode !== lr.parentNode || stk.previousElementSibling !== lr) lr.parentNode.insertBefore(stk, lr.nextSibling);
      if (mrow.parentNode !== stk) stk.insertBefore(mrow, stk.firstChild);
      if (tools.parentNode !== stk) stk.appendChild(tools);
      stkWatch();
    } else if (stk){
      if (mrow.parentNode !== $("cHero")) $("cHero").appendChild(mrow);
      if (tools.parentNode !== lr.parentNode || tools.previousElementSibling !== lr) lr.parentNode.insertBefore(tools, lr.nextSibling);
      if (STK.io){ STK.io.disconnect(); STK.io = null; STK.top = -1; }
      stk.classList.remove("stuck"); stk.remove();
    }
  }
  function stkWatch(){
    var stk = $("cStk"), top = parseFloat($("app").style.getPropertyValue("--stkTop")) || 88;
    if (!stk || !window.IntersectionObserver || (STK.io && STK.top === top)) return;
    if (STK.io) STK.io.disconnect();
    STK.top = top;
    STK.io = new IntersectionObserver(function(es){ es.forEach(function(e){ stk.classList.toggle("stuck", e.intersectionRatio < 1 && e.boundingClientRect.top < top + 26); }); }, { rootMargin: "-" + (top + 25) + "px 0px 0px 0px", threshold: [1] });
    STK.io.observe(stk);
  }
  function syncVf(){ $("vfilter").querySelectorAll("[data-vf]").forEach(function(b){ b.setAttribute("aria-checked", b.dataset.vf === view.vf); }); }
  $("vfilter").addEventListener("click", function(e){ var b = e.target.closest("[data-vf]"); if (!b || b.dataset.vf === view.vf) return; view.vf = b.dataset.vf; syncVf(); render(true); });
  function onMove(e){
    var sel = e.target.closest("select[data-move]"); if (!sel) return;
    var v = data.videos[+sel.dataset.move]; if (!v) return;
    v.category = sel.value; markDirty(); render();
    toast(SC.catLabel(sel.value) + " 칸으로 옮겼어요. 저장하면 사이트에도 반영돼요");
  }
  $("videos").addEventListener("change", onMove);
  $("editor").addEventListener("change", onMove);
  document.addEventListener("click", function(e){
    if (!e.target.closest("#clearCond")) return;
    view.q = ""; view.vf = "all"; $("aq").value = ""; syncVf(); render(true);
  });

  /* ================= 상품연구 전략자료 (#17 · 기획 P1) ================= */
  function pad2(n){ return (n < 10 ? "0" : "") + n; }
  function ymCode(ym){ var x = String(ym || "").match(/^(\d{4})-(\d{2})$/); return x ? x[1].slice(2) + x[2] : ""; }
  function nextYm(ym){ var x = ym.split("-"), y = +x[0], m = +x[1] + 1; if (m > 12){ m = 1; y++; } return y + "-" + pad2(m); }
  function newAgeId(m){
    var id; do { id = "a" + Math.random().toString(36).slice(2, 7); } while ((m.ages || []).some(function(a){ return a.id === id; }));
    return id;
  }
  function rSorted(){
    return rdata.months.map(function(m, i){ return { m:m, i:i }; })
      .sort(function(a, b){ return String(b.m.ym).localeCompare(String(a.m.ym)) || a.i - b.i; });
  }
  function rShown(){
    return rSorted().filter(function(x){
      if (x.m === openM && x.m._new) return true;
      return view.vf === "all" || (view.vf === "pub") === (x.m.visible !== false);
    });
  }
  function isDupYm(m){ return rdata.months.some(function(o){ return o !== m && o.ym === m.ym; }); }
  function missCount(files){ return SC.flatFiles(files).filter(function(f){ return !SC.download(f.link, f.type).url; }).length + files.filter(function(f){ return SC.isFolder(f) && /^(private|api|key|nokey|error)$/.test(f._st || ""); }).length; }
  function rImg(path, cls, at){
    var up = SC.upPic(path);   /* #187 직접 올린 그림이 있으면 그 그림, 없으면 자동 썸네일(#162 — 예전 그림은 쓰지 않음) */
    if (up) return '<img src="' + esc(pendingImgs[up] || up) + '" alt=""' + (cls ? '' : ' loading="lazy"') + ' style="width:100%;height:100%;object-fit:cover;display:block">';
    if (at) return SC.autoThumb(at);
    return '<img src="' + esc(pendingImgs[path] || path || "assets/research-default.png") + '" alt=""' + (path ? '' : ' class="dflt"') + (cls ? '' : ' loading="lazy"') + '>';
  }
  function rAt(o){ for (var i = 0; i < rdata.months.length; i++){ var m = rdata.months[i]; if (m === o) return SC.athMonth(m); if (m.ages.indexOf(o) >= 0) return SC.athAge(m, o); } return null; }
  function rSwitch(on, attrs, label){
    return '<button type="button" class="vs" role="switch" aria-checked="' + on + '" ' + attrs + ' aria-label="' + label + '">' +
      '<span class="vs-track"><span class="vs-knob"></span></span><span class="vs-t">' + (on ? "공개" : "비공개") + '</span></button>';
  }
  function rSeg(act, attrs, val, on, label, icon){
    return '<button type="button" class="seg rp" role="radio" aria-checked="' + on + '" data-act="' + act + '" ' + attrs + ' data-val="' + val + '">' + icon + esc(label) + '</button>';
  }
  function rItemHtml(m, i){
    var ed = m === openM, pub = m.visible !== false, at = 'data-m="' + i + '"';
    var nf = 0, miss = 0; m.ages.forEach(function(a){ nf += SC.flatFiles(a.files).length; miss += missCount(a.files); });
    var t = m.title.trim();
    return '<li class="vitem lrow ritem' + (ed ? " editing" : "") + (pub ? "" : " off") + '" data-m="' + i + '" data-vis="' + pub + '">' +
      '<div class="vrow" data-act="redit" ' + at + '>' +
        '<div class="vthumb rthumb dim" data-athp="' + i + '">' + rImg(m.thumb, "", SC.athMonth(m)) + '</div>' +
        '<div class="vtext"><h3 class="dim vtitle' + (t ? "" : " untitled") + '">' + esc(t || "제목 없음") + '</h3><div class="mm">' +
          (m._new ? '<span class="new">새 달 · 아직 저장 전</span>' : '') +
          '<span>연령 ' + m.ages.length + '개</span>' + (nf ? '<span class="fl">자료 ' + nf + '개</span>' : '<span>자료 없음</span>') +
          (miss ? '<span class="miss">링크 없음 ' + miss + '</span>' : '') + '</div>' +
          statLine(m._oym ? cstOf("r:" + ymCode(m._oym), true) : { views: 0, downs: 0 }, true) +
          whoLine(m._oym ? (Audit.rowWho("r:" + ymCode(m._oym), true) || '<span class="am-who">업로드</span>') : '<span class="am-who">아직 저장 전</span>') + '</div>' +
        '<div class="lac">' + lsw(pub, 'data-act="rvis" ' + at) + edBtn(ed, 'data-act="redit" ' + at) + '</div>' +
      '</div></li>';
  }
  /* #187 썸네일 칸 = 왼쪽 [눌러서 올리기 · 또는 끌어다 놓기](올린 뒤엔 [다른 이미지로 바꾸기] [썸네일 지우기]) + 오른쪽 '지금 보이는 모습'
     (올린 그림이 있으면 그 그림, 없으면 자동 썸네일 — 첫째 줄 연월 · 연령대 / 둘째 줄 제목 / 책임위원) */
  /* #228 ① · #230 썸네일 칸(월 · 연령 같은 모양) = 그림 240px(16:9 · 모서리 14) + 오른쪽 세로로 [다른 이미지로 바꾸기] [썸네일 지우기]
     올린 그림이 없으면 그림 자리에 자동 썸네일(첫째 줄 연월 · 연령대 / 둘째 줄 제목 / 책임위원). 그림 · 버튼 칸에 끌어다 놓아도 올라감 */
  function thumbField(o, attrs, ai){
    var up = SC.upPic(o.thumb), src = up ? (pendingImgs[up] || up) : "";
    return '<div class="th-row2 th-drop-zone" ' + attrs + '>' + (up
        ? '<div class="th-auto th-pic th-img"><img src="' + esc(src) + '" alt="올린 썸네일"></div>'
        : '<div class="th-auto th-img" data-athn' + (ai != null ? ' data-ai="' + ai + '"' : '') + ' role="img" aria-label="자동 썸네일">' + (rAt(o) ? SC.autoThumb(rAt(o)) : '') + '</div>') +
      '<div class="th-btns2"><button type="button" class="btn-soft rp press" data-act="rthPick" ' + attrs + '>' + IC.upload + '다른 이미지로 바꾸기</button>' +
        '<button type="button" class="btn-line rp press" data-act="rthDel" ' + attrs + (up ? '' : ' disabled title="올린 이미지가 없어요 — 지금은 자동 썸네일이에요"') + '>썸네일 지우기</button></div></div>';
  }
  function prevMonth(m){
    var best = null;
    rdata.months.forEach(function(o){ if (o !== m && o.ym < m.ym && o.ages.length && (!best || o.ym > best.ym)) best = o; });
    return best;
  }
  /* #149 월 편집 칸 = 1 연월 → 2 제목(+ 책임위원) → 3 썸네일 → 4 연령. 연령을 고치거나 더할 땐 같은 칸 안 '연령' 화면으로 넘어감 */
  var stepDir = "", ageSnap = null, IC_BK = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>';
  /* #167 항목 설명 글 = 한 문장 한 줄(문장 끝에서 줄바꿈) */
  function brSent(h){ return String(h).replace(/([.!?])\s+(?=[^\s<])/g, "$1<br>"); }
  function rsec(n, name, help, inner, extra){ return fsec(n, name, brSent(help), inner, extra); }
  /* #224 · #222 월 · 연령 칸 = 한 줄: 왼쪽 150px 번호 상자 + 칸 이름 / 오른쪽 입력 + 그 밑 도움말(13px · 줄 높이 1.6 · 8px). help = 문자열(문장마다 줄바꿈) 또는 줄 배열 */
  function rrow(n, name, help, inner, extra, full){
    var h = Array.isArray(help) ? help.map(function(x){ return '<span class="hl">' + x + '</span>'; }).join("") : (help ? brSent(help) : "");
    return '<section class="fs fs2' + (full ? ' fs-full' : '') + '"><div class="flb"><span class="n"><em>' + n + '</em><span class="nm">' + name + '</span></span>' + (extra || '') + '</div>' +
      '<div class="fc">' + inner + (h ? '<p class="hp2">' + h + '</p>' : '') + '</div></section>';
  }
  function monthBody(m, mi){
    if (openA && m.ages.indexOf(openA) > -1) return ageStep(m, mi, openA);
    m.ages = SC.sortAges(m.ages);   /* #182 늘 적은 나이부터 */
    var at = 'data-m="' + mi + '"', pub = m.visible !== false, dup = isDupYm(m), code = ymCode(m.ym);
    var y = +(m.ym.split("-")[0]) || new Date().getFullYear(), mo = +(m.ym.split("-")[1]) || 1, y0 = new Date().getFullYear();
    var years = []; for (var k = Math.min(y, 2024); k <= Math.max(y, y0 + 1); k++) years.push(k);
    var saved = !m._new && !dirtyMonth(m), wt = m._oym ? "r:" + ymCode(m._oym) : "", back = stepDir === "back"; stepDir = "";
    return '<div class="mstep' + (back ? " back" : "") + '">' +
      /* #224 ① 공개 설정(머리의 공개 스위치 대신) ② 연월 ③ 제목 ④ 책임위원 ⑤ 썸네일 ⑥ 연령 */
      rrow(1, "공개 설정", "",
        '<div class="segs" role="radiogroup" aria-label="공개 설정">' + rSeg("rmvisSet", at, "1", pub, "공개", IC.eye) + rSeg("rmvisSet", at, "0", !pub, "비공개", IC.lock) + '</div>') +
      rrow(2, "연월", "자동으로 썸네일이 만들어져요!",   /* #232 */
        '<div class="ym' + (dup ? " dup" : "") + '" role="group" aria-label="연월">' +
          '<label class="asel"><select id="rm' + mi + 'y" ' + at + ' data-rym="y" aria-label="년">' + years.map(function(k){ return '<option value="' + k + '"' + (k === y ? " selected" : "") + '>' + k + '년</option>'; }).join("") + '</select>' + IC.down + '</label>' +
          '<label class="asel"><select id="rm' + mi + 'mo" ' + at + ' data-rym="m" aria-label="월">' + [1,2,3,4,5,6,7,8,9,10,11,12].map(function(k){ return '<option value="' + k + '"' + (k === mo ? " selected" : "") + '>' + k + '월</option>'; }).join("") + '</select>' + IC.down + '</label>' +
        '</div>' + (dup ? '<span class="pill bad ym-err" role="alert">이미 등록된 달이에요. 다른 달을 골라 주세요.</span>' : '')) +
      rrow(3, "제목", "자동으로 썸네일이 만들어져요!",
        '<input type="text" id="rm' + mi + 'title" class="ip" ' + at + ' data-rk="title" value="' + esc(m.title) + '" placeholder="예) 비급여통합치료비 상품연구 전략자료 모음" autocomplete="off" aria-label="제목">') +
      rrow(4, '책임위원 <span class="opt">(선택)</span>', "썸네일 아래쪽과 사이트 카드에 나와요.",
        '<input type="text" id="rm' + mi + 'by" class="ip" ' + at + ' data-rk="by" value="' + esc(m.by || "") + '" placeholder="예) 홍길동" autocomplete="off" maxlength="20" aria-label="책임위원">') +
      rrow(5, "썸네일", ["이미지 사이즈 16:9(1280x720)"], thumbField(m, at)) +
      /* #228 ⑥ 연령: 제목 줄 오른쪽 = 정렬 안내 · 목록(없으면 점선 빈 칸) · [+ 연령 추가] */
      rrow(6, '연령 <b class="fn">' + m.ages.length + '</b>', "",
        (m.ages.length ? '<ul class="ages">' + m.ages.map(function(a, ai){ return ageHtml(m, mi, a, ai); }).join("") + '</ul>'
          : '<p class="ages-empty"><b>아직 연령이 없어요</b><span>아래 [+ 연령 추가]로 이 달 연령을 하나씩 넣어 주세요.</span></p>') +
        '<button type="button" class="add rp" data-act="raddAge" ' + at + '>' + IC.plus + '연령 추가</button>',
        '<span class="ag-note">연령은 적은 나이부터 자동으로 정렬돼요. 사이트 목록도 같은 순서예요.</span>', true) +
      /* #228 · #229 맨 아래: '사이트에서 보기'(새 달 · 저장 전은 회색) · [🕒 수정 기록 N] [월 삭제] → 그 밑 '업로드 · 마지막 수정' 줄 */
      '<div class="ed-end m-end"><div class="ftr">' + (pub && code && saved ? '<a class="lk rp" href="research/' + code + '/" target="_blank" rel="noopener">' + NEWWIN + '사이트에서 보기</a>'
          : '<span class="lk off" aria-disabled="true" title="' + (m._new ? "저장하면 볼 수 있어요" : "사이트에 공개된 저장된 달만 볼 수 있어요") + '">' + NEWWIN + '사이트에서 보기</span>') +
        '<span class="ftr-r">' + Audit.logBtn(wt, true, m.title || SC.ymLabel(m.ym)) + '<button type="button" class="lk dg rp" data-act="rdel" ' + at + '>' + IC.del + '월 삭제</button></span></div>' +
        Audit.metaLine(wt, true) + '</div></div>';
  }
  function ageStep(m, mi, a){
    var ai = m.ages.indexOf(a), at = 'data-m="' + mi + '" data-a="' + ai + '"', idp = "r" + mi + "a" + ai, pub = a.visible !== false, isN = !!a._new;
    var lab = SC.ymLabel(m.ym) || m.title || "이 달", code = ymCode(m.ym), saved = !m._new && !dirtyMonth(m), cin = stepDir === "in"; stepDir = "";
    /* #184 · #185 연령 화면: 편집 칸 머리 = 연령 제목 + 단계 줄(renderEditor) · 내용 맨 위 '‹ 뒤로가기' */
    return '<div class="astep' + (cin ? " as-in" : "") + '" data-ai="' + ai + '">' +
      /* #222 · #223 도움말은 입력 밑, 연령대 · 제목 = '자동으로 썸네일이 만들어져요!', 책임위원 · 공개 = 도움말 없음 */
      rrow(1, '연령대 <span class="opt">(선택)</span>', "자동으로 썸네일이 만들어져요! 비워 두면 썸네일 · 목록에 제목만 크게 나와요.",   /* #305 필수 → 선택 */
        '<input type="text" id="' + idp + 'band" class="ip" ' + at + ' data-rk="band" value="' + esc(a.band || "") + '" placeholder="예) 40대 · 60세 이상 · 30~40대" autocomplete="off" maxlength="20" aria-label="연령대">') +
      rrow(2, '제목 <span class="req" aria-label="필수">*</span>', "자동으로 썸네일이 만들어져요!",
        '<input type="text" id="' + idp + 'title" class="ip" ' + at + ' data-rk="title" value="' + esc(a.title) + '" placeholder="예) 비급여통합치료비" autocomplete="off" aria-label="제목">') +
      rrow(3, '책임위원 <span class="opt">(선택)</span>', "",
        '<input type="text" id="' + idp + 'by" class="ip" ' + at + ' data-rk="by" value="' + esc(a.by || "") + '" placeholder="예) 홍길동" autocomplete="off" maxlength="20" aria-label="책임위원">') +
      rrow(4, "썸네일", ["이미지 사이즈 16:9(1280x720)"], thumbField(a, at, ai)) +
      rrow(5, '교육자료 <b class="fn">' + SC.flatFiles(a.files).length + '</b>', ["① 드라이브에서 파일 우클릭 → 공유", "② ‘링크가 있는 모든 사용자’", "③ 링크 복사"],
        /* #304 맨 위 한 줄: 링크 붙여 넣기 + [넣기] — 파일 링크 = 그 파일 하나, 폴더 링크 = 폴더 안 파일 모두 */
        '<div class="fpin"><input type="url" id="' + idp + 'pin" class="ip mono" ' + at + ' data-rpin placeholder="드라이브 파일 · 폴더 링크를 붙여 넣으세요" aria-label="드라이브 파일 · 폴더 링크" autocomplete="off">' +
          '<button type="button" class="btn-soft rp press" data-act="rpaste" ' + at + '>' + IC.plus + '넣기</button></div>' +
        '<p class="fpin-h">파일 링크는 그 파일 하나, 폴더 링크는 폴더 안 파일이 모두 들어가요. 폴더 이름도 자료실에 그대로 보여요(폴더 안 폴더는 따로 묶여서 · 기본 포함).</p>' +
        '<div class="fsort">' + filesHtml(a.files, at, idp, "rfdel", m._oym ? "rf:" + ymCode(m._oym) + "/" + a.id : "", savedKeys("r", m._oym, a.id)) + '</div>' +
        '', HOWTO_BTN) +
      rrow(6, "공개 설정", "",
        '<div class="segs" role="radiogroup" aria-label="공개 설정">' + rSeg("ravisSet", at, "1", pub, "공개", IC.eye) + rSeg("ravisSet", at, "0", !pub, "비공개", IC.lock) + '</div>' +
        (isN ? '' : '<div class="as-del">' + (pub && saved && m.visible !== false ? '<a class="site-link rp" href="research/' + code + '/' + esc(a.id) + '/" target="_blank" rel="noopener">사이트에서 보기 ↗</a>' : '<span></span>') +
          delAsk(armedDel === a, "이 연령과 자료가 지워져요. 정말 삭제할까요?", 'data-act="radelYes" ' + at, 'data-act="delNo"', 'data-act="radel" ' + at, "연령 삭제") + '</div>')) +
      /* #183 맨 아래 = 상태 글자 + [되돌리기] [연령 저장] — 바뀐 게 없으면 꺼짐(ageFoot) */
      '<div class="as-foot" id="asFoot"><span class="as-st" id="asSt"></span><span class="sp"></span>' +
        '<button type="button" class="bb g rp" id="asUndo" data-act="rageUndo" ' + at + '>되돌리기</button>' +
        '<button type="button" class="bb p rp" id="asSave" data-act="rageSave" ' + at + '>연령 저장</button></div>' +
    '</div>';
  }
  function ageEdited(a){ return ageSnap != null && JSON.stringify(a) !== ageSnap; }
  function ageRestore(m, a){
    if (a._new){ var k = m.ages.indexOf(a); if (k > -1) m.ages.splice(k, 1); }
    else if (ageSnap){ var o = JSON.parse(ageSnap); Object.keys(a).forEach(function(k){ delete a[k]; }); Object.keys(o).forEach(function(k){ a[k] = o[k]; }); }
  }
  function ageLeave(){ ageSnap = null; openA = null; armedDel = null; stepDir = "back"; markDirty(); render(); var ed = $("edBody"); if (ed) ed.scrollTop = 0; }
  function ageOpen(a){ ageSnap = JSON.stringify(a); openA = a; armedDel = null; stepDir = "in"; render(); edTop(); }
  /* #183 연령 화면에 들어가면 늘 맨 위(뒤로가기가 보이게): 시트는 안쪽 스크롤 0, 넓은 화면은 편집 칸 맨 위를 바 밑으로 */
  function edTop(){
    var ed = $("edBody"); if (ed) ed.scrollTop = 0;
    var w = $("edWrap"); if (!w || !wide.matches) return;
    var bar = document.querySelector(".abar"), t = bar ? bar.getBoundingClientRect().bottom : 0, r = w.getBoundingClientRect();
    if (Math.abs(r.top - t - 24) > 2) window.scrollBy({ top: r.top - t - 24, behavior: REDUCE ? "auto" : "smooth" });
  }
  /* #183 바뀐 칸 수(들어올 때 값과 비교): 연령대 · 제목 · 책임위원 · 공개 · 자료 줄마다 */
  function ageChanges(a){
    if (ageSnap == null) return 0; var o = JSON.parse(ageSnap), n = 0;
    ["band", "title", "by", "thumb"].forEach(function(k){ if (String(a[k] || "").trim() !== String(o[k] || "").trim()) n++; });
    if ((a.visible !== false) !== (o.visible !== false)) n++;
    var fa = a.files || [], fo = o.files || [], k = Math.max(fa.length, fo.length);
    for (var i = 0; i < k; i++){ var x = fa[i], y = fo[i]; if (!x || !y || fSig(x) !== fSig(y)) n++; }
    return n;
  }
  function ageFoot(){
    var st = $("asSt"), un = $("asUndo"), sv = $("asSave"); if (!st || !openA) return;
    var n = ageChanges(openA), full = !!String(openA.title || "").trim();   /* #305 연령대는 선택 */
    st.innerHTML = n ? '<i class="dt" aria-hidden="true"></i>저장하지 않은 변경 ' + n + '개' : '바뀐 내용이 없어요';
    st.classList.toggle("on", !!n);
    un.disabled = !n; sv.disabled = !n || saving || (!!openA._new && !full);
  }
  /* 저장된 상태에도 있는 달인지(사이트에서 보기 링크용) */
  function dirtyMonth(m){
    try { var S = JSON.parse(baseline).r.months; return !S.some(function(o){ return o.ym === m.ym && o.visible !== false; }); } catch(e){ return true; }
  }
  function ageHtml(m, mi, a, ai){
    var pub = a.visible !== false, at = 'data-m="' + mi + '" data-a="' + ai + '"', miss = missCount(a.files), t = SC.ageName(a);
    var hi = ageHi && ageHi.id === a.id ? Date.now() - ageHi.t : -1, hc = hi < 0 || hi > 2500 ? "" : " anew" + (hi > 1800 ? " anew-out" : "");
    return '<li class="aitem' + hc + '" data-vis="' + pub + '" data-aid="' + esc(a.id) + '"><div class="arow" data-act="rage" ' + at + '>' +
      '<div class="vthumb rthumb athumb dim" data-athp="' + mi + '-' + ai + '">' + rImg(a.thumb, "", SC.athAge(m, a)) + '</div>' +
      '<div class="vtext"><h3 class="dim' + (t ? "" : " untitled") + '">' + esc(t || "제목 없음") + '</h3><div class="badges">' +
        '<span class="bdg priv">비공개</span><span class="bdg files dim">자료 ' + SC.flatFiles(a.files).length + '개</span>' +
        (miss ? '<span class="bdg miss dim">링크 없음 ' + miss + '</span>' : '') + (m._oym ? Audit.rowWho("r:" + ymCode(m._oym) + "/" + a.id) : '') + '</div></div>' +
      rSwitch(pub, 'data-act="ravis" ' + at, "사이트에 공개") +
      '<button type="button" class="vexp aged" data-act="rage" ' + at + ' aria-label="이 연령 고치기">' + IC.pen + '<span>편집</span></button></div></li>';
  }
  function rObj(el){
    var m = rdata.months[+el.dataset.m]; if (!m) return null;
    return el.dataset.a != null ? m.ages[+el.dataset.a] || null : m;
  }
  /* 썸네일: 가운데를 16:9로 자르고 1280px 이하 · 300KB 이하 JPG로 줄임 */
  function shrinkImg(file){
    return new Promise(function(res, rej){
      if (!file || !/^image\//.test(file.type)) return rej(new Error("type"));
      var url = URL.createObjectURL(file), img = new Image();
      img.onload = function(){
        URL.revokeObjectURL(url);
        var sw = img.naturalWidth, sh = img.naturalHeight, cw = sw, ch = Math.round(sw * 9 / 16);
        if (ch > sh){ ch = sh; cw = Math.round(sh * 16 / 9); }
        var sx = Math.round((sw - cw) / 2), sy = Math.round((sh - ch) / 2), W = Math.min(1280, cw), out = "", q = 0.86;
        for (var tries = 0; tries < 8; tries++){
          var H = Math.round(W * 9 / 16), c = document.createElement("canvas"); c.width = W; c.height = H;
          var g = c.getContext("2d"); g.fillStyle = "#FFFFFF"; g.fillRect(0, 0, W, H);
          g.imageSmoothingQuality = "high"; g.drawImage(img, sx, sy, cw, ch, 0, 0, W, H);
          out = c.toDataURL("image/jpeg", q);
          if ((out.length - 23) * 0.75 <= 300 * 1024) break;
          if (q > 0.62) q -= 0.08; else W = Math.round(W * 0.85);
        }
        res(out);
      };
      img.onerror = function(){ URL.revokeObjectURL(url); rej(new Error("load")); };
      img.src = url;
    });
  }
  var thTarget = null;
  function setThumb(o, file){
    if (!o) return;
    shrinkImg(file).then(function(du){
      var m = rdata.months.filter(function(x){ return x === o || x.ages.indexOf(o) > -1; })[0];
      var path = "assets/research/u-" + (ymCode(m && m.ym) || "r") + "-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5) + ".jpg";
      pendingImgs[path] = du; o.thumb = path; markDirty(); render();
      toast("썸네일을 넣었어요. 저장하면 사이트에 반영돼요");
    }).catch(function(){ toast("이미지를 읽지 못했어요. JPG나 PNG 파일로 올려 주세요"); });
  }
  $("thFile").addEventListener("change", function(){ var f = this.files && this.files[0]; this.value = ""; if (f) setThumb(thTarget, f); });
  $("editor").addEventListener("dragover", function(e){ var z = e.target.closest(".th-drop-zone"); if (!z) return; e.preventDefault(); z.classList.add("over"); });
  $("editor").addEventListener("dragleave", function(e){ var z = e.target.closest(".th-drop-zone"); if (z) z.classList.remove("over"); });
  $("editor").addEventListener("drop", function(e){
    var z = e.target.closest(".th-drop-zone"); if (!z) return; e.preventDefault(); z.classList.remove("over");
    var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]; if (f) setThumb(rObj(z), f);
  });
  function addMonth(){
    var now = new Date(), ym = now.getFullYear() + "-" + pad2(now.getMonth() + 1), used = {};
    rdata.months.forEach(function(m){ used[m.ym] = true; });
    var latest = rdata.months.map(function(m){ return m.ym; }).sort().pop();
    if (latest && latest >= ym) ym = nextYm(latest);
    while (used[ym]) ym = nextYm(ym);
    var m = { ym: ym, title: "", thumb: "", visible: true, ages: [], _new: true };
    rdata.months.push(m); openM = m; openA = null; armedDel = null; view.vf = "all"; syncVf(); render(true);
    var el = $("rm" + (rdata.months.length - 1) + "title"); if (el) el.focus();
  }
  /* #485 ② 연령 설정 버튼 — 편집 칸 안에서 ⑥ 연령 줄 제목이 머리 바로 아래 24에 오도록 0.52초(--ez) 스크롤(이미 보이면 그대로) →
     ⑥ 묶음 둘레 2px 강조색 + 옅은 바탕(바깥 위아래 12 · 좌우 14 · 둥근 16) 0.84초 → 0.56초에 사라짐. 연령이 없으면 [+ 연령 추가]에 초점 */
  function ageJump(){
    var body = $("edBody"), head = document.querySelector("#editor .ed-head"), sec = null;
    Array.prototype.forEach.call(body.querySelectorAll(".fs .flb .n em"), function(e){ if (!sec && e.textContent.trim() === "6") sec = e.closest(".fs"); });
    if (!sec) return;
    var sc = sec.parentElement; while (sc && sc !== document.body && !(/(auto|scroll)/.test(getComputedStyle(sc).overflowY) && sc.scrollHeight > sc.clientHeight + 1)) sc = sc.parentElement;
    var inner = !!sc && sc !== document.body; if (inner) body = sc;
    var topLine = (inner ? Math.max(body.getBoundingClientRect().top, head.getBoundingClientRect().bottom) : Math.max(0, head.getBoundingClientRect().bottom)) + 24, r = sec.getBoundingClientRect();
    var vis = r.top >= topLine - 4 && r.bottom <= (inner ? body.getBoundingClientRect().bottom : innerHeight);
    var dy = vis ? 0 : r.top - topLine, rm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    function done(){
      var add = sec.querySelector('[data-act="raddAge"]'), has = sec.querySelector(".ages");
      if (!has && add){ try { add.focus({ preventScroll: true, focusVisible: true }); } catch (er) { add.focus(); } }
      var hl = document.createElement("i"); hl.className = "age-hl"; hl.setAttribute("aria-hidden", "true"); sec.appendChild(hl);
      if (rm || !hl.animate){ setTimeout(function(){ hl.remove(); }, 1400); return; }
      hl.animate([{ opacity: 0 }, { opacity: 1, offset: .12 }, { opacity: 1, offset: .6 }, { opacity: 0 }], { duration: 1400, easing: "linear" }).onfinish = function(){ hl.remove(); };
    }
    if (!dy || rm){ if (dy) { if (inner) body.scrollTop += dy; else scrollBy(0, dy); } done(); return; }
    var E2 = function(t){ return SC.EZ_IN ? 1 - Math.pow(1 - t, 4) : t; }, s0 = inner ? body.scrollTop : scrollY, t0 = performance.now();
    (function step(t){ var k = Math.min(1, (t - t0) / 520), y = s0 + dy * E2(k); if (inner) body.scrollTop = y; else scrollTo(0, y); if (k < 1) requestAnimationFrame(step); else done(); })(t0);
  }
  function rClick(b, e){
    var act = b.dataset.act, m = rdata.months[+b.dataset.m], a = m && b.dataset.a != null ? m.ages[+b.dataset.a] : null;
    if (!m) return;
    if (act === "rmvisSet"){ var nv = b.dataset.val === "1"; if ((m.visible !== false) !== nv){ m.visible = nv; markDirty(); render(); } return; }   /* #224 월 ① 공개 설정 */
    if (act === "redit"){
      if (b.classList.contains("vrow") && (e.target.closest("button") || e.target.closest("a"))) return;
      if (openM === m){ closeEditor(); return; }
      var mk = m._oym, mf = m._new ? m : null;
      leaveEdit(function(){ dropBlank();
        openM = mf || rdata.months.filter(function(x){ return mk && x._oym === mk; })[0] || null; openV = null; openA = null; armedDel = null; render(); });
      return;
    }
    if (act === "rage"){
      if (b.classList.contains("arow") && (e.target.closest("button") || e.target.closest("a"))) return;
      ageOpen(a);
      return;
    }
    if (act === "rvis"){ quickVis(m, true); return; }
    if (act === "rvisSet"){ var nv = b.dataset.val === "1"; if (m.visible !== nv){ m.visible = nv; markDirty(); render(); } return; }
    if (act === "ravis"){ a.visible = a.visible === false; markDirty(); render(); return; }
    if (act === "ravisSet"){ var na = b.dataset.val === "1"; if (a.visible !== na){ a.visible = na; markDirty(); render(); } return; }
    if (act === "ageJump"){ ageJump(); return; }
    if (act === "raddAge"){   /* #149 같은 편집 칸 안 '연령 추가' 화면으로(오른쪽에서 밀려 들어옴) */
      var na2 = { id: newAgeId(m), band: "", title: "", by: "", thumb: "", visible: true, files: [{ name:"", type:"", link:"", size:"", _st:"" }], _new: true };
      m.ages.push(na2); ageOpen(na2);
      var el = $("r" + b.dataset.m + "a" + (m.ages.length - 1) + "band"); if (el) el.focus({ preventScroll: true });
      return;
    }
    if (act === "rageBack"){
      if (ageEdited(a)){ Modal.ask({ title: "저장하지 않은 연령이 있어요", body: "월 정보로 돌아가면 이 연령에서 고친 내용은 지워져요.", ok: "돌아가기", onOk: function(){ ageRestore(m, a); ageLeave(); } }); return; }
      if (a._new) ageRestore(m, a);
      ageLeave(); return;
    }
    if (act === "rageCancel"){ ageRestore(m, a); ageLeave(); return; }
    if (act === "rageUndo"){   /* #183 들어올 때 값으로(새 연령이면 빈 칸) — 연령 화면은 그대로 */
      if (ageSnap){ var o0 = JSON.parse(ageSnap); Object.keys(a).forEach(function(k){ delete a[k]; }); Object.keys(o0).forEach(function(k){ a[k] = o0[k]; }); }
      markDirty(); render(); return;
    }
    if (act === "rageSave"){
      var bd = String(a.band || "").trim(), tt = String(a.title || "").trim(), ai2 = m.ages.indexOf(a);
      if (!tt){ toast("제목을 입력해 주세요"); var fe = $("r" + b.dataset.m + "a" + ai2 + "title"); if (fe) fe.focus(); return; }   /* #305 필수는 제목만 */
      var wasNew = !!a._new, oldBand = ageSnap ? String(JSON.parse(ageSnap).band || "").trim() : "", before = m.ages.slice();
      delete a._new; ageSnap = null; openA = null; armedDel = null; stepDir = "back"; markDirty(); render();
      if (wasNew || oldBand !== bd) ageFlip(before, a, wasNew);   /* #181 · #182 새 연령 · 연령대 바뀜 → 제자리로 미끄러짐 */
      save(); return;
    }
    if (act === "raddFile"){ a.files.push({ name:"", type:"", link:"", size:"", _st:"" }); markDirty(); render(); var fl = $("r" + b.dataset.m + "a" + b.dataset.a + "f" + (a.files.length - 1) + "l"); if (fl) fl.focus(); return; }
    if (act === "rfdel"){ var df = a.files[+b.dataset.f]; if (df) df._tok = null; a.files.splice(+b.dataset.f, 1); markDirty(); render(); return; }
    if (act === "rpaste"){   /* #304 링크 넣기: 폴더 링크면 폴더 카드, 아니면 파일 한 줄 */
      var pin = $("r" + b.dataset.m + "a" + b.dataset.a + "pin"), lk = pin ? pin.value.trim() : "";
      if (!lk){ if (pin) pin.focus(); toast("드라이브 파일 · 폴더 링크를 붙여 넣어 주세요"); return; }
      var nf;
      if (SC.isFolderLink(lk)){ nf = newFolder(lk); a.files.push(nf); markDirty(); fetchFolder(nf); }
      else { nf = { name:"", type:"", link: lk, size:"", _st:"" }; a.files.push(nf); markDirty(); render(); fetchFile(nf); }
      var pin2 = $("r" + b.dataset.m + "a" + b.dataset.a + "pin"); if (pin2){ pin2.value = ""; pin2.focus(); }
      return;
    }
    if (act === "rfold"){ var ff = a.files[+b.dataset.f]; if (ff && SC.isFolder(ff)) fetchFolder(ff); return; }
    if (act === "rfoff"){
      var fo = a.files[+b.dataset.f]; if (!fo) return;
      var lst = +b.dataset.sb < 0 ? fo.items : (fo.subs[+b.dataset.sb] || {}).items, x = lst && lst[+b.dataset.it]; if (!x) return;
      x.off = !x.off; fo.size = folderSize(fo); markDirty(); render(); return;
    }
    if (act === "rfsub"){ var fs2 = a.files[+b.dataset.f], sb = fs2 && fs2.subs[+b.dataset.sb]; if (!sb) return; sb.on = !sb.on; fs2.size = folderSize(fs2); markDirty(); render(); return; }
    if (act === "rthPick"){ thTarget = rObj(b); $("thFile").click(); return; }
    if (act === "rthDel"){ var o = rObj(b); if (o){ o.thumb = ""; markDirty(); render(); toast("썸네일을 지웠어요. 자동 썸네일이 보여요"); } return; }
    if (act === "rcopy"){
      var pv = prevMonth(m); if (!pv) return;
      if (m._copied){ m.ages = []; m._copied = false; }
      else { m.ages = pv.ages.map(function(x){ return { id: newAgeId(m), title: x.title, by: x.by || "", thumb: x.thumb, visible: x.visible !== false, files: [] }; }); m._copied = true; }
      openA = null; markDirty(); render(); return;
    }
    if (act === "rdel"){
      if (m._new){ revert(); toast("새 달을 지웠어요"); return; }
      var mk2 = m._oym;
      Modal.ask({ title: "이 달을 삭제할까요?", body: "연령과 자료가 모두 사이트에서 바로 사라지고 되돌릴 수 없어요.", ok: "삭제", onOk: function(){ quickDel(true, mk2); } });
      return;
    }
    if (act === "radel"){ armedDel = a; render(); return; }
    if (act === "rdelYes"){
      if (m._new){ revert(); toast("새 달을 지웠어요"); return; }
      quickDel(true, m._oym); return;
    }
    if (act === "radelYes"){ m.ages.splice(m.ages.indexOf(a), 1); ageSnap = null; openA = null; armedDel = null; stepDir = "back"; markDirty(); render(); toast("연령을 뺐어요. [저장]을 해야 사이트에 반영돼요"); return; }
  }
  function byHelp(m){ var b = String(m.by || "").trim(); return brSent(b ? "비우면 월에 넣은 책임위원(" + esc(b) + ")이 나와요. 다른 사람이면 여기에 넣어 주세요." : "비우면 책임위원 줄이 안 나와요(월에도 비어 있어요). 넣으면 이 연령 썸네일에 나와요."); }
  /* #116 제목 · 책임위원을 고치면 자동 썸네일(목록 줄 · 지금 보이는 모습)이 바로 바뀜 */
  function athRefresh(mi){
    var m = rdata.months[mi]; if (!m) return;
    var put = function(sel, html){ document.querySelectorAll(sel).forEach(function(el){ el.innerHTML = html; }); };
    put('[data-athp="' + mi + '"]', SC.autoThumb(SC.athMonth(m)));
    m.ages.forEach(function(a, ai){ put('[data-athp="' + mi + '-' + ai + '"]', SC.autoThumb(SC.athAge(m, a))); });
    document.querySelectorAll("[data-athn]").forEach(function(el){
      var a = el.dataset.ai != null ? m.ages[+el.dataset.ai] : null, at = a ? SC.athAge(m, a) : el.dataset.ai != null ? null : SC.athMonth(m);
      if (at) el.innerHTML = SC.autoThumb(at);
    });
    document.querySelectorAll("[data-byhelp]").forEach(function(el){ el.innerHTML = byHelp(m); });
    var nm = document.querySelector("[data-asname]"), st = document.querySelector(".astep");
    if (nm && st){ var ag = m.ages[+st.dataset.ai]; if (ag) nm.textContent = SC.ageName(ag) || (ag._new ? "새 연령" : "제목 없음"); }
  }
  function rInput(t){
    var o = rObj(t); if (!o) return;
    if (t.dataset.rk === "by"){ o.by = t.value; markDirty(); athRefresh(+t.dataset.m); return; }
    if (t.dataset.rk === "band"){ o.band = t.value; markDirty(); athRefresh(+t.dataset.m); return; }   /* #149 연령대(직접 입력) */
    if (t.dataset.rk === "title"){
      o.title = t.value; markDirty(); setTimeout(function(){ athRefresh(+t.dataset.m); }, 0);
      var h = t.dataset.a != null ? null : document.querySelector('.ritem[data-m="' + t.dataset.m + '"] h3');
      if (h){ h.textContent = t.value.trim() || "제목 없음"; h.classList.toggle("untitled", !t.value.trim()); }
      if (t.dataset.a == null){ var mn = document.querySelector("[data-msname]"); if (mn) mn.textContent = t.value.trim() || (rObj(t)._new ? "새 달" : "제목 없음"); $("edTitle").classList.toggle("ph", !t.value.trim()); }
      else { var ah = t.closest(".aitem"); ah = ah && ah.querySelector(".arow h3"); if (ah){ ah.textContent = t.value.trim() || "제목 없음"; ah.classList.toggle("untitled", !t.value.trim()); } }
      return;
    }
    if (t.dataset.fk === "link"){
      var f = o.files[+t.dataset.f]; if (!f) return;
      f.link = t.value; markDirty();
      if (t.dataset.a != null && SC.isFolderLink(t.value)){ later(f, function(){ var lk = f.link.trim(); Object.keys(f).forEach(function(k){ delete f[k]; }); var nf = newFolder(lk); Object.keys(nf).forEach(function(k){ f[k] = nf[k]; }); markDirty(); fetchFolder(f); }, 450); return; }   /* #304 줄에 폴더 링크를 넣으면 폴더 카드로 */
      f.size = ""; f._st = ""; if (!t.value.trim()){ f.name = ""; f.type = ""; }
      var st = $("r" + t.dataset.m + "a" + t.dataset.a + "f" + t.dataset.f + "s"); if (st) st.innerHTML = fileStatus(f);
      later(f, function(){ fetchFile(f); }, 450);
    }
  }
  $("editor").addEventListener("keydown", function(e){   /* #304 링크 칸에서 Enter = [넣기] */
    if (e.key !== "Enter" || !e.target.hasAttribute("data-rpin") || e.isComposing) return;
    e.preventDefault(); var bt = e.target.parentNode.querySelector('[data-act="rpaste"]'); if (bt) bt.click();
  });
  $("editor").addEventListener("change", function(e){
    var s2 = e.target.closest("select[data-rym]"); if (!s2) return;
    var m = rdata.months[+s2.dataset.m]; if (!m) return;
    var y = $("rm" + s2.dataset.m + "y").value, mo = +$("rm" + s2.dataset.m + "mo").value;
    m.ym = y + "-" + pad2(mo); if (m._copied && !prevMonth(m)){ m.ages = []; m._copied = false; }
    markDirty(); render();
  });
  /* 저장 전에 막을 것: 제목 없음 · 같은 연월 */
  function rProblem(){
    for (var i = 0; i < rdata.months.length; i++){
      var m = rdata.months[i];
      if (!m.title.trim()) return { m:m, msg:"월 제목을 넣어 주세요 (예: 26년 11월)", focus:"rm" + i + "title" };
      if (!ymCode(m.ym)) return { m:m, msg:"연월을 골라 주세요" };
      if (isDupYm(m)) return { m:m, msg:"이미 등록된 달이에요. 다른 달을 골라 주세요." };
      for (var k = 0; k < m.ages.length; k++) if (!m.ages[k].title.trim()) return { m:m, a:m.ages[k], msg:"연령 제목을 넣어 주세요 (예: 50대)", focus:"r" + i + "a" + k + "title" };
    }
    return null;
  }

  /* ---------- 저장 바 ---------- */
  function snap(){ return JSON.stringify({ v: cleanData(), r: cleanResearch() }); }
  function markDirty(){ NOWISO = new Date().toISOString(); dirty = snap() !== baseline; updateSaveBar(); ageFoot(); }
  /* #51 저장 줄: 편집 칸 맨 아래에 붙음. 바꾼 게 없으면 줄 자체가 없음 (맨 아래 저장 바는 없앰) */
  var baseObjS = "", baseObj = null;
  function base(){ if (baseObjS !== baseline){ baseObjS = baseline; baseObj = baseline ? JSON.parse(baseline) : null; } return baseObj; }
  function filesN(a, b){
    var n = 0, k = Math.max(a.length, b.length);
    for (var i = 0; i < k; i++) if (!a[i] || !b[i] || fSig(a[i]) !== fSig(b[i]) || (!SC.isFolder(a[i]) && a[i].name !== b[i].name)) n++;
    return n;
  }
  /* 바꾼 것 개수: 칸 하나 = 1 (제목 · 소개 · 공개 · 메뉴 · 유튜브 주소 · 자료 줄마다 · 연령마다 …) */
  function changeCount(){
    var B = base(); if (!B) return 0;
    var n = 0, out = cleanData(), bs = B.v.site || {};
    ["eyebrow", "title", "desc", "notice"].forEach(function(k){ if ((bs[k] || "") !== (out.site[k] || "")) n++; });
    var old = {}, used = {}; B.v.videos.forEach(function(v){ old[v.id] = v; });
    var dv = data.videos.filter(function(v){ return v.id; });
    out.videos.forEach(function(v, i){
      var src = dv[i], o = old[src && src._oid] || old[v.id];
      if (!o){ n++; return; }
      used[o.id] = 1;
      if (o.id !== v.id) n++;
      if (o.title !== v.title) n++; if (o.description !== v.description) n++;
      if ((o.visible !== false) !== (v.visible !== false)) n++; if (SC.catOf(o) !== SC.catOf(v)) n++;
      n += filesN(o.files || [], v.files);
    });
    B.v.videos.forEach(function(o){ if (!used[o.id]) n++; });
    var oldM = {}, usedM = {}; (B.r.months || []).forEach(function(m){ oldM[m.ym] = m; });
    rSorted().forEach(function(x){
      var m = x.m, o = oldM[m._oym] || (!m._new && oldM[m.ym]);
      if (!o){ n++; return; }
      usedM[o.ym] = 1;
      if (o.ym !== m.ym) n++; if (o.title !== m.title.trim()) n++; if ((o.thumb || "") !== (m.thumb || "")) n++; if ((o.visible !== false) !== (m.visible !== false)) n++;
      var oa = {}; o.ages.forEach(function(a){ oa[a.id] = a; });
      var ord0 = o.ages.map(function(a){ return a.id; }).filter(function(id){ return m.ages.some(function(a){ return a.id === id; }); }).join(),
          ord1 = m.ages.map(function(a){ return a.id; }).filter(function(id){ return oa[id]; }).join();
      if (ord0 !== ord1) n++;
      m.ages.forEach(function(a){
        var x2 = oa[a.id]; if (!x2){ n++; return; }
        if (x2.title !== a.title.trim()) n++; if ((x2.band || "") !== String(a.band || "").trim()) n++; if ((x2.thumb || "") !== (a.thumb || "")) n++; if ((x2.visible !== false) !== (a.visible !== false)) n++;
        n += filesN(x2.files || [], cleanFiles(a.files));
      });
      o.ages.forEach(function(a){ if (!m.ages.some(function(b){ return b.id === a.id; })) n++; });
    });
    (B.r.months || []).forEach(function(o){ if (!usedM[o.ym]) n++; });
    return n || (dirty ? 1 : 0);
  }
  /* #52 편집 칸 머리: 되돌리기 · [● 저장] — 바꾼 것 있음 / 없음(✓ 저장됨) / 저장 중 / 새 강의(취소) */
  var IC_OK = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var IC_SPIN = '<svg class="spin" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.34-5.66M20 4v4.5h-4.5"/></svg>';
  function updateSaveBar(){
    var isR = view.cat === RID, obj = isR ? openM : openV, isNew = !!obj && (isR ? !!obj._new : !obj._oid);
    var sv = $("efSave"), un = $("efUndo"), st = $("efSaveT"), dt = sv.querySelector(".dt");
    if (obj){
      var noUrl = !isR && (isNew ? !obj.id || (String(obj._url || "").trim() && vBad(obj)) : vBad(obj)), has = dirty || isNew;   /* #296 이미 있는 강의도 주소 · 제목이 비면 저장 못 함 */
      un.hidden = !(has || saving); un.textContent = isNew && !isR ? "취소" : "되돌리기"; un.disabled = saving;   /* #228 ⑤ 새 달도 [되돌리기] */
      /* #227 월 편집 머리 오른쪽 상태 글자: '● 저장하지 않은 변경 N개' / 새 달 '● 새 달 · 아직 저장 전' / 바뀐 게 없으면 없음 */
      var est = $("efSt");
      if (est){ var sh = isR && has && !saving; est.hidden = !sh; est.innerHTML = sh ? '<i class="dt" aria-hidden="true"></i>' + (isNew ? "새 달 · 아직 저장 전" : "저장하지 않은 변경 " + changeCount() + "개") : ""; }
      sv.disabled = saving || !canSave || noUrl || !has;
      dt.hidden = saving || !has || noUrl;
      var ic = sv.querySelector("svg"); if (ic) ic.remove();
      if (saving){ st.textContent = "저장하는 중…"; st.insertAdjacentHTML("beforebegin", IC_SPIN); sv.setAttribute("aria-label", "저장하는 중"); }
      else if (!has){ st.textContent = "저장됨"; st.insertAdjacentHTML("beforebegin", IC_OK); sv.setAttribute("aria-label", "저장됨 · 바꾼 것 없음"); }
      else if (noUrl){ st.textContent = "저장"; sv.setAttribute("aria-label", "저장 — " + (vMsg(obj) || "유튜브 주소를 넣어 주세요")); }
      else { st.textContent = "저장"; sv.setAttribute("aria-label", isNew ? "저장 (새 " + (isR ? "달" : "강의") + ")" : "저장 (저장하지 않은 변경 " + changeCount() + "개)"); }
      sv.classList.toggle("is-busy", saving);
    }
    /* 설정 → 사이트 문구: 그 칸 안의 되돌리기 · [● 저장] */
    var B = base(), nd = !!B && canSave && ((B.v.site || {}).notice || "") !== (data.site.notice || "").trim();
    $("noticeRow").hidden = !(nd || (saving && document.body.dataset.view === "settings"));
    $("noticeSave").disabled = saving; $("noticeUndo").disabled = saving;
    var nt = $("noticeSaveT"); if (nt) nt.textContent = saving ? "저장하는 중…" : "저장";
    paintNtp();
  }
  /* #76 사이트 문구 미리보기: 첫 줄 = 강조 · 둘째 줄부터 = 설명 (사이트와 같은 규칙, 비우면 기본 문구) */
  function paintNtp(){
    var ta = $("sNotice"); if (!ta) return;
    var lines = SC.noticeText(ta.value).split("\n").map(function(x){ return x.trim(); }).filter(Boolean);
    var l1 = lines.shift() || "", l2 = lines.join("\n");
    document.querySelectorAll('[data-ntp="1"]').forEach(function(el){ el.textContent = l1; });
    document.querySelectorAll('[data-ntp="2"]').forEach(function(el){ el.textContent = l2; el.parentNode.hidden = !l2; });
  }

  function cleanData(){
    return {
      site: {
        eyebrow: (data.site.eyebrow || "").trim(), title: (data.site.title || "").trim(),
        desc: (data.site.desc || "").trim(), notice: (data.site.notice || "").trim()
      },
      videos: data.videos.filter(function(v){ return v.id; }).map(function(v){
        return {
          id: v.id, title: v.title.trim(), channel: v.channel, description: v.description.trim(),
          duration: v.duration, date: v.date || SC.today(), publishedAt: v.publishedAt || undefined, tv: v.tv || undefined, category: SC.catOf(v), visible: vState(v) === "pub",
          pubAt: schAt(v) ? v.pubAt : undefined,   /* #287 공개 예약 시각 — 예약 중이면 비공개 + 시각, 예약대로 공개된 뒤엔 공개 + 시각(NEW 기준) */
          openAt: openCalc(v).a || undefined, openWas: openCalc(v).w || undefined,   /* #578 */
          files: cleanFiles(v.files)
        };
      })
    };
  }
  function cleanFiles(files){
    return files.filter(function(f){ return f.link.trim(); }).map(function(f){
      if (SC.isFolder(f)){   /* #304 */
        var it = function(x){ var o = { name: x.name || "자료", type: x.type || "pdf", link: x.link, size: x.size || "" }; if (x.off) o.off = true; return o; };
        return { type: "folder", name: f.name || "폴더", link: f.link.trim(), size: folderSize(f), at: f.at || "", items: (f.items || []).map(it),
          subs: (f.subs || []).map(function(sb){ return { name: sb.name, link: sb.link, on: !!sb.on, items: (sb.items || []).map(it) }; }) };
      }
      var sn = SC.splitName(f.name), d = SC.download(f.link, sn.type || f.type);
      var t = sn.type || f.type || ({ gdoc:"pdf", gsheet:"xlsx", gslide:"pptx" }[d.kind]) || "pdf";
      return { name: sn.name || "자료", type: t, link: f.link.trim(), size: f.size || "" };
    });
  }
  /* 상품연구: 월은 연월 최신순, 연령은 적은 나이부터(#182 — ▲▼ 순서 없앰) */
  function cleanResearch(){
    return { months: rSorted().map(function(x){
      var m = x.m;
      return { ym: m.ym, title: m.title.trim(), by: String(m.by || "").trim(), thumb: m.thumb || "", visible: m.visible !== false,
        ages: SC.sortAges(m.ages).map(function(a){ return { id: a.id, band: SC.bandFix(a.band), title: a.title.trim(), by: String(a.by || "").trim(), thumb: a.thumb || "", visible: a.visible !== false, files: cleanFiles(a.files) }; }) };
    }) };
  }
  /* ---------- 강의별 공유 페이지(v/영상ID/) — 카톡·SNS 미리보기에 영상 썸네일·제목이 나오게 ---------- */
  function gitSha(str){
    var b = new TextEncoder().encode(str), h = new TextEncoder().encode("blob " + b.length + "\0"), all = new Uint8Array(h.length + b.length);
    all.set(h, 0); all.set(b, h.length);
    return crypto.subtle.digest("SHA-1", all).then(function(d){ return Array.prototype.map.call(new Uint8Array(d), function(x){ return (x < 16 ? "0" : "") + x.toString(16); }).join(""); });
  }
  /* 11-12 속도: 영상마다 큰 썸네일이 있는지 이 브라우저에 기억(저장할 때마다 모든 영상 썸네일을 다시 받아 보지 않게) */
  var thumbCache = (function(){ try { return JSON.parse(LS.get("sc-thumb-best") || "{}"); } catch(e){ return {}; } })();
  function bestThumb(id, tv){
    if (thumbCache[id]) return Promise.resolve(thumbCache[id] + SC.tvq(tv));
    return new Promise(function(res){
      var img = new Image(), done = false;
      function fin(u, sure){ if (done) return; done = true; if (u !== OG_LOGO){ thumbCache[id] = u; if (sure) LS.set("sc-thumb-best", JSON.stringify(thumbCache)); } res(u === OG_LOGO ? u : u + SC.tvq(tv)); }
      /* 12-21 큰 썸네일이 없으면 보통 썸네일, 그것도 없으면(지운 · 비공개 영상은 120x90 회색 그림) 사이트 로고 그림 */
      function hq(){
        var h = new Image();
        h.onload = function(){ fin(h.naturalWidth > 120 ? SC.thumb(id, false) : OG_LOGO, true); };
        h.onerror = function(){ fin(OG_LOGO, true); };
        h.src = SC.thumb(id, false);
      }
      img.onload = function(){ img.naturalWidth > 200 ? fin(SC.thumb(id, true), true) : hq(); };
      img.onerror = hq;
      setTimeout(function(){ fin(SC.thumb(id, false)); }, 5000);
      img.src = SC.thumb(id, true);
    });
  }
  function siteRoot(){ return location.origin + location.pathname.replace(/[^/]*$/, ""); }
  var OG_LOGO = siteRoot() + "assets/og-image-1200x630.png?v=20261130";
  function attr(s){ return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function sharePage(tpl, v, site, thumb){
    var url = siteRoot() + "v/" + v.id + "/";
    var first = (v.description || "").split("\n").map(function(x){ return x.trim(); }).filter(Boolean)[0] || "";
    var desc = (v.files.length ? "교육자료 " + v.files.length + "개 · " : "") + (first || site.desc || "강의 영상과 교육자료");
    if (desc.length > 110) desc = desc.slice(0, 108) + "…";
    if (!thumb) thumb = OG_LOGO;   /* 12-21 그림이 비면 로고 */
    var wh = thumb.indexOf(OG_LOGO) === 0 ? [1200, 630] : /maxresdefault/.test(thumb) ? [1280, 720] : [480, 360];
    return ogPage(tpl, { base:"../../", title: v.title || site.title || "교육 자료실", desc: desc, image: thumb, w: wh[0], h: wh[1], url: url, type:"video.other" });
  }
  function ogPage(tpl, o){
    var desc = o.desc;
    var meta =
      '<base href="' + o.base + '">\n' +
      '<meta property="og:title" content="' + attr(o.title) + '">\n' +
      '<meta property="og:description" content="' + attr(desc) + '">\n' +
      '<meta property="og:image" content="' + attr(o.image) + '">\n' +
      (o.w ? '<meta property="og:image:width" content="' + o.w + '">\n<meta property="og:image:height" content="' + o.h + '">\n' : '') +
      '<meta property="og:url" content="' + attr(o.url) + '">\n' +
      '<meta property="og:type" content="' + o.type + '">\n' +
      '<meta property="og:site_name" content="영업개발파트 교육 자료">\n' +
      '<meta name="twitter:card" content="summary_large_image">\n';
    return tpl
      .replace(/<meta property="og:[^>]*>\n?/g, "").replace(/<meta name="twitter:[^>]*>\n?/g, "").replace(/<base [^>]*>\n?/g, "")
      .replace(/<title>[\s\S]*?<\/title>/, function(){ return "<title>삼성화재금융서비스 교육 자료실</title>"; })
      .replace(/<meta name="description" content="[^"]*">/, function(){ return '<meta name="description" content="' + attr(desc) + '">'; })
      .replace(/<meta charset="utf-8">\n?/, function(){ return '<meta charset="utf-8">\n' + meta; });
  }

  /* 메뉴 주소(signature/ 등) 페이지 — 홈과 같은 화면, 주소만 다름 */
  function catPage(tpl, c){
    var meta = '<base href="../">\n<meta property="og:url" content="' + attr(siteRoot() + c.id + "/") + '">\n';
    return tpl.replace(/<base [^>]*>\n?/g, "").replace(/<meta property="og:url"[^>]*>\n?/g, "")
      .replace(/<meta charset="utf-8">\n?/, function(){ return '<meta charset="utf-8">\n' + meta; });
  }
  /* 저장·업데이트 때 함께 만드는 페이지들 (공개 강의 공유 페이지 + 메뉴 페이지) */
  function builtPages(tpl, out, thumbs, rout, tsha){
    var list = rout ? rPages(tpl, rout, tsha) : [];
    out.videos.forEach(function(v, k){
      if (v.visible === false) return;
      list.push({ path:"v/" + v.id + "/index.html", mode:"100644", type:"blob", content: sharePage(tpl, v, out.site, thumbs[k]) });
    });
    SC.MENUS.forEach(function(c){ list.push({ path: c.id + "/index.html", mode:"100644", type:"blob", content: catPage(tpl, c) }); });
    return list;
  }
  function staleShare(remote, list){
    var keep = {}; list.forEach(function(x){ keep[x.path] = true; });
    return Object.keys(remote).filter(function(p){ return /^(v\/[\w-]+|research\/\d{4}(\/[\w-]+)?)\/index\.html$/.test(p) && !keep[p]; })
      .map(function(p){ return { path:p, mode:"100644", type:"blob", sha:null }; });
  }
  /* 상품연구 공유 페이지: research/2611/ (월) · research/2611/{연령ID}/ (연령) — 공개된 것만 */
  function rPages(tpl, rout, tsha){
    var list = [], root = siteRoot();
    /* #246 그림 = 올린 썸네일 → 없으면 그 월 · 연령 자동 썸네일 그림(t-…jpg, ?v=지문 — 바뀌면 카톡이 새로 받게) → 그것도 없으면 기본 그림 */
    function img(up, auto){
      if (up) return root + up;
      var s = tsha && tsha[auto];
      return root + (s ? auto + "?v=" + s.slice(0, 8) : "assets/research-default.png");
    }
    rout.months.forEach(function(m){
      var code = ymCode(m.ym); if (m.visible === false || !code) return;
      var ages = m.ages.filter(function(a){ return a.visible !== false; }), nf = ages.reduce(function(n, a){ return n + SC.flatFiles(a.files).length; }, 0);
      list.push({ path:"research/" + code + "/index.html", mode:"100644", type:"blob", content: ogPage(tpl, { base:"../../",
        title: m.title + " " + SC.RESEARCH.label, desc: "연령 " + ages.length + "개 · 자료 " + nf + "개", image: img(SC.upPic(m.thumb), SC.TPRE + code + ".jpg"), url: root + "research/" + code + "/", type:"website" }) });
      ages.forEach(function(a){
        list.push({ path:"research/" + code + "/" + a.id + "/index.html", mode:"100644", type:"blob", content: ogPage(tpl, { base:"../../../",
          title: m.title + " " + SC.ageName(a) + " " + SC.RESEARCH.label, desc: "교육자료 " + SC.flatFiles(a.files).length + "개", image: img(SC.upPic(a.thumb), SC.TPRE + code + "-" + a.id + ".jpg"), url: root + "research/" + code + "/" + a.id + "/", type:"website" }) });
      });
    });
    return list;
  }
  function rPagePaths(rout){ return rPages("<meta charset=\"utf-8\">", rout).map(function(x){ return x.path; }); }
  /* ---------- #246 상품연구 자동 썸네일 → 그림 파일(카톡 · SNS 공유 그림) ----------
     올린 썸네일이 없는 공개 월 · 연령마다 assets/research/t-2611.jpg · t-2611-{연령ID}.jpg (1280×720 JPG, 라이트 모양).
     화면의 자동 썸네일 HTML · CSS를 그대로 SVG(foreignObject)에 넣어 굽기 — 글꼴(SFN 500 · 600 · 700)은 그림 안에 넣음 */
  function rAutoList(rout){
    var list = [];
    rout.months.forEach(function(m){
      var code = ymCode(m.ym); if (m.visible === false || !code) return;
      if (!SC.upPic(m.thumb)) list.push({ path: SC.TPRE + code + ".jpg", o: SC.athMonth(m), key: "m:" + code });
      m.ages.forEach(function(a){
        if (a.visible === false || SC.upPic(a.thumb)) return;
        list.push({ path: SC.TPRE + code + "-" + a.id + ".jpg", o: SC.athAge(m, a), key: "a:" + code + "/" + a.id });
      });
    });
    return list;
  }
  var ThumbJpg = (function(){
    var W = 1280, H = 720, fontP = null, cssTxt = null;   /* cssTxt = Promise */
    function b64(buf){ var b = new Uint8Array(buf), s = "", CH = 0x8000; for (var i = 0; i < b.length; i += CH) s += String.fromCharCode.apply(null, b.subarray(i, i + CH)); return btoa(s); }
    function fonts(){
      return fontP || (fontP = Promise.all([["400 500", "sfn500"], ["600", "sfn600"], ["700 900", "sfn700"]].map(function(f){
        return fetch("assets/" + f[1] + ".woff2?v=2").then(function(r){ if (!r.ok) throw new Error("font"); return r.arrayBuffer(); })
          .then(function(buf){ return '@font-face{font-family:"SFN";font-weight:' + f[0] + ';font-style:normal;src:url(data:font/woff2;base64,' + b64(buf) + ') format("woff2")}'; });
      })).then(function(a){ return a.join("\n"); }).catch(function(e){ fontP = null; throw e; }));
    }
    /* 자동 썸네일 규칙만(다크 규칙 · 화면 크기별(@media) 규칙은 빼고 = 라이트 모양). 브라우저 CSSOM은 var()가 든 background를
       빈 값으로 내보내서 site.css 원문에서 맨 바깥 규칙을 직접 골라냄. 'body .ath …'는 그림 안에 body가 없어 'body '를 뗌 */
    function athCss(){
      if (cssTxt) return cssTxt;
      var link = document.querySelector('link[href*="site.css"]'), href = link ? link.getAttribute("href") : "assets/site.css";
      return cssTxt = fetch(href).then(function(r){ return r.text(); }).then(function(t){
        t = t.replace(/\/\*[\s\S]*?\*\//g, "");
        var out = [], i = 0, n = t.length;
        while (i < n){
          var o = t.indexOf("{", i); if (o < 0) break;
          var sel = t.slice(i, o).trim(), d = 1, j = o + 1;
          while (j < n && d){ if (t[j] === "{") d++; else if (t[j] === "}") d--; j++; }
          if (sel.charAt(0) !== "@" && /\.ath\b/.test(sel) && !/data-theme|:hover|\.r-card|\.thumb|\.ed-|\.am-|\.vitem|\.aitem/.test(sel))
            out.push(sel.replace(/(^|,)\s*body\s+/g, "$1") + t.slice(o, j));
          i = j;
        }
        return out.join("\n");
      }).catch(function(e){ cssTxt = null; throw e; });
    }
    /* 한 번에 여러 장을 세로로 이어 한 그림으로 굽고 잘라 냄(글꼴을 한 번만 넣으려고) */
    function batch(items){
      var box = document.createElement("div");
      box.setAttribute("xmlns", "http://www.w3.org/1999/xhtml");
      box.style.cssText = "position:relative;width:" + W + "px;height:" + (H * items.length) + "px;margin:0;font-family:SFN,sans-serif;-webkit-font-smoothing:antialiased";
      items.forEach(function(it, i){
        var cell = document.createElement("div");
        cell.style.cssText = "position:absolute;left:0;top:" + (H * i) + "px;width:" + W + "px;height:" + H + "px;overflow:hidden";
        cell.innerHTML = SC.autoThumb(it.o);
        box.appendChild(cell);
      });
      return Promise.all([fonts(), athCss()])
        .then(function(r){
          var st = document.createElement("style"); st.textContent = r[0] + "\n" + r[1] + "\n.ath *{font-family:SFN,sans-serif}";
          box.insertBefore(st, box.firstChild);
          var xml = new XMLSerializer().serializeToString(box);
          var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + (H * items.length) + '"><foreignObject x="0" y="0" width="100%" height="100%">' + xml + '</foreignObject></svg>';
          return new Promise(function(res, rej){
            var im = new Image();
            im.onload = function(){ (im.decode ? im.decode().catch(function(){}) : Promise.resolve()).then(function(){ setTimeout(function(){ res(im); }, 60); }); };
            im.onerror = function(){ rej(new Error("svg")); };
            im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
          });
        }).then(function(im){
          var c = document.createElement("canvas"); c.width = W; c.height = H; var g = c.getContext("2d");
          return items.map(function(it, i){
            g.fillStyle = "#FFFFFF"; g.fillRect(0, 0, W, H);
            g.drawImage(im, 0, H * i, W, H, 0, 0, W, H);
            return { path: it.path, b64: c.toDataURL("image/jpeg", 0.9).split(",")[1] };
          });
        });
    }
    function make(items){
      var out = [], i = 0, N = 8;
      function next(){
        if (i >= items.length) return Promise.resolve(out);
        var part = items.slice(i, i + N); i += N;
        return batch(part).then(function(r){ out = out.concat(r); return next(); });
      }
      return next();
    }
    return { make: make };
  })();
  window.__scThumbJpg = function(rout){ return ThumbJpg.make(rAutoList(rout || cleanResearch())); };   /* 확인용(관리자 콘솔) */
  function b64Sha(b64){
    var s = atob(b64), b = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
    var head = new TextEncoder().encode("blob " + b.length + "\0"), all = new Uint8Array(head.length + b.length);
    all.set(head, 0); all.set(b, head.length);
    return crypto.subtle.digest("SHA-1", all).then(function(h){ return Array.prototype.map.call(new Uint8Array(h), function(x){ return (x < 16 ? "0" : "") + x.toString(16); }).join(""); });
  }
  /* 그릴 것(only)만 구워서 저장소와 다른 것만 blob으로 올림 → { tree: [...], sha: {경로: sha} } (실패하면 빈 결과 — 공유 그림만 기본 그림) */
  function rAutoImgs(only, remote){
    var sha = {}; Object.keys(remote).forEach(function(p){ if (/^assets\/research\/t5-/.test(p)) sha[p] = remote[p]; });
    if (!only.length) return Promise.resolve({ tree: [], sha: sha });
    return ThumbJpg.make(only).then(function(imgs){
      return Promise.all(imgs.map(function(x){
        return b64Sha(x.b64).then(function(s){
          if (remote[x.path] === s){ sha[x.path] = s; return null; }
          return gh("/git/blobs", { method:"POST", body: JSON.stringify({ content: x.b64, encoding:"base64" }) })
            .then(function(r){ sha[x.path] = r.sha; return { path: x.path, mode:"100644", type:"blob", sha: r.sha }; });
        });
      }));
    }).then(function(t){ return { tree: t.filter(Boolean), sha: sha }; })
      .catch(function(){ return { tree: [], sha: sha }; });
  }
  /* 썸네일 파일: 새로 올린 것은 blob으로 만들고, 더 안 쓰는 것은 지움 */
  function rThumbs(rout, remote){
    var used = {};
    rout.months.forEach(function(m){ if (m.thumb) used[m.thumb] = 1; m.ages.forEach(function(a){ if (a.thumb) used[a.thumb] = 1; }); });
    rAutoList(rout).forEach(function(x){ used[x.path] = 1; });   /* #246 자동 썸네일 그림은 남겨 둠 */
    var stale = Object.keys(remote).filter(function(p){ return /^assets\/research\/[\w.\-]+$/.test(p) && !used[p]; })
      .map(function(p){ return { path:p, mode:"100644", type:"blob", sha:null }; });
    return Promise.all(Object.keys(used).filter(function(p){ return pendingImgs[p] && !remote[p]; }).map(function(p){
      return gh("/git/blobs", { method:"POST", body: JSON.stringify({ content: pendingImgs[p].split(",")[1], encoding:"base64" }) })
        .then(function(r){ return { path:p, mode:"100644", type:"blob", sha:r.sha }; });
    })).then(function(add){ return add.concat(stale); });
  }

  /* 저장된 강의 목록 기준으로, 저장소에 없는 공유 페이지(v/영상ID/)·메뉴 페이지를 만들고
     비공개·삭제된 강의의 공유 페이지는 지움. 저장소 파일 목록으로 확인하므로 사이트 반영 지연과 무관 */
  var autoBusy = false;
  function autoPages(){
    if (!canSave || autoBusy || !baseline) return;
    autoBusy = true;
    var S = JSON.parse(baseline), saved = S.v, rsaved = S.r, head, baseTree, remote = {};
    gh("/git/ref/heads/" + encodeURIComponent(branch)).then(function(ref){ head = ref.object.sha; return gh("/git/commits/" + head); })
      .then(function(c){ baseTree = c.tree.sha; return gh("/git/trees/" + baseTree + "?recursive=1"); })
      .then(function(t){
        (t.tree || []).forEach(function(e){ if (e.type === "blob") remote[e.path] = e.sha; });
        var want = saved.videos.filter(function(v){ return v.visible !== false; }).map(function(v){ return "v/" + v.id + "/index.html"; })
          .concat(SC.MENUS.map(function(c){ return c.id + "/index.html"; }), rPagePaths(rsaved));
        var missing = want.filter(function(p){ return !remote[p]; });
        var stale = staleShare(remote, want.map(function(p){ return { path:p }; }));
        /* #246 빠진 상품연구 공유 그림(t-…jpg)이 있으면 구워 두고, 그림 주소가 바뀌는 상품연구 공유 페이지도 다시 씀 */
        var noImg = rAutoList(rsaved).filter(function(x){ return !remote[x.path]; });
        if (!missing.length && !stale.length && !noImg.length) return null;
        var made = 0;
        return Promise.all([
          fetch("index.html?tpl=" + Date.now(), { cache:"no-store" }).then(function(r){ if (!r.ok) throw new Error("tpl"); return r.text(); }),
          Promise.all(saved.videos.map(function(v){ return missing.indexOf("v/" + v.id + "/index.html") > -1 ? bestThumb(v.id, v.tv) : ""; })),
          rAutoImgs(noImg, remote)
        ]).then(function(r){
          var need = {}; missing.forEach(function(p){ need[p] = true; });
          var ai = r[2], built = builtPages(r[0], saved, r[1], rsaved, ai.sha);
          return Promise.all(built.map(function(x){
            if (need[x.path]) return x;
            if (!ai.tree.length || !/^research\//.test(x.path)) return null;
            return gitSha(x.content).then(function(s){ return s === remote[x.path] ? null : x; });
          })).then(function(pg){
            var tree = pg.filter(Boolean).concat(stale, ai.tree);
            made = pg.filter(function(x){ return x && /^v\//.test(x.path); }).length;
            if (!tree.length) return null;
            return gh("/git/trees", { method:"POST", body: JSON.stringify({ base_tree: baseTree, tree: tree }) });
          });
        }).then(function(t){
          if (!t) return null;
          return gh("/git/commits", { method:"POST", body: JSON.stringify({ message: "공유·메뉴 페이지 자동 정리", tree: t.sha, parents:[head] }) });
        }).then(function(c){
          if (!c) return null;
          return gh("/git/refs/heads/" + encodeURIComponent(branch), { method:"PATCH", body: JSON.stringify({ sha: c.sha }) }).then(function(){
            if (made) toast("강의 공유 페이지 " + made + "개를 새로 만들었어요 · 카톡 미리보기에 썸네일이 나와요");   /* #246 */
            return c; });
        });
      })
      .then(function(c){ if (c){ showLast(c.committer && c.committer.date); Deploy.expect(c.sha); } })
      .catch(function(){ /* 실패해도 다음 저장 때 함께 만들어짐 */ })
      .then(function(){ autoBusy = false; });
  }

  /* 기획 P2: 저장할 내용(강의 · 상품연구 목록)을 열쇠로 잠금 — 열쇠가 없으면(예전 방식 로그인) 예전처럼 그대로 */
  function lockPair(json, rjson){
    if (!(DKEY && SC.box.ok)) return Promise.all([gitSha(json), gitSha(rjson)]).then(function(s){ return { enc:false, v:json, r:rjson, vsha:s[0], rsha:s[1] }; });
    return Promise.all([SC.box.lock(JSON.parse(json), DKEY, GATE_URL), SC.box.lock(JSON.parse(rjson), DKEY, GATE_URL)]).then(function(e){
      return Promise.all([gitSha(e[0]), gitSha(e[1])]).then(function(s){ return { enc:true, v:e[0], r:e[1], vsha:s[0], rsha:s[1] }; });
    });
  }
  function dataTree(pair, rout, remote){
    var vp = pair.enc ? ENC_V : "data/videos.json", rp = pair.enc ? ENC_R : "data/research.json";
    var tree = [{ path: vp, mode:"100644", type:"blob", content: pair.v }];
    if (rout.months.length || remote["data/research.json"] || remote[ENC_R]) tree.push({ path: rp, mode:"100644", type:"blob", content: pair.r });
    /* 잠갔으면 예전 그대로의 목록은 저장소에서 지움 (주소만 알면 누구나 열 수 있어서) */
    if (pair.enc) ["data/videos.json", "data/research.json"].forEach(function(p){ if (remote[p]) tree.push({ path: p, mode:"100644", type:"blob", sha: null }); });
    return tree;
  }
  /* 처음 한 번: 지금 목록을 잠가서 올리고 예전 목록은 지움 (화면에서 바꾼 것은 없음) */
  var locking = false;
  function lockNow(){
    if (!needLock || locking || saving || !canSave || !baseline) return;
    if (autoBusy){ setTimeout(lockNow, 2000); return; }
    locking = true;
    var B = JSON.parse(baseline), json = JSON.stringify(B.v, null, 2) + "\n", rjson = JSON.stringify(B.r, null, 2) + "\n", head, baseTree, remote = {}, pair;
    gh("/git/ref/heads/" + encodeURIComponent(branch)).then(function(ref){ head = ref.object.sha; return gh("/git/commits/" + head); })
      .then(function(c){ baseTree = c.tree.sha; return gh("/git/trees/" + baseTree + "?recursive=1"); })
      .then(function(t){ (t.tree || []).forEach(function(e){ if (e.type === "blob") remote[e.path] = e.sha; }); return lockPair(json, rjson); })
      .then(function(p){
        pair = p; if (!pair.enc) throw new Error("nokey");
        if (sha && remote[VPATH] && remote[VPATH] !== sha) throw new Error("changed");
        return gh("/git/trees", { method:"POST", body: JSON.stringify({ base_tree: baseTree, tree: dataTree(pair, B.r, remote) }) });
      })
      .then(function(t){ return gh("/git/commits", { method:"POST", body: JSON.stringify({ message: "강의 · 자료 목록 잠금 (사번 로그인)", tree: t.sha, parents:[head] }) }); })
      .then(function(c){ return gh("/git/refs/heads/" + encodeURIComponent(branch), { method:"PATCH", body: JSON.stringify({ sha: c.sha }) }).then(function(){ return c; }); })
      .then(function(c){
        sha = pair.vsha; rsha = (B.r.months.length || rsha) ? pair.rsha : rsha; VPATH = ENC_V; RPATH = ENC_R; needLock = false; cacheSave();
        showLast(c.committer && c.committer.date); Deploy.expect(c.sha);
        toast("강의 · 자료 목록을 잠갔어요. 이제 사이트는 사번으로 로그인해야 볼 수 있어요");
      })
      .catch(function(){ /* 다음 저장 때 함께 잠가요 */ })
      .then(function(){ locking = false; autoPages(); });
  }

  /* #603 ① 페이지 권한(창구 v76 로그인 답의 pg = 있는 페이지 글자): c 강의 관리 · a 분석 · m 회원 관리 · t 사이트 문구 · d 온보딩북 개발. 예전 창구면 지금까지처럼(obOnly = 온보딩북만). 창구에서도 일마다 다시 막음 */
  var SITE_V = "20261231c", nextLoad = null;   /* 이 화면의 버전 · 미리보기로 올려 둔 새 버전 확인(updater가 채움) */
  function pgUpd(){ var s = adminSes; return !!(s && !s.master && typeof s.pg === "string" && s.pg.indexOf("u") > -1); }   /* 12-30 사용자: 마스터가 아니어도 '사이트 업데이트' 권한이 있으면 [미리보기]에서 확인하고 업데이트(12-31 14:00 맨 위 [업데이트]는 마스터만) */
  function pgCan(c){ var s = adminSes; if (!s || s.master) return true; return typeof s.pg === "string" ? s.pg.indexOf(c) > -1 : !s.obOnly; }
  /* opts: { msg, undo } — 목록 공개 스위치 · 삭제처럼 바로 저장할 때 (#51). 성공하면 true */
  function save(opts){
    opts = opts || {};
    if (!canSave || saving) return Promise.resolve(false);
    if (!pgCan("c") && !pgCan("t")){ toast("강의 관리 · 사이트 문구 권한이 있어야 저장할 수 있어요"); return Promise.resolve(false); }   /* #458 ② 프로(영업개발파트 아님)는 저장 못 함 — 주소로 들어와도 */
    var bv = vProblem();
    if (bv){   /* #296 주소 · 제목이 빈 강의가 있으면 저장 안 함(예전엔 빼고 저장 → 강의가 지워졌음) */
      toast(vMsg(bv) === "유튜브에서 영상 정보 가져오는 중…" ? "영상 정보를 가져오는 중이에요. 잠시 후 저장해 주세요" : vMsg(bv));
      if (bv !== openV){ openV = bv; openM = openA = null; render(); }
      var ue = document.querySelector('#editor input[data-k="' + (vMsg(bv) === "제목을 넣어 주세요" ? "title" : "_url") + '"]'); if (ue) ue.focus();
      if (opts.msg) revert(true);
      return Promise.resolve(false);
    }
    var bad = rProblem();
    if (bad){
      toast(bad.msg); view.cat = RID; LS.set("sc-admin-cat", RID); openM = bad.m; openA = bad.a || null; render();
      var fe = bad.focus && $(bad.focus); if (fe) fe.focus();
      if (opts.msg) revert(true);
      return Promise.resolve(false);
    }
    var blank = data.videos.filter(function(v){ return !v.id; }).length;
    NOWISO = new Date().toISOString();   /* #578 '저장한 지금' */
    var out = cleanData(), json = JSON.stringify(out, null, 2) + "\n";
    var rout = cleanResearch(), rjson = JSON.stringify(rout, null, 2) + "\n", newRsha;
    var first = out.videos[0], before = JSON.parse(baseline || '{"v":{"site":{},"videos":[]},"r":{"months":[]}}');
    saving = true; updateSaveBar();
    var head, baseTree, remote = {}, newSha, newCommit = {}, pair0 = { enc: !!(DKEY && SC.box.ok) };
    /* #580 D ② 온보딩북 업로드 등 다른 파일 저장이 같은 순간에 끼어들면 마지막 '가지 옮기기'만 422로 실패함(강의 파일은 그대로).
       그때는 처음부터 다시 읽어 강의 파일이 그대로인지 보고(바뀌었으면 예전처럼 '먼저 저장됐어요') 기다렸다 다시 — 모두 8번 · 기다림은 온보딩북 업로드(#571)와 같은 값.
       틀 · 썸네일 · 잠금은 한 번만 만들어 다시 씀 */
    var tplP = fetch("index.html?tpl=" + Date.now(), { cache:"no-store" }).then(function(r){ if (!r.ok) throw new Error("tpl"); return r.text(); }),
        thumbsP = Promise.all(out.videos.map(function(v){ return bestThumb(v.id, v.tv); })), pairP = lockPair(json, rjson);
    var SVR = [400, 800, 1500, 2500, 4000, 6000, 8000], svTry = 0;
    var gitOnce = function(){ remote = {}; return Promise.all([
      gh("/git/ref/heads/" + encodeURIComponent(branch)).then(function(ref){ head = ref.object.sha; return gh("/git/commits/" + head); })
        .then(function(c){ baseTree = c.tree.sha; return gh("/git/trees/" + baseTree + "?recursive=1"); })
        .then(function(t){ (t.tree || []).forEach(function(e){ if (e.type === "blob") remote[e.path] = e.sha; }); }),
      tplP, thumbsP, pairP
    ]).then(function(r){
      var tpl = r[1], thumbs = r[2], pair = r[3]; newSha = pair.vsha; newRsha = pair.rsha;
      if (sha && remote[VPATH] && remote[VPATH] !== sha){ throw Object.assign(new Error("conflict"), { status:409 }); }
      if (rsha && remote[RPATH] && remote[RPATH] !== rsha){ throw Object.assign(new Error("conflict"), { status:409 }); }
      /* #246 자동 썸네일 그림: 저장소에 없거나 썸네일 내용(연월 · 제목 · 책임위원 · 연령대)이 바뀐 것만 다시 구움 */
      var prevKey = {}; (before.r && before.r.months || []).length && rAutoList(before.r).forEach(function(x){ prevKey[x.path] = JSON.stringify(x.o); });
      var redo = rAutoList(rout).filter(function(x){ return !remote[x.path] || prevKey[x.path] !== JSON.stringify(x.o); });
      return rAutoImgs(redo, remote).then(function(ai){
        var pages = builtPages(tpl, out, thumbs, rout, ai.sha);
        var tree = dataTree(pair, rout, remote);
        tree = tree.concat(pages, staleShare(remote, pages), ai.tree);
        return rThumbs(rout, remote).then(function(imgs){
          return gh("/git/trees", { method:"POST", body: JSON.stringify({ base_tree: baseTree, tree: tree.concat(imgs) }) });
        });
      });
    }).then(function(t){
      return gh("/git/commits", { method:"POST", body: JSON.stringify({ message: "자료실 업데이트" + (first ? " · " + first.title.slice(0, 40) : ""), tree: t.sha, parents:[head] }) });
    }).then(function(c){
      newCommit = c;
      return gh("/git/refs/heads/" + encodeURIComponent(branch), { method:"PATCH", body: JSON.stringify({ sha: c.sha }) }).catch(function(e){ if (e && e.status === 422) e.refMoved = true; throw e; });
    }); };
    var gitTry = function(){ return gitOnce().catch(function(e){
      if (e && e.refMoved && svTry < SVR.length){ var ms = SVR[svTry++] * (0.6 + Math.random() * 0.8); return new Promise(function(ok){ setTimeout(ok, ms); }).then(gitTry); }
      throw e;
    }); };
    return gitTry().then(function(){
      sha = newSha; if (rout.months.length || rsha) rsha = newRsha; saving = false; dirty = false;
      if (pair0.enc){ VPATH = ENC_V; RPATH = ENC_R; needLock = false; }
      rdata.months.forEach(function(m){ delete m._new; delete m._copied; m.ages.forEach(function(a){ delete a._new; }); });
      pendingImgs = {};
      baseline = JSON.stringify({ v: out, r: rout }); cacheSave();
      showLast(newCommit.committer && newCommit.committer.date); Deploy.expect(newCommit.sha);
      if (blank) data.videos = data.videos.filter(function(v){ return v.id; });
      var items = auditItems(before, out, rout);
      /* v34 #282 조회수 보정: 이번에 처음 공개된 강의 = 새 강의(올린 시각 = 지금)로 창구에 등록 — 이미 등록된 강의는 창구가 그대로 둠 */
      try {
        /* v47 12-02 사용자: 12월 2일부터 '올린 때' = 공개한 때. 비공개 → 공개(새로 공개 포함)는 그때부터 처음부터, 공개 → 비공개(지운 강의 포함)는 보정(허수) 없앰
           #287 공개 예약: 예약(또는 시간 바꿈) = 그 시각을 '올린 때'로 미리 알려 둠(창구가 그때부터 처음부터) · 예약 취소 = 비공개와 같음 */
        var prevV = {}; (before.v && before.v.videos || []).forEach(function(x){ if (x.id) prevV[x.id] = x; });
        var nowV = {}; out.videos.forEach(function(v){ if (v.id) nowV[v.id] = v; });
        var bk = out.videos.filter(function(v){ if (!v.id || vState(v) !== "pub") return false; var b = prevV[v.id]; return !b || vState(b) !== "pub"; }).map(function(v){ return "v:" + v.id; });
        var sk = out.videos.filter(function(v){ if (!v.id || vState(v) !== "sch") return false; var b = prevV[v.id]; return !b || vState(b) !== "sch" || b.pubAt !== v.pubAt; });
        var off = Object.keys(prevV).filter(function(id){ var b = prevV[id], n = nowV[id]; return vState(b) !== "priv" && (!n || vState(n) === "priv"); }).map(function(id){ return "v:" + id; });
        if (GATE_URL && adminSes && adminSes.sid){
          var again = function(){ CST.at = 0; cstLoad(); };
          if (bk.length) gateFetch({ action:"boostNew", sid: adminSes.sid, keys: bk, pub: true }).then(again).catch(function(){});
          if (sk.length){ var su = {}; sk.forEach(function(v){ su["v:" + v.id] = v.pubAt; }); gateFetch({ action:"boostNew", sid: adminSes.sid, keys: Object.keys(su), ups: su, pub: true }).then(again).catch(function(){}); }
          if (off.length) gateFetch({ action:"boostOff", sid: adminSes.sid, keys: off }).then(again).catch(function(){});
        }
      } catch (er) {}
      data.videos.forEach(function(v){ v._oid = v.id; }); rdata.months.forEach(function(m){ m._oym = m.ym; });
      var om578 = {}; out.videos.forEach(function(x){ om578[x.id] = x; });   /* #578 저장된 날짜를 편집 중 목록에도 */
      data.videos.forEach(function(v){ var x = om578[v.id]; if (!x) return; v.openAt = x.openAt || ""; v.openWas = x.openWas || ""; v._sv = svOf(x); delete v._keep; delete v._openForce; });
      render(); updateSaveBar(); Audit.add(items);
      if (opts.msg) toastAct(opts.msg + " · 1~2분 뒤 사이트에 반영돼요", opts.undo);
      else toastAct(blank ? "저장했어요. 유튜브 주소가 없는 강의 " + blank + "개는 빼고 저장했어요" : "저장했어요 · 1~2분 뒤 사이트에 반영돼요");
      return true;
    }).catch(function(e){
      saving = false; updateSaveBar();
      if (opts.msg) revert(true);   /* 바로 저장이 안 되면 화면도 원래대로 */
      if (e.refMoved) toast("다른 업로드와 겹침 · 잠시 후 다시 시도");   /* #580 D ② 8번 모두 다른 업로드와 겹침(강의 파일은 그대로) */
      else if (e.status === 409 || e.status === 422) toast("다른 곳에서 먼저 저장됐어요. 새로고침한 뒤 다시 저장해 주세요");
      else if (e.status === 401) toast("토큰이 만료됐거나 맞지 않아요. 설정의 계정을 확인해 주세요");
      else if (e.status === 403 || e.status === 404) toast("토큰에 이 저장소 쓰기 권한이 없어요");
      else toast("저장하지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요");
      return false;
    });
  }
  /* #51 목록 줄 공개 스위치: 누르면 바로 저장 + 토스트 [되돌리기]. 편집 칸에 저장 안 한 변경이 있으면 그 줄 개수에 더함 */
  function quickVis(o, isM, again){
    if (saving){ toast("저장하는 중이에요. 잠시 후 다시 시도해 주세요"); return; }
    var held = dirty;
    var was578 = !isM && o._sv ? { a: o._sv.openAt, w: o._sv.openWas } : null, keep578 = o._keep;
    if (isM) o.visible = o.visible === false; else { setVis(o, !isPubV(o)); if (keep578 !== undefined && o.visible) o._keep = keep578; if (again && again.a !== undefined) o._openForce = again; }   /* #287 예약 · 지난 예약도 스위치는 공개/비공개만(예약 시각은 지움) · #578 [되돌리기]는 날짜도 예전 그대로 */
    markDirty(); render();
    var word = o.visible ? "공개로" : "비공개로";
    if (held){ toast(word + " 바꿨어요. 편집 칸 아래 [저장]을 누르면 함께 저장돼요"); return; }
    if (!dirty) return;
    if (!canSave){ (verifying ? toastSpin("최신 목록을 확인하는 중이에요. 잠시 후 다시 시도해 주세요") : toast("사이트 연결이 끊겨서 바꿀 수 없어요")); revert(true); return; }
    var key = isM ? o._oym : o._oid;
    toast(word + " 바꾸는 중…");
    save({ msg: again ? "되돌렸어요" : word + " 바꿨어요", undo: again ? null : function(){
      var x = isM ? rdata.months.filter(function(m){ return m._oym === key; })[0] : data.videos.filter(function(v){ return v._oid === key; })[0];
      if (x) quickVis(x, isM, was578 || true);
    } });
  }
  /* #51 강의 · 달 삭제: 확인 알약에서 [정말 삭제]를 누르면 바로 저장 (편집 칸이 닫혀 저장할 곳이 없어서) */
  function quickDel(isM, key){
    if (saving){ toast("저장하는 중이에요. 잠시 후 다시 시도해 주세요"); return; }
    if (dirty) revert();
    var list = isM ? rdata.months : data.videos, idx = -1;
    list.forEach(function(x, i){ if ((isM ? x._oym : x._oid) === key) idx = i; });
    openV = openM = openA = null; armedDel = null;
    if (idx < 0){ render(); return; }
    var obj = list.splice(idx, 1)[0]; markDirty(); render();
    toast("삭제하는 중…");
    save({ msg: isM ? "달을 삭제했어요" : "강의를 삭제했어요", undo: function(){
      if (saving){ toast("저장하는 중이에요. 잠시 후 다시 시도해 주세요"); return; }
      list.splice(Math.min(idx, list.length), 0, obj); markDirty(); render(); toast("되돌리는 중…"); restoring = true; save({ msg: "되돌렸어요" }).then(function(){ restoring = false; }, function(){ restoring = false; });
    } });
  }


  /* ---------- 이벤트 ---------- */
  var timers = new WeakMap();
  function later(obj, fn, ms){ clearTimeout(timers.get(obj)); timers.set(obj, setTimeout(fn, ms)); }

  function onInput(e){
    var t = e.target;
    if (t.dataset.m != null){ rInput(t); return; }
    var i = +t.dataset.i, v = data.videos[i]; if (!v || t.dataset.i == null) return;
    if (t.dataset.k){
      v[t.dataset.k] = t.value; markDirty();
      var cn = t.parentElement && t.parentElement.querySelector(".cnt[data-cnt]");
      if (cn){ var mx = +cn.dataset.cnt; cn.textContent = nf2(t.value.length) + " / " + nf2(mx); cn.classList.toggle("over", t.value.length > mx); }
      if (t.dataset.k === "_url"){ v._urlT = 1; later(v, function(){ fetchVideo(v); }, 450); }
      if (t.dataset.k === "title" && t.classList.contains("er") !== !t.value.trim()) later(v, function(){ render(); }, 300);
      if (t.dataset.k === "title") updateSaveBar();
      if (t.dataset.k === "title"){
        var h = document.querySelector('.vitem[data-v="' + i + '"] h3'); if (h){ h.textContent = listTitle(t.value); h.title = t.value; }
        $("edTitle").textContent = t.value || "새 강의";
      }
      return;
    }
    if (t.dataset.fk){
      var f = v.files[+t.dataset.f]; f[t.dataset.fk] = t.value; markDirty();
      if (t.dataset.fk === "name"){ var sn = SC.splitName(t.value); if (sn.type) f.type = sn.type; }
      if (t.dataset.fk === "link"){
        f.size = ""; f._st = ""; if (!t.value.trim()){ f.name = ""; f.type = ""; }
        var st = $("v" + i + "f" + t.dataset.f + "s"); if (st) st.innerHTML = fileStatus(f);
        later(f, function(){ fetchFile(f); }, 450);
      }
    }
  }
  function onClick(e){
    var b = e.target.closest("[data-act]"); if (!b) return;
    var act = b.dataset.act;
    if (act !== "toggle" && act !== "redit" && act !== "rage") e.stopPropagation();
    if (act === "delNo"){ armedDel = null; render(); return; }
    if (act === "howto"){ Modal.howto(); return; }
    if (act === "edvis"){
      var eo = view.cat === RID ? openM : openV; if (!eo) return;
      var fin578 = function(){ markDirty(); render(); var nb = document.querySelector('#edSwBox [data-act="edvis"]'); if (nb) nb.focus(); };
      if (view.cat === RID){ eo.visible = eo.visible === false; fin578(); return; }
      if (isPubV(eo)){ setVis(eo, false); fin578(); return; }
      askOpen(eo, 0, function(){ var k = eo._keep; setVis(eo, true); if (k !== undefined) eo._keep = k; fin578(); });   /* #578 ② 전에 공개했던 강의를 다시 공개 */
      return;
    }
    if (act === "schOpen" || act === "schEdit"){ if (openV && view.cat !== RID) Sch.open(openV, b); return; }
    if (act === "lcopy"){ if (openV && view.cat !== RID) copyLink(openV); return; }
    if (act === "schCancel"){
      var co = openV; if (!co) return;
      Modal.ask({ icon: IC_CLK, title: "공개 예약을 취소할까요?", body: "강의는 비공개로 남아요", cancel: "닫기", ok: "예약 취소", danger: true, onOk: function(){
        co.pubAt = ""; co.visible = false; delete co._keep; markDirty(); render(); toast("예약을 지웠어요 · 저장을 눌러야 반영돼요");   /* 12-04 사용자: 예약 · 취소는 기억만, 저장은 강의 편집의 저장 버튼으로 */
      } });
      return;
    }
    if (b.dataset.m != null){ rClick(b, e); return; }
    var i = +b.dataset.i, V = data.videos, v = V[i];
    if (!v) return;
    if (act === "toggle"){
      if (b.classList.contains("vrow") && (e.target.closest("button") || e.target.closest("a"))) return;
      if (openV === v){ closeEditor(); return; }
      var key = v._oid, fresh = !v.id && !v._oid ? v : null;
      leaveEdit(function(){ dropBlank(fresh);
        openV = fresh || data.videos.filter(function(x){ return key && x._oid === key; })[0] || null; openM = openA = null; armedDel = null; render(); });
      return;
    }
    if (act === "vis"){
      if (vState(v) === "sch"){   /* #287 예약 중 바로 공개 */
        Modal.ask({ icon: IC_CLK, title: "예약을 지우고 지금 공개할까요?", body: schLong(schAt(v)) + " 예약이 지워지고 지금 바로 회원에게 보여요", cancel: "그대로 두기", ok: "지금 공개", onOk: function(){ askOpen(v, 0, function(){ quickVis(v, false); }); } });   /* #578 ⓔ 전에 공개했던 강의면 이어서 물음 */
        return;
      }
      if (!isPubV(v) && !saving){ askOpen(v, 0, function(){ quickVis(v, false); }); return; }   /* #578 ② */
      quickVis(v, false); return;
    }
    if (act === "lcopyI"){ copyLink(v); return; }   /* #290 카드 아래 줄 */
    if (act === "shareI"){ shareOpen(v, b); return; }   /* #456 */
    if (act === "schI"){ Sch.open(v, b); return; }
    if (act === "visSet"){ var nv = b.dataset.val === "1"; if (v.visible !== nv){ v.visible = nv; markDirty(); render(); } return; }
    if (act === "refetch"){ fetchVideo(v, true); v.files.forEach(function(f){ if (f.link.trim()) fetchFile(f); }); return; }
    if (act === "addFile"){ v.files.push({ name:"", type:"", link:"", size:"", _st:"" }); markDirty(); render(); var el = $("v" + i + "f" + (v.files.length - 1) + "l"); if (el) el.focus(); return; }
    if (act === "fdel"){ v.files.splice(+b.dataset.f, 1); markDirty(); render(); return; }
    if (act === "del"){
      if (!v._oid){ V.splice(i, 1); openV = null; markDirty(); render(); toast("새 강의를 지웠어요"); return; }
      var dk = v._oid;
      Modal.ask({ title: "이 강의를 삭제할까요?", body: "사이트와 공유 주소에서 바로 사라지고 되돌릴 수 없어요.", ok: "삭제", onOk: function(){ quickDel(false, dk); } });
      return;
    }
    if (act === "delYes"){
      if (!v._oid){ V.splice(i, 1); armedDel = null; openV = null; markDirty(); render(); toast("새 강의를 지웠어요"); return; }
      quickDel(false, v._oid); return;
    }
  }
  function onKey(e){
    /* 공개 설정: 화살표 키로 고르기 */
    if (/^Arrow(Left|Right)$/.test(e.key) && e.target.getAttribute("role") === "radio" && e.target.classList.contains("seg")){
      var sib = e.key === "ArrowRight" ? e.target.nextElementSibling : e.target.previousElementSibling;
      if (sib){
        e.preventDefault(); var grp = sib.parentElement.getAttribute("aria-labelledby"), val = sib.dataset.val; sib.click();
        var again = document.querySelector('[aria-labelledby="' + grp + '"] .seg[data-val="' + val + '"]'); if (again) again.focus();
      }
    }
  }
  /* #225 연령대 칸을 벗어나면 숫자만 넣은 것에 '세'를 붙여 보여 줌(70 → 70세) */
  $("editor").addEventListener("focusout", function(e){
    var t = e.target; if (!t || t.dataset.rk !== "band") return;
    var v = SC.bandFix(t.value); if (v !== t.value.trim()){ t.value = v; rInput(t); }
  });
  ["videos", "editor"].forEach(function(k){
    $(k).addEventListener("input", onInput);
    $(k).addEventListener("click", onClick);
    $(k).addEventListener("keydown", onKey);
  });
  $("addVideo").addEventListener("click", function(){
    leaveEdit(addGo);
  });
  function addGo(){
    dropBlank();
    if (view.cat === RID){ addMonth(); return; }
    var v = { id:"", _url:"", title:"", channel:"", description:"", duration:"", date:"", _st:"", category:view.cat, visible:true, files:[{ name:"", type:"", link:"", size:"", _st:"" }] };
    data.videos.unshift(v); openV = v; armedDel = null; render(true);
    var el = $("v0url"); if (el) el.focus();
  }
  document.querySelectorAll("[data-site]").forEach(function(el){
    el.addEventListener("input", function(){ if (!pgCan("t")) return; data.site[el.dataset.site] = el.value; markDirty(); if (el.dataset.site === "notice") paintNtp(); });
  });
  /* #51 편집 칸 맨 아래 줄 · 사이트 문구 칸 */
  $("efSave").addEventListener("click", function(){ save(); });
  $("efUndo").addEventListener("click", function(){
    var isR = view.cat === RID, obj = isR ? openM : openV;
    if (obj && (isR ? obj._new : !obj._oid)){ revert(); dropBlank(); openV = openM = openA = null; render(); return; }   /* 새 달 · 새 강의: 취소 */
    revert(true); toast("저장한 상태로 되돌렸어요");
  });
  $("noticeSave").addEventListener("click", function(){ save(); });
  $("noticeUndo").addEventListener("click", function(){ revert(); });
  document.addEventListener("keydown", function(e){ if ((e.ctrlKey || e.metaKey) && e.key === "s"){ e.preventDefault(); if (dirty) save(); } });

  function confirmLeave(){ toast("저장하지 않은 변경이 있어요. 먼저 저장해 주세요"); return false; }
  window.addEventListener("beforeunload", function(e){ if (dirty){ e.preventDefault(); e.returnValue = ""; } });


  /* ================= 사이트 업데이트: 내 폴더를 읽어 바뀐 파일만 한 번에 올림 ================= */
  (function(){
    var CHK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    function log(html){ var li = document.createElement("li"); li.innerHTML = html; $("updLog").appendChild(li); return li; }
    function b64bytes(buf){ var b = new Uint8Array(buf), s = "", CH = 0x8000; for (var i = 0; i < b.length; i += CH) s += String.fromCharCode.apply(null, b.subarray(i, i + CH)); return btoa(s); }
    function allowed(path){ return !/^data\//.test(path) && /^(index\.html|admin\.html|404\.html|README\.md|\.nojekyll|assets\/[\w.\-]+)$/.test(path); }
    /* git 방식 파일 지문(blob sha) — 바뀐 파일만 고르는 데 사용 */
    function blobSha(buf){
      var b = new Uint8Array(buf), head = new TextEncoder().encode("blob " + b.length + "\0"), all = new Uint8Array(head.length + b.length);
      all.set(head, 0); all.set(b, head.length);
      return crypto.subtle.digest("SHA-1", all).then(function(h){ return Array.prototype.map.call(new Uint8Array(h), function(x){ return (x < 16 ? "0" : "") + x.toString(16); }).join(""); });
    }

    /* ---- 폴더 기억 (크롬·엣지: 한 번 고르면 다음부터 버튼만) ---- */
    var canFS = typeof window.showDirectoryPicker === "function";
    function idb(){ return new Promise(function(res, rej){ var r = indexedDB.open("sc-admin", 1); r.onupgradeneeded = function(){ r.result.createObjectStore("kv"); }; r.onsuccess = function(){ res(r.result); }; r.onerror = function(){ rej(r.error); }; }); }
    function kvGet(k){ return idb().then(function(db){ return new Promise(function(res){ var q = db.transaction("kv").objectStore("kv").get(k); q.onsuccess = function(){ res(q.result || null); }; q.onerror = function(){ res(null); }; }); }).catch(function(){ return null; }); }
    function kvSet(k, v){ return idb().then(function(db){ return new Promise(function(res){ var t = db.transaction("kv", "readwrite"); t.objectStore("kv").put(v, k); t.oncomplete = res; t.onerror = res; }); }).catch(function(){}); }
    var dirHandle = null;
    function showFolder(){
      $("updFolder").innerHTML = dirHandle
        ? '<span>폴더 <b>' + esc(dirHandle.name) + '</b></span><button type="button" class="k-lnk" id="updChange">바꾸기</button>'
        : '<span class="k-note">' + (canFS ? '처음 한&nbsp;번 <b>sdp_edu</b> 폴더를 고르면 다음부터는 버튼만 누르면 돼요.' : '누를 때마다 <b>sdp_edu</b> 폴더를 골라 주세요.') + '</span>';
      var c = $("updChange"); if (c) c.onclick = function(){ pickDir().then(function(h){ if (h) run(); }); };
    }
    if (canFS) kvGet("dir").then(function(h){ dirHandle = h; showFolder(); }); else showFolder();

    function pickDir(){
      var opt = { id:"sc-site", mode:"read" }; if (dirHandle) opt.startIn = dirHandle;   /* 지난번 sdp_edu 폴더에서 바로 열림 → [폴더 선택]만 누르면 됨 */
      return window.showDirectoryPicker(opt).then(function(h){
        return h.getFileHandle("index.html").then(function(){ return h.getFileHandle("admin.html"); }).then(function(){
          dirHandle = h; kvSet("dir", h); showFolder(); return h;
        }).catch(function(){ toast("sdp_edu 폴더를 골라 주세요. 그 안에 index.html이 있어야 해요"); return null; });
      }).catch(function(e){
        /* 11-23 폴더 고르는 창을 닫으면 아무 반응이 없는 것처럼 보여서 알려 줌 */
        toast(e && e.name === "AbortError" ? "sdp_edu 폴더를 선택해야 업데이트할 수 있어요" : "폴더 고르는 창을 열지 못했어요 · 다시 눌러 주세요");
        return null;
      });
    }
    function ensurePerm(h){
      var o = { mode:"read" };
      return h.queryPermission(o).then(function(p){ return p === "granted" ? p : h.requestPermission(o); }).then(function(p){ return p === "granted"; });
    }
    function readDir(h){
      var out = [];
      function walk(dir, prefix, depth){
        var it = dir.values(), chain = Promise.resolve();
        function next(){
          return it.next().then(function(r){
            if (r.done) return;
            var e = r.value, path = prefix + e.name;
            var p = e.kind === "file"
              ? (allowed(path) ? e.getFile().then(function(f){ out.push({ path:path, file:f }); }) : Promise.resolve())
              : (depth < 1 && e.name === "assets" ? walk(e, path + "/", depth + 1) : Promise.resolve());
            return p.then(next);
          });
        }
        return next();
      }
      return walk(h, "", 0).then(function(){ return out; });
    }

    /* ---- 올리기: 바뀐 파일만 커밋 1개로 ---- */
    var busy = false;
    function setBusy(b, label){
      busy = b;
      var btn = $("updRun");
      btn.disabled = $("nxRun").disabled = b; btn.classList.toggle("busy", b);
      btn.innerHTML = b ? '<span class="spin" aria-hidden="true"></span>' + esc(label || "업데이트 중") : K.upload + "지금 업데이트";
      /* #52 맨 위 바 [업데이트] (마스터만) — 같은 일, 같은 상태 */
      var ub = $("barUpd"); ub.disabled = b; ub.setAttribute("aria-busy", b ? "true" : "false"); $("barUpdT").textContent = b ? "업데이트 중…" : "업데이트";
    }
    var fromBar = false;
    function siteV(s){ var m = /admin\.js\?v=(\d{8}[a-z]+)/.exec(s || ""); return m ? m[1] : ""; }
    /* 폴더가 지금 사이트보다 예전 것이면 올리지 않음(사이트가 예전으로 돌아가지 않게) */
    function oldFolder(items){
      var a = items.filter(function(x){ return x.path === "admin.html"; })[0]; if (!a) return Promise.resolve(false);
      return Promise.all([a.file.text(), fetch("admin.html?live=" + Date.now(), { cache:"no-store" }).then(function(r){ return r.ok ? r.text() : ""; }).catch(function(){ return ""; })])
        .then(function(p){ var f = siteV(p[0]), l = siteV(p[1]); return !!(f && l && f < l); });
    }
    function b64text(c){ var s = atob(String(c || "").replace(/\s/g, "")), u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; }
    /* 12-31 13:25 체크한 것만: 지금 사이트 글 + 항목별 조각(next/parts.json). 조각 = 수 n(그대로 n자) · [n, 지운 항목…] · ["넣은 글", 넣은 항목, 지운 항목…] */
    function nxWeave(base, segs, on){
      var at = 0, out = "";
      segs.forEach(function(g){
        if (typeof g === "number"){ out += base.substr(at, g); at += g; return; }
        var ins = typeof g[0] === "string", gone = g.slice(ins ? 2 : 1).some(function(k){ return on[k]; });
        if (ins){ if (on[g[1]] && !gone) out += g[0]; } else { if (!gone) out += base.substr(at, g[0]); at += g[0]; }
      });
      return out;
    }
    /* on = { 항목 번호: true } → [{ path, buf, sha }] · 지금 사이트가 만들 때와 다르거나 시험한 결과와 다르면 멈춤 */
    function nxPick(next, on, remote){
      if (!remote["next/parts.json"]) return Promise.reject({ status: 0 });
      return gh("/git/blobs/" + remote["next/parts.json"]).then(function(b){
        var P = JSON.parse(new TextDecoder().decode(b64text(b.content))), all = Object.assign({ 0: true }, on); if (P.v !== next.v) throw { status: 0 };
        return Promise.all(next.files.map(function(p){
          var f = P.files[p]; if (!f || !allowed(p) || (remote[p] || "") !== f.base) throw { status: 409 };
          return (f.base ? gh("/git/blobs/" + f.base).then(function(r){ return new TextDecoder("utf-8", { ignoreBOM: true }).decode(b64text(r.content)); }) : Promise.resolve("")).then(function(s){
            var buf = new TextEncoder().encode(nxWeave(s, f.w, all)).buffer, key = f.by.filter(function(k){ return all[k]; }).join(",");
            if (!f.base && !buf.byteLength) return null;
            return blobSha(buf).then(function(sha){ if (f.sum[key] !== sha.slice(0, 16)) throw { status: 0 }; return { path: p, buf: buf, sha: sha }; });
          });
        }));
      }).then(function(l){ return l.filter(Boolean); });
    }
    var nxSay = null;   /* 미리보기 창에서 누른 업데이트의 결과를 그 창에 알려 줌 */
    /* next = 미리보기로 올려 둔 것을 실제 사이트로(파일은 이미 저장소에 있음 · PC 폴더가 필요 없음) · pick = 체크한 것만일 때 { on, rest: 빠진 항목, no: 빠진 번호, memo } */
    function upload(items, next, pick){
      $("updLog").innerHTML = "";
      if (!next && !items.length){ log('<span class="pill bad">올릴 파일이 없어요. sdp_edu 폴더가 맞는지 확인해 주세요</span>'); if (fromBar) toast("올릴 파일이 없어요 · sdp_edu 폴더가 맞는지 확인해 주세요"); setBusy(false); return Promise.resolve(); }
      setBusy(true, "확인 중");
      var head, baseTree, remote = {};
      return gh("/git/ref/heads/" + encodeURIComponent(branch)).then(function(ref){
        head = ref.object.sha; return gh("/git/commits/" + head);
      }).then(function(c){
        baseTree = c.tree.sha; return gh("/git/trees/" + baseTree + "?recursive=1");
      }).then(function(t){
        (t.tree || []).forEach(function(e){ if (e.type === "blob") remote[e.path] = e.sha; });
        if (next && pick) return nxPick(next, pick.on, remote);
        if (next){
          var ls = next.files.map(function(p){ return { path:p, sha:remote[nextPath(p)], have:true }; });
          if (ls.some(function(x){ return !x.sha || !allowed(x.path); })) throw { status: 0, next: true };
          var ix = ls.filter(function(x){ return x.path === "index.html" && remote["index.html"] !== x.sha; })[0];
          return !ix ? ls : gh("/git/blobs/" + ix.sha).then(function(b){ var s = atob(String(b.content || "").replace(/\s/g, "")), u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); ix.buf = u.buffer; return ls; });
        }
        return Promise.all(items.map(function(x){
          return x.file.arrayBuffer().then(function(buf){
            var head16 = new TextDecoder("latin1").decode(new Uint8Array(buf).subarray(0, 16));
            if (/DocuRay/i.test(head16)) return { path:x.path, drm:true };
            return blobSha(buf).then(function(sha){ return { path:x.path, buf:buf, sha:sha }; });
          });
        }));
      }).then(function(list){
        var drm = list.filter(function(x){ return x.drm; });
        if (drm.length) log('<span class="pill bad">' + drm.length + '개 건너뜀</span> 보안 프로그램으로 암호화된 파일이에요: ' + drm.map(function(x){ return esc(x.path); }).join(", "));
        var changed = list.filter(function(x){ return !x.drm && remote[x.path] !== x.sha; });
        if (!changed.length){ log('<span class="pill ok">이미 최신이에요</span> 바뀐 파일이 없어요.'); if (fromBar) toast("이미 최신이에요 · 바뀐 파일이 없어요"); if (nxSay) nxSay("done"); return null; }
        setBusy(true, "올리는 중");
        if (fromBar) toast("사이트 업데이트를 시작했어요 · 1~2분 걸려요");
        /* 홈(index.html)이 바뀌면 강의별 공유 페이지·메뉴 페이지도 같은 커밋에서 새로 만듦 */
        var idx = changed.filter(function(x){ return x.path === "index.html"; })[0], pages = Promise.resolve([]);
        if (idx && canSave){
          var out = cleanData(), tpl = new TextDecoder().decode(idx.buf);
          pages = Promise.all(out.videos.map(function(v){ return bestThumb(v.id, v.tv); })).then(function(th){
            var tsha = {}; Object.keys(remote).forEach(function(p){ if (/^assets\/research\/t5-/.test(p)) tsha[p] = remote[p]; });   /* #246 공유 그림 지문 그대로 */
            var built = builtPages(tpl, out, th, cleanResearch(), tsha);
            return built.concat(staleShare(remote, built));
          });
        }
        return Promise.all([pages].concat(changed.map(function(x){
          if (x.have) return { path:x.path, mode:"100644", type:"blob", sha:x.sha };
          return gh("/git/blobs", { method:"POST", body: JSON.stringify({ content: b64bytes(x.buf), encoding:"base64" }) })
            .then(function(r){ return { path:x.path, mode:"100644", type:"blob", sha:r.sha }; });
        }))).then(function(all){
          var tree = all.slice(1).concat(all[0]);
          return gh("/git/trees", { method:"POST", body: JSON.stringify({ base_tree: baseTree, tree: tree }) });
        }).then(function(t){
          return gh("/git/commits", { method:"POST", body: JSON.stringify({ message: "사이트 업데이트 " + (next ? next.no + " " : "") + "(" + changed.length + "개 파일" + (pick ? " · 제외 " + pick.no.join(",") : "") + ")", tree: t.sha, parents:[head] }) });
        }).then(function(c){
          showLast(c.committer && c.committer.date); Deploy.expect(c.sha, true);   /* 12-11 사용자: 사이트 업데이트가 반영되면 저절로 새로고침 */
          return gh("/git/refs/heads/" + encodeURIComponent(branch), { method:"PATCH", body: JSON.stringify({ sha: c.sha }) });
        }).then(function(){
          var names = changed.map(function(x){ return x.path.replace(/^assets\//, ""); });
          var all = names.join(", ");
          log('<span class="pill ok nodot">' + CHK + changed.length + '개&nbsp;올림</span><span class="names" title="' + esc(all) + '">' + esc(all) + '</span>').className = "one";
          Audit.add([{ t: "set:update", x: "사이트 업데이트 " + (next ? next.no + " " : "") + "· 파일 " + changed.length + "개" + (pick ? " · 제외 " + pick.no.join(", ") : "") }]);
          if (pick) nxRest(next, pick, 3, nxSay); else if (nxSay) nxSay("done");
          return changed;
        });
      }).then(function(changed){
        if (!changed) return;
        return waitLive(changed);
      }).catch(function(e){
        if (nxSay) nxSay("fail", "업데이트하지 못했어요. 다시 시도해 주세요.");
        if (fromBar) toast(pgUpd() ? "업데이트하지 못했어요. 다시 시도해 주세요." : "업데이트하지 못했어요 · 설정 → 사이트 업데이트에서 자세히 볼 수 있어요");
        log('<span class="pill bad">올리지 못했어요</span> ' + (e.status === 409 || e.status === 422 ? "다른 저장과 겹쳤어요. 잠시 후 다시 시도해 주세요." : e.status === 403 || e.status === 404 ? "토큰 권한을 확인해 주세요." : "인터넷 연결을 확인하고 다시 눌러 주세요."));
      }).then(function(){ setBusy(false); });
    }
    /* 실제 사이트(홈 포함)에 반영될 때까지 확인 */
    function waitLive(changed, msg){
      changed = changed.filter(function(x){ return x.path !== ".nojekyll"; });
      if (!changed.length) return Promise.resolve();
      setBusy(true, "사이트 반영 중");
      var li = log(""); li.className = "stat";
      function show(h){ li.innerHTML = h; }
      show('<span class="spin" aria-hidden="true"></span><span>사이트에 반영하는 중 <span class="nowrap">(보통 1~2분)</span></span>');
      var started = Date.now();
      return new Promise(function(res){
        function check(){
          Promise.all(changed.map(function(x){
            return fetch(x.path + "?live=" + Date.now(), { cache:"no-store" }).then(function(r){ return r.ok ? r.arrayBuffer().then(blobSha) : ""; }).catch(function(){ return ""; })
              .then(function(sha){ return sha === x.sha; });
          })).then(function(ok){
            var done = ok.filter(Boolean).length;
            if (done === changed.length){
              show('<span class="pill ok nodot">' + CHK + '반영&nbsp;완료</span><button type="button" class="linkbtn" id="updReload">새로고침</button>');
              $("updReload").onclick = function(){ location.reload(); };
              toast(msg || "업데이트가 홈과 관리자에 반영됐어요"); return res();
            }
            if (Date.now() - started > 6 * 60 * 1000){ show('<span class="pill warn">반영이 늦어지고 있어요</span> 몇 분 뒤 새로고침해 보세요'); return res(); }
            show('<span class="spin" aria-hidden="true"></span><span>사이트에 반영하는 중 <span class="nowrap">' + done + '/' + changed.length + '</span></span>');
            setTimeout(check, 6000);
          });
        }
        setTimeout(check, 8000);
      });
    }

    function run(e){
      if (busy) return;
      fromBar = !!(e && e.currentTarget && e.currentTarget.id === "barUpd");
      if (!fromBar) $("updBox").open = true;
      if (!canSave){ $("updLog").innerHTML = ""; log('<span class="pill bad">로그인을 해야 업데이트할 수 있어요</span>'); if (fromBar) toast(verifying ? "최신 목록을 확인하는 중이에요. 잠시 후 다시 시도해 주세요" : "사이트 연결이 끊겨서 업데이트할 수 없어요"); return; }
      if (!canFS){ $("updPick").click(); return; }
      /* 11-23 누르자마자 아이콘이 돌며 '업데이트 중…'(폴더를 고르거나 허용하는 동안에도) — 그만두면 원래대로 */
      setBusy(true, "폴더 확인 중");
      var h = dirHandle, uploading = false;
      (h ? Promise.resolve(h) : kvGet("dir").then(function(x){ if (x){ dirHandle = x; showFolder(); return x; } return pickDir(); })).then(function(h2){
        if (!h2) return;
        /* 11-23 크롬을 다시 열면 폴더 읽기 허용이 풀리는데, 그때 뜨는 '허용' 말풍선이 주소창 쪽에 작게 떠서(또는 조용히 막혀서) 아무 반응이 없는 것처럼 보였음
           → 허용이 풀려 있으면 말풍선 대신 폴더 고르는 창을 바로 띄움(지난번 폴더에서 열려 [폴더 선택]만 누르면 허용까지 한 번에) */
        return h2.queryPermission({ mode:"read" }).then(function(p){
          if (p === "granted") return h2;
          toast("sdp_edu 폴더가 열리면 [폴더 선택]을 눌러 주세요");
          return pickDir();
        }).then(function(h3){
          if (!h3) return;
          uploading = true;
          return readDir(h3).then(function(items){ return oldFolder(items).then(function(old){
            if (!old) return upload(items);
            $("updLog").innerHTML = ""; log('<span class="pill bad">업데이트 안 됨</span> 폴더에 있는 파일이 이전 버전이에요.'); setBusy(false);
          }); });
        });
      }).catch(function(){ toast("폴더를 읽지 못했어요. ‘바꾸기’로 폴더를 다시 골라 주세요"); })
        .then(function(){ if (!uploading) setBusy(false); });
    }
    $("updRun").addEventListener("click", run);
    /* ---- 미리보기로 올려 둔 새 버전(저장소 next/) — 12-31 사용자: '사이트 업데이트' 권한이 있는 프로가 자기 PC에서 바로 보고 올림 ----
       next/next.json = { v 버전, no 배포 번호, note 바뀐 것, files 올릴 파일, gate 필요한 창구 버전 } · html은 .txt를 붙여 둠(사이트처럼 열리지 않게) · preview.html + pv.js = 가짜 데이터로 도는 화면 */
    var NX = null, nxAt = 0;
    function nextPath(p){ return "next/" + p + (/\.html$/.test(p) ? ".txt" : ""); }
    function nxCan(){ return !!(adminSes && (adminSes.master || pgUpd())); }
    function nxPaint(){ $("barPv").hidden = !(NX && nxCan()); }
    function nxLoad(){
      if (!canSave || !nxCan()){ NX = null; nxPaint(); return Promise.resolve(null); }
      nxAt = Date.now();
      return gh("/contents/next/next.json?ref=" + encodeURIComponent(branch)).then(function(r){
        var o = JSON.parse(decodeURIComponent(escape(atob(String(r.content || "").replace(/\s/g, "")))));
        NX = o && /^\d{8}[a-z]+$/.test(o.v) && o.v > SITE_V && Array.isArray(o.files) && o.files.length ? o : null; nxPaint(); return NX;
      }).catch(function(e){ if (e && e.status === 404){ NX = null; nxPaint(); return null; } throw e; });
    }
    nextLoad = function(soft){ if (soft && nxAt && Date.now() - nxAt < 60000){ nxPaint(); return; } nxLoad().catch(function(){}); };
    window.addEventListener("focus", function(){ nextLoad(true); });
    $("barPv").addEventListener("click", function(){ window.open("next/preview.html?as=u&v=" + encodeURIComponent(NX ? NX.v : "") + (NX && /^#\/[\w\/]*$/.test(NX.open || "") ? NX.open : "#/onboarding"), "_blank", "noopener"); });
    /* ---- 수정된 내용 체크(12-31 13:25 사용자): 체크한 것만 업데이트 · 체크 안 한 것 = 보완 요청 ----
       체크는 창구에 두고 여러 컴퓨터가 같이 봄. 미리보기 창은 로그인을 모르므로 같은 브라우저의 이 화면이 대신 물어봄(BroadcastChannel) */
    var NXS = null, nxQ = Promise.resolve(), nxCh = null; try { nxCh = new BroadcastChannel("sdp-nx"); } catch (e) {}
    function nxTell(m){ if (nxCh) nxCh.postMessage(m); }
    function nxCall(act, v, o){
      return (nxQ = nxQ.catch(function(){}).then(function(){ return gateFetch(Object.assign({ action: act, sid: adminSes && adminSes.sid, v: v }, o || {})); }).then(function(r){
        if (!r || !r.ok) throw r; NXS = r; nxTell({ t:"state", v: r.v, c: r.c }); return r;
      }));
    }
    if (nxCh) nxCh.onmessage = function(e){
      var m = e.data || {}; if (!NX || !nxCan() || m.v !== NX.v || !/^(hello|set|go)$/.test(m.t)) return;
      if (m.t === "go"){ nxRemote(m); return; }
      (m.t === "set" ? nxCall("nxSet", NX.v, { i: +m.i, on: m.on === true }) : nxCall("nxGet", NX.v)).catch(function(){ nxTell({ t:"err", v: m.v }); });
    };
    function nxRest(n, pick, left, say){
      gateFetch({ action:"nxDone", sid: adminSes.sid, v: n.v, no: n.no, rest: pick.rest, memo: pick.memo }).then(function(r){ if (!r || !r.ok) throw r; if (say) say("done", "rest"); })
        .catch(function(){ if (left > 1){ setTimeout(function(){ nxRest(n, pick, left - 1, say); }, 4000); return; } if (say) say("done", "norest"); toast("보완 요청을 저장하지 못했어요. [개발]에 글을 작성해 주세요."); });
    }
    /* 체크했고, 함께 있어야 하는 항목도 모두 체크한 것 */
    function nxOn(n, ck){
      var need = n.need || {}, on = {}; (n.note || []).forEach(function(x, i){ if (ck[i + 1]) on[i + 1] = true; });
      for (var again = true; again;){ again = false; Object.keys(on).forEach(function(k){ if ((need[k] || []).some(function(q){ return !on[q]; })){ delete on[k]; again = true; } }); }
      return on;
    }
    /* on에 있는 항목만 업데이트하고 나머지는 보완 요청으로 */
    function nxGo(n, on, memo, say){
      var note = n.note || [], no = [], pick; note.forEach(function(x, i){ if (!on[i + 1]) no.push(i + 1); });
      if (no.length) pick = { on: on, no: no, rest: no.map(function(k){ return k + ". " + note[k - 1]; }), memo: memo };
      nxSay = say || null;
      function fail(s){ toast(s); if (say) say("fail", s); setBusy(false); }
      return (n.gate ? gateFetch({ action:"ping" }).then(function(p){ return +p.v >= +n.gate; }) : Promise.resolve(true)).then(function(ok){
        if (!ok) return fail("Apps Script를 배포해야 업데이트할 수 있어요. 소희수 프로에게 문의해 주세요.");
        return upload([], n, pick).then(nxLoad);
      }).catch(function(){ fail("업데이트하지 못했어요. 다시 시도해 주세요."); }).then(function(){ nxSay = null; });
    }
    /* 미리보기 창의 [업데이트] — 관리자 화면이 여러 개 열려 있어도 한 곳에서 한 번만 */
    function nxRemote(m){
      if (!navigator.locks || typeof m.id !== "string") return;
      navigator.locks.request("sdp-nx-go", { ifAvailable: true }, function(lock){
        var last = ""; try { last = localStorage.getItem("sdp-nx-id"); } catch (e) {} if (!lock || last === m.id) return;
        try { localStorage.setItem("sdp-nx-id", m.id); } catch (e) {}
        function say(s, x){ nxTell({ t:"go", v: m.v, id: m.id, s: s, m: x || "" }); }
        if (busy) return say("fail", "업데이트 중이에요. 잠시 후 다시 시도해 주세요.");
        if (!canSave) return say("fail", "사이트 연결이 끊겨서 업데이트할 수 없어요.");
        say("busy"); fromBar = true; setBusy(true, "확인 중");
        return nxLoad().then(function(n){
          if (!n || n.v !== m.v){ setBusy(false); return say("fail", "이미 업데이트했거나 새 미리보기가 있어요. 새로고침해 주세요."); }
          return nxCall("nxGet", n.v).then(function(r){
            var on = nxOn(n, r.c), cnt = Object.keys(on).length;
            if (Object.keys(r.c).sort().join() !== String(m.c)){ setBusy(false); return say("fail", "체크한 내용이 변경됐어요. 확인하고 다시 시도해 주세요."); }
            if (!cnt || (!n.parts && cnt !== (n.note || []).length)){ setBusy(false); return say("fail", "모두 체크해야 업데이트할 수 있어요."); }
            return nxGo(n, on, String(m.memo || "").slice(0, 2000), say);
          });
        }).catch(function(){ setBusy(false); say("fail", "업데이트하지 못했어요. 다시 시도해 주세요."); });
      });
    }
    function nxAsk(n){
      var note = n.note || [], ck = {}, c0 = (NXS && NXS.v === n.v && NXS.c) || {}; note.forEach(function(x, i){ ck[i + 1] = !!c0[i + 1]; });
      Modal.show('<span class="mi">' + K.upload + '</span><h3 id="modalT">사이트를 업데이트할까요?</h3><p>체크한 내용만 업데이트돼요.</p><div class="nx-l">' +
        note.map(function(x, i){ var k = i + 1; return '<label class="nx-ck"><input type="checkbox" data-i="' + k + '"' + (ck[k] ? " checked" : "") + '><span>' + k + '. ' + esc(x) + '<small hidden></small></span></label>'; }).join("") + '</div>' +
        '<div class="nx-m"><label for="nxMemo">보완할 내용</label><textarea id="nxMemo" maxlength="2000" rows="3" placeholder="체크하지 않은 내용의 보완할 점을 작성해 주세요."></textarea></div>' +
        '<div class="bt"><button type="button" class="bb g rp" data-close>취소</button><button type="button" class="bb p rp" data-ok>업데이트</button></div>', "nx");
      var box = $("modalBox"), okB = box.querySelector("[data-ok]"), on;
      function paint(){
        on = nxOn(n, ck); var cnt = Object.keys(on).length, all = cnt === note.length;
        box.querySelectorAll("[data-i]").forEach(function(c){
          var k = +c.dataset.i, sm = c.parentNode.querySelector("small"), miss = ck[k] && !on[k] ? (n.need[k] || []).filter(function(q){ return !on[q]; }) : [];
          c.checked = ck[k]; sm.hidden = !miss.length; sm.textContent = miss.length ? miss.join(", ") + "번도 체크해야 업데이트할 수 있어요." : "";
        });
        box.querySelector(".nx-m").hidden = all; okB.disabled = note.length > 0 && !(all || (n.parts && cnt));
        box.querySelector("p").textContent = n.parts || all ? "체크한 내용만 업데이트돼요." : "모두 체크해야 업데이트할 수 있어요.";
      }
      paint();
      box.querySelector(".nx-l").addEventListener("change", function(e){
        var k = +e.target.dataset.i, v = e.target.checked; ck[k] = v; paint();
        nxCall("nxSet", n.v, { i: k, on: v }).catch(function(){ if (!document.contains(okB)) return; ck[k] = !v; paint(); toast("체크를 저장하지 못했어요. 다시 시도해 주세요."); });
      });
      okB.addEventListener("click", function(){
        var memo = $("nxMemo").value.trim(); Modal.close(); if (busy) return; setBusy(true, "확인 중"); nxGo(n, on, memo);
      });
    }
    function runNext(){
      if (busy) return; fromBar = true;
      if (!canSave){ toast(verifying ? "최신 목록을 확인하는 중이에요. 잠시 후 다시 시도해 주세요" : "사이트 연결이 끊겨서 업데이트할 수 없어요"); return; }
      setBusy(true, "확인 중");
      nxLoad().then(function(n){ return n ? nxCall("nxGet", n.v).then(function(){ return n; }) : null; })
        .then(function(n){ setBusy(false); if (n) nxAsk(n); else toast("업데이트할 내용이 없어요"); }, function(){ setBusy(false); toast("업데이트 내용을 불러오지 못했어요. 다시 시도해 주세요."); });
    }
    $("barUpd").addEventListener("click", runNext);
    /* 마스터: PC의 sdp_edu/next 폴더 → 저장소 next/ (실제 사이트는 안 바뀜) */
    function nxFiles(h){
      var out = [];
      function one(dir, pre){ var it = dir.values(); function go(){ return it.next().then(function(r){ if (r.done) return; var e = r.value, p = pre + e.name;
        return (e.kind === "file" ? (/^(preview\.html|pv\.js|next\.json|parts\.json|(index|admin|404)\.html\.txt|assets\/[\w.\-]+)$/.test(p) ? e.getFile().then(function(f){ return f.arrayBuffer(); }).then(function(b){ out.push({ path:"next/" + p, buf:b }); }) : Promise.resolve()) : (!pre && e.name === "assets" ? one(e, "assets/") : Promise.resolve())).then(go); }); } return go(); }
      return h.getDirectoryHandle("next").then(function(d){ return one(d, ""); }).then(function(){ return out; });
    }
    $("nxRun").addEventListener("click", function(){
      if (busy) return; fromBar = false; $("updLog").innerHTML = "";
      if (!canSave){ log('<span class="pill bad">로그인을 해야 업데이트할 수 있어요</span>'); return; }
      setBusy(true, "미리보기 올리는 중");
      var head, base, remote = {}, files, n;
      (dirHandle ? ensurePerm(dirHandle).then(function(ok){ return ok ? dirHandle : null; }) : pickDir()).then(function(h){ if (!h) throw { msg:"폴더를 읽지 못했어요." }; return nxFiles(h); }).then(function(fs){
        files = fs; var j = fs.filter(function(x){ return x.path === "next/next.json"; })[0]; if (!j) throw { msg:"미리보기로 올릴 파일이 없어요." };
        n = JSON.parse(new TextDecoder().decode(j.buf)); if (!(n.v > SITE_V)) throw { msg:"폴더에 있는 미리보기가 이전 버전이에요." };
        if (fs.some(function(x){ return /DocuRay/i.test(new TextDecoder("latin1").decode(new Uint8Array(x.buf).subarray(0, 16))); })) throw { msg:"보안 프로그램으로 암호화된 파일이 있어요." };
        if (n.files.some(function(p){ return !allowed(p) || !fs.some(function(x){ return x.path === nextPath(p); }); })) throw { msg:"미리보기에 빠진 파일이 있어요." };
        return gh("/git/ref/heads/" + encodeURIComponent(branch));
      }).then(function(r){ head = r.object.sha; return gh("/git/commits/" + head); }).then(function(c){ base = c.tree.sha; return gh("/git/trees/" + base + "?recursive=1"); }).then(function(t){
        t.tree.forEach(function(e){ if (e.type === "blob") remote[e.path] = e.sha; });
        return Promise.all(files.map(function(x){ return blobSha(x.buf).then(function(s){ x.sha = s; }); }));
      }).then(function(){
        var keep = {}, tree = [], nw = files.filter(function(x){ keep[x.path] = 1; return remote[x.path] !== x.sha; });
        /* 글꼴 · 그림은 이미 저장소에 있는 것을 가리키기만 함 */
        Object.keys(remote).forEach(function(p){ var q = "next/" + p; if (/^assets\/[\w.\-]+\.(woff2|png)$/.test(p) && !keep[q]){ keep[q] = 1; if (remote[q] !== remote[p]) tree.push({ path:q, mode:"100644", type:"blob", sha:remote[p] }); } });
        Object.keys(remote).forEach(function(p){ if (/^next\//.test(p) && !keep[p]) tree.push({ path:p, mode:"100644", type:"blob", sha:null }); });
        if (!nw.length && !tree.length) return null;
        return Promise.all(nw.map(function(x){ return gh("/git/blobs", { method:"POST", body: JSON.stringify({ content: b64bytes(x.buf), encoding:"base64" }) }).then(function(r){ tree.push({ path:x.path, mode:"100644", type:"blob", sha:r.sha }); }); }))
          .then(function(){ return gh("/git/trees", { method:"POST", body: JSON.stringify({ base_tree: base, tree: tree }) }); })
          .then(function(t){ return gh("/git/commits", { method:"POST", body: JSON.stringify({ message: "미리보기 " + n.no, tree: t.sha, parents:[head] }) }); })
          .then(function(c){ Deploy.expect(c.sha); return gh("/git/refs/heads/" + encodeURIComponent(branch), { method:"PATCH", body: JSON.stringify({ sha: c.sha }) }); })
          .then(function(){ Audit.add([{ t:"set:update", x:"미리보기 " + n.no + " 올림" }]); return nw; });
      }).then(function(nw){
        nextLoad();
        if (!nw || !nw.length){ log('<span class="pill ok">변경 없음</span> 이미 올린 미리보기예요.'); return; }
        log('<span class="pill ok nodot">' + CHK + '미리보기 ' + esc(n.no) + '&nbsp;올림</span><span class="names">[업데이트]를 해야 사이트에 반영돼요.</span>').className = "one";
        return waitLive(nw, "미리보기를 확인할 수 있어요");
      }).catch(function(e){ log('<span class="pill bad">미리보기를 올리지 못했어요</span> ' + esc((e && e.msg) || "잠시 후 다시 시도해 주세요.")); }).then(function(){ setBusy(false); });
    });
    $("updPick").addEventListener("change", function(){
      var picked = Array.prototype.slice.call(this.files || []); this.value = "";
      var items = picked.map(function(f){ var rel = (f.webkitRelativePath || f.name).split("/"); rel.shift(); return { file:f, path:rel.join("/") }; })
        .filter(function(x){ return allowed(x.path); });
      upload(items);
    });
  })();

  /* ================= 마지막 업데이트 시각 ================= */
  function showLast(iso){
    var d = iso ? new Date(iso) : null;
    if (!d || isNaN(d)) return;
    var z = function(n){ return (n < 10 ? "0" : "") + n; };
    $("updSum").innerHTML = "<span>" + (d.getMonth() + 1) + "월 " + d.getDate() + "일 " + z(d.getHours()) + ":" + z(d.getMinutes()) + "</span>";
  }
  function lastUpdate(){
    gh("/commits?sha=" + encodeURIComponent(branch) + "&per_page=1").then(function(list){
      var c = list && list[0]; if (c) showLast(c.commit.committer.date);
    }).catch(function(){});
  }

  /* ================= 사이트 반영 상태 원 (깃헙 액션의 주황/초록) =================
     주황: 반영 중 · 초록: 반영 완료 · 빨강: 실패. 누르면 깃헙 액션 화면. */
  var Deploy = (function(){
    var el = $("svs"), timer = null, want = "", wantAt = 0, wantFrom = 0, started = false, noAuth = false, reloadOn = false;
    /* 사이트 업데이트(새 화면 코드)가 반영되면 새 버전으로 저절로 새로고침 — 온보딩북 쓰던 내용은 이 브라우저에 보관된 채로 */
    function reloadNow(){
      reloadOn = false;
      try { if (window.OBEdit && window.OBEdit.isOpen()) window.OBEdit.quiet(); } catch (e) {}
      toast("새 버전이 사이트에 반영됐어요 · 새로고침할게요");
      setTimeout(function(){ location.reload(); }, 1500);
    }
    function runs(){
      var url = "https://api.github.com/repos/" + owner + "/" + repo + "/actions/runs?per_page=1";
      var h = { "Accept":"application/vnd.github+json" };
      if (token && !noAuth) h.Authorization = "Bearer " + token;
      return fetch(url, { headers:h, cache:"no-store" }).then(function(r){
        /* 토큰에 액션 읽기 권한이 없으면 토큰 없이 다시 (공개 저장소라 가능) */
        if ((r.status === 401 || r.status === 403 || r.status === 404) && h.Authorization){ noAuth = true; return runs(); }
        if (!r.ok) throw new Error(r.status);
        return r.json();
      });
    }
    function hm(iso){ var d = new Date(iso), z = function(n){ return (n < 10 ? "0" : "") + n; }; return isNaN(d) ? "" : z(d.getHours()) + ":" + z(d.getMinutes()); }
    /* #51 맨 위 바 칸: 사이트 반영 상태만 (이름 · 시각 없음) */
    var TXT = { ok: '<span class="s1">사이트 </span>반영 완료', run: '<span class="s1">사이트에 </span>반영 중<span class="t2"> · 1~2분</span>', bad: '<span class="s1">사이트 </span>반영 실패' };   /* #466 1280 ~ 1799는 '사이트(에)'를 뺌(CSS) */
    /* #80 말풍선(모든 관리자) · 누르면 반영 기록 새 탭은 마스터만 — 마스터가 아니면 링크 아님(누르면 말풍선만) */
    var TIP = { ok: ["사이트에 모두 반영됐어요"], run: ["저장한 내용을 사이트에 올리는 중이에요", "1~2분 걸려요", "다른 일 하셔도 돼요"], bad: ["사이트 반영이 실패했어요", "저장한 내용은 안전해요", "소희수 프로에게 알려 주세요"] };
    var lastAt = "", tipT = null;
    function isM(){ return !!(adminSes && adminSes.master); }
    function role(){
      if (isM()){ el.href = "https://github.com/" + owner + "/" + repo + "/actions"; el.target = "_blank"; el.removeAttribute("role"); el.removeAttribute("tabindex"); }
      else { el.removeAttribute("href"); el.removeAttribute("target"); el.setAttribute("role", "button"); el.setAttribute("tabindex", "0"); }
      el.classList.toggle("is-m", isM());
    }
    function ko(iso){ var d = new Date(iso), z = function(n){ return (n < 10 ? "0" : "") + n; }; return isNaN(d) ? "" : (d.getMonth() + 1) + "월 " + d.getDate() + "일 " + z(d.getHours()) + ":" + z(d.getMinutes()); }
    function tip(show){
      var t = $("svsTip"), st = el.dataset.st; clearTimeout(tipT);
      if (!show || !TIP[st]){ t.hidden = true; return; }
      /* 줄마다 따로(·로 잇지 않음) */
      var lines = st === "ok" ? (lastAt ? ["마지막 반영 " + ko(lastAt)] : []) : TIP[st].slice(1);
      $("svsTip1").textContent = TIP[st][0];
      $("svsTip2").innerHTML = lines.map(function(l){ return "<span>" + esc(l) + "</span>"; }).join("");
      $("svsTip2").hidden = !lines.length;
      t.hidden = false;
      var r = el.getBoundingClientRect(), w = t.offsetWidth, left = Math.max(8, Math.min(window.innerWidth - w - 8, r.left + r.width / 2 - w / 2));
      t.style.left = left + "px"; t.style.top = (r.bottom + 8) + "px"; t.style.setProperty("--tx", (r.left + r.width / 2 - left) + "px");
      if (show === "tap") tipT = setTimeout(function(){ t.hidden = true; }, 3000);
    }
    el.addEventListener("mouseenter", function(){ tip(true); });
    el.addEventListener("mouseleave", function(){ tip(false); });
    el.addEventListener("focus", function(){ tip(true); });
    el.addEventListener("blur", function(){ tip(false); });
    el.addEventListener("click", function(e){ role(); if (!isM()){ e.preventDefault(); tip("tap"); } });
    el.addEventListener("keydown", function(e){ if (!isM() && (e.key === "Enter" || e.key === " ")){ e.preventDefault(); tip("tap"); } });
    document.addEventListener("pointerdown", function(e){ if (!$("svsTip").hidden && !el.contains(e.target)) tip(false); }, true);
    window.addEventListener("scroll", function(){ if (!$("svsTip").hidden) tip(false); }, { passive:true });
    function set(st, text){
      el.dataset.st = st; $("svsT").innerHTML = TXT[st] || "";
      el.querySelector(".d").className = "d " + ({ ok:"ok", run:"run", bad:"er" }[st] || "");
      el.setAttribute("aria-label", st === "none" ? "사이트 반영 상태" : $("svsT").textContent);
      role(); if (!$("svsTip").hidden) tip(true);
    }
    function tick(){
      clearTimeout(timer);
      if (document.hidden){ timer = setTimeout(tick, 15000); return; }
      runs().then(function(j){
        var r = (j.workflow_runs || [])[0], busy;
        if (want && Date.now() - wantAt > 10 * 60 * 1000) want = "";
        /* #571 ⑤ 맨 위 실행이 내 커밋이 아니어도 내 업로드보다 나중에 시작했으면 그 빌드에 내 것도 들어 있음 → 그 실행을 따라감 */
        var mine = !!(want && r && (r.head_sha === want || wantFrom && Date.parse(r.run_started_at || r.created_at || "") >= wantFrom));
        if (want && !mine){ set("run", "사이트에 반영하는 중"); busy = true; }
        else if (!r){ set("none", ""); busy = false; }
        else if (r.status !== "completed"){ set("run", "사이트에 반영하는 중"); busy = true; }
        else if (r.conclusion === "cancelled" && Date.now() - Date.parse(r.updated_at || "") < 10 * 60 * 1000){ set("run", "사이트에 반영하는 중"); busy = true; }   /* 뒤 업로드가 앞 실행을 취소시킨 것 — 실패 아님 */
        else {
          var hit = mine; want = ""; busy = false;
          lastAt = r.updated_at || "";
          if (r.conclusion === "success"){ set("ok", "반영 완료 · " + hm(r.updated_at)); if (hit && reloadOn) reloadNow(); }
          else set("bad", "반영 실패 · 눌러서 깃헙 액션 확인");
        }
        timer = setTimeout(tick, busy ? 5000 : 90000);
      }).catch(function(){ timer = setTimeout(tick, 60000); });
    }
    return {
      start: function(){
        role();
        if (!started){ started = true; document.addEventListener("visibilitychange", function(){ if (!document.hidden) tick(); }); }
        tick();
      },
      expect: function(commitSha, reload, at){ want = commitSha || ""; wantAt = Date.now(); wantFrom = Date.parse(at || "") || 0; if (reload) reloadOn = true; set("run", "사이트에 반영하는 중"); clearTimeout(timer); timer = setTimeout(tick, 4000); }
    };
  })();

  /* ================= 로그인 (비밀번호로 토큰을 암호화해 data/auth.json 에 보관) ================= */
  var AUTH_PATH = "data/auth.json", ITER = 600000, authInfo = null;
  function u8(b64){ var s = atob(b64), a = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a; }
  function b64(u){ var s = ""; for (var i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s); }
  function deriveKey(pw, salt, iter){
    return crypto.subtle.importKey("raw", new TextEncoder().encode(pw), "PBKDF2", false, ["deriveKey"]).then(function(base){
      return crypto.subtle.deriveKey({ name:"PBKDF2", salt:salt, iterations:iter, hash:"SHA-256" }, base, { name:"AES-GCM", length:256 }, false, ["encrypt", "decrypt"]);
    });
  }
  function seal(pw, secret){
    var salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
    return deriveKey(pw, salt, ITER).then(function(k){
      return crypto.subtle.encrypt({ name:"AES-GCM", iv:iv }, k, new TextEncoder().encode(JSON.stringify(secret)));
    }).then(function(ct){
      return { v:1, kdf:"PBKDF2-SHA256", iter:ITER, salt:b64(salt), iv:b64(iv), data:b64(new Uint8Array(ct)) };
    });
  }
  function unseal(pw, a){
    return deriveKey(pw, u8(a.salt), a.iter || ITER).then(function(k){
      return crypto.subtle.decrypt({ name:"AES-GCM", iv:u8(a.iv) }, k, u8(a.data));
    }).then(function(pt){ return JSON.parse(new TextDecoder().decode(pt)); });
  }
  function fetchAuth(){
    var urls = ["data/auth.json?t=" + Date.now(), "https://raw.githubusercontent.com/" + owner + "/" + repo + "/HEAD/" + AUTH_PATH + "?t=" + Date.now()];
    function tryAt(n){
      if (n >= urls.length) return Promise.resolve(null);
      return fetch(urls[n], { cache:"no-store" }).then(function(r){ return r.ok ? r.json() : tryAt(n + 1); }).catch(function(){ return tryAt(n + 1); });
    }
    return tryAt(0).then(function(a){ return (a && a.data && a.salt) ? a : null; });
  }

  var setupMode = "first";
  function showGate(mode, msg, cls){
    document.body.classList.remove("authed");
    $("loginForm").hidden = mode !== "login"; $("setupForm").hidden = !(mode === "first" || mode === "change");
    $("sabunForm").hidden = mode !== "sabun"; $("pwForm").hidden = mode !== "pw";
    if (mode === "sabun" || mode === "pw"){ Auth.show(mode, msg, cls); return; }
    $("gateIc").hidden = false; $("pwOut").hidden = true; document.querySelector(".gwrap").classList.remove("wide");
    $("loginMsg").textContent = ""; $("setupMsg").textContent = msg || ""; $("loginForm").classList.remove("err"); $("pwSame").hidden = true;
    if (mode === "login"){
      $("gateTitle").textContent = "관리자 로그인";
      $("gateLead").textContent = "관리자 비밀번호를 넣어 주세요.";
      $("pw").value = ""; setTimeout(function(){ $("pw").focus(); }, 50);
    } else {
      setupMode = mode;
      $("gateTitle").textContent = mode === "first" ? "관리자 비밀번호 만들기" : "비밀번호·토큰 바꾸기";
      $("gateLead").textContent = mode === "first"
        ? "처음 한 번만 하면 돼요. 앞으로는 어느 기기에서든 비밀번호만으로 들어올 수 있어요."
        : "새 토큰이나 새 비밀번호를 넣고 저장하세요. 다른 기기에서도 새 비밀번호로 들어와야 해요.";
      $("ghToken").value = token || ""; $("apiKey").value = apiKey || "";
      $("newPw").value = ""; $("newPw2").value = "";
      $("setupBtn").textContent = mode === "first" ? "비밀번호 만들고 시작하기" : "저장하기";
      $("setupCancel").hidden = !(mode === "change" && token);
      setTimeout(function(){ (token ? $("newPw") : $("ghToken")).focus(); }, 50);
    }
  }
  function enterApp(noLoad){
    document.body.classList.add("authed");
    $("noAuth").hidden = !!authInfo || !!adminSes || !!GATE_URL;
    Route.master(); Route.apply();
    if (!noLoad) load();
  }

  $("loginForm").addEventListener("submit", function(e){
    e.preventDefault();
    var pw = $("pw").value, btn = $("loginBtn");
    if (!pw || !authInfo) return;
    btn.disabled = true; btn.textContent = "비밀번호 확인 중…"; $("loginMsg").textContent = "";
    unseal(pw, authInfo).then(function(sec){
      keepSession(sec.token, sec.apiKey, $("remember1").checked);
      enterApp();
    }).catch(function(){
      $("loginMsg").textContent = "비밀번호가 맞지 않아요. 다시 입력해 주세요.";
      $("loginForm").classList.add("err");
      $("pw").select();
    }).then(function(){ btn.disabled = false; btn.textContent = "로그인"; });
  });

  $("setupForm").addEventListener("submit", function(e){
    e.preventDefault();
    var tok = $("ghToken").value.trim(), key = $("apiKey").value.trim(), p1 = $("newPw").value, p2 = $("newPw2").value, msg = $("setupMsg"), btn = $("setupBtn");
    msg.textContent = "";
    if (!/^(github_pat_|ghp_)/.test(tok)){ msg.textContent = "GitHub 토큰을 확인해 주세요. github_pat_로 시작해요."; return; }
    if (p1.length < 4){ msg.textContent = "비밀번호는 4자 이상으로 정해 주세요."; return; }
    if (p1 !== p2){ msg.textContent = "두 비밀번호가 서로 달라요."; return; }
    if (!$("repoFields").hidden){ owner = $("ghOwner").value.trim(); repo = $("ghRepo").value.trim(); LS.set("sc-owner", owner); LS.set("sc-repo", repo); }
    var label = btn.textContent; btn.disabled = true; btn.textContent = "저장하는 중…";
    var prevTok = token; token = tok;
    gh("").then(function(info){
      branch = info.default_branch || "main";
      if (info.permissions && info.permissions.push === false) throw Object.assign(new Error("no push"), { status:403 });
      return Promise.all([ seal(p1, { token:tok, apiKey:key }), gh("/contents/" + AUTH_PATH + "?ref=" + encodeURIComponent(branch)).catch(function(er){ if (er.status === 404) return null; throw er; }) ]);
    }).then(function(r){
      var sealed = r[0], cur = r[1];
      return gh("/contents/" + AUTH_PATH, { method:"PUT", body: JSON.stringify({
        message: "관리자 로그인 정보 " + (cur ? "변경" : "설정"), branch: branch, sha: cur ? cur.sha : undefined,
        content: b64enc(JSON.stringify(sealed, null, 2) + "\n")
      }) }).then(function(){ return sealed; });
    }).then(function(sealed){
      authInfo = sealed;
      keepSession(tok, key, $("remember2").checked);
      enterApp();
      toast(setupMode === "first" ? "비밀번호를 만들었어요. 다음부터는 비밀번호로 로그인하세요" : "바꿨어요. 다른 기기에서도 새 비밀번호로 로그인하세요");
    }).catch(function(er){
      token = prevTok;
      msg.textContent = er.status === 401 ? "토큰이 맞지 않거나 만료됐어요."
        : (er.status === 403 || er.status === 404) ? "이 토큰으로는 저장소에 쓸 수 없어요. 토큰의 저장소 선택과 Contents 권한을 확인해 주세요."
        : "저장하지 못했어요. 잠시 후 다시 시도해 주세요.";
    }).then(function(){ btn.disabled = false; btn.textContent = label; });
  });
  $("setupCancel").addEventListener("click", function(){ enterApp(); });
  $("pw").addEventListener("input", function(){ $("loginForm").classList.remove("err"); $("loginMsg").textContent = ""; });
  ["newPw", "newPw2"].forEach(function(k){ $(k).addEventListener("input", function(){ var a = $("newPw").value, b = $("newPw2").value; $("pwSame").hidden = !(a.length >= 4 && a === b); }); });


  /* ================= 기획 P5 + 디자인 #41: 관리자 사번 + 비밀번호 로그인 =================
     세일즈온 사번 목록(Apps Script)이 관리자 탭·비밀번호를 확인하고, 비밀번호를 바꾼 관리자에게만 GitHub 토큰·API 키를 내줌.
     '자동 로그인'을 체크하면 마스터가 정한 기간 동안 이 기기에 로그인을 남기고(localStorage), 아니면 이 창에서만(sessionStorage).
     '사번 저장'은 사번만 기억(비밀번호는 저장 안 함). 비밀번호 틀린 횟수 제한 없음(사용자 확정 11-11). */
  var K = {
    person:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5"/></svg>',
    eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    eyeOff:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18M10.6 5.6A10 10 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-3 3.8M6.6 6.6C3.9 8.3 2.5 12 2.5 12S6 18.5 12 18.5c1.6 0 3-.4 4.3-1.1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>',
    caps:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4l7 7.5h-4V15H9v-3.5H5z"/><path d="M9 19h6"/></svg>',
    ck:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    alert:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5v.5"/></svg>',
    warn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4 21 19.5H3z"/><path d="M12 10v4.5M12 17v.5"/></svg>',
    ok:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.8 2.8L16.5 9.5"/></svg>',
    upload:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 16V4M7 9l5-5 5 5M5 20h14"/></svg>'
  };
  var SPIN = '<span class="spin" aria-hidden="true"></span>';
  function z2(n){ return (n < 10 ? "0" : "") + n; }
  /* 창구 시각(한국 시간 'YYYY-MM-DDTHH:MM:SS') 보여 주기: ko = 11월 11일 14:50 · dot = 11.11 09:41 · full = 2026.10.30 14:02 · md = 11.11 */
  /* 11-16: 시트가 오전 시각 앞 0을 빼서 보내던 것('2026-11-16 9:05') → 맞춰서 읽음(코드 v23부터는 맞춰서 옴) */
  function atN(v){
    var m = /(\d{4})\D+(\d{1,2})\D+(\d{1,2})\D+(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?/.exec(String(v || "")); if (!m) return String(v || "");
    var h = +m[4], t = String(v); if (/오후|PM/i.test(t) && h < 12) h += 12; if (/오전|AM/i.test(t) && h === 12) h = 0;
    var z = function(n){ return ("0" + n).slice(-2); };
    return m[1] + "-" + z(m[2]) + "-" + z(m[3]) + "T" + z(h) + ":" + z(m[5]) + ":" + z(m[6] || 0);
  }
  function fmtAt(s, style){
    s = atN(s);
    var m = /^(\d{4})-(\d\d)-(\d\d)[T ](\d\d):(\d\d)/.exec(s || ""); if (!m) return "";
    if (style === "dot") return m[2] + "." + m[3] + " " + m[4] + ":" + m[5];
    if (style === "full") return m[1] + "." + m[2] + "." + m[3] + " " + m[4] + ":" + m[5];
    if (style === "md") return m[2] + "." + m[3];
    return (+m[2]) + "월 " + (+m[3]) + "일 " + m[4] + ":" + m[5];
  }
  function stampHtml(act, name, at, style){ return K.person + '<span>' + esc(act) + ' <b>' + esc(name) + '</b> · ' + esc(fmtAt(at, style || "ko")) + '</span>'; }
  function orgShort(org){ var p = String(org || "").split(">").map(function(x){ return x.trim(); }).filter(Boolean); return p.length ? p[p.length - 1] : ""; }
  function kmsg(id, cls, html){ var p = $(id); if (!p) return; p.className = "k-msg" + (cls ? " " + cls : ""); p.innerHTML = html || ""; p.hidden = !html; }
  function gateFetch(body){
    return fetch(GATE_URL, { method:"POST", body: JSON.stringify(body), cache:"no-store", redirect:"follow" })
      .then(function(r){ if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); });
  }

  /* ---- 비밀번호 칸 공통: 보기/숨기기 · Caps Lock 알림 · 조건 체크 3개 ---- */
  document.querySelectorAll("[data-eye]").forEach(function(b){
    b.innerHTML = K.eye;
    b.addEventListener("click", function(){
      var inp = $(b.dataset.eye), show = inp.type === "password";
      inp.type = show ? "text" : "password"; b.innerHTML = show ? K.eyeOff : K.eye;
      b.setAttribute("aria-label", show ? "비밀번호 숨기기" : "비밀번호 보기");
    });
  });
  document.querySelectorAll("[data-caps]").forEach(function(inp){
    var pill = $(inp.dataset.caps), wrap = inp.closest(".k-inwrap");
    pill.innerHTML = K.caps + "Caps Lock 켜짐";
    function set(on){ pill.hidden = !on; wrap.classList.toggle("has-caps", on); }
    function chk(e){ if (e.getModifierState) set(e.getModifierState("CapsLock")); }
    inp.addEventListener("keydown", chk); inp.addEventListener("keyup", chk);
    inp.addEventListener("blur", function(){ set(false); });
  });
  var CHK_T = ["8자 이상", "영문+숫자 조합", "비밀번호가 일치해요"];
  function pwChecks(listId){
    var ul = $(listId), ids = ul.dataset.for.split(" "), a = $(ids[0]).value, b = $(ids[1]).value;
    var ok = [a.length >= 8, /[A-Za-z]/.test(a) && /\d/.test(a), !!a && a === b];
    ul.innerHTML = ok.map(function(y, i){ return '<li' + (y ? ' class="y"' : '') + '><span class="k-ck">' + K.ck + '</span>' + CHK_T[i] + '</li>'; }).join("");
    return ok[0] && ok[1] && ok[2];
  }

  var Auth = (function(){
    var pending = null, armed = null, armT = null, lastList = [], showAll = false, keys = {};
    var PREF_KEEP = "sdp-admin-keep", PREF_REM = "sdp-admin-rem", SAB_KEY = "sdp-admin-sabun";
    function sidGet(){ try { return JSON.parse(LS.get(SID_KEY) || SS.get(SID_KEY) || "null"); } catch(e){ return null; } }
    function sidSet(o, keep){
      LS.set(SID_KEY, o && keep ? JSON.stringify(o) : ""); SS.set(SID_KEY, o && !keep ? JSON.stringify(o) : "");
    }
    function card(mode){
      $("sabunForm").hidden = mode !== "sabun"; $("pwForm").hidden = mode !== "pw";
      $("gateIc").hidden = mode === "pw"; $("pwOut").hidden = mode !== "pw";
      document.querySelector(".gwrap").classList.toggle("wide", mode === "pw");
    }
    function sabunMsg(cls, html){ kmsg("sabunMsg", cls, html ? (cls === "wa" ? K.warn : K.alert) + "<span>" + html + "</span>" : ""); }
    function show(mode, msg, cls){
      card(mode);
      if (mode === "sabun"){
        $("gateTitle").textContent = "관리자 로그인";
        $("gateLead").textContent = "사번과 비밀번호를 입력해 주세요.";
        sabunMsg(cls || "er", msg); $("aPw").removeAttribute("aria-invalid");
        $("aPw").value = ""; $("aKeep").checked = LS.get(PREF_KEEP) !== "0"; $("aRem").checked = LS.get(PREF_REM) !== "0";
        if (!$("aSabun").value) $("aSabun").value = LS.get(SAB_KEY);
        if (!(window.matchMedia && matchMedia("(pointer:coarse)").matches)) setTimeout(function(){ ($("aSabun").value ? $("aPw") : $("aSabun")).focus(); }, 50);   /* 11-17: 휴대폰은 처음 커서 안 둠(자동 완성 판 흔들림) */
      } else {
        var who = pending || {};
        $("gateTitle").textContent = "새 비밀번호 만들기";
        $("gateLead").innerHTML = "앞으로 쓸 비밀번호를 만들어 주세요.<br>초기 비밀번호로는 변경할 수 없어요.";
        $("pwWho").innerHTML = '<span class="k-av">' + esc((who.name || "?").charAt(0)) + '</span><span class="k-col"><b>' + esc(who.name || "") + '</b><span class="k-sub">사번 ' + esc(String(who.sabun || "").slice(0, 4)) + '****</span></span>' + (who.master ? '<span class="k-pill ac k-ml">마스터</span>' : '');
        $("pwUser").value = who.sabun || ""; $("aNew").value = ""; $("aNew2").value = "";
        $("pwMsg").hidden = true; $("pwBtn").disabled = !pwChecks("pwChk");
        setTimeout(function(){ $("aNew").focus(); }, 50);
      }
    }
    function enterWith(r, keep){
      adminSes = { sid: r.sid || (sidGet() || {}).sid, sabun: r.sabun, name: r.name, master: !!r.master, exp: r.exp, keep: !!keep, org: r.org || "", keepRule: r.keepRule, obOnly: !!r.obOnly, obv: r.obv == null ? null : r.obv, obp: r.obp || "", rev: !!r.rev, g75: r.rev !== undefined, pg: r.pg, lv: r.lv };   /* #603 pg = 페이지 권한 · lv = 온보딩북 다른 파트(창구 v76) */   /* #596 rev = 검수 탭을 보는 사람 · g75 = 창구가 v75 이상(답에 rev 가 있음) */   /* #448 obp = 직접 지정한 소속 파트(창구 v67) */   /* #444 obv = 설정 › 온보딩북에서 받은 파트(창구 v66) */
      sidSet({ sid: adminSes.sid, exp: r.exp, keep: !!keep, p: { sabun: r.sabun, name: r.name, master: !!r.master, org: r.org || "", keepRule: r.keepRule, obOnly: !!r.obOnly, obp: r.obp || "", pg: r.pg, lv: r.lv } }, keep);
      if (GATE_URL) LS.set("sdp-gate-url", GATE_URL);
      keepSession(r.secrets.ghToken, r.secrets.apiKey, false); setDKey(r.secrets.dataKey); setOKey(r.secrets.obKey);
      useTheme(r.theme);
      enterApp();
    }
    /* #444 · #603 창구가 준 권한을 넣고, 바뀌었으면 메뉴와 온보딩북 화면을 다시 */
    function sesPerm(r){
      var sig = function(){ return JSON.stringify([adminSes.obv == null ? null : adminSes.obv, adminSes.obp || "", !!adminSes.rev, adminSes.pg, adminSes.lv]); }, s0 = sig();
      adminSes.obOnly = !!r.obOnly; adminSes.pg = r.pg; adminSes.lv = r.lv; adminSes.obv = r.obv == null ? null : r.obv; if (r.obp != null) adminSes.obp = r.obp; if ("rev" in r){ adminSes.rev = !!r.rev; adminSes.g75 = true; }
      if (sig() !== s0 && window.OBAdmin && OBAdmin.redraw) OBAdmin.redraw();
    }
    var againP = null;
    function again(){   /* #603 고치던 중에 권한이 바뀐 것을 알았을 때: 로그인 정보를 다시 받음 */
      if (againP || !adminSes || !GATE_URL) return; againP = gateFetch({ action:"adminSession", sid: adminSes.sid }).then(function(r){ againP = null; if (r && r.ok && !r.must && adminSes){ sesPerm(r); Route.master(); } }, function(){ againP = null; });
    }
    /* 계정마다 마지막에 고른 라이트/다크 기억 (사용자 요청 11-11): 로그인하면 그 계정 값으로, 바꾸면 사번 목록에 저장 */
    var themeSent = "";
    /* #439 계정마다 한 값(사이트 · 관리자 · 온보딩북 · 편집 공통 THEME_사번): 로그인하면 그 계정 값으로, 직접 고를 때만 저장(안 고른 사람은 저장 안 함 — 온보딩북 처음 라이트) */
    function useTheme(t){ if (t === "dark" || t === "light"){ themeSent = t; SC.themeAccount(t); } }
    SC.onThemePick = function(t){
      var sid = adminSes ? adminSes.sid : pending ? pending.sid : "";
      if (!sid || !GATE_URL || t === themeSent) return;
      themeSent = t; gateFetch({ action:"adminTheme", sid: sid, theme: t }).catch(function(){ themeSent = ""; });
    };
    /* ① 로그인 */
    $("aSabun").addEventListener("input", function(){ this.value = this.value.replace(/\D/g, "").slice(0, 8); this.removeAttribute("aria-invalid"); $("aSabunErr").hidden = true; });
    $("aPw").addEventListener("input", function(){ this.removeAttribute("aria-invalid"); sabunMsg(); });
    $("sabunForm").addEventListener("submit", function(e){
      e.preventDefault();
      var sab = $("aSabun").value.trim(), pw = $("aPw").value, btn = $("sabunBtn"), keep = $("aKeep").checked;
      if (!/^\d{8}$/.test(sab)){ $("aSabun").setAttribute("aria-invalid", "true"); $("aSabunErr").hidden = false; $("aSabun").focus(); return; }
      if (!pw){ $("aPw").setAttribute("aria-invalid", "true"); sabunMsg("er", "비밀번호를 입력해 주세요."); $("aPw").focus(); return; }
      LS.set(PREF_KEEP, keep ? "1" : "0"); LS.set(PREF_REM, $("aRem").checked ? "1" : "0"); LS.set(SAB_KEY, $("aRem").checked ? sab : "");
      btn.disabled = true; btn.innerHTML = SPIN + "사번 확인 중…"; sabunMsg();
      gateFetch({ action:"adminLogin", sabun: sab, pw: pw, keep: keep }).then(function(r){
        if (!r.ok){
          if (r.error === "badpw"){ $("aPw").setAttribute("aria-invalid", "true"); sabunMsg("er", "비밀번호가 맞지 않아요. 다시 입력해 주세요."); $("aPw").select(); }
          else if (r.error === "notadmin") sabunMsg("er", "관리자 권한이 없는 사번이에요.");
          else sabunMsg("wa", "<b>지금은 사번으로 로그인할 수 없어요.</b><br>잠시 후 다시 시도해 주세요.");
          return;
        }
        if (r.must){ pending = r; pending.keep = keep; sidSet({ sid: r.sid, exp: r.exp, keep: keep }, keep); useTheme(r.theme); showGate("pw"); return; }
        enterWith(r, keep);
      }).catch(function(){ sabunMsg("wa", "<b>지금은 사번으로 로그인할 수 없어요.</b><br>잠시 후 다시 시도해 주세요."); })
        .then(function(){ btn.disabled = false; btn.textContent = "로그인"; });
    });
    /* ② 새 비밀번호 만들기 (처음 비밀번호로 들어왔을 때만 · #589 처음 비밀번호 값은 창구만 앎 — 여기서는 견주지 않고 창구가 init으로 답함) */
    ["aNew", "aNew2"].forEach(function(k){ $(k).addEventListener("input", function(){ $("pwBtn").disabled = !pwChecks("pwChk"); $("pwMsg").hidden = true; }); });
    $("pwForm").addEventListener("submit", function(e){
      e.preventDefault();
      var a = $("aNew").value, btn = $("pwBtn");
      if (!pwChecks("pwChk")) return;
      var sid = (pending && pending.sid) || (sidGet() || {}).sid, keep = pending ? pending.keep : !!(sidGet() || {}).keep;
      btn.disabled = true; btn.innerHTML = SPIN + "새 비밀번호로 바꾸는 중…";
      gateFetch({ action:"adminChangePw", sid: sid, pw: a }).then(function(r){
        if (!r.ok){
          if (r.error === "nosession" || r.error === "expired"){ sidSet(null); pending = null; showGate("sabun", "로그인 시간이 지났어요. 다시 로그인해 주세요."); return; }
          $("pwMsg").textContent = r.error === "init" ? "초기 비밀번호로는 변경할 수 없어요." : r.error === "weak" ? "8자 이상, 영문과 숫자를 섞어 주세요." : "바꾸지 못했어요. 잠시 후 다시 시도해 주세요.";
          $("pwMsg").hidden = false; return;
        }
        r.sid = sid; pending = null;
        enterWith(r, keep); toast("비밀번호를 바꿨어요. 다음부터 새 비밀번호로 로그인하세요");
      }).catch(function(){ $("pwMsg").textContent = "바꾸지 못했어요. 잠시 후 다시 시도해 주세요."; $("pwMsg").hidden = false; })
        .then(function(){ btn.textContent = "변경하기"; btn.disabled = !pwChecks("pwChk"); });
    });
    $("pwOut").addEventListener("click", function(){ logout(); showGate("sabun"); });

    /* 처음 열 때: 사번 목록 주소(공개 data/config.json) → 상태 → 남아 있는 로그인이 있으면 바로 */
    /* 11-11 속도: 이 탭에서 이미 로그인했으면(세션 · 토큰 · 사번 목록 주소가 남아 있고 아직 안 끝났으면) 확인을 기다리지 않고 바로 들어감.
       확인은 뒤에서 하고, 로그인이 끝났거나 풀렸으면 그때 로그인 화면으로 */
    function kstNow(){ return new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 19); }
    function quick(){
      var saved = sidGet(), url = LS.get("sdp-gate-url") || "";
      if (!saved || !saved.sid || !saved.p || !url) return false;
      if (saved.exp && String(saved.exp).slice(0, 19) <= kstNow()) return false;
      GATE_URL = url; gateInfo = { ok:true, hasSecrets:true };
      var p = saved.p, ready = !!(token && DKEY);
      adminSes = { sid: saved.sid, sabun: p.sabun, name: p.name, master: !!p.master, exp: saved.exp, keep: !!saved.keep, org: p.org || "", keepRule: p.keepRule, obOnly: !!p.obOnly, obp: p.obp || "", pg: p.pg, lv: p.lv, rev: typeof p.pg === "string" && (!!p.master || p.pg.indexOf("d") > -1), g75: typeof p.pg === "string" };   /* rev: 개발 탭에서 새로 고침해도 업무 목록으로 튕기지 않게 */
      /* 11-12 새로고침 바로: 저장된 로그인이 있으면 '확인 중' 화면 없이 바로 들어가고, 확인은 뒤에서.
         새 탭이라 열쇠(토큰 · 데이터 열쇠)가 아직 없으면 화면만 먼저 열고 확인이 끝나는 대로 목록을 불러옴 */
      enterApp(!ready);
      gateFetch({ action:"adminSession", sid: saved.sid }).then(function(r){
        if (r.ok && !r.must && !ready && r.secrets){ keepSession(r.secrets.ghToken, r.secrets.apiKey, false); setDKey(r.secrets.dataKey); setOKey(r.secrets.obKey); ready = true; load(); }
        if (r.ok && !r.must){
          adminSes.master = !!r.master; adminSes.name = r.name; adminSes.org = r.org || ""; adminSes.exp = r.exp; adminSes.keepRule = r.keepRule; adminSes.obOnly = !!r.obOnly;
          sesPerm(r);
          sidSet({ sid: saved.sid, exp: r.exp, keep: !!saved.keep, p: { sabun: r.sabun, name: r.name, master: !!r.master, org: r.org || "", keepRule: r.keepRule, obOnly: !!r.obOnly, obp: adminSes.obp || "", pg: r.pg, lv: r.lv } }, !!saved.keep);
          if (r.secrets && r.secrets.ghToken && r.secrets.ghToken !== token) keepSession(r.secrets.ghToken, r.secrets.apiKey, false);
          if (r.secrets && r.secrets.dataKey && r.secrets.dataKey !== DKEY) setDKey(r.secrets.dataKey);
          if (r.secrets && r.secrets.obKey !== undefined && r.secrets.obKey !== OKEY) setOKey(r.secrets.obKey);   /* #482 */
          paintMe(); Route.master(); useTheme(r.theme);   /* #439 ② 다른 기기에서 바꾼 모드도 */
          return;
        }
        if (dirty) return;                                            /* 고치던 중이면 저장할 기회를 남김(저장할 때 다시 로그인 안내) */
        sidSet(null); adminSes = null; clearSession(); canSave = false;
        if (r.must){ pending = { sid: saved.sid, sabun: r.sabun, name: r.name, master: r.master, keep: !!saved.keep }; showGate("pw"); return; }
        showGate("sabun", r.error === "expired" && saved.keep ? "날짜가 바뀌어 다시 로그인해 주세요." : "", "in2");
      }).catch(function(){});                                         /* 잠깐 연결이 안 되면 그대로 둠 */
      gateFetch({ action:"gateInfo" }).then(function(i){ if (i && i.ok) gateInfo = i; }).catch(function(){});
      fetch("data/config.json?t=" + Date.now(), { cache:"no-store" }).then(function(r){ return r.ok ? r.json() : null; }).then(function(cfg){
        if (cfg && cfg.gate && cfg.gate !== url){ LS.set("sdp-gate-url", cfg.gate); GATE_URL = cfg.gate; }
      }).catch(function(){});
      return true;
    }
    function boot(fallback){
      if (quick()) return;
      fetch("data/config.json?t=" + Date.now(), { cache:"no-store" }).then(function(r){ return r.ok ? r.json() : null; }).catch(function(){ return null; })
        .then(function(cfg){
          GATE_URL = cfg && cfg.gate || "";
          if (!GATE_URL) return fallback();
          LS.set("sdp-gate-url", GATE_URL);
          return gateFetch({ action:"gateInfo" }).then(function(info){
            gateInfo = info;
            if (!info.ok || !info.hasSecrets) return fallback();          // 아직 토큰을 사번 목록으로 옮기기 전 → 예전 방식(자동)
            LS.set("sc-gh-token", ""); LS.set("sc-api-key", "");          // 이 기기에 남아 있던 예전 로그인은 지움
            var saved = sidGet();
            if (!saved || !saved.sid){ clearSession(); showGate("sabun"); return; }
            return gateFetch({ action:"adminSession", sid: saved.sid }).then(function(r){
              if (!r.ok){ sidSet(null); clearSession(); showGate("sabun", r.error === "expired" && saved.keep ? "날짜가 바뀌어 다시 로그인해 주세요." : "", "in2"); return; }
              if (r.must){ pending = { sid: saved.sid, sabun: r.sabun, name: r.name, master: r.master, keep: !!saved.keep }; useTheme(r.theme); showGate("pw"); return; }
              r.sid = saved.sid; enterWith(r, !!saved.keep);
            });
          }).catch(function(){
            if (token) return fallback();                                 // 예전 방식 로그인이 이 기기에 남아 있으면 그대로
            showGate("sabun", "<b>지금은 사번으로 로그인할 수 없어요.</b><br>잠시 후 다시 시도해 주세요.", "wa");
          });
        });
    }
    function logout(){
      if (adminSes) gateFetch({ action:"adminLogout", sid: adminSes.sid }).catch(function(){});
      else if (pending) gateFetch({ action:"adminLogout", sid: pending.sid }).catch(function(){});
      sidSet(null); adminSes = null; pending = null;
    }

    /* ---- ⚙ 내 계정 ---- */
    function paintMe(){
      var s = adminSes;
      /* #77 이름표 목록 한 모양 · 칸 머리 이름 · 마스터 배지 없앰 */
      $("meKeepRow").hidden = !s; $("changeBtn").hidden = !s; $("meSabRow").hidden = !s; $("meTelRow").hidden = !s; $("meSum").textContent = "";
      if (!s){
        $("meSum").textContent = canSave ? "토큰 로그인" : "";
        $("meName").textContent = "이전 방식으로 로그인"; $("meOrgK").textContent = "저장소"; $("meOrg").textContent = owner + "/" + repo;
        return;
      }
      $("meName").textContent = s.name; $("meSab").textContent = s.sabun;
      $("meOrgK").textContent = "소속"; $("meOrg").textContent = orgShort(s.org) || "—"; $("meOrg").title = s.org || "";
      $("meKeepT").textContent = s.keep ? fmtAt(s.exp) + "까지" : "브라우저를 닫으면 로그아웃돼요";
      meTel();
      var kp = $("meKeep"); kp.className = "k-pill s " + (s.keep ? "ok" : "mu"); kp.textContent = s.keep ? "켜짐" : "꺼짐";
    }
    /* ---- #454 내선번호: 처음엔 지금 번호 · 바꾸면 [저장] 켜짐 · Enter도 저장 · 묻고(#427과 같은 창) 저장 · '✓ 저장 완료' 1.6초 ---- */
    var MT = { orig: null, busy: false, okT: 0, tok: 0 };
    function telNorm(v){ var n = String(v || "").replace(/\D/g, ""); if (!n) return ""; if (/^02\d{7,8}$/.test(n)) return "02-" + n.slice(2, n.length - 4) + "-" + n.slice(-4); if (/^0\d{9,10}$/.test(n)) return n.slice(0, 3) + "-" + n.slice(3, n.length - 4) + "-" + n.slice(-4); return null; }
    function meTelSync(){ var i = $("meTel"); $("meTelSave").disabled = MT.busy || MT.orig == null || i.disabled || i.value.trim() === MT.orig; }
    function meTel(){
      if (!adminSes || typeof OBAdm === "undefined" || !OBAdm) return;
      var i = $("meTel"), tok = ++MT.tok; $("meTelErr").hidden = true; i.removeAttribute("aria-invalid");
      if (MT.orig == null){ i.disabled = true; i.placeholder = "불러오는 중…"; }
      OBAdm.tel().then(function(r){
        if (tok !== MT.tok) return;
        if (!r || !r.ok){ MT.orig = null; i.value = ""; i.disabled = true; i.placeholder = "담당자 목록에 없는 이름이에요"; meTelSync(); return; }
        var was = MT.orig; MT.orig = r.tel || ""; i.disabled = false; i.placeholder = "02-0000-0000";
        if (document.activeElement !== i || was == null || i.value === was) i.value = MT.orig;   /* 고치는 중이면 그대로 */
        meTelSync();
      }, function(e){ if (tok !== MT.tok) return; MT.orig = null; i.disabled = true; i.placeholder = e && e.message === "nokey" ? "사번으로 다시 로그인하면 바꿀 수 있어요" : "번호를 불러오지 못했어요"; meTelSync(); });
    }
    function meTelSave(){
      var i = $("meTel"), er = $("meTelErr"); if (MT.busy || i.disabled || MT.orig == null) return;
      var nv = telNorm(i.value);
      if (nv === null){ er.textContent = "전화번호를 확인해 주세요."; er.hidden = false; i.setAttribute("aria-invalid", "true"); i.focus(); return; }
      i.value = nv; if (nv === MT.orig){ meTelSync(); return; }   /* 같은 번호면 묻지 않음 */
      Modal.ask({ icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.6 3.5h3l1.5 4-2 1.3a11 11 0 0 0 6 6l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z"/></svg>', title: "전화번호를 수정하시겠습니까?", body: (MT.orig || "번호 없음") + " → " + (nv || "번호 없음"), cancel: "취소", ok: "수정", onOk: function(){
        MT.busy = true; meTelSync(); var sb = $("meTelSave"), sh = sb.innerHTML; sb.innerHTML = SPIN + "저장 중";
        OBAdm.setTel(nv).then(function(){
          MT.busy = false; sb.innerHTML = sh; MT.orig = nv; meTelSync();
          var ok = $("meTelOk"); ok.hidden = false; clearTimeout(MT.okT); MT.okT = setTimeout(function(){ ok.hidden = true; }, 1600);
        }, function(e){ MT.busy = false; sb.innerHTML = sh; meTelSync(); toast(e && e.message === "notoken" ? "사이트 연결이 끊겨서 바꾸지 못했어요" : "전화번호를 바꾸지 못했어요. 인터넷 연결을 확인하고 다시 해 주세요"); i.focus(); });
      } });
    }
    $("meTel").addEventListener("input", function(){ var v = this.value.replace(/[^\d-]/g, ""); if (v !== this.value) this.value = v; $("meTelErr").hidden = true; this.removeAttribute("aria-invalid"); $("meTelOk").hidden = true; meTelSync(); });
    $("meTel").addEventListener("keydown", function(e){ if (e.key === "Enter" && !e.isComposing){ e.preventDefault(); meTelSave(); } });
    $("meTelSave").addEventListener("click", meTelSave);
    function meForm(open){
      $("meForm").hidden = !open; $("meBtns").hidden = open;
      if (open){ ["meOld", "meNew", "meNew2"].forEach(function(k){ $(k).value = ""; $(k).removeAttribute("aria-invalid"); }); $("meUser").value = adminSes ? adminSes.sabun : ""; $("meMsg").hidden = true; $("meSave").disabled = !pwChecks("meChk"); setTimeout(function(){ $("meOld").focus(); }, 30); }
    }
    $("changeBtn").addEventListener("click", function(){ if (adminSes) meForm(true); });
    $("meCancel").addEventListener("click", function(){ meForm(false); });
    ["meNew", "meNew2"].forEach(function(k){ $(k).addEventListener("input", function(){ $("meSave").disabled = !pwChecks("meChk"); $("meMsg").hidden = true; }); });
    $("meOld").addEventListener("input", function(){ this.removeAttribute("aria-invalid"); $("meMsg").hidden = true; });
    $("meForm").addEventListener("submit", function(e){
      e.preventDefault();
      var old = $("meOld").value, a = $("meNew").value, btn = $("meSave");
      function err(t){ $("meMsg").textContent = t; $("meMsg").hidden = false; }
      if (!old){ $("meOld").setAttribute("aria-invalid", "true"); err("지금 비밀번호를 입력해 주세요."); return; }
      if (!pwChecks("meChk")) return;
      btn.disabled = true; btn.innerHTML = SPIN + "새 비밀번호로 바꾸는 중…";
      gateFetch({ action:"adminChangePw", sid: adminSes.sid, pw: a, oldPw: old }).then(function(r){
        if (!r.ok){
          if (r.error === "badold"){ $("meOld").setAttribute("aria-invalid", "true"); err("지금 비밀번호가 맞지 않아요."); return; }
          if (r.error === "nosession" || r.error === "expired"){ toast("로그인 시간이 지났어요. 다시 로그인해 주세요"); logout(); showGate("sabun"); return; }
          err(r.error === "init" ? "초기 비밀번호로는 변경할 수 없어요." : r.error === "weak" ? "8자 이상, 영문과 숫자를 섞어 주세요." : "바꾸지 못했어요. 잠시 후 다시 시도해 주세요."); return;
        }
        meForm(false); toast("비밀번호를 바꿨어요. 다른 기기에서는 로그아웃됐어요"); Audit.load();
      }).catch(function(){ err("바꾸지 못했어요. 잠시 후 다시 시도해 주세요."); })
        .then(function(){ btn.textContent = "변경하기"; btn.disabled = !pwChecks("meChk"); });
    });

    /* 들어온 뒤: 토큰을 사번 목록으로 처음 옮기기 · 내 계정 · 마스터 칸 */
    function afterLoad(){
      if (GATE_URL && gateInfo && !gateInfo.hasSecrets && token){
        gateFetch({ action:"setSecrets", token: token, ghToken: token, apiKey: apiKey }).then(function(r){
          if (r.ok){ gateInfo.hasSecrets = true; toast("관리자 로그인이 사번 방식으로 바뀌었어요. 다음부터 사번으로 로그인하세요"); }
        }).catch(function(){});
      }
      paintMe(); meForm(false);
      Route.master();
      if (adminSes && adminSes.master) listAdmins();
      if (document.body.dataset.view === "analytics") Ana.show();
    }
    /* ---- 🔒 관리자 (#44 · 마스터만): 표 + 초기화(두 번 누르기) ---- */
    function relAt(at){ return Route.rel(at); }
    TS.on.adm = function(){ drawAdmins(); };
    function drawAdmins(){
      var list = lastList || [], me = adminSes ? adminSes.sabun : "";
      Route.count("navAdm", list.length);
      var rows = list.slice().sort(function(a, b){ return (b.sabun === me) - (a.sabun === me) || (b.master - a.master) || ((b.sabun === justAdd) - (a.sabun === justAdd)) || String(b.lastAt || "").localeCompare(String(a.lastAt || "")); });
      rows = TS.sort(rows, "adm", { name: function(a){ return a.name || ""; }, sabun: function(a){ return a.sabun || ""; }, org: function(a){ return a.org || ""; },
        role: function(a){ return a.master ? "0" : "1"; }, add: function(a){ return a.auto ? "자동" : "직접"; }, pw: function(a){ return a.state === "init" ? "처음" : "바꿈"; }, last: function(a){ return atN(a.lastAt || ""); } });
      var vis = showAll ? rows : rows.slice(0, 20);
      var head = '<div class="tr th g-adm" role="row"><span></span>' + TS.th("adm", "name", "이름") + TS.th("adm", "sabun", "사번") + TS.th("adm", "org", "소속") + TS.th("adm", "role", "권한") +
        TS.th("adm", "add", "추가") + TS.th("adm", "pw", "비밀번호") + TS.th("adm", "last", "마지막 접속", { d:"desc" }) + '<span></span></div>';
      var body = vis.map(function(a){
        var btn = a.sabun === me || a.state === "init" ? "" :
          '<button type="button" class="k-btn ' + (armed === a.sabun ? "k-btn-er" : "k-btn3") + ' xs rp" data-reset="' + esc(a.sabun) + '">' + (armed === a.sabun ? "한 번 더 누르면 초기화" : "초기화") + '</button>';
        /* #313 '직접' 추가한 관리자(마스터 · 나 제외)만 [빼기] — 두 번 누르기 */
        if (!a.auto && !a.master && a.sabun !== me) btn += '<button type="button" class="k-btn ' + (armedX === a.sabun ? "k-btn-er" : "k-btn3 aa-x") + ' xs rp" data-rmadm="' + esc(a.sabun) + '">' + (armedX === a.sabun ? "한 번 더 누르면 빼요" : "빼기") + '</button>';
        var fl = a.sabun === justAdd && !justShown ? " aa-new" : flashAdm === a.sabun ? " aa-flash" : "";
        return '<div class="tr c g-adm' + fl + '" role="row" data-adm="' + esc(a.sabun) + '"><span class="k-av">' + esc((a.name || "?").charAt(0)) + '</span><span class="nm">' + esc(a.name || "(이름 없음)") + '</span><span class="t2">' + esc(a.sabun) + '</span>' +
          '<span class="el t2" title="' + esc(a.org || "") + '">' + esc(Route.org(a.org) || "—") + '</span>' +
          '<span>' + (a.master ? '<span class="k-pill ac s">마스터</span>' : '') + '</span><span class="t2" data-k="추가">' + (a.auto ? "자동" : "직접") + '</span>' +
          '<span>' + (a.state === "init" ? '<span class="k-pill wa s">처음 그대로</span>' : '<span class="k-pill ok s">바꿈</span>') + '</span>' +
          (a.lastAt ? '<span class="t2" data-k="마지막 접속">' + esc(opLast(a.lastAt)) + '</span>' : '<span class="mu">접속 전</span>') + '<span class="aa-btns">' + btn + '</span></div>';
      }).join("");
      if (justAdd) justShown = true;
      var nM = list.filter(function(a){ return a.master; }).length, nA = list.filter(function(a){ return a.auto; }).length;
      var foot = '<div class="tf"><span>' + list.length + '명 · 마스터 ' + nM + '명 · 자동 ' + nA + '명 · 직접 ' + (list.length - nA) + '명</span>' +
        (!showAll && rows.length > 20 ? '<button type="button" class="lnk" id="admMore">나머지 ' + (rows.length - 20) + '명 더 보기</button>' : '') + '</div>';
      $("admList").innerHTML = list.length ? head + body + foot : '<div class="k-empty"><b>관리자 탭이 비어 있어요.</b></div>';
    }
    /* ---- #313 사번으로 관리자 추가 · '직접' 관리자 빼기 ---- */
    var justAdd = "", justShown = false, flashAdm = "", armedX = null, armXT = null, aaSeq = 0;
    function memIdx(){
      var r = window.__scMem; if (!r || !r.m) return null;
      if (r._idx) return r._idx;
      var ix = {}; r.m.forEach(function(a){ if (a[0]) ix[String(a[0])] = { name: a[1], org: a[2], n: !!a[3] }; });
      return (r._idx = ix);
    }
    var memLoading = null;
    function memLoad(){
      if (window.__scMem) return Promise.resolve(window.__scMem);
      return memLoading || (memLoading = gateFetch({ action:"memberAll", sid: adminSes.sid }).then(function(r){ memLoading = null; if (r.ok) window.__scMem = r; return window.__scMem; }, function(){ memLoading = null; return null; }));
    }
    function aaState(){
      var v = $("aaIn").value.replace(/\D/g, ""), who = $("aaWho"), go = $("aaGo");
      go.disabled = true; who.className = "aa-who";
      if (v.length < 8){ who.innerHTML = '<span class="aa-empty">사번 8자리를 넣어 주세요</span>'; return; }
      var ad = (lastList || []).filter(function(a){ return a.sabun === v; })[0];
      var ix = memIdx();
      if (!ix){ who.innerHTML = '<span class="aa-empty">' + SPIN + '사번 명단을 불러오는 중…</span>'; var my = ++aaSeq; memLoad().then(function(){ if (my === aaSeq) aaState(); }); return; }
      var m = ix[v];
      var person = function(nm, org, ex){ return '<span class="k-av">' + esc((nm || "?").charAt(0)) + '</span><span class="aa-nm"><b>' + esc(nm || "(이름 없음)") + '</b><span>' + esc((Route.org(org) || "—") + (ex ? " · " + ex : "")) + '</span></span>'; };
      if (ad){ who.classList.add("wa"); who.innerHTML = person(ad.name, ad.org || (m && m.org)) + '<span class="aa-st">이미 관리자예요 · ' + esc(ad.name || "") + '</span>'; flashRow(v); return; }
      if (!m){ who.classList.add("er"); who.innerHTML = '<span class="aa-st">사번 명단에 없는 사번이에요</span>'; return; }
      if (!m.n){ who.classList.add("wa"); who.innerHTML = person(m.name, m.org) + '<span class="aa-st">비정상 회원이라 로그인할 수 없어요</span>'; return; }
      who.classList.add("ok"); who.innerHTML = person(m.name, m.org, "정상 회원") + '<span class="aa-st">✓ 추가할 수 있어요</span>';
      go.disabled = false;
    }
    function flashRow(sb){
      flashAdm = sb; drawAdmins();
      var el = $("admList").querySelector('[data-adm="' + sb + '"]'); if (el && el.scrollIntoView) el.scrollIntoView({ block: "nearest", behavior: "smooth" });
      clearTimeout(flashRow.t); flashRow.t = setTimeout(function(){ flashAdm = ""; drawAdmins(); }, 1800);
    }
    $("aaIn").addEventListener("input", function(){ var v = this.value.replace(/\D/g, "").slice(0, 8); if (v !== this.value) this.value = v; aaState(); });
    $("aaIn").addEventListener("focus", function(){ if (adminSes) memLoad(); });
    $("aaIn").addEventListener("keydown", function(e){ if (e.key === "Enter" && !$("aaGo").disabled){ e.preventDefault(); aaAdd(); } });
    $("aaGo").addEventListener("click", aaAdd);
    function aaAdd(){
      var v = $("aaIn").value.replace(/\D/g, ""), go = $("aaGo"); if (go.disabled || v.length !== 8) return;
      go.disabled = true; go.innerHTML = SPIN + "추가하는 중…";
      gateFetch({ action:"adminAdd", sid: adminSes.sid, target: v }).then(function(r){
        go.textContent = "관리자로 추가";
        if (!r.ok){
          var why = { already: "이미 관리자예요", nomember: "사번 명단에 없는 사번이에요", abnormal: "비정상 회원이라 로그인할 수 없어요", busy: "명단을 갱신하는 중이에요. 잠시 후 다시 시도해 주세요", unknown: "사번 목록 코드를 새 버전(v53)으로 배포해야 돼요" }[r.error] || "추가하지 못했어요";
          var w = $("aaWho"); w.className = "aa-who er"; w.innerHTML = '<span class="aa-st">' + esc(why) + '</span>'; return;
        }
        lastList = r.admins; justAdd = r.added || v; justShown = false; drawAdmins();
        var nm = ((r.admins || []).filter(function(a){ return a.sabun === v; })[0] || {}).name || "";
        $("aaIn").value = "";
        var w = $("aaWho"); w.className = "aa-who ok"; w.innerHTML = '<span class="aa-st">✓ ' + esc(nm) + '님을 관리자로 추가했어요</span>';
        kmsg("admMsg", "ok", nm + "님을 관리자로 추가했어요. 처음 비밀번호를 그 사람에게 알려 주세요.");
      }).catch(function(){ go.textContent = "관리자로 추가"; aaState(); kmsg("admMsg", "er", "추가하지 못했어요. 잠시 후 다시 시도해 주세요."); });
    }
    $("admList").addEventListener("click", function(e){
      var b = e.target.closest("[data-rmadm]"); if (!b) return;
      var who = b.getAttribute("data-rmadm");
      clearTimeout(armXT);
      if (armedX !== who){ armedX = who; drawAdmins(); armXT = setTimeout(function(){ armedX = null; drawAdmins(); }, 3000); return; }
      armedX = null; b.disabled = true; b.innerHTML = SPIN + "빼는 중…";
      var nm = ((lastList || []).filter(function(a){ return a.sabun === who; })[0] || {}).name || "";
      gateFetch({ action:"adminRemove", sid: adminSes.sid, target: who }).then(function(r){
        if (!r.ok) throw new Error(r.error);
        if (justAdd === who) justAdd = "";
        lastList = r.admins; drawAdmins(); kmsg("admMsg", "ok", nm + "님을 관리자에서 뺐어요. 시트 '관리자' 탭에서도 지웠어요.");
      }).catch(function(er){ drawAdmins(); kmsg("admMsg", "er", er && er.message === "unknown" ? "사번 목록 코드를 새 버전(v53)으로 배포해야 돼요." : "빼지 못했어요."); });
    });
    function listAdmins(){
      if (!adminSes) return;
      if (!lastList.length) $("admList").innerHTML = '<div class="tr th g-adm" role="row"><span></span><span>이름</span><span>사번</span><span>소속</span><span>권한</span><span>추가</span><span>비밀번호</span><span>마지막 접속</span><span></span></div>' +
        skelRows("g-adm", 5, 9) + ldHtml("관리자 모시는 중…", "조금만 기다려 주세요");   /* #103 */
      gateFetch({ action:"adminList", sid: adminSes.sid }).then(function(r){
        if (!r.ok){ kmsg("admMsg", "er", "목록을 불러오지 못했어요."); return; }
        lastList = r.admins; keys = r.keys || {}; drawAdmins();
        if (adminSes && adminSes.master) setTimeout(memLoad, 300);   /* 12-09 사용자 '처음 반응이 느려' — 관리자 화면을 열면 사번 명단을 미리 받아 둠 */
        $("keepRule").value = r.keepRule || "today";
        bstLoad();
        $("ghMask").textContent = keys.gh || "없음"; $("apiMask").textContent = keys.api || "없음";
      }).catch(function(){ kmsg("admMsg", "er", "목록을 불러오지 못했어요."); });
    }
    $("admList").addEventListener("click", function(e){ if (e.target.closest("#admMore")){ showAll = true; drawAdmins(); } });
    $("admList").addEventListener("click", function(e){
      var b = e.target.closest("[data-reset]"); if (!b) return;
      var who = b.getAttribute("data-reset");
      clearTimeout(armT);
      if (armed !== who){ armed = who; drawAdmins(); armT = setTimeout(function(){ armed = null; drawAdmins(); }, 3000); return; }
      armed = null; b.disabled = true; b.innerHTML = SPIN + "처음 상태로 되돌리는 중…";
      gateFetch({ action:"adminReset", sid: adminSes.sid, target: who }).then(function(r){
        if (!r.ok) throw new Error(r.error);
        lastList = r.admins; if (r.acc) OP.acc = r.acc; drawAdmins(); kmsg("admMsg", "ok", "초기화했어요. 처음 비밀번호를 그 사람에게 알려 주세요.");
      }).catch(function(){ drawAdmins(); kmsg("admMsg", "er", "초기화하지 못했어요."); });
    });
    /* v34 #282 · #284 🔒 조회수 보정 칸(마스터만) */
    var BST = null;
    function bstPaint(){
      if (!BST) return;
      $("bstOn").setAttribute("aria-checked", !!BST.on);
      [["bstBase", "base"], ["bstM3", "m3"], ["bstM3x", "m3x"]].forEach(function(x){ if (document.activeElement !== $(x[0])) $(x[0]).value = BST[x[1]] === undefined ? BST.m3 : BST[x[1]]; });
    }
    function bstLoad(){ gateFetch({ action:"boostGet", sid: adminSes.sid }).then(function(r){ if (r.ok){ BST = r.cfg; bstPaint(); } }).catch(function(){}); }
    function bstSave(part, msg){
      var b = $("bstSave"); b.disabled = true; $("bstOn").disabled = true;
      gateFetch({ action:"boostSet", sid: adminSes.sid, cfg: part }).then(function(r){
        b.disabled = false; $("bstOn").disabled = false;
        if (!r.ok) throw new Error(r.error);
        BST = r.cfg; bstPaint(); kmsg("bstMsg", "ok", msg);
      }).catch(function(){ b.disabled = false; $("bstOn").disabled = false; bstPaint(); kmsg("bstMsg", "er", "저장하지 못했어요. 숫자를 확인하고 잠시 후 다시 시도해 주세요."); });
    }
    $("bstOn").addEventListener("click", function(){ var on = this.getAttribute("aria-checked") !== "true"; this.setAttribute("aria-checked", on); bstSave({ on: on }, on ? "조회수 보정을 켰어요. 10분마다 조금씩 늘어나요." : "조회수 보정을 껐어요. 지금 숫자에서 멈춰요."); });
    $("bstSave").addEventListener("click", function(){
      var ids = { base: "bstBase", m3: "bstM3", m3x: "bstM3x" }, c = {}; Object.keys(ids).forEach(function(k){ c[k] = +$(ids[k]).value; });
      if (Object.keys(ids).some(function(k){ return !(c[k] >= 0) || $(ids[k]).value === ""; })){ kmsg("bstMsg", "er", "숫자를 모두 넣어 주세요(0 이상)."); return; }
      if (c.m3x < c.m3){ kmsg("bstMsg", "er", "조회 1회당은 앞 숫자가 뒤 숫자보다 클 수 없어요."); return; }
      bstSave(c, "저장했어요. 새 강의 기본은 앞으로 올리는 강의에만 적용돼요.");
    });
    $("keepRule").addEventListener("change", function(){
      var v = this.value;
      gateFetch({ action:"adminKeep", sid: adminSes.sid, rule: v }).then(function(r){
        if (!r.ok) throw new Error(r.error);
        kmsg("admMsg", "ok", "자동 로그인 유지 기간을 바꿨어요. 다음 로그인부터 적용돼요.");
      }).catch(function(){ kmsg("admMsg", "er", "바꾸지 못했어요. 잠시 후 다시 시도해 주세요."); });
    });
    document.querySelectorAll("[data-keyopen]").forEach(function(b){
      b.addEventListener("click", function(){ var box = $(b.dataset.keyopen + "In"); box.hidden = !box.hidden; if (!box.hidden) box.querySelector("input").focus(); });
    });
    function saveKey(kind){
      var g = kind === "gh" ? $("sGh").value.trim() : token, k = kind === "api" ? $("sKey").value.trim() : undefined;
      if (kind === "gh" && !/^(github_pat_|ghp_)/.test(g)){ kmsg("keyMsg", "er", "GitHub 토큰을 확인해 주세요. github_pat_로 시작해요."); return; }
      if (kind === "api" && !/^AIza/.test(k)){ kmsg("keyMsg", "er", "Google API 키를 확인해 주세요. AIza로 시작해요."); return; }
      var extra = { action:"setSecrets", sid: adminSes.sid, ghToken: g }; if (k !== undefined) extra.apiKey = k;
      gateFetch(extra).then(function(r){
        if (!r.ok) throw new Error(r.error);
        keepSession(g, k !== undefined ? k : apiKey, false); $("sGh").value = ""; $("sKey").value = ""; $("ghIn").hidden = true; $("apiIn").hidden = true;
        kmsg("keyMsg", "ok", "저장했어요. 모든 관리자가 새 키로 저장해요."); listAdmins();
      }).catch(function(){ kmsg("keyMsg", "er", "저장하지 못했어요. 이 저장소에 쓰기 권한이 있는 토큰인지 확인해 주세요."); });
    }
    $("sGhSave").addEventListener("click", function(){ saveKey("gh"); });
    $("sKeySave").addEventListener("click", function(){ saveKey("api"); });
    /* ---- #438 · #440 · #442 · #448 · #449 마스터 설정 › 온보딩북(창구 v67 '온보딩북권한' 탭) ----
       본사 직원(#309 기준) + 직접 등록한 사람을 파트별 카드로 · 사람마다 소속 파트 · 볼 수 있는 파트 드롭다운 · 누르는 즉시 저장 */
    var OP_PARTS = ["영업개발파트", "마케팅파트", "경영지원파트", "인사총무파트", "준법지원파트", "계약관리파트", "리스크관리파트", "시스템파트", "하이브리드추진단"], OP_NONE = "소속 파트 없음";
    var OP_RANKS = ["사원", "주임", "대리", "과장", "차장", "부장", "프로", "팀장", "파트장", "대표"];
    var OP = { rows: null, master: {}, rank: {}, flash: {}, q: {}, busy: {}, open: {}, filt: "all", find: "", menu: null, inited: false, gone: {}, acc: null, arm: "", armT: 0 };   /* #587 acc = 사번마다 비밀번호 바꿈 여부(p) · 마지막 접속(l) — 관리자 표와 같은 기록 · arm = [초기화]를 한 번 누른 사번 */
    var OP_CK = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    var OP_DN = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
    function opRM(){ return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
    function opTeam(org){ var p = String(org || "").split(">").map(function(z){ return z.trim(); }).filter(Boolean), t = (p[p.length - 1] || "").replace(/\s+/g, ""); if (/[^A-Za-z]P$/.test(t)) t = t.slice(0, -1) + "파트"; if (t === "고객관리센터") t = "마케팅파트"; return t; }
    function opHQ(org){ var p = String(org || "").split(">").map(function(z){ return z.trim(); }).filter(Boolean); if (!p.length) return false; return /파트$/.test(p[p.length - 1]) || OP_PARTS.indexOf(opTeam(org)) > -1 || (p.length === 1 && p[0].replace(/\s+/g, "") === "삼성화재금융서비스"); }
    function opMemIx(){ var r = window.__scMem; if (!r || !r.m) return null; if (r._opix) return r._opix; var ix = {}; r.m.forEach(function(a){ if (a[0]) ix[String(a[0])] = a; }); return (r._opix = ix); }
    /* 사람 한 명: roster = 사번 명단 소속 파트 · own = 본인 파트(직접 지정 > 명단) · ovr = 직접 지정 · man = 직접 등록 · all · parts(본인 파트 뺀 것) */
    function opPeople(){
      var r = window.__scMem; if (!r || !r.m || !OP.rows) return null;
      if (OP.people && OP.people._src === r && OP.people._rows === OP.rows) return OP.people;
      var perm = {}; (OP.rows || []).forEach(function(x){ perm[x.sabun] = x; });
      var L = [], seen = {};
      var mk = function(sb, name, org, man){ var had = !!perm[sb], x = perm[sb] || {}, roster = man ? "" : opTeam(org); if (OP_PARTS.indexOf(roster) < 0) roster = "";
        var ovr = x.part || "", own = ovr ? (ovr === OP_NONE ? "" : ovr) : roster;
        return { sabun: sb, name: name || x.name || "", org: org || "", roster: roster, ovr: ovr, own: own, man: !!man, mrank: x.rank || "", master: !!OP.master[sb], al: had ? x.al || "" : name && name === OP.ceo ? "v" : "", lv: x.lv || {}, ceo: !!name && name === OP.ceo }; };   /* #603 al · lv = 온보딩북 다른 파트(모두 · 파트마다) · 대표는 줄이 없으면 모두 뷰어가 기본 */
      r.m.forEach(function(a){ if (!a[0] || !a[3] || !opHQ(a[2])) return; var sb = String(a[0]); seen[sb] = 1; L.push(mk(sb, a[1] || "", a[2] || "", false)); });
      (OP.rows || []).forEach(function(x){ if (x.man && !seen[x.sabun]){ seen[x.sabun] = 1; L.push(mk(x.sabun, x.name, "", true)); } });
      L._src = r; L._rows = OP.rows; OP.people = L; return L;
    }
    function opFirst(x){ return !!OP.acc && !((OP.acc[x.sabun] || {}).l); }   /* 접속 전 */
    function opTake(r){ if (r && r.acc) OP.acc = r.acc; OP.v = (r && r.v) || 0; OP.pg = (r && r.pg) || {}; OP.ceo = (r && r.ceo) || ""; OP.full = {}; ((r && r.full) || []).forEach(function(s){ OP.full[s] = 1; }); OP.master = {}; var rows = []; (r.list || []).forEach(function(x){ if (x.master){ OP.master[x.sabun] = 1; if (x.part) rows.push({ sabun: x.sabun, part: x.part, all: false, parts: [] }); } else rows.push(x); }); OP.rows = rows; OP.people = null; }
    function opShow(){
      if (!adminSes || !adminSes.master) return;
      /* 권한 페이지에서 이미 받아 둔 명단이 있으면 바로 그림(새 답을 기다리는 동안 빈 화면이 되지 않게) */
      var p0 = $("opList"); if (p0 && !p0.firstChild){ if (OP.rows && window.__scMem && window.__scMem.m) opDraw(); if (!p0.firstChild) p0.innerHTML = '<div class="k-empty"><b>' + SPIN + '불러오는 중…</b></div>'; }
      var jobs = [memLoad(), gateFetch({ action:"obPermList", sid: adminSes.sid }).then(function(r){
        if (!r.ok) throw new Error(r.error || "fail");
        if (Object.keys(OP.busy).length) return;
        opTake(r);
      })];
      if (!OP.rankDone) jobs.push(gateFetch({ action:"obPeople", sid: adminSes.sid }).then(function(r){ OP.rankDone = 1; (r && r.people || []).forEach(function(z){ if (z[0] && z[1]) (OP.rank[z[0]] = OP.rank[z[0]] || []).push({ rank: z[1], org: z[3] || "" }); }); }, function(){}));
      Promise.all(jobs).then(function(){ opDraw(); }, function(e){ if (!$("opList").querySelector(".op-pc")) $("opList").innerHTML = '<div class="k-empty"><b>' + (String(e && e.message) === "unknown" ? "사번 목록 코드를 새 버전(v67)으로 배포해야 돼요" : "목록을 불러오지 못했어요") + '</b></div>'; });
    }
    function opRank(x){ if (x.man) return x.mrank; var c = OP.rank[x.name]; if (!c) return ""; if (c.length > 1){ var k = c.filter(function(z){ return opTeam(z.org) === x.own; }); if (k.length === 1) return k[0].rank; return ""; } return c[0].rank; }
    function opMark(t){ var q = OP.find; if (!q) return esc(t); var i = String(t).indexOf(q); if (i < 0) return esc(t); return esc(t.slice(0, i)) + '<mark class="op-hit">' + esc(q) + '</mark>' + esc(t.slice(i + q.length)); }
    function opRowHtml(x){
      var rk = opRank(x);
      var pc = '<div class="op-c"><button type="button" class="op-sel op-pt' + (x.own ? '' : ' nopart') + '" data-opt="' + esc(x.sabun) + '" aria-haspopup="listbox" aria-expanded="false"><span class="v">' + esc(x.own || OP_NONE) + '</span>' + (x.ovr && !x.man ? '<span class="tg">직접 지정</span>' : '') + OP_DN + '</button></div>';
      var fl = OP.flash[x.sabun] && Date.now() - OP.flash[x.sabun] < 2400 ? ' op-fl" style="--fd:-' + (Date.now() - OP.flash[x.sabun]) + 'ms' : '';
      return '<div class="op-r' + fl + '" data-opr="' + esc(x.sabun) + '"><span class="nm"><span>' + opMark(x.name) + '</span>' + (rk ? '<span class="rk">' + esc(rk) + '</span>' : '') + (x.man ? '<span class="op-man">직접 등록</span>' : '') + '</span><span class="sb">' + opMark(x.sabun) + '</span>' +
        pc + opAccHtml(x) + '</div>';
    }
    /* #587 ⑤ ⑥ · #589 ④ 비밀번호 알약 · 마지막 접속 · [초기화](바꾼 사람 줄에만 · 내 줄엔 없음 · 한 번 누르면 3초 동안 '한 번 더 누르면 초기화' — 그동안 그 줄 [빼기]는 숨김).
       창구가 예전 버전이라 기록(acc)을 안 주면 두 칸은 비워 둠 */
    function opAccHtml(x){
      var a = OP.acc ? (OP.acc[x.sabun] || { p: 0, l: "" }) : null, me = adminSes ? adminSes.sabun : "", arm = OP.arm === x.sabun;
      var rs = a && a.p && x.sabun !== me ? '<button type="button" class="op-rs' + (arm ? ' er' : '') + '" data-oprs="' + esc(x.sabun) + '">' + (arm ? "한 번 더 누르면 초기화" : "초기화") + '</button>' : '';
      return '<span class="pw">' + (a ? (a.p ? '<span class="k-pill ok s">바꿈</span>' : '<span class="k-pill wa s">처음 그대로</span>') : '') + '</span>' +
        '<span class="la' + (a && !a.l ? ' mu' : '') + '">' + (a ? (a.l ? esc(opLast(a.l)) : "접속 전") : '') + '</span>' +
        '<span class="op-x">' + rs + (x.man && !(arm && rs) ? '<button type="button" class="op-rm" data-opx="' + esc(x.sabun) + '">빼기</button>' : '') + '</span>';
    }
    /* 보드 글 모양: 오늘 14:50 / 12.27 17:40 / 접속 전(칸 너비 92 ~ 104에 맞는 짧은 꼴 — 올해가 아니면 25.12.27) */
    function opLast(l){ var m = /^(\d{4})-(\d\d)-(\d\d)[T ](\d\d:\d\d)/.exec(atN(l) || ""); if (!m) return ""; var t = kstDay(0); if (m[1] + "-" + m[2] + "-" + m[3] === t) return "오늘 " + m[4]; return m[1] === t.slice(0, 4) ? m[2] + "." + m[3] + " " + m[4] : m[1].slice(2) + "." + m[2] + "." + m[3]; }
    function opRowPaint(sb){ var x = opRowOf(sb), el = $("opList").querySelector('.op-r[data-opr="' + sb + '"]'); if (!x || !el) return; var t = document.createElement("div"); t.innerHTML = opRowHtml(x); if (OP.menu && el.contains(OP.menu.btn)) opMenuClose(true); el.replaceWith(t.firstChild); }
    function opDraw(keepMenu){
      var L = opPeople(); if (!L) return;
      if (!keepMenu) opMenuClose(true);
      var isF = function(x){ return OP.filt === "all" || (OP.filt === "new" ? opFirst(x) : !x.own); }, n = { all: L.length, new: L.filter(opFirst).length, nop: L.filter(function(x){ return !x.own; }).length };   /* #603 ⑦ 요약 3칸 */
      $("opSum").innerHTML = [["all", "본사 직원"], ["new", "접속 전"], ["nop", "소속 파트 없음"]].map(function(c){
        return '<button type="button" data-opf="' + c[0] + '" aria-pressed="' + (OP.filt === c[0]) + '"><span class="k">' + c[1] + '</span><span class="v">' + nf(n[c[0]]) + '<small>명</small></span></button>'; }).join("");
      var q = OP.find, ql = q.toLowerCase(), html = "";
      OP_PARTS.concat([OP_NONE]).forEach(function(pn){
        var all = L.filter(function(x){ return (x.own || OP_NONE) === pn; }); if (!all.length) return;
        var rows = all.filter(function(x){ return isF(x) && (!q || x.name.toLowerCase().indexOf(ql) > -1 || x.sabun.indexOf(q) > -1); });
        if ((OP.filt !== "all" || q) && !rows.length) return;
        rows.sort(function(a, b){ return (b.master - a.master) || a.name.localeCompare(b.name, "ko"); });
        var open = q ? true : !!OP.open[pn];
        html += '<section class="op-pc' + (open ? '' : ' fold') + (pn === OP_NONE ? ' op-nop' : '') + '" data-opg="' + esc(pn) + '"><button type="button" class="op-pc-h" aria-expanded="' + open + '">' + OP_DN + '<span class="pn">' + esc(pn) + '</span><span class="n">' + nf(all.length) + '명</span></button>' +
          '<div class="op-pb"' + (open ? '' : ' hidden') + '><div class="op-r th"><span>이름</span><span>사번</span><span>소속 파트</span><span>비밀번호</span><span>마지막 접속</span><span></span></div>' +   /* #448 ⑥ 더 보기 없음 — 모두 · #603 ⑦ 볼 수 있는 파트 · 바꾼 날은 권한 페이지로 */
          rows.map(opRowHtml).join("") + '</div></section>';
      });
      if (!html){
        var rc = q && window.__scMem && window.__scMem.m.some(function(a){ return a[0] && ((a[1] || "").indexOf(q) > -1 || String(a[0]).indexOf(q) > -1); });
        html = '<div class="op-nf">' + (q ? (rc ? "본사 직원만 여기 나와요." : "찾는 사람이 없어요.") : "이 조건에 맞는 사람이 없어요.") + '</div>';
      }
      $("opList").innerHTML = html;
      $("opFold").textContent = OP_PARTS.concat([OP_NONE]).every(function(pn){ return OP.open[pn]; }) ? "모두 접기" : "모두 펴기";
    }
    function opToast(msg){
      var t = $("toast");
      t.innerHTML = '<svg class="t-ok" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><span class="t-m">' + esc(msg) + '</span>';
      t.classList.add("show", "act"); clearTimeout(toastT); toastT = setTimeout(function(){ t.classList.remove("show"); }, 1600);
    }
    function opRowOf(sb){ return (opPeople() || []).filter(function(x){ return x.sabun === sb; })[0] || null; }
    /* 같은 사람을 빨리 여러 번 눌러도 마지막 값만 차례로 저장(창구가 남길 게 없으면 줄을 지움) */
    function opSave(sb){
      if (OP.busy[sb]) return; var x = OP.q[sb]; if (!x) return; delete OP.q[sb]; OP.busy[sb] = 1;
      var body = { action:"obPermSet", sid: adminSes.sid, sabun: sb, part: x.part };   /* #603 볼 수 있는 파트는 권한 페이지에서만 바꿈 — 여기서는 소속 파트만 보냄 */
      gateFetch(body).then(function(r){
        delete OP.busy[sb];
        if (!r.ok) throw new Error(r.error || "fail");
        if (OP.q[sb]) return opSave(sb);
        if (!Object.keys(OP.busy).length && r.list){ opTake(r); opDraw(true); opMenuSync(); }
        opToast("저장 완료");
      }).catch(function(){ delete OP.busy[sb]; kmsg("opMsg", "er", "저장하지 못했어요. 잠시 후 다시 시도해 주세요."); opShow(); });
    }
    /* 바뀐 값을 화면 자료에 먼저 넣음(행 자료 = OP.rows) */
    function opPut(sb, o){
      var row = (OP.rows || []).filter(function(z){ return z.sabun === sb; })[0];
      if (!row){ row = { sabun: sb, al: (opRowOf(sb) || {}).al || "", lv: {}, part: "" }; OP.rows = (OP.rows || []).concat([row]); } else OP.rows = OP.rows.slice();
      Object.keys(o).forEach(function(k){ row[k] = o[k]; }); OP.people = null; OP.flash[sb] = Date.now();
    }
    /* #448 소속 파트 바꾸기: 본인 파트가 새 파트로 · 권한 페이지에서 정한 다른 파트는 그대로(새 본인 파트의 값은 지움) · 줄은 지금 카드에서 접히며 빠지고 새 카드에 들어감 */
    function opSetPart(sb, val){
      var x = opRowOf(sb); if (!x) return;
      var ovr = val === "@roster" || (!x.man && val === (x.roster || OP_NONE)) ? "" : val, newOwn = ovr ? (ovr === OP_NONE ? "" : ovr) : x.roster;
      if ((ovr || "") === (x.ovr || "")) return;
      var lv = {}; Object.keys(x.lv || {}).forEach(function(p){ if (p !== newOwn) lv[p] = x.lv[p]; }); var row = $("opList").querySelector('[data-opr="' + sb + '"]');
      var go = function(){ opPut(sb, { part: ovr, lv: lv }); OP.open[newOwn || OP_NONE] = true; opDraw(); var el = $("opList").querySelector('[data-opr="' + sb + '"]'); if (el && el.scrollIntoView) el.scrollIntoView({ block: "nearest", behavior: opRM() ? "auto" : "smooth" }); };
      opMenuClose(true);
      if (row && row.animate && !opRM()){ row.style.transformOrigin = "50% 0"; row.animate([{ opacity: 1, transform: "scaleY(1)" }, { opacity: 0, transform: "scaleY(.6)" }], { duration: 200, easing: "ease-in" }).onfinish = go; } else go();
      kmsg("opMsg"); OP.q[sb] = { part: ovr }; opSave(sb);
    }
    /* 드롭다운: 버튼 아래 6px · 열 때 0.16초(opacity · 위로 4px · .98) · 닫을 때 0.12초 opacity · 화면 아래쪽이면 위로 */
    function opMenuHtml(x, kind){
      var it = function(on, rd, txt, data, dis, em){ return '<div class="op-mi' + (on ? ' on' : '') + (dis ? ' dis' : '') + '" role="option" aria-selected="' + on + '"' + (dis ? ' aria-disabled="true"' : '') + ' tabindex="-1"' + data + '><span class="bx' + (rd ? ' rd' : '') + '">' + (!rd && on ? OP_CK : '') + '</span>' + txt + (em ? '<em>' + esc(em) + '</em>' : '') + '</div>'; };
      return OP_PARTS.concat([OP_NONE]).map(function(pn){ return it((x.own || OP_NONE) === pn, true, esc(pn), ' data-opv="pt" data-p="' + esc(pn) + '"'); }).join("") +
        (x.ovr && !x.man ? '<div class="op-sep" role="separator"></div>' + it(false, true, "사번 명단대로", ' data-opv="pt" data-p="@roster"', false, x.roster || OP_NONE) : '');
    }
    function opMenuOpen(btn, focusFirst){
      opMenuClose(true);
      var kind = "pt", sb = btn.dataset.opt, x = opRowOf(sb); if (!x) return;
      var mn = document.createElement("div"); mn.className = "op-mn org"; mn.setAttribute("role", "listbox"); mn.dataset.opm = sb; mn.innerHTML = opMenuHtml(x, kind);
      btn.parentNode.appendChild(mn); btn.classList.add("open"); btn.setAttribute("aria-expanded", "true");
      var br = btn.getBoundingClientRect(), up = br.bottom + 6 + mn.offsetHeight > innerHeight - 8 && br.top - 6 - mn.offsetHeight > 70;
      if (up) mn.classList.add("up");
      OP.menu = { sb: sb, el: mn, btn: btn, i: -1, kind: kind };
      if (!opRM()) mn.animate([{ opacity: 0, transform: "translateY(" + (up ? 4 : -4) + "px) scale(.98)" }, { opacity: 1, transform: "none" }], { duration: 160, easing: "cubic-bezier(.16,1,.3,1)" });
      if (focusFirst) opMenuMove(1);
    }
    function opMenuClose(now){
      var m = OP.menu; if (!m) return; OP.menu = null;
      if (m.btn && m.btn.isConnected){ m.btn.classList.remove("open"); m.btn.setAttribute("aria-expanded", "false"); }
      if (now || opRM() || !m.el.isConnected){ m.el.remove(); return; }
      var a = m.el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, easing: "ease-out" }); a.onfinish = function(){ m.el.remove(); };
    }
    /* 저장해서 줄이 다시 그려져도 메뉴는 열린 채 — 새 버튼에 다시 붙임 */
    function opMenuSync(){
      var m = OP.menu; if (!m) return; var x = opRowOf(m.sb), btn = $("opList").querySelector('[data-opt="' + m.sb + '"]');
      if (!x || !btn){ opMenuClose(true); return; }
      if (!m.el.isConnected || m.btn !== btn){ btn.parentNode.appendChild(m.el); m.btn = btn; btn.classList.add("open"); btn.setAttribute("aria-expanded", "true"); }
      m.el.innerHTML = opMenuHtml(x, m.kind); if (m.i > -1) opMenuMove(0);
    }
    function opMenuMove(d){
      var m = OP.menu; if (!m) return; var its = m.el.querySelectorAll(".op-mi"); if (!its.length) return;
      var i = m.i < 0 ? (d > 0 ? 0 : its.length - 1) : Math.max(0, Math.min(its.length - 1, m.i + d)); m.i = i;
      its.forEach(function(e, k){ e.classList.toggle("hv", k === i); }); if (its[i].scrollIntoView) its[i].scrollIntoView({ block: "nearest" });
    }
    function opPick(it){
      var m = OP.menu; if (!m || !it || it.classList.contains("dis")) return; var x = opRowOf(m.sb); if (!x) return;
      opSetPart(m.sb, it.dataset.p);
    }
    /* #449 직원 추가(사번 · 이름 · 직급 · 소속 파트) — 연달아 넣기 좋게 상자는 열린 채 */
    var opAddT = null;
    function opAddState(){
      var sb = $("opaS").value.replace(/\D/g, ""), nm = $("opaN").value.trim(), st = $("opaSt"), go = $("opaGo");
      go.disabled = true; st.className = "op-ast"; st.innerHTML = ""; st.title = ""; st.removeAttribute("data-goto"); st.removeAttribute("role"); st.removeAttribute("tabindex");
      if (!sb) return;
      if (sb.length !== 8){ st.classList.add("er"); st.textContent = "사번 8자리 입력"; return; }
      var ix = opMemIx(), a = ix && ix[sb], had = opRowOf(sb);
      if (had){ st.classList.add("wa"); st.textContent = "이미 있는 사번 · " + had.name + "(" + (had.own || OP_NONE) + ")"; st.dataset.goto = sb; st.setAttribute("role", "button"); st.tabIndex = 0; return; }
      if (a && opHQ(a[2]) && a[3]){ st.classList.add("wa"); st.textContent = "이미 있는 사번 · " + a[1] + "(" + (OP_PARTS.indexOf(opTeam(a[2])) > -1 ? opTeam(a[2]) : OP_NONE) + ")"; st.dataset.goto = sb; st.setAttribute("role", "button"); st.tabIndex = 0; return; }
      if (a){ st.classList.add("wa", "blk"); st.innerHTML = "사번 명단 소속 " + esc(a[2] || "없음") + ' <span class="nw">· 본사 직원으로 추가</span>'; st.title = a[2] || ""; go.disabled = !nm; return; }   /* #450 명단에 있지만 본사 직원으로 안 잡힌 사번 — 마스터가 넣으면 본사 직원 · 직접 등록 */
      if (!nm) return;
      st.classList.add("ok"); st.innerHTML = OP_CK + "추가 가능"; go.disabled = false;
    }
    function opAddOpen(){
      var box = $("opAdd"); if (!box.hidden){ $("opaS").focus(); return; }
      box.hidden = false; $("opaS").value = ""; $("opaN").value = ""; $("opaR").value = "사원"; $("opaP").value = OP_PARTS[0]; opAddState();
      if (!opRM()) box.animate([{ opacity: 0, transform: "translateY(-6px)" }, { opacity: 1, transform: "none" }], { duration: 220, easing: "cubic-bezier(.16,1,.3,1)" });
      $("opaS").focus();
    }
    function opAddClose(){ var box = $("opAdd"); if (box.hidden) return; if (opRM()){ box.hidden = true; return; } box.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120 }).onfinish = function(){ box.hidden = true; }; }
    function opAddGo(){
      var go = $("opaGo"); if (go.disabled) return;
      var sb = $("opaS").value.replace(/\D/g, ""), man = { name: $("opaN").value.trim(), rank: $("opaR").value, part: $("opaP").value };
      go.disabled = true; var gh = go.innerHTML; go.innerHTML = SPIN + "추가하는 중…";
      gateFetch({ action:"obPermSet", sid: adminSes.sid, sabun: sb, man: man }).then(function(r){
        go.innerHTML = gh;
        if (!r.ok){ var st = $("opaSt"); st.className = "op-ast er"; st.textContent = ({ exists: "이미 있는 사번" + (r.name ? " · " + r.name : ""), already: "이미 있는 사번", noname: "이름을 넣어 주세요", busy: "잠시 후 다시 시도해 주세요", unknown: "사번 목록 코드를 새 버전(v67)으로 배포해야 돼요" })[r.error] || "추가하지 못했어요"; return; }
        opTake(r); OP.flash[sb] = Date.now(); OP.open[man.part === OP_NONE ? OP_NONE : man.part] = true; opDraw();
        var el = $("opList").querySelector('[data-opr="' + sb + '"]'); if (el && el.scrollIntoView) el.scrollIntoView({ block: "nearest", behavior: opRM() ? "auto" : "smooth" });
        $("opaS").value = ""; $("opaN").value = ""; opAddState(); var st2 = $("opaSt"); st2.className = "op-ast ok"; st2.innerHTML = OP_CK + esc(man.name) + " 추가 완료";
        clearTimeout(opAddT); opAddT = setTimeout(function(){ if ($("opaSt").textContent.indexOf("추가 완료") > -1) opAddState(); }, 1600);
        $("opaS").focus();
      }).catch(function(){ go.innerHTML = gh; opAddState(); kmsg("opMsg", "er", "추가하지 못했어요. 잠시 후 다시 시도해 주세요."); });
    }
    function opGoto(sb){
      var x = opRowOf(sb); if (!x) return; OP.find = ""; $("opFind").value = ""; OP.filt = "all"; OP.open[x.own || OP_NONE] = true; OP.flash[sb] = Date.now(); opDraw();
      var el = $("opList").querySelector('[data-opr="' + sb + '"]'); if (el && el.scrollIntoView) el.scrollIntoView({ block: "center", behavior: opRM() ? "auto" : "smooth" });
    }
    function opInit(){
      if (OP.inited) return; OP.inited = true;
      $("opaR").innerHTML = OP_RANKS.map(function(r){ return '<option>' + r + '</option>'; }).join("");
      $("opaP").innerHTML = OP_PARTS.concat([OP_NONE]).map(function(p){ return '<option>' + p + '</option>'; }).join("");
      $("opAddB").addEventListener("click", opAddOpen);
      $("opaX").addEventListener("click", opAddClose);
      $("opaGo").addEventListener("click", opAddGo);
      $("opaSt").addEventListener("click", function(){ if (this.dataset.goto) opGoto(this.dataset.goto); });
      $("opaSt").addEventListener("keydown", function(e){ if ((e.key === "Enter" || e.key === " ") && this.dataset.goto){ e.preventDefault(); opGoto(this.dataset.goto); } });
      $("opaS").addEventListener("input", function(){ var v = this.value.replace(/\D/g, "").slice(0, 8); if (v !== this.value) this.value = v; if (v.length === 8) memLoad().then(opAddState); opAddState(); });
      $("opaN").addEventListener("input", opAddState);
      var order = ["opaS", "opaN", "opaR", "opaP"];
      $("opAdd").addEventListener("keydown", function(e){
        if (e.key === "Escape"){ e.preventDefault(); e.stopPropagation(); opAddClose(); $("opAddB").focus(); return; }
        if (e.key !== "Enter" || e.isComposing) return; var i = order.indexOf(e.target.id); if (i < 0) return; e.preventDefault();
        if (i < order.length - 1) $(order[i + 1]).focus(); else opAddGo();
      });
      $("opSum").addEventListener("click", function(e){ var b = e.target.closest("[data-opf]"); if (!b) return; OP.filt = b.dataset.opf; opDraw(); });
      $("opFind").addEventListener("input", function(){ OP.find = this.value.trim(); opDraw(); });
      $("opFind").addEventListener("keydown", function(e){ if (e.key === "Enter" && !e.isComposing){ e.preventDefault(); var b = $("opList").querySelector("[data-opt]"); if (b){ opMenuOpen(b, true); } } });
      $("opFold").addEventListener("click", function(){ var to = this.textContent === "모두 펴기"; OP_PARTS.concat([OP_NONE]).forEach(function(pn){ OP.open[pn] = to; }); opDraw(); });
      $("opList").addEventListener("click", function(e){
        var b;
        if ((b = e.target.closest(".op-mi"))){ opPick(b); return; }
        if ((b = e.target.closest("[data-opt]"))){ if (OP.menu && OP.menu.btn === b) opMenuClose(); else opMenuOpen(b); return; }
        if ((b = e.target.closest("[data-oprs]"))){   /* #587 ⑥ [초기화] — 관리자 표와 같은 두 번 누르기(3초) */
          var who = b.dataset.oprs, was = OP.arm; clearTimeout(OP.armT);
          if (was !== who){ OP.arm = who; if (was) opRowPaint(was); opRowPaint(who); OP.armT = setTimeout(function(){ if (OP.arm === who){ OP.arm = ""; opRowPaint(who); } }, 3000); return; }
          OP.arm = ""; b.disabled = true; b.classList.remove("er"); b.innerHTML = SPIN + "되돌리는 중…";
          gateFetch({ action:"adminReset", sid: adminSes.sid, target: who }).then(function(r){
            if (!r.ok) throw new Error(r.error);
            if (r.acc) OP.acc = r.acc; else if (OP.acc && OP.acc[who]) OP.acc[who].p = 0;
            if (r.admins){ lastList = r.admins; drawAdmins(); }   /* 관리자 표도 같은 값 */
            opRowPaint(who); kmsg("opMsg", "ok", "초기화했어요. 처음 비밀번호를 그 사람에게 알려 주세요.");
          }).catch(function(){ opRowPaint(who); kmsg("opMsg", "er", "초기화하지 못했어요."); });
          return;
        }
        if ((b = e.target.closest("[data-opx]"))){   /* #449 ⑤ 직접 등록한 사람 빼기 — 묻지 않고 · 되돌리기 5초 */
          var sb = b.dataset.opx, z = opRowOf(sb), rowd = (OP.rows || []).filter(function(q){ return q.sabun === sb; })[0]; if (!z || !rowd) return;
          var keep = { name: rowd.name, rank: rowd.rank, part: rowd.part || OP_NONE, al: rowd.al || "", lv: rowd.lv || {} }, row = b.closest(".op-r");
          var gone = function(){ OP.rows = (OP.rows || []).filter(function(q){ return q.sabun !== sb; }); OP.people = null; opDraw(); };
          if (row && row.animate && !opRM()){ row.style.transformOrigin = "50% 0"; row.animate([{ opacity: 1, transform: "scaleY(1)" }, { opacity: 0, transform: "scaleY(.6)" }], { duration: 200, easing: "ease-in" }).onfinish = gone; } else gone();
          OP.busy[sb] = 1;
          gateFetch({ action:"obPermDel", sid: adminSes.sid, sabun: sb }).then(function(r){
            delete OP.busy[sb]; if (!r.ok) throw new Error(r.error || "fail");
            if (!Object.keys(OP.busy).length){ opTake(r); opDraw(); }
            toastAct("빼냈어요", function(){
              OP.busy[sb] = 1;
              gateFetch({ action:"obPermSet", sid: adminSes.sid, sabun: sb, undo: true, al: keep.al, lv: keep.lv, man: { name: keep.name, rank: keep.rank, part: keep.part } }).then(function(r2){
                delete OP.busy[sb]; if (!r2.ok) throw new Error(); return r2;   /* #603 정해 둔 다른 파트 · 페이지 권한까지 한 번에 */
              }).then(function(r4){ if (r4 && r4.ok){ opTake(r4); OP.flash[sb] = Date.now(); opDraw(); opToast(keep.name + " 되돌림"); } }).catch(function(){ delete OP.busy[sb]; kmsg("opMsg", "er", "되돌리지 못했어요. 다시 추가해 주세요."); });
            });
          }).catch(function(){ delete OP.busy[sb]; kmsg("opMsg", "er", "빼지 못했어요. 잠시 후 다시 시도해 주세요."); opShow(); });
          return;
        }
        if ((b = e.target.closest(".op-pc-h"))){
          var sec = b.parentNode, pn = sec.dataset.opg, body = sec.querySelector(".op-pb"), open = !OP.open[pn]; if (OP.find) return;
          OP.open[pn] = open; opMenuClose(true); sec.classList.toggle("fold", !open); b.setAttribute("aria-expanded", open);
          var clip = function(an, end){ body.style.overflow = "hidden"; an.onfinish = function(){ body.style.overflow = ""; if (end) end(); }; };   /* 움직이는 동안만 잘라 냄(펼친 메뉴가 카드 밖으로 나오게) */
          if (open){ body.hidden = false; if (!opRM()){ var h = body.scrollHeight; clip(body.animate([{ height: "0px", opacity: 0 }, { height: h + "px", opacity: 1 }], { duration: 240, easing: "cubic-bezier(.16,1,.3,1)" })); } }
          else if (opRM()) body.hidden = true;
          else { var h2 = body.scrollHeight; clip(body.animate([{ height: h2 + "px", opacity: 1 }, { height: "0px", opacity: 0 }], { duration: 240, easing: "cubic-bezier(.16,1,.3,1)" }), function(){ if (!OP.open[pn]) body.hidden = true; }); }
          $("opFold").textContent = OP_PARTS.concat([OP_NONE]).every(function(z){ return OP.open[z]; }) ? "모두 접기" : "모두 펴기";
        }
      });
      document.addEventListener("mousedown", function(e){ if (OP.menu && !e.target.closest(".op-mn") && !e.target.closest("[data-opt]")) opMenuClose(); }, true);
      document.addEventListener("keydown", function(e){
        var m = OP.menu; if (!m) return;
        if (e.key === "Escape"){ e.preventDefault(); e.stopPropagation(); var bt = m.btn; opMenuClose(); if (bt && bt.isConnected) bt.focus(); return; }
        if (e.key === "ArrowDown" || e.key === "ArrowUp"){ e.preventDefault(); opMenuMove(e.key === "ArrowDown" ? 1 : -1); return; }
        if ((e.key === " " || e.key === "Enter") && m.i > -1 && !e.isComposing){ e.preventDefault(); opPick(m.el.querySelectorAll(".op-mi")[m.i]); }
      }, true);
    }
    /* ================= #603 설정 › 권한(마스터만 · 창구 v76 permSet) =================
       왼쪽 = 사원(사원 명단의 본사 직원 전부) · 오른쪽 = 고른 사람의 페이지 권한 6가지(끌거나 [넣기] / [빼기]) + 온보딩북 다른 파트마다 안 보임 / 뷰어 / 에디터. 누르면 화면이 먼저 바뀌고 차례로 저장, 못 하면 되돌림.
       저장되는 것은 '기본에서 다른 것'만: 기본 페이지 = 영업개발파트(와 예전부터 모든 메뉴가 보이던 사람) 앞의 4가지 · 그 밖 없음 / 기본 파트 = 본인 파트만(대표 = 다른 파트 모두 뷰어) */
    var PM_ORD = "camtdu", PM_W = { n: "안 보임", v: "Viewer", e: "Editor" }, PM_EZ = "cubic-bezier(0.23,1,0.32,1)";
    var PM_K = { c: ["강의 관리", "강의 · 상품연구 자료 업로드 · 수정", '<path d="M5 4.5h12a2 2 0 0 1 2 2V20H7a2 2 0 0 1-2-2z"/><path d="M5 17.5a2 2 0 0 1 2-2h12"/>'], a: ["분석", "시청 · 다운로드 기록 확인", '<path d="M4 20h16M7 20v-7M12 20V5M17 20v-10"/>'],
      m: ["회원 관리", "회원 명단 · 접속 기록 확인", '<circle cx="9" cy="8.5" r="3.5"/><path d="M3 19.5a6 6 0 0 1 12 0M16 5.4a3.5 3.5 0 0 1 0 6.2M18 14.6a6 6 0 0 1 3 4.9"/>'], t: ["사이트 문구", "사이트 문구 수정", '<path d="M5 6h14M12 6v13M9 19h6"/>'],
      d: ["온보딩북 · 개발", "개발 요청 글 작성 · 수정 · 삭제", '<path d="M8.5 8L4 12l4.5 4M15.5 8l4.5 4-4.5 4"/>'],
      u: ["사이트 업데이트", "미리보기 확인 · 사이트 업데이트", '<path d="M12 16V5M7 9.5L12 4.5l5 5M5 19.5h14"/>'] };
    var PM = { sel: "", q: "", f: "", built: false, chain: null, n: 0 };
    function pmAllPg(){ return OP.v >= 77 ? PM_ORD : "camtd"; }   /* u 사이트 업데이트 = 창구 v77부터 */
    function pmNorm(v){ return PM_ORD.split("").filter(function(c){ return v.indexOf(c) > -1; }).join(""); }
    function pmDef(x){ return x.master ? pmAllPg() : x.ceo || OP.full[x.sabun] || x.own === "영업개발파트" ? "camt" : ""; }
    function pmPg(x){ if (x.master) return pmAllPg(); var d = OP.pg[x.sabun] || {}, b = pmDef(x), a = d.a || "", r = d.r || ""; return PM_ORD.split("").filter(function(c){ return (b.indexOf(c) > -1 && r.indexOf(c) < 0) || a.indexOf(c) > -1; }).join(""); }
    function pmOthers(x){ return OP_PARTS.filter(function(p){ return p !== x.own; }); }
    function pmOne(x, p){ return x.master ? "e" : x.al || (x.lv || {})[p] || "n"; }
    function pmIsDef(x){ var w = x.ceo ? "v" : "n"; return pmPg(x) === pmDef(x) && pmOthers(x).every(function(p){ return pmOne(x, p) === w; }); }
    function pmCnt(x){ if (x.master) return "모든 권한"; var a = pmPg(x).length, b = pmOthers(x).filter(function(p){ return pmOne(x, p) !== "n"; }).length; return [a ? "페이지 " + a : "", b ? "파트 " + b : ""].filter(Boolean).join(" · "); }
    function pmAn(el, kf, ms, dl, ez){ if (!el || !el.animate || opRM()) return null; return el.animate(kf, { duration: ms, delay: dl || 0, easing: ez || PM_EZ, fill: "backwards" }); }
    function pmPop(el){ pmAn(el, [{ transform: "scale(1)" }, { transform: "scale(1.18)" }, { transform: "scale(1)" }], 240); }
    function pmEl(s){ return $("pmBox").querySelector(s); }
    function pmAll(s){ return Array.prototype.slice.call($("pmBox").querySelectorAll(s)); }
    function pmPeople(){ return (opPeople() || []).slice().sort(function(a, b){ return (b.master - a.master) || a.name.localeCompare(b.name, "ko"); }); }
    function pmShow(){
      if (!adminSes || !adminSes.master) return;
      var box = $("pmBox"); if (!PM.built) box.innerHTML = '<div class="k-empty pm-w"><b>' + SPIN + '불러오는 중…</b></div>';
      var jobs = [memLoad(), gateFetch({ action:"obPermList", sid: adminSes.sid }).then(function(r){ if (!r.ok) throw new Error(r.error || "fail"); if (!(r.v >= 76)) throw new Error("old"); if (!PM.n) opTake(r); })];
      if (!OP.rankDone) jobs.push(gateFetch({ action:"obPeople", sid: adminSes.sid }).then(function(r){ OP.rankDone = 1; (r && r.people || []).forEach(function(z){ if (z[0] && z[1]) (OP.rank[z[0]] = OP.rank[z[0]] || []).push({ rank: z[1], org: z[3] || "" }); }); }, function(){}));
      Promise.all(jobs).then(function(){ if (!window.__scMem || !window.__scMem.m) throw new Error("mem"); pmBuild(); }).catch(function(e){
        if (PM.built) return; var old = String(e && e.message) === "old" || String(e && e.message) === "unknown";
        box.innerHTML = '<div class="k-empty pm-w"><b>' + (old ? "사번 목록 코드를 새 버전(v76)으로 배포해야 돼요" : "사원 명단을 불러오지 못했어요") + '</b>' + (old ? "" : '<button type="button" class="k-btn k-btn2 sm rp" id="pmRe">다시 시도</button>') + '</div>';
        var b = $("pmRe"); if (b) b.addEventListener("click", pmShow);
      });
    }
    function pmListHtml(){
      var L = pmPeople();
      return OP_PARTS.concat([OP_NONE]).map(function(pn){
        var rows = L.filter(function(x){ return (x.own || OP_NONE) === pn; }); if (!rows.length) return "";
        return '<div class="pm-gr" data-g="' + esc(pn) + '"><div class="pm-g">' + esc(pn) + '</div>' + rows.map(function(x){ var rk = opRank(x); return '<button type="button" class="pm-p" aria-pressed="' + (x.sabun === PM.sel) + '" data-s="' + esc(x.sabun) + '">' + esc(x.name) + (rk ? '<i>' + esc(rk) + '</i>' : '') + '<span class="c">' + esc(pmCnt(x)) + '</span></button>'; }).join("") + '</div>';
      }).join("") + '<div class="pm-no" hidden>찾는 사원이 없어요.</div>';
    }
    function pmSeg(p){ return '<span class="pmo-s" role="radiogroup" aria-label="' + esc(p) + '" data-v="n"><i aria-hidden="true"></i>' + ["n", "v", "e"].map(function(s){ return '<button type="button" role="radio" aria-checked="false" data-s="' + s + '">' + PM_W[s] + '</button>'; }).join("") + '</span>'; }
    function pmBuild(){
      var L = pmPeople(), first = !PM.built, box = $("pmBox"); if (!L.length) return;
      if (!L.some(function(x){ return x.sabun === PM.sel; })) PM.sel = (L.filter(function(x){ return !x.master && x.own === "영업개발파트"; })[0] || L.filter(function(x){ return !x.master; })[0] || L[0]).sabun;
      if (!first){ var sc = pmEl(".pm-ls"), y = sc.scrollTop; sc.innerHTML = pmListHtml(); sc.scrollTop = y; pmFilt(); pmPlace(); return; }
      PM.built = true;
      box.innerHTML = '<div class="pm" data-m="0"><div class="pm-box pm-l"><div class="pm-s"><label class="pm-q"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg><input type="search" id="pmQ" aria-label="사원 찾기" placeholder="이름 · 파트 찾기" autocomplete="off" spellcheck="false"></label>' +
        '<div class="pm-f"><select id="pmF" aria-label="권한으로 보기"><option value="">모든 사원</option>' + pmAllPg().split("").map(function(c){ return '<option value="' + c + '">' + PM_K[c][0] + ' 권한이 있는 사원</option>'; }).join("") + '<option value="o">다른 파트를 보는 사원</option><option value="0">볼 수 있는 파트가 없는 사원</option></select>' + OP_DN + '</div></div><div class="pm-ls">' + pmListHtml() + '</div></div>' +
        '<div class="pm-box pm-r"><div class="pm-h"><span class="nm"></span><span class="rk"></span><button type="button" class="k-btn k-btn3 rp pm-rs">기본 권한으로</button></div><h2 class="pm-t">페이지 권한</h2><div class="pm-c">' +
        [["1", "관리할 수 있는 페이지", "관리할 수 있는 페이지가 없어요."], ["0", "넣을 수 있는 페이지", "모두 넣었어요."]].map(function(z){ return '<section class="pm-z" data-z="' + z[0] + '" data-n="" aria-label="' + z[1] + '"><div class="pm-zh">' + z[1] + '<span class="n"></span></div><div class="pm-e">' + z[2] + '</div></section>'; }).join("") +
        '</div><h2 class="pm-t">온보딩북 권한<span>Viewer는 보기만, Editor는 수정 · 업로드까지 할 수 있어요.</span></h2><div class="pmo-g"><div class="pmo-r hd own1"><span></span><span class="own"></span></div><div class="pmo-r hd all"><span>모든 파트</span>' + pmSeg("모든 파트") + '</div>' +
        OP_PARTS.map(function(p){ return '<div class="pmo-r" data-p="' + esc(p) + '"><span>' + esc(p) + '</span>' + pmSeg(p) + '<span class="mst">Editor</span></div>'; }).join("") + '</div></div></div>';
      pmAllPg().split("").forEach(function(c){ var k = document.createElement("div"); k.className = "pm-k"; k.setAttribute("data-k", c); k.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + PM_K[c][2] + '</svg><div class="tx"><b>' + PM_K[c][0] + '</b><span class="d">' + PM_K[c][1] + '</span></div><button type="button" class="pm-b"></button>'; var z = pmEl('.pm-z[data-z="0"]'); z.insertBefore(k, z.querySelector(".pm-e")); });
      pmWire(); pmPlace(true); pmFilt();
      [pmEl(".pm-l"), pmEl(".pm-r")].forEach(function(e, i){ pmAn(e, [{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], 360, i * 60); });
      var on = pmEl('.pm-p[aria-pressed="true"]'); if (on && on.offsetTop > pmEl(".pm-ls").clientHeight - 60) pmEl(".pm-ls").scrollTop = on.offsetTop - 80;
    }
    /* 고른 사람의 값을 화면에(카드 자리 · 개수 · 세 칸 · 왼쪽 줄 글 · [기본 권한으로]) */
    function pmPlace(quiet){
      var x = opRowOf(PM.sel); if (!x || !PM.built) return; var pg = pmPg(x), rk = opRank(x), zs = [pmEl('.pm-z[data-z="0"]'), pmEl('.pm-z[data-z="1"]')];
      pmEl(".pm").setAttribute("data-m", x.master ? "1" : "0"); pmEl(".pm-h .nm").textContent = x.name; pmEl(".pm-h .rk").textContent = [x.master ? "마스터" : rk, x.own || OP_NONE].filter(Boolean).join(" · ");
      pmAllPg().split("").forEach(function(c){ var k = pmEl('.pm-k[data-k="' + c + '"]'), on = pg.indexOf(c) > -1, z = zs[on ? 1 : 0], b = k.querySelector(".pm-b"), e = z.querySelector(".pm-e"); if (k.parentNode !== z || k.nextSibling !== e) z.insertBefore(k, e); b.textContent = on ? "빼기" : "넣기"; b.setAttribute("aria-label", PM_K[c][0] + (on ? " 빼기" : " 넣기")); });
      zs.forEach(function(z){ var n = z.querySelectorAll(".pm-k").length, e = z.querySelector(".n"); z.setAttribute("data-n", n); if (e.textContent !== String(n)){ e.textContent = n; if (!quiet) pmPop(e); } });
      pmEl(".pmo-r.own1 span").textContent = x.own || OP_NONE; pmEl(".pmo-r.own1 .own").textContent = x.own ? "본인 파트 · Editor" : "";
      var vs = {}; pmAll(".pmo-r[data-p]").forEach(function(r){ var p = r.getAttribute("data-p"), mine = p === x.own; r.hidden = mine; if (mine) return; var v = pmOne(x, p); vs[v] = 1; pmSegPut(r.querySelector(".pmo-s"), v); });
      var ks = Object.keys(vs); pmSegPut(pmEl(".pmo-r.all .pmo-s"), ks.length === 1 ? ks[0] : "x");
      pmEl(".pm-rs").classList.toggle("off", x.master || pmIsDef(x));
      var b0 = pmEl('.pm-p[data-s="' + x.sabun + '"] .c'), t0 = pmCnt(x); if (b0 && b0.textContent !== t0){ b0.textContent = t0; if (!quiet) pmPop(b0); }
    }
    function pmSegPut(s, v){ s.setAttribute("data-v", v); Array.prototype.forEach.call(s.querySelectorAll("button"), function(b, i){ var on = b.getAttribute("data-s") === v; b.setAttribute("aria-checked", String(on)); b.tabIndex = on || (v === "x" && !i) ? 0 : -1; }); }
    function pmPick(sb){
      if (PM.sel === sb) return; PM.sel = sb; pmAll(".pm-p").forEach(function(p){ p.setAttribute("aria-pressed", String(p.getAttribute("data-s") === sb)); }); pmPlace(true);
      pmAn(pmEl(".pm-h"), [{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], 240);
      pmAll(".pm-z").forEach(function(z){ Array.prototype.forEach.call(z.querySelectorAll(".pm-k"), function(k, i){ pmAn(k, [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], 240, i * 24); }); });
      pmAll(".pmo-r").filter(function(r){ return !r.hidden && r.offsetParent; }).forEach(function(r, i){ pmAn(r, [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], 240, 60 + i * 16); });
    }
    /* 카드 옮기기: 옮긴 카드 0.32초 · 나머지 0.26초(transform 만) */
    function pmFlip(fn, hero){
      var ks = pmAll(".pm-k"), a = ks.map(function(k){ return k.getBoundingClientRect(); }); if (hero){ hero.classList.remove("lift"); hero.style.transform = ""; } fn();
      ks.forEach(function(k, i){ var b = k.getBoundingClientRect(), dx = a[i].left - b.left, dy = a[i].top - b.top; if (Math.abs(dx) < .5 && Math.abs(dy) < .5) return; var far = Math.abs(dx) > 40 || k === hero; if (far) k.classList.add("fly");
        var an = pmAn(k, [{ transform: "translate(" + dx + "px," + dy + "px)" }, { transform: "none" }], far ? 320 : 260), f = function(){ k.classList.remove("fly"); }; if (an) an.onfinish = an.oncancel = f; else f(); });
    }
    function pmSnap(x){ var d = OP.pg[x.sabun]; return { pg: d ? { a: d.a || "", r: d.r || "" } : null, al: x.al, lv: JSON.parse(JSON.stringify(x.lv || {})) }; }
    /* o = { pg: 있는 페이지 글자, al, lv } 가운데 바꿀 것만. 화면 먼저 → 차례로 저장(앞의 저장이 끝난 뒤) · 못 하면 되돌리고 명단을 다시 받음 */
    function pmSet(sb, o, msg, hero, isUndo){
      var x = opRowOf(sb); if (!x || x.master) return; var was = pmSnap(x), was2 = { pg: pmPg(x), al: x.al, lv: was.lv }, body = { action:"permSet", kn: "u", sid: adminSes.sid, sabun: sb };
      var put = function(){
        if (o.pg !== undefined){ var v = pmNorm(o.pg), b = pmDef(x), a = pmNorm(v.split("").filter(function(c){ return b.indexOf(c) < 0; }).join("")), r = pmNorm(b.split("").filter(function(c){ return v.indexOf(c) < 0; }).join("")); if (a || r) OP.pg[sb] = { a: a, r: r }; else delete OP.pg[sb]; }
        if (o.al !== undefined) opPut(sb, { al: o.al, lv: o.lv });
        if (PM.sel === sb) pmPlace(); else pmRow(sb);
      };
      if (o.pg !== undefined) body.pg = pmNorm(o.pg); if (o.al !== undefined){ body.al = o.al; body.p = o.lv; }
      if (PM.sel === sb && (o.pg !== undefined || hero)) pmFlip(put, hero); else put(); pmFilt();
      if (msg) toastAct(x.name + " · " + msg, isUndo ? null : function(){ if (PM.sel !== sb) pmPick(sb); pmSet(sb, was2, "되돌렸어요", null, true); }, isUndo ? 1600 : 6000);
      PM.n++; PM.chain = (PM.chain || Promise.resolve()).then(function(){ return gateFetch(body); }).then(function(r){
        PM.n--; if (!r || !r.ok) throw new Error((r && r.error) || "fail"); if (!PM.n && !Object.keys(OP.busy).length){ opTake(r); pmPlace(true); }
      }).catch(function(){
        if (PM.n < 0) PM.n = 0; toast("저장하지 못했어요. 다시 시도해 주세요.");
        var back = function(){ if (was.pg) OP.pg[sb] = was.pg; else delete OP.pg[sb]; opPut(sb, { al: was.al, lv: was.lv }); };
        return gateFetch({ action:"obPermList", sid: adminSes.sid }).then(function(r){ if (r && r.ok && r.v >= 76 && !PM.n) opTake(r); else back(); }, back).then(function(){ if (PM.built) pmFlip(function(){ pmBuild(); }); });
      });
    }
    function pmRow(sb){ var x = opRowOf(sb), b = x && pmEl('.pm-p[data-s="' + sb + '"] .c'); if (b && b.textContent !== pmCnt(x)){ b.textContent = pmCnt(x); pmPop(b); } }
    function pmToggle(c, hero){ var x = opRowOf(PM.sel); if (!x || x.master) return; var v = pmPg(x), on = v.indexOf(c) > -1, nm = PM_K[c][0].replace("온보딩북 · ", ""); pmSet(x.sabun, { pg: on ? v.replace(c, "") : v + c }, nm + (on ? " 권한을 해제했어요" : " 권한을 부여했어요"), hero); }
    function pmPart(p, s){   /* p = "" 다른 파트 모두 */
      var x = opRowOf(PM.sel); if (!x || x.master) return; var ot = pmOthers(x); if (p ? pmOne(x, p) === s : ot.every(function(q){ return pmOne(x, q) === s; }) && (x.al || "n") === s) return;
      var lv = {}; if (p) ot.forEach(function(q){ var v = q === p ? s : pmOne(x, q); if (v !== "n") lv[q] = v; });   /* '모두'로 정한 뒤 한 파트만 바꾸면 파트마다로 풀림 */
      pmSet(x.sabun, { al: p ? "" : s === "n" ? "" : s, lv: lv }, (p || "모든 파트") + (s === "n" ? " 안 보임으로 바꿨어요" : " " + PM_W[s] + "로 바꿨어요"));
    }
    function pmFilt(){
      if (!PM.built) return; var q = PM.q.trim().toLowerCase(), f = PM.f, any = 0, M9 = {}; (opPeople() || []).forEach(function(x){ M9[x.sabun] = x; });
      pmAll(".pm-gr").forEach(function(g){ var n = 0; Array.prototype.forEach.call(g.querySelectorAll(".pm-p"), function(b){ var x = M9[b.getAttribute("data-s")], ok = !!x;
          if (ok && q) ok = (x.name + " " + (x.own || OP_NONE)).toLowerCase().indexOf(q) > -1;
          if (ok && f) ok = f === "o" ? x.master || pmOthers(x).some(function(p){ return pmOne(x, p) !== "n"; }) : f === "0" ? !x.master && !x.own && pmOthers(x).every(function(p){ return pmOne(x, p) === "n"; }) : pmPg(x).indexOf(f) > -1;
          b.hidden = !ok; if (ok) n++; }); g.hidden = !n; any += n; });
      pmEl(".pm-no").hidden = !!any;
    }
    function pmWire(){
      $("pmQ").addEventListener("input", function(){ PM.q = this.value; pmFilt(); });
      $("pmF").addEventListener("change", function(){ PM.f = this.value; pmFilt(); pmAll(".pm-gr").filter(function(g){ return !g.hidden; }).forEach(function(g, i){ pmAn(g, [{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], 220, i * 30); }); });
      $("pmBox").addEventListener("click", function(e){
        var b; if ((b = e.target.closest(".pm-p"))) return pmPick(b.getAttribute("data-s"));
        if ((b = e.target.closest(".pm-b"))) return pmToggle(b.closest(".pm-k").getAttribute("data-k"));
        if ((b = e.target.closest(".pmo-s button"))) return pmPart(b.closest(".pmo-r").getAttribute("data-p") || "", b.getAttribute("data-s"));
        if (e.target.closest(".pm-rs")){ var x = opRowOf(PM.sel); if (!x || x.master || pmIsDef(x)) return; pmSet(x.sabun, { pg: pmDef(x), al: x.ceo ? "v" : "", lv: {} }, "기본 권한으로 되돌렸어요"); }
      });
      $("pmBox").addEventListener("keydown", function(e){   /* 세 칸 = 라디오: 칸마다 Tab · 왼쪽 오른쪽 화살표로 옮김 */
        var b = e.target.closest && e.target.closest(".pmo-s button"); if (!b || !/^Arrow(Left|Right|Up|Down)$/.test(e.key)) return; e.preventDefault();
        var L = Array.prototype.slice.call(b.parentNode.querySelectorAll("button")), i = L.indexOf(b) + (/Left|Up/.test(e.key) ? -1 : 1); if (i < 0 || i > 2) return; L[i].focus(); L[i].click();
      });
      $("pmBox").addEventListener("pointerdown", pmDrag);
    }
    /* 끌어서 넣고 빼기(마우스 · 펜만 — 손가락은 목록 스크롤과 겹치므로 [넣기] / [빼기]만): 5px 넘게 끌면 진짜 카드가 1.02배로 떠서 따라옴 · 밖에 놓거나 Esc = 제자리 */
    function pmDrag(e){
      var k = e.target.closest && e.target.closest(".pm-k"); if (!k || e.button || e.pointerType === "touch" || e.target.closest(".pm-b") || pmEl(".pm").getAttribute("data-m") === "1") return;
      var x0 = e.clientX, y0 = e.clientY, on = false, from = k.parentNode, to = null;
      var mv = function(v){
        var dx = v.clientX - x0, dy = v.clientY - y0; if (!on && Math.abs(dx) + Math.abs(dy) < 5) return;
        if (!on){ on = true; if (k.getAnimations) k.getAnimations().forEach(function(a){ a.cancel(); }); k.classList.add("lift"); try { k.setPointerCapture(e.pointerId); } catch (_){} }
        k.style.transform = "translate(" + dx + "px," + dy + "px) scale(1.02)"; to = null;
        pmAll(".pm-z").forEach(function(z){ var r = z.getBoundingClientRect(), h = z !== from && v.clientX > r.left && v.clientX < r.right && v.clientY > r.top && v.clientY < r.bottom; z.classList.toggle("over", h); if (h) to = z; });
      };
      var up = function(v){
        window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", cc); document.removeEventListener("keydown", esc9, true); if (!on) return;
        pmAll(".pm-z").forEach(function(z){ z.classList.remove("over"); }); if (to && k.isConnected && k.parentNode === from) pmToggle(k.getAttribute("data-k"), k); else pmFlip(function(){}, k);
      }, cc = function(){ to = null; up(); }, esc9 = function(v){ if (v.key === "Escape" && on){ v.preventDefault(); v.stopPropagation(); cc(); } };
      window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", cc); document.addEventListener("keydown", esc9, true);
    }
    return { show: show, boot: boot, quick: quick, logout: logout, afterLoad: afterLoad, paintMe: paintMe, listAdmins: listAdmins, meTel: function(){ meTel(); }, obPerm: function(){ opInit(); opShow(); }, perm: function(){ pmShow(); }, again: again };
  })();

  $("logoutBtn").addEventListener("click", function(){ askLogout(); });
  function doLogout(){
    clearSession(); canSave = false; data = { site:{}, videos:[] }; rdata = { months:[] }; openV = openM = openA = null; render();
    Audit.reset(); Members.reset(); Ana.reset(); location.hash = "#/courses";
    if (adminSes || (gateInfo && gateInfo.hasSecrets)){ Auth.logout(); showGate("sabun"); return; }
    if (authInfo) showGate("login"); else showGate("first");
  }
  $("makePwBtn").addEventListener("click", function(){ showGate("first"); });
  /* #49 맨 위 바 [↪ 로그아웃] = 내 계정의 로그아웃과 같음 */
  /* #52 로그아웃 확인 창 (맨 위 바 · 내 계정 공통) */
  function askLogout(){
    var t = touched();
    Modal.ask({ icon: IC_OUT, title: "로그아웃하시겠습니까?", body: t ? "저장하지 않은 변경이 있으면 사라져요." : "", ok: "로그아웃", onOk: function(){
      if (dirty) revert(true); dropBlank(); openV = openM = openA = null; render(); doLogout();
    } });
  }
  $("barOut").addEventListener("click", function(e){ e.preventDefault(); askLogout(); });

  /* ================= 디자인 #42: 올린 사람 · 바꾼 사람 기록 =================
     저장·업데이트·연결이 끝난 뒤 바뀐 것을 사번 목록의 '변경 기록' 탭에 보내고(누가 = 로그인한 관리자, 언제 = 한국 시간),
     강의 줄 · 편집 칸 · 자료 · ⚙ 설정 칸에 보여 줌. 사번으로 로그인했을 때만(예전 방식 로그인은 기록 없음). */
  var Audit = (function(){
    var map = null, more = {};
    function on(){ return !!(GATE_URL && adminSes && adminSes.sid); }
    function load(){
      if (!on()) return Promise.resolve();
      /* 11-12 속도: 이 탭에 보관한 마지막 기록으로 먼저 그리고, 최신은 뒤에서 */
      if (!map){ try { var c = JSON.parse(SS.get("sc-audit") || "null"); if (c){ map = c; paint(); } } catch(e){} }
      return gateFetch({ action:"auditGet", sid: adminSes.sid }).then(function(r){ if (r.ok){ map = r.map || {}; more = {}; SS.set("sc-audit", JSON.stringify(map)); paint(); if (baseline) render(); } }).catch(function(){});
    }
    function add(items){
      items = (items || []).filter(Boolean);
      if (!on() || !items.length) return Promise.resolve();
      return gateFetch({ action:"auditAdd", sid: adminSes.sid, items: items }).then(load).catch(function(){});
    }
    function get(t){ return map && map[t] || null; }
    /* 대상과 그 아래(대상/…)를 합친 최근 기록 */
    function merged(t){
      if (!map) return null;
      var all = [], count = 0, first = null, last = null;
      Object.keys(map).forEach(function(k){
        if (k !== t && k.indexOf(t + "/") !== 0) return;
        var o = map[k]; count += o.count; all = all.concat(o.recent);
        if (!first || o.first.at < first.at) first = o.first;
        if (!last || o.last.at >= last.at) last = o.last;
      });
      if (!count) return null;
      all.sort(function(a, b){ return a.at < b.at ? 1 : a.at > b.at ? -1 : 0; });
      return { count: count, recent: all.slice(0, 5), first: first, last: last, own: map[t] || null };
    }
    function stamp(id, t, act, style){
      var el = $(id); if (!el) return;
      var o = get(t); el.hidden = !o;
      if (o) el.innerHTML = stampHtml(act || o.last.x, o.last.n, o.last.at, style);
    }
    function paint(){
      stamp("meStamp", "pw:" + (adminSes ? adminSes.sabun : ""));
      var acct = get("set:acct"); $("acctBy").textContent = acct ? acct.last.n + " · " + fmtAt(acct.last.at) : "";
      stamp("acctStamp", "set:test", "다시 확인");
      stamp("gateStamp", "set:gate", "주소 연결");
      stamp("noticeStamp", "set:notice", "마지막 변경");
      stamp("updStamp", "set:update", "마지막 업데이트");
      $("syncStamps").innerHTML = ["set:sync", "set:auto"].map(function(t){ var o = get(t); return o ? '<div class="k-stamp">' + stampHtml(o.last.x, o.last.n, o.last.at) + '</div>' : ""; }).join("");
      /* 11-16 사용자: 설정 페이지 맨 아래 '마지막 저장 이름 · 일시' 줄 없앰(강의마다 [수정 기록]에 있음) */
      updateSaveBar();
    }
    /* 목록 줄 끝: '박유진 수정 11.11' / '소희수 업로드 10.28' */
    function rowWho(t, merge){
      var o = merge ? merged(t) : get(t); if (!o) return "";
      var up = /업로드했어요|만들었어요/.test(o.last.x);
      return '<span class="am-who">' + esc(o.last.n) + " " + (up ? "업로드" : "수정") + " " + esc(fmtAt(o.last.at, "md")) + '</span>';
    }
    /* 편집 칸 요약 2줄: 업로드 · 마지막 수정 */
    function sumWho(t, merge, firstLabel){
      var o = merge ? merged(t) : get(t); if (!o) return "";
      var f = merge && o.own ? o.own.first : o.first;
      var s = '<span class="who">' + stampHtml(firstLabel || "업로드", f.n, f.at, "full") + '</span>';
      if (o.count > 1) s += '<span class="who">' + stampHtml("마지막 수정", o.last.n, o.last.at, "full") + '</span>';
      return s;
    }
    /* 자료마다: 저장된 것은 '업로드 이름 · 일시', 아직 저장 안 한 새 자료는 '추가 이름 · 방금' */
    function fileWho(t, isNew){
      if (isNew) return adminSes ? '<div class="who fstamp">' + K.person + '<span>추가 <b>' + esc(adminSes.name) + '</b> · 방금 (저장하면 기록돼요)</span></div>' : "";
      var o = get(t); return o ? '<div class="who fstamp">' + stampHtml(o.last.x === "업로드" ? "업로드" : o.last.x, o.last.n, o.last.at, "full") + '</div>' : "";
    }
    /* 편집 칸 '변경 기록' */
    function histHtml(t, merge){
      var o = merge ? merged(t) : get(t); if (!o) return "";
      var full = more[t], list = full || o.recent;
      return '<div class="hist-box"><div class="hist-h"><h3>변경 기록</h3><span class="who"><span>' + (full ? "전체 " + o.count + "개" : "최근 " + list.length + "개 · 전체 " + o.count + "개") + '</span></span></div>' +
        '<ol class="hist">' + list.map(function(e){ return '<li><span class="t">' + esc(fmtAt(e.at, "dot")) + '</span><span><span class="w">' + esc(e.n) + '</span><span class="d">' + esc(e.x) + '</span></span></li>'; }).join("") + '</ol>' +
        (!full && o.count > list.length ? '<button type="button" class="hist-more" data-hist="' + esc(t) + '">기록 ' + (o.count - list.length) + '개 더 보기</button>' : '') + '</div>';
    }
    document.addEventListener("click", function(e){
      var b = e.target.closest("[data-hist]"); if (!b || !on()) return;
      var t = b.dataset.hist; b.disabled = true; b.textContent = "기록 넘겨 보는 중…";
      gateFetch({ action:"auditList", sid: adminSes.sid, target: t }).then(function(r){ if (r.ok){ more[t] = r.list; render(); } }).catch(function(){ b.disabled = false; b.textContent = "다시 불러오기"; });
    });
    var IC_CLOCK = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1M3.5 4.5v4h4M12 7.5V12l3 2"/></svg>';
    /* #68 맨 아래 위 줄: '🕒 마지막 수정 박유진 · 2026.11.11 09:41' 한 줄만 */
    function histLine(t, merge){
      if (!t) return "";
      var o = merge ? merged(t) : get(t); if (!o) return "";
      return '<div class="hline"><span class="hist2">' + IC_CLOCK + '<span class="nowrap">마지막 ' + (/업로드했어요|만들었어요/.test(o.last.x) ? "업로드" : "수정") + ' <b>' + esc(o.last.n) + '</b> · ' + esc(fmtAt(o.last.at, "full")) + '</span></span></div>';
    }
    /* #228 ③ 월 편집 맨 아래 줄: '업로드 소희수 · 2026.11.01 10:12'  '마지막 수정 박유진 · 2026.11.11 09:41' (새 달 = 업로드 {내 이름} · 저장 전 / 마지막 수정 없음) */
    function metaLine(t, merge){
      var me = adminSes ? adminSes.name : "", it = function(l, n, w){ return '<span class="mm-i">' + l + (n ? ' <b>' + esc(n) + '</b>' : '') + (w ? ' · ' + esc(w) : '') + '</span>'; };
      if (!t) return '<div class="mmeta">' + it("업로드", me, "저장 전") + it("마지막 수정 없음") + '</div>';
      var o = merge ? merged(t) : get(t); if (!o) return "";
      var f = merge && o.own ? o.own.first : o.first;
      return '<div class="mmeta">' + it("업로드", f.n, fmtAt(f.at, "full")) + (o.count > 1 ? it("마지막 수정", o.last.n, fmtAt(o.last.at, "full")) : it("마지막 수정 없음")) + '</div>';
    }
    /* [🕒 수정 기록 N] — 강의 삭제 바로 왼쪽 */
    function logBtn(t, merge, title){
      var o = t ? (merge ? merged(t) : get(t)) : null;
      return '<button type="button" class="lk rp" data-log="' + esc(t || "") + '"' + (merge ? ' data-merge="1"' : '') + ' data-logt="' + esc(title || "") + '">' + IC_CLOCK + '수정 기록' + (o ? '<span class="lkn">' + o.count + '</span>' : '') + '</button>';
    }
    var KIND = { g: "g", r: "r", b: "b", n: "n" };
    function tag(label, c){ return '<span class="lgt ' + (KIND[c] || "n") + '">' + esc(label) + '</span>'; }
    function fromD(c){
      if (c.k === "title") return [tag("제목", "n"), '<del>' + esc(c.o || "(없음)") + '</del> → ' + esc(c.n || "(없음)")];
      if (c.k === "desc") return [tag("강의 소개", "n"), esc(c.ol + "줄 → " + c.nl + "줄") + (c.oc !== c.nc ? ' <span class="mu">(' + esc(c.oc + "자 → " + c.nc + "자") + ')</span>' : '')];
      if (c.k === "undo") return [tag("삭제 되돌리기", "r"), "삭제한 강의를 되돌렸어요"];
      /* #216 상품연구: 바뀐 칸마다 '<del>예전</del> → 새것', 연령 칸은 앞에 어느 연령인지 굵게 */
      var w = c.w ? '<b class="lgwho">' + esc(c.w) + '</b> · ' : '';
      if (c.k === "f") return [tag(c.l || "수정", "n"), w + '<del>' + esc(c.o || "없음") + '</del> → ' + esc(c.n || "없음")];
      if (c.k === "th") return [tag("썸네일", "n"), w + (c.n ? "직접 올림 (" + esc(c.n) + ")" : "자동으로 되돌림")];
      if (c.k === "aadd") return [tag("연령 추가", "g"), '<ins>' + esc(c.n) + '</ins>'];
      if (c.k === "adel") return [tag("연령 삭제", "r"), '<del>' + esc(c.o) + '</del>'];
      return null;
    }
    function fromX(x, rs){
      var m, FL = rs ? "자료" : "교육자료";
      if ((m = /^연령을 추가했어요 · (.*)$/.exec(x))) return [[tag("연령 추가", "g"), '<ins>' + esc(m[1]) + '</ins>']];   /* #216 예전 기록도 한 줄 */
      if ((m = /^연령을 삭제했어요 · (.*)$/.exec(x))) return [[tag("연령 삭제", "r"), '<del>' + esc(m[1]) + '</del>']];
      if (/^강의를 업로드|^달을 만들었어요|^연령을 만들었어요/.test(x)) return [[tag(/^강의/.test(x) ? "강의 추가" : "추가", "g"), esc(x)]];
      if ((m = /^자료 (\d+)개를 (업로드|추가)했어요(?: · (.*))?$/.exec(x))) return [[tag(FL + " 추가", "g"), esc(m[3] || m[1] + "개")]];
      if ((m = /^자료 (\d+)개를 삭제했어요(?: · (.*))?$/.exec(x))) return [[tag(FL + " 삭제", "r"), esc(m[2] || m[1] + "개")]];
      if ((m = /^자료 링크를 바꿨어요 · (.*)$/.exec(x))) return [[tag(FL + " 링크", "n"), esc(m[1])]];
      if (/^비공개 → 공개/.test(x)) return [[tag("공개", "b"), "비공개 → 공개"]];
      if (/^공개 → 비공개/.test(x)) return [[tag("비공개", "b"), "공개 → 비공개"]];
      if ((m = /^메뉴를 옮겼어요 · (.*)$/.exec(x))) return [[tag("메뉴", "n"), esc(m[1])]];
      if (/유튜브 주소/.test(x)) return [[tag("유튜브 주소", "n"), "영상 주소를 바꿨어요"]];
      if (/^삭제를 되돌렸어요/.test(x)) return [[tag("삭제 되돌리기", "r"), "삭제한 강의를 되돌렸어요"]];
      if ((m = /^강의를 삭제했어요 · (.*)$/.exec(x))) return [[tag("강의 삭제", "r"), esc(m[1])]];
      if ((m = /^(.+?)[을를] 바꿨어요$/.exec(x))) return m[1].split("·").map(function(w){ return [tag(w, "n"), "바꿨어요"]; });
      return [[tag("수정", "n"), esc(x)]];
    }
    function logRows(e, rs){
      var out = [];
      if (e.d && e.d.length){ e.d.forEach(function(c){ var r = fromD(c); if (r) out.push(r); }); if (out.length) return out; }
      return fromX(e.x, rs);
    }
    function openLog(t, merge, title){
      var o = t ? (merge ? merged(t) : get(t)) : null, n = o ? o.count : 0;
      var head = '<div class="lgh"><h3 id="modalT">수정 기록' + (n ? ' <b>' + n + '</b>' : '') + '</h3><button type="button" class="xx rp" data-close aria-label="닫기">' + IC_X + '</button></div>' +
        (title ? '<p class="lgs" title="' + esc(title) + '">' + esc(title) + '</p>' : '');
      Modal.show(head + '<div class="lgl" id="logBody">' + (o ? ldHtml("수정 기록 넘겨 보는 중…", "누가 언제 고쳤는지 찾고 있어요") : '<p class="lge">아직 기록이 없어요.</p>') + '</div>', "logm");
      if (!o || !on()) return;
      gateFetch({ action:"auditList", sid: adminSes.sid, target: t }).then(function(r){
        var box = $("logBody"); if (!box) return;
        if (!r.ok){ box.innerHTML = '<p class="lge">기록을 불러오지 못했어요. 잠시 후 다시 열어 주세요.</p>'; return; }
        var list = (r.list || []).filter(function(e){ return e.x && e.x !== "업로드"; }), groups = [], gk = {};
        /* #216 같은 저장에 '연령을 추가했어요'가 있으면 연령 쪽 '연령을 만들었어요'는 겹쳐 쓰지 않음 */
        var addAt = {}; list.forEach(function(e){ if (/^연령을 추가했어요/.test(e.x)) addAt[e.n + "|" + e.at] = 1; });
        list = list.filter(function(e){ return !(e.x === "연령을 만들었어요" && !(e.d && e.d.length) && addAt[e.n + "|" + e.at]); });
        list.forEach(function(e){ var k = e.n + "|" + e.at; if (!gk[k]){ gk[k] = { n: e.n, at: e.at, rows: [] }; groups.push(gk[k]); } gk[k].rows = gk[k].rows.concat(logRows(e, merge)); });
        if (!groups.length){ box.innerHTML = '<p class="lge">아직 기록이 없어요.</p>'; return; }
        var h = box.closest(".modal").querySelector("#modalT"); if (h) h.innerHTML = '수정 기록 <b>' + groups.length + '</b>';
        box.innerHTML = '<ol class="lgo">' + groups.map(function(g, i){
          return '<li class="' + (i ? "" : "now") + '"><div class="lgw"><b>' + esc(g.n) + '</b><span>' + esc(fmtAt(g.at, "full")) + '</span></div>' +
            g.rows.map(function(r){ return '<div class="lgr">' + r[0] + '<span class="lgx">' + r[1] + '</span></div>'; }).join("") + '</li>';
        }).join("") + '</ol>';
        LRX(box);   /* #105 수정 기록 창 */
      }).catch(function(){ var box = $("logBody"); if (box) box.innerHTML = '<p class="lge">기록을 불러오지 못했어요. 잠시 후 다시 열어 주세요.</p>'; });
    }
    /* #89 카드 누름 효과(0.12초) — 안의 스위치 · 버튼을 누를 때는 카드가 눌리지 않음 */
    (function(){
      var cur = null, off = function(){ if (cur){ cur.classList.remove("pressing"); cur = null; } };
      document.addEventListener("pointerdown", function(e){
        var row = e.target.closest && e.target.closest("#app .vitem.lrow > .vrow"); if (!row || e.button > 0) return;
        if (e.target.closest("button, a, input, select, textarea, label")) return;
        off(); cur = row.parentNode; cur.classList.add("pressing");
      }, true);
      ["pointerup", "pointercancel", "dragstart"].forEach(function(t){ document.addEventListener(t, function(){ setTimeout(off, 120); }, true); });
    })();
    document.addEventListener("click", function(e){ var b = e.target.closest("[data-log]"); if (!b) return; openLog(b.dataset.log, !!b.dataset.merge, b.dataset.logt); });
    function lastSave(){ var sv = get("save"); return sv ? sv.last : null; }
    function reset(){ map = null; more = {}; }
    return { load: load, add: add, get: get, merged: merged, rowWho: rowWho, sumWho: sumWho, fileWho: fileWho, histHtml: histHtml, histLine: histLine, metaLine: metaLine, logBtn: logBtn, lastSave: lastSave, reset: reset, on: on, paint: paint };
  })();

  /* 저장 전·후를 비교해 '변경 기록'에 남길 줄 만들기 (여러 칸을 한 번에 바꾸면 한 줄로 묶음) */
  function fileKey(f){ var id = SC.driveId(f.link); if (id) return id; var h = 5381, s = String(f.link || ""); for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return "u" + h.toString(36); }
  function filesDiff(of, nf, ftarget, items, t){
    var ok = {}, nk = {}; of.forEach(function(f){ ok[fileKey(f)] = f; }); nf.forEach(function(f){ nk[fileKey(f)] = f; });
    var add = nf.filter(function(f){ return !ok[fileKey(f)]; }), del = of.filter(function(f){ return !nk[fileKey(f)]; }), lines = [];
    var swap = add.filter(function(f){ var j = nf.indexOf(f), o = of[j]; return o && del.indexOf(o) > -1; });
    swap.forEach(function(f){ var o = of[nf.indexOf(f)]; add.splice(add.indexOf(f), 1); del.splice(del.indexOf(o), 1); lines.push("자료 링크를 바꿨어요 · " + f.name); });
    if (add.length) lines.push("자료 " + add.length + "개를 추가했어요 · " + add.map(function(f){ return f.name; }).join(", "));
    if (del.length) lines.push("자료 " + del.length + "개를 삭제했어요 · " + del.map(function(f){ return f.name; }).join(", "));
    lines.forEach(function(x){ items.push({ t: t, x: x }); });
    swap.concat(add).forEach(function(f){ items.push({ t: ftarget + ":" + fileKey(f), x: "업로드" }); });
  }
  /* '제목·강의 소개를 바꿨어요' — 마지막 낱말 받침으로 을/를 */
  function changed(words){ var w = words[words.length - 1], c = w.charCodeAt(w.length - 1) - 0xAC00; return words.join("·") + (c >= 0 && c < 11172 && c % 28 ? "을" : "를") + " 바꿨어요"; }
  var restoring = false;
  function cut(x, n){ x = String(x || ""); return x.length > n ? x.slice(0, n) + "…" : x; }
  function ymTxt(ym){ var p = String(ym || "").split("-"); return p.length === 2 ? +p[0] + "년 " + (+p[1]) + "월" : String(ym || ""); }
  function thName(th){ return th ? String(th).split("/").pop() : ""; }   /* #216 썸네일: 직접 올린 파일 이름(비면 자동) */
  function lineN(x){ return String(x || "").split(/\n/).filter(function(l){ return l.trim(); }).length; }
  function auditItems(S, out, rout){
    var items = [], oldV = {}, newIds = {}, catL = function(c){ return SC.catLabel(c); };
    S.v.videos.forEach(function(v){ oldV[v.id] = v; });
    out.videos.forEach(function(v){ newIds[v.id] = 1; });
    var moved = {};
    data.videos.forEach(function(v){ if (v.id && v._oid && v._oid !== v.id && oldV[v._oid] && !newIds[v._oid]) moved[v.id] = v._oid; });
    out.videos.forEach(function(v){
      var t = "v:" + v.id, oid = moved[v.id], o = oldV[v.id] || (oid && oldV[oid]);
      if (oid){ items.push({ t: t, from: "v:" + oid, x: "유튜브 주소를 바꿨어요" }); items.push({ t: "f:" + v.id, from: "f:" + oid }); }
      if (!o){
        if (restoring){ items.push({ t: t, x: "삭제를 되돌렸어요", d: [{ k: "undo" }] }); return; }
        items.push({ t: t, x: "강의를 업로드했어요" });
        if (v.files.length) items.push({ t: t, x: "자료 " + v.files.length + "개를 업로드했어요" });
        v.files.forEach(function(f){ items.push({ t: "f:" + v.id + ":" + fileKey(f), x: "업로드" }); });
        return;
      }
      var ch = [], dd = [];
      if (o.title !== v.title){ ch.push("제목"); dd.push({ k: "title", o: cut(o.title, 140), n: cut(v.title, 140) }); }
      if (o.description !== v.description){ ch.push("강의 소개"); dd.push({ k: "desc", ol: lineN(o.description), nl: lineN(v.description), oc: (o.description || "").length, nc: (v.description || "").length }); }
      if (ch.length) items.push({ t: t, x: changed(ch), d: dd });
      /* #287 공개 예약 기록: 예약 · 시간 바꿈 · 취소 · 예약 중 바로 공개. 지난 예약(이미 공개된 것)을 정리하는 저장은 '공개로 바꿈'을 남기지 않음(창구가 '예약대로 공개됨'을 남김) */
      var oT = o.pubAt ? Date.parse(o.pubAt) : 0, nT = v.pubAt ? Date.parse(v.pubAt) : 0, nowT = Date.now(), oPassed = o.visible === false && oT && oT <= nowT;
      var oSch = o.visible === false && oT > nowT, nSch = v.visible === false && nT > nowT;
      if (nSch && !oSch) items.push({ t: t, x: "공개 예약 " + schShort(nT) });
      else if (nSch && oSch && oT !== nT) items.push({ t: t, x: "예약 시간 바꿈 " + (new Date(oT).toDateString() === new Date(nT).toDateString() ? schHm(oT) + " → " + schHm(nT) : schShort(oT) + " → " + schShort(nT)) });
      else if (oSch && !nSch && v.visible === false) items.push({ t: t, x: "공개 예약 취소" });
      if ((o.visible !== false) !== (v.visible !== false) && !(oPassed && v.visible !== false)) items.push({ t: t, x: v.visible !== false ? (oSch ? "예약을 지우고 지금 공개했어요" : "비공개 → 공개로 바꿨어요") : "공개 → 비공개로 바꿨어요" });
      if (SC.catOf(o) !== SC.catOf(v)) items.push({ t: t, x: "메뉴를 옮겼어요 · " + catL(SC.catOf(o)) + " → " + catL(SC.catOf(v)) });
      filesDiff(o.files || [], v.files, "f:" + v.id, items, t);
    });
    S.v.videos.forEach(function(o){
      if (newIds[o.id]) return;
      var isMoved = Object.keys(moved).some(function(k){ return moved[k] === o.id; }); if (isMoved) return;
      items.push({ t: "menu:" + SC.catOf(o), x: "강의를 삭제했어요 · " + o.title });
    });
    /* 상품연구: 월 r:2611 · 연령 r:2611/연령ID · 자료 rf:2611/연령ID:파일키 */
    var oldM = {}; (S.r.months || []).forEach(function(m){ oldM[m.ym] = m; });
    var newYm = {}; rout.months.forEach(function(m){ newYm[m.ym] = 1; });
    var ymMoved = {};
    rdata.months.forEach(function(m){ if (m._oym && m._oym !== m.ym && oldM[m._oym] && !newYm[m._oym]) ymMoved[m.ym] = m._oym; });
    rout.months.forEach(function(m){
      var code = ymCode(m.ym), t = "r:" + code, oy = ymMoved[m.ym], o = oldM[m.ym] || (oy && oldM[oy]);
      if (oy){ items.push({ t: t, from: "r:" + ymCode(oy), x: "연월을 바꿨어요", d: [{ k: "f", l: "연월", o: ymTxt(oy), n: ymTxt(m.ym) }] }); items.push({ t: "rf:" + code, from: "rf:" + ymCode(oy) }); }
      if (!o){
        items.push({ t: t, x: "달을 만들었어요" + (m.ages.length ? " · 연령 " + m.ages.length + "개" : "") });
        m.ages.forEach(function(a){ items.push({ t: t + "/" + a.id, x: "연령을 만들었어요", d: [{ k: "aadd", n: SC.ageName(a) }] }); a.files.forEach(function(f){ items.push({ t: "rf:" + code + "/" + a.id + ":" + fileKey(f), x: "업로드" }); }); if (a.files.length) items.push({ t: t + "/" + a.id, x: "자료 " + a.files.length + "개를 업로드했어요" }); });
        return;
      }
      /* #216 바뀐 칸마다 예전 값 · 새 값을 같이 남김(수정 기록 창에서 '<del>예전</del> → 새것') */
      var ch = [], md = [];
      if (o.title !== m.title){ ch.push("제목"); md.push({ k: "f", l: "제목", o: cut(o.title, 140), n: cut(m.title, 140) }); }
      if ((o.by || "") !== (m.by || "")){ ch.push("책임위원"); md.push({ k: "f", l: "책임위원", o: o.by || "", n: m.by || "" }); }
      if ((o.thumb || "") !== (m.thumb || "")){ ch.push("썸네일"); md.push({ k: "th", n: thName(m.thumb) }); }
      if (ch.length) items.push({ t: t, x: changed(ch), d: md });
      if ((o.visible !== false) !== (m.visible !== false)) items.push({ t: t, x: m.visible !== false ? "비공개 → 공개로 바꿨어요" : "공개 → 비공개로 바꿨어요" });
      var oa = {}; o.ages.forEach(function(a){ oa[a.id] = a; });
      var na = {}; m.ages.forEach(function(a){ na[a.id] = a; });
      m.ages.forEach(function(a){
        var at = t + "/" + a.id, x = oa[a.id];
        if (!x){ items.push({ t: t, x: "연령을 추가했어요 · " + SC.ageName(a), d: [{ k: "aadd", n: SC.ageName(a) }] }); items.push({ t: at, x: "연령을 만들었어요" }); a.files.forEach(function(f){ items.push({ t: "rf:" + code + "/" + a.id + ":" + fileKey(f), x: "업로드" }); }); return; }
        var c2 = [], ad = [], an = SC.ageName(a);
        if ((x.band || "") !== (a.band || "")){ c2.push("연령대"); ad.push({ k: "f", l: "연령대", w: an, o: x.band || "", n: a.band || "" }); }
        if (x.title !== a.title){ c2.push("제목"); ad.push({ k: "f", l: "연령 제목", w: a.band || an, o: cut(x.title, 140), n: cut(a.title, 140) }); }
        if ((x.by || "") !== (a.by || "")){ c2.push("책임위원"); ad.push({ k: "f", l: "책임위원", w: an, o: x.by || "", n: a.by || "" }); }
        if ((x.thumb || "") !== (a.thumb || "")){ c2.push("썸네일"); ad.push({ k: "th", w: an, n: thName(a.thumb) }); }
        if (c2.length) items.push({ t: at, x: changed(c2), d: ad });
        if ((x.visible !== false) !== (a.visible !== false)) items.push({ t: at, x: a.visible !== false ? "비공개 → 공개로 바꿨어요" : "공개 → 비공개로 바꿨어요" });
        filesDiff(x.files || [], a.files, "rf:" + code + "/" + a.id, items, at);
      });
      o.ages.forEach(function(x){ if (!na[x.id]) items.push({ t: t, x: "연령을 삭제했어요 · " + (SC.ageName(x) || x.title), d: [{ k: "adel", o: SC.ageName(x) || x.title }] }); });
      var oOrder = o.ages.filter(function(x){ return na[x.id]; }).map(function(x){ return x.id; }).join(","), nOrder = m.ages.filter(function(a){ return oa[a.id]; }).map(function(a){ return a.id; }).join(",");
      if (oOrder !== nOrder){
        var nmOf = function(arr, keep){ return arr.filter(function(z){ return keep[z.id]; }).map(function(z){ return z.band || SC.ageName(z); }).join(" · "); };
        items.push({ t: t, x: "연령 순서를 바꿨어요", d: [{ k: "f", l: "연령 순서", o: nmOf(o.ages, na), n: nmOf(m.ages, oa) }] });
      }
    });
    (S.r.months || []).forEach(function(o){
      if (newYm[o.ym] || Object.keys(ymMoved).some(function(k){ return ymMoved[k] === o.ym; })) return;
      items.push({ t: "menu:research", x: "달을 삭제했어요 · " + o.title });
    });
    if ((S.v.site.notice || "") !== (out.site.notice || "")) items.push({ t: "set:notice", x: "사이트 문구를 바꿨어요" });
    items.push({ t: "save", x: "저장했어요" });
    return items;
  }

  /* ================= 세일즈온 사번 목록(구글 시트 + Apps Script, 기획 P2~P5 공통) · 세일즈온 어드민 계정(P3) · 사번 명단(P3-4) =================
     - 사번 목록 = 회원 명단 구글 시트에 붙은 Apps Script 웹 앱. 주소는 data/config.json 의 gate 에 둠(비밀 아님)
     - 관리 기능은 GitHub 토큰(저장소 쓰기 권한)으로 확인 + 사번 로그인(sid)이면 누가 했는지 '변경 기록'에 남김
     - 세일즈온 어드민 아이디·비밀번호는 사번 목록의 비밀 칸(스크립트 속성)에만. 이 화면에는 가린 아이디만 다시 보임 */
  var Gate = (function(){
    var SCRIPT_ID = "1gq8_W7tE25FrOxcws0xbun4pj72lIY3eJywh-XkulrjDFzvSQvLKtbuc";   /* 11-12 사용자가 알려 준 세일즈온 사번 목록 Apps Script (코드 v19부터는 서버가 알려 준 값을 먼저 씀) */
    var GATE_V = 25; /* 사번 목록 코드(Code.gs) 최신 버전 */
    var CFG = "data/config.json", RE = /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]{20,}\/exec$/;
    var url = "", cfg = {}, csha = null, st = null, lastRun = null, syncBusy = false, testBusy = false;
    function call(action, extra){
      var body = { action: action, token: token, sid: adminSes ? adminSes.sid : undefined };
      for (var k in (extra || {})) body[k] = extra[k];
      /* text/plain 으로 보내야 미리 확인 요청 없이 바로 감 (Apps Script 웹 앱 규칙) */
      return fetch(url, { method:"POST", body: JSON.stringify(body), cache:"no-store", redirect:"follow" })
        .then(function(r){ if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); });
    }
    function num(n){ return String(n || 0).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
    function nv(n, unit){ return n == null ? "–" : num(n) + "<small>" + (unit || "명") + "</small>"; }
    function sum(id, cls, text){ $(id).innerHTML = text ? (cls ? '<span class="k-dot ' + cls + '"></span>' : '') + '<span>' + esc(text) + '</span>' : ""; }
    function todayKst(){ var d = new Date(Date.now() + 9 * 3600 * 1000); return d.toISOString().slice(0, 10); }
    function hm(s){ var m = /T(\d\d:\d\d)/.exec(s || ""); return m ? m[1] : ""; }
    function nextHour(){ var d = new Date(Date.now() + 9 * 3600 * 1000); return z2((d.getUTCHours() + 1) % 24) + ":00"; }   /* #273 다음 정각(한국 시각) */
  function addHour(s){ var t = Date.parse(String(s).slice(0, 19) + "+09:00"); if (isNaN(t)) return ""; var d = new Date(t + 3600 * 1000 + 9 * 3600 * 1000); return z2(d.getUTCHours()) + ":" + z2(d.getUTCMinutes()); }
    var TEST = {
      ok: ["ok", "접속 성공"],
      badcred: ["er", "아이디나 비밀번호가 맞지 않아요"],
      denied: ["er", "세일즈온 어드민이 접속을 막았어요"],
      blocked: ["er", "세일즈온 어드민에 연결할 수 없어요"],
      unknown: ["wa", "접속 결과를 확인하지 못했어요"],
      session: ["wa", "로그인은 됐는데 다음 화면에서 계속 로그인이 풀려요"]
    };
    function paint(){
      var on = !!(url && st), old = on && (st.v || 1) < GATE_V;
      /* 세일즈온 사번 목록 */
      sum("gateSum", on ? (old ? "wa" : "ok") : (url ? "wa" : "er"), on ? (old ? "코드 바꾸기 필요" : "연결됨") : url ? "확인 안 됨" : "연결 안 됨");
      $("gateDot").className = "k-dot " + (on ? (old ? "wa" : "ok") : url ? "wa" : "");
      $("gateStateT").textContent = on ? "연결됨" : url ? "확인 안 됨" : "연결 안 됨";
      $("gateVer").textContent = on ? "· 코드 v" + (st.v || 1) : "";
      if (document.activeElement !== $("gateUrl")) $("gateUrl").value = url;
      $("gateConnect").textContent = on ? "다시 연결" : "연결";
      /* 11-12 사용자 요청: [구글 시트 열기] [Apps Script 열기] — Apps Script는 코드 v19부터 바로 그 프로젝트로, 예전 코드면 내 프로젝트 목록으로 */
      /* #57: 연결됨 = 두 버튼 같은 무게 · 연결 안 됨 = 버튼 없이 안내 한 줄 · 예전 코드 = 위엔 시트만, Apps Script는 노랑 상자 안 */
      var sUrl = "https://script.google.com/u/0/home/projects/" + encodeURIComponent(on && st.script || SCRIPT_ID) + "/edit";
      $("gateOpen").hidden = !(on && st.sheet && st.sheet.url); $("gateOpen").classList.toggle("old", !!old);
      if (on && st.sheet) $("gateSheet").href = st.sheet.url;
      $("gateScript").href = sUrl; $("gateScript").hidden = !!old;
      $("gateHint").hidden = !!on;
      $("gateDot").className = "k-dot " + (on ? (old ? "wa" : "ok") : url ? "wa" : "er");
      kmsg("gateOld", "wa", old ? K.warn + "<span><b>사번 목록 코드가 이전 버전(v" + (st.v || 1) + ")이에요.</b><br>Apps Script에서 '회원 명단' 프로젝트를 열고 개발팀 폴더의 새 Code.gs로 바꾼 뒤 '배포 관리 → 편집 → 새 버전'을 눌러 주세요." +
        '<a class="k-btn k-btn3 sm rp gate-old-btn" href="' + esc(sUrl) + '" target="_blank" rel="noopener">' + $("gateScript").querySelector("svg").outerHTML + 'Apps Script 열기<span class="ext" aria-hidden="true">↗</span></a></span>' : "");
      /* 세일즈온 어드민 계정 */
      var a = on && st.account || {}, t = on && st.lastTest, tt = t && (TEST[t.result] || TEST.unknown);
      $("acctNote").hidden = on; $("acctMain").hidden = !on;
      sum("acctSum", !on ? "" : !a.saved ? "wa" : tt ? (tt[0] === "ok" ? "ok" : tt[0] === "er" ? "er" : "wa") : "wa", !on ? "" : !a.saved ? "저장 안 됨" : tt ? (t.result === "ok" ? "접속 성공" : "접속 실패") : "확인 전");
      $("acctSaved").textContent = a.saved ? a.id : "없음";
      if (!$("acctBy").textContent && a.savedAt) $("acctBy").textContent = fmtAt(a.savedAt);
      $("acctId").placeholder = a.saved ? "바꿀 때만 입력" : "세일즈온 어드민 아이디";
      $("acctPw").placeholder = a.saved ? "바꿀 때만 입력" : "비밀번호";
      $("acctTest").disabled = !a.saved || testBusy;
      if (!testBusy) kmsg("acctRes", tt ? tt[0] : "", tt ? (tt[0] === "ok" ? K.ok : K.alert) + "<span><b>" + esc(tt[1]) + "</b> (" + (t.by === "pc" ? "PC" : "구글") + ") · " + esc(fmtAt(t.at)) + (t.msg && t.result !== "ok" ? "<br>세일즈온 어드민 안내: " + esc(t.msg) : "") + "</span>" : "");
      showTrace(t && t.result !== "ok" ? { result: t.result, msg: t.msg, at: t.at, by: t.by, trace: st.lastTrace || [] } : null);
      /* 사번 명단 */
      var sy = on && st.sync || {}, L = sy.last, OK = sy.lastOk || (L && L.ok ? L : null), running = !!sy.running || syncBusy;
      $("syncNote").hidden = on; $("syncMain").hidden = !on;
      if (!on){ $("syncNote").textContent = "먼저 Apps Script 배포에서 웹 앱 주소를 연결해 주세요."; sum("syncSum", "", ""); return; }
      sum("syncSum", running ? "wa" : !L ? "" : L.ok ? "ok" : "er",
        running ? "받는 중" : !L ? "아직 안 받음" : L.ok ? (L.at.slice(0, 10) === todayKst() ? "오늘 " + hm(L.at) : fmtAt(L.at)) + " 갱신" : (L.at.slice(0, 10) === todayKst() ? hm(L.at) : fmtAt(L.at)) + " 실패");
      $("stNormal").innerHTML = nv(OK && OK.normal);
      $("stAll").innerHTML = nv(OK && OK.people);
      $("stAllSub").textContent = OK ? "비정상 회원 " + num(OK.people - OK.normal) + "명" : "";
      $("stAdm").innerHTML = nv(st.adminCount);
      var ns = st.noSabun;
      $("stNo").innerHTML = nv(ns && (ns.left != null ? ns.left : ns.rows));   /* v30 창구: 가입상태가 사번 없음인 사람만 */
      $("stNoSub").innerHTML = ns ? (ns.manual ? "사번을 직접 적은 " + num(ns.manual) + "명은 정상 · 비정상 회원으로 셈" : "사번을 알면 직접 적을 수 있어요") +
        (ns.bad ? "<br>8자리가 아닌 값 " + ns.bad + "개는 무시" : "") + (ns.dup ? "<br>회원 탭에 이미 있는 사번 " + ns.dup + "개는 회원 탭 우선" : "") + "<br>시트 '사번 없음' 탭에 있어요" : "";
      $("syncLast").textContent = L ? fmtAt(L.at) : "아직 안 받음";
      var lp = $("syncLastPill"); lp.hidden = !L; if (L){ lp.className = "k-pill " + (L.ok ? "ok" : "er"); lp.innerHTML = L.ok ? K.ck + "성공" : "실패"; }
      kmsg("syncFail", "er", L && !L.ok ? K.alert + "<span><b>" + esc(fmtAt(L.at)) + " 갱신 실패</b><br>" + esc(L.msg || "명단을 받지 못했어요.") + " 바로 전 명단을 그대로 쓰고 있" + (sy.auto ? "고, " + nextHour() + " 갱신 때 다시 해요." : sy.retry ? "고, " + addHour(L.at) + "에 한 번 더 해요." : "어요.") + "</span>" : "");   /* #273 1시간마다 → 다음 정각 */
      var miss = L && L.admins && L.admins.missed || [];
      kmsg("syncMissed", "wa", miss.length ? K.warn + "<span><b>영업개발파트인데 못 넣은 사람 " + miss.length + "명</b><br>" + miss.map(function(x){ var m = /^(.*?)\((.*)\)$/.exec(x); return esc(m ? m[1] + " — " + m[2] : x); }).join("<br>") + "</span>" : "");
      var sw = $("syncAuto"); sw.setAttribute("aria-checked", !!sy.auto); sw.disabled = sy.auto === null || syncBusy;
      sw.title = sy.auto === null ? "Apps Script에서 setup ▶ 실행으로 권한을 승인해야 켤 수 있어요" : "";
      var acc = st.account && st.account.saved;
      $("syncGo").disabled = !acc || running; $("syncDry").disabled = !acc || running; $("syncRetry").disabled = !acc || running;
      $("syncSheet").hidden = !(st.sheet && st.sheet.url); if (st.sheet) $("syncSheet").href = st.sheet.url;
      if (!lastRun) showSyncDiag(L, L && !L.ok);
    }
    function load(){
      return repoJson(CFG).then(function(f){
        cfg = f ? f.json : {}; csha = f ? f.sha : null; url = cfg.gate || ""; st = null;
        try { var c = JSON.parse(SS.get("sc-gate-st") || "null"); if (c && c.url === url) st = c.st; } catch(e){}   /* 11-12: 마지막 상태로 먼저 */
        paint();
        if (url) return refresh();
      }).catch(function(){ paint(); });
    }
    function refresh(){
      sum("gateSum", "", "확인 중");
      return call("status").then(function(j){
        if (!j.ok){ st = null; paint(); kmsg("gateMsg", "er", j.error === "notadmin" ? "이 토큰으로는 사번 목록을 쓸 수 없어요. 저장소 쓰기 권한이 있는 토큰인지 확인해 주세요." : "사번 목록이 대답하지 못했어요. 잠시 후 다시 시도해 주세요."); return; }
        st = j; kmsg("gateMsg"); paint(); SS.set("sc-gate-st", JSON.stringify({ url: url, st: j }));
      }).catch(function(){ st = null; paint(); kmsg("gateMsg", "er", "사번 목록에 연결하지 못했어요. 주소와 배포 설정(액세스: 모든 사용자)을 확인해 주세요."); });
    }
    function connect(){
      var u = $("gateUrl").value.trim(), btn = $("gateConnect");
      if (!canSave){ kmsg("gateMsg", "er", "사이트에 연결된 후에 할 수 있어요."); return; }
      if (!RE.test(u)){ kmsg("gateMsg", "er", "주소를 확인해 주세요. https://script.google.com/macros/s/로 시작하고 /exec로 끝나요."); return; }
      var prev = url; url = u; btn.disabled = true; btn.innerHTML = SPIN + "구글 시트와 손잡는 중…"; kmsg("gateMsg");
      call("status").then(function(j){
        if (!j.ok) throw Object.assign(new Error(j.error), { gate: j.error });
        st = j;
        if (cfg.gate === u) return null;
        cfg.gate = u;
        return gh("/contents/" + CFG, { method:"PUT", body: JSON.stringify({
          message: "세일즈온 사번 목록 연결", branch: branch, sha: csha || undefined,
          content: b64enc(JSON.stringify(cfg, null, 2) + "\n")
        }) }).then(function(res){ csha = res.content.sha; if (res.commit) Deploy.expect(res.commit.sha); });
      }).then(function(){
        paint(); kmsg("gateMsg", "ok", st.sheet && st.sheet.made && st.sheet.made.length ? "연결했어요. 시트에 탭 " + st.sheet.made.length + "개를 만들었어요." : "연결했어요.");
        Audit.add([{ t: "set:gate", x: "주소 연결" }]);
        if (!st.account.saved) Route.go("#/settings/siteacc");
      }).catch(function(er){
        url = prev; st = prev ? st : null; paint();
        kmsg("gateMsg", "er", er.gate === "notadmin" ? "이 토큰으로는 사번 목록을 쓸 수 없어요. 저장소 쓰기 권한이 있는 토큰인지 확인해 주세요."
          : er.gate ? "사번 목록이 대답하지 못했어요(" + esc(er.gate) + "). 코드를 다시 붙여 넣었는지 확인해 주세요."
          : er.status ? "주소를 저장하지 못했어요. 잠시 후 다시 시도해 주세요."
          : "사번 목록에 연결하지 못했어요. 주소와 배포 설정(실행: 나 · 액세스: 모든 사용자)을 확인해 주세요.");
      }).then(function(){ btn.disabled = false; btn.textContent = st ? "다시 연결" : "연결"; });
    }
    function save(e){
      e.preventDefault();
      var id = $("acctId").value.trim(), pw = $("acctPw").value, btn = $("acctSave");
      if (!id || !pw){ kmsg("acctMsg", "er", "아이디와 비밀번호를 모두 적어 주세요."); return; }
      btn.disabled = true; btn.innerHTML = SPIN + "저장하는 중…"; kmsg("acctMsg");
      call("saveAccount", { id: id, pw: pw }).then(function(j){
        if (!j.ok) throw new Error(j.error);
        st = j; $("acctId").value = ""; $("acctPw").value = ""; paint();
        kmsg("acctMsg", "ok", "저장했어요. [다시 확인]으로 세일즈온 어드민에 들어가지는지 확인해 보세요.");
        Audit.load();
      }).catch(function(){ kmsg("acctMsg", "er", "저장하지 못했어요. 잠시 후 다시 시도해 주세요."); })
        .then(function(){ btn.disabled = false; btn.textContent = "저장"; });
    }
    /* ---------- 사번 명단 (P3 2단계) ---------- */
    function showSyncDiag(info, show){
      var btn = $("syncTraceBtn"), box = $("syncTrace"), d = info && info.diag || {};
      if (!info || !show){ btn.hidden = true; box.hidden = true; return; }
      var lines = ["결과 " + (info.ok ? "성공" : "실패") + (info.msg ? " · " + info.msg : "") + " · " + (info.at || "") + " · " + (info.sec || 0) + "초 · 코드 v" + (st && st.v || "?")];
      [["all", "전체 명단"], ["normal", "정상 회원 명단"]].forEach(function(t){
        var x = d[t[0]]; if (!x) return;
        lines.push(t[1] + ": " + ["tries","bounces","code","type","size","sig","lines","alert","snip","bounce"].filter(function(k){ return x[k] !== undefined && x[k] !== ""; }).map(function(k){ return k + " " + x[k]; }).join(" · "));
        if (x.header) lines.push("  머리 줄: " + x.header.join(" | "));
      });
      ["logins","cookies","total","normalIds","noSabun","noSabunNormal"].forEach(function(k){ if (d[k] !== undefined) lines.push(k + ": " + d[k]); });
      if (d.states) lines.push("가입상태: " + Object.keys(d.states).map(function(k){ return k + " " + d.states[k]; }).join(", "));
      $("syncTraceText").textContent = lines.join("\n");
      btn.hidden = false; $("syncRetry").hidden = !!info.ok;
    }
    function noSabunLine(c){
      var t = "사번 없음 " + num(c.left != null ? c.left : c.rows) + "명" + (c.manual ? " (사번을 직접 적은 " + num(c.manual) + "명은 정상 · 비정상으로 셈)" : "");
      if (c.bad) t += " · 8자리가 아닌 값 " + c.bad + "개는 무시";
      if (c.dup) t += " · 회원 탭에 이미 있는 사번 " + c.dup + "개는 회원 탭 우선";
      return t;
    }
    function syncRun(dry){
      if (syncBusy) return;
      syncBusy = true; paint();
      var btn = $(dry ? "syncDry" : "syncGo"), label = btn.innerHTML;
      btn.innerHTML = SPIN + "명단 새로 받아 오는 중…";
      kmsg("syncMsg", "wa", K.warn + "<span>1만 7천 명이라 1~2분 걸려요 · 이 창을 닫지 마세요</span>");
      call("syncNow", { dry: dry }).then(function(j){
        if (j.status) st = j.status;
        var info = j.info || {}; lastRun = info;
        if (j.ok){
          var A = j.admins, parts = ["정상 회원 " + num(j.normal) + "명 · 전체 " + num(j.people) + "명 (엑셀 " + num(j.total) + "줄, 같은 사번은 합침" + (info.diag && info.diag.noSabun ? " · 아이디에 사번이 없는 " + num(info.diag.noSabun) + "줄은 뺌" : "") + ")"];
          if (A) parts.push("관리자 " + num(A.total) + "명(영업개발파트 " + num(A.team) + "명" + (A.added ? " · 새로 " + A.added + "명" : "") + (A.removed ? " · 빠짐 " + A.removed + "명" : "") + (A.masters && A.masters.length ? " · 마스터 " + A.masters.join(", ") : "") + ")");
          if (j.noSabun) parts.push(noSabunLine(j.noSabun));
          if (A && A.missed && A.missed.length) parts.push("영업개발파트인데 못 넣은 사람: " + A.missed.join(", "));
          kmsg("syncMsg", "ok", K.ok + "<span><b>" + (dry ? "미리 확인" : "갱신했어요") + "</b><br>" + parts.map(esc).join("<br>") + (dry ? "<br>미리 확인이라 실제 명단은 바꾸지 않았어요." : "") + "</span>");
        } else kmsg("syncMsg", "er", K.alert + "<span>" + esc(j.msg || "명단을 받지 못했어요.") + (dry ? "" : " 시트에는 이전 명단이 유지돼요.") + " — '자세히 보기'를 복사해 개발팀에 알려 주세요.</span>");
        showSyncDiag(info, !j.ok || dry);
        if (!dry) Audit.load();
      }).catch(function(){ kmsg("syncMsg", "er", K.alert + "<span>사번 목록 응답을 받지 못했어요. 잠시 후 [명단 갱신]을 다시 열어 결과를 확인해 주세요.</span>"); })
        .then(function(){ syncBusy = false; btn.innerHTML = label; paint(); });
    }
    function syncAutoToggle(){
      var on = !(st && st.sync && st.sync.auto), sw = $("syncAuto"); sw.disabled = true; sw.setAttribute("aria-checked", on);
      call("syncAuto", { on: on }).then(function(j){
        if (!j.ok) throw new Error(j.error);
        st = j.status; paint(); kmsg("syncMsg", "ok", on ? "자동 갱신을 켰어요. 1시간마다(매시 정각) 명단을 받아요." : "자동 갱신을 껐어요.");
        Audit.load();
      }).catch(function(){ kmsg("syncMsg", "er", "바꾸지 못했어요. Apps Script에서 setup을 한 번 실행해 권한을 승인해 주세요."); paint(); });
    }
    /* 접속 확인이 실패하면 단계별 기록 (비밀번호·쿠키 값·개인정보 없음) */
    function showTrace(j){
      var btn = $("acctTraceBtn");
      if (!j || !j.trace || !j.trace.length){ btn.hidden = true; $("acctTrace").hidden = true; return; }
      var lines = ["결과 " + j.result + (j.msg ? " · " + j.msg : "") + " · " + (j.at || ""),
        "확인한 곳 " + (j.by === "pc" ? "PC" : "구글 서버") + " · 코드 v" + (st && st.v || "?")];
      j.trace.forEach(function(t, i){
        if (t.retry){ lines.push((i + 1) + ". 다시 열기 " + t.retry + "번째 → " + t.code + (t.toLogin ? " · 로그인으로 돌려보냄" : " · 열림") + (t.setCookie && t.setCookie.length ? " · 쿠키 " + t.setCookie.join(",") : "") + " · " + t.len + "자"); return; }
        if (t.form){ lines.push((i + 1) + ". 로그인 칸 " + (t.form.found ? "찾음" : "못 찾음") + " · 숨은 값 " + (t.form.hidden.join(",") || "없음")); return; }
        lines.push((i + 1) + ". " + t.m + " " + t.at + " → " + t.code + (t.loc ? " 이동 " + t.loc : "") + (t.js ? " 스크립트 이동 " + t.js : "") +
          (t.setCookie && t.setCookie.length ? " · 쿠키 " + t.setCookie.join(",") : "") + (t.title ? " · 제목 " + t.title : "") +
          " · " + t.len + "자" + (t.loginPage ? " · 로그인 화면" : "") + (t.alert ? " · 안내창 " + t.alert : "") + (t.snip ? " · 내용 " + t.snip : ""));
      });
      $("acctTraceText").textContent = lines.join("\n"); btn.hidden = false;
    }
    function test(){
      var btn = $("acctTest"); testBusy = true; btn.disabled = true; btn.innerHTML = SPIN + "세일즈온 어드민 문 두드리는 중…"; kmsg("acctRes");
      call("testLogin").then(function(j){
        if (!j.ok){ kmsg("acctRes", "er", K.alert + "<span>" + (j.error === "noaccount" ? "먼저 아이디와 비밀번호를 저장해 주세요." : "확인하지 못했어요. 잠시 후 다시 시도해 주세요.") + "</span>"); return; }
        st = j.status; Audit.load();
      }).catch(function(){ kmsg("acctRes", "er", K.alert + "<span>사번 목록에 연결하지 못했어요. 잠시 후 다시 시도해 주세요.</span>"); })
        .then(function(){ testBusy = false; btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/></svg>다시 확인'; paint(); });
    }
    function tog(btnId, boxId){ $(btnId).addEventListener("click", function(){ var box = $(boxId), open = box.hidden; box.hidden = !open; this.setAttribute("aria-expanded", open); }); }
    function copyFrom(id){ var t = $(id).textContent; (SC.copy ? SC.copy(t) : navigator.clipboard.writeText(t)).then(function(){ toast("복사했어요. 개발팀 채팅에 붙여 넣으세요"); }, function(){ toast("복사하지 못했어요. 글자를 길게 눌러 복사해 주세요"); }); }
    $("gateConnect").addEventListener("click", connect);
    $("gateUrl").addEventListener("keydown", function(e){ if (e.key === "Enter"){ e.preventDefault(); connect(); } });
    $("acctForm").addEventListener("submit", save);
    $("acctTest").addEventListener("click", test);
    $("syncGo").addEventListener("click", function(){ syncRun(false); });
    $("syncRetry").addEventListener("click", function(){ syncRun(false); });
    $("syncDry").addEventListener("click", function(){ syncRun(true); });
    $("syncAuto").addEventListener("click", syncAutoToggle);
    tog("syncTraceBtn", "syncTrace"); tog("acctTraceBtn", "acctTrace");
    $("syncTraceCopy").addEventListener("click", function(){ copyFrom("syncTraceText"); });
    $("acctTraceCopy").addEventListener("click", function(){ copyFrom("acctTraceText"); });
    paint();
    return { load: load };
  })();

  /* ================= 디자인 #44 · #45 (기획 P6~P8): 화면 3개 · 설정 페이지 · 회원 관리 · 갱신 기록 · 분석 =================
     맨 위 바 [강의 관리] [분석] · ⚙ = 설정 페이지. 지금 화면은 주소에 남음: #/courses · #/analytics · #/settings/<메뉴>
     숫자(마지막 접속 · 조회 · 다운로드)는 사이트 사번 로그인(P2) 뒤부터 '접속 기록'·'조회 기록'·'받기 기록' 탭에 쌓임 */
  var PI = {"prev": "<svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M15 6l-6 6 6 6\"></path></svg>", "next": "<svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9 6l6 6-6 6\"></path></svg>", "sort": "<svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M6 9l6 6 6-6\"></path></svg>", "x": "<svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M6 6l12 12M18 6L6 18\"></path></svg>", "views": "<svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M8 5.5v13l11-6.5z\"></path></svg>", "files": "<svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 4v11M7 10.5l5 5 5-5M5 20h14\"></path></svg>", "refresh": "<svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M20 11a8 8 0 0 0-14.3-4.6L4 8\"></path><path d=\"M4 3.5V8h4.5\"></path><path d=\"M4 13a8 8 0 0 0 14.3 4.6L20 16\"></path><path d=\"M20 20.5V16h-4.5\"></path></svg>", "cal": "<svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"4\" y=\"5\" width=\"16\" height=\"15\" rx=\"2.5\"></rect><path d=\"M8 3v4M16 3v4M4 10h16\"></path></svg>", "search": "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"6.5\"></circle><path d=\"M20 20l-4.2-4.2\"></path></svg>", "dl": "<svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 4v11M7 10.5l5 5 5-5M5 20h14\"></path></svg>", "ext": "<svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 17L17 7M9 7h8v8\"></path></svg>", "log": "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 12a8 8 0 1 0 2.4-5.7L4 8.5\"></path><path d=\"M4 4v4.5h4.5\"></path><path d=\"M12 8v4.5l3 2\"></path></svg>"}; PI.info = K.alert;
  function nf(n){ return String(n == null ? 0 : n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function kstDay(off){ var d = new Date(Date.now() + 9 * 3600 * 1000 - (off || 0) * 86400000); return d.toISOString().slice(0, 10); }
  /* 11-16 사용자: 마지막 접속 · 시청 시각 — 오늘이면 시각만(14:05), 아니면 yy.mm.dd(요일) hh:mm(26.11.14(토) 15:31) */
  function relAt(at){
    at = atN(at);
    var m = /^(\d{4})-(\d\d)-(\d\d)[T ](\d\d:\d\d)/.exec(at || ""); if (!m) return "";
    if (m[1] + "-" + m[2] + "-" + m[3] === kstDay(0)) return m[4];
    var wd = "일월화수목금토".charAt(new Date(+m[1], +m[2] - 1, +m[3]).getDay());
    return m[1].slice(2) + "." + m[2] + "." + m[3] + "(" + wd + ") " + m[4];
  }

  function org2(o){ var p = String(o || "").split(">").map(function(x){ return x.trim(); }).filter(Boolean); return p.slice(-2).join(" > "); }
  function noGate(){ return !(GATE_URL && adminSes && adminSes.sid); }
  function emptyHtml(ic, title, text, extra){ return '<div class="k-empty"><span class="ei">' + (PI[ic] || ic || "") + '</span><b>' + title + '</b>' + (text ? '<p>' + text + '</p>' : '') + (extra || '') + '</div>'; }
  var NOLOGIN = emptyHtml("log", "사번으로 로그인하면 볼 수 있어요.", "세일즈온 사번 목록이 연결되고 사번으로 로그인한 관리자에게만 보여요.");
  var LOADERR = emptyHtml("log", "불러오지 못했어요.", "잠시 후 다시 열어 주세요.");
  /* #52 불러오는 중 문구: 0.8초 넘으면 보이고, 5초 넘으면 둘째 줄이 '거의 다 왔어요!' (CSS 시간차) */
  /* #93 불러오는 중이 첫 화면에서 보이게: ① 맨 위 바 바로 밑 3px 진행 막대(.ld가 화면에 있는 동안 + 뒤에서 다시 받을 때)
     ② 휴대폰 · 태블릿(980px 이하)은 표 가운데 큰 로딩 대신 페이지 제목 바로 밑 한 줄 상자 ⑤ 다 받으면 목록이 차례로 등장 */
  var PgBusy = (function(){
    var bar = document.createElement("div"), n = 0, on = false, offT = null, lines = [], raf = 0, NARROW = matchMedia("(max-width:980px)");
    bar.className = "pgbar"; bar.setAttribute("role", "progressbar"); bar.setAttribute("aria-label", "불러오는 중"); bar.hidden = true; bar.innerHTML = "<i></i>";
    document.body.appendChild(bar);
    function vis(el){ return !!(el && el.offsetParent); }
    function topAt(){ var ab = document.querySelector(".abar"); bar.style.top = (ab && ab.offsetParent ? Math.max(0, ab.getBoundingClientRect().bottom) : 0) + "px"; }
    function show(){ clearTimeout(offT); topAt(); bar.hidden = false; bar.classList.remove("done"); on = true; }
    function hide(){ if (!on) return; on = false; bar.classList.add("done"); offT = setTimeout(function(){ bar.hidden = true; bar.classList.remove("done"); }, 420); }
    function anchorFor(ld){
      var root = ld.closest(".spage") || ld.closest("#app") || ld.closest(".ana, .pv2") || document.body;
      var a = [].slice.call(root.querySelectorAll(".ph, .page-head")).filter(vis)[0];
      return { root: root, after: a };
    }
    function check(){
      raf = 0;
      var lds = [].slice.call(document.querySelectorAll(".ld")).filter(function(x){ return vis(x) || vis(x.parentNode); });
      if (lds.length || n > 0) show(); else hide();
      /* 한 줄 상자: 로딩마다 하나, 로딩이 사라지면 같이 사라지고 그 목록이 차례로 등장 */
      lines = lines.filter(function(L){
        if (lds.indexOf(L.ld) >= 0) return true;
        if (L.el.parentNode) L.el.remove();
        if (L.box && document.contains(L.box)){ L.box.classList.remove("ld-arrive"); void L.box.offsetWidth; L.box.classList.add("ld-arrive"); setTimeout(function(){ L.box.classList.remove("ld-arrive"); }, 900); }
        return false;
      });
      if (!NARROW.matches) return;
      lds.forEach(function(ld){
        if (lines.some(function(L){ return L.ld === ld; }) || ld.closest(".modal, #memDet")) return;   /* 창 · 회원 상세 안 로딩은 그 자리에 */
        var at = anchorFor(ld), el = document.createElement("div");
        el.className = "ldline"; el.setAttribute("role", "status"); el.setAttribute("aria-live", "polite");
        el.innerHTML = ld.innerHTML;
        if (at.after) at.after.parentNode.insertBefore(el, at.after.nextSibling); else at.root.insertBefore(el, at.root.firstChild);
        lines.push({ ld: ld, el: el, box: ld.parentNode && ld.parentNode.closest ? ld.parentNode.closest(".tbl, .videos, .k-list") || ld.parentNode : null });
      });
    }
    new MutationObserver(function(){ if (!raf) raf = requestAnimationFrame(check); }).observe(document.body, { childList:true, subtree:true, attributes:true, attributeFilter:["hidden"] });
    addEventListener("scroll", function(){ if (on) topAt(); }, { passive:true });
    return { start: function(){ n++; check(); }, stop: function(){ n = Math.max(0, n - 1); check(); } };
  })();
  function ldHtml(b, sub){
    return '<div class="ld" role="status" aria-live="polite"><span class="ld-dots" aria-hidden="true"><i></i><i></i><i></i></span><b>' + b + '</b><span class="ldsub"><span class="s1">' + (sub || "조금만 기다려 주세요") + '</span><span class="s2">거의 다 왔어요!</span></span></div>';
  }
  function skelRows(cls, n, cols){
    var s = ""; for (var i = 0; i < n; i++){ s += '<div class="tr ' + cls + '">'; for (var j = 0; j < cols; j++) s += '<span class="sk" style="width:' + (40 + ((i * 7 + j * 13) % 50)) + '%"></span>'; s += '</div>'; }
    return s;
  }
  function pager(page, total, size, attr){
    var n = Math.max(1, Math.ceil(total / size)); if (n <= 1) return "";
    var out = '<div class="pgn"><button type="button" ' + attr + '="' + (page - 1) + '" aria-label="이전 쪽"' + (page <= 1 ? " disabled" : "") + '>' + PI.prev + '</button>';
    var set = {}; [1, n, page - 2, page - 1, page, page + 1, page + 2].forEach(function(p){ if (p >= 1 && p <= n) set[p] = 1; });
    var list = Object.keys(set).map(Number).sort(function(a, b){ return a - b; }), prev = 0;
    list.forEach(function(p){ if (p - prev > 1) out += '<span>…</span>'; out += '<button type="button" ' + attr + '="' + p + '"' + (p === page ? ' aria-current="page"' : '') + '>' + p + '</button>'; prev = p; });
    return out + '<button type="button" ' + attr + '="' + (page + 1) + '" aria-label="다음 쪽"' + (page >= n ? " disabled" : "") + '>' + PI.next + '</button></div>';
  }
  function csvDownload(name, rows){
    var body = "\uFEFF" + rows.map(function(r){ return r.map(function(c){ c = String(c == null ? "" : c); return /[",\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join(","); }).join("\r\n");
    var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([body], { type:"text/csv;charset=utf-8" })); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
  /* #104 진짜 .xlsx 만들기(라이브러리 없이) — 시트마다 [{name, cols:[폭], rows:[[...]]}], 첫 줄은 굵게 · 고정. 숫자는 숫자 칸 */
  var Xlsx = (function(){
    var CRC = null;
    function crc32(u){ if (!CRC){ CRC = new Uint32Array(256); for (var n = 0; n < 256; n++){ var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; CRC[n] = c >>> 0; } }
      var c = 0xFFFFFFFF; for (var i = 0; i < u.length; i++) c = CRC[(c ^ u[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
    function xe(v){ return String(v).replace(/[&<>"]/g, function(c){ return { "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[c]; }).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, ""); }
    function col(i){ var s = ""; i++; while (i){ var m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = (i - m - 1) / 26; } return s; }
    function sheetXml(sh){
      var out = ['<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="18"/>'];
      if (sh.cols) out.push("<cols>" + sh.cols.map(function(w, i){ return '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>'; }).join("") + "</cols>");
      out.push("<sheetData>");
      sh.rows.forEach(function(r, ri){
        var cs = ""; r.forEach(function(v, ci){
          if (v == null || v === "") return;
          var ref = col(ci) + (ri + 1), st = ri ? "" : ' s="1"';
          cs += typeof v === "number" && isFinite(v) ? '<c r="' + ref + '"' + st + '><v>' + v + '</v></c>' : '<c r="' + ref + '"' + st + ' t="inlineStr"><is><t xml:space="preserve">' + xe(v) + '</t></is></c>';
        });
        out.push('<row r="' + (ri + 1) + '">' + cs + '</row>');
      });
      out.push("</sheetData>" + (sh.rows.length > 1 ? '<autoFilter ref="A1:' + col(Math.max(0, sh.rows[0].length - 1)) + sh.rows.length + '"/>' : "") + "</worksheet>");
      return out.join("");
    }
    function files(sheets){
      var NS = "http://schemas.openxmlformats.org/", H = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
      var f = [
        ["[Content_Types].xml", H + '<Types xmlns="' + NS + 'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' +
          sheets.map(function(s, i){ return '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'; }).join("") + '</Types>'],
        ["_rels/.rels", H + '<Relationships xmlns="' + NS + 'package/2006/relationships"><Relationship Id="rId1" Type="' + NS + 'officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
        ["xl/workbook.xml", H + '<workbook xmlns="' + NS + 'spreadsheetml/2006/main" xmlns:r="' + NS + 'officeDocument/2006/relationships"><sheets>' +
          sheets.map(function(s, i){ return '<sheet name="' + xe(s.name) + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>'; }).join("") + '</sheets>' +
          sheets.map(function(s, i){ return s.rows.length > 1 ? '<definedNames><definedName name="_xlnm._FilterDatabase" localSheetId="' + i + '" hidden="1">\'' + xe(s.name) + '\'!$A$1:$' + col(s.rows[0].length - 1) + '$' + s.rows.length + '</definedName></definedNames>' : ""; }).filter(Boolean).slice(0, 1).join("") + '</workbook>'],
        ["xl/_rels/workbook.xml.rels", H + '<Relationships xmlns="' + NS + 'package/2006/relationships">' +
          sheets.map(function(s, i){ return '<Relationship Id="rId' + (i + 1) + '" Type="' + NS + 'officeDocument/2006/relationships/worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>'; }).join("") +
          '<Relationship Id="rId' + (sheets.length + 1) + '" Type="' + NS + 'officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
        ["xl/styles.xml", H + '<styleSheet xmlns="' + NS + 'spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="맑은 고딕"/><family val="3"/><charset val="129"/></font><font><b/><sz val="11"/><name val="맑은 고딕"/><family val="3"/><charset val="129"/></font></fonts>' +
          '<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFEEF2FB"/><bgColor indexed="64"/></patternFill></fill></fills>' +
          '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
          '<cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>']
      ];
      sheets.forEach(function(s, i){ f.push(["xl/worksheets/sheet" + (i + 1) + ".xml", sheetXml(s)]); });
      return f;
    }
    /* 되는 브라우저는 압축(deflate-raw), 아니면 그대로 담기 */
    function deflate(u){
      if (!window.CompressionStream || !window.Response) return Promise.resolve(null);
      try { var cs = new CompressionStream("deflate-raw"); } catch(e){ return Promise.resolve(null); }
      return new Response(new Blob([u]).stream().pipeThrough(cs)).arrayBuffer().then(function(b){ return new Uint8Array(b); }).catch(function(){ return null; });
    }
    function build(sheets){
      var enc = new TextEncoder(), list = files(sheets).map(function(x){ return { n: enc.encode(x[0]), d: enc.encode(x[1]) }; });
      return Promise.all(list.map(function(x){ return deflate(x.d); })).then(function(zs){
        var parts = [], cen = [], off = 0;
        function u16(a, v){ a.push(v & 255, (v >>> 8) & 255); } function u32(a, v){ a.push(v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255); }
        list.forEach(function(x, i){
          var z = zs[i], m = z ? 8 : 0, body = z || x.d, c = crc32(x.d), h = [];
          u32(h, 0x04034b50); u16(h, 20); u16(h, 0x0800); u16(h, m); u16(h, 0); u16(h, 0x21); u32(h, c); u32(h, body.length); u32(h, x.d.length); u16(h, x.n.length); u16(h, 0);
          parts.push(new Uint8Array(h), x.n, body);
          var e = []; u32(e, 0x02014b50); u16(e, 20); u16(e, 20); u16(e, 0x0800); u16(e, m); u16(e, 0); u16(e, 0x21); u32(e, c); u32(e, body.length); u32(e, x.d.length); u16(e, x.n.length); u16(e, 0); u16(e, 0); u16(e, 0); u16(e, 0); u32(e, 0); u32(e, off);
          cen.push(new Uint8Array(e), x.n);
          off += h.length + x.n.length + body.length;
        });
        var cl = 0; cen.forEach(function(a){ cl += a.length; });
        var t = []; u32(t, 0x06054b50); u16(t, 0); u16(t, 0); u16(t, list.length); u16(t, list.length); u32(t, cl); u32(t, off); u16(t, 0);
        return new Blob(parts.concat(cen, [new Uint8Array(t)]), { type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
      });
    }
    function download(name, sheets){
      return build(sheets).then(function(blob){
        var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name;
        document.body.appendChild(a); a.click(); setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 1500);
        return blob;
      });
    }
    return { build: build, download: download };
  })();
  /* 기록에 남은 키(v:ID · f:ID:파일키 · r:2611/연령ID · rf:2611/연령ID:파일키) → 제목 */
  var Look = {
    video: function(id){ return (data.videos || []).filter(function(v){ return v.id === id; })[0] || null; },
    age: function(path){
      var p = String(path).split("/"), out = null;
      (rdata.months || []).forEach(function(m){ if (ymCode(m.ym) === p[0]) m.ages.forEach(function(a){ if (a.id === p[1]) out = { m: m, a: a }; }); });
      return out;
    },
    ageTitle: function(x){ return x ? ((x.m.title || x.m.ym) + " " + SC.ageName(x.a)).trim() + " 상품연구 전략자료" : ""; },
    title: function(k){
      if (k.indexOf("v:") === 0){ var v = Look.video(k.slice(2)); return v ? (v.title || "(제목 없음)") : "지금은 없는 강의"; }
      if (k.indexOf("r:") === 0){ return Look.ageTitle(Look.age(k.slice(2))) || "지금은 없는 자료"; }
      return k;
    },
    file: function(k){
      var m = /^(f|rf):(.+):([^:]+)$/.exec(k); if (!m) return { name: k, type: "", tag: "" };
      var files = [], tag = m[1] === "f" ? "강의" : "상품연구";
      if (m[1] === "f"){ var v = Look.video(m[2]); files = v ? v.files : []; } else { var x = Look.age(m[2]); files = x ? SC.flatFiles(x.a.files) : []; }
      var f = files.filter(function(f){ return fileKey(f) === m[3]; })[0];
      return f ? { name: f.name || "(이름 없음)", type: f.type || "", tag: tag } : { name: "지금은 없는 자료", type: "", tag: tag };
    }
  };
  function ftHtml(type){
    var t = String(type || "").toLowerCase(), c = /pdf/.test(t) ? "pdf" : /ppt|key/.test(t) ? "ppt" : /xls|csv/.test(t) ? "xls" : "";
    return '<span class="ft ' + c + '">' + esc((t.replace(/x$/, "").slice(0, 3) || "파일").toUpperCase()) + '</span>';
  }

  /* ---------- #303 온보딩북: 화면 코드(onboard.js · ob-admin.js)는 [온보딩북]을 처음 열 때만 받음 ---------- */
  var OBAdm = (function(){
    var P = null, V = "20261231c";
    function js(src){ return new Promise(function(ok, no){ var e = document.createElement("script"); e.src = src; e.onload = ok; e.onerror = function(){ no(new Error("load")); }; document.head.appendChild(e); }); }
    function css(href){ var l = document.createElement("link"); l.rel = "stylesheet"; l.href = href; document.head.appendChild(l); return new Promise(function(ok){ l.onload = ok; l.onerror = ok; }); }
    function load(){
      return P || (P = Promise.all([css("assets/ob-admin.css?v=" + V), window.OBP ? 0 : js("assets/onboard.js?v=20261231c")]).then(function(){ return window.OBAdmin ? 0 : js("assets/ob-admin.js?v=" + V); }).catch(function(e){ P = null; throw e; }));
    }
    var hooks = {
      esc: esc, toast: toast, toastAct: toastAct, modal: Modal, reduce: REDUCE,
      key: function(){ return OKEY; },          /* #482 온보딩북 = 관리자 전용 열쇠로 잠그고 풂 */
      oldKey: function(){ return DKEY; },       /* 예전(사이트 열쇠로 잠긴) 파일 · 사진 · 작성 중 내용을 읽을 때만 — 쓰기는 늘 key() */
      who: function(){ return adminSes ? { name: adminSes.name || "", sabun: adminSes.sabun || "", org: adminSes.obp ? (adminSes.obp === "소속 파트 없음" ? "" : adminSes.obp) : adminSes.org || "", master: !!adminSes.master, obv: adminSes.obv == null ? [] : adminSes.obv, rev: !!adminSes.rev, g75: !!adminSes.g75, lv: adminSes.lv, g76: typeof adminSes.pg === "string" } : {}; },
      meAgain: function(){ Auth.again(); },   /* #603 권한이 바뀐 것을 알았을 때 */   /* #596 rev = 온보딩북 검수 탭을 보는 사람(창구 로그인 답) */   /* #325 소속 팀 · 마스터 */
      isMaster: function(){ return Route.isMaster(); },
      /* #346 [저장] = 자료실에 바로 반영 — 저장소 파일 읽기(sha 포함 · 1MB 넘으면 blob으로) · 쓰기(사이트 반영 표시와 같이) */
      repoRead: function(path){
        if (!token) return Promise.reject(new Error("notoken"));
        return gh("/contents/" + path + "?ref=" + encodeURIComponent(branch)).then(function(f){
          if (f.content && f.encoding === "base64") return { sha: f.sha, text: b64dec(f.content) };
          return gh("/git/blobs/" + f.sha).then(function(bl){ return { sha: f.sha, text: b64dec(bl.content) }; });
        }).catch(function(e){ if (e.status === 404) return null; throw e; });
      },
      repoWrite: function(path, text, sha, msg){
        if (!token) return Promise.reject(new Error("notoken"));
        return gh("/contents/" + path, { method:"PUT", body: JSON.stringify({ message: msg || "온보딩북 저장", branch: branch, sha: sha || undefined, content: b64enc(text) }) })
          .then(function(res){ if (res && res.commit && typeof Deploy !== "undefined" && Deploy.expect) Deploy.expect(res.commit.sha, false, res.commit.committer && res.commit.committer.date); return res && res.content && res.content.sha; });
      },
      gate: function(action, extra){   /* #320 담당자 목록 등 — 로그인한 관리자 세션으로 창구에 */
        if (!adminSes || !GATE_URL) return Promise.reject(new Error("nogate"));
        var b = { action: action, sid: adminSes.sid }; for (var k in (extra || {})) b[k] = extra[k];
        return gateFetch(b);
      },
      beacon: function(action, extra){   /* #388 창을 닫을 때 잠금 풀기 */
        if (!adminSes || !GATE_URL || !navigator.sendBeacon) return false;
        var b = { action: action, sid: adminSes.sid }; for (var k in (extra || {})) b[k] = extra[k];
        try { return navigator.sendBeacon(GATE_URL, JSON.stringify(b)); } catch (e) { return false; }
      }
    };
    function show(){
      var v = $("obAdmView");
      if (!window.OBAdmin) v.innerHTML = '<div class="oa-wait">온보딩북 불러오는 중…</div>';
      load().then(function(){ if (!v.hidden) window.OBAdmin.show(v, hooks); }).catch(function(){
        v.innerHTML = '<div class="oa-wait">온보딩북 화면을 불러오지 못했어요. 새로고침해 주세요.</div>';
      });
    }
    return { show: show, tel: function(){ return load().then(function(){ return window.OBAdmin.myTel(hooks); }); }, setTel: function(v){ return load().then(function(){ return window.OBAdmin.setMyTelNow(v); }); } };
  })();

  var Route = (function(){
    /* #48: 회원 관리는 맨 위 바 칸으로, 설정 = 계정 · 사이트 · 🔒 마스터 설정(사번 명단 · 사이트 업데이트 포함) */
    var MENUS = ["me", "notice", "update", "admins", "obperm", "perm", "roster", "sheet", "siteacc", "keys"], MASTER = { roster:1, update:1, admins:1, obperm:1, perm:1, siteacc:1, sheet:1, keys:1 };   /* #99 '사번 갱신 기록'은 회원 관리 창으로 */
    var cur = "", curView = "", obPass = false;
    function isMaster(){ return adminSes ? !!adminSes.master : !!token; }
    /* #368 ② · #458 프로(관리자 페이지엔 들어오지만 영업개발파트가 아님) = [온보딩북]만 — 누가 그런지는 창구(v58)가 정해서 알려 줌(obOnly · 창구에서도 같은 규칙으로 막음) */
    function onlyOb(){ var s = adminSes; return !!(s && !s.master && (typeof s.pg === "string" ? !/[camt]/.test(s.pg) : s.obOnly)); }
    /* #603 ① 화면마다 있어야 하는 페이지 권한 — 없으면 메뉴가 안 보이고, 주소로 들어와도 온보딩북(설정이면 내 계정)으로 */
    var PGV = { courses:["c", "강의 관리"], analytics:["a", "분석"], members:["m", "회원 관리"] };
    function pgMiss(r){ var z = PGV[r.view] || (r.view === "settings" && r.menu === "notice" ? ["t", "사이트 문구"] : null); return z && !pgCan(z[0]) ? z[1] : ""; }
    function parse(h){
      var p = String(h || "").replace(/^#\/?/, "").split("/");
      if (p[0] === "analytics") return { view:"analytics", key: p.length > 1 ? decodeURIComponent(p.slice(1).join("/")) : "" };   /* #87 사이트 [분석 보기] */
      if (p[0] === "members" || (p[0] === "settings" && p[1] === "members")) return { view:"members" };
      if (p[0] === "onboarding") return { view:"onboarding", sub: p[1] === "req" ? "req" : p[1] === "rev" ? "rev" : "" };   /* #303 온보딩북 · #590 둘째 탭(업무요청) 주소 */
      if (p[0] === "settings" && p[1] === "log"){ setTimeout(function(){ if (typeof SyncLog !== "undefined") SyncLog.open(); }, 0); return { view:"members" }; }   /* #99 예전 주소 → 회원 관리 + 기록 창 */
      if (p[0] === "settings"){
        var m = p[1]; if (MENUS.indexOf(m) < 0) m = "me";      /* 11-12 사용자 요청: 메뉴 없이 들어오면 늘 첫 메뉴(내 계정) */
        return { view:"settings", menu:m };
      }
      return { view:"courses" };
    }
    function hashOf(r){ return r.view === "settings" ? "#/settings/" + r.menu : "#/" + r.view + (r.view === "onboarding" && r.sub ? "/" + r.sub : ""); }
    /* #468 ③ 화면 바꾸기 = 보던 화면 0.16초 옅어짐(.4,0,1,1) → 안 보일 때 맨 위로 · 바꿈 → 새 화면 줄들 소프트 라이즈(36ms씩) */
    var VIEW_EL = { courses:"app", settings:"setView", analytics:"anaView", members:"memView", onboarding:"obAdmView" }, swT = 0, swA = null, swNow = false;
    function navCur(v){ document.querySelectorAll("#barNav [data-view], #bnav [data-view]").forEach(function(a){ if (a.dataset.view === v) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); }); }
    function swDone(){ var a = swA; swA = null; if (a) a.cancel(); }
    function apply(){
      var r = parse(location.hash);
      var miss = pgMiss(r);
      if (miss){
        if (r.view !== "courses" && document.body.classList.contains("authed")) toast(miss + " 권한이 있어야 볼 수 있어요.");   /* #602 ⑧ — 강의 관리는 처음 들어올 때의 기본 화면이라 말없이 온보딩북으로 */
        r = r.view === "settings" ? { view:"settings", menu:"me" } : { view:"onboarding" };
      } else if (onlyOb() && r.view === "settings") r = { view:"settings", menu:"me" };   /* #368 ② · #443 온보딩북만인 사람의 설정은 내 계정만 */
      var h = hashOf(r);
      /* #575 ② 옅어지는 중에 또 누름: 다른 화면이면 가던 옅어짐을 그대로 두고 끝날 때 마지막에 누른 화면으로(끊고 처음부터 다시 옅어지지 않음) ·
         보던 화면으로 되돌아오면 지금 보이는 진하기에서 다시 진해짐 */
      if (swT){
        var oe0 = curView && $(VIEW_EL[curView]);
        if (r.view !== curView && swA && oe0 && !oe0.hidden){ navCur(r.view); return; }
        clearTimeout(swT); swT = 0;
        var op0 = swA && oe0 ? +getComputedStyle(oe0).opacity : 1; swDone();
        if (oe0 && op0 < 0.98 && oe0.animate && !REDUCE) oe0.animate([{ opacity: op0 }, { opacity: 1 }], { duration: 140, easing: "ease" });
        navCur(curView);
      }
      /* 12-23 사용자 '오늘 하루 보지 않기를 누르면 화면이 끝없이 깜빡임' — 옅어진 뒤 두 번째 apply()가 또 물어서(창 없이 바로 나감) 끝없이 돌았음 → 이미 나가기로 한 뒤(swNow)엔 다시 묻지 않음 */
      /* #350 ⑥ 온보딩북 편집 화면에 노란 점(저장 안 된 세부 업무)이 있으면 다른 메뉴로 가기 전에 묻기 */
      if (/^#\/onboarding/.test(cur || "") && !/^#\/onboarding/.test(h) && !obPass && !swNow && window.OBEdit && window.OBEdit.isOpen() && window.OBEdit.pending && window.OBEdit.pending()){
        history.replaceState(null, "", cur); window.OBEdit.askLeave(function(){ obPass = true; location.hash = h; }); return;
      }
      obPass = false;
      /* #51 저장 안 한 변경(편집 칸 · 사이트 문구)이 있으면 묻고, 나가면 저장한 상태로 되돌림 */
      if (cur && h !== cur && touched()){
        if (saving || !confirm("저장하지 않은 변경이 있어요. 저장하지 않고 나갈까요?")){ history.replaceState(null, "", cur); return; }
        revert();
      }
      if (location.hash !== h) history.replaceState(null, "", h);
      var oldEl = curView && $(VIEW_EL[curView]);
      if (!swNow && r.view !== curView && oldEl && !oldEl.hidden && oldEl.animate && !REDUCE && document.body.classList.contains("authed")){
        navCur(r.view);   /* 누른 칸 표시는 바로 */
        swA = oldEl.animate([{ opacity: 1 }, { opacity: 0 }], { duration: SC.T_OUT || 160, easing: SC.EZ_OUT || "cubic-bezier(.4,0,1,1)", fill: "forwards" });
        swT = setTimeout(function(){ swT = 0; swNow = true; try { apply(); } finally { swNow = false; swDone(); } }, SC.T_OUT || 160);
        return;
      }
      var changed = r.view !== curView; cur = h; curView = r.view;
      document.body.dataset.view = r.view;
      $("app").hidden = r.view !== "courses"; $("setView").hidden = r.view !== "settings"; $("anaView").hidden = r.view !== "analytics"; $("memView").hidden = r.view !== "members"; $("obAdmView").hidden = r.view !== "onboarding";
      document.querySelectorAll("#barNav [data-view], #bnav [data-view]").forEach(function(a){ if (a.dataset.view === r.view) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
      if (r.view !== "courses"){ if (!$("edWrap").hidden) closeEditor(); document.body.classList.remove("sheet-open"); }
      if (changed) window.scrollTo(0, 0);
      if (r.view === "analytics" && r.key) Ana.want(r.key);               /* 로그인 전이면 기억해 뒀다가 로그인 뒤 그 콘텐츠로 */
      if (!document.body.classList.contains("authed")) return;
      if (r.view === "settings") menu(r.menu, changed);
      if (r.view === "analytics") Ana.show();
      if (r.view === "members") Members.show(); else if (Members) Members.leave();
      if (r.view === "onboarding") OBAdm.show();
      if (swNow && SC.softRise){ var nv = $(VIEW_EL[r.view]); requestAnimationFrame(function(){ if (nv && !nv.hidden && r.view !== "onboarding") SC.softRise(nv); }); }   /* 온보딩북은 자기 등장(#467) */
      if (SC.obThemeEnter){ if (r.view === "onboarding") SC.obThemeEnter(); else SC.obThemeLeave(); }   /* #379 */
    }
    var mnT = 0, mnA = null, mnW = null;
    function menu(m, first){
      var lock = MASTER[m] && !isMaster(), want = lock ? "nomaster" : m;
      document.querySelectorAll("#setNav [data-set]").forEach(function(a){ if (a.dataset.set === m) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
      /* #468 ③ 설정 왼쪽 메뉴: 보던 칸 0.16초 옅어짐 → 맨 위로 · 칸 바꿈 → 새 칸 줄들 소프트 라이즈 */
      var oldP = document.querySelector("#setMain [data-page]:not([hidden])");
      /* #575 ② 옅어지는 중에 또 누름: 다른 칸이면 가던 옅어짐 그대로 · 끝나면 마지막에 누른 칸으로 / 보던 칸이면 지금 보이는 진하기에서 다시 진해짐 */
      if (mnT && mnA && oldP && !first && !$("setView").hidden){
        if (oldP.dataset.page !== want){ mnW = [m, lock, want]; return; }
        clearTimeout(mnT); mnT = 0; mnW = null;
        var op1 = +getComputedStyle(oldP).opacity; mnA.cancel(); mnA = null;
        if (op1 < 0.98 && oldP.animate && !REDUCE) oldP.animate([{ opacity: op1 }, { opacity: 1 }], { duration: 140, easing: "ease" });
        return;
      }
      if (mnT){ clearTimeout(mnT); mnT = 0; }
      if (mnA){ mnA.cancel(); mnA = null; }
      mnW = null;
      if (!first && oldP && oldP.dataset.page !== want && oldP.animate && !REDUCE && !$("setView").hidden){
        mnW = [m, lock, want];
        mnA = oldP.animate([{ opacity: 1 }, { opacity: 0 }], { duration: SC.T_OUT || 160, easing: SC.EZ_OUT || "cubic-bezier(.4,0,1,1)", fill: "forwards" });
        mnT = setTimeout(function(){ mnT = 0; var a = mnA, w9 = mnW || [m, lock, want]; mnA = null; mnW = null; menuSwap(w9[0], w9[1], w9[2], false); if (a) a.cancel(); }, SC.T_OUT || 160);
        return;
      }
      menuSwap(m, lock, want, first);
    }
    function menuSwap(m, lock, want, first){
      document.querySelectorAll("#setMain [data-page]").forEach(function(el){ el.hidden = el.dataset.page !== want; if (!el.hidden && !first) requestAnimationFrame(function(){ LRX(el); }); });   /* #105 왼쪽 메뉴로 칸을 바꿀 때 */
      if (!lock){
        if (m === "admins" || m === "keys") Auth.listAdmins();
        if (m === "obperm") Auth.obPerm();   /* #438 · #440 */
        if (m === "perm") Auth.perm();   /* #603 */
        if (m === "me") Auth.meTel();   /* #454 */
      }
      var act = document.querySelector('#setNav [aria-current="page"]');
      if (act && window.innerWidth <= 980 && act.scrollIntoView) act.scrollIntoView({ block:"nearest", inline:"center", behavior: first ? "auto" : "smooth" });
      if (!first) window.scrollTo(0, 0);
    }
    var lastM = null;
    function master(){ var m = isMaster(), ob = onlyOb(); $("navMaster").hidden = !m; if (nextLoad) nextLoad(true); $("barUpd").hidden = !m; document.body.classList.toggle("ob-only", ob);
      var no = ["c", "a", "m", "t"].filter(function(c){ return !pgCan(c); }), nb = 5 - ["c", "a", "m"].filter(function(c){ return no.indexOf(c) > -1; }).length;   /* #603 없는 페이지의 메뉴를 가림(admin.css body[data-nopg]) · 휴대폰 아래 바는 남은 칸 수로 */
      if (no.length) document.body.setAttribute("data-nopg", no.join(" ")); else document.body.removeAttribute("data-nopg"); $("bnav").style.gridTemplateColumns = no.length && !ob ? "repeat(" + nb + ",minmax(0,1fr))" : "";
      if (curView && ((lastM !== null && m !== lastM) || (ob && curView !== "onboarding") || pgMiss(parse(location.hash)))){ lastM = m; apply(); } lastM = m; }
    function go(h){ if (location.hash === h) apply(); else location.hash = h; }
    function count(id, n){ var e = $(id); if (e) e.textContent = n == null ? "" : nf(n); }
    window.addEventListener("hashchange", apply);
    /* #49 맨 위 바 [설정] 칸: 마지막에 본 설정 메뉴로 */
    $("barSet").addEventListener("click", function(e){ e.preventDefault(); go("#/settings/me"); });
    $("barGd").addEventListener("click", function(){ if (window.OBTour && window.OBTour.again) window.OBTour.again(); });   /* #372 ① 지금 화면 가이드 다시 */
    $("bnavSet").addEventListener("click", function(e){ e.preventDefault(); go("#/settings/me"); });   /* 11-12 사용자 요청: [설정]은 늘 첫 메뉴(내 계정)부터 */
    return { apply: apply, go: go, master: master, count: count, rel: relAt, org: org2, isMaster: isMaster, onlyOb: onlyOb };
  })();

  /* ---------- 회원 관리 (P7) ---------- */
  var Members = (function(){
    var q = { tab:"all", q:"", sort:"last", filter:"all", page:1, hq: hqGet() }, seq = 0, res = null, sel = null, dseq = 0, typeT = null, nsState = {};
    /* #309 본사 직원(사용자 규칙): 소속을 '>'로 나눠 앞뒤 공백 뺀 뒤 — 마지막 칸이 '파트'로 끝나거나, 소속이 '삼성화재금융서비스' 하나뿐.
       소속은 세일즈온에서 1시간마다 오니 판별도 명단을 받을 때마다 다시(따로 저장 없음). [본사 직원만] 켠 상태는 이 브라우저에 기억 */
    function hqGet(){ try { return localStorage.getItem("sc-mem-hq") === "1"; } catch(e){ return false; } }
    function hqSet(v){ try { v ? localStorage.setItem("sc-mem-hq", "1") : localStorage.removeItem("sc-mem-hq"); } catch(e){} }
    var HQ_CO = "삼성화재금융서비스", HQ_TIP = "소속이 '…파트'로 끝나거나 '" + HQ_CO + "'만 있는 회원";
    function orgParts(o){ return String(o || "").split(">").map(function(x){ return x.trim(); }).filter(Boolean); }
    function isHQ(o){ var p = orgParts(o); if (!p.length) return false; return /파트$/.test(p[p.length - 1]) || (p.length === 1 && p[0].replace(/\s+/g, "") === HQ_CO); }
    var HQ_CHIP = '<span class="hq-chip">본사</span>';
    /* 소속 칸: 본사 직원 = 칩 + '삼성화재금융서비스 >'를 뺀 나머지(회사 이름뿐이면 그대로), 그 밖 = 지금처럼 */
    function orgCell(o){
      if (!isHQ(o)) return esc(org2(o) || "—");
      var p = orgParts(o); if (p.length > 1 && p[0].replace(/\s+/g, "") === HQ_CO) p = p.slice(1);
      return HQ_CHIP + esc(p.join(" > "));
    }
    function meta(r){
      /* #72 '사번 갱신'과 '통계 기록 시작'을 상자 2개로 나눔(휴대폰은 한 줄 글) */
      var ls = r && r.lastSync, lg = r && r.logStart, m = /^(\d{4})-(\d\d)-(\d\d)/.exec(lg || "");
      $("memMeta").className = "meta mbx";
      $("memMeta").innerHTML =
        '<div class="mb"><span class="ic">' + PI.refresh + '</span><span class="k-col"><span class="l1"><i>사번 갱신</i><b>' + (ls ? esc(fmtAt(ls)) : "아직 없음") + '</b></span>' +
          '<span class="l2">' + (ls ? "세일즈온 사번 목록을 1시간마다(매시 정각) 가져와요" : "설정 → 명단 갱신에서 [지금 갱신]") + '</span></span>' +
          '<button type="button" class="slg-btn rp" data-synclog>' + PI.refresh + '갱신 기록' + PI.next + '</button></div>' +
        '<div class="mb hi"><span class="ic">' + PI.cal + '</span><span class="k-col"><span class="l1"><i>통계 기록 시작</i><b>' + (m ? m[1] + "년 " + (+m[2]) + "월 " + (+m[3]) + "일부터" : "아직 없음") + '</b></span>' +
          '<span class="l2">' + (m ? "모든 분석 자료를 카운트하기 시작한 날이에요" : "사이트에 사번 로그인이 붙으면 이날부터 세요") + '</span></span></div>' +
        '<p class="mb-s"><span>사번 갱신 <b>' + (ls ? esc(fmtAt(ls, "dot")) : "아직 없음") + '</b> <button type="button" class="slg-lnk" data-synclog>기록 ›</button></span><span class="sep" aria-hidden="true"></span><span>통계 기록 시작 <b>' + (m ? m[2] + "." + m[3] : "아직 없음") + '</b></span></p>';
    }
    function tabs(r){
      var c = r ? r.counts : null;
      $("mtAll").textContent = c ? nf(c.all != null ? c.all : c.normal + c.abnormal + c.nosabun) : "";
      $("mtN").textContent = c ? nf(c.normal) : ""; $("mtA").textContent = c ? nf(c.abnormal) : ""; $("mtS").textContent = c ? nf(c.nosabun) : "";
      document.querySelectorAll("#memTabs [data-tab]").forEach(function(b){ b.setAttribute("aria-selected", b.dataset.tab === q.tab ? "true" : "false"); });
      var rc = full ? full.counts : c; if (rc) Route.count("navMem", rc.normal + rc.abnormal + rc.nosabun);
    }
    function tools(){
      var ns = q.tab === "nosabun", ab = q.tab === "abnormal";
      $("memSort").hidden = ns || ab; $("memFilter").hidden = ns || ab;
      $("memSort").value = q.sort + ":" + (q.dir || defDir(q.sort));
      document.querySelectorAll("#memFilter [data-f]").forEach(function(b){ b.setAttribute("aria-checked", b.dataset.f === q.filter ? "true" : "false"); });
      $("memQ").placeholder = ns ? "회원아이디 · 이름 · 소속 검색" : "사번 · 이름 · 소속 검색";
      hqPaint();
    }
    /* #309 [본사 직원만] 버튼 · 옆 작은 글 */
    function hqPaint(){
      var b = $("memHq"), note = $("memHqNote"); if (!b) return;
      b.hidden = fullOk === false;   /* 예전 창구(전체 명단을 못 받음)면 숨김 */
      var n = full ? full.hqCounts.all : null;
      b.setAttribute("aria-pressed", q.hq ? "true" : "false"); b.title = HQ_TIP;
      $("memHqN").textContent = n == null ? "" : nf(n);
      note.hidden = !(q.hq && !b.hidden);
      if (!note.hidden) note.innerHTML = '본사 직원 <b>' + (n == null ? "" : nf(n) + '명') + '</b>만 보고 있어요 · ' + esc(HQ_TIP);
    }
    function cls(){ return q.tab === "nosabun" ? "g-ns" : q.tab === "abnormal" ? "g-mem2" : "g-mem"; }
    function head(){
      /* 11-16 사용자: 머리 글자를 누르면 정렬, 다시 누르면 오름 ↔ 내림 */
      TS.st.mem = { k: q.sort, d: q.dir || defDir(q.sort) };
      var T = function(k, lab, r){ return TS.th("mem", k, lab, { r: r, d: defDir(k) }); };
      if (q.tab === "nosabun") return '<div class="tr th g-ns" role="row">' + T("uid", "회원아이디") + T("name", "이름") + T("org", "소속") + T("state", "가입상태") + T("manual", "사번(직접 입력)") + '</div>';
      if (q.tab === "abnormal") return '<div class="tr th g-mem2" role="row">' + T("sabun", "사번") + T("name", "이름") + T("state", "가입상태") + T("org", "소속") + '</div>';
      return '<div class="tr th g-mem" role="row">' + T("sabun", "사번") + T("name", "이름") + T("state", "가입상태") + T("org", "소속") + T("last", "마지막 접속") + T("views", "누적 조회", 1) + T("downs", "누적 다운로드", 1) + '</div>';
    }
    /* v29 창구(11-24 사용자): 가입상태 셋 — 정상 회원 · 비정상 회원 · 사번 없음(세일즈온 정상이어도 사번이 없으면) */
    function stPill(v){ return v === "정상 회원" ? '<span class="k-pill ok s">정상 회원</span>' : v === "사번 없음" ? '<span class="k-pill no s">사번 없음</span>' : '<span class="k-pill s">비정상 회원</span>'; }
    function rowHtml(x){
      if (q.tab === "nosabun"){
        var st = nsState[x.uid] || (x.manual ? (x.dup ? "dup" : x.manualOk ? "ok" : "bad") : ""), val = st && st.v != null ? st.v : x.manual;
        var stt = typeof st === "object" ? st.s : st;
        var msg = stt === "ok" ? '<span class="ns-st ok">✓ 저장됨</span>' : stt === "bad" ? '<span class="ns-st er">8자리 숫자로 적어 주세요</span>' : stt === "dup" ? '<span class="ns-st er">회원 탭에 이미 있는 사번이에요</span>' : stt === "busy" ? '<span class="ns-st">' + SPIN + '</span>' : stt === "err" ? '<span class="ns-st er">저장하지 못했어요</span>' : '';
        return '<div class="tr c g-ns" role="row" data-uk="' + esc(x.uid) + '"><span class="t2 el" title="' + esc(x.uid) + '">' + esc(x.uid) + '</span><span class="nm">' + esc(x.name) + '</span><span class="el t2" title="' + esc(x.org) + '">' + orgCell(x.org) + '</span>' +
          '<span>' + stPill(x.state) + '</span>' +
          '<span class="ns-in"><input class="k-in k-num" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="8" data-ns="' + esc(x.uid) + '" value="' + esc(val || "") + '" placeholder="8자리" aria-label="' + esc(x.name) + ' 사번 직접 입력"' + (stt === "bad" || stt === "dup" ? ' aria-invalid="true"' : '') + '>' +
          '<button type="button" class="k-btn k-btn2 xs rp" data-nssave="' + esc(x.uid) + '">저장</button>' + msg + '</span></div>';
      }
      var on = sel === x.sabun ? " on" : "";
      var stp = '<span class="stc">' + stPill(x.state) + '</span>';
      var sbc = '<span class="t2"' + (x.man ? ' title="사번 없음 칸에서 직접 적은 사번"' : '') + '>' + esc(x.sabun) + (x.man ? ' <small class="mu">직접 입력</small>' : '') + '</span>';   /* v30 창구 */
      if (q.tab === "abnormal") return '<div class="tr go g-mem2' + on + '" role="row" tabindex="0" data-sb="' + esc(x.sabun) + '">' + sbc + '<span class="nm">' + esc(x.name) + '</span>' + stp + '<span class="el t2" title="' + esc(x.org) + '">' + orgCell(x.org) + '</span></div>';
      /* #52 [전체] 칸: 사번 없는 회원도 같은 표에 (사번 자리는 '사번 없음', 상세 없음) */
      if (!x.sabun) return '<div class="tr g-mem nosb" role="row" data-uk="' + esc(x.uid || "") + '"><span class="mu">사번 없음</span><span class="nm">' + esc(x.name) + '</span>' + stp + '<span class="el t2" title="' + esc(x.org) + '">' + orgCell(x.org) + '</span><span class="mu" data-k="마지막 접속">—</span><span class="r mu" data-k="조회">—</span><span class="r mu" data-k="다운로드">—</span></div>';
      return '<div class="tr go g-mem' + on + '" role="row" tabindex="0" data-sb="' + esc(x.sabun) + '">' + sbc + '<span class="nm">' + esc(x.name) + '</span>' + stp + '<span class="el t2" title="' + esc(x.org) + '">' + orgCell(x.org) + '</span>' +
        lastHtml(x) +
        '<span class="r' + (x.views ? '' : ' mu') + '" data-k="조회">' + nf(x.views) + '</span><span class="r' + (x.downs ? '' : ' mu') + '" data-k="다운로드">' + nf(x.downs) + '</span></div>';
    }
    function paint(){
      var r = res; tabs(r); meta(r); tools();
      $("memNoLog").hidden = !(r && !r.logStart && (q.tab === "normal" || q.tab === "all"));
      if (r && !r.logStart) $("memNoLog").innerHTML = PI.info + '<span><b>아직 기록이 없어요.</b> 사이트에 사번 로그인이 붙으면 회원마다 마지막 접속 · 누적 조회 · 누적 다운로드가 여기에 쌓여요.</span>';
      $("memNsNote").hidden = q.tab !== "nosabun";
      if (q.tab === "nosabun") $("memNsNote").innerHTML = PI.info + '<span>세일즈온 어드민 아이디에 사번이 없는 회원이에요. 사번을 알면 직접 적어 주세요. 저장하면 그 사번으로 로그인할 수 있고, 세일즈온 가입상태대로 정상 · 비정상 회원 칸에서 세요(이 칸에서 빠짐). 영업개발파트 정상 회원이면 다음 갱신 때 관리자에도 들어가요.</span>';
      var tbl = $("memTbl"), wasSk = !!tbl.querySelector(".sk, .ld"); tbl.className = "tbl cards";
      if (!r) return;
      var from = (r.page - 1) * r.size;
      var foot = '<div class="tf"><span>' + (r.total ? nf(from + 1) + "–" + nf(Math.min(from + r.size, r.total)) + " / " : "") + '<b>' + nf(r.total) + '</b>명' +
        (q.tab === "nosabun" && r.manualCount ? ' · 사번을 직접 적은 ' + nf(r.manualCount) + '명은 정상 · 비정상 칸에서 셈' : '') + '</span>' + pager(r.page, r.total, r.size, "data-mpg") + '</div>';
      tbl.innerHTML = r.rows.length ? head() + r.rows.map(rowHtml).join("") + foot
        : (q.q ? emptyHtml("search", "‘" + esc(q.q) + "’에 맞는 회원이 없어요.", "사번 · 이름 · 소속의 일부로 검색해 보세요.") :
           q.hq && full ? emptyHtml("search", "이 조건에 맞는 본사 직원이 없어요.", "[본사 직원만]을 끄면 모든 회원이 보여요.") :
           q.filter === "seen" ? emptyHtml("log", "접속한 적 있는 회원이 아직 없어요.", r.logStart ? "" : "사이트에 사번 로그인이 붙으면 쌓여요.") :
           emptyHtml("log", q.tab === "nosabun" ? "사번 없는 회원이 없어요." : "명단이 비어 있어요.", q.tab === "nosabun" ? "" : "설정 → 명단 갱신에서 [지금 갱신]을 눌러 주세요."));
      if (wasSk || lrWant){ lrWant = false; LRX(tbl); }   /* #105 표 처음 나올 때 · 탭 · 정렬 · 접속 여부 바꿀 때 */
    }
    function fetch1(keepSel){
      tabs(res); tools();
      if (noGate()){ $("memTbl").className = "tbl"; $("memTbl").innerHTML = NOLOGIN; meta(null); return; }
      var my = ++seq;
      if (!keepSel){ sel = null; $("memDet").hidden = true; placeDet(); }
      /* 11-12 사용자: 처음 한 번 전체 명단을 받아 정상 · 비정상 · 사번 없음으로 나눠 두고, 탭 · 검색 · 정렬 · 쪽은 화면에서 바로(코드 v22~) */
      if (full){ res = local(); q.page = res.page; paint(); if (full.stale) loadAll(); return; }
      if (fullOk !== false){
        $("memTbl").className = "tbl"; $("memTbl").innerHTML = head() + skelRows(cls(), 8, q.tab === "nosabun" ? 5 : q.tab === "abnormal" ? 4 : 6) + ldHtml("회원들 데려오는 중…", "1만 명이 넘어서 잠깐 걸려요");
        loadAll(my); return;
      }
      var qq = { tab:q.tab, q:q.q, sort:q.sort, filter: q.filter === "all" ? "" : q.filter, page:q.page }, ck = JSON.stringify(qq), hit = memCache[ck];
      /* 11-12 속도: 한 번 본 조건(탭 · 쪽 · 검색 · 정렬)은 바로 그리고, 최신은 뒤에서 */
      /* 회원 관리 화면에 머무는 동안은 다시 부르지 않음 — 다른 화면에 다녀오면(stale) 바로 그리고 뒤에서 새로 */
      if (hit){ res = hit.r; paint(); if (!hit.stale && Date.now() - hit.at < 600000){ prefetch(); return; } }
      else { $("memTbl").className = "tbl"; $("memTbl").innerHTML = head() + skelRows(cls(), 8, q.tab === "nosabun" ? 5 : q.tab === "abnormal" ? 4 : 6) + ldHtml("회원들 데려오는 중…", "1만 명이 넘어서 잠깐 걸려요"); }
      gateFetch({ action:"memberList", sid: adminSes.sid, q: qq }).then(function(r){
        if (my !== seq) return;
        if (!r.ok) throw new Error(r.error);
        memCache[ck] = { r: r, at: Date.now() };
        res = r; q.page = r.page; paint(); prefetch();
      }).catch(function(e){ if (my !== seq || hit) return; sessionGone(e); $("memTbl").className = "tbl"; $("memTbl").innerHTML = LOADERR; });
    }
    var memCache = {}, preBusy = {}, full = null, fullOk = null, fullBusy = false, COLL = window.Intl && Intl.Collator ? new Intl.Collator("ko") : null;
    function cmpName(a, b){ return COLL ? COLL.compare(a.name, b.name) : a.name.localeCompare(b.name, "ko"); }
    function loadAll(my){
      if (fullBusy) return Promise.resolve(); fullBusy = true; PgBusy.start();
      return gateFetch({ action:"memberAll", sid: adminSes.sid }).then(function(r){
        fullBusy = false; PgBusy.stop();
        if (!r.ok){ if (r.error === "unknown"){ fullOk = false; if (!full) fetch1(true); return; } throw new Error(r.error); }
        fullOk = true; window.__scMem = r;   /* #313 설정 → 관리자 추가에서 사번 찾기에 같이 씀 */
        var key = function(x){ return (String(x.sabun || x.uid || "") + x.name + x.org + (x.manual || "")).replace(/\s+/g, "").toLowerCase(); };
        var mem = r.m.map(function(a){ var o = { sabun:a[0], name:a[1], org:a[2], state: a[3] ? "정상 회원" : "비정상 회원", n: !!a[3], last: a[4] ? atN(a[4]) : "", views:a[5], downs:a[6] }; if (a[7]){ o.man = 1; o.uid = a[7]; } o.k = key(o); o.hq = isHQ(o.org); return o; });   /* v30 창구: 8번째 = 사번을 직접 적은 사람의 회원아이디 */
        var ns = r.ns.map(function(x){ x.k = key(x); x.hq = isHQ(x.org); return x; });
        var nsAll = ns.map(function(x){ return { sabun:"", uid:x.uid, name:x.name, org:x.org, state:x.state, last:"", views:0, downs:0, k:x.k, hq:x.hq }; });
        /* #309 본사 직원 안에서의 탭 숫자 */
        var hn = function(a, f){ return a.filter(function(x){ return x.hq && (!f || f(x)); }).length; };
        var hqC = { normal: hn(mem, function(x){ return x.n; }), abnormal: hn(mem, function(x){ return !x.n; }), nosabun: hn(ns) };
        hqC.all = hn(mem) + hn(nsAll);
        full = { mem: mem, ns: ns, nsAll: nsAll, counts: r.counts, hqCounts: hqC, lastSync: r.lastSync, logStart: r.logStart, manualCount: r.manualCount, noSabunNormal: r.noSabunNormal, sorted: {} };
        if (/^#\/members/.test(location.hash)){ res = local(); q.page = res.page; paint(); }
      }).catch(function(e){ fullBusy = false; PgBusy.stop(); if (full) return; sessionGone(e); $("memTbl").className = "tbl"; $("memTbl").innerHTML = LOADERR; });
    }
    function defDir(k){ return k === "last" || k === "views" || k === "downs" ? "desc" : "asc"; }
    var MGET = { last: function(x){ return isOn(x) ? "9999-12-31T23:59:59" : x.last || ""; },   /* #270 접속 중 = 최신순 맨 위 */ views: function(x){ return x.views || 0; }, downs: function(x){ return x.downs || 0; },
      name: function(x){ return x.name || ""; }, sabun: function(x){ return x.sabun || ""; }, org: function(x){ return x.org || ""; }, state: function(x){ return x.state === "정상 회원" ? 0 : x.state === "사번 없음" ? 2 : 1; },
      uid: function(x){ return x.uid || ""; }, manual: function(x){ return x.manual || ""; } };
    var NSK = { uid:1, name:1, org:1, state:1, manual:1 }, lastAll = null, lrWant = false;   /* lastAll = 지금 탭 · 검색 · 접속 여부를 걸친 전체 줄(쪽 나누기 전) — #104 엑셀 */
    function local(){
      var F = full, tab = q.tab, rows, dir = q.dir || defDir(q.sort), sk = tab + "|" + q.sort + "|" + dir;
      if (!F.sorted[sk]){
        var base = tab === "nosabun" ? F.ns : tab === "all" ? F.mem.concat(F.nsAll) : F.mem.filter(function(x){ return x.n === (tab === "normal"); });
        F.sorted[sk] = tab === "nosabun" && !NSK[q.sort] ? base.slice() : TS.sortWith(base, MGET[q.sort] ? q.sort : "last", dir, MGET);
      }
      rows = F.sorted[sk];
      var term = String(q.q || "").replace(/\s+/g, "").toLowerCase();
      if (term) rows = rows.filter(function(x){ return x.k.indexOf(term) >= 0; });
      if (q.hq) rows = rows.filter(function(x){ return x.hq; });   /* #309 탭 · 접속 여부 · 정렬 · 검색과 같이 걸림 */
      if (tab !== "nosabun" && q.filter === "seen") rows = rows.filter(function(x){ return x.last; });
      if (tab !== "nosabun" && q.filter === "never") rows = rows.filter(function(x){ return !x.last; });
      lastAll = rows;
      var size = 50, total = rows.length, pg = Math.max(1, Math.min(Number(q.page) || 1, Math.ceil(total / size) || 1));
      return { ok:true, tab: tab, counts: q.hq ? F.hqCounts : F.counts, total: total, page: pg, size: size, rows: rows.slice((pg - 1) * size, pg * size),
        lastSync: F.lastSync, logStart: F.logStart, manualCount: F.manualCount, noSabunNormal: F.noSabunNormal };
    }
    /* 지금 탭을 받은 뒤 다른 탭(전체 · 정상 · 비정상 · 사번 없음) 첫 쪽을 뒤에서 미리 받아 둠 → 탭을 누르면 바로 */
    function prefetch(){
      if (noGate() || q.q) return;                                   /* 검색 중에는 미리 받지 않음 */
      ["all", "normal", "abnormal", "nosabun"].forEach(function(t){
        if (t === q.tab) return;
        var f = (t === "normal" || t === "all") ? q.filter : "all";
        var qq = { tab:t, q:q.q, sort:q.sort, filter: f === "all" ? "" : f, page:1 }, ck = JSON.stringify(qq), h = memCache[ck];
        if ((h && !h.stale && Date.now() - h.at < 600000) || preBusy[ck]) return;
        preBusy[ck] = 1;
        gateFetch({ action:"memberList", sid: adminSes.sid, q: qq }).then(function(r){ if (r && r.ok) memCache[ck] = { r: r, at: Date.now() }; })
          .catch(function(){}).then(function(){ delete preBusy[ck]; });
      });
    }
    function leave(){ Object.keys(memCache).forEach(function(k){ memCache[k].stale = true; }); if (full) full.stale = true; clearTimeout(onlT); onlT = 0; }
    function sessionGone(e){ if (e && /nosession|expired/.test(e.message)){ toast("로그인 시간이 지났어요. 다시 로그인해 주세요"); } }
    /* #270 접속 중(디자인 #270 · 창구 v31 memberOnline): 회원 관리 화면에 있는 동안 1분마다 접속 중 사번만 받아, 바뀐 '마지막 접속' 칸만 바꿈(깜빡임 없음).
       비정상 회원 · 사번 없음은 접속 중이 되지 않음. 창구가 예전 것이면(unknown) 아무것도 안 함 */
    var ONL = {}, onlT = 0, onlSig = "", onlDone = false, ONL_HTML = '<span class="onl"><i aria-hidden="true"></i>접속 중</span>';
    function isOn(x){ return !!(x && x.sabun && ONL[x.sabun] && x.state === "정상 회원"); }
    function kNow(){ return new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 19); }
    function lastHtml(x){
      if (isOn(x)) return '<span class="lc-on" data-k="마지막 접속" data-o="1">' + ONL_HTML + '</span>';
      return x.last ? '<span data-k="마지막 접속" data-o="0">' + esc(relAt(x.last)) + '</span>' : '<span class="mu" data-k="마지막 접속" data-o="0">접속 전</span>';
    }
    function detLast(sb, st, last){ return isOn({ sabun: sb, state: st }) ? ONL_HTML : last && relAt(last) ? esc(relAt(last)) : '<span class="mu">기록 없음</span>'; }
    function onlPaint(){
      var by = {}; ((res && res.rows) || []).forEach(function(x){ if (x.sabun) by[x.sabun] = x; });
      document.querySelectorAll("#memTbl [data-sb]").forEach(function(tr){
        var x = by[tr.dataset.sb], c = x && tr.querySelector('[data-k="마지막 접속"]'); if (!c) return;
        if (c.getAttribute("data-o") !== (isOn(x) ? "1" : "0")) c.outerHTML = lastHtml(x);
      });
      var d = document.querySelector("#memDet [data-onl]");
      if (d){ var h = detLast(d.getAttribute("data-onl"), d.getAttribute("data-ost"), d.getAttribute("data-last")); if (d.innerHTML !== h) d.innerHTML = h; }
    }
    function onlPoll(){
      clearTimeout(onlT); onlT = 0;
      if (!/^#\/members/.test(location.hash) || !adminSes || noGate()) return;
      if (document.hidden){ onlT = setTimeout(onlPoll, 60000); return; }
      gateFetch({ action:"memberOnline", sid: adminSes.sid }).then(function(r){
        if (!r || !r.ok) return;
        var m = {}; (r.on || []).forEach(function(sb){ m[sb] = 1; });
        var sig = Object.keys(m).sort().join(","); if (sig === onlSig) return;
        var first = !onlSig && !onlDone; onlDone = true;
        onlSig = sig; ONL = m; if (full) full.sorted = {};
        /* 처음 받았을 때 한 번은 다시 그려 '마지막 접속 최신순'이면 접속 중이 맨 위로 · 그 뒤로는 바뀐 칸만 */
        if (first && full && !full.stale && q.sort === "last" && /^#\/members/.test(location.hash)){ res = local(); q.page = res.page; paint(); onlPaint(); }
        else onlPaint();
      }).catch(function(){}).then(function(){ if (/^#\/members/.test(location.hash)){ clearTimeout(onlT); onlT = setTimeout(onlPoll, 60000); } });
    }
    document.addEventListener("visibilitychange", function(){ if (!document.hidden && /^#\/members/.test(location.hash)) onlPoll(); });
    function show(){ if (!res || res.tab !== q.tab) fetch1(true); else { paint(); fetch1(true); } onlPoll(); }
    /* #71 상세 칸 860px: 1600px 이상은 표 옆, 그보다 좁으면 오른쪽에서 덮어 나오는 서랍(뒤 검정 30%) */
    var dim = null;
    function placeDet(){
      var det = $("memDet"), sp = det.parentNode, on = !det.hidden, wide = window.innerWidth >= 1600;
      if (!dim){ dim = document.createElement("div"); dim.className = "det-dim"; dim.hidden = true; sp.appendChild(dim); dim.addEventListener("click", closeDet); }
      sp.classList.toggle("has-det", on && wide); det.classList.toggle("drw", on && !wide); dim.hidden = !(on && !wide);
      if (on && !wide){ det.setAttribute("role", "dialog"); det.setAttribute("aria-modal", "true"); } else { det.removeAttribute("role"); det.removeAttribute("aria-modal"); }
    }
    function closeDet(){
      var was = sel; sel = null; $("memDet").hidden = true; placeDet();
      document.querySelectorAll("#memTbl .tr.on").forEach(function(el){ el.classList.remove("on"); });
      var row = was && document.querySelector('#memTbl [data-sb="' + CSS.escape(was) + '"]'); if (row && window.innerWidth < 1600) try { row.focus({ preventScroll:true }); } catch (er) {}
    }
    window.addEventListener("resize", function(){ if (!$("memDet").hidden) placeDet(); });
    document.addEventListener("keydown", function(e){ if (e.key === "Escape" && $("memDet").classList.contains("drw") && !$("memDet").hidden && !document.querySelector(".mdl:not([hidden]), .k-modal:not([hidden])")) closeDet(); });
    function detail(sb){
      sel = sb; var det = $("memDet"), my = ++dseq;
      document.querySelectorAll("#memTbl [data-sb]").forEach(function(el){ el.classList.toggle("on", el.dataset.sb === sb); });
      det.hidden = false; placeDet();
      det.innerHTML = '<div class="det-h"><span class="k-av">·</span><span class="k-col"><span class="sk" style="width:120px;height:18px"></span><span class="sk" style="width:200px"></span></span><button type="button" class="x" data-detx aria-label="회원 상세 닫기">' + PI.x + '</button></div>' +
        '<div class="tiles"><div class="tile"><span class="sk"></span></div><div class="tile"><span class="sk"></span></div><div class="tile"><span class="sk"></span></div></div>' +
        ldHtml("회원 발자취 따라가는 중…", "본 강의와 받은 자료를 모으고 있어요");
      gateFetch({ action:"memberDetail", sid: adminSes.sid, sabun: sb }).then(function(r){
        if (my !== dseq) return;
        if (!r.ok) throw new Error(r.error);
        var m = r.member, nv = r.views.length, nd = r.downs.length;
        function list(arr, isFile, ic, label){
          var more = arr.length > 5;
          return '<div class="sec"><div class="sec-h">' + ic + label + ' <b>' + nf(arr.length) + '개</b></div>' +
            (arr.length ? arr.map(function(x, i){
              var f = isFile ? Look.file(x.id) : null;
              var full = f ? f.name : Look.title(x.id), tt = f ? full : String(full || "").replace(/^\[[^\]]*\]\s*/, "");
              /* #94 본 강의: 맨 앞 유튜브 썸네일 80×45(+ 영상 길이) · 썸네일 · 제목을 누르면 그 강의 분석으로 */
              if (!isFile){
                var vid = String(x.id).indexOf("v:") === 0 ? String(x.id).slice(2) : "", vv = vid ? Look.video(vid) : null, href = "#/analytics/" + encodeURIComponent(x.id);
                return '<div class="li li1 lv"' + (i >= 5 ? ' data-more hidden' : '') + '><a class="dth" href="' + href + '" data-detana tabindex="-1" aria-hidden="true">' + (vid ? SC.thumbImg(vid, false, "80px", vv && vv.tv) : '') +
                  (vv && vv.duration ? '<span class="dur">' + esc(vv.duration) + '</span>' : '') + '</a><a class="tt" href="' + href + '" data-detana title="' + esc(full) + '">' + esc(tt) + '</a>' +
                  '<b class="n">' + nf(x.n) + '번</b><span class="w">' + esc(relAt(x.last)) + '</span></div>';
              }
              return '<div class="li li1"' + (i >= 5 ? ' data-more hidden' : '') + '>' + (f ? ftHtml(f.type) : '') + '<span class="tt" title="' + esc(full) + '">' + esc(tt) + '</span>' + (f && f.tag ? '<span class="tag' + (f.tag === "상품연구" ? " rs" : "") + '">' + f.tag + '</span>' : '') + '<b class="n">' + nf(x.n) + '번</b><span class="w">' + esc(relAt(x.last)) + '</span></div>';
            }).join("") + (more ? '<button type="button" class="lnk" data-detmore>' + (arr.length - 5) + '개 더 보기</button>' : '') :
            '<p class="k-note">' + (r.logStart ? "아직 없어요." : "기록을 세기 시작하면 여기에 보여요.") + '</p>') + '</div>';
        }
        det.innerHTML = '<div class="det-h"><span class="k-av">' + esc((m.name || "?").charAt(0)) + '</span><span class="k-col"><span class="k-row k-g8"><b>' + esc(m.name) + '</b>' +
          (m.state === "정상 회원" ? '<span class="k-pill ok s">정상 회원</span>' : '<span class="k-pill s">비정상 회원</span>') + '</span><span>사번 ' + esc(m.sabun) + (m.from === "manual" ? " · 직접 입력" : "") + '</span><span>' + (isHQ(m.org) ? HQ_CHIP : '') + esc(m.org || "") + '</span>' +
          (m.from === "manual" && m.uid ? '<span><button type="button" class="k-btn k-btn2 xs" data-detclr="' + esc(m.uid) + '" data-prev="' + esc(m.sabun || "") + '">직접 적은 사번 지우기</button></span>' : '') + '</span>' +
          '<button type="button" class="x" data-detx aria-label="회원 상세 닫기">' + PI.x + '</button></div>' +
          '<div class="tiles"><div class="tile"><span class="k">마지막 접속</span><span class="v s" data-onl="' + esc(m.sabun || "") + '" data-ost="' + esc(m.state || "") + '" data-last="' + esc(r.last || "") + '">' + detLast(m.sabun, m.state, r.last) + '</span></div>' +
          '<div class="tile hi"><span class="k">누적 조회</span><span class="v">' + nf(r.viewCount) + '<small>번</small></span></div>' +
          '<div class="tile hi"><span class="k">누적 다운로드</span><span class="v">' + nf(r.downCount) + '<small>번</small></span></div></div>' +
          (r.logStart ? '' : '<div class="k-msg wa">' + PI.info + '<span><b>아직 기록이 없어요.</b> 사이트에 사번 로그인이 붙으면 쌓여요.</span></div>') +
          list(r.views, false, PI.views, "본 강의") + list(r.downs, true, PI.files, "받은 자료");
        LRX(det);   /* #105 회원 상세 칸 열릴 때 */
      }).catch(function(e){ if (my !== dseq) return; sessionGone(e); det.innerHTML = '<div class="det-h"><span class="k-col"><b>불러오지 못했어요.</b></span><button type="button" class="x" data-detx aria-label="회원 상세 닫기">' + PI.x + '</button></div>'; });
    }
    function open(sb){ q.tab = "all"; q.q = sb; q.page = 1; $("memQ").value = sb; Route.go("#/members"); fetch1(true); detail(sb); }
    function saveNs(uid){
      var inp = document.querySelector('#memTbl [data-ns="' + CSS.escape(uid) + '"]'), v = (inp ? inp.value : "").replace(/\s+/g, "");
      if (v && !/^\d{8}$/.test(v)){ nsState[uid] = { s:"bad", v:v }; paint(); return; }
      nsState[uid] = { s:"busy", v:v }; paint();
      gateFetch({ action:"noSabunSave", sid: adminSes.sid, uid: uid, sabun: v }).then(function(r){
        if (!r.ok){ nsState[uid] = { s: r.error === "dup" ? "dup" : r.error === "bad" ? "bad" : "err", v:v }; paint(); return; }
        nsState[uid] = { s: v ? "ok" : "", v:v };
        var up = function(x){ if (x.uid === uid){ x.manual = v; x.manualOk = !!v; x.dup = false; if (r.state) x.state = r.state; } };   /* v29 창구: 가입상태도 바로(사번 적으면 세일즈온 값, 지우면 사번 없음) */
        (res.rows || []).forEach(up); if (full){ full.ns.forEach(up); full.nsAll.forEach(up); full.sorted = {}; }
        paint(); if (v){ toast("저장했어요 · 이제 " + (r.state || "정상 회원") + "으로 세요"); setTimeout(function(){ refresh(); }, 1200); }   /* v30 창구: 사번 없음 칸에서 빠지고 정상 · 비정상 칸으로 */
      }).catch(function(){ nsState[uid] = { s:"err", v:v }; paint(); });
    }
    /* #104 [엑셀로 받기] 관리자 모두 — 넣을 데이터 고르기 창 → 진짜 .xlsx(시트 '회원' + 고른 것만 '본 강의' · '받은 자료') */
    var TABK = { all:"전체", normal:"정상 회원", abnormal:"비정상 회원", nosabun:"사번 없음" };
    function exportRows(){
      if (full){ local(); return Promise.resolve(lastAll || []); }
      return gateFetch({ action:"memberList", sid: adminSes.sid, q: { tab:q.tab, q:q.q, sort:q.sort, dir:q.dir, filter: q.filter === "all" ? "" : q.filter, all:true } })
        .then(function(r){ if (!r.ok) throw new Error(r.error); return r.rows; });
    }
    function exportAll(){
      if (noGate()) return;
      var ns = q.tab === "nosabun", cnt = full ? (local(), (lastAll || []).length) : (res ? res.total : 0);
      var tags = ns ? ["회원 아이디", "이름", "소속", "가입상태", "사번(직접 입력)"] : ["사번", "이름", "가입상태", "소속", "마지막 접속", "누적 조회", "누적 다운로드"];
      function card(k, t, d){ return '<button type="button" class="xcard rp" role="checkbox" aria-checked="false" data-xk="' + k + '"><span class="xbox" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><span class="k-col"><b>' + t + '</b><span>' + d + '</span></span></button>'; }
      Modal.show('<div class="xh"><div class="k-col"><h3 id="modalT">엑셀로 받기</h3><p>넣을 데이터를 골라 주세요</p></div><button type="button" class="xx rp" data-close aria-label="닫기">' + IC_X + '</button></div>' +
        '<p class="xnow">지금 목록 그대로 · ' + TABK[q.tab] + (q.hq && full ? ' · 본사 직원만' : '') + ' <b>' + nf(cnt) + '</b>명 (고른 탭 · 검색 · 접속 여부' + (q.hq && full ? ' · 본사 직원만' : '') + ' 반영)</p>' +
        '<div class="xsec"><span class="xlab">기본으로 들어가요</span><div class="xtags">' + tags.map(function(t){ return '<span class="xtag">' + t + '</span>'; }).join("") + '</div></div>' +
        (ns ? '<p class="xnote">사번 없는 회원은 본 강의 · 받은 자료 기록이 없어요.</p>' :
          '<div class="xsec"><span class="xlab">더 넣을 데이터</span><div class="xcards">' +
          card("views", "회원별 본 강의", "회원마다 어떤 강의를 봤는지 — 강의 제목 · 시청 수 · 첫 시청 · 마지막 시청") +
          card("downs", "회원별 받은 자료", "회원마다 어떤 자료를 받았는지 — 자료 이름 · 강의 · 다운로드 수 · 첫 다운로드") + '</div></div>' +
          '<p class="xnote">관리자의 조회 · 다운로드 수는 제외예요</p>') +
        '<p class="k-ferr xerr" hidden>파일을 만들지 못했어요. 잠시 후 다시 시도해 주세요</p>' +
        '<div class="bt"><button type="button" class="bb g rp" data-close>취소</button><button type="button" class="bb p rp" data-xgo>' + PI.dl + '엑셀로 받기</button></div>', "xlsm");
      var box = $("modalBox");
      box.querySelectorAll("[data-xk]").forEach(function(c){ c.addEventListener("click", function(){ c.setAttribute("aria-checked", c.getAttribute("aria-checked") === "true" ? "false" : "true"); }); });
      box.querySelector("[data-xgo]").addEventListener("click", function(){
        var go = this; if (go.disabled) return;
        var want = {}; box.querySelectorAll('[data-xk][aria-checked="true"]').forEach(function(c){ want[c.dataset.xk] = true; });
        go.disabled = true; go.classList.add("is-busy"); go.innerHTML = SPIN + "엑셀로 옮겨 적는 중…"; box.querySelector(".xerr").hidden = true;
        box.querySelectorAll("[data-xk], [data-close]").forEach(function(b){ if (b.classList.contains("bb")) b.disabled = true; });
        makeXlsx(want).then(function(){
          Modal.close(); toast("엑셀 파일을 받았어요");
        }).catch(function(e){
          sessionGone(e);
          if (!document.contains(go)) return;
          go.disabled = false; go.classList.remove("is-busy"); go.innerHTML = PI.dl + "엑셀로 받기"; box.querySelector(".xerr").hidden = false;
          box.querySelectorAll(".bb[data-close]").forEach(function(b){ b.disabled = false; });
        });
      });
    }
    function at2(s){ return fmtAt(s, "full"); }
    function menuOf(k){
      if (k.indexOf("v:") === 0){ var v = Look.video(k.slice(2)); return v ? SC.catLabel(v.cat) : ""; }
      if (k.indexOf("r:") === 0) return SC.RESEARCH.label;
      return "";
    }
    function lectureOf(k){
      var m = /^(f|rf):(.+):([^:]+)$/.exec(k); if (!m) return "";
      return m[1] === "f" ? Look.title("v:" + m[2]) : (Look.ageTitle(Look.age(m[2])) || "지금은 없는 자료");
    }
    function makeXlsx(want){
      var ns = q.tab === "nosabun", needX = !ns && (want.views || want.downs);
      return Promise.all([exportRows(), needX ? gateFetch({ action:"memberExport", sid: adminSes.sid, want: want }) : Promise.resolve(null)]).then(function(a){
        var rows = a[0], x = a[1];
        if (x && !x.ok) throw new Error(x.error || "fail");
        var sheets = [];
        if (ns) sheets.push({ name:"회원", cols:[22, 12, 40, 12, 16], rows: [["회원 아이디", "이름", "소속", "가입상태", "사번(직접 입력)"]].concat(rows.map(function(m){ return [m.uid, m.name, m.org, m.state, m.manual || ""]; })) });
        else sheets.push({ name:"회원", cols:[12, 12, 12, 40, 18, 11, 13], rows: [["사번", "이름", "가입상태", "소속", "마지막 접속", "누적 조회", "누적 다운로드"]].concat(rows.map(function(m){ return [m.sabun, m.name, m.state, m.org, isOn(m) ? at2(kNow()) : at2(m.last), m.views || 0, m.downs || 0]; })) });
        if (needX){
          var idx = {}; rows.forEach(function(m, i){ if (m.sabun) idx[m.sabun] = i; });
          var pick = function(list){ return (list || []).filter(function(e){ return idx[e[0]] != null; }).sort(function(p, r){ var t = (r[4] || r[3] || ""), u = (p[4] || p[3] || ""); return (idx[p[0]] - idx[r[0]]) || (t > u ? 1 : t < u ? -1 : 0); }); };   /* 회원은 목록 순서, 같은 회원 안에서는 최근 것이 위 */
          var nm = function(sb){ return rows[idx[sb]].name; };
          if (want.views) sheets.push({ name:"본 강의", cols:[12, 12, 48, 18, 9, 18, 18], rows: [["사번", "이름", "강의 제목", "메뉴", "시청 수", "첫 시청", "마지막 시청"]].concat(pick(x.views).map(function(e){ return [e[0], nm(e[0]), Look.title(e[1]), menuOf(e[1]), e[2], at2(e[3]), at2(e[4])]; })) });
          if (want.downs) sheets.push({ name:"받은 자료", cols:[12, 12, 40, 48, 11, 18], rows: [["사번", "이름", "자료 이름", "강의", "다운로드 수", "첫 다운로드"]].concat(pick(x.downs).map(function(e){ return [e[0], nm(e[0]), Look.file(e[1]).name, lectureOf(e[1]), e[2], at2(e[3])]; })) });
        }
        var fn = "회원명단_" + (q.hq && full ? "본사직원_" : "") + (q.tab === "all" ? "" : TABK[q.tab].replace(/\s+/g, "") + "_") + kstDay(0) + ".xlsx";
        return Xlsx.download(fn, sheets);
      });
    }
    $("memTabs").addEventListener("click", function(e){ var b = e.target.closest("[data-tab]"); if (!b || b.dataset.tab === q.tab) return; q.tab = b.dataset.tab; q.page = 1; if (q.tab !== "normal" && q.tab !== "all"){ q.filter = "all"; } lrWant = true; fetch1(); });
    $("memQ").addEventListener("input", function(){ var v = this.value.trim(); clearTimeout(typeT); typeT = setTimeout(function(){ if (v === q.q) return; q.q = v; q.page = 1; fetch1(); }, 300); });
    /* #101 정렬 선택칸 = 표 머리와 1:1(칸 × 오름/내림) */
    document.addEventListener("click", function(e){ if (e.target.closest("[data-synclog]")) SyncLog.open(); });
    /* #181 정렬을 바꾸면 줄이 새 자리로 미끄러짐(받아 둔 전체 명단이 있을 때 — 없으면 예전처럼 라인 리빌) */
    function reSort(ctl){ if (full) flipSort($("memTbl"), ".tr[data-sb], .tr[data-uk]", function(e){ return e.dataset.sb || e.dataset.uk; }, function(){ fetch1(true); }, ctl); else { lrWant = true; fetch1(true); } }
    $("memSort").addEventListener("change", function(){ var v = this.value.split(":"); q.sort = v[0]; q.dir = v[1] || defDir(v[0]); q.page = 1; reSort(this); });
    TS.on.mem = function(s){ q.sort = s.k; q.dir = s.d; q.page = 1; reSort($("memSort")); };
    $("memHq").addEventListener("click", function(){ q.hq = !q.hq; hqSet(q.hq); q.page = 1; lrWant = true; fetch1(); });
    $("memFilter").addEventListener("click", function(e){ var b = e.target.closest("[data-f]"); if (!b || b.dataset.f === q.filter) return; q.filter = b.dataset.f; q.page = 1; lrWant = true; fetch1(); });
    $("memXls").addEventListener("click", exportAll);
    $("memTbl").addEventListener("click", function(e){
      var p = e.target.closest("[data-mpg]"); if (p && !p.disabled){ q.page = Number(p.getAttribute("data-mpg")); fetch1(true); $("memTabs").scrollIntoView({ block:"nearest" }); return; }
      var s = e.target.closest("[data-nssave]"); if (s){ saveNs(s.getAttribute("data-nssave")); return; }
      if (e.target.closest("input")) return;
      var r = e.target.closest("[data-sb]"); if (r) detail(r.dataset.sb);
    });
    $("memTbl").addEventListener("keydown", function(e){
      if (e.key === "Enter" && e.target.matches("[data-ns]")){ e.preventDefault(); saveNs(e.target.getAttribute("data-ns")); return; }
      var r = e.target.closest("[data-sb]"); if (r && (e.key === "Enter" || e.key === " ")){ e.preventDefault(); detail(r.dataset.sb); }
    });
    $("memTbl").addEventListener("input", function(e){ if (e.target.matches("[data-ns]")){ var u = e.target.getAttribute("data-ns"); nsState[u] = { s:"", v:e.target.value }; e.target.removeAttribute("aria-invalid"); var m = e.target.parentNode.querySelector(".ns-st"); if (m) m.remove(); } });
    $("memDet").addEventListener("click", function(e){
      if (e.target.closest("[data-detx]")){ closeDet(); return; }
      var cl = e.target.closest("[data-detclr]"); if (cl && !cl.disabled){ cl.disabled = true;   /* v30 창구: 직접 적은 사번 지우기 → 다시 사번 없음 */
        var cuid = cl.getAttribute("data-detclr"), prev = (cl.getAttribute("data-prev") || "").replace(/\s+/g, "");
        gateFetch({ action:"noSabunSave", sid: adminSes.sid, uid: cuid, sabun: "" }).then(function(r){
          if (!r.ok){ cl.disabled = false; toast("지우지 못했어요"); return; } closeDet();
          /* #269 ㉛ 확인 창 없이 지우니 5초 동안 [되돌리기] — 누르면 지우기 전 사번으로 그대로 */
          toastAct("지웠어요 · 이제 사번 없음으로 세요", /^\d{8}$/.test(prev) ? function(){
            gateFetch({ action:"noSabunSave", sid: adminSes.sid, uid: cuid, sabun: prev }).then(function(r2){
              if (!r2.ok){ toast("되돌리지 못했어요"); return; } toast("되돌렸어요 · 사번 " + prev); refresh(); }).catch(function(){ toast("되돌리지 못했어요"); });
          } : null);
          refresh(); }).catch(function(){ cl.disabled = false; toast("지우지 못했어요"); }); return; }
      if (e.target.closest("[data-detana]")){ closeDet(); return; }          /* #94 분석으로 가면서 상세 칸은 닫음 */
      var m = e.target.closest("[data-detmore]"); if (m){ m.parentNode.querySelectorAll("[data-more]").forEach(function(el){ el.hidden = false; }); m.remove(); }
    });
    /* #102 당겨서 새로고침: 명단을 다시 받아 지금 탭 · 검색 · 정렬 · 쪽 그대로 다시 그림 */
    function refresh(){ if (noGate()) return Promise.resolve(); memCache = {}; if (!full || fullOk === false){ fetch1(true); return Promise.resolve(); } full.stale = true; return loadAll(); }
    return { show: show, open: open, leave: leave, refresh: refresh, reset: function(){ res = null; sel = null; nsState = {}; memCache = {}; full = null; fullOk = null; } };
  })();

  /* ---------- 사번 갱신 기록 — #99 회원 관리 [⟲ 갱신 기록 ›] 창(관리자 모두) · 실패 사번 칸 ---------- */
  var SyncLog = (function(){
    var page = 1, seq = 0, rows = [];
    function n(v, t2){ return '<span class="r' + (t2 ? " t2" : "") + '">' + (v == null ? "—" : nf(v)) + '</span>'; }
    var HEAD = '<div class="tr th g-log" role="row"><span>날짜시각</span><span>방식</span><span>결과</span><span class="r">정상 회원</span><span class="r">비정상 회원</span><span class="r">사번 없음</span><span class="r">새 사번</span><span class="r">실패 사번</span><span>실패 이유 · 변동</span></div>';
    function open(){
      Modal.show('<div class="lgh"><span class="slg-ic">' + PI.refresh + '</span><div class="k-col slg-t"><h3 id="modalT">사번 갱신 기록</h3><p class="lgs">세일즈온 사번 목록을 1시간마다 가져온 기록이에요 · 최근 것이 위 · 변경 없는 자동 갱신은 한 줄로 묶어요</p></div>' +
        '<button type="button" class="xx rp" data-close aria-label="닫기">' + IC_X + '</button></div><div class="slg-b"><div class="tbl cards scrollx" id="logTbl" style="--mw:1060px"></div></div>', "logm syncm pv2");
      page = 1; show();
    }
    function fcell(x, i){
      if (!x.ok || x.fails == null) return '<span class="r t2">—</span>';
      var k = x.fails.length;
      return '<span class="r">' + (k ? '<button type="button" class="fbtn rp" data-fails="' + i + '" aria-expanded="false">' + nf(k) + PI.next + '</button>' : '<span class="t2">0</span>') + '</span>';
    }
    function show(){
      var t = $("logTbl"); if (!t) return;
      if (noGate()){ t.innerHTML = NOLOGIN; return; }
      var my = ++seq; t.innerHTML = HEAD + skelRows("g-log", 6, 9) + ldHtml("기록 넘겨 보는 중…", "조금만 기다려 주세요");
      gateFetch({ action:"syncLogList", sid: adminSes.sid, page: page }).then(function(r){
        if (my !== seq || !$("logTbl")) return; if (!r.ok) throw new Error(r.error);
        t = $("logTbl");
        if (!r.rows.length){ t.innerHTML = emptyHtml("log", "아직 사번 갱신 기록이 없어요.", "명단 갱신에서 [지금 갱신]을 누르거나 자동 갱신을 켜면 여기에 쌓여요."); return; }
        rows = r.rows;
        t.innerHTML = HEAD + r.rows.map(function(x, i){
          /* #273 바뀐 것 없는 자동 갱신 묶음 한 줄: '11.28 06:02 ~ 13:02' · 숫자 · 글자 흐리게 · '8번 · 변경 없음 (한 줄로 묶음)' */
          if (x.q) return '<div class="tr g-log grp" role="row"><span class="t3">' + rangeAt(x.at0, x.at) + '</span><span class="t3" data-k="방식">' + esc(x.how) + '</span>' +
            '<span><span class="k-pill ok s">성공</span></span>' + n(x.normal, 1) + n(x.abnormal, 1) + n(x.nosabun, 1) + '<span class="r t3">0</span><span class="r t3">0</span>' +
            '<span class="el t3">' + nf(x.n) + '번 · 변경 없음 (한 줄로 묶음)</span></div>';
          return '<div class="tr g-log' + (x.ok ? '' : ' bad') + '" role="row"><span class="t2">' + esc(fmtAt(x.at, "dot")) + '</span><span class="t2" data-k="방식">' + esc(x.how) + '</span>' +
            '<span>' + (x.ok ? '<span class="k-pill ok s">성공</span>' : '<span class="k-pill er s">실패</span>') + '</span>' +
            (x.ok ? n(x.normal) + n(x.abnormal, 1) + n(x.nosabun, 1) + '<span class="r">' + (x.added == null ? "—" : x.added ? "+" + nf(x.added) : "0") + '</span>' : n(null) + n(null, 1) + n(null, 1) + n(null)) +
            /* 11-24 사용자: 성공한 갱신은 전 갱신과 달라진 것(정상 → 비정상 등, 창구 v27)을 같은 칸에 — 실패 이유가 있으면 그것 먼저 */
            fcell(x, i) + (function(){ var t = x.why || x.ch || "", v = x.why ? t : chShort(t); return '<span class="el' + (!x.why && x.ch ? ' t2' : '') + '" title="' + esc(t) + '">' + esc(v) + '</span>'; })() + '</div>';
        }).join("") + '<div class="tf"><span>' + (r.n30 != null ? '최근 30일 · <b>' + nf(r.n30) + '</b>번' + (r.f30 ? ' (실패 ' + nf(r.f30) + '번)' : '') : '모두 <b>' + nf(r.total) + '</b>번') + '</span>' + pager(r.page, r.total, r.size, "data-lpg") + '</div>';
        LRX(t);   /* #105 창 안 표 처음 나올 때 */
      }).catch(function(){ if (my !== seq || !$("logTbl")) return; $("logTbl").innerHTML = LOADERR; });
    }
    function rangeAt(a, b){ var A = fmtAt(a, "dot"), B = fmtAt(b, "dot"); return esc(A + " ~ " + (A.slice(0, 5) === B.slice(0, 5) ? B.slice(6) : B)); }   /* #275 ㊱ 묶음은 같은 날짜 안 → 'MM.DD HH:MM ~ HH:MM' 한 줄 */
    /* #269 ㉙ 변동 글: 이름은 3명까지만 쓰고 '외 N명'(칸이 두 줄 넘게 늘지 않게) — 예전 기록(이름 10명 · '외')도 같게. 전체는 칸에 마우스를 올리면(title) */
    function chShort(t){
      return String(t || "").replace(/(\d[\d,]*)명\(([^)]*)\)/g, function(all, n, list){
        var N = +String(n).replace(/,/g, ""), names = list.replace(/\s*외$/, "").split(/,\s*/).filter(Boolean), sh = names.slice(0, 3), rest = N - sh.length;
        return n + "명(" + sh.join(", ") + (rest > 0 ? " 외 " + nf(rest) + "명" : "") + ")";
      });
    }
    function closePop(){ var p = document.querySelector(".fpop"); if (p){ var b = document.querySelector('[data-fails][aria-expanded="true"]'); if (b) b.setAttribute("aria-expanded", "false"); p.remove(); } }
    document.addEventListener("click", function(e){
      var pg = e.target.closest("#logTbl [data-lpg]"); if (pg && !pg.disabled){ page = Number(pg.getAttribute("data-lpg")); closePop(); show(); return; }
      var b = e.target.closest("#logTbl [data-fails]");
      if (!b){ if (!e.target.closest(".fpop")) closePop(); return; }
      var was = b.getAttribute("aria-expanded") === "true"; closePop(); if (was) return;
      var x = rows[+b.dataset.fails]; if (!x) return;
      var pop = document.createElement("div"); pop.className = "fpop"; pop.setAttribute("role", "dialog"); pop.setAttribute("aria-label", "실패 사번");
      pop.innerHTML = '<div class="fp-h"><b>실패 사번 ' + nf(x.fails.length) + '개</b><span>' + esc(fmtAt(x.at, "dot")) + ' · ' + esc(x.how) + '</span></div><ul class="fp-l">' +
        x.fails.map(function(f){ return '<li><b>' + esc(f.s) + '</b><span>' + esc(f.why) + '</span></li>'; }).join("") + '</ul>' +
        '<p class="fp-f">다음 갱신 때 다시 시도해요. 계속 실패하면 <span class="nowrap">소희수 프로에게</span> 알려 주세요.</p>';
      document.body.appendChild(pop); b.setAttribute("aria-expanded", "true");
      var r = b.getBoundingClientRect(), w = Math.min(330, innerWidth - 24);
      pop.style.width = w + "px"; pop.style.left = Math.max(12, Math.min(innerWidth - w - 12, r.right - w)) + "px";
      var ph = pop.offsetHeight;   /* #273 아래가 모자라면 그 줄 위로 */
      pop.style.top = (r.bottom + 6 + ph > innerHeight - 12 && r.top - 6 - ph >= 12 ? r.top - 6 - ph : r.bottom + 6) + "px";
    });
    window.addEventListener("keydown", function(e){ if (e.key === "Escape" && document.querySelector(".fpop")){ e.stopImmediatePropagation(); e.preventDefault(); closePop(); } }, true);   /* 창보다 먼저: Esc 한 번 = 작은 창만 */
    new MutationObserver(function(){ if ($("modal").hidden) closePop(); }).observe($("modal"), { attributes:true, attributeFilter:["hidden"] });
    return { show: show, open: open };
  })();

  /* ---------- 분석 (P8 · 디자인 #45) ---------- */
  var Ana = (function(){
    var lrL = false, lrM = false, lrT = false;   /* #105 M10: 왼쪽 목록 · 오른쪽 상세 · 상세 안 탭 */
    var kind = LS.get("sc-ana-kind") === "r" ? "r" : "v", qs = "", sort = "new", stats = null, logStart = "", sel = LS.get("sc-ana-key") || "";
    var period = "all", from = "", to = "", tab = "view", fOrg = "", fWho = "", det = null, seq = 0, sseq = 0, page = 1, openF = {}, statsAt = 0;
    function items(){
      var out = [];
      if (kind === "v"){
        var order = {}; SC.CATS.forEach(function(c, i){ order[c.id] = i; });
        (data.videos || []).forEach(function(v){ if (!v.id) return; var c = SC.catOf(v); out.push({ key:"v:" + v.id, title: v.title || "(제목 없음)", gid: c, group: SC.catLabel(c), go: order[c] == null ? 99 : order[c], date: SC.upDate(v) || "", thumb: SC.thumb(v.id, false), files: v.files || [], meta: [["업로드", SC.upDate(v) ? SC.upDate(v).replace(/-/g, ".") : ""], ["길이", v.duration || ""], ["자료", (v.files || []).length + "개"]].filter(function(c){ return c[1]; }), link: "v/" + v.id + "/" }); });
      } else {
        (rdata.months || []).forEach(function(m){
          var code = ymCode(m.ym); if (!code) return;
          SC.sortAges(m.ages).forEach(function(a, i){ out.push({ key:"r:" + code + "/" + a.id, title: ((m.title || m.ym) + " " + SC.ageName(a)).trim(), gid: m.ym, group: m.title || m.ym, go: -Number(m.ym.replace("-", "")), date: m.ym + "-" + (900 - i), thumb: SC.upPic(a.thumb) || SC.upPic(m.thumb) || "", rs: true, files: a.files || [], meta: [["자료", (a.files || []).length + "개"]], link: "research/" + code + "/" + a.id + "/" }); });
        });
      }
      return out;
    }
    function st(k){ return (stats && stats[k]) || { views:0, viewers:0, downs:0, downers:0 }; }
    function sorted(){
      var t = qs.replace(/\s+/g, "").toLowerCase(), list = items().filter(function(x){ return !t || x.title.replace(/\s+/g, "").toLowerCase().indexOf(t) >= 0; });
      var key = sort === "views" ? (kind === "r" ? "downs" : "views") : sort === "viewers" ? (kind === "r" ? "downers" : "viewers") : "";
      list.sort(function(a, b){ return a.go - b.go || (key ? st(b.key)[key] - st(a.key)[key] : 0) || (b.date > a.date ? 1 : b.date < a.date ? -1 : 0); });
      return list;
    }
    function mm(x){ var s = st(x.key); return kind === "r" ? '다운로드 <b>' + nf(s.downs) + '</b>' : '조회 <b>' + nf(s.views) + '</b> · 시청자 수 <b>' + nf(s.viewers) + '</b> · 다운로드 <b>' + nf(s.downs) + '</b>'; }
    function thumbHtml(x, cl){ return x.thumb ? '<span class="' + cl + (x.rs ? " rs" : "") + '" style="background-image:url(\'' + esc(x.thumb) + '\')"></span>' : '<span class="' + cl + ' rs">상품연구</span>'; }
    function paintList(){
      var list = sorted(), g = null, html = "";
      if (wantKey && list.some(function(x){ return x.key === wantKey; })){ sel = wantKey; wantKey = ""; LS.set("sc-ana-key", sel); }   /* #87 사이트 [분석 보기] */
      if (list.length && !list.some(function(x){ return x.key === sel; })) sel = list[0].key;
      list.forEach(function(x){
        if (x.gid !== g){ g = x.gid; html += '<div class="al-g"><i style="background:' + colorOf(x) + '"></i>' + esc(x.group) + ' <span>' + list.filter(function(y){ return y.gid === g; }).length + '</span></div>'; }
        html += '<button type="button" class="al-i" data-ak="' + esc(x.key) + '"' + (x.key === sel ? ' aria-current="true"' : '') + '>' + thumbHtml(x, "al-th") + '<span class="k-col"><span class="tt">' + esc(x.title) + '</span><span class="mm">' + mm(x) + '</span></span></button>';
      });
      $("anaList").innerHTML = html || '<p class="k-note" style="padding:16px">' + (qs ? "‘" + esc(qs) + "’에 맞는 " + (kind === "r" ? "자료가" : "강의가") + " 없어요." : kind === "r" ? "아직 상품연구 자료가 없어요." : "아직 강의가 없어요.") + '</p>';
      if (lrL){ lrL = false; LRX($("anaList")); }
      $("anaPick").innerHTML = list.map(function(x){ return '<option value="' + esc(x.key) + '"' + (x.key === sel ? " selected" : "") + '>' + esc(x.group + " · " + x.title) + '</option>'; }).join("");
      document.querySelectorAll("#anaKind [data-kind]").forEach(function(b){ b.setAttribute("aria-selected", b.dataset.kind === kind ? "true" : "false"); });
      $("anaSort").options[1].textContent = kind === "r" ? "다운로드 많은순" : "조회 많은순";
      $("anaSort").options[2].textContent = kind === "r" ? "받은 사람 많은순" : "시청자 수 많은순";
      paintMob();
    }
    /* ---- #78 휴대폰(980px 이하): 메뉴 칩 · ‹ 고른 강의 › · 고르기 시트 ---- */
    var chip = "", shQ = "", shSort = "new";
    function colorOf(x){ return SC.menuVar(kind === "r" ? "research" : x.gid); }   /* #110 */
    function byNew(arr){ return arr.slice().sort(function(a, b){ return a.go - b.go || (b.date > a.date ? 1 : b.date < a.date ? -1 : 0); }); }
    function groupsOf(all){ var seen = {}, out = []; byNew(all).forEach(function(x){ if (!seen[x.gid]){ seen[x.gid] = 1; out.push(x); } }); return out; }
    function short(t){ return String(t || "").replace(/^\[[^\]]*\]\s*/, ""); }
    function paintMob(){
      var all = items(), gs = groupsOf(all), c = cur();
      if (chip && !gs.some(function(g){ return g.gid === chip; })) chip = "";
      $("anaChips").innerHTML = '<button type="button" role="radio" class="am-chip" data-chip="" aria-checked="' + !chip + '">전체</button>' +
        gs.map(function(g){ return '<button type="button" role="radio" class="am-chip" data-chip="' + esc(g.gid) + '" aria-checked="' + (chip === g.gid) + '"><i style="background:' + colorOf(g) + '"></i>' + esc(g.group) + '</button>'; }).join("");
      if (!c){ $("anaCur").innerHTML = ""; return; }
      var peers = byNew(all.filter(function(x){ return x.gid === c.gid; })), i = peers.map(function(x){ return x.key; }).indexOf(c.key);
      var L = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>';
      $("anaCur").innerHTML =
        '<button type="button" class="am-nav rp" data-amgo="' + (i > 0 ? esc(peers[i - 1].key) : "") + '"' + (i > 0 ? "" : " disabled") + ' aria-label="이전 ' + (kind === "r" ? "자료" : "강의") + '">' + L + '</button>' +
        '<button type="button" class="am-card rp" data-amopen aria-haspopup="dialog" aria-label="' + esc((kind === "r" ? "자료 고르기 — 지금 " : "강의 고르기 — 지금 ") + c.title) + '">' + thumbHtml(c, "am-th") +
          '<span class="k-col"><span class="tt">' + esc(kind === "r" ? c.title : short(c.title)) + '</span><span class="sb"><i style="background:' + colorOf(c) + '"></i>' + esc(c.group) + ' · ' + (i + 1) + ' / ' + peers.length + '</span></span>' +
          '<svg class="dn" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>' +
        '<button type="button" class="am-nav rp" data-amgo="' + (i < peers.length - 1 ? esc(peers[i + 1].key) : "") + '"' + (i < peers.length - 1 ? "" : " disabled") + ' aria-label="다음 ' + (kind === "r" ? "자료" : "강의") + '">' + L.replace('M15 6l-6 6 6 6', 'M9 6l6 6-6 6') + '</button>';
      if (!$("anaSheet").hidden) paintSheet();
    }
    function paintSheet(){
      var t = shQ.replace(/\s+/g, "").toLowerCase(), key = kind === "r" ? "downs" : "views";
      var list = items().filter(function(x){ return (!chip || x.gid === chip) && (!t || x.title.replace(/\s+/g, "").toLowerCase().indexOf(t) >= 0); });
      list = shSort === "views" ? list.sort(function(a, b){ return a.go - b.go || st(b.key)[key] - st(a.key)[key] || (b.date > a.date ? 1 : -1); }) : byNew(list);
      $("anaShT").textContent = kind === "r" ? "자료 고르기" : "강의 고르기";
      $("anaShQ").placeholder = kind === "r" ? "자료 제목 찾기" : "강의 제목 찾기";
      var sb = document.querySelectorAll("#anaShSort [data-ss]"); sb[1].textContent = kind === "r" ? "다운로드 많은순" : "조회 많은순";
      sb.forEach(function(b){ b.setAttribute("aria-checked", b.dataset.ss === shSort ? "true" : "false"); });
      var g = null, html = "";
      list.forEach(function(x){
        if (x.gid !== g){ g = x.gid; html += '<div class="am-g"><i style="background:' + colorOf(x) + '"></i>' + esc(x.group) + ' <span>' + list.filter(function(y){ return y.gid === g; }).length + '</span></div>'; }
        var s1 = st(x.key), on = x.key === sel;
        html += '<button type="button" class="am-row" data-ak="' + esc(x.key) + '"' + (on ? ' aria-current="true"' : '') + '>' + thumbHtml(x, "am-th") +
          '<span class="k-col"><span class="tt">' + esc(kind === "r" ? x.title : short(x.title)) + '</span><span class="mm">' +
          (!stats && !noGate() ? '<span class="sk" style="width:150px;height:10px;display:inline-block"></span>' : kind === "r" ? '다운로드 ' + nf(s1.downs) : '조회 ' + nf(s1.views) + ' · 시청자 ' + nf(s1.viewers) + ' · 다운로드 ' + nf(s1.downs)) + '</span></span>' +
          (on ? '<svg class="ck" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : '') + '</button>';
      });
      $("anaShList").innerHTML = html || '<p class="k-note" style="padding:16px 4px">' + (shQ ? "‘" + esc(shQ) + "’에 맞는 " + (kind === "r" ? "자료가" : "강의가") + " 없어요." : "아직 없어요.") + '</p>';
    }
    var shOpener = null;
    function openSheet(){
      shOpener = document.activeElement; $("anaSheet").hidden = false; document.body.classList.add("sheet-open"); paintSheet();
      var on = $("anaShList").querySelector('[aria-current="true"]'); if (on) on.scrollIntoView({ block:"center" });
      setTimeout(function(){ var x = $("anaSheet").querySelector(".am-h .x"); if (x) x.focus({ preventScroll:true }); }, 30);
    }
    function closeSheet(){ if ($("anaSheet").hidden) return; $("anaSheet").hidden = true; document.body.classList.remove("sheet-open"); if (shOpener && shOpener.focus) try { shOpener.focus({ preventScroll:true }); } catch (er) {} }
    function range(){
      if (period === "today") return [kstDay(0), kstDay(0)];
      if (period === "7") return [kstDay(6), kstDay(0)];
      if (period === "month") return [kstDay(0).slice(0, 8) + "01", kstDay(0)];
      if (period === "pick") return [from, to];
      return ["", ""];
    }
    function cur(){ return items().filter(function(x){ return x.key === sel; })[0] || null; }
    function filt(rows){
      var o = fOrg.replace(/\s+/g, "").toLowerCase(), w = fWho.replace(/\s+/g, "").toLowerCase();
      return rows.filter(function(p){ return (!o || String(p.org).replace(/\s+/g, "").toLowerCase().indexOf(o) >= 0) && (!w || (p.name + p.sabun).replace(/\s+/g, "").toLowerCase().indexOf(w) >= 0); });
    }
    function head(x){
      return '<div class="ar-h">' + thumbHtml(x, "ar-th") + '<div class="k-col"><span class="k-row k-g8"><span class="k-pill ac s"><i class="mcd" style="background:' + colorOf(x) + '"></i>' + esc(x.rs ? "상품연구 · " + x.group : x.group) + '</span><span class="am3">' + x.meta.map(function(c){ return '<span><i>' + esc(c[0]) + '</i><b>' + esc(c[1]) + '</b></span>'; }).join("") + '</span></span><h1 class="k-h1">' + esc(x.title) + '</h1>' +
        '<a class="lnk" href="' + esc(x.link) + '" target="_blank" rel="noopener">사이트에서 보기 ' + PI.ext + '</a></div></div>';
    }
    function tools(){
      var P = [["all", "전체"], ["today", "오늘"], ["7", "최근 7일"], ["month", "이번 달"], ["pick", PI.cal + "날짜 설정"]];
      return '<div class="tools2"><div class="chips" role="radiogroup" aria-label="기간">' + P.map(function(p){ return '<button type="button" class="chip" role="radio" data-per="' + p[0] + '" aria-checked="' + (period === p[0]) + '">' + p[1] + '</button>'; }).join("") + '</div>' +
        '<span class="dates"' + (period === "pick" ? "" : " hidden") + '><input type="date" class="k-in" id="anaFrom" value="' + esc(from) + '" aria-label="시작 날짜"><span class="t2">~</span><input type="date" class="k-in" id="anaTo" value="' + esc(to) + '" aria-label="끝 날짜"></span>' +
        '<label class="srch">' + PI.search + '<input class="k-in" id="anaOrg" type="search" placeholder="소속 검색" value="' + esc(fOrg) + '" aria-label="소속 검색"></label>' +
        '<label class="srch">' + PI.search + '<input class="k-in" id="anaWho" type="search" placeholder="이름 · 사번 검색" value="' + esc(fWho) + '" aria-label="이름 · 사번 검색"></label>' +
        '<button type="button" class="k-btn k-btn3 sm rp" id="anaXls">' + PI.dl + '엑셀로 받기</button></div>';
    }
    function sumHtml(x, d){
      if (x.rs) return '<div class="sum"><div class="tile"><span class="k">다운로드 수</span><span class="v">' + nf(d.downs) + '<small>번</small></span><span class="d">같은 사람이 여러 번 받아도 올라요</span></div>' +
        '<div class="tile hi"><span class="k">받은 사람</span><span class="v">' + nf(d.downers) + '<small>명</small></span><span class="d">중복 없이</span></div>' +
        '<div class="tile"><span class="k">자료</span><span class="v">' + nf(x.files.length) + '<small>개</small></span></div>' +
        '<div class="tile"><span class="k">기록 시작</span><span class="v s">' + esc(fmtAt(logStart, "full").slice(0, 10)) + '</span></div></div>';
      return '<div class="sum"><div class="tile"><span class="k">총 조회</span><span class="v">' + nf(d.total) + '</span><span class="d">같은 사람이 여러 번 봐도 올라요</span></div>' +
        '<div class="tile hi"><span class="k">시청자 수</span><span class="v">' + nf(d.viewers.length) + '<small>명</small></span><span class="d">이 영상을 본 회원 수</span></div>' +
        '<div class="tile hi"><span class="k">다운로드 수</span><span class="v">' + nf(d.downs) + '<small>번</small></span><span class="d">이 영상의 모든 자료의 다운로드 수예요</span></div>' +
        '<div class="tile fl"><span class="k"><span class="f1">첫 · </span>마지막 시청</span><span class="v s">' + (d.first ? '<span class="f1">' + esc(relAt(d.first)) + '<br></span>' + esc(relAt(d.last)) : '—') + '</span></div></div>';
    }
    function nameBtn(p){ return '<button type="button" class="nm" data-who="' + esc(p.sabun) + '">' + esc(p.name || "(이름 없음)") + '</button>'; }
    var AGET = { name: function(p){ return p.name || ""; }, sabun: function(p){ return p.sabun || ""; }, org: function(p){ return p.org || ""; },
      n: function(p){ return p.n || 0; }, first: function(p){ return atN(p.first || ""); }, last: function(p){ return atN(p.last || ""); } };
    TS.on.av = function(){ page = 1; paintMain(); };
    TS.on.ad = function(){ paintMain(); };
    function viewTbl(d){
      if (!TS.st.av) TS.st.av = { k: "last", d: "desc" };
      var rows = TS.sort(filt(d.viewers), "av", AGET), size = 50, pg = Math.min(page, Math.max(1, Math.ceil(rows.length / size)));
      if (!rows.length) return '<div class="tbl">' + emptyHtml("search", fOrg || fWho ? "조건에 맞는 사람이 없어요." : "이 기간에는 시청자가 없어요.", fOrg || fWho ? "소속이나 이름을 바꿔 보세요." : "기간을 바꿔 보세요.") + '</div>';
      return '<div class="tbl cards"><div class="tr th g-view">' + TS.th("av", "name", "이름") + TS.th("av", "sabun", "사번") + TS.th("av", "org", "소속") + TS.th("av", "n", "시청 수", { r:1, d:"desc" }) +
        TS.th("av", "first", "첫 시청", { d:"desc" }) + TS.th("av", "last", "마지막 시청", { d:"desc" }) + '</div>' +
        rows.slice((pg - 1) * size, pg * size).map(function(p){ return '<div class="tr g-view">' + nameBtn(p) + '<span class="t2">' + esc(p.sabun) + '</span><span class="el t2" title="' + esc(p.org) + '">' + esc(org2(p.org) || "—") + '</span><span class="r" data-k="시청 수">' + nf(p.n) + '</span><span class="t2" data-k="첫 시청">' + esc(relAt(p.first)) + '</span><span data-k="마지막 시청">' + esc(relAt(p.last)) + '</span></div>'; }).join("") +
        '<div class="tf"><span>' + nf((pg - 1) * size + 1) + '–' + nf(Math.min(pg * size, rows.length)) + ' / <b>' + nf(rows.length) + '</b>명 · 이름을 누르면 회원 상세</span>' + pager(pg, rows.length, size, "data-apg") + '</div></div>';
    }
    function downTbl(x, d){
      var keys = x.files.map(function(f){ return { k: fileKey(f), f: f }; }), seen = {};
      keys.forEach(function(o){ seen[o.k] = 1; });
      Object.keys(d.files || {}).forEach(function(k){ if (!seen[k]) keys.push({ k:k, f:{ name:"지금은 없는 자료", type:"" } }); });
      if (!keys.length) return '<div class="tbl">' + emptyHtml("files", "자료가 없어요.", "") + '</div>';
      return '<div class="fgs">' + keys.map(function(o){
        if (!TS.st.ad) TS.st.ad = { k: "first", d: "desc" };
        var ppl = TS.sort(filt((d.files || {})[o.k] || []), "ad", AGET), op = !!openF[o.k];
        return '<div class="fg' + (op ? " open" : "") + '"><button type="button" class="fg-h" data-fg="' + esc(o.k) + '" aria-expanded="' + op + '">' + ftHtml(o.f.type) + '<span class="nm">' + esc(o.f.name || "(이름 없음)") + '</span><span class="cnt">다운로드 <b>' + nf(ppl.reduce(function(n, p){ return n + (p.n || 0); }, 0)) + '</b>번 · 받은 사람 <b>' + nf(ppl.length) + '</b>명</span><span class="chev">' + PI.sort + '</span></button>' +
          (op ? (ppl.length ? '<div class="tbl-x"><div class="tr th g-down">' + TS.th("ad", "name", "이름") + TS.th("ad", "sabun", "사번") + TS.th("ad", "org", "소속") + TS.th("ad", "n", "다운로드 수", { r:1, d:"desc" }) + TS.th("ad", "first", "첫 다운로드", { d:"desc" }) + '</div>' +
            ppl.map(function(p){ return '<div class="tr g-down">' + nameBtn(p) + '<span class="t2">' + esc(p.sabun) + '</span><span class="el t2" title="' + esc(p.org) + '">' + esc(org2(p.org) || "—") + '</span><span class="r">' + nf(p.n) + '</span><span class="t2">' + esc(relAt(p.first)) + '</span></div>'; }).join("") + '</div>'
            : '<p class="k-note" style="padding:0 18px 16px 64px">' + (fOrg || fWho ? "조건에 맞는 사람이 없어요." : "이 기간에 받은 사람이 없어요.") + '</p>') : '') + '</div>';
      }).join("") + '</div>';
    }
    function paintMain(){
      var x = cur(), box = $("anaMain");
      if (!x){ box.innerHTML = emptyHtml("views", kind === "r" ? "아직 상품연구 자료가 없어요." : "아직 강의가 없어요.", ""); return; }
      if (noGate()){ box.innerHTML = head(x) + NOLOGIN; return; }
      if (!logStart && stats){ box.innerHTML = head(x) + '<div class="tbl">' + emptyHtml("log", "아직 기록이 없어요.", "사이트에 사번 로그인이 붙으면 누가 보고 받았는지 여기에 쌓여요.") + '</div>' + note(x); return; }
      if (x.rs) tab = "down";
      var d = det && det.key === x.key ? det : null;
      var top = head(x) + tools();
      if (!d){ box.innerHTML = top + '<div class="sum">' + [0, 1, 2, 3].map(function(){ return '<div class="tile"><span class="sk" style="width:60%"></span><span class="sk" style="height:26px;width:40%"></span></div>'; }).join("") + '</div><div class="tbl">' + skelRows("g-view", 6, 6) + ldHtml("숫자 세는 중…", "누가 봤는지 하나하나 세고 있어요") + '</div>'; return; }
      var none = !d.total && !d.downs && (period !== "all");
      SC.paint(box, top + sumHtml(x, d) +
        (x.rs ? '' : '<div class="ut" role="tablist"><button type="button" role="tab" data-ut="view" aria-selected="' + (tab === "view") + '">' + PI.views + '시청자 수<b>' + nf(d.viewers.length) + '</b></button><button type="button" role="tab" data-ut="down" aria-selected="' + (tab === "down") + '">' + PI.files + '자료 다운로드<b>' + nf(d.downs) + '</b></button></div>') +
        (none ? '<div class="tbl">' + emptyHtml("cal", "이 기간에는 기록이 없어요.", "기간을 바꿔 보세요.") + '</div>' : tab === "view" ? viewTbl(d) : downTbl(x, d)) + note(x));   /* 한글을 치는 중이면 검색칸은 그대로 */
      if (lrM){ lrM = false; lrT = false; LRX(box); }
      else if (lrT){ lrT = false; var tb = box.querySelector(".ut"); LRX(tb && tb.nextElementSibling); }
    }
    function note(x){ return '<p class="k-note">' + (x.rs ? "'받은 것'은 자료 받기 페이지에서 [받기]를 누른 것 기준이에요." : "'본 것'은 강의 페이지를 연 것 기준이에요(영상을 끝까지 봤는지는 알 수 없어요).") + ' 관리자는 카운트되지 않아요.</p>'; }
    var detCache = {};
    function loadDetail(){
      var x = cur(); if (!x || noGate() || !logStart) return paintMain();
      var my = ++seq, r = range(), ck = x.key + "|" + r[0] + "|" + r[1], hit = detCache[ck];
      /* 11-12 속도: 한 번 본 콘텐츠 · 기간은 바로 그리고, 1분 지났으면 뒤에서 새로 */
      det = hit ? hit.d : null; page = 1; paintMain();
      if (hit && Date.now() - hit.at < 60000) return;
      gateFetch({ action:"contentDetail", sid: adminSes.sid, key: x.key, from: r[0], to: r[1] }).then(function(d){
        if (my !== seq) return; if (!d.ok) throw new Error(d.error); detCache[ck] = { d: d, at: Date.now() }; det = d; if (!hit) page = 1; paintMain();
      }).catch(function(){ if (my !== seq || hit) return; $("anaMain").innerHTML = head(x) + LOADERR; });
    }
    function show(){
      lrL = lrM = true;
      paintList(); paintMain();
      if (noGate()) return;
      if (stats && Date.now() - statsAt < 60000){ loadDetail(); return; }
      var my = ++sseq;
      gateFetch({ action:"contentStats", sid: adminSes.sid }).then(function(r){
        if (my !== sseq || !r.ok) return; stats = r.stats || {}; logStart = r.logStart || ""; statsAt = Date.now(); paintList(); loadDetail();
      }).catch(function(){ if (my !== sseq) return; $("anaMain").innerHTML = LOADERR; });
    }
    /* #102 당겨서 새로고침: 숫자 · 지금 고른 콘텐츠 상세만 다시 */
    function refresh(){
      if (noGate()) return Promise.resolve();
      detCache = {}; var my = ++sseq;
      return gateFetch({ action:"contentStats", sid: adminSes.sid }).then(function(r){
        if (!r.ok) throw new Error(r.error); if (my !== sseq) return;
        stats = r.stats || {}; logStart = r.logStart || ""; statsAt = Date.now(); paintList(); loadDetail();
      });
    }
    function pick(k){ if (k === sel) return; lrM = true; sel = k; LS.set("sc-ana-key", k); openF = {}; tab = "view"; paintList(); loadDetail(); if (window.innerWidth > 980) window.scrollTo(0, 0); }
    function exportCsv(){
      var x = cur(); if (!x || !det) return;
      var name = x.title.replace(/[\\/:*?"<>|]/g, "").slice(0, 40), rows;
      if (tab === "view") rows = [["이름", "사번", "소속", "시청 수", "첫 시청", "마지막 시청"]].concat(filt(det.viewers).map(function(p){ return [p.name, p.sabun, p.org, p.n, fmtAt(p.first, "full"), fmtAt(p.last, "full")]; }));
      else {
        rows = [["자료", "이름", "사번", "소속", "다운로드 수", "첫 다운로드"]];
        Object.keys(det.files || {}).forEach(function(k){ var f = x.files.filter(function(f){ return fileKey(f) === k; })[0]; filt(det.files[k]).forEach(function(p){ rows.push([f ? f.name : "지금은 없는 자료", p.name, p.sabun, p.org, p.n, fmtAt(p.first, "full")]); }); });
      }
      csvDownload("분석_" + name + "_" + (tab === "view" ? "시청자" : "자료다운로드") + ".csv", rows);
    }
    var tT = null;
    $("anaKind").addEventListener("click", function(e){ var b = e.target.closest("[data-kind]"); if (!b || b.dataset.kind === kind) return; kind = b.dataset.kind; LS.set("sc-ana-kind", kind); sel = ""; chip = ""; shQ = ""; $("anaShQ").value = ""; openF = {}; tab = kind === "r" ? "down" : "view"; lrL = lrM = true; paintList(); LS.set("sc-ana-key", sel); loadDetail(); });
    $("anaQ").addEventListener("input", function(){ var v = this.value.trim(); clearTimeout(tT); tT = setTimeout(function(){ qs = v; paintList(); }, 150); });
    $("anaSort").addEventListener("change", function(){ var sv = this; sort = sv.value; flipSort($("anaList"), ".al-i", function(e){ return e.dataset.ak; }, paintList, sv); });
    $("anaList").addEventListener("click", function(e){ var b = e.target.closest("[data-ak]"); if (b) pick(b.dataset.ak); });
    $("anaPick").addEventListener("change", function(){ pick(this.value); });
    $("anaChips").addEventListener("click", function(e){
      var b = e.target.closest("[data-chip]"); if (!b) return; chip = b.dataset.chip;
      var c = cur(); if (chip && (!c || c.gid !== chip)){ var f = byNew(items().filter(function(x){ return x.gid === chip; }))[0]; if (f){ pick(f.key); return; } }
      paintMob(); LRX($("anaCur"));   /* #105 메뉴 칩 바꿀 때 */
    });
    $("anaCur").addEventListener("click", function(e){
      var g = e.target.closest("[data-amgo]"); if (g){ if (g.dataset.amgo) pick(g.dataset.amgo); return; }
      if (e.target.closest("[data-amopen]")) openSheet();
    });
    $("anaSheet").addEventListener("click", function(e){
      if (e.target.closest("[data-amx]")){ closeSheet(); return; }
      var r = e.target.closest("[data-ak]"); if (r){ closeSheet(); pick(r.dataset.ak); return; }
      var ss = e.target.closest("[data-ss]"); if (ss){ shSort = ss.dataset.ss; flipSort($("anaSheet"), ".am-row", function(e){ return e.dataset.ak; }, paintSheet, null); }
    });
    var shT = null;
    $("anaShQ").addEventListener("input", function(){ var v = this.value.trim(); clearTimeout(shT); shT = setTimeout(function(){ shQ = v; paintSheet(); }, 120); });
    document.addEventListener("keydown", function(e){ if (e.key === "Escape" && !$("anaSheet").hidden) closeSheet(); });
    window.addEventListener("resize", function(){ if (window.innerWidth > 980) closeSheet(); });
    window.addEventListener("hashchange", closeSheet);
    var mT = null;
    $("anaMain").addEventListener("click", function(e){
      var c = e.target.closest("[data-per]"); if (c){ period = c.dataset.per; if (period === "pick" && !from){ from = kstDay(29); to = kstDay(0); } loadDetail(); return; }
      var u = e.target.closest("[data-ut]"); if (u){ if (u.dataset.ut !== tab) lrT = true; tab = u.dataset.ut; page = 1; paintMain(); return; }
      var g = e.target.closest("[data-fg]"); if (g){ var k = g.getAttribute("data-fg"); openF[k] = !openF[k]; paintMain(); return; }
      var p = e.target.closest("[data-apg]"); if (p && !p.disabled){ page = Number(p.getAttribute("data-apg")); paintMain(); return; }
      var w = e.target.closest("[data-who]"); if (w){ Members.open(w.getAttribute("data-who")); return; }
      if (e.target.closest("#anaXls")) exportCsv();
    });
    $("anaMain").addEventListener("change", function(e){ if (e.target.id === "anaFrom" || e.target.id === "anaTo"){ from = $("anaFrom").value; to = $("anaTo").value; if (from && to && from > to){ var t = from; from = to; to = t; } loadDetail(); } });
    $("anaMain").addEventListener("input", function(e){
      if (e.target.id !== "anaOrg" && e.target.id !== "anaWho") return;
      var id = e.target.id, pos = e.target.selectionStart; clearTimeout(mT);
      mT = setTimeout(function(){ var el0 = $(id); if (!el0) return; fOrg = $("anaOrg").value; fWho = $("anaWho").value; page = 1; paintMain(); var el = $(id); if (el && el !== el0){ el.focus(); try { el.setSelectionRange(pos, pos); } catch(er){} } }, 200);   /* #500 · 12-23 조합 중에도 찾음 — 검색칸은 안 바뀜(SC.paint) */
    });
    var wantKey = "";
    function want(k){ kind = /^r:/.test(k) ? "r" : "v"; LS.set("sc-ana-kind", kind); sel = k; wantKey = k; LS.set("sc-ana-key", k); chip = ""; openF = {}; tab = kind === "r" ? "down" : "view"; }
    return { refresh: refresh, show: show, want: want, reset: function(){ stats = null; det = null; logStart = ""; } };
  })();

  SC.ripple(); SC.fab();
  /* #299 (980px 넘는 화면 · 편집 칸 열림) ① 편집 칸 top = min(맨 위 바 + 16, 화면 높이 − 칸 높이 − 16) — 칸이 화면보다 길면 맨 아래 줄이 화면 아래 16px에 닿은 채 따라옴.
     ③ 맨 위로/아래로 버튼 = #301 [강의 삭제] 바로 오른쪽(편집 칸이 닫히면 원래 자리) */
  (function(){
    var wrap = $("edWrap"), list = $("listLr"), raf = 0;
    function pin(){
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function(){
        var fab = document.querySelector(".fab"), on = wide.matches && !wrap.hidden && wrap.offsetHeight > 0;
        if (!on){ wrap.style.top = ""; if (fab){ fab.style.left = fab.style.right = fab.style.bottom = ""; } return; }
        var bar = document.querySelector(".abar"), bh = bar ? bar.getBoundingClientRect().height : 60;
        /* #463 ② 편집 칸 = 맨 위 바 아래 24에 붙음 · 높이 = 화면 − 바 − 48(안에서 스크롤) — 목록을 내려 둔 채 눌러도 편집 칸이 바로 보이고, 편집 칸 내용이 바뀌어도 페이지 길이가 안 바뀜 */
        wrap.style.top = Math.round(bh + 24) + "px"; if ($("app").style.getPropertyValue("--stkTop") !== Math.round(bh) + "px"){ $("app").style.setProperty("--stkTop", Math.round(bh) + "px"); stkWatch(); }   /* #472 묶음도 같은 높이(바 아래 24) */ wrap.style.setProperty("--edmax", Math.max(320, Math.round(innerHeight - bh - 48)) + "px");
        /* #301 (#300 취소) 버튼 = [강의 삭제] 바로 오른쪽 8px, 아래 끝을 강의 삭제 아래 끝에 맞춤(강의 삭제가 아직 화면 밑이면 화면 아래 20px) */
        var del = wrap.querySelector('[data-act="del"]');
        if (fab && del && del.offsetWidth){ var r = del.getBoundingClientRect();
          fab.style.left = Math.round(r.right + 8) + "px"; fab.style.right = "auto"; fab.style.bottom = Math.round(Math.max(20, innerHeight - r.bottom)) + "px"; }
        else if (fab){ fab.style.left = fab.style.right = fab.style.bottom = ""; }
      });
    }
    if (window.ResizeObserver){ var ro = new ResizeObserver(pin); ro.observe(wrap); if (list) ro.observe(list); }
    window.addEventListener("resize", pin);
    window.addEventListener("scroll", function(){ if (!wrap.hidden) pin(); }, { passive: true });
    if (wide.addEventListener) wide.addEventListener("change", pin);
    new MutationObserver(pin).observe(wrap, { attributes: true, attributeFilter: ["hidden"] });
    pin();
  })();
  function boot(){
    var fa = fetchAuth().then(function(a){ authInfo = a; return a; });
    if (Auth.quick()) return;                     /* 11-12: 저장된 로그인이면 아무것도 기다리지 않고 바로 */
    fa.then(function(a){
      Auth.boot(function(){                       /* 창구가 없거나 아직 토큰을 옮기기 전: 예전 방식 */
        if (token) enterApp();
        else if (a) showGate("login");
        else showGate("first");
      });
    });
  }
  /* ---------- #102 휴대폰 · 태블릿: 맨 위에서 아래로 당겨 새로고침(지금 칸의 목록 · 숫자 · 반영 상태만 다시) ---------- */
  (function(){
    var MQ = window.matchMedia ? matchMedia("(max-width:980px), (pointer:coarse)") : null, B = document.body, H = document.documentElement;
    var ind = document.createElement("div"), msg = document.createElement("div");
    ind.className = "aptr"; ind.setAttribute("aria-hidden", "true");
    ind.innerHTML = '<div class="aptr-in"><span class="aptr-c"><span class="aptr-r"></span><svg class="aptr-a" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M6 13l6 6 6-6"/></svg>' + IC_SPIN.replace('class="spin"', 'class="aptr-s"') + '</span><span class="aptr-t">당겨서 새로고침</span></div>';
    msg.className = "aptr-msg"; msg.setAttribute("role", "status"); msg.setAttribute("aria-live", "polite");
    B.appendChild(ind); B.appendChild(msg);
    var y0 = null, x0 = 0, on = false, pull = 0, busy = false, READY = 76, REST = 60, msgT = null;
    function blocked(){
      var v = B.dataset.view;
      if (!B.classList.contains("authed") || !$("modal").hidden || B.classList.contains("sheet-open") || B.classList.contains("modal-open")) return true;
      if (document.querySelector(".fpop, #anaSheet:not([hidden]), .mm-open")) return true;
      if (v === "courses" && (touched() || saving || !$("edWrap").hidden)) return true;       /* 편집 칸이 열려 있거나 저장 안 한 변경 */
      if (v === "members" && !$("memDet").hidden && $("memDet").classList.contains("drw")) return true;
      return false;
    }
    function can(){ return !busy && (!MQ || MQ.matches) && (window.scrollY || H.scrollTop) <= 0 && !blocked(); }
    function set(px, anim){
      pull = px; H.classList.toggle("aptr-anim", !!anim);
      H.style.setProperty("--aptr", (REDUCE ? 0 : px) + "px");
      ind.style.setProperty("--ph", Math.max(px, REDUCE && px ? REST : 0) + "px");   /* #575 높이 대신 translate(admin.css .aptr) */
      ind.style.setProperty("--p", Math.min(1, px / READY).toFixed(3));
      H.classList.toggle("aptr-on", px > 0 || busy);
    }
    function state(st, txt){ ind.className = "aptr" + (st ? " " + st : ""); ind.querySelector(".aptr-t").textContent = txt; }
    function say(t, ok){
      clearTimeout(msgT); msg.innerHTML = (ok ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : '') + '<span>' + t + '</span>';
      msg.classList.toggle("bad", !ok); msg.classList.add("on"); msgT = setTimeout(function(){ msg.classList.remove("on"); }, ok ? 1600 : 2600);
    }
    function refresh(){
      var v = B.dataset.view, jobs = [];
      try { Deploy.start(); } catch(e){}
      if (v === "courses"){ CST.at = 0; cstLoad(); jobs.push(Promise.resolve(load())); }
      else if (v === "analytics") jobs.push(Ana.refresh());
      else if (v === "members") jobs.push(Members.refresh());
      else { jobs.push(Promise.resolve(Gate.load())); if (document.querySelector('#setMain [data-page="admins"]:not([hidden]), #setMain [data-page="keys"]:not([hidden])')) Auth.listAdmins(); }
      return Promise.all(jobs);
    }
    document.addEventListener("touchstart", function(e){ y0 = null; if (e.touches.length !== 1 || !can()) return; y0 = e.touches[0].clientY; x0 = e.touches[0].clientX; on = false; }, { passive:true });
    document.addEventListener("touchmove", function(e){
      if (y0 == null) return;
      var dy = e.touches[0].clientY - y0, dx = e.touches[0].clientX - x0;
      if (!on){
        if (dy < 8 && Math.abs(dx) < 8) return;
        if (dy < 8 || Math.abs(dx) > dy || (window.scrollY || H.scrollTop) > 0 || e.target.closest(".scrollx, .tbl-x, .chips, input, textarea, select")){ y0 = null; return; }
        on = true; y0 += 8; dy -= 8;
      }
      if (e.cancelable) e.preventDefault();
      var px = Math.min(84, Math.max(0, dy * 0.5)); set(px, false);
      if (px >= READY) state("ready", "놓으면 새로고침"); else state("", "당겨서 새로고침");
    }, { passive:false });
    function end(){
      if (y0 == null) return; y0 = null; if (!on) return; on = false;
      if (pull < READY){ set(0, true); return; }
      busy = true; state("busy", "새로고침 중…"); set(REST, true);
      var t0 = Date.now();
      refresh().then(function(){ return true; }, function(){ return false; }).then(function(ok){
        setTimeout(function(){ busy = false; set(0, true); setTimeout(function(){ state("", "당겨서 새로고침"); }, 320); say(ok ? "새로고침 완료" : "새로 고치지 못했어요 · 다시 당겨 주세요", ok); }, Math.max(0, 600 - (Date.now() - t0)));
      });
    }
    document.addEventListener("touchend", end, { passive:true });
    document.addEventListener("touchcancel", end, { passive:true });
  })();
  Route.apply();
  boot();
})();
