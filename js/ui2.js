/* Edu Ceria v8: tampilan baru "Pilih Dunia Belajar" (TK A, TK B, SD Kelas 1-6) */
(function(){
const AGE={tka:'usia 4–5 tahun',tkb:'usia 5–6 tahun'};[1,2,3,4,5,6].forEach(n=>AGE['sd'+n]=`usia ${5+n}–${6+n} tahun`);
const HILL={tka:['#8fd96c','#6cc24a'],tkb:['#5b35c4','#2c1a78'],sd12:['#f4dc9a','#78d468'],sd34:['#92cf68','#74c055'],sd56:['#a5b6e6','#7d95d8']};
const NICK={1:'Pemula Ceria',2:'Petualang Cilik',3:'Penjelajah Muda',4:'Ilmuwan Cilik',5:'Cendekia Muda',6:'Juara Sekolah'};
const GRP=[['sd12','Kelas 1–2',[1,2]],['sd34','Kelas 3–4',[3,4]],['sd56','Kelas 5–6',[5,6]]];
function starsOf(id){const P0=P(),subs=isTK(id)?SUB.tk:SUB.sd;let s=0,mx=0;subs.forEach(sb=>{mx+=NL*3;Object.values(P0.prog[id+'|'+sb.id]||{}).forEach(x=>s+=x.stars||0)});return[s,mx]}
/* Kunci tingkat dari profil aktif di database (tingkat_terbuka server).
   Tingkat di atas tingkat awal profil terkunci sampai tingkat sebelumnya
   tuntas; tingkat di bawahnya selalu terbuka. */
function tingkatTerbuka(){try{const pf=JSON.parse(localStorage.getItem('educeria_profil_aktif')||'null');if(pf&&Array.isArray(pf.tingkat_terbuka))return pf.tingkat_terbuka.map(t=>String(t).replace('_',''))}catch(e){}return null}
function card(st,T,k,tk){const ix=tk?0:(st.g%2?0:1);const[s,mx]=starsOf(st.id),pct=Math.round(s/mx*100),h=HILL[k];
 const tb=tingkatTerbuka(),lk=!!(tb&&!tb.includes(st.id));
 const label=tk?st.n:'Kelas '+st.g,title=tk?(st.id==='tka'?'Kelas Kecil':'Kelas Besar'):NICK[st.g],desc=tk?(st.id==='tka'?'Untuk adik yang baru masuk TK':'Kakak kelasnya TK A'):`Dunia ${T.n}`;
 return `<button class="wc ${tk?'tk':''}${lk?' lk':''}" ${lk?'disabled aria-disabled="true"':`data-act="stg" data-v="${st.id}"`} style="--sky:${T.sky};--h1:${h[0]};--h2:${h[1]};--n1:${T.nd[0]};--n2:${T.nd[1]};--nd:${T.nd[2]}">
 <div class="wc-scene"><span class="wc-sun">${T.top}</span><i class="wc-hill h1"></i><i class="wc-hill h2"></i><span class="wc-s a">${T.obj[(ix*2+1)%5][0]}</span><span class="wc-s b">${T.obj[(ix*2+2)%5][0]}</span><span class="wc-big">${T.obj[ix*2][0]}</span><span class="wc-badge">${label}</span></div>
 <div class="wc-info"><b>${title}</b><small>${desc} · ${AGE[st.id]}${lk?' · 🔒 Selesaikan tingkat sebelumnya dulu':''}</small><div class="wc-meter"><i style="width:${pct}%"></i></div><span class="wc-st">⭐ ${s}/${mx}</span></div><span class="wc-go">${lk?'🔒':'▶'}</span></button>`}
stage=function(){const tk=S.tkMode,TW0=window.TW||{};
 const sec=(k,head,list,tkm)=>{const T=TW0[k]||TW.tka;return `<div class="wsec" style="--n1:${T.nd[0]};--n2:${T.nd[1]};--nd:${T.nd[2]}"><div class="wsh">${T.top} ${head}</div><div class="wgrid ${tkm?'two':''}">${list.map(st=>card(st,TW0[tkm?TH(st.id):k]||T,tkm?TH(st.id):k,tkm)).join('')}</div></div>`};
 const body=tk?sec('tka','Dunia TK · pilih kelasmu',STG.tk,true)
  :GRP.map(([k,n,g])=>sec(k,`${TW0[k].n} · ${n}`,STG.sd.filter(x=>g.includes(x.g)),false)).join('');
 app.innerHTML=`${back('wld0','Dunia')}<div class="wsel"><div class="hero"><img class="a" src="${cimg(tk?'tk':'sd',P().av||'m',P().acc,1)}" alt=""><div class="say"><h2>${tk?'Kamu di TK mana?':'Kamu kelas berapa?'}</h2><span>${tk?'TK A untuk adik kecil, TK B untuk kakak kelasnya.':'Setiap kelas punya dunia petualangan sendiri!'}</span></div></div>${body}</div>`};
document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.wc');document.querySelectorAll('.wc.tilt').forEach(x=>{if(x!==c){x.classList.remove('tilt');x.style.removeProperty('--rx');x.style.removeProperty('--ry')}});
 if(!c||e.pointerType==='touch')return;const r=c.getBoundingClientRect();c.classList.add('tilt');c.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*14+'deg');c.style.setProperty('--rx',(-((e.clientY-r.top)/r.height-.5))*12+'deg')},{passive:true});
})();
