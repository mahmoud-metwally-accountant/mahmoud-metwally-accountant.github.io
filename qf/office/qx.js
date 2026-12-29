(function(){
if(window.QX)return;window.QX=1;
var R=document.documentElement,B=document.body;
function $q(i){return document.getElementById(i)}
function E(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function g(k){try{return localStorage.getItem(k)}catch(e){return null}}function s_(k,v){try{localStorage.setItem(k,v)}catch(e){}}
/* الثيمات */
var TH=[['a','تلقائي: صبح وليل','linear-gradient(135deg,#ffd36a 0 50%,#1b1640 50%)'],['v','بنفسجي وبمبي','linear-gradient(135deg,#6a4cff,#ff6fa8)'],['o','محيط','linear-gradient(135deg,#00b49a,#1e7bff)'],['s','غروب','linear-gradient(135deg,#ff8a2b,#ff3d6e)'],['m','نعناع','linear-gradient(135deg,#16b364,#0aa5a4)'],['n','ليل','linear-gradient(135deg,#1b1640,#8b5cf6)']];
function hrR(){return +new Date().toLocaleString('en-US',{hour:'numeric',hour12:false,timeZone:'Asia/Riyadh'})%24}
function setT(k){if(!TH.some(function(t){return t[0]==k}))k='a';s_('qxT',k);R.setAttribute('data-t',k=='a'?(hrR()>=6&&hrR()<18?'v':'n'):k);var t=TH.filter(function(x){return x[0]==k})[0],b=$q('th');if(b)b.textContent='🎨 الثيم: '+t[1].split(':')[0];var p=$q('qxTh');if(p)[].forEach.call(p.querySelectorAll('button'),function(x){x.classList.toggle('on',x.dataset.t==k)});var m=document.querySelector('meta[name=theme-color]');if(m)m.content=k=='n'?'#0f0c24':'#ffffff'}
setT(g('qxT')||'a');setInterval(function(){if((g('qxT')||'a')=='a')setT('a')},600000);
/* خلفية الألوان */
if(!$q('qxBl')){var bl=document.createElement('div');bl.id='qxBl';bl.innerHTML='<i></i><i></i><i></i>';B.insertBefore(bl,B.firstChild)}
/* الأزرار الأساسية تطلع برا الغلاف عشان تبقى شريط عايم */
var hb0=document.querySelector('.cover .hb');if(hb0)B.appendChild(hb0);
/* شاشة الدخول: باب المكتب. صورتان (مغلق ومفتوح)، والدرفتان مقصوصتان من الأولى وتدوران بعد نجاح الدخول */
var au=$q('auth');if(au&&!$q('lgS'))(function(){
 var PV='?v=1',L=0.38079,R=0.61921,T=0.2675,BT=0.85759,IW=2100,IH=1400,TOP=.045,BOT=.955,O='https://mahmoud-metwally-accountant.github.io/qf/office/',S=document.createElement('div'),z='',W=0,H=0,pre,run=0,went=0;
 S.id='lgS';S.setAttribute('aria-hidden','true');S.innerHTML='<div class="lgi"><img class="lgo" alt=""><img class="lgc" alt=""><u class="lgl"></u><u class="lgr"></u><s></s></div><b class="lgf"></b>';B.appendChild(S);
 var I=S.firstChild,o=I.children[0],c=I.children[1],l=I.children[2],r=I.children[3];
 function fit(){var w=innerWidth,h=innerHeight,n=w<h*1.45,cd=au.querySelector('.qa-card');S.classList.toggle('lgN',n);au.classList.toggle('lgN',n);
  if(n){if(w!=W||!H){var free=Math.max(230,Math.min(h-cd.offsetHeight+24,w*1.24));H=free}}else H=h;W=w;
  var k=H/(IH*(BOT-TOP)),iw=IW*k,ih=IH*k,cx=n?w/2:Math.min(w*.35,cd.getBoundingClientRect().left-iw*.25);I.style.width=iw+'px';I.style.height=ih+'px';I.style.left=(cx-iw/2)+'px';I.style.top=(-TOP*ih)+'px';
  I.style.transformOrigin=(L+R)*50+'% '+(T+BT)*50+'%';S.style.setProperty('--dx',(w/2-cx)+'px');S.style.setProperty('--dy',(h*.48-(-TOP*ih+ih*(T+BT)/2))+'px');
  [[l,L],[r,(L+R)/2]].forEach(function(x){var e=x[0].style,dw=iw*(R-L)/2;e.left=iw*x[1]+'px';e.top=ih*T+'px';e.width=dw+'px';e.height=ih*(BT-T)+'px';e.backgroundSize=iw+'px '+ih+'px';e.backgroundPosition=-iw*x[1]+'px '+-ih*T+'px'});
  var s=I.children[4].style;s.left=iw*L+'px';s.width=iw*(R-L)+'px';s.top=ih*T+'px';s.height=ih*(BT-T)+'px';if(n)au.style.setProperty('--sh',H+'px');S.style.setProperty('--sh',H+'px')}
 function on(){if(z=='on')return;z='on';run++;S.className='';if(!c.src){c.src=O+'lg-door.webp'+PV;l.style.backgroundImage=r.style.backgroundImage='url('+c.src+')';c.onload=function(){setTimeout(function(){o.src=O+'lg-room.webp'+PV},300)}}S.style.display='block';H=0;fit()}
 function off(){if(z!='on')return;z='';var n=++run,fast=!went||!o.complete||!o.naturalWidth||matchMedia('(prefers-reduced-motion:reduce)').matches;went=0;S.classList.remove('busy');if(fast){S.style.display='none';return}S.classList.add('go');setTimeout(function(){if(n==run){S.style.display='none';S.className=''}},1300)}
 function see(){getComputedStyle(au).display=='none'?off():on()}
 new MutationObserver(see).observe(au,{attributes:true,attributeFilter:['style']});addEventListener('resize',function(){if(z=='on')fit()});
 /* النصوص بالفصحى، والدوال نفسها كما هي */
 var TX={'انتهت الجلسة، ادخل تاني.':'انتهت الجلسة. سجّل الدخول من جديد.','كلمتين السر مش زي بعض.':'كلمتا السر غير متطابقتين.','دخلت بكلمة سر مؤقتة. اختار يوزر وكلمة سر جداد عشان تكمّل.':'دخلت بكلمة سر مؤقتة. اختر اسم مستخدم وكلمة سر جديدين للمتابعة.','لسه ما اتعملش يوزر وكلمة سر. افتح رابط اللوحة الأصلي وإنت داخل بجيميلك واختارهم من هناك.':'لم يُنشأ اسم مستخدم وكلمة سر بعد. افتح رابط اللوحة الأصلي وأنت داخل بحساب جوجل، واخترهما من هناك.'},er=$q('aE'),bt=$q('aB');
 function fix(){var t=er.textContent,n=TX[t]||t.replace(/^اتبعتت قبل كده من شوية على (.*)، صالحة نص ساعة\.$/,'أُرسلت قبل قليل إلى $1، وهي صالحة نصف ساعة.').replace(/^بعتنا كلمة سر مؤقتة على إيميلك (.*)، صالحة نص ساعة\.$/,'أرسلنا كلمة سر مؤقتة إلى بريدك $1، وهي صالحة نصف ساعة.');if(n!=t)er.textContent=n}
 function words(){var m=window.AM||'in',h=new Date().getHours(),g=h>=4&&h<12?'صباح الخير':'مساء الخير';$q('aG').textContent=g+' أستاذ محمود';
  $q('aT').textContent=m=='setup'?'اختر اسم المستخدم وكلمة السر':m=='ch'?'تغيير اسم المستخدم وكلمة السر':'';$q('aS').textContent=m=='setup'?'تدخل بهما من أي جوال أو كمبيوتر. كلمة السر 10 أحرف على الأقل، فيها حروف وأرقام، ولا تستخدمها في مكان آخر.':m=='ch'?'اكتب كلمة السر الحالية، ثم الاسم وكلمة السر الجديدين.':'';bt.textContent=m=='in'?'تسجيل الدخول':'حفظ ودخول';fix()}
 var P2={aO:'كلمة السر الحالية',aU:'اسم المستخدم',aP:'كلمة السر',aP2:'أعد كتابة كلمة السر'};for(var k in P2){$q(k).placeholder=P2[k];$q(k).setAttribute('aria-label',P2[k])}
 var rm=$q('aRw');rm.querySelector('b').textContent='تذكرني على هذا الجهاز';rm.querySelector('small').textContent='تبقى داخلًا 30 يومًا ما لم تضغط «خروج». لا تخترها على جهاز غيرك.';
 var EY='<svg viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path class="x" d="M4 20L20 4"/></svg>';[].forEach.call(au.querySelectorAll('.qa-eye'),function(e){e.innerHTML=EY});
 var sa=window.showAuth;if(sa)window.showAuth=function(){var v=sa.apply(this,arguments);words();if(z=='on'){H=0;fit()}return v};
 new MutationObserver(function(){fix();if(er.textContent&&bt.dataset.b){S.classList.remove('no');void S.offsetWidth;S.classList.add('no')}if(z=='on'&&S.classList.contains('lgN'))fit()}).observe(er,{childList:true,characterData:true,subtree:true});
 new MutationObserver(function(){var d=bt.disabled;S.classList.toggle('busy',d);if(d){bt.dataset.b=1;went=1;bt.textContent='جارٍ الدخول…'}else{if(getComputedStyle(au).display!='none'){bt.textContent=(window.AM||'in')=='in'?'تسجيل الدخول':'حفظ ودخول'}setTimeout(function(){delete bt.dataset.b;if(z=='on')went=0},0)}}).observe(bt,{attributes:true,attributeFilter:['disabled']});
 words();see();
})();
/* شريط الأوامر والثيم */
var cv=document.querySelector('.cover');
if(cv&&!$q('qxTop')){var tp=document.createElement('div');tp.id='qxTop';
 tp.innerHTML='<div id="qxCmd"><input id="qxQ" autocomplete="off" placeholder="اكتب اللي عايزه: «وقّف فرست»، «افتح المقصف»، «شركة جديدة»…"><kbd>Ctrl + K</kbd><div id="qxR"></div></div><button id="qxThB" title="الثيم">🎨</button><div id="qxTh"><h4>🎨 ثيم مكتبك</h4>'+TH.map(function(t){return'<button data-t="'+t[0]+'"><i style="background:'+t[2]+'"></i>'+t[1]+'</button>'}).join('')+'</div>';
 cv.parentNode.insertBefore(tp,cv);setT(g('qxT')||'a')}
var thp=$q('qxTh');
function thOpen(){thp.classList.toggle('on')}
$q('qxThB').onclick=function(e){e.stopPropagation();thOpen()};
thp.onclick=function(e){var b=e.target.closest('button');if(b){setT(b.dataset.t);thp.classList.remove('on');if(window.toast)toast('الثيم بقى: '+b.textContent.trim())}};
var thb=$q('th');if(thb)thb.onclick=function(e){e.stopPropagation();thOpen();window.scrollTo({top:0,behavior:'smooth'})};
document.addEventListener('click',function(e){if(!e.target.closest('#qxTh,#qxThB,#th'))thp.classList.remove('on');if(!e.target.closest('#qxCmd'))$q('qxR').classList.remove('on')});
/* أدوات */
function cos(){return window.D&&D.companies||[]}
function A(c){return window.AC&&AC[c.code]||null}
function KS(c){return window.SK&&SK[c.st]||'ON'}
function icn(c){return window.IC&&IC[c.act]||'📁'}
function col(c){return c.color||window.CL&&CL[c.act]||'#6a4cff'}
function op(o,code){var b=document.createElement('button');b.dataset.op=o;b.dataset.c=code;var l=$q('list');if(l&&l.onclick)l.onclick({target:b})}
function norm(t){return String(t||'').toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[ًٌٍَُِّْـ]/g,'').replace(/\s+/g,' ').trim()}
function rec(c){var a=A(c);if(!a)return 0;var t=Math.max(a.lg||0,a.dt||0);if(!t)return 0;var h=(Date.now()-t)/36e5;return h<.34?100:h<3?88:h<24?72:h<48?55:h<168?32:12}
/* ===== الكروت ===== */
function enh(){
 [].forEach.call(document.querySelectorAll('#list .co'),function(el){if(el.dataset.qx)return;el.dataset.qx=1;var c=window.byCode&&byCode(el.dataset.code);if(!c)return;var k=KS(c);el.setAttribute('data-k',k);el.style.setProperty('--c',col(c));
  var ic=el.querySelector('.ah .ic');if(ic){ic.innerHTML='<span>'+ic.innerHTML+'</span>';ic.style.setProperty('--p',rec(c))}
  var h3=el.querySelector('h3');if(h3&&window.live&&live(c))h3.insertAdjacentHTML('beforeend','<span class="qxLv">دلوقتي</span>');
  if(k=='ON'||k=='OFF'){var sw=document.createElement('button');sw.type='button';sw.className='qxSw'+(k=='OFF'?' off':'');sw.title=k=='OFF'?'تشغيل':'إيقاف';sw.innerHTML='<b>'+(k=='OFF'?'موقوفة':'شغالة')+'</b>';
   sw.onclick=function(e){e.stopPropagation();op(k=='OFF'?'on':'off',c.code)};el.querySelector('.ah').appendChild(sw)}
  var a=A(c);if(a&&a.d7&&a.d7.length){var mx=Math.max.apply(null,a.d7.concat([1])),tot=a.d7.reduce(function(x,y){return x+y},0);
   var d=document.createElement('div');d.innerHTML='<div class="qxCap"><span>حركة آخر ٧ أيام</span><span>'+tot+' حركة</span></div><div class="qxD7">'+a.d7.map(function(v,i){return'<i class="'+(v?'':'z')+'" style="height:'+Math.max(4,Math.round(v/mx*40))+'px;animation-delay:'+(i*.05)+'s" title="'+v+'"></i>'}).join('')+'</div>';
   var lg=el.querySelector('.lgr');(lg||el.querySelector('.ops')).insertAdjacentElement(lg?'afterend':'beforebegin',d)}
 });
 [].forEach.call(document.querySelectorAll('#list .co'),function(el,i){el.style.animationDelay=Math.min(i*.05,.6)+'s'});
 [].forEach.call(document.querySelectorAll('#list .lr'),function(el){var c=window.byCode&&byCode(el.dataset.code);if(c)el.style.setProperty('--c',col(c))});
 pulse()}
/* ===== نبض اليوم ===== */
function pulse(){
 var w=document.querySelector('.wrap'),t2=document.querySelector('.top2');if(!w||!t2)return;var p=$q('qxPulse');
 if(!p){p=document.createElement('div');p.id='qxPulse';t2.parentNode.insertBefore(p,t2.nextSibling)}
 if(!window.AC){p.innerHTML='<h4>⚡ نبض اليوم</h4><div class="qxTl"><div class="nil">بنقرا حركة النهارده…</div></div>';return}
 var td=new Date().toDateString(),ev=[];
 cos().forEach(function(c){var a=A(c);if(!a)return;var L=a.ev&&a.ev.length?a.ev:[[a.lg,1,a.lu],[a.dt,0,a.op]];var seen={};L.forEach(function(x){if(!x||!x[0]||seen[x[0]])return;seen[x[0]]=1;if(new Date(x[0]).toDateString()==td)ev.push({c:c,t:x[0],lg:!!x[1],x:x[2]||''})})});
 var now=new Date(),hn=now.getHours()+now.getMinutes()/60;var h0=6;ev.forEach(function(e){var h=new Date(e.t).getHours();if(h<h0)h0=h});var h1=Math.max(Math.ceil(hn)+1,h0+6);if(h1>24)h1=24;
 function px(h){return (h-h0)/(h1-h0)*96+2}
 var hrs='';for(var h=h0;h<=h1;h+=Math.max(1,Math.round((h1-h0)/8))){var hh=h%24,lb=(hh%12||12)+(hh<12?' ص':' م');hrs+='<span class="g" style="right:'+px(h)+'%"></span><span class="h" style="right:'+px(h)+'%">'+lb+'</span>'}
 ev.sort(function(a,b){return a.t-b.t});var lanes=[];
 var dots=ev.map(function(e,i){var d=new Date(e.t),h=d.getHours()+d.getMinutes()/60,x=px(h),ln=0;while(lanes[ln]!=null&&x-lanes[ln]<2.6)ln++;lanes[ln]=x;if(ln>2)ln=ln%3;var tm=d.toLocaleTimeString('ar-EG-u-nu-latn',{hour:'numeric',minute:'2-digit'});
  return'<span class="d'+(e.lg?' lg':'')+'" data-code="'+E(e.c.code)+'" title="'+E(tm+' · '+e.c.name+' · '+(e.lg?'دخول '+e.x:e.x))+'" style="--c:'+E(col(e.c))+';right:'+x+'%;top:'+(10+ln*26)+'px;animation-delay:'+(i*.04)+'s">'+icn(e.c)+'</span>'}).join('');
 p.innerHTML='<h4>⚡ نبض اليوم<small>'+(ev.length?ev.length+' حركة النهارده · الدايرة = دخول، المربع = عملية':'')+'</small></h4><div class="qxTl">'+hrs+(ev.length?dots:'<div class="nil">لسه ما فيش حركة النهارده.</div>')+'<span class="now" style="right:'+px(hn)+'%"></span></div>';
 p.onclick=function(e){var d=e.target.closest('[data-code]');if(d&&window.detail)detail(byCode(d.dataset.code))}}
/* لفّ draw و act */
if(typeof window.draw=='function'&&!window.draw.qx){var d0=window.draw;window.draw=function(){var r=d0.apply(this,arguments);try{enh()}catch(e){}return r};window.draw.qx=1}
/* ===== صفحة الشركة ===== */
if(typeof window.detail=='function'&&!window.detail.qx){var dt0=window.detail;window.detail=function(c){var r=dt0.apply(this,arguments);try{coPage(c)}catch(e){}return r};window.detail.qx=1}
function coPage(c){if(!c)return;var ov=$q('ovD'),dl=ov.querySelector('.dl'),k=KS(c),a=A(c)||{};ov.classList.add('qxCo');dl.style.setProperty('--c',col(c));
 [].forEach.call(dl.querySelectorAll('.qxHd,.qxTabs,.qxPn.ov1'),function(x){x.remove()});
 var hd=document.createElement('div');hd.className='qxHd';hd.innerHTML='<div class="ic">'+icn(c)+'</div><div><h3>'+E(c.name)+'</h3><p>'+E(c.act)+' · '+E(c.code)+' · '+(k=='OFF'?'موقوفة':k=='ON'?(window.live&&live(c)?'شغالة دلوقتي':'شغالة'):'مستنية خطوة منك')+'</p></div>';
 var tb=document.createElement('div');tb.className='qxTabs';tb.innerHTML='<button class="on" data-p="1">نظرة عامة</button><button data-p="2">الدخول والروابط</button>';
 var p1=document.createElement('div');p1.className='qxPn ov1';
 var d7=a.d7||[],w=d7.length?d7.reduce(function(x,y){return x+y},0):null;
 p1.innerHTML='<div class="qxBx"><div><b>'+(a.n||0)+'</b><span>دخول النهارده</span></div><div><b>'+(w==null?'—':w)+'</b><span>حركة آخر ٧ أيام</span></div><div><b>'+(a.us==null?'—':a.us)+'</b><span>مستخدم دخلوا آخر ٧ أيام</span></div></div>'+
  '<div class="qxAc"><button data-a="op"><i>🚀</i>افتح البرنامج</button><button data-a="wa"><i>💬</i>واتساب</button>'+(k=='OFF'?'<button data-a="on"><i>▶️</i>تشغيل</button>':'<button data-a="off"><i>⏸</i>إيقاف</button>')+'<button data-a="ed"><i>✏️</i>تعديل</button></div>'+
  (d7.length?'<div class="qxCap"><span>حركة آخر ٧ أيام</span><span>'+w+' حركة</span></div><div class="qxD7" style="height:60px">'+d7.map(function(v,i){var mx=Math.max.apply(null,d7.concat([1]));return'<i class="'+(v?'':'z')+'" style="height:'+Math.max(4,Math.round(v/mx*60))+'px;animation-delay:'+(i*.05)+'s" title="'+v+'"></i>'}).join('')+'</div>':'')+
  '<div class="qxEv"><h4>آخر الحركة</h4>'+((a.rec&&a.rec.length)?a.rec.map(function(r){var d=new Date(r[0]);return'<div><i>'+d.toLocaleTimeString('ar-EG-u-nu-latn',{hour:'numeric',minute:'2-digit'})+'</i>'+E(r[2]||'')+'<small>'+E(r[1]||'')+' · '+E(window.rel?rel(r[0]):'')+'</small></div>'}).join(''):(a.lg||a.dt?(a.lg?'<div><i>'+E(rel(a.lg))+'</i>دخول '+E(a.lu||'')+'</div>':'')+(a.dt?'<div><i>'+E(rel(a.dt))+'</i>'+E(a.op||'')+'</div>':''):'<p>لسه ما فيش حركة متسجلة.</p>'))+'</div>';
 var b0=$q('dB');b0.classList.add('qxPn');b0.hidden=true;
 dl.insertBefore(hd,b0);dl.insertBefore(tb,b0);dl.insertBefore(p1,b0);
 tb.onclick=function(e){var b=e.target.closest('button');if(!b)return;[].forEach.call(tb.children,function(x){x.classList.toggle('on',x==b)});p1.hidden=b.dataset.p!='1';b0.hidden=b.dataset.p!='2'};
 p1.onclick=function(e){var b=e.target.closest('[data-a]');if(!b)return;var x=b.dataset.a;
  if(x=='op'){var t=b0.querySelector('[data-d=op]');if(t)t.click()}else if(x=='wa'){var t2=b0.querySelector('[data-d=wa]');if(t2)t2.click()}
  else if(x=='ed'){var t3=b0.querySelector('[data-d=ed]');if(t3)t3.click()}else{ov.classList.remove('on');op(x,c.code)}}}
/* لما الصفحة تتقفل ترجع عادي */
var ovD=$q('ovD');if(ovD)new MutationObserver(function(){if(!ovD.classList.contains('on')&&ovD.classList.contains('qxCo')){ovD.classList.remove('qxCo');var b0=$q('dB');if(b0){b0.hidden=false;b0.classList.remove('qxPn')}[].forEach.call(ovD.querySelectorAll('.qxHd,.qxTabs,.qxPn.ov1'),function(x){x.remove()})}}).observe(ovD,{attributes:true,attributeFilter:['class']});
/* ===== الإشعارات متجمّعة ===== */
var pl=$q('pNL');if(pl){var busy=0;new MutationObserver(function(){if(busy)return;var li=[].filter.call(pl.children,function(x){return x.tagName=='LI'&&x.querySelector(':scope>b')});if(li.length<1)return;busy=1;
 var G={},O=[];li.forEach(function(x){var n=x.querySelector(':scope>b').textContent.trim();if(!G[n]){G[n]=[];O.push(n)}G[n].push(x)});
 var f=document.createDocumentFragment();O.forEach(function(n,i){var c=cos().filter(function(x){return x.name==n})[0],nw=G[n].filter(function(x){return x.classList.contains('nw')}).length;
  var gp=document.createElement('li');gp.className='qxNg';gp.style.listStyle='none';gp.style.animationDelay=(i*.05)+'s';if(c)gp.style.setProperty('--c',col(c));
  gp.innerHTML='<h5><i>'+(c?icn(c):/دعم/.test(n)?'🛟':'🔔')+'</i>'+E(n)+'<b class="'+(nw?'':'z')+'">'+(nw?nw+' جديد':G[n].length)+'</b></h5><ul class="nl"></ul>';
  var ul=gp.querySelector('ul');G[n].forEach(function(x){ul.appendChild(x)});
  gp.querySelector('h5').onclick=function(){if(c&&window.detail){$q('ovP').classList.remove('on');detail(c)}};f.appendChild(gp)});
 pl.innerHTML='';pl.appendChild(f);setTimeout(function(){busy=0},0)}).observe(pl,{childList:true})}
/* ===== شريط الأوامر ===== */
var CMD=[['＋','شركة جديدة','فتح حساب شركة جديدة','add'],['✨','إنشاء نسخة','إنشاء','mk'],['↻','ترحيل الحركة','ترحيل تحديث','rf'],['🔔','الإشعارات','اشعارات تنبيهات','bell'],['📧','حساباتي على جوجل','جيميل حسابات','gmb'],['📒','جدول السجل','سجل','reg'],['🎨','غيّر الثيم','لون ثيم الوان','th'],['🔑','دخولي وكلمة السر','دخولي كلمه السر','chl'],['🚪','خروج','خروج','lo']];
var VB=[['off',/^(وقف|وقّف|اوقف|إيقاف|ايقاف|اقفل|قفل)\s*/,'⏸','إيقاف'],['on',/^(شغل|شغّل|تشغيل|فعل|فعّل)\s*/,'▶️','تشغيل'],['open',/^(افتح|فتح|ادخل|دخول)\s*/,'🚀','فتح'],['wa',/^(واتساب|واتس|ابعت|كلم|كلّم)\s*/,'💬','واتساب'],['det',/^(تفاصيل|صفحه|صفحة|بيانات)\s*/,'📄','التفاصيل'],['ed',/^(عدل|عدّل|تعديل)\s*/,'✏️','تعديل']];
var RS=[],SEL=0,Q=$q('qxQ'),RB=$q('qxR');
function find(q){q=norm(q);if(!q)return[];return cos().filter(function(c){return norm(c.name+' '+c.code+' '+(c.more||'')+' '+c.act).indexOf(q)>-1||q.split(' ').every(function(w){return norm(c.name+' '+c.code+' '+c.act).indexOf(w)>-1})})}
function build(){var v=Q.value.trim(),q=norm(v),out=[];
 if(!q){out=cos().slice(0,6).map(function(c){return{c:c,o:'open',i:'🚀',t:'افتح '+c.name,s:'فتح'}});CMD.slice(0,4).forEach(function(m){out.push({m:m[3],i:m[0],t:m[1],s:'أمر'})})}
 else{var vb=null,rest=v;VB.some(function(x){var m=x[1].exec(norm(v));if(m){vb=x;rest=norm(v).slice(m[0].length);return true}});
  var L=find(rest||(vb?'':v));
  if(vb)L.forEach(function(c){var k=KS(c);if(vb[0]=='off'&&k=='OFF'){out.push({c:c,o:'on',i:'▶️',t:c.name+' موقوفة دلوقتي، شغّلها؟',s:'تشغيل'});return}if(vb[0]=='on'&&k=='ON'){out.push({c:c,o:'det',i:'📄',t:c.name+' شغالة أصلاً، افتح صفحتها',s:'صفحة الشركة'});return}out.push({c:c,o:vb[0],i:vb[2],t:vb[3]+' '+c.name,s:vb[3]})});
  else L.forEach(function(c){var k=KS(c);out.push({c:c,o:'open',i:'🚀',t:'افتح '+c.name,s:c.act});out.push({c:c,o:'wa',i:'💬',t:'واتساب '+c.name,s:'واتساب'});out.push({c:c,o:k=='OFF'?'on':'off',i:k=='OFF'?'▶️':'⏸',t:(k=='OFF'?'شغّل ':'وقّف ')+c.name,s:k=='OFF'?'تشغيل':'إيقاف'});out.push({c:c,o:'det',i:'📄',t:'تفاصيل '+c.name,s:'صفحة الشركة'})});
  CMD.forEach(function(m){if(norm(m[1]+' '+m[2]).indexOf(q)>-1)out.push({m:m[3],i:m[0],t:m[1],s:'أمر'})})}
 RS=out.slice(0,9);SEL=0;draw2()}
function draw2(){RB.innerHTML=RS.length?RS.map(function(r,i){return'<div data-i="'+i+'" class="'+(i==SEL?'on':'')+'" style="--c:'+(r.c?E(col(r.c)):'var(--a1)')+'"><i>'+(r.c&&r.o!='open'?r.i:r.c?icn(r.c):r.i)+'</i>'+E(r.t)+'<small>'+E(r.s)+'</small></div>'}).join(''):'<p>ما لقيتش حاجة بالاسم ده. جرّب اسم الشركة أو رمزها.</p>';RB.classList.add('on')}
function run(r){if(!r)return;RB.classList.remove('on');Q.value='';Q.blur();
 if(r.m){if(r.m=='th'){thOpen();return}var b=$q(r.m);if(b)b.click();return}
 if(r.o=='det'){if(window.detail)detail(r.c);return}op(r.o,r.c.code)}
Q.addEventListener('input',build);Q.addEventListener('focus',build);
Q.addEventListener('keydown',function(e){if(e.key=='ArrowDown'){SEL=Math.min(SEL+1,RS.length-1);draw2();e.preventDefault()}else if(e.key=='ArrowUp'){SEL=Math.max(SEL-1,0);draw2();e.preventDefault()}else if(e.key=='Enter'){run(RS[SEL]);e.preventDefault()}else if(e.key=='Escape'){RB.classList.remove('on');Q.blur()}});
RB.addEventListener('click',function(e){var d=e.target.closest('[data-i]');if(d)run(RS[+d.dataset.i])});
document.addEventListener('keydown',function(e){if((e.ctrlKey||e.metaKey)&&(e.key=='k'||e.key=='K'||e.key=='ك')){e.preventDefault();Q.focus();Q.select()}});


/* ===== شاشة التحميل بشعار قيد فريد ===== */
(function(){if($q('qxLd'))return;var l=document.createElement('div');l.id='qxLd';l.innerHTML='<div class="lg"><b>ق</b><i></i></div><p>يُفتح مكتبك…</p><small>قيد فريد · كل شركاتك في مكان واحد</small>';B.appendChild(l);
 var t0=Date.now();function ready(){var au=$q('auth');return (window.D&&D.companies)||(au&&au.offsetParent!==null&&getComputedStyle(au).display!='none')||Date.now()-t0>12000}
 (function w(){if(ready()){l.classList.add('off');setTimeout(function(){l.remove()},700)}else setTimeout(w,200)})()})();
/* ===== رسومات للشاشات الفاضية ===== */
function emp(){var L=$q('list');if(!L)return;var x=L.querySelector('.qxEmp');var has=L.querySelector('.co,.lr,table');if(has){if(x)x.remove();return}if(x)return;
 if(!window.D||!D.companies)return;var any=D.companies.length;L.insertAdjacentHTML('beforeend','<div class="qxEmp"><div class="art"><span>🗂️</span><i>✨</i><i>🔍</i></div><b>'+(any?'مفيش شركات بالبحث أو الفلتر ده':'لسه مفيش شركات')+'</b><p>'+(any?'جرّب كلمة تانية أو دوس «الكل».':'دوس «إنشاء» وافتح أول حساب شركة.')+'</p></div>')}
/* ===== ألوان مكتبك بلمسة (جنب الساعة) ===== */
function swc(){var ck=document.querySelector('.cover .clk');if(!ck||$q('qxSwc'))return;var d=document.createElement('div');d.id='qxSwc';
 d.innerHTML='<small>🎨 غيّر ألوان مكتبك</small><div>'+TH.map(function(t){return'<button type="button" data-t="'+t[0]+'" title="'+E(t[1])+'" style="background:'+t[2]+'"></button>'}).join('')+'</div>';
 ck.appendChild(d);d.onclick=function(e){var b=e.target.closest('button');if(!b)return;e.stopPropagation();setT(b.dataset.t);mark();if(window.toast)toast('الثيم بقى: '+b.title)};mark()}
function mark(){var k=g('qxT')||'a',d=$q('qxSwc');if(d)[].forEach.call(d.querySelectorAll('button'),function(x){x.classList.toggle('on',x.dataset.t==k)})}
swc();
/* ===== «الكل» في توزيع المجالات ===== */
function allChip(){var ds=document.querySelector('.dist');if(!ds)return;var o=ds.querySelector('.qxAll');if(o){o.querySelector('b').textContent=cos().length;o.classList.toggle('on',!($q('fa')||{}).value);return}var n=cos().length;var b=document.createElement('button');b.type='button';b.className='qxAll';b.innerHTML='الكل <b>'+n+'</b>';
 b.onclick=function(){var s=$q('fa');if(s){s.value='';window.SF='';if(window.draw)draw()}};
 ds.insertBefore(b,ds.firstChild);allChip()}
/* ===== إضافات: الاشتراكات، الدعم الفني، ملخص الصبح، النسخة الاحتياطية، نسخ العرض جنب الأساسية ===== */
var META={subs:{}};
function CALL(){return window.call?call.apply(null,arguments):Promise.reject('')}
function isDemo(c){return /^(نسخة (تجربة|طبق الأصل)|رابط عرض)/.test(c.note||'')||/-demo$/i.test(c.code)||/نسخة العرض|تجربة/.test(c.name||'')}
function dLeft(c){var d=(META.subs||{})[c.code];if(!d)return null;var t=new Date(d+'T23:59:59+03:00').getTime();return Math.ceil((t-Date.now())/864e5)}
function subTxt(n){return n<0?'الاشتراك خلص من '+(-n)+' يوم':n==0?'الاشتراك بيخلص النهارده':'باقي '+n+' يوم على الاشتراك'}
function loadMeta(){CALL('qxMeta').then(function(m){META=m&&m.subs?m:{subs:{}};deco();morn()}).catch(function(){})}
/* شارة الاشتراك + ترتيب نسخ العرض جنب الأساسية */
function deco(){
 var L=$q('list');if(!L)return;
 [].forEach.call(L.querySelectorAll('.co'),function(el){var c=window.byCode&&byCode(el.dataset.code);if(!c)return;var x=el.querySelector('.qxSb');if(x)x.remove();var n=dLeft(c);
  if(n!=null){var b=document.createElement('div');b.className='qxSb'+(n<=7?' warn':'');b.textContent='📅 '+subTxt(n);var ah=el.querySelector('.ah');ah.parentNode.insertBefore(b,ah.nextSibling)}
  if(isDemo(c)&&!el.querySelector('.qxDm')){var h=el.querySelector('.ac');if(h)h.insertAdjacentHTML('afterbegin','<span class="qxDm">نسخة عرض</span> ')}});
 if(window.VW!=='c'||!L.querySelector('.co'))return;
 [].forEach.call(L.querySelectorAll('.qxSec'),function(x){x.remove()});
 var cards=[].slice.call(L.querySelectorAll('.co')),G={},O=[];
 cards.forEach(function(el){var c=byCode(el.dataset.code);var k=c?c.act:'';if(!G[k]){G[k]=[];O.push(k)}G[k].push({el:el,d:c&&isDemo(c)})});
 var f=document.createDocumentFragment();O.forEach(function(k){var a=G[k],dm=a.filter(function(x){return x.d}).length,c0=byCode(a[0].el.dataset.code);
  
  a.filter(function(x){return!x.d}).concat(a.filter(function(x){return x.d})).forEach(function(x){f.appendChild(x.el)})});
 L.appendChild(f)}
/* ملخص الصبح */
function morn(){
 if(!window.AC)return;var w=document.querySelector('.wrap'),t2=document.querySelector('.top2');if(!w||!t2)return;var dk=new Date().toDateString();var m=$q('qxMorn');
 if(g('qxMorn')==dk){if(m)m.remove();return}
 var tot=0,n=0,best=null,bv=0,exp=[];cos().forEach(function(c){var a=A(c);var y=a&&a.d7?a.d7[5]||0:0;tot+=y;if(y){n++;if(y>bv){bv=y;best=c}}var d=dLeft(c);if(d!=null&&d<=7)exp.push(c.name+' ('+subTxt(d)+')')});
 var h=hrR(),hi=h>=4&&h<12?'صباح الخير':'مساء الخير';
 var l1=tot?'امبارح اتسجلت '+tot+' حركة في '+n+(n==1?' شركة':' شركات')+'، وأنشطهم '+E(best.name)+' ('+bv+').':'امبارح ما اتسجلتش حركة في شركاتك.';
 var l2=exp.length?'⚠️ '+exp.map(E).join('، '):'كل الاشتراكات المتسجلة تمام.';var td0=today(),dueT=(typeof TASKS!='undefined'?TASKS:[]).filter(function(t){return!t.done&&t.due&&t.due<=td0});var l3=dueT.length?'⏰ عندك '+dueT.length+(dueT.length==1?' تذكير: ':' تذكيرات: ')+dueT.slice(0,3).map(function(t){var c=byCode(t.code);return E((c?c.name+': ':'')+t.t)}).join('، ')+(dueT.length>3?'…':''):'';
 if(!m){m=document.createElement('div');m.id='qxMorn';t2.parentNode.insertBefore(m,t2)}
 m.innerHTML='<i>☀️</i><div><b>'+hi+' يا محمود 👋</b><p>'+l1+'</p><p'+(exp.length?' class="warn"':'')+'>'+l2+'</p>'+(l3?'<p class="warn">'+l3+'</p>':'')+'</div><button title="إخفاء للنهارده">×</button>';
 m.querySelector('button').onclick=function(){s_('qxMorn',dk);m.remove()}}
/* صفحة الشركة: الاشتراك والنسخة الاحتياطية */
function coExtra(c){var p=document.querySelector('#ovD .qxPn.ov1');if(!p||!c)return;var n=dLeft(c),d=(META.subs||{})[c.code]||'';
 var x=document.createElement('div');x.className='qxCx';
 x.innerHTML='<div class="qxSubBox"><h4>📅 الاشتراك</h4><p class="'+(n!=null&&n<=7?'warn':'')+'">'+(n==null?'لسه ما اتحددش موعد انتهاء الاشتراك.':subTxt(n)+' · ينتهي '+E(d))+'</p><div class="row"><input type="date" class="f" value="'+E(d)+'"><button class="btn pr" data-x="ss">حفظ</button>'+(d?'<button class="btn" data-x="sc">شيل الموعد</button>':'')+'</div></div>'+
  '<div class="qxSubBox"><h4>💾 نسخة احتياطية</h4><p>بتاخد نسخة من بيانات الشركة في مجلدها، والأصل ما بيتلمسش. خدها قبل أي تحديث.</p><div class="row"><button class="btn pr" data-x="bk">خد نسخة احتياطية دلوقتي</button></div><p class="qxBkR"></p></div>';
 p.appendChild(x);
 x.onclick=function(e){var b=e.target.closest('[data-x]');if(!b)return;var a=b.dataset.x;
  if(a=='ss'||a=='sc'){var v=a=='sc'?'':x.querySelector('input').value;if(a=='ss'&&!v){toast('اختار التاريخ الأول');return}b.disabled=true;CALL('qxSub',c.code,v).then(function(m){META=m;toast(v?'اتحفظ موعد الاشتراك':'اتشال موعد الاشتراك');deco();morn();x.remove();coExtra(c)}).catch(function(m){b.disabled=false;toast(String(m))})}
  else if(a=='bk'){b.disabled=true;b.textContent='بناخد النسخة…';CALL('qxBackup',c.code).then(function(r){b.textContent='✓ اتاخدت';var q=x.querySelector('.qxBkR');q.innerHTML='اتحفظت باسم «'+E(r.name)+'». <a href="'+E(r.url)+'" target="_blank" rel="noopener">افتحها</a>';toast('النسخة الاحتياطية اتاخدت')}).catch(function(m){b.disabled=false;b.textContent='خد نسخة احتياطية دلوقتي';toast(String(m))})}}}
if(typeof window.detail=='function'){var dt1=window.detail;window.detail=function(c){var r=dt1.apply(this,arguments);try{coExtra(c)}catch(e){}return r};window.detail.qx=1}
/* الدعم الفني */
var sov=document.createElement('div');sov.className='ov';sov.id='qxSupOv';sov.innerHTML='<div class="dl"><h2>🛟 طلبات الدعم الفني <button class="x" data-close>×</button></h2><div class="qxTabs" style="padding:0 0 10px"><button class="on" data-f="o">مفتوحة</button><button data-f="d">اتحلت</button></div><div id="qxSupL"><p class="qxNil">بيحمّل…</p></div></div>';B.appendChild(sov);
var SUPF='o',SUP=[];
function supDraw(){var L=SUP.filter(function(s){return SUPF=='o'?!s.done:!!s.done});var el=$q('qxSupL');
 el.innerHTML=L.length?L.map(function(s){var ph=(String(s.t).match(/جوال\s*([+\d\s-]{7,})/)||[])[1]||'',d=ph.replace(/\D/g,'');if(/^05\d{8}$/.test(d))d='966'+d.slice(1);else if(/^01\d{9}$/.test(d))d='20'+d.slice(1);
  return'<div class="qxSp'+(s.done?' dn':'')+'"><div><b>'+E(s.co)+'</b><small>'+E(s.at)+'</small><p>'+E(s.t)+'</p></div><div class="b">'+(d?'<a class="btn" target="_blank" rel="noopener" href="https://wa.me/'+d+'">💬 رد واتساب</a>':'')+'<button class="btn'+(s.done?'':' pr')+'" data-r="'+s.row+'" data-on="'+(s.done?0:1)+'">'+(s.done?'رجّعه مفتوح':'✓ اتحل')+'</button></div></div>'}).join(''):'<p class="qxNil">'+(SUPF=='o'?'مفيش طلبات دعم مفتوحة دلوقتي 🎉':'لسه ما فيش طلبات اتقفلت.')+'</p>'}
function supOpen(){sov.classList.add('on');CALL('qxSup').then(function(r){SUP=Array.isArray(r)?r:[];supDraw();supBadge()}).catch(function(m){$q('qxSupL').innerHTML='<p class="qxNil">'+E(m)+'</p>'})}
function supBadge(){var b=$q('qxSupB');if(!b)return;var n=SUP.filter(function(s){return!s.done}).length;var x=b.querySelector('.bn');x.textContent=n;x.classList.toggle('on',n>0)}
sov.addEventListener('click',function(e){if(e.target==sov||e.target.closest('[data-close]')){sov.classList.remove('on');return}var t=e.target.closest('[data-f]');if(t){SUPF=t.dataset.f;[].forEach.call(sov.querySelectorAll('[data-f]'),function(x){x.classList.toggle('on',x==t)});supDraw();return}
 var r=e.target.closest('[data-r]');if(r){r.disabled=true;CALL('qxSupDone',+r.dataset.r,r.dataset.on=='1').then(function(x){SUP=Array.isArray(x)?x:[];supDraw();supBadge();toast(r.dataset.on=='1'?'الطلب اتقفل':'الطلب رجع مفتوح')}).catch(function(m){r.disabled=false;toast(String(m))})}});
var hb=document.querySelector('.hb');if(hb&&!$q('qxSupB')){var sb=document.createElement('button');sb.className='btn';sb.id='qxSupB';sb.innerHTML='🛟 الدعم الفني<b class="bn"></b>';sb.onclick=supOpen;var bl=$q('bell');hb.insertBefore(sb,bl?bl.nextSibling:hb.firstChild)}
CMD.splice(4,0,['🛟','طلبات الدعم الفني','دعم فني طلبات','qxSupB']);
setTimeout(function(){CALL('qxSup').then(function(r){SUP=Array.isArray(r)?r:[];supBadge()}).catch(function(){})},2500);
/* البحث: المستخدمين كمان */
var find0=find;find=function(q){return find0(q)};
var build0=build;build=function(){build0();var q=norm(Q.value);if(q.length<2||!window.AC)return;var seen={},ex=[];cos().forEach(function(c){var a=A(c);if(!a)return;var us=[a.lu].concat((a.rec||[]).map(function(r){return r[1]}));us.forEach(function(u){if(!u||seen[c.code+u])return;if(norm(u).indexOf(q)>-1){seen[c.code+u]=1;ex.push({c:c,o:'det',i:'👤',t:'المستخدم '+u+' في '+c.name,s:'مستخدم'})}})});if(ex.length){RS=RS.concat(ex).slice(0,10);draw2()}};
Q.removeEventListener('input',build0);Q.removeEventListener('focus',build0);Q.addEventListener('input',function(){build()});Q.addEventListener('focus',function(){build()});
/* ===== (٣) أرقام بتتحرك + خلفية حية ===== */
function cnt(el){var t=el.textContent.trim();if(el.__qxW!=null&&t===String(el.__qxW))return;if(!/^\d{1,6}$/.test(t))return;var to=+t;
 if(el.__qxT===to&&!el.__qxA)return;var from=el.__qxA?(+el.__qxW||0):(el.__qxT!=null?el.__qxT:0);el.__qxT=to;if(to<2&&!el.__qxA){el.__qxW=null;return}
 var t0=performance.now(),d=Math.min(1400,500+Math.abs(to-from)*40),id=(el.__qxI||0)+1;el.__qxI=id;el.__qxA=1;
 (function st(now){if(el.__qxI!==id)return;var p=Math.min(1,(now-t0)/d),e=1-Math.pow(1-p,3),v=Math.round(from+(to-from)*e);el.__qxW=v;el.textContent=v;if(p<1)requestAnimationFrame(st);else{el.__qxA=0;el.__qxW=null;el.textContent=to}})(t0)}
function counts(){[].forEach.call(document.querySelectorAll('.tb .st b,.qxBx b,#dT2,.dist .row b,.qxAll b'),cnt)}
(function(){var bl=$q('qxBl');if(!bl||bl.dataset.live)return;bl.dataset.live=1;for(var i=0;i<2;i++)bl.appendChild(document.createElement('i'));var p='';for(var j=0;j<18;j++)p+='<b style="right:'+Math.round(Math.random()*100)+'%;top:'+Math.round(Math.random()*100)+'%;animation-delay:-'+(Math.random()*20).toFixed(1)+'s;animation-duration:'+(14+Math.random()*16).toFixed(1)+'s;--s:'+(3+Math.random()*5).toFixed(1)+'px"></b>';bl.insertAdjacentHTML('beforeend',p);
 var mx=0,my=0,raf=0;document.addEventListener('pointermove',function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;if(!raf)raf=requestAnimationFrame(function(){raf=0;bl.style.transform='translate('+(mx*-18)+'px,'+(my*-18)+'px)'})},{passive:true})})();
/* ===== (٤) شعار كل شركة ===== */
var LOGO={};try{LOGO=JSON.parse(sessionStorage.getItem('qxLg')||'{}')||{}}catch(e){}
function lgOf(c){return c&&LOGO[c.code]||''}
function lgPaint(){[].forEach.call(document.querySelectorAll('#list .co'),function(el){var c=byCode(el.dataset.code),u=lgOf(c),ic=el.querySelector('.ah .ic span')||el.querySelector('.ah .ic');if(!ic)return;
  if(u){if(!ic.querySelector('img.qxLg')){ic.dataset.ic=ic.dataset.ic||ic.innerHTML;ic.innerHTML='<img class="qxLg" alt="" src="'+u+'">'}else ic.querySelector('img').src=u}else if(ic.dataset.ic&&ic.querySelector('img.qxLg'))ic.innerHTML=ic.dataset.ic});
 var hd=document.querySelector('#ovD .qxHd .ic');if(hd&&window.QXC){var u2=lgOf(QXC);hd.innerHTML=u2?'<img class="qxLg" alt="" src="'+u2+'">':icn(QXC)}}
function loadLogos(){CALL('qxLogos').then(function(m){LOGO=m&&typeof m=='object'?m:{};try{sessionStorage.setItem('qxLg',JSON.stringify(LOGO))}catch(e){}lgPaint()}).catch(function(){})}
function pickLogo(c){var f=document.createElement('input');f.type='file';f.accept='image/*';f.onchange=function(){var x=f.files[0];if(!x)return;var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var S=160,cv=document.createElement('canvas');cv.width=cv.height=S;var g2=cv.getContext('2d'),k=Math.min(S/im.width,S/im.height),w=im.width*k,h=im.height*k;g2.drawImage(im,(S-w)/2,(S-h)/2,w,h);var d=cv.toDataURL('image/png');if(d.length>60000)d=cv.toDataURL('image/jpeg',.85);
  toast('بنرفع الشعار…');CALL('qxLogoSet',c.code,d).then(function(m){LOGO=m||{};try{sessionStorage.setItem('qxLg',JSON.stringify(LOGO))}catch(e){}lgPaint();toast('الشعار اتحفظ')}).catch(function(m){toast(String(m))})};im.src=r.result};r.readAsDataURL(x)};f.click()}
