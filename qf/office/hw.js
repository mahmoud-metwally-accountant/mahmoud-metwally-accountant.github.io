/* ===== مكتبي – العوالم الثلاثة: المدينة، الجزر، الأهرامات =====
   بيتحمّل بعد بيانات اللوحة، وبيرسم العالم المختار بس. لو الجهاز ما بيدعمش الرسم بينادي o.fail واللوحة ترجع للحي العادي.
   بيقف عن الرسم لما المشهد يبعد عن الشاشة أو بعد نص دقيقة من غير لمس، وبيخفّف نفسه لو الجهاز بطيء. */
(function(){
if(window.HW)return;
var LIB=window.HW_LIB||'https://mahmoud-metwally-accountant.github.io/qf/office/three.min.js',FN={city:'Alexandria:wght@500;700;800',isles:'Baloo+Bhaijaan+2:wght@500;700;800',nile:'El+Messiri:wght@500;600;700'},ldg=null;
function lib(){return ldg||(ldg=new Promise(function(ok,no){if(window.THREE)return ok();var s=document.createElement('script'),t=setTimeout(function(){no('t')},25000);s.src=LIB;s.onload=function(){clearTimeout(t);window.THREE?ok():no('x')};s.onerror=function(){clearTimeout(t);ldg=null;no('n')};document.head.appendChild(s)}))}
function font(w){var i='hwF-'+w;if(window.HW_FONTS===0||document.getElementById(i))return;var l=document.createElement('link');l.id=i;l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+FN[w]+'&display=swap';document.head.appendChild(l)}
/* o: {w,l,data(),open(code),lens(l),fail()} ؛ data: {cos:[{code,n,k,c,st,need,v:{day,gain,pulse,hand},cr,p,s:{…}}],fig:{…}} */
window.HW={make:function(o){
 var el=document.createElement('section');el.className='hwS';el.dataset.w=o.w;
 el.innerHTML='<div class="w-sky"></div><canvas aria-label="مشهد لشركاتك، اسحبه لتديره واضغط على أي شركة لفتحها"></canvas><div class="w-tags"></div><div class="w-top"></div><div class="w-ft"><div class="w-pane" aria-live="polite"></div><div class="w-lens" role="group" aria-label="ما الذي تريد أن تراه">'+[['day','اليوم'],['gain','الربح'],['pulse','الحالة'],['hand','التسليم']].map(function(x){return'<button type="button" data-l="'+x[0]+'">'+x[1]+'</button>'}).join('')+'</div></div><p class="w-wait">يُجهَّز المشهد…</p>';
 var E={el:el,ready:0,dead:0,set:function(){},stop:function(){E.dead=1}};
 E.top=function(h){el.querySelector('.w-top').innerHTML=h};
 font(o.w);lib().then(function(){if(!E.dead)try{run(el,o,E);E.ready=1}catch(x){E.stop();E.err=String(x&&x.stack||x);o.fail()}}).catch(function(x){E.err=String(x);if(!E.dead){E.stop();o.fail()}});
 return E}};
function run(el,o,E){
const T=window.THREE,$=s=>el.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches,W=o.w,cv=$('canvas'),NIGHT=[];
let L=o.l||'day',D=o.data(),COS=D.cos.slice(0,16),night=0,hour=12;
T.ColorManagement.legacyMode=false;const R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'low-power'});
let pr=Math.min(devicePixelRatio||1,innerWidth<=820?1.75:2);R.setPixelRatio(pr);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.25;
const S=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.1,200),hemi=new T.HemisphereLight(0xffffff,0x445566,1.3),sun=new T.DirectionalLight(0xffffff,2);
sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:60});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;S.add(hemi,sun);
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const mat=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.8,metalness:.02},o));
const mesh=(g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;return o};
const box=(w,h,d,m,x,y,z)=>mesh(new T.BoxGeometry(w,h,d),m,x,y,z);
const cyl=(a,b,h,n,m,x,y,z)=>mesh(new T.CylinderGeometry(a,b,h,n),m,x,y,z);
const glow=(c,r)=>{const o=new T.Mesh(new T.SphereGeometry(r,16,12),new T.MeshBasicMaterial({color:c}));return o};
/* نوافذ المباني */
function windows(warm){const c=document.createElement('canvas'),e=document.createElement('canvas');c.width=c.height=e.width=e.height=128;const a=c.getContext('2d'),b=e.getContext('2d');a.fillStyle='#fff';a.fillRect(0,0,128,128);b.fillStyle='#000';b.fillRect(0,0,128,128);
 for(let y=0;y<4;y++)for(let x=0;x<4;x++){const lit=rnd()>.3;a.fillStyle='#8fa6bd';a.fillRect(x*32+7,y*32+7,18,19);a.fillStyle='rgba(255,255,255,.55)';a.fillRect(x*32+7,y*32+7,18,5);b.fillStyle=lit?warm:'#0a0d14';b.fillRect(x*32+7,y*32+7,18,19)}
 return[c,e].map((q,i)=>{const t=new T.CanvasTexture(q);t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding;t.anisotropy=4;return t})}
