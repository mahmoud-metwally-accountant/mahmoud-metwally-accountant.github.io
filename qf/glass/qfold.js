/* قيد فريد: تصليح الشكل على المتصفحات القديمة (ويندوز 7 و8 ومتصفح كروم أقدم من 111).
   يُحمَّل من glass.js عند المتصفح الذي لا يفهم مزج الألوان فقط، فلا أثر له على الأجهزة الحديثة.
   1) يحسب كل لون ممزوج ويضعه لونًا ثابتًا يتبدل مع الثيم والوضع الليلي.
   2) يجلب صور الرموز الناقصة من خطوط جوجل. لا يقرأ بيانات البرنامج ولا يغيّرها. */
(function () {
  if (window.QFOLD) return; var Q = window.QFOLD = { v: 1, err: [], n: 0 };
  var K = 'color-mix(', D = document, H = D.documentElement, EX = [], IX = {}, SC = {}, ST = null, C = {}, pr = null, tm = 0, nx = 0, ep = 0, dr = 1, last = 0, noInset = !CSS.supports('inset', '0');
  /* نهاية القوس المطابق */
  function end(s, i) { for (var d = 0; i < s.length; i++) { if (s[i] === '(') d++; else if (s[i] === ')' && !--d) return i; } return -1; }
  function split(s) { var o = [], d = 0, a = 0; for (var i = 0; i < s.length; i++) { var c = s[i]; if (c === '(') d++; else if (c === ')') d--; else if (c === ',' && !d) { o.push(s.slice(a, i).trim()); a = i + 1; } } o.push(s.slice(a).trim()); return o; }
  function reg(e) { e = e.replace(/\s+/g, ' '); if (IX[e] == null) { IX[e] = EX.length; EX.push({ e: e, v: (e.match(/--[\w-]+/g) || []) }); } return 'var(--qfm' + IX[e] + ')'; }
  function conv(s) {
    var o = '', i = 0, j, z; while ((j = s.indexOf(K, i)) >= 0) { z = end(s, j + K.length - 1); if (z < 0) break; o += s.slice(i, j) + reg(s.slice(j, z + 1)); i = z + 1; } s = o + s.slice(i);
    if (noInset) s = s.replace(/([;{\s])inset:([^;}!]+)(!important)?/g, function (m, a, v, im) { var p = v.trim().split(/\s+(?![^(]*\))/), t = p[0], r = p[1] || t, b = p[2] || t, l = p[3] || r; im = im || ''; return a + 'top:' + t + im + ';right:' + r + im + ';bottom:' + b + im + ';left:' + l + im; }).replace(/inset-inline-start:/g, 'right:').replace(/inset-inline-end:/g, 'left:');
    return s;
  }
  /* الأماكن التي تُعرَّف فيها متغيرات ألوان خاصة بجزء من الشاشة */
  function scopes(s) { s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/([^{}]+)\{([^{}]*--[\w-]+\s*:[^{}]*)\}/g, function (m, sel) { sel.split(',').forEach(function (x) { x = x.trim().replace(/::?(before|after|hover|focus|active|focus-visible|placeholder)\b/g, '').trim(); if (!x || x[0] === '@' || /^(:root|html|body)[^\s>+~]*(\s+body[^\s>+~]*)?$/.test(x)) return; if (!SC[x]) { SC[x] = 1; dr = 1; } }); }); }
  function sheet(el) {
    if (el.tagName === 'STYLE') { var t = el.textContent; if (el.id === 'qfoV' || (t.indexOf(K) < 0 && !(noInset && /inset/.test(t)) && el.__qfo)) return; el.__qfo = 1; dr = 1; scopes(t); var c = conv(t); if (c !== t) { el.textContent = c; Q.n++; } }
    else if (el.tagName === 'LINK' && /stylesheet/.test(el.rel) && /\/qf\//.test(el.href) && !el.__qfo) { el.__qfo = 1; fetch(el.href).then(function (r) { return r.text(); }).then(function (t) { if (t.indexOf(K) < 0) return; scopes(t); var n = D.createElement('style'); n.__qfo = 1; n.textContent = conv(t); el.after(n); el.disabled = true; Q.n++; dr = 1; later(); }).catch(function (e) { Q.err.push(e.message); }); }
  }
  function rgb(c) {
    if (c in C) return C[c]; if (/^transparent$/i.test(c)) return C[c] = [0, 0, 0, 0]; if (!pr) { pr = D.createElement('i'); pr.style.display = 'none'; } if (!pr.isConnected) H.appendChild(pr);
    pr.style.color = ''; pr.style.color = c; if (!pr.style.color) return C[c] = null; var m = getComputedStyle(pr).color.match(/[\d.]+/g); return C[c] = m && [+m[0], +m[1], +m[2], m[3] == null ? 1 : +m[3]];
  }
  function sub(s, cs) { for (var g = 0, i; g < 40 && (i = s.indexOf('var(')) >= 0; g++) { var z = end(s, i + 3), a = split(s.slice(i + 4, z)), v = cs.getPropertyValue(a[0]).trim(); if (!v && a.length > 1) v = a.slice(1).join(','); if (!v) return null; s = s.slice(0, i) + v + s.slice(z + 1); } return s; }
  function val(e, cs) {
    e = e.trim(); if (e.indexOf(K) !== 0) return /^currentcolor$/i.test(e) ? rgb(cs.color) : rgb(e);
    var a = split(e.slice(K.length, -1)), P = [], A = a.slice(1, 3).map(function (x) { var p = null; x = x.replace(/(^|\s)([\d.]+)%(?=\s|$)/, function (m, b, n) { p = +n; return ' '; }).trim(); P.push(p); return val(x, cs); });
    if (!A[0] || !A[1]) return A[0] || A[1] || null; var p = P[0], q = P[1]; if (p == null && q == null) p = q = 50; else if (p == null) p = 100 - q; else if (q == null) q = 100 - p; var S = p + q; if (!S) return null; var k = Math.min(1, S / 100); p /= S; q /= S;
    var al = A[0][3] * p + A[1][3] * q, o = [0, 1, 2].map(function (i) { return al ? Math.round((A[0][i] * A[0][3] * p + A[1][i] * A[1][3] * q) / al) : 0; }); o.push(+(al * k).toFixed(3)); return o;
  }
  function one(x, cs) { var s = sub(x.e, cs); if (!s) return ''; var r = val(s, cs); return r ? 'rgba(' + r.join(',') + ')' : ''; }
  function root() {
    if (!ST) { ST = D.createElement('style'); ST.id = 'qfoV'; } if (!ST.isConnected) D.head.appendChild(ST);
    for (var g = 0; g < 5; g++) { var t = [H, D.body].map(function (el, n) { var cs = getComputedStyle(el); return (n ? 'body' : 'html') + '{' + EX.map(function (x, i) { var v = one(x, cs); return v ? '--qfm' + i + ':' + v : ''; }).filter(Boolean).join(';') + '}'; }).join(''); if (t === ST.__t) return g > 0; ST.__t = t; ST.textContent = t; } return true;
  }
  /* ep يزيد عند تبدّل الثيم أو وصول نمط جديد؛ والعنصر المحسوب لا يُعاد حسابه ما لم يتغير */
  function local() {
    var ks = Object.keys(SC), L = new Set(D.querySelectorAll('[style*="--"]')); ks.forEach(function (s) { try { D.querySelectorAll(s).forEach(function (e) { L.add(e); }); } catch (e) { delete SC[s]; } });
    L.delete(H); L.delete(D.body); if (L.size > 1500) return; var VS = {}; EX.forEach(function (x, i) { x.v.forEach(function (v) { (VS[v] = VS[v] || []).push(i); }); }); var vs = Object.keys(VS);
    L.forEach(function (el) {
      var sg = ep + '|' + el.getAttribute('class') + '|' + el.getAttribute('style'); if (el.__qfs === sg) return;
      if (!el.offsetParent && !(el instanceof SVGElement) && getComputedStyle(el).position !== 'fixed') return; var cs = getComputedStyle(el), pa = getComputedStyle(el.parentNode.nodeType === 1 ? el.parentNode : H), old = el.__qfk || [];
      for (var g = 0, ch = true; g < 3 && ch; g++) {
        ch = false; var I = {}; vs.forEach(function (v) { if (cs.getPropertyValue(v) !== pa.getPropertyValue(v)) VS[v].forEach(function (i) { I[i] = 1; }); });
        var now = Object.keys(I); old.forEach(function (i) { if (!I[i]) el.style.removeProperty('--qfm' + i); }); now.forEach(function (i) { var v = one(EX[i], cs), n = '--qfm' + i; if (v && el.style.getPropertyValue(n) !== v) { el.style.setProperty(n, v); ch = true; } }); old = now;
      }
      el.__qfk = old; el.__qfs = ep + '|' + el.getAttribute('class') + '|' + el.getAttribute('style');
    });
  }
  function inl() { D.querySelectorAll('[style*="' + K + '"]').forEach(function (e) { e.setAttribute('style', conv(e.getAttribute('style'))); }); }
  function run() { tm = 0; var t0 = performance.now(); try { inl(); if (dr || nx !== EX.length) { dr = 0; nx = EX.length; root(); ep++; } local(); last = performance.now(); } catch (e) { Q.err.push(e.message); } Q.ms = Math.round(performance.now() - t0); Q.max = Math.max(Q.max || 0, Q.ms); Q.runs = (Q.runs || 0) + 1; }
  function later() { if (!tm) tm = setTimeout(run, Math.max(40, Math.min(300, last + 300 - performance.now()))); }
  function all(n) { if (n.nodeType !== 1) return; if (/^(STYLE|LINK)$/.test(n.tagName)) sheet(n); else if (n.querySelectorAll) n.querySelectorAll('style,link').forEach(sheet); }
  /* الرموز الناقصة على ويندوز القديم */
  var EM = '🔭🗣🆕🇦🇪🇬🇸🌃🌅🌇🌊🌍🌐🌗🌙🌟🌡🌤🌦🌧🌨🌫🌯🌱🌴🌷🌸🌹🌿🍂🍉🍌🍎🍕🍦🍩🍪🍫🍱🍳🍹🍽🍿🎁🎂🎈🎉🎒🎓🎚🎟🎤🎨🎩🎪🎫🎬🎯🎲🏁🏃🏅🏆🏊🏖🏗🏙🏛🏜🏝🏟🏠🏢🏥🏦🏨🏫🏬🏭🏰🏷🏺🐑🐢🐦🐪👀👁👆👋👌👍👏👑👔👕👜👟👤👥👦👧👨👩👶👷💉💎💔💜💡💤💧💪💬💯💰💱💲💳💵💸💹💺💻💼💾📁📂📃📄📅📆📇📈📉📊📋📌📍📎📐📑📒📓📕📖📗📘📚📜📝📞📣📤📥📦📧📨📱📲📴📵📶📷📸📺🔀🔁🔄🔍🔎🔐🔑🔒🔓🔔🔕🔗🔢🔤🔥🔧🔬🔮🔴🔵🔷🔹🕋🕌🕐🕒🕓🕕🕘🕵🖊🖋🖌🖥🖨🖼🗂🗄🗑🗓🗜🗺😌😍😐😞🙂🙈🙋🙏🚀🚌🚑🚗🚚🚨🚪🚫🚶🛂🛍🛎🛏🛒🛞🛟🛠🛡🛫🛬🛵🟠🟡🟢🤔🤖🤝🤱🤲🤸🥅🥇🥈🥉🥐🥗🥛🥡🥤🥧🥨🥪🥫🦜🧁🧃🧊🧍🧑🧒🧠🧩🧪🧫🧬🧭🧮🧱🧳🧶🧸🧹🧼🧾🩸🩺🪙🪪🪲✅❌⏳⏰⭐⚡➕';
  function emoji() {
    var c = D.createElement('canvas'), x, L = Array.from(new Set(Array.from(EM))); c.width = c.height = 24; x = c.getContext('2d', { willReadFrequently: true }); if (!x) return;
    function px(s) { x.clearRect(0, 0, 24, 24); x.font = '18px "Segoe UI Emoji","Segoe UI Symbol",Tahoma,sans-serif'; x.textBaseline = 'top'; x.fillText(s, 2, 2); return Array.prototype.join.call(x.getImageData(0, 0, 24, 24).data, ''); }
    var T = [px('\u{10FFFE}'), px('\u{1FBFE}'), px(' ')], M = L.filter(function (s) { return T.indexOf(px(s)) >= 0; }); Q.miss = M.length; if (!M.length) return;
    var fam = (getComputedStyle(D.body).fontFamily.split(',')[0] || 'Cairo').replace(/["']/g, '').trim(), FF = [fam, 'Cairo', 'Tajawal', 'Noto Color Emoji'].filter(function (x, i, a) { return a.indexOf(x) === i; });
    /* طلبات صغيرة، ولا تنزل إلا الرموز الناقصة */
    for (var i = 0; i < M.length; i += 90) fetch('https://fonts.googleapis.com/css2?family=Noto+Color+Emoji&display=swap&text=' + encodeURIComponent(M.slice(i, i + 90).join(''))).then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) { var out = ''; (t.match(/@font-face\s*\{[^}]*\}/g) || []).forEach(function (f) { FF.forEach(function (n) { ['400', '500', '600', '700', '800', '900'].forEach(function (w) { out += f.replace(/font-family:[^;]+/, 'font-family:"' + n + '"').replace(/font-weight:[^;]+/, 'font-weight:' + w); }); }); }); if (!out) return; var s = D.createElement('style'); s.__qfo = 1; s.textContent = out; D.head.appendChild(s); }).catch(function (e) { Q.err.push('emoji ' + e.message); });
  }
  function start() {
    all(H); run();
    new MutationObserver(function (L) { var go = false; L.forEach(function (m) { if (m.target === ST) return; if (m.type === 'attributes') { if (m.target === H || m.target === D.body) dr = 1; go = true; return; } if (m.target.tagName === 'STYLE') { sheet(m.target); go = true; } m.addedNodes.forEach(function (n) { if (n !== ST && n !== pr && n.nodeType === 1) { all(n); go = true; } }); }); if (go) later(); }).observe(H, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    setTimeout(function () { try { emoji(); } catch (e) { Q.err.push('emoji ' + e.message); } }, 400);
  }
  if (D.body) start(); else D.addEventListener('DOMContentLoaded', start);
})();
