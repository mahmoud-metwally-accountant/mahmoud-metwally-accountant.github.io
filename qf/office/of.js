/* ===== مكتبي – المكتب المطل على النيل =====
   المكان مصوَّر مسبقًا بدرجة واقعية (صباح وغروب وليل بتوقيت الرياض)، والأسماء والأرقام والعلامات تُرسم فوقه من بياناتك لحظة بلحظة.
   الالتفات يمينًا إلى جدار الشركات، ويسارًا إلى الخزنة. الواجهة: make/set/stop/top/shot/info/pics/look. يقف عن الرسم بعد نصف دقيقة بلا لمس. */
(function(){
if(window.OF)return;
var BASE='https://mahmoud-metwally-accountant.github.io/qf/office/',LIB=window.HW_LIB||BASE+'three.min.js',VR='?v=1',ldg=null;
function lib(){return ldg||(ldg=new Promise(function(ok,no){if(window.THREE)return ok();var s=document.createElement('script'),t=setTimeout(function(){no('t')},25000);s.src=LIB;s.onload=function(){clearTimeout(t);window.THREE?ok():no('x')};s.onerror=function(){clearTimeout(t);ldg=null;no('n')};document.head.appendChild(s)}))}
function pic(n){return new Promise(function(ok,no){var i=new Image();i.crossOrigin='anonymous';i.onload=function(){ok(i)};i.onerror=function(){no('p '+n)};i.src=BASE+n+VR})}
/* o: {data(),open(kind,code),tour(),fail()} */
window.OF={pic:{},make:function(o){
 var el=document.createElement('section');el.className='hwS ofS';el.dataset.w='desk';
 el.innerHTML='<canvas aria-hidden="true"></canvas><div class="o-tags"></div><div class="w-top"></div><div class="w-ft"><div class="o-st" role="group" aria-label="الالتفات في المكتب"><button type="button" data-y="cos">الشركات</button><button type="button" data-y="desk">المكتب</button><button type="button" data-y="money">الخزنة</button></div><div class="w-pane" aria-live="polite"></div></div><p class="w-wait">يُفتح المكتب…</p>';
 var E={el:el,ready:0,dead:0,set:function(){},look:function(){},stop:function(){E.dead=1}};
 E.top=function(h){el.querySelector('.w-top').innerHTML=h};
 var tod=E.tod=todOf();
 Promise.all([lib(),pic('of-'+tod+'-s.webp'),pic('of-mask.webp'),pic('of-ico.webp'),document.fonts&&document.fonts.load?Promise.race([document.fonts.load('800 40px Cairo','ملف'),new Promise(function(r){setTimeout(r,2500)})]).catch(function(){}):0]).then(function(a){if(!E.dead)try{run(el,o,E,a);E.ready=1}catch(x){E.stop();E.err=String(x&&x.stack||x);o.fail()}}).catch(function(x){E.err=String(x);if(!E.dead){E.stop();o.fail()}});
 return E}};
function hourNow(){var p=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Riyadh'}).split(':');return+p[0]+p[1]/60}
function todOf(h){h=h==null?hourNow():h;return h>=6.4&&h<16.2?'day':h>=16.2&&h<18.4||h>=5.2&&h<6.4?'eve':'night'}
function run(el,o,E,AS){
const T=window.THREE,$=s=>el.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches,cv=$('canvas'),RD=Math.PI/180,EYE=1.34,DZ=.76;
let D=o.data(),VW=0,VH=0,PT=0,tod=E.tod;
T.ColorManagement.legacyMode=true;
const R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'low-power'});let pr=Math.min(devicePixelRatio||1,2);R.setPixelRatio(pr);R.outputEncoding=T.LinearEncoding;R.sortObjects=true;
const S=new T.Scene(),cam=new T.PerspectiveCamera(60,1,.05,60),MX=R.capabilities.maxTextureSize;
/* ===== الصورة المحيطة: 270° أفقيًا، ومن −48° إلى 42° رأسيًا ===== */
const tx=i=>{const t=new T.Texture(i);t.minFilter=t.magFilter=T.LinearFilter;t.generateMipmaps=false;t.needsUpdate=true;return t};
const U={lo:{value:tx(AS[1])},a:{value:null},b:{value:null},m:{value:tx(AS[2])},t:{value:0},hi:{value:0},dm:{value:1}};U.a.value=U.b.value=U.lo.value;
{const g=new T.BufferGeometry(),P=[],V=[],I=[],nx=72,ny=24;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const u=i/nx,v=j/ny,a=(-135+270*u)*RD,e=(-48+90*v)*RD;P.push(20*Math.sin(a)*Math.cos(e),20*Math.sin(e),-20*Math.cos(a)*Math.cos(e));V.push(u,v)}for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const k=j*(nx+1)+i;I.push(k,k+1,k+nx+2,k,k+nx+2,k+nx+1)}
 g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(V,2));g.setIndex(I);
 const m=new T.ShaderMaterial({uniforms:U,depthWrite:false,side:T.DoubleSide,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 /* الزاوية تُحسب لكل نقطة فلا تنحني الخطوط بين رؤوس الشبكة. الماء: إزاحة خفيفة ولمعان داخل زجاج النافذة وتحت الأفق فقط */
 fragmentShader:'precision highp float;varying vec3 d;uniform sampler2D lo,a,b,m;uniform float t,hi,dm;vec3 P(vec2 u){vec3 c=texture2D(lo,u).rgb;if(hi>0.){vec3 h=u.x<.5?texture2D(a,vec2(u.x*2.,u.y)).rgb:texture2D(b,vec2(u.x*2.-1.,u.y)).rgb;c=mix(c,h,hi);}return c;}void main(){vec3 n=normalize(d);vec2 u=vec2(atan(n.x,-n.z)/4.71238898+.5,(asin(n.y)+.837758)/1.570796);float w=0.;if(abs(u.x-.5)<.17&&u.y<.531){w=texture2D(m,u).r*texture2D(m,u+vec2(.0025,0.)).r*texture2D(m,u-vec2(.0025,0.)).r*smoothstep(.531,.50,u.y);}float z=1./max(.012,.5333-u.y);float r=sin(z*5.+t*1.1+sin(u.x*90.+t*.5)*1.3)+sin(z*8.3-t*1.5+u.x*140.);vec3 c=P(u+vec2(r*.00042,r*.0005)*w);c*=1.+w*r*.035;gl_FragColor=vec4(c*dm,1.);}'});
 const q=new T.Mesh(g,m);q.renderOrder=-10;q.frustumCulled=false;S.add(q)}
