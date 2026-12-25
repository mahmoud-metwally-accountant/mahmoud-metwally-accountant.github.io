/* ===== مكتبي – المكتب المجسم =====
   غرفة مكتب حقيقية: ملف لكل شركة على الرف، والخزنة للمال، وصينية الوارد لما يحتاجك، والهاتف للدعم، والنافذة بوقت الرياض.
   نفس واجهة hw.js (make/set/stop/top/shot). يتحمّل عند اختياره فقط، ويقف عن الرسم بعد نصف دقيقة بلا لمس. */
(function(){
if(window.OF)return;
var LIB=window.HW_LIB||'https://mahmoud-metwally-accountant.github.io/qf/office/three.min.js',ldg=null;
function lib(){return ldg||(ldg=new Promise(function(ok,no){if(window.THREE)return ok();var s=document.createElement('script'),t=setTimeout(function(){no('t')},25000);s.src=LIB;s.onload=function(){clearTimeout(t);window.THREE?ok():no('x')};s.onerror=function(){clearTimeout(t);ldg=null;no('n')};document.head.appendChild(s)}))}
/* o: {data(),open(kind,code),tour(),fail()} */
window.OF={pic:{},make:function(o){
 var el=document.createElement('section');el.className='hwS ofS';el.dataset.w='desk';
 el.innerHTML='<canvas aria-hidden="true"></canvas><div class="o-tags"></div><div class="w-top"></div><div class="w-ft"><div class="w-pane" aria-live="polite"></div></div><p class="w-wait">يُجهَّز المكتب…</p>';
 var E={el:el,ready:0,dead:0,set:function(){},stop:function(){E.dead=1}};
 E.top=function(h){el.querySelector('.w-top').innerHTML=h};
 lib().then(function(){var f=document.fonts&&document.fonts.load?Promise.race([document.fonts.load('800 40px Cairo','ملف'),new Promise(function(r){setTimeout(r,2500)})]):0;return f}).catch(function(x){if(!window.THREE)throw x}).then(function(){if(!E.dead)try{run(el,o,E);E.ready=1}catch(x){E.stop();E.err=String(x&&x.stack||x);o.fail()}}).catch(function(x){E.err=String(x);if(!E.dead){E.stop();o.fail()}});
 return E}};
function run(el,o,E){
const T=window.THREE,$=s=>el.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches,cv=$('canvas'),NIGHT=[];
let D=o.data(),hour=12,night=0,P0=null,U=null;
T.ColorManagement.legacyMode=false;
const R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'low-power'});let pr=Math.min(devicePixelRatio||1,2);
R.setPixelRatio(pr);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=.92;
const S=new T.Scene(),cam=new T.PerspectiveCamera(28,1,.1,80),hemi=new T.HemisphereLight(0xfff0dd,0x3a1c22,.9),sun=new T.DirectionalLight(0xffe2b8,2.2),lamp=new T.PointLight(0xffb45e,0,9,1.6),fill=new T.PointLight(0xffd9a8,.5,22,1.4);
sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);Object.assign(sun.shadow.camera,{left:-8,right:8,top:10,bottom:-4,near:1,far:34});sun.shadow.bias=-.0005;sun.shadow.normalBias=.025;S.add(hemi,sun,sun.target,lamp,fill);S.background=new T.Color(0x2a0f17);
/* انعكاس بسيط للمعادن */
{const e=new T.Scene();e.background=new T.Color(0x3a2226);const b=(c,x,y,z,w,h)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:c,side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};b(0xffe9c8,-4,4,3,4,4);b(0xffc27a,4,1,4,3,5);b(0x9fc4e8,-5,1,-2,3,4);b(0x140a0c,0,-4,0,9,9);const g=new T.PMREMGenerator(R);S.environment=g.fromScene(e,.04).texture;g.dispose()}
const mat=(c,x)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.75,metalness:0,envMapIntensity:.45},x));
const brass=mat(0xf0b445,{metalness:.55,roughness:.3,envMapIntensity:1.7}),steel=mat(0x39424d,{metalness:.55,roughness:.42,envMapIntensity:.9}),paper=mat(0xfbf5e8),ink=mat(0x1b1d26,{roughness:.4});
const add=(p,g,m,x=0,y=0,z=0)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;p.add(q);return q};
/* صندوق بحواف ناعمة */
const GC={};function rb(w,h,d,r=.05){const k=[w,h,d,r].join();if(GC[k])return GC[k];const s=new T.Shape(),a=w/2-r,b=h/2-r,e=Math.min(r,.02);s.absarc(a-e,b-e,r,0,Math.PI/2);s.absarc(-a+e,b-e,r,Math.PI/2,Math.PI);s.absarc(-a+e,-b+e,r,Math.PI,Math.PI*1.5);s.absarc(a-e,-b+e,r,Math.PI*1.5,Math.PI*2);const g=new T.ExtrudeGeometry(s,{depth:d-e*2,bevelSize:e,bevelThickness:e,bevelSegments:2,curveSegments:4});g.translate(0,0,-d/2+e);return GC[k]=g}
const bx=(p,w,h,d,m,x,y,z,r)=>add(p,rb(w,h,d,r==null?Math.min(.05,w/4,h/4):r),m,x,y,z),cy=(p,a,b,h,m,x,y,z,n=28)=>add(p,new T.CylinderGeometry(a,b,h,n),m,x,y,z);
function tex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t}
let sd=5;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
function wood(a,b,rx,ry){const t=tex(512,512,(g,w,h)=>{g.fillStyle=a;g.fillRect(0,0,w,h);for(let i=0;i<150;i++){const y=rnd()*h,s=rnd()*5+1;g.strokeStyle=b;g.globalAlpha=.05+rnd()*.13;g.lineWidth=s;g.beginPath();g.moveTo(0,y);for(let x=0;x<=w;x+=32)g.lineTo(x,y+Math.sin(x/w*6.283+i)*3);g.stroke()}});t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);return t}
const oak=mat(0xffffff,{map:wood('#6d3b22','#2a120a',.22,.5),roughness:.48,envMapIntensity:.8}),dark=mat(0xffffff,{map:wood('#4a2418','#170806',.3,.4),roughness:.55,envMapIntensity:.7}),flo=mat(0xffffff,{map:wood('#7b4a2c','#30160b',5,5),roughness:.6});
const F=(g,s,w=800)=>g.font=w+' '+s+'px Cairo,Tajawal,sans-serif';
function fit(g,t,w,s,m=16){do F(g,s);while(g.measureText(t).width>w&&(s-=2)>m);return s}
/* ===== الغرفة ===== */
let G=null,HOT=[],BOX=[],tick=[],PT=0,FR={},SC={};
function wipe(){if(!G)return;S.remove(G);const Z=new Set();G.traverse(x=>{if(x.isMesh){Z.add(x.geometry);[].concat(x.material).forEach(m=>{if(m!==brass&&m!==steel&&m!==paper&&m!==ink&&m!==oak&&m!==dark&&m!==flo){['map','emissiveMap'].forEach(k=>m[k]&&Z.add(m[k]));Z.add(m)}})}});Z.forEach(x=>x.dispose());for(const k in GC)delete GC[k]}
function hot(k,g,x,y,z,s){g.position.set(x,y,z);if(s)g.scale.setScalar(s);G.add(g);HOT.push({k,g});return g}
function build(){wipe();G=new T.Group();S.add(G);HOT=[];BOX=[];tick=[];NIGHT.length=0;SC={};sd=5;PT=VW<VH*1.02;
 const W=PT?30:22,wz=-2.6,wall=mat(0x5a1424,{roughness:.95,envMapIntensity:.25});
 const w0=add(G,new T.PlaneGeometry(W,13),wall,0,6.5,wz);w0.castShadow=false;const f0=add(G,new T.PlaneGeometry(W,9),flo,0,0,1.4);f0.rotation.x=-Math.PI/2;f0.castShadow=false;
 /* وزرة خشبية بنقش أهرامات ذهبي رفيع */
 bx(G,W,1.5,.08,dark,0,.75,wz+.05,.02);bx(G,W,.09,.14,oak,0,1.53,wz+.08,.02);bx(G,W,.03,.05,brass,0,1.46,wz+.1,.01);
 const n=D.cos.length,co=PT?4:n>10?6:5,cw=PT?1.24:1.2,ch=PT?1.16:1.2,ro=Math.max(PT?3:2,Math.ceil(n/co)),sw=co*cw+.2,sx=PT?0:.35,sy=PT?2.62:2.75,sg=new T.Group();
 FR={x:0,y0:PT?-.1:.45,y1:PT?sy+ro*ch+2.75:sy+ro*ch+1.05,w:PT?5.5:12.6};
 /* الرف */
 bx(sg,sw+.1,ro*ch+.12,.06,dark,0,ro*ch/2,-.42,.02);for(let i=0;i<=ro;i++)bx(sg,sw+.22,.09,.95,oak,0,i*ch,0,.02);[-1,1].forEach(s=>bx(sg,.1,ro*ch+.1,.92,oak,s*(sw/2+.05),ro*ch/2,0,.02));bx(sg,sw+.34,.05,1.02,brass,0,ro*ch+.07,0,.015);
 sg.position.set(sx,sy,wz+.55);G.add(sg);
 D.cos.forEach((c,i)=>{const r=Math.floor(i/co),q=new T.Group(),m=mat(0xffffff,{roughness:.62}),fm=mat(0xffffff,{roughness:.62}),W1=1.02,H1=.86;
  bx(q,W1,H1,.66,m,0,H1/2,0,.045);const pl=add(q,new T.PlaneGeometry(W1-.06,H1-.06),fm,0,H1/2,.3315);pl.castShadow=false;
  const led=add(q,new T.SphereGeometry(.05,14,10),new T.MeshStandardMaterial({color:0x222222,emissive:0x44ff99,emissiveIntensity:1}),W1/2-.12,H1-.13,.345);led.castShadow=false;
  const pp=new T.Group();for(let j=0;j<3;j++)bx(pp,.8-j*.05,.4,.02,paper,(rnd()-.5)*.1,H1-.12+j*.012,.12-j*.13,.01).rotation.z=(rnd()-.5)*.06;q.add(pp);
  const fl=bx(q,.17,.3,.02,mat(0xe5243f,{emissive:0xe5243f,emissiveIntensity:.35}),-W1/2+.18,H1+.03,.27,.02);
  q.position.set(sw/2-.1-cw*(i%co+.5),(ro-1-r)*ch+.045,.06);sg.add(q);BOX.push({c,q,m,fm,led,pp,fl,z:0});HOT.push({k:'co',code:c.code,g:q,i})});
 /* زينة أعلى الرف: أهرامات نحاسية */
 const pyr=mat(0xf0b445,{metalness:.5,roughness:.34,envMapIntensity:1.7,flatShading:true});[[-.2,.42],[.42,.3],[.85,.2]].forEach(a=>{const c=add(sg,new T.ConeGeometry(a[1]*.95,a[1]*1.15,4),pyr,(PT?-1.7:-2.1)+a[0],ro*ch+.1+a[1]*.57,0);c.rotation.y=.785});
 
 {const pt=cy(sg,.2,.15,.28,mat(0x2f6f73,{roughness:.3}),PT?-.3:.4,ro*ch+.24,0);for(let i=0;i<9;i++){const l=add(sg,new T.SphereGeometry(.16,8,6),mat(i%2?0x3f8f55:0x2f7a48),pt.position.x+Math.sin(i*2.4)*.2,ro*ch+.48+(i%3)*.1,Math.cos(i*2.4)*.15);l.scale.set(.5,1,.35);l.rotation.set(Math.cos(i*2.4)*.7,i,-Math.sin(i*2.4)*.8)}}
 /* النافذة */
 {const g=new T.Group(),w=PT?2.25:2.7,h=PT?1.75:3.5,sky=new T.MeshBasicMaterial({map:tex(8,8,()=>{})});SC.sky=sky;const gl=add(g,new T.PlaneGeometry(w,h),sky,0,0,.02);gl.castShadow=gl.receiveShadow=false;[[0,h/2,w+.24,.13],[0,-h/2,w+.24,.13]].forEach(a=>bx(g,a[2],a[3],.2,oak,a[0],a[1],.06,.02));[-w/2,w/2].forEach(x=>bx(g,.13,h,.2,oak,x,0,.06,.02));bx(g,.06,h,.1,oak,0,0,.05,.01);bx(g,w,.06,.1,oak,0,h*.14,.05,.01);bx(g,w+.5,.1,.42,oak,0,-h/2-.08,.18,.02);
  if(!PT)[-1,1].forEach(s=>{for(let i=0;i<4;i++){const c=cy(g,.11,.13,h+.75,mat(0x9c7440,{roughness:.9}),s*(w/2+.14+i*.17),-.12,.2+(i%2)*.05,10);c.scale.z=.7}});if(!PT)cy(g,.035,.035,w+1.9,brass,0,h/2+.3,.24,12).rotation.z=Math.PI/2;
  SC.win=[w,h];g.position.set(PT?-1.35:-5,PT?sy+ro*ch+1.65:4.05,wz);G.add(g)}
 /* اللوحة: العملاء المحتملون والمهام */
 {const g=new T.Group(),w=PT?2.05:2.05,h=PT?1.6:2;bx(g,w+.16,h+.16,.09,oak,0,0,0,.03);SC.bd=mat(0xffffff,{map:tex(8,8,()=>{}),roughness:.95});const p=add(g,new T.PlaneGeometry(w,h),SC.bd,0,0,.06);p.castShadow=false;SC.bs=[w,h];hot('leads',g,PT?1.4:5.15,PT?sy+ro*ch+1.62:4.35,wz+.08)}
 /* المكتب */
 const dw=PT?5.5:7.4,dx=PT?0:.35,dz=PT?1.35:1.25,dy=1.5,dd=PT?2.7:2.15;bx(G,dw,.13,dd,oak,dx,dy-.065,dz,.04);bx(G,dw-.02,.035,.04,brass,dx,dy-.09,dz+dd/2,.01);bx(G,dw-.4,.95,.08,dark,dx,.95,dz-dd/2+.25,.02);
 const dr=(x,w)=>{bx(G,w,1.36,dd-.3,dark,x,.7,dz,.03);for(let i=0;i<3;i++){bx(G,w-.14,.38,.05,oak,x,.3+i*.43,dz+dd/2-.14,.03);bx(G,.34,.035,.05,brass,x,.3+i*.43,dz+dd/2-.08,.015)}};dr(dx+dw/2-.75,1.3);dr(dx-dw/2+.75,1.3);
 const at=(x,z)=>[dx+x,dy,dz+z];
 bx(G,PT?3:3.3,.012,PT?1.2:1.15,mat(0x123a3d,{roughness:.55}),dx+(PT?0:.1),dy+.007,dz+(PT?.45:.35),.05);
 /* الحاسب: حركة اليوم */
 {const g=new T.Group();bx(g,1.72,.05,1.05,mat(0xc9ced6,{metalness:.7,roughness:.35}),0,.03,.1,.05);const kb=add(g,new T.PlaneGeometry(1.5,.5),mat(0x2a2f3a),0,.062,0);kb.rotation.x=-Math.PI/2;for(let r=0;r<4;r++)for(let c=0;c<11;c++)if(rnd()>.02){const k=add(g,rb(.11,.09,.02,.02),mat(0x4a5160),-.65+c*.13,.07,-.17+r*.115);k.rotation.x=-Math.PI/2;k.castShadow=false}
  const lid=new T.Group();bx(lid,1.72,1.1,.045,mat(0xb6bcc6,{metalness:.7,roughness:.35}),0,.55,0,.05);SC.lt=new T.MeshBasicMaterial({map:tex(8,8,()=>{}),toneMapped:false});const p=add(lid,new T.PlaneGeometry(1.6,.98),SC.lt,0,.56,.028);p.castShadow=false;lid.position.set(0,.05,-.42);lid.rotation.x=-.2;g.add(lid);hot('cos',g,...at(PT?.05:.15,PT?-.35:-.2),PT?1.02:1.12)}
 /* صينية الوارد */
 {const g=new T.Group(),m=brass;[0,.3].forEach(y=>{bx(g,1.02,.03,.8,steel,0,y+.04,0,.02);[-.5,.5].forEach(x=>bx(g,.03,.13,.8,steel,x,y+.09,0,.01));bx(g,1.02,.13,.03,steel,0,y+.09,-.39,.01)});[[-.48,.36],[.48,.36],[-.48,-.36],[.48,-.36]].forEach(a=>cy(g,.018,.018,.36,m,a[0],.2,a[1],8));SC.in=[];for(let i=0;i<14;i++){const c=i==13?0xe5243f:i%4==2?0xf6d9a2:0xfbf5e8,p=bx(g,.84,.022,.62,mat(c),(rnd()-.5)*.06,.37+i*.024,(rnd()-.5)*.06,.008);p.rotation.y=(rnd()-.5)*.16;SC.in.push(p)}hot('tour',g,...at(PT?1.85:2.1,PT?-.55:-.25),PT?.92:1.05).rotation.y=-.12}
 /* الهاتف: الدعم */
 {const g=new T.Group(),m=mat(0x7d1230,{roughness:.28,envMapIntensity:1}),b=bx(g,.78,.2,.62,m,0,.12,0,.07);b.rotation.x=.12;const d=cy(g,.2,.2,.04,brass,.0,.25,.06);d.rotation.x=.12;cy(g,.09,.09,.05,ink,0,.27,.06).rotation.x=.12;for(let i=0;i<10;i++){const a=i/10*6.283,k=cy(g,.025,.025,.045,ink,Math.cos(a)*.145,.262-Math.sin(a)*.016,.06+Math.sin(a)*.145,10);k.castShadow=false}
  const hs=new T.Group();bx(hs,.86,.09,.13,m,0,.09,0,.04);[-.36,.36].forEach(x=>cy(hs,.11,.13,.13,m,x,.02,0));hs.position.set(0,.33,-.17);g.add(hs);const l=add(g,new T.SphereGeometry(.045,12,8),new T.MeshStandardMaterial({color:0x400a10,emissive:0xff2b45,emissiveIntensity:0}),.3,.24,.22);
  SC.ph=1;tick.push(t=>{const on=D.sup>0,k=on&&t%5<1.1;hs.rotation.z=k?Math.sin(t*46)*.035:0;hs.position.y=k?.345:.33;l.material.emissiveIntensity=on?1.4+Math.sin(t*5):0});hot('sup',g,...at(PT?-1.75:-1.5,PT?.55:.5),PT?.95:1.05).rotation.y=.3}
 /* الخزنة: المال */
 {const g=new T.Group(),m=mat(0x24453f,{metalness:.35,roughness:.42,envMapIntensity:.9});bx(g,1.7,1.7,1.35,m,0,.93,0,.08);bx(g,1.42,1.42,.08,mat(0x2f5a52,{metalness:.35,roughness:.36}),0,.93,.69,.06);[-.6,.6].forEach(x=>[-.42,.42].forEach(z=>cy(g,.09,.09,.09,brass,x,.05,z)));cy(g,.25,.25,.05,brass,.18,1.02,.74).rotation.x=Math.PI/2;cy(g,.17,.17,.08,ink,.18,1.02,.77).rotation.x=Math.PI/2;const w=new T.Group();for(let i=0;i<4;i++){const s=cy(w,.02,.02,.5,brass,0,0,0,8);s.rotation.z=i*Math.PI/4}w.position.set(-.36,.9,.8);g.add(w);cy(g,.06,.06,.1,brass,-.36,.9,.77).rotation.x=Math.PI/2;bx(g,.7,.16,.02,brass,0,1.5,.735,.02);[-.72].forEach(x=>[.5,1.35].forEach(y=>cy(g,.05,.05,.26,brass,x,y,.7)));
  /* الذهب فوق الخزنة بقدر المحصّل من المستحق */
  SC.gd=[];const gold=mat(0xffc13d,{metalness:.6,roughness:.24,envMapIntensity:1.9,flatShading:true});for(let i=0;i<12;i++){const l=i<6?0:i<10?1:2,k=l==0?i:l==1?i-6:i-10,p=add(g,new T.CylinderGeometry(.13,.19,.17,4,1),gold,(k%[3,2,1][l]-[1,.5,0][l])*.4,1.86+l*.17,l<2?(k<[3,2][l]?-.2:.22):(k?.22:-.2));p.geometry.rotateY(Math.PI/4);p.scale.set(1.15,.95,1.45);SC.gd.push(p)}
  PT?hot('money',g,...at(-1.95,-.6),.62).rotation.y=.18:hot('money',g,5.35,0,-1.1,1.12).rotation.y=-.2}
 /* المستندات */
 {const g=new T.Group();for(let i=0;i<4;i++)bx(g,.72,.022,.95,i==3?mat(0xffffff,{map:SC.dm=tex(180,240,(q,w,h)=>{q.fillStyle='#fdf8ec';q.fillRect(0,0,w,h);q.fillStyle='#7d1230';q.fillRect(0,0,w,26);q.fillStyle='#b9ad9a';for(let i=0;i<9;i++)q.fillRect(24+(i%3==2?50:0),52+i*17,132-(i%3==2?50:0),5);q.strokeStyle='#2756b8';q.lineWidth=5;q.beginPath();q.arc(52,212,16,0,7);q.stroke()})}):paper,(i-1.5)*.02,.015+i*.024,0,.008).rotation.y=(i-1.5)*.05;
  const p=new T.Group();cy(p,.03,.03,.72,ink,0,0,0,12);cy(p,.033,.033,.08,brass,0,.1,0,12);add(p,new T.ConeGeometry(.03,.1,12),brass,0,-.41,0).rotation.x=Math.PI;p.rotation.set(0,.3,1.52);p.position.set(.1,.14,.2);g.add(p);const st=new T.Group();cy(st,.14,.15,.09,ink,0,.05,0);cy(st,.05,.07,.2,oak,0,.19,0);add(st,new T.SphereGeometry(.085,16,12),oak,0,.32,0);st.position.set(.58,0,-.2);g.add(st);const h=hot('doc',g,...at(PT?1.55:2.25,PT?.75:.68),PT?.82:.8);h.rotation.y=-.2;/* قاعدة الورقة العلوية مائلة للناظر */g.children[3].rotation.x=0;
  /* نسيج الورقة يُسقط من أعلى */const top=add(g,new T.PlaneGeometry(.7,.93),new T.MeshStandardMaterial({map:SC.dm,roughness:.9}),.03,.103,0);top.rotation.x=-Math.PI/2;top.rotation.z=.075;top.castShadow=false;g.children[3].material=paper}
 /* المصباح */
 {const g=new T.Group();cy(g,.24,.27,.05,brass,0,.03,0);cy(g,.028,.028,1.15,brass,0,.6,0,12);const sh=add(g,new T.CylinderGeometry(.17,.42,.4,32,1,true),mat(0x1f5a44,{side:T.DoubleSide,roughness:.3,emissive:0x2f8a5e,emissiveIntensity:0}),0,1.25,0);NIGHT.push([sh.material,.55]);const bl=add(g,new T.SphereGeometry(.1,14,10),new T.MeshStandardMaterial({color:0xfff2d0,emissive:0xffc46b,emissiveIntensity:0}),0,1.12,0);bl.castShadow=false;NIGHT.push([bl.material,3]);const a=at(PT?-.98:-2.95,PT?-.85:-.45);g.position.set(...a);G.add(g);lamp.position.set(a[0],a[1]+1.05,a[2]+.1)}
 /* كوب شاي يتصاعد بخاره */
 {const g=new T.Group();cy(g,.17,.13,.03,mat(0xf5ead6),0,.02,0);cy(g,.09,.07,.24,mat(0xa83a12,{roughness:.1,transparent:true,opacity:.86}),0,.15,0);const M=[];for(let i=0;i<5;i++){const s=new T.Mesh(new T.SphereGeometry(.05,8,6),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false}));g.add(s);M.push(s)}tick.push(t=>M.forEach((s,i)=>{const p=(t*.28+i/5)%1;s.position.set(Math.sin(p*5+i)*.05,.3+p*.55,0);s.scale.setScalar(.5+p*1.3);s.material.opacity=.13*Math.sin(p*Math.PI)}));g.position.set(...at(PT?-.95:1.3,PT?.98:.55));g.scale.setScalar(1.15);G.add(g)}
 /* التقويم: المهام */
 {const g=new T.Group();SC.cl=mat(0xffffff,{map:tex(8,8,()=>{})});{bx(g,.62,.62,.05,mat(0x7d1230),0,.32,-.03,.04);const p=add(g,new T.PlaneGeometry(.55,.55),SC.cl,0,.32,.01);p.castShadow=false;g.rotation.x=-.16;hot('task',g,...(PT?at(.45,1.02):at(-2.05,-.42)),PT?.92:1.15).rotation.y=PT?-.1:.14}}
 if(!PT){/* ساعة الحائط */const g=new T.Group();cy(g,.42,.42,.07,brass,0,0,0,40).rotation.x=Math.PI/2;const f=add(g,new T.CircleGeometry(.36,40),paper,0,0,.045);f.castShadow=false;for(let i=0;i<12;i++){const a=i/12*6.283,q=add(g,new T.PlaneGeometry(.025,.07),new T.MeshBasicMaterial({color:0x4a1522}),Math.sin(a)*.3,Math.cos(a)*.3,.05);q.rotation.z=-a}const hh=new T.Group(),mh=new T.Group();add(hh,new T.PlaneGeometry(.035,.2),new T.MeshBasicMaterial({color:0x2a0f17}),0,.09,.055);add(mh,new T.PlaneGeometry(.022,.29),new T.MeshBasicMaterial({color:0x7d1230}),0,.13,.06);g.add(hh,mh);SC.ck=()=>{hh.rotation.z=-hour/12*6.283;mh.rotation.z=-(hour%1)*6.283};g.position.set(sx+2,sy+ro*ch+.5,wz+.6);bx(g,.5,.1,.2,oak,0,-.42,0,.03);G.add(g);
  /* نبات أرضي */const v=new T.Group();cy(v,.4,.3,.7,mat(0x2a5a5e,{roughness:.35}),0,.35,0);for(let i=0;i<13;i++){const a=i*2.4,l=add(v,new T.SphereGeometry(.42,8,6),mat(i%3?0x2f7a48:0x4a9a58),Math.sin(a)*.38,1.15+(i%5)*.24,Math.cos(a)*.32);l.scale.set(.3,1,.1);l.rotation.set(Math.cos(a)*.65,-a,-Math.sin(a)*.6)}v.position.set(-3.65,0,-1.6);G.add(v)}
 const rug=add(G,new T.PlaneGeometry(PT?6:10,3.6),mat(0x7d1f2f,{roughness:1}),0,.012,2.2);rug.rotation.x=-Math.PI/2;rug.castShadow=false;
 $('.o-tags').textContent='';HOT.forEach(h=>{const b=document.createElement('button');b.type='button';b.className=h.k=='co'?'o-hid':'';b.onclick=()=>enter(h);$('.o-tags').append(b);h.b=b});
 light();paint()}
