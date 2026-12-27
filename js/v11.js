/* Edu Ceria v11: hapus profil, tombol kembali halus (+ tombol Kembali HP), daftar pelajaran carousel lengkung / kotak 4-3, dialog dan toast */
(function(){
const $=s=>document.querySelector(s);
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const vib=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
const mod=(a,n)=>((a%n)+n)%n;

/* ---------- toast ---------- */
function toast(msg,ico){const t=document.createElement('div');t.className='tst';t.setAttribute('role','status');t.innerHTML=`<span>${ico||'✨'}</span><b>${esc(msg)}</b>`;document.body.appendChild(t);emojify(t);
 requestAnimationFrame(()=>t.classList.add('on'));setTimeout(()=>{t.classList.remove('on');setTimeout(()=>t.remove(),420)},2800)}
window.toast=toast;

/* ---------- dialog (pengganti confirm bawaan browser) ---------- */
function ask(o){return new Promise(res=>{
 const prev=document.activeElement,a=2+Math.floor(Math.random()*8),b=3+Math.floor(Math.random()*7);
 const d=document.createElement('div');d.id='dlg';d.setAttribute('role','alertdialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-labelledby','dlg-t');
 d.innerHTML=`<div class="dlg-b"><div class="dlg-e">${o.emoji||'❓'}</div><h3 id="dlg-t">${o.title}</h3><p>${o.body||''}</p>${o.gate?`<label class="dlg-g" for="dlg-i">Minta bantuan orang dewasa: <b>${a} + ${b} = ?</b></label><input id="dlg-i" inputmode="numeric" pattern="[0-9]*" maxlength="3" autocomplete="off" aria-label="Jawaban penjumlahan">`:''}<div class="dlg-r">${o.solo?'':`<button class="dlg-c" data-r="0">${o.cancel||'Batal'}</button>`}<button class="dlg-o${o.danger?' dng':''}" data-r="1"${o.gate?' disabled':''}>${o.ok||'Ya'}</button></div></div>`;
 document.body.appendChild(d);emojify(d);
 const ok=d.querySelector('.dlg-o'),inp=d.querySelector('#dlg-i');
 const kd=e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close(false)}
  else if(e.key==='Tab'){const f=[...d.querySelectorAll('button:not([disabled]),input')];if(!f.length)return;e.preventDefault();const i=f.indexOf(document.activeElement);f[mod(i+(e.shiftKey?-1:1),f.length)].focus()}
  else if(e.key==='Enter'&&inp&&document.activeElement===inp&&!ok.disabled){e.preventDefault();close(true)}};
 const close=v=>{document.removeEventListener('keydown',kd,true);d.classList.remove('on');setTimeout(()=>d.remove(),240);try{prev&&prev.isConnected&&prev.focus()}catch(e){}res(v)};
 document.addEventListener('keydown',kd,true);
 d.addEventListener('click',e=>{const r=e.target.closest('[data-r]');if(r)close(r.dataset.r==='1');else if(e.target===d)close(false)});
 if(inp)inp.addEventListener('input',()=>{ok.disabled=+inp.value.trim()!==a+b});
 requestAnimationFrame(()=>{d.classList.add('on');(inp||d.querySelector('.dlg-c')||d.querySelector('.dlg-o')).focus()})})}
window.askDlg=ask;

/* ---------- hapus profil ---------- */
const starsOfP=q=>{let s=0;Object.values((q&&q.prog)||{}).forEach(v=>Object.values(v).forEach(x=>s+=x.stars||0));return s};
function delPlayer(name){const q=DB.players[name];if(!q)return;
 ask({emoji:'🗑️',title:`Hapus profil ${esc(name)}?`,body:`Semua bintang (${starsOfP(q)} ⭐), stiker, lencana, dan capaian <b>${esc(name)}</b> akan dihapus dari perangkat ini dan <b>tidak bisa dikembalikan</b>.`,ok:'Ya, hapus',cancel:'Batal',danger:1,gate:1}).then(yes=>{
  if(!yes)return;delete DB.players[name];if(DB.cur===name)DB.cur='';save();try{speechSynthesis.cancel()}catch(e){}
  toast(`Profil ${name} sudah dihapus`,'🗑️');vib(30);document.body.dataset.dir='back';go(S.scr==='who'?'who':'home')})}