let hiT=0;function hi(t){const k=++hiT;Promise.all([pic('of-'+t+'-a.webp'),pic('of-'+t+'-b.webp')]).then(r=>{if(E.dead||k!=hiT)return;[U.a,U.b].forEach((x,i)=>{if(x.value!==U.lo.value)x.value.dispose();x.value=tx(r[i]);R.initTexture(x.value)});hiA=1;E.hi=1;wake()}).catch(()=>{E.hi=-1})}
let hiA=0;
function light(){const n=E.hour!=null?todOf(E.hour):todOf();if(n==tod)return;tod=E.tod=n;pic('of-'+n+'-s.webp').then(i=>{if(E.dead||tod!=n)return;const old=U.lo.value;U.lo.value=tx(i);if(U.a.value===old)U.a.value=U.b.value=U.lo.value;old.dispose();U.hi.value=hiA=0;hi(n);wake()}).catch(()=>{})}
/* ===== الأسطح الحية ===== */
const F=(g,s,w=800)=>g.font=w+' '+s+'px Cairo,Tajawal,sans-serif';
function fit(g,t,w,s,m=16){do F(g,s);while(g.measureText(t).width>w&&(s-=2)>m);return s}
function surf(w,h,cw,x,m){const c=document.createElement('canvas');c.width=cw;c.height=Math.round(cw*h/w);const t=new T.CanvasTexture(c);t.anisotropy=4;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;const q=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial(Object.assign({map:t,transparent:true,depthTest:false,depthWrite:false},x)));q.d=f=>{const g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,c.width,c.height);g.direction='rtl';g.textBaseline='middle';f(g,c.width,c.height);t.needsUpdate=true};return q}
const HOT=[],BOX=[];
/* مواضع من تصميم المكان نفسه */
function at(deg,r){const a=deg*RD,g=new T.Group();g.position.set(r*Math.sin(a),DZ-EYE,-r*Math.cos(a));g.rotation.y=-a;S.add(g);return g}
function hit(p,k,w,h,x,y,z,tag,code){const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({visible:false,side:T.DoubleSide}));m.position.set(x,y,z);p.add(m);const H={k,code,g:m,w,h,tag};HOT.push(H);return H}
const SC={};
{let g=at(0,1.66);SC.lt=surf(.542,.312,1024);SC.lt.position.set(0,.27,.0088);SC.lt.rotation.x=-6*RD;g.add(SC.lt);hit(g,'cos',.58,.36,0,.27,.02,0);
 g=at(17,1.5);hit(g,'tour',.29,.24,0,.09,0,1);g=at(-17,1.5);hit(g,'sup',.3,.22,0,.09,0,1);g=at(33,1.46);hit(g,'doc',.42,.2,.03,.03,0,-1);
 g=at(-33,1.5);SC.cl=surf(.186,.196,300);SC.cl.position.set(0,.125,.0066);SC.cl.rotation.x=-14*RD;g.add(SC.cl);hit(g,'task',.22,.26,0,.12,.02,1);
 g=at(-49,1.5);SC.bd=surf(.256,.196,420);SC.bd.position.set(0,.14,.0066);SC.bd.rotation.x=-12*RD;g.add(SC.bd);hit(g,'leads',.29,.26,0,.13,.02,1);
 g=new T.Group();g.position.set(-3.352,1.72-EYE,1.61);g.rotation.y=Math.PI/2;S.add(g);SC.mn=surf(.97,.92,640);g.add(SC.mn);hit(g,'money',1.03,.98,0,0,.01,0);
 g=new T.Group();g.position.set(-3.3,1.62-EYE,-.25);g.rotation.y=Math.PI/2;S.add(g);hit(g,'money',2.2,2.3,0,0,0,1);}