function tower(w,d,col){const[a,b]=windows('#ffd58a'),side=mat(col,{map:a,emissiveMap:b,emissive:0xffffff,emissiveIntensity:0,roughness:.5}),top=mat(col),g=new T.BoxGeometry(w,1,d);g.translate(0,.5,0);const m=mesh(g,[side,side,top,top,side,side]);m.userData={side,a,b,fit(h){m.scale.y=h;a.repeat.set(1,h/1.7);b.repeat.set(1,h/1.7)}};return m}
/* مواد تضيء ليلًا */
function crane(){const g=new T.Group(),y=mat(0xffb21c),j=new T.Group();g.add(box(.1,5.4,.1,y,0,2.7,0));j.add(box(3,.08,.08,y,-.8,0,0),box(.4,.28,.2,mat(0x555b66),.6,-.12,0),box(.02,1.1,.02,mat(0x333333),-1.8,-.55,0),box(.4,.12,.3,mat(0xd9dde3),-1.8,-1.1,0));j.position.y=5.3;g.add(j);g.userData.j=j;return g}
const ghost=(w,h,d)=>{const e=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(w,1,d)),new T.LineBasicMaterial({color:0xffd27a,transparent:true,opacity:.9}));e.userData.h=h;return e};
const value=c=>c.v[L];
/* الأشجار والنخيل والسحب: نسخ متكررة برسمة واحدة، عشان الجوال ما يتعبش */
const M4=()=>new T.Matrix4(),place=(x,y,z,s,q)=>M4().compose(new T.Vector3(x,y,z),q||new T.Quaternion(),new T.Vector3(s,s,s));
function many(g,m,L,sh){const o=new T.InstancedMesh(g,m,L.length);L.forEach((x,i)=>o.setMatrixAt(i,x));o.castShadow=sh!==0;o.receiveShadow=true;o.frustumCulled=false;return o}
function grove(L){const g=new T.Group();g.add(many(new T.CylinderGeometry(.05,.07,.35,6).translate(0,.17,0),mat(0x6b4a32),L.map(p=>place(p[0],0,p[1],p[2]))),many(new T.IcosahedronGeometry(.28,1).translate(0,.52,0),mat(0x3f8f4e,{flatShading:true}),L.map(p=>place(p[0],0,p[1],p[2]))));return g}
function palms(L){const g=new T.Group(),F=[];L.forEach(p=>{for(let i=0;i<7;i++){const q=new T.Quaternion().setFromEuler(new T.Euler(Math.sin(i*.9)*1.9,0,-Math.cos(i*.9)*1.9));F.push(place(p[0]+Math.cos(i*.9)*.3*p[2],1.05*p[2],p[1]+Math.sin(i*.9)*.3*p[2],p[2],q))}});g.add(many(new T.CylinderGeometry(.035,.07,1.1,6).translate(0,.55,0),mat(0x7a5232),L.map(p=>place(p[0],0,p[1],p[2]))),many(new T.ConeGeometry(.09,.75,3),mat(0x3d7a3a,{side:T.DoubleSide,flatShading:true}),F));return g}
/* أماكن الشركات: واحدة في الوسط، وثمانٍ حولها، والباقي حلقة خارجية */
function spots(n,k){const o=[[0,.2]],a=Math.min(8,n-1),b=n-1-a;for(let i=0;i<a;i++){const t=.4+i/a*6.283,r=3.78;o.push([Math.sin(t)*r*k,Math.cos(t)*r*k])}for(let i=0;i<b;i++){const t=.2+i/b*6.283;o.push([Math.sin(t)*7.1*k,Math.cos(t)*7.1*k])}return o}