window.delPlayer=delPlayer;

/* ---------- tombol kembali: arah animasi, tombol Kembali di HP, tombol Esc ---------- */
const BACKSEL='#app .bk,#app .xq';
document.addEventListener('click',e=>{if(e.target.closest('.bk,.xq'))document.body.dataset.dir='back'},true);
/* konfirmasi sebelum keluar kuis */
document.addEventListener('click',e=>{const b=e.target.closest('[data-act="lvback"]');if(!b||b.dataset.ok||S.scr!=='quiz'||!window.Q||Q.ans.length<1)return;
 e.stopPropagation();e.preventDefault();ask({emoji:'🚪',title:'Keluar dari kuis?',body:'Jawabanmu di level ini belum tersimpan.',ok:'Ya, keluar',cancel:'Lanjut main'}).then(y=>{if(y){b.dataset.ok='1';b.click()}})},true);
/* aksi hapus profil */
document.addEventListener('click',e=>{const b=e.target.closest('[data-act="pdel"],[data-act="pdelcur"]');if(!b)return;e.stopPropagation();e.preventDefault();delPlayer(b.dataset.act==='pdel'?b.dataset.v:DB.cur)},true);
document.addEventListener('keydown',e=>{if(e.key!=='Escape'||document.getElementById('dlg')||document.getElementById('ov'))return;const b=document.querySelector(BACKSEL);if(b&&!/INPUT|TEXTAREA/.test((e.target||{}).tagName||'')){e.preventDefault();b.click()}});
/* tombol Kembali bawaan HP / browser: mundur satu layar, bukan keluar dari aplikasi */
let armed=0;try{history.replaceState({e:0},'');history.pushState({e:1},'')}catch(e){}
addEventListener('popstate',()=>{if(document.getElementById('dlg')){history.pushState({e:1},'');return}
 const b=document.querySelector(BACKSEL);
 if(b){history.pushState({e:1},'');b.click();return}
 if(document.body.classList.contains('on')&&S.scr!=='home'){history.pushState({e:1},'');document.body.dataset.dir='back';go('home');return}
 if(Date.now()-armed>2200){armed=Date.now();history.pushState({e:1},'');toast('Tekan Kembali sekali lagi untuk keluar','👋')}});

/* ---------- zona orang tua di layar Capaian ---------- */
const _r11=render;render=function(){_r11();
 if(S.scr==='cap'&&DB.cur){const pn=app.querySelector('.panel');pn&&pn.insertAdjacentHTML('beforeend',`<div class="zone"><div><b>Zona orang tua</b><small>Hapus profil ini beserta semua bintang dan capaiannya dari perangkat.</small></div><button class="dng-b" data-act="pdelcur"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12M10 11v5M14 11v5"/></svg>Hapus profil ${esc(DB.cur)}</button></div>`)}};

/* ====================================================================
   DAFTAR PELAJARAN: carousel lengkung (geser tanpa ujung) atau kotak seimbang 4-3
   ==================================================================== */
const SJC={ber:['#ff6b8b','#7a1f45'],huruf:['#4c8dff','#14307f'],dunia:['#2fbf6b','#0d4a2d'],warna:['#ffb02e','#8a4a00'],tubuh:['#ff8a5c','#7a2a12'],ingtk:['#2fb4d8','#0a4a63'],agtk:['#f0b429','#7a4b00'],
 mat:['#ff6b8b','#7a1f45'],indo:['#ff9a3d','#7a3a00'],ipa:['#2fbf6b','#0d4a2d'],ips:['#7bc043','#2c5a0a'],ppkn:['#e63946','#6b0f1a'],ing:['#4c8dff','#14307f'],seni:['#b06bff','#44207f'],pjok:['#ff7a2e','#7a2c00'],agama:['#f0b429','#7a4b00']};