/* ===== (٥) مهام وملاحظات لكل شركة ===== */
var TASKS=[];function today(){return new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Riyadh'})}
function tkOf(code){return TASKS.filter(function(t){return t.code==code})}
function dShort(d){var p=String(d).split('-');return p.length==3?(+p[2])+'/'+(+p[1]):d}
function tkPaint(){[].forEach.call(document.querySelectorAll('#list .co'),function(el){var x=el.querySelector('.qxTk');if(x)x.remove();var L=tkOf(el.dataset.code).filter(function(t){return!t.done});if(!L.length)return;
  var du=L.filter(function(t){return t.due}).sort(function(a,b){return a.due<b.due?-1:1})[0],td=today(),late=du&&du.due<=td;
  var b=document.createElement('button');b.type='button';b.className='qxTk'+(late?' late':'');b.innerHTML='📝 '+L.length+(L.length==1?' مهمة':' مهام')+(du?' · '+(du.due<td?'متأخرة من '+dShort(du.due):du.due==td?'تذكير النهارده':'تذكير '+dShort(du.due)):'');
  b.onclick=function(e){e.stopPropagation();var c=byCode(el.dataset.code);if(c&&window.detail){detail(c);setTimeout(function(){var t=document.querySelector('#ovD .qxTabs [data-p="3"]');if(t)t.click()},60)}};var ah=el.querySelector('.ah');ah.parentNode.insertBefore(b,ah.nextSibling)});
 if(window.QXC)tkPanel(QXC)}
function loadTasks(){return CALL('qxTasks').then(function(r){TASKS=Array.isArray(r)?r:[];tkPaint();morn()}).catch(function(){})}
function tkPanel(c){var p=document.querySelector('#ovD .qxPn.ov3');if(!p||!c)return;var L=tkOf(c.code).sort(function(a,b){return(a.done-b.done)||((a.due||'9')<(b.due||'9')?-1:1)}),td=today();
 p.innerHTML='<form class="qxTkF"><input name="t" maxlength="300" placeholder="اكتب مهمة أو ملاحظة للشركة دي…" required><input name="d" type="date" title="تاريخ التذكير (اختياري)"><button class="btn pr">إضافة</button></form>'+
  (L.length?'<div class="qxTkL">'+L.map(function(t){var st=t.done?'dn':t.due&&t.due<td?'late':t.due==td?'td':'';return'<div class="qxTkI '+st+'"><button class="ck" data-k="'+t.row+'" data-on="'+(t.done?0:1)+'" title="'+(t.done?'رجّعها مفتوحة':'اتعملت')+'">'+(t.done?'✓':'')+'</button><div><p>'+E(t.t)+'</p><small>'+(t.due?'⏰ '+E(t.due)+(st=='late'?' · متأخرة':st=='td'?' · النهارده':''):'من غير تذكير')+(t.at?' · اتضافت '+E(t.at):'')+'</small></div><button class="del" data-x="'+t.row+'" title="مسح">×</button></div>'}).join('')+'</div>':'<p class="qxNil">مفيش مهام ولا ملاحظات للشركة دي لسه.</p>');
 p.querySelector('form').onsubmit=function(e){e.preventDefault();var f=e.target,b=f.querySelector('button');b.disabled=true;CALL('qxTaskAdd',c.code,f.t.value,f.d.value).then(function(r){TASKS=r||[];tkPaint();morn();toast('اتضافت')}).catch(function(m){b.disabled=false;toast(String(m))})};
 p.onclick=function(e){var k=e.target.closest('[data-k]'),x=e.target.closest('[data-x]');if(k){k.disabled=true;CALL('qxTaskSet',+k.dataset.k,k.dataset.on=='1').then(function(r){TASKS=r||[];tkPaint();morn()}).catch(function(m){toast(String(m))})}
  else if(x){if(!confirm('تمسح المهمة دي؟'))return;CALL('qxTaskDel',+x.dataset.x).then(function(r){TASKS=r||[];tkPaint();morn();toast('اتمسحت')}).catch(function(m){toast(String(m))})}}}
/* تبويب المهام + زرار الشعار في صفحة الشركة */
if(window.detail&&!window.detail.qx3){var dt3=window.detail;window.detail=function(c){var r=dt3.apply(this,arguments);try{window.QXC=c;coMore(c)}catch(e){}return r};window.detail.qx=1;window.detail.qx3=1}
function coMore(c){var dl=document.querySelector('#ovD .dl'),tb=dl&&dl.querySelector('.qxTabs');if(!tb)return;var n=tkOf(c.code).filter(function(t){return!t.done}).length;
 if(!tb.querySelector('[data-p="3"]'))tb.insertAdjacentHTML('beforeend','<button data-p="3">مهام وملاحظات'+(n?' <b class="qxN">'+n+'</b>':'')+'</button>');
 var p1=dl.querySelector('.qxPn.ov1'),b0=$q('dB'),p3=dl.querySelector('.qxPn.ov3');if(!p3){p3=document.createElement('div');p3.className='qxPn ov3';p3.hidden=true;p1.parentNode.insertBefore(p3,p1.nextSibling)}
 tb.onclick=function(e){var b=e.target.closest('button');if(!b)return;[].forEach.call(tb.children,function(x){x.classList.toggle('on',x==b)});p1.hidden=b.dataset.p!='1';b0.hidden=b.dataset.p!='2';p3.hidden=b.dataset.p!='3'};
 var hd=dl.querySelector('.qxHd>div:nth-child(2)');if(hd&&!dl.querySelector('.qxLgB')){hd.insertAdjacentHTML('beforeend','<button class="qxLgB" title="غيّر شعار الشركة">🖼️ '+(lgOf(c)?'غيّر الشعار':'حط شعار الشركة')+'</button>');dl.querySelector('.qxLgB').onclick=function(){pickLogo(c)}}
 tkPanel(c);lgPaint()}
var ovD3=$q('ovD');if(ovD3)new MutationObserver(function(){if(!ovD3.classList.contains('on')){window.QXC=null;[].forEach.call(ovD3.querySelectorAll('.qxPn.ov3,.qxLgB'),function(x){x.remove()})}}).observe(ovD3,{attributes:true,attributeFilter:['class']});
/* ===== (٦) تقرير مقارنة الشركات ===== */
var cov=document.createElement('div');cov.className='ov';cov.id='qxCmpOv';cov.innerHTML='<div class="dl"><h2>📊 مقارنة الشركات <button class="x" data-close>×</button></h2><div class="qxTabs" style="padding:0 0 10px"><button class="on" data-m="all">كل الحركة</button><button data-m="lg">الدخول</button><button data-m="op">العمليات</button></div><div id="qxCmpB"><p class="qxNil">بنجمع حركة الشركات…</p></div></div>';B.appendChild(cov);
var CMP=null,CMPM='all';var MN=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
function cmpVal(o,i){return CMPM=='lg'?o.lg[i]:CMPM=='op'?o.op[i]:o.lg[i]+o.op[i]}
function cmpDraw(){var el=$q('qxCmpB');if(!CMP||!CMP.ms){return}var ms=CMP.ms,n=ms.length,L=cos().filter(function(c){return CMP.co[c.code]});
 var rows=L.map(function(c){var o=CMP.co[c.code],v=ms.map(function(_,i){return cmpVal(o,i)});return{c:c,o:o,v:v,cur:v[n-1],prev:v[n-2]||0,tot:v.reduce(function(a,b){return a+b},0)}}).sort(function(a,b){return b.cur-a.cur||b.tot-a.tot});
 if(!rows.length){el.innerHTML='<p class="qxNil">لسه مفيش حركة متسجلة نقارن بيها.</p>';return}
 var top=rows[0],low=rows.filter(function(r){return!isDemo(r.c)&&KS(r.c)!='OFF'}).slice(-1)[0]||rows[rows.length-1],mx=Math.max.apply(null,rows.map(function(r){return Math.max.apply(null,r.v)}).concat([1]));
 var tm=ms.map(function(_,i){return rows.reduce(function(a,r){return a+r.v[i]},0)}),tmx=Math.max.apply(null,tm.concat([1]));
 el.innerHTML='<div class="qxCmpK"><div><small>🏆 أنشط شركة الشهر ده</small><b>'+E(top.c.name)+'</b><span>'+top.cur+' حركة</span></div><div class="lo"><small>💤 أقل شركة حركة</small><b>'+E(low.c.name)+'</b><span>'+low.cur+' حركة</span></div><div><small>📈 إجمالي الشهر ده</small><b>'+tm[n-1]+'</b><span>'+(tm[n-2]?(tm[n-1]>=tm[n-2]?'▲ ':'▼ ')+Math.abs(Math.round((tm[n-1]-tm[n-2])/tm[n-2]*100))+'% عن الشهر اللي فات':'أول شهر')+'</span></div></div>'+
  '<h4>إجمالي الحركة بالشهور</h4><div class="qxCmpM">'+tm.map(function(v,i){var m=+ms[i].split('-')[1]-1;return'<div><b>'+v+'</b><i style="height:'+Math.max(4,Math.round(v/tmx*110))+'px;animation-delay:'+(i*.06)+'s"></i><span>'+MN[m]+'</span></div>'}).join('')+'</div>'+
  '<h4>كل شركة لوحدها</h4><div class="qxCmpT">'+rows.map(function(r,ri){var ch=r.prev?Math.round((r.cur-r.prev)/r.prev*100):null;return'<div class="r" data-code="'+E(r.c.code)+'" style="--c:'+E(col(r.c))+';animation-delay:'+(ri*.04)+'s"><span class="ic">'+(lgOf(r.c)?'<img class="qxLg" alt="" src="'+lgOf(r.c)+'">':icn(r.c))+'</span><div class="nm"><b>'+E(r.c.name)+'</b><small>'+E(r.c.act)+(isDemo(r.c)?' · نسخة عرض':'')+'</small></div><div class="sp">'+r.v.map(function(v){return'<i style="height:'+Math.max(2,Math.round(v/mx*34))+'px"></i>'}).join('')+'</div><div class="nb"><b>'+r.cur+'</b><small>'+(ch==null?'—':(ch>=0?'▲ ':'▼ ')+Math.abs(ch)+'%')+'</small></div></div>'}).join('')+'</div>'+
  '<p class="qxCmpN">الأرقام من سجل كل شركة في آخر ٦ شهور، والمتحدّث كل نص ساعة.</p>'}
function cmpOpen(){cov.classList.add('on');if(CMP)cmpDraw();CALL('qxCompare').then(function(r){CMP=r;cmpDraw()}).catch(function(m){$q('qxCmpB').innerHTML='<p class="qxNil">'+E(m)+'</p>'})}
cov.addEventListener('click',function(e){if(e.target==cov||e.target.closest('[data-close]')){cov.classList.remove('on');return}var t=e.target.closest('[data-m]');if(t){CMPM=t.dataset.m;[].forEach.call(cov.querySelectorAll('[data-m]'),function(x){x.classList.toggle('on',x==t)});cmpDraw();return}var r=e.target.closest('.r[data-code]');if(r&&window.detail){cov.classList.remove('on');detail(byCode(r.dataset.code))}});
var hb2=document.querySelector('.hb');if(hb2&&!$q('qxCmpBt')){var cb=document.createElement('button');cb.className='btn';cb.id='qxCmpBt';cb.innerHTML='📊 مقارنة الشركات';cb.onclick=cmpOpen;var sp=$q('qxSupB');hb2.insertBefore(cb,sp?sp.nextSibling:null)}
CMD.splice(5,0,['📊','مقارنة الشركات','تقرير مقارنة أنشط','qxCmpBt']);
/* تشغيل الإضافات بعد كل رسم */
var d1=window.draw;window.draw=function(){var r=d1.apply(this,arguments);try{deco();morn();swc();allChip();emp();lgPaint();tkPaint();counts()}catch(e){}return r};window.draw.qx=1;
loadMeta();loadLogos();loadTasks();setTimeout(counts,300);

/* ===== ٧–١٢: البحث بالصوت، وضع العرض للعميل، ترتيبي بالسحب، المفضلة، صوت الإشعار، ملخص اليوم ===== */
function tst(t){if(window.toast)toast(t)}
/* المفضلة والترتيب: محفوظين على الجهاز وفي المكتب عشان يبانوا على الموبايل واللابتوب */
var PF={fav:[],ord:[]};try{var pf0=JSON.parse(g('qxPf')||'null');if(pf0&&Array.isArray(pf0.fav))PF={fav:pf0.fav,ord:Array.isArray(pf0.ord)?pf0.ord:[]}}catch(e){}
function pfSave(){s_('qxPf',JSON.stringify(PF));CALL('qxPrefSet',JSON.stringify(PF)).catch(function(){})}
function loadPf(){CALL('qxPref').then(function(r){if(r&&Array.isArray(r.fav)){PF={fav:r.fav,ord:Array.isArray(r.ord)?r.ord:[]};s_('qxPf',JSON.stringify(PF));if(window.draw)draw()}}).catch(function(){})}
function isFav(cd){return PF.fav.indexOf(cd)>-1}
var FVO=g('qxFvO')=='1';
function fvPaint(){var L=$q('list');if(!L)return;var cards=[].slice.call(L.querySelectorAll('.co'));
 cards.forEach(function(el){var cd=el.dataset.code,b=el.querySelector('.qxFv');if(!b){b=document.createElement('button');b.type='button';b.className='qxFv';b.title='المفضلة';b.onclick=function(e){e.stopPropagation();var i=PF.fav.indexOf(cd);if(i>-1)PF.fav.splice(i,1);else PF.fav.push(cd);pfSave();tst(i>-1?'اتشالت من المفضلة':'اتضافت للمفضلة ⭐');if(window.draw)draw()};el.appendChild(b)}
  var on=isFav(cd);b.classList.toggle('on',on);b.textContent=on?'★':'☆';el.classList.toggle('qxIsFv',on);
  var h=el.querySelector('.qxDr');if(!h){h=document.createElement('span');h.className='qxDr';h.title='اسحب عشان ترتّب';h.textContent='⠿';el.appendChild(h);drag(h,el)}});
 /* ترتيبي */
 if(soV()=='my'){var ord=PF.ord.slice();cards.sort(function(a,b){var x=ord.indexOf(a.dataset.code),y=ord.indexOf(b.dataset.code);return(x<0?1e4:x)-(y<0?1e4:y)})}
 /* المفضلة فوق */
 var f=cards.filter(function(e){return e.classList.contains('qxIsFv')}).concat(cards.filter(function(e){return!e.classList.contains('qxIsFv')}));
 var fr=document.createDocumentFragment();f.forEach(function(e){e.style.display=FVO&&!e.classList.contains('qxIsFv')?'none':'';fr.appendChild(e)});L.appendChild(fr);
 L.classList.toggle('qxMy',soV()=='my');cards.forEach(function(e){e.draggable=soV()=='my'});fvChip()}
function fvChip(){var ds=document.querySelector('.dist');if(!ds)return;var o=ds.querySelector('.qxFvC');if(!o){o=document.createElement('button');o.type='button';o.className='qxAll qxFvC';o.onclick=function(){FVO=!FVO;s_('qxFvO',FVO?'1':'0');if(window.draw)draw()};var a=ds.querySelector('.qxAll');ds.insertBefore(o,a?a.nextSibling:ds.firstChild)}
 o.innerHTML='⭐ المفضلة <b>'+PF.fav.filter(function(c){return window.byCode&&byCode(c)}).length+'</b>';o.classList.toggle('on',FVO)}
/* ترتيبي بالسحب */
var so=$q('so');function soV(){return so?so.value:''}
if(so&&!so.querySelector('[value="my"]')){so.insertAdjacentHTML('beforeend','<option value="my">ترتيبي (اسحب الكروت)</option>');if(g('qxSo')=='my')so.value='my';so.addEventListener('change',function(){s_('qxSo',so.value);if(so.value=='my'){if(!PF.ord.length){PF.ord=[].map.call(document.querySelectorAll('#list .co'),function(e){return e.dataset.code});pfSave()}tst('اسحب أي كارت من علامة ⠿ وحطه مكان ما تحب')}})}
function drag(h,el){h.addEventListener('pointerdown',function(e){if(soV()!='my'||e.pointerType=='mouse')return;e.preventDefault();e.stopPropagation();var L=$q('list');el.classList.add('qxDrg');
 function mv(ev){var t=document.elementFromPoint(ev.clientX,ev.clientY);t=t&&t.closest&&t.closest('#list .co');if(!t||t==el)return;var r=t.getBoundingClientRect(),aft=(ev.clientY-r.top)>r.height/2||((ev.clientX-r.left)<r.width/2&&Math.abs(ev.clientY-r.top-r.height/2)<r.height/3);L.insertBefore(el,aft?t.nextSibling:t)}
 function up(){document.removeEventListener('pointermove',mv);document.removeEventListener('pointerup',up);document.removeEventListener('pointercancel',up);el.classList.remove('qxDrg');
  var cur=[].map.call(L.querySelectorAll('.co'),function(x){return x.dataset.code});PF.ord=cur.concat(PF.ord.filter(function(c){return cur.indexOf(c)<0}));pfSave()}
 document.addEventListener('pointermove',mv);document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up)});
 h.addEventListener('click',function(e){e.stopPropagation();if(soV()!='my'){if(so){so.value='my';so.dispatchEvent(new Event('change'))}if(window.draw)draw()}})}