/* جدار الشركات: خمسة أعمدة في ثلاثة صفوف، والأقرب إلى النافذة أولًا */
const NW=.93,NH=.86,Z0=.62,IC={school:0,food:1,plane:2,work:3,club:4,care:5,blood:6,other:7},KD={'مدارس':'school','مقاصف':'food','سياحة وطيران':'plane','إلحاق عمالة':'work','بنوك الدم':'blood','نادي رياضي':'club','نادٍ رياضي':'club','جمعيات أهلية':'care'},icoT=tx(AS[3]);
const glow=(()=>{const c=document.createElement('canvas');c.width=128;c.height=96;const g=c.getContext('2d'),a=g.createRadialGradient(64,40,4,64,48,66);a.addColorStop(0,'rgba(255,255,255,1)');a.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=a;g.fillRect(0,0,128,96);return new T.CanvasTexture(c)})();
for(let i=0;i<15;i++){const c=Math.floor(i/3),r=[1,2,0][i%3],g=new T.Group();g.position.set(3.4,Z0+r*NH-EYE,-(1.86-c*NW));g.rotation.y=-Math.PI/2;S.add(g);
 const mk=(w,h,y,z,m)=>{const q=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial(Object.assign({transparent:true,depthTest:false,depthWrite:false},m)));q.position.set(0,y,z);g.add(q);return q};
 const sh=mk(NW-.07,NH-.27,.5,-.1,{color:0x120805,opacity:0}),gl=mk(NW-.07,NH-.27,.53,-.3,{map:glow,color:0xe00a26,opacity:0}),geo=new T.PlaneGeometry(.66,.503),ic=new T.Mesh(geo,new T.MeshBasicMaterial({map:icoT,transparent:true,depthTest:false,depthWrite:false}));ic.position.set(0,.545,-.15);g.add(ic);
 const pl=surf(.826,.206,640);pl.position.set(0,.135,.0635);g.add(pl);sh.renderOrder=1;gl.renderOrder=2;ic.renderOrder=3;pl.renderOrder=4;const h=hit(g,'co',NW-.04,NH-.04,0,NH/2,.03,0,'');BOX.push({g,sh,gl,ic,pl,h})}