const VKEY='educeria_sjv',getV=()=>{try{return localStorage.getItem(VKEY)==='grid'?'grid':'arc'}catch(e){return'arc'}},setV=v=>{try{localStorage.setItem(VKEY,v)}catch(e){}};
const thOf=id=>id==='tka'||id==='tkb'?id:+id.slice(2)<=2?'sd12':+id.slice(2)<=4?'sd34':'sd56';
const IC_ARC='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17C6 8 18 8 21 17"/><circle cx="4" cy="16" r="1.6"/><circle cx="12" cy="9.4" r="1.9"/><circle cx="20" cy="16" r="1.6"/></svg>',
 IC_GRID='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.8"/></svg>';
let SJ=null;

subject=function(){
 const st=stgOf(S.stg),L=isTK(S.stg)?SUB.tk:SUB.sd,N=L.length,v=getV(),pl=P();
 const pr=L.map(s=>{const p=pl.prog[S.stg+'|'+s.id]||{};let d=0,sc=0;Object.values(p).forEach(x=>{if(x.best>=PASS)d++;sc+=x.stars||0});return{d,sc}});
 const col=i=>SJC[L[i].id]||['#4c8dff','#14307f'];
 let start=Math.max(0,L.findIndex(x=>x.id===S.sub));
 const wt=(window.TW&&TW[thOf(S.stg)])||null,gc=wt?[wt.nd[0],wt.nd[2]]:['#4c8dff','#14307f'],c0=v==='arc'?col(start):gc;
 const bk=back(isTK(S.stg)?'pickTK':'pickSD','Pilih Kelas');
 const toggle=`<div class="sj-vw" role="group" aria-label="Pilih tampilan daftar"><button data-act="sjv" data-v="arc" aria-pressed="${v==='arc'}">${IC_ARC}<span>Lengkung</span></button><button data-act="sjv" data-v="grid" aria-pressed="${v==='grid'}">${IC_GRID}<span>Kotak</span></button></div>`;
 const head=`<div class="sj-hd"><div><h2>${st.n} – Pilih Pelajaran</h2><p>${v==='arc'?'Geser atau ketuk lingkaran, lalu tekan MAIN.':'Mau belajar apa hari ini?'}</p></div>${toggle}</div>`;
 let body;
 if(v==='arc'){
  body=`<div class="sj-stage" id="sjs" tabindex="0" role="group" aria-roledescription="carousel" aria-label="Daftar pelajaran. Geser atau ketuk lingkaran untuk berpindah.">
   <div class="sj-win" aria-hidden="true"><span class="sj-sat s1"></span><span class="sj-sat s2"></span><span class="sj-sat s3"></span></div>
   ${L.map((s,i)=>`<button class="sj-it" data-i="${i}" tabindex="-1" aria-label="${esc(s.n)}" style="--g:${s.g}"><span class="sj-ic">${s.e}</span>${pr[i].d>=NL?'<em class="sj-ok" aria-label="Selesai">✓</em>':''}<i class="sj-lb">${esc(s.n)}</i></button>`).join('')}
   <!-- tombol panah carousel dihapus: navigasi cukup geser atau ketuk lingkaran --></div>
   <div class="sj-info" id="sji" aria-live="polite"></div>`}
 else{
  const k=Math.ceil(N/2),rows=N<=4?[L.map((_,i)=>i)]:[L.map((_,i)=>i).slice(0,k),L.map((_,i)=>i).slice(k)];
  body=`<div class="sg">${rows.map(r=>`<div class="sg-r">${r.map(i=>{const s=L[i],p=pr[i],pc=Math.round(p.d/NL*100);return`<button class="sgc" data-act="sub" data-v="${s.id}" style="--g:${s.g}"><span class="sgc-t"><em style="left:9px;top:7px">${s.x[0]}</em><em style="right:10px;top:12px">${s.x[1]}</em><em style="left:14px;bottom:6px">${s.x[2]}</em><span>${s.e}</span></span><b>${esc(s.n)}</b><small>Level selesai: ${p.d}/${NL}</small><div class="wc-meter"><i style="width:${pc}%"></i></div></button>`}).join('')}</div>`).join('')}</div>`}
 app.innerHTML=`<section class="sj" data-v="${v}" id="sj" style="--c1:${c0[0]};--c2:${c0[1]}"><div class="sj-bg" aria-hidden="true"><i></i><i></i><i></i></div>${bk}${head}${body}</section>`;
 emojify(app);SJ=null;if(v==='arc')arc(L,pr,col,start,N)};

