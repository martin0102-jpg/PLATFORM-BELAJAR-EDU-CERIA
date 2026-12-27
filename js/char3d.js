/* Edu Ceria v15: karakter 3D bergaya film animasi (three.js r128, bahan PBR + cahaya lingkungan buatan).
   SD  = kemeja putih (seragam sekolah), dasi merah, celana/rok merah, lambang bendera merah-putih. Perempuan tanpa kerudung secara bawaan (kerudung opsional lewat aksesori album).
   TK  = blazer hijau (atau biru: window.C3_CONFIG={tk:'blue'}), kemeja putih, dasi kuning.
   Mata bola 3D dengan kelopak yang bisa berkedip, alis, bulu mata, rambut berlapis, tas, sepatu kets.
   API tidak berubah: C3.ok, C3.img(st,g,acc,sc,mode), C3.startLive(canvas,sp), C3.live.P = {mode,sx,sy,y,spin}. */
(function(){
const CFG=Object.assign({tk:'green',sdBottom:'gray'},window.C3_CONFIG||{});
const C3=window.C3={ok:false,cache:{},live:null,look:0,version:15,cfg:CFG};
if(!window.THREE)return;
const T=THREE;
let R;try{R=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})}catch(e){return}
const W=384,H=512;R.setSize(W,H,false);R.setPixelRatio(1);R.setClearColor(0x000000,0);
R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=.9;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(28,W/H,.1,80);
cam.position.set(0,3.2,10.7);cam.lookAt(0,2.1,0);
scene.add(new T.HemisphereLight(0xffffff,0xe0bfa6,.22));
const key=new T.DirectionalLight(0xfff1e2,1.55);key.position.set(-3.5,6.5,7.5);scene.add(key);
const rimL=new T.DirectionalLight(0xbfdcff,1.0);rimL.position.set(4.5,4,-6);scene.add(rimL);
const fillL=new T.DirectionalLight(0xffe2d2,.38);fillL.position.set(4.5,1.5,5);scene.add(fillL);
/* cahaya lingkungan buatan (softbox) agar rambut, mata dan sepatu berkilau; bila perangkat tidak mendukung, dilewati */
try{const pm=new T.PMREMGenerator(R),es=new T.Scene(),sg=new T.SphereGeometry(20,32,16),ps=sg.attributes.position,cl=[],c0=new T.Color(0x8c7d74),c1=new T.Color(0xe2ecff),cc=new T.Color();
 for(let i=0;i<ps.count;i++){cc.lerpColors(c0,c1,(ps.getY(i)/20+1)/2);cl.push(cc.r,cc.g,cc.b)}
 sg.setAttribute('color',new T.Float32BufferAttribute(cl,3));es.add(new T.Mesh(sg,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide})));
 const bx=(w,h,x,y,z,k,c)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);es.add(m)};
 bx(9,6,-9,8,10,7,0xfff1e0);bx(7,9,12,3,-6,5,0xd8e8ff);bx(14,4,0,14,2,4,0xffffff);bx(6,5,8,2,9,2.2,0xffe6d6);
 scene.environment=pm.fromScene(es,.03).texture;pm.dispose()}catch(e){scene.environment=null}

/* ---------- bahan & alat bantu ---------- */
const L=h=>new T.Color(h).convertSRGBToLinear();
const M=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:L(c),roughness:.62,metalness:0,envMapIntensity:.55},o||{}));
const PM=(c,o)=>new T.MeshPhysicalMaterial(Object.assign({color:L(c),roughness:.5,metalness:0,clearcoat:.5,clearcoatRoughness:.32,envMapIntensity:.9},o||{}));
const tex=c=>{const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;return t};
const SPH=new T.SphereGeometry(1,40,28),CYL=new T.CylinderGeometry(1,1,1,36,1);
const V3=a=>new T.Vector3(a[0],a[1],a[2]);
function mk(g,m,x,y,z,sx,sy,sz){const o=new T.Mesh(g,m);o.position.set(x||0,y||0,z||0);o.scale.set(sx==null?1:sx,sy==null?1:sy,sz==null?1:sz);return o}
/* tambah anak + atur rotasi (add() mengembalikan induk, bukan anak) */
const A=(p,m,rx,ry,rz)=>{m.rotation.set(rx||0,ry||0,rz||0);p.add(m);return m};
const capCache={};
function capsule(r,len){const k=r+'|'+len;if(capCache[k])return capCache[k];const p=[],n=10;for(let i=0;i<=n;i++){const a=-Math.PI/2+i/n*Math.PI/2;p.push(new T.Vector2(Math.max(.0001,r*Math.cos(a)),-len/2+r*Math.sin(a)))}for(let i=0;i<=n;i++){const a=i/n*Math.PI/2;p.push(new T.Vector2(Math.max(.0001,r*Math.cos(a)),len/2+r*Math.sin(a)))}return capCache[k]=new T.LatheGeometry(p,18)}
/* tabung meruncing mengikuti kurva (helai rambut, alis, tali tas) */
function taper(pts,r0,r1,o){o=o||{};const cv=new T.CatmullRomCurve3(pts.map(V3),false,'catmullrom',.5),seg=o.seg||20,rs=o.rs||8,g=new T.TubeGeometry(cv,seg,1,rs,false),pos=g.attributes.position;
 for(let i=0;i<=seg;i++){const t=i/seg,c=cv.getPointAt(t),k=o.f?o.f(t):r0+(r1-r0)*t;for(let j=0;j<=rs;j++){const ix=i*(rs+1)+j;pos.setXYZ(ix,c.x+(pos.getX(ix)-c.x)*k,c.y+(pos.getY(ix)-c.y)*k,c.z+(pos.getZ(ix)-c.z)*k)}}
 g.computeVertexNormals();return g}
