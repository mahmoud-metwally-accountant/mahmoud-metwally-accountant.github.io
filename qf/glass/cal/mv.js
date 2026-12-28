/* حركة شاشات «متابعة»: لكل شكل حركته، وتستجيب للّمس والفأرة.
   كل ما يتحرك باستمرار يتحرك بـ transform أو opacity وحدهما، فلا يُعاد رسم الشاشة. تتوقف الحركة إذا أُغلقت «متابعة»،
   وتخفّ وحدها على الجهاز البطيء، ويمكن إيقافها من «الشكل». لا يحفظ هذا الملف شيئًا إلا بسحب موعد على الساعة (Q.u.time). */
(function () {
  var Q = window.QFCAL; if (!Q || Q.move || !Element.prototype.animate) return;
  var d = document, st = null, old = null, T = [], M = null, EO = 'cubic-bezier(.2,.8,.25,1)', SP = 'cubic-bezier(.3,1.5,.5,1)', lite = 0;
  function qs(r, s) { return r.querySelector(s); } function qa(r, s) { return [].slice.call(r.querySelectorAll(s)); }
  function A(e, k, ms, o) { if (!e) return { finished: Promise.resolve(), cancel: function () { } }; o = o || {}; o.duration = ms; if (!o.easing) o.easing = EO; if (!o.fill) o.fill = 'backwards'; return e.animate(k, o); }
  function el(p, c, h, s) { var e = d.createElement('i'); e.className = c; e.setAttribute('aria-hidden', 'true'); if (h) e.innerHTML = h; if (s) e.style.cssText = s; p.appendChild(e); return e; }
  function rel(e, p) { var a = e.getBoundingClientRect(), b = p.getBoundingClientRect(); return [a.left + a.width / 2 - b.left, a.top + a.height / 2 - b.top, a.width, a.height]; }
  function later(f, ms) { var i = setTimeout(function () { if (M && M.isConnected && M.classList.contains('mo')) f(); }, ms); T.push(i); return i; }
  function ripple(p, x, y, c) { var e = el(p, 'rpl', '', 'left:' + x + 'px;top:' + y + 'px;border-color:' + (c || '#fff')); A(e, [{ transform: 'scale(.2)', opacity: .9 }, { transform: 'scale(1)', opacity: 0 }], 750, { fill: 'both' }).onfinish = function () { e.remove(); }; }
  function pop(L, step, y) { L.slice(0, 14).forEach(function (e, i) { A(e, [{ opacity: 0, transform: 'translateY(' + (y || 18) + 'px) scale(.97)' }, { opacity: 1, transform: 'none' }], 430, { delay: i * (step || 60) }); }); }

  var CSS = '.mo button{transition:transform .16s}.mo .bt:active,.mo .hb:active,.mo .vw button:active{transform:scale(.94)}.rpl{position:absolute;width:120px;height:120px;margin:-60px;border-radius:50%;border:3px solid #fff;pointer-events:none;z-index:3}.cft{position:absolute;pointer-events:none;z-index:6;width:9px;height:13px;border-radius:2px}.drt{position:absolute;z-index:4;transform:translate(-50%,-100%);background:#14182f;color:#fff;font:700 14px/1.4 inherit;font-family:inherit;border-radius:10px;padding:5px 12px;white-space:nowrap;pointer-events:none;font-style:normal}' +
    '.mo .bgl i,.mo .bgl .cl,.mo .bgl .l1,.mo .bgl .l2,.mo .bo,.mo .pm,.mo .pln,.gl{will-change:transform}' +
    /* ١ */
    '#qcM.mo .bd{overflow-x:hidden}.mo .dial{overflow:hidden}.dial{touch-action:pan-y}.pg{transform-box:fill-box;transform-origin:center;transition:transform .2s}.mo .pg[data-dr]{cursor:grab;touch-action:none}.mo .pg.hv{transform:scale(1.22)}.mo.k1 .it{transition:transform .2s,box-shadow .2s}.mo.k1 .it.hv{transform:translateX(-6px);box-shadow:0 0 0 2px var(--n)}.sec0{position:absolute;top:0;right:0;bottom:0;left:0;pointer-events:none;animation:sp 60s linear infinite}.sec0:before{content:"";position:absolute;left:50%;top:23.6%;width:9px;height:9px;margin:-4.5px;border-radius:50%;background:#d64a22}.now0{position:absolute;width:38px;height:38px;margin:-19px;border-radius:50%;background:rgba(255,255,255,.75);pointer-events:none;animation:pu 2.4s ease-out infinite}@keyframes sp{to{transform:rotate(360deg)}}@keyframes pu{from{transform:scale(.3);opacity:.9}to{transform:scale(1.7);opacity:0}}.mo.k1 .wd:hover{transform:translateY(-3px)}' +
    /* ٣ */
    '.tw{position:absolute;left:0;top:0;width:2px;height:2px;border-radius:50%;animation:tw 4.5s ease-in-out infinite alternate}@keyframes tw{from{opacity:.1}to{opacity:1}}.sht{position:absolute;width:170px;height:2.5px;border-radius:2px;background:linear-gradient(90deg,#fff,rgba(255,255,255,0));pointer-events:none;transform-origin:0 50%}.k3 .fl0{animation:fl 2.8s ease-in-out infinite alternate}@keyframes fl{0%{opacity:.55;transform:scale(.9)}40%{opacity:1;transform:scale(1.1)}60%{opacity:.7;transform:scale(.97)}100%{opacity:1;transform:scale(1.15)}}.mo.k3 .pl0{transform-origin:55% 95%;animation:sw 5s ease-in-out infinite alternate}@keyframes sw{from{transform:rotate(-2.4deg)}to{transform:rotate(2.8deg)}}@media(hover:hover){.mo.k3 .sky .c:hover{transform:translateY(-4px) scale(1.035);z-index:2}}.str{position:absolute;width:16px;height:16px;margin:-8px;border-radius:50%;background:radial-gradient(closest-side,#fff,#ffd08a 45%,rgba(255,208,138,0));z-index:4;pointer-events:none}' +
    /* ٤ */
    '.mo .bo{animation:bb 3.4s ease-in-out infinite alternate}@keyframes bb{from{transform:translateY(0) rotate(-3.5deg)}to{transform:translateY(-3px) rotate(4deg)}}.mo .pm{animation:sw 4.6s ease-in-out infinite alternate}.gl{position:absolute;left:0;top:0;width:26px;height:3px;margin:-1.5px -13px;border-radius:2px;background:#9bdcf2}.fel{position:absolute;left:0;top:0;width:64px;height:60px;z-index:3;pointer-events:none}.brd{position:absolute;pointer-events:none;color:#7a4a18;left:0;z-index:2}.brd svg{display:block;width:26px;height:auto;animation:wg .5s ease-in-out infinite alternate}.dk .brd{color:#e8c08a}@keyframes wg{from{transform:scaleY(1)}to{transform:scaleY(.35)}}#qcM.mo .nd{transition:transform .18s}@media(hover:hover){#qcM.mo .nd:hover{transform:scale(1.16)}}.mo .nd.sl,.mo .dy.sl{cursor:grab;touch-action:none}' +
    /* ٦ */
    '.mo .cl{animation:dr 46s ease-in-out infinite alternate}@keyframes dr{from{transform:translateX(-40px)}to{transform:translateX(120px)}}.pln{animation:hv 2.8s ease-in-out infinite alternate}@keyframes hv{from{translate:0 -3px}to{translate:0 4px}}.tko{position:absolute;pointer-events:none;width:92px}.trl{position:absolute;width:10px;height:10px;margin:-5px;border-radius:50%;background:#fff;pointer-events:none;z-index:1}@media(hover:hover){#qcM.mo .dy:hover{transform:translateY(-5px) scale(1.12)}.mo .tk{transition:transform .22s}.mo .tk:hover{transform:translateY(-4px) rotate(-.4deg)}.mo .nx:hover{transform:translateX(-5px)}}' +
    /* ٧ */
    '.mo .rib{transform-origin:50% 0;animation:rb 3.8s ease-in-out infinite alternate}@keyframes rb{from{transform:rotate(-2.2deg)}to{transform:rotate(2.6deg)}}.mo.k7 .bk{perspective:2400px}.pgf{position:absolute;top:15px;bottom:15px;z-index:3;transform-style:preserve-3d;pointer-events:none}.pgf>div{position:absolute;top:0;right:0;bottom:0;left:0;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;margin:0}.pgf .bkf{transform:rotateY(180deg)}.pgf .shd{position:absolute;top:0;right:0;bottom:0;left:0;background:linear-gradient(90deg,rgba(40,25,10,.32),rgba(40,25,10,0) 60%)}.pen{position:absolute;width:44px;height:44px;margin:-40px 0 0 -4px;z-index:4;pointer-events:none}@media(hover:hover){.mo.k7 .tabs button:hover{transform:translateX(5px)}#qcM.mo .dw:hover .n b{transform:scale(1.12)}.mo .dw .n b{transition:transform .2s}}' +
    /* على الجهاز البطيء تبقى حركة الانتقال وحدها */
    '.lt .cl,.lt .bo,.lt .pm,.lt .pl0,.lt .fl0,.lt .tw,.lt .pln,.lt .pln g,.lt .rib,.lt .now0{animation:none!important}.lt .gl,.lt .brd{display:none}';
  var FEL = '<svg viewBox="-32 -56 64 62" width="100%"><path d="M3-6V-54Q34-32 30-8Z" fill="#fff"/><path d="M-3-8V-44Q-24-26-22-8Z" fill="#ffd9a8"/><path d="M-28-4H31Q25 6 12 6H-12Q-24 6-28-4Z" fill="#8c3b1c"/></svg>';
  var BIRD = '<svg viewBox="0 0 40 16"><path d="M1 3Q11-1 20 11 29-1 39 3 29 5 20 15 11 5 1 3Z" fill="currentColor"/></svg>';
  var PLN = '<svg viewBox="-80 -58 160 110" width="100%"><path d="M-6-4 34-52H20L-22-4Z" fill="#dfeaf3"/><path d="M-62-7C-62-15-50-18-36-18H52C68-18 76-10 76-3S66 10 48 10H-40C-54 10-62 2-62-7Z" transform="scale(-1 1)" fill="#fff"/><path d="M56-14 78-46H64L36-16Z" fill="#f26b3a"/><path d="M-4 4 30 48H15L-24 4Z" fill="#fff"/></svg>';

  /* ---------- مشترك ---------- */
  Q.stop = function (m) { T.forEach(clearTimeout); T = []; st = old = null; if (m) { qa(m, '.gl,.brd,.tw,.sht,.tko,.fel,.sec0,.now0').forEach(function (e) { e.remove(); }); } };
  Q.pre = function (m) { old = null; if (!st || st.m !== m) return; var bd = qs(m, '.bd'); if (st.k === '7' && st.v === 'm' && qs(bd, '.bk')) old = { rt: qs(bd, '.rt').cloneNode(true), lf: qs(bd, '.lf').cloneNode(true) }; };
  Q.fx = function (r) {
    var m = M, b = m.getBoundingClientRect(), C = ['#ffd37a', '#ff7a59', '#38b48b', '#5b8def', '#fff', '#d64a86'], x = r.left + r.width / 2 - b.left, y = r.top - b.top; ripple(m, x, y + r.height / 2, '#38b48b');
    for (var i = 0; i < 22; i++) (function (i) { var a = -Math.PI * (.08 + .84 * Math.random()), v = 70 + Math.random() * 120, e = el(m, 'cft', '', 'left:' + x + 'px;top:' + y + 'px;background:' + C[i % 6]), X = Math.cos(a) * v, Y = Math.sin(a) * v; A(e, [{ transform: 'none', opacity: 1 }, { transform: 'translate(' + X + 'px,' + Y + 'px) rotate(200deg)', opacity: 1, offset: .45, easing: 'cubic-bezier(.4,0,.9,.6)' }, { transform: 'translate(' + X * 1.3 + 'px,' + (Y + 190) + 'px) rotate(560deg)', opacity: 0 }], 1250, { fill: 'both', easing: 'cubic-bezier(.1,.7,.4,1)' }).onfinish = function () { e.remove(); }; })(i);
  };
  /* قياس السرعة مرة واحدة: إن كان الجهاز بطيئًا توقفت الحركة الدائمة وبقيت حركة الانتقال */
  function meter(m) { var n = 0, t0 = 0; function f(t) { if (!m.isConnected) return; if (!t0) t0 = t; n++; if (t - t0 < 1500) requestAnimationFrame(f); else if (!d.hidden && n / (t - t0) * 1000 < 26) { lite = 1; m.classList.add('lt'); } } setTimeout(function () { requestAnimationFrame(f); }, 1600); }
  /* السحب من يوم إلى يوم: المركب والطائرة يتبعان الإصبع، ويُفتح اليوم عند تركهما */
  function scrub(box, sel, all, put) {
    var s = qs(box, sel); if (!s) return; s.addEventListener('pointerdown', function (e) {
      if (e.button) return; var B = qa(box, all), x0 = e.clientX, y0 = e.clientY, on = 0, k = -1, tip = null, P = B.map(function (b) { return rel(b, box); }), R = box.getBoundingClientRect(); try { s.setPointerCapture(e.pointerId); } catch (x) { }
      function mv(v) { if (!on && Math.hypot(v.clientX - x0, v.clientY - y0) < 7) return; if (!on) { on = 1; Q.hold = 1; tip = el(box, 'drt'); } v.preventDefault(); var x = v.clientX - R.left, y = v.clientY - R.top, bi = 0, bd = 1e9; P.forEach(function (p, i) { var q = Math.hypot(p[0] - x, p[1] - y); if (q < bd) { bd = q; bi = i; } }); if (bi === k) return; k = bi; put(k, P[k]); tip.textContent = B[k].getAttribute('aria-label').replace(/ \d{4}/, ''); var w = tip.offsetWidth / 2 + 4; tip.style.left = Math.max(w, Math.min(R.width - w, P[k][0])) + 'px'; tip.style.top = Math.max(30, P[k][1] - 62) + 'px'; }
      function up(v) { s.removeEventListener('pointermove', mv); s.removeEventListener('pointerup', up); s.removeEventListener('pointercancel', up); if (!on) return; Q.hold = 0; tip.remove(); st.jump = 1; var b = B[k]; s.addEventListener('click', function (c) { c.stopPropagation(); }, { capture: true, once: true }); setTimeout(function () { if (v.type === 'pointerup' && b && b.isConnected && b !== s) b.click(); else Q.u.day(st.sd); }, 0); }
      s.addEventListener('pointermove', mv); s.addEventListener('pointerup', up); s.addEventListener('pointercancel', up);
    });
  }

  /* ---------- لكل شكل حركته ---------- */
  var L = {
    /* ساعة اليوم: المواعيد تدور إلى ساعاتها، وعقرب للثواني، والموعد يُسحب إلى ساعة أخرى */
    '1': function (m, bd, s, p, day, first) {
      var D = qs(bd, '.dial'), sv = qs(D, 'svg'), G = qa(sv, '.pg'), now = D.getAttribute('data-now'), IT = qa(bd, '.it[data-n]'), pin = {}, ang = function (h) { return h / 24 * 360; };
      if (first) { A(sv, [{ transform: 'rotate(-70deg) scale(.82)', opacity: 0 }, { transform: 'none', opacity: 1 }], 1100); A(qs(D, '.ce'), [{ opacity: 0, transform: 'scale(.7)' }, { opacity: 1, transform: 'none' }], 600, { delay: 450 }); qa(bd, '.wd').forEach(function (e, i) { if (i < 24) A(e, [{ opacity: 0, transform: 'translateY(-16px)' }, { opacity: 1, transform: 'none' }], 380, { delay: i * 18 }); }); }
      else if (day) A(qs(D, '.ce'), [{ opacity: 0, transform: 'scale(.86)' }, { opacity: 1, transform: 'none' }], 420);
      G.forEach(function (g, i) {
        var h = +g.getAttribute('data-h'), id = g.getAttribute('data-p'); pin[id] = h; var f = p.pin && p.pin[id] != null ? p.pin[id] : day || first ? h - 5 : null; if (f == null || Math.abs(f - h) < .01) return;
        var c = [330, 330], b = g.getBBox(), ox = c[0] - b.x, oy = c[1] - b.y; g.style.transformOrigin = ox + 'px ' + oy + 'px'; A(g, [{ transform: 'rotate(' + (ang(f) - ang(h)) + 'deg)', opacity: p.pin && p.pin[id] != null ? 1 : 0 }, { transform: 'none', opacity: 1 }], 900, { delay: (first ? 500 : 0) + i * 90, easing: 'cubic-bezier(.3,1.25,.5,1)' }).onfinish = function () { g.style.transformOrigin = ''; };
      }); st.pin = pin;
      if (day || first) pop(IT.length ? IT : qa(bd, '.pnl .em'), 90);
      if (now) { var a = now / 24 * 2 * Math.PI + Math.PI / 2; el(D, 'now0', '', 'left:' + (50 + Math.cos(a) * 262 / 6.6) + '%;top:' + (50 + Math.sin(a) * 262 / 6.6) + '%'); var se = el(D, 'sec0'); se.style.animationDelay = -(Date.now() / 1000 % 60) + 's'; }
      var hi = function (i, v) { G[i] && G[i].classList.toggle('hv', v); IT[i] && IT[i].classList.toggle('hv', v); };
      [G, IT].forEach(function (X) { X.forEach(function (e, i) { e.addEventListener('pointerenter', function () { hi(i, true); }); e.addEventListener('pointerleave', function () { hi(i, false); }); }); });
      G.forEach(function (g, i) {
        g.addEventListener('click', function () { if (IT[i]) { IT[i].scrollIntoView({ block: 'nearest', behavior: 'smooth' }); A(IT[i], [{ transform: 'scale(1)' }, { transform: 'scale(1.035)' }, { transform: 'scale(1)' }], 420); } });
        if (!g.hasAttribute('data-dr')) return; g.addEventListener('pointerdown', function (e) {
          if (e.button) return; var R = sv.getBoundingClientRect(), h0 = +g.getAttribute('data-h'), h = h0, on = 0, x0 = e.clientX, y0 = e.clientY, tip = null, b = g.getBBox(); try { g.setPointerCapture(e.pointerId); } catch (x) { }
          function mv(v) { if (!on && Math.hypot(v.clientX - x0, v.clientY - y0) < 7) return; if (!on) { on = 1; Q.hold = 1; tip = el(D, 'drt'); g.style.transition = 'none'; g.style.transformOrigin = (330 - b.x) + 'px ' + (330 - b.y) + 'px'; } v.preventDefault(); var x = v.clientX - R.left - R.width / 2, y = v.clientY - R.top - R.height / 2; h = ((Math.atan2(y, x) - Math.PI / 2) / 2 / Math.PI * 24 + 48) % 24; h = Math.min(23.75, Math.round(h * 4) / 4); g.style.transform = 'rotate(' + (h - h0) * 15 + 'deg)'; tip.textContent = Q.u.h12(Q.u.ms('2026-01-01', hh())); var a = h / 24 * 2 * Math.PI + Math.PI / 2; tip.style.left = 50 + Math.cos(a) * 30 + '%'; tip.style.top = 51 + Math.sin(a) * 30 + '%'; }
          function hh() { return ('0' + Math.floor(h)).slice(-2) + ':' + ('0' + Math.round(h % 1 * 60)).slice(-2); }
          function up(v) { g.removeEventListener('pointermove', mv); g.removeEventListener('pointerup', up); g.removeEventListener('pointercancel', up); if (!on) return; Q.hold = 0; tip.remove(); st.pin[g.getAttribute('data-p')] = h; Q.u.time(g.getAttribute('data-p'), v.type === 'pointerup' ? hh() : ''); }
          g.addEventListener('pointermove', mv); g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up);
        });
      });
    },
    /* سماء الشهر: نجوم تتلألأ، وشهب، وتلال تتحرك مع المؤشر، ونجمة تطير من اليوم إلى تفاصيله */
    '3': function (m, bd, s, p, day, first) {
      var bg = qs(m, '.bgl'), C = qa(bd, '.c'), pn = qs(bd, '.pnl'), mn = qs(pn, '.mn');
      if (!qs(bg, '.tw')) {
        var W = bg.offsetWidth, H = bg.offsetHeight, r = function (a) { return Math.random() * a; }; for (var g = 0; g < 4; g++) { var sh = []; for (var i = 0; i < (W < 900 ? 9 : 20); i++) sh.push(Math.round(r(W)) + 'px ' + Math.round(r(H * .72)) + 'px ' + (g % 2 ? 1 : 0) + 'px ' + (r(1) < .8 ? '#fff' : '#ffe2a8')); el(bg, 'tw', '', 'box-shadow:' + sh.join(',') + ';animation-duration:' + (2.4 + g * 1.1) + 's;animation-delay:-' + g + 's'); }
        var sht = function (x, y) { var a = 150 + r(16), e = el(bg, 'sht', '', 'left:' + x + 'px;top:' + y + 'px'), D = Math.min(560, W * .8); A(e, [{ transform: 'rotate(' + a + 'deg) translateX(0) scaleX(-.2)', opacity: 0 }, { opacity: 1, offset: .2 }, { transform: 'rotate(' + a + 'deg) translateX(' + D + 'px) scaleX(-1)', opacity: 0 }], 1100, { fill: 'both', easing: 'cubic-bezier(.3,.1,.6,1)' }).onfinish = function () { e.remove(); }; }, lp = function () { if (!bg.isConnected || !qs(bg, '.l0')) return; if (!d.hidden && !m.classList.contains('lt')) sht(W * (.35 + r(.65)), r(H * .3)); later(lp, 6000 + r(8000)); }; later(lp, 1800);
        if (!m._px) { m._px = 1; m.addEventListener('pointermove', function (e) { if (!m.classList.contains('k3') || !m.classList.contains('mo') || e.pointerType === 'touch' || m._pf) return; m._pf = requestAnimationFrame(function () { m._pf = 0; var x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5; [['.l1', 14], ['.l2', 34], ['.pl0', 34, 1], ['.fl0', 34, 1]].forEach(function (z) { var q = qs(m, '.bgl ' + z[0]); if (q) q.style.translate = -x * z[1] + 'px ' + (-y * z[1] * .35 + (z[2] ? 0 : 0)) + 'px'; }); }); });
          bd.addEventListener('click', function (e) { if (m.classList.contains('k3') && m.classList.contains('mo') && !e.target.closest('button,input,select,a,.pnl')) { var b = qs(m, '.bgl').getBoundingClientRect(); sht(e.clientX - b.left, e.clientY - b.top); } }); }
      }
      if (first || p.cm !== s.cm) C.forEach(function (e, i) { A(e, [{ opacity: 0, transform: 'scale(.6) translateY(24px)' }, { opacity: 1, transform: 'none' }], 480, { delay: (i % 7 + Math.floor(i / 7)) * 34, easing: SP }); });
      if (day) {
        var sl = qs(bd, '.c.sl'), bx = qs(bd, '.sky'); bx.style.position = 'relative'; if (sl) A(sl, [{ transform: 'scale(.86)' }, { transform: 'none' }], 420, { easing: SP });
        if (sl && mn && pn.getBoundingClientRect().top < innerHeight - 60) { var a = rel(sl, bx), b = rel(mn, bx), e = el(bx, 'str', '', 'left:' + a[0] + 'px;top:' + a[1] + 'px'), x = b[0] - a[0], y = b[1] - a[1]; A(e, [{ transform: 'scale(.4)', opacity: 1 }, { transform: 'translate(' + x * .45 + 'px,' + (y * .45 - 70) + 'px) scale(1.5)', opacity: 1, offset: .5 }, { transform: 'translate(' + x + 'px,' + y + 'px) scale(.6)', opacity: .9 }], 620, { fill: 'both', easing: 'ease-in-out' }).onfinish = function () { e.remove(); }; A(mn, [{ transform: 'scale(.5) rotate(-40deg)', opacity: .2 }, { transform: 'scale(1.35)', opacity: 1, offset: .6 }, { transform: 'none', opacity: 1 }], 620, { delay: 460 }); }
        pop(qa(pn, '.ph0 h3,.hg,.it,.em'), 80);
      } else if (first) pop(qa(pn, '.it,.hg,.em'), 90);
    },
    /* رحلة النيل: الماء يجري، والمراكب تتمايل، ومركبك يبحر من يوم إلى يوم */
    '4': function (m, bd, s, p, day, first) {
      var B = qs(bd, '.map'), W = B.offsetWidth, H = qs(B, 'svg').getBoundingClientRect().height, N = qa(B, '.nd'), n = N.length, ph = innerWidth <= 900, z = ph ? .62 : 1, sl = N.findIndex(function (e) { return e.classList.contains('sl'); }), at = function (i) { var q = s.at(i); return [q[0] / 100 * W, q[1] / 100 * H]; }, size = function (e) { e.style.width = 64 * z + 'px'; e.style.margin = -56 * z + 'px ' + -32 * z + 'px 0'; };
      var pt = function (a, b, dy) { var K = [], k = Math.max(8, Math.ceil(Math.abs(b - a) * 6)); for (var i = 0; i <= k; i++) { var t = a + (b - a) * i / k, q = at(t), q2 = at(Math.min(n - 1, t + .1)), q1 = at(Math.max(0, t - .1)); K.push([q[0], q[1] + (dy || 0), q2[0] - q1[0], q2[1] - q1[1]]); } return K; };
      qa(B, '.bo').forEach(function (e, i) { e.style.animationDelay = -(i * 1.3) + 's'; }); qa(B, '.pm').forEach(function (e, i) { e.style.animationDelay = -(i * .9) + 's'; e.style.animationDuration = 4 + i % 4 * .7 + 's'; });
      var gb = qs(B, '.gls'), K = pt(0, n - 1); if (gb && !lite) for (var i = 0; i < (ph ? 9 : 16); i++) { var off = (i % 2 ? 1 : -1) * (ph ? 11 : 20), e = el(gb, 'gl'); if (ph) e.style.width = '15px'; A(e, K.map(function (q) { var l = Math.hypot(q[2], q[3]) || 1; return { transform: 'translate(' + (q[0] - q[3] / l * off) + 'px,' + (q[1] + q[2] / l * off) + 'px) rotate(' + Math.atan2(q[3], q[2]) + 'rad)' }; }), 52000, { iterations: Infinity, easing: 'linear', delay: -(i / (ph ? 9 : 16) * 52000 + performance.now() % 52000) }); }
      var bird = function () { if (!B.isConnected) return; if (!d.hidden && !m.classList.contains('lt')) { var y = H * (.06 + Math.random() * .3), g = [0, 1, 2].map(function (i) { return el(B, 'brd', BIRD, 'top:' + (y + i * 17) + 'px'); }); g.forEach(function (e, i) { A(e, [{ transform: 'translate(' + (W + 30 + i * 34) + 'px,0)' }, { transform: 'translate(' + (-60 + i * 34) + 'px,' + -H * .08 + 'px)' }], ph ? 7000 : 13000, { easing: 'linear', fill: 'both' }).onfinish = function () { e.remove(); }; }); } later(bird, 15000 + Math.random() * 9000); }; later(bird, first ? 1200 : 14000);
      if (first || p.cm !== s.cm) { N.forEach(function (e, i) { A(e, [{ opacity: 0, transform: 'scale(0)' }, { opacity: 1, transform: 'none' }], 380, { delay: i * 26, easing: SP }); }); qa(B, '.bo').forEach(function (e, i) { A(e, [{ opacity: 0, transform: 'translate(70px,0) rotate(8deg)' }, { opacity: 1, transform: 'none' }], 1100, { delay: 300 + i * 120 }); }); }
      var from = first ? null : p.cm === s.cm ? p.ix : p.cm < s.cm ? 0 : n - 1; st.ix = sl;
      if (sl >= 0 && (day || p.cm !== s.cm) && from != null && from !== sl && !p.jump) {
        var F = el(B, 'fel', FEL), T2 = pt(from, sl), ms = Math.min(2200, 650 + Math.abs(sl - from) * 110), dock = qs(B, '.nd.sl'), b0 = N[sl].getBoundingClientRect(); size(F);
        A(F, T2.map(function (q, i) { return { transform: 'translate(' + q[0] + 'px,' + (q[1] - 4) + 'px) scaleX(' + (q[2] < 0 ? 1 : -1) + ') rotate(' + Math.sin(i * .9) * 5 + 'deg)' }; }), ms, { fill: 'both', easing: 'cubic-bezier(.45,.05,.4,1)' }).onfinish = function () { var q = at(sl); ripple(B, q[0], q[1], '#fff'); A(F, [{ opacity: 1 }, { opacity: 0 }], 260, { fill: 'forwards' }).onfinish = function () { F.remove(); }; };
        A(dock, [{ transform: 'scale(.7)' }, { transform: 'none' }], 460, { delay: ms - 120, easing: SP }); pop(qa(bd, '.pnl>*'), 80);
      } else if (day || first) { pop(qa(bd, '.pnl>*'), 80); if (day) { var q = at(sl); ripple(B, q[0], q[1], '#fff'); } }
      var gh = null; scrub(B, '.nd.sl', '.nd', function (i, P) { if (!gh) { gh = el(B, 'fel', FEL); size(gh); gh.style.transition = 'transform .16s linear'; } gh.style.transform = 'translate(' + P[0] + 'px,' + (P[1] - 4) + 'px)'; });
    },
    /* لوحة المغادرات: الطائرة تحلّق إلى اليوم المختار، والسحاب يمشي، والبطاقات تخرج من فتحتها */
    '6': function (m, bd, s, p, day, first) {
      var bg = qs(m, '.bgl'), B = qs(bd, '.arc'), W = B.offsetWidth, H = B.offsetHeight, N = qa(B, '.dy'), n = N.length, ph = innerWidth <= 900, P = qs(B, '.pln'), sl = N.findIndex(function (e) { return e.classList.contains('sl'); }), at = function (i) { var q = s.at(i); return [q[0] / 100 * W, q[1] / 100 * H]; };
      qa(bg, '.cl').forEach(function (e, i) { if (!e.style.animationDuration) { e.style.animationDuration = 34 + i * 9 + 's'; e.style.animationDelay = -i * 11 + 's'; } });
      if (!bg._to) { bg._to = 1; var to = function () { if (!bg.isConnected) return; if (!d.hidden && m.classList.contains('k6') && !m.classList.contains('lt')) { var w = bg.offsetWidth, h = bg.offsetHeight, e = el(bg, 'tko', PLN, 'left:0;top:0' + (ph ? ';width:58px' : '')), y = h - (ph ? 74 : 118); A(e, [{ transform: 'translate(' + (w + 20) + 'px,' + y + 'px)' }, { transform: 'translate(' + w * .52 + 'px,' + y + 'px)', offset: .42, easing: 'cubic-bezier(.3,0,.7,1)' }, { transform: 'translate(-140px,' + (y - h * .5) + 'px) rotate(16deg)' }], 6500, { fill: 'both', easing: 'cubic-bezier(.6,0,.9,.7)' }).onfinish = function () { e.remove(); }; } later(to, 17000 + Math.random() * 9000); }; later(to, 2600); }
      if (first || (p.cm !== s.cm && !ph)) N.forEach(function (e, i) { A(e, [{ opacity: 0, transform: 'translateY(26px) scale(.4)' }, { opacity: 1, transform: 'none' }], 420, { delay: i * 22, easing: SP }); });
      var from = first ? 0 : ph ? sl + Math.max(-3, Math.min(3, Math.round((Date.parse(p.sd) - Date.parse(s.sd)) / 864e5))) : p.cm === s.cm ? p.ix : p.cm < s.cm ? 0 : n - 1; st.ix = sl;
      if (P && sl >= 0 && (day || first) && from !== sl && !p.jump) {
        var K = [], k = Math.max(10, Math.abs(sl - from) * 4), e = at(sl), dir = sl > from ? 1 : -1, ms = Math.min(1900, 600 + Math.abs(sl - from) * 75); for (var i = 0; i <= k; i++) { var t = i / k, q = at(from + (sl - from) * t), lift = Math.sin(Math.PI * t) * (ph ? 10 : 26); K.push({ transform: 'translate(' + (q[0] - e[0]) + 'px,' + (q[1] - e[1] - lift) + 'px) scaleX(' + dir + ') rotate(' + Math.cos(Math.PI * t) * 9 + 'deg)' }); }
        P.style.animation = 'none'; A(P, K, ms, { easing: 'cubic-bezier(.45,.05,.3,1)' }).onfinish = function () { P.style.animation = ''; if (dir < 0) A(P, [{ transform: 'scaleX(-1)' }, { transform: 'none' }], 260); };
        if (!lite) for (i = 1; i < 12; i++) (function (i) { var q = at(from + (sl - from) * i / 12), c = el(B, 'trl', '', 'left:' + q[0] + 'px;top:' + (q[1] - (ph ? 42 : 58) - Math.sin(Math.PI * i / 12) * (ph ? 10 : 26)) + 'px'); A(c, [{ opacity: 0, transform: 'scale(.4)' }, { opacity: .85, transform: 'scale(1)', offset: .15 }, { opacity: 0, transform: 'scale(2.4)' }], 1100, { delay: ms * (.1 + i / 14), fill: 'both' }).onfinish = function () { c.remove(); }; })(i);
        A(N[sl], [{ transform: 'scale(.6)' }, { transform: 'none' }], 460, { delay: ms * .8, easing: SP });
      }
      if (day || first) { qa(bd, '.tk').forEach(function (e, i) { A(e, [{ opacity: 0, transform: 'translateX(-70px)', clipPath: 'inset(0 100% 0 0)' }, { opacity: 1, transform: 'none', clipPath: 'inset(0 0 0 0)' }], 620, { delay: (first ? 350 : 120) + i * 130 }); }); pop(qa(bd, '.air .ph0,.air .hg,.nxs .em'), 70); if (first) pop(qa(bd, '.nx'), 70); }
      scrub(B, '.dy.sl', '.dy', function (i) { var q = at(i), e = at(sl); if (P) { P.style.animation = 'none'; P.style.transition = 'transform .16s linear'; P.style.transform = 'translate(' + (q[0] - e[0]) + 'px,' + (q[1] - e[1]) + 'px) rotate(' + (i > sl ? -6 : 6) + 'deg)'; } });
    },
    /* الدفتر: الصفحة تنقلب عند تغيير الأسبوع أو الشهر، والموعد يُكتب بالقلم */
    '7': function (m, bd, s, p, day, first) {
      var bk = qs(bd, '.bk'), rt = qs(bk, '.rt'), lf = qs(bk, '.lf'), wk = function (k) { return Math.floor((Date.parse(k) / 864e5 + 4) / 7); }, turn = !first && old && p.v === 'm' && wk(p.sd) !== wk(s.sd), dl = 0;
      if (first) A(bk, [{ transform: 'rotateX(24deg) scale(.86) translateY(50px)', opacity: 0 }, { transform: 'none', opacity: 1 }], 850);
      if (turn && innerWidth > 900) {
        /* كتاب عربي: التقدم يقلب الصفحة اليسرى إلى اليمين */
        var fw = s.sd > p.sd, a = lf.offsetLeft, w = lf.offsetWidth, b = rt.offsetLeft, w2 = rt.offsetWidth, F = el(bk, 'pgf', '', (fw ? 'left:' + a + 'px;width:' + w + 'px;transform-origin:100% 50%' : 'left:' + b + 'px;width:' + w2 + 'px;transform-origin:0 50%')), O = (fw ? old.lf : old.rt), Nw = (fw ? rt : lf).cloneNode(true), und = el(bk, 'pgf', '', (fw ? 'left:' + b + 'px;width:' + w2 + 'px' : 'left:' + a + 'px;width:' + w + 'px')); und.style.zIndex = 2; und.appendChild(fw ? old.rt : old.lf);
        Nw.classList.add('bkf'); F.appendChild(O); F.appendChild(Nw); el(O, 'shd'); el(Nw, 'shd'); [F, und].forEach(function (e) { qa(e, '[id]').forEach(function (x) { x.removeAttribute('id'); }); qa(e, 'button').forEach(function (x) { x.tabIndex = -1; }); });
        A(F, [{ transform: 'rotateY(0)' }, { transform: 'rotateY(' + (fw ? 180 : -180) + 'deg)' }], 950, { fill: 'both', easing: 'cubic-bezier(.5,.05,.3,1)' }).onfinish = function () { F.remove(); und.remove(); }; dl = 620;
      } else if (turn || day && innerWidth <= 900) { var g = turn ? [rt, lf] : [lf], sg = s.sd > p.sd ? -1 : 1; g.forEach(function (e, i) { A(e, [{ opacity: 0, transform: 'translateX(' + sg * -46 + 'px) rotateY(' + sg * 14 + 'deg)' }, { opacity: 1, transform: 'none' }], 460, { delay: i * 60 }); }); dl = 200; }
      if (day || first) {
        var I = qa(lf, '.it .a b').slice(0, 8), t = dl + (first ? 500 : 60); I.forEach(function (e, i) {
          var w = e.getBoundingClientRect(), r = d.createRange(); r.selectNodeContents(e); var tw = Math.min(w.width, r.getBoundingClientRect().width), ms = Math.max(380, Math.min(900, tw * 3.4)); A(e, [{ clipPath: 'inset(-20% 0 -20% 100%)' }, { clipPath: 'inset(-20% 0 -20% ' + Math.max(0, w.width - tw) + 'px)' }], ms, { delay: t, easing: 'linear' });
          if (i < 3) { var b = bk.getBoundingClientRect(), q = el(bk, 'pen', '<svg viewBox="0 0 44 44"><path d="M3 41 9 27 32 4Q36 1 40 5T40 13L17 35Z" fill="#7a3216"/><path d="M3 41 9 27 17 35Z" fill="#e9c48f"/><path d="M3 41 5.4 35.4 8.6 38.6Z" fill="#1f3f8f"/></svg>', 'left:' + (w.right - b.left - bk.clientLeft) + 'px;top:' + (w.top - b.top + w.height * .62) + 'px'), K = []; for (var j = 0; j <= 14; j++) K.push({ transform: 'translate(' + -tw * j / 14 + 'px,' + (j % 2 ? -5 : 3) + 'px)', opacity: j === 14 ? 0 : 1 }); A(q, K, ms, { delay: t, fill: 'forwards', easing: 'linear' }).onfinish = function () { q.remove(); }; q.style.opacity = 0; }
          var bx = e.closest('.it'); [].slice.call(bx.children, 1).forEach(function (x) { A(x, [{ opacity: 0 }, { opacity: 1 }], 380, { delay: t + ms * .7 }); }); t += ms * .72;
        });
        var sw = qs(rt, '.dw.sl'); if (day && sw) A(sw, [{ backgroundColor: 'rgba(255,224,130,0)' }, { backgroundColor: '#ffe07f', offset: .5 }, {}], 700, { delay: dl });
        A(qs(lf, '.ph0'), [{ opacity: 0, transform: 'translateX(24px)' }, { opacity: 1, transform: 'none' }], 460, { delay: dl });
      }
    }
  };
  /* الشهر كامل والقائمة: نفس الحركة في كل شكل */
  function plain(m, bd, s, p, day, first) {
    if (s.v === 'f') { if (first || p.cm !== s.cm) qa(bd, '.fd button').forEach(function (e, i) { A(e, [{ opacity: 0, transform: 'scale(.7)' }, { opacity: 1, transform: 'none' }], 360, { delay: (i % 7 + Math.floor(i / 7)) * 26, easing: SP }); }); if (day) { A(qs(bd, '.fd .s'), [{ transform: 'scale(.84)' }, { transform: 'none' }], 380, { easing: SP }); pop(qa(bd, '.dp .it,.dp .em,.dp .hl0'), 70); } }
    else if (first) pop(qa(bd, '.it'), 45);
  }
  Q.move = function (m, bd, s) {
    var first = !st || st.m !== m || st.k !== s.k || st.v !== s.v, p = st || {}, r = m.parentNode; T.forEach(clearTimeout); T = []; M = m; Q.hold = 0;
    if (r && !r.getElementById('qcV')) { var x = d.createElement('style'); x.id = 'qcV'; x.textContent = CSS; r.insertBefore(x, m); meter(m); } if (lite) m.classList.add('lt'); var bg = qs(m, '.bgl'); if (bg) bg._to = 0;
    st = { m: m, k: s.k, v: s.v, sd: s.sd, cm: s.cm, ix: p.ix, pin: p.pin }; var day = !first && p.sd !== s.sd; if (first) p = { v: s.v, cm: s.cm, sd: s.sd };
    (s.v === 'm' ? L[s.k] || plain : plain)(m, bd, s, p, day, first); old = null;
  };
})();
