/* قيد فريد — وضع «من غير نت» (qfNet v1)
   الحركة اللي تتسجّل والنت فاصل بتتحفظ على الجهاز، وأول ما النت يرجع بتترفع لوحدها بالترتيب،
   والسيرفر بيمنع تكرارها برقم ثابت لكل حركة. شغال مع عائلات قيد فريد التلاتة:
   (call(fn,..) المدارس والمقصف والسياحة) (gs(fn,args,ok) النادي والجمعية) (call(action,p) الخليج وفرست والعمالة وبنك الدم) */
(function () {
  if (window.QFNET) return;
  var QFN_ALL_DEFAULT = 1; if (window.QFN_ALL == null) window.QFN_ALL = QFN_ALL_DEFAULT;
  if (window.QFN_DEMO == null) window.QFN_DEMO = 1; /* شغال في نسخ العرض بس، ومعاه زرار «جرّب من غير نت» */
  function isDemo() { try { return !!document.getElementById('qfDmBox') || /(نسخة|نسخه)[\s\u00a0]+(عرض|تجريبي)|للتصفح|للتجربة/.test(document.body.innerText || ''); } catch (e) { return false; } }
  var LS = window.localStorage, KQ = 'qfnQ', KC = 'qfnC', KL = 'qfnL';
  var SIM = 0, MAN = 0, DEMO = 0, Q = [], OFF = !navigator.onLine, SYNC = 0, FAM = '', ORIG = null, NOTE = 0;
  /* الحركات اللي تتحفظ من غير نت (حركات مالية وتشغيلية بس، من غير إعدادات أو مستخدمين أو مسح) */
  var LB = {
    vSave: 'سند', jSave: 'قيد يومية', famPay: 'سداد إخوة', stuAdd: 'تسجيل طالب', nxPay: 'دفعة مقدمة', advPay: 'سلفة موظف',
    clubPay: 'دفع اشتراك', clubSubSave: 'اشتراك', clubAttSave: 'حضور النادي', clubMemAtt: 'حضور عضو', fuAdd: 'متابعة', cusSave: 'عميل',
    cnSaleSave: 'مبيعات المقصف', cnBuySave: 'شراء بضاعة', cnOutSave: 'هالك أو جرد', cnDepositSave: 'إيداع', cnCountSave: 'جرد الصندوق', cnExpSave: 'مصروف',
    save: 'تسجيل', renew: 'تجديد اشتراك', saveAttDay: 'حضور اليوم', mjSave: 'حركة',
    opSave: 'عملية', paySave: 'دفعة', recSave: 'تحصيل', manSave: 'حركة', hrAttSave: 'حضور', tbkSave: 'حجز', tpcSave: 'باقة', tqtSave: 'عرض سعر', trfSave: 'تحويل', bspSave: 'تذاكر', tpaxAdd: 'مسافر'
  };
  var S1 = /^(vSave|jSave|famPay|stuAdd|nxPay|advPay|clubPay|clubSubSave|clubAttSave|clubMemAtt|fuAdd|cusSave|cn(Sale|Buy|Out|Deposit|Count|Exp)Save)$/;
  var C1 = /^(save|renew|saveAttDay|mjSave)$/, C1X = /^(users?|set|settings|roles?)$/;
  var G1 = /^(save|[a-z][A-Za-z]*(Save|Add))$/, G1X = /^(saveUser|listsSave|listAdd|acctAdd|hrEmpSave|chSend|chNew|setCompany|tinsSet|repCommSet|tqtSet)$/;
  var TVX = /^(demo|wipe|clear|reset|del|rm|remove|user|role|pw|restore|backup|login|logout)/i;

  function ld() { try { Q = JSON.parse(LS.getItem(KQ) || '[]') || []; } catch (e) { Q = []; } }
  function sv() { try { LS.setItem(KQ, JSON.stringify(Q)); } catch (e) { toast2('مساحة الجهاز ممتلئة، ولم تُحفظ الحركة', 1); } paint(); }
  function uid() { return (Date.now().toString(36) + Math.random().toString(36).slice(2, 10)).slice(0, 20); }
  function tok() { try { if (FAM === 'g') return TOKEN; return T; } catch (e) { return ''; } }
  function who() {
    try { if (typeof B !== 'undefined' && B && B.me) return String(B.me.u || B.me.user || B.me.n || ''); } catch (e) { }
    try { if (typeof ME !== 'undefined' && ME) return String(ME.user || ME.u || ME.username || ME.name || ''); } catch (e) { }
    try { return LS.getItem('clubu') || LS.getItem('nh_u') || ''; } catch (e) { return ''; }
  }
  function netErr(e) { var m = String((e && e.message) || e || ''); return !m || /NetworkError|HTTP 0|Failed to fetch|network|تعذر الاتصال|تعذّر الاتصال|Load failed|timed? ?out/i.test(m); }
  function isW(fn, a) {
    if (FAM === 's') return S1.test(fn) || (fn === 'tvApi' && typeof a[0] === 'string' && !TVX.test(a[0]) && !((typeof TVR !== 'undefined' && TVR[a[0]]) || (typeof TVN !== 'undefined' && TVN[a[0]])));
    if (FAM === 'c') return C1.test(fn) && !(fn === 'save' && C1X.test(String(a[0])));
    if (FAM === 'g') return G1.test(fn) && !G1X.test(fn);
    return false;
  }
  function lbl(it) {
    var fn = it.f === 'tvApi' || it.f === 'api' ? it.a[0] : it.f, o = null;
    it.a.forEach(function (x) { if (x && typeof x === 'object' && !x.__qfT && !o) o = x; }); var en = o && o.entity && { reps: 'مندوب', employers: 'صاحب عمل', orders: 'طلب', workers: 'عامل', clients: 'عميل', sup: 'مورد', donors: 'متبرع' }[o.entity]; if (o && o.rec && typeof o.rec === 'object') o = o.rec;
    var s = LB[fn] || (it.f === 'tvApi' ? 'حركة سياحة' : 'حركة');
    if (fn === 'vSave') s = it.a[1] === 'pay' ? 'سند صرف' : 'سند قبض';
    if (en) s = s + ' ' + en;
    if (o) { var am = o.amt || o.tot || o.total || o.amount || o.cash || 0; if (o.lines && o.lines.length && !am) am = o.lines.reduce(function (t, l) { return t + (Number(l.dr) || 0) + (Number(l.q) || 0) * (Number(l.p) || 0); }, 0); if (Number(am)) s += ' · ' + Number(am).toLocaleString('ar-EG', { maximumFractionDigits: 2 }); var n = o.party || o.n || o.name || o.desc || o.sup || ''; if (n) s += ' · ' + String(n).slice(0, 30); }
    return s;
  }
  function tmp() { return new Date().toLocaleTimeString('ar-EG', { hour: 'numeric', minute: '2-digit' }); }

  /* ===== الكاش: آخر نتيجة لكل شاشة، عشان الشاشات تفتح من غير نت ===== */
  var C = null; function cld() { if (C) return C; try { C = JSON.parse(LS.getItem(KC) || '{}') || {}; } catch (e) { C = {}; } var bad = 0; Object.keys(C).forEach(function (k) { if (SECRET.test(k) || NOC.test(k.split('|')[0]) || /^api\|\["(login|resume|changePw)/.test(k)) { delete C[k]; bad = 1; } }); if (bad) try { LS.setItem(KC, JSON.stringify(C)); } catch (e) { } return C; }
  function ckey(fn, a) { var t = tok(); try { return fn + '|' + JSON.stringify(a.map(function (x) { return x === t && t ? '' : x; })); } catch (e) { return ''; } }
  var NOC = /^(login|logout|loginKey|loginRt|loginRemember|resume|tryRt|changePw|setPw|myPw|resetPw|pwView|getLogo|qfNet|qfPh|upload)/i, SECRET = /"(pass|password|pw|pwd|newPw|oldPw|pin|otp|code2|secret|token)"\s*:/i;
  function cput(fn, a, r) { if (NOC.test(fn) || (typeof a[0] === 'string' && NOC.test(a[0]))) return; var k = ckey(fn, a); if (!k || SECRET.test(k)) return; if (!k) return; var j; try { j = JSON.stringify(r); } catch (e) { return; } if (!j || j.length > 250000) return; cld(); C[k] = { t: Date.now(), r: j }; var ks = Object.keys(C).sort(function (x, y) { return C[y].t - C[x].t; }), tot = 0; ks.forEach(function (x) { tot += C[x].r.length; if (tot > 1500000) delete C[x]; }); try { LS.setItem(KC, JSON.stringify(C)); } catch (e) { C = {}; try { LS.removeItem(KC); } catch (x) { } } }
  function cget(fn, a) { var k = ckey(fn, a), o = k && cld()[k]; if (!o) return undefined; try { return JSON.parse(o.r); } catch (e) { return undefined; } }

  /* ===== تسجيل الحركة على الجهاز ===== */
  function put(fn, a, st) {
    var t = tok(), A; try { A = JSON.parse(JSON.stringify(a.map(function (x) { return t && x === t ? { __qfT: 1 } : x; }))); } catch (e) { return false; }
    var j = JSON.stringify([fn, A]);
    if (Q.some(function (x) { return x.j === j && Date.now() - x.t < 600000; })) { toast2('هذه الحركة محفوظة على الجهاز بالفعل وتنتظر الإنترنت'); return true; }
    var it = { id: uid(), f: fn, a: A, j: j, t: Date.now(), u: who(), st: st || 'w' }; it.lb = lbl(it); Q.push(it); sv();
    var b = document.activeElement; if (b && /BUTTON|INPUT/.test(b.tagName) && b.type !== 'text') setTimeout(function () { b.disabled = true; b.dataset.qfn = 1; if (b.tagName === 'INPUT') b.value = '✓ حُفظت على الجهاز'; else b.textContent = '✓ حُفظت على الجهاز'; }, 30);
    toast2(st === 'u' ? 'حُفظت الحركة على الجهاز، وستُسأل قبل رفعها' : '✓ حُفظت على الجهاز (' + it.lb + ')، وتُرفع تلقائيًا عند عودة الاتصال');
    return true;
  }
  function askU(fn, a, done) {
    var d = box('<b>انقطع الاتصال أثناء الحفظ</b><p>ربما وصلت الحركة وسُجّلت وربما لا. هل تُحفظ على الجهاز، ثم تراجع الكشف عند عودة الاتصال وتقرر رفعها؟</p><div class="qfnR"><button class="qfnB" id="qfnUy">احفظها على الجهاز</button><button class="qfnB s" id="qfnUn">لأ، سيبها</button></div>');
    d.querySelector('#qfnUy').onclick = function () { d.remove(); put(fn, a, 'u'); if (done) done(); };
    d.querySelector('#qfnUn').onclick = function () { d.remove(); };
  }
  function goOff(v) { if (SIM && !v) return; if (OFF === v) return; OFF = v; paint(); if (!v) later(800); }

  /* ===== التركيب على كل عيلة ===== */
  function hook() {
    if (typeof gs === 'function' && typeof WRT === 'object') { FAM = 'c'; ORIG = gs; window.gs = gs = cWrap; if (typeof err === 'function') { var e0 = err; window.err = err = function (e) { if (netErr(e)) { goOff(true); if (LW && Date.now() - LW.t < 90000) { var w = LW; LW = null; askU(w.f, w.a); return; } } return e0.apply(this, arguments); }; } return true; }
    if (typeof call === 'function') {
      FAM = (typeof TOKEN !== 'undefined' || /\.api\(\s*action/.test(String(call))) ? 'g' : 's'; ORIG = call; window.call = call = pWrap; return true;
    }
    return false;
  }
  var LW = null;
  function cWrap(fn, args, ok, rty) {
    var a = [tok()].concat(args || []), w = isW(fn, args || []);
    if (OFF && (w || !SIM)) { if (w) { put(fn, a); return; } var c = cget(fn, a); if (c !== undefined) { note(); if (ok) ok(c); return; } toast2('📴 لا يوجد اتصال بالإنترنت، وهذه الشاشة تحتاج إليه', 1); return; }
    if (w) LW = { f: fn, a: a, t: Date.now() };
    return ORIG.call(this, fn, args, function (x) { if (w) LW = null; else cput(fn, a, x); if (OFF) goOff(false); if (ok) ok(x); }, rty);
  }
  function pWrap(fn) {
    var a = Array.prototype.slice.call(arguments, 1), self = this;
    var ka = FAM === 'g' ? [fn, a[0] || {}] : [fn].concat(a), fk = FAM === 'g' ? 'api' : fn;
    var w = FAM === 'g' ? isW(fn, []) : isW(fn, a);
    if (OFF && (w || !SIM)) {
      if (w) { put(fk, FAM === 'g' ? [fn, tok(), a[0] || {}] : a); return new Promise(function () { }); }
      var c = cget(fk, ka); if (c !== undefined) { note(); return Promise.resolve(c); }
      toast2('📴 لا يوجد اتصال بالإنترنت، وهذه الشاشة تحتاج إليه', 1); return Promise.reject(new Error('📴 لا يوجد اتصال بالإنترنت'));
    }
    var p = ORIG.apply(self, arguments);
    if (!p || !p.then) return p;
    return p.then(function (x) { if (!w) cput(fk, ka, x); if (OFF) goOff(false); return x; }, function (e) {
      if (netErr(e)) { goOff(true); if (w) askU(fk, FAM === 'g' ? [fn, tok(), a[0] || {}] : a); }
      throw e;
    });
  }

  /* ===== الرفع لما النت يرجع ===== */
  var TM = 0; function later(ms) { clearTimeout(TM); TM = setTimeout(flush, ms || 15000); }
  function mine() { var l = +(LS.getItem(KL) || 0); if (Date.now() - l < 25000) return false; LS.setItem(KL, Date.now()); return true; }
  var NOSRV = 0;
  function flush() {
    if (SIM && !MAN) return; MAN = 0;
    ld(); var P = Q.filter(function (x) { return x.st === 'w'; });
    if (SYNC || !P.length || (!navigator.onLine && OFF)) { later(); return; }
    var t = tok(); if (!t) { later(); return; }
    if (!mine()) { later(); return; }
    SYNC = 1; paint(); var done = 0, out = [];
    function upd(it, f) { ld(); var i = Q.findIndex(function (x) { return x.id === it.id; }); if (i >= 0) f(i); sv(); }
    function okd(it, r) {
      var rr = r && r.r;
      if (rr && rr.dup) { upd(it, function (i) { Q[i].st = 'e'; Q[i].dup = 1; Q[i].err = 'وجد الخادم حركة مماثلة مسجلة من قبل' + (rr.jno ? ' (قيد ' + rr.jno + ')' : ''); }); return nx(); }
      upd(it, function (i) { Q.splice(i, 1); }); done++;
      var no = rr && (rr.jno || rr.no || rr.c || rr.s || rr.code); out.push(it.lb + (no ? ' ← رقم ' + no : ''));
      if (OFF) goOff(false); nx();
    }
    function bad(it, m) {
      if (/انتهت الجلسة|أنهى جلستك|سجّل الدخول|سجل الدخول/.test(m)) { toast2('سجّل الدخول مرة أخرى لرفع الحركات المنتظرة', 1); return fin(); }
      upd(it, function (i) { Q[i].st = 'e'; Q[i].err = String(m).slice(0, 300); }); nx();
    }
    function direct(it, a) { /* نسخة لسه ما اتحطش فيها كود السيرفر: الحركة بتترفع بدالتها الأصلية، ولو النت فصل في النص بتتعلّم «راجع الكشف الأول» */
      var r0 = google.script.run.withSuccessHandler(function (r) {
        if (it.f === 'api') { if (!r || !r.ok) return bad(it, (r && r.err) || 'حصل خطأ'); r = r.data; }
        okd(it, { r: r });
      }).withFailureHandler(function (e) {
        if (netErr(e)) { upd(it, function (i) { Q[i].st = 'u'; }); goOff(true); return fin(); }
        bad(it, String((e && e.message) || e));
      });
      r0[it.f].apply(r0, a);
    }
    function nx() {
      ld(); var it = Q.filter(function (x) { return x.st === 'w'; })[0];
      if (!it) return fin();
      var u = who(); if (it.u && u && it.u !== u) { upd(it, function (i) { Q[i].st = 'h'; Q[i].err = 'سجّلها ' + it.u + '، وتُرفع عند دخوله'; }); return nx(); }
      var a = it.a.map(function (x) { return x && x.__qfT ? t : x; });
      LS.setItem(KL, Date.now());
      if (!NOSRV && typeof google.script.run.qfNetSync !== 'function') NOSRV = 1;
      if (NOSRV) { try { return direct(it, a); } catch (e) { return bad(it, String(e && e.message || e)); } }
      google.script.run.withSuccessHandler(function (r) { okd(it, r); }).withFailureHandler(function (e) {
        var m = String((e && e.message) || e || '');
        if (netErr(e)) { goOff(true); return fin(); }
        if (/qfNetSync/.test(m) && /not found|غير موجود|مش موجود|Script function/i.test(m)) { NOSRV = 1; return direct(it, a); }
        if (/⏳/.test(m)) return fin();
        bad(it, m);
      }).qfNetSync(it.id, it.f, a, it.u || '');
    }
    nx();
    function fin() {
      SYNC = 0; LS.setItem(KL, 0); paint();
      if (done) {
        try { if (typeof sw9Clear === 'function') sw9Clear(); } catch (e) { } try { if (FAM === 'c') LC = {}; } catch (e) { }
        var d = box('<b>✓ اترفعت ' + done.toLocaleString('ar-EG') + ' ' + (done === 1 ? 'حركة' : 'حركات') + ' كانت متحفظة على الجهاز</b><div class="qfnL">' + out.map(function (x) { return '<div>' + esc2(x) + '</div>'; }).join('') + '</div><div class="qfnR"><button class="qfnB" id="qfnRf">حدّث الشاشة</button><button class="qfnB s" data-x="1">تمام</button></div>');
        d.querySelector('#qfnRf').onclick = function () { d.remove(); refresh(); };
        done = 0; out = [];
      }
      if (Q.some(function (x) { return x.st === 'w'; })) later();
    }
  }
  function refresh() {
    try { if (FAM === 's' && typeof go === 'function' && typeof CUR !== 'undefined') return go(CUR); } catch (e) { }
    try { if (typeof go === 'function' && typeof CUR !== 'undefined') return go(CUR); } catch (e) { }
    try { if (typeof home === 'function') return home(); } catch (e) { }
  }

  /* ===== الشكل: شريط «مفيش نت» + عداد + قايمة الحركات المستنية ===== */
  function esc2(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function toast2(m, e) { try { if (typeof toast === 'function') { toast(m, e); return; } } catch (x) { } var t = document.getElementById('qfnT'); if (!t) { t = document.createElement('div'); t.id = 'qfnT'; document.body.appendChild(t); } t.textContent = m; t.className = e ? 'e on' : 'on'; clearTimeout(t._h); t._h = setTimeout(function () { t.className = ''; }, 4000); }
  function note() { if (NOTE) return; NOTE = 1; toast2('📴 لا يوجد اتصال: تظهر آخر بيانات محفوظة على الجهاز'); setTimeout(function () { NOTE = 0; }, 60000); }
  function box(h) { var d = document.createElement('div'); d.className = 'qfnM'; d.innerHTML = '<div class="qfnD">' + h + '</div>'; d.onclick = function (e) { if (e.target === d || e.target.getAttribute('data-x')) d.remove(); }; document.body.appendChild(d); return d; }
  function paint() {
    var w = Q.filter(function (x) { return x.st === 'w'; }).length, bad = Q.length - w;
    var b = document.getElementById('qfnBar'); if (b) b.className = OFF ? 'on' : '';
    var k = document.getElementById('qfnSim'); if (k) { k.className = DEMO ? 'on' + (SIM ? ' off' : '') : ''; k.textContent = SIM ? '📶 إعادة الاتصال' : '🧪 تجربة العمل دون اتصال'; }
    var p = document.getElementById('qfnPill'); if (!p) return;
    p.className = Q.length ? 'on' + (bad ? ' bad' : '') + (SYNC ? ' sy' : '') : '';
    p.innerHTML = '<i>' + (SYNC ? '⟳' : bad ? '!' : '⏳') + '</i>' + (SYNC ? 'جارٍ الرفع…' : (w ? w.toLocaleString('ar-EG') + ' ' + (w === 1 ? 'حركة تنتظر' : 'حركات تنتظر') + ' الإنترنت' : '') + (bad ? (w ? ' · ' : '') + bad.toLocaleString('ar-EG') + ' تحتاج إلى مراجعة' : ''));
  }
  function list() {
    ld();
    var h = '<b>الحركات المحفوظة على الجهاز</b><p class="qfnS">لم تدخل في الأرصدة والتقارير بعد، وتظهر أرقامها عند رفعها.</p><div class="qfnL">' + (Q.length ? Q.map(function (x) {
      var s = x.st === 'w' ? 'تنتظر الإنترنت' : x.st === 'u' ? 'راجع الكشف أولًا: ربما سُجّلت' : x.st === 'h' ? x.err : 'بها مشكلة: ' + x.err;
      return '<div class="qfnI' + (x.st === 'w' ? '' : ' bad') + '"><div><b>' + esc2(x.lb) + '</b><small>' + new Date(x.t).toLocaleString('ar-EG', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) + (x.u ? ' · ' + esc2(x.u) : '') + ' · ' + esc2(s) + '</small></div><span>' + (x.st !== 'w' ? '<button class="qfnB" data-up="' + x.id + '">ارفعها</button>' : '') + '<button class="qfnB s" data-rm="' + x.id + '">حذف</button></span></div>';
    }).join('') : '<div class="qfnS">لا حركات تنتظر الرفع.</div>') + '</div><div class="qfnR">' + (Q.some(function (x) { return x.st === 'w'; }) ? '<button class="qfnB" id="qfnGo">ارفع الآن</button>' : '') + '<button class="qfnB s" data-x="1">إغلاق</button></div>';
    var d = box(h);
    d.querySelectorAll('[data-rm]').forEach(function (b) { b.onclick = function () { var id = b.getAttribute('data-rm'); if (b.dataset.k !== '1') { b.dataset.k = '1'; b.textContent = 'تأكيد الحذف'; return; } ld(); Q = Q.filter(function (x) { return x.id !== id; }); sv(); d.remove(); list(); }; });
    d.querySelectorAll('[data-up]').forEach(function (b) { b.onclick = function () { var id = b.getAttribute('data-up'); ld(); Q.forEach(function (x) { if (x.id === id) { x.st = 'w'; x.err = ''; if (x.dup && x.f === 'cnSaleSave' && x.a[1]) x.a[1].again = 1; if (x.dup) x.id = uid(); x.dup = 0; } }); sv(); d.remove(); later(200); }; });
    var g = d.querySelector('#qfnGo'); if (g) g.onclick = function () { d.remove(); LS.setItem(KL, 0); MAN = 1; if (SIM) { SIM = 0; OFF = false; try { LS.setItem('qfn', '1'); } catch (e) { } paint(); } later(50); };
  }
  function ui() {
    var st = document.createElement('style'); st.id = 'qfnCss';
    st.textContent = '#qfnBar{position:fixed;top:0;left:0;right:0;z-index:99990;transform:translateY(-110%);transition:transform .3s;background:linear-gradient(90deg,#b45309,#d97706);color:#fff;font:600 13px/1.6 inherit;text-align:center;padding:6px 12px;box-shadow:0 2px 12px #0003}#qfnBar.on{transform:none}' +
      '#qfnPill{position:fixed;left:14px;bottom:64px;z-index:99991;display:none;align-items:center;gap:8px;padding:9px 15px 9px 12px;border-radius:999px;cursor:pointer;font:600 13px/1.2 inherit;color:#1e293b;background:rgba(255,255,255,.72);backdrop-filter:blur(14px) saturate(160%);-webkit-backdrop-filter:blur(14px) saturate(160%);border:1px solid rgba(255,255,255,.6);box-shadow:0 8px 28px rgba(15,23,42,.18)}#qfnPill.on{display:flex}#qfnPill i{font-style:normal;display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:#f59e0b;color:#fff;font-size:12px}#qfnPill.bad i{background:#dc2626}#qfnPill.sy i{background:#16a34a;animation:qfnSp 1s linear infinite}@keyframes qfnSp{to{transform:rotate(360deg)}}' +
      'body.dark #qfnPill,body.qfdark #qfnPill{color:#e2e8f0;background:rgba(15,23,42,.7);border-color:rgba(255,255,255,.12)}' +
      '.qfnM{position:fixed;inset:0;z-index:99995;background:rgba(15,23,42,.45);display:grid;place-items:center;padding:16px}.qfnD{direction:rtl;width:min(520px,100%);max-height:85vh;overflow:auto;background:rgba(255,255,255,.92);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border-radius:20px;padding:20px;color:#0f172a;box-shadow:0 20px 60px rgba(0,0,0,.3);font:14px/1.8 inherit}.qfnD p{margin:8px 0}.qfnS{color:#64748b;font-size:13px}' +
      '.qfnL{margin:10px 0;display:flex;flex-direction:column;gap:8px}.qfnI{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;border-radius:14px;background:rgba(245,158,11,.1);border:1px solid rgba(245,158,11,.3)}.qfnI.bad{background:rgba(220,38,38,.08);border-color:rgba(220,38,38,.3)}.qfnI small{display:block;color:#64748b;font-size:12px}.qfnI span{display:flex;gap:6px;flex-shrink:0}' +
      '.qfnR{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.qfnB{border:0;border-radius:12px;padding:8px 14px;font:600 13px inherit;cursor:pointer;background:#2563eb;color:#fff}.qfnB.s{background:rgba(100,116,139,.15);color:#334155}' +
      '#qfnSim{position:fixed;left:14px;bottom:112px;z-index:99991;display:none;border:1px dashed rgba(37,99,235,.5);border-radius:999px;padding:7px 13px;font:600 12px inherit;cursor:pointer;color:#1d4ed8;background:rgba(255,255,255,.75);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}#qfnSim.on{display:block}#qfnSim.off{color:#fff;background:#16a34a;border-color:#16a34a}' +
      '#qfnT{position:fixed;bottom:70px;left:50%;transform:translateX(-50%);z-index:99996;background:#0f172a;color:#fff;padding:10px 16px;border-radius:12px;opacity:0;transition:opacity .3s;pointer-events:none}#qfnT.on{opacity:1}#qfnT.e{background:#b91c1c}';
    document.head.appendChild(st);
    var b = document.createElement('div'); b.id = 'qfnBar'; b.textContent = '📴 لا يوجد اتصال بالإنترنت. تُحفظ أي حركة تسجلها على الجهاز، وتُرفع تلقائيًا عند عودة الاتصال'; document.body.appendChild(b);
    var k = document.createElement('button'); k.id = 'qfnSim'; k.type = 'button'; k.onclick = function () { if (SIM) { SIM = 0; OFF = false; paint(); toast2('📶 عاد الاتصال (تجربة): يجري رفع الحركات المنتظرة'); LS.setItem(KL, 0); MAN = 1; later(300); } else { SIM = 1; OFF = true; paint(); toast2('📴 فُصل الاتصال (تجربة): سجّل أي حركة وشاهد كيف تُحفظ'); } }; document.body.appendChild(k);
    var p = document.createElement('div'); p.id = 'qfnPill'; p.title = 'الحركات المحفوظة على الجهاز'; p.onclick = list; document.body.appendChild(p);
  }

  function on(cb) { /* مفتوح للكل لما QFN_ALL=1، أو لنسخة معيّنة بـ ‎?net=1‎ (‎?net=0‎ يقفله) */
    if (window.QFN_ALL === 1) { if (window.QFN_DEMO === 1) { var m = 0, iw = setInterval(function () { if (isDemo()) { clearInterval(iw); DEMO = 1; paint(); } else if (++m > 40) clearInterval(iw); }, 500); } return cb(); }
    if (window.QFN_DEMO === 1) { var n = 0, iv = setInterval(function () { if (window.QFN_ON) return clearInterval(iv); if (isDemo()) { clearInterval(iv); DEMO = 1; cb(); } else if (++n > 40) clearInterval(iv); }, 500); if (isDemo()) { clearInterval(iv); DEMO = 1; return cb(); } }
    var v = ''; try { v = LS.getItem('qfn') || ''; } catch (e) { }
    try { google.script.url.getLocation(function (l) { var p = l && l.parameter && l.parameter.net; if (p === '1' || p === '0' || p === 'sim') { try { LS.setItem('qfn', p); } catch (e) { } v = p; } if (v === 'sim') SIM = 1; if (v === '1' || v === 'sim') cb(); }); } catch (e) { if (v === 'sim') SIM = 1; if (v === '1' || v === 'sim') cb(); }
  }
  function tell(k, x) { try { window.top.postMessage({ qfn: k, x: x }, '*'); } catch (e) { } }
  function start() { tell('loaded', isDemo()); on(start2); }
  function start2() {
    if (window.QFN_ON) return; window.QFN_ON = 1;
    if (!hook()) { tell('nohook', 0); return; }
    tell('on', FAM + (DEMO ? ' demo' : '') + (SIM ? ' sim' : ''));
    cld(); ld(); ui(); if (SIM) { OFF = true; } paint();
    window.addEventListener('online', function () { if (!navigator.onLine) return; ping(); });
    window.addEventListener('offline', function () { goOff(true); });
    window.addEventListener('storage', function (e) { if (e.key === KQ) { ld(); paint(); } });
    setInterval(function () { if (OFF && navigator.onLine) ping(); }, 20000);
    later(4000);
  }
  function ping() { if (SIM) return; if (typeof google.script.run.qfNetPing !== 'function') { if (navigator.onLine) goOff(false); return; } try { google.script.run.withSuccessHandler(function () { goOff(false); }).withFailureHandler(function (e) { if (!netErr(e)) goOff(false); }).qfNetPing(); } catch (e) { } }
  window.QFNET = { list: list, flush: function () { LS.setItem(KL, 0); flush(); }, q: function () { ld(); return Q; }, off: function (v) { goOff(!!v); }, v: 1 };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
