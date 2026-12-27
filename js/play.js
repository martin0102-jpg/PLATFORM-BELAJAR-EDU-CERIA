/* Edu Ceria v8: interaktivitas kuis + gambar emoji + objek dunia yang bisa diketuk */
(function(){
const $=s=>document.querySelector(s),vib=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
const NOEMO=['home','stage','subject','map','cap'],appEl=document.getElementById('app');
/* 1. emoji -> gambar sungguhan (Twemoji) supaya soal gambar selalu tampil */
let rq=0;const runE=()=>{rq=0;if(!NOEMO.includes(S.scr))emojify(appEl)};
new MutationObserver(()=>{if(!rq)rq=requestAnimationFrame(runE)}).observe(appEl,{childList:true,subtree:true,characterData:true});
const pk2=a=>a[Math.floor(Math.random()*a.length)];
const SAY={start:['Baca soalnya pelan-pelan ya! 📖','Kamu pasti bisa! 💪','Ayo berpikir dulu… 🤔','Aku semangat menemanimu! ✨'],ok:['Hebat! 🎉','Yeay, benar! ⭐','Pintar sekali! 👏','Mantap! 🌟'],no:['Tidak apa-apa, ayo semangat! 💪','Belum tepat, pelajari jawabannya ya.','Salah itu bagian dari belajar! 🌈']};
const SP=()=>({st:isTK(S.stg)?'tk':'sd',g:P().av||'m',acc:P().acc||'',sc:S.stg==='tka'?.85:1});
function bubble(t){const b=$('.buddy .bb');if(b){b.textContent=t;b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')}}
function mode(m,ms){const L=window.C3&&C3.live;if(!L||!L.cv.isConnected||!L.cv.classList.contains('c3b'))return;L.P={mode:m};clearTimeout(L.tm);if(ms)L.tm=setTimeout(()=>{if(C3.live===L)L.P={mode:'idle'}},ms)}
const unans=()=>Q&&Q.ans.length===Q.i;
const ALPHA='abcdefghijklmnopqrstuvwxyz';
/* 2. perkaya layar kuis */
function enhance(){
 if(S.scr!=='quiz'||!Q)return;const q=Q.qs[Q.i],fr=$('.qz .frame');if(!fr)return;const tk=isTK(S.stg);
 const bd=document.createElement('div');bd.className='buddy';bd.innerHTML='<canvas class="c3b" width="216" height="288"></canvas><div class="bcol"><div class="bb"></div><div class="vctl"><button class="vbtn" data-act="vo"></button><button class="vbtn" data-act="vre">🔁 Dengar lagi</button></div></div>';fr.parentNode.insertBefore(bd,fr);syncVO();
 if(window.C3&&C3.ok){C3.startLive(bd.firstChild,SP());mode('think',1900)}else bd.firstChild.remove();
 bubble(pk2(SAY.start));
 /* bantuan */
 const tl=document.createElement('div');tl.className='tools';const hl=2-(Q.hn||0);
 tl.innerHTML=(q.t==='mc'?`<button class="tool" data-act="f50" ${Q.f5?'disabled':''}>🪄 50:50</button>`:'')+`<button class="tool" data-act="hint" ${hl>0?'':'disabled'}>💡 Petunjuk (${Math.max(0,hl)})</button><span class="th" aria-live="polite"></span>`;
 (q.t==='mc'?$('#ops'):$('.ans')).insertAdjacentElement('afterend',tl);
 /* ketuk untuk menghitung */
 const pic=$('.qz .pic');
 if(pic&&/Ada berapa|Hitung gambarnya|Berapa semuanya|Berapa banyak/i.test(q.q)){emojify(pic);const ims=[...pic.querySelectorAll('img.em')];
  if(ims.length>1){ims.forEach(im=>{im.classList.add('ct');im.tabIndex=0;im.setAttribute('role','button')});pic.insertAdjacentHTML('beforeend','<div class="cnt">Ketuk gambar untuk menghitung: <b id="cn">0</b></div>')}}
 /* papan angka / huruf */
 const ti=$('#ti');
 if(q.t==='txt'&&ti){const num=/^\d+$/.test(q.ans),ac=squash(q.ans),coarse=matchMedia('(pointer:coarse)').matches;
  if(num&&(tk||coarse)){ti.inputMode='none';ti.blur();$('.ans').insertAdjacentHTML('beforebegin','<div class="keypad">'+[1,2,3,4,5,6,7,8,9,'⌫',0,'✔'].map(k=>`<button class="key ${k==='✔'?'okk':''}" data-act="key" data-v="${k}">${k}</button>`).join('')+'</div>')}
  else if(!num&&tk&&/^[a-z]{1,12}$/.test(ac)){ti.inputMode='none';ti.blur();
   const ex=[...ALPHA].filter(c=>!ac.includes(c)).sort(()=>Math.random()-.5).slice(0,Math.min(3,Math.max(2,12-ac.length)));
   const tiles=[...ac,...ex].map((c,i)=>({c,i})).sort(()=>Math.random()-.5);
   $('.ans').insertAdjacentHTML('beforebegin',`<div class="slots" id="sl">${[...ac].map((_,i)=>`<button class="slot" data-act="slot" data-v="${i}" aria-label="Kotak huruf ${i+1}"></button>`).join('')}</div><div class="tiles" id="tl">${tiles.map(t=>`<button class="tile2" data-act="tile" data-v="${t.i}" data-c="${t.c}">${t.c.toUpperCase()}</button>`).join('')}</div>`);
   $('#sl').dataset.n=ac.length}}
 /* seret jawaban */
 if(q.t==='mc'&&q.big)$('#ops').insertAdjacentHTML('beforebegin','<div class="dz"><span>🎯</span> Seret gambar jawabannya ke sini, atau cukup ketuk gambarnya</div>');
 /* hitung mundur */
 if(Q.i===0&&!Q.cd)countdown();
 autoRead();
}
function countdown(){Q.cd=1;const o=document.createElement('div');o.className='cdn';o.innerHTML='<div class="cn"></div>';document.body.appendChild(o);let n=3;
 const t=()=>{if(!o.isConnected)return;const c=o.firstChild;c.className='cn';void c.offsetWidth;c.className='cn go';if(n>0){c.textContent=n;beep(440+(3-n)*130,.12);n--;setTimeout(t,560)}else{c.textContent='Mulai!';beep(988,.25);setTimeout(()=>o.remove(),600)}};t();o.onclick=()=>o.remove()}
let rtok=0;
function autoRead(){const my=++rtok,i0=Q.i;let tries=0;const go1=()=>{if(my!==rtok||S.scr!=='quiz'||Q.i!==i0)return;if(document.querySelector('.cdn')&&tries++<30)return setTimeout(go1,200);if(VO.on&&unans())speak(speakQ(Q.qs[Q.i]))};setTimeout(go1,650)}
function fbText(){const fb=$('#fb');if(!fb)return'';const c=fb.cloneNode(true);c.querySelectorAll('button,img').forEach(x=>x.remove());const main=(c.querySelector('.fb span')||c.querySelector('.fb')||{textContent:''}).textContent.replace(/\s+/g,' ').trim();const why=c.querySelector('.why');const w=why?[...why.children].map(x=>x.textContent.replace(/\s+/g,' ').trim()).filter(Boolean).join('. '):'';return(main+(w?'. '+w:'')).replace(/(\d+)\s?x\b/gi,'$1 kali').replace(/\.\s*\./g,'.')}
const _qz=quiz;quiz=function(){_qz();enhance()};
const _an=answer;answer=function(ok,q,idx){_an(ok,q,idx);vib(ok?35:[70,40,70]);mode(ok?'cheer':'sad',1900);bubble(pk2(ok?SAY.ok:SAY.no));document.querySelectorAll('.tile2,.slot,.key,.tool').forEach(b=>b.disabled=true);rtok++;if(VO.on)setTimeout(()=>{if(S.scr==='quiz'){const t=fbText();speak(ok&&!/benar/i.test(t)?t+' Jawabanmu benar!':t)}},350)};
/* 3. aksi */
function fillTi(){const sl=$('#sl'),ti=$('#ti');if(!sl||!ti)return;ti.value=[...sl.children].map(b=>b.dataset.c||'').join('')}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]'),a=b&&b.dataset.act,q=Q&&Q.qs&&Q.qs[Q.i];
 if(a==='vo'){setVO(!VO.on);if(S.scr==='quiz'){bubble(VO.on?'Suara menyala! Aku bacakan ya 🗣️':'Suara dimatikan 🤐');if(VO.on&&unans())speak(speakQ(q))}return}
 if(a==='vre'&&q){speak(speakQ(q));bubble('Aku ulangi ya 🔁');return}
 if(a==='f50'&&unans()&&!Q.f5){Q.f5=1;b.disabled=true;const op=[...document.querySelectorAll('#ops .opt')],w=op.map((o,i)=>i).filter(i=>i!==q.a&&!op[i].classList.contains('gone')).sort(()=>Math.random()-.5).slice(0,2);w.forEach(i=>{op[i].classList.add('gone');op[i].disabled=true});$('.th').textContent='Dua jawaban salah dibuang!';bubble('Sisa dua pilihan, ayo pilih! 😉');beep(700,.1)}
 if(a==='hint'&&unans()&&(Q.hn||0)<2){Q.hn=(Q.hn||0)+1;b.textContent=`💡 Petunjuk (${2-Q.hn})`;if(Q.hn>=2)b.disabled=true;const th=$('.th');
  if(q.t==='mc'){const op=[...document.querySelectorAll('#ops .opt')],w=op.map((o,i)=>i).filter(i=>i!==q.a&&!op[i].classList.contains('gone'));if(w.length>1){const i=w[Math.floor(Math.random()*w.length)];op[i].classList.add('gone');op[i].disabled=true;th.textContent='Satu jawaban salah dibuang!'}else th.textContent='Sudah tinggal sedikit pilihan, kamu pasti bisa!'}
  else{const a0=String(q.ans),k=Q.hn;const shown=[...a0].map((c,i)=>/[a-z0-9]/i.test(c)&&i<k?c:(/[a-z0-9]/i.test(c)?'_':c)).join(' ');th.textContent=`Petunjuk: ${shown}  (${squash(a0).length} huruf/angka)`}
  bubble('Semoga petunjuknya membantu! 💡');beep(660,.1);vib(15)}
 if(a==='key'&&unans()){const ti=$('#ti'),v=b.dataset.v;if(v==='⌫')ti.value=ti.value.slice(0,-1);else if(v==='✔')document.querySelector('[data-act=chk]').click();else ti.value+=v;beep(500,.04)}
 if(a==='tile'&&unans()&&!b.disabled){const sl=$('#sl'),e0=[...sl.children].find(s=>!s.dataset.c);if(e0){e0.dataset.c=b.dataset.c;e0.textContent=b.dataset.c.toUpperCase();e0.dataset.t=b.dataset.v;b.disabled=true;b.classList.add('used');fillTi();beep(560+Math.random()*120,.05);if(![...sl.children].some(s=>!s.dataset.c))document.querySelector('[data-act=chk]').classList.add('pulse')}}
 if(a==='slot'&&unans()&&b.dataset.c){const t=[...document.querySelectorAll('.tile2')].find(x=>x.dataset.c===b.dataset.c&&x.disabled);if(t){t.disabled=false;t.classList.remove('used')}b.dataset.c='';b.textContent='';delete b.dataset.t;fillTi();beep(380,.04)}
 const ct=e.target.closest('.ct');if(ct&&!ct.classList.contains('on')&&unans()){ct.classList.add('on');const c=$('#cn');c.textContent=+c.textContent+1;beep(420+60*(+c.textContent),.07);vib(8)}
 /* objek dunia */
 const g=e.target.closest('.wo .g');if(g){const mw=document.getElementById('mw'),r=g.getBoundingClientRect(),m=mw.getBoundingClientRect();g.parentNode.classList.remove('poke');void g.offsetWidth;g.parentNode.classList.add('poke');document.querySelectorAll('.wb').forEach(x=>x.remove());
  const w=document.createElement('div');w.className='wb';w.textContent=g.dataset.f;const cx=Math.max(100,Math.min(m.width-100,r.left+r.width/2-m.left));const below=r.top-m.top<90;w.style.left=cx+'px';w.style.top=(below?r.bottom-m.top+4:r.top-m.top-8)+'px';if(!below)w.style.transform='translate(-50%,-100%)';else w.style.transform='translate(-50%,0)';mw.appendChild(w);setTimeout(()=>w.remove(),5200);beep(660,.08);beep(880,.1);vib(15);if(VO.on)speak(g.dataset.f)}
});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('.ct,.wo .g')){e.preventDefault();e.target.click()}});
/* seret & lepas */
let drag=null;const inDz=(x,y)=>{const dz=$('.dz');if(!dz)return false;const r=dz.getBoundingClientRect();return x>r.left&&x<r.right&&y>r.top&&y<r.bottom};
document.addEventListener('pointerdown',e=>{const o=e.target.closest('.opt.big');if(!o||!unans()||o.disabled)return;drag={o,x:e.clientX,y:e.clientY,on:0}});
document.addEventListener('pointermove',e=>{if(!drag)return;if(!drag.on&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>10){drag.on=1;const g=drag.o.cloneNode(true);g.classList.add('ghost');g.style.width=drag.o.offsetWidth+'px';document.body.appendChild(g);drag.g=g;drag.o.classList.add('dragging');vib(10)}
 if(drag.on){drag.g.style.left=e.clientX+'px';drag.g.style.top=e.clientY+'px';const dz=$('.dz');dz&&dz.classList.toggle('hot',inDz(e.clientX,e.clientY))}});
