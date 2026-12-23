/* قيد فريد – زرار «دعم فني» جوه كل البرامج
   الطلب بيوصل مكتب قيد فريد (إشعار على التطبيق ونسخة على الإيميل)، وجنبه زرار واتساب مباشر.
   QFSUP_ALL = 1 → الزرار ظاهر في كل البرامج. 0 → بيظهر بس في نسخ العرض أو مع ‎?sup=1‎ (للتجربة). اتفتح للكل ٢٠ ديسمبر ٢٠٢٦.
   إبداع – المحاسب محمود متولي · 0539336110 */
(function () {
  if (window.QFSUP) return; window.QFSUP = 1;
  var ALL = 1;
  var REG = 'https://script.google.com/macros/s/AKfycbwSZxS4p-MPSsP04J3RWpGEgFkhi3IpEv22iZPbUmaDapqlfP1uOIfsdff2QnIOYUAO8g/exec';
  var WA = '966539336110', WAS = '0539336110', SITE = 'https://mahmoud-metwally-accountant.github.io';
  var d = document, on = false, last = 0;
  function $(i) { return d.getElementById(i); }
  function tx(el) { return el ? String(el.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
  function vis(el) { if (!el) return false; var r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden'; }
  function coName() {
    var c = tx($('coName')) || tx($('bClub')) || tx($('b_co')) || tx(d.querySelector('.brand b, .brand h1, .sb-brand b'));
    if (!c || c.length > 60) c = String(d.title || '').trim();
    return c.slice(0, 60);
  }
  function user() { return (tx($('uName')) || tx($('meName')) || tx($('uN'))).slice(0, 40); }

  var css = 'html body #qfSupB{position:relative;display:inline-flex!important;align-items:center;justify-content:center;gap:5px;width:auto!important;min-width:0;height:34px;padding:0 12px!important;margin:0 3px;border-radius:999px!important;border:1px solid rgba(255,255,255,.55)!important;background:linear-gradient(135deg,var(--qa,var(--p,#3D4DB5)),var(--qb,var(--p2,#6a5acd)))!important;color:#fff!important;font:800 12.5px/1 inherit!important;font-family:inherit!important;cursor:pointer;-webkit-mask:none!important;mask:none!important;box-shadow:0 6px 16px -8px rgba(20,24,60,.6);text-indent:0!important;overflow:visible!important;flex:0 0 auto}html body #qfSupB:before,html body #qfSupB:after{display:none!important;content:none!important}#qfSupB .qsi{font-size:15px;line-height:1}#qfSupB .qsl{font-weight:800;white-space:nowrap}' +
    '#qfSupF{position:fixed;z-index:9998;bottom:calc(env(safe-area-inset-bottom,0px) + 14px);left:14px;display:inline-flex;align-items:center;gap:6px;border:1px solid rgba(255,255,255,.5);border-radius:999px;padding:9px 14px;font:700 13px/1 inherit;font-family:inherit;color:#fff;cursor:pointer;background:linear-gradient(135deg,var(--qa,var(--p,#3D4DB5)),var(--qb,var(--p2,#6a5acd)));box-shadow:0 10px 26px -12px rgba(20,24,60,.55);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}' +
    '#qfSupM{position:fixed;inset:0;z-index:9999;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(10,12,30,.42);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);font-family:inherit}' +
    '#qfSupM.on{display:flex}#qfSupM *{box-sizing:border-box;font-family:inherit}' +
    '#qfSupM .bx{direction:rtl;text-align:right;width:min(440px,100%);max-height:92vh;overflow:auto;border-radius:22px;padding:20px 18px 16px;color:#1b1e33;background:rgba(255,255,255,.78);border:1px solid rgba(255,255,255,.7);box-shadow:0 24px 60px -20px rgba(20,24,60,.55);-webkit-backdrop-filter:blur(18px) saturate(1.4);backdrop-filter:blur(18px) saturate(1.4);animation:qfSupIn .22s ease}' +
    '@keyframes qfSupIn{from{transform:translateY(10px) scale(.98);opacity:0}}' +
    'body.dark #qfSupM .bx{color:#eef0ff;background:rgba(22,24,46,.82);border-color:rgba(255,255,255,.12)}' +
    '#qfSupM h4{margin:0 0 4px;font-size:18px;display:flex;align-items:center;gap:8px}#qfSupM h4 i{font-style:normal;width:34px;height:34px;border-radius:12px;display:inline-grid;place-items:center;color:#fff;background:linear-gradient(135deg,var(--qa,var(--p,#3D4DB5)),var(--qb,var(--p2,#6a5acd)))}' +
    '#qfSupM p{margin:0 0 12px;font-size:13px;opacity:.8;line-height:1.7}' +
    '#qfSupM .who{font-size:12px;opacity:.75;margin:-4px 0 10px}' +
    '#qfSupM textarea,#qfSupM input{width:100%;border-radius:14px;border:1px solid rgba(120,125,170,.3);background:rgba(255,255,255,.7);color:inherit;padding:11px 12px;font-size:14px;outline:none;margin-bottom:9px;resize:vertical}' +
    'body.dark #qfSupM textarea,body.dark #qfSupM input{background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.14)}' +
    '#qfSupM textarea:focus,#qfSupM input:focus{border-color:var(--qa,var(--p,#3D4DB5));box-shadow:0 0 0 3px color-mix(in srgb,var(--qa,var(--p,#3D4DB5)) 18%,transparent)}' +
    '#qfSupM .er{color:#c0392b;font-size:12.5px;min-height:16px;margin:-2px 0 6px}' +
    '#qfSupM .row2{display:flex;gap:8px;flex-wrap:wrap}#qfSupM .row2 button{flex:1 1 150px!important;border:0!important;border-radius:14px!important;padding:12px 10px!important;min-height:46px!important;margin:0!important;font-size:14px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px}' +
    '#qfSupM .sd{color:#fff;background:linear-gradient(135deg,var(--qa,var(--p,#3D4DB5)),var(--qb,var(--p2,#6a5acd)))}#qfSupM .wa{color:#fff;background:linear-gradient(135deg,#25D366,#128C7E)}' +
    '#qfSupM .sd[disabled]{opacity:.6;cursor:default}#qfSupM .x{position:absolute;top:10px;left:12px;border:0;background:none;font-size:20px;cursor:pointer;color:inherit;opacity:.6}' +
    '#qfSupM .ok{display:none;text-align:center;padding:10px 4px}#qfSupM .ok b{display:block;font-size:40px;margin-bottom:6px}#qfSupM.sent .ok{display:block}#qfSupM.sent .fm{display:none}' +
    '#qfSupM .ft{margin-top:12px;font-size:11.5px;opacity:.6;text-align:center}' +
    '@media(max-width:760px){html body #qfSupB{padding:0 9px!important;height:32px}#qfSupB .qsl{display:none}#qfSupF .qsl{display:none}#qfSupF{padding:10px 12px;bottom:calc(env(safe-area-inset-bottom,0px) + 76px)}}';

  function build() {
    if ($('qfSupM')) return;
    var st = d.createElement('style'); st.id = 'qfSupCss'; st.textContent = css; d.head.appendChild(st);
    var m = d.createElement('div'); m.id = 'qfSupM'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', 'الدعم الفني');
    m.innerHTML = '<div class="bx" style="position:relative"><button class="x" type="button" aria-label="إغلاق">✕</button>' +
      '<div class="fm"><h4><i>🛟</i>الدعم الفني</h4><p>اكتب مشكلتك أو طلبك، وسيصل مباشرة إلى المحاسب محمود متولي.</p><div class="who" id="qfSupW"></div>' +
      '<textarea id="qfSupT" rows="4" maxlength="380" placeholder="مثال: لا أستطيع حفظ سند القبض"></textarea>' +
      '<input id="qfSupP" type="tel" inputmode="tel" maxlength="20" placeholder="رقم جوالك للتواصل (اختياري)">' +
      '<div class="er" id="qfSupE"></div><div class="row2"><button class="sd" type="button" id="qfSupS">📨 ابعت الطلب</button><button class="wa" type="button" id="qfSupA">💬 واتساب ' + WAS + '</button></div></div>' +
      '<div class="ok"><b>✅</b><div style="font-weight:800;font-size:16px;margin-bottom:6px">وصل طلبك</div><div style="font-size:13px;opacity:.8;line-height:1.7">سيتواصل معك المحاسب محمود متولي في أقرب وقت.<br>وللأمور العاجلة يمكنك مراسلته على واتساب.</div><div class="row2" style="margin-top:12px"><button class="wa" type="button" id="qfSupA2">💬 واتساب</button></div></div>' +
      '<div class="ft">قيد فريد · إبداع – المحاسب محمود متولي</div></div>';
    d.body.appendChild(m);
    m.addEventListener('click', function (e) { if (e.target === m || (e.target.className === 'x')) close(); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && m.classList.contains('on')) close(); });
    $('qfSupS').addEventListener('click', send);
    $('qfSupA').addEventListener('click', wa); $('qfSupA2').addEventListener('click', wa);
    try { var p = localStorage.getItem('qfSupP'); if (p) $('qfSupP').value = p; } catch (e) { }
  }
  function body() {
    var t = $('qfSupT').value.trim(), c = coName(), u = user(), p = $('qfSupP').value.trim();
    return 'طلب دعم فني – قيد فريد\nالشركة: ' + (c || '—') + (u ? '\nالمستخدم: ' + u : '') + (p ? '\nجوال التواصل: ' + p : '') + (t ? '\n\nالطلب:\n' + t : '');
  }
  function open() {
    build(); var m = $('qfSupM'); m.classList.remove('sent'); $('qfSupE').textContent = '';
    var c = coName(), u = user(); $('qfSupW').textContent = (c ? 'الشركة: ' + c : '') + (u ? (c ? ' · ' : '') + 'المستخدم: ' + u : '');
    m.classList.add('on'); setTimeout(function () { try { $('qfSupT').focus(); } catch (e) { } }, 80);
  }
  function close() { var m = $('qfSupM'); if (m) m.classList.remove('on'); }
  function wa() { window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(body()), '_blank', 'noopener'); }
  function send() {
    var t = $('qfSupT').value.trim(), p = $('qfSupP').value.trim().replace(/[^\d+ ]/g, '');
    if (t.length < 3) { $('qfSupE').textContent = 'اكتب طلبك الأول.'; $('qfSupT').focus(); return; }
    if (Date.now() - last < 30000) { $('qfSupE').textContent = 'وصل طلبك السابق قبل لحظات، انتظر قليلًا قبل إرسال طلب جديد.'; return; }
    last = Date.now(); try { localStorage.setItem('qfSupP', p); } catch (e) { }
    var u = user(), q = REG + '?sup=1&w=in&n=' + encodeURIComponent(coName()) + '&c=&p=' + encodeURIComponent(p.slice(0, 20)) + '&t=' + encodeURIComponent(((u ? '[' + u + '] ' : '') + t).slice(0, 400));
    var b = $('qfSupS'); b.disabled = true; b.textContent = 'جارٍ الإرسال…';
    var done = function () { b.disabled = false; b.textContent = '📨 ابعت الطلب'; $('qfSupT').value = ''; $('qfSupM').classList.add('sent'); };
    try { fetch(q, { mode: 'no-cors', keepalive: true }).then(done, function () { var i = new Image(); i.onload = i.onerror = done; i.src = q; }); }
    catch (e) { var i = new Image(); i.onload = i.onerror = done; i.src = q; }
  }

  /* مكان الزرار: جنب جرس التنبيهات في الشريط العلوي، ولو مش موجود يبقى زرار عايم تحت */
  function bell() { return $('bell') || $('ntB') || d.querySelector('#top [title="التنبيهات"]') || d.querySelector('#top [title="الإشعارات"]'); }
  function place() {
    if (!on || !d.body) return;
    var b = bell(), x = $('qfSupB');
    if (b && b.parentNode) {
      if (!x || x.parentNode !== b.parentNode) {
        if (x) x.remove();
        x = d.createElement('button'); x.id = 'qfSupB'; x.type = 'button'; x.title = 'الدعم الفني'; x.setAttribute('aria-label', 'الدعم الفني');
        x.innerHTML = '<span class="qsi">🛟</span><span class="qsl">دعم فني</span>';
        x.addEventListener('click', open); b.parentNode.insertBefore(x, b);
      }
    }
    var f = $('qfSupF'), need = !(x && vis(x));
    if (need && !f) { f = d.createElement('button'); f.id = 'qfSupF'; f.type = 'button'; f.title = 'الدعم الفني'; f.innerHTML = '🛟<span class="qsl">دعم فني</span>'; f.addEventListener('click', open); d.body.appendChild(f); }
    if (f) f.style.display = need ? '' : 'none';
  }
  function start() {
    if (on) return; on = true; build(); place();
    try { window.top.postMessage({ qf: 'supIn' }, SITE); } catch (e) { }
    var tm = 0; new MutationObserver(function () { clearTimeout(tm); tm = setTimeout(place, 250); }).observe(d.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style'] });
    addEventListener('resize', function () { clearTimeout(tm); tm = setTimeout(place, 250); });
  }
  function boot() {
    if (ALL === 1 || window.QFSUP_ALL === 1) return start();
    try { if (sessionStorage.getItem('qfsup') === '1') return start(); } catch (e) { }
    try { google.script.url.getLocation(function (l) { if (l && l.parameter && l.parameter.sup === '1') { try { sessionStorage.setItem('qfsup', '1'); } catch (e) { } start(); } }); } catch (e) { }
    /* فترة التجربة: بيظهر في نسخ العرض بس (اللي فيها صندوق «نسخة عرض للتجربة») */
    var n = 0, iv = setInterval(function () { if (on || ++n > 60) { clearInterval(iv); return; } if ($('qfDmBox') || /نسخة تجريبية|نسخة عرض للتجربة|نسخة العرض/.test(d.body.innerText || '')) { clearInterval(iv); try { sessionStorage.setItem('qfsup', '1'); } catch (e) { } start(); } }, 1500);
  }
  if (d.body) boot(); else d.addEventListener('DOMContentLoaded', boot);
})();