/* kendali carousel */
function arc(L,pr,col,start,N){
 const sj=$('#sj'),stg=$('#sjs'),its=[...stg.querySelectorAll('.sj-it')],info=$('#sji'),sats=[...stg.querySelectorAll('.sj-sat')];
 let pos=start,target=start,drag=null,raf=0,act=-1,G;
 const geo=()=>{const W=stg.clientWidth,nr=W<560,vis=nr?2:3,size=Math.max(64,Math.min(118,W*(nr?.19:.092))),xmax=W*(nr?.405:.43),Rr=W*(nr?1:1.02),phi=Math.asin(Math.min(.96,xmax/Rr))/vis,cy=Math.round(size*1.12),drop=Rr*(1-Math.cos(vis*phi)),Hh=Math.round(cy+Math.max(size*.75+16,drop+size*.3+(nr?30:38)));
  return{W,Hh,nr,vis,size,Rr,phi,cy,step:W*(nr?.2:.115)}};
 function layout(){G=G||geo();const{vis,Rr,phi,size,cy}=G;stg.style.setProperty('--sz',size+'px');stg.style.setProperty('--cy',cy+'px');stg.style.height=G.Hh+'px';
  its.forEach((el,i)=>{let d=mod(i-pos,N);if(d>N/2)d-=N;const ad=Math.abs(d),x=Rr*Math.sin(d*phi)+Math.sign(d)*Math.min(ad,1)*size*.15,y=Rr*(1-Math.cos(d*phi)),s=Math.max(.5,1.5-.3*Math.min(ad,3)),op=ad<=vis?1:Math.max(0,1-(ad-vis)*1.7);
   el.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%) scale(${s.toFixed(3)})`;el.style.opacity=op.toFixed(2);el.style.zIndex=String(100-Math.round(ad*12));
   el.style.visibility=op<.02?'hidden':'visible';el.style.setProperty('--s',s.toFixed(3));el.style.setProperty('--lb',(ad>.4&&ad<(G.nr?1.5:vis+.6)?Math.min(1,(ad-.4)*2.2)*op:0).toFixed(2))})}
 const infoHTML=i=>{const s=L[i],p=pr[i];return`<h3 class="sj-nm">${esc(s.n)}</h3><div class="sj-pr"><div class="sj-ps" role="img" aria-label="Level selesai ${p.d} dari ${NL}">${Array.from({length:NL},(_,k)=>`<i class="${k<p.d?'on':''}"></i>`).join('')}</div><small>${p.d}/${NL} level · ⭐ ${p.sc}/${NL*3}</small></div><button class="mn-play sm sj-go" data-act="sub" data-v="${s.id}"><i><em class="tri"></em></i><b>${p.d?'LANJUT':'MAIN'}</b></button>`};
 function setAct(i,first){if(i===act)return;act=i;const c=col(i);sj.style.setProperty('--c1',c[0]);sj.style.setProperty('--c2',c[1]);
  info.innerHTML=infoHTML(i);emojify(info);if(!first){info.classList.remove('pop');void info.offsetWidth;info.classList.add('pop')}
  its.forEach((el,k)=>el.classList.toggle('is-act',k===i));
  sats.forEach((e,k)=>{e.textContent=L[i].x[k]||'';e.style.animation='none';void e.offsetWidth;e.style.animation=''});emojify(stg.querySelector('.sj-win'));
  if(!first){popS();vib(8)}}
 function tick(){raf=0;if(!stg.isConnected||S.scr!=='subject'){SJ=null;return}
  if(!drag){const dl=target-pos;pos=Math.abs(dl)<.002||RM?target:pos+dl*.17}
  layout();setAct(mod(Math.round(pos),N));if(drag||pos!==target)raf=requestAnimationFrame(tick)}
 const kick=()=>{if(!raf)raf=requestAnimationFrame(tick)};
 const go2=dd=>{target=Math.round(target)+dd;kick()};
 const pick=()=>{const i=mod(Math.round(pos),N);popS();vib(14);go('map',{sub:L[i].id})};
 SJ={go2,pick};
 stg.addEventListener('pointerdown',e=>{drag={x:e.clientX,p:pos,id:e.pointerId,moved:0,vx:0,lx:e.clientX,lt:performance.now()}});
 stg.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;if(!drag.moved&&Math.abs(dx)>7){drag.moved=1;try{stg.setPointerCapture(drag.id)}catch(_){}}
  if(drag.moved){pos=target=drag.p-dx/G.step;const n=performance.now();drag.vx=.7*drag.vx+.3*(e.clientX-drag.lx)/Math.max(1,n-drag.lt);drag.lx=e.clientX;drag.lt=n;kick()}});
 const end=()=>{if(!drag)return;const d=drag;drag=null;if(d.moved){stg.dataset.just='1';setTimeout(()=>delete stg.dataset.just,80);target=Math.round(pos-Math.max(-2.5,Math.min(2.5,d.vx*240/G.step)));kick()}};
 stg.addEventListener('pointerup',end);stg.addEventListener('pointercancel',end);
 stg.addEventListener('click',e=>{if(stg.dataset.just)return;const it=e.target.closest('.sj-it');if(!it)return;
  const i=+it.dataset.i,a=mod(Math.round(pos),N);if(i===a)pick();else{let dd=i-a;if(dd>N/2)dd-=N;if(dd<-N/2)dd+=N;go2(dd)}});
 stg.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go2(1)}else if(e.key==='ArrowLeft'){e.preventDefault();go2(-1)}else if(e.key==='Enter'||e.key===' '){e.preventDefault();pick()}});
 let lw=0;stg.addEventListener('wheel',e=>{const h=Math.abs(e.deltaX)>Math.abs(e.deltaY);if(!h&&document.scrollingElement.scrollHeight>innerHeight+6)return;e.preventDefault();if(Date.now()-lw<140)return;lw=Date.now();go2((h?e.deltaX:e.deltaY)>0?1:-1)},{passive:false});
 const ro=new ResizeObserver(()=>{G=null;layout()});ro.observe(stg);
 layout();setAct(start,true);requestAnimationFrame(()=>{layout();stg.classList.add('rdy')});
 /* sapaan pertama: geser sedikit supaya terasa hidup */
 if(!RM&&!S.sub){setTimeout(()=>{if(SJ&&!drag&&target===start){target=start+1;kick();setTimeout(()=>{if(SJ&&!drag&&target===start+1){target=start;kick()}},650)}},700)}}
document.addEventListener('keydown',e=>{if(!SJ||S.scr!=='subject'||document.getElementById('dlg')||/INPUT|TEXTAREA|BUTTON/.test((e.target||{}).tagName||''))return;if(e.key==='ArrowRight'){e.preventDefault();SJ.go2(1)}else if(e.key==='ArrowLeft'){e.preventDefault();SJ.go2(-1)}else if(e.key==='Enter'){e.preventDefault();SJ.pick()}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-act="sjv"]');if(!b)return;e.stopPropagation();e.preventDefault();if(b.dataset.v===getV())return;setV(b.dataset.v);popS();document.body.dataset.dir='fwd';render()},true);
/* "Pemain baru": ganti ikon + yang gelap dengan gambar vektor */
})();