const endDrag=e=>{if(!drag)return;const d=drag;drag=null;if(!d.on)return;d.g.remove();d.o.classList.remove('dragging');const dz=$('.dz');dz&&dz.classList.remove('hot');
 if(inDz(e.clientX,e.clientY)){d.o.click()}else{d.o.dataset.nd=1;setTimeout(()=>{delete d.o.dataset.nd},80)}};
document.addEventListener('pointerup',endDrag);document.addEventListener('pointercancel',endDrag);
document.addEventListener('click',e=>{const o=e.target.closest('.opt.big');if(o&&o.dataset.nd){e.stopPropagation();e.preventDefault()}},true);
const _rs=result;const STAR_MODES=['star0','star1','star2','star3'];
const STAR_TXT={star0:'Yuk coba lagi, kamu pasti bisa! 💪',star1:'Bagus! 1 bintang ⭐ — tepuk tangan untukmu 👏',star2:'Hebat! 2 bintang ⭐⭐ — kamu bersorak gembira! 🎉',star3:'Luar biasa! 3 bintang ⭐⭐⭐ — kamu senang sekali! 🏆'};
function starsOfResult(){const sc=Q?Q.sc:0;return sc>=10?3:sc>=8?2:sc>=PASS?1:0}
function starMode(){return STAR_MODES[starsOfResult()]}
function resCharHTML(){
  const mode=starMode(),st=starsOfResult();
  const stTxt=STAR_TXT[mode];
  if(window.C3&&C3.ok){
    return '<canvas id="resC3" width="288" height="384" role="img" aria-label="Karakter Edu Ceria mendapat '+st+' bintang" style="width:min(220px,60vw);height:auto"></canvas>'
      +'<p class="res-star-note">'+stTxt+'</p>';
  }
  const imgSrc=(typeof C3!=='undefined'&&C3.ok&&C3.img)?C3.img(isTK(S.stg)?'tk':'sd',P().av||'m',P().acc||'',S.stg==='tka'?.85:1,mode):charImg();
  return '<img class="big" src="'+imgSrc+'" alt="Karakter Edu Ceria mendapat '+st+' bintang" style="width:min(220px,60vw)">'
    +'<p class="res-star-note">'+stTxt+'</p>';
}
result=function(){
  _rs();
  const holder=document.getElementById('resChar');
  if(holder){ holder.innerHTML=resCharHTML(); }
  if(window.C3&&C3.ok){
    const cv=document.getElementById('resC3');
    if(cv){ const L=C3.startLive(cv,SP()); if(L)L.P={mode:starMode()}; }
  }
  if(VO.on&&Q){const sc=Q.sc,ok=sc>=PASS;setTimeout(()=>{if(S.scr==='result')speak(DB.cur+', '+(ok?'hebat sekali! Kamu berhasil.':'ayo coba lagi, kamu pasti bisa!')+' Nilaimu '+sc+' dari 10.')},500)}
};
})();