/* ===== رسم البيانات على الأشياء ===== */
const hx=n=>'#'+new T.Color(n).getHexString();
function put(m,w,h,f){m.map&&m.map.dispose();m.map=tex(w,h,f);m.needsUpdate=true}
function wrap(g,t,w){const a=t.split(' '),o=[''];a.forEach(x=>{const k=o[o.length-1],n=k?k+' '+x:x;if(k&&g.measureText(n).width>w&&o.length<2)o.push(x);else o[o.length-1]=n});return o}
const IM={};function img(u){if(!u||!/^data:image/.test(u))return null;if(IM[u])return IM[u].ok?IM[u]:null;const i=new Image;IM[u]=i;i.onload=()=>{i.ok=1;if(!E.dead){SIG='';paint();wake()}};i.src=u;return null}
let SIG='';
function paint(){const s=JSON.stringify([D,hour|0,PT]);if(s==SIG)return;SIG=s;
 BOX.forEach(b=>{const c=b.c,off=c.st=='off',bad=c.st=='bad';b.m.color.set(off?0x55505a:c.c).multiplyScalar(off?1:.92);
  put(b.fm,384,324,(g,w,h)=>{g.fillStyle=off?'#5a5560':hx(c.c);g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,.1)';g.fillRect(0,0,w,h*.2);g.fillStyle='#fbf6ea';g.beginPath();g.roundRect?g.roundRect(24,92,w-48,156,14):g.rect(24,92,w-48,156);g.fill();g.fillStyle=off?'#5a5560':hx(c.c);g.fillRect(24,104,8,132);
   g.fillStyle='#231418';g.textAlign='center';g.textBaseline='middle';g.direction='rtl';F(g,58);const L=wrap(g,c.n,w-84),z=Math.min(...L.map(t=>fit(g,t,w-84,58)));F(g,z);L.forEach((t,i)=>g.fillText(t,w/2+3,170+(i-(L.length-1)/2)*z*1.12));
   F(g,38,700);g.fillStyle='#fff';g.fillText(c.s,w/2,286);
   const I=img(c.logo);if(I){g.fillStyle='#fff';g.beginPath();g.arc(62,48,34,0,7);g.fill();g.save();g.beginPath();g.arc(62,48,30,0,7);g.clip();g.drawImage(I,32,18,60,60);g.restore()}else{F(g,30,700);g.textAlign='right';g.globalAlpha=.85;g.fillText(c.a,w-78,48);g.globalAlpha=1}
   if(I){F(g,28,700);g.textAlign='right';g.globalAlpha=.85;g.fillText(c.a,w-78,48);g.globalAlpha=1}});b.fm.color.set(0xffffff);
  b.led.material.emissive.set(bad?0xff2038:c.st=='slow'||c.st=='wait'?0xffa51f:off?0x222222:0x35ff8c);b.led.material.emissiveIntensity=off?0:1.5;b.pp.visible=!off&&c.v>0;b.pp.position.y=-.16+c.v*.36;b.fl.visible=!!c.need&&!off;b.z=c.need||bad?.2:0});
 SC.in.forEach((p,i)=>p.visible=i==13?D.need>0:i<Math.min(13,D.need));if(D.need>0){const k=Math.min(13,D.need);SC.in[13].position.y=.37+k*.024}
 SC.gd.forEach((p,i)=>p.visible=i<Math.round(12*D.got));
 put(SC.lt,640,392,(g,w,h)=>{const a=g.createLinearGradient(0,0,w,h);a.addColorStop(0,'#0f3f45');a.addColorStop(1,'#0a2027');g.fillStyle=a;g.fillRect(0,0,w,h);g.direction='rtl';g.textAlign='right';g.fillStyle='#9fd6cf';F(g,34,600);g.fillText('حركة شركاتك اليوم',w-34,62);g.fillStyle='#fff';F(g,132);g.textBaseline='alphabetic';g.fillText(D.today,w-34,186);F(g,30,600);g.fillStyle='#9fd6cf';g.textAlign='left';g.fillText(D.in,34,176);const v=D.week,m=Math.max(1,...v),bw=(w-68)/v.length;v.forEach((x,i)=>{const H=Math.max(6,x/m*140);g.fillStyle=i==v.length-1?'#ffc24d':'#2f8f86';g.fillRect(34+i*bw+6,h-30-H,bw-12,H)})});
 put(SC.cl,300,330,(g,w,h)=>{g.fillStyle='#fdf8ec';g.fillRect(0,0,w,h);g.fillStyle='#7d1230';g.fillRect(0,0,w,82);g.textAlign='center';g.direction='rtl';g.fillStyle='#fff';F(g,44);g.fillText(D.mon,w/2,57);g.fillStyle='#2a0f17';F(g,170);g.fillText(D.day,w/2,238);F(g,38,700);g.fillStyle=D.task?'#c01f3a':'#7a6a62';g.fillText(D.wd,w/2,300)});
 put(SC.bd,512,PT?400:500,(g,w,h)=>{g.fillStyle='#b98352';g.fillRect(0,0,w,h);for(let i=0;i<500;i++){g.fillStyle=i%2?'rgba(80,40,15,.16)':'rgba(255,225,180,.14)';g.fillRect(rnd()*w,rnd()*h,3,3)}const L=D.leads.slice(0,4),C=['#ffe27a','#ffb3a1','#a9e0c8','#b9d2ff'];g.direction='rtl';L.forEach((l,i)=>{const s=(PT?170:215),x=w-34-(i%2)*(w/2-10)-s,y=20+Math.floor(i/2)*(h/2-12);g.save();g.translate(x+s/2,y+s/2);g.rotate((i%2?1:-1)*.045);g.fillStyle='rgba(50,20,5,.3)';g.fillRect(-s/2+7,-s/2+9,s,s);g.fillStyle=C[i];g.fillRect(-s/2,-s/2,s,s);g.fillStyle='#c01f3a';g.beginPath();g.arc(0,-s/2+13,9,0,7);g.fill();g.fillStyle='#2a1a10';g.textAlign='center';F(g,PT?34:40);const q=wrap(g,l[0],s-24);q.forEach((t,j)=>{fit(g,t,s-20,PT?34:40);g.fillText(t,0,(j-(q.length-1)/2)*(PT?38:44)+(PT?4:2))});F(g,PT?26:30,700);g.fillStyle='#7d1230';g.fillText(l[1],0,s/2-18);g.restore()});if(!L.length){g.fillStyle='#fff3e0';g.textAlign='center';F(g,44);g.fillText('لا متابعات',w/2,h/2)}});
 put(SC.sky,PT?512:400,PT?400:520,skyP);if(SC.ck)SC.ck();
 const TG={money:['الخزنة',D.moneyT],tour:['الوارد',D.need?PT?D.need:D.needT:'لا شيء'],sup:['الدعم',D.supT],doc:['المستندات',''],task:['المهام',PT?D.task||'':D.taskT],leads:['المحتملون',D.leadT],cos:['','']};
 HOT.forEach(h=>{if(h.k=='co'){const c=BOX[h.i].c;h.b.setAttribute('aria-label',c.n+'، '+c.s);return}const t=TG[h.k];h.b.style.visibility=t[0]?'':'hidden';h.b.textContent='';if(!t[0])return;h.b.append(t[0]);if(t[1]){const e=document.createElement('b');e.textContent=t[1];h.b.append(e)}h.b.className=h.k=='tour'&&D.need||h.k=='sup'&&D.sup?'o-hot':''});
 const pn=$('.w-pane');pn.innerHTML=D.pane;R.shadowMap.needsUpdate=true}
