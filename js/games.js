/* Edu Ceria v11: pembungkus game. Kuis menjadi pertarungan melawan monster "Si Lupa", Koin Ceria, Pusat Game
   (Balon Pintar, Tangkap Jawaban, Cocokkan Kartu, Susun Kata) dan Peti Ajaib. Semua soal diambil dari bank soal kurikulum yang sama. */
(function(){
const $=s=>document.querySelector(s),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const vib=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const coins=()=>(DB.cur&&P()&&P().coins)||0;
function addCoins(n){if(!DB.cur||!n)return;P().coins=coins()+n;save()}

/* ---------- monster "Si Lupa" (SVG buatan sendiri) ---------- */
const MCOL=['#8b6cff','#ff6b8b','#27b866','#ff9a3d','#3aa0ff','#e63946'],MNAME=['Si Lupa-Lupa','Kabut Bingung','Gumpalan Keliru','Monster Ragu','Raja Salah Hitung','BOS BESAR SI LUPA'];
function monster(lv){const c=MCOL[(lv-1)%6],k=lv%3,boss=lv>=6,dk=`style="fill:color-mix(in srgb,${c} 74%,#000)"`,ol='stroke="#1b1f4d" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
 const top=k===0?`<path d="M38 44 28 10 60 32Z M102 44 112 10 80 32Z" fill="#fff4c9" ${ol}/>`:k===1?`<path d="M70 30V12" ${ol} fill="none"/><circle cx="70" cy="9" r="8" fill="#ffd35a" ${ol}/>`:`<circle cx="36" cy="42" r="14" fill="${c}" ${ol}/><circle cx="104" cy="42" r="14" fill="${c}" ${ol}/>`;
 return`<svg class="mon" viewBox="0 0 140 140" role="img" aria-label="${MNAME[lv-1]}"><g class="m-b">${top}${boss?`<path d="M44 34 50 12 62 28 70 8 78 28 90 12 96 34Z" fill="#ffc400" ${ol}/>`:''}
 <ellipse cx="46" cy="124" rx="17" ry="9" ${dk} ${ol}/><ellipse cx="94" cy="124" rx="17" ry="9" ${dk} ${ol}/><ellipse cx="18" cy="84" rx="9" ry="14" ${dk} ${ol}/><ellipse cx="122" cy="84" rx="9" ry="14" ${dk} ${ol}/>
 <path d="M30 112C14 90 18 52 44 36 60 26 82 26 98 36 124 52 126 90 110 112 96 128 44 128 30 112Z" fill="${c}" ${ol}/><ellipse cx="70" cy="100" rx="30" ry="20" fill="#fff" opacity=".3"/>
 <g class="m-e"><circle cx="52" cy="66" r="15" fill="#fff" ${ol}/><circle cx="88" cy="66" r="15" fill="#fff" ${ol}/><circle cx="55" cy="68" r="7" fill="#1b1f4d"/><circle cx="85" cy="68" r="7" fill="#1b1f4d"/><circle cx="57" cy="65" r="2.6" fill="#fff"/><circle cx="87" cy="65" r="2.6" fill="#fff"/><path d="M36 48 62 56M104 48 78 56" ${ol} fill="none"/></g>
 <g class="m-x"><path d="M43 57 61 75M61 57 43 75M79 57 97 75M97 57 79 75" stroke="#1b1f4d" stroke-width="5.5" stroke-linecap="round" fill="none"/></g>
 <path class="m-m" d="M50 98Q60 90 70 98 80 90 90 98 84 112 70 112 56 112 50 98Z" fill="#7a1c24" ${ol}/><path class="m-t" d="M60 99 64 106 68 99ZM72 99 76 106 80 99Z" fill="#fff"/></g></svg>`}
const mini=lv=>monster(lv);

/* ---------- kuis jadi pertarungan ---------- */
const hpOf=()=>Math.max(0,PASS-(Q?Q.sc:0));
function hudHTML(){const lv=S.lv||1;return`<div class="bhud" id="bhud"><div class="bm">${monster(lv)}</div><div class="bi"><div class="bn"><b>${MNAME[lv-1]}</b><span>Lv ${lv}</span></div><div class="bhp" role="img" aria-label="Tenaga monster ${hpOf()} dari ${PASS}">${Array.from({length:PASS},(_,i)=>`<i class="${i<hpOf()?'on':''}"></i>`).join('')}</div><small id="bmsg">${hpOf()?`Jawab ${hpOf()} soal lagi dengan benar untuk mengalahkannya!`:'Monster kalah! Terus kumpulkan bintang ⭐'}</small></div><div class="bc"><span class="bco">🪙 <b id="bcn">${(Q&&Q.cn)||0}</b></span><span class="bcm" id="bcm"></span></div></div>`}
const _qz11=quiz;quiz=function(){_qz11();const t=$('.qz .top');if(!t||!Q)return;t.insertAdjacentHTML('afterend',hudHTML());emojify($('#bhud'));if(!hpOf()){const m=$('#bhud .mon');m&&m.classList.add('ko','done')}};
const flt=(host,txt,cls)=>{const e=document.createElement('span');e.className='fl '+(cls||'');e.textContent=txt;host.appendChild(e);setTimeout(()=>e.remove(),1100)};
const _an11=answer;answer=function(ok,q,idx){const was=hpOf();_an11(ok,q,idx);if(!Q||!$('#bhud'))return;
 const mon=$('#bhud .mon'),bm=$('#bhud .bm');Q.cn=Q.cn||0;
 if(ok){const g=10+((Q.st||0)>=3?5:0);Q.cn+=g;flt(bm,'-1','dmg');mon.classList.remove('hit','taunt');void mon.getBoundingClientRect();mon.classList.add('hit');
  $('#bcn').textContent=Q.cn;const cm=$('#bcm');if(Q.st>=2){cm.textContent='🔥 x'+Q.st;cm.classList.remove('p');void cm.offsetWidth;cm.classList.add('p');emojify(cm)}
  document.querySelectorAll('#bhud .bhp i').forEach((e,i)=>e.classList.toggle('on',i<hpOf()));
  if(was>0&&!hpOf()){Q.ko=1;Q.cn+=20;$('#bcn').textContent=Q.cn;setTimeout(()=>{mon.classList.add('ko');flt(bm,'+20 🪙','bonus');$('#bmsg').textContent='Monster kalah! Terus kumpulkan bintang ⭐';confetti(innerWidth/2,innerHeight*.3,70);sWIN();vib([40,30,80]);if(window.toast)toast(MNAME[(S.lv||1)-1]+' kalah!','🏆')},380)}
  else $('#bmsg').textContent=`Kena! Tinggal ${hpOf()} lagi.`}
 else{mon.classList.remove('hit','taunt');void mon.getBoundingClientRect();mon.classList.add('taunt');const cm=$('#bcm');cm.textContent='';$('#bmsg').textContent=hpOf()?`Ayo coba lagi! Monster masih punya ${hpOf()} tenaga.`:'Monster sudah kalah, tinggal selesaikan soalnya.'}};
const _rs11=result;result=function(){_rs11();if(!Q)return;Q.cn=Q.cn||0;const bonus=Q.sc>=10?30:Q.sc>=PASS?10:0;
 if(!Q.paid){Q.paid=1;Q.tot=Q.cn+bonus;addCoins(Q.tot)}
 const r=document.querySelector('.res .row');if(r&&Q.tot)r.insertAdjacentHTML('beforebegin',`<div class="rcoin"><span>🪙</span><b>+${Q.tot} Koin Ceria</b><small>${Q.ko?'Monster '+MNAME[(S.lv||1)-1]+' berhasil dikalahkan! ':''}Total: ${coins()} koin</small></div>`),emojify(app)};

/* ---------- pusat game ---------- */
function stageBest(){let best='tka',m=-1;[...STG.tk,...STG.sd].forEach(s=>{const sub=isTK(s.id)?SUB.tk:SUB.sd;let n=0;sub.forEach(b=>Object.values((P().prog||{})[s.id+'|'+b.id]||{}).forEach(x=>n+=x.plays||0));if(n>m){m=n;best=s.id}});return best}
function pref(){const p=P();p.gp=p.gp||{};if(!p.gp.stg||!stgOf(p.gp.stg))p.gp.stg=(S.stg&&stgOf(S.stg)&&S.stg)||stageBest();
 const L=isTK(p.gp.stg)?SUB.tk:SUB.sd;if(!p.gp.sub||!L.find(x=>x.id===p.gp.sub))p.gp.sub=(S.sub&&L.find(x=>x.id===S.sub)&&S.sub)||L[0].id;return p.gp}
const GM={bal:{n:'Balon Pintar',e:'🎈',d:'Pecahkan balon yang berisi jawaban benar sebelum terbang pergi.',g:'linear-gradient(145deg,#ff8aa8,#ff5d7e)'},
 cat:{n:'Tangkap Jawaban',e:'🧺',d:'Geser keranjangmu untuk menangkap jawaban yang benar.',g:'linear-gradient(145deg,#6fd0ff,#3b8bff)'},
 mem:{n:'Cocokkan Kartu',e:'🃏',d:'Latih ingatan dengan mencari pasangan gambar.',g:'linear-gradient(145deg,#b79bff,#7b5cff)'},
 word:{n:'Susun Kata',e:'🔤',d:'Susun huruf menjadi kata dari gambar.',g:'linear-gradient(145deg,#ffd35a,#ff9d1c)'}};
function scrHub(){const f=pref(),p=P(),gs=p.gs||{},L=isTK(f.stg)?SUB.tk:SUB.sd,key=k=>gs[k+'|'+f.stg+'|'+f.sub]||0;
 const card=(a,v,k)=>{const g=GM[k],b=k==='bal'||k==='cat'?key(k):0;return`<button class="hg" data-act="${a}" data-v="${v}" style="--g:${g.g}"><span class="hg-i">${g.e}</span><b>${g.n}</b><small>${g.d}</small>${b?`<em class="hg-b">🏆 Rekor ${b}</em>`:''}</button>`};
 app.innerHTML=`${back('home','Beranda')}<div class="panel hubp"><div class="hub-top"><div><h2>🎮 Pusat Game</h2><p class="sub">Main sambil belajar! Soalnya sama dengan pelajaran di sekolah.</p></div><div class="hub-coin" aria-label="${coins()} Koin Ceria"><span>🪙</span><b>${coins()}</b><small>Koin Ceria</small></div></div>
 <div class="hub-sel"><label>Kelas<select id="gstg">${[...STG.tk,...STG.sd].map(s=>`<option value="${s.id}"${s.id===f.stg?' selected':''}>${s.n}</option>`).join('')}</select></label><label>Pelajaran<select id="gsub">${L.map(s=>`<option value="${s.id}"${s.id===f.sub?' selected':''}>${s.n}</option>`).join('')}</select></label></div>
 <div class="hub-grid">${card('gplay','bal','bal')}${card('gplay','cat','cat')}${card('gm','mem','mem')}${card('gm','word','word')}</div>
 <button class="chest" data-act="chest"><span class="ch-i">🎁</span><span class="ch-t"><b>Peti Ajaib</b><small>Tukar 60 koin dengan stiker kejutan untuk albummu.</small></span><span class="ch-p">🪙 60</span></button></div>`;emojify(app)}
const CH=60;
function chest(){const p=P();if(coins()<CH){if(window.toast)toast(`Koinmu belum cukup. Kumpulkan ${CH-coins()} koin lagi lewat kuis dan game!`,'🪙');sNO();return}
 const all=Object.values(STK).flat(),own=new Set(Object.values(p.stk||{})),pool=all.filter(e=>!own.has(e)),e=shuf(pool.length?pool:all)[0];
 p.coins=coins()-CH;p.stk=p.stk||{};p.stk['ch|'+Date.now()]=e;save();sWIN();confetti(innerWidth/2,innerHeight/2,80);
 askDlg({emoji:e,title:pool.length?'Stiker baru untukmu!':'Stiker kembar!',body:pool.length?'Stiker ini sudah masuk ke Album Stikerku.':'Kamu sudah punya semua stiker, jadi ini stiker tambahan.',ok:'Asyik!',solo:1}).then(()=>go('hub'))}

/* ---------- mesin game arkade ---------- */
const GAME_ROUNDS=10;
function qpool(stg,sub){const by=[];for(let l=1;l<=NL;l++){let a=[];try{a=buildLevel(stg,sub,l)}catch(e){}by.push(a.filter(q=>q.t==='mc'&&q.o&&q.o.length>=3&&q.o.every(o=>String(o).length<=20)&&String(q.q).length<=110&&(!q.pic||String(q.pic).length<=26)))}return by}
let A=null,raf=0;window.__ga=()=>A;
function newGame(k){const f=pref(),by=qpool(f.stg,f.sub);return{k,stg:f.stg,sub:f.sub,by,r:0,score:0,lives:3,combo:0,ok:0,over:0,t:0,items:[],fin:0,lock:0}}
function pickQ(){const idx=Math.min(NL-1,Math.floor(A.r*NL/GAME_ROUNDS/1.25));for(let d=0;d<NL;d++)for(const l of[idx-d,idx+d]){const a=A.by[l];if(a&&a.length){const q=a.splice(Math.floor(Math.random()*a.length),1)[0];return q}}return null}
function scrArc(){if(!A)return go('hub');const sb=subOf(A.sub),hearts=n=>'❤️'.repeat(n)+'🤍'.repeat(3-n);
 app.innerHTML=`<div class="arc" data-k="${A.k}"><div class="arc-top"><button class="xq" data-act="arcx" aria-label="Keluar dari game"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button><div class="arc-t"><b>${GM[A.k].e} ${GM[A.k].n}</b><small>${sb.e} ${sb.n} · ${stgOf(A.stg).n}</small></div><div class="arc-hud"><span class="al" id="ga-l" aria-label="Nyawa">${hearts(A.lives)}</span><span class="as">⭐ <b id="ga-s">${A.score}</b></span><span class="ar" id="ga-r">1/${GAME_ROUNDS}</span></div></div>
 <div class="arc-q" id="ga-q" aria-live="polite"><div class="aqp" id="ga-qp"></div><div class="aqt" id="ga-qt"></div></div><div class="arc-why" id="ga-w" hidden></div>
 <div class="arc-field" id="ga-f" tabindex="0" aria-label="Area permainan"><i class="cl c1"></i><i class="cl c2"></i><i class="cl c3"></i><div class="hills"></div></div><div class="arc-tip" id="ga-tp"></div></div>`;
 emojify(app);if(A.k==='cat')mountCatcher();A.t=performance.now();if(!A.started){A.started=1;setTimeout(nextRound,350)}else nextRound();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)}
function hud(){const a=$('#ga-l');if(!a)return;a.textContent='❤️'.repeat(A.lives)+'🤍'.repeat(3-A.lives);emojify(a);$('#ga-s').textContent=A.score;$('#ga-r').textContent=Math.min(A.r,GAME_ROUNDS)+'/'+GAME_ROUNDS}
function nextRound(){if(!A||A.over||S.scr!=='arc')return;if(A.r>=GAME_ROUNDS)return finish(1);A.r++;A.lock=0;const q=pickQ();if(!q)return finish(1);
 A.q=q;A.cor=q.o[q.a];A.pop=0;$('#ga-w').hidden=true;
 const pic=q.pic?String(q.pic).replace(/\n/g,'<br>'):'';$('#ga-qp').innerHTML=pic;$('#ga-qp').style.fontSize=!pic?'0':pic.length>12?'30px':'52px';$('#ga-qt').textContent=q.q;emojify($('#ga-q'));
 try{if(window.VO&&VO.on&&typeof speak==='function')speak(q.q)}catch(e){}
 const f=$('#ga-f'),W=f.clientWidth,H=f.clientHeight,tk=isTK(A.stg),opts=shuf(q.o.map((t,i)=>({t,ok:i===q.a}))).slice(0,4);
 if(!opts.some(o=>o.ok))opts[0]={t:q.o[q.a],ok:true};
 A.items.forEach(i=>i.el.remove());A.items=[];hud();
 const n=opts.length,lane=W/n,sp=(tk?44:60)+A.r*3.5,narrow=W<520;
 opts.forEach((o,i)=>{const el=document.createElement('button');el.className=A.k==='bal'?'bln':'ci';el.dataset.i=i;el.setAttribute('aria-label',o.t);
  const L=String(o.t).length,fs=L<=2?(narrow?30:36):L<=6?(narrow?22:26):L<=11?(narrow?17:20):(narrow?14:17);
  el.innerHTML=A.k==='bal'?`<span class="bln-b" style="--hue:${[350,205,48,130,280,18][(i+A.r)%6]}"><i class="bln-s"></i><b style="font-size:${fs}px">${esc(o.t)}</b></span><span class="bln-t"></span>`:`<span class="ci-b"><b style="font-size:${fs}px">${esc(o.t)}</b></span>`;
  f.appendChild(el);emojify(el);const w=el.offsetWidth,h=el.offsetHeight,it={el,ok:o.ok,t:o.t,w,h,ph:Math.random()*6,amp:6+Math.random()*10,x0:Math.max(2,Math.min(W-w-2,lane*i+(lane-w)/2+(Math.random()-.5)*Math.min(26,lane*.2))),vy:sp*(.88+Math.random()*.28),dead:0};
  it.y=A.k==='bal'?H+10+Math.random()*90+i*34:-h-10-Math.random()*70-i*58;it.x=it.x0;A.items.push(it);place(it)})}
const place=it=>{it.el.style.transform=`translate(${it.x.toFixed(1)}px,${it.y.toFixed(1)}px)`};
function loop(ts){raf=0;if(!A||S.scr!=='arc'||A.over)return;const dt=Math.min(.05,(ts-A.t)/1000||0);A.t=ts;if(!document.hidden&&!A.lock)step(dt,ts);raf=requestAnimationFrame(loop)}
function step(dt,ts){const f=$('#ga-f');if(!f)return;const H=f.clientHeight,bal=A.k==='bal';
 if(!bal&&A.px!=null){A.px+=(A.tx-A.px)*Math.min(1,dt*14);if(A.keyd)A.tx=Math.max(30,Math.min(f.clientWidth-30,A.tx+A.keyd*430*dt));movePlayer()}
 let alive=0;A.items.forEach(it=>{if(it.dead)return;alive++;
  if(bal){it.y-=it.vy*dt;it.x=it.x0+Math.sin(ts/650+it.ph)*it.amp;place(it);if(it.y<-it.h-14){it.dead=1;it.el.remove();if(it.ok)miss()}}
  else{it.y+=it.vy*dt;it.x=it.x0+Math.sin(ts/800+it.ph)*it.amp*.6;place(it);
   const by=H-88;if(it.y+it.h>by&&it.y<H-30&&Math.abs(it.x+it.w/2-A.px)<it.w/2+44){it.dead=1;hit(it)}
   else if(it.y>H+6){it.dead=1;it.el.remove();if(it.ok)miss()}}});
 if(!alive&&!A.lock&&A.items.length&&!A.pop){A.lock=1;setTimeout(nextRound,300)}}
function center(el){const r=el.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}
function good(it){A.pop=1;A.ok++;const g=10+Math.min(A.combo,5)*2;A.combo++;A.score+=g;const[x,y]=center(it.el);confetti(x,y,26);sOK();vib(25);
 it.el.classList.add('pop');const f=$('#ga-f'),r=f.getBoundingClientRect();const e=document.createElement('span');e.className='fl2';e.textContent='+'+g+(A.combo>=3?' 🔥':'');e.style.left=(x-r.left)+'px';e.style.top=(y-r.top)+'px';f.appendChild(e);emojify(e);setTimeout(()=>e.remove(),1000);
 A.items.forEach(o=>{if(o!==it&&!o.dead){o.dead=1;o.el.classList.add('away');setTimeout(()=>o.el.remove(),500)}});setTimeout(()=>it.el.remove(),260);hud();A.lock=1;setTimeout(nextRound,780)}
function wrong(it){A.lives--;A.combo=0;sNO();vib([70,40,70]);it.el.classList.add('no');it.el.disabled=true;it.dead=1;setTimeout(()=>it.el.remove(),420);
 const c=A.items.find(o=>o.ok&&!o.dead);if(c)c.el.classList.add('hint');explain(A.q,A.cor,A.q.o.indexOf(it.t));hud();if(A.lives<=0){A.lock=1;setTimeout(()=>finish(0),900)}}
function miss(){if(A.pop||A.lock)return;A.lock=1;A.combo=0;sNO();explain(A.q,A.cor,-1,1);if(A.k==='bal'){A.lives--;hud()}if(A.lives<=0)setTimeout(()=>finish(0),1100);else setTimeout(nextRound,1500)}
function explain(q,cor,idx,missed){const w=$('#ga-w');if(!w)return;let t='';try{t=typeof why==='function'?why(q,cor,idx):''}catch(e){}
 w.innerHTML=`<b>${missed?'Terlewat!':'Belum tepat.'}</b> Jawabannya: <u>${esc(cor)}</u>${t?`<span>💡 ${esc(t)}</span>`:''}`;w.hidden=false;emojify(w);
 try{const pl=P(),key=q.q+(q.pic||'');pl.rev=(pl.rev||[]).filter(r=>r.k!==key);pl.rev.unshift({k:key,q:q.q,p:q.pic,a:cor,w:t||'Baca lagi materinya di Belajar Dulu.',s:A.stg,b:A.sub,l:1});pl.rev=pl.rev.slice(0,60);save()}catch(e){}}
const hit=it=>it.ok?good(it):wrong(it);
function finish(done){if(A.over)return;A.over=1;A.items.forEach(i=>i.el.remove());const st=A.ok>=9?3:A.ok>=7?2:A.ok>=5?1:0,cn=Math.round(A.score/6)+st*5;addCoins(cn);
 const p=P();p.gs=p.gs||{};const k=A.k+'|'+A.stg+'|'+A.sub,nb=A.score>(p.gs[k]||0);if(nb)p.gs[k]=A.score;save();
 const f=$('#ga-f');if(!f)return;if(st>0){sWIN();confetti(innerWidth/2,innerHeight*.4,90)}
 f.insertAdjacentHTML('beforeend',`<div class="arc-end"><div class="ae-b"><div class="ae-e">${st?'🏆':'💪'}</div><h2>${done?(st>=2?'Hebat sekali!':'Selesai!'):'Yah, nyawa habis'}</h2><div class="ae-s" aria-label="${st} bintang">${[1,2,3].map(i=>`<span class="${i<=st?'on':''}">⭐</span>`).join('')}</div><p>Jawaban benar <b>${A.ok}</b> dari ${GAME_ROUNDS} · Skor <b>${A.score}</b>${nb&&A.score?' · <b class="nr">Rekor baru!</b>':''}</p><div class="rcoin"><span>🪙</span><b>+${cn} Koin Ceria</b><small>Total: ${coins()} koin</small></div><div class="row"><button class="alt" data-act="arch">🏠 Pusat Game</button><button class="go" data-act="gplay" data-v="${A.k}">🔁 Main Lagi</button></div></div></div>`);emojify(f)}
/* penangkap jawaban */
function mountCatcher(){const f=$('#ga-f');f.insertAdjacentHTML('beforeend',`<div class="catcher" id="ga-cp"><img src="${charImg()}" alt=""><svg viewBox="0 0 120 60" aria-hidden="true"><path d="M8 8h104l-14 46a8 8 0 0 1-8 6H30a8 8 0 0 1-8-6Z" fill="#e8a24a" stroke="#1b1f4d" stroke-width="5" stroke-linejoin="round"/><path d="M26 22h68M32 36h56" stroke="#b9722a" stroke-width="5" stroke-linecap="round"/></svg></div>`);
 requestAnimationFrame(()=>{A.px=A.tx=f.clientWidth/2;movePlayer()})}
function movePlayer(){const c=$('#ga-cp');if(c)c.style.transform=`translateX(${(A.px-60).toFixed(1)}px)`}
function setTx(e){const f=$('#ga-f');if(!f||A.k!=='cat')return;const r=f.getBoundingClientRect();A.tx=Math.max(34,Math.min(r.width-34,e.clientX-r.left))}
/* ---------- penghubung ke aplikasi ---------- */
const _r12=render;render=function(){if(S.scr==='hub'||S.scr==='arc')document.body.dataset.scr=S.scr;if(S.scr==='hub'){head();scrHub();typeof skin==='function'&&skin();return}
 if(S.scr==='arc'){head();scrArc();typeof skin==='function'&&skin();return}
 if(S.scr!=='arc')cancelAnimationFrame(raf);_r12();
 if(S.scr==='game'&&app.querySelector('.gcd')){go('hub');return}
 if(S.scr==='home'&&DB.cur){const row=app.querySelector('.mn-row');if(row&&!row.querySelector('[data-act=hub]')){row.insertAdjacentHTML('afterbegin',`<button class="rb gm" data-act="hub"><span>🎮</span><small>Game</small></button>`);emojify(row)}}
 const hg=$('#hg');if(hg)hg.hidden=!DB.cur};
const hdr=$('.hdr');if(hdr&&!$('#hg')){const b=document.createElement('button');b.className='chip';b.id='hg';b.dataset.act='hub';b.hidden=true;b.setAttribute('aria-label','Pusat Game');b.textContent='Game';const mu=$('#mu');hdr.insertBefore(b,mu||null)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,v=b.dataset.v;
 if(a==='hub'){e.stopPropagation();if(!DB.cur)return;popS();go('hub');return}
 if(a==='gm'){const f=pref();S.stg=f.stg;S.sub=f.sub;return}
 if(a==='gplay'){e.stopPropagation();const f=pref();S.stg=f.stg;S.sub=f.sub;A=newGame(v);document.body.dataset.dir='fwd';go('arc');return}
 if(a==='arch'){e.stopPropagation();A=null;document.body.dataset.dir='back';go('hub');return}
 if(a==='arcx'){e.stopPropagation();e.preventDefault();const run=()=>{A=null;document.body.dataset.dir='back';go('hub')};if(A&&!A.over&&A.r>1)askDlg({emoji:'🚪',title:'Berhenti main?',body:'Skor game ini belum tersimpan.',ok:'Ya, keluar',cancel:'Lanjut main'}).then(y=>y&&run());else run();return}
 if(a==='chest'){e.stopPropagation();chest();return}},true);
