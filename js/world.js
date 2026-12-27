/* Edu Ceria v6: peta level bergaya "dunia" (inspirasi Candy Crush), tema berbeda untuk tiap tingkatan */
(function(){
const TW={
tka:{n:'Kebun Hewan',sky:'linear-gradient(#bfe9ff 0%,#fff1b0 20%,#d6f3a2 42%,#a6e27d 100%)',pal:['#d9f5b5','#c4ee9c','#aee585','#96db6f','#7fd05a','#68c449'],clouds:1,
 road:{e:'#d9a85a',f:'#f7e6b8',d:'#fffaf0'},nd:['#ffd54d','#ff9a1f','#b86400'],
 obj:[['🐮','Kandang Sapi','🌾','🌼','Sapi menghasilkan susu. Suaranya "moo"!'],['🦆','Kolam Bebek','🪷','🐸','Bebek suka berenang di kolam. Suaranya "kwek kwek"!'],['🐑','Bukit Domba','🌳','🌼','Bulu domba dibuat menjadi wol untuk baju hangat.'],['🐰','Kebun Wortel','🥕','🌻','Kelinci suka makan wortel dan melompat tinggi!'],['🐴','Padang Kuda','🌾','🌳','Kuda bisa berlari sangat cepat.']],boss:['🏡','Rumah Kebun','🐔','🌻','Di kebun, petani menanam sayur dan merawat hewan.'],
 ex:['🌼','🌷','🌳','🍄','🌻','🥕','🌾','🪵'],dr:['🦋','🐝','🐦'],top:'☀️'},
tkb:{n:'Angkasa Ceria',sky:'linear-gradient(#0b0630 0%,#1d1060 30%,#3b1a8c 62%,#6a2cb8 100%)',space:1,
 road:{e:'#00e5ff',f:'rgba(110,70,255,.7)',d:'#d8fbff',glow:1},nd:['#c9a7ff','#7a42f0','#3b1a9e'],
 obj:[['🌍','Bumi Biru','🌠','⭐','Bumi adalah planet tempat kita tinggal.'],['🌕','Bulan Perak','🚀','⭐','Bulan mengelilingi Bumi.'],['🪐','Planet Cincin','☄️','⭐','Saturnus punya cincin yang indah.'],['🚀','Roket Cepat','🌠','⭐','Roket terbang ke luar angkasa.'],['🛸','Pesta UFO','👽','⭐','Di luar angkasa ada jutaan bintang.']],boss:['🛰️','Stasiun Bintang','🚀','✨','Astronot tinggal di stasiun luar angkasa.'],
 ex:['⭐','✨','🌟','☄️','🌠','🪐'],dr:['☄️','🛸','🌠'],top:'🌙'},
sd12:{n:'Taman & Laut',sky:'linear-gradient(#8fd8ff 0%,#bdeaff 18%,#7fd0f5 38%,#f7e3a1 60%,#a7e48a 80%,#7bd16a 100%)',pal:['#7fd6ff','#5cc3f5','#43b2ea','#f4dc9a','#98e07f','#78d468'],clouds:1,
 road:{e:'#dfb95f',f:'#fff0c6',d:'#ffffff'},nd:['#6cf0dc','#14b0a6','#0a7a74'],
 obj:[['🌻','Taman Bunga','🦋','🌷','Bunga matahari suka menghadap ke arah matahari.'],['🏖️','Pantai Pasir','🐚','🦀','Pantai punya pasir dan ombak.'],['🐬','Laut Biru','🌊','🐟','Lumba-lumba adalah hewan laut yang cerdas.'],['🪸','Karang Warna','🐠','🐙','Terumbu karang adalah rumah banyak ikan.'],['⛵','Layar Petualang','🌊','🐳','Perahu layar didorong oleh angin.']],boss:['🏝️','Pulau Harta','🦜','🌴','Indonesia adalah negara kepulauan dengan ribuan pulau.'],
 ex:['🐚','🌴','🐠','🌊','🌷','🦀','🫧','🐙'],dr:['🐟','🐬','⛵'],top:'☀️'},
sd34:{n:'Petualangan Sains',sky:'linear-gradient(#ffcf8a 0%,#ffb577 22%,#ffd9a0 44%,#a8dc7a 68%,#6fc05a 100%)',pal:['#ffc58a','#ffae6e','#f79a58','#b3de7d','#92cf68','#74c055'],clouds:1,
 road:{e:'#5f6672',f:'#d7dce4',d:'#ffd23f'},nd:['#ffb347','#ff6a2b','#a8340a'],
 obj:[['🔬','Laboratorium','🧪','⚗️','Ilmuwan memakai mikroskop untuk melihat benda yang sangat kecil.'],['🌴','Hutan Hujan','🦜','🦎','Hutan hujan adalah rumah bagi banyak hewan dan tumbuhan.'],['💎','Goa Kristal','⛏️','🪨','Kristal terbentuk perlahan di dalam bumi.'],['⚡','Menara Listrik','💡','🔋','Listrik membuat lampu menyala. Hati-hati, jangan main dekat kabel!'],['🌋','Gunung Api','🔥','🪨','Gunung api bisa mengeluarkan lava dan abu.']],boss:['🔭','Observatorium','🌠','🪐','Teleskop dipakai untuk melihat bintang dan planet.'],
 ex:['⚙️','💡','🧲','🔩','🧪','🌿','🔋','🧬'],dr:['💡','⚙️','🔥'],top:'☀️'},
sd56:{n:'Akademi Penjelajah',sky:'linear-gradient(#1b2a6b 0%,#3550a8 28%,#6f8bd6 52%,#c9d3ee 78%,#e8ecf8 100%)',pal:['#3d56ab','#5470c0','#7d95d8','#a5b6e6','#c2cff0','#d9e1f7'],
 road:{e:'#c9a24a',f:'#f4efe2',d:'#d9c27a'},nd:['#ffe08a','#e0a526','#7a5200'],
 obj:[['📚','Perpustakaan Agung','✒️','🕯️','Membaca buku membuka jendela dunia.'],['🏛️','Aula Kuno','📜','🦉','Candi dan bangunan kuno adalah peninggalan sejarah.'],['🌏','Peta Dunia','🧭','🗺️','Peta menunjukkan letak negara, laut, dan benua.'],['🕰️','Menara Jam','⚙️','🔔','Jam membantu kita mengatur waktu.'],['🧬','Lab Rahasia','🔬','💡','DNA membawa sifat yang diturunkan dari orang tua.']],boss:['🎓','Gerbang Juara','🏆','⭐','Selamat! Terus belajar untuk meraih cita-citamu.'],
 ex:['📐','✒️','📜','🔭','⭐','📖','🪶','🧭'],dr:['🦉','📜','✨'],top:'🌙'}};
window.TW=TW;
const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647);
function world(){
 const mw=document.getElementById('mw');if(!mw||mw.dataset.w)return;mw.dataset.w=1;
 const k=TH(S.stg),T=TW[k]||TW.tka,H=parseInt(mw.style.height),W=mw.clientWidth||520,p=prog(S.stg+'|'+S.sub),r=rnd(k.length*977+7);
 mw.dataset.th=k;mw.style.background=T.sky;mw.style.setProperty('--w',W+'px');
 const pn=mw.closest('.panel');pn.classList.add('world');['--n1','--n2','--nd'].forEach((v,i)=>pn.style.setProperty(v,T.nd[i]));
 mw.querySelectorAll('.scn,.ed').forEach(e=>e.remove());
 let h='';
 if(T.pal)T.pal.forEach((c,i)=>{h+=`<i class="hl" style="top:${6+i*15.5}%;left:${i%2?-48:-14}%;height:${Math.round(H*.3)}px;background:${c}"></i>`});
 if(T.space){h+=`<i class="gl" style="left:-20%;top:8%;background:radial-gradient(circle,rgba(255,90,200,.45),transparent 62%)"></i><i class="gl" style="right:-25%;top:42%;background:radial-gradient(circle,rgba(60,200,255,.4),transparent 62%)"></i><i class="gl" style="left:-10%;bottom:4%;background:radial-gradient(circle,rgba(150,90,255,.5),transparent 62%)"></i>`;
  for(let i=0;i<46;i++)h+=`<b class="tw sp" style="left:${r()*98}%;top:${r()*99}%;font-size:${8+r()*10}px;animation-delay:${-r()*3}s">✦</b>`}
 if(T.clouds)[[3,95,1],[16,125,.8],[30,110,1.2]].forEach(([t,d,s])=>h+=`<i class="cl" style="top:${t}%;animation-duration:${d}s;animation-delay:${-d*r()}s;--s:${s}"></i>`);
 h+=`<b class="wtop" style="right:6%;top:16px">${T.top}</b>`;
 const gs=Math.max(62,Math.min(112,Math.round(W*.2)));
 T.obj.forEach((o,i)=>{const x=[50,26,74,28,72][i],y=H-70-i*150,l=x<50?61:3,ok=unlocked(p,i+1);
  h+=`<div class="wo ${ok?'':'lk'}" style="left:${l}%;top:${y-gs*.7}px;--gs:${gs}px"><span class="g" data-f="${o[4].replace(/"/g,'&quot;')}" role="button" tabindex="0">${o[0]}</span><span class="s1">${o[2]}</span><span class="s2">${o[3]}</span><em>${o[1]}</em></div>`});
 const b=T.boss;h+=`<div class="wo boss ${unlocked(p,NL)?'':'lk'}" style="top:10px;--gs:${Math.round(gs*1.35)}px"><span class="g" data-f="${b[4].replace(/"/g,'&quot;')}" role="button" tabindex="0">${b[0]}</span><span class="s1">${b[2]}</span><span class="s2">${b[3]}</span><em>${b[1]}</em></div>`;
 for(let i=0;i<18;i++){const side=i%2,x=side?(87+r()*9):(1+r()*9),y=50+i*(H-120)/18+r()*30;h+=`<span class="ed" style="${side?'right':'left'}:${side?100-x:x}%;top:${y}px;font-size:${24+r()*20}px;animation-delay:${-r()*3}s">${T.ex[i%T.ex.length]}</span>`}
 T.dr.forEach((e,i)=>h+=`<b class="dr" style="top:${12+i*24+r()*8}%;animation-duration:${30+i*9}s;animation-delay:${-i*11}s">${e}</b>`);
 mw.insertAdjacentHTML('afterbegin',`<div class="wl">${h}</div>`);
 /* jalan lebar */
 const rd=document.querySelector('#road path'),d=rd&&rd.getAttribute('d');
 if(d){const R=T.road,P=(w,c,x)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x||''}/>`;
  document.getElementById('road').innerHTML=(R.glow?`<defs><filter id="rg" x="-20%" y="-5%" width="140%" height="110%"><feGaussianBlur stdDeviation="7"/></filter></defs>`+P(70,R.e,'filter="url(#rg)" opacity=".85"'):'')+P(66,'rgba(0,0,0,.2)','transform="translate(0 8)"')+P(64,R.e)+P(50,R.f)+P(4,R.d,'stroke-dasharray="3 15" opacity=".9"')}
 /* HUD */
 const sb=subOf(S.sub),st=stgOf(S.stg),sum=Object.values(p).reduce((a,x)=>a+(x.stars||0),0),dn=Object.values(p).filter(x=>x.best>=PASS).length;
 pn.insertAdjacentHTML('afterbegin',`<div class="hud"><div class="hb"><b>${sb.e} ${sb.n}</b><small>${st.n} · ${T.n}</small></div><div class="hs"><span>⭐ ${sum}/${NL*3}</span><span>🚩 ${dn}/${NL}</span></div></div><p class="hint">Jawab benar minimal ${PASS} dari 10 soal untuk naik level!</p>`);
}
const _skw=skin;skin=function(){_skw();if(S.scr==='map')world()};
})();