/* إطار ذهبي نابض حول ما تتحدث عنه الجولة */
const ring=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.strokeStyle='#ffd27a';g.shadowColor='#ffb52e';g.shadowBlur=26;g.lineWidth=7;for(let i=0;i<3;i++){g.beginPath();g.roundRect?g.roundRect(26,26,204,204,26):g.rect(26,26,204,204);g.stroke()}const q=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthTest:false,depthWrite:false,blending:T.AdditiveBlending}));q.visible=false;q.renderOrder=9;S.add(q);return q})();
/* بخار الشاي */
const ST=[];if(!still)for(let i=0;i<5;i++){const s=new T.Sprite(new T.SpriteMaterial({map:glow,color:0xfff0dc,transparent:true,opacity:0,depthTest:false,depthWrite:false}));S.add(s);ST.push(s)}
$('.o-tags').textContent='';HOT.forEach(h=>{const b=document.createElement('button');b.type='button';b.className=h.tag?'':'o-hid';b.onclick=()=>enter(h);$('.o-tags').append(b);h.b=b});
/* ===== رسم البيانات ===== */
const IM={};function img(u){if(!u||!/^data:image/.test(u))return null;if(IM[u])return IM[u].ok?IM[u]:null;const i=new Image;IM[u]=i;i.onload=()=>{i.ok=1;if(!E.dead){SIG='';paint();wake()}};i.src=u;return null}
let SIG='';
function paint(){const s=JSON.stringify([D,PT]);if(s==SIG)return;SIG=s;
 const n=D.cos.length;BOX.forEach((b,i)=>{let c=D.cos[i],more=0;if(i==14&&n>15){more=n-14;c=null}b.c=c;const off=c&&c.st=='off',bad=c&&(c.st=='bad'),hot=c&&!off&&(c.need||bad);
  b.h.off=!c&&!more;b.h.code=c?c.code:'';b.h.k=more?'cos':'co';b.sh.material.opacity=!c&&!more?.62:off?.66:0;b.hot=hot?bad?1:.62:0;b.gl.visible=!!hot;b.ic.visible=!!c||!!more;
  const k=IC[more?'other':KD[c&&c.a]||'other'],uv=b.ic.geometry.attributes.uv,x=(k%4)/4,y=k<4?.5:0;uv.setXY(0,x,y+.5);uv.setXY(1,x+.25,y+.5);uv.setXY(2,x,y);uv.setXY(3,x+.25,y);uv.needsUpdate=true;b.ic.material.color.set(off?0x4a3f3a:0xffffff);
  b.h.b.style.display=b.h.off?'none':'';b.h.b.setAttribute('aria-label',more?'بقية الشركات':c?c.n+'، '+c.s:'');
  b.pl.visible=!b.h.off;if(b.h.off)return;b.pl.d((g,w,h)=>{const I=c&&img(c.logo);let R0=w-24;if(I){g.fillStyle='#fff';g.beginPath();g.arc(w-66,h/2,50,0,7);g.fill();g.save();g.beginPath();g.arc(w-66,h/2,46,0,7);g.clip();g.drawImage(I,w-112,h/2-46,92,92);g.restore();R0=w-128}
   if(b.hot){g.strokeStyle='#ff3346';g.lineWidth=8;g.strokeRect(6,6,w-12,h-12)}
   const cx=(R0+24)/2,W=R0-30;g.textAlign='center';g.fillStyle=off?'#9b8f86':'#ffe3a6';fit(g,more?'بقية الشركات':c.n,W,66,34);g.fillText(more?'بقية الشركات':c.n,cx,h*.37);const t=more?'+'+more:c.s;F(g,40,700);const tw=g.measureText(t).width;g.fillStyle=off?'#7d726b':bad?'#ff8a8f':'#e9dccb';g.fillText(t,cx-(more?0:14),h*.77);if(!more){g.fillStyle=bad?'#ff3346':c.st=='slow'||c.st=='wait'?'#ffb02e':off?'#6b625c':'#41e08a';g.beginPath();g.arc(cx+tw/2+12,h*.77,10,0,7);g.fill()}})});
 SC.lt.d((g,w,h)=>{const a=g.createLinearGradient(0,0,w,h);a.addColorStop(0,'#2a0d17');a.addColorStop(1,'#0d0709');g.fillStyle=a;g.fillRect(0,0,w,h);g.textAlign='right';g.fillStyle='#e9c98a';F(g,56,600);g.fillText('حركة شركاتك اليوم',w-54,84);g.fillStyle='#fff6e6';F(g,210);g.fillText(D.today,w-54,236);F(g,50,600);g.fillStyle='#e9c98a';g.textAlign='left';g.fillText(D.in,54,244);
  const v=D.week,m=Math.max(1,...v),bw=(w-108)/v.length;v.forEach((x,i)=>{const H=Math.max(8,x/m*200),z=g.createLinearGradient(0,h-46-H,0,h-46);const l=i==v.length-1;z.addColorStop(0,l?'#ffd98a':'#a8324a');z.addColorStop(1,l?'#c98a1b':'#4d1020');g.fillStyle=z;g.fillRect(54+i*bw+10,h-46-H,bw-20,H)})});
 SC.cl.d((g,w,h)=>{g.fillStyle='#fbf3e2';g.fillRect(0,0,w,h);g.fillStyle='#7d1230';g.fillRect(0,0,w,80);g.textAlign='center';g.fillStyle='#fff';F(g,46);g.fillText(D.mon,w/2,42);g.fillStyle='#2a0f17';F(g,150);g.fillText(D.day,w/2,176);F(g,38,700);g.fillStyle=D.task?'#c01f3a':'#7a6a62';g.fillText(D.wd,w/2,h-38)});
 SC.bd.d((g,w,h)=>{g.fillStyle='#1c0b10';g.fillRect(0,0,w,h);const L=D.leads.slice(0,3);if(!L.length){g.fillStyle='#e9c98a';g.textAlign='center';F(g,40);g.fillText('لا متابعات',w/2,h/2);return}L.forEach((l,i)=>{const y=(i+.5)*h/3;if(i){g.fillStyle='rgba(233,201,138,.22)';g.fillRect(24,i*h/3,w-48,2)}g.textAlign='right';g.fillStyle='#fff6e6';fit(g,l[0],w-180,42,24);g.fillText(l[0],w-24,y);g.textAlign='left';g.fillStyle='#e9c98a';F(g,28,700);g.fillText(l[1],24,y)})});
 SC.mn.d((g,w,h)=>{g.textAlign='right';g.fillStyle='#e9c98a';F(g,46,600);g.fillText('المحصّل هذا العام',w-48,96);const p=D.moneyT.replace(' ريال','');g.fillStyle='#fff6e6';fit(g,p,w-96,150,60);g.fillText(p,w-48,236);F(g,44,700);g.fillStyle='#e9c98a';g.fillText('ريال',w-48,342);g.fillStyle='rgba(233,201,138,.2)';g.fillRect(48,430,w-96,26);const z=g.createLinearGradient(w-48,0,48,0);z.addColorStop(0,'#ffe3a6');z.addColorStop(1,'#c98a1b');g.fillStyle=z;const q=(w-96)*D.got;g.fillRect(w-48-q,430,q,26);F(g,40,600);g.fillStyle='#e9dccb';g.fillText(Math.round(D.got*100)+'% من المستحق',w-48,516)});
 const TG={money:['الخزنة',D.moneyT],tour:['الوارد',D.need?PT?D.need:D.needT:'لا شيء'],sup:['الدعم',D.supT],doc:['المستندات',''],task:['المهام',PT?D.task||'':D.taskT],leads:['المحتملون',D.leadT]};
 HOT.forEach(h=>{if(h.k=='co')return;if(!h.tag){h.b.setAttribute('aria-label',h.k=='money'?'المال، '+D.moneyT:'الشركات');return}const t=TG[h.k];h.b.textContent='';h.b.append(t[0]);if(t[1]){const e=document.createElement('b');e.textContent=t[1];h.b.append(e)}h.b.className=h.k=='tour'&&D.need||h.k=='sup'&&D.sup?'o-hot':''});
 $('.w-pane').innerHTML=D.pane;const nd=D.cos.filter(c=>c.need&&c.st!='off').length,sb=$('.o-st [data-y=cos]');sb.innerHTML='الشركات'+(nd?'<b>'+nd+'</b>':'')}