/* ===== العالم الأول: المدينة ===== */
function city(){const g=new T.Group(),tick=[],o=[];
 g.add(cyl(8.2,8.2,.5,72,mat(0x9db89a),0,-.27,0));
 g.add(cyl(10.2,10.2,.3,80,mat(0x1fa3b8,{roughness:.2,metalness:.15}),0,-.62,0),cyl(10.2,9.2,1,80,mat(0x0e6a80),0,-1.25,0));
 const road=mat(0x55616b),lane=mat(0xf4e7c3,{emissive:0xffe2a0,emissiveIntensity:0});NIGHT.push([lane,.9]);
 [1.95,5.6].forEach(r=>{const q=mesh(new T.RingGeometry(r-.27,r+.27,80),road,0,.01,0);q.rotation.x=-Math.PI/2;q.castShadow=false;g.add(q);const l=mesh(new T.RingGeometry(r-.012,r+.012,80),lane,0,.018,0);l.rotation.x=-Math.PI/2;l.castShadow=false;g.add(l)});
 for(let i=0;i<4;i++){const q=box(.42,.02,6,road,0,.005,0);q.rotation.y=i*Math.PI/4+.39;q.position.set(Math.sin(q.rotation.y)*4.6,.005,Math.cos(q.rotation.y)*4.6);q.castShadow=false;g.add(q)}
 const G=[],n=COS.length,out=n>9,PL=[0xdfe5e8,0xcfd9de,0xe9dfd2,0xbccbd3].map(c=>{const[a,b]=windows('#ffd58a'),m=mat(c,{map:a,emissiveMap:b,emissive:0xffffff,emissiveIntensity:0,roughness:.5});NIGHT.push([m,.7]);return[m,mat(c)]});
 for(let i=0;i<46;i++){const a=i/46*6.283,r=out?7.95:6.35+rnd()*1.25,h=.35+rnd()*(out?.4:1.15);if(i%5==4||out&&i%2){G.push([Math.cos(a)*r,Math.sin(a)*r,1]);continue}const q=new T.BoxGeometry(.5+rnd()*.3,h,.5+rnd()*.3),u=q.attributes.uv;for(let j=0;j<u.count;j++)u.setY(j,u.getY(j)*h/1.7);const m=PL[i%4],b=mesh(q,[m[0],m[0],m[1],m[1],m[0],m[0]],Math.cos(a)*r,h/2,Math.sin(a)*r);b.rotation.y=-a;g.add(b)}
 for(let i=0;i<26;i++){const a=i/26*6.283+.1;G.push([Math.cos(a)*2.55,Math.sin(a)*2.55,.62],[Math.cos(a+.1)*5,Math.sin(a+.1)*5,.6])}
 g.add(grove(G));const SPOT=spots(n,1);
 for(let i=0;i<14;i++){const big=i%2,r=(big?5.6:1.95)+(i%4<2?.12:-.12),q=new T.Group(),hl=glow(0xfff2c4,.035),tl=glow(0xff4a3d,.03);q.add(box(.3,.1,.15,mat([0xe6472f,0xf5f5f5,0xf3b41b,0x2f6fd0][i%4]),0,.1,0),box(.15,.08,.13,mat(0x22303a),0,.18,0));hl.position.set(.16,.1,0);tl.position.set(-.16,.1,0);q.add(hl,tl);g.add(q);const d=i%4<2?1:-1,ph=i*1.7;tick.push(t=>{const a=ph+d*t*(big?.13:.3);q.position.set(Math.cos(a)*r,0,Math.sin(a)*r);q.rotation.y=-a-d*Math.PI/2})}
 const boat=new T.Group();boat.add(box(.8,.16,.3,mat(0xffffff),0,.08,0),box(.3,.2,.2,mat(0xe6472f),-.1,.25,0));g.add(boat);tick.push(t=>{const a=1+t*.05;boat.position.set(Math.cos(a)*9.2,-.47,Math.sin(a)*9.2);boat.rotation.y=-a-Math.PI/2});
 COS.forEach((c,i)=>{const q=new T.Group(),b=tower(1.45,1.45,c.c),up=tower(.95,.95,c.c),pod=box(2,.28,2,mat(0xf0ece4),0,.14,0),gold=box(1.53,1,1.53,mat(0xf5b82e,{metalness:.5,roughness:.3})),roof=new T.Group(),bc=glow(0xff2d46,.2),halo=glow(0xff2d46,.2),gh=ghost(1.5,4,1.5),cr=crane();
  roof.add(box(1.5,.08,1.5,mat(0xf6f3ec),0,.04,0),cyl(.02,.03,.9,5,mat(0xdddddd),.3,1.3,.3));halo.material.transparent=true;halo.material.opacity=.3;
  up.position.y=0;q.add(pod,b,up,gold,roof,bc,halo,gh,cr);cr.position.set(1.15,0,.9);q.position.set(SPOT[i][0],0,SPOT[i][1]);q.rotation.y=(i%3-1)*.12;g.add(q);
  o.push({c,q,top:0,set(v,cost,pr,t){const H=(.5+v*3.2)*(L=='hand'?pr:1),h1=H*.72;b.userData.fit(h1);up.userData.fit(H-h1);b.position.y=.28;up.position.y=.28+h1;roof.position.y=.28+H;roof.children[0].scale.set(.66,1,.66);roof.children[1].position.y=.45;
    gold.visible=cost>.01;gold.scale.y=Math.max(.01,H*cost);gold.position.y=.28+H*cost/2;const work=L=='hand'&&c.p<6;gh.visible=cr.visible=work;if(work){const F=.5+v*3.2;gh.scale.y=F-H;gh.position.y=.28+H+(F-H)/2;cr.userData.j.rotation.y=Math.sin(t*.4+i)*.9}
    const bad=c.st=='bad',off=c.st=='off',sl=c.st=='slow'&&L=='pulse';bc.visible=halo.visible=bad||sl;bc.position.y=halo.position.y=.28+H+1;bc.material.color.set(sl?0xffb020:0xff2d46);halo.material.color.copy(bc.material.color);halo.scale.setScalar(1.4+Math.sin(t*4)*.5+.5);
    [b,up].forEach(m=>{m.userData.side.color.set(bad||off?0x6b7480:c.c);m.userData.side.emissiveIntensity=bad||off?0:night*1.1+.02});this.top=.28+H+(bc.visible?1.3:.55)}})});
 return{g,o,tick,sky:[[0,'#2b93bf','#a9dcea','#d9f0ee'],[1,'#27417f','#d65a6e','#ffb37d'],[2,'#0a1838','#2b2f6b','#8a4a78']],lift:0,el:.66}}

