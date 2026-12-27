/* Edu Ceria v10: menu utama bergaya game, alur Pemain > Dunia > Kelas > Pelajaran (tanpa foto) */
(function(){
const $=s=>document.querySelector(s);
let WHO={new:false,av:'m',from:'play'};
const FL=['Pemain','Dunia','Kelas','Pelajaran'];
const flow=i=>`<div class="flw" aria-label="Langkah permainan">${FL.map((n,k)=>`<span class="fs ${k<i?'done':k===i?'cur':''}"><i>${k<i?'✓':k+1}</i><b>${n}</b></span>`).join('<u></u>')}</div>`;
const letters=s=>[...s].map((c,i)=>`<span style="--i:${i}">${c}</span>`).join('');
const stOf=()=>DB.lastSt==='tk'?'tk':'sd';
function starsFor(p,ids){let s=0,mx=0;ids.forEach(id=>{(id.startsWith('tk')?SUB.tk:SUB.sd).forEach(sb=>{mx+=NL*3;Object.values((p.prog||{})[id+'|'+sb.id]||{}).forEach(x=>s+=x.stars||0)})});return[s,mx]}
const totalStars=q=>starsFor(q,['tka','tkb','sd1','sd2','sd3','sd4','sd5','sd6'])[0];
/* latar desain (langit, sinar, bukit) */
(function(){if(document.querySelector('.mn-bg'))return;const d=document.createElement('div');d.className='mn-bg';d.setAttribute('aria-hidden','true');
 d.innerHTML=`<i class="rays"></i><i class="sunx"></i>
 <svg class="hills" viewBox="0 0 800 300" preserveAspectRatio="none"><defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9ec7c"/><stop offset="1" stop-color="#7fd05a"/></linearGradient><linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fdc66"/><stop offset="1" stop-color="#4eb84a"/></linearGradient><linearGradient id="g3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fc653"/><stop offset="1" stop-color="#2f9a45"/></linearGradient></defs>
 <path d="M0 150 C120 90 260 80 400 130 C540 180 660 100 800 120 L800 300 L0 300Z" fill="url(#g1)"/>
 <path d="M0 200 C150 140 300 170 430 200 C560 230 680 160 800 190 L800 300 L0 300Z" fill="url(#g2)"/>
 <path d="M0 255 C160 220 320 250 470 262 C600 272 700 235 800 250 L800 300 L0 300Z" fill="url(#g3)"/>
 <path d="M330 300 C380 262 420 238 470 218 C520 198 560 178 610 168" fill="none" stroke="#ffe9a6" stroke-width="22" stroke-linecap="round" opacity=".9"/><path d="M330 300 C380 262 420 238 470 218 C520 198 560 178 610 168" fill="none" stroke="#fff6d4" stroke-width="3" stroke-dasharray="2 12" stroke-linecap="round"/></svg>`;
 document.body.insertBefore(d,document.getElementById('sky')||document.body.firstChild)})();
/* --- layar judul --- */
home=function(){const p=DB.cur&&DB.players[DB.cur],ST=p?stat():null;let mis='';
 if(p){const m=dm(),s=p.str||{n:0};mis=`<div class="mn-mis"><span>🔥 ${s.l===TD()||s.l===YD()?s.n:0} hari</span><span>${m.lv>=1?'✅':'⬜'} Lulus 1 level</span><span>${m.ok>=15?'✅':'⬜'} Benar ${Math.min(m.ok,15)}/15</span></div>`}
 app.innerHTML=`<div class="mn">
 <div class="mn-top">${p?`<button class="pp" data-act="plr0" aria-label="Ganti pemain"><span class="pav"><img src="${cimg(stOf(),p.av||'m','',1)}" alt=""></span><span class="pt"><b>${esc(DB.cur)}</b><small>⭐ ${ST.stars} · ${ST.done} level</small></span></button>`:'<span></span>'}
  <div class="mn-tg"><button class="tg" data-act="mu" id="tg-mu"></button><button class="tg" data-act="vo" id="tg-vo"></button></div></div>
 <h1 class="mn-title" aria-label="Edu Ceria"><span class="e">${letters('Edu')}</span><span class="c">${letters('Ceria')}</span></h1>
 <div class="mn-tag"><span>Belajar</span><i>•</i><span>Bermain</span><i>•</i><span>Tumbuh Bersama</span></div>
 <div class="mn-stage"><div class="mn-glow"></div><canvas id="mnc" class="mn-char" width="288" height="384" data-act="fact2" role="button" tabindex="0" aria-label="Ketuk karakter untuk mendengar fakta seru"></canvas><div class="mn-fact" id="mnf" aria-live="polite"></div></div>
 <button class="mn-play" data-act="play"><i><em class="tri"></em></i><b>${p?'MULAI':'MAIN'}</b></button>
 ${mis}${p?`<div class="mn-row">${[['album','🎟️','Album'],['rev','📒','Ulasan'],['cap','⭐','Capaian']].map(([a,e,l])=>`<button class="rb" data-act="${a}"><span>${e}</span><small>${l}</small></button>`).join('')}</div>`:'<p class="mn-hi">Ketuk MAIN untuk membuat pemain pertamamu!</p>'}
 </div>`;
 menuChar();syncTg();emojify(app)};
function menuChar(){const cv=$('#mnc');if(!cv)return;const p=DB.cur&&DB.players[DB.cur],sp={st:p?stOf():'sd',g:p?(p.av||'m'):'m',acc:p?((p.acc||'')+(p.hijab===true?'|hijab':'')):'',sc:1,_isHome:true};
 if(window.C3&&C3.ok){const L=C3.startLive(cv,sp);L.P={mode:'cheer',_isHome:true};setTimeout(()=>{if(C3.live===L)L.P={mode:'idle',_isHome:true}},1700)}
 else cv.replaceWith(Object.assign(document.createElement('img'),{className:'mn-char',src:cimg(sp.st,sp.g,sp.acc,1),alt:''}))}
function syncTg(){const m=$('#tg-mu'),v=$('#tg-vo');if(m){m.textContent=MU.on?'🎵':'🔕';m.setAttribute('aria-label',MU.on?'Musik nyala':'Musik mati');m.classList.toggle('off',!MU.on)}
 if(v){v.textContent=VO.on?'🗣️':'🤐';v.setAttribute('aria-label',VO.on?'Suara pembaca nyala':'Suara pembaca mati');v.classList.toggle('off',!VO.on)}
 if(S.scr==='home')emojify(app)}
const _mb=musicBtn;musicBtn=function(){_mb();syncTg()};const _sv=syncVO;syncVO=function(){_sv();syncTg()};
/* --- pemain --- */
function scrWho(){const pl=Object.keys(DB.players),form=WHO.new||!pl.length;
 /* Isi otomatis dari akun yang login (hanya untuk pemain pertama): nama
    tampilan/username akun menjadi saran nama panggilan, tetap bisa diubah.
    Jenis kelamin/karakter tetap dipilih di sini karena itu milik profil
    pemain, bukan akun. */
 let prefill='';try{const au=window.EduAuth&&EduAuth.getUser();if(au&&au.akun&&!pl.length)prefill=au.akun.nama_tampilan||au.akun.username||''}catch(e){}
 app.innerHTML=`${flow(0)}${(DB.cur||WHO.from==='menu')?back('home','Menu'):''}<div class="wh"><h2 class="wh-t">${form?'Buat pemain baru':'Siapa yang mau main?'}</h2>
 ${!form?`<div class="wh-list">${pl.map(n=>{const q=DB.players[n];return`<div class="wpw"><button class="wp" data-act="plr" data-v="${esc(n)}"><span class="pav"><img src="${cimg('sd',q.av||'m','',1)}" alt=""></span><b>${esc(n)}</b><small>⭐ ${totalStars(q)}</small></button><button class="wp-del" data-act="pdel" data-v="${esc(n)}" aria-label="Hapus profil ${esc(n)}" title="Hapus profil"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12M10 11v5M14 11v5"/></svg></button></div>`}).join('')}<div class="wpw"><button class="wp new" data-act="plnew"><span class="pav"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></span><b>Pemain baru</b></button></div></div>`
 :`<label class="wh-l" for="nm2">Namamu siapa?</label><input id="nm2" class="wh-in" maxlength="20" placeholder="Tulis namamu…" autocomplete="off" value="${esc(prefill)}">
 <div class="wh-l">Pilih karakter</div><div class="wh-ch">${[['m','Laki-laki'],['f','Perempuan']].map(([g,n])=>`<button class="wc2 ${WHO.av===g?'on':''}" data-act="chr" data-v="${g}" aria-pressed="${WHO.av===g}"><img src="${cimg('sd',g,'',1)}" alt=""><b>${n}</b></button>`).join('')}</div>
 <button class="mn-play sm" data-act="mk"><i><em class="tri"></em></i><b>LANJUT</b></button>${pl.length?'<button class="chip wh-b" data-act="plback">◀ Pilih pemain lain</button>':''}`}</div>`;
 emojify(app);const i=$('#nm2');i&&setTimeout(()=>i.focus(),350)}
/* --- dunia: TK atau SD --- */
function scrWorlds(){const p=P(),g=p.av||'m',acc=p.acc||'';
 const card=(k,v,lbl,title,sub,ids,th,objs)=>{const T=TW[th],[s,mx]=starsFor(p,ids),pct=Math.round(s/mx*100);
  return `<button class="wd" data-act="wld" data-v="${k}" style="--sky:${T.sky};--n1:${T.nd[0]};--n2:${T.nd[1]};--nd:${T.nd[2]};--h1:${v[0]};--h2:${v[1]}">
  <div class="wd-bg"><span class="sun">${T.top}</span><i class="hl h1"></i><i class="hl h2"></i>${objs.map((o,i)=>`<span class="o o${i}">${o}</span>`).join('')}</div>
  <img class="wd-char" src="${cimg(k,g,acc,k==='tk'?.9:1)}" alt="">
  <div class="wd-info"><span class="wd-lbl">${lbl}</span><b>${title}</b><small>${sub}</small><div class="wc-meter"><i style="width:${pct}%"></i></div><span class="wc-st">⭐ ${s}/${mx}</span></div><span class="wd-go"><em class="tri"></em></span></button>`};
 app.innerHTML=`${flow(1)}${back('home','Menu')}<div class="wsel"><div class="hero"><img class="a" src="${cimg(stOf(),g,acc,1)}" alt=""><div class="say"><h2>Halo, ${esc(DB.cur)}!</h2><span>Pilih dunia belajarmu</span></div></div>
 <div class="wd-grid">${card('tk',['#8fd96c','#6cc24a'],'TK','Taman Kanak-kanak','TK A untuk adik kecil · TK B untuk kakak kelas',['tka','tkb'],'tka',['🐮','🌳','🐑'])}${card('sd',['#f4dc9a','#78d468'],'SD','Sekolah Dasar','Kelas 1 sampai Kelas 6',['sd1','sd2','sd3','sd4','sd5','sd6'],'sd12',['🌻','🐬','⛵'])}</div></div>`;emojify(app)}
/* --- render --- */
const _rm=render;render=function(){const sc=S.scr;document.body.dataset.scr=sc;
 if(sc==='who'){head();scrWho();skin()}else if(sc==='worlds'){head();scrWorlds();skin()}else _rm();
 if(sc==='stage'){app.insertAdjacentHTML('afterbegin',flow(2));emojify(app)}if(sc==='subject'){app.insertAdjacentHTML('afterbegin',flow(3));emojify(app)}};
/* --- aksi --- */
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
 document.body.dataset.dir=['home','sub0','wld0','pickTK','pickSD','lvback','plback'].includes(a)?'back':'fwd';
 if(a==='play'){if(!DB.cur){WHO={new:true,av:'m',from:'play'};go('who')}else go('worlds');return}
 if(a==='wld0')return go('worlds');
 if(a==='wld'){DB.lastSt=b.dataset.v;save();return go('stage',{tkMode:b.dataset.v==='tk'})}
 if(a==='plr0'){WHO={new:false,av:'m',from:'menu'};return go('who')}
 if(a==='plnew'){WHO.new=true;return go('who')}
 if(a==='plback'){WHO.new=false;return go('who')}
 if(a==='plr'){DB.cur=b.dataset.v;save();return go(WHO.from==='menu'?'home':'worlds')}
 if(a==='chr'){WHO.av=b.dataset.v;document.querySelectorAll('.wc2').forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',String(on))});beep(560,.06);return}
 if(a==='mk'){const i=$('#nm2'),n=(i.value||'').trim().slice(0,20);if(!n){i.focus();i.classList.add('bad');setTimeout(()=>i.classList.remove('bad'),600);return}
  DB.players[n]=DB.players[n]||{prog:{},created:Date.now()};DB.players[n].av=WHO.av;DB.cur=n;save();return go(WHO.from==='menu'?'home':'worlds')}
 if(a==='fact2'){const f=$('#mnf'),t=FACT();f.textContent=t;f.classList.remove('on');void f.offsetWidth;f.classList.add('on');const L=C3.live;if(L&&L.cv.id==='mnc'){L.P={mode:'cheer'};clearTimeout(L.tm);L.tm=setTimeout(()=>{if(C3.live===L)L.P={mode:'idle'}},1500)}if(VO.on)speak(t);emojify(f)}
},true);
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='nm2'){e.preventDefault();const b=document.querySelector('[data-act=mk]');b&&b.click()}if((e.key==='Enter'||e.key===' ')&&e.target.id==='mnc'){e.preventDefault();e.target.click()}});
})();