/* ===== الالتفات ===== */
let yaw=0,pit=0,fov=60,ty=0,tp=0,tf=60,F0=60,LIM=80,P0=-4,LK=null,intro=still||OF.seen?0:1,drag=null,vel=0,last=performance.now(),seen=true,zo=null,stn='desk';
if(intro){yaw=-34;pit=12;fov=78}OF.seen=1;
const V=new T.Vector3();
const hf=f=>2*Math.atan(Math.tan(f*RD/2)*VW/VH)/RD,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
function lims(f){const l=133-hf(f)/2;return Math.min(l,112)}
function base(){return P0+(PT?8:ty>0?17:14)*Math.min(1,Math.abs(ty)/70)}
function dir(h){h.g.getWorldPosition(V);return[Math.atan2(V.x,-V.z)/RD,Math.atan2(V.y,Math.hypot(V.x,V.z))/RD]}
function to(s){stn=s;LK=null;ty=cl(s=='cos'?(PT?79:88):s=='money'?(PT?-100:-88):0,-LIM,LIM);vel=0;mark();wake()}
function mark(){const s=ty>44?'cos':ty<-58?'money':'desk';el.querySelectorAll('.o-st button').forEach(b=>b.classList.toggle('on',b.dataset.y==s))}
el.querySelectorAll('.o-st button').forEach(b=>b.onclick=()=>to(b.dataset.y));
function size(){VW=el.clientWidth;VH=el.clientHeight;if(!VW||!VH)return;const p=VW<VH*1.02?1:0;if(p!=PT){PT=p;SIG=''}R.setSize(VW,VH,false);cam.aspect=VW/VH;
 /* أوسع زاوية تملأ المكان بلا خروج عن الصورة */
 F0=PT?Math.min(76,2*Math.atan(Math.tan(27*RD)*VH/VW)/RD):Math.min(60,2*Math.atan(Math.tan(45*RD)*VH/VW)/RD);P0=PT?-7:-10;LIM=lims(F0);ty=cl(ty,-LIM,LIM);if(!intro&&!LK&&!zo&&!E.ready)yaw=ty,fov=F0,pit=base();paint();aimTour();mark();wake()}