/* ===== العالم الثاني: الجزر الطائرة ===== */
function isles(){const g=new T.Group(),tick=[],o=[],white=mat(0xffffff,{roughness:1,flatShading:true,transparent:true,opacity:.96});
 const cloud=(x,y,z,s,m=white)=>{const q=new T.Group();[[0,0,0,.7],[.7,-.08,.1,.5],[-.7,-.1,0,.52],[.25,.28,-.15,.48],[-.3,.2,.2,.4]].forEach(a=>{const b=mesh(new T.IcosahedronGeometry(a[3],2),m,a[0],a[1],a[2]);b.castShadow=false;b.scale.y=.72;q.add(b)});q.position.set(x,y,z);q.scale.setScalar(s);return q};
 {const C=[];for(let i=0;i<34;i++){const a=i*2.4,r=3+i*.32,s=1.2+rnd()*1.5,y=-3.6-rnd()*1.2;[[0,0,0,.7],[.7,-.08,.1,.5],[-.7,-.1,0,.52],[.25,.28,-.15,.48],[-.3,.2,.2,.4]].forEach(b=>C.push(M4().compose(new T.Vector3(Math.cos(a)*r+b[0]*s,y+b[1]*s,Math.sin(a)*r+b[2]*s),new T.Quaternion(),new T.Vector3(b[3]*s,b[3]*s*.72,b[3]*s))))}const f=many(new T.IcosahedronGeometry(1,2),white,C,0);g.add(f);tick.push(t=>f.rotation.y=-t*.008)}
 const SPOT=spots(COS.length,1);
 const build={
  school(q,c){const w=mat(0xfff4e0),r=mat(c);q.add(box(1.5,.6,.7,w,0,.3,0),box(.5,.95,.75,w,0,.47,.02));const f=mesh(new T.ConeGeometry(.42,.4,4),r,0,1.15,.02);f.rotation.y=.785;q.add(f,box(.55,.1,.8,r,-.5,.64,0),box(.55,.1,.8,r,.5,.64,0),box(.18,.3,.04,mat(0x7a4a2b),0,.15,.4));for(const x of[-.55,-.32,.32,.55])q.add(lampBox(.13,.18,.04,x,.34,.36));q.add(cyl(.015,.015,1.2,5,mat(0xeeeeee),.85,.6,.3),box(.36,.2,.02,r,1.03,1.08,.3))},
  food(q,c){q.add(box(1.2,.55,.6,mat(0xfff1dc),0,.27,0),lampBox(.9,.22,.04,0,.36,.3));for(let i=0;i<6;i++){const b=box(.22,.05,.5,mat(i%2?0xffffff:c),-.55+i*.22,.72,.32);b.rotation.x=.45;q.add(b)}q.add(cyl(.26,.2,.34,16,mat(0xd9492f),.2,1,-.05));const s=cyl(.02,.02,.5,6,mat(0xffffff),.27,1.3,-.05);s.rotation.z=-.25;q.add(s);[-.4,.45].forEach(x=>q.add(cyl(.16,.16,.04,16,mat(c),x,.24,.85),cyl(.02,.02,.24,6,mat(0x8a5a35),x,.12,.85)))},
  plane(q,c){const p=new T.Group(),w=mat(0xffffff,{roughness:.35}),k=mat(c);const b=mesh(new T.CapsuleGeometry(.14,.8,6,14),w);b.rotation.z=Math.PI/2;p.add(b,box(.26,.03,1.35,k,0,0,0),box(.14,.03,.5,k,-.5,.05,0),box(.2,.3,.03,k,-.52,.2,0));q.add(box(.4,.9,.4,mat(0xf3ead9),-.5,.45,-.3),lampBox(.58,.22,.58,-.5,1,-.3),box(1.7,.02,.34,mat(0x4a5560),0,.02,.4));for(let i=0;i<5;i++)q.add(box(.16,.022,.04,mat(0xffffff),-.6+i*.3,.024,.4));q.add(p);tick.push(t=>{const a=t*.55;p.position.set(Math.cos(a)*1.5,1.5+Math.sin(t)*.12,Math.sin(a)*1.5);p.rotation.set(.32,-a-Math.PI/2,0)})},
  work(q,c){[[-.45,.18,0,0x2f7fd0],[.25,.18,.05,0xe0672f],[-.1,.52,0,c]].forEach(a=>q.add(box(.75,.33,.36,mat(a[3]),a[0],a[1],a[2])));const k=crane();k.scale.setScalar(.36);k.position.set(.85,0,-.3);q.add(k);tick.push(t=>k.userData.j.rotation.y=Math.sin(t*.5)*1.1);q.add(lampBox(.3,.3,.3,-.85,.15,.45))},
  club(q,c){q.add(box(1.7,.04,1.05,mat(0x43a85a),0,.02,0));const w=mat(0xffffff);q.add(box(.02,.05,1.05,w,0,.022,0));const r=mesh(new T.TorusGeometry(.2,.012,6,28),w,0,.05,0);r.rotation.x=Math.PI/2;q.add(r);[-.82,.82].forEach(x=>q.add(box(.03,.34,.03,w,x,.17,-.22),box(.03,.34,.03,w,x,.17,.22),box(.03,.03,.47,w,x,.34,0)));for(let i=0;i<3;i++)q.add(box(1.5,.12,.18,mat(i%2?0xffffff:c),0,.1+i*.14,-.68-i*.16));const b=mesh(new T.IcosahedronGeometry(.1,1),w);q.add(b);tick.push(t=>{b.position.set(Math.sin(t*.9)*.6,.12+Math.abs(Math.sin(t*2.7))*.45,Math.cos(t*.6)*.2)})},
  care(q,c){const d=mesh(new T.SphereGeometry(.5,24,14,0,6.3,0,1.57),mat(c,{metalness:.3,roughness:.35}),0,.5,0);q.add(box(1.05,.5,1.05,mat(0xfff4e0),0,.25,0),d,lampBox(.2,.3,.04,0,.17,.53));const s=new T.Shape();s.moveTo(0,-.22);s.bezierCurveTo(-.42,.08,-.2,.36,0,.14);s.bezierCurveTo(.2,.36,.42,.08,0,-.22);const h=mesh(new T.ExtrudeGeometry(s,{depth:.08,bevelSize:.02,bevelThickness:.02}),mat(0xe8405a),0,1.45,0);q.add(h);tick.push(t=>{h.rotation.y=t;h.position.y=1.45+Math.sin(t*2)*.06})},
  blood(q,c){const w=mat(0xffffff,{roughness:.4}),k=mat(c);q.add(box(1.35,.62,.7,mat(0xfbf3f1),0,.31,0),box(.55,1,.55,w,.1,.5,-.1),box(.3,.09,.03,k,.1,.8,.19),box(.09,.3,.03,k,.1,.8,.19),lampBox(.2,.26,.04,-.42,.3,.35),lampBox(.2,.26,.04,.52,.3,.35));const p=[];for(let i=0;i<=16;i++){const a=i/16*Math.PI;p.push(new T.Vector2(Math.sin(a)*.24*(i<9?1:1-(i-8)*.045),-Math.cos(a)*.24+(i>8?(i-8)*.03:0)))}const d=mesh(new T.LatheGeometry(p,20),mat(0xd21f3c,{roughness:.15,metalness:.1}),.1,1.45,-.1);q.add(d);tick.push(t=>d.position.y=1.45+Math.sin(t*2)*.07)},
  other(q,c){q.add(box(1.1,.6,.75,mat(0xfff1dc),0,.3,0),box(.6,1.05,.6,mat(c),.2,.52,-.05),lampBox(.4,.2,.04,.2,.75,.26),lampBox(.2,.26,.04,-.32,.3,.38))}};
 function lampBox(w,h,d,x,y,z){const m=mat(0x9fc8da,{emissive:0xffcf7a,emissiveIntensity:0});NIGHT.push([m,1.5]);return box(w,h,d,m,x,y,z)}
 COS.forEach((c,i)=>{const q=new T.Group(),land=new T.Group(),rk=mat(0x9a6f52,{flatShading:true}),gr=mat(0x72bf55,{flatShading:true}),up=new T.Group(),rocks=new T.Group();
  const top=cyl(1.42,1.3,.26,11,gr,0,-.13,0),r1=cyl(1.3,.75,.8,9,rk,0,-.66,0),r2=cyl(.75,.08,1.05,7,rk,0,-1.58,0);land.add(top,r1,r2,grove([0,1,2,3,4].map(j=>[Math.cos(j*1.26+i)*1.12,Math.sin(j*1.26+i)*1.12,.55+rnd()*.35])));
  (build[c.k]||build.other)(up,c.c);up.scale.setScalar(.95);
  const st=mat(0x59636e,{flatShading:true,roughness:1}),rain=cloud(0,2.3,0,.95,st),drops=[];for(let j=0;j<16;j++){const d=box(.018,.2,.018,new T.MeshBasicMaterial({color:0x9ed0ee}),(rnd()-.5)*1.7,0,(rnd()-.5)*1.1);d.castShadow=false;d.userData.o=rnd();drops.push(d);rain.add(d)}
  const coins=new T.Group();for(let j=0;j<12;j++)coins.add(cyl(.27,.27,.085,20,mat(0xf7bd2b,{metalness:.6,roughness:.28}),.95,.05+j*.1,.62));
  const gh=ghost(1.9,1,1.4),cr=crane();cr.scale.setScalar(.42);cr.position.set(-1,0,-.5);
  q.add(land,up,rain,coins,gh,cr);q.position.set(SPOT[i][0]*1.14,0,SPOT[i][1]*1.14);q.rotation.y=(i%3-1)*.35;g.add(q);
  o.push({c,q,top:0,set(v,cost,pr,t){const y=-2+v*3.1+Math.sin(t*.8+i*1.3)*.1;q.position.y=y;const bad=c.st=='bad',off=c.st=='off',work=L=='hand'&&c.p<6;rain.visible=bad||(L=='pulse'&&c.st=='slow');drops.forEach(d=>{d.visible=bad;d.position.y=-.4-((t*1.6+d.userData.o*2)%2)});gr.color.set(bad||off?0x9aa394:0x72bf55);coins.visible=L=='gain';coins.children.forEach((k,j)=>k.visible=j<Math.round(c.v.gain*12));up.scale.set(.95,.95*(work?Math.max(.12,pr):1),.95);gh.visible=cr.visible=work;if(work){gh.scale.y=1.3;gh.position.y=.65;cr.userData.j.rotation.y=Math.sin(t*.5)*1}this.top=y+(rain.visible?3.1:1.95)}})});
 const birds=[];for(let i=0;i<5;i++){const b=new T.Group(),w=mat(0xffffff,{side:T.DoubleSide}),l=box(.26,.015,.1,w,.13,0,0),r=box(.26,.015,.1,w,-.13,0,0);const L1=new T.Group(),R1=new T.Group();L1.add(l);R1.add(r);b.add(L1,R1);g.add(b);tick.push(t=>{const a=t*.22+i*.12;b.position.set(Math.cos(a)*(6+i*.2),2.6+i*.18,Math.sin(a)*(6+i*.2));b.rotation.y=-a;L1.rotation.z=Math.sin(t*7+i)*.55;R1.rotation.z=-L1.rotation.z})}
 return{g,o,tick,sky:[[0,'#1f9fd0','#8fd9ea','#fdf3d8'],[1,'#3d5aa8','#f08a86','#ffd9a0'],[2,'#06263c','#0f4a63','#2b8088']],lift:-.6,el:.5}}

