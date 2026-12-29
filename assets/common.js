/* 교육 자료실 공통 함수 (홈·영상 페이지·어드민에서 같이 사용) */
(function (w) {
  var SC = {};

  SC.esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  /* 유튜브 주소 → 영상 ID */
  SC.ytId = function (u) {
    if (!u) return "";
    u = String(u).trim();
    if (/^[\w-]{11}$/.test(u)) return u;
    var m = u.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/);
    return m ? m[1] : "";
  };

  /* 11-24 썸네일 버전(tv): 유튜브 스튜디오에서 썸네일을 바꾼 뒤 관리자 [다시 가져오기]를 누르면 tv가 바뀌어 주소 끝 ?v=가 달라짐
     → 브라우저 · 카톡 · 유튜브 그림 서버가 예전 그림을 그대로 쓰지 않고 새 그림을 받음 */
  SC.tvq = function (tv) { return tv ? "?v=" + encodeURIComponent(tv) : ""; };
  SC.thumb = function (id, hi, tv) {
    return "https://i.ytimg.com/vi/" + id + "/" + (hi ? "maxresdefault" : "hqdefault") + ".jpg" + SC.tvq(tv);
  };

  /* 썸네일 이미지 태그 — 칸 크기에 맞는 화질만 받음(11-11 속도: 늘 1280px 고화질을 받던 것 → 휴대폰·PC 칸에 맞게 640/480px).
     고화질이 없는 영상이면 일반 화질로 */
  var THUMB_SIZES = "(max-width:560px) 52vw, (max-width:980px) 34vw, 420px";
  SC.thumbImg = function (id, eager, sizes, tv) {
    var b = "https://i.ytimg.com/vi/" + id + "/", q = SC.tvq(tv);
    return '<img src="' + b + 'hqdefault.jpg' + q + '" srcset="' + b + 'hqdefault.jpg' + q + ' 480w, ' + b + 'sddefault.jpg' + q + ' 640w, ' + b + 'maxresdefault.jpg' + q + ' 1280w" sizes="' + (sizes || THUMB_SIZES) + '" alt="" ' +
      (eager ? 'fetchpriority="high" ' : 'loading="lazy" decoding="async" ') +
      'onerror="this.onerror=null;this.removeAttribute(\'srcset\');this.src=\'' + b + 'hqdefault.jpg' + q + '\'">';
  };

  /* 구글드라이브 공유 링크 → 바로 다운로드 주소 */
  /* 자료 하나를 가리키는 짧은 키 (기록 · 받은 사람 수): 드라이브 파일 ID, 없으면 링크의 해시 — 관리자 기록과 같은 규칙 */
  SC.fileKey = function (f) {
    var id = SC.driveId(f.link); if (id) return id;
    var h = 5381, s = String(f.link || ""); for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
    return "u" + h.toString(36);
  };
  SC.driveId = function (link) {
    link = String(link || "").trim();
    var m = link.match(/\/d\/([\w-]{20,})/) || link.match(/[?&]id=([\w-]{20,})/);
    if (m) return m[1];
    return /^[\w-]{25,}$/.test(link) ? link : "";
  };
  /* #304 상품연구 드라이브 폴더: 자료 한 줄이 { type:"folder", name, link, size, at, items:[파일…(off = 자료실에서 뺌)], subs:[{ name, link, on, items }] }.
     자료실에 보이는 파일 = 뺀 것 빼고 + 켠 안쪽 폴더의 파일. 폴더 안이 비면 자료실에 그 폴더는 안 보임 */
  SC.isFolder = function (f) { return !!f && f.type === "folder"; };
  SC.isFolderLink = function (l) { return /drive\.google\.com\/drive\/(u\/\d+\/)?folders\//.test(String(l || "")); };
  SC.folderFiles = function (f) {
    if (!SC.isFolder(f)) return [];
    var on = function (x) { return !x.off; }, out = (f.items || []).filter(on);
    (f.subs || []).forEach(function (s) { if (s.on) out = out.concat((s.items || []).filter(on)); });
    return out;
  };
  SC.flatFiles = function (files) { var out = []; (files || []).forEach(function (f) { if (SC.isFolder(f)) out = out.concat(SC.folderFiles(f)); else out.push(f); }); return out; };
  SC.download = function (link, type) {
    link = String(link || "").trim();
    if (!link) return { url: "", kind: "" };
    var id = SC.driveId(link);
    if (/drive\.google\.com\/drive\/(u\/\d+\/)?folders\//.test(link)) return { url: "", kind: "folder" };
    if (id && /docs\.google\.com\/document/.test(link))
      return { url: "https://docs.google.com/document/d/" + id + "/export?format=" + (type === "docx" ? "docx" : "pdf"), kind: "gdoc" };
    if (id && /docs\.google\.com\/spreadsheets/.test(link))
      return { url: "https://docs.google.com/spreadsheets/d/" + id + "/export?format=" + (type === "pdf" ? "pdf" : "xlsx"), kind: "gsheet" };
    if (id && /docs\.google\.com\/presentation/.test(link))
      return { url: "https://docs.google.com/presentation/d/" + id + "/export/" + (type === "pdf" ? "pdf" : "pptx"), kind: "gslide" };
    if (id) return { url: "https://drive.usercontent.google.com/download?id=" + id + "&export=download&confirm=t", kind: "drive" };
    if (/^https?:\/\//.test(link)) return { url: link, kind: "other" };
    return { url: "", kind: "bad" };
  };

  /* 파일 이름 끝 확장자로 종류 판단 */
  SC.splitName = function (raw) {
    raw = String(raw || "").trim();
    var m = raw.match(/^(.*?)\.(pdf|xlsx|xls|pptx|ppt|docx|doc|hwp|hwpx|zip|mp4)$/i);
    if (!m) return { name: raw, type: "" };
    var e = m[2].toLowerCase(), map = { xls: "xlsx", ppt: "pptx", doc: "docx", hwpx: "hwp" };
    return { name: m[1].trim(), type: map[e] || e };
  };
  SC.typeLabel = function (t) {
    return { pdf: "PDF", xlsx: "XLS", pptx: "PPT", docx: "DOC", hwp: "HWP", zip: "ZIP", mp4: "MP4" }[t] || "FILE";
  };

  SC.fmtDate = function (d) {
    var m = String(d || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
    return m ? m[1] + "." + m[2] + "." + m[3] : "";
  };
  SC.isNew = function (d) {
    var t = Date.parse(d);
    return !isNaN(t) && Date.now() - t < 14 * 864e5;
  };
  SC.today = function () {
    var d = new Date(), z = function (n) { return (n < 10 ? "0" : "") + n; };
    return d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate());
  };

  /* 설명 글: 줄바꿈 유지 + 주소는 링크로 */
  SC.richText = function (s) {
    return SC.esc(s).replace(/(https?:\/\/[^\s<]+)/g, function (u) {
      return '<a href="' + u + '" target="_blank" rel="noopener">' + u + "</a>";
    });
  };

  SC.inApp = function () {
    var ua = navigator.userAgent || "";
    if (/KAKAOTALK/i.test(ua)) return "kakao";
    if (/NAVER\(inapp|BAND\/|Instagram|FBAN|FBAV|Line\//i.test(ua)) return "other";
    return "";
  };

  SC.copy = function (text) {
    return new Promise(function (res, rej) {
      function legacy() {
        try {
          var ta = document.createElement("textarea");
          ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
          document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
          var ok = document.execCommand("copy"); ta.remove(); ok ? res() : rej();
        } catch (e) { rej(e); }
      }
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(res, legacy);
      else legacy();
    });
  };

  /* 12-21 카톡 미리보기가 꼭 나오게 — 공유 페이지(v/영상ID/ · research/…/)가 실제로 열리고 og:image가 있는지 미리 확인.
     있으면 주소?k=미리보기 지문: 카톡은 주소마다 미리보기를 오래 기억해서, 페이지가 생기기 전(저장 직후 1~2분)에 한 번 공유돼
     '미리보기 없음'으로 기억된 주소도 새 주소로 다시 읽게 함(제목 · 썸네일이 바뀌어도 지문이 바뀜).
     아직 없으면(방금 올려 페이지가 안 생김) fb = 홈 주소(?v=…) — 사이트 로고 그림 카드가 나옴. 15초 뒤 다시 확인 */
  var OGC = {};
  /* #500 [긴급] 검색칸 한글 자모 쪼개짐 — 조합(IME) 중 'input'마다 화면을 다시 그려 검색칸이 바뀌던 것.
     모든 검색칸(input[type=search])은 조합 중 'input'을 앱에 바로 넘기지 않고(값은 브라우저가 그대로), 잠깐(0.25초) 멈추면 한 번 · 조합이 끝나면 한 번 보냄.
     12-23 사용자 '받침 있는 이름을 치면 다른 곳을 눌러야 검색됨' — 한글은 마지막 글자가 다음 글자 · 바깥 누르기 전까지 계속 '조합 중'이라, 끝나기만 기다리면 마지막 글자가 빠졌음.
     검색칸까지 다시 그리는 화면은 SC.paint(상자, html) — 조합 중인 검색칸은 그대로 두고 둘레만 바꿈 */
  var IME = { on: false, el: null, t: 0 };
  function imeSearch(t) { return !!(t && t.tagName === "INPUT" && (t.type === "search" || t.hasAttribute("data-ime"))); }
  w.addEventListener("compositionstart", function (e) { if (imeSearch(e.target)) { IME.on = true; IME.el = e.target; } }, true);
  w.addEventListener("compositionend", function (e) {
    if (!imeSearch(e.target)) return; clearTimeout(IME.t); IME.on = false; var t = e.target; IME.el = null;
    setTimeout(function () { if (t.isConnected) { var ev; try { ev = new InputEvent("input", { bubbles: true, inputType: "insertCompositionText", data: e.data }); } catch (x) { ev = d0.createEvent("Event"); ev.initEvent("input", true, false); } ev.__imeEnd = 1; t.dispatchEvent(ev); } if (IME.q) { var q = IME.q; IME.q = null; q.forEach(function (f) { try { f(); } catch (x) {} }); } }, 0);
  }, true);
  w.addEventListener("input", function (e) { 
    if (!imeSearch(e.target) || !(e.isComposing || IME.on) || e.__imeEnd) return; e.stopImmediatePropagation(); var t = e.target; clearTimeout(IME.t);
    IME.t = setTimeout(function () { if (!IME.on || !t.isConnected) return; var ev = d0.createEvent("Event"); ev.initEvent("input", true, false); ev.__imeEnd = 1; t.dispatchEvent(ev); }, 250);
  }, true);
  w.addEventListener("blur", function (e) { if (IME.el && e.target === IME.el) { clearTimeout(IME.t); IME.on = false; IME.el = null; } }, true);
  var d0 = w.document;
  SC.imeBusy = function () { return IME.on && IME.el && IME.el.isConnected && d0.activeElement === IME.el; };
  /* box.innerHTML = html 과 같지만, 그 안의 검색칸에 한글을 치는 중이면 검색칸(과 그걸 담은 상자들)은 그대로 두고 나머지만 바꿈. true = 검색칸을 살림 */
  SC.paint = function (box, html) {
    var a = IME.el, id = a && a.id; if (!SC.imeBusy() || !id || !box.contains(a)) { box.innerHTML = html; return false; }
    var tm = d0.createElement(box.tagName); tm.innerHTML = html; var b = tm.querySelector("#" + id), pa = [], pb = [], n;
    for (n = a; n !== box; n = n.parentNode) pa.unshift(n); for (n = b; n && n !== tm; n = n.parentNode) pb.unshift(n);
    if (!b || pa.length !== pb.length) { box.innerHTML = html; return false; }
    var P = box, Q = tm;
    pa.forEach(function (o, i) {
      var m = pb[i], after = false, c, x; while (P.firstChild !== o) P.removeChild(P.firstChild); while (o.nextSibling) P.removeChild(o.nextSibling);
      for (c = Q.firstChild; c; c = x) { x = c.nextSibling; if (c === m) after = true; else P.insertBefore(c, after ? null : o); }
      if (o !== a) { Array.prototype.slice.call(o.attributes).forEach(function (t) { if (!m.hasAttribute(t.name)) o.removeAttribute(t.name); }); Array.prototype.forEach.call(m.attributes, function (t) { if (o.getAttribute(t.name) !== t.value) o.setAttribute(t.name, t.value); }); }
      P = o; Q = m;
    });
    return true;
  };
  SC.afterIme = function (f) { if (!SC.imeBusy()) return f(); (IME.q = IME.q || []).push(f); };

  SC.ogCheck = function (url) {
    var c = OGC[url];
    if (c && (c.p || c.k || Date.now() - c.t < 15000)) return c.p || Promise.resolve(c.k || "");
    var p = fetch(url + (url.indexOf("?") > -1 ? "&" : "?") + "ogc=" + Date.now(), { cache: "no-store" })
      .then(function (r) { return r.ok ? r.text() : ""; })
      .then(function (t) {
        function og(n) { var m = new RegExp('<meta property="og:' + n + '" content="([^"]*)"').exec(t); return m ? m[1] : ""; }
        var img = og("image"), k = "";
        if (img && og("url")) {
          var s = img + "|" + og("title") + "|" + og("description"), h = 5381;
          for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
          k = h.toString(36).slice(0, 6);
        }
        OGC[url] = { t: Date.now(), k: k }; return k;
      }, function () { OGC[url] = { t: Date.now(), k: "" }; return ""; });
    OGC[url] = { p: p };
    return p;
  };
  /* 확인이 끝났으면 바로(동기) 줄 주소, 아직이면 null */
  SC.shareUrl = function (url, fb) {
    var c = OGC[url];
    if (!c || c.p || (!c.k && Date.now() - c.t >= 15000)) return null;
    return c.k ? url + (url.indexOf("?") > -1 ? "&" : "?") + "k=" + c.k : (fb || url);
  };
  /* 줄 주소(Promise). ms 안에 확인이 안 끝나면 원래 주소 */
  SC.shareLink = function (url, fb, ms) {
    var now = SC.shareUrl(url, fb);
    if (now != null) return Promise.resolve(now);
    return Promise.race([SC.ogCheck(url), new Promise(function (r) { setTimeout(function () { r(null); }, ms || 1500); })])
      .then(function () { var u = SC.shareUrl(url, fb); return u == null ? url : u; });
  };

  /* 12-21 #456 공유 창(카카오톡 · QR 코드 / 휴대폰 · 태블릿 = 기기 공유 시트) — 교육자료실 강의 · 상품연구 페이지와 관리자 강의 카드가 같이 씀.
     o = { root: 사이트 맨 위 주소, ic: 아이콘(x · kakao · qr · back · save · copy · link), toast(글, 아이콘), esc, pv: 미리 보기인지 돌려주는 함수 } */
  SC.SHARE_IC = {
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    kakao: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 4C7 4 3 7.2 3 11.1c0 2.5 1.6 4.7 4.1 5.9l-.9 3.3c-.1.3.3.6.6.4l3.9-2.6c.4 0 .8.1 1.3.1 5 0 9-3.2 9-7.1S17 4 12 4z"/></svg>',
    qr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1.2"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1.2"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1.2"/><path d="M14 14h2.5v2.5H14zM18.5 18.5h2M14 20.5h2.5M20.5 14v2.5"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
    save: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10.5l5 5 5-5M5 19.5h14"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.5" y="8.5" width="12" height="12" rx="2.5"/><path d="M15.5 8.5V6a2.5 2.5 0 0 0-2.5-2.5H6A2.5 2.5 0 0 0 3.5 6v7A2.5 2.5 0 0 0 6 15.5h2.5"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="M8.2 10.8l7.6-4.1M8.2 13.2l7.6 4.1"/></svg>'
  };
  SC.makeShare = function (o) {
    var root = o.root, ic = o.ic || SC.SHARE_IC;
    function nopv(){ return !(o.pv && o.pv()); }
    /* 카카오톡 공유 (JavaScript 키는 원래 공개용 — 카카오 개발자 콘솔에 등록한 도메인에서만 동작) */
    var KAKAO = { key: "e5503492f5092a789be288da47bc840f", src: "https://t1.kakaocdn.net/kakao_js_sdk/2.8.4/kakao.min.js",
      sri: "sha384-BGX7Wb16GmRFagri4bLJV2DgipVZaU2AI812GZtHtHzzDQJnfHasDXN5houxv45w" };
    var kakaoP = null;
    function loadKakao(){
      if (window.Kakao && Kakao.isInitialized && Kakao.isInitialized()) return Promise.resolve();
      return kakaoP || (kakaoP = new Promise(function(res, rej){
        var sc = document.createElement("script"); sc.src = KAKAO.src; sc.integrity = KAKAO.sri; sc.crossOrigin = "anonymous";
        sc.onload = function(){ try { if (!Kakao.isInitialized()) Kakao.init(KAKAO.key); res(); } catch (er) { kakaoP = null; rej(er); } };
        sc.onerror = function(){ kakaoP = null; rej(); }; document.head.appendChild(sc);
      }));
    }
    function kakaoReady(){ return !!(window.Kakao && Kakao.isInitialized && Kakao.isInitialized() && Kakao.Share); }
    /* 카톡 카드: 썸네일 · 제목 · 교육자료 N개 · [강의 보기]. 준비 안 됐거나 실패하면 링크 복사 */
    function kakaoShare(v, url){
      if (!kakaoReady()){ copyLink(url); loadKakao().catch(function(){}); return; }
      try {
        var n = (v.files || []).length, rs = !!v.share;   /* #236 상품연구 연령 자료: v.share = { title, img } */
        Kakao.Share.sendDefault({
          objectType: "feed",
          content: { title: String((rs ? v.share.title : v.title) || "강의").slice(0, 200), description: (n ? "교육자료 " + n + "개 · " : "") + "영개파 교육 자료",
            imageUrl: rs ? v.share.img : SC.thumb(v.id, false, v.tv), imageWidth: rs ? 1280 : 480, imageHeight: rs ? 720 : 360, link: { mobileWebUrl: url, webUrl: url } },
          buttons: [{ title: rs ? "자료 보기" : "강의 보기", link: { mobileWebUrl: url, webUrl: url } }]
        });
      } catch (er) { copyLink(url); }
    }
    function copyLink(url){ SC.copy(url).then(function(){ o.toast("링크를 복사했어요. 카톡에 붙여 넣으세요", ic.link); }, function(){ o.toast(url, ic.link); }); }
    /* 12-21 카톡 미리보기(썸네일)가 꼭 나오게 — 공유 페이지가 열리는지 확인한 주소(?k=)를 줌. 아직 안 생겼으면 홈 주소(로고 카드). common.js SC.ogCheck */
    function shareFb(u){
      var rel = u.slice(root.length), m;
      if ((m = rel.match(/^v\/([\w-]+)\//))) return root + "?v=" + m[1];
      if ((m = rel.match(/^research\/(\d{4})\/(?:([\w-]+)\/)?$/))) return root + "?r=" + m[1] + (m[2] ? "/" + m[2] : "");
      return u;
    }
    function shareWarm(u){ if (SC.ogCheck && nopv()) SC.ogCheck(u); }
    function shareLink(u){ return SC.shareLink && nopv() ? SC.shareLink(u, shareFb(u), 1500) : Promise.resolve(u); }
    var Share = (function(){
      var pop = null, dim = null, back = null, cur = null;
      function close(){
        if (!pop) return;
        pop.remove(); pop = null; if (dim){ dim.remove(); dim = null; }
        document.removeEventListener("keydown", onKey, true); document.removeEventListener("pointerdown", onDown, true); window.removeEventListener("resize", close);
        if (back && document.contains(back)) back.focus({ preventScroll:true });
      }
      function onKey(e){ if (e.key === "Escape"){ e.preventDefault(); e.stopPropagation(); close(); } }
      function onDown(e){ if (pop && !pop.contains(e.target) && e.target !== back && !(back && back.contains(e.target))) close(); }
      function sheet(){ return matchMedia("(max-width:560px)").matches; }
      function main(){
        var v = cur.v, url = cur.url, rs = v.share;
        pop.innerHTML = '<h3 id="shpT">' + (rs ? "자료" : "강의") + ' 공유하기<button type="button" class="shx rp" data-x aria-label="닫기">' + ic.x + '</button></h3>' +
          '<div class="shpv"><span class="shth' + (rs ? ' rsth' : '') + '">' + (rs ? rs.thumb : SC.thumbImg(v.id, false, null, v.tv)) + '</span><b>' + o.esc((rs ? rs.title : v.title) || "제목 없음") + '</b></div>' +
          /* #82 PC 공유 창 = 카카오톡 · QR 코드 두 칸(링크는 페이지의 [링크 복사]) */
          '<div class="sopt"><button type="button" class="rp" data-kakao title="카카오톡으로 강의 카드를 보내요"><span class="k kk">' + ic.kakao + '</span>카카오톡</button><button type="button" class="rp" data-qr><span class="k qr">' + ic.qr + '</span>QR 코드</button></div>' +
          '<p class="shnote">받는 사람도 사번으로 로그인해야 볼 수 있어요.</p>';
        var f = pop.querySelector("[data-kakao]"); if (f) f.focus({ preventScroll:true });
        loadKakao().catch(function(){});                              /* 창이 열릴 때 미리 받아 둠(누를 때 팝업이 막히지 않게) */
      }
      function qrView(){
        pop.innerHTML = '<h3 id="shpT"><button type="button" class="shback rp" data-main aria-label="공유하기로 돌아가기">' + ic.back + 'QR 코드</button><button type="button" class="shx rp" data-x aria-label="닫기">' + ic.x + '</button></h3>' +
          '<div class="qrbox"><canvas width="180" height="180" aria-label="강의 주소 QR 코드" role="img"></canvas><span class="qrmsg">QR 코드 그리는 중…</span></div>' +
          '<p class="qrtx">휴대폰 카메라로 비추면<br>이 ' + (cur.v.share ? "자료" : "강의") + '가 바로 열려요.</p>' +
          '<div class="qrbtns"><button type="button" class="ab g rp qrsave" data-save disabled>' + ic.save + '이미지 저장</button>' +
          '<button type="button" class="ab g rp qrsave" data-qcopy disabled>' + ic.copy + '이미지 복사</button></div>';
        pop.querySelector("[data-main]").focus({ preventScroll:true });
        loadQR().then(function(){
          if (!pop) return;
          return drawQR(cur.url, pop.querySelector("canvas")).then(function(){
            if (!pop) return; var mm = pop.querySelector(".qrmsg"); if (mm) mm.remove(); pop.querySelector("[data-save]").disabled = false;
            var qc = pop.querySelector("[data-qcopy]"); if (qc) qc.disabled = false;
          });
        }).catch(function(){ if (pop){ var mm = pop.querySelector(".qrmsg"); if (mm) mm.textContent = "QR 코드를 만들지 못했어요. 인터넷 연결을 확인해 주세요."; } });
      }
      /* #81 · #82 QR: 오류 정정 H(30%) + 가운데 삼성화재금융서비스 로고(블루). 로고에 딱 맞는 흰 바탕(위아래 3 · 좌우 4px, 화면 180px 기준),
         그 자리 QR 칸은 비움. 저장 PNG도 같은 그림(가로 700px 안팎) */
      var logoP = null;
      function loadLogo(){
        return logoP || (logoP = new Promise(function(res, rej){ var im = new Image(); im.onload = function(){ res(im); }; im.onerror = function(){ logoP = null; rej(); }; im.src = root + "assets/samsungfs-logo-blue.png"; }));
      }
      function drawQR(text, cv){
        var q = qrcode(0, "H"); q.addData(text); q.make();
        var n = q.getModuleCount(), m = 4, px = Math.max(4, Math.floor(720 / (n + m * 2))), W = px * (n + m * 2), k = W / 180;
        cv.width = cv.height = W;
        var g = cv.getContext("2d"); g.fillStyle = "#FFFFFF"; g.fillRect(0, 0, W, W);
        var lw = Math.round(108 * k), lh = Math.round(lw * 167 / 1332), bw = lw + Math.round(8 * k), bh = lh + Math.round(6 * k), bx = Math.round((W - bw) / 2), by = Math.round((W - bh) / 2);
        g.fillStyle = "#12121A";
        for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) {
          if (!q.isDark(r, c)) continue;
          var x = (c + m) * px, y = (r + m) * px;
          if (x + px > bx && x < bx + bw && y + px > by && y < by + bh) continue;      /* 로고 자리는 비움 */
          g.fillRect(x, y, px, px);
        }
        return loadLogo().then(function(im){
          var rr = Math.round(3 * k); g.fillStyle = "#FFFFFF"; g.beginPath();
          if (g.roundRect) g.roundRect(bx, by, bw, bh, rr); else g.rect(bx, by, bw, bh); g.fill();
          g.drawImage(im, bx + Math.round(4 * k), by + Math.round(3 * k), lw, lh);
        }, function(){ /* 로고를 못 받아도 QR은 그대로 읽힘(H) */ });
      }
      /* QR 이미지 복사: 클립보드에 그림(PNG)으로. 안 되는 브라우저면 저장 안내 */
      function copyQR(cv){
        var fail = function(){ o.toast("이 브라우저는 그림 복사가 안 돼요. [이미지 저장]을 써 주세요", ic.copy); };
        if (!cv || !navigator.clipboard || !window.ClipboardItem){ fail(); return; }
        try {
          var blobP = new Promise(function(res, rej){ cv.toBlob(function(b){ b ? res(b) : rej(); }, "image/png"); });
          navigator.clipboard.write([new ClipboardItem({ "image/png": blobP })])
            .then(function(){ o.toast("QR 이미지를 복사했어요. 카톡 · 문서에 붙여 넣으세요", ic.copy); }, fail);
        } catch (er) { fail(); }
      }
      var qrP = null;
      function loadQR(){
        if (window.qrcode) return Promise.resolve();
        return qrP || (qrP = new Promise(function(res, rej){
          var sc = document.createElement("script"); sc.src = "https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js";
          sc.onload = function(){ window.qrcode ? res() : rej(); }; sc.onerror = function(){ qrP = null; rej(); }; document.head.appendChild(sc);
        }));
      }
      function place(){
        if (!pop || sheet()) return;
        var r = back.getBoundingClientRect(), w = pop.offsetWidth, left = Math.min(Math.max(16, r.left), innerWidth - w - 16);
        pop.style.left = left + "px"; pop.style.top = (r.bottom + scrollY + 10) + "px";
      }
      var waiting = false;
      function open(v, btn){
        var base = v.share ? v.share.url : (root + "v/" + encodeURIComponent(v.id) + "/");
        if (pop){ close(); return; }
        if (waiting) return;
        var now = SC.shareUrl && nopv() ? SC.shareUrl(base, shareFb(base)) : base;
        if (now != null) return open2(v, btn, now);
        waiting = true;
        shareLink(base).then(function(u){ waiting = false; open2(v, btn, u); });
      }
      function open2(v, btn, url){
        var touch = matchMedia("(hover:none), (pointer:coarse)").matches || matchMedia("(max-width:980px)").matches;
        if (touch && navigator.share){ navigator.share({ url: url }).catch(function(){}); return; }
        if (pop){ close(); return; }
        back = btn; cur = { v: v, url: url };
        pop = document.createElement("div"); pop.className = "shp" + (sheet() ? " sheet" : ""); pop.setAttribute("role", "dialog"); pop.setAttribute("aria-labelledby", "shpT");
        if (sheet()){ dim = document.createElement("div"); dim.className = "shdim"; document.body.appendChild(dim); }
        document.body.appendChild(pop); main(); place();
        btn.setAttribute("aria-expanded", "true");
        pop.addEventListener("click", function(e){
          var b = e.target.closest("button"); if (!b) return;
          if (b.hasAttribute("data-x")){ close(); return; }
          if (b.hasAttribute("data-kakao")){ kakaoShare(v, url); return; }
          if (b.hasAttribute("data-copy")){ copyLink(url); return; }
          if (b.hasAttribute("data-qr")){ qrView(); return; }
          if (b.hasAttribute("data-main")){ main(); return; }
          if (b.hasAttribute("data-qcopy")){ copyQR(pop.querySelector("canvas")); return; }
          if (b.hasAttribute("data-save")){
            var a = document.createElement("a"); a.href = pop.querySelector("canvas").toDataURL("image/png");
            a.download = (v.share ? "자료QR_" + v.share.title : "강의QR_" + String(v.title || v.id)).replace(/[\\/:*?"<>|]/g, "").slice(0, 40) + ".png"; document.body.appendChild(a); a.click(); a.remove();
          }
        });
        setTimeout(function(){ document.addEventListener("pointerdown", onDown, true); }, 0);
        document.addEventListener("keydown", onKey, true); window.addEventListener("resize", close);
        var obs = function(){ if (back) back.setAttribute("aria-expanded", "false"); };
        var oc = close; close = function(){ obs(); oc(); close = oc; };
      }
      return { open: function(v, b){ open(v, b); }, close: function(){ close(); } };
    })();
    return { open: Share.open, close: Share.close, copyLink: copyLink, warm: shareWarm, link: shareLink, kakao: kakaoShare };
  };

  /* 메뉴(강의 분류). 주소: signature/ newbie/ partner/ */
  /* #110 메뉴 색(사이트 · 관리자 같은 표): color = 라이트, dark = 다크. dark가 없으면 같은 계열로 밝게(SC.menuDark) */
  SC.CATS = [
    { id: "signature", label: "시그니처클래스", color: "#9A3A94", dark: "#F29B3C" },
    { id: "newbie", label: "신입 교육", color: "#4F5BFF", dark: "#5B82FF" },
    { id: "partner", label: "제휴사 상품 전략", color: "#14A06A", dark: "#3FCB92" }
  ];
  SC.catOf = function (v) {
    var c = v && v.category;
    for (var i = 0; i < SC.CATS.length; i++) if (SC.CATS[i].id === c) return c;
    return "signature";
  };
  /* 사이트 메뉴: 맨 앞 '전체' + 강의 분류 + 상품연구 전략자료(영상 없는 자료실, 강의 분류 아님) */
  SC.RESEARCH = { id: "research", label: "상품연구 전략자료", color: "#9A3A94", dark: "#F29B3C" };   /* 색은 시그니처클래스와 같음 */
  SC.menuDark = function (hex) {
    var m = /^#?([0-9a-f]{6})$/i.exec(String(hex || "")); if (!m) return hex;
    var n = parseInt(m[1], 16), r = n >> 16 & 255, g = n >> 8 & 255, b = n & 255;
    function up(c){ return Math.round(c + (255 - c) * 0.36); }
    return "#" + [up(r), up(g), up(b)].map(function (c) { return ("0" + c.toString(16)).slice(-2); }).join("");
  };
  /* 메뉴 색은 CSS 변수 --mc-<메뉴ID> 로 — 라이트/다크를 바꾸면 바로 따라감. 글자 칸에는 SC.menuVar(id) */
  /* #114 라인 리빌(M10) 빛 줄 색 = 메뉴 색: 상자(또는 body)에 lrm + --lrc · --lrc-rgb */
  /* #468 빛 줄이 없어져 메뉴 색 빛 줄도 없음 — 예전 호출이 남아 있어도 아무 일 없게 정리만 */
  SC.menuLr = function (el) {
    if (!el) return;
    el.classList.remove("lrm"); el.style.removeProperty("--lrc"); el.style.removeProperty("--lrc-rgb");
  };
  /* #153 · #162 상품연구 자동 썸네일 v4 — 왼쪽 유리 타일 아이콘 + 오른쪽 글자(첫째 줄 연월 · 연령대 / 둘째 줄 제목 / 책임위원), 글꼴 삼성금융체
     색: 월 = 그 달 색((11 − 월) % 6 → 파랑 · 하늘 · 초록 · 주황 · 분홍 · 보라) + 문서 아이콘 / 연령 = 연령대 색(30대 이하 초록 · 40대 하늘 · 50대 주황 · 60대 이상 분홍) + 방패 */
  SC.ATH_K = ["blue", "sky", "green", "orange", "pink", "purple"];
  SC.ymLabel = function (ym) { var x = /^(\d{4})-(\d{2})$/.exec(String(ym || "")); return x ? x[1].slice(2) + "년 " + (+x[2]) + "월" : ""; };
  /* #136 · #137 맨 앞 날짜 · 나이는 첫째 줄로(예전 데이터 대비 — #149부터 연령대는 따로 칸) */
  SC.HEAD_RE = /^\s*((?:\d{2,4}\s*년\s*)?\d{1,2}\s*월|\d{2,4}\.\s?\d{1,2}\.?|\d{1,3}\s*[~∼-]\s*\d{1,3}\s*[대세]|\d{1,3}\s*[대세](?:\s*(?:이상|이하|미만|초과))?)\s+(.+)$/;
  SC.BAND_RE = /^\s*(\d{1,3}\s*[~∼-]\s*\d{1,3}\s*[대세]|\d{1,3}\s*[대세](?:\s*(?:이상|이하|미만|초과))?)\s*$/;
  SC.splitHead = function (t) {
    var y = SC.BAND_RE.exec(String(t || "")); if (y) return [y[1].trim(), ""];   /* '40대' · '60대 이상'만 있는 제목 = 연령대만 */
    var x = SC.HEAD_RE.exec(String(t || "")); return x ? [x[1].trim(), x[2].trim()] : null;
  };
  SC.athMonthKey = function (ym) { var x = /^(\d{4})-(\d{2})$/.exec(String(ym || "")); return x ? SC.ATH_K[(((11 - +x[2]) % 6) + 6) % 6] : "blue"; };
  SC.athAgeKey = function (band) {
    var x = /(\d{1,3})/.exec(String(band || "")); if (!x) return "blue";
    var n = +x[1]; return n < 30 ? "green" : n < 40 ? "purple" : n < 50 ? "sky" : n < 60 ? "orange" : n < 70 ? "pink" : "blue";   /* #234 나이대마다 다른 색 */
  };
  /* 연령 이름 = 연령대 + 제목(#149, 예: 40대 비급여통합치료비). 예전 데이터(연령대 칸 없음)는 제목 그대로 */
  /* #225 연령대에 숫자만(맨 앞 숫자 1~3자리 + 띄어쓰기/끝) 넣으면 '세'를 붙여 봄: 70 → 70세 · 70 비급여 → 70세 비급여. 40대 · 60세 이상 · 30~40대 · 연월은 그대로 */
  SC.bandFix = function (s) { s = String(s == null ? "" : s).trim(); return s.replace(/^(\d{1,3})(?=\s|$)/, "$1세"); };
  SC.ageBand = function (a) { var b = SC.bandFix(a && a.band); if (b) return b; var x = SC.splitHead(a && a.title); return x && /[대세]/.test(x[0]) ? x[0] : ""; };
  /* #182 연령 = 적은 나이 → 많은 나이(이름 앞 숫자, 같으면 '이상' · '초과'가 뒤, 숫자 없으면 맨 뒤) — 관리자 · 사이트 · 분석 모두 */
  /* #305 연령대가 없는 연령(제목만)은 연령대 있는 것 뒤에, 만든 순서대로 — 제목 속 숫자로 순서를 정하지 않음 */
  SC.ageKey = function (a) { var b = SC.ageBand(a), m = b && /(\d{1,3})/.exec(b); return m ? +m[1] + (/이상|초과/.test(b) ? 0.5 : 0) : 1e6; };
  SC.sortAges = function (list) { return (list || []).map(function (a, i) { return [a, i, SC.ageKey(a)]; }).sort(function (x, y) { return x[2] - y[2] || x[1] - y[1]; }).map(function (x) { return x[0]; }); };
  /* #187 상품연구 썸네일: 직접 올린 그림(11-19부터 올린 것, 'assets/research/u-…')이 있으면 그 그림, 없으면 자동 썸네일.
     11-18 전에 올린 예전 그림은 #162대로 쓰지 않음(데이터는 남겨 둠) */
  SC.upPic = function (p) { p = String(p || ""); return /^assets\/research\/u-/.test(p) ? p : ""; };
  SC.ageName = function (a) { var b = SC.bandFix(a && a.band), t = String((a && a.title) || "").trim(); return b ? (t ? b + " " + t : b) : t; };
  /* #208~#211 왼쪽 = 날짜 · 연령 글자만(월: 작게 26년 + 크게 11월 / 연령: 크게 40대, '60세 이상' → 60세 + 작게 이상), 오른쪽 = 제목만 + 책임위원.
     날짜 · 연령을 못 꺼내면 예전 아이콘 칸 + 첫째 줄 */
  SC.athTx = function (o) {
    var A = String(o.a || "").trim();
    if (o.icon !== "shield"){
      var y = /^(\d{4})-(\d{2})$/.exec(String(o.ym || "")), x = y ? [y[1].slice(2), +y[2]] : (/(\d{2,4})\s*년\s*(\d{1,2})\s*월/.exec(A) || []).slice(1);
      if (x && x.length === 2 && x[1]) return { s: String(x[0]).slice(-2) + "년", b: (+x[1]) + "월", top: true };
      return null;
    }
    var m = /(\d{1,3})\s*(대|세)\s*(이상|이하|초과|미만)?/.exec(A);
    return m ? { b: m[1] + m[2], s: m[3] || "" } : null;
  };
  /* #306 썸네일 제목 줄 나누기 — 띄어쓰기로 덩어리, 한 덩어리가 9자보다 길면 보험 꼬리말 앞에서 한 번 더.
     안 나누는 것: '·'로 이은 묶음(간·폐·신장 · 치매 · 간병) · 숫자+대(3대) · 괄호 안. 덩어리 3개 이하 = 한 줄에 하나, 4개 이상 = 3줄 안에서 길이 고르게(2자 이하 혼자 남는 줄 없게).
     관리자가 줄을 직접 나눴으면(줄바꿈 글자) 그대로 */
  SC.THUMB_TAIL = ["통합치료비", "입원일당", "보장전략", "상품연구", "전략자료", "치료비", "진단비", "수술비", "입원비", "간병비", "간병인", "일당", "보장", "특약", "모음"];
  SC.THUMB_MAX = 9;
  SC.thumbLines = function (text) {
    text = String(text || "").trim(); if (!text) return [];
    if (/\n/.test(text)) return text.split(/\s*\n\s*/).filter(Boolean);
    var raw = text.split(/\s+/), tk = [], depth = 0;
    raw.forEach(function (w) {
      /* #310 ④ '&' · '+' · '/' · '및'은 줄 맨 앞에 오지 않게 앞 덩어리 끝에 붙임(발표자료 & / 공동연구 / 자료 모음) */
      var last = tk.length - 1, glue = last >= 0 && (depth > 0 || w === "·" || /^·/.test(w) || /·$/.test(tk[last]) || /^(&|\+|\/|및)$/.test(w));
      if (glue) tk[last] += " " + w; else tk.push(w);
      depth += (w.match(/[(（\[]/g) || []).length - (w.match(/[)）\]]/g) || []).length; if (depth < 0) depth = 0;
    });
    var ch = [];
    tk.forEach(function (w) {
      if (w.length <= SC.THUMB_MAX || /[·(（\[]/.test(w)){ ch.push(w); return; }
      /* 꼬리말이 시작하는 자리 중 가운데에 가장 가까운 곳(왼쪽 2자 이상 · 숫자 바로 뒤는 빼고)에서 한 번 */
      var cut = -1;
      SC.THUMB_TAIL.forEach(function (t) {
        for (var at = w.indexOf(t, 2); at > 0; at = w.indexOf(t, at + 1))
          if (!/\d$/.test(w.slice(0, at)) && w.length - at >= 2 && (cut < 0 || Math.abs(at - w.length / 2) < Math.abs(cut - w.length / 2))) cut = at;
      });
      if (cut > 0) ch.push(w.slice(0, cut), w.slice(cut)); else ch.push(w);
    });
    if (ch.length <= 3) return ch;
    /* 4개 이상: 3줄로 이어 붙이는 모든 방법 중 가장 긴 줄이 가장 짧고, 2자 이하 혼자인 줄이 없는 것 */
    var best = null, n = ch.length, len = function (a, b) { return ch.slice(a, b).join(" ").length; };
    for (var i = 1; i < n - 1; i++) for (var j = i + 1; j < n; j++){
      var L = [len(0, i), len(i, j), len(j, n)], bad = L.some(function (x) { return x <= 2; }) ? 100 : 0, sc = Math.max.apply(null, L) + bad + (Math.max.apply(null, L) - Math.min.apply(null, L)) / 100;
      if (!best || sc < best.sc) best = { sc: sc, i: i, j: j };
    }
    return [ch.slice(0, best.i).join(" "), ch.slice(best.i, best.j).join(" "), ch.slice(best.j).join(" ")];
  };
  /* 글자 폭 어림(em, 썸네일 글꼴 Bold · 자간 −0.04em으로 재어 맞춤): 한글 0.9 · 숫자 0.56 · 영문 대문자 0.64 · 띄어쓰기 0.22 · 가운뎃점 0.28 */
  SC.thumbEm = function (s) { var w = 0; String(s).replace(/./g, function (c) { w += /[가-힣ㄱ-ㅎㅏ-ㅣ]/.test(c) ? 0.9 : c === " " ? 0.22 : c === "·" ? 0.28 : /[A-Z]/.test(c) ? 0.64 : 0.56; return c; }); return w; };
  /* 2차 리뉴얼(12-23) 상품연구 자동 썸네일 v5 — 어두운 바탕 + 연령대 색 빛 두 개, 왼쪽 큰 숫자 + 오른쪽 제목(뜻 덩어리마다 줄바꿈) · 책임위원.
     연령대가 없으면 왼쪽 큰 제목 + 오른쪽 종이 세 장. 글자 크기는 글자 폭 어림(SC.thumbEm)으로 한 번에 정함(화면을 다시 재지 않음) */
  SC.TPRE = "assets/research/t5-";   /* 카톡 공유 그림 이름 앞부분 — 모양이 바뀌면 번호를 올려 새로 굽게 */
  SC.autoThumb = function (o) {
    var A = String(o.a || "").trim(), B = String(o.b || "").trim(), by = String(o.by || "").trim(), k = SC.ATH_K.indexOf(o.k) >= 0 ? o.k : "blue", tx = SC.athTx(o), E = SC.esc;
    var label = E([A, B].filter(Boolean).join(" ") + (by ? " · 책임위원 " + by : "")), who = by ? '<span class="by">책임위원 ' + E(by) + '</span>' : "";
    var fit = function (ls, box, fs) { return Math.floor(Math.min(fs, box / Math.max.apply(null, ls.map(SC.thumbEm).concat([1]))) * 100) / 100; };
    /* 짧은 덩어리는 칸이 허락하는 만큼 한 줄에(시안: 특정 간·폐·신장 / 통합치료비). 관리자가 줄을 직접 나눴으면 그대로 */
    var pack = function (t, em) { var ls = SC.thumbLines(t); return /\n/.test(t) ? ls : ls.reduce(function (r, l) { var p = r.length ? r[r.length - 1] + " " + l : ""; if (p && SC.thumbEm(p) <= em) r[r.length - 1] = p; else r.push(l); return r; }, []); };
    var lines = function (ls) { return ls.map(function (l) { return '<span class="ln">' + E(l) + '</span>'; }).join(""); };
    if (tx) {
      var T = pack(B || (o.icon === "shield" ? "연령별 전략자료" : "상품연구 전략자료"), 6.95), n = /^(\d+)(.*)$/.exec(tx.b) || [0, tx.b, ""];
      return '<span class="ath k-' + k + '" role="img" aria-label="' + label + '"><i class="gl"></i>' +
        '<span class="ag' + (!tx.top && tx.s || n[1].length > 2 ? ' w' : '') + '" aria-hidden="true">' + (tx.top && tx.s ? '<small>' + E(tx.s) + '</small>' : '') + '<b>' + n[1] + '</b><span>' + E(n[2]) + (!tx.top && tx.s ? '<em>' + E(tx.s) + '</em>' : '') + '</span></span>' +
        '<span class="tx" aria-hidden="true"><b style="font-size:' + fit(T, 43, 6.2) + 'cqw">' + lines(T) + '</b>' + who + '</span></span>';
    }
    var P = pack(B || A || "상품연구 전략자료", 5.8);
    return '<span class="ath k-green" role="img" aria-label="' + label + '"><i class="gl"></i><span class="stk" aria-hidden="true"><i></i><i></i><i></i></span>' +
      '<span class="pp" aria-hidden="true"><b style="font-size:' + fit(P, 55, P.length > 3 ? 8 : 9.5) + 'cqw">' + lines(P) + '</b>' + who + '</span></span>';
  };
  SC.athMonth = function (m) {
    var a = SC.ymLabel(m.ym), t = String(m.title || "").trim(), x = SC.splitHead(t), b = t;
    if (x && (!a || x[0].replace(/\s/g, "") === a.replace(/\s/g, "") || /월|\./.test(x[0]))){ if (!a) a = x[0]; b = x[1]; }
    if (b.replace(/\s/g, "") === a.replace(/\s/g, "")) b = "";
    return { a: a, b: b, by: m.by, k: SC.athMonthKey(m.ym), icon: "docs", ym: m.ym };
  };
  SC.athAge = function (m, a) {
    var band = SC.bandFix(a.band), t = String(a.title || "").trim(), b = t;
    if (!band){ var x = SC.splitHead(t); if (x && /[대세]/.test(x[0])){ band = x[0]; b = x[1]; } }
    return { a: band, b: b, by: String(a.by || "").trim() || m.by, k: SC.athAgeKey(band), icon: "shield" };
  };
  SC.menuVar = function (id) { return "var(--mc-" + String(id || "").replace(/[^\w-]/g, "") + ", var(--mc-all))"; };
  (function () {
    function rgb(h){ var n = parseInt(String(h).replace("#", ""), 16); return (n >> 16 & 255) + "," + (n >> 8 & 255) + "," + (n & 255); }
    var all = SC.CATS.concat([SC.RESEARCH]), L = ["--mc-all:#4F5BFF", "--mcr-all:0,60,220"], D = ["--mc-all:#5BC2E7", "--mcr-all:91,194,231"], A = [];
    all.forEach(function (c) {
      if (!c.color) return;
      var dk = c.dark || SC.menuDark(c.color);
      L.push("--mc-" + c.id + ":" + c.color, "--mcr-" + c.id + ":" + rgb(c.color)); D.push("--mc-" + c.id + ":" + dk, "--mcr-" + c.id + ":" + rgb(dk));
      A.push('[data-menu="' + c.id + '"]{--mc:var(--mc-' + c.id + ')}');
    });
    var st = document.createElement("style"); st.id = "sc-menu-colors";
    st.textContent = ":root{" + L.join(";") + '}\n:root[data-theme="dark"]{' + D.join(";") + "}\n.mc-dark{" + D.join(";") + "}\n" + A.join("\n");   /* .mc-dark = 어두운 배너 위(라이트 모드여도 다크 값) */
    (document.head || document.documentElement).appendChild(st);
  })();
  /* #243 메뉴 순서 = 전체 · 시그니처클래스 · 상품연구 전략자료 · 신입 교육 · 제휴사 상품 전략 — 사이트 · 관리자 메뉴가 나오는 곳은 모두 이 순서(SC.MENUS / SC.MENU_ORDER) */
  /* #247 아이폰 사파리는 viewport의 user-scalable=no를 무시할 때가 있어 두 손가락 확대 · 축소 몸짓을 직접 막음(사이트 · 관리자 공통) */
  (function () {
    function stop(e) { if (e.cancelable) e.preventDefault(); }
    ["gesturestart", "gesturechange", "gestureend"].forEach(function (ev) { document.addEventListener(ev, stop, { passive: false }); });
  })();
  SC.MENU_ORDER = ["signature", "research", "newbie", "partner"];
  SC.MENUS = [{ id: "all", label: "전체" }].concat(SC.MENU_ORDER.map(function (id) {
    if (id === "research") return SC.RESEARCH;
    for (var i = 0; i < SC.CATS.length; i++) if (SC.CATS[i].id === id) return SC.CATS[i];
    return null;
  }).filter(Boolean), SC.CATS.filter(function (c) { return SC.MENU_ORDER.indexOf(c.id) < 0; }));
  SC.catLabel = function (id) {
    for (var i = 0; i < SC.MENUS.length; i++) if (SC.MENUS[i].id === id) return SC.MENUS[i].label;
    return SC.CATS[0].label;
  };
  /* #287 공개 예약: 비공개 + pubAt(예약 시각)이 지났으면 공개로 봄 */
  SC.isPublic = function (v) { if (!v) return false; if (v.visible !== false) return true; var t = v.pubAt ? Date.parse(v.pubAt) : NaN; return !isNaN(t) && t <= Date.now(); };
  /* NEW 기준 날짜 — 예약으로 공개된 강의는 실제 공개 시각 */
  /* #578(12-24) 강의 날짜 = 사이트에 공개된 날짜. openAt = 공개된 때(ISO) · openWas = 예약 중에만 쓰는 '예약 전 날짜'. 둘 다 없는 기존 강의는 지금까지처럼 유튜브에 올린 날짜 */
  SC.kstDate = function (t) { t = typeof t === "number" ? t : Date.parse(t); return isNaN(t) ? "" : new Date(t + 9 * 3600000).toISOString().slice(0, 10); };   /* 한국 날짜(UTC 글자를 그대로 자르면 오전 9시 전이 전날로 나옴) */
  SC.openPast = function (v) { var t = v && v.openAt ? Date.parse(v.openAt) : NaN; return !isNaN(t) && t <= Date.now() ? v.openAt : ""; };   /* 지난 openAt만 */
  SC.upDate = function (v) {   /* 화면에 보여 줄 날짜(YYYY-MM-DD) */
    if (!v) return "";
    if (v.openAt) { if (SC.openPast(v)) return SC.kstDate(v.openAt); if (v.openWas) { var w = SC.kstDate(v.openWas); if (w) return w; } }
    return v.date || "";
  };
  SC.upKey = function (v) { return String(SC.openPast(v) || v.publishedAt || v.date || ""); };   /* 순서: 지난 openAt → 유튜브 올린 시각 → 날짜 */
  SC.newDate = function (v) {
    if (v && v.openAt) return SC.openPast(v) || v.openWas || "";   /* 기존 날짜를 유지한 강의는 NEW가 다시 붙지 않음 */
    var t = v && v.pubAt ? Date.parse(v.pubAt) : NaN; return !isNaN(t) && t <= Date.now() ? v.pubAt : (v ? v.date : "");
  };

  /* 사이트 아래 고지 문구 (첫 줄은 강조) */
  SC.NOTICE = "※ 본 자료는 교육용 자료입니다.\n온라인(SNS 포함) 게시, 고객 대상 설명, 광고 용도로 사용할 수 없습니다.";
  SC.noticeText = function (s) {
    s = String(s || "").trim();
    if (!s || /^본 자료는 판매자 교육용으로/.test(s)) return SC.NOTICE;
    return s;
  };

  /* 버튼 물결 효과: class="rp" 붙은 요소를 누르면 누른 자리에서 퍼짐 */
  SC.ripple = function () {
    document.addEventListener("pointerdown", function (e) {
      var el = e.target.closest && e.target.closest(".rp");
      if (!el || el.disabled) return;
      var r = el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      var dx = Math.max(x, r.width - x), dy = Math.max(y, r.height - y);
      el.style.setProperty("--rx", x + "px");
      el.style.setProperty("--ry", y + "px");
      el.style.setProperty("--rs", Math.ceil(Math.sqrt(dx * dx + dy * dy) * 2) + "px");
      el.classList.remove("rp-on"); void el.offsetWidth; el.classList.add("rp-on");
      clearTimeout(el._rpT); el._rpT = setTimeout(function () { el.classList.remove("rp-on"); }, 900);
    }, { passive: true });
  };

  /* 오른쪽 아래 '맨 위로 · 맨 아래로' 버튼.
     - 페이지가 화면보다 길 때만 보임. 맨 위에선 ↓만, 맨 아래에선 ↑만, 중간에선 둘 다
     - opts.foot: 이 요소(맨 아래 검은 바)가 화면에 올라오면 그 위에 멈춤 */
  SC.fab = function (opts) {
    opts = opts || {};
    var box = document.createElement("div");
    box.className = "fab"; box.hidden = true;
    box.innerHTML =
      '<button type="button" class="rp" data-to="top" aria-label="맨 위로" title="맨 위로"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button>' +
      '<span class="fab-line" aria-hidden="true"></span>' +
      '<button type="button" class="rp" data-to="bottom" aria-label="맨 아래로" title="맨 아래로"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg></button>';
    document.body.appendChild(box);
    var up = box.children[0], line = box.children[1], down = box.children[2];
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    var small = window.matchMedia ? matchMedia("(max-width:560px)") : { matches: false };
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var top = b.dataset.to === "top" ? 0 : document.documentElement.scrollHeight;
      window.scrollTo({ top: top, behavior: reduce ? "auto" : "smooth" });
    });
    var raf = 0;
    function check() {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () {
        var de = document.documentElement, y = window.scrollY || de.scrollTop;
        var long = !document.body.classList.contains("no-fab") && de.scrollHeight > window.innerHeight + 40;
        box.hidden = !long;
        if (!long) return;
        var atTop = y < 8, atEnd = y + window.innerHeight >= de.scrollHeight - 8;
        up.hidden = atTop; down.hidden = atEnd; line.hidden = atTop || atEnd;
        /* 가로: 본문(카드 목록) 오른쪽 끝에서 16px 바깥. 자리가 없으면 화면 오른쪽 20px(휴대폰 12px) */
        var main = opts.main && document.querySelector(opts.main);
        if (main) {
          var mr = main.getBoundingClientRect(), cs = getComputedStyle(main);
          var contentRight = mr.right - (parseFloat(cs.paddingRight) || 0);
          var edge = small.matches ? 12 : 20;
          box.style.right = Math.max(edge, Math.round(document.documentElement.clientWidth - contentRight - 16 - box.offsetWidth)) + "px";
        }
        var foot = opts.foot && document.querySelector(opts.foot);
        if (foot) {
          var base = small.matches ? 16 : 20, gap = small.matches ? 12 : 16;
          var over = window.innerHeight - foot.getBoundingClientRect().top;
          box.style.bottom = "calc(" + Math.max(base, over + gap) + "px + " + (over + gap > base ? "0px" : "env(safe-area-inset-bottom, 0px)") + ")";
        }
      });
    }
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    if (window.ResizeObserver) new ResizeObserver(check).observe(document.body);
    new MutationObserver(check).observe(document.body, { attributes: true, attributeFilter: ["class"] });
    check();
    return { check: check };
  };

  /* 라이트 / 다크 (사이트·관리자 공통, 저장값 localStorage 'sdp-theme')
     opts.tm: 두 칸 버튼 묶음(radiogroup, [data-theme-set]) · opts.ic: 해/달 아이콘 버튼
     바뀔 때 누른 자리에서 원이 퍼지며 바뀜(startViewTransition, 지원 안 하면 바로) */
  SC.THEME_KEY = "sdp-theme";
  /* #379 · #439 온보딩북: 한 번도 고른 적 없으면 라이트, 고른 적 있으면 그 값(사이트와 같은 sdp-theme · 계정마다) — 나가면 원래 테마(고른 값)로 0.3초 색 전환. ob-theme은 #439부터 안 씀 */
  SC.OB_THEME_KEY = "ob-theme";
  SC.obTheme = { on: false, prev: "" };
  function thFade(t) {
    var root = document.documentElement; if (root.getAttribute("data-theme") === t) return;
    if (!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) { root.classList.add("th-fade"); clearTimeout(thFade._t); thFade._t = setTimeout(function () { root.classList.remove("th-fade"); }, 360); }
    root.setAttribute("data-theme", t); if (SC.themePaint) SC.themePaint();
  }
  SC.obThemeEnter = function () {
    if (SC.obTheme.on) return;
    var root = document.documentElement, cur = root.getAttribute("data-theme") === "dark" ? "dark" : "light", p = "", o = "";
    try { p = localStorage.getItem(SC.THEME_KEY) || ""; } catch (e) {}   /* #439 ① 고른 적 있으면 그 값(계정 · 이 기기 마지막 값) — 한 번도 안 골랐으면 온보딩북만 라이트 */
    var boot = root.hasAttribute("data-obt"); root.removeAttribute("data-obt");   /* 온보딩북 주소로 바로 열어 첫 화면부터 온보딩북 테마였으면 원래 테마는 저장값에서 */
    SC.obTheme = { on: true, prev: boot ? (p === "light" ? "light" : "dark") : cur };
    thFade(p === "dark" || p === "light" ? p : "light");
  };
  SC.obThemeLeave = function () { if (!SC.obTheme.on) return; var p = SC.obTheme.prev; SC.obTheme = { on: false, prev: "" }; if (p) thFade(p); };
  SC.obThemeKeep = function (t) { if (!SC.obTheme.on) return false; SC.obTheme.prev = t; return true; };   /* 온보딩북에 있는 동안 계정 테마가 오면 나갈 때 쓰려고 기억만 */
  /* #439 계정에 저장된 값이 오면(로그인 · 이어 가기) — 이 기기에도 적고, 지금 화면(온보딩북 안이든 밖이든)도 그 모드로 */
  SC.themeAccount = function (t) {
    if (t !== "dark" && t !== "light") return;
    try { localStorage.setItem(SC.THEME_KEY, t); } catch (e) {}
    var root = document.documentElement;
    if (root.hasAttribute("data-obt")) { root.setAttribute("data-theme", t); if (SC.themePaint) SC.themePaint(); return; }   /* 아직 첫 그림 전 */
    if (SC.obTheme.on) SC.obTheme.prev = t;
    thFade(t);
  };
  SC.themeUI = function (opts) {
    opts = opts || {};
    var root = document.documentElement, KEY = SC.THEME_KEY;
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    var SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>';
    var MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
    function cur() { return root.getAttribute("data-theme") === "dark" ? "dark" : "light"; }
    SC.themePaint = function(){ paint(); };
    function paint() {
      var t = cur(), mc = document.querySelector('meta[name="theme-color"]');
      var bar = opts.bar || { light: "#4F5BFF", dark: "#0B1442" };
      /* #256 인트로 동안(첫 진입 까만 화면 · 인트로 진행)은 위 띠 색도 인트로 색 #0B0B10 */
      var itr = root.classList.contains("itr-pre") || root.classList.contains("itr-bk");   /* #302 띠 #000 = 첫 까만 화면 + 인트로가 덮개를 걷을 때까지(itr-bk) */
      if (mc) mc.setAttribute("content", itr ? "#000000" : bar[t]);   /* #263 인트로 동안 = 완전 검정 #000 */
      if (opts.tm) opts.tm.querySelectorAll("[data-theme-set]").forEach(function (b) { b.setAttribute("aria-checked", b.dataset.themeSet === t); });
      if (opts.sw) opts.sw.setAttribute("aria-checked", t === "dark" ? "true" : "false");
      if (opts.ic) {
        opts.ic.innerHTML = t === "dark" ? SUN : MOON;
        opts.ic.setAttribute("aria-label", t === "dark" ? "라이트 모드로 바꾸기" : "다크 모드로 바꾸기");
        opts.ic.title = t === "dark" ? "라이트 모드" : "다크 모드";
      }
    }
    function apply(t, x, y) {
      var go = function () { root.setAttribute("data-theme", t); paint(); };
      if (!document.startViewTransition || reduce) { go(); return; }
      var r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      try {
        var vt = document.startViewTransition(go);
        vt.ready.then(function () {
          root.animate({ clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + r + "px at " + x + "px " + y + "px)"] },
            { duration: 560, easing: "cubic-bezier(.16,1,.3,1)", pseudoElement: "::view-transition-new(root)" });
        }).catch(function () {});
      } catch (er) { go(); }
    }
    function set(t, e, el) {
      if (t === cur()) return;
      try { localStorage.setItem(KEY, t); } catch (er) {}   /* #439 ③ 어디서 바꿔도 한 값(사이트 · 관리자 · 온보딩북 · 편집) */
      if (SC.onThemePick) try { SC.onThemePick(t); } catch (er) {}   /* #439 ① 계정에 저장(사이트 = siteTheme · 관리자 = adminTheme) */
      if (SC.obTheme.on) SC.obTheme.prev = t;   /* 나가도 그 모드 · #534 온보딩북도 다른 메뉴처럼 누른 자리에서 원이 퍼짐(0.3초 색 전환은 저절로 바뀔 때만) */
      clearTimeout(thFade._t); root.classList.remove("th-fade");
      var x = e && e.clientX, y = e && e.clientY;
      if (!x && !y && el) { var b = el.getBoundingClientRect(); x = b.left + b.width / 2; y = b.top + b.height / 2; }
      apply(t, x || innerWidth - 40, y || 40);
    }
    if (opts.tm) {
      opts.tm.addEventListener("click", function (e) { var b = e.target.closest("[data-theme-set]"); if (b) set(b.dataset.themeSet, e, b); });
      opts.tm.addEventListener("keydown", function (e) {
        if (!/^Arrow(Left|Right|Up|Down)$/.test(e.key)) return;
        e.preventDefault();
        var t = cur() === "dark" ? "light" : "dark", b = opts.tm.querySelector('[data-theme-set="' + t + '"]');
        set(t, null, b); b.focus();
      });
    }
    if (opts.ic) opts.ic.addEventListener("click", function (e) { set(cur() === "dark" ? "light" : "dark", e, this); });
    /* 관리자 #49: 라이트 (스위치) 다크 — 스위치를 누르거나 양옆 글자를 눌러도 바뀜 */
    if (opts.sw) {
      opts.sw.addEventListener("click", function (e) { set(cur() === "dark" ? "light" : "dark", e, this); });
      if (opts.sw.parentElement) opts.sw.parentElement.addEventListener("click", function (e) { var l = e.target.closest("[data-theme-set]"); if (l) set(l.dataset.themeSet, e, opts.sw); });
    }
    /* 11-17 사용자: 다크가 기본 — 직접 고른 적이 없으면 기기 설정과 상관없이 다크(맨 위 깜빡임 방지 스크립트도 같음) */
    paint();
    return { set: set, cur: cur };
  };

  /* #468 움직임 = 곡선 2개 · 시간 3개 (site.css · admin.css 맨 위 --ez · --ezx · --t-in · --t-out · --st 와 같은 값) */
  /* #576 스크롤 막대가 실제로 차지하는 폭을 재서 --sbg에(CSS 기본값 = 마우스 PC 10 · 손가락 0). 스타일이 다 온 뒤 다시 잼 */
  SC.sbGutter = function () {
    try {
      var d = w.document, r = d.documentElement, t = d.createElement("div");
      t.style.cssText = "position:absolute;left:-200px;top:-200px;width:80px;height:80px;overflow:scroll;visibility:hidden;pointer-events:none";
      (d.body || r).appendChild(t); var n = t.offsetWidth - t.clientWidth; t.remove();
      if (n >= 0 && n <= 24 && r.style.getPropertyValue("--sbg") !== n + "px") r.style.setProperty("--sbg", n + "px");
      return n;
    } catch (er) { return -1; }
  };
  (function () {
    var d = w.document, go = function () { SC.sbGutter(); };
    if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", go); else go();
    w.addEventListener("load", go);
  })();
  SC.EZ_IN = "cubic-bezier(.16,1,.3,1)"; SC.EZ_OUT = "cubic-bezier(.4,0,1,1)"; SC.T_IN = 520; SC.T_OUT = 160; SC.T_ST = 36;
  function rmOn(){ return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  /* 펼칠 줄 고르기: 자식이 하나뿐인 껍데기는 안으로(3겹까지), 표는 통째로 한 줄 */
  function riseItems(el){
    for (var d = 0; d < 4; d++){
      if (/^(TABLE|TBODY|THEAD|TR)$/.test(el.tagName)) return [el];
      var k = [].filter.call(el.children, function (c) { return !/^(SCRIPT|TEMPLATE|STYLE)$/.test(c.tagName) && !c.classList.contains("lr-t") && !c.classList.contains("lr-b") && c.getClientRects().length; });
      if (k.length !== 1) return k.length ? k : [el];
      el = k[0];
    }
    return [el];
  }
  /* #468 소프트 라이즈: 투명 + 14px 아래 → 제자리(0.52초 · .16,1,.3,1) · 36ms씩 · 12줄까지 차례(그 뒤는 12번째와 같이) · 화면 밖 줄은 그냥 둠 · 흐림 없음.
     transform · opacity 만 움직여 배치를 다시 계산하지 않음. 바로 위 상자가 0.5초 안에 이미 올라오는 중이면 겹쳐 올리지 않음 */
  SC.softRise = function (el, o) {
    if (!el || !el.animate || rmOn()) return;
    o = o || {};
    var now = performance.now();
    for (var p = el.parentElement; p && p !== document.body; p = p.parentElement) if (p._srAt && now - p._srAt < 500) return;
    el._srAt = now;
    var items = riseItems(el), vh = window.innerHeight, on = [];
    items.forEach(function (c) { var r = c.getBoundingClientRect(); if (r.height && r.bottom > 0 && r.top < vh) on.push(c); });   /* 먼저 다 재고 */
    /* #575 ② 올라오던 줄을 또 올리면 처음(투명 · 14px 아래)으로 건너뛰지 않고 지금 보이는 진하기 · 자리에서 이어감 — 읽는 것도 움직임을 걸기 전에 한꺼번에 */
    var mid = on.map(function (c) { if (!c._sr) return null; var cs = getComputedStyle(c), op = +cs.opacity, m = cs.transform, ty = 0; if (m && m !== "none") { var q = m.match(/matrix(3d)?\(([^)]+)\)/); if (q) { var v = q[2].split(","); ty = +(q[1] ? v[13] : v[5]) || 0; } } return op > 0.01 ? { o: op, y: ty } : null; });
    on.forEach(function (c, i) {                                                                                                  /* 그다음 움직임 */
      if (c._sr) c._sr.cancel();
      var st = mid[i];
      c._sr = c.animate([{ opacity: st ? st.o : 0, transform: "translateY(" + (st ? st.y : o.y == null ? 14 : o.y) + "px)" }, { opacity: 1, transform: "none" }],
        { duration: o.dur || SC.T_IN, delay: st ? 0 : (o.delay || 0) + Math.min(i, 11) * SC.T_ST, easing: SC.EZ_IN, fill: "backwards" });
      c._sr.onfinish = function () { if (c._sr) c._sr = null; };
    });
  };
  /* #468 ① 예전 라인 리빌 자리 = 소프트 라이즈 (.lr 상자의 .lr-c 안 줄들) — 이름은 그대로 두어 부르는 곳은 안 바꿈 */
  SC.lineReveal = function (box) {
    if (!box) return;
    box.classList.remove("wait", "go", "is-out");
    var c = box.querySelector(":scope > .lr-c") || box;
    SC.softRise(c);
  };

  /* 강의 · 자료 목록 잠금 (기획 P2 · 11-11): 저장소에는 암호로 잠근 data/*.enc.json 만 두고,
     열쇠는 세일즈온 사번 목록이 로그인한 회원 · 관리자에게만 줌. AES-GCM 256 (브라우저 내장 암호) */
  function b64e(buf){ var b = new Uint8Array(buf), s = "", i; for (i = 0; i < b.length; i += 0x8000) s += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000)); return btoa(s); }
  function b64d(str){ var s = atob(String(str || "")), b = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b; }
  function aesKey(k){ return crypto.subtle.importKey("raw", b64d(k), "AES-GCM", false, ["encrypt", "decrypt"]); }
  SC.box = {
    ok: !!(w.crypto && crypto.subtle),
    lock: function (obj, key, gate) {
      var iv = crypto.getRandomValues(new Uint8Array(12));
      return aesKey(key).then(function (k) { return crypto.subtle.encrypt({ name: "AES-GCM", iv: iv }, k, new TextEncoder().encode(JSON.stringify(obj))); })
        .then(function (ct) { return JSON.stringify({ v: 1, gate: gate || "", iv: b64e(iv), ct: b64e(ct) }) + "\n"; });
    },
    /* #482 여러 열쇠 중 맞는 것으로(온보딩북: 관리자 전용 열쇠 → 예전 사이트 열쇠). 답 = 내용 · 어느 열쇠였는지는 o.__k(0, 1 …)로 따로 */
    openAny: function (wrap, keys, which) {
      keys = [].concat(keys).filter(Boolean); var i = 0;
      function next(e) { if (i >= keys.length) return Promise.reject(e || new Error("nokey")); var n = i++; return SC.box.open(wrap, keys[n]).then(function (o) { if (which) which(n); return o; }, next); }
      return next();
    },
    open: function (wrap, key) {
      return aesKey(key).then(function (k) { return crypto.subtle.decrypt({ name: "AES-GCM", iv: b64d(wrap.iv) }, k, b64d(wrap.ct)); })
        .then(function (pt) { return JSON.parse(new TextDecoder().decode(pt)); });
    }
  };

  /* #59 숫자만 넣는 칸: 숫자 키패드(inputmode=numeric · pattern) + 붙여 넣은 숫자 아닌 글자 지움
     + 키패드가 올라오면 칸과 [로그인](폼 묶음)이 키패드 위 16px 이상에 보이게, 아래 붙는 탭 바 · 토스트도 키패드 위로(--kb) */
  (function () {
    var d = document, de = d.documentElement, vv = w.visualViewport;
    function isNum(el) { return el && el.tagName === "INPUT" && el.getAttribute("inputmode") === "numeric"; }
    d.addEventListener("input", function (e) {
      var t = e.target; if (!isNum(t)) return;
      var v = t.value.replace(/\D/g, ""), max = +t.getAttribute("maxlength") || 0;
      if (max) v = v.slice(0, max);
      if (v !== t.value) { var p = t.selectionStart, cut = t.value.length - v.length; t.value = v; try { t.setSelectionRange(Math.max(0, p - cut), Math.max(0, p - cut)); } catch (er) {} }
    }, true);
    /* 키패드 높이: 화면 높이 − 보이는 높이 (iOS는 화면이 줄지 않고 키패드가 덮음) */
    function kb() { return vv ? Math.max(0, Math.round(w.innerHeight - vv.height)) : 0; }
    function setKb() { var k = kb(); de.style.setProperty("--kb", k + "px"); de.classList.toggle("kb-up", k > 80); }
    if (vv) { vv.addEventListener("resize", setKb); }
    /* 칸이 든 묶음의 [로그인] · [저장] 같은 버튼까지 키패드 위 16px 안으로 */
    function goal(el) {
      var f = el.closest("form, .ns-in, .k-row");
      var b = f && f.querySelector('button[type="submit"], .ubtn, .k-btn:not([hidden])');
      if (!b && f && f.tagName === "FORM") b = f.querySelector("button");
      return b && b.offsetParent ? b : el;
    }
    /* iOS(카톡 인앱 포함): 키패드 위에 ▲▼✓ 줄이 화면 위로 떠서 덮음 → 그만큼 더 띄움.
       화면 높이가 안 줄어드는 웹뷰면 키패드 높이를 어림(약 400px)으로 잡음 */
    var IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    de.classList.toggle("ios", IOS);
    function viewBottom() {
      var vb = vv ? vv.offsetTop + vv.height : w.innerHeight;
      if (IOS && kb() < 80 && w.innerHeight > (w.screen ? screen.height : 800) * 0.6) vb = w.innerHeight - Math.min(420, w.innerHeight * 0.5);
      return vb - 16 - (IOS ? 60 : 0);
    }
    function covered(t) {
      var r = t.getBoundingClientRect(), top = vv ? vv.offsetTop : 0, bottom = viewBottom();
      return r.bottom > bottom ? r.bottom - bottom : (r.top < top + 8 ? r.top - top - 8 : 0);
    }
    /* 11-16: 화면 옮김은 부드럽게(동작 줄이기면 바로) */
    var RM = w.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    function glide(y) { y = Math.max(0, Math.round(y)); try { w.scrollTo({ top: y, behavior: RM ? "auto" : "smooth" }); } catch (er) { w.scrollTo(0, y); } }
    var lastK = -1;                                                  /* 11-17: 마지막으로 맞췄을 때 키패드 높이 — 거의 같으면 다시 맞추지 않음(위아래로 왔다 갔다 방지) */
    function fit(el) {
      lastK = kb();
      if (!d.contains(el) || d.activeElement !== el) return;
      setKb();
      var t = goal(el), dy;
      if (t !== el) {                                                /* 칸 ~ 버튼이 한 화면에 다 못 들어오면 칸을 먼저 */
        var h = viewBottom() - (vv ? vv.offsetTop : 0);
        if (t.getBoundingClientRect().bottom - el.getBoundingClientRect().top > h - 8) t = el;
      }
      dy = covered(t);
      if (!dy) return;
      var ys = w.scrollY; glide(ys + dy);
      setTimeout(function () {                                       /* 화면이 안 움직였거나(편집 시트 안 등) 아직 가리면 */
        if (d.activeElement !== el) return;
        if (w.scrollY === ys && covered(t) > 2) t.scrollIntoView({ block: "center", behavior: RM ? "auto" : "smooth" });   /* 창이 아니라 안쪽 칸이 스크롤되는 곳 */
      }, 200);
    }
    /* 사파리가 키패드를 올리면서 스크롤을 되돌리는 때가 있어 조금 뒤 두 번 더 맞춤 */
    function fitLater(el) { [350, 900].forEach(function (ms) { setTimeout(function () { if (cur === el) fit(el); }, ms); }); }
    var cur = null, again = null, touchAt = 0;
    function isField(t) { return t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) && !/^(checkbox|radio|button|submit|file|range|color)$/.test(t.type); }
    function coarse() { return w.matchMedia && matchMedia("(pointer:coarse)").matches; }
    /* 키패드가 올라올 때 맞추기 시작: 아래 여백 · 브랜드 칸 접기(kb-in) → 키패드가 다 올라오면 맞춤, 조금 뒤 두 번 더 */
    /* 11-16 사용자: 키패드 때문에 화면을 올린 채로 다른 메뉴를 누르면 올라간 자리가 남아 점점 위로 → 키패드가 내려가면 올리기 전 자리로 */
    var y0 = null, yTouch = 0, manual = false, actAt = 0, offT = null;
    function activate(t) {
      if (!de.classList.contains("kb-in")) { y0 = Date.now() - touchAt < 1500 ? yTouch : w.scrollY; manual = false; }
      clearTimeout(offT); de.classList.remove("kb-pad");
      cur = t; de.classList.add("kb-in"); actAt = Date.now();
      /* 로그인 화면은 브랜드 칸이 0.36초 동안 접히므로 다 접힌 뒤에 재서 맞춤(중간에 재면 한 번 더 튐) */
      var lg = d.querySelector(".lg"), hold = lg && lg.offsetParent && !IOS ? 400 : 60;
      var done = false, go = function () { if (done) return; done = true; if (vv) vv.removeEventListener("resize", go); setTimeout(function () { fit(t); fitLater(t); }, Math.max(60, hold - (Date.now() - actAt))); };
      if (vv) vv.addEventListener("resize", go);
      setTimeout(go, 450);
    }
    /* 사용자가 직접 누른 때만(1.5초 안) — 화면이 열릴 때 코드가 칸에 커서를 두는 것(키패드 안 뜸)으로는 화면을 옮기지 않음 */
    function onTouch(e) {
      if (e.type === "pointerdown" && e.pointerType === "mouse") return;
      touchAt = Date.now(); if (!de.classList.contains("kb-in")) yTouch = w.scrollY;
      /* 이미 커서가 있는 칸을 누르면 focusin이 다시 안 생김(사이트 로그인은 사번 칸에 커서를 먼저 둠) → 여기서 시작 */
      var t = e.target && e.target.closest ? e.target.closest("input, textarea, select") : null;
      /* 누르는 도중에 화면이 바뀌면 손가락 밑 칸이 달라져 커서가 빠짐 → 손을 뗀 뒤(0.4초) 아직 그 칸이면 시작 */
      if (isField(t) && d.activeElement === t && coarse() && !de.classList.contains("kb-in")) {
        pend = t;                                                    /* 11-16: 손을 떼는 순간 바로(키패드와 함께 움직이게), 못 받으면 0.4초 뒤 */
        setTimeout(function () { if (pend === t) { pend = null; if (d.activeElement === t && !de.classList.contains("kb-in")) activate(t); } }, 400);
      }
    }
    var pend = null;
    function onLift() { var t = pend; if (!t) return; pend = null; setTimeout(function () { if (d.activeElement === t && !de.classList.contains("kb-in")) activate(t); }, 0); }
    d.addEventListener("touchend", onLift, { passive: true, capture: true });
    d.addEventListener("pointerup", function (e) { if (e.pointerType !== "mouse") onLift(); }, { passive: true, capture: true });
    d.addEventListener("touchstart", onTouch, { passive: true, capture: true });
    d.addEventListener("pointerdown", onTouch, { passive: true, capture: true });
    d.addEventListener("focusin", function (e) {
      var t = e.target; if (!isField(t) || !coarse()) return;
      cur = t;
      if (Date.now() - touchAt > 1500 && kb() < 80) return;           /* 코드가 둔 커서: 키패드가 실제로 올라오면(아래 resize) 그때 맞춤 */
      activate(t);
    });
    /* 키패드가 올라온 동안 사용자가 직접 화면을 끌어 내리면 그 자리를 존중(되돌리지 않음) */
    d.addEventListener("touchmove", function (e) { if (de.classList.contains("kb-in") && !isField(e.target)) manual = true; }, { passive: true, capture: true });
    /* 키패드가 내려갔을 때 올리기 전 자리로 — 아래 여백(kb-pad)은 돌아온 뒤에 뺌(먼저 빼면 화면이 뚝 잘려 튐) */
    /* 11-24 사용자(아이폰): 돌아올 때 뚝뚝 끊김 — ① 키패드가 내려가는 중에 같이 움직이면 사파리가 보이는 자리를 스스로 옮기며 서로 부딪힘
       ② 사파리 smooth 스크롤이 0.42초보다 길면 아래 여백(kb-pad)이 먼저 빠져 남은 거리를 한 번에 건너뜀
       → 키패드가 다 내려간 뒤에 시작 · 매 장 직접 옮기는 움직임(길이를 정함) · 여백은 움직임이 끝난 뒤 뺌 · 그 사이 손가락이 닿으면 멈춤 */
    var bk = null;
    function back(y, end) {
      if (bk) bk.stop = true;
      var y1 = w.scrollY, dy = y - y1, T = Math.min(560, 300 + Math.abs(dy) * 0.5), t0 = 0, me = { stop: false }; bk = me;
      if (RM || Math.abs(dy) < 2) { w.scrollTo(0, y); bk = null; end(); return; }
      var ez = function (k) { return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
      var f = (function (ts) { if (me.stop) { end(); return; } if (!t0) t0 = ts; var k = Math.min(1, (ts - t0) / T);
        w.scrollTo(0, Math.round(y1 + dy * ez(k))); if (k < 1) requestAnimationFrame(f); else { bk = null; end(); } }); requestAnimationFrame(f);
    }
    d.addEventListener("touchstart", function () { if (bk) bk.stop = true; }, { passive: true, capture: true });
    function settle(keepFocus) {
      if (!de.classList.contains("kb-in")) return;
      if (!keepFocus) cur = null;
      var y = y0; y0 = null;
      var lgm = d.body && d.body.classList.contains("login-mode");   /* 로그인 화면은 한 화면짜리 — 끌어 내렸어도 제자리로 */
      if (y == null && lgm) y = 0;
      if (y != null && (!manual || lgm) && w.scrollY > y + 2) {
        de.classList.add("kb-pad"); de.classList.remove("kb-in"); clearTimeout(offT);
        back(y, function () { if (de.classList.contains("kb-in")) return; de.classList.remove("kb-pad"); if (w.scrollY > y + 2) w.scrollTo(0, y); setKb(); });
      } else de.classList.remove("kb-in");
    }
    var waitDown = null;
    d.addEventListener("focusout", function () {
      setTimeout(function () {
        var a = d.activeElement;
        if (!isField(a) && de.classList.contains("kb-in")) {
          /* 키패드가 아직 내려가는 중이면 다 내려간 뒤(아래 resize)에 — 신호가 안 오면 0.9초 뒤 */
          if (vv && kb() > 80) { cur = null; clearTimeout(waitDown); waitDown = setTimeout(function () { settle(false); setKb(); }, 900); }
          else settle(false);
        }
        else if (!isField(a)) cur = null;
        setKb();
      }, 160);
    });
    /* 11-24 사용자(아이폰): 키패드만 내려가고 칸에는 커서가 남는 때(포커스가 안 빠짐 → focusout 없음) 화면이 올라간 채 고정됐음
       → 보이는 높이가 다시 화면 높이로 돌아오면(키패드 내려감) 칸에 커서가 있어도 제자리로. 다시 누르면 처음처럼 맞춤 */
    var kbWas = false, downT = null;
    if (vv) vv.addEventListener("resize", function () {
      var k = kb();
      if (k > 80) { kbWas = true; clearTimeout(downT); return; }
      if (!kbWas) return;
      clearTimeout(downT);
      downT = setTimeout(function () { if (kb() > 80) return; kbWas = false; clearTimeout(waitDown); settle(isField(d.activeElement)); setKb(); }, 120);
    });
    /* 키패드 위 줄(자동 완성 · ▲▼✓)이 늦게 붙어 높이가 또 바뀌거나, 커서만 있던 칸에서 키패드가 올라오면 다시 맞춤 */
    if (vv) vv.addEventListener("resize", function () {
      if (!cur || d.activeElement !== cur) return;
      if (kb() > 80 && !de.classList.contains("kb-in")) { activate(cur); return; }
      if (Date.now() - actAt < 420) return;                          /* 처음 맞춤 전(접히는 중)에는 기다림 */
      if (lastK >= 0 && Math.abs(kb() - lastK) < 40) return;         /* 화면 높이가 거의 그대로면(사파리가 스스로 옮기는 중 등) 손대지 않음 */
      clearTimeout(again); again = setTimeout(function () { if (cur) fit(cur); }, 120);
    });
  })();

  w.SC = SC;
})(window);