/* السحب بالماوس على الكمبيوتر */
var DG=null,LS=$q('list');if(LS){LS.addEventListener('dragstart',function(e){var c=e.target.closest&&e.target.closest('.co');if(!c||soV()!='my')return;DG=c;c.classList.add('qxDrg');try{e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',c.dataset.code)}catch(x){}});
 LS.addEventListener('dragover',function(e){if(!DG)return;e.preventDefault();var t=e.target.closest&&e.target.closest('.co');if(!t||t==DG)return;var r=t.getBoundingClientRect(),aft=(e.clientY-r.top)>r.height/2;LS.insertBefore(DG,aft?t.nextSibling:t)});
 LS.addEventListener('drop',function(e){if(DG)e.preventDefault()});
 LS.addEventListener('dragend',function(){if(!DG)return;DG.classList.remove('qxDrg');DG=null;var cur=[].map.call(LS.querySelectorAll('.co'),function(x){return x.dataset.code});PF.ord=cur.concat(PF.ord.filter(function(c){return cur.indexOf(c)<0}));pfSave()})}
/* البحث بالصوت: الصفحة اللي فوق (مكتبي على موقعك) هي اللي بتسمع، لأن المتصفح ما بيسمحش بالميكروفون جوه إطار جوجل */
var cmdB=$q('qxCmd');if(cmdB&&!$q('qxMic')){var mic=document.createElement('button');mic.type='button';mic.id='qxMic';mic.title='دوّر بصوتك';mic.textContent='🎤';cmdB.insertBefore(mic,cmdB.querySelector('kbd'));
 var SRc=window.SpeechRecognition||window.webkitSpeechRecognition,vRec=null,VON=0,VT=null,PH0=Q.placeholder,GH0=window.GH||'https://mahmoud-metwally-accountant.github.io';
 function vOn(){VON=1;mic.classList.add('on');Q.placeholder='بسمعك… قول مثلاً «افتح المقصف»'}
 function vOff(){VON=0;mic.classList.remove('on');Q.placeholder=PH0}
 function vText(t){Q.value=String(t||'').trim();Q.dispatchEvent(new Event('input'));Q.focus()}
 function vErr(e){vOff();tst(e=='not-allowed'||e=='service-not-allowed'?'اسمح للميكروفون من إعدادات المتصفح وجرب تاني':e=='no-speech'?'ما سمعتش حاجة، جرب تاني':e=='none'?'البحث بالصوت مش متاح في المتصفح ده':'البحث بالصوت وقف، جرب تاني')}
 function local(){if(!SRc)return vErr('none');vRec=new SRc();vRec.lang='ar-EG';vRec.interimResults=true;vOn();
  vRec.onresult=function(ev){var t='';for(var i=0;i<ev.results.length;i++)t+=ev.results[i][0].transcript;vText(t)};vRec.onerror=function(ev){vRec=null;vErr(ev.error)};vRec.onend=function(){vRec=null;if(VON)vOff()};
  try{vRec.start()}catch(x){vRec=null;vErr('start')}}
 window.addEventListener('message',function(e){if(e.origin!==GH0)return;var d=e.data||{};
  if(d.qf=='voiceA'){clearTimeout(VT);if(!d.ok)vErr('none');else vOn()}else if(d.qf=='voiceT')vText(d.t);else if(d.qf=='voiceE')vErr(d.e);else if(d.qf=='voiceEnd'){if(VON)vOff()}});
 mic.onclick=function(e){e.stopPropagation();if(vRec){vRec.stop();return}
  if(VON){try{window.top.postMessage({qf:'voiceX'},GH0)}catch(x){}vOff();return}
  if(window.top!==window){try{window.top.postMessage({qf:'voice'},GH0)}catch(x){}VT=setTimeout(local,1200);return}local()}}
/* صوت الإشعار */
var SND=g('qxSnd')!='0',AX=null,BN=-1;
function unlock(){if(AX)return;try{AX=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}
document.addEventListener('pointerdown',unlock,{once:true});
function chime(){if(!SND)return;unlock();if(!AX)return;try{if(AX.state=='suspended')AX.resume();var t=AX.currentTime;[[880,0],[1318.5,.13]].forEach(function(n){var o=AX.createOscillator(),v=AX.createGain();o.type='sine';o.frequency.value=n[0];v.gain.setValueAtTime(0,t+n[1]);v.gain.linearRampToValueAtTime(.22,t+n[1]+.02);v.gain.exponentialRampToValueAtTime(.001,t+n[1]+.45);o.connect(v);v.connect(AX.destination);o.start(t+n[1]);o.stop(t+n[1]+.5)})}catch(e){}}
function bellWatch(){var e=$q('bellN');if(!e)return setTimeout(bellWatch,1500);BN=parseInt(e.textContent)||0;new MutationObserver(function(){var n=parseInt(e.textContent)||0;if(n>BN)chime();BN=n}).observe(e,{childList:true,characterData:true,subtree:true})}
bellWatch();
var thp2=$q('qxTh');if(thp2&&!$q('qxSndB')){var sb=document.createElement('button');sb.id='qxSndB';sb.className='qxOpt';function sbT(){sb.innerHTML='<i>'+(SND?'🔔':'🔕')+'</i>صوت الإشعار: '+(SND?'شغال':'مقفول')}sbT();
 sb.onclick=function(e){e.stopPropagation();SND=!SND;s_('qxSnd',SND?'1':'0');sbT();if(SND){unlock();chime()}};
 var pb=document.createElement('button');pb.className='qxOpt';pb.innerHTML='<i>🎬</i>وضع العرض للعميل';pb.onclick=function(e){e.stopPropagation();thp2.classList.remove('on');pres(1)};
 thp2.appendChild(document.createElement('hr'));thp2.appendChild(sb);thp2.appendChild(pb)}
/* وضع العرض للعميل: نسخ العرض بس، ومن غير أي بيانات عملاء أو أزرار إدارة */
var pbar=document.createElement('div');pbar.id='qxPresB';pbar.innerHTML='<span>🎬 وضع العرض للعميل</span><small>بيظهر نسخ العرض بس، ومن غير بيانات عملائك</small><button type="button">رجوع لمكتبي</button>';B.appendChild(pbar);
pbar.querySelector('button').onclick=function(){pres(0)};
function pres(on){document.documentElement.classList.toggle('qxPres',!!on);s_('qxPres',on?'1':'0');if(on)window.scrollTo(0,0);presPaint();if(on)tst('اتفتح وضع العرض')}
function presPaint(){var on=document.documentElement.classList.contains('qxPres'),L=$q('list');if(!L)return;var cards=[].slice.call(L.querySelectorAll('.co')),any=cards.some(function(el){var c=window.byCode&&byCode(el.dataset.code);return c&&isDemo(c)});
 cards.forEach(function(el){var c=window.byCode&&byCode(el.dataset.code);el.classList.toggle('qxPh',on&&any&&!(c&&isDemo(c)))})}
if(g('qxPres')=='1')document.documentElement.classList.add('qxPres');
/* في وضع العرض: الضغط على الكارت يفتح نسخة العرض من البوابة (بشاشة دخول العرض)، مش كأدمن ولا صفحة الإدارة */
var LP=$q('list');if(LP)LP.addEventListener('click',function(e){if(!document.documentElement.classList.contains('qxPres'))return;var c=e.target.closest('.co');if(!c)return;e.stopPropagation();e.preventDefault();window.open('https://mahmoud-metwally-accountant.github.io/qf/go/?c='+encodeURIComponent(c.dataset.code),'_blank')},true);
/* ملخص اليوم */
var dov=document.createElement('div');dov.className='ov';dov.id='qxDayOv';dov.innerHTML='<div class="dl"><h2>📄 ملخص اليوم <button class="x" data-close>×</button></h2><div id="qxDay"></div><div class="qxDayA"><button class="btn pr" id="qxDayP">🖨️ اطبعه أو احفظه ملف</button><button class="btn" id="qxDayS">📤 شاركه</button></div></div>';B.appendChild(dov);
dov.addEventListener('click',function(e){if(e.target==dov||e.target.closest('[data-close]'))dov.classList.remove('on')});
function dayTxt(n){return n<0?'خلص من '+(-n)+' يوم':n==0?'بيخلص النهارده':'باقي '+n+' يوم'}
function dayBuild(){var cs=cos(),td=today(),now=new Date(),n={A:cs.length,O:0,F:0,W:0,L:0,T:0},rows=[],dn=now.toDateString();
 cs.forEach(function(c){var k=KS(c);if(k=='ON')n.O++;else if(k=='OFF')n.F++;else n.W++;if(window.live&&live(c))n.L++;var a=window.ac&&ac(c)||{};if(a.lg&&new Date(a.lg).toDateString()==dn)n.T++;
  rows.push('<tr><td>'+E(c.name)+(isDemo(c)?' <small>(نسخة عرض)</small>':'')+'</td><td class="k'+k+'">'+(k=='ON'?'شغالة':k=='OFF'?'موقوفة':'مستنية')+'</td><td>'+(a.lg?E(window.rel?rel(a.lg):''):'—')+'</td><td>'+(a.dt?E(window.rel?rel(a.dt):'')+(a.op?' · '+E(a.op):''):'—')+'</td></tr>')});
 var tk=TASKS.filter(function(t){return!t.done&&t.due&&t.due<=td}).sort(function(a,b){return a.due<b.due?-1:1}).map(function(t){var c=window.byCode&&byCode(t.code);return'<li><b>'+E(c?c.name:t.code)+':</b> '+E(t.t)+' <small>'+(t.due<td?'متأخرة من '+dShort(t.due):'النهارده')+'</small></li>'});
 var sp=SUP.filter(function(s){return!s.done}).map(function(s){return'<li><b>'+E(s.co)+':</b> '+E(s.t)+' <small>'+E(s.at)+'</small></li>'});
 var sb=cs.map(function(c){return{c:c,d:dLeft(c)}}).filter(function(x){return x.d!=null&&x.d<=30}).sort(function(a,b){return a.d-b.d}).map(function(x){return'<li><b>'+E(x.c.name)+':</b> '+dayTxt(x.d)+'</li>'});
 var dt=now.toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Riyadh'});
 $q('qxDay').innerHTML='<div id="qxDaySh"><div class="qxDH"><div><b>قيد فريد</b><span>مكتب المحاسب محمود متولي</span></div><div><h3>ملخص يوم</h3><span>'+E(dt)+'</span></div></div>'+
  '<div class="qxDK"><div><b>'+n.A+'</b>حساب شركة</div><div><b>'+n.O+'</b>شغالة</div><div><b>'+n.F+'</b>موقوفة</div><div><b>'+n.T+'</b>اتفتحت النهارده</div><div><b>'+n.L+'</b>شغالة دلوقتي</div></div>'+
  '<h4>📝 مهام النهارده والمتأخرة</h4>'+(tk.length?'<ul>'+tk.join('')+'</ul>':'<p class="qxNil">مفيش مهام مستنية النهارده.</p>')+
  '<h4>🛟 طلبات الدعم المفتوحة</h4>'+(sp.length?'<ul>'+sp.join('')+'</ul>':'<p class="qxNil">مفيش طلبات دعم مفتوحة.</p>')+
  '<h4>📅 اشتراكات قربت تخلص</h4>'+(sb.length?'<ul>'+sb.join('')+'</ul>':'<p class="qxNil">مفيش اشتراك بيخلص خلال ٣٠ يوم.</p>')+
  '<h4>🏢 حركة الشركات</h4><table><thead><tr><th>الشركة</th><th>الحالة</th><th>آخر دخول</th><th>آخر بيانات</th></tr></thead><tbody>'+rows.join('')+'</tbody></table>'+
  '<p class="qxDF">إبداع – المحاسب محمود متولي · 0539336110</p></div>';
 return{dt:dt,n:n,tk:tk.length,sp:sp.length,sb:sb.length}}
function dayOpen(){dayBuild();dov.classList.add('on')}
$q('qxDayP').onclick=function(){document.documentElement.classList.add('qxPrt');setTimeout(function(){try{window.print()}catch(e){tst('الطباعة مش متاحة هنا')}setTimeout(function(){document.documentElement.classList.remove('qxPrt')},800)},60)};
$q('qxDayS').onclick=function(){var s=dayBuild(),t='ملخص يوم '+s.dt+' – قيد فريد\n'+s.n.A+' حساب شركة: '+s.n.O+' شغالة، '+s.n.F+' موقوفة، اتفتح منها النهارده '+s.n.T+'.\nمهام النهارده والمتأخرة: '+s.tk+'\nطلبات دعم مفتوحة: '+s.sp+'\nاشتراكات قربت تخلص: '+s.sb;
 function cp(){if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){tst('اتنسخ الملخص، الصقه في أي مكان')}).catch(function(){tst('المشاركة مش متاحة هنا')});else tst('المشاركة مش متاحة هنا')}
 if(navigator.share)navigator.share({title:'ملخص اليوم',text:t}).catch(function(er){if(!er||er.name!='AbortError')cp()});else cp()};
var hb3=document.querySelector('.hb');if(hb3&&!$q('qxDayBt')){var db=document.createElement('button');db.className='btn';db.id='qxDayBt';db.innerHTML='📄 ملخص اليوم';db.onclick=dayOpen;var cbt=$q('qxCmpBt');hb3.insertBefore(db,cbt?cbt.nextSibling:null)}
CMD.splice(6,0,['📄','ملخص اليوم','ملخص يومي تقرير طباعة','qxDayBt'],['🎬','وضع العرض للعميل','عرض عميل','qxPresGo']);
var pg=document.createElement('button');pg.id='qxPresGo';pg.hidden=true;pg.onclick=function(){pres(1)};B.appendChild(pg);
var d2=window.draw;window.draw=function(){var r=d2.apply(this,arguments);try{fvPaint();presPaint()}catch(e){}return r};window.draw.qx=1;
loadPf();setTimeout(function(){try{fvPaint();presPaint()}catch(e){}},400);
/* أي رسم للكروت من أدوات اللوحة نفسها (البحث، الفلتر، الترتيب) يرجّع كل إضافات الشكل */
var LL=$q('list'),LB=0;function allPaint(){[enh,deco,morn,swc,allChip,emp,lgPaint,tkPaint,fvPaint,presPaint].forEach(function(f){try{f()}catch(e){}})}
if(LL&&window.MutationObserver){var mo=new MutationObserver(function(){if(LB)return;LB=1;requestAnimationFrame(function(){mo.disconnect();allPaint();mo.observe(LL,{childList:true});LB=0})});mo.observe(LL,{childList:true})}
enh();try{deco();morn();allChip()}catch(e){}
})();

