/* قيد فريد: طبقة الشكل المشتركة. كل طفرة شكل تُضاف هنا فتصل إلى كل البرامج دون نشر أي برنامج.
   MODE: 0 = مقفولة، 1 = نسخ العرض فقط، 2 = كل البرامج. OFF = رموز شركات تُستثنى.
   يُولَّد من ui/build.py فلا يُعدَّل يدويًا. */
(function () {
  if (window.QFUI) return; var MODE = window.QFUI_MODE == null ? 0 : window.QFUI_MODE, OFF = [], DEMO = ['canteen-demo', '101', 'labor-demo'];
  if (!MODE) return;
  var id = ''; [].some.call(document.scripts, function (s) { if (s.src) return false; var m = /\/qf\/(?!go|glass|office|me)[\w-]+\/([\w-]+)"/.exec(s.textContent.slice(0, 400)); if (m) id = m[1]; return !!m; });
  if (OFF.indexOf(id) >= 0 || (MODE === 1 && DEMO.indexOf(id) < 0)) return;
  var Q = window.QFUI = { v: 1, id: id, err: [] };
  function css(i, t) { if (document.getElementById(i)) return false; var s = document.createElement('style'); s.id = i; s.textContent = t; document.head.appendChild(s); return true; }
  function run(i, c, J) { if (!css(i, c)) return; J.forEach(function (f) { try { f(); } catch (e) { Q.err.push(i + ': ' + e.message); } }); }
  function A() {
    run("topbar352","\n/* الشريط العلوي: عنوان، ثم بحث، ثم شريط أدوات واحد ملتصق بيسار الشاشة ومقسّم إلى مجموعات */\n@media(min-width:821px){\nhtml body #top{gap:16px!important;padding-left:50px!important}\nhtml body #top #title{flex:none!important;margin:0!important;max-width:260px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\nhtml body #top #qxSP{flex:1 1 0!important;width:auto!important;min-width:0!important;max-width:720px!important;margin:0 auto!important;overflow:hidden}\nhtml body #top .tb{display:flex!important;align-items:center!important;flex:none!important;gap:2px!important;height:44px;box-sizing:border-box;margin:0!important;margin-inline-start:auto!important;padding:0 5px!important;background:var(--qcard,var(--c,#fff));border:1px solid var(--qline,var(--l,#dde));border-radius:14px}\nhtml body #top .tb>.ib,html body #top .tb #qfSupB{display:inline-flex!important;align-items:center!important;justify-content:center!important;position:relative;width:36px!important;height:34px!important;min-width:0!important;padding:0!important;margin:0!important;line-height:0!important;border:0!important;border-radius:10px!important;background:transparent!important;box-shadow:none!important}\nhtml body #top .tb #qfSupB{color:var(--qtx,var(--t,inherit))!important}\nhtml body #top .tb>.ib:hover,html body #top .tb #qfSupB:hover{background:color-mix(in srgb,var(--qa,#6a5cff) 16%,transparent)!important}\nhtml body #top .tb>.ib::before{margin:0!important;flex:none}\n/* فواصل المجموعات */\nhtml body #top .tb>#mwa,html body #top .tb>#palb,html body #top .tb>#pwrb{margin-inline-start:13px!important}\nhtml body #top .tb>#mwa::after,html body #top .tb>#palb::after,html body #top .tb>#pwrb::after{content:\"\";position:absolute;inset-inline-start:-8px;top:7px;height:20px;width:1px;background:currentColor;opacity:.18;color:var(--qtx,var(--t,#334));pointer-events:none}\nhtml body #top .tb>#bell .bd{top:-3px!important;left:auto!important;right:auto!important;inset-inline-end:0!important;min-width:16px!important;height:16px!important;line-height:16px!important;padding:0 4px!important;font-size:10px!important;box-sizing:border-box}\n/* مربع البحث ظاهر، فلا حاجة إلى زر عدسة مكرر */\nhtml body #top .tb>#qxS{display:none!important}\nhtml body #top .tb #qfSupB .qsi,html body #top .tb #qfSupB .qsl{display:none!important}\nhtml body #top .tb #qfSupB::before{content:\"\"!important;display:block!important;width:20px;height:20px;background:currentColor;-webkit-mask:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 14v-2a8 8 0 0 1 16 0v2'/%3E%3Crect x='3' y='13' width='4' height='6' rx='1.6'/%3E%3Crect x='17' y='13' width='4' height='6' rx='1.6'/%3E%3Cpath d='M19 19a5 3 0 0 1-5 2h-2'/%3E%3C/svg%3E\") center/contain no-repeat;mask:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 14v-2a8 8 0 0 1 16 0v2'/%3E%3Crect x='3' y='13' width='4' height='6' rx='1.6'/%3E%3Crect x='17' y='13' width='4' height='6' rx='1.6'/%3E%3Cpath d='M19 19a5 3 0 0 1-5 2h-2'/%3E%3C/svg%3E\") center/contain no-repeat}\n}\n@media(min-width:821px) and (max-width:1180px){\nhtml body #top{gap:10px!important}\nhtml body #top #title{max-width:170px}\nhtml body #top #qxSP kbd{display:none!important}\nhtml body #top .tb>.ib,html body #top .tb #qfSupB{width:31px!important}\nhtml body #top .tb>#mwa,html body #top .tb>#palb,html body #top .tb>#pwrb{margin-inline-start:9px!important}\nhtml body #top .tb>#mwa::after,html body #top .tb>#palb::after,html body #top .tb>#pwrb::after{inset-inline-start:-6px}\n}\n@media(min-width:821px) and (max-width:940px){\nhtml body #top #qxSP{display:none!important}\nhtml body #top .tb>#qxS{display:inline-flex!important}\n}\n",[]);
    run("bell355","\n/* التنبيهات: قائمة منسدلة تحت الجرس على الكمبيوتر */\n@media(min-width:821px){\nhtml body .modal.bl9{background:transparent!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;animation:none!important;padding:0!important;overflow:hidden!important;display:block!important}\nhtml body .modal.bl9>.mbox{position:absolute!important;margin:0!important;padding:0!important;max-width:none!important;border-radius:16px!important;display:flex;flex-direction:column;overflow:hidden!important;background:var(--qcard,var(--c,#fff));box-shadow:0 18px 50px -10px rgba(10,12,40,.38),0 2px 8px rgba(10,12,40,.12)!important;animation:bl9in .16s ease-out both!important;transform-origin:var(--ax,50%) 0}\nhtml body.dark .modal.bl9>.mbox{background:color-mix(in srgb,var(--qs,#1a1c40) 40%,#0b0c22)!important}\n@keyframes bl9in{from{opacity:0;transform:translateY(-6px) scale(.98)}to{opacity:1;transform:none}}\n.bl9ar{position:absolute;width:14px;height:14px;transform:rotate(45deg);background:var(--qcard,var(--c,#fff));border:1px solid var(--qline,var(--l,#dde));border-inline-end:0;border-bottom:0;z-index:1;animation:mf .16s ease both}\nbody.dark .bl9ar{background:color-mix(in srgb,var(--qs,#1a1c40) 40%,#0b0c22)}\nhtml body .bl9 .bl9h{display:flex;align-items:center;gap:8px;padding:13px 16px 9px;flex:none}\n.bl9 .bl9h b{font-size:18px;font-weight:800;color:var(--qtx,var(--t))}\n.bl9 .bl9h span{font-size:12.5px;color:var(--qmu,var(--m))}\n.bl9 .bl9h button{margin-inline-start:auto;width:30px;height:30px;border:0;border-radius:50%;background:color-mix(in srgb,var(--qtx,#223) 8%,transparent);color:var(--qtx,var(--t));font-size:14px;line-height:1;cursor:pointer;padding:0}\n.bl9 .bl9l{overflow:auto;overscroll-behavior:contain;padding:0 8px 10px;flex:1 1 auto;min-height:0}\n.bl9 .bl9s{font-size:13.5px;font-weight:800;color:var(--qtx,var(--t));padding:8px 8px 4px}\n.bl9 .bl9e{padding:26px 12px;text-align:center;color:var(--qmu,var(--m))}\nhtml body .bl9 .rem{display:flex;flex-wrap:wrap;align-items:center;gap:6px 11px;margin:0!important;border:0;background:transparent;box-shadow:none;position:relative;--k:var(--t0)}\n.bl9{--t0:#3b82f6;--t1:#e5484d;--t2:#f08c1a;--t3:#12a37f}\n.bl9 .rem.k1{--k:var(--t1)}.bl9 .rem.k2{--k:var(--t2)}.bl9 .rem.k3{--k:var(--t3)}\nhtml body .bl9 .rem.lk{cursor:pointer}\nhtml body .bl9 .rem.lk .tx b::before{content:\"‹\";float:left;margin-inline-start:8px;font-size:17px;line-height:1.2;opacity:.45}\nhtml body .bl9 .rem:focus-visible{outline:2px solid var(--k);outline-offset:-2px}\n.bl9 .rem .i9{flex:none;display:grid;place-items:center}.bl9 .rem .i9 svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}\nhtml body .bl9 .rem .tx{flex:1 1 0;min-width:0}\nhtml body .bl9 .rem .tx b{display:block;font-size:14px;font-weight:700;line-height:1.5;color:var(--qtx,var(--t))}\nhtml body .bl9 .rem .tx small{display:block;font-size:12px;line-height:1.6;color:var(--qmu,var(--m))}\n.bl9 .p9{flex:none;font-size:11.5px;font-weight:800;line-height:1;padding:6px 10px;border-radius:99px;white-space:nowrap;color:color-mix(in srgb,var(--k) 82%,#000);background:color-mix(in srgb,var(--k) 15%,transparent)}\nbody.dark .bl9 .p9{color:color-mix(in srgb,var(--k) 60%,#fff);background:color-mix(in srgb,var(--k) 26%,transparent)}\n.bl9 .bl9b{flex:1 0 100%;display:flex;flex-wrap:wrap;gap:6px}\nhtml body .bl9 .bl9b .btn{font-size:12px!important;padding:5px 13px!important;min-height:0!important;margin:0!important;border-radius:99px!important;box-shadow:none!important}\n.bl9 .rem.nw .tx b::after{content:\"\";display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--t1);margin-inline-start:7px;vertical-align:middle}\n.bl9 .f9{display:flex;gap:6px;padding:0 14px 10px;flex:none}\n.bl9 .f9 button{border:0;border-radius:99px;font:inherit;font-size:12.5px;font-weight:700;padding:6px 13px;cursor:pointer;background:color-mix(in srgb,var(--qtx,#223) 7%,transparent);color:var(--qtx,var(--t))}\n.bl9 .f9 button.on{background:var(--qa,var(--p));color:#fff}\n/* ---- أ: رأس بلون المدرسة */\n.modal.skA .bl9h{background:var(--qg,linear-gradient(135deg,var(--p),var(--p2)));padding:16px 18px 50px!important}\n.modal.skA .bl9h b{color:#fff;font-size:20px}.modal.skA .bl9h span{color:#ffffffd9}.modal.skA .bl9h button{background:#ffffff2e;color:#fff}\n.modal.skA .f9{margin:-40px 14px 8px;padding:5px;background:var(--qcard,#fff);border-radius:99px;box-shadow:0 6px 18px -6px rgba(10,12,40,.35);z-index:1}\nbody.dark .modal.skA .f9{background:#1b1d3c}\n.modal.skA .f9 button{flex:1;background:transparent;padding:8px 6px}\n.modal.skA .f9 button.on{background:var(--qa,var(--p));color:#fff}\n.modal.skA .rem{padding:11px 8px!important;border-bottom:1px solid var(--qline,var(--l))!important;border-radius:0!important}\n.modal.skA .rem:last-child{border-bottom:0!important}\n.modal.skA .rem:hover{background:color-mix(in srgb,var(--qa,var(--p)) 6%,transparent)!important}\n.modal.skA .i9{width:42px;height:42px;border-radius:13px;color:#fff;background:linear-gradient(145deg,color-mix(in srgb,var(--k) 78%,#fff),var(--k));box-shadow:0 5px 12px -5px var(--k)}\n.modal.skA .bl9b{padding-inline-start:53px}\nhtml body .modal.skA .bl9ar{background:var(--qa,var(--p));border-color:transparent}\nhtml body #top .tb>#bell.bl9on{background:color-mix(in srgb,var(--qa,#6a5cff) 20%,transparent)!important}\n}\n",[function(){
/* التنبيهات تحت الجرس: تُفتح فورًا مما هو محمّل، ثم تُحدَّث من الخادم. الجوال يبقى كما هو */
(function () {
  if (typeof bell !== 'function' || typeof modal !== 'function') return;
  var old = bell, cur = null;
  function shut() { if (cur) cur.remove(); }
  function place(m) {
    var b = document.getElementById('bell'), t = document.querySelector('#top .tb'), x = m.querySelector('.mbox'), a = m.querySelector('.bl9ar'); if (!b || !t || !x) return;
    var br = b.getBoundingClientRect(), tr = t.getBoundingClientRect(), w = Math.min(Math.max(tr.width, 400), innerWidth - 24), c = br.left + br.width / 2;
    var l = Math.max(12, Math.min(tr.left, innerWidth - w - 12)), y = tr.bottom + 10;
    x.style.cssText += ';width:' + w + 'px!important;left:' + l + 'px;right:auto;top:' + y + 'px;max-height:' + Math.min(innerHeight - y - 16, 680) + 'px!important';
    x.style.setProperty('--ax', (c - l) + 'px'); a.style.left = (c - 7) + 'px'; a.style.top = (y - 6) + 'px';
  }
  var FT = 'all', IC = {
    id: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="11" r="2"/><path d="M6 16c.6-1.6 1.700-2.300 3-2.300s2.400.7 3 2.300M15 10h3M15 14h3"/>', doc: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l3 3"/>', ppl: '<circle cx="9" cy="8" r="3.200"/><path d="M3 20c.5-3.700 2.800-5.500 6-5.500s5.500 1.800 6 5.500M16 5.200a3 3 0 0 1 0 5.700M18 14.800c1.800.8 2.700 2.500 3 5.200"/>',
    cal: '<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M4 10h16M8 3v4M16 3v4"/>', cash: '<rect x="3" y="6" width="18" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.600"/>', call: '<path d="M6 3h3l2 5-2.500 1.500a12 12 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3C10 21 3 14 3 6a3 3 0 0 1 3-3z"/>',
    warn: '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.1"/>', bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20.500h4"/>' };
  function icOf(t) { return /إقامة/.test(t) ? 'id' : /كلمة (ال)?سر/.test(t) ? 'key' : /متابع|اتصال/.test(t) ? 'call' : /وديعة|بنك|سيولة|رصيد|قسط|أقساط/.test(t) ? 'cash' : /قيد|إهلاك|إيراد|تأمينات|راتب|رواتب/.test(t) ? 'cal' : /رخصة|عقد|فاتور|سند|ضريب|سجل/.test(t) ? 'doc' : /طالب|طلاب|أسر|ولي|موظف/.test(t) ? 'ppl' : /خطأ|تحذير|غير/.test(t) ? 'warn' : 'bell'; }
  function dys(n) { return n === 1 ? 'يوم' : n === 2 ? 'يومين' : n <= 10 ? n + ' أيام' : n + ' يومًا'; }
  function mk(o) {
    var e = document.createElement('div'); e.className = 'rem k' + o.k + (o.nw ? ' nw' : '') + (o.d != null ? ' dd' : '');
    var c = document.createElement('span'); c.className = 'i9';
    c.innerHTML = '<svg viewBox="0 0 24 24">' + IC[icOf(o.t + ' ' + (o.s || ''))] + '</svg>';
    var x = document.createElement('div'); x.className = 'tx'; var b = document.createElement('b'); b.textContent = o.t; x.appendChild(b);
    if (o.s) { var z = document.createElement('small'); z.textContent = o.s; x.appendChild(z); }
    e.appendChild(c); e.appendChild(x);
    var p = o.d != null ? (o.late ? (o.d ? 'متأخر ' + dys(o.d) : 'ينتهي اليوم') : o.d ? 'بعد ' + dys(o.d) : 'ينتهي اليوم') : o.late ? 'متأخر' : '';
    if (p) { var q = document.createElement('span'); q.className = 'p9'; q.textContent = p; e.appendChild(q); }
    if (o.bs.length) { var w = document.createElement('div'); w.className = 'bl9b'; o.bs.forEach(function (y) { w.appendChild(y); }); e.appendChild(w); }
    /* الضغط على السطر يفتح مكانه فقط، ولا ينشئ شيئًا */
    var g = e.querySelector('[data-imgo],[data-sa],[data-mbgo],[data-pngo],[data-gf],[data-gn],[data-g9],[data-dmo]');
    if (g) {
      e.classList.add('lk'); e.tabIndex = 0; if (g.hasAttribute('data-imgo')) g.style.setProperty('display', 'none', 'important');
      if (w && !o.bs.some(function (y) { return y.style.display !== 'none'; })) w.style.display = 'none';
      e.addEventListener('click', function (v) { if (!v.target.closest('button')) g.click(); });
      e.addEventListener('keydown', function (v) { if (v.key === 'Enter' && v.target === e) g.click(); });
    }
    return e;
  }
  function fill(m, r, seen) {
    var L = m.querySelector('.bl9l');
    r = r.filter(function (x) { return x.go9; }).concat(r.filter(function (x) { return !x.go9; }));
    if (!r.length) { m.querySelector('.bl9h span').textContent = ''; L.innerHTML = '<div class="bl9e">✔ لا توجد تنبيهات.</div>'; return; }
    var h = document.createElement('div'); h.className = 'bl9l'; h.style.display = 'none'; h.innerHTML = remHtml(r); m.appendChild(h); bindRem(m);
    var els = [].slice.call(h.querySelectorAll('.rem')), same = els.length === r.length, A = [], G = {};
    els.forEach(function (el, i) {
      var t = (el.querySelector('.tx b') || el).textContent.trim(), sm = el.querySelector('.tx small'), late = el.classList.contains('late'), bs = [].slice.call(el.querySelectorAll('button'));
      var o = { t: t, s: sm ? sm.textContent.replace(/^متأخر، ك/, 'ك') : '', late: late, bs: bs, nw: same && seen.indexOf(remKey(r[i])) < 0, k: late ? 1 : 0 };
      /* إقامة ورخصة عمل الموظف نفسه بالتاريخ نفسه: سطر واحد */
      var q = t.match(/^(الإقامة|رخصة العمل) (.+?) (تنتهي بعد|انتهت من) (\d+) يوم \((.+?)\)$/);
      if (q) {
        o.d = +q[4]; o.late = q[3] !== 'تنتهي بعد'; o.k = o.late ? 1 : o.d <= 10 ? 2 : 3; o.t = q[2]; o.w = q[1]; o.dt = q[5];
        var key = q[2] + '|' + q[3] + q[4] + '|' + q[5], g = G[key];
        if (g && !bs.length) { g.w += ' و' + o.w; g.nw = g.nw || o.nw; g.s = g.w + ' · ' + g.dt; return; }
        o.s = o.w + ' · ' + o.dt; if (!bs.length) G[key] = o;
      }
      A.push(o);
    });
    h.remove();
    m.querySelector('.bl9h span').textContent = '(' + A.length + ')';
    A.sort(function (a, b) { return (b.late - a.late) || ((a.d == null ? 0 : 1) - (b.d == null ? 0 : 1)) || ((a.d || 0) - (b.d || 0)); });
    var ns = A.map(function (o) { return [o, mk(o)]; }), F = m.querySelector('.f9');
    function show() {
      var V = ns.filter(function (x) { return FT === 'all' || (FT === 'new' ? x[0].nw : x[0].late); }); L.textContent = '';
      if (!V.length) L.innerHTML = '<div class="bl9e">لا يوجد شيء هنا.</div>';
      V.forEach(function (x) { L.appendChild(x[1]); });
    }
    if (F) {
      var c = { all: A.length, 'new': A.filter(function (o) { return o.nw; }).length, late: A.filter(function (o) { return o.late; }).length };
      F.innerHTML = [['all', 'الكل'], ['new', 'جديدة'], ['late', 'متأخرة']].map(function (x) { return '<button type="button" data-f="' + x[0] + '"' + (FT === x[0] ? ' class="on"' : '') + '>' + x[1] + ' ' + c[x[0]] + '</button>'; }).join('');
      F.querySelectorAll('button').forEach(function (b) { b.onclick = function () { FT = b.getAttribute('data-f'); F.querySelectorAll('button').forEach(function (y) { y.classList.toggle('on', y === b); }); L.scrollTop = 0; show(); }; });
    }
    show();
  }
  bell = function () {
    if (innerWidth <= 820) return old();
    if (cur) { shut(); return; }
    FT = 'all';
    var seen = remSeen(), c = (typeof REM !== 'undefined' && REM) || [], b = document.getElementById('bell');
    var m = modal('<div class="bl9h"><b>التنبيهات</b><span></span><button type="button" data-x="1" title="إغلاق" aria-label="إغلاق">✕</button></div><div class="f9"></div><div class="bl9l"><div class="bl9e">جارٍ تحميل التنبيهات…</div></div>');
    m.classList.add('bl9', 'skA'); var a = document.createElement('i'); a.className = 'bl9ar'; m.appendChild(a); cur = m; if (b) b.classList.add('bl9on'); place(m);
    var rm = m.remove; m.remove = function () { if (cur === m) cur = null; if (b) b.classList.remove('bl9on'); document.removeEventListener('keydown', esc1); removeEventListener('resize', rs); rm.call(m); };
    function esc1(e) { if (e.key === 'Escape') m.remove(); }
    function rs() { if (innerWidth <= 820) m.remove(); else place(m); }
    document.addEventListener('keydown', esc1); addEventListener('resize', rs);
    if (c.length) fill(m, c, seen);
    var k0 = c.map(remKey).join('¦');
    BELLO = 1;
    call('reminders', T).then(function (r) {
      REM = r || []; lsS('nh_rs_' + B.me.u, JSON.stringify(REM.map(remKey))); bellPaint(); if (cur !== m) return;
      if (!c.length || REM.map(remKey).join('¦') !== k0) { var L = m.querySelector('.bl9l'), y = L.scrollTop; fill(m, REM, seen); L.scrollTop = y; }
    }, function () { if (cur === m && !c.length) m.querySelector('.bl9l').innerHTML = '<div class="bl9e">تعذّر تحميل التنبيهات. حاول مرة أخرى.</div>'; });
  };
  var e = document.getElementById('bell'); if (e) e.onclick = function () { bell(); };
})();
}]);
    run("fl2css","\n#feroP{--fa:var(--p,#2e3192);--fs1:color-mix(in srgb,var(--fa) 24%,#fff);--fs2:color-mix(in srgb,var(--fa) 9%,#fff);--fs3:#ffe9cf;--ftx:#171b33;--fmu:#4d5270;--fct:color-mix(in srgb,var(--fa) 26%,#fff);--fbg:#f3f4fa;--fcd:#fff;--fln:#e4e6f0;--fac:color-mix(in srgb,var(--fa) 86%,#000);--fbt:var(--fa);border-radius:26px!important;background:var(--fbg)!important;color:var(--ftx)!important;border:1px solid var(--fln)!important}\nbody.dark #feroP{--fs1:color-mix(in srgb,var(--fa) 42%,#05060d);--fs2:color-mix(in srgb,var(--fa) 74%,#05060d);--fs3:color-mix(in srgb,var(--fa) 80%,#fff);--ftx:#f1f2fb;--fmu:#b3b7d2;--fct:color-mix(in srgb,var(--fa) 34%,#0a0b16);--fbg:#0f1122;--fcd:#1a1d35;--fln:#2a2e4d;--fac:color-mix(in srgb,var(--fa) 38%,#fff);--fbt:color-mix(in srgb,var(--fa) 78%,#fff)}\n@media(min-width:821px){#feroP{width:430px!important;height:min(720px,calc(100vh - 110px))!important}}\n#feroP #feroH{background:linear-gradient(180deg,var(--fs1),var(--fs2) 58%,var(--fs3))!important;color:var(--ftx)!important;position:relative;flex:none;height:76px;box-sizing:border-box;padding:12px 14px!important;align-items:flex-start!important;overflow:hidden;transition:height .28s ease}\nbody.dark #feroP #feroH{color:#fff!important}\n#feroP.f0 #feroH{height:236px}#feroP.f0.fxKb #feroH{height:76px}\n#feroH .t{font-size:18px;font-weight:800;line-height:1.35;z-index:1;min-width:0}#feroH .t small{display:block;font-size:12.5px;font-weight:500;opacity:.8}\n#feroP #feroH button{width:38px;height:38px;padding:0!important;border-radius:50%!important;background:color-mix(in srgb,var(--fcd) 86%,transparent)!important;color:var(--ftx)!important;display:grid;place-items:center;z-index:1;flex:none;border:0!important;box-shadow:none!important}#feroH button svg{width:19px;height:19px}\n#feroH .fl2k{position:absolute;left:0;right:0;bottom:0;width:100%;height:112px;color:var(--fct);display:none}#feroP.f0 .fl2k{display:block}\n#feroH .fl2m{order:-1;flex:none;width:44px;height:48px;z-index:1}#feroP.f0 .fl2m{position:absolute;bottom:14px;left:50%;width:142px;height:154px;margin-left:-71px;animation:fl2f 3.8s ease-in-out infinite}\n#feroP.f0.fxKb .fl2m{position:static;width:44px;height:48px;margin:0;animation:none}#feroP.f0.fxKb .fl2k{display:none}\n@keyframes fl2f{50%{transform:translateY(-6px)}}@media(prefers-reduced-motion:reduce){#feroP .fl2m{animation:none!important}#feroP #feroH{transition:none}}\n.fl2m g[data-m]{display:none}.fl2m[data-s=\"0\"] g[data-m=\"0\"],.fl2m[data-s=\"1\"] g[data-m=\"1\"],.fl2m[data-s=\"2\"] g[data-m=\"2\"],.fl2m[data-s=\"3\"] g[data-m=\"3\"]{display:inline}\n#feroP #feroM{padding:8px 14px 0!important;border:0!important;background:var(--fbg)}#feroP #feroM select{border:1px solid var(--fln)!important;background:var(--fcd)!important;color:var(--fmu)!important;border-radius:12px;height:34px;min-height:0;font-size:12px!important;padding:0 10px!important;margin:0}\n#feroP #feroL{padding:12px 14px!important;background:var(--fbg)}\n#feroP #feroL h3{font-size:19px;font-weight:500;line-height:1.6;margin:2px 3px 11px;color:var(--ftx)}#feroP #feroL h3 b{font-weight:800;color:var(--fac)}\n.fl2n{display:flex;gap:11px;align-items:center;width:100%;background:var(--fcd);border:1px solid var(--fln);border-radius:18px;padding:10px 12px;margin:0 0 8px;text-align:right;font-family:inherit;color:var(--ftx);cursor:pointer}.fl2n>i{width:38px;height:38px;border-radius:13px;display:grid;place-items:center;flex:none;background:color-mix(in srgb,#f59a23 20%,transparent);color:#8f4a00}body.dark .fl2n>i{color:#ffc45c}.fl2n>i svg{width:20px;height:20px}\n.fl2n span{flex:1;min-width:0;font-size:14px;font-weight:700;line-height:1.5}.fl2n small{display:block;font-weight:500;font-size:12.5px;color:var(--fmu);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.fl2n em{font-style:normal;font-size:13px;font-weight:800;color:var(--fac)}\n.fl2q{display:flex;flex-wrap:wrap;gap:7px;margin-top:12px}.fl2q button{border:1.5px solid color-mix(in srgb,var(--fac) 35%,transparent);background:none;color:var(--fac);border-radius:99px;font-family:inherit;font-size:13px;font-weight:700;padding:7px 13px;cursor:pointer;line-height:1.5}\n#feroP button:focus-visible,#feroP select:focus-visible{outline:2.5px solid var(--fac)!important;outline-offset:2px}\n#feroP .fl2u{text-align:right!important;display:flex;align-items:flex-end;gap:4px}#feroP .fl2u>span{background:var(--fbt)!important;color:#fff!important;border-radius:20px 6px 20px 20px!important;padding:9px 15px!important;font-weight:600}body.dark #feroP .fl2u>span{color:#0d0f24!important}\n#feroP .fl2a{margin:10px 0!important}#feroP .fl2a>div:first-child{display:block!important;background:var(--fcd)!important;border:1px solid var(--fln);border-radius:22px!important;padding:14px 16px!important;color:var(--ftx)}\n.fl2h{font-size:33px;font-weight:900;line-height:1.35;font-variant-numeric:tabular-nums}.fl2h u{text-decoration:none;font-size:14px;font-weight:600;opacity:.7;margin-inline-start:7px}.fl2t{font-size:13px;opacity:.75}\n.fl2b{margin:8px 0 6px}.fl2b>div{display:flex;justify-content:space-between;gap:10px;font-size:13.5px;margin-top:7px}.fl2b>div b{font-variant-numeric:tabular-nums}.fl2b>div.th{font-size:12px;opacity:.7;margin-top:0}.fl2b>div.tt{border-top:1px solid var(--fln,#e4e6f0);padding-top:7px;font-weight:800}.fl2b>i{display:block;height:9px;border-radius:5px;background:color-mix(in srgb,var(--p) 16%,transparent);margin-top:3px;overflow:hidden}.fl2b>i>s{display:block;height:100%;border-radius:5px;background:linear-gradient(270deg,#f2714f,#f59a23)}\n#feroP .fxB{border-top:1px solid var(--fln);padding-top:10px;margin-top:9px;display:flex;gap:6px;flex-wrap:wrap}\n#feroP #feroF{border:0!important;background:var(--fcd);border-radius:22px 22px 0 0;padding:11px 13px!important;box-shadow:0 -10px 26px -20px #0006}#feroP #feroF .row{align-items:center!important}\n#feroP #feroF textarea{border:0!important;background:color-mix(in srgb,var(--fa) 7%,var(--fbg))!important;color:var(--ftx)!important;border-radius:20px!important;padding:10px 15px!important;min-height:44px;height:44px;margin:0;line-height:1.6}\n#feroP #feroF label.btn,#feroP #feroGo{width:44px;height:44px;min-width:44px;border-radius:50%!important;padding:0!important;display:grid!important;place-items:center;border:0!important;flex:none;margin:0;box-shadow:none!important;font-size:0!important}#feroP #feroF label.btn{background:color-mix(in srgb,var(--fa) 9%,var(--fbg))!important;color:var(--ftx)!important}#feroP #feroGo{background:var(--fbt)!important;color:#fff!important}body.dark #feroP #feroGo{color:#0d0f24!important}#feroP #feroGo:disabled{opacity:.5}#feroF svg{width:21px;height:21px}\nbody:not(.dark) #feroP.fl2lt{--fac:color-mix(in srgb,var(--fa) 48%,#000)}#feroP.fl2lt .fl2u>span,#feroP.fl2lt #feroGo{color:#12142b!important}\n#feroP [data-rp]{color:var(--fac)!important;opacity:.85!important}\n@media(max-width:820px){body:has(#feroP.on) #qxTab a.fab{margin-top:0!important;transform:scale(.82);box-shadow:none!important}#feroP{border-radius:0!important;border:0!important}#feroP.f0 #feroH{height:250px}}\n@media(max-height:620px){#feroP.f0 #feroH{height:150px}#feroP.f0 .fl2m{width:92px;height:100px;margin-left:-46px;bottom:8px}}\n",[function(){

/* «فيرو الحي»: مشهد وشخصية فيرو في نافذته، ما يستحق النظر عند الفتح، والإجابات بطاقات برقم بارز وأشرطة. لا يغيّر طريقة السؤال ولا الحفظ ولا التصدير، ولا يضيف أي طلب جديد للخادم */
(function () {
  var P = document.getElementById('feroP'), H = document.getElementById('feroH'), L = document.getElementById('feroL'); if (!P || !H || !L) return;
  var sv = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var fe = 'fill="color-mix(in srgb,var(--p2,#7a53a1) 45%,#fff)"', fl = 'fill="none" stroke="color-mix(in srgb,var(--p2,#7a53a1) 25%,#fff)" stroke-width="4.5" stroke-linecap="round"';
  var M = '<svg class="fl2m" data-s="1" viewBox="0 0 120 130" role="img" aria-label="فيرو"><defs><linearGradient id="fl2g" x1=".2" y1="0" x2=".8" y2="1"><stop style="stop-color:color-mix(in srgb,var(--p2,#7a53a1) 62%,#fff)"/><stop offset=".55" style="stop-color:color-mix(in srgb,var(--p) 55%,var(--p2,#7a53a1))"/><stop offset="1" style="stop-color:var(--p)"/></linearGradient><linearGradient id="fl2d" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#23264f"/><stop offset="1" stop-color="#0c0e24"/></linearGradient></defs>' +
    '<ellipse cx="60" cy="126" rx="28" ry="4" opacity=".18"/><path d="M60 19V9" stroke="var(--p2,#7a53a1)" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="7" r="6" fill="#ffc45c"/><rect x="3" y="48" width="12" height="22" rx="6" fill="url(#fl2g)"/><rect x="105" y="48" width="12" height="22" rx="6" fill="url(#fl2g)"/><path d="M36 98q24 14 48 0l4 13q2 11-28 11t-28-11z" fill="url(#fl2g)"/><circle cx="60" cy="113" r="4" fill="#ffc45c"/><rect x="11" y="18" width="98" height="82" rx="34" fill="url(#fl2g)"/><path d="M26 33q12-10 30-10" stroke="#fff" stroke-opacity=".55" stroke-width="4" stroke-linecap="round" fill="none"/><rect x="21" y="33" width="78" height="52" rx="25" fill="url(#fl2d)"/>' +
    '<g data-m="0"><ellipse cx="41" cy="54" rx="6.5" ry="8.5" ' + fe + '/><ellipse cx="79" cy="54" rx="6.5" ry="8.5" ' + fe + '/><circle cx="43.5" cy="50.5" r="2.4" fill="#fff"/><circle cx="81.5" cy="50.5" r="2.4" fill="#fff"/><path d="M52 69q8 7 16 0" ' + fl + '/></g>' +
    '<g data-m="1"><path d="M33 56q8-11 16 0M71 56q8-11 16 0" ' + fl + '/><path d="M50 67q10 13 20 0z" fill="#fff"/></g>' +
    '<g data-m="2"><ellipse cx="44" cy="49" rx="6.5" ry="7.5" ' + fe + '/><ellipse cx="82" cy="49" rx="6.5" ry="7.5" ' + fe + '/><path d="M55 71h11" ' + fl + '/></g>' +
    '<g data-m="3"><circle cx="41" cy="54" r="9" ' + fe + '/><circle cx="79" cy="54" r="9" ' + fe + '/><ellipse cx="60" cy="72" rx="4.5" ry="5.5" fill="#fff"/></g></svg>';
  var t = H.querySelector('.t'); t.innerHTML = 'فيرو<small>يقرأ دفاترك ولا يعدّلها</small>';
  H.insertAdjacentHTML('afterbegin', M + '<svg class="fl2k" viewBox="0 0 390 142" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g fill="currentColor"><path d="M0 120V96h16V84h14v16h10V74h18v26h12V88h16v32z"/><path d="M96 120V62h12V54h10v66z"/><path d="M128 120l9-86 3-16 3 16 9 86z"/><path d="M160 120V80h18V70h10v50z"/><path fill-rule="evenodd" d="M196 120V44c0-18 6-32 10-42 0 26 8 36 13 36s13-10 13-36c4 10 10 24 10 42v76z"/><path d="M250 120V72h14v-8h10v56z"/><path d="M282 120V90h12V58h16v62z"/><path d="M318 120V100h8V46l3-14 3 14v54h8v20z"/><path d="M344 120V82h20v12h12V78h14v42z"/></g><rect y="118" width="390" height="40" fill="currentColor"/></svg>');
  [['feroN', '<path d="M12 5v14M5 12h14"/>', 'محادثة جديدة'], ['feroO', '<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500V12l3 2"/>', 'المحادثات السابقة'], ['feroX', '<path d="M6 6l12 12M18 6L6 18"/>', 'إغلاق']].forEach(function (x) { var b = document.getElementById(x[0]); if (b) { b.innerHTML = sv(x[1]); b.title = x[2]; b.setAttribute('aria-label', x[2]); } });
  var gb = document.getElementById('feroGo'), qa = document.getElementById('feroQ'), lb = document.querySelector('#feroF label.btn');
  if (gb) { gb.innerHTML = sv('<path d="M20.500 3.500L3.500 10.300l7 3.200 3.200 7z"/><path d="M20.500 3.500l-10 10"/>'); gb.setAttribute('aria-label', 'إرسال'); gb.title = 'إرسال'; }
  if (qa) { qa.placeholder = 'اكتب سؤالك'; qa.rows = 1; qa.addEventListener('input', function () { qa.style.height = '44px'; qa.style.height = Math.min(120, qa.scrollHeight) + 'px'; }); }
  if (lb) { [].slice.call(lb.childNodes).forEach(function (n) { if (n.nodeType === 3) n.remove(); }); lb.insertAdjacentHTML('afterbegin', sv('<path d="M20 11.500l-8 8a5 5 0 0 1-7-7l8.500-8.500a3.300 3.300 0 0 1 4.700 4.700l-8.500 8.400a1.700 1.700 0 0 1-2.400-2.400l7.500-7.500"/>')); }

  var mas = H.querySelector('.fl2m'), sm = t.querySelector('small'), tm = 0, was = 0, t0 = 0;
  var face = function (s, back) { mas.setAttribute('data-s', s); clearTimeout(tm); if (back) tm = setTimeout(function () { mas.setAttribute('data-s', '0'); }, 3200); };
  var ask = function (q) { if (!qa || !gb || gb.disabled) return; qa.value = q; gb.click(); };
  var cnt = function (n, a, b, c, d) { return n === 1 ? a : n === 2 ? b : n + ' ' + (n <= 10 ? c : d); };
  function notes() {
    var o = [];
    try {
      if (typeof FU !== 'undefined' && FU && FU.list && canDo('stu', 1)) { var s = {}, n = 0, a = 0; FU.list.forEach(function (x) { if (x.bp && !s[x.fam]) { s[x.fam] = 1; n++; a += x.bp.pr || 0; } }); if (n) o.push([cnt(n, 'أسرة واحدة وعدت ولم تسدّد', 'أسرتان وعدتا ولم تسدّدا', 'أسر وعدت ولم تسدّد', 'أسرة وعدت ولم تسدّد'), 'بإجمالي ' + f2(a) + ' ريال', 'عرضها', function () { FUF.w = 'due'; go('fu'); }]); }
      var R = (typeof REM !== 'undefined' && REM || []).filter(function (x) { return x.late; });
      if (R.length) o.push([cnt(R.length, 'بند واحد متأخر عن موعده', 'بندان متأخران عن موعدهما', 'بنود متأخرة عن موعدها', 'بندًا متأخرًا عن موعده'), 'أولها: ' + (R[0].mn ? 'قيد ' + R[0].t + ' عن ' + R[0].mn : R[0].t), 'مراجعة', function () { bell(); }]);
    } catch (e) { }
    return o;
  }
  function hello() {
    var N = notes(), h = new Date().getHours(), nm = ''; try { nm = String(B.me.n || '').trim().split(' ')[0]; } catch (e) { }
    L.innerHTML = '<div class="fl2w"><h3>' + (h < 12 ? 'صباح الخير' : 'مساء الخير') + (nm ? ' يا ' + esc(nm) : '') + '،<br>' + (N.length ? 'لديّ <b>' + (N.length === 1 ? 'أمر' : 'أمران') + '</b> ' + (N.length === 1 ? 'يستحق' : 'يستحقان') + ' نظرك' : 'بمَ أساعدك اليوم؟') + '</h3>' +
      N.map(function (x, i) { return '<button type="button" class="fl2n" data-n="' + i + '"><i>' + sv('<path d="M12 4.500l8.500 14.500h-17z"/><path d="M12 10v4M12 16.600v.1"/>') + '</i><span>' + esc(x[0]) + '<small>' + esc(x[1]) + '</small></span><em>' + x[2] + '</em></button>'; }).join('') +
      '<div class="fl2q">' + ["كم مبيعات هذا الشهر؟", "ما أرباح هذا الشهر؟", "هل يكفي النقد للرواتب؟", "ما أكبر خمسة مصروفات هذا الشهر؟"].map(function (q) { return '<button type="button">' + q + '</button>'; }).join('') + '</div></div>';
    L.querySelectorAll('[data-n]').forEach(function (b) { b.onclick = function () { P.classList.remove('on'); N[+b.getAttribute('data-n')][3](); }; });
    L.querySelectorAll('.fl2q button').forEach(function (b) { b.onclick = function () { ask(b.textContent); }; });
    L.scrollTop = 0;
  }
  var val = function (s) { return parseFloat(String(s).replace(/[^\d.]/g, '')) || 0; };
  /* لا يُحسب رقم جديد: الرقم البارز والأشرطة من نص الإجابة نفسه */
  function rich(b) {
    if (b.fl2) return; b.fl2 = 1;
    var k = [].slice.call(b.children), i = 0, hd = null; if (k[0] && k[0].tagName === 'B') { hd = k[0]; i = 1; } while (k[i] && !k[i].textContent.trim()) i++;
    var f = k[i], bs = f && f.tagName === 'DIV' && !f.className ? [].slice.call(f.children).filter(function (x) { return x.tagName === 'B' && /^\d[\d,]*(\.\d+)?\s*(ريال|ريالًا|%|٪)?$/.test(x.textContent.trim()); }) : [];
    if (bs.length === 1 && bs[0].textContent.replace(/\D/g, '').length > 1) {
      var m = /^([\d,.]+)\s*(.*)$/.exec(bs[0].textContent.trim()), pc = /[%٪]/.test(m[2]); b.insertAdjacentHTML('afterbegin', (hd ? '<div class="fl2t">' + esc(hd.textContent) + '</div>' : '') + '<div class="fl2h">' + (pc ? '<bdi dir="ltr">' + esc(m[1]) + '%</bdi>' : esc(m[1]) + (m[2] ? '<u>' + esc(m[2]) + '</u>' : '')) + '</div>'); if (hd) hd.remove();
    }
    b.querySelectorAll('.tw>table').forEach(function (T) {
      var R = [].slice.call(T.rows).map(function (r) { return [].slice.call(r.cells).map(function (c) { return c.textContent.trim(); }); }), mx = 0, tt = function (s) { return /[إا]جمالي|المجموع/.test(s); };
      if (R.length < 3 || R.length > 9 || R.some(function (r, j) { return r.length !== 2 || (j && !/^\d[\d,]*(\.\d+)?(\s*ريال)?$/.test(r[1])); })) return;
      R.slice(1).forEach(function (r) { if (!tt(r[0])) mx = Math.max(mx, val(r[1])); }); if (!mx) return;
      var d = document.createElement('div'); d.className = 'fl2b'; d.innerHTML = '<div class="th"><span>' + esc(R[0][0]) + '</span><span>' + esc(R[0][1]) + '</span></div>' + R.slice(1).map(function (r) { return '<div' + (tt(r[0]) ? ' class="tt"' : '') + '><span>' + esc(r[0]) + '</span><b>' + esc(r[1]) + '</b></div>' + (tt(r[0]) ? '' : '<i><s style="width:' + Math.max(2, val(r[1]) / mx * 100).toFixed(1) + '%"></s></i>'); }).join(''); T.parentNode.replaceWith(d);
    });
    b.querySelectorAll('.muted').forEach(function (x) { var n = x.firstChild; if (n && n.nodeType === 3 && /^بص في: /.test(n.data)) n.data = n.data.replace(/^بص في: /, 'المصدر: ').replace('تقريباً', 'التكلفة تقريبًا'); });
  }
  function deco() {
    ob.disconnect();
    try {
      var E = !ASKH.length, w = !E && ASKH[ASKH.length - 1].wait; P.classList.toggle('f0', E);
      if (E) { if (!L.querySelector('.fl2w')) hello(); if (!was) face(1); sm.textContent = 'يقرأ دفاترك ولا يعدّلها'; }
      else [].forEach.call(L.children, function (r) { var a = r.firstElementChild; if (!a) return; if (a.tagName === 'SPAN') r.classList.add('fl2u'); else { r.classList.add('fl2a'); if (!/^⏳/.test(a.textContent)) rich(a); } });
      if (w && !was) { t0 = Date.now(); face(2); sm.textContent = 'يراجع الحسابات…'; }
      else if (!w && was) { var er = !E && ASKH[ASKH.length - 1].err, s = Math.max(1, Math.round((Date.now() - t0) / 1000)); face(er ? 3 : 1, 1); sm.textContent = er ? 'لم تصل الإجابة' : 'أجاب خلال ' + (s === 1 ? 'ثانية' : s === 2 ? 'ثانيتين' : s + (s <= 10 ? ' ثوانٍ' : ' ثانية')); if (qa) qa.style.height = '44px'; }
      else if (!w && !E && !tm) face(0);
      was = w ? 1 : 0;
    } catch (e) { }
    ob.observe(L, { childList: true });
  }
  /* السمات الفاتحة (ذهبي، برتقالي…): نص أغمق فوقها حتى يبقى مقروءًا */
  function tone() { var c = document.createElement('i'); c.style.color = 'var(--p)'; P.appendChild(c); var m = (getComputedStyle(c).color.match(/[\d.]+/g) || [0, 0, 0]).map(Number); c.remove(); var l = (0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]) / 255; P.classList.toggle('fl2lt', l > 0.5); }
  var ob = new MutationObserver(deco); ob.observe(L, { childList: true });
  new MutationObserver(function () { if (P.classList.contains('on') && !P.fl2o) { P.fl2o = 1; tone(); if (!ASKH.length) { L.innerHTML = ''; hello(); } deco(); } else if (!P.classList.contains('on')) P.fl2o = 0; }).observe(P, { attributes: true, attributeFilter: ['class'] });
})();

}]);
    run("ios40","\n/* =================== الجوال (آيفون): الشاشة كاملة، شريط سفلي ملتصق، قوائم على هيئة بطاقات =================== */\n@media screen and (max-width:820px){\n #view .card:has(>table){overflow-x:auto}\n body.qx{--q4s:var(--qfSab,env(safe-area-inset-bottom,0px));--q4b:calc(58px + var(--q4s))}\n /* الشريط السفلي يملأ العرض ويمتد إلى آخر الشاشة */\n body.qx #qxTab,body.qfSab.qx #qxTab{left:0!important;right:0!important;bottom:0!important;height:var(--q4b)!important;padding:0 6px var(--q4s)!important;box-sizing:border-box;border-radius:22px 22px 0 0;border-width:1px 0 0;box-shadow:0 -8px 28px color-mix(in srgb,var(--qa,#2e3389) 14%,transparent);background:color-mix(in srgb,var(--c,#fff) 96%,transparent)!important}\n body.dark.qx #qxTab,body.dark.qfSab.qx #qxTab{background:color-mix(in srgb,var(--qbg,#0b0c1f) 82%,#2a2d5a)!important}\n body.qx #qxTab a:not(.fab){height:58px;gap:2px;font-size:11.5px}\n body.qx #qxTab a:not(.fab) .qi{width:22px;height:22px;box-sizing:content-box;padding:4px 15px;-webkit-mask-origin:content-box;mask-origin:content-box;-webkit-mask-clip:content-box;mask-clip:content-box}\n body.qx #qxTab a.on:not(.fab){font-weight:800;color:var(--qtx)}\n body.qx #qxTab a:not(.fab){position:relative}\n body.qx #qxTab a.on:not(.fab):before{content:\"\";position:absolute;top:0;left:50%;width:26px;height:3px;margin-left:-13px;border-radius:0 0 4px 4px;background:linear-gradient(90deg,var(--qa),var(--qb))}\n body.qx #qxTab a.fab{width:56px;height:56px;margin:-26px 6px 0;border-radius:19px}\n body.qx #qxTab a.fab .fl{bottom:-19px}\n body.qx #view,body.qfSab.qx #view{padding-bottom:18px!important}\n body.qx #main{padding-bottom:calc(var(--q4b) + 6px)!important}\n body.qx .qfoot{padding-left:44px!important;margin:0!important;padding:10px 0 12px!important;justify-content:center;opacity:.75}\n body.qx #toast,body.qfSab.qx #toast{left:12px!important;right:12px!important;width:auto!important;max-width:none!important;transform:none!important;bottom:calc(var(--q4b) + 12px)!important;border-radius:16px}\n body.qx #q9up,body.qx .q4up{left:12px!important;right:12px!important;width:auto!important;max-width:none!important;transform:none!important;bottom:calc(var(--q4b) + 12px)!important}\n /* فيرو: يطل من الحافة ولا يغطي المحتوى */\n body.qx #feroB,body.qfSab.qx #feroB{bottom:calc(var(--q4b) + 10px)!important;left:-14px!important;transform:scale(.8);transform-origin:left bottom;opacity:.95}\n body.qx.qxOnHome #feroB{left:4px!important;transform:scale(.92)}\n body.qx:not(.qxOnHome) #feroB .qxBub,body.qx.q4q #feroB .qxBub{display:none!important}\n body.qx #feroP,body.qfSab.qx #feroP{bottom:var(--q4b)!important}\n /* الرأس: اسم كامل دون تداخل */\n body.qx #qxMH{min-width:0;flex:1 1 auto}body.qx #qxMH>div{min-width:0}body.qx #qxMH b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n #qxSh .q4sw{width:24px;height:24px;background:var(--qb);-webkit-mask:var(--q4i) center/contain no-repeat;mask:var(--q4i) center/contain no-repeat;--q4i:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 8h15l-4-4M20 16H5l4 4'/%3E%3C/svg%3E\")}\n /* أزرار الرأس: مقاس واحد ومحاذاة واحدة، والدعم الفني بأيقونة مثل البقية */\n html body.qx #top .tb{align-items:center!important;gap:6px!important}\n html body.qx #top .tb>.ib,html body.qx #top .tb #qfSupB{width:42px!important;height:42px!important;min-width:42px!important;padding:0!important;margin:0!important;border-radius:14px!important;border:1px solid var(--qline,var(--l))!important;background:var(--qcard,var(--c))!important;box-shadow:none!important;align-self:center!important;place-items:center}\n html body.qx #top .tb>.ib,html body.qx #top .tb #qfSupB{line-height:0!important;align-content:center!important;justify-content:center!important;align-items:center!important}html body.qx #top .tb>.ib::before{margin:0!important}\n html body.qx #top .tb #qfSupB{color:var(--qtx)!important;flex:none!important}\n html body.qx #top .tb #qfSupB .qsi,html body.qx #top .tb #qfSupB .qsl{display:none!important}\n html body.qx #top .tb #qfSupB::before{content:\"\"!important;display:block!important;width:20px;height:20px;background:currentColor;-webkit-mask:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 14v-2a8 8 0 0 1 16 0v2'/%3E%3Crect x='3' y='13' width='4' height='6' rx='1.6'/%3E%3Crect x='17' y='13' width='4' height='6' rx='1.6'/%3E%3Cpath d='M19 19a5 3 0 0 1-5 2h-2'/%3E%3C/svg%3E\") center/contain no-repeat;mask:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 14v-2a8 8 0 0 1 16 0v2'/%3E%3Crect x='3' y='13' width='4' height='6' rx='1.6'/%3E%3Crect x='17' y='13' width='4' height='6' rx='1.6'/%3E%3Cpath d='M19 19a5 3 0 0 1-5 2h-2'/%3E%3C/svg%3E\") center/contain no-repeat}\n html body.qx #top .tb>#bell .bd{top:-5px!important;inset-inline-end:-4px!important;left:auto;right:auto}\n /* القوائم على هيئة بطاقات */\n body.qx #view table.q4t{display:block;width:100%!important;min-width:0!important}\n body.qx #view table.q4t thead{display:none}\n body.qx #view table.q4t tbody{display:grid;grid-template-columns:minmax(0,1fr);gap:10px;width:100%}\n body.qx #view table.q4t tr{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:3px 10px;width:100%!important;box-sizing:border-box;align-items:center;padding:13px 14px;border:1px solid var(--qline,var(--l));border-radius:18px;background:var(--c)}\n body.qx #view table.q4t td{display:none;border:0!important;padding:0!important;min-width:0!important;max-width:none!important;background:none!important;box-shadow:none!important}\n body.qx #view table.q4t tfoot{display:block;margin-top:10px}body.qx #view table.q4t tfoot th{display:none}body.qx #view table.q4t tfoot tr>:first-child{display:block!important}\n body.qx #view table.q4t tfoot tr,body.qx #view table.q4t tr:not(.sr){display:block;text-align:center;border:0;background:none}\n body.qx #view table.q4t tfoot td:first-child,body.qx #view table.q4t tr:not(.sr) td:first-child{display:block}\n body.qx #view .q4w{padding:12px!important;overflow:visible!important}\n body.qx #view :has(>table.q4t){overflow:visible!important}\n body.qx #view table.q4t .qxPb{margin-inline-start:39px!important;max-width:190px!important}\n /* المؤشرات في سطر واحد يُسحب، وخيارات التصفية تظهر عند الطلب */\n body.qx.q4L #view .stg{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto;gap:8px;margin-inline:-12px;padding:2px 12px 8px;scrollbar-width:none}\n body.qx.q4L #view .stg::-webkit-scrollbar,body.qx.q4L #view .qrkF::-webkit-scrollbar{display:none}\n body.qx.q4L #view .stg .stc{flex:0 0 auto;min-width:132px;padding:10px 12px!important}\n body.qx.q4L #view .qrkF{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto;scrollbar-width:none}body.qx.q4L #view .qrkF>*{flex:0 0 auto;white-space:nowrap}\n body.qx.q4L #view .bar.q4f:not(.on)>div:not(:first-child):not(:has(>button)){display:none!important}\n body.qx.q4L #view .bar.q4f:not(.on)~.prs{display:none!important}\n body.qx.q4L #view .bar.q4f>div:first-child{flex:1 1 100%!important;width:100%}\n body.qx #view .q4fb{display:flex;align-items:center;justify-content:space-between;width:100%;min-height:44px;margin:2px 0 8px;padding:0 14px;border:1px solid var(--qline,var(--l));border-radius:14px;background:none;color:var(--qtx,var(--t));font:700 14px Cairo,Tajawal,sans-serif}\n body.qx #view .q4fb:after{content:\"\";width:9px;height:9px;border:solid currentColor;border-width:0 2px 2px 0;transform:rotate(45deg) translate(-2px,-2px);opacity:.6;transition:transform .2s}\n body.qx #view .q4fb.on:after{transform:rotate(225deg) translate(-2px,-2px)}\n @media (min-width:821px){body.qx #view .q4fb{display:none}}\n /* بطاقة ولي الأمر في التنفيذ والعناوين */\n body.qx .modal .stuh{display:grid!important;grid-template-columns:auto 1fr 1fr;gap:10px 12px;align-items:center}\n body.qx .modal .stuh>.av{grid-row:1;margin:0}\n body.qx .modal .stuh>div:not(.av){grid-column:2/4;grid-row:1;min-width:0}\n body.qx .modal .stuh>.btn{grid-row:2;width:100%!important;margin:0!important;min-height:46px;justify-content:center;white-space:nowrap;font-size:14px}\n body.qx .modal .stuh>#tcall{grid-column:1/3}body.qx .modal .stuh>#wgo{grid-column:3}\n body.qx .modal .stuh:not(:has(#wgo))>#tcall,body.qx .modal .stuh:not(:has(#tcall))>#wgo{grid-column:1/4}\n body.qx .modal .grid.g4{grid-template-columns:1fr 1fr!important;gap:8px}\n body.qx .modal .grid.g4 .kpi{padding:11px 12px;min-width:0}body.qx .modal .grid.g4 .kpi .v{font-size:17px}\n body.qx .modal .mh{flex-wrap:nowrap}body.qx .modal .mh>b{font-size:17px;flex:1;min-width:0}\n}\n",[function(){

(function () {
  if (window.QFApp || !window.matchMedia) return;
  var mq = matchMedia('(max-width:820px)'), st = document.createElement('style'), last = '', raf = 0;
  document.head.appendChild(st);
  /* مواضع الأعمدة تُقرأ من عناوينها (تختلف بحسب الصلاحيات)، وقاعدة واحدة لكل القائمة: لا عمل على كل صف */
  var MAP = {
    fu: { key: 'العائلة / الأبناء', c: { 'العائلة / الأبناء': 'nm', 'جوال ولي الأمر': 'ph', 'الباقي من القسط الحالي': 'cur', 'الباقي الإجمالي': 'big', 'حالة الحساب': 's1', 'آخر رد / ملاحظة': 'tx', 'المتابعة القادمة': 'nx' } },
    stu: { key: 'اسم الطالب', c: { 'اسم الطالب': 'nm', 'خطر التحصيل': 's1', 'المرحلة': 'sg', 'جوال ولي الأمر': 'ph', 'الصافي': 'big' } }
  };
  var CSS = {
    nm: 'grid-column:1;grid-row:1;white-space:normal!important;font-size:15px;line-height:1.6;text-align:start!important',
    big: 'grid-column:2;grid-row:1;font-size:17px;font-weight:800;text-align:end!important',
    s1: 'grid-column:1;grid-row:2;text-align:start!important', sg: 'grid-column:1;grid-row:3;text-align:start!important;font-size:12.5px;color:var(--qmu)',
    nx: 'grid-column:2;grid-row:2;text-align:end!important', cur: 'grid-column:1/3;grid-row:3;font-size:13px;text-align:start!important;margin-top:4px',
    tx: 'grid-column:1/3;grid-row:4;font-size:13px;line-height:1.7;text-align:start!important',
    ph: 'grid-column:1/3;grid-row:6;margin-top:9px!important'
  };
  function build(t, m, id) {
    var out = '', P = 'body.qx #view table.q4t.q4-' + id + ' ', has = 0;
    [].forEach.call(t.tHead.rows[0].cells, function (h, i) {
      var k = m.c[h.textContent.trim()]; if (!k) return; has++;
      var S = P + 'tr.sr>td:nth-child(' + (i + 1) + ')';
      out += S + '{display:' + (k === 'ph' ? 'flex' : 'block') + '!important;' + CSS[k] + '}';
      if (k === 'ph') out += S + '{gap:8px}' + S + '>span{display:none}' + S + '>a.wa{flex:1;width:auto!important;height:42px!important;margin:0!important;border-radius:13px!important;display:flex!important;align-items:center;justify-content:center;font-size:0!important}' +
        S + '>a.wa:after{content:"واتساب";font:800 14px Cairo,Tajawal,sans-serif;color:#0f6b3a}' + S + '>a.wa.tl:after{content:"اتصال";color:#fff}' + S + '>a.wa{background:#dff5e8!important;box-shadow:none!important}' + S + '>a.wa.tl{background:linear-gradient(135deg,var(--qa),var(--qb))!important}' + S + '>a.wa:before{display:none!important}' +
        'body.dark.qx #view table.q4t.q4-' + id + ' tr.sr>td:nth-child(' + (i + 1) + ')>a.wa:not(.tl){background:#123a28!important}body.dark.qx #view table.q4t.q4-' + id + ' tr.sr>td:nth-child(' + (i + 1) + ')>a.wa:not(.tl):after{color:#8ff0b8}';
      if (k === 'cur') out += S + ':before{content:"المستحق الآن: ";color:var(--qmu)}' + S + ':after{content:" ريال";color:var(--qmu)}';
      if (k === 'nx') out += S + ':before{content:"الموعد ";font-size:12px;color:var(--qmu)}';
      if (k === 'tx') out += S + '>*{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;max-width:none!important;white-space:normal!important}';
    });
    return has > 2 ? out : '';
  }
  function run() {
    raf = 0; if (!mq.matches || !document.body.classList.contains('qx')) return;
    var id = window.CUR === 'fu' ? 'fu' : window.CUR === 'stu' ? 'stu' : ''; document.body.classList.toggle('q4L', !!id); if (!id) return;
    var bar = document.querySelector('#view .card>.bar');
    if (bar && !bar.classList.contains('q4f') && bar.children.length > 2) {
      bar.classList.add('q4f'); var b = document.createElement('button'); b.type = 'button'; b.className = 'q4fb'; b.textContent = 'خيارات التصفية';
      b.onclick = function () { b.classList.toggle('on', bar.classList.toggle('on')); }; bar.parentNode.insertBefore(b, bar.nextSibling);
    }
    document.querySelectorAll('#view table').forEach(function (t) {
      if (!t.tHead || !t.tHead.rows[0] || t.tHead.textContent.indexOf(MAP[id].key) < 0) return;
      var css = build(t, MAP[id], id); if (!css) return;
      if (css !== last) st.textContent = last = css;
      if (t.classList.contains('q4t')) return; t.classList.add('q4t', 'q4-' + id); var w = t.closest('.card'); if (w) w.classList.add('q4w');
    });
  }
  var V = document.getElementById('view');
  if (V) new MutationObserver(function () { if (!raf) raf = requestAnimationFrame(run); }).observe(V, { childList: true, subtree: true });
  setTimeout(function () { document.body.classList.add('q4q'); }, 12000);
})();
/* صفحة الأيقونة على الآيفون: لون الشريط الأخير من الشاشة مثل القائمة السفلية، و«تغيير الشركة» داخل «المزيد» بدل زر عائم فوق الجرس */
(function () {
  if (!window.QFIOS) return;
  var own = 0, last = null, lg = document.getElementById('login'), post = function (m) { try { window.top.postMessage(m, window.QFIOS); } catch (e) { } };
  function isIn() { return !!lg && lg.classList.contains('hide'); }
  function bar() {
    var t = document.getElementById('qxTab'), c = '';
    if (isIn() && t && t.offsetHeight) try {
      var x = document.createElement('canvas'); x.width = x.height = 1; x = x.getContext('2d'); x.fillStyle = document.body.classList.contains('dark') ? '#0b0c1f' : '#fff'; x.fillRect(0, 0, 1, 1); x.fillStyle = getComputedStyle(t).backgroundColor; x.fillRect(0, 0, 1, 1);
      c = 'rgb(' + [].slice.call(x.getImageData(0, 0, 1, 1).data, 0, 3).join(',') + ')';
    } catch (e) { }
    if (c !== last) post({ qf: 'bar', c: last = c });
  }
  window.addEventListener('message', function (e) {
    if (e.origin !== window.QFIOS || !e.data || e.data.qf !== 'sab') return;
    if (e.data.own === 1) { own = 1; post({ qf: 'own' }); last = null; bar(); }
  });
  var q, ob = new MutationObserver(function () { if (!own) return; clearTimeout(q); q = setTimeout(bar, 300); });
  ob.observe(document.body, { attributes: true, attributeFilter: ['class'] }); if (lg) ob.observe(lg, { attributes: true, attributeFilter: ['class'] });
  document.addEventListener('click', function (e) {
    if (!own || !e.target.closest || !e.target.closest('#qxTab [data-t="__more"]')) return;
    var g = document.querySelector('#qxSh .its'), l = g && g.lastElementChild; if (!g || g.querySelector('.q4co')) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'q4co'; b.innerHTML = '<i class="q4sw"></i><span>تغيير الشركة</span>'; g.insertBefore(b, l);
    b.onclick = function () { if (b.ok) return post({ qf: 'leave' }); b.ok = 1; b.querySelector('span').textContent = 'اضغط مرة أخرى للتأكيد'; };
  });
})();

}]);
    run("quA","/* المقاصف والسياحة على الجوال: شريطان سفليان فوق بعضهما ← شريط واحد، واختصارات المجال في أعلى الرئيسية */\n@media(max-width:820px){\nhtml body.qx #cnMob{display:none!important}\nhtml body.qx #qxTab a.fab{margin-top:-34px}\nhtml body.qx #qxTab a.fab .fl{bottom:-18px}\n#quQ{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;margin:0 0 12px}\n#quQ:has(>:nth-child(4):last-child){grid-template-columns:repeat(4,minmax(0,1fr))}\n#quQ button{display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 2px;border-radius:16px;border:1px solid var(--qline,var(--l));background:var(--qcard,var(--c));color:var(--qtx,var(--t));font:inherit;font-size:20px;line-height:1.2}\n#quQ span{font-size:11.5px;font-weight:700;white-space:nowrap}\n}\n@media(min-width:821px){#quQ{display:none}}\n@media(min-width:821px){\nhtml body #cnBellP{border-radius:16px;overflow:hidden auto;width:380px;margin-top:4px}\nhtml body #cnBellP .hd{background:linear-gradient(135deg,var(--qa,var(--p)),var(--qb,var(--p2)));color:#fff;font-size:18px;padding:15px 18px;border:0;align-items:center;position:sticky;top:0;z-index:1}\nhtml body #cnBellP .hd span{background:#ffffff33}\nhtml body #cnBellP a{padding:13px 16px;font-size:14px;font-weight:700;line-height:1.6}\n}\n/* البحث في المقاصف والسياحة مثبّت في منتصف الشريط فيركب على الأيقونات: يصير جزءًا من الصف */\n@media(min-width:821px){html body #top #qxSP{position:relative!important;left:auto!important;right:auto!important;top:auto!important;transform:none!important}}\n",[function(){
(function () {
  var M = document.getElementById('cnMob'), V = document.getElementById('view'); if (!M || !V) return;
  var r = 0;
  function put() {
    r = 0; var on = false; try { on = CUR === 'home'; } catch (e) { }
    if (!on || innerWidth > 820 || !V.firstElementChild || document.getElementById('quQ') || !document.body.classList.contains('qx')) return;
    var q = document.createElement('div'); q.id = 'quQ';
    M.querySelectorAll('a').forEach(function (a) { var b = document.createElement('button'); b.type = 'button'; b.innerHTML = a.innerHTML; b.onclick = function () { a.click(); }; q.appendChild(b); });
    V.insertBefore(q, V.firstElementChild.nextSibling); ord(); [300, 1200, 3000].forEach(function (t) { setTimeout(ord, t); });
  }
  /* الرئيسية ترتّب بطاقاتها بخاصية order بعد الرسم: الشريط يتبع أول بطاقة ظاهرة */
  function ord() {
    var q = document.getElementById('quQ'); if (!q) return;
    var c = document.querySelector('#qxCR .qc-hero');
    if (c && c.offsetHeight) { q.style.order = getComputedStyle(c).order; if (c.nextSibling !== q) c.after(q); return; }
    var h = null, mn = 1e9; [].forEach.call(V.children, function (x) { if (x === q) return; var o = +getComputedStyle(x).order || 0; if (x.offsetHeight > 40 && o < mn) { mn = o; h = x; } });
    if (!h) return; if (q.style.order !== String(mn)) q.style.order = mn; if (h.nextSibling !== q) V.insertBefore(q, h.nextSibling);
  }
  new MutationObserver(function () { if (!r) r = requestAnimationFrame(put); }).observe(V, { childList: true, subtree: true }); put();
})();

}]);
  }
  function BC() {
    run('quBC',"/* عائلتا النادي والعمالة: شريط أدوات واحد + أيقونات خطية + تنبيهات تحت الجرس */\n#quT{display:contents}\nbody.qfg #quT>*,body.qfg #quX{--i:none}\nbody.qfg #quT>.quI{font-size:0!important}\nbody.qfg #quT>.quI::before{content:\"\";display:block;width:20px;height:20px;flex:none;background:currentColor;-webkit-mask:var(--i) center/contain no-repeat;mask:var(--i) center/contain no-repeat}\nbody.qfg #quT>.quI>*:not(sup):not([id$=\"N\"]){display:none!important}\nbody.qfg #quT>.quI{position:relative}\nbody.qfg #quT>.quI sup,body.qfg #quT>.quI>[id$=\"N\"]{position:absolute!important;top:-5px!important;inset-inline-start:auto!important;inset-inline-end:-4px!important;min-width:17px;height:17px;padding:0 4px!important;box-sizing:border-box;border-radius:9px!important;background:#e5484d!important;color:#fff!important;font-size:10.5px!important;font-weight:800;line-height:17px!important;text-align:center}\nbody.qfg #quT>.quI sup:empty,body.qfg #quT>.quI>.hide{display:none!important}\n@media(min-width:821px){\nhtml body.qfg #top{gap:10px!important;flex-wrap:nowrap!important;padding-left:50px!important}\nhtml body.qfg #top #title{flex:0 1 auto!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:60px}\nhtml body.qfg #top #topAct{flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;min-width:0;flex:0 1 auto!important;margin-inline-start:auto}\nhtml body.qfg #top #topAct .btn{white-space:nowrap;flex:none}\nhtml body.qfg #top #quT{display:flex!important;align-items:center;flex:none;gap:2px;height:46px;box-sizing:border-box;padding:0 5px;margin:0;margin-inline-start:0;background:var(--qcard);border:1px solid var(--qline);border-radius:15px;box-shadow:var(--qsh)}\nhtml body.qfg #top #topAct:empty+#quT{margin-inline-start:auto}\nhtml body.qfg #top #quT>.quI{display:inline-flex!important;align-items:center;justify-content:center;width:37px!important;min-width:0!important;height:36px!important;padding:0!important;margin:0!important;border:0!important;border-radius:10px!important;background:transparent!important;box-shadow:none!important;color:var(--qtx)!important;transform:none!important}\nhtml body.qfg #top #quT>.quI:hover,html body.qfg #top #quT>.quI.on9{background:color-mix(in srgb,var(--qa) 16%,transparent)!important}\nhtml body.qfg #top #quT>.quI.g9{margin-inline-start:13px!important}\nhtml body.qfg #top #quT>.quI.g9::after{content:\"\";position:absolute;inset-inline-start:-8px;top:8px;height:20px;width:1px;background:currentColor;opacity:.18}\nhtml body.qfg #top #quT>.quO{color:#d63a3f!important}\nhtml body.qfg #top #quT>.hide,html body.qfg #top #quT>[hidden]{display:none!important}\n}\n@media(min-width:821px) and (max-width:1180px){html body.qfg #top #quT>.quI{width:32px!important}html body.qfg #top #topAct{max-width:34vw}html body.qfg #top{gap:7px!important}}\n@media(max-width:820px){\nhtml body.qfg #top #quT>.quI{display:inline-flex;align-items:center;justify-content:center;width:42px!important;min-width:42px!important;height:42px!important;padding:0!important;margin:0!important;border-radius:14px!important;border:1px solid var(--qline)!important;background:var(--qcard)!important;color:var(--qtx)!important;box-shadow:none!important}\nhtml body.qfg #top #quT>.quO{color:#d63a3f!important}\n/* الشريط السفلي ملتصق بآخر الشاشة */\nbody.qfg{--q4s:var(--qfSab,env(safe-area-inset-bottom,0px));--q4b:calc(60px + var(--q4s))}\nhtml body.qfg #qfTab{left:0!important;right:0!important;bottom:0!important;height:var(--q4b)!important;padding:0 6px var(--q4s)!important;box-sizing:border-box;border-radius:22px 22px 0 0!important;border-width:1px 0 0!important;background:color-mix(in srgb,var(--qsolid) 96%,transparent)!important;box-shadow:0 -8px 28px color-mix(in srgb,var(--qa) 14%,transparent)!important}\nbody.qfg #qfTab a{position:relative;height:60px;font-size:11.5px}\nbody.qfg #qfTab a.on{font-weight:800}\nbody.qfg #qfTab a.on:not(.fab)::before{content:\"\";position:absolute;top:0;left:50%;width:26px;height:3px;margin-left:-13px;border-radius:0 0 4px 4px;background:linear-gradient(90deg,var(--qa),var(--qb))}\nbody.qfg #view{padding-bottom:calc(var(--q4b) + 22px)!important}\nbody.qfg #toast{bottom:calc(var(--q4b) + 12px)!important}\n}\nhtml body.qfg #top #quT>#qfSupB::before{content:\"\"!important;display:block!important;-webkit-mask:var(--i) center/contain no-repeat!important;mask:var(--i) center/contain no-repeat!important}\n.quB{position:fixed;inset:0;z-index:9300}\n.quB section{position:absolute;display:flex;flex-direction:column;overflow:hidden;border-radius:16px;background:var(--qsolid);color:var(--qtx);border:1px solid var(--qline);box-shadow:0 18px 50px -10px rgba(10,12,40,.38);animation:quIn .16s ease-out}\n@keyframes quIn{from{opacity:0;transform:translateY(-6px)}}\n.quB .ar{position:absolute;width:14px;height:14px;transform:rotate(45deg);background:var(--qa)}\n.quB header{display:flex;align-items:center;gap:8px;padding:15px 18px;color:#fff;background:linear-gradient(135deg,var(--qa),var(--qb))}\n.quB header b{font-size:19px}.quB header span{opacity:.85;font-size:13px}\n.quB header button{margin-inline-start:auto;width:32px;height:32px;border:0;border-radius:50%;background:#ffffff2e;color:#fff;cursor:pointer;padding:0}\n.quB .ls{overflow:auto;padding:4px 10px;flex:1 1 auto;min-height:0}.quB p{text-align:center;padding:22px;margin:0;color:var(--qmu)}\n.quB .rw{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;padding:11px 6px;border:0;border-bottom:1px solid var(--qline);background:none;color:inherit;font:inherit;font-size:14px;font-weight:700;line-height:1.6;text-align:start;--k:#3b82f6}\n.quB button.rw{cursor:pointer}.quB button.rw:hover{background:color-mix(in srgb,var(--qa) 7%,transparent)}.quB button.rw::after{content:\"‹\";margin-inline-start:auto;font-size:18px;opacity:.45}\n.quB .rw:last-child{border-bottom:0}.quB .k1{--k:#e5484d}.quB .k2{--k:#f08c1a}\n.quB .rw i{font-style:normal;flex:none;width:42px;height:42px;border-radius:13px;display:grid;place-items:center;font-size:19px;background:color-mix(in srgb,var(--k) 18%,transparent)}\n.quB footer{padding:8px 12px;border-top:1px solid var(--qline)}.quB footer button{width:100%;border:0;border-radius:12px;padding:10px;font:inherit;font-size:13px;font-weight:700;cursor:pointer;background:color-mix(in srgb,var(--qa) 10%,transparent);color:var(--qtx)}\n",[function(){
(function () {
  var $ = function (q) { return document.querySelector(q); }, top = $('#top'); if (!top || !document.body.classList.contains('qfg')) return;
  var S = function (d) { return 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>') + '")'; };
  var X = [
    ['#chB', '<path d="M4 5h16v11H10l-4 4v-4H4z"/>'],
    ['#top [onclick*="xport"]', '<path d="M12 15V4M8 8l4-4 4 4M5 14v6h14v-6"/>'],
    ['#qfSupB', '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.6"/><rect x="17" y="13" width="4" height="6" rx="1.6"/><path d="M19 19a5 3 0 0 1-5 2h-2"/>'],
    ['#ntB,#top [onclick="bell()"]', '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20.500h4"/>'],
    ['#palB,#top [onclick="pal()"]', '<path d="M12 3a9 9 0 1 0 0 18c1.500 0 2-1 2-2s-.5-1.500 0-2.500 1.500-1 3-1c2.500 0 4-1.500 4-4 0-4.700-4-8.500-9-8.500z"/><path d="M7.500 12v.1M9.500 8v.1M14.500 8v.1"/>', 1],
    ['#themeB,#top [title="الوضع"]', '<path d="M20 14.500A8.500 8.500 0 1 1 9.500 4 7 7 0 0 0 20 14.500z"/>'],
    ['#qfTour', '<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.3-1 .8-1 1.700M12 17v.1"/>'],
    ['#outB,#top>.btn.d', '<path d="M12 3v9M6.500 6.500a8 8 0 1 0 11 0"/>', 1, 'quO']
  ];
  var T = document.createElement('div'); T.id = 'quT';
  function put() {
    var ref = null, had = T.parentNode;
    X.forEach(function (x) {
      var e = x.e || (x.e = $(x[0])); if (!e || (e.parentNode !== top && e.parentNode !== T)) return;
      if (!had) { top.insertBefore(T, null); had = 1; }
      e.classList.add('quI'); e.style.setProperty('--i', S(x[1])); if (x[2]) e.classList.add('g9'); if (x[3]) e.classList.add(x[3]);
      if (!e.getAttribute('aria-label')) e.setAttribute('aria-label', (e.title || e.textContent || '').trim());
      if (e.parentNode !== T || (ref ? ref.nextSibling !== e : T.firstChild !== e)) T.insertBefore(e, ref ? ref.nextSibling : T.firstChild);
      ref = e;
    });
  }
  put(); var n = 0, iv = setInterval(function () { put(); if (++n > 20) clearInterval(iv); }, 500);

  /* التنبيهات تحت الجرس */
  var nm = $('#ntB') ? 'ntOpen' : 'bell', old = window[nm]; if (typeof old !== 'function') return;
  var cur = null;
  function shut() { if (!cur) return; cur.remove(); cur = null; var b = X[3].e; if (b) b.classList.remove('on9'); document.removeEventListener('keydown', key, true); removeEventListener('resize', shut); }
  function key(e) { if (e.key === 'Escape') { e.stopPropagation(); shut(); } }
  function kind(t) { return /متأخر|واقف|غائب|مديونية|مستحق/.test(t) ? 1 : /ينتهي|مفتوح|انتظار|مسافر/.test(t) ? 2 : 0; }
  function open() {
    var Q = window.QFP; if (innerWidth <= 820 || !Q || !Q.ok) return old();
    if (cur) return shut();
    var b = X[3].e, br = T.getBoundingClientRect(), w = Math.min(Math.max(br.width, 400), innerWidth - 24), l = Math.max(12, Math.min(br.left, innerWidth - w - 12)), c = b.getBoundingClientRect();
    cur = document.createElement('div'); cur.className = 'quB'; cur.innerHTML = '<i class="ar"></i><section role="dialog" aria-label="التنبيهات"><header><b>التنبيهات</b><span></span><button type="button" aria-label="إغلاق">✕</button></header><div class="ls"></div><footer><button type="button">' + (nm === 'ntOpen' ? 'كل الإشعارات والجديد في آخر تحديث' : 'نافذة التنبيهات الكاملة') + '</button></footer></section>';
    var s = cur.querySelector('section'), L = cur.querySelector('.ls'), y = br.bottom + 10; s.style.cssText = 'left:' + l + 'px;top:' + y + 'px;width:' + w + 'px;max-height:' + Math.min(innerHeight - y - 16, 640) + 'px';
    var a = cur.querySelector('.ar'); a.style.left = (c.left + c.width / 2 - 7) + 'px'; a.style.top = (y - 6) + 'px';
    cur.querySelector('header span').textContent = Q.al.length ? '(' + Q.al.length + ')' : '';
    if (!Q.al.length) L.innerHTML = '<p>لا توجد تنبيهات.</p>';
    Q.al.forEach(function (x) {
      var m = /^(\S+)\s+([\s\S]+)$/.exec(x.t), em = m && !/[\u0600-\u06ff\w]/.test(m[1]) ? m[1] : '🔔', t = em === '🔔' && !(m && m[1] === '🔔') ? x.t : m[2], r = document.createElement(x.g ? 'button' : 'div');
      r.className = 'rw k' + kind(t); r.innerHTML = '<i></i><span></span>'; r.firstChild.textContent = em; r.lastChild.textContent = t;
      if (x.g) r.onclick = function () { shut(); go(x.g); }; L.appendChild(r);
    });
    cur.onclick = function (e) { if (e.target === cur) shut(); }; cur.querySelector('header button').onclick = shut;
    cur.querySelector('footer button').onclick = function () { shut(); old(); };
    document.body.appendChild(cur); b.classList.add('on9'); document.addEventListener('keydown', key, true); addEventListener('resize', shut);
  }
  window[nm] = open; var B = $('#ntB'); if (B) B.onclick = function () { open(); };
})();

}]);
  }
  function start() {
    if (document.getElementById('qxTab') || document.body.classList.contains('qx') || document.getElementById('feroP')) return A();
    if (document.body.classList.contains('qfg')) return BC();
    new MutationObserver(function (m, o) { if (document.body.classList.contains('qfg')) { o.disconnect(); BC(); } }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  }
  setTimeout(start, 600);
})();