/* الجولة: التفت إلى الشيء واقترب منه */
function aimTour(){if(!LK)return;const h=LK.h,d=dir(h),L=lims(tf=cl(LK.f,20,F0)),sx=LK.sx?hf(tf)*.2:0;ty=cl(d[0]+sx,-L,L);tp=cl(d[1],-47+tf/2,41-tf/2)}
E.look=(k,code)=>{if(!k){LK=null;ring.visible=false;to('desk');return}const h=HOT.find(x=>k=='co'?x.k=='co'&&x.code==code&&!x.off:x.k==k&&x.tag)||HOT.find(x=>x.k=='tour');LK={h,f:h.k=='co'?PT?34:40:PT?30:34,sx:!PT};h.g.getWorldPosition(ring.position);h.g.getWorldQuaternion(ring.quaternion);const w=h.w*1.32,q=h.h*1.32;ring.scale.set(w,q,1);ring.visible=true;aimTour();wake()};
function enter(h){if(zo||h.off)return;const f=()=>h.k=='tour'?o.tour():o.open(h.k,h.code);if(still||!seen)return f();const d=dir(h);zo={y:d[0],p:d[1],t:performance.now()};setTimeout(()=>{zo=null;if(!E.dead){fov=F0;pit=base();if(el.isConnected)f()}},430);wake()}
const ray=new T.Raycaster();function pick(e){const q=cv.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-q.left)/VW*2-1,1-(e.clientY-q.top)/VH*2),cam);let b=null,d=1e9;HOT.forEach(h=>{if(h.off)return;const r=ray.intersectObject(h.g)[0];if(r&&r.distance<d){d=r.distance;b=h}});return b}
let hov=null;
cv.onpointerdown=e=>{if(LK)return;if(e.pointerType!='mouse'&&e.clientX>innerWidth-34)return;intro=0;drag={x:e.clientX,x0:e.clientX,m:0,t:e.timeStamp};vel=0;try{cv.setPointerCapture(e.pointerId)}catch(x){}wake()};
cv.onpointermove=e=>{last=performance.now();if(drag){const d=e.clientX-drag.x,k=hf(F0)/VW,dt=Math.max(4,e.timeStamp-drag.t);drag.x=e.clientX;drag.t=e.timeStamp;drag.m=Math.max(drag.m,Math.abs(e.clientX-drag.x0));if(drag.m>6){ty=cl(ty-d*k,-LIM,LIM);vel=vel*.6-d*k/dt*400;mark()}}else if(e.pointerType=='mouse'&&!LK){const h=pick(e);if(h!==hov){hov=h;cv.style.cursor=h?'pointer':'grab'}}kick()};
cv.onpointerup=e=>{if(drag){if(drag.m<8){const h=pick(e);if(h)enter(h)}else if(e.timeStamp-drag.t<90&&Math.abs(vel)>8){ty=cl(ty+cl(vel*.28,-38,38),-LIM,LIM);mark()}}drag=null;wake()};cv.onpointercancel=()=>{drag=null};cv.onpointerleave=()=>{hov=null;kick()};
el.addEventListener('keydown',e=>{if(e.target.closest('.o-st')&&(e.key=='ArrowLeft'||e.key=='ArrowRight')){ty=cl(ty+(e.key=='ArrowRight'?14:-14),-LIM,LIM);mark();wake();e.preventDefault()}});
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();if(E.dead)return;E.stop();o.fail()});
function draw(t,k,dt){const s=still?1:1-Math.exp(-dt*(drag?26:intro?1.9:LK?3.6:6.5));let Y=ty,P=LK?tp:base(),f=LK?tf:F0;
 if(zo){const q=1-Math.pow(1-Math.min(1,(performance.now()-zo.t)/430),2);Y=zo.y;P=cl(zo.p,-30,24);f=F0-(F0-24)*q}
 yaw+=(Y-yaw)*(zo?Math.min(1,dt*9):s);pit+=(P-pit)*(zo?Math.min(1,dt*9):s);fov+=(f-fov)*(zo?Math.min(1,dt*9):s);if(intro&&Math.abs(Y-yaw)<.4)intro=0;
 /* لا نخرج عن حدود الصورة أبدًا أثناء الحركة */
 const L=133.5-hf(fov)/2;yaw=cl(yaw,-L,L);pit=cl(pit,-47.6+fov/2,41.6-fov/2);
 cam.fov=fov;cam.updateProjectionMatrix();cam.rotation.set(pit*RD,-yaw*RD,0,'YXZ');cam.updateMatrixWorld();
 U.t.value=still?0:t;if(hiA&&U.hi.value<1)U.hi.value=still?1:Math.min(1,U.hi.value+dt*2.2);
 BOX.forEach((b,i)=>{if(b.hot)b.gl.material.opacity=b.hot*(still?.7:.62+.3*Math.sin(t*2.6+i));const z=hov===b.h?1.07:1;b.ic.scale.setScalar(b.ic.scale.x+(z-b.ic.scale.x)*Math.min(1,dt*10))});
 if(ring.visible)ring.material.opacity=still?.9:.68+.3*Math.sin(t*3.4);
 ST.forEach((q,i)=>{const p=(t*.2+i/5)%1,a=8.6*RD;q.position.set(1.24*Math.sin(a)+Math.sin(p*5+i)*.008,DZ-EYE+.085+p*.13,-1.24*Math.cos(a));q.scale.setScalar(.03+p*.05);q.material.opacity=.13*Math.sin(p*Math.PI)});
 R.render(S,cam);tags()}