document.addEventListener('change',e=>{if(e.target.id==='gstg'){const p=P();p.gp=p.gp||{};p.gp.stg=e.target.value;p.gp.sub='';save();scrHub()}else if(e.target.id==='gsub'){pref().sub=e.target.value;save()}});
let hold=0;
document.addEventListener('pointermove',e=>{if(S.scr==='arc'&&A&&A.k==='cat'&&(e.pointerType==='mouse'||e.buttons||hold))setTx(e)});
document.addEventListener('pointerdown',e=>{if(S.scr==='arc'&&A&&A.k==='cat'&&e.target.closest('#ga-f')){hold=1;setTx(e)}});
['pointerup','pointercancel'].forEach(t=>document.addEventListener(t,()=>{hold=0}));
document.addEventListener('keydown',e=>{if(S.scr!=='arc'||!A||A.over||document.getElementById('dlg'))return;
 if(A.k==='bal'&&/^[1-4]$/.test(e.key)){const it=A.items.filter(i=>!i.dead)[+e.key-1];if(it){it.dead=1;hit(it)}}
 if(A.k==='cat'){if(e.key==='ArrowLeft'||e.key==='a')A.keyd=-1;else if(e.key==='ArrowRight'||e.key==='d')A.keyd=1}});
document.addEventListener('keyup',e=>{if(A&&['ArrowLeft','ArrowRight','a','d'].includes(e.key))A.keyd=0});
document.addEventListener('click',e=>{const it=e.target.closest('.bln');if(!it||!A||A.k!=='bal'||A.lock&&A.pop)return;const o=A.items.find(x=>x.el===it);if(o&&!o.dead){o.dead=1;hit(o)}});
})();
