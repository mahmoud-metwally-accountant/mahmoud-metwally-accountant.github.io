/* قيد فريد – التحكم في الشكل الزجاجي لكل البرامج من مكان واحد
   QFG_ALL = 1  → الشكل الزجاجي شغال في كل البرامج
   QFG_OFF = 1  → يقفل الشكل الزجاجي في كل البرامج (للرجوع للشكل القديم) */
window.QFG_ALL = 1;
window.QFG_OFF = 0;

/* إضافات واجهة المدارس (زرار الرجوع، شريط الموبايل، شريط القيادة، ترتيب الرئيسية، الإشعارات الجانبية)
   بتشتغل بس لما الشكل الزجاجي يبقى شغال في البرنامج */
(function () {
  if (window.QFG_OFF === 1 || window.QFG_MODS) return;
  var B = 'https://mahmoud-metwally-accountant.github.io/qf/glass/', T = Math.floor(Date.now() / 9e5), done = false;
  function load() {
    if (done || !document.body || !document.body.classList.contains('qfg')) return; done = true; window.QFG_MODS = 1;
    ['qfnav.js', 'qfplus.js'].forEach(function (f, i) { setTimeout(function () { var s = document.createElement('script'); s.src = B + f + '?t=' + T; document.body.appendChild(s); }, i * 150); });
  }
  function watch() { load(); if (!done) new MutationObserver(function (m, o) { load(); if (done) o.disconnect(); }).observe(document.body, { attributes: true, attributeFilter: ['class'] }); }
  if (document.body) watch(); else document.addEventListener('DOMContentLoaded', watch);
})();

/* زرار «دعم فني»: بيتحمّل في كل البرامج سواء الشكل الزجاجي شغال أو لأ (qfsup.js) */
(function () {
  if (window.QFSUP_L) return; window.QFSUP_L = 1;
  function ld() { var s = document.createElement('script'); s.src = 'https://mahmoud-metwally-accountant.github.io/qf/glass/qfsup.js?t=' + Math.floor(Date.now() / 9e5); document.body.appendChild(s); }
  if (document.body) ld(); else document.addEventListener('DOMContentLoaded', ld);
})();

/* وضع «من غير نت» (qfnet.js): الحركات بتتحفظ على الجهاز لما النت يفصل وبتترفع لوحدها لما يرجع.
   مقفول لحد ما QFN_ALL يبقى 1 جوه qfnet.js، أو لنسخة معيّنة بـ ?net=1 */
(function () {
  if (window.QFN_L) return; window.QFN_L = 1;
  function ld() { var s = document.createElement('script'); s.src = 'https://mahmoud-metwally-accountant.github.io/qf/glass/qfnet.js?t=' + Math.floor(Date.now() / 9e5); document.body.appendChild(s); }
  if (document.body) ld(); else document.addEventListener('DOMContentLoaded', ld);
})();

/* طبقة الشكل المشتركة (qfui.js): كل طفرة شكل تصل إلى كل البرامج من هنا.
   QFUI_MODE = 0 مقفولة، 1 نسخ العرض فقط، 2 كل البرامج */
window.QFUI_MODE = 1;
(function () {
  if (!window.QFUI_MODE || window.QFUI_L) return; window.QFUI_L = 1;
  function ld() { var s = document.createElement('script'); s.src = 'https://mahmoud-metwally-accountant.github.io/qf/glass/qfui.js?t=' + Math.floor(Date.now() / 9e5); document.body.appendChild(s); }
  if (document.body) ld(); else document.addEventListener('DOMContentLoaded', ld);
})();

/* المتصفحات القديمة (ويندوز 7 و8): qfold.js يعوّض مزج الألوان والرموز الناقصة. المتصفح الحديث لا يحمّله أصلًا */
(function () {
  if (window.QFOLD_L || !window.CSS || !CSS.supports || CSS.supports('color', 'color-mix(in srgb,red 50%,blue)')) return; window.QFOLD_L = 1;
  var s = document.createElement('script'); s.src = 'https://mahmoud-metwally-accountant.github.io/qf/glass/qfold.js?t=' + Math.floor(Date.now() / 9e5); (document.head || document.documentElement).appendChild(s);
})();

/* خانة التاريخ الفارغة: متصفح كروم العربي يعكس حروف «يوم/شهر/سنة»، وهذا يعيدها إلى ترتيبها. الشكل فقط، والقيمة لا تتغير */
(function () {
  if (document.getElementById('qfDt')) return; var s = document.createElement('style'), P = '::-webkit-datetime-edit'; s.id = 'qfDt';
  s.textContent = ['', '-fields-wrapper', '-text', '-year-field', '-month-field', '-day-field'].map(function (x) { return 'input[type=date]' + P + x; }).join() + '{unicode-bidi:normal!important}';
  (document.head || document.documentElement).appendChild(s);
})();

/* التقويم والمواعيد (qfcal.js): الزر لا يظهر إلا في برنامج وصله ملف الخادم QfCal.gs. الإيقاف للكل: احذف هذه الكتلة */
(function () {
  if (window.QFCAL_L) return; window.QFCAL_L = 1;
  function ld() { var s = document.createElement('script'); s.src = 'https://mahmoud-metwally-accountant.github.io/qf/glass/qfcal.js?t=' + Math.floor(Date.now() / 9e5); document.body.appendChild(s); }
  if (document.body) ld(); else document.addEventListener('DOMContentLoaded', ld);
})();

/* المساعد الذكي (qfai.js): لا يظهر إلا في برنامج وصله ملف الخادم QfAi.gs وفُعّل بمفتاح الشركة. الإيقاف للكل: احذف هذه الكتلة */
(function () {
  if (window.QFAI_L) return; window.QFAI_L = 1;
  function ld() { var s = document.createElement('script'); s.src = 'https://mahmoud-metwally-accountant.github.io/qf/glass/qfai.js?t=' + Math.floor(Date.now() / 9e5); document.body.appendChild(s); }
  if (document.body) ld(); else document.addEventListener('DOMContentLoaded', ld);
})();

/* مزايا المدارس لبقية البرامج (qfmore.js): مركز التقارير، كعوب الملفات، إغلاق الجلسة بعد ساعة، مفتاح Enter. لا يعمل في برنامج المدارس. الإيقاف للكل: احذف هذه الكتلة */
(function () {
  if (window.QFMORE_L) return; window.QFMORE_L = 1;
  function ld() { var s = document.createElement('script'); s.src = 'https://mahmoud-metwally-accountant.github.io/qf/glass/qfmore.js?t=' + Math.floor(Date.now() / 9e5); document.body.appendChild(s); }
  if (document.body) ld(); else document.addEventListener('DOMContentLoaded', ld);
})();