function squircle(e){const g=new T.SphereGeometry(1,28,20),p=g.attributes.position;for(let i=0;i<p.count;i++){const f=v=>Math.sign(v)*Math.pow(Math.abs(v),e);p.setXYZ(i,f(p.getX(i)),f(p.getY(i)),f(p.getZ(i)))}g.computeVertexNormals();return g}
const SQ=squircle(.62);
function skirtGeo(rt,rb,h,pl,amp){const g=new T.CylinderGeometry(rt,rb,h,pl*5,8,true),p=g.attributes.position;
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,x),w=Math.max(0,(h/2-y)/h),k=1+amp*w*Math.cos(a*pl);p.setXYZ(i,x*k,y,z*k)}g.computeVertexNormals();return g}
/* kepala: bulat, pipi lebar, dagu mengecil */
const HEADGEO=(()=>{const g=new T.SphereGeometry(1,64,48),p=g.attributes.position;
 for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const dn=Math.max(0,-y),k=1-.2*Math.pow(dn,1.5);x*=k;z*=1-.1*dn;y*=.94;p.setXYZ(i,x*.98,y*.98,z*.98)}
 g.computeVertexNormals();return g})();
const HEADMESH=new T.Mesh(HEADGEO,new T.MeshBasicMaterial()),RC=new T.Raycaster();HEADMESH.updateMatrixWorld(true);
/* titik z di permukaan kepala (koordinat lokal kepala) */
function surf(x,y){RC.set(new T.Vector3(x,y,3),new T.Vector3(0,0,-1));const h=RC.intersectObject(HEADMESH,false)[0];return h?h.point.z:Math.sqrt(Math.max(.01,.92-x*x-y*y))}
function conform(w,h,cx,cy,off,seg){const g=new T.PlaneGeometry(w,h,seg||10,seg||10),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=cx+p.getX(i),y=cy+p.getY(i);p.setXYZ(i,x,y,surf(x,y)+off)}return g}
const sk=(phi,el,lift)=>{const r=1+(lift||0);return[Math.sin(phi)*Math.cos(el)*r,Math.sin(el)*r*.96,Math.cos(phi)*Math.cos(el)*r]};

/* ---------- tekstur wajah ---------- */
const TX={};
function eyeTex(){if(TX.eye)return TX.eye;const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d');
 const sc=g.createLinearGradient(0,0,0,256);sc.addColorStop(0,'#e9dcd8');sc.addColorStop(.35,'#fbf6f3');sc.addColorStop(1,'#f3e9e6');g.fillStyle=sc;g.fillRect(0,0,512,256);
 const cx=128,cy=128,r=84;
 let gr=g.createRadialGradient(cx,cy+8,6,cx,cy,r);gr.addColorStop(0,'#1a0a05');gr.addColorStop(.35,'#35160a');gr.addColorStop(.72,'#6a3316');gr.addColorStop(.92,'#40200e');gr.addColorStop(1,'#1a0a05');
 g.fillStyle=gr;g.beginPath();g.arc(cx,cy,r,0,7);g.fill();
 g.globalCompositeOperation='lighter';gr=g.createRadialGradient(cx,cy+r*.62,2,cx,cy+r*.5,r*.7);gr.addColorStop(0,'rgba(255,150,80,.32)');gr.addColorStop(1,'rgba(255,170,90,0)');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,r-3,0,7);g.fill();g.globalCompositeOperation='source-over';
 for(let i=0;i<46;i++){const a=i/46*Math.PI*2;g.strokeStyle=i%2?'rgba(255,200,130,.16)':'rgba(30,10,4,.22)';g.lineWidth=1.6;g.beginPath();g.moveTo(cx+Math.cos(a)*34,cy+Math.sin(a)*34);g.lineTo(cx+Math.cos(a)*(r-6),cy+Math.sin(a)*(r-6));g.stroke()}
 g.fillStyle='#0b0503';g.beginPath();g.arc(cx,cy,35,0,7);g.fill();
 g.fillStyle='rgba(255,255,255,.96)';g.beginPath();g.ellipse(cx+32,cy-34,20,23,-.2,0,7);g.fill();
 g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.arc(cx-30,cy+36,9,0,7);g.fill();g.beginPath();g.arc(cx+44,cy+22,4.5,0,7);g.fill();
 return TX.eye=tex(c)}
function mouthTex(kind){if(TX[kind])return TX[kind];const c=document.createElement('canvas');c.width=256;c.height=160;const g=c.getContext('2d');g.lineCap='round';g.lineJoin='round';
 if(kind==='smile'){g.strokeStyle='#a23c3b';g.lineWidth=9;g.beginPath();g.moveTo(52,70);g.quadraticCurveTo(128,128,204,70);g.stroke();
  g.strokeStyle='rgba(255,170,160,.5)';g.lineWidth=4;g.beginPath();g.moveTo(80,92);g.quadraticCurveTo(128,118,176,92);g.stroke();
  g.strokeStyle='rgba(150,70,60,.45)';g.lineWidth=5;[[46,68,-.6],[210,68,.6]].forEach(a=>{g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(a[0]+a[2]*16,a[1]-16);g.stroke()})}
 else if(kind==='grin'){const p=()=>{g.beginPath();g.moveTo(40,56);g.quadraticCurveTo(128,74,216,56);g.quadraticCurveTo(206,140,128,142);g.quadraticCurveTo(50,140,40,56);g.closePath()};
  p();g.fillStyle='#6d1620';g.fill();g.save();p();g.clip();g.fillStyle='#fffaf5';g.fillRect(30,40,200,42);g.fillStyle='rgba(0,0,0,.12)';g.fillRect(30,76,200,8);
  const tg=g.createRadialGradient(128,140,4,128,132,60);tg.addColorStop(0,'#ff8fa0');tg.addColorStop(1,'#d9566f');g.fillStyle=tg;g.beginPath();g.ellipse(128,142,56,34,0,0,7);g.fill();g.restore();
  g.strokeStyle='#a23c3b';g.lineWidth=7;p();g.stroke()}
 else if(kind==='grin2'){const p=()=>{g.beginPath();g.moveTo(54,64);g.quadraticCurveTo(128,80,202,64);g.quadraticCurveTo(190,118,128,120);g.quadraticCurveTo(66,118,54,64);g.closePath()};
  p();g.fillStyle='#6d1620';g.fill();g.save();p();g.clip();g.fillStyle='#fffaf5';g.fillRect(40,50,180,32);g.fillStyle='#e26a80';g.beginPath();g.ellipse(128,122,40,22,0,0,7);g.fill();g.restore();
  g.strokeStyle='#a23c3b';g.lineWidth=6;p();g.stroke()}
 else{g.strokeStyle='#a23c3b';g.lineWidth=9;g.beginPath();g.moveTo(84,106);g.quadraticCurveTo(128,66,172,106);g.stroke();g.strokeStyle='rgba(255,170,160,.45)';g.lineWidth=4;g.beginPath();g.moveTo(104,90);g.quadraticCurveTo(128,80,152,90);g.stroke()}
 return TX[kind]=tex(c)}