function skyP(g,w,h){const K=hour<5||hour>=19.6?['#070d24','#1a2452','#4a3a6e']:hour<7?['#3b5a96','#e8909a','#ffd3a1']:hour<16?['#3f8fd0','#9fd0ec','#f7ead0']:hour<18.2?['#3a4f92','#e2705a','#ffc27a']:['#141c48','#5a3468','#d0675a'],a=g.createLinearGradient(0,0,0,h);K.forEach((c,i)=>a.addColorStop(i/2,c));g.fillStyle=a;g.fillRect(0,0,w,h);let s=9;const r=()=>(s=s*16807%2147483647)/2147483647;if(night>.7){g.fillStyle='#fff';for(let i=0;i<60;i++){g.globalAlpha=.3+r()*.6;g.fillRect(r()*w,r()*h*.55,2,2)}g.globalAlpha=1}
 const sx=w*Math.max(.12,Math.min(.88,1-(hour-5.5)/13.5));if(night<.95){g.fillStyle='rgba(255,238,190,.95)';g.beginPath();g.arc(sx,h*(.62-.42*Math.sin(Math.max(0,Math.min(1,(hour-5.5)/13.5))*Math.PI)),h*.05,0,7);g.fill()}else{g.fillStyle='#f4ecd0';g.beginPath();g.arc(w*.72,h*.2,h*.045,0,7);g.fill();g.fillStyle=K[0];g.beginPath();g.arc(w*.745,h*.185,h*.04,0,7);g.fill()}
 for(let L=0;L<2;L++){let x=-10;while(x<w){const bw=w*(.07+r()*.09),bh=h*((L?.12:.24)+r()*(L?.2:.22));g.fillStyle=L?(night>.5?'#130f2a':'#5a4a68'):(night>.5?'#241d48':'#a08a9c');g.fillRect(x,h-bh,bw,bh);if(night>.25){g.fillStyle='#ffd27a';for(let y=h-bh+9;y<h-6;y+=13)for(let q=x+6;q<x+bw-6;q+=11)if(r()>.55){g.globalAlpha=night*.9;g.fillRect(q,y,5,7)}g.globalAlpha=1}x+=bw+3}}}