/* ===== تسهيلات الموبايل ٢٫٢: شريط تحت بخمس زراير، آخر الشركات، فلاتر وزراير الإشعارات، اسحب للتحديث، الفتح على حاجة معيّنة ===== */
(function(){
if(window.QA2)return;window.QA2=1;
var GH='https://mahmoud-metwally-accountant.github.io';
function $q(i){return document.getElementById(i)}
function E(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function gl(k){try{return localStorage.getItem(k)}catch(e){return null}}function sl(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function top_(m){try{window.top.postMessage(m,GH)}catch(e){}}
function cos(){try{return(window.D&&D.companies)||[]}catch(e){return[]}}
function byNm(n){n=String(n||'').trim();return cos().filter(function(c){return c.name===n||c.code===n})[0]||null}
function openCo(c){if(!c||typeof window.detail!='function')return;var o=$q('ovP');if(o)o.classList.remove('on');closeMore();window.detail(c)}
function bell(){var b=$q('bell');if(b)b.click()}
/* ---- آخر الشركات اللي فتحتها ---- */
var RC=[];try{RC=JSON.parse(gl('qaRc')||'[]')||[]}catch(e){RC=[]}
function rec(cd){if(!cd)return;RC=[cd].concat(RC.filter(function(x){return x!==cd})).slice(0,8);sl('qaRc',JSON.stringify(RC));drawRc()}
function drawRc(){var l=$q('list');if(!l)return;var w=$q('qaRc');if(!w){w=document.createElement('div');w.id='qaRc';l.parentNode.insertBefore(w,l)}
 var cs=RC.map(function(cd){return typeof window.byCode=='function'?window.byCode(cd):null}).filter(Boolean).slice(0,6);
 w.innerHTML=cs.length?'<span class="qaRt">آخر اللي فتحته</span>'+cs.map(function(c){return'<button data-qa="'+E(c.code)+'"><i style="background:'+E(c.color||'#7c3aed')+'"></i>'+E(c.name||c.code)+'</button>'}).join(''):''}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#qaRc [data-qa]');if(b){e.preventDefault();openCo(window.byCode(b.getAttribute('data-qa')))}},true);
function hook(){if(typeof window.detail=='function'&&!window.detail.__qa){var od=window.detail;window.detail=function(c){try{rec(c&&c.code)}catch(x){}return od.apply(this,arguments)};window.detail.__qa=1}
 if(typeof window.draw=='function'&&!window.draw.__qa){var dr=window.draw;window.draw=function(){var r=dr.apply(this,arguments);try{drawRc()}catch(x){}return r};window.draw.__qa=1}}
/* ---- الشريط اللي تحت ---- */
var NAV=[['h','🏠','الرئيسية'],['c','🏢','الشركات'],['n','🔔','الإشعارات'],['s','🛟','الدعم'],['m','☰','المزيد']];
function mkNav(){if($q('qaNav'))return;var n=document.createElement('nav');n.id='qaNav';n.innerHTML=NAV.map(function(x){return'<button data-n="'+x[0]+'"'+(x[0]=='h'?' class="on"':'')+'><i>'+x[1]+'</i>'+x[2]+(x[0]=='n'?'<b id="qaBn"></b>':'')+'</button>'}).join('');document.body.appendChild(n);
 n.onclick=function(e){var b=e.target.closest('button');if(!b)return;var k=b.getAttribute('data-n');[].forEach.call(n.children,function(x){x.classList.toggle('on',x===b&&(k=='h'||k=='c'))});
  if(k=='h'){closeMore();window.scrollTo({top:0,behavior:'smooth'})}
  else if(k=='c'){closeMore();if(typeof window.goL=='function')window.goL();else{var l=$q('list');if(l)l.scrollIntoView({behavior:'smooth'})}}
  else if(k=='n'){closeMore();bell();setTimeout(function(){nf('all')},50)}
  else if(k=='s'){closeMore();bell();setTimeout(function(){nf('s')},50)}
  else if(k=='m')openMore()};
 var m=document.createElement('div');m.id='qaMore';m.innerHTML='<div><h4>كل الأدوات</h4><div class="g" id="qaMg"></div><button class="x" id="qaMx">إغلاق</button></div>';document.body.appendChild(m);
 m.addEventListener('click',function(e){if(e.target===m||e.target.id=='qaMx')closeMore()});
 /* العدد على زرار الإشعارات بيمشي مع العدد الأصلي */
 var bn=$q('bellN');if(bn&&window.MutationObserver){var up=function(){var t=(bn.textContent||'').trim();$q('qaBn').textContent=/^\d+\+?$/.test(t)&&t!=='0'?t:''};up();new MutationObserver(up).observe(bn,{childList:true,characterData:true,subtree:true})}}
function openMore(){var g=$q('qaMg'),hb=document.querySelector('.hb');if(!g||!hb)return;var bs=[].filter.call(hb.querySelectorAll('button'),function(b){return b.id!=='bell'&&b.style.display!=='none'});
 g.innerHTML=bs.map(function(b,i){return'<button data-i="'+i+'">'+E((b.textContent||'').replace(/\s+/g,' ').trim())+'</button>'}).join('')+'<button data-x="lock">👆 الدخول بالبصمة</button><button data-x="rl">↻ حدّث الصفحة</button>';
 g.onclick=function(e){var t=e.target.closest('button');if(!t)return;closeMore();if(t.getAttribute('data-x')=='lock')return top_({qf:'lock'});if(t.getAttribute('data-x')=='rl')return refresh();var b=bs[+t.getAttribute('data-i')];if(b)b.click()};
 $q('qaMore').classList.add('on')}
function closeMore(){var m=$q('qaMore');if(m)m.classList.remove('on')}
/* ---- الإشعارات: فلتر وزراير ---- */
var NF='all';
function nf(k){NF=k;enh()}
function nl(){var o=$q('ovP');return o&&o.querySelector('ul.nl')}
function wa(t){var m=String(t||'').match(/جوال\s*([+0-9٠-٩\s-]{8,18})/);if(!m)return'';var p=m[1].replace(/[٠-٩]/g,function(d){return'٠١٢٣٤٥٦٧٨٩'.indexOf(d)}).replace(/[^0-9]/g,'');
 if(/^05\d{8}$/.test(p))p='966'+p.slice(1);else if(/^5\d{8}$/.test(p))p='966'+p;else if(/^01\d{9}$/.test(p))p='20'+p.slice(1);return p.length>=10?p:''}
function enh(){var u=nl();if(!u)return;var o=$q('ovP');var f=$q('qaNf');if(!f){f=document.createElement('div');f.id='qaNf';u.parentNode.insertBefore(f,u);
  f.onclick=function(e){var b=e.target.closest('button');if(b)nf(b.getAttribute('data-f'))}}
 var li=[].slice.call(u.querySelectorAll('li')).filter(function(x){return x.querySelector(':scope>span.k')});
 var cnt={all:li.length,s:0,t:0,m:0};li.forEach(function(x){var k=x.querySelector('.k');var c=k&&k.classList.contains('s')?'s':k&&k.classList.contains('t')?'t':'m';x.setAttribute('data-c',c);cnt[c]++});
 f.innerHTML=[['all','الكل'],['s','الدعم'],['m','الحركات'],['t','التنبيهات']].map(function(x){return'<button data-f="'+x[0]+'"'+(NF==x[0]?' class="on"':'')+'>'+x[1]+' '+cnt[x[0]]+'</button>'}).join('');
 li.forEach(function(x){x.style.display=NF=='all'||x.getAttribute('data-c')==NF?'':'none';if(x.querySelector('.qaNa'))return;
  var gh=x.closest('li.qxNg'),co=byNm((x.querySelector(':scope>b')||{}).textContent)||(gh&&byNm(((gh.querySelector('h5 b')||{}).textContent||'').replace(/\d+\s*جديد/,'').trim())),p=x.querySelector('p'),w=wa(p&&p.textContent),h='';
  if(w)h+='<a class="wa" href="https://wa.me/'+w+'" target="_blank" rel="noopener">رد واتساب</a>';
  if(co)h+='<button data-co="'+E(co.code)+'">افتح الشركة</button>';
  if(h){var d=document.createElement('div');d.className='qaNa';d.innerHTML=h;x.appendChild(d)}});
 [].forEach.call(u.querySelectorAll('li.qxNg'),function(g){var any=[].some.call(g.querySelectorAll('li'),function(x){return x.style.display!=='none'&&x.querySelector(':scope>span.k')});g.style.display=any?'':'none'})}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.qaNa [data-co]');if(b){e.preventDefault();openCo(window.byCode(b.getAttribute('data-co')))}},true);
function watchN(){var u=nl();if(!u||u.__qa||!window.MutationObserver)return;u.__qa=1;new MutationObserver(function(){setTimeout(enh,0)}).observe(u,{childList:true});enh()}
/* ---- اسحب لتحت عشان تحدّث ---- */
function refresh(){var p=$q('qaPr');if(p){p.classList.add('go');p.style.transform='translateY(18px)'}
 var r=null;try{r=typeof window.load=='function'?window.load():null}catch(x){}
 var end=function(){if(p){p.classList.remove('go');p.style.transform=''}};if(r&&r.then)r.then(end,end);else setTimeout(end,1200)}
(function(){var y0=null,dy=0,p=null;function busy(){return !!document.querySelector('.ov.on,#qaMore.on')||($q('auth')&&$q('auth').style.display!=='none'&&$q('auth').offsetParent!==null)}
 document.addEventListener('touchstart',function(e){if(window.scrollY>2||busy()||e.touches.length!==1){y0=null;return}y0=e.touches[0].clientY;dy=0;if(!$q('qaPr')){p=document.createElement('div');p.id='qaPr';p.textContent='↻';document.body.appendChild(p)}},{passive:true});
 document.addEventListener('touchmove',function(e){if(y0==null)return;dy=e.touches[0].clientY-y0;if(dy<=0){$q('qaPr').style.transform='';return}$q('qaPr').style.transform='translateY('+Math.min(dy*0.5,70)+'px) rotate('+dy*2+'deg)'},{passive:true});
 document.addEventListener('touchend',function(){if(y0==null)return;y0=null;if(dy>110)refresh();else $q('qaPr').style.transform=''},{passive:true})})();
/* ---- الصفحة اللي فوق بتقول إحنا جوه التطبيق ولا لأ، وفيه حاجة نفتحها ---- */
window.addEventListener('message',function(e){if(e.origin!==GH)return;var d=e.data||{};if(d.qf!=='qa')return;
 if(d.app||d.sa){var r=$q('aR');if(r&&!r.checked&&!gl('qaRmOff')){r.checked=true;try{r.dispatchEvent(new Event('change',{bubbles:true}))}catch(x){}}}
 var go=String(d.go||'');if(go=='notes')setTimeout(function(){bell();nf('all')},600);else if(go=='sup')setTimeout(function(){bell();nf('s')},600);else if(go=='new')setTimeout(function(){var a=$q('add');if(a)a.click()},600);else if(go=='lock')top_({qf:'lock'})});
function boot(){hook();mkNav();watchN();drawRc();top_({qf:'qa?'})}
var tries=0;(function w(){if(document.body&&(document.querySelector('.hb')||tries>40)){boot();var i=setInterval(function(){hook();watchN()},1500);setTimeout(function(){clearInterval(i)},30000)}else{tries++;setTimeout(w,250)}})();
})();

/* ===== مكتبي – الواجهة الجديدة: ملفين منفصلين (hy.css + hy.js) ===== */
(function(){var B="https://mahmoud-metwally-accountant.github.io/qf/office/",T=Math.floor(Date.now()/9e5),l=document.createElement("link");l.rel="stylesheet";l.href=B+"hy.css?t="+T;l.onload=function(){var s=document.createElement("script");s.src=B+"hy.js?t="+T;document.body.appendChild(s)};document.head.appendChild(l)})();
