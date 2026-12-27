/* ===== مكتبي – المستخدمون والجلسات =====
   يُحمَّل بعد البيانات، ويستعمل أدوات hy.js (HY.k). التنفيذ في Us.gs، ثم في برنامج الشركة نفسه. */
(function(){
var H=window.HY;if(!H||!H.k||H.us)return;
var k=H.k,E=k.E,bt=k.bt,pl=k.pl,rl=k.rl,call=k.call,S=null,BUSY=0,ERR='',F='',NW=10*6e4;
var UN=['مستخدم واحد','مستخدمان','مستخدمين','مستخدمًا'];
function load(){if(BUSY)return;BUSY=1;ERR='';k.draw(1);call('usList').then(function(r){if(!r||!r.co)throw'لا توجد بيانات';BUSY=0;S=r;k.draw(1)}).catch(function(m){BUSY=0;ERR=/usList/.test(m)?'هذه الشاشة تحتاج إلى تحديث اللوحة.':String(m);k.draw(1)})}
function at(){return Date.now()}
function on(u){return u.s&&at()-u.s<NW}
function tm(t){return(k.day(new Date(t))==k.day()?'اليوم ':'غدًا ')+new Date(t).toLocaleTimeString('ar-EG-u-nu-latn',{hour:'numeric',minute:'2-digit',timeZone:'Asia/Riyadh'})}
function st(u){if(!u.on)return['nu','موقوف',''];var d=u.d?'متذكَّر على '+pl(u.d,['جهاز واحد','جهازين','أجهزة','جهازًا'])+' حتى '+tm(u.x):'';return on(u)?['ok','داخل الآن',d]:u.s?['wn','آخر نشاط '+rl(u.s),d]:u.d?['wn','لم يخرج',d]:['','خارج البرنامج','']}
function da(c,u){return' data-c="'+E(c.code)+'" data-u="'+E(u.u)+'"'}
function tb(c,L){return'<div class="y-tw"><table class="y-rs usT"><thead><tr><th>المستخدم</th><th>الصلاحية</th><th>الحالة</th><th></th></tr></thead><tbody>'+L.slice().sort(function(a,b){return b.on-a.on||on(b)-on(a)||b.s-a.s||b.d-a.d}).map(function(u){var s=st(u);return'<tr'+(u.on?'':' class="z"')+'><td><div class="y-f"><div><bdi dir="ltr">'+E(u.u)+'</bdi><small>'+E(u.n)+'</small></div></div></td><td>'+E(u.r)+'</td><td>'+(s[0]?'<span class="y-ch y-'+s[0]+'">'+s[1]+'</span>':'<span class="y-mu">'+s[1]+'</span>')+(s[2]?'<small class="y-mu usS">'+s[2]+'</small>':'')+'</td><td><div class="y-ops usO">'+(u.on?bt('إخراج','usO','','',da(c,u)):bt('تفعيل','usN','','',da(c,u)))+bt('كلمة السر','usP','','',da(c,u))+bt('حذف','usD','d','',da(c,u))+'</div></td></tr>'}).join('')+'</tbody></table></div>'}
function view(){var h='<div class="hyH"><h2>المستخدمون</h2><span class="y-mu">'+(S?'قُرئت '+rl(S.at):'')+'</span><span class="y-sp" style="display:flex;gap:8px;flex-wrap:wrap">'+(S?bt(BUSY?'تُقرأ…':'حدّث','usR','','upd')+bt('أخرج الجميع من كل الشركات','usA','d'):'')+'</span></div>';
 if(ERR)h+='<div class="hyC y-er" style="border:0"><b>'+E(ERR)+'</b> '+bt('أعد المحاولة','usR')+'</div>';
 if(!S){if(!BUSY&&!ERR)setTimeout(load,0);return h+(ERR?'':'<div class="hyC"><p class="y-nil">تُقرأ قائمة المستخدمين من برامج الشركات…</p></div>')}
 if(at()-S.at>3e5&&!BUSY&&!ERR)setTimeout(load,0);
 var L=k.cos().filter(function(c){return S.co[c.code]});if(F&&!L.some(function(c){return c.code==F}))F='';
 var all=0,now=0;L.forEach(function(c){(S.co[c.code].us||[]).forEach(function(u){all++;if(u.on&&on(u))now++})});
 h+='<div class="hyFl"><button type="button" data-a="usF" data-c="" class="'+(F?'':'y-on')+'">الكل</button>'+L.map(function(c){return'<button type="button" data-a="usF" data-c="'+E(c.code)+'" class="'+(F==c.code?'y-on':'')+'">'+E(c.name)+'</button>'}).join('')+'</div><p class="y-mu">'+pl(all,UN)+' في كل البرامج، '+(now?'وداخل الآن '+now:'ولا أحد داخل الآن')+'. مدة الجلسة و«تذكرني» 24 ساعة من وقت الدخول.</p>';
 return h+L.filter(function(c){return!F||c.code==F}).sort(function(a,b){return!!S.co[b.code].us-!!S.co[a.code].us}).map(function(c){var r=S.co[c.code],n=(r.us||[]).filter(function(u){return u.on&&on(u)}).length;
  return'<div class="hyC usC"><div class="y-f">'+k.sq(c)+'<div style="flex:1;min-width:0">'+E(c.name)+'<small>'+(r.us?pl(r.us.length,UN)+(n?'، داخل الآن '+n:''):r.old?'لم يصله تحديث الجلسات بعد':E(r.e||''))+'</small></div>'+(r.us&&r.us.length?bt('أخرج الجميع','usA','','',k.dc(c.code)):'')+'</div>'+(r.us?r.us.length?tb(c,r.us):'<p class="y-nil">لا يوجد مستخدمون.</p>':'')+'</div>'}).join('')}
function put(c,r){if(r&&r.list)S.co[c]=r.list}
function gen(){var A='abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789',x=new Uint32Array(10);crypto.getRandomValues(x);return[].map.call(x,function(n){return A[n%A.length]}).join('')}
function act(a,b,c){if(!/^us/.test(a))return false;var co=b.dataset.c,U=S&&S.co[co]&&(S.co[co].us||[]).filter(function(x){return x.u==b.dataset.u})[0],nm=U?'«'+E(U.n||U.u)+'» (<bdi dir="ltr">'+E(U.u)+'</bdi>)':'';
 if(a=='usR')load();
 else if(a=='usF'){F=co;k.draw(1)}
 else if(a=='usC'){F=co;k.go('usr')}
 else if(a=='usA'){var one=co?k.by(co):null;k.ask('إخراج كل المستخدمين',(one?'سيخرج كل مستخدمي «'+E(one.name)+'»':'سيخرج كل المستخدمين من كل الشركات')+' الآن، ومنهم من اختار «تذكرني» ومن ربط جواله، ويدخلون من جديد باسم الدخول وكلمة السر. ما كُتب ولم يُحفظ على شاشاتهم سيضيع. لا يشملك الخروج.','أخرج الجميع',function(f,e,x){
  k.send(x,e,call('usAll',co||''),'تم',function(r){var ok=0,no=[];for(var i in r){if(r[i].list){put(i,r[i]);ok++}else{var q=k.by(i);no.push(q?q.name:i)}}if(no.length)setTimeout(function(){k.ask('لم يكتمل الخروج','خرج مستخدمو '+pl(ok,['شركة واحدة','شركتين','شركات','شركة'])+'، ولم يصل الأمر إلى: '+no.map(E).join('، ')+'.','حسنًا',function(){k.shut()})},50)})})}
 else if(!U)return true;
 else if(a=='usO')k.ask('إخراج '+nm,'ستنتهي جلسته الآن على كل أجهزته، ويبقى حسابه كما هو فيستطيع الدخول مرة أخرى.','أخرجه',function(f,e,x){k.send(x,e,call('usDo',co,'out',U.u),'انتهت جلسته',function(r){put(co,r)})});
 else if(a=='usN')k.ask('تفعيل '+nm,'سيعود الحساب إلى العمل بكلمة سره الحالية. إن لم تكن تعرفها فغيّرها بعد التفعيل.','فعّله',function(f,e,x){k.send(x,e,call('usDo',co,'on',U.u),'فُعّل الحساب',function(r){put(co,r)})});
 else if(a=='usD')k.ask('حذف '+nm,'سيخرج الآن ولن يستطيع الدخول بعدها. إن كانت له عمليات مسجلة في البرنامج فسيُوقَف حسابه بدل حذفه، لتبقى عملياته السابقة باسمه.','احذفه',function(f,e,x){var off=0;k.send(x,e,call('usDo',co,'del',U.u).then(function(r){off=r.off;return r}),'تم',function(r){put(co,r);setTimeout(function(){k.tst(off?'له عمليات مسجلة، فأُوقف حسابه وخرج':'حُذف المستخدم')},30)})});
 else if(a=='usP'){var f=k.sheet('<h2>كلمة سر جديدة</h2><p>'+nm+'. سيخرج من كل أجهزته الآن ويدخل بالكلمة الجديدة.</p><label>كلمة السر الجديدة<input name="p" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="60" value=""></label><div class="y-ops"><button type="button" class="hyB" data-g="1">اقترح كلمة قوية</button><button type="button" class="hyB" data-g="2">انسخها</button></div>'+k.ft('غيّرها'),function(f,e,x){var p=f.p.value;if(p.length<8||p!=p.trim()){e.textContent='كلمة السر 8 أحرف على الأقل، دون مسافة في أولها أو آخرها.';return}k.send(x,e,call('usDo',co,'pw',U.u,p),'تغيّرت كلمة السر',function(r){put(co,r)})});
  f.addEventListener('click',function(e){var g=e.target.closest('[data-g]');if(!g)return;f.querySelector('.y-e').textContent='';if(g.dataset.g=='1')f.p.value=gen();else if(f.p.value){try{navigator.clipboard.writeText(f.p.value).then(function(){k.tst('نُسخت')},function(){f.p.select()})}catch(x){f.p.select()}}})}
 return true}
H.us={v:view,on:act,load:load};k.draw(1)
})();