function light(){const p=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Riyadh'}).split(':');hour=E.hour!=null?E.hour:+p[0]+p[1]/60;night=hour<6?1-Math.max(0,hour-5):hour<16.6?0:Math.min(1,(hour-16.6)/2.6);
 sun.position.set(-7,9.5,9);sun.target.position.set(.5,2,-1);sun.color.set(new T.Color('#fff0d6').lerp(new T.Color(hour<19.6?'#ff9c5e':'#8ea6ff'),Math.min(1,night*1.2)));sun.intensity=2.05-1.35*night;hemi.intensity=.72-.36*night;hemi.color.set(night>.6?0x8d90c8:0xfff0dd);lamp.intensity=.5+night*5.2;fill.position.set(2,7,6);fill.intensity=.5+night*.55;NIGHT.forEach(n=>n[0].emissiveIntensity=.12+night*n[1]);el.dataset.n=1}
/* ===== الكاميرا ===== */
let VW=0,VH=0,ax=0,tx=0,drag=null,last=performance.now(),seen=true,zo=null,cd=20;
const C0=new T.Vector3(),L0=new T.Vector3(),V=new T.Vector3(),B3=new T.Box3();
function size(){VW=el.clientWidth;VH=el.clientHeight;if(!VW||!VH)return;const p=VW<VH*1.02;R.setSize(VW,VH,false);cam.aspect=VW/VH;if(!G||p!=PT){SIG='';build()}
 const tp=$('.w-top'),t0=PT?tp.offsetTop+tp.offsetHeight+8:56,b0=PT?$('.w-ft').offsetHeight+14:0,uh=Math.max(120,VH-t0-b0),fh=FR.y1-FR.y0,tan=Math.tan(cam.fov*Math.PI/360);
 /* ارتفاع المشهد المطلوب بالوحدات بحيث تظهر الغرفة بين الشريطين */
 const H=Math.max(fh*VH/uh,FR.w/cam.aspect);cd=H/2/tan;const mid=(FR.y0+FR.y1)/2;cam.setViewOffset(VW,VH,0,-Math.round((t0-b0)/2),VW,VH);U={y:mid};wake()}