/* ===== العالم الثالث: الأهرامات والنيل ===== */
function nile(){const g=new T.Group(),tick=[],o=[],sand=mat(0xe2b271),gold=()=>mat(0xffc845,{metalness:.75,roughness:.22,emissive:0xffa21a,emissiveIntensity:.35});
 g.add(cyl(8.4,8.4,.5,80,sand,0,-.27,0),cyl(8.4,7.2,1.5,80,mat(0x8f4b34,{flatShading:true}),0,-1.25,0));
 const s=new T.Shape(),pts=[];for(let i=0;i<=30;i++){const x=-8.6+i*.575;pts.push([x,2.15+Math.sin(x*.55)*.75])}pts.forEach((p,i)=>i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]));pts.slice().reverse().forEach(p=>s.lineTo(p[0],p[1]-1.05));
 const flat=(shape,m,y)=>{const q=mesh(new T.ShapeGeometry(shape,20),m,0,y,0);q.rotation.x=Math.PI/2;q.castShadow=false;m.side=T.DoubleSide;return q};
 const water=mat(0x25a5b5,{roughness:.15,metalness:.1,emissive:0x0d5d6b,emissiveIntensity:.5});
 /* النهر يمر بين الصفين */
 const RZ=p=>2.15+Math.sin(p*.55)*.75-.52;
 const clipR=8.25,inside=pts.filter(p=>Math.hypot(p[0],p[1])<clipR),inn=new T.Shape();inside.forEach((p,i)=>i?inn.lineTo(p[0],p[1]):inn.moveTo(p[0],p[1]));inside.slice().reverse().forEach(p=>inn.lineTo(p[0],p[1]-1.05));
 const bank=new T.Shape();inside.forEach((p,i)=>i?bank.lineTo(p[0],p[1]+.28):bank.moveTo(p[0],p[1]+.28));inside.slice().reverse().forEach(p=>bank.lineTo(p[0],p[1]-1.33));
 g.add(flat(bank,mat(0x6f9a45),.004),flat(inn,water,.014));
 g.add(palms(inside.map((p,i)=>i%2?[p[0],p[1]+.32,.75+rnd()*.35]:[p[0]+.2,p[1]-1.38,.7+rnd()*.35])));
 for(let i=0;i<3;i++){const b=new T.Group(),hull=mesh(new T.SphereGeometry(.34,14,8,0,6.3,1.57,1.57),mat(0x7a3b1f)),sh=new T.Shape();hull.scale.set(1.25,.55,.45);sh.moveTo(0,0);sh.quadraticCurveTo(.55,.5,.08,1.25);sh.lineTo(0,0);const sail=mesh(new T.ShapeGeometry(sh),mat(0xfff6e2,{side:T.DoubleSide}),.02,.12,0);b.add(hull,sail,cyl(.012,.012,1.2,5,mat(0x5a2f1a),0,.6,0));g.add(b);tick.push(t=>{const x=((t*.22+i*4.6)%13.4)-6.7;b.position.set(x,.16,RZ(x));b.rotation.y=-Math.cos(x*.55)*.4;b.rotation.x=Math.sin(t*1.3+i)*.05})}
 const SP=[[0,-1.5],[3.7,-1.1],[-3.7,-1.3],[-2.1,-4.8],[2.1,-4.9],[2.2,5],[-2.2,4.8],[6.2,-3.3],[-6.1,-3.5],[0,-7.4],[5.3,5.2],[-5.3,4.9],[4.4,-7.2],[-4.4,-7.2],[7.6,-.4],[-7.6,-.6]];
 for(let i=0;i<30;i++){const a=i*.21+.2,r=7.3+rnd()*.7,h=.18+rnd()*.35;if(Math.abs(Math.sin(a)*r-1.6)<1.7)continue;const l=mat(0xffdf9a,{emissive:0xffb347,emissiveIntensity:0});NIGHT.push([l,1.8]);const x=Math.cos(a)*r,z=Math.sin(a)*r;if(SP.slice(0,COS.length).some(p=>Math.hypot(p[0]-x,p[1]-z)<1.7))continue;g.add(box(.4,h,.4,mat(0xc98f58),x,h/2,z));const w=box(.09,.1,.42,l,x,h*.55,z);g.add(w)}
 COS.forEach((c,i)=>{const q=new T.Group(),N=10,base=mat(0xe9bd7c),alt=mat(0xd9a765),cop=mat(0xb0472f),ly=[];for(let j=0;j<N;j++){const w=2.7*(1-j/N)+.12,b=box(w,.2,w,j%2?alt:base,0,.1+j*.2,0);ly.push(b);q.add(b)}
  const cap=mesh(new T.ConeGeometry(.32,.42,4),gold(),0,N*.2+.2,0);cap.rotation.y=.785;q.add(cap);const band=box(2.82,.08,2.82,mat(c.c),0,.04,0);q.add(band);
  const bm=new T.MeshBasicMaterial({color:0xffd477,transparent:true,opacity:.2,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending}),beam=new T.Mesh(new T.CylinderGeometry(.5,.07,6,20,1,true),bm);beam.position.y=N*.2+3.3;q.add(beam);
  const door=mat(0x3a1a10,{emissive:0xffa033,emissiveIntensity:0});NIGHT.push([door,2]);q.add(box(.24,.3,.06,door,0,.15,1.42));
  const gh=new T.LineSegments(new T.EdgesGeometry(new T.ConeGeometry(1.95,2.2,4)),new T.LineBasicMaterial({color:0xffe0a0}));gh.rotation.y=.785;gh.position.y=1.1;q.add(gh);
  q.position.set(SP[i][0],0,SP[i][1]);g.add(q);
  o.push({c,q,top:0,set(v,cost,pr,t){const k=.42+v*.7;q.scale.set(k*.95,k*1.15,k*.95);const bad=c.st=='bad',off=c.st=='off',work=L=='hand'&&c.p<6,sh=work?Math.round(N*pr):N;ly.forEach((b,j)=>{b.visible=j<sh;b.material=bad||off?greyA:j<Math.round(N*cost)?cop:j%2?alt:base});cap.visible=!work;cap.material.color.set(bad?0x7b1020:off?0x8a7a6c:0xffc845);cap.material.emissive.set(bad?0xff1030:c.st=='slow'&&L=='pulse'?0xff6a00:0xffa21a);cap.material.emissiveIntensity=off?0:bad?.8+Math.sin(t*5)*.8:.25+night*.9;beam.visible=!work&&!off;bm.color.set(bad?0xff2b45:c.st=='slow'&&L=='pulse'?0xff8a1f:0xffd477);bm.opacity=(bad?.32:.05+.17*night)*(.85+.15*Math.sin(t*2+i));gh.visible=work;this.top=(N*.2+.75)*k*1.15}})});
 return{g,o,tick,sky:[[0,'#3f9cc4','#f3d9a4','#f6c987'],[1,'#4a1030','#c4472f','#f7a94a'],[2,'#1c0612','#4d0f24','#8e2d2a']],lift:.1,el:.56}}
