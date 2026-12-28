/* قيد فريد – مزايا المدارس لبقية البرامج (qfmore v1). ملف واحد يحمّله glass.js، في المتصفح فقط: لا يطلب من الخادم شيئًا ولا يسجل شيئًا.
   1) مركز التقارير  2) كعوب ملفات القيود  3) إغلاق الجلسة بعد ساعة بلا استخدام  4) مفتاح Enter يشغّل زر «عرض».
   برنامج المدارس لديه هذه المزايا، فلا يعمل فيه. الرجوع: window.QFMORE_ON = 0 */
(function () {
  if (window.QFMORE || window.QFMORE_ON === 0) return; if (typeof window.ntTick === 'function') return;
  var d = document, Q = window.QFMORE = { v: 1, idle: 60, warn: 2, L: {} }, TKN = '', M = 0, WR = 0, K = 'qfm_act';
  function E(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function tok() { var t = '', l = d.getElementById('login'); try { t = TK; } catch (e) { } if (!t) try { t = TOKEN; } catch (e) { } if (!t) try { t = T; } catch (e) { } if (l && !l.classList.contains('hide') && l.offsetParent) t = ''; return typeof t === 'string' ? t : ''; }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k) || ''; localStorage.setItem(k, v); } catch (e) { } return ''; }
  function sh() { var h = d.getElementById('qfMo'); return h && h.shadowRoot; }
  function nz(s) { return String(s || '').replace(/[\u064b-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').toLowerCase(); }

  /* ---------- 4) مفتاح Enter ---------- */
  if (!window.QF_ENT354) {
    window.QF_ENT354 = 1; var RX = /^\s*(🔎\s*)?(عرض|اعرض|اعرض التقرير|عرض التقرير)\s*$/, SK = { button: 1, submit: 1, reset: 1, checkbox: 1, radio: 1, file: 1, color: 1, range: 1, image: 1 };
    var pick = function (x) { var L = x ? [].filter.call(x.querySelectorAll('button'), function (b) { return !b.disabled && b.getClientRects().length && RX.test(b.textContent || ''); }) : []; return L.length === 1 ? L[0] : null; };
    d.addEventListener('keydown', function (e) {
      var t = e.target; if (e.key !== 'Enter' || e.defaultPrevented || e.isComposing || e.shiftKey || e.ctrlKey || e.altKey || e.metaKey || !t || !/^(INPUT|SELECT)$/.test(t.tagName || '') || SK[(t.type || 'text').toLowerCase()] || t.onkeydown) return;
      var b = pick(t.closest('.bar')), p = t.parentElement; for (var i = 0; i < 4 && p && !b; i++) { b = pick(p); p = p.parentElement; } if (b) { e.preventDefault(); setTimeout(function () { b.click(); }, 0); }
    });
  }

  /* ---------- 3) الجلسة ---------- */
  function use() { M = Date.now(); if (M - WR > 10000) { WR = M; ls(K, String(M)); } }
  ['pointerdown', 'keydown', 'wheel', 'touchstart', 'input'].forEach(function (n) { d.addEventListener(n, function (e) { if (!d.getElementById('qfMoW')) use(); }, { passive: true, capture: true }); });
  function warn(ms) {
    var w = d.getElementById('qfMoW'); if (ms == null) { if (w) w.remove(); return; }
    if (!w) { w = d.createElement('div'); w.id = 'qfMoW'; w.setAttribute('role', 'alertdialog'); w.setAttribute('aria-label', 'تنبيه إغلاق الجلسة'); w.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:rgba(12,14,36,.55);display:flex;align-items:center;justify-content:center;padding:18px;direction:rtl'; w.innerHTML = '<div style="background:#fff;color:#1b1e33;border-radius:18px;max-width:400px;width:100%;padding:22px;text-align:center;line-height:1.9;box-shadow:0 24px 60px -16px rgba(0,0,0,.5)"><b style="font-size:18px">هل ما زلت تعمل؟</b><p style="margin:6px 0 14px">ستُغلق الجلسة لعدم الاستخدام خلال <b id="qfMoS"></b></p><button type="button" id="qfMoG" style="font:inherit;font-weight:700;background:#2f3a8f;color:#fff;border:0;border-radius:12px;padding:10px 26px;cursor:pointer">متابعة العمل</button></div>'; d.body.appendChild(w); d.getElementById('qfMoG').onclick = function () { warn(); WR = 0; use(); }; d.getElementById('qfMoG').focus(); }
    var s = Math.max(0, Math.ceil(ms / 1000)); d.getElementById('qfMoS').textContent = s > 60 ? Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2) + ' دقيقة' : s + ' ثانية';
  }
  function leave() { warn(); close(); if (typeof window.out === 'function') return window.out(); var b = d.getElementById('outLink') || d.getElementById('out'); if (b) b.click(); }
  function sess() { if (window.QFApp) return; M = Math.max(M, Number(ls(K)) || 0); var l = Q.idle * 6e4 - (Date.now() - M); if (l <= 0) return leave(); if (l <= Q.warn * 6e4) warn(l); else warn(); }

  /* ---------- 1) مركز التقارير ---------- */
  var RP = /تقرير|تقارير|ميزان|قائمه (الدخل|المركز|التدفق)|المركز المالي|كشف|كشوف|دفتر|قيود|اقرار|ضريب|ارباح|ربحيه|تدفق|توقع|مقارن|موازن|اعمار|زكاه|القوائم الماليه|سجل/, NO = /مركز التقارير|يدويه|النشاط|ادخال|رفع|استيراد|التعديلات/;
  var GR = [['الضريبة والزكاة', /ضريب|اقرار|زكاه/], ['الموظفون والرواتب', /راتب|رواتب|موظف|حضور|مدرب/], ['الحسابات والقوائم المالية', /ميزان|قائمه|المركز المالي|قيود|دفتر|ارباح|ربح|حساب|القوائم|موازن/], ['النقدية والتحصيل', /تحصيل|بنك|نقد|تدفق|سيوله|سند|مدفوعات|قبض|صرف|اعمار/], ['تقارير أخرى', /./]];
  var SY = { 'ضريبه': 'اقرار vat', 'مصروف': 'ارباح دخل', 'ربح': 'دخل ارباح', 'خساره': 'دخل ارباح', 'ديون': 'متاخر اعمار كشف', 'متاخر': 'اعمار كشف', 'خزنه': 'نقد بنك سيوله', 'كاش': 'نقد سيوله', 'معاش': 'رواتب', 'مرتب': 'رواتب', 'استاذ': 'دفتر كشف حساب' };
  function nav() { return d.querySelector('#hyNv') || d.getElementById('nav'); }
  function lb(a) { var t = a.querySelector('.qnt,.nt'), s = (t || a).textContent; return s.replace(/[^\u0600-\u06ff\s()\/،.0-9A-Za-z-]/g, '').replace(/\s+/g, ' ').trim(); }
  function scan() { var n = nav(); if (!n) return []; [].forEach.call(n.querySelectorAll('a,button'), function (a) { var t = lb(a), z = nz(t); if (t && !/^qf/.test(a.id) && RP.test(z) && !NO.test(z)) Q.L[t] = 1; }); return Object.keys(Q.L); }
  function click(t) { var n = nav(), q = d.getElementById('nq'); if (q && q.value) { q.value = ''; if (typeof window.buildNav === 'function') window.buildNav(); } var a = n && [].filter.call(n.querySelectorAll('a,button'), function (x) { return !/^qf/.test(x.id) && lb(x) === t; })[0]; close(); if (a) a.click(); }
  function fav() { try { return JSON.parse(ls('qfm_fav') || '[]'); } catch (e) { return []; } }
  var CS = ':host{all:initial}*{box-sizing:border-box;font-family:inherit}#r{position:fixed;inset:0;z-index:9984;background:rgba(12,14,36,.5);display:flex;align-items:center;justify-content:center;padding:16px;direction:rtl;font-family:var(--f,Tahoma,sans-serif);font-size:15px;line-height:1.7;color:var(--tx);--bg:#fff;--b2:#f3f4fa;--tx:#1b1e33;--mu:#5b6178;--ln:#dfe2ee;--c:#2f3a8f}#r.dk{--bg:#171a2b;--b2:#22263c;--tx:#eef0fb;--mu:#a9b0cc;--ln:#343a57;--c:#6a76e6}#b{background:var(--bg);border-radius:18px;width:min(860px,100%);max-height:100%;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 24px 60px -16px rgba(0,0,0,.5)}.h{display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid var(--ln)}.h b{flex:1;font-size:18px}button{font:inherit;color:inherit;cursor:pointer;background:var(--bg);border:1px solid var(--ln);border-radius:11px;padding:7px 13px}button:focus-visible,input:focus-visible{outline:3px solid #f2b134;outline-offset:1px}.p{background:var(--c);color:#fff;border-color:transparent}.v{overflow:auto;padding:14px 16px;overscroll-behavior:contain}input{font:inherit;color:var(--tx);background:var(--bg);border:1px solid var(--ln);border-radius:11px;padding:9px 12px;width:100%;min-width:0}h4{margin:16px 0 8px;font-size:15px;color:var(--mu)}.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px}.i{display:flex;border:1px solid var(--ln);border-radius:12px;overflow:hidden;background:var(--b2)}.i button{border:0;background:none;border-radius:0}.i .n{flex:1;text-align:right;font-weight:600;padding:11px 13px}.i .s{color:var(--mu);font-size:18px;padding:4px 12px}.i .s.on{color:#d99a16}.m{color:var(--mu);font-size:13.5px}.sp{display:grid;grid-template-columns:44px 1fr 1fr 44px;gap:8px;align-items:center;margin-bottom:8px}.sp.dt{grid-template-columns:44px 1fr 1fr 1fr 1fr 44px}.sp input{text-align:center;padding:8px 6px}.er{color:#c0392b;font-size:13.5px}#r.dk .er{color:#ff9d92}.f{display:flex;gap:8px;flex-wrap:wrap;padding:12px 16px;border-top:1px solid var(--ln)}@media(max-width:640px){#r{padding:0;align-items:stretch}#b{border-radius:0;height:100%}.g{grid-template-columns:1fr}.sp.dt{grid-template-columns:30px 1fr 1fr 40px}.sp.dt .x{grid-row:2;grid-column:3}.sp.dt .x.a{grid-column:2}.sp.dt>button{grid-row:1;grid-column:4}}';
  function close() { var h = d.getElementById('qfMo'); if (h) h.remove(); }
  function box(t, body, foot) {
    var h = d.getElementById('qfMo'), R; if (!h) { h = d.createElement('div'); h.id = 'qfMo'; h.className = 'noprint'; h.style.setProperty('--f', getComputedStyle(d.body).fontFamily); h.attachShadow({ mode: 'open' }); d.body.appendChild(h); }
    R = h.shadowRoot; R.innerHTML = '<style>' + CS + '</style><div id="r" role="dialog" aria-modal="true" aria-label="' + t + '"' + (d.body.classList.contains('dark') || d.documentElement.classList.contains('dark') ? ' class="dk"' : '') + '><div id="b"><div class="h"><b>' + t + '</b><button type="button" id="x">إغلاق</button></div><div class="v" id="v">' + body + '</div>' + (foot ? '<div class="f">' + foot + '</div>' : '') + '</div></div>';
    R.getElementById('x').onclick = close; R.getElementById('r').onclick = function (e) { if (e.target === this) close(); }; return R;
  }
  function center() {
    var L = scan(), R = box('مركز التقارير', '<input id="q" type="search" placeholder="ابحث عن تقرير" aria-label="ابحث عن تقرير"><div id="l"></div>');
    function it(t) { var on = fav().indexOf(t) >= 0; return '<div class="i"><button type="button" class="n" data-t="' + E(t) + '">' + E(t) + '</button><button type="button" class="s' + (on ? ' on' : '') + '" data-f="' + E(t) + '" aria-pressed="' + on + '" aria-label="تثبيت ' + E(t) + ' في الأعلى" title="تثبيت في الأعلى">' + (on ? '★' : '☆') + '</button></div>'; }
    function draw() {
      var q = nz(R.getElementById('q').value).trim(), W = q.split(/\s+/).filter(Boolean), F = fav(), left = L.filter(function (t) { var z = nz(t); return W.every(function (w) { var a = w.replace(/^ال/, ''); return z.indexOf(a) >= 0 || (SY[a] || '').split(' ').some(function (s) { return s && z.indexOf(s) >= 0; }); }); }), o = '', X = {};
      function sec(n, a) { if (a.length) o += '<h4>' + n + '</h4><div class="g">' + a.map(it).join('') + '</div>'; }
      sec('المثبتة', left.filter(function (t) { return F.indexOf(t) >= 0 && (X[t] = 1); })); GR.forEach(function (g) { sec(g[0], left.filter(function (t) { return !X[t] && g[1].test(nz(t)) && (X[t] = 1); })); });
      if (!W.length || /كعب|كعوب|ملف/.test(q)) o += '<h4>طباعة</h4><div class="g"><div class="i"><button type="button" class="n" data-sp="1">كعوب ملفات القيود</button></div></div>';
      R.getElementById('l').innerHTML = o || '<p class="m">لا يوجد تقرير بهذا الاسم</p>';
    }
    R.getElementById('q').oninput = draw; draw(); if (innerWidth > 700) R.getElementById('q').focus();
    R.getElementById('l').onclick = function (e) { var b = e.target.closest('button'), t; if (!b) return; if (b.getAttribute('data-sp')) return spine(); if ((t = b.getAttribute('data-f')) !== null) { var F = fav(), i = F.indexOf(t); if (i < 0) F.push(t); else F.splice(i, 1); ls('qfm_fav', JSON.stringify(F)); return draw(); } if ((t = b.getAttribute('data-t')) !== null) click(t); };
  }

  /* ---------- 2) كعوب ملفات القيود ---------- */
  function co() { var L = ['coName', 'b_co', 'bClub'], i, e, t; for (i = 0; i < L.length; i++) if ((e = d.getElementById(L[i])) && (t = e.textContent.replace(/[^\u0600-\u06ffA-Za-z0-9\s().-]/g, '').replace(/\s+/g, ' ').trim())) return t; return ''; }
  function lgo() { try { return /^data:image/.test(LOGO) && LOGO.length > 200 ? LOGO : ''; } catch (e) { return ''; } }
  function spine() {
    var S; try { S = JSON.parse(ls('qfm_sp') || 'null'); } catch (e) { } if (!S || !S.L) S = { y: String(new Date().getFullYear()), L: [{ a: 1, b: 100, f: '', t: '' }] };
    var R = box('كعوب ملفات القيود', '<p class="m" style="margin:0 0 10px">اكتب من قيد وإلى قيد لكل ملف. تُطبع ثلاثة كعوب على ورقة A4، ومقاس الكعب 6.5 × 20 سم.</p><label>السنة المالية<input id="y" value="' + E(S.y) + '" style="max-width:180px;display:block;margin-bottom:12px"></label><div id="l"></div><button type="button" id="a">إضافة ملف</button><p class="er" id="e" role="alert"></p>', '<button type="button" class="p" id="p">طباعة أو حفظ PDF</button>' + (Q.own ? '' : '<button type="button" id="k">مركز التقارير</button>'));
    var $ = function (i) { return R.getElementById(i); };
    function rows() { $('l').innerHTML = '<div class="sp dt m"><span>الملف</span><span>من قيد</span><span>إلى قيد</span><span class="x a">أول تاريخ (اختياري)</span><span class="x">آخر تاريخ (اختياري)</span><span></span></div>' + S.L.map(function (l, i) { return '<div class="sp dt" data-i="' + i + '"><b>' + (i + 1) + '</b><input inputmode="numeric" data-k="a" aria-label="من قيد" value="' + E(l.a) + '"><input inputmode="numeric" data-k="b" aria-label="إلى قيد" value="' + E(l.b) + '"><input class="x a" type="date" data-k="f" aria-label="أول تاريخ" value="' + E(l.f) + '"><input class="x" type="date" data-k="t" aria-label="آخر تاريخ" value="' + E(l.t) + '"><button type="button" data-x="' + i + '" aria-label="حذف الملف ' + (i + 1) + '" style="padding:6px">✕</button></div>'; }).join(''); }
    rows(); $('l').oninput = function (e) { var k = e.target.getAttribute('data-k'); if (k) S.L[+e.target.parentNode.getAttribute('data-i')][k] = e.target.value; }; $('l').onclick = function (e) { var x = e.target.getAttribute('data-x'); if (x !== null && S.L.length > 1) { S.L.splice(+x, 1); rows(); } };
    $('y').oninput = function () { S.y = this.value; }; $('a').onclick = function () { var b = Number(S.L[S.L.length - 1].b) || 0; S.L.push({ a: b + 1, b: b + 100, f: '', t: '' }); rows(); }; if ($('k')) $('k').onclick = center;
    $('p').onclick = function () {
      var er = ''; S.L.forEach(function (l, i) { var a = Number(l.a), b = Number(l.b); if (!er) er = !(a > 0) || !(b > 0) || a % 1 || b % 1 ? 'الملف ' + (i + 1) + ': اكتب أرقامًا صحيحة' : b < a ? 'الملف ' + (i + 1) + ': «إلى» أقل من «من»' : S.L.some(function (o, j) { return j < i && Number(o.a) <= b && Number(o.b) >= a; }) ? 'الملف ' + (i + 1) + ': أرقامه مكررة في ملف قبله' : ''; }); $('e').textContent = er; if (er) return; ls('qfm_sp', JSON.stringify(S)); prt(html(S));
    };
  }
  function html(S) {
    var L = S.L, n = co(), g = lgo(), h = '', dm = function (x) { return x ? '<u>' + x.split('-').reverse().join('/') + '</u>' : ''; };
    function lab(l, i) { var z = function (v) { return Math.min(44, 150 / String(v).length); }; return '<div class="lb"><div class="fr"></div><div class="tp">' + (g ? '<img src="' + g + '" alt="">' : '') + '<b>' + E(n) + '</b></div><h1>قيود يومية</h1><div class="nu"><i>من</i><strong style="font-size:' + z(l.a) + 'pt">' + E(l.a) + '</strong><i>إلى</i><strong style="font-size:' + z(l.b) + 'pt">' + E(l.b) + '</strong></div><div class="dt">' + (l.f || l.t ? dm(l.f) + (l.f && l.t ? ' – ' : '') + dm(l.t) : '') + '</div><div class="ft">ملف ' + (i + 1) + '<br><u>' + E(S.y) + '</u></div></div>'; }
    for (var i = 0; i < L.length; i += 3) h += '<div class="pg"><div class="rw">' + L.slice(i, i + 3).map(function (l, j) { return lab(l, i + j); }).join('') + '</div><p>قص على الخط المتقطع. اطبع بالحجم الفعلي 100% دون «ملاءمة الصفحة».</p></div>';
    return '<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>كعوب ملفات القيود ' + E(S.y) + '</title><style>@page{size:A4 portrait;margin:0}*{box-sizing:border-box}html,body{margin:0;background:#fff;color:#1f2559;-webkit-print-color-adjust:exact;print-color-adjust:exact;font-family:' + E(getComputedStyle(d.body).fontFamily).replace(/&quot;/g, "'") + ',Tahoma,sans-serif}.pg{width:210mm;height:290mm;padding:18mm 7.5mm 0;break-after:page;overflow:hidden}.pg:last-child{break-after:auto}.rw{display:flex;width:fit-content}.lb{position:relative;width:65mm;height:200mm;outline:.2mm dashed #888;text-align:center;overflow:hidden}.fr{position:absolute;inset:2mm;border:.5mm solid #cfc8e6;border-radius:3mm}.tp{position:absolute;top:8mm;left:5mm;right:5mm;height:42mm;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2mm}.tp img{max-width:42mm;max-height:26mm;object-fit:contain}.tp b{font-size:12pt;line-height:1.5}h1{position:absolute;top:53mm;left:0;right:0;margin:0;font-size:19pt}.nu{position:absolute;top:70mm;left:0;right:0}.nu i{display:block;font-style:normal;font-size:12pt;color:#6b4a9a;margin-top:3mm}.nu strong{display:block;line-height:1.15;direction:ltr}.dt{position:absolute;top:138mm;left:0;right:0;font-size:9.5pt;color:#444a70}.ft{position:absolute;left:2mm;right:2mm;bottom:2mm;padding:7mm 0 8mm;background:#efeaf7;border-radius:0 0 3mm 3mm;font-size:15pt;font-weight:700;line-height:1.7}u{text-decoration:none;direction:ltr;unicode-bidi:isolate}p{font-size:9pt;color:#555;text-align:center;margin:8mm 0 0}</style></head><body>' + h + '</body></html>';
  }
  function prt(h) { Q.last = h; var f = d.createElement('iframe'); f.style.cssText = 'position:fixed;width:0;height:0;border:0;left:-99px'; f.title = 'طباعة'; d.body.appendChild(f); var x = f.contentDocument; x.open(); x.write(h); x.close(); setTimeout(function () { try { f.contentWindow.focus(); f.contentWindow.print(); } catch (e) { } setTimeout(function () { f.remove(); }, 60000); }, 500); }

  /* ---------- بند القائمة الجانبية: نسخة من بند «الرئيسية» فيأخذ شكل كل برنامج ---------- */
  var IC = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19V5a2 2 0 0 1 2-2h9l5 5v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/><path d="M14 3v6h6M8 17v-3M12 17v-6M16 17v-2"/></svg>';
  /* برنامج لديه شاشة «كل التقارير» (المقاصف والسياحة) يأخذ بند الكعوب وحده */
  function own() { var n = nav(); return !!n && [].some.call(n.querySelectorAll('a'), function (a) { return a.id !== 'qfMoN' && /^(كل التقارير|مركز التقارير)$/.test(lb(a)); }); }
  function menu() {
    var n = nav(), x = d.getElementById('qfMoN'), q = d.getElementById('nq'), s = q && q.value.trim(), w = window.innerWidth; if (!n) return; if (s && 'مركز التقارير كعوب ملفات القيود'.indexOf(s) < 0) { if (x) x.remove(); return; } if (x && n.contains(x)) return paint(x, n); if (x) x.remove();
    Q.own = own(); if (!Q.own && scan().length < 2) return; var NM = Q.own ? 'كعوب ملفات القيود' : 'مركز التقارير';
    var h = n.querySelector('[data-go="home"],#n_home,[data-k="home"],[data-v="home"]') || n.querySelector('a,button'); if (!h) return; var c = h.cloneNode(true); ['data-go', 'onclick', 'data-k', 'data-v', 'aria-current', 'data-a'].forEach(function (t) { c.removeAttribute(t); }); c.id = 'qfMoN'; c.classList.remove('on', 'y-on'); c.style.display = ''; c.title = Q.own ? 'طباعة كعوب ملفات القيود' : 'كل التقارير في شاشة واحدة';
    [].forEach.call(c.querySelectorAll('em,.gnew,.mv,.qxApB'), function (e) { e.remove(); }); var i = c.querySelector('.ni,.ei'), v = c.querySelector('svg'), t = c.querySelector('.qnt,.nt'); if (i) i.innerHTML = IC; else if (v) v.outerHTML = IC;
    if (t) t.textContent = NM; else { [].slice.call(c.childNodes).forEach(function (e) { if (e.nodeType === 3) e.remove(); }); c.appendChild(d.createTextNode(NM)); }
    if (c.tagName === 'A') { c.setAttribute('role', 'button'); c.tabIndex = 0; c.onkeydown = function (e) { if (e.key === 'Enter') c.click(); }; }
    c.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); var g = d.getElementById('side'); if (g && innerWidth < 900) g.classList.remove('open'); if (Q.own) spine(); else center(); });
    var k = d.getElementById('qfCalN'); if (k && k.parentNode === h.parentNode) k.after(c); else h.after(c); paint(c, n);
  }
  function paint(c, n) {
    var i = c.querySelector('.ni'); if (!i || !c.offsetParent) return; var y = [].filter.call(n.querySelectorAll('a .ni'), function (e) { var a = e.closest('a'); return !/^qf/.test(a.id) && !a.classList.contains('on') && e.offsetParent; })[0]; if (!y) return;
    var a = getComputedStyle(y.closest('a')).color, l = c.querySelector('.qnt,.nt'), v = y.querySelector('svg'), b = getComputedStyle(y).backgroundImage, z = v && getComputedStyle(v).backgroundImage !== 'none' ? v : y, w = Math.round(z.getBoundingClientRect().width), k = a + b.length + w; if (i.qk === k) return; i.qk = k;
    function st(e, o) { for (var p in o) e.style.setProperty(p, o[p], 'important'); } st(c, { color: a }); if (l) st(l, { color: a }); if (b === 'none' && z === y) return st(i, { color: a });
    st(i, { color: '#fff', background: 'linear-gradient(145deg,#f59e0b,#b45309)', width: w + 'px', height: w + 'px', 'border-radius': Math.round(w * .3) + 'px', display: 'inline-grid', 'place-items': 'center', flex: '0 0 auto' }); var q = i.querySelector('svg'); if (q) st(q, { width: Math.round(w * .6) + 'px', height: Math.round(w * .6) + 'px', stroke: '#fff', background: 'none' });
  }
  function tick() { var t = tok(); if (t !== TKN) { TKN = t; Q.L = {}; close(); warn(); if (t) { M = Date.now(); WR = 0; use(); } return; } if (!t) return; sess(); menu(); }
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); }); Q.open = center; Q.spine = spine; Q.tick = tick; setInterval(tick, 1000); tick();
})();