function frame(){const s=Math.sin(ax),d=cd+.4;C0.set(s*d*.9,U.y+d*.235,Math.cos(ax)*d*.95-.6);L0.set(0,U.y-.12,-.6);
 if(zo){const k=1-Math.pow(1-Math.min(1,(performance.now()-zo.t)/430),3);B3.setFromObject(zo.g).getCenter(V);L0.lerp(V,k);V.z+=5.2;V.y+=1;C0.lerp(V,k*.8);}
 cam.position.copy(C0);cam.lookAt(L0)}
function enter(h){if(zo)return;const f=()=>h.k=='tour'?o.tour():o.open(h.k,h.code);if(still||!seen)return f();zo={g:h.g,t:performance.now()};/* الفتح بالمؤقت لا بالرسم، فلا تضيع الضغطة إن وصل تحديث أو بطؤ الجهاز */setTimeout(()=>{zo=null;if(!E.dead&&el.isConnected)f()},430);wake()}
const ray=new T.Raycaster();function pick(e){const q=cv.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-q.left)/VW*2-1,1-(e.clientY-q.top)/VH*2),cam);let b=null,d=1e9;HOT.forEach(h=>{const r=ray.intersectObject(h.g,true)[0];if(r&&r.distance<d){d=r.distance;b=h}});return b}
let hov=null;
cv.onpointerdown=e=>{drag={x:e.clientX,m:0,a:tx};wake()};
cv.onpointermove=e=>{last=performance.now();if(e.pointerType=='mouse'&&!drag){const h=pick(e);if(h!==hov){hov=h;cv.style.cursor=h?'pointer':'';}tx=-((e.clientX-cv.getBoundingClientRect().left)/VW-.5)*.16}if(drag){const d=e.clientX-drag.x;drag.m=Math.max(drag.m,Math.abs(d));tx=Math.max(-.34,Math.min(.34,drag.a-d*.0022))}kick()};
cv.onpointerup=e=>{if(drag&&drag.m<8){const h=pick(e);if(h)enter(h)}drag=null};cv.onpointercancel=()=>drag=null;cv.onpointerleave=()=>{hov=null;if(!drag)tx=0;kick()};
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();if(E.dead)return;E.stop();o.fail()});
function draw(t,k){ax+=(tx-ax)*Math.min(1,k*1.4);frame();tick.forEach(f=>f(t));
 let mv=0;BOX.forEach((b,i)=>{const z=.06+b.z+(hov&&hov.g===b.q?.14:0),d=z-b.q.position.z;if(Math.abs(d)>.002){b.q.position.z+=d*k;mv=1}if(b.c.st=='bad')b.led.material.emissiveIntensity=1.6+Math.sin(t*6)*1.4});
 if(mv||SC.ph&&D.sup&&t%5<1.2)R.shadowMap.needsUpdate=true;R.render(S,cam);
 const tg=$('.o-tags');tg.style.opacity=zo?0:1;
 if(!zo)HOT.forEach(h=>{B3.setFromObject(h.g);const top=h.k=='money'||h.k=='task'&&!PT||h.k=='tour';V.set((B3.min.x+B3.max.x)/2,h.k=='leads'?B3.min.y-.02:h.k=='co'?(B3.min.y+B3.max.y)/2:top?B3.max.y+.18:B3.min.y,h.k=='co'||h.k=='leads'?B3.max.z:B3.max.z+(top?-.3:.05)).project(cam);const w=h.k=='co'?0:h.b.offsetWidth,H=h.b.offsetHeight||26,x=Math.max(6,Math.min(VW-w-6,(V.x+1)/2*VW-w/2)),y=(1-V.y)/2*VH-(top?H:0);h.b.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)'})}
let raf=0,t0=0,clock=3,slow=0,cnt=0;
const wake=()=>{last=performance.now();kick()};
function kick(){if(E.dead||raf||!VW||!G)return;if(still&&!zo){raf=requestAnimationFrame(()=>{raf=0;draw(3,1)});return}t0=performance.now();raf=requestAnimationFrame(loop)}
function loop(n){raf=0;if(E.dead||document.hidden||!seen||!el.isConnected||n-last>30000)return;const ms=n-t0,dt=Math.max(0,Math.min(.05,ms/1000));t0=n;clock+=dt;draw(clock,1-Math.pow(.015,dt));cnt++;if(ms>34)slow++;if(cnt>=50){if(slow>32&&pr>1){pr=Math.max(1,pr*.75);R.setPixelRatio(pr);R.setSize(VW,VH,false)}cnt=slow=0}raf=requestAnimationFrame(loop)}
const io=new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;if(seen)wake()});io.observe(el);
const vis=()=>{if(!document.hidden){light();paint();wake()}},tm=setInterval(()=>{if(!document.hidden&&el.isConnected){light();paint();if(!raf&&VW&&seen)draw(clock,1)}},300000);document.addEventListener('visibilitychange',vis);
E.stop=()=>{if(E.dead)return;E.dead=1;cancelAnimationFrame(raf);io.disconnect();ro.disconnect();clearInterval(tm);document.removeEventListener('visibilitychange',vis);wipe();R.dispose();try{R.forceContextLoss()}catch(x){}};
E.set=()=>{const N=o.data(),sg=a=>a.cos.map(c=>c.code).join(),same=sg(N)==sg(D);D=N;if(!same&&G){SIG='';build();size()}else if(G){BOX.forEach((b,i)=>b.c=D.cos[i]);light();paint()}wake()};
E.wake=wake;E.info=()=>({frame:R.info.render.frame,calls:R.info.render.calls,tri:R.info.render.triangles});
/* صور الأشياء لرأس الشاشات الداخلية: تُرسم مرة واحدة وتبقى في الذاكرة */
E.pics=()=>{if(!G||OF.pic.done||zo)return;OF.pic.done=1;const rt=360,tg=[];HOT.forEach(h=>{if(h.k!='co')tg.push(h)});const bg=S.background,vis=[];S.background=null;G.children.forEach(c=>vis.push([c,c.visible]));const q=new T.WebGLRenderer({antialias:true,alpha:true});q.setSize(rt,rt);q.outputEncoding=T.sRGBEncoding;q.toneMapping=T.ACESFilmicToneMapping;q.toneMappingExposure=1.35;const c2=new T.PerspectiveCamera(24,1,.1,60),env=S.environment;S.environment=null;const hi=hemi.intensity,si=sun.intensity,hc=hemi.color.clone(),sc=sun.color.clone();hemi.color.set(0xfff4e6);sun.color.set(0xfff1dc);hemi.intensity=1.5;sun.intensity=2.4;sun.castShadow=false;
 tg.forEach(h=>{G.children.forEach(c=>c.visible=c===h.g);const b=new T.Box3().setFromObject(h.g),c=b.getCenter(new T.Vector3()),r=b.getSize(new T.Vector3()).length()/2;c2.position.set(c.x+r*1.3,c.y+r*1.9,c.z+r*4.6);c2.lookAt(c);q.render(S,c2);OF.pic[h.k]=q.domElement.toDataURL('image/webp',.86)});
 vis.forEach(a=>a[0].visible=a[1]);S.background=bg;S.environment=env;hemi.intensity=hi;sun.intensity=si;hemi.color.copy(hc);sun.color.copy(sc);sun.castShadow=true;q.dispose();try{q.forceContextLoss()}catch(x){}wake()};
E.shot=h=>{if(h!=null)E.hour=h;light();SIG='';paint();size();BOX.forEach(b=>b.q.position.z=.06+b.z);R.shadowMap.needsUpdate=true;for(let i=0;i<3;i++)draw(3,1);cancelAnimationFrame(raf);raf=0;last=-1e9};
const ro=new ResizeObserver(size);ro.observe(el);$('.w-wait').remove();if(el.isConnected)size()}
})();