function blushTex(){if(TX.bl)return TX.bl;const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),r=g.createRadialGradient(64,64,2,64,64,62);r.addColorStop(0,'rgba(255,92,110,.62)');r.addColorStop(.55,'rgba(255,110,120,.28)');r.addColorStop(1,'rgba(255,110,120,0)');g.fillStyle=r;g.fillRect(0,0,128,128);return TX.bl=tex(c)}
const decal=map=>new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,toneMapped:false});
/* bayangan alas */
const sc2=document.createElement('canvas');sc2.width=sc2.height=64;const sx2=sc2.getContext('2d'),gr2=sx2.createRadialGradient(32,32,2,32,32,32);gr2.addColorStop(0,'rgba(0,0,0,.5)');gr2.addColorStop(1,'rgba(0,0,0,0)');sx2.fillStyle=gr2;sx2.fillRect(0,0,64,64);
const shadow=new T.Mesh(new T.PlaneGeometry(4,4),new T.MeshBasicMaterial({map:new T.CanvasTexture(sc2),transparent:true,depthWrite:false}));shadow.rotation.x=-Math.PI/2;shadow.position.y=.005;scene.add(shadow);

/* ---------- membangun karakter ---------- */
function palette(tk,girl){
 if(!tk)return{jk:0xf8f5ee,jk2:0xd3282f,pip:0xd3282f,tie:0xc6202a,btm:0xb3202a,ring:0xe53935,bag:girl?0x4b4e59:0x25272d,bag2:0xd3282f,crest:[0xd3282f,0xffffff],shoe2:0xd3282f,gold:0xf2c14e,stripe:0xd3282f};
 if(CFG.tk==='blue')return{jk:0x1f6fe0,jk2:0x1655b0,pip:0xfff4cf,tie:0xffc83d,btm:0x26345f,ring:0x3aa0ff,bag:0x2f7de1,bag2:0xffc83d,crest:[0x2f7de1,0xffc83d],shoe2:0x2f7de1,gold:0xffd34e,stripe:0x2f7de1};
 return{jk:0x12a05a,jk2:0x0d7a44,pip:0xfff4cf,tie:0xffc83d,btm:0x2b4a5d,ring:0x2fd07c,bag:0x1fa463,bag2:0xffc83d,crest:[0x1fa463,0xffc83d],shoe2:0x1fa463,gold:0xffd34e,stripe:0x1fa463}}