const greyA=mat(0x75665c);

const SKY=$('.w-sky'),lerpC=(a,b,k)=>'#'+new T.Color(a).lerp(new T.Color(b),k).getHexString();
let cur=null,live=[],tags=[];
function build(){if(cur){S.remove(cur.g);wipe(cur.g)}NIGHT.length=0;seed=7;cur={city,isles,nile}[W]();S.add(cur.g);live=COS.map(()=>({v:.05,g:0,p:1}));$('.w-tags').textContent='';tags=COS.map(c=>{const b=document.createElement('button');b.type='button';b.onclick=()=>o.open(c.code);$('.w-tags').append(b);return b});light()}
function wipe(g){const G=new Set();g.traverse(x=>{if(x.geometry)G.add(x.geometry);[].concat(x.material||[]).forEach(m=>{['map','emissiveMap'].forEach(k=>m[k]&&G.add(m[k]));G.add(m)})});G.forEach(x=>x.dispose())}
/* الإضاءة من الساعة الحقيقية في الرياض */
function light(){const p=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Riyadh'}).split(':');hour=E.hour!=null?E.hour:+p[0]+p[1]/60;const h=hour<5?22:Math.min(22,hour),k=cur.sky,seg=h<7?[1,0,(h-5)/2]:h<16?[0,0,0]:h<18.2?[0,1,(h-16)/2.2]:h<20?[1,2,(h-18.2)/1.8]:[2,2,0],m=Math.max(0,Math.min(1,seg[2])),c=[1,2,3].map(i=>lerpC(k[seg[0]][i],k[seg[1]][i],m));
 SKY.style.background='linear-gradient('+c[0]+','+c[1]+' 46%,'+c[2]+' 74%,'+c[1]+')';S.fog=new T.Fog(c[2],44,90);
 night=h<6?1-(h-5):h<17?0:Math.min(1,(h-17)/2.4);const d=Math.max(.06,Math.sin((h-5)/14*Math.PI));
 sun.position.set(Math.cos((h-5)/14*Math.PI)*16,3.5+d*15,9);sun.color.set(lerpC('#fff3dc','#ff9a5c',Math.min(1,Math.abs(h-12)/6.2)));if(h>19)sun.color.set('#8fb4ff');sun.intensity=h>19.4?1.9:1.5+d*1.8;hemi.color.set(c[0]);hemi.groundColor.set(lerpC(c[2],'#8d8fb5',night*.6));hemi.color.lerp(new T.Color('#9fb0e8'),night*.55);
 NIGHT.forEach(n=>n[0].emissiveIntensity=night*n[1]);el.dataset.n=h>=16.4||h<6.6?1:0}