const tg=$('.o-tags');
function tags(){const hide=zo||LK;tg.style.opacity=hide?0:1;tg.style.visibility=LK?'hidden':'';if(hide)return;const a=hf(fov)/2-1;HOT.forEach(h=>{if(h.off)return;const d=dir(h),vis=Math.abs(d[0]-yaw)<a;h.b.style.visibility=vis||!h.tag?'':'hidden';h.b.tabIndex=vis?0:-1;if(!vis&&h.tag)return;V.set(0,h.tag?h.tag*(h.h/2+(h.k=='money'?-.32:.03)):0,0);h.g.localToWorld(V);V.project(cam);const w=h.tag?h.b.offsetWidth:0,H=h.tag?h.b.offsetHeight||26:0,x0=(V.x+1)/2*VW,x=h.tag?Math.max(8,Math.min(VW-w-8,x0-w/2)):x0,y=(1-V.y)/2*VH-(h.tag>0?H:0);h.b.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)'})}
let raf=0,t0=0,clock=3,slow=0,cnt=0;
const wake=()=>{last=performance.now();kick()};
function kick(){if(E.dead||raf||!VW)return;if(still){raf=requestAnimationFrame(()=>{raf=0;draw(3,1,1)});return}t0=performance.now();raf=requestAnimationFrame(loop)}
function loop(n){raf=0;if(E.dead||document.hidden||!seen||!el.isConnected||n-last>30000)return;const ms=n-t0,dt=Math.max(0,Math.min(.12,ms/1000));t0=n;clock+=dt;draw(clock,1,dt);cnt++;if(ms>34)slow++;if(cnt>=50){if(slow>32&&pr>1){pr=Math.max(1,pr*.75);R.setPixelRatio(pr);R.setSize(VW,VH,false)}cnt=slow=0}raf=requestAnimationFrame(loop)}
const io=new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;if(seen)wake()});io.observe(el);
const vis=()=>{if(!document.hidden){light();paint();wake()}},tm=setInterval(()=>{if(!document.hidden&&el.isConnected){light();if(!raf&&VW&&seen)draw(clock,1,0)}},300000);document.addEventListener('visibilitychange',vis);
E.set=()=>{D=o.data();paint();wake()};
E.stop=()=>{if(E.dead)return;E.dead=1;cancelAnimationFrame(raf);io.disconnect();ro.disconnect();clearInterval(tm);document.removeEventListener('visibilitychange',vis);S.traverse(x=>{if(x.geometry)x.geometry.dispose();if(x.material){if(x.material.map)x.material.map.dispose();x.material.dispose()}});['lo','a','b','m'].forEach(k=>U[k].value&&U[k].value.dispose());R.dispose();try{R.forceContextLoss()}catch(x){}};
E.wake=wake;
E.info=()=>({frame:R.info.render.frame,lk:LK&&LK.h.k+':'+(LK.h.code||''),near:LK?Math.abs(yaw-ty):null,raf,clock,yaw,pit,fov,hi:U.hi.value,tod,pr,tex:MX,calls:R.info.render.calls});
/* لقطات مقربة من المكان نفسه لرؤوس الشاشات */
E.pics=()=>{if(OF.pic.tod==tod+U.hi.value||zo||!VW)return;const q=320,rt=new T.WebGLRenderTarget(q,q),c2=new T.PerspectiveCamera(20,1,.05,60),buf=new Uint8Array(q*q*4),c=document.createElement('canvas');c.width=c.height=q;const g=c.getContext('2d'),rv=ring.visible;ring.visible=false;
 [['cos',null,30,79,6],['money',null,40,-86,4],['sup',null,15],['task',null,14],['leads',null,15],['tour',null,16],['doc',null,20]].forEach(a=>{const h=HOT.find(x=>x.k==a[0]&&x.tag),d=a[3]!=null?[a[3],a[4]]:dir(h);c2.fov=a[2];c2.updateProjectionMatrix();c2.rotation.set(d[1]*RD,-d[0]*RD,0,'YXZ');c2.updateMatrixWorld();R.setRenderTarget(rt);R.render(S,c2);R.readRenderTargetPixels(rt,0,0,q,q,buf);const I=g.createImageData(q,q);for(let y=0;y<q;y++)I.data.set(buf.subarray((q-1-y)*q*4,(q-y)*q*4),y*q*4);g.putImageData(I,0,0);OF.pic[a[0]]=c.toDataURL('image/jpeg',.86)});
 R.setRenderTarget(null);rt.dispose();ring.visible=rv;OF.pic.tod=tod+U.hi.value;wake()};
/* للاختبار: ساعة محددة، والتفات فوري */
E.shot=(h,s)=>{if(h!=null){E.hour=h;light()}SIG='';intro=0;size();if(s)to(s);for(let i=0;i<60;i++)draw(clock+=.01,1,.05)};
const ro=new ResizeObserver(size);ro.observe(el);$('.w-wait').remove();if(el.isConnected)size();if(!intro){yaw=ty;fov=F0;pit=base()}hi(tod)}
})();