function build(sp){
 const tk=sp.st==='tk',girl=sp.g==='f',pal=palette(tk,girl),acc=sp.acc||'';
 const SKIN=0xf6b98d,HAIR=girl?0x3f2013:0x4e2a18,HAIR2=girl?0x5c3520:0x6b3d22;
 const skin=PM(SKIN,{roughness:.58,clearcoat:.14,clearcoatRoughness:.5,emissive:L(0x8a2c10),emissiveIntensity:.09,envMapIntensity:.3});
 const hairM=PM(HAIR,{roughness:.4,clearcoat:.7,clearcoatRoughness:.28,envMapIntensity:1.1}),hair2=PM(HAIR2,{roughness:.38,clearcoat:.7,clearcoatRoughness:.25,envMapIntensity:1.2});
 const jk=PM(pal.jk,{roughness:.6,clearcoat:.15,clearcoatRoughness:.6,envMapIntensity:.55,side:T.DoubleSide}),jk2=M(pal.jk2,{roughness:.65}),pip=M(pal.pip,{roughness:.6}),white=M(0xfdfcfb,{roughness:.6}),tie=PM(pal.tie,{roughness:.5,clearcoat:.3}),gold=PM(pal.gold,{roughness:.3,metalness:.7,clearcoat:.6,envMapIntensity:1.2});
 const btm=M(pal.btm,{roughness:.8,envMapIntensity:.3,side:T.DoubleSide}),shoeW=PM(0xffffff,{roughness:.4,clearcoat:.55,clearcoatRoughness:.3}),sole=M(0xf2f2f4,{roughness:.55}),shoeR=PM(pal.shoe2,{roughness:.45,clearcoat:.4});
 const root=new T.Group(),all=new T.Group(),fig=new T.Group(),head=new T.Group();root.add(all);all.add(fig);fig.scale.setScalar(.86);const up=new T.Group();up.position.y=.24;fig.add(up);
 /* alas bercahaya */
 const ringMat=M(pal.ring,{emissive:L(pal.ring),emissiveIntensity:.5,roughness:.4});ringMat.color.multiplyScalar(.7);
 all.add(mk(CYL,M(0x232c62,{roughness:.5}),0,.05,0,1.42,.1,1.42),mk(CYL,M(0x384896,{roughness:.45}),0,.115,0,1.3,.05,1.3),mk(CYL,M(0xfff6e2,{roughness:.5}),0,.14,0,1.2,.03,1.2));
 const tor=new T.Mesh(new T.TorusGeometry(1.0,.055,14,64),ringMat);tor.position.y=.16;tor.rotation.x=Math.PI/2;tor.scale.set(1.1,1.1,1);all.add(tor);
 /* tungkai + sepatu kets */
 const legs=[],hipY=1.46,TOR=(r,t,m,y)=>A(new T.Group(),mk(new T.TorusGeometry(1,t,10,28),m,0,y,0,r,r,r),Math.PI/2);
 [-1,1].forEach(s=>{const lg=new T.Group();lg.position.set(s*.3,hipY,0);lg.scale.y=1.25;
  if(girl){lg.add(mk(capsule(.13,.3),skin,0,-.28,0));lg.add(mk(CYL,M(0xffffff,{roughness:.9}),0,-.66,0,.128,.5,.128));
   lg.add(A(new T.Group(),mk(new T.TorusGeometry(1,.3,8,24),M(pal.stripe,{roughness:.7}),0,0,0,.134,.134,.134),Math.PI/2));lg.children[lg.children.length-1].position.y=-.44;
   lg.add(A(new T.Group(),mk(new T.TorusGeometry(1,.2,8,24),M(0xffffff),0,0,0,.133,.133,.133),Math.PI/2));lg.children[lg.children.length-1].position.y=-.5}
  else{lg.add(mk(new T.CylinderGeometry(1,.84,1,28),btm,0,-.4,0,.2,.8,.2));
   lg.add(A(new T.Group(),mk(new T.TorusGeometry(1,.34,10,28),M(pal.btm,{roughness:.85}),0,0,0,.168,.168,.168),Math.PI/2));lg.children[lg.children.length-1].position.y=-.78}
  const sh=new T.Group();sh.position.set(0,-.93,.05);
  sh.add(mk(SPH,shoeW,0,.02,.06,.19,.14,.33),mk(SPH,shoeW,0,-.01,.28,.16,.1,.16),mk(SPH,M(0xf3f3f5,{roughness:.6}),0,-.035,.37,.15,.075,.1),mk(SQ,sole,0,-.115,.07,.205,.045,.37),mk(SQ,shoeR,0,-.145,.07,.208,.018,.375));
  [[.12,.14],[.1,.23]].forEach(a=>{const lc=mk(capsule(.016,.14),M(0xffffff),0,a[0],a[1]);lc.rotation.z=Math.PI/2;sh.add(lc)});
  sh.add(mk(SPH,shoeR,0,.06,-.12,.1,.06,.03),mk(SPH,shoeR,s*.17,.0,.1,.012,.07,.2));
  lg.add(sh);fig.add(lg);legs.push(lg)});
 /* rok / pinggang */
 if(girl){const hjSkirt=acc.includes('|hijab');const sk2=new T.Mesh(skirtGeo(.62,hjSkirt?1.02:.92,hjSkirt?1.15:.56,22,.06),btm);sk2.position.set(0,hjSkirt?.78:1.03,0);sk2.scale.z=.9;up.add(sk2);up.add(mk(CYL,btm,0,1.31,0,.63,.06,.56))}
 else up.add(mk(SPH,btm,0,1.2,0,.66,.22,.5));
 /* badan: blazer */
 const torso=new T.Group();up.add(torso);
 const prof=[[.001,2.5],[.26,2.5],[.52,2.44],[.74,2.3],[.8,2.1],[.76,1.8],[.72,1.5],[.74,1.28],[.8,1.1],[.001,1.1]].map(a=>new T.Vector2(a[0],a[1]));
 const bz=new T.Mesh(new T.LatheGeometry(prof,48),jk);bz.scale.z=.74;torso.add(bz);
 const shirt=new T.Mesh(new T.LatheGeometry(prof.map(a=>new T.Vector2(a.x*.97,a.y*.995)),40),white);shirt.scale.set(.97,1,.74);torso.add(shirt);
 torso.add(mk(SPH,white,0,1.86,.46,.2,.56,.09),mk(CYL,white,0,2.5,0,.27,.12,.22));
 [-1,1].forEach(s=>{const lp=A(torso,mk(SQ,jk,s*.2,1.98,.55,.13,.46,.045),0,s*-.28,s*-.2),lpp=A(torso,mk(SQ,pip,s*.2,1.98,.545,.145,.485,.04),0,s*-.28,s*-.2);
  A(torso,mk(SPH,white,s*.14,2.42,.34,.16,.07,.16),0,s*-.3,s*-.5);torso.add(mk(SPH,gold,s*.33,1.35,.54,.045,.045,.03))});
 /* dasi */
 torso.add(mk(SPH,tie,0,2.33,.6,.08,.075,.06));
 A(torso,mk(new T.ConeGeometry(1,1,4),tie,0,1.96,.64,.105,.5,.035),0,Math.PI/4,Math.PI);
 torso.add(mk(SPH,tie,0,2.18,.62,.06,.18,.045));
 /* lambang di dada kiri pemakai */
 const sh2=new T.Shape();sh2.moveTo(-.1,.11);sh2.lineTo(.1,.11);sh2.lineTo(.1,-.03);sh2.quadraticCurveTo(.1,-.12,0,-.16);sh2.quadraticCurveTo(-.1,-.12,-.1,-.03);sh2.lineTo(-.1,.11);
 const cr=new T.Group();cr.position.set(.36,1.82,.5);cr.rotation.y=.4;
 cr.add(mk(new T.ExtrudeGeometry(sh2,{depth:.025,bevelEnabled:true,bevelSize:.012,bevelThickness:.01,bevelSegments:2}),M(0x334155,{roughness:.4})));
 const sh3=new T.Shape();sh3.moveTo(-.082,.092);sh3.lineTo(.082,.092);sh3.lineTo(.082,0);sh3.lineTo(-.082,0);sh3.lineTo(-.082,.092);
 cr.add(mk(new T.ShapeGeometry(sh3),M(pal.crest[0],{roughness:.4}),0,0,.04));
 const sh4=new T.Shape();sh4.moveTo(-.082,0);sh4.lineTo(.082,0);sh4.lineTo(.082,-.03);sh4.quadraticCurveTo(.082,-.1,0,-.138);sh4.quadraticCurveTo(-.082,-.1,-.082,-.03);sh4.lineTo(-.082,0);
 cr.add(mk(new T.ShapeGeometry(sh4),M(pal.crest[1],{roughness:.4}),0,0,.04));torso.add(cr);
 /* tas punggung */
 const bag=new T.Group();up.add(bag);
 bag.add(mk(SQ,PM(pal.bag,{roughness:.55,clearcoat:.25}),0,1.72,-.52,.58,.68,.3),mk(SQ,M(pal.bag,{roughness:.7}),0,1.5,-.76,.4,.34,.11),mk(SQ,M(pal.bag2,{roughness:.6}),.46,1.45,-.5,.14,.28,.2),mk(SPH,gold,0,1.52,-.87,.06,.06,.03));
 [-1,1].forEach(s=>{bag.add(new T.Mesh(taper([[s*.4,2.3,-.42],[s*.46,2.5,-.05],[s*.46,2.3,.4],[s*.58,1.8,.46],[s*.7,1.45,.3],[s*.62,1.4,-.2]],.062,.062,{seg:30,rs:8,f:()=>.062}),M(girl?0x3c3f49:0x1f2126,{roughness:.8})));bag.add(mk(SPH,gold,s*.585,1.78,.45,.05,.035,.03))});
 /* lengan + tangan berjari */
 const fingers=[];
 const arm=s=>{const g=new T.Group();g.position.set(s*.78,2.2,0);
  g.add(mk(new T.CylinderGeometry(1,.82,1,28),jk,0,-.4,0,.165,.8,.165),mk(SPH,jk,0,0,0,.17,.17,.17));
  [-.66,-.72].forEach(y=>{const t=mk(new T.TorusGeometry(1,.17,10,28),pip,0,y,0,.148,.148,.148);t.rotation.x=Math.PI/2;g.add(t)});
  g.add(mk(SPH,gold,0,-.55,.145,.03,.03,.02),mk(CYL,white,0,-.79,0,.134,.07,.134));
  const hand=new T.Group();hand.position.set(0,-.9,0);hand.add(mk(SPH,skin,0,-.01,0,.115,.12,.085));
  const th=new T.Group();th.position.set(s*.1,.0,.03);th.rotation.z=s*-.5;th.add(mk(capsule(.034,.07),skin,0,-.04,0));hand.add(th);
  const fs=[];[-.066,-.022,.022,.066].forEach((x,i)=>{const f=new T.Group();f.position.set(x,-.09,0);const ln=[.1,.115,.108,.085][i];f.add(mk(capsule(.03,ln),skin,0,-ln/2,0));hand.add(f);fs.push(f)});
  g.add(hand);up.add(g);fingers.push({th,fs,s});return g};
 const armL=arm(-1),armR=arm(1);
 /* leher & kepala */
 up.add(mk(CYL,skin,0,2.55,0,.2,.34,.2));
 head.position.set(0,3.42,0);up.add(head);head.add(mk(HEADGEO,skin,0,0,0));
 [-1,1].forEach(s=>{head.add(mk(SPH,skin,s*.96,-.06,-.04,.1,.2,.16),mk(SPH,M(0xf29a8a,{roughness:.7}),s*.985,-.06,-.03,.04,.12,.09))});
 /* mata */
 const eyeB=[],lidU=[],lidL=[],brows=[],eyeG=[],eT=eyeTex(),ER=.252;
 [-1,1].forEach(s=>{const x=s*.39,y=-.04,z=surf(x,y)-.175,g=new T.Group();g.position.set(x,y,z);g.rotation.y=s*.14;head.add(g);eyeG.push(g);
  const eb=new T.Mesh(new T.SphereGeometry(ER,36,28),new T.MeshStandardMaterial({map:eT,roughness:.2,metalness:0,envMapIntensity:.9}));g.add(eb);eyeB.push(eb);
  g.add(new T.Mesh(new T.SphereGeometry(ER*1.012,28,20),new T.MeshPhysicalMaterial({color:0xffffff,roughness:0,metalness:0,transparent:true,opacity:.13,clearcoat:1,clearcoatRoughness:0,envMapIntensity:1.6,depthWrite:false})));
  const mkLid=(a0,a1)=>{const lg=new T.Group();lg.add(new T.Mesh(new T.SphereGeometry(ER*1.07,32,16,0,Math.PI*2,a0,a1),skin));return lg};
  const up=mkLid(0,.74);g.add(up);lidU.push(up);
  const rr=ER*1.07,rim=new T.Mesh(new T.TorusGeometry(rr*Math.sin(.74),.013,8,36,Math.PI),M(0x24120b,{roughness:.5}));rim.rotation.x=Math.PI/2;rim.position.y=rr*Math.cos(.74);up.add(rim);
  /* bulu mata: ke arah luar dan atas */
  const nL=girl?7:3;for(let i=0;i<nL;i++){const tt=i/(nL-1),ph=s*(-.7+tt*1.6),px=rr*Math.sin(.74)*Math.sin(ph),py=rr*Math.cos(.74),pz=rr*Math.sin(.74)*Math.cos(ph),ln=girl?.1+.09*tt:.07,
    d=new T.Vector3(Math.sin(ph)*.9+s*tt*.55,.62,Math.cos(ph)*.8+.4).normalize(),lc=new T.Mesh(new T.ConeGeometry(.02,ln,6),M(0x1b0d08,{roughness:.6}));
   lc.position.set(px+d.x*ln/2,py+d.y*ln/2,pz+d.z*ln/2);lc.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d);up.add(lc)}
  const lo=mkLid(Math.PI-.46,.46);g.add(lo);lidL.push(lo);
  /* alis menempel di dahi */
  const bx=s*.41,by=.31,pts=[[-.17,-.035],[-.085,.02],[0,.045],[.09,.03],[.17,-.03]].map(p=>[bx+p[0]*s,by+p[1],surf(bx+p[0]*s,by+p[1])+.022]);
  const bm=new T.Mesh(taper(pts,.03,.03,{seg:14,rs:7,f:t=>.016+.05*Math.pow(Math.sin(Math.PI*(.1+.8*t)),.8)}),hairM);head.add(bm);bm.userData.s=s;bm.userData.y=0;brows.push(bm)});
 /* hidung, pipi, mulut */
 head.add(mk(SPH,skin,0,-.2,surf(0,-.2)+.012,.062,.052,.05),mk(SPH,M(0xf1a592,{roughness:.6}),0,-.225,surf(0,-.225)+.032,.034,.02,.018));
 [-1,1].forEach(s=>head.add(new T.Mesh(conform(.5,.36,s*.6,-.22,.008,8),decal(blushTex()))));
 const mS=new T.Mesh(conform(.5,.31,0,-.5,.014,10),decal(mouthTex('smile'))),mG=new T.Mesh(conform(.5,.31,0,-.5,.014,10),decal(mouthTex(girl?'grin2':'grin'))),mD=new T.Mesh(conform(.5,.31,0,-.5,.014,10),decal(mouthTex('sad')));
 head.add(mS,mG,mD);
 /* rambut */
 const hairG=new T.Group();head.add(hairG);let bun=null,bow=null,quiff=null;
 const lock=(pts,r0,r1,m,f)=>hairG.add(new T.Mesh(taper(pts,r0,r1,{seg:18,rs:8,f}),m||hairM));
 hairG.add(mk(SPH,hairM,0,.2,-.13,1.05,1.0,1.03));
 if(girl){
  hairG.add(mk(SPH,hairM,0,.15,-.35,1.0,1.0,.8));
  const bangs=[[[-.05,.78],[.2,.62],[.62,.38],[.98,-.15]],[[0,.84],[.3,.7],[.72,.46],[1.02,0]],[[.05,.9],[.4,.74],[.85,.52],[1.06,.12]],[[-.1,.84],[-.28,.66],[-.62,.4],[-.96,-.12]],[[-.05,.9],[-.38,.72],[-.82,.5],[-1.05,.05]],[[.02,.7],[.06,.56],[.26,.42],[.46,.38]]];
  bangs.forEach((b,i)=>lock(b.map((p,j)=>sk(p[0],p[1],.05+.05*Math.sin(j)+(i%2?.02:0))),.17,.015,i%2?hair2:hairM));
  [-1,1].forEach(s=>{lock([sk(s*1.15,.1,.04),sk(s*1.28,-.2,.05),[s*1.0,-.7,.52],[s*.84,-1.25,.6]],.075,.012,hairM);lock([sk(s*1.3,.18,.03),sk(s*1.42,-.12,.03),[s*1.12,-.55,.28],[s*1.02,-.95,.3]],.05,.01,hair2)});
  const hb=new T.Mesh(new T.TorusGeometry(1.0,.055,12,60,Math.PI*1.02),PM(0xc01822,{roughness:.45,clearcoat:.5,envMapIntensity:.5}));hb.rotation.set(.15,Math.PI/2,-Math.PI/2+.02);hb.position.set(0,.14,.08);hb.scale.set(1.04,1.08,1.0);hairG.add(hb);
  bun=new T.Group();bun.position.set(0,1.06,-.28);bun.add(mk(SPH,hairM,0,.28,0,.42,.38,.4));
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2;A(bun,mk(SPH,hair2,Math.sin(a)*.2,.3+Math.cos(a)*.14,.26,.2,.07,.06),0,0,a)}
  head.add(bun);
  bow=new T.Group();bow.position.set(0,1.04,.04);const bowM=PM(0xc01822,{roughness:.5,clearcoat:.5,envMapIntensity:.5,side:T.DoubleSide});
  [-1,1].forEach(s=>{A(bow,mk(SPH,bowM,s*.38,.05,0,.4,.25,.09),0,0,s*.28);A(bow,mk(SPH,jk2,s*.38,.05,.03,.26,.14,.07),0,0,s*.28);A(bow,mk(new T.ConeGeometry(1,1,10),bowM,s*.2,-.2,0,.1,.34,.04),0,0,s*.5)});
  bow.add(mk(SPH,bowM,0,.05,.04,.13,.13,.1));bow.rotation.x=-.45;head.add(bow);
 }else{
  hairG.add(mk(SPH,hairM,0,.1,-.4,1.0,.96,.8));
  /* jambul: massa halus yang tinggi di depan, menyapu ke kanan; dahi terbuka */
  quiff=new T.Group();head.add(quiff);
  const q1=mk(SPH,hairM,.08,.94,.34,.88,.34,.62);q1.rotation.set(.14,-.2,-.32);quiff.add(q1);
  const q2=mk(SPH,hairM,-.3,.88,.5,.52,.26,.38);q2.rotation.set(.16,.1,.08);quiff.add(q2);
  const q3=mk(SPH,hair2,.7,.58,.4,.3,.24,.26);q3.rotation.set(0,.3,-.7);quiff.add(q3);
  [[[-.5,.98],[-.1,1.12],[.5,1.0],[1.0,.6]],[[-.35,1.02],[.1,1.16],[.65,.96],[1.12,.45]],[[-.6,.92],[-.2,1.2],[.35,1.2],[.85,.9]]].forEach((b,i)=>quiff.add(new T.Mesh(taper(b.map((p,j)=>sk(p[0],p[1],.1+.05*Math.sin(j*1.1))),.13,.035,{seg:18,rs:10}),i%2?hair2:hairM)));
  [-1,1].forEach(s=>lock([sk(s*1.2,.5,.04),sk(s*1.4,.2,.04),sk(s*1.5,-.1,.03),sk(s*1.5,-.32,0)],.13,.03,hairM));
  hairG.add(mk(SPH,hairM,0,.55,-.55,.9,.55,.6));
 }
 /* kerudung karakter perempuan: OPSIONAL lewat aksesori album.
    Bawaan TANPA kerudung (rambut terlihat); hanya tampil bila acc
    membawa penanda '|hijab' dari tombol album. */
 if(girl && acc.includes('|hijab')){
  hairG.visible=false;if(bun)bun.visible=false;if(bow)bow.visible=false;
  const hjM=PM(0xfdf0f4,{roughness:.72,clearcoat:.08,clearcoatRoughness:.7,envMapIntensity:.4,side:T.DoubleSide});
  const hj=new T.Group();head.add(hj);
  const cap=new T.Mesh(new T.SphereGeometry(1.06,48,32,Math.PI/2+.98,Math.PI*2-1.96,0,Math.PI*.9),hjM);
  cap.position.set(0,.1,-.05);cap.scale.set(1,.98,1);hj.add(cap);
  const prof=[[0.8,-.38],[0.86,-.55],[0.93,-.75],[1.0,-.95],[1.04,-1.12]].map(a=>new T.Vector2(a[0],a[1]));
  const drape=new T.Mesh(new T.LatheGeometry(prof,40),hjM);
  drape.position.set(0,0,-.05);drape.scale.z=.92;hj.add(drape);
  const band=new T.Mesh(new T.TorusGeometry(.98,.035,10,48),PM(0xf3d3df,{roughness:.55}));
  band.position.set(0,.14,-.03);band.rotation.x=Math.PI/2;band.scale.set(1,.9,1);hj.add(band);
 }
 /* aksesori dari album */
 if(acc.includes('🧢')){if(bun)bun.visible=false;if(quiff)quiff.scale.set(.82,.5,.82);if(bow)bow.visible=false;A(head,mk(new T.SphereGeometry(1,32,16,0,Math.PI*2,0,Math.PI/2),PM(0x2a6df4,{roughness:.5,side:T.DoubleSide}),0,.34,-.04,1.12,1.0,1.12),-.1);A(head,mk(SQ,PM(0x1e4fc4,{roughness:.5}),0,.36,.98,.72,.06,.52),.12);head.add(mk(SPH,gold,0,1.34,-.04,.08,.07,.08))}
 if(acc.includes('🎀')&&!girl){const b2=new T.Group();b2.position.set(.55,1.05,.45);const bm=PM(0xff5ca8,{roughness:.4});[-1,1].forEach(s=>A(b2,mk(new T.ConeGeometry(1,1,12),bm,s*.2,0,0,.2,.44,.14),0,0,s*Math.PI/2));b2.add(mk(SPH,PM(0xff2d87),0,0,0,.12,.12,.1));head.add(b2)}
 if(acc.includes('🕶')){[-1,1].forEach(s=>{const zz=surf(s*.39,-.04);head.add(mk(new T.TorusGeometry(.21,.04,12,30),PM(0x20222a,{roughness:.35}),s*.39,-.04,zz+.07));A(head,mk(CYL,M(0x223355,{transparent:true,opacity:.5,roughness:.1}),s*.39,-.04,zz+.06,.2,.012,.2),Math.PI/2)});A(head,mk(CYL,PM(0x20222a),0,-.03,surf(0,-.03)+.1,.03,.2,.03),0,0,Math.PI/2)}
 if(acc.includes('🎩')){if(bun)bun.visible=false;if(quiff)quiff.scale.set(.82,.5,.82);if(bow)bow.visible=false;const TC=PM(0x1a1a1f,{roughness:.4});head.add(mk(CYL,TC,0,.98,0,1.1,.08,1.1),mk(CYL,TC,0,1.55,0,.7,1.1,.7),mk(CYL,M(0xd3282f),0,1.1,0,.72,.17,.72))}
 if(acc.includes('👑')){if(bun)bun.visible=false;if(quiff)quiff.scale.set(.82,.5,.82);if(bow)bow.visible=false;const g=new T.Mesh(new T.CylinderGeometry(.66,.78,.4,28,1,true),PM(0xffc400,{metalness:.7,roughness:.25,side:T.DoubleSide,emissive:L(0x664400),emissiveIntensity:.25}));g.position.set(0,1.05,-.02);head.add(g);
  for(let i=0;i<5;i++){const t=i/5*Math.PI*2,x=Math.sin(t)*.7,z=Math.cos(t)*.7;head.add(mk(new T.ConeGeometry(1,1,10),PM(0xffc400,{metalness:.7,roughness:.25}),x,1.4,z,.15,.36,.15),mk(SPH,PM(i%2?0xe53935:0x2979ff,{roughness:.2}),x*1.05,1.16,z*1.05,.075,.075,.075))}}
 root.scale.setScalar(sp.sc||1);
 return{bs:sp.sc||1,root,all,fig,head,armL,armR,legs,torso,eyeB,lidU,lidL,brows,eyeG,mS,mG,mD,ringMat,fingers,girl,bun,bow,seed:Math.random()*5}
}
const store={};
function get(sp){const k=[sp.st,sp.g,sp.acc,sp.sc].join('|');if(!store[k])store[k]=build(sp);return store[k]}
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
function pose(c,t,P){
 P=P||{};const m=P.mode||'idle',calm=m==='idle'||m==='think'||m==='wave',s=c.bs||1;
 c.root.scale.setScalar(s);
 const br=Math.sin(t*2.3+c.seed);let bounce=0;if(m==='cheer')bounce=Math.abs(Math.sin(t*7))*.16;if(m==='star1')bounce=Math.abs(Math.sin(t*9))*.07;if(m==='star3')bounce=Math.abs(Math.sin(t*10))*.24;
 c.all.position.y=(P.y||0)+(calm?br*.03:0)+bounce;
 c.all.rotation.y=(P.spin||0)+(P.look||0)*.45+(m==='idle'?Math.sin(t*1.1)*.14:0)+(m==='wave'?.12:0);
 c.all.scale.set(P.sx||1,P.sy||1,P.sx||1);
 c.torso.scale.set(1,1+(calm?br*.012:0),1);
 c.head.position.y=3.42+(calm?br*.02:0)-(m==='crouch'?.05:0);
 c.head.rotation.z=m==='idle'?Math.sin(t*1.7+c.seed)*.045:m==='sad'?.1:m==='think'?-.1:m==='cheer'?Math.sin(t*7)*.07:0;
 c.head.rotation.x=m==='jump'?-.12:(m==='sad'||m==='star0')?.34:m==='think'?-.04:m==='star3'?-.1:Math.sin(t*1.3)*.012;
 c.head.rotation.y=(P.look||0)*.18;
 let l=-.16+Math.sin(t*2.3)*.04,r=.16-Math.sin(t*2.3)*.04,rx=0;
 if(m==='cheer'){l=-2.6+Math.sin(t*9)*.25;r=2.6-Math.sin(t*9)*.25}
 if(m==='jump'){l=-2.4;r=2.4}
 if(m==='sad'){l=-.03;r=.03}
 if(m==='think'){l=-.18;r=-.45;rx=-1.95}
 if(m==='wave'){l=-.16;r=2.55+Math.sin(t*8)*.2}
  if(m==='star1'){l=1.25+Math.abs(Math.sin(t*10))*.35;r=-1.25-Math.abs(Math.sin(t*10))*.35;rx=-1.15+Math.sin(t*10)*.12}
  if(m==='star2'){l=-2.7+Math.sin(t*6)*.35;r=2.7-Math.sin(t*6)*.35}
  if(m==='star3'){l=-2.6+Math.sin(t*9)*.25;r=2.6-Math.sin(t*9)*.25}
 if(m==='crouch'){l=-.4;r=.4}
 c.armL.rotation.set(0,0,l);c.armR.rotation.set(rx,0,r);
 /* jari: santai / terbuka / tanda damai (anak perempuan) */
 c.fingers.forEach(F=>{const raised=(m==='wave'&&F.s>0)||m==='cheer'||m==='jump'||m==='star1'||m==='star2'||m==='star3';
  F.fs.forEach((f,i)=>{let cu=.42+i*.05,sp2=0;
   if(m==='wave'&&F.s>0){if(c.girl){if(i===1||i===2){cu=.02;sp2=(i===1?-1:1)*.2}else cu=1.9}else{cu=.08;sp2=(i-1.5)*.16}}
   else if(raised){cu=.12;sp2=(i-1.5)*.1}
   f.rotation.x=-cu;f.rotation.z=sp2});
  F.th.rotation.x=(m==='wave'&&F.s>0&&c.girl)?-.8:-.1});
 const lg=m==='jump'?-.7:m==='crouch'?-.35:m==='cheer'?Math.sin(t*7)*.25:m==='star3'?-.45+Math.sin(t*10)*.3:m==='star1'?Math.sin(t*9)*.12:0;c.legs[0].rotation.x=lg;c.legs[1].rotation.x=m==='cheer'?-Math.sin(t*7)*.25:lg;
 /* ekspresi */
 const happy=m==='cheer'||m==='jump'||m==='wave'||m==='star1'||m==='star2'||m==='star3',sad=m==='sad'||m==='star0';
 const bt=(t+c.seed)%3.7,kb=bt>3.5?1-Math.abs((bt-3.58)/.08):0,blink=cl(kb,0,1);
 const squint=happy?.5:sad?.12:0,open=cl(squint+blink*(1-squint),0,1);
 c.lidU.forEach(u=>{u.rotation.x=open*1.3});c.lidL.forEach(u=>{u.rotation.x=-(open*.55+(happy?.18:0))});
 const gz=(P.look||0)*.3;c.eyeB.forEach(e=>{e.rotation.y=gz;e.rotation.x=sad?.18:0});
 c.mS.visible=!happy&&!sad&&!(c.girl&&m==='idle');c.mG.visible=happy||(c.girl&&m==='idle');c.mD.visible=sad;
 c.brows.forEach(b=>{const sd=b.userData.s;b.rotation.z=sad?-sd*.28:0;b.position.y=(happy?.04:sad?-.02:0)+(m==='think'&&sd>0?.05:0)});
 c.ringMat.emissiveIntensity=.42+.16*Math.sin(t*3);
 const sh=1-Math.min(.6,((P.y||0)+bounce)/4);shadow.scale.set(sh*s*1.05,sh*s*1.05,1);shadow.material.opacity=.4+sh*.6;
}
function draw(sp,P,t){const c=get(sp);scene.children.forEach(o=>{if(o.isGroup)o.visible=false});c.root.visible=true;if(!c.root.parent)scene.add(c.root);pose(c,t||0,P);R.render(scene,cam)}
C3.img=function(st,g,acc,s,mode){const k=[st,g,acc||'',s||1,mode||'idle'].join('|');if(C3.cache[k])return C3.cache[k];
 draw({st,g,acc:acc||'',sc:s||1},{mode:mode||'idle'},.35);return C3.cache[k]=R.domElement.toDataURL('image/png')};
C3.startLive=function(cv,sp){const ctx=cv.getContext('2d'),L=C3.live={cv,sp,P:{mode:'idle'},t0:performance.now()};ctx.imageSmoothingQuality='high';
 (function f(now){if(C3.live!==L||!cv.isConnected)return;draw(sp,Object.assign({},L.P,{look:C3.look}),(now-L.t0)/1000);ctx.clearRect(0,0,cv.width,cv.height);ctx.drawImage(R.domElement,0,0,cv.width,cv.height);requestAnimationFrame(f)})(performance.now());return L};
addEventListener('pointermove',e=>{C3.look=Math.max(-1,Math.min(1,(e.clientX/innerWidth-.5)*2))},{passive:true});
C3.ok=true;
})();
