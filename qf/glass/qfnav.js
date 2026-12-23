/* قيد فريد: زر الرجوع وأزرار الشريط زي نسخة المدارس (QFN) */
(function () {
  if (window.qfBack || typeof window.go !== 'function') return;
  var IM = window.QFN = { st: [], dirty: 0, mdirty: 0, last: undefined, np: 0 };
  function cur() { try { return CUR; } catch (e) { return ''; } }
  function logged() {
    try { if (typeof TOKEN !== 'undefined') return !!TOKEN; } catch (e) {}
    try { if (typeof T !== 'undefined') return !!T; } catch (e) {}
    return true;
  }
  function vis(el) { return !!el && getComputedStyle(el).display !== 'none' && !el.classList.contains('hide'); }
  function openM() { var ids = ['cf', 'md', 'modal'], i, e; for (i = 0; i < ids.length; i++) { e = document.getElementById(ids[i]); if (vis(e)) return e; } return null; }
  function closeM(e) { if (e.id === 'modal' && typeof window.closeModal === 'function') window.closeModal(); else e.style.display = 'none'; }
  var SV = /حفظ|احفظ|اعتمد|سجّل|سجل |ترحيل|رحّل|تأكيد/;
  function hasSave(r) { return !!r && [].some.call(r.querySelectorAll('button'), function (b) { return SV.test(b.textContent || ''); }); }
  function track(ev) {
    var t = ev.target; if (!t || !t.matches || !t.matches('input,textarea,select')) return;
    if (/^(search|checkbox|radio|file)$/.test(t.type)) return;
    if (/q$|srch|search|flt|filter|navQ/i.test(t.id || '') || /بحث|ابحث|دوّر|دور ب|فلتر/.test(t.placeholder || '')) return;
    var md = t.closest('#md,#modal,#cf'), r = md || t.closest('#view'); if (!r || !hasSave(r)) return;
    if (md) IM.mdirty = 1; else IM.dirty = 1;
  }
  document.addEventListener('input', track, true);
  document.addEventListener('change', function (ev) { if (ev.target && ev.target.tagName === 'SELECT') track(ev); }, true);
  document.addEventListener('click', function (ev) { var b = ev.target.closest && ev.target.closest('button'); if (b && SV.test(b.textContent || '')) { IM.dirty = 0; IM.mdirty = 0; } }, true);
  var _go = window.go;
  window.go = function (k, a) {
    var c = cur();
    if (!logged()) IM.st = [];
    else if (!IM.np && c && (c !== k || (a !== undefined && a !== IM.last))) {
      var t = IM.st[IM.st.length - 1]; if (!t || t.k !== c || t.a !== IM.last) IM.st.push({ k: c, a: IM.last });
      if (IM.st.length > 40) IM.st.shift();
    }
    IM.last = a; IM.dirty = 0; IM.mdirty = 0;
    var r = _go.apply(this, arguments); btn(); return r;
  };
  function btn() { var b = document.getElementById('imBk'); if (b) b.hidden = !IM.st.length; }
  function ask(msg, ok) {
    var w = document.createElement('div'); w.className = 'qfnAsk';
    w.innerHTML = '<div class="qfnBox"><b>⚠️ بيانات لم تُحفظ</b><p>' + msg + '</p><div class="qfnRow"><button class="btn s" data-n="1">البقاء في الشاشة</button><button class="btn" data-y="1" style="background:#d64545;color:#fff">الرجوع دون حفظ</button></div></div>';
    w.querySelector('[data-n]').onclick = function () { w.remove(); };
    w.querySelector('[data-y]').onclick = function () { w.remove(); ok(); };
    document.body.appendChild(w);
  }
  function nav(k, a) { IM.np = 1; try { window.go(k, a); } finally { IM.np = 0; } btn(); }
  function back() {
    var m = openM();
    if (m) { if (IM.mdirty) ask('أدخلت بيانات في هذه النافذة ولم تحفظها. إذا رجعت الآن ستضيع.', function () { IM.mdirty = 0; closeM(m); }); else closeM(m); return true; }
    if (!logged()) return false;
    if (!IM.st.length) { if (cur() !== 'home') { nav('home'); return true; } return false; }
    var doIt = function () { var p = IM.st.pop(); nav(p.k, p.a); };
    if (IM.dirty) ask('أدخلت بيانات في هذه الشاشة ولم تحفظها. إذا رجعت إلى الشاشة السابقة ستضيع.', function () { IM.dirty = 0; doIt(); }); else doIt();
    return true;
  }
  window.qfBack = back;
  function help() { var k = document.querySelector('#nav [data-go="learn"],#nav [data-k="learn"]') ? 'learn' : 'help'; window.go(k); }
  function addBtns() {
    var ti = document.getElementById('title'); if (!ti || document.getElementById('imBk')) return;
    var b = document.createElement('button'); b.id = 'imBk'; b.type = 'button'; b.className = 'btn s sm'; b.title = 'رجوع إلى الشاشة السابقة'; b.setAttribute('aria-label', 'رجوع');
    b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    b.hidden = true; b.onclick = back; var pv = ti.previousElementSibling, ref = pv && pv.classList && pv.classList.contains('qftop') ? pv : ti; ti.parentNode.insertBefore(b, ref);
    if (!document.getElementById('qfTour')) {
      var pal = null, h = document.createElement('button');
      ['#themeB', '#top [title="الوضع"]', '#top [title="الوضع الليلي"]', '#palB', '#top [title="ألوان الواجهة"]', '#top [title="لون الواجهة"]'].some(function (q) { pal = document.querySelector(q); return !!pal; });
      h.id = 'qfTour'; h.type = 'button'; h.className = 'btn s sm'; h.title = 'تعلّم البرنامج'; h.textContent = '❓'; h.onclick = help;
      if (pal && pal.parentNode) pal.parentNode.insertBefore(h, pal.nextSibling);
    }
  }
  addBtns();

  /* ---------- شكل الجوال زي المدارس: شريط سفلي + ورقة «المزيد» (مع الشكل الزجاجي بس) ---------- */
  (function () {
    var SKIP = /^(home|help|learn|chat|settings|set|users|log|ichat)$/;
    function links() { return [].slice.call(document.querySelectorAll('#nav a[data-go],#nav a[data-k],#nav a[id^="n_"]')).filter(function (a) { return a.offsetParent !== null || a.style.display !== 'none'; }); }
    function key(a) { return a.getAttribute('data-go') || a.getAttribute('data-k') || (a.id || '').slice(2); }
    function lab(a) { var t = a.querySelector('.nt'); return ((t ? t.textContent : a.textContent) || '').replace(/^[^\u0600-\u06FFa-zA-Z0-9]+/, '').trim(); }
    function ico(a) { var i = a.querySelector('.ni,.ei'); if (i) return i.textContent.trim(); var m = (a.textContent || '').trim().match(/^[^\u0600-\u06FFa-zA-Z0-9\s]+/); return m ? m[0] : '•'; }
    /* عنوان الشريط السفلي: الجزء الأول قبل واو العطف، وسطران بدل القص */
    function sl(t) { t = t.replace(/\s*\(.*$/, ''); return t.length > 13 ? t.split(/ و(?=[\u0600-\u06FF]{3})/)[0] : t; }
    var bar = document.createElement('nav'); bar.id = 'qfTab';
    function draw() {
      if (!logged()) { bar.innerHTML = ''; return; }
      var L = links(), h = L.filter(function (a) { return key(a) === 'home'; })[0], W = window.QFN_TAB || [], o = L.filter(function (a) { return !SKIP.test(key(a)); }).sort(function (a, b) { var i = W.indexOf(key(a)), j = W.indexOf(key(b)); return (i < 0 ? 99 : i) - (j < 0 ? 99 : j); }).slice(0, 2), x = [];
      if (h) x.push(['home', '🏠', 'الرئيسية']);
      if (o[0]) x.push([key(o[0]), ico(o[0]), sl(lab(o[0]))]);
      x.push(['__add', '＋', 'إضافة']);
      if (o[1]) x.push([key(o[1]), ico(o[1]), sl(lab(o[1]))]);
      x.push(['__more', '☰', 'المزيد']);
      bar.innerHTML = x.map(function (t) { return '<a data-t="' + t[0] + '"' + (t[0] === '__add' ? ' class="fab"' : '') + '><i>' + t[1] + '</i><span>' + t[2] + '</span></a>'; }).join('');
      mark();
    }
    function mark() { var c = cur(); [].forEach.call(bar.children, function (a) { a.classList.toggle('on', a.getAttribute('data-t') === c); }); }
    function close() { var x = document.getElementById('qfSh'); if (x) x.remove(); }
    function sheet(t, it) {
      close(); var w = document.createElement('div'); w.id = 'qfSh';
      w.innerHTML = '<div class="bg"></div><div class="pn"><div class="gr"></div><b class="tt">' + t + '</b><div class="its">' + it.map(function (x, i) { return '<button type="button" data-i="' + i + '"><i>' + x[0] + '</i><span>' + x[1] + '</span></button>'; }).join('') + '</div></div>';
      document.body.appendChild(w); w.querySelector('.bg').onclick = close;
      [].forEach.call(w.querySelectorAll('[data-i]'), function (b) { b.onclick = function () { var f = it[+b.getAttribute('data-i')][2]; close(); setTimeout(f, 30); }; });
      requestAnimationFrame(function () { w.classList.add('on'); });
    }
    function clk(el) { return function () { if (el) el.click(); }; }
    function q(s) { return document.querySelector(s); }
    function more() {
      var L = [['📋', 'القائمة الكاملة', clk(q('#menu'))]], p = q('#palB,#top [title="لون الواجهة"],#top [title="ألوان الواجهة"]'), d = q('#themeB,#top [title="الوضع"]'), r = q('#rfB,#top [title="تحديث"]'), o = q('#outB,#top .btn.d');
      if (p) L.push(['🎨', 'ألوان الواجهة', clk(p)]);
      if (d) L.push([document.body.classList.contains('dark') ? '☀️' : '🌙', document.body.classList.contains('dark') ? 'الوضع النهاري' : 'الوضع الليلي', clk(d)]);
      if (r) L.push(['🔄', 'تحديث البيانات', clk(r)]);
      L.push(['🎓', 'تعلّم البرنامج', help]);
      if (o) L.push(['🚪', 'تسجيل الخروج', clk(o)]);
      sheet('المزيد', L);
    }
    function add() {
      var B = [].slice.call(document.querySelectorAll('#topAct button,#topAct a')).filter(function (b) { return b.offsetParent !== null; });
      if (!B.length && typeof window.qmenu === 'function') return window.qmenu();
      if (!B.length) B = [].slice.call(document.querySelectorAll('#view button,#view a')).filter(function (b) { return b.offsetParent !== null && /جديد|إضافة|اضافة|^\s*\+/.test(b.textContent || ''); });
      if (!B.length) { if (cur() !== 'home') window.go('home'); return; }
      sheet('إضافة جديدة', B.slice(0, 12).map(function (b) { var t = (b.textContent || '').trim(), m = t.match(/^[^\u0600-\u06FFa-zA-Z0-9\s]+/); return [m ? m[0] : '＋', t.replace(/^[^\u0600-\u06FFa-zA-Z0-9]+/, '').trim() || 'إضافة', clk(b)]; }));
    }
    bar.addEventListener('click', function (e) {
      var a = e.target.closest('[data-t]'); if (!a) return; e.preventDefault(); var k = a.getAttribute('data-t');
      if (k === '__more') more(); else if (k === '__add') add(); else { close(); window.go(k); window.scrollTo(0, 0); }
      mark();
    });
    document.body.appendChild(bar);
    var _g2 = window.go; window.go = function () { var r = _g2.apply(this, arguments); setTimeout(function () { if (!bar.children.length) draw(); else mark(); }, 0); return r; };
    var nv = document.getElementById('nav'); if (nv) new MutationObserver(function () { requestAnimationFrame(draw); }).observe(nv, { childList: true });
    draw();
  })();
  document.addEventListener('keydown', function (e) { if (e.altKey && e.key === 'ArrowRight' && logged()) { e.preventDefault(); back(); } });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('#side .brand,#side .qfside'); if (!b || !logged()) return;
    if (e.target.closest('a,button,input,select')) return;
    window.go('home'); if (typeof window.sb === 'function') { try { window.sb(0); } catch (x) {} } else { var s = document.getElementById('side'); if (s) s.classList.remove('open'); }
  });
  [].forEach.call(document.querySelectorAll('#side .brand,#side .qfside'), function (x) { x.title = 'الرئيسية'; x.style.cursor = 'pointer'; });
  var st = document.createElement('style');
  st.textContent = '#imBk{display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto}#imBk svg{width:18px;height:18px}#imBk[hidden]{display:none!important}' +
    '.qfnAsk{position:fixed;inset:0;z-index:99999;background:rgba(10,14,30,.45);display:flex;align-items:center;justify-content:center;backdrop-filter:blur(4px)}' +
    '.qfnBox{background:var(--c,#fff);color:var(--t,#222);border-radius:18px;padding:18px 20px;max-width:420px;width:92%;box-shadow:0 20px 60px rgba(0,0,0,.25);font:inherit;line-height:1.8}' +
    '.qfnBox p{margin:6px 0 14px}.qfnRow{display:flex;gap:8px;flex-wrap:wrap}body.dark .qfnBox{background:#1d2433;color:#e8ecf4}';
  st.textContent += '#qfTab,#qfSh{display:none}#qfTab:empty{display:none!important}#qfSh{position:fixed;inset:0;z-index:9500}body.qfg #qfSh{display:block}#qfSh .bg{position:absolute;inset:0;background:rgba(5,6,20,.5);opacity:0;transition:opacity .2s}#qfSh .pn{position:absolute;left:0;right:0;bottom:0;padding:10px 16px calc(18px + env(safe-area-inset-bottom));border-radius:26px 26px 0 0;background:var(--c,#fff);color:var(--t,#222);box-shadow:0 -20px 50px rgba(0,0,0,.3);transform:translateY(100%);transition:transform .25s cubic-bezier(.2,.8,.2,1)}body.dark #qfSh .pn{background:#1d2433;color:#e8ecf4}#qfSh.on .bg{opacity:1}#qfSh.on .pn{transform:none}#qfSh .gr{width:44px;height:5px;border-radius:9px;background:rgba(0,0,0,.15);margin:0 auto 12px}#qfSh .tt{display:block;font-size:17px;font-weight:800;margin:0 4px 12px}#qfSh .its{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}#qfSh .its button{display:flex;flex-direction:column;align-items:center;gap:6px;padding:14px 6px;border-radius:18px;border:1px solid rgba(0,0,0,.08);background:color-mix(in srgb,var(--qa,#6d4bd8) 8%,transparent);color:inherit;font:inherit;font-size:13px;font-weight:700;cursor:pointer}#qfSh .its button i{font-style:normal;font-size:22px}' +
    '@media(max-width:820px){body.qfg #qfTab{display:flex;align-items:center;position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:48;height:64px;padding:0 6px;border-radius:24px;background:rgba(255,255,255,.92);border:1px solid rgba(0,0,0,.06);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);box-shadow:0 14px 40px rgba(0,0,0,.2)}body.qfg.dark #qfTab{background:rgba(24,28,44,.92)}#qfTab a{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:11px;font-weight:700;color:var(--m,#777);text-decoration:none;cursor:pointer;min-width:0}#qfTab a span{max-width:100%;overflow:hidden;text-align:center;line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow-wrap:anywhere}#qfTab a i{font-style:normal;font-size:20px;line-height:1}#qfTab a.on{color:var(--qa,var(--p))}#qfTab a.fab{flex:none;width:58px;height:58px;margin-top:-30px;border-radius:20px;background:linear-gradient(135deg,var(--qa,var(--p)),var(--qb,var(--p2,var(--p))));color:#fff;border:4px solid #fff;box-shadow:0 10px 26px rgba(0,0,0,.25)}#qfTab a.fab span{display:none}#qfTab a.fab i{font-size:26px}' +
    'body.qfg #view{padding-bottom:calc(100px + env(safe-area-inset-bottom))!important}body.qfg #toast{bottom:calc(90px + env(safe-area-inset-bottom))!important}body.qfg #fab{display:none!important}body.qfg #top #menu,body.qfg #top #rfB,body.qfg #top [title="تحديث"],body.qfg #top #palB,body.qfg #top [title="لون الواجهة"],body.qfg #top #themeB,body.qfg #top [title="الوضع"],body.qfg #qfTour{display:none!important}}';
  document.head.appendChild(st);
})();
