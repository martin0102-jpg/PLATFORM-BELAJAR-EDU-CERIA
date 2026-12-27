/* Edu Ceria v5: sambungan karakter 3D ke peta level, loncatan 3D, aksesori 3D */
(function(){
if(!window.C3||!C3.ok)return;
const _sk5=skin;skin=function(){_sk5();
 if(S.scr!=='map')return;const bd=app.querySelector('.mas .bd');if(!bd)return;
 /* IDEMPOTEN: skin() bisa dipanggil berkali-kali untuk render yang sama.
    Versi lama selalu menempel canvas live BARU tanpa memeriksa yang lama,
    sehingga karakter menumpuk dua (atau lebih). Kini: bila canvas sudah
    ada, buang duplikat/gambar lamanya dan jangan buat canvas baru. */
 const ada=bd.querySelectorAll('canvas.c3');
 if(ada.length){
   ada.forEach((x,i)=>{if(i>0)x.remove()});
   const im0=bd.querySelector('img');im0&&im0.remove();
   return;
 }
 const im=bd.querySelector('img');im&&im.remove();const ac=bd.querySelector('.acc');ac&&ac.remove();
 const cv=document.createElement('canvas');cv.className='c3';cv.width=288;cv.height=384;cv.setAttribute('role','img');cv.setAttribute('aria-label','Karakter '+DB.cur);bd.prepend(cv);
 C3.startLive(cv,{st:isTK(S.stg)?'tk':'sd',g:P().av||'m',acc:P().acc||'',sc:S.stg==='tka'?.85:1})};
const _j0=jump;
jump=function(m,a,b,cn){const L=C3.live,cv=L&&L.cv;if(!cv||!cv.isConnected)return _j0(m,a,b,cn);
 const sh=m.querySelector('.sh'),T=1000,H=140;let done=0;
 L.P={mode:'crouch',sx:1.12,sy:.8};
 setTimeout(()=>{L.P={mode:'jump'};const t0=performance.now();
  requestAnimationFrame(function f(now){const k=Math.min(1,(now-t0)/T);
   m.style.left=(a.x+(b.x-a.x)*k)+'px';m.style.top=(a.y+(b.y-a.y)*k)+'px';
   const up=Math.sin(Math.PI*k);cv.style.transform=`translateY(${-up*H}px)`;L.P={mode:'jump',spin:k*Math.PI*2,y:0};
   if(sh)sh.style.transform=`scale(${1-.45*up})`;
   if(k>.5&&!done){done=1;if(cn){cn.classList.add('got','pop');beep(988,.15,'sine')}}
   if(k<1)requestAnimationFrame(f);else{
    cv.style.transform='';L.P={mode:'crouch',sx:1.15,sy:.78};
    setTimeout(()=>{L.P={mode:'cheer'};setTimeout(()=>{L.P={mode:'idle'};m.classList.add('idle')},1400)},160);
    const r=m.getBoundingClientRect();confetti(r.left+r.width/2,r.top+r.height*.55);sWIN()}})},170)};
})();
