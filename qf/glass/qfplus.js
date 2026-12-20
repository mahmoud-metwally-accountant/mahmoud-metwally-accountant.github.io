/* قيد فريد: شريط القيادة + ترتيب الرئيسية + الإشعارات الجانبية زي نسخة المدارس (QFP) */
(function () {
  if (window.QFP || window.IM14 || document.getElementById('qxCR') || typeof window.go !== 'function') return;
  var QP = window.QFP = { al: [], ok: false };
  function on() { return document.body.classList.contains('qfg'); }
  function cur() { try { return CUR; } catch (e) { return ''; } }
  function logged() {
    try { if (typeof TOKEN !== 'undefined') return !!TOKEN; } catch (e) {}
    try { if (typeof T !== 'undefined') return !!T; } catch (e) {}
    return true;
  }
  function e2(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function uid() { var n = document.getElementById('uName'), c = document.getElementById('bClub') || document.getElementById('coName'); return ((n && n.textContent.trim()) || 'u') + '|' + ((c && c.textContent.trim()) || document.title || ''); }
  function fam() { return document.getElementById('ntB') ? 'g' : 'c'; }
  function bellEl() { return document.getElementById('ntB') || document.querySelector('#top [title="التنبيهات"]'); }
  function openBell() { if (typeof window.ntOpen === 'function') window.ntOpen(); else if (typeof window.bell === 'function') window.bell(); }

  /* ---------- مصدر التنبيهات ---------- */
  function setAl(list) {
    QP.al = (list || []).filter(Boolean).map(function (x) { return typeof x === 'string' ? { t: x } : x; });
    QP.ok = true; strip(); toasts(QP.al);
  }
  function loadGulf() {
    if (typeof window.call !== 'function' || typeof window.lvl !== 'function') return;
    Promise.all([lvl('workers') >= 1 ? call('dashboard').catch(function () { return null; }) : Promise.resolve(null), lvl('tour') >= 1 ? call('tourAlerts', {}).catch(function () { return null; }) : Promise.resolve(null)]).then(function (r) {
      var w = r[0], a = r[1], it = [];
      if (w && w.stalled && w.stalled.length) it.push({ t: '⏸️ ' + w.stalled.length + ' عامل واقف أكتر من ' + w.stop + ' يوم', g: 'home' });
      if (w && w.pass && w.pass.length) it.push({ t: '🛂 ' + w.pass.length + ' جواز عامل قرّب ينتهي', g: 'home' });
      if (w && w.openOrders && w.openOrders.length) it.push({ t: '📋 ' + w.openOrders.length + ' طلب مفتوح', g: 'ent:orders' });
      if (a && a.trips && a.trips.length) it.push({ t: '🛫 ' + a.trips.length + ' حجز مسافر خلال ' + a.days + ' يوم', g: 'talerts' });
      if (a && a.pass && a.pass.length) it.push({ t: '🛂 ' + a.pass.length + ' جواز مسافر محتاج متابعة', g: 'talerts' });
      if (a && a.debts && a.debts.length) it.push({ t: '💳 ' + a.debts.length + ' حجز عليه مديونية مستحقة', g: 'talerts' });
      setAl(it);
    });
  }
  function loadClub() {
    if (typeof window.gs !== 'function' || typeof window.alerts !== 'function') return setAl([]);
    var fn = 'dash'; try { var m = String(window.bellN || '').match(/gs\('(\w+)'/); if (m) fn = m[1]; } catch (e) {}
    try { if (ROLE === 'trainer' || (PERM && ROLE !== 'admin' && !(PERM.reports > 0))) return setAl([]); } catch (e) {}
    gs(fn, [], function (d) { try { setAl(alerts(d)); } catch (e) { setAl([]); } });
  }
  var bn = document.getElementById('bn');
  if (bn) new MutationObserver(function () { try { if (typeof AL !== 'undefined' && Array.isArray(AL)) setAl(AL.slice()); } catch (e) {} }).observe(bn, { childList: true, characterData: true, subtree: true });

  /* ---------- الإشعارات الجانبية ---------- */
  var busy = false;
  function sk() { return 'qfp_ts:' + uid(); }
  function seen() { var d = new Date().toDateString(); try { var o = JSON.parse(localStorage.getItem(sk()) || '{}'); return o && o.d === d ? o : { d: d, k: [] }; } catch (e) { return { d: d, k: [] }; } }
  function wrap() { var w = document.getElementById('qfTs'); if (!w) { w = document.createElement('div'); w.id = 'qfTs'; w.setAttribute('aria-live', 'polite'); document.body.appendChild(w); } return w; }
  function fly(el) {
    var b = bellEl(); if (!el.isConnected) return;
    if (b && b.offsetParent) {
      var r = el.getBoundingClientRect(), t = b.getBoundingClientRect();
      el.style.transition = 'transform .55s cubic-bezier(.5,0,.75,0),opacity .55s';
      el.style.transform = 'translate(' + (t.left + t.width / 2 - r.left - r.width / 2) + 'px,' + (t.top + t.height / 2 - r.top - r.height / 2) + 'px) scale(.08)';
      el.style.opacity = '0';
      setTimeout(function () { b.classList.add('qfRing'); setTimeout(function () { b.classList.remove('qfRing'); }, 700); }, 450);
    } else { el.style.opacity = '0'; }
    setTimeout(function () { el.remove(); }, 600);
  }
  function card(html, click) {
    var w = wrap(), el = document.createElement('div'); el.className = 'qfT'; el.innerHTML = html;
    el.onclick = function (ev) { if (ev.target.closest('.x')) { fly(el); return; } el.remove(); click(); };
    w.appendChild(el); requestAnimationFrame(function () { el.classList.add('on'); }); return el;
  }
  function toasts(list) {
    if (busy || !on() || !logged() || !list.length) return;
    var st = seen(), nw = list.filter(function (x) { return st.k.indexOf(x.t) < 0; });
    list.forEach(function (x) { if (st.k.indexOf(x.t) < 0) st.k.push(x.t); });
    try { localStorage.setItem(sk(), JSON.stringify(st)); } catch (e) {}
    if (!nw.length) return;
    busy = true; setTimeout(function () { busy = false; }, 4000);
    var ph = innerWidth <= 820, mx = ph ? 1 : 3, sh = nw.slice(0, mx), more = nw.length - mx;
    sh.forEach(function (x, i) {
      setTimeout(function () {
        var m = String(x.t).match(/^[^\u0600-\u06FFa-zA-Z0-9\s]+/), ic = m ? m[0] : '🔔', tx = String(x.t).replace(/^[^\u0600-\u06FFa-zA-Z0-9]+/, '');
        var el = card('<span class="ic">' + ic + '</span><div class="tx"><small>تنبيه جديد</small><b>' + e2(tx) + '</b></div><button class="x" title="إغلاق">×</button>', function () { if (x.g) window.go(x.g); else openBell(); });
        setTimeout(function () { fly(el); }, (ph ? 4500 : 7000) + i * 900);
      }, i * 450);
    });
    if (more > 0) setTimeout(function () { var el = card('<span class="ic">🔔</span><div class="tx"><b>و' + more + ' تنبيهات تانية في الجرس</b></div>', openBell); setTimeout(function () { fly(el); }, (ph ? 5000 : 7500) + sh.length * 900); }, sh.length * 450);
  }

  /* ---------- شريط القيادة أعلى الرئيسية ---------- */
  function prog() {
    var day = new Date().toISOString().slice(0, 10), K = 'qfp_prog:' + uid(), st = {};
    try { st = JSON.parse(localStorage.getItem(K) || '{}') || {}; } catch (e) { st = {}; }
    if (st.d !== day) st = { d: day, s: {} };
    var now = {}; QP.al.forEach(function (x) { now[x.t] = 1; st.s[x.t] = 1; });
    try { localStorage.setItem(K, JSON.stringify(st)); } catch (e) {}
    var all = Object.keys(st.s), done = all.filter(function (k) { return !now[k]; });
    return { n: all.length, d: done.length };
  }
  function strip() {
    var v = document.getElementById('view'); if (!v || !on() || !logged() || cur() !== 'home') return;
    var old = document.getElementById('qfCR'); if (old) old.remove();
    if (!QP.ok || !v.children.length || /جاري التحميل/.test(v.textContent.slice(0, 40))) return;
    var n = QP.al.length, P = prog(), pp = P.n ? Math.round(P.d / P.n * 100) : 100, d = document.createElement('section'); d.id = 'qfCR';
    d.innerHTML = '<div class="qc-pills">' + (n ? '<button class="qc-pill warn" data-a="bell">🔔 ' + (n === 1 ? 'بند واحد ينتظر قرارك' : n === 2 ? 'بندين مستنيين قرارك' : n + ' بنود تنتظر قرارك') + '</button>' : '<span class="qc-pill ok">✅ مفيش حاجة مستنياك دلوقتي</span>') +
      '<button class="qc-pill" data-a="ord">⇅ تعديل الواجهة</button></div>' +
      '<div class="qc-prog"><div class="t"><b>' + (P.n && P.d === P.n ? 'خلّصت كل المطلوب منك النهارده 🎉' : 'إنجازك النهارده') + '</b><span>' + (P.n ? 'خلّصت ' + P.d + ' من ' + P.n + ' بنود' : 'مفيش بنود مطلوبة منك النهارده') + '</span></div><div class="qc-pb"><b style="width:' + pp + '%"></b></div></div>';
    d.onclick = function (e) { var b = e.target.closest('[data-a]'); if (!b) return; if (b.getAttribute('data-a') === 'bell') openBell(); else ordEdit(); };
    v.insertBefore(d, v.firstChild);
  }

  /* ---------- ترتيب بطاقات الرئيسية ---------- */
  function ok() { return 'qfp_ord:' + fam() + ':' + uid(); }
  function cards() { var v = document.getElementById('view'); return v ? [].filter.call(v.children, function (c) { return c.id !== 'qfCR' && !c.classList.contains('qfOb') && c.tagName !== 'SCRIPT' && c.tagName !== 'STYLE' && c.offsetHeight > 0; }) : []; }
  function ck(c, i) { var h = c.querySelector('h2,h3,h4,.ct,b'); var t = (h ? h.textContent : c.className || c.tagName).replace(/[\d\u0660-\u0669.,%]+/g, '').replace(/\s+/g, ' ').trim().slice(0, 40); return t + '#' + (c.className || '').split(' ')[0]; }
  function keys(cs) { var seen = {}; return cs.map(function (c, i) { var k = ck(c, i); seen[k] = (seen[k] || 0) + 1; return seen[k] > 1 ? k + '~' + seen[k] : k; }); }
  var applying = false;
  function apply() {
    if (applying || cur() !== 'home') return; var sv; try { sv = JSON.parse(localStorage.getItem(ok()) || 'null'); } catch (e) { sv = null; }
    if (!sv || !sv.length) return; var cs = cards(), ks = keys(cs), v = document.getElementById('view'); if (cs.length < 2) return;
    var m = {}; ks.forEach(function (k, i) { m[k] = cs[i]; });
    var seq = sv.filter(function (k) { return m[k]; }).map(function (k) { return m[k]; }); cs.forEach(function (c) { if (seq.indexOf(c) < 0) seq.push(c); });
    if (seq.every(function (c, i) { return c === cs[i]; })) return;
    applying = true; seq.forEach(function (c) { v.appendChild(c); }); applying = false;
  }
  function ordEdit() {
    if (document.getElementById('qfOrdF')) return; var v = document.getElementById('view'); if (!v) return;
    var orig = cards(); v.classList.add('qfOrdOn');
    function bars() {
      [].forEach.call(v.querySelectorAll('.qfOb'), function (b) { b.remove(); });
      var cs = cards(); cs.forEach(function (c, i) {
        var b = document.createElement('div'); b.className = 'qfOb'; var h = c.querySelector('h2,h3,h4,.ct'), lb = (h ? h.textContent : c.textContent || '').replace(/[\d\u0660-\u0669.,%]+/g, '').replace(/\s+/g, ' ').trim().slice(0, 34);
        b.innerHTML = '<b>' + e2(lb || 'بطاقة ' + (i + 1)) + '</b><button type="button" data-m="-1"' + (i ? '' : ' disabled') + '>▲</button><button type="button" data-m="1"' + (i < cs.length - 1 ? '' : ' disabled') + '>▼</button>';
        b.onclick = function (e) { var x = e.target.closest('[data-m]'); if (!x) return; e.stopPropagation(); var all = cards(), j = all.indexOf(c), to = j + (+x.getAttribute('data-m')); if (to < 0 || to >= all.length) return; if (to < j) v.insertBefore(c, all[to]); else v.insertBefore(all[to], c); bars(); };
        v.insertBefore(b, c);
      });
    }
    bars();
    var f = document.createElement('div'); f.id = 'qfOrdF';
    f.innerHTML = '<span>⇅ رتّب بطاقات الرئيسية بالأسهم</span><button class="b2" data-o="reset">الترتيب الأصلي</button><button class="b2" data-o="no">إلغاء</button><button class="b2 p" data-o="yes">حفظ</button>';
    document.body.appendChild(f);
    function end() { [].forEach.call(v.querySelectorAll('.qfOb'), function (b) { b.remove(); }); v.classList.remove('qfOrdOn'); f.remove(); }
    f.onclick = function (e) {
      var b = e.target.closest('[data-o]'); if (!b) return; var o = b.getAttribute('data-o');
      if (o === 'yes') { var cs = cards(); [].forEach.call(v.querySelectorAll('.qfOb'), function (x) { x.remove(); }); try { localStorage.setItem(ok(), JSON.stringify(keys(cs))); } catch (x) {} end(); }
      else if (o === 'no') { end(); orig.forEach(function (c) { if (c.isConnected) v.appendChild(c); }); }
      else { try { localStorage.removeItem(ok()); } catch (x) {} end(); window.go('home'); }
    };
  }
  QP.ordEdit = ordEdit;

  /* ---------- التشغيل ---------- */
  var v0 = document.getElementById('view'), tm = 0;
  if (v0) new MutationObserver(function () { if (applying || document.getElementById('qfOrdF')) return; clearTimeout(tm); tm = setTimeout(function () { if (cur() === 'home') { apply(); if (!document.getElementById('qfCR')) strip(); } }, 250); }).observe(v0, { childList: true });
  var _g = window.go, loaded = false;
  window.go = function () { var r = _g.apply(this, arguments); if (logged() && !loaded) { loaded = true; setTimeout(fam() === 'g' ? loadGulf : loadClub, 1500); } if (!logged()) loaded = false; return r; };

  try { if (logged() && cur()) { loaded = true; setTimeout(fam() === 'g' ? loadGulf : loadClub, 1200); } } catch (e) {}
  var st = document.createElement('style');
  st.textContent = '#qfTs{position:fixed;left:18px;bottom:18px;z-index:9400;display:flex;flex-direction:column;gap:10px;width:340px;max-width:calc(100vw - 24px);pointer-events:none}' +
    '.qfT{pointer-events:auto;display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:18px;background:rgba(255,255,255,.92);color:#1d2140;border:1px solid rgba(0,0,0,.06);box-shadow:0 18px 44px -12px rgba(20,20,60,.35);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);cursor:pointer;opacity:0;transform:translateX(-24px);transition:opacity .3s,transform .35s cubic-bezier(.2,.8,.2,1)}' +
    '.qfT.on{opacity:1;transform:none}body.dark .qfT{background:rgba(28,32,52,.94);color:#e8ecf4}.qfT .ic{width:38px;height:38px;flex:none;border-radius:12px;display:grid;place-items:center;font-size:19px;background:color-mix(in srgb,var(--qa,var(--p)) 14%,transparent)}' +
    '.qfT .tx{flex:1;min-width:0}.qfT small{display:block;font-size:11.5px;opacity:.7}.qfT b{display:block;font-size:13.5px;line-height:1.5}.qfT .x{border:0;background:none;font-size:20px;line-height:1;cursor:pointer;color:inherit;opacity:.5}' +
    '.qfRing{animation:qfRing .7s}@keyframes qfRing{0%,100%{transform:rotate(0)}20%{transform:rotate(-14deg)}40%{transform:rotate(12deg)}60%{transform:rotate(-8deg)}80%{transform:rotate(5deg)}}' +
    '#qfCR{display:flex;flex-direction:column;gap:12px;margin-bottom:16px;padding:14px 16px;border-radius:20px;background:var(--qcard,var(--c,#fff));border:1px solid var(--qline,rgba(0,0,0,.06));box-shadow:var(--qsh,0 6px 20px -12px rgba(0,0,0,.2))}' +
    '#qfCR .qc-pills{display:flex;flex-wrap:wrap;gap:8px}#qfCR .qc-pill{display:inline-flex;align-items:center;gap:6px;padding:7px 13px;border-radius:999px;font:inherit;font-size:13px;font-weight:700;border:1px solid var(--qline,rgba(0,0,0,.08));background:color-mix(in srgb,var(--qa,var(--p)) 7%,transparent);color:inherit;cursor:pointer}' +
    '#qfCR .qc-pill.warn{background:color-mix(in srgb,#f0a020 16%,transparent);border-color:color-mix(in srgb,#f0a020 40%,transparent)}#qfCR .qc-pill.ok{background:color-mix(in srgb,#1fa57e 14%,transparent);cursor:default}' +
    '#qfCR .qc-prog .t{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;font-size:13px;margin-bottom:7px}#qfCR .qc-prog .t span{opacity:.75}#qfCR .qc-pb{height:9px;border-radius:9px;background:color-mix(in srgb,var(--qa,var(--p)) 12%,transparent);overflow:hidden}#qfCR .qc-pb b{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,var(--qa,var(--p)),var(--qb,var(--p2,var(--p))));transition:width .6s}' +
    '#qfCR{display:none}body.qfg #qfCR{display:flex}' +
    '.qfOrdOn>*:not(#qfCR):not(.qfOb){outline:2px dashed color-mix(in srgb,var(--qa,var(--p)) 45%,transparent);outline-offset:3px}#view .qfOb{display:flex;align-items:center;gap:6px;margin:14px 0 6px;padding:4px 6px 4px 12px;border-radius:12px;background:color-mix(in srgb,var(--qa,var(--p)) 12%,transparent);font-size:12.5px;width:fit-content;max-width:100%;box-shadow:none;border:0}.qfOb b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.qfOb button{border:1px solid var(--qline,rgba(0,0,0,.1));background:var(--c,#fff);border-radius:9px;width:32px;height:30px;cursor:pointer;font:inherit}.qfOb button:disabled{opacity:.3;cursor:default}' +
    '#qfOrdF{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);z-index:9000;display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:18px;background:#171a36;color:#fff;box-shadow:0 14px 40px rgba(0,0,0,.45);max-width:calc(100vw - 24px);font-size:14px;flex-wrap:wrap;justify-content:center}#qfOrdF .b2{font:inherit;font-weight:700;padding:7px 14px;border-radius:12px;cursor:pointer;background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.22)}#qfOrdF .b2.p{background:linear-gradient(135deg,var(--qa,var(--p)),var(--qb,var(--p2,var(--p))));border-color:transparent;padding:7px 20px}' +
    '@media(max-width:820px){#qfTs{left:12px;right:12px;bottom:calc(90px + env(safe-area-inset-bottom));width:auto}#qfOrdF{bottom:calc(86px + env(safe-area-inset-bottom))}}';
  document.head.appendChild(st);
})();
