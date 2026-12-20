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
/* شاشة الدخول */
var au=$q('auth');if(au&&!au.querySelector('.qxArt')){var a=document.createElement('div');a.className='qxArt';
 a.innerHTML='<span style="width:96px;height:96px;top:46px;right:48px;font-size:44px">🏫</span><span style="width:80px;height:80px;top:96px;left:60px;font-size:38px;animation-delay:-1s">✈️</span><span style="width:72px;height:72px;top:210px;right:150px;font-size:34px;animation-delay:-2s">🥪</span><span style="width:66px;height:66px;top:250px;left:40px;font-size:30px;animation-delay:-3s">⚽</span><span style="width:60px;height:60px;top:330px;right:56px;font-size:28px;animation-delay:-1.5s">🩸</span><h2>قيد فريد</h2><p>كل شركاتك في مكان واحد</p>';
 var fc=au.querySelector('.qa-card'),wr=document.createElement('div');wr.className='qxLg';au.insertBefore(wr,fc);wr.appendChild(a);wr.appendChild(fc);
 var hi=$q('aG');if(hi&&!/👋/.test(hi.textContent))hi.textContent=hi.textContent+' 👋'}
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
(function(){if($q('qxLd'))return;var l=document.createElement('div');l.id='qxLd';l.innerHTML='<div class="lg"><b>ق</b><i></i></div><p>بنفتح مكتبك…</p><small>قيد فريد · كل شركاتك في مكان واحد</small>';B.appendChild(l);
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
function isDemo(c){return /^نسخة (تجربة|طبق الأصل)/.test(c.note||'')||/-demo$/i.test(c.code)||/نسخة العرض|تجربة/.test(c.name||'')}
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

enh();try{deco();morn();allChip()}catch(e){}
})();
