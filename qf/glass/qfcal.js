/* قيد فريد – التقويم والمواعيد (qfcal v1). ملف واحد لكل البرامج، يحمّله glass.js.
   لا يظهر الزر إلا في برنامج وصله ملف الخادم QfCal.gs وبعد تسجيل الدخول. الرجوع: QFCAL_ON = 0 */
(function () {
  if (window.QFCAL) return; var Q = window.QFCAL = { v: 1, L: [], ml: [], at: 0 }, ON = window.QFCAL_ON !== 0;
  if (!ON) return;
  var d = document, TKN = '', VIEW = 'm', CM = null, SD = '', TM = 0, SHOW = {}, QS = '', F0 = '', F1 = '', FS = '', busy = 0;
  var MN = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'], DN = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  var KD = ['تبرير على مدد', 'تجديد إقامة أو رخصة', 'مراجعة جهة حكومية', 'اجتماع', 'اتصال', 'مهمة شخصية'], RP = ['', 'يومي', 'أسبوعي', 'شهري', 'كل ثلاثة أشهر', 'سنوي'];
  var BF = [[0, 'في الموعد'], [10, 'قبل 10 دقائق'], [30, 'قبل نصف ساعة'], [60, 'قبل ساعة'], [180, 'قبل 3 ساعات'], [1440, 'قبل يوم'], [4320, 'قبل 3 أيام'], [10080, 'قبل أسبوع']];
  function $(i) { if (/^qf[cC]/.test(i) && !/^qfCal/.test(i)) { var m = d.getElementById('qfCalM'); return m && m.shadowRoot.getElementById(i); } return d.getElementById(i); }
  function box(i) { var h = d.createElement('div'); h.id = i; var r = h.attachShadow({ mode: 'open' }), s = d.createElement('style'), w = d.createElement('div'); s.textContent = CS2; w.id = i === 'qfCalM' ? 'qcM' : 'qcP'; h.style.setProperty('--qcf', getComputedStyle(d.body).fontFamily); r.appendChild(s); r.appendChild(w); d.body.appendChild(h); ['keydown', 'keyup', 'keypress', 'input', 'change', 'click', 'paste'].forEach(function (e) { h.addEventListener(e, function (v) { v.stopPropagation(); }); }); return w; }
  function QM() { var h = d.getElementById('qfCalM'); return h && h.shadowRoot.getElementById('qcM'); }
  function dark(w) { w.classList.toggle('dk', d.body.classList.contains('dark')); }
  function E(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function p2(n) { return ('0' + n).slice(-2); }
  /* كل الأوقات بتوقيت الرياض، حتى لو كان الجهاز على توقيت آخر */
  function R(ms) { return new Date(ms + 108e5); }
  function dk(ms) { return R(ms).toISOString().slice(0, 10); }
  function hm(ms) { return R(ms).toISOString().slice(11, 16); }
  function h12(ms) { var x = R(ms), h = x.getUTCHours(); return (h % 12 || 12) + ':' + p2(x.getUTCMinutes()) + (h < 12 ? ' ص' : ' م'); }
  function dl(k) { var x = new Date(k + 'T00:00:00Z'); return DN[x.getUTCDay()] + ' ' + x.getUTCDate() + ' ' + MN[x.getUTCMonth()] + ' ' + x.getUTCFullYear(); }
  function ms(k, t) { return Date.parse(k + 'T' + t + ':00Z') - 108e5; }
  function lsg(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function lss(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  function tok() { var t = ''; try { t = TK; } catch (e) { } if (!t) try { t = TOKEN; } catch (e) { } if (!t) try { t = T; } catch (e) { } return typeof t === 'string' ? t : ''; }
  function co() { var e = $('coName') || $('bClub') || $('b_co') || d.querySelector('.brand b, .brand h1, .sb-brand b'), c = e ? String(e.textContent).replace(/\s+/g, ' ').trim() : ''; return c && c.length < 60 ? c : ''; }
  function api(fn, a, ok, no) {
    var t = tok(), g; try { g = google.script.run; } catch (e) { }
    if (!g || typeof g[fn] !== 'function') return no && no('');
    g = g.withSuccessHandler(function (r) { if (t !== TKN) return; ok(r); }).withFailureHandler(function (e) { var m = String((e && e.message) || e).replace(/^Error:\s*/, ''); no && no(/[\u0600-\u06ff]/.test(m) ? m : 'تعذّر الاتصال، تأكد من الإنترنت ثم أعد المحاولة'); });
    g[fn].apply(g, [t].concat(a));
  }
  function take(r) { Q.L = r.L; Q.hd = r.hd || []; if (!!r.eg !== !!Q.eg) OF = {}; Q.eg = r.eg; if (r.lk && r.lk !== LK && !lkw) { LK = r.lk; lss('qfcLk', LK); look(); } Q.ml = r.ml; Q.co = r.co; Q.own = r.own; Q.at = Date.now(); Q.L.sort(function (a, b) { return a.at - b.at; }); badge(); arm(); if ($('qfCalM')) draw(); }
  /* ---------- الأشكال: ملف صغير لكل شكل، ولا يُحمَّل إلا الشكل المختار ---------- */
  var LN = window.QFCAL_LOOKS || [['3', 'سماء الشهر'], ['1', 'ساعة اليوم'], ['4', 'رحلة النيل'], ['6', 'لوحة المغادرات'], ['7', 'الدفتر']], LB = 'https://mahmoud-metwally-accountant.github.io/qf/glass/cal/', LK = String(lsg('qfcLk') || LN[0][0]), lkw = 0; Q.looks = {};
  function cur() { return Q.looks[LK]; }
  function look(cb) { if (!LN.some(function (x) { return x[0] === LK; })) LK = LN[0][0]; if (cur()) { skin(); return cb && cb(1); } if (!$('qfCalM') && !cb) return; var k = LK, s = d.createElement('script'); s.src = LB + k + '.js?t=' + Math.floor(Date.now() / 9e5); s.onload = function () { s.remove(); if (k === LK) skin(); cb && cb(1); }; s.onerror = function () { s.remove(); cb && cb(0); }; d.head.appendChild(s); }
  function skin() {
    var m = QM(), c = cur(); if (!m || !c) return; m.className = m.className.replace(/\s*k\d+/g, '') + ' k' + LK; var r = $('qfCalM').shadowRoot, s = r.getElementById('qcL') || r.insertBefore(d.createElement('style'), m); s.id = 'qcL'; s.textContent = c.css;
    if (c.font && !$('qfCalT' + LK)) { var l = d.createElement('link'); l.id = 'qfCalT' + LK; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=' + c.font + '&display=swap'; d.head.appendChild(l); }
    draw();
  }
  function looks() {
    var o = sheet('<h3>شكل المواعيد</h3><p class="me" style="margin:0 0 12px">اختر الشكل الذي يعجبك. يُحفظ لك وحدك، ويمكنك تغييره في أي وقت.</p><div class="lks">' + LN.map(function (x) { return '<button type="button" data-f="l" data-v="' + x[0] + '" aria-pressed="' + (x[0] === LK) + '" class="' + (x[0] === LK ? 'on' : '') + '"><img src="' + LB + x[0] + '.webp" alt="" width="480" height="300"><b>' + E(x[1]) + '</b></button>'; }).join('') + '</div><div class="er" role="alert"></div><div class="ft"><button class="bt" type="button" data-f="n">إغلاق</button></div>', function (k, w, b) {
      var old = LK, v = b.getAttribute('data-v'); if (v === old) return w.remove(); LK = v; lkw = 1; look(function (y) {
        if (!y) { LK = old; lkw = 0; w.querySelector('.er').textContent = 'تعذّر تحميل هذا الشكل، تأكد من الإنترنت ثم أعد المحاولة'; return; }
        w.remove(); lss('qfcLk', LK); api('qfcLook', [LK], function () { lkw = 0; }, function () { lkw = 0; note('تغيّر الشكل على هذا الجهاز، وتعذّر حفظه لبقية أجهزتك'); }); });
    }); return o;
  }
  var HF = 0, HM = ['محرم', 'صفر', 'ربيع الأول', 'ربيع الآخر', 'جمادى الأولى', 'جمادى الآخرة', 'رجب', 'شعبان', 'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'];
  function hij(k) { try { if (HF === 0) { HF = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC' }); if (HF.resolvedOptions().calendar !== 'islamic-umalqura') HF = null; } if (!HF) return null; var p = HF.format(new Date(k + 'T00:00:00Z')).split(/[^0-9]+/); return [+p[1], HM[p[0] - 1], +p[2]]; } catch (e) { HF = null; return null; } }
  function pl(n, a, b, c, e) { return n === 1 ? a : n === 2 ? b : n < 11 ? n + ' ' + c : n + ' ' + e; }
  function dur(x) { var m = Math.max(1, Math.round(x / 6e4)), h = Math.floor(m / 60), g = Math.floor(h / 24); if (g >= 1) return pl(g, 'يوم', 'يومين', 'أيام', 'يومًا'); m = m % 60; var M = pl(m, 'دقيقة', 'دقيقتين', 'دقائق', 'دقيقة'); return !h ? M : pl(h, 'ساعة', 'ساعتين', 'ساعات', 'ساعة') + (m ? ' و' + M : ''); }
  /* ما يحتاجه أي شكل ليرسم الشهر واليوم المختار */
  function ctx() {
    var y = CM[0], mo = CM[1], n = new Date(Date.UTC(y, mo + 1, 0)).getUTCDate(), a = y + '-' + p2(mo + 1) + '-', td = dk(Date.now()), M = {}, D = []; span(a + '01', a + p2(n)).forEach(function (z) { var k = dk(z.at); (M[k] = M[k] || []).push(z); });
    for (var i = 1; i <= n; i++) D.push(a + p2(i));
    var S = M[SD] || span(SD, SD), O = Q.L.filter(function (o) { return late(o) && dk(o.at) !== SD; }), h = hol(SD), j = hij(SD), nx = Q.L.filter(function (o) { return !o.ok && o.at > Date.now(); })[0];
    var day = function (k) { var w = new Date(k + 'T00:00:00Z').getUTCDay(); return { k: k, n: +k.slice(8), w: w, ev: M[k] || (k.slice(0, 8) === a ? [] : span(k, k)), h: hol(k), we: w > 4, td: k === td, sl: k === SD, hj: hij(k) }; };
    var head = '<div class="ph0"><h3>' + dl(SD) + '</h3>' + (j ? '<span>' + j[0] + ' ' + j[1] + ' ' + j[2] + '</span>' : '') + '</div>', hb = h ? '<div class="hg"><b>هذا اليوم إجازة: ' + E(h[0]) + '</b><div>' + hsp(h) + '</div></div>' : '', no = '<div class="em">لا توجد مواعيد في هذا اليوم.<br><button class="bt" type="button" data-a="new">إضافة موعد</button></div>';
    var od = O.length ? '<div class="dt" style="margin-top:16px">مواعيد فاتت ولم تُنجز</div>' + O.map(function (o) { return '<div class="me" style="margin-bottom:4px">' + dl(dk(o.at)) + '</div>' + item({ o: o, at: o.at }); }).join('') : '';
    return { ph: innerWidth <= 900, y: y, m: mo, days: D.map(day), day: day, add: add, SD: SD, today: td, sel: S, next: nx, ahead: span(add(SD, 1), add(SD, 60)).filter(function (z) { return !z.o.ok; }).slice(0, 6), h12: h12, E: E, DN: DN, MN: MN, dl: dl, hij: hij, hol: hol, dur: dur, item: item, head: head, hbox: hb, none: no, old: od, time: function (x) { var r = R(x); return r.getUTCHours() + r.getUTCMinutes() / 60; }, lab: function (z) { return dl(z.k) + (z.h ? '، ' + z.h[0] : '') + (z.ev.length ? '، المواعيد: ' + z.ev.length : ''); },
      panel: '<section class="pnl">' + head + hb + (S.length ? S.map(item).join('') : no) + od + '</section>' };
  }

  /* ---------- الإجازات: التقويم الدراسي إن وُجد، ثم الإجازات الرسمية للقطاع الخاص. العيدان بحساب أم القرى إلى أن يُعلنا ---------- */
  var OF = {};
  function add(k, n) { return new Date(Date.parse(k + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10); }
  function offi(y) {
    if (OF[y]) return OF[y]; var L = (Q.eg ? [['عيد الميلاد المجيد', '-01-07'], ['ثورة 25 يناير وعيد الشرطة', '-01-25'], ['عيد تحرير سيناء', '-04-25'], ['عيد العمال', '-05-01'], ['ثورة 30 يونيو', '-06-30'], ['ثورة 23 يوليو', '-07-23'], ['عيد القوات المسلحة', '-10-06']] : [['يوم التأسيس', '-02-22'], ['اليوم الوطني', '-09-23']]).map(function (h) { return [h[0], y + h[1], y + h[1], 0]; });
    try {
      var f = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { day: 'numeric', month: 'numeric', timeZone: 'UTC' });
      if (f.resolvedOptions().calendar === 'islamic-umalqura') for (var i = 0; i < 366; i++) { var k = add(y + '-01-01', i), p = f.format(new Date(k + 'T00:00:00Z')).split(/[^0-9]+/); if (+k.slice(0, 4) !== y) break; if (p[0] === '9' && p[1] === '29') L.push(['إجازة عيد الفطر', add(k, 1), add(k, 4), 1]); if (p[0] === '12' && p[1] === '9') L.push(['إجازة عيد الأضحى', k, add(k, 3), 1]); }
    } catch (e) { }
    return OF[y] = L.sort(function (a, b) { return a[1] < b[1] ? -1 : 1; });
  }
  function hol(k) { if (!k) return null; var f = function (h) { return h[1] <= k && k <= h[2]; }, h = (Q.hd || []).filter(f)[0]; return h ? [h[0].replace(/^[^\u0600-\u06ff]+/, ''), h[1], h[2], 0] : offi(+k.slice(0, 4)).filter(f)[0] || null; }
  function wke(k) { var w = new Date(k + 'T00:00:00Z').getUTCDay(); return w > 4; }
  function work(k) { for (var i = 0; i < 120 && (wke(k) || hol(k)); i++) k = add(k, 1); return k; }
  function hsp(h) { return (h[1] === h[2] ? dl(h[1]) : 'من ' + dl(h[1]) + ' إلى ' + dl(h[2])) + (h[3] ? ' (موعد متوقع إلى أن يُعلن رسميًا)' : ''); }
  Q.hol = hol; Q.work = work;
  function load(no) { api('qfcGet', [], function (r) { Q.ok = 1; take(r); place(); }, no || function () { }); }

  /* ---------- المواعيد في يوم، ومعها تكرارات القادم للعرض ---------- */
  function nxt(o, c) { var x = R(o.at), g = { 'شهري': 1, 'كل ثلاثة أشهر': 3, 'سنوي': 12 }[o.rp]; if (o.rp === 'يومي') return o.at + c * 864e5; if (o.rp === 'أسبوعي') return o.at + c * 6048e5; if (!g) return 0; var mo = x.getUTCMonth() + c * g, l = new Date(Date.UTC(x.getUTCFullYear(), mo + 1, 0)).getUTCDate(); return Date.UTC(x.getUTCFullYear(), mo, Math.min(x.getUTCDate(), l), x.getUTCHours(), x.getUTCMinutes()) - 108e5; }
  function span(a, b) {
    var out = [], q = QS.trim(); Q.L.forEach(function (o) {
      if (q && (o.t + ' ' + o.k + ' ' + o.x + ' ' + o.co).indexOf(q) < 0) return; var k = dk(o.at); if (k >= a && k <= b) out.push({ o: o, at: o.at });
      if (o.rp && !o.ok) for (var c = 1; c < 800; c++) { var z = nxt(o, c), y = z ? dk(z) : ''; if (!z || y > b) break; if (y >= a) out.push({ o: o, at: z, f: 1 }); }
    }); return out.sort(function (x, y) { return x.at - y.at; });
  }
  function late(o) { return !o.ok && o.at < Date.now(); }

  /* ---------- الشكل ---------- */
  var QC = window.QFCAL_C || [], A = QC[0] || 'var(--qa,var(--p,#3D4DB5))', B = QC[1] || 'var(--qb,var(--p2,#6a5acd))';
  var CSS = '#qfCalB{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:6px;height:34px;padding:0 12px;margin:0 3px;border-radius:999px;border:1px solid rgba(255,255,255,.55);background:linear-gradient(135deg,' + A + ',' + B + ');color:#fff;font:800 12.5px/1 inherit;font-family:inherit;cursor:pointer;flex:0 0 auto}#qfCalB svg{width:18px;height:18px;flex:none;display:block}#qfCalB.ic .qcl{display:none}' +
    'html body #top .tb #qfCalB{width:36px;height:34px;padding:0;margin:0;border:0;border-radius:10px;background:transparent;box-shadow:none;color:var(--qtx,var(--t,inherit))}html body #top .tb #qfCalB .qcl{display:none}html body #top .tb #qfCalB:hover{background:rgba(120,120,200,.18)}' +
    '#qfCalB .qcn{position:absolute;top:-5px;left:-4px;min-width:17px;height:17px;padding:0 4px;box-sizing:border-box;border-radius:9px;background:#d63649;color:#fff;font:700 10.5px/17px inherit;font-family:inherit;text-align:center}' +
    '#qfCalN .ni svg,#qfCalN .ei svg{width:19px;height:19px;display:block}#qfCalF{position:fixed;z-index:9997;left:14px;bottom:calc(env(safe-area-inset-bottom,0px) + 62px)}@media(max-width:760px){#qfCalF{bottom:calc(env(safe-area-inset-bottom,0px) + 122px)}#qfCalB{padding:0 9px}#qfCalB .qcl{display:none}}@media print{#qfCalB,#qfCalM,#qfCalP{display:none!important}}';
  /* الشاشة والبطاقة داخل Shadow DOM: لا يصلهما شكل البرنامج ولا يصلان إليه */
  var CS2 = ':host{all:initial}#qcM,#qcP{font-family:var(--qcf,Tahoma,sans-serif)}#qcM,#qcP,#qcM *,#qcP *{box-sizing:border-box}#qcM *,#qcP *{font-family:inherit}button{line-height:1.5}[hidden]{display:none!important}#qcM{--c1:' + A + ';--c2:' + B + ';--bg:#f4f5fa;--cd:#fff;--tx:#1b1e33;--mu:#5d6379;--ln:#dfe2ee;--rd:#c22f42;--gn:#187a4b;position:fixed;top:0;right:0;bottom:0;left:0;z-index:9990;direction:rtl;text-align:right;background:var(--bg);color:var(--tx);display:flex;flex-direction:column;font-size:15px;line-height:1.6}' +
    '#qcM.dk,#qcP.dk{--bg:#12142a;--cd:#1c1f3b;--tx:#eef0ff;--mu:#aeb4d2;--ln:#343962;--rd:#ff8794;--gn:#6fdca4}' +
    '#qcM button,#qcP button{cursor:pointer;margin:0;min-height:0;width:auto;box-shadow:none;text-shadow:none}#qcM .hd{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:calc(env(safe-area-inset-top,0px) + 12px) 20px 12px;color:#fff;background:linear-gradient(120deg,var(--c1),var(--c2))}#qcM .hd h2{margin:0;font-size:20px;font-weight:800;color:#fff;flex:1 1 auto;display:flex;gap:9px;align-items:center}#qcM .hd svg{width:20px;height:20px;display:block}#qcM .hd h2 small{font-size:15px;font-weight:500;opacity:.85}#qcM .hd{position:relative;z-index:1}#qcM .bd{position:relative}#qcM .bgl{position:absolute;top:0;right:0;bottom:0;left:0;overflow:hidden}#qcM .bgl svg{width:100%;height:100%;display:block}#qcM .nv{display:flex;gap:6px}#qcM .hb.i{padding:8px 9px}#qcM .lft svg{transform:scaleX(-1)}#qcM .hb.s{display:flex;gap:7px;align-items:center}#qcM .ph0{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;margin-bottom:10px}#qcM .ph0 h3{margin:0;font-size:21px;font-weight:700}#qcM .ph0 span{color:var(--mu)}#qcM .lks{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px;margin-bottom:12px}#qcM .lks button{border:0;background:none;padding:0;text-align:right;color:inherit;font-size:16px;border-radius:12px}#qcM .lks img{display:block;width:100%;height:auto;aspect-ratio:8/5;object-fit:cover;border-radius:12px;background:var(--ln);margin-bottom:6px;outline:1px solid var(--ln)}#qcM .lks .on img{outline:4px solid #0b8a63}' +
    '#qcM .hb{border:1px solid rgba(255,255,255,.5);background:rgba(255,255,255,.14);color:#fff;border-radius:10px;padding:8px 14px;font-size:14px;font-weight:700}#qcM .hb.x{padding:8px 13px}#qcM .hb.w{background:#fff;color:#23265a;border-color:#fff}#qcM .hb:focus-visible,#qcM .d:focus-visible,#qcM .bt:focus-visible{outline:3px solid #f2b84b;outline-offset:2px}' +
    '#qcM .bd{flex:1;overflow:auto;padding:16px 20px 30px}#qcM .gr{display:grid;grid-template-columns:minmax(0,1.75fr) minmax(300px,1fr);gap:16px;max-width:1320px;margin:0 auto}#qcM .cd{background:var(--cd);border:1px solid var(--ln);border-radius:16px;padding:14px}' +
    '#qcM .bar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;max-width:1320px;margin:0 auto 12px}#qcM .seg{display:flex;border:1px solid var(--ln);border-radius:11px;overflow:hidden;background:var(--cd)}#qcM .seg button{border:0;border-radius:0;background:none;color:var(--tx);padding:9px 18px;font-size:14px;font-weight:700}#qcM .seg .on{background:var(--c1);color:#fff}' +
    '#qcM input,#qcM textarea,#qcM select{width:100%;margin:0;border:1px solid var(--ln);background:var(--cd);color:var(--tx);border-radius:10px;padding:10px 12px;font-size:15px;line-height:1.5;height:auto;outline:none;color-scheme:light}#qcM.dk input,#qcM.dk select{color-scheme:dark}#qcM input:focus,#qcM textarea:focus,#qcM select:focus{border-color:var(--c1);box-shadow:0 0 0 3px rgba(110,110,220,.22)}#qcM .bar input{width:auto;flex:1 1 190px;max-width:340px}#qcM .bar input[type=date]{flex:0 0 160px}' +
    '#qcM .mh{display:flex;align-items:center;gap:8px;margin-bottom:10px}#qcM .mh b{flex:1;font-size:19px;font-weight:800}#qcM .bt{border:1px solid var(--ln);background:var(--cd);color:var(--tx);border-radius:10px;padding:8px 13px;font-size:14px;font-weight:700}#qcM .bt.p{background:var(--c1);border-color:var(--c1);color:#fff}#qcM .bt.r{color:var(--rd)}#qcM a.bt{display:inline-block;text-decoration:none;line-height:inherit}#qcM .bt[disabled]{opacity:.55;cursor:default}' +
    '#qcM .g7{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px}#qcM .g7 i{font-style:normal;text-align:center;font-size:13px;font-weight:700;color:var(--mu);padding:2px 0 4px}#qcM .d{min-height:92px;border:1px solid var(--ln);border-radius:11px;background:none;color:var(--tx);padding:5px 6px;display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;gap:3px;text-align:right;overflow:hidden}#qcM .d u{text-decoration:none;font-size:14px;font-weight:700;width:26px;height:26px;line-height:26px;text-align:center;border-radius:8px}#qcM .d.o{opacity:.42}#qcM .d.td u{background:var(--c1);color:#fff}#qcM .d.sl{border-color:var(--c1);box-shadow:0 0 0 2px var(--c1)}#qcM .d.we{background:rgba(125,130,170,.09)}' +
    '#qcM .ch{font-size:12px;line-height:1.55;font-weight:600;padding:1px 6px;border-radius:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:rgba(100,105,210,.17);color:var(--tx)}#qcM .ch.l{background:rgba(214,54,73,.17)}#qcM .ch.k{background:rgba(34,150,94,.16);text-decoration:line-through}#qcM .mo{font-size:11.5px;color:var(--mu);font-weight:700}' +
    '#qcM .dt{font-size:17px;font-weight:800;margin:0 0 10px}#qcM .it{border:1px solid var(--ln);border-radius:13px;padding:11px 13px;margin-bottom:10px}#qcM .it.l{border-color:rgba(214,54,73,.55)}#qcM .it .a{display:flex;gap:10px;align-items:baseline}#qcM .it .a b{flex:1;font-size:16px;font-weight:800;overflow-wrap:anywhere}#qcM .it .a span{font-weight:800;white-space:nowrap}#qcM .it.k b{text-decoration:line-through;opacity:.75}#qcM .me{font-size:13px;color:var(--mu)}#qcM .st{font-weight:700}#qcM .st.l{color:var(--rd)}#qcM .st.k{color:var(--gn)}#qcM .it p{margin:5px 0 0;white-space:pre-wrap;overflow-wrap:anywhere;font-size:14.5px}#qcM .ac{display:flex;gap:7px;flex-wrap:wrap;margin-top:10px}#qcM .ac .bt{padding:6px 12px;font-size:13.5px}' +
    '#qcM .hg{border-radius:13px;background:rgba(22,144,122,.15);padding:11px 14px;margin:0 0 13px;font-size:14px}#qcM .hg b{font-size:15.5px;font-weight:800}#qcM .hg.w{background:rgba(125,130,170,.13)}#qcM .hg.z{box-shadow:0 0 0 2px var(--rd)}#qcM .hg .y{font-weight:700;margin-top:4px}#qcM .hr{display:flex;gap:8px;flex-wrap:wrap;margin-top:9px}#qcM .hr .p{background:#0b6a55;border-color:#0b6a55}#qcM .em{text-align:center;color:var(--mu);padding:26px 10px}#qcM .em .bt{margin-top:12px}#qcM .nt{max-width:1320px;margin:0 auto 12px;border:1px solid var(--ln);background:var(--cd);border-radius:12px;padding:10px 14px;font-size:14px;display:flex;gap:10px;align-items:center;flex-wrap:wrap}#qcM .nt span{flex:1 1 220px}#qcM .er{color:var(--rd);font-weight:700;font-size:14px;min-height:22px}' +
    '#qcM .ov{position:absolute;top:0;right:0;bottom:0;left:0;background:rgba(10,12,32,.55);display:flex;align-items:center;justify-content:center;padding:14px;z-index:2}#qcM .fm{background:var(--cd);color:var(--tx);border-radius:18px;width:min(720px,100%);max-height:100%;overflow:auto;padding:18px 20px}#qcM .fm h3{margin:0 0 12px;font-size:19px;font-weight:800}#qcM label.f{display:block;font-size:14px;font-weight:700;margin:0 0 12px}#qcM label.f>*{margin-top:4px;font-weight:400}#qcM .c2{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}#qcM .fl{font-size:14px;font-weight:700;margin-bottom:5px}#qcM .cs{display:flex;gap:7px;flex-wrap:wrap;margin-bottom:12px}#qcM .cs button{border:1px solid var(--ln);background:none;color:var(--tx);border-radius:9px;padding:7px 11px;font-size:13.5px;font-weight:600}#qcM .cs .on{background:var(--c1);border-color:var(--c1);color:#fff}#qcM .ml{display:flex;gap:8px;align-items:center;flex-wrap:wrap;border:1px solid var(--ln);border-radius:11px;padding:8px 12px;margin-bottom:7px}#qcM .ml span{flex:1 1 200px;font-weight:700;overflow-wrap:anywhere}#qcM .ml .bt{padding:5px 11px;font-size:13px}#qcM .nm{display:flex;gap:8px;margin:-4px 0 12px}#qcM .nm[hidden]{display:none}#qcM .nm input{flex:1}#qcM .nm .bt{white-space:nowrap}#qcM .ft{display:flex;gap:9px;flex-wrap:wrap;margin:6px -20px 0;padding:11px 20px 12px;position:sticky;bottom:-18px;background:var(--cd);border-top:1px solid var(--ln,rgba(130,135,170,.25))}#qcM .ft .bt{padding:10px 20px;font-size:15px}' +
    '#qcP{--c1:' + A + ';--cd:#fff;--tx:#1b1e33;--mu:#5d6379;--ln:#dfe2ee;position:fixed;z-index:9996;left:16px;bottom:calc(env(safe-area-inset-bottom,0px) + 16px);width:min(390px,calc(100vw - 32px));max-height:70vh;overflow:auto;direction:rtl;text-align:right;background:var(--cd);color:var(--tx);border:1px solid var(--ln);border-radius:16px;box-shadow:0 18px 50px -14px rgba(15,18,50,.5);font-size:14.5px;line-height:1.6}#qcP .h{display:flex;align-items:center;gap:8px;padding:10px 14px;background:var(--c1);color:#fff;font-weight:800;font-size:15px}#qcP .h span{flex:1}#qcP .h button{border:0;background:none;color:#fff;font-size:18px;padding:0 4px}#qcP .h .mt{font-size:13px;font-weight:700;border:1px solid rgba(255,255,255,.45);border-radius:8px;padding:3px 9px}#qcP .i{padding:11px 14px;border-top:1px solid var(--ln)}#qcP .i b{display:block;font-size:16px;font-weight:800;overflow-wrap:anywhere}#qcP .i small{color:var(--mu);font-size:13px}#qcP .i p{margin:3px 0 0;white-space:pre-wrap;overflow-wrap:anywhere;max-height:90px;overflow:auto}#qcP .r{display:flex;gap:7px;flex-wrap:wrap;margin-top:8px}#qcP .r button{border:1px solid var(--ln);background:none;color:var(--tx);border-radius:9px;padding:6px 11px;font-size:13.5px;font-weight:700}#qcP .r .p{background:var(--c1);border-color:var(--c1);color:#fff}' +
    '@media(max-width:900px){#qcM .gr{grid-template-columns:minmax(0,1fr)}#qcM .bd{padding:12px 12px calc(env(safe-area-inset-bottom,0px) + 26px)}#qcM .hd{padding-right:12px;padding-left:12px;gap:7px}#qcM .hd h2{font-size:17px;gap:6px}#qcM .hd svg{width:20px;height:20px}#qcM .hb{padding:7px 9px;font-size:13px;white-space:nowrap}#qcM .hd h2{flex:1 1 calc(100% - 190px);display:block;line-height:1.3}#qcM .hd h2 small{display:block;font-size:12.5px}#qcM .hb.s span{display:none}#qcM .hb.x{order:-1}#qcM .hd h2{order:-3}#qcM .hb.w{order:-2}#qcM .nv{margin-inline-end:auto}#qcM .cd{padding:10px}#qcM .d{min-height:50px;align-items:center;padding:3px 1px}#qcM .d .ch{width:7px;height:7px;padding:0;border-radius:50%;font-size:0;background:var(--c1)}#qcM .d .ch.l{background:#d63649}#qcM .d .ch.k{background:#22965e}#qcM .d .mo{display:none}#qcM .d .cx{display:flex;gap:3px;justify-content:center}#qcM input,#qcM textarea,#qcM select{font-size:16px}#qcM .ac .bt,#qcP .r button{padding:9px 13px}#qcM .bar input[type=date]{flex:1 1 130px}#qcM .ov{align-items:flex-end;padding:0}#qcM .fm{border-radius:18px 18px 0 0;max-height:94%;padding-bottom:calc(env(safe-area-inset-bottom,0px) + 18px)}}@media(min-width:901px){#qcM .d .cx{display:flex;flex-direction:column;gap:3px}}';
  var IC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/><path d="M12 13.5V16l1.8 1.2"/></svg>';

  var SV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">', AR = SV + '<path d="m10 6 6 6-6 6"/></svg>', SI = SV + '<rect x="3" y="3" width="8" height="8" rx="2"/><circle cx="17" cy="7" r="4"/><path d="M7 13l4 8H3z"/><rect x="13" y="13" width="8" height="8" rx="4"/></svg>', MI = SV + '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>';
  /* ---------- زر الشريط العلوي ---------- */
  function vis(e) { if (!e) return false; var r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; }
  function place() {
    if (!Q.ok || !d.body) return; var lg = $('login'); if (lg && !lg.classList.contains('hide') && vis(lg)) { ['qfCalB', 'qfCalF'].forEach(function (i) { var e = $(i); if (e) e.remove(); }); return; } if (!$('qfCalC')) { var s = d.createElement('style'); s.id = 'qfCalC'; s.textContent = CSS; d.head.appendChild(s); }
    menu(); var a = window.QFCAL_AT ? d.querySelector(window.QFCAL_AT) : null, n = a || $('qfSupB') || $('bell') || $('ntB'), b = $('qfCalB'), f = $('qfCalF');
    if (!b) { b = d.createElement('button'); b.id = 'qfCalB'; b.type = 'button'; b.title = 'متابعة المواعيد'; b.setAttribute('aria-label', 'المواعيد والتذكيرات'); b.innerHTML = IC + '<span class="qcl">المواعيد</span>'; b.onclick = open; }
    if (vis(n)) { if (b.nextSibling !== n) n.parentNode.insertBefore(b, n); if (f) f.remove(); }
    else { if (!f) { f = d.createElement('div'); f.id = 'qfCalF'; d.body.appendChild(f); } if (b.parentNode !== f) f.appendChild(b); f.style.display = $('qfCalM') ? 'none' : ''; }
    /* بجوار أزرار بلا كتابة يأخذ الزر مقاسها ولونها نفسه، فيبدو واحدًا منها */
    var w = vis(n) ? n.getBoundingClientRect() : 0, ic = w && w.width < 60, c = ic && getComputedStyle(n); b.classList.toggle('ic', !!ic);
    b.style.cssText = ic ? 'width:' + Math.round(w.width) + 'px;height:' + Math.round(w.height) + 'px;padding:0;margin:' + c.margin + ';border:' + c.border + ';border-radius:' + c.borderRadius + ';background:' + c.background + ';color:' + c.color + ';box-shadow:' + c.boxShadow + ';order:' + c.order : vis(n) ? 'order:' + getComputedStyle(n).order : ''; badge();
  }
  /* عنصر «متابعة» في القائمة الجانبية: نسخة من عنصر «الرئيسية» نفسه ليأخذ شكل كل برنامج. يُعاد بعد كل رسم للقائمة */
  /* لون البند وحجم أيقونته من بند مجاور غير محدد، ليطابق القائمة في كل برنامج وكل لون */
  function tile() {
    var c = $('qfCalN'), i = c && c.querySelector('.ni'); if (!i || !c.offsetParent) return;
    var y = [].slice.call(c.parentNode.parentNode.querySelectorAll('a .ni')).filter(function (e) { var a = e.closest('a'); return a !== c && !a.classList.contains('on') && e.offsetParent; })[0]; if (!y) return;
    var a = getComputedStyle(y.closest('a')).color, l = c.querySelector('.qnt,.nt'), v = y.querySelector('svg'), g = getComputedStyle(y), b = g.backgroundImage, z = v && getComputedStyle(v).backgroundImage !== 'none' ? v : y, w = Math.round(z.getBoundingClientRect().width), k = a + b.length + w; if (i.qk === k) return; i.qk = k;
    function st(e, o) { for (var p in o) e.style.setProperty(p, o[p], 'important'); }
    st(c, { color: a }); if (l) st(l, { color: a });
    if (b === 'none' && z === y) { st(i, { color: a }); if (i.firstChild.style) st(i.firstChild, { stroke: a }); return; }
    st(i, { color: '#fff', background: /^linear/.test(b) ? b : 'linear-gradient(145deg,#2dd4bf,#0f766e)', width: w + 'px', height: w + 'px', 'border-radius': Math.round(w * .3) + 'px', display: 'inline-grid', 'place-items': 'center', flex: '0 0 auto' }); var q = i.querySelector('svg'); if (q) st(q, { width: Math.round(w * .6) + 'px', height: Math.round(w * .6) + 'px', stroke: '#fff', background: 'none' });
  }
  function menu() {
    var n = d.querySelector('#hyNv') || $('nav'), x = $('qfCalN'); if (!n) return; var h = n.querySelector('[data-go="home"],#n_home,[data-k="home"],[data-v="home"]'), q = $('nq'), s = q && q.value.trim();
    if (s && 'متابعة المواعيد'.indexOf(s) < 0) { if (x) x.remove(); return; } if (x && n.contains(x)) { tile(); return; } if (x) x.remove(); h = h || n.querySelector('a,button'); if (!h) return;
    var c = h.cloneNode(true); ['data-go', 'onclick', 'data-k', 'data-v', 'aria-current', 'data-a'].forEach(function (t) { c.removeAttribute(t); }); c.id = 'qfCalN'; c.classList.remove('on', 'y-on'); c.style.display = ''; c.title = 'متابعة المواعيد والتذكيرات';
    [].slice.call(c.querySelectorAll('em,.gnew,.mv,.qxApB')).forEach(function (e) { e.remove(); }); var i = c.querySelector('.ni,.ei'), v = c.querySelector('svg'), t = c.querySelector('.qnt,.nt'); if (i) i.innerHTML = IC; else if (v) { var w = d.createElement('i'); w.innerHTML = IC; w = w.firstChild; w.setAttribute('class', v.getAttribute('class') || ''); v.parentNode.replaceChild(w, v); }
    if (i) { setTimeout(tile, 60); setTimeout(tile, 900); }
    if (t) t.textContent = 'متابعة'; else { [].slice.call(c.childNodes).forEach(function (e) { if (e.nodeType === 3) e.remove(); }); c.appendChild(d.createTextNode('متابعة')); }
    if (c.tagName === 'A') { c.setAttribute('role', 'button'); c.tabIndex = 0; c.onkeydown = function (e) { if (e.key === 'Enter') c.click(); }; }
    c.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); var g = $('side'); if (g && innerWidth < 900) g.classList.remove('open'); open(); });
    var p = h.previousElementSibling; if (h.parentNode === n && (!p || !p.classList.contains('sec'))) h.after(c); else n.insertBefore(c, n.firstChild);
  }
  function badge() { var b = $('qfCalB'); if (!b) return; var k = dk(Date.now()), n = Q.L.filter(function (o) { return !o.ok && dk(o.at) <= k; }).length, e = b.querySelector('.qcn'); if (!n) { if (e) e.remove(); return; } if (!e) { e = d.createElement('span'); e.className = 'qcn'; b.appendChild(e); } if (e.textContent !== String(n)) e.textContent = n; }

  /* ---------- الشاشة ---------- */
  function open() {
    if ($('qfCalM')) return; var k = dk(Date.now()); SD = k; CM = [+k.slice(0, 4), +k.slice(5, 7) - 1]; QS = ''; VIEW = 'm'; FS = ''; F0 = k; F1 = dk(Date.now() + 90 * 864e5);
    var m = box('qfCalM'); m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', 'المواعيد');
    m.innerHTML = '<div class="bgl" aria-hidden="true"></div><div class="hd"><h2><span id="qcH"></span><small id="qcJ"></small></h2><div class="nv"><button class="hb i" type="button" data-a="pv" aria-label="الشهر السابق">' + AR + '</button><button class="hb" type="button" data-a="td">اليوم</button><button class="hb i lft" type="button" data-a="nx" aria-label="الشهر التالي">' + AR + '</button></div><button class="hb v" type="button" data-a="vv"></button><button class="hb s" type="button" data-a="lk" aria-label="شكل المواعيد">' + SI + '<span>الشكل</span></button><button class="hb s" type="button" data-a="mail" aria-label="البريد والصوت">' + MI + '<span>البريد والصوت</span></button><button class="hb w" type="button" data-a="new">＋ موعد جديد</button><button class="hb x" type="button" data-a="x" aria-label="إغلاق المواعيد">✕</button></div><div class="bd"></div>';
    m.addEventListener('click', click); m.addEventListener('input', inp); draw(); look(); m.tabIndex = -1; m.style.outline = 'none'; m.focus(); place(); if (Date.now() - Q.at > 6e4) load();
  }
  function close() { var m = $('qfCalM'); if (m) m.remove(); place(); var b = $('qfCalB'); if (b) b.focus(); }
  /* نقل المواعيد إلى تقويم الجوال: الآيفون يشترك في رابط خاص فيتابع كل إضافة وتعديل وحذف، والأندرويد يأخذ ملفًا فيه الجديد وحده */
  var PHU = 'https://mahmoud-metwally-accountant.github.io/cal/';
  function phk() { var u = navigator.userAgent, g; try { g = google.script.run; } catch (e) { } if (!g || typeof g.qfcFeed !== 'function') return ''; return /iPhone|iPad|iPod/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1) ? 'i' : /Android/.test(u) ? 'a' : ''; }
  function phone() {
    var K = phk(), io = K === 'i', r = null, mv = lsg('qfcMv') || {}, N = [], X = '<button class="bt" type="button" data-f="n">إغلاق</button>';
    var o = sheet('<h3>نقل المواعيد إلى تقويم الجوال</h3><div id="qfcV"><p class="me" style="margin:0 0 14px">جارٍ تجهيز مواعيدك…</p></div><div class="er" role="alert"></div><div class="ft">' + X + '</div>', function (k, w, b) {
      if (k === 'fa') { mv = {}; list(); return; }
      if (k === 'fo') { b.disabled = true; api('qfcFeed', ['off'], function () { lss('qfcPh', 0); o.remove(); draw(); note('توقف الربط. ستختفي المواعيد من تقويم الآيفون عند تحديثه القادم، ويمكنك حذف التقويم من إعدادات الآيفون.'); }, function (m) { b.disabled = false; o.querySelector('.er').textContent = m; }); return; }
      if (k === 'fd') { file(); return; }
    });
    function file() {
      var a = d.createElement('a'), u = URL.createObjectURL(new Blob([[r.h].concat(N.map(function (x) { return x[2]; }), 'END:VCALENDAR').join('\r\n') + '\r\n'], { type: 'text/calendar' })); a.href = u; a.download = 'qayd-appointments.ics'; d.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 6e4);
      var z = {}; r.L.forEach(function (x) { z[x[0]] = x[1]; }); lss('qfcMv', z); lss('qfcPh', 1); mv = z; draw();
      $('qfcV').innerHTML = '<p style="margin:0 0 8px"><b>نُزّل الملف. بقيت خطوة واحدة:</b></p><p style="margin:0 0 14px">افتح الملف من إشعار التنزيل، واختر تطبيق التقويم، ثم اضغط «إضافة الكل» أو «حفظ».</p>'; o.querySelector('.ft').innerHTML = '<button class="bt" type="button" data-f="fa">نقل الكل من جديد</button>' + X;
    }
    function list() {
      N = r.L.filter(function (x) { return mv[x[0]] !== x[1]; }); var ed = N.filter(function (x) { return mv[x[0]]; }).length, n = N.length, w = function (n) { return n === 1 ? 'موعد واحد' : n === 2 ? 'موعدان' : n + (n < 11 ? ' مواعيد' : ' موعدًا'); };
      $('qfcV').innerHTML = !r.L.length ? '<p style="margin:0 0 14px">لا توجد مواعيد قادمة لنقلها.</p>' : !n ? '<p style="margin:0 0 14px">كل مواعيدك القادمة نُقلت من هذا الجهاز من قبل. لا يوجد جديد.</p>' : '<p style="margin:0 0 8px"><b>جاهز للنقل: ' + w(n) + '</b></p><p class="me" style="margin:0 0 14px">ينتقل كل موعد بأوقات تذكيره. في المرة القادمة يُنقل الجديد وحده، فلا يتكرر شيء.' + (ed ? ' منها ' + w(ed) + ' عُدّل بعد نقله: احذف نسخته القديمة من تقويم الجوال إن بقيت.' : '') + ' إن حذفت موعدًا هنا فاحذفه من تقويم الجوال أيضًا.</p>';
      o.querySelector('.ft').innerHTML = (n ? '<button class="bt p" type="button" data-f="fd">نقل المواعيد</button>' : r.L.length ? '<button class="bt" type="button" data-f="fa">نقل الكل من جديد</button>' : '') + X;
    }
    api('qfcFeed', [''], function (z) {
      if (!o.isConnected) return; r = z; if (!io) { list(); return; } var on = lsg('qfcPh');
      $('qfcV').innerHTML = '<p style="margin:0 0 8px"><b>مرة واحدة فقط، ثم يعمل وحده.</b></p><p class="me" style="margin:0 0 14px">تظهر كل مواعيدك في تقويم الآيفون بأوقات تذكيرها. وكل موعد تضيفه أو تعدّله أو تحذفه هنا يتغيّر هناك عندما يحدّث الآيفون التقويم، وقد يتأخر ذلك بعض الوقت. الرابط خاص بك، فلا ترسله إلى أحد.</p>';
      o.querySelector('.ft').innerHTML = '<a class="bt p" target="_blank" rel="noopener" href="' + PHU + '#' + E(z.k) + '" id="qfcPg">نقل المواعيد</a>' + (on ? '<button class="bt r" type="button" data-f="fo">إيقاف الربط</button>' : '') + X;
      $('qfcPg').onclick = function () { lss('qfcPh', 1); setTimeout(function () { o.remove(); draw(); }, 400); };
    }, function (m) { if (!o.isConnected) return; $('qfcV').innerHTML = ''; o.querySelector('.er').textContent = m || 'تعذّر الاتصال، أعد المحاولة'; });
  }
  function item(z) {
    var o = z.o, l = !z.f && late(o), st = o.ok ? '<span class="st k">أُنجز ' + E(dl(dk(o.dn))) + '</span>' : l ? '<span class="st l">فات موعده</span>' : o.sn > Date.now() && !z.f ? '<span class="st">التنبيه مؤجَّل إلى ' + h12(o.sn) + '</span>' : '';
    var me = [E(o.k), o.rp ? 'يتكرر: ' + E(o.rp) : '', o.m.length ? 'بالبريد' + (o.m.length > 1 ? ' (' + o.m.length + ')' : '') : '', Q.own && o.co ? E(o.co) : '', hol(dk(z.at)) ? 'يوافق ' + E(hol(dk(z.at))[0]) : '', st].filter(Boolean).join(' · ');
    return '<div class="it' + (l ? ' l' : '') + (o.ok ? ' k' : '') + '"><div class="a"><b>' + E(o.t) + '</b><span>' + h12(z.at) + '</span></div><div class="me">' + me + '</div>' + (o.x ? '<p>' + E(o.x) + '</p>' : '') + (z.f ? '<div class="me">تكرار قادم للموعد نفسه</div>' : '') +
      '<div class="ac" data-i="' + E(o.id) + '">' + (z.f ? '<button class="bt" type="button" data-a="ed">تعديل السلسلة</button>' : (o.ok ? '<button class="bt" type="button" data-a="no">إعادة إلى القائم</button>' : '<button class="bt p" type="button" data-a="ok">تم الإنجاز</button><button class="bt" type="button" data-a="ed">تعديل</button>') + '<button class="bt r" type="button" data-a="del">حذف</button>') + '</div></div>';
  }
  function draw() {
    var m = QM(); if (!m) return; dark(m); var bd = m.querySelector('.bd'), ae = $('qfCalM').shadowRoot.activeElement, fo = ae && ae.id === 'qfcQ', y = bd.scrollTop, h = '', c = cur(), a0 = CM[0] + '-' + p2(CM[1] + 1) + '-', h1 = hij(a0 + '01'), h2 = hij(a0 + '28');
    m.querySelector('#qcH').textContent = MN[CM[1]] + ' ' + CM[0]; m.querySelector('#qcJ').textContent = h1 ? (h1[1] === h2[1] ? h1[1] : h1[1] + ' و' + h2[1]) + ' ' + h2[2] : ''; m.querySelector('.v').textContent = VIEW === 'm' ? 'القائمة' : 'الشهر'; m.querySelector('.nv').hidden = VIEW !== 'm'; m.classList.toggle('vm', VIEW === 'm'); var bg = m.querySelector('.bgl'); if (c && bg.getAttribute('data-k') !== LK + '.' + innerWidth + '.' + innerHeight + m.classList.contains('dk')) { bg.setAttribute('data-k', LK + '.' + innerWidth + '.' + innerHeight + m.classList.contains('dk')); bg.innerHTML = c.bg ? c.bg(innerWidth, innerHeight, m.classList.contains('dk')) : ''; }
    if (!Q.ml.length) h += '<div class="nt"><span>لم يُسجَّل بريد إلكتروني بعد، فالتذكير يظهر داخل البرنامج فقط.</span><button class="bt p" type="button" data-a="mail">إضافة البريد</button></div>';
    if (phk()) h += '<div class="nt ph"><span>' + (lsg('qfcPh') ? 'تقويم الجوال' : 'أظهِر مواعيدك في تقويم جوالك بأوقات تذكيرها.') + '</span><button class="bt' + (lsg('qfcPh') ? '' : ' p') + '" type="button" data-a="ph">' + (lsg('qfcPh') ? (phk() === 'i' ? 'إعدادات النقل' : 'نقل الجديد') : 'نقل المواعيد إلى الجوال') + '</button></div>';
    if (VIEW === 'l') h += '<div class="bar"><input id="qfcQ" type="search" placeholder="بحث في المواعيد" aria-label="بحث في المواعيد" value="' + E(QS) + '">' +
      ('<input id="qfc0" type="date" aria-label="من تاريخ" value="' + F0 + '"><input id="qfc1" type="date" aria-label="إلى تاريخ" value="' + F1 + '"><div class="seg">' + [['', 'الكل'], ['o', 'القائمة'], ['k', 'المنجزة']].map(function (x) { return '<button type="button" data-a="fs" data-v="' + x[0] + '" class="' + (FS === x[0] ? 'on' : '') + '">' + (x[0] === 'o' ? 'لم تُنجز' : x[1]) + '</button>'; }).join('') + '</div>') + '</div>';
    if (VIEW === 'm' && c) h += c.draw(ctx());
    else if (VIEW === 'm') {
      var f = Date.UTC(CM[0], CM[1], 1), s = f - new Date(f).getUTCDay() * 864e5, td = dk(Date.now()), D = [], M = {}, mx = Math.ceil((new Date(f).getUTCDay() + new Date(Date.UTC(CM[0], CM[1] + 1, 0)).getUTCDate()) / 7) * 7;
      for (var i = 0; i < mx; i++) D.push(new Date(s + i * 864e5).toISOString().slice(0, 10)); span(D[0], D[mx - 1]).forEach(function (z) { var k = dk(z.at); (M[k] = M[k] || []).push(z); });
      h += '<div class="gr"><div class="cd"><div class="g7">' + DN.map(function (x) { return '<i>' + (innerWidth < 620 ? x.replace('ال', '') : x) + '</i>'; }).join('') +
        D.map(function (k, i) { var L = M[k] || [], n = innerWidth <= 900 ? 3 : 2; return '<button type="button" class="d' + (+k.slice(5, 7) - 1 !== CM[1] ? ' o' : '') + (k === td ? ' td' : '') + (k === SD ? ' sl' : '') + (i % 7 > 4 ? ' we' : '') + '" data-a="day" data-v="' + k + '" aria-label="' + dl(k) + (L.length ? '، المواعيد: ' + L.length : '') + '"><u>' + +k.slice(8) + '</u><span class="cx">' + L.slice(0, n).map(function (z) { return '<span class="ch' + (z.o.ok ? ' k' : !z.f && late(z.o) ? ' l' : '') + '">' + h12(z.at) + ' ' + E(z.o.t) + '</span>'; }).join('') + '</span>' + (L.length > n ? '<span class="mo">و' + (L.length - n) + ' غيرها</span>' : '') + '</button>'; }).join('') + '</div></div>';
      var S = M[SD] || span(SD, SD), O = Q.L.filter(function (o) { return late(o) && dk(o.at) !== SD; });
      h += '<div><div class="cd"><div class="dt">' + dl(SD) + '</div>' + (S.length ? S.map(item).join('') : '<div class="em">لا توجد مواعيد في هذا اليوم.<br><button class="bt" type="button" data-a="new">إضافة موعد</button></div>') + '</div>' + (O.length && !QS ? '<div class="cd" style="margin-top:14px"><div class="dt">مواعيد فاتت ولم تُنجز</div>' + O.map(function (o) { return '<div class="me" style="margin-bottom:4px">' + dl(dk(o.at)) + '</div>' + item({ o: o, at: o.at }); }).join('') + '</div>' : '') + '</div></div>';
    } else {
      var L = F0 && F1 && F0 <= F1 ? span(F0, F1).filter(function (z) { return !FS || (FS === 'k') === !!z.o.ok; }) : [], lk = '';
      h += '<div class="cd" style="max-width:900px;margin:0 auto">' + (L.length ? L.slice(0, 300).map(function (z) { var k = dk(z.at), r = k !== lk ? '<div class="dt" style="margin-top:' + (lk ? 16 : 0) + 'px">' + dl(k) + '</div>' : ''; lk = k; return r + item(z); }).join('') : '<div class="em">' + (F0 > F1 ? 'تاريخ البداية بعد تاريخ النهاية.' : 'لا توجد مواعيد في هذه الفترة.') + '</div>') + '</div>';
    }
    bd.innerHTML = h; bd.scrollTop = y; if (VIEW === 'm' && c && c.after) c.after(bd); if (fo) { var q = $('qfcQ'); q.focus(); q.setSelectionRange(q.value.length, q.value.length); }
  }
  function inp(e) { var t = e.target; if (t.id === 'qfcQ') { QS = t.value; clearTimeout(inp.t); inp.t = setTimeout(draw, 250); } if (t.id === 'qfc0' && t.value) { F0 = t.value; draw(); } if (t.id === 'qfc1' && t.value) { F1 = t.value; draw(); } }
  function by(id) { return Q.L.filter(function (o) { return o.id === id; })[0]; }
  function click(e) {
    var b = e.target.closest('[data-a]'); if (!b) { return; } var a = b.getAttribute('data-a'), v = b.getAttribute('data-v'), w = b.closest('[data-i]'), id = w && w.getAttribute('data-i');
    if (a === 'x') close(); else if (a === 'new') form(); else if (a === 'ph') phone(); else if (a === 'mail') mail(); else if (a === 'lk') looks(); else if (a === 'vv') { VIEW = VIEW === 'm' ? 'l' : 'm'; if (VIEW === 'm') QS = ''; draw(); } else if (a === 'fs') { FS = v; draw(); }
    else if (a === 'td') { SD = dk(Date.now()); CM = [+SD.slice(0, 4), +SD.slice(5, 7) - 1]; draw(); } else if (a === 'mo') { CM = [CM[0], +v]; var t0 = dk(Date.now()), f0 = CM[0] + '-' + p2(+v + 1) + '-'; SD = t0.slice(0, 8) === f0 ? t0 : f0 + '01'; draw(); } else if ((a === 'pv' || a === 'nx') && cur() && cur().week) { SD = add(SD, a === 'nx' ? 7 : -7); CM = [+SD.slice(0, 4), +SD.slice(5, 7) - 1]; draw(); } else if (a === 'pv' || a === 'nx') { var x = new Date(Date.UTC(CM[0], CM[1] + (a === 'nx' ? 1 : -1), 1)); CM = [x.getUTCFullYear(), x.getUTCMonth()]; draw(); }
    else if (a === 'day') { SD = v; if (+v.slice(5, 7) - 1 !== CM[1]) CM = [+v.slice(0, 4), +v.slice(5, 7) - 1]; draw(); } else if (a === 'ed') form(by(id)); else if (a === 'ok' || a === 'no') act(b, id, a);
    else if (a === 'del') { var o = by(id); sheet('<h3>حذف الموعد؟</h3><p style="margin:0 0 14px">«' + E(o.t) + '»' + (o.rp ? ' وكل تكراراته القادمة' : '') + ' لن يظهر في التقويم، ولن يصلك تذكير به.</p><div class="er"></div><div class="ft"><button class="bt p" type="button" data-f="y">حذف</button><button class="bt" type="button" data-f="n">تراجع</button></div>', function (k, bx, bt) { if (k === 'y') act(bt, id, 'del', 0, bx); }); }
  }
  function act(b, id, op, v, bx) { if (busy) return; busy = 1; var t = b.textContent; b.disabled = true; b.textContent = 'جارٍ الحفظ…'; api('qfcAct', [id, op, v || 0], function (r) { busy = 0; if (bx) bx.remove(); pop(id); take(r); }, function (m) { busy = 0; b.disabled = false; b.textContent = t; var e = bx && bx.querySelector('.er'); if (e) e.textContent = m; else note(m); }); }
  function note(m) { try { if (typeof toast === 'function') return toast(m); } catch (e) { } var x = $('qfCalM'); if (x) sheet('<p style="margin:0 0 14px">' + E(m) + '</p><div class="ft"><button class="bt p" type="button" data-f="n">حسنًا</button></div>'); }
  function sheet(h, cb) {
    var o = d.createElement('div'); o.className = 'ov'; o.innerHTML = '<div class="fm">' + h + '</div>'; QM().appendChild(o);
    o.addEventListener('click', function (e) { e.stopPropagation(); var b = e.target.closest('[data-f]'); if (!b) return; var k = b.getAttribute('data-f'); if (k === 'n') { o.remove(); return; } cb && cb(k, o, b); }); var f = o.querySelector('input,textarea,.bt'); if (f && innerWidth > 900) f.focus(); return o;
  }
  function addr(x) { return x.n ? E(x.n) + ' <bdi dir="ltr">' + E(x.e) + '</bdi>' : '<bdi dir="ltr">' + E(x.e) + '</bdi>'; }
  function mail() {
    var o = sheet('<h3>صوت التذكير</h3><p class="me" style="margin:0 0 9px">يعمل الصوت ما دام البرنامج مفتوحًا على هذا الجهاز، ويتكرر حتى تغلق التنبيه. إذا كان البرنامج مغلقًا يصلك البريد' + '، وينبّهك تقويم الجوال إن نقلت المواعيد إليه' + '.</p><div class="hr" style="margin:0 0 18px"><button class="bt" type="button" data-f="sd" id="qfcSd">' + (snd() ? 'إيقاف الصوت' : 'تشغيل الصوت') + '</button><button class="bt" type="button" data-f="st">تجربة الصوت</button></div><h3>عناوين البريد المحفوظة</h3><p class="me" style="margin:0 0 10px">احفظ العنوان مرة واحدة، ثم اختره بضغطة عند إضافة أي موعد. العنوان الأول يُختار تلقائيًا.</p><div id="qfcS"></div><div class="c2" style="margin-top:12px"><label class="f">البريد الإلكتروني<input id="qfcE" type="email" dir="ltr" autocomplete="email"></label><label class="f">الاسم (اختياري)<input id="qfcN" maxlength="40" placeholder="مثال: بريد العمل"></label></div><div class="er" role="alert"></div><div class="ft"><button class="bt p" type="button" data-f="add">حفظ العنوان</button><button class="bt" type="button" data-f="n">إغلاق</button></div>', function (k, w, b) {
      if (k === 'st') { chime(); return; } if (k === 'sd') { lss('qfcSd', snd() ? 0 : 1); b.textContent = snd() ? 'إيقاف الصوت' : 'تشغيل الصوت'; if (snd()) chime(); return; }
      var er = w.querySelector('.er'), t = b.textContent, e = k === 'add' ? $('qfcE').value.trim() : b.getAttribute('data-v'); er.textContent = ''; b.disabled = true; b.textContent = 'جارٍ الحفظ…';
      api('qfcMail', [k, e, k === 'add' ? $('qfcN').value : ''], function (r) { b.disabled = false; b.textContent = t; if (k === 'add') $('qfcE').value = $('qfcN').value = ''; take(r); ls(); }, function (m) { b.disabled = false; b.textContent = t; er.textContent = m; });
    });
    function ls() { $('qfcS').innerHTML = Q.ml.length ? Q.ml.map(function (x, i) { return '<div class="ml"><span>' + addr(x) + '</span>' + (i ? '<button class="bt" type="button" data-f="top" data-v="' + E(x.e) + '">اجعله الأول</button>' : '<small class="me">يُختار تلقائيًا</small>') + '<button class="bt r" type="button" data-f="del" data-v="' + E(x.e) + '" aria-label="حذف ' + E(x.e) + '">حذف</button></div>'; }).join('') : '<div class="em" style="padding:10px">لا يوجد عنوان محفوظ.</div>'; } ls();
  }
  function form(o) {
    var n = !o, now = Date.now(), at = n ? 0 : o.at, dd = n ? (SD >= dk(now) ? SD : dk(now)) : dk(at), hh = n ? hm(Math.ceil((now + 9e5) / 18e5) * 18e5) : hm(at), bs = n ? [0, 60] : o.b.slice(), sl = n ? (Q.ml[0] ? [Q.ml[0].e] : []) : o.m.slice(), id = n ? 'c' + now.toString(36) + Math.random().toString(36).slice(2, 12) : o.id;
    if (n && dd === dk(now) && ms(dd, hh) < now) dd = dk(now + 864e5); while (id.length < 12) id += '0';
    var ks = KD.slice(); Q.L.forEach(function (x) { if (x.k && ks.indexOf(x.k) < 0 && ks.length < 14) ks.push(x.k); });
    var ex = bs.filter(function (b) { return !BF.some(function (f) { return f[0] === b; }); }).map(function (b) { return [b, 'قبل ' + (b % 1440 === 0 ? b / 1440 + ' يوم' : b % 60 === 0 ? b / 60 + ' ساعة' : b + ' دقيقة')]; });
    var bx = sheet('<h3>' + (n ? 'موعد جديد' : 'تعديل الموعد') + '</h3><label class="f">الموضوع<input id="qfcT" maxlength="150" placeholder="مثال: رفع تبرير على مدد" value="' + E(n ? '' : o.t) + '"></label><div class="fl">النوع</div><div class="cs" id="qfcKs">' + ks.map(function (k) { return '<button type="button" data-f="k" data-v="' + E(k) + '">' + E(k) + '</button>'; }).join('') + '</div><label class="f"><input id="qfcK" maxlength="60" placeholder="أو اكتب نوعًا آخر" aria-label="النوع" value="' + E(n ? '' : o.k) + '"></label>' +
      '<label class="f">السبب والتفاصيل<textarea id="qfcX" rows="3" maxlength="2000" placeholder="اكتب السبب وكل ما تحتاج إلى تذكّره">' + E(n ? '' : o.x) + '</textarea></label><div class="c2"><label class="f">التاريخ<input id="qfcD" type="date" value="' + dd + '"></label><label class="f">الساعة' + (Q.eg ? ' (بتوقيت السعودية)' : '') + '<input id="qfcH" type="time" value="' + hh + '"></label></div><div id="qfcG" role="status"></div>' +
      '<div class="fl">متى يصلك التذكير؟ يمكنك اختيار أكثر من وقت</div><div class="cs" id="qfcB">' + BF.concat(ex).map(function (f) { return '<button type="button" data-f="b" data-v="' + f[0] + '" aria-pressed="' + (bs.indexOf(f[0]) >= 0) + '" class="' + (bs.indexOf(f[0]) >= 0 ? 'on' : '') + '">' + f[1] + '</button>'; }).join('') + '</div><div class="c2"><label class="f">وقت آخر قبل الموعد (بالدقائق)<input id="qfcC" type="number" inputmode="numeric" min="1" max="43200" placeholder="اختياري"></label><label class="f">التكرار<select id="qfcR">' + RP.map(function (r) { return '<option value="' + r + '"' + (!n && o.rp === r ? ' selected' : '') + '>' + (r || 'بلا تكرار') + '</option>'; }).join('') + '</select></label></div>' +
      '<div class="fl">إلى أي بريد تُرسل الرسالة؟</div><div class="cs" id="qfcM"></div><div class="nm" hidden><input id="qfcE2" type="email" dir="ltr" placeholder="name@example.com" aria-label="بريد جديد"><button class="bt" type="button" data-f="ma">حفظ واختيار</button></div><div class="er" role="alert"></div><div class="ft"><button class="bt p" type="button" data-f="s">' + (n ? 'حفظ الموعد' : 'حفظ التعديل') + '</button><button class="bt" type="button" data-f="n">إلغاء</button></div>', function (k, w, b) {
        var v = b.getAttribute('data-v'); if (k === 'hy') { hk = $('qfcD').value; hon(); return; } if (k === 'hm') { $('qfcD').value = v; hon(); return; } if (k === 'k') { $('qfcK').value = $('qfcK').value === v ? '' : v; kon(); return; }
        if (k === 'b') { v = +v; var i = bs.indexOf(v); if (i < 0) bs.push(v); else bs.splice(i, 1); b.className = i < 0 ? 'on' : ''; b.setAttribute('aria-pressed', i < 0); return; }
        if (k === 'm') { var j = sl.indexOf(v); if (j < 0) sl.push(v); else sl.splice(j, 1); mon(); return; }
        if (k === 'mn') { w.querySelector('.nm').hidden = false; $('qfcE2').focus(); return; }
        var er = w.querySelector('.er');
        if (k === 'ma') { var e2 = $('qfcE2').value.trim(); er.textContent = ''; b.disabled = true; b.textContent = 'جارٍ الحفظ…'; api('qfcMail', ['add', e2, ''], function (r) { take(r); b.disabled = false; b.textContent = 'حفظ واختيار'; w.querySelector('.nm').hidden = true; $('qfcE2').value = ''; Q.ml.forEach(function (x) { if (x.e.toLowerCase() === e2.toLowerCase() && sl.indexOf(x.e) < 0) sl.push(x.e); }); mon(); }, function (m) { b.disabled = false; b.textContent = 'حفظ واختيار'; er.textContent = m; }); return; }
        var c = Number($('qfcC').value) || 0, L = bs.slice(); er.textContent = ''; if (c > 0 && L.indexOf(c) < 0) L.push(Math.round(c));
        var q = { id: id, co: co(), t: $('qfcT').value.trim(), k: $('qfcK').value.trim(), x: $('qfcX').value.trim(), d: $('qfcD').value, h: $('qfcH').value.slice(0, 5), b: L, rp: $('qfcR').value, m: sl.filter(function (e) { return Q.ml.some(function (x) { return x.e === e; }); }) };
        var bad = !q.t ? 'اكتب موضوع الموعد' : !q.d ? 'اختر تاريخ الموعد' : !q.h ? 'اختر ساعة الموعد' : L.length > 6 ? 'اختر ستة أوقات للتذكير على الأكثر' : ms(q.d, q.h) < Date.now() - 6e4 ? 'هذا الوقت مضى. اختر وقتًا قادمًا' : q.m.length && !L.length ? 'اختر وقتًا واحدًا على الأقل للتذكير' : ''; if (bad) { er.textContent = bad; er.scrollIntoView({ block: 'nearest' }); return; }
        if (hol(q.d) && hk !== q.d) { hon(1); er.textContent = 'هذا اليوم إجازة. اختر إبقاء الموعد أو نقله'; $('qfcG').scrollIntoView({ block: 'center' }); return; }
        b.disabled = true; b.textContent = 'جارٍ الحفظ…'; api('qfcSave', [q], function (r) { w.remove(); SD = q.d; CM = [+q.d.slice(0, 4), +q.d.slice(5, 7) - 1]; pop(id); take(r); }, function (m) { b.disabled = false; b.textContent = n ? 'حفظ الموعد' : 'حفظ التعديل'; er.textContent = m; });
      });
    /* اليوم إجازة؟ يُخبر بها، ولا يمنع: إن أبقى الموعد وصله التذكير في يومه */
    var hk = n ? '' : dd;
    function hon(z) {
      var g = $('qfcG'), v = $('qfcD').value, h = hol(v), nw = h && work(add(h[2], 1)); if (!v || !h && !wke(v)) { g.innerHTML = ''; return; }
      if (!h) { g.innerHTML = '<div class="hg w">هذا اليوم عطلة نهاية الأسبوع، وسيصلك التذكير فيه كالمعتاد.</div>'; return; }
      g.innerHTML = '<div class="hg' + (z ? ' z' : '') + '"><b>هذا اليوم إجازة: ' + E(h[0]) + '</b><div>' + hsp(h) + '</div>' + (hk === v ? '<div class="y">سيبقى الموعد في يومه، وسيصلك التذكير في الإجازة.</div><div class="hr"><button class="bt" type="button" data-f="hm" data-v="' + nw + '">نقله إلى ' + dl(nw) + '</button></div>' : '<div class="hr"><button class="bt p" type="button" data-f="hy">لا مشكلة، ذكّرني في الإجازة</button><button class="bt" type="button" data-f="hm" data-v="' + nw + '">نقله إلى ' + dl(nw) + '</button></div>') + '</div>';
    } hon(); $('qfcD').addEventListener('change', function () { hon(); });
    function mon() { $('qfcM').innerHTML = Q.ml.map(function (x) { var s = sl.indexOf(x.e) >= 0; return '<button type="button" data-f="m" data-v="' + E(x.e) + '" aria-pressed="' + s + '" class="' + (s ? 'on' : '') + '">' + (x.n ? E(x.n) : '<bdi dir="ltr">' + E(x.e) + '</bdi>') + '</button>'; }).join('') + '<button type="button" data-f="mn">＋ بريد آخر</button>'; } mon();
    function kon() { var v = $('qfcK').value.trim(); [].forEach.call($('qfcKs').children, function (b) { b.className = b.getAttribute('data-v') === v ? 'on' : ''; }); } kon(); $('qfcK').addEventListener('input', kon);
  }

  /* ---------- التنبيه داخل البرنامج: بطاقة في الزاوية لا توقف العمل ---------- */
  function fires(o) { var L = o.b.map(function (b) { return { k: o.id + ':' + o.at + ':' + b, w: o.at - b * 6e4 }; }); if (!o.b.length) L.push({ k: o.id + ':' + o.at + ':0', w: o.at }); if (o.sn) L.push({ k: o.id + ':s:' + o.sn, w: o.sn }); return L; }
  function arm() {
    clearTimeout(TM); var now = Date.now(), nx = Infinity, sn = lsg('qfcSn') || {}, new_ = 0, nw = 0;
    Q.L.forEach(function (o) { if (o.ok) return; fires(o).forEach(function (f) { if (f.w > now) { nx = Math.min(nx, f.w); return; } if (o.sn > now || sn[f.k] || now - f.w > 7 * 864e5) return; if (!SHOW[o.id]) { SHOW[o.id] = []; new_ = 1; } if (SHOW[o.id].indexOf(f.k) < 0) { SHOW[o.id].push(f.k); nw = 1; } }); });
    Object.keys(SHOW).forEach(function (i) { var o = by(i); if (!o || o.ok) { delete SHOW[i]; new_ = 1; } }); if (new_ || Object.keys(SHOW).length) popup(); if (nw) ring(1); badge();
    TM = setTimeout(arm, Math.min(6e5, Math.max(1000, nx - now + 500)));
  }
  /* ---------- صوت التذكير: يتكرر كل نصف دقيقة حتى يُغلق التنبيه، وبحد أقصى عشر مرات ----------
     المتصفح لا يسمح بالصوت إلا بعد أول ضغطة في الصفحة، لذلك يُجهَّز عندها */
  var AC = null, RT = 0, RN = 0;
  function snd() { return lsg('qfcSd') !== 0; }
  function ac() { try { if (!AC) { var C = window.AudioContext || window.webkitAudioContext; if (!C) return null; AC = new C(); } if (AC.state !== 'running' && AC.resume) { var p = AC.resume(); if (p && p.catch) p.catch(function () { }); } } catch (e) { } return AC; }
  function chime() {
    var c = ac(); if (!c) return; var go = function () {
      if (c.state !== 'running') return; var t0 = c.currentTime + .03;
      [[784, 0], [988, .18], [1319, .36], [784, 1.1], [988, 1.28], [1319, 1.46]].forEach(function (n) { [[1, .34], [2.76, .08]].forEach(function (h) { var o = c.createOscillator(), g = c.createGain(), t = t0 + n[1]; o.type = 'sine'; o.frequency.value = n[0] * h[0]; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(h[1], t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + 1.15); o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 1.2); }); });
      Q.rung = (Q.rung || 0) + 1;
    }; if (c.state === 'running') go(); else setTimeout(go, 250);
  }
  function ring(first) {
    clearTimeout(RT); if (first) RN = 0; var sn = lsg('qfcSn') || {}, ch = 0;
    if (!first) Object.keys(SHOW).forEach(function (i) { if (SHOW[i].every(function (k) { return sn[k]; })) { delete SHOW[i]; ch = 1; } }); /* أُغلق من نافذة أخرى */
    if (ch) popup(); if (!Object.keys(SHOW).length || RN >= 10) return; RN++;
    if (snd() && Date.now() - (lsg('qfcRg') || 0) > 5000) { lss('qfcRg', Date.now()); chime(); } RT = setTimeout(ring, 3e4);
  }
  function pop(id, keep) { var L = SHOW[id]; if (!L) return; delete SHOW[id]; var sn = lsg('qfcSn') || {}, now = Date.now(); L.forEach(function (k) { sn[k] = now; }); Object.keys(sn).forEach(function (k) { if (now - sn[k] > 15 * 864e5) delete sn[k]; }); lss('qfcSn', sn); if (!keep) popup(); }
  function popup() {
    var I = Object.keys(SHOW).map(by).filter(Boolean).sort(function (a, b) { return a.at - b.at; }), h0 = $('qfCalP'), p = h0 && h0.shadowRoot.getElementById('qcP'); if (!I.length) { clearTimeout(RT); if (h0) h0.remove(); return; } place();
    var h = '<div class="h"><span>' + (I.length > 1 ? 'تذكير: ' + I.length + ' مواعيد' : 'تذكير بموعد') + '</span><button type="button" class="mt" data-p="mu">' + (snd() ? 'كتم الصوت' : 'تشغيل الصوت') + '</button><button type="button" data-p="x" aria-label="إغلاق التنبيه">✕</button></div>' + I.map(function (o) { return '<div class="i" data-i="' + E(o.id) + '"><b>' + E(o.t) + '</b><small>' + dl(dk(o.at)) + '، ' + h12(o.at) + (o.k ? ' · ' + E(o.k) : '') + (hol(dk(o.at)) ? ' · يوافق ' + E(hol(dk(o.at))[0]) : '') + '</small>' + (o.x ? '<p>' + E(o.x) + '</p>' : '') + '<div class="r"><button class="p" type="button" data-p="ok">تم الإنجاز</button><button type="button" data-p="15">بعد 15 دقيقة</button><button type="button" data-p="60">بعد ساعة</button><button type="button" data-p="op">فتح</button></div></div>'; }).join('');
    if (!p) { p = box('qfCalP'); p.setAttribute('role', 'alert'); p.addEventListener('click', function (e) { var b = e.target.closest('[data-p]'); if (!b) return; var k = b.getAttribute('data-p'), w = b.closest('[data-i]'), id = w && w.getAttribute('data-i'); if (k === 'mu') { lss('qfcSd', snd() ? 0 : 1); if (snd()) chime(); popup(); } else if (k === 'x') { Object.keys(SHOW).forEach(function (i) { pop(i, 1); }); popup(); } else if (k === 'op') { var o = by(id); pop(id); open(); SD = dk(o.at); CM = [+SD.slice(0, 4), +SD.slice(5, 7) - 1]; draw(); } else if (k === 'ok') act(b, id, 'ok'); else act(b, id, 'sn', Date.now() + k * 6e4); }); }
    dark(p); if (p.innerHTML !== h) p.innerHTML = h;
  }

  /* ---------- التشغيل ---------- */
  function reset() { Q.L = []; Q.ok = 0; SHOW = {}; clearTimeout(TM); clearTimeout(RT); ['qfCalB', 'qfCalF', 'qfCalM', 'qfCalP', 'qfCalN'].forEach(function (i) { var e = $(i); if (e) e.remove(); }); }
  function tick() { var t = tok(); if (t === TKN) { if (Q.ok && !d.hidden) place(); return; } TKN = t; reset(); if (t) setTimeout(function () { if (t === TKN) load(); }, 3500); }
  function start() {
    ['pointerdown', 'keydown', 'touchend'].forEach(function (v) { addEventListener(v, function () { if (Q.ok && (!AC || AC.state !== 'running')) ac(); }, true); });
    setInterval(tick, 2000); tick(); var tm = 0, mo = function () { if (!Q.ok) return; clearTimeout(tm); tm = setTimeout(place, 300); };
    new MutationObserver(mo).observe(d.body, { childList: true, subtree: true }); addEventListener('resize', mo); addEventListener('resize', function () { clearTimeout(tick.r); tick.r = setTimeout(draw, 200); });
    d.addEventListener('visibilitychange', function () { if (!d.hidden && Q.ok && Date.now() - Q.at > 9e5) load(); });
    d.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; var m = QM(); if (!m) return; e.stopPropagation(); var o = m.querySelector('.ov'); if (o) o.remove(); else close(); }, true);
  }
  Q.open = open; Q.load = load; if (d.body) start(); else d.addEventListener('DOMContentLoaded', start);
})();