function text(){el.querySelectorAll('[data-l]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l==L));
 const f=D.fig[L],pn=$('.w-pane');pn.textContent='';const x=(t,k,p)=>{const e=document.createElement(t);if(k!=null)e.textContent=k;(p||pn).append(e);return e},a=x('div');x('small',f[0],a);x('strong',f[1],a);const b=x('div');b.className='w-two';f[2].forEach(q=>{const d=x('div',null,b);x('small',q[0],d);x('b',q[1],d)});
 COS.forEach((c,i)=>{const g=tags[i];g.className=c.st=='bad'?'w-bad':c.st=='slow'&&L=='pulse'?'w-slow':c.st=='off'?'w-off':'';g.textContent='';x('span',c.n,g);x('b',c.s[L],g);if(c.need&&L=='day'&&c.st!='bad')x('i','!',g)})}
let az=.55,vel=0,drag=null,VW=0,VH=0,wide=false,last=performance.now(),seen=true;
const wake=()=>{last=performance.now();kick()};
function size(){VW=el.clientWidth;VH=el.clientHeight;if(!VW||!VH)return;R.setSize(VW,VH,false);cam.aspect=VW/VH;wide=VW>=760;cam.updateProjectionMatrix();if(wide)cam.setViewOffset(VW,VH,Math.round(-VW*.1),0,VW,VH);else cam.setViewOffset(VW,VH,0,Math.round(VH*.045),VW,VH);wake()}
new ResizeObserver(size).observe(el);
const ray=new T.Raycaster();
cv.onpointerdown=e=>{drag={x:e.clientX,m:0};try{cv.setPointerCapture(e.pointerId)}catch(x){}wake()};
cv.onpointermove=e=>{last=performance.now();if(!drag)return kick();const d=e.clientX-drag.x;drag.x=e.clientX;drag.m+=Math.abs(d);vel=-d*.006;az+=vel;kick()};
cv.onpointerup=e=>{if(drag&&drag.m<8){const q=el.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-q.left)/VW*2-1,1-(e.clientY-q.top)/VH*2),cam);let hit=-1,dd=1e9;cur.o.forEach((x,i)=>{const r=ray.intersectObject(x.q,true)[0];if(r&&r.distance<dd){dd=r.distance;hit=i}});if(hit>=0)o.open(COS[hit].code)}drag=null};
cv.onpointercancel=()=>drag=null;
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();if(E.dead)return;E.stop();o.fail()});
$('.w-lens').onclick=e=>{const b=e.target.closest('[data-l]');if(b){L=b.dataset.l;o.lens(L);text();wake()}};
const P=new T.Vector3();let fr=0,pos=[];
function draw(t,k){if(!drag&&!still){vel*=.94;az+=vel+.0009}
 const big=COS.length>9?1.17:1,dist=(wide?25.5:Math.max(27,18/cam.aspect))*big,ty=cur.lift+1;cam.position.set(Math.sin(az)*Math.cos(cur.el)*dist,ty+Math.sin(cur.el)*dist,Math.cos(az)*Math.cos(cur.el)*dist);cam.lookAt(0,ty,0);
 cur.tick.forEach(f=>f(t));cur.o.forEach((x,i)=>{const c=x.c,l=live[i];l.v+=(value(c)-l.v)*k;l.g+=((L=='gain'?c.cr:0)-l.g)*k;l.p+=((L=='hand'?c.p/6:1)-l.p)*k;x.set(l.v,l.g,l.p,t)});
 if(R.shadowMap.enabled&&fr++%3==0)R.shadowMap.needsUpdate=true;R.render(S,cam);
 const tp=$('.w-top'),top0=wide?14:tp.offsetTop+tp.offsetHeight+4,bot=wide?VH-10:VH-$('.w-ft').offsetHeight-16,pl=cur.o.map((x,i)=>{P.set(x.q.position.x,x.top,x.q.position.z).project(cam);return{i,x:(P.x+1)/2*VW,y:(1-P.y)/2*VH}}).sort((a,b)=>b.y-a.y),done=[];
 const hit=(x,y,w,h)=>done.find(q=>x<q.x+q.w+3&&x+w+3>q.x&&y<q.y+q.h+2&&y+h+2>q.y);
 pl.forEach(p=>{const b=tags[p.i],w=b.offsetWidth||90,h=b.offsetHeight||40,x=Math.max(6,Math.min(VW-w-6,p.x-w/2));/* أقرب مكان فاضي للمبنى نفسه */let bx=x,by=Math.max(top0,p.y-h),bd=1e9;for(const dx of[0,-.35,.35,-.7,.7])for(const dy of[0,-.55,.55,-1.05,1.05,-1.6,1.6,-2.15,2.15,-3.2,3.2]){const X=Math.max(6,Math.min(VW-w-6,x+dx*w)),Y=p.y-h+dy*h;if(Y<top0||Y+h>bot||hit(X,Y,w,h))continue;const e=Math.hypot(X-x,Y-(p.y-h))+(dy>0?h*.25:0);if(e<bd){bd=e;bx=X;by=Y}}done.push({x:bx,y:by,w,h});const o0=pos[p.i]||(pos[p.i]=[bx,by]),kk=Math.min(1,k*3);o0[0]+=(bx-o0[0])*kk;o0[1]+=(by-o0[1])*kk;b.style.transform='translate('+o0[0].toFixed(1)+'px,'+o0[1].toFixed(1)+'px)'})}
