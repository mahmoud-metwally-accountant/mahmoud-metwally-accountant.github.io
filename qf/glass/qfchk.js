/* قيد فريد – «المراجعة الشاملة» و«فحص البرنامج» والتنبيه قبل الحفظ واقتراح سطور القيد (qfchk v1). يحمّله qfai3.js بعد الدخول للبرنامج الذي وصله ملف الخادم الثالث (qfaInfo.v = 3).
   قواعد حسابية داخل البرنامج بلا ذكاء اصطناعي ولا تكلفة. ينبّه فقط: لا يغيّر رقمًا ولا يحفظ شيئًا من نفسه. وأي عطل هنا لا يوقف الحفظ.
   الرجوع: window.QFCHK_OFF = 1 */
(function () {
  if (window.QFCHK || window.QFCHK_OFF) return; var F = window.QFAI3; if (!F || !F._) return;
  var d = document, U = F._, E = U.E, sv = U.sv, api = U.api, nz = U.nz, Q = window.QFCHK = { v: 1 }, KEY = 'qfdx';
  function I() { return F.i || {}; }
  function gv(n) { try { return window[n]; } catch (e) { } }
  function toast(t, er) { if (typeof window.toast === 'function') window.toast(t, er ? 1 : 0); }
  function f2(n) { return Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function dmy(x) { return String(x || '').slice(0, 10).split('-').reverse().join('/'); }
  function p2(n) { return ('0' + n).slice(-2); }
  function iso(x) { return x.getFullYear() + '-' + p2(x.getMonth() + 1) + '-' + p2(x.getDate()); }
  function cnt(n) { return n === 1 ? 'ملاحظة واحدة' : n === 2 ? 'ملاحظتان' : n <= 10 ? n + ' ملاحظات' : n + ' ملاحظة'; }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { } return null; }

  /* ===== مراقب خفيف: أزمنة الطلبات والأخطاء على هذا الجهاز فقط. تُرسل خلاصته مع «فحص البرنامج» عند الضغط وحده ===== */
  var DX = (function () {
    var nw = function () { return { ev: [], st: {}, js: [], lt: {}, t: Date.now() }; }, D = nw(), dirty = 0, fl = {}, id = 0, beat = Date.now(), WK = 7 * 864e5;
    function scr() { return U.scr().replace(/^[^\u0600-\u06ffA-Za-z]+/, '').slice(0, 50); }
    function cl(m) { return String(m || '').replace(/[\w.+-]+@[\w.-]+/g, '…').replace(/\d{5,}/g, '…').replace(/\s+/g, ' ').slice(0, 110); }
    function tech(m) { return !/[\u0600-\u06ff]/.test(m) || /وقت التنفيذ/.test(m); }
    function on(k) { var i = ++id; fl[i] = [String(k).slice(0, 40), Date.now(), scr(), 0]; return i; }
    function off(i, m) { var c = fl[i]; if (!c) return; delete fl[i]; if (c[3]) return; var t = Date.now() - c[1], s = D.st[c[0]] = D.st[c[0]] || { n: 0, s: 0, m: 0, b: [0, 0, 0, 0] }; s.n++; s.s += t; if (t > s.m) s.m = t; s.b[t < 3500 ? 0 : t < 6000 ? 1 : t < 12000 ? 2 : 3]++; dirty = 1; if (t >= 8000 || (m != null && tech(m))) D.ev.push([Date.now(), c[0], t, m != null && tech(m) ? cl(m) : '', c[2]]); }
    function rd() { try { var o = JSON.parse(ls(KEY) || 'null'); return o && o.ev && Date.now() - o.t < WK * 2 ? o : nw(); } catch (e) { return nw(); } }
    function flush() {
      if (!dirty) return; dirty = 0; var o = rd(), x = D; D = nw(); if (Date.now() - o.t > WK) { o.st = {}; o.lt = {}; o.t = Date.now(); } o.ev = o.ev.concat(x.ev).slice(-80); o.js = o.js.concat(x.js).slice(-20);
      Object.keys(x.st).forEach(function (k) { var a = o.st[k], b = x.st[k]; if (!a) { o.st[k] = b; return; } a.n += b.n; a.s += b.s; a.m = Math.max(a.m, b.m); a.b = a.b.map(function (v, i) { return v + b.b[i]; }); });
      Object.keys(x.lt).forEach(function (k) { var a = o.lt[k] || [0, 0]; o.lt[k] = [a[0] + x.lt[k][0], Math.max(a[1], x.lt[k][1])]; }); ls(KEY, JSON.stringify(o));
    }
    /* كل نصف دقيقة: حفظ على الجهاز ورصد طلب معلّق. ونوم الجهاز لا يُحسب بطئًا */
    setInterval(function () { var n = Date.now(), sl = n - beat > 95000; beat = n; Object.keys(fl).forEach(function (i) { var c = fl[i]; if (sl) c[3] = 1; else if (!c[3] && n - c[1] > 390000) { c[3] = 1; D.ev.push([n, c[0], n - c[1], 'hang', c[2]]); dirty = 1; } }); flush(); }, 30000);
    window.addEventListener('pagehide', flush);
    function err(m) { m = cl(m); if (!m || /^Script error/.test(m) || /[\u0600-\u06ff]/.test(m) || /ResizeObserver|AbortError|The play\(\)|NotAllowedError/.test(m)) return; if (D.js.length < 20) D.js.push([Date.now(), m, scr()]); dirty = 1; }
    window.addEventListener('error', function (e) { if (e && e.message) err(e.message + (e.lineno ? ' @' + e.lineno : '')); }); window.addEventListener('unhandledrejection', function (e) { var r = e && e.reason; if (r && r.message) err(r.message); });
    try { new PerformanceObserver(function (l) { l.getEntries().forEach(function (x) { if (x.duration < 700) return; var k = scr() || 'أخرى', a = D.lt[k] = D.lt[k] || [0, 0]; a[0]++; a[1] = Math.max(a[1], Math.round(x.duration)); dirty = 1; }); }).observe({ entryTypes: ['longtask'] }); } catch (e) { }
    return { on: on, off: off, get: function () { flush(); return rd(); } };
  })(); Q.dx = DX;

  /* ===== النافذة المشتركة ===== */
  var CS = ':host{all:initial}*{box-sizing:border-box;font-family:inherit}[hidden]{display:none!important}#r{position:fixed;inset:0;z-index:10040;background:rgba(12,14,36,.5);display:flex;align-items:center;justify-content:center;padding:16px;direction:rtl;text-align:right;font-family:var(--f,Tahoma,sans-serif);font-size:15px;line-height:1.75;color:var(--tx);--bg:#fff;--b2:#f4f5fb;--tx:#1b1e33;--mu:#565c75;--ln:#dfe2ee;--er:#b3261e;--ok:#157347;--wn:#8a5a00}#r.dk{color-scheme:dark;--bg:#171a2b;--b2:#22263c;--tx:#eef0fb;--mu:#aeb5d0;--ln:#343a57;--er:#ff9d92;--ok:#6fdcab;--wn:#ffcf7a}' +
    '#b{background:var(--bg);border-radius:20px;width:min(980px,100%);max-height:100%;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 24px 60px -16px rgba(0,0,0,.5)}#b.s{width:min(520px,100%)}.h{display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid var(--ln)}.h b{flex:1;font-size:18px}.v{overflow:auto;padding:14px 16px;overscroll-behavior:contain;flex:1;min-height:0}button{font:inherit;color:inherit;cursor:pointer;background:var(--bg);border:1px solid var(--ln);border-radius:11px;padding:7px 13px}button:focus-visible,input:focus-visible,summary:focus-visible{outline:3px solid #f2b134;outline-offset:1px}button:disabled{opacity:.6}.p{background:var(--c);color:#fff;border-color:transparent;font-weight:700}.sm{font-size:13px;padding:5px 11px}' +
    'p{margin:0 0 8px}.m{color:var(--mu);font-size:13.5px}.rw{display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end}label.d{font-size:13px;color:var(--mu);display:block}input[type=date]{font:inherit;color:var(--tx);background:var(--bg);border:1px solid var(--ln);border-radius:11px;padding:7px 10px;display:block;min-width:150px}.t{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:14px 0}.t>div{background:var(--b2);border:1px solid var(--ln);border-radius:14px;padding:10px 12px}.t b{display:block;font-size:24px;line-height:1.4}.t .bad b{color:var(--wn)}.t .g b{color:var(--ok)}.t .er b{color:var(--er)}.t span{display:block;font-weight:700;font-size:14px}' +
    'h3{font-size:16px;margin:16px 0 8px}details{border:1px solid var(--ln);border-radius:14px;margin-bottom:8px;overflow:hidden}summary{cursor:pointer;padding:10px 13px;background:var(--b2);display:flex;gap:10px;list-style:none}summary::-webkit-details-marker{display:none}summary b{flex:1}summary i{font-style:normal;font-weight:800;background:var(--c);color:#fff;border-radius:99px;padding:0 10px;font-size:13px;line-height:1.9}.i{padding:11px 13px;border-top:1px solid var(--ln)}.i:first-child{border-top:0}.i.off{opacity:.55}.i>b small{font-weight:500;color:var(--mu);margin-inline-start:8px}.i p{margin:2px 0 6px}.bx{border:1px solid var(--ln);border-radius:14px;margin-bottom:8px}.bx.l3{border-inline-start:5px solid #d64545}.bx.l2{border-inline-start:5px solid #e09b1a}.bx.l1{border-inline-start:5px solid #7b86b5}.bx em{font-style:normal;font-weight:800}.ck{display:flex;gap:9px;align-items:flex-start;padding:4px 0}.ck input{width:19px;height:19px;margin:4px 0 0;flex:none}.f{display:flex;gap:8px;flex-wrap:wrap;padding:12px 16px;border-top:1px solid var(--ln)}.f button{flex:1 1 150px;padding:10px}ul{margin:4px 0;padding-inline-start:20px}' +
    '@media(max-width:640px){#r{padding:0;align-items:stretch}#r.dl{align-items:flex-end}#b{border-radius:0;width:100%}#b.s{border-radius:20px 20px 0 0;max-height:92%}.h{padding-top:calc(env(safe-area-inset-top,0px) + 12px)}.f{padding-bottom:calc(env(safe-area-inset-bottom,0px) + 12px)}.t{grid-template-columns:1fr}.t>div{display:grid;grid-template-columns:54px 1fr;column-gap:8px;align-items:center}.t b{grid-row:span 2}input[type=date]{font-size:16px;min-width:0;width:44vw}}@media print{#r{display:none}}';
  function shut() { var h = d.getElementById('qfCk'); if (h) h.remove(); RUN++; }
  function box(id, t, body, foot, small, onX) {
    var h = d.getElementById(id); if (h) h.remove(); h = d.createElement('div'); h.id = id; h.className = 'noprint'; h.style.setProperty('--f', getComputedStyle(d.body).fontFamily); var R = h.attachShadow({ mode: 'open' }), dk = d.body.classList.contains('dark') || d.documentElement.classList.contains('dark');
    R.innerHTML = '<style>' + CS + '</style><div id="r" class="' + (dk ? 'dk' : '') + (small ? ' dl' : '') + '" role="' + (small ? 'alertdialog' : 'dialog') + '" aria-modal="true" aria-label="' + E(t) + '"><div id="b"' + (small ? ' class="s"' : '') + '><div class="h"><b>' + E(t) + '</b>' + (small ? '' : '<button type="button" id="x">إغلاق</button>') + '</div><div class="v" id="v">' + body + '</div>' + (foot ? '<div class="f">' + foot + '</div>' : '') + '</div></div>';
    d.body.appendChild(h); var r = R.getElementById('r'); r.style.setProperty('--c', U.accent()); var x = onX || shut; if (R.getElementById('x')) R.getElementById('x').onclick = x; r.onclick = function (e) { if (e.target === r) x(); };
    ['keydown', 'keyup', 'keypress', 'input', 'change'].forEach(function (n) { h.addEventListener(n, function (e) { e.stopPropagation(); if (n === 'keydown' && e.key === 'Escape') x(); }); }); return R;
  }

  /* ===== التنبيه قبل الحفظ ===== */
  function dlg(L, go, no) {
    var end = 0, z = function (f) { return function () { if (end) return; end = 1; var h = d.getElementById('qfCk9'); if (h) h.remove(); if (f) f(); }; }, back = z(no);
    var R = box('qfCk9', 'راجع هذه الملاحظة قبل الحفظ', '<p>وجد البرنامج ' + (L.length === 2 ? 'ملاحظتين' : cnt(L.length)) + '. لم يُحفظ شيء حتى الآن.</p>' + L.map(function (x) { return '<div class="bx l2"><div class="i"><b>' + E(x.t) + '</b><p style="margin-bottom:0">' + E(x.x) + '</p></div></div>'; }).join(''), '<button type="button" class="p" id="n">رجوع للتعديل</button><button type="button" id="y">احفظ كما هو</button>', 1, back);
    R.getElementById('n').onclick = back; R.getElementById('y').onclick = z(go); setTimeout(function () { try { R.getElementById('n').focus(); } catch (e) { } }, 60);
  } Q.dlg = dlg;
  var SV = { jam: { save: 1, mjSave: 1, pvSave: 1, sbRcv: 1 }, club: { save: 1 }, lab: { opSave: 1, recSave: 1, paySave: 1, manSave: 1 } }, KD = /^(exp|rcv|csubs|cust|csett|preq|pays|buys|subs|sales|wd)$/;
  function need(fn, a) { var k = I().k, S = SV[k]; return I().v >= 3 && S && S[fn] && (fn !== 'save' || (a && KD.test(a[0]))) && !I().ro && !Q.off; }
  var P = 0, inst = 0;
  function wrapErr() { var o = gv('err'); if (typeof o !== 'function' || o.qfk) return; window.err = function (e) { if (P) { DX.off(P, String((e && e.message) || e)); P = 0; } return o.apply(this, arguments); }; window.err.qfk = 1; }
  /* قبل الحفظ يسأل الخادم دالة واحدة: إن لم تجد ملاحظة تحفظ في الطلب نفسه، فلا يزيد زمن الحفظ بطلب ثانٍ */
  function mk3(o) { return function (fn, args, ok, rty, bad) { var me = this, i = DX.on(fn), k = function (f) { return function (r) { DX.off(i); if (f) f(r); }; }, b = function () { P = i; setTimeout(function () { if (P === i) { DX.off(i); P = 0; } }, 0); if (bad) bad(); }; if (!need(fn, args)) return o.call(me, fn, args, k(ok), rty, b); return o.call(me, 'qfaSv', [fn, args], k(function (r) { if (!r || !r.ask9) return ok && ok(r && r.v); dlg(r.ask9, function () { o.call(me, fn, args, ok, rty, bad); }, bad); }), rty, b); }; }
  function install() {
    if (inst) return; var k = I().k, a, g; if (!k) return; wrapErr();
    if (k === 'jam') { a = gv('gs1'); if (typeof a !== 'function') return; window.gs1 = mk3(a); try { WRT.qfaSv = 1; } catch (e) { } var vb = gv('vBusy'); if (typeof vb === 'function') window.vBusy = function (id, fn, ar, lb, ok) { var me = this; if (!need(fn, ar)) return vb.apply(me, arguments); return vb.call(me, id, 'qfaSv', [fn, ar], lb, function (r) { if (!r || !r.ask9) return ok(r && r.v); dlg(r.ask9, function () { vb.call(me, id, fn, ar, lb, ok); }); }); }; }
    else if (k === 'club') { a = gv('gs'); if (typeof a !== 'function' || (!a.qfph && install.n++ < 12)) return; g = mk3(a); g.qfph = a.qfph; window.gs = g; try { WRT.qfaSv = 1; } catch (e) { } }
    else if (k === 'lab') { a = gv('call'); if (typeof a !== 'function' || (!a.qfph && install.n++ < 12)) return; g = function (n, p) { var me = this, i = DX.on(n), A = arguments; if (!need(n)) return a.apply(me, A).then(function (r) { DX.off(i); return r; }, function (e) { DX.off(i, e && e.message); throw e; });
      return new Promise(function (ok, no) { api('qfaSv', [n, [p]], function (r) { DX.off(i); if (r && r.ask9) return dlg(r.ask9, function () { a.apply(me, A).then(ok, no); }, function () { no(new Error('أُلغي الحفظ للتعديل')); }); r = r && r.v; if (r && r.ok) ok(r.data); else if (/انتهت الجلسة/.test((r && r.err) || '')) a.apply(me, A).then(ok, no); else no(new Error((r && r.err) || 'تعذّر الحفظ')); }, function (m) { DX.off(i, m); no(new Error(m || 'تعذّر الاتصال')); }); }); }; g.qfph = a.qfph; window.call = g; }
    inst = 1;
  } install.n = 0;

  /* ===== «المراجعة الشاملة» ===== */
  var RUN = 0, RV = { S: null, all: 0, cfg: null, from: '', to: '' };
  function rng(k) { var n = new Date(), y = n.getFullYear(), m = n.getMonth(); return k === 'm' ? [new Date(y, m, 1), n] : k === 'pm' ? [new Date(y, m - 1, 1), new Date(y, m, 0)] : k === 'q' ? [new Date(y, m - m % 3, 1), n] : [new Date(y, 0, 1), n]; }
  function review() {
    if (!RV.from) { var r = rng('y'); RV.from = iso(r[0]); RV.to = iso(r[1]); }
    var R = box('qfCk', 'المراجعة الشاملة', '<p class="m">يراجع البرنامج دفاترك بقواعد حسابية ثابتة، دون ذكاء اصطناعي ودون تكلفة، ويعرض ما يحتاج إلى نظرك. المراجعة قراءة فقط ولا تغيّر شيئًا.</p><div class="rw"><label class="d">من تاريخ<input type="date" id="f" value="' + RV.from + '"></label><label class="d">إلى تاريخ<input type="date" id="t" value="' + RV.to + '"></label><button type="button" class="p" id="g">راجع كل شيء الآن</button></div><div class="rw" style="margin-top:8px">' + [['y', 'من أول السنة حتى اليوم'], ['m', 'الشهر الحالي'], ['pm', 'الشهر الماضي'], ['q', 'الربع الحالي']].map(function (x) { return '<button type="button" class="sm" data-p="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div><div id="o" aria-live="polite"></div><div id="c"></div>'), $ = function (i) { return R.getElementById(i); };
    RV.R = R; R.getElementById('v').addEventListener('click', function (e) {
      var b = e.target.closest('button'), k; if (!b) return; if ((k = b.getAttribute('data-p'))) { var r = rng(k); $('f').value = iso(r[0]); $('t').value = iso(r[1]); return; } if (b.id === 'g') return start();
      k = b.getAttribute('data-a'); if (!k) return; var S = RV.S[+b.getAttribute('data-s')], x = S && S.f[+b.getAttribute('data-i')];
      if (k === 'h') { RV.all = !RV.all; draw(); } else if (k === 'o') { shut(); try { window.dcO(b.getAttribute('data-n')); } catch (z) { } } else if (k === 'n') { b.disabled = true; var on = x.hid ? 0 : 1; api('qfaRvHide', [x.key, on], function () { S.f.forEach(function (y) { if (y.key === x.key) y.hid = on; }); draw(); }, function (m) { b.disabled = false; toast(m, 1); }); } else out(k);
    });
    draw(); cfg();
  }
  function start() {
    var R = RV.R, f = R.getElementById('f').value, t = R.getElementById('t').value, me = ++RUN; if (!f || !t || t < f) return toast('راجع تاريخي البداية والنهاية', 1); RV.from = f; RV.to = t; RV.all = 0; RV.S = [['ops', 'المستندات والعمليات', 'مستندًا'], ['je', 'القيود اليومية والنقدية', 'قيدًا'], ['lnk', 'الترابط بين السجلات', 'فحصًا']].map(function (s) { return { k: s[0], t: s[1], u: s[2], st: 0, f: [], n: 0 }; }); draw();
    RV.S.forEach(function (S) { var i = DX.on('qfaRv'); api('qfaRv', [S.k, f, t], function (r) { DX.off(i); if (me !== RUN) return; S.st = 1; S.n = r.n; S.f = r.f; S.tot = r.tot; draw(); }, function (m) { DX.off(i, m); if (me !== RUN) return; S.st = 2; S.msg = m || 'تعذّرت مراجعة هذا القسم. أعد المحاولة'; draw(); }); });
  }
  function vis(S) { return S.f.filter(function (x) { return RV.all || !x.hid; }); }
  function draw() {
    var o = RV.R && RV.R.getElementById('o'); if (!o) return; var g = RV.R.getElementById('g'), run = RV.S && RV.S.some(function (s) { return !s.st; }), n = 0, hid = 0, op = {}; g.disabled = !!run; if (!RV.S) { o.innerHTML = ''; return; } [].forEach.call(o.querySelectorAll('details[open]'), function (x) { op[x.getAttribute('data-g')] = 1; }); RV.S.forEach(function (s) { n += vis(s).length; hid += s.f.filter(function (x) { return x.hid; }).length; });
    var bad = RV.S.some(function (s) { return s.st === 2; }), h = '<h3>' + (run ? 'جارٍ المراجعة…' : n ? cnt(n) + ' تحتاج إلى نظرك' : bad ? 'لم تكتمل المراجعة' : 'لا توجد ملاحظات') + '</h3><div class="t">' + RV.S.map(function (s) { var c = vis(s).length; return '<div class="' + (s.st === 2 ? 'er' : !s.st ? '' : c ? 'bad' : 'g') + '"><b>' + (!s.st ? '…' : s.st === 2 ? '!' : c || '✓') + '</b><span>' + s.t + '</span><small class="m">' + (!s.st ? 'جارٍ الفحص' : s.st === 2 ? E(s.msg) : 'فُحص ' + s.n + ' ' + s.u) + '</small></div>'; }).join('') + '</div>' + (run ? '' : '<div class="rw">' + (n ? '<button type="button" class="sm" data-a="p">طباعة أو PDF</button><button type="button" class="sm" data-a="x">إكسل</button><button type="button" class="sm" data-a="w">واتساب</button>' : '') + (hid ? '<button type="button" class="sm" data-a="h">' + (RV.all ? 'إخفاء ما ليس خطأ' : 'عرض المخفي (' + hid + ')') + '</button>' : '') + '</div>');
    RV.S.forEach(function (s, si) {
      var L = vis(s), G = {}, K = []; if (!L.length) return; L.forEach(function (x) { if (!G[x.t]) { G[x.t] = []; K.push(x.t); } G[x.t].push(x); }); K.sort(function (a, b) { return G[b].length - G[a].length; });
      h += '<h3>' + s.t + '</h3>' + K.map(function (t) { var A = G[t], id = s.k + '|' + t; return '<details data-g="' + E(id) + '"' + (op[id] || (n <= 12 && !Object.keys(op).length) ? ' open' : '') + '><summary><b>' + E(t) + '</b><i>' + A.length + '</i></summary>' + A.slice(0, 150).map(function (x) {
        var b = function (a, tx, no) { return '<button type="button" class="sm" data-a="' + a + '" data-s="' + si + '" data-i="' + s.f.indexOf(x) + '"' + (no ? ' data-n="' + E(no) + '"' : '') + '>' + tx + '</button>'; }, can = typeof gv('dcO') === 'function';
        return '<div class="i' + (x.hid ? ' off' : '') + '"><b>' + (x.kn ? E(x.kn) + ' ' : '') + '<bdi>' + E(x.no || '') + '</bdi>' + (x.d ? ' <small><bdi>' + dmy(x.d) + '</bdi></small>' : '') + (x.amt ? ' <small><bdi>' + f2(x.amt) + '</bdi></small>' : '') + '</b><p>' + E(x.x) + '</p>' + (x.ds && x.no ? '<p class="m">' + E(x.ds) + '</p>' : '') + '<div class="rw">' + (can && /^[A-Z]{1,2}\d+$/.test(x.no) ? b('o', 'فتح ' + E(x.no), x.no) : '') + (can && /^[A-Z]{1,2}\d+$/.test(x.no2) ? b('o', 'فتح ' + E(x.no2), x.no2) : '') + (I().ro ? '' : b('n', x.hid ? 'أعد إظهارها' : 'ليست خطأ')) + '</div></div>'; }).join('') + (A.length > 150 ? '<div class="i m">تُعرض أول 150 ملاحظة، والباقي في ملف الإكسل.</div>' : '') + '</details>'; }).join('') + (s.tot > s.f.length ? '<p class="m">وجد البرنامج ' + s.tot + ' ملاحظة في هذا القسم، والمعروض أحدث ' + s.f.length + '. اختر فترة أقصر لترى الباقي.</p>' : '');
    }); o.innerHTML = h;
  }
  function rows() { var o = [['م', 'القسم', 'المستند', 'التاريخ', 'المبلغ', 'الملاحظة', 'التفصيل', 'البيان']]; RV.S.forEach(function (s) { vis(s).forEach(function (x) { o.push([o.length, s.t, [x.kn, x.no].filter(Boolean).join(' '), dmy(x.d), x.amt || '', x.t, x.x, x.no ? x.ds || '' : '']); }); }); return o; }
  function out(k) {
    var T = rows(), t = 'تقرير المراجعة الشاملة', p = 'من ' + dmy(RV.from) + ' إلى ' + dmy(RV.to);
    if (k === 'w') { var g = {}; T.slice(1).forEach(function (r) { g[r[5]] = (g[r[5]] || 0) + 1; }); window.open('https://wa.me/?text=' + encodeURIComponent(U.co() + '\n' + t + '\n' + p + '\n\n' + Object.keys(g).map(function (x) { return x + ': ' + g[x]; }).join('\n')), '_blank', 'noopener'); return; }
    if (k === 'x') return U.csv([T], t); U.print(t, '<h2>' + E(U.co()) + '</h2><p><b>' + t + '</b><br>' + p + '</p><table>' + T.map(function (r, i) { return '<tr>' + r.slice(0, 7).map(function (c, j) { return i ? '<td>' + E(j === 4 && c !== '' ? f2(c) : c) + '</td>' : '<th>' + E(c) + '</th>'; }).join('') + '</tr>'; }).join('') + '</table><p class="s">الملاحظات تنبيهات تحتاج إلى مراجعة، وليست بالضرورة أخطاء.</p>', 1);
  }
  function cfg() {
    var o = RV.R.getElementById('c'); if (!RV.cfg) return api('qfaRvCfg', [], function (r) { RV.cfg = r; if (d.getElementById('qfCk')) cfg(); }, function () { }); if (!o) return; var c = RV.cfg, ck = function (k, t, b) { return '<label class="ck"><input type="checkbox" data-k="' + k + '"' + (c.off.indexOf(k) < 0 ? ' checked' : '') + (c.adm ? '' : ' disabled') + '><span>' + (b ? '<b>' + t + '</b>' : E(t)) + '</span></label>'; };
    o.innerHTML = '<h3></h3><details><summary><b>قواعد المراجعة والتنبيه</b></summary><div class="i"><p class="m">تعمل القواعد نفسها قبل الحفظ وفي المراجعة الشاملة.' + (c.adm ? ' أزل العلامة عن أي قاعدة لا تريدها.' : ' يغيّرها مدير النظام.') + '</p>' + ck('save', 'نبّهني قبل حفظ المستند أو القيد', 1) + c.R.map(function (r) { return ck(r[0], r[1]); }).join('') + '</div></details>';
    [].forEach.call(o.querySelectorAll('[data-k]'), function (x) { x.onchange = function () { var a = [].filter.call(o.querySelectorAll('[data-k]'), function (z) { return !z.checked; }).map(function (z) { return z.getAttribute('data-k'); }); api('qfaRvCfg', [a], function (r) { RV.cfg = r; toast('حُفظت القواعد'); }, function (m) { x.checked = !x.checked; toast(m, 1); }); }; });
  }

  /* ===== «فحص البرنامج» ===== */
  var FD = null, GN = { slow: 'السرعة', err: 'الأخطاء التقنية', link: 'الترابط بين السجلات' };
  function check(r) {
    var R = box('qfCk', 'فحص البرنامج', '<p class="m">يبحث عن سبب البطء والأخطاء وعدم الترابط، ويقترح الحل. يقرأ فقط ولا يغيّر شيئًا، ودون تكلفة.</p><button type="button" class="p" id="g">افحص البرنامج الآن</button><div id="o" aria-live="polite"></div>'), o = R.getElementById('o'), g = R.getElementById('g');
    var show = function (r) {
      FD = r; if (!r) return; var k = r.f.length; o.innerHTML = '<h3>' + (k ? cnt(k) : 'البرنامج سليم') + ' <span class="m">آخر فحص ' + E(r.at) + '</span></h3>' + ['slow', 'err', 'link'].map(function (q) { var L = r.f.filter(function (x) { return x.g === q; }); return L.length ? '<h3>' + GN[q] + '</h3>' + L.map(function (x) { return '<div class="bx l' + x.lv + '"><div class="i"><b>' + E(x.t) + '</b><p>' + E(x.y) + '</p><p><em>الحل:</em> ' + E(x.x) + '</p>' + (x.dev ? '<button type="button" class="sm" data-c="1">انسخ التقرير للمطوّر</button>' : '') + '</div></div>'; }).join('') : ''; }).join('') + (r.ok.length ? '<details' + (k ? '' : ' open') + '><summary><b>السليم</b><i>' + r.ok.length + '</i></summary><div class="i"><ul>' + r.ok.map(function (x) { return '<li>' + E(x) + '</li>'; }).join('') + '</ul></div></details>' : '') + '<div class="rw"><button type="button" class="sm" data-c="1">انسخ التقرير للمطوّر</button></div>';
      [].forEach.call(o.querySelectorAll('[data-c]'), function (b) { b.onclick = function () { U.copy(rep(FD), function () { b.textContent = 'نُسخ التقرير. الصقه في محادثة المطوّر'; }); }; });
    };
    g.onclick = function () { g.disabled = true; g.textContent = 'جارٍ الفحص…'; var me = ++RUN, z = function () { g.disabled = false; g.textContent = 'افحص مرة أخرى'; }; measure(function (C) { if (me !== RUN) return; var i = DX.on('qfaFd'); api('qfaFd', ['run', C], function (r) { DX.off(i); if (me !== RUN) return; z(); show(r); }, function (m) { DX.off(i, m); if (me !== RUN) return; z(); o.innerHTML = '<p style="color:var(--er)">' + E(m || 'تعذّر الفحص. أعد المحاولة') + '</p>'; }); }); };
    if (r) show(r); else api('qfaFd', [''], function (x) { if (x && d.getElementById('qfCk')) show(x); }, function () { });
  }
  /* قياس الاتصال: ثلاثة طلبات صغيرة للبرنامج وطلب لملف ثابت */
  function measure(done) {
    var C = DX.get(), P0 = [], n = 0; C = JSON.parse(JSON.stringify(C)); C.net = 0; var fin = function () { C.ping = P0; done(C); }, one = function () { if (n++ >= 3) return fin(); var t = Date.now(); api('qfaPing', [], function () { P0.push(Date.now() - t); one(); }, function () { one(); }); };
    var t = Date.now(), ok = 0, go = function (v) { if (ok) return; ok = 1; C.net = v; one(); }; setTimeout(function () { go(8000); }, 8000); try { fetch('https://mahmoud-metwally-accountant.github.io/qf/glass/glass.js?n=' + t, { method: 'HEAD', cache: 'no-store', mode: 'no-cors' }).then(function () { go(Date.now() - t); }, function () { go(-1); }); } catch (e) { go(0); }
  }
  /* تقرير تقني بلا أسماء ولا مبالغ */
  function rep(r) { var C = DX.get(), T = C.st || {}, L = Object.keys(T).map(function (k) { return [k, T[k].n, Math.round(T[k].s / T[k].n), T[k].m]; }).sort(function (a, b) { return b[2] - a[2]; }).slice(0, 15), p = r.p || {}; return ['تقرير فحص برنامج قيد فريد (' + I().k + ')', 'الوقت: ' + r.at, 'المتصفح: ' + navigator.userAgent.slice(0, 160), 'الشاشة: ' + innerWidth + '×' + innerHeight, ''].concat(r.f.map(function (x) { return '[' + x.g + '/' + x.lv + '] ' + x.t + (x.k ? ' (' + x.k + ')' : '') + ' | ' + x.y + (x.q ? ' | ' + x.q : ''); }), ['', 'قياس الخادم: ' + Object.keys(p).map(function (k) { return k + '=' + p[k]; }).join(' '), '', 'أبطأ العمليات (الاسم، العدد، المتوسط، الأطول بالمللي ثانية):'], L.map(function (x) { return x.join(' '); }), ['', 'آخر الأخطاء:'], (C.js || []).slice(-8).map(function (x) { return new Date(x[0]).toISOString().slice(0, 16) + ' ' + x[1] + ' «' + x[2] + '»'; }), (C.ev || []).filter(function (x) { return x[3]; }).slice(-10).map(function (x) { return new Date(x[0]).toISOString().slice(0, 16) + ' ' + x[1] + ' ' + x[2] + 'ms ' + x[3]; })).join('\n'); }
  Q.push = function (cb) { if (!I().adm) return cb(); api('qfaFd', ['put', DX.get()], function () { cb(); }, function () { cb(); }); };

  /* ===== سطور القيد اليدوي من البيان ===== */
  function prop() {
    var k = I().k, s = k === 'jam' ? d.getElementById('mj_s') : k === 'lab' ? d.getElementById('m_ds') : null; if (!s || !I().je || d.getElementById('qfPr')) return; var b = d.createElement('button'); b.type = 'button'; b.id = 'qfPr'; b.className = 'btn s sm'; b.style.marginTop = '8px'; b.textContent = 'اقترح السطور من البيان'; b.title = 'يبحث في قيودك اليدوية السابقة عن أقرب قيد ويملأ السطور، وأنت تراجعها وتحفظ'; var n = d.createElement('div'); n.id = 'qfPrN'; n.style.cssText = 'font-size:13px;line-height:1.8;margin-top:4px'; s.insertAdjacentElement('afterend', b); b.insertAdjacentElement('afterend', n);
    b.onclick = function () { var v = s.value.trim(); if (!v) { n.textContent = 'اكتب البيان أولًا، مثل: استحقاق كهرباء شهر ديسمبر بمبلغ 1,200'; return s.focus(); } b.disabled = true; n.textContent = 'جارٍ البحث في القيود السابقة…'; api('qfaProp', [v], function (r) { b.disabled = false; if (!r.no) { n.textContent = 'لم أجد قيدًا يدويًا سابقًا ببيان قريب. اكتب السطور هذه المرة، وسيُقترح مثلها لاحقًا.'; return; } fillJ(k, r.l); n.textContent = 'السطور على مثال القيد ' + r.no + ' بتاريخ ' + dmy(r.d) + ' (' + r.tx.slice(0, 60) + ').' + (r.amt ? ' المبلغ من بيانك.' : ' اكتب المبلغ.') + ' راجعها قبل الحفظ.'; }, function (m) { b.disabled = false; n.textContent = m || 'تعذّر البحث'; }); };
  }
  function fillJ(k, L) { if (k === 'jam') { d.getElementById('mj_l').innerHTML = ''; L.forEach(function (l) { window.mjAdd(l); }); window.mjTot(); return; } var b = d.getElementById('m_b'); while (b.querySelectorAll('.ml').length < L.length) d.getElementById('m_add').click(); [].forEach.call(b.querySelectorAll('.ml'), function (r, i) { var l = L[i] || ['', '', '']; r.querySelector('.m_a').value = String(l[0]); r.querySelector('.m_d').value = l[1] || ''; r.querySelector('.m_c').value = l[2] || ''; }); }

  /* ===== «العرض للإدارة»: ملفه لا يُحمّل إلا عند الضغط ===== */
  var LD = 0; function show() { if (window.QFSHOW) return window.QFSHOW.open(); if (LD) return; LD = 1; toast('جارٍ فتح العرض…'); var s = d.createElement('script'); s.src = U.base + 'qfshow.js?t=' + Math.floor(Date.now() / 9e5); s.onload = function () { LD = 0; if (window.QFSHOW) window.QFSHOW.open(); }; s.onerror = function () { LD = 0; s.remove(); toast('تعذّر فتح العرض. تأكد من الإنترنت ثم أعد المحاولة', 1); }; d.body.appendChild(s); }

  /* ===== بنود القائمة: نسخة من بند «مركز التقارير» فتأخذ شكل كل برنامج ===== */
  var MN = [['qfCkS', 'العرض للإدارة', '<path d="M3 5h18v11H3z"/><path d="M12 16v4M8 20h8M10 8.500l4 2-4 2z"/>', '#7c3aed,#4c1d95', show, 'fin'], ['qfCkR', 'المراجعة الشاملة', '<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500M8.500 11l2 2 3.500-4"/>', '#0e9f6e,#065f46', review, 'fin'], ['qfCkF', 'فحص البرنامج', '<path d="M3 12h4l2.500-6 4 12 2.500-6h5"/>', '#2563eb,#1e3a8a', function () { check(); }, 'adm']];
  function menu() {
    var m = d.getElementById('qfMoN'), q = d.getElementById('nq'), w = q && nz(q.value.trim()), last = m; MN.forEach(function (x) { var e = d.getElementById(x[0]), n = d.getElementById('nav') || d.querySelector('#hyNv'); if (!I()[x[5]] || (w && nz(x[1]).indexOf(w) < 0)) { if (e) e.remove(); return; } if (e && n && n.contains(e)) { if (last && last.compareDocumentPosition(e) & 4) last = e; return; } if (!m || !m.offsetParent && innerWidth > 900) return;
      var c = m.cloneNode(true); c.id = x[0]; c.title = x[1]; var i = c.querySelector('.ni,.ei'), s = c.querySelector('svg'), t = c.querySelector('.qnt,.nt'); if (s) { s.innerHTML = x[2]; } if (i && /gradient/.test(i.style.background + i.style.backgroundImage)) i.style.setProperty('background', 'linear-gradient(145deg,' + x[3] + ')', 'important'); if (t) t.textContent = x[1]; else { [].slice.call(c.childNodes).forEach(function (z) { if (z.nodeType === 3) z.remove(); }); c.appendChild(d.createTextNode(x[1])); }
      c.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); var g = d.getElementById('side'); if (g && innerWidth < 900) g.classList.remove('open'); x[4](); }); if (c.tagName === 'A') c.onkeydown = function (e) { if (e.key === 'Enter') c.click(); }; last.after(c); last = c; });
  }
  var LT = '';
  Q.tick = function () { var t = U.tok(); if (t !== LT) { LT = t; shut(); var h = d.getElementById('qfCk9'); if (h) h.remove(); RV.S = null; RV.cfg = null; FD = null; MN.forEach(function (x) { var e = d.getElementById(x[0]); if (e) e.remove(); }); } if (!t || !(I().v >= 3)) return; try { install(); menu(); prop(); } catch (e) { } };
  Q.review = review; Q.check = check; Q.show = show; LT = U.tok(); setInterval(Q.tick, 1000); Q.tick();
})();