/* حلقة الرسم: بتقف لوحدها وترجع مع أول لمسة */
let raf=0,t0=0,clock=3,slow=0,cnt=0;
function kick(){if(E.dead||raf||!VW)return;if(still){raf=requestAnimationFrame(()=>{raf=0;draw(3,1)});return}t0=performance.now();raf=requestAnimationFrame(loop)}
function loop(n){raf=0;if(E.dead||document.hidden||!seen||!el.isConnected||n-last>30000)return;const ms=n-t0,dt=Math.min(.05,ms/1000);t0=n;clock+=dt;draw(clock,1-Math.pow(.02,dt));
 cnt++;if(ms>34)slow++;if(cnt>=60){if(slow>40){if(pr>1){pr=Math.max(1,pr*.75);R.setPixelRatio(pr);R.setSize(VW,VH,false)}else if(R.shadowMap.enabled){R.shadowMap.enabled=false;S.traverse(x=>[].concat(x.material||[]).forEach(m=>m.needsUpdate=true))}}cnt=slow=0}
 raf=requestAnimationFrame(loop)}
const io=new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;if(seen)wake()});io.observe(el);
const vis=()=>{if(!document.hidden){light();wake()}},tm=setInterval(()=>{if(!document.hidden&&el.isConnected){light();if(!raf)kick1()}},300000);
function kick1(){if(VW&&!E.dead&&seen)draw(clock,1)}
document.addEventListener('visibilitychange',vis);
E.stop=()=>{if(E.dead)return;E.dead=1;cancelAnimationFrame(raf);io.disconnect();clearInterval(tm);document.removeEventListener('visibilitychange',vis);if(cur)wipe(cur.g);R.dispose();try{R.forceContextLoss()}catch(x){}};
/* E.hour = ساعة ثابتة (اختياري)، والتطبيق يقدر يمرر HW_LIB وHW_FONTS=0 ويشتغل من ملفاته */
E.set=()=>{D=o.data();light();const N=D.cos.slice(0,16),sg=a=>a.map(c=>c.code+c.k+c.c).sort().join(),C=sg(N)==sg(COS)?COS.map(c=>N.find(x=>x.code==c.code)):N;if(C===N){COS=C;pos=[];build();text();kick1()}else COS.forEach((c,i)=>Object.assign(c,C[i]));text();if(seen)wake()};
E.wake=wake;E.shot=(l,h)=>{if(l)L=l;if(h!=null)E.hour=h;light();text();size();for(let i=0;i<4;i++){fr=0;draw(3,1)}cancelAnimationFrame(raf);raf=0;last=-1e9};
build();$('.w-wait').remove();text();size()}
})();
