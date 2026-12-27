/* Edu Ceria v14 — lapisan desain: navbar baru, latar siang/malam, dekorasi 3D beranda, tema adaptif per tingkat kelas.
   Tidak mengubah fitur/data: semua tombol memakai data-act yang sama dengan yang sudah ada. */
(function(){
'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const B=document.body;
const hasDB=()=>typeof DB!=='undefined'&&!!DB,curP=()=>hasDB()&&DB.cur&&DB.players&&DB.players[DB.cur]?DB.players[DB.cur]:null,scr=()=>typeof S!=='undefined'?S.scr:'',isOn=n=>typeof n==='object'&&n&&n.on;
const ic=(p,extra)=>`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"${extra||''}>${p}</svg>`;
const ICON={
 home:'<path d="M3.5 11.2 12 4l8.5 7.2"/><path d="M5.8 10v9.5h12.4V10"/><path d="M10 19.5v-5h4v5"/>',
 game:'<rect x="2.6" y="7" width="18.8" height="11" rx="5.5"/><path d="M8 10.6v4M6 12.6h4"/><circle cx="15.6" cy="11.6" r=".9" fill="currentColor"/><circle cx="18.2" cy="14.2" r=".9" fill="currentColor"/>',
 album:'<rect x="3.6" y="4" width="16.8" height="16" rx="3.6"/><path d="M3.6 9.6h16.8"/><circle cx="8.6" cy="14.8" r="1.6"/><path d="m12.6 17 2-2.8 2.2 2.8"/>',
 book:'<path d="M5.2 4.6h10.3a3 3 0 0 1 3 3V20H8.2a3 3 0 0 1-3-3V4.6z"/><path d="M5.2 17a3 3 0 0 1 3-3h10.3"/><path d="M9 8.2h5"/>',
 music:'<path d="M9 18V6.2l10-2V16"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
 musicoff:'<path d="M9 18V6.2l10-2V10"/><circle cx="6.5" cy="18" r="2.5"/><path d="M14 14.5a2.5 2.5 0 1 0 4 2"/><path d="M3.5 3.5l17 17"/>',
 voice:'<path d="M4 9.6v4.8h3.6L12.4 18.6V5.4L7.6 9.6H4z"/><path d="M15.8 9.2a4 4 0 0 1 0 5.6M18.4 6.6a7.6 7.6 0 0 1 0 10.8"/>',
 voiceoff:'<path d="M4 9.6v4.8h3.6L12.4 18.6V5.4L7.6 9.6H4z"/><path d="m16 9.6 4.4 4.8M20.4 9.6 16 14.4"/>',
 chev:'<path d="m6.5 9.5 5.5 5.5 5.5-5.5"/>',
 star:'<path d="m12 3.8 2.5 5.1 5.6.8-4 4 .9 5.6L12 16.6 7 19.3l.9-5.6-4-4 5.6-.8z"/>',
 swap:'<path d="M5 8h13l-3.2-3.2M19 16H6l3.2 3.2"/>',
 menu:'<path d="M4.5 7h15M4.5 12h15M4.5 17h15"/>',
 close:'<path d="m6 6 12 12M18 6 6 18"/>'
};
/* ================= 1. TINGKAT KELAS (tema adaptif) ================= */
const tierOf=id=>{if(!id)return null;if(id==='tka'||id==='tkb')return'low';const m=/^sd(\d)/.exec(id);if(!m)return null;const n=+m[1];return n<=2?'low':n<=4?'mid':'high'};
function gradeFromProgress(p){let best=null,t=-1;try{Object.keys((p&&p.prog)||{}).forEach(k=>{const st=k.split('|')[0];Object.values(p.prog[k]||{}).forEach(x=>{if((x.last||0)>t){t=x.last||0;best=st}})})}catch(e){}return best}
let tierFor=null;
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-act=stg]');if(b){tierFor=hasDB()?DB.cur:null;setTimeout(()=>{applyTier()},50)}},true);
function currentTier(){let t=null;try{
  if(typeof S!=='undefined'&&S.stg&&hasDB()&&tierFor===DB.cur)t=tierOf(S.stg);
  if(!t&&curP())t=tierOf(gradeFromProgress(curP()));
  if(!t&&hasDB()&&DB.lastSt==='tk')t='low';
  if(!t)t=localStorage.getItem('edu_level_pref');
 }catch(e){}
 return /^(low|mid|high)$/.test(t)?t:'low'}
function applyTier(){const t=currentTier();if(B.dataset.tier!==t){B.dataset.tier=t;B.dataset.level=t;try{localStorage.setItem('edu_level_pref',t)}catch(e){}buildDecor()}}
/* ================= 2. SIANG / MALAM ================= */
const todFor=d=>{const m=d.getHours()*60+d.getMinutes();if(m>=360&&m<1050)return'day';if((m>=1050&&m<1110)||(m>=300&&m<360))return'dusk';return'night'};
const qTod=(()=>{try{const v=new URLSearchParams(location.search).get('tod');return/^(day|dusk|night)$/.test(v)?v:null}catch(e){return null}})();
function applyTod(){const t=qTod||todFor(new Date());if(B.dataset.tod!==t)B.dataset.tod=t}
function rnd(seed){let s=seed;return()=>(s=(s*16807)%2147483647)/2147483647}
function buildScene(){const bg=$('.mn-bg');if(!bg||bg.querySelector('.dn'))return;
 const r=rnd(20261219);let st='';for(let i=0;i<46;i++){const k=i%9===0?'lg':i%3===0?'md':'';st+=`<i class="${k}" style="left:${(r()*100).toFixed(1)}%;top:${(r()*62).toFixed(1)}%;animation-duration:${(2.2+r()*3.4).toFixed(1)}s;animation-delay:-${(r()*4).toFixed(1)}s"></i>`}
 let sp='';for(let i=0;i<5;i++)sp+=`<b class="sparkx" style="left:${(8+r()*84).toFixed(1)}%;top:${(6+r()*42).toFixed(1)}%;animation-delay:-${(r()*5).toFixed(1)}s"></b>`;
 const d=document.createElement('div');d.className='dn';d.setAttribute('aria-hidden','true');
 d.innerHTML=`<i class="sk sk-night"></i><i class="sk sk-dusk"></i><i class="sk sk-day"></i>
 <div class="gal"><i class="neb n1"></i><i class="neb n2"></i><i class="neb n3"></i><i class="band"></i><i class="dust"></i><i class="orbit o1"></i><i class="orbit o2"></i><i class="planet"></i></div>
 <div class="stx">${st}${sp}</div><i class="shoot"></i>
 <div class="sun3d"><i class="halo"></i><i class="rays2"></i><i class="disc"></i></div>
 <div class="moon3d"><i class="halo"></i><i class="disc"></i></div>
 <div class="clouds"><i class="cld c1"></i><i class="cld c2"></i><i class="cld c3"></i><i class="cld c4"></i></div>
 <div class="pollen">${Array.from({length:9},(_,i)=>`<i style="left:${(5+r()*90).toFixed(1)}%;top:${(30+r()*50).toFixed(1)}%;animation-delay:-${(r()*8).toFixed(1)}s;animation-duration:${(7+r()*6).toFixed(1)}s"></i>`).join('')}</div>`;
 bg.insertBefore(d,bg.firstChild)}
/* ================= 3. NAVBAR ================= */
let nb,dd,mm;
function item(act,icon,label,id){return `<button class="zn-i" type="button" data-act="${act}" data-nav="${id||act}" aria-label="${label}" data-tip="${label}">${ic(ICON[icon])}<span class="dot" hidden></span></button>`}
function tgl(act,id,label){return `<button class="zn-i zn-tg" type="button" data-act="${act}" data-nav="${id}" aria-label="${label}" data-tip="${label}"><span class="i-on">${ic(ICON[id==='mu'?'music':'voice'])}</span><span class="i-off">${ic(ICON[id==='mu'?'musicoff':'voiceoff'])}</span></button>`}
function mrow(act,icon,label,id){return `<button class="m-r" type="button" data-act="${act}" data-nav="${id||act}">${ic(ICON[icon])}<b>${label}</b><i class="dot" hidden></i></button>`}
function buildNav(){if($('#nb'))return;
 nb=document.createElement('header');nb.id='nb';nb.className='zn';nb.setAttribute('role','banner');
 nb.innerHTML=`<a class="zn-word" href="#" data-act="home" aria-label="Edu Ceria, ke beranda"><span>Edu</span> <span>Ceria</span></a>
 <nav class="zn-right" aria-label="Navigasi utama">
  <div class="zn-cap zn-main" role="group">${item('home','home','Beranda')}${item('hub','game','Game')}${item('album','album','Album')}${item('rev','book','Ulasan')}<i class="zn-sep zn-main-sep"></i>${tgl('mu','mu','Musik')}${tgl('vo','vo','Suara pembaca')}</div>
  <div class="zn-cap zn-only-tg" role="group">${tgl('mu','mu','Musik')}${tgl('vo','vo','Suara pembaca')}</div>
  <button class="zn-user" type="button" id="nbUser" aria-haspopup="true" aria-expanded="false" aria-label="Menu pemain"><span class="zn-av"><img alt="" src=""></span><span class="zn-name"><b id="nbName"></b>${ic(ICON.chev)}</span></button>
  <button class="zn-burger" type="button" id="nbBurger" aria-label="Buka menu" aria-expanded="false">${ic(ICON.menu)}</button>
 </nav>`;
 document.body.appendChild(nb);
 dd=document.createElement('div');dd.id='nbDd';dd.className='zn-dd';dd.setAttribute('role','menu');
 dd.innerHTML=`<div class="dd-h"><span class="dd-av"><img alt="" src=""></span><span class="dd-t"><b id="ddName"></b><small id="ddStat"></small></span></div>
  <button class="dd-r" type="button" role="menuitem" data-act="cap">${ic(ICON.star)}<b>Capaianku</b></button>
  <button class="dd-r" type="button" role="menuitem" data-act="plr0">${ic(ICON.swap)}<b>Ganti pemain</b></button>`;
 document.body.appendChild(dd);
 mm=document.createElement('div');mm.id='nbM';mm.className='zn-m';
 mm.innerHTML=`<div class="zn-mc"><div class="m-who"><span class="dd-av"><img alt="" src=""></span><span class="dd-t"><b class="mName"></b><small class="mStat"></small></span></div>
  <div class="m-list">${mrow('home','home','Beranda')}${mrow('hub','game','Game')}${mrow('album','album','Album')}${mrow('rev','book','Ulasan')}${mrow('cap','star','Capaianku')}${mrow('plr0','swap','Ganti pemain')}</div>
  <div class="m-foot"><button class="m-t" type="button" data-act="mu" data-nav="mu"><span class="i-on">${ic(ICON.music)}</span><span class="i-off">${ic(ICON.musicoff)}</span><b>Musik</b><em></em></button><button class="m-t" type="button" data-act="vo" data-nav="vo"><span class="i-on">${ic(ICON.voice)}</span><span class="i-off">${ic(ICON.voiceoff)}</span><b>Suara</b><em></em></button></div></div>`;
 document.body.appendChild(mm);
 $('#nbUser').addEventListener('click',e=>{e.stopPropagation();toggleDd()});
 $('#nbBurger').addEventListener('click',e=>{e.stopPropagation();toggleM()});
 mm.addEventListener('click',e=>{if(e.target===mm)closeAll()});
 document.addEventListener('click',e=>{if(e.target.closest('.zn-dd [data-act],.zn-m [data-act]'))return closeAll();if(!e.target.closest('.zn-dd,.zn-user'))setDd(false)},true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAll()});
 window.addEventListener('resize',()=>{if(innerWidth>760)setM(false)});
 const onScroll=()=>nb.classList.toggle('sc',scrollY>6);addEventListener('scroll',onScroll,{passive:true});onScroll()}
function setDd(on){if(!dd)return;dd.classList.toggle('on',on);const u=$('#nbUser');u&&u.setAttribute('aria-expanded',String(on))}
function setM(on){if(!mm)return;mm.classList.toggle('on',on);const b=$('#nbBurger');if(b){b.setAttribute('aria-expanded',String(on));b.innerHTML=ic(ICON[on?'close':'menu']);b.setAttribute('aria-label',on?'Tutup menu':'Buka menu')}document.documentElement.classList.toggle('zn-lock',on)}
const toggleDd=()=>{const on=!dd.classList.contains('on');setM(false);setDd(on)},toggleM=()=>{const on=!mm.classList.contains('on');setDd(false);setM(on)},closeAll=()=>{setDd(false);setM(false)};
const ACTIVE={home:'home',hub:'hub',arc:'hub',game:'hub',album:'album',rev:'rev'};
let lastImg='';
function syncNav(){buildNav();
 const p=curP(),has=!!p;
 nb.classList.toggle('nop',!has);document.documentElement.style.setProperty('--nbh',(innerWidth<=760?64:68)+'px');
 const act=ACTIVE[scr()]||(scr()==='cap'?'cap':'');
 $$('#nb [data-nav],#nbM [data-nav]').forEach(b=>{const id=b.dataset.nav;let on=id===act;if(id==='mu'||id==='vo'){const v=id==='mu'?(typeof MU!=='undefined'&&MU.on):(typeof VO!=='undefined'&&VO.on);b.classList.toggle('off',!v);b.setAttribute('aria-pressed',String(!!v));const em=b.querySelector('em');if(em)em.textContent=v?'Nyala':'Mati';return}b.classList.toggle('on',on);if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 const acc=$('#nbUser');acc.classList.toggle('on',act==='cap');
 if(has){const name=DB.cur,st=typeof stat==='function'?stat():{stars:0,done:0};
  $('#nbName').textContent=name;$('#ddName').textContent=name;$('#nbM .mName').textContent=name;
  const s=`⭐ ${st.stars} · ${st.done} level`;$('#ddStat').textContent=s;$('#nbM .mStat').textContent=s;
  let src='';try{src=cimg(DB.lastSt==='tk'?'tk':'sd',p.av||'m',(p.hijab===true?'|hijab':''),1)}catch(e){}
  if(src&&src!==lastImg){lastImg=src;$$('#nb .zn-av img,#nbDd .dd-av img,#nbM .dd-av img').forEach(i=>i.src=src)}
  const rev=((p.rev||[]).length>0),chest=((p.coins||0)>=60);
  const set=(sel,v)=>$$(sel).forEach(d=>d.hidden=!v);
  set('#nb [data-nav=rev] .dot,#nbM [data-nav=rev] .dot',rev);set('#nb [data-nav=hub] .dot,#nbM [data-nav=hub] .dot',chest);
 }
}
/* ================= 4. DEKORASI 3D BERANDA ================= */
function emo(ch){return `<span class="em3">${ch}</span>`}
const DEC={
 low:[['o3','8%','30%',74,16,'#ff9ac8','#e0457f'],['o3','88%','27%',58,24,'#ffe27a','#ffa51c'],['o3','14%','66%',44,12,'#8fd2ff','#2f7bff'],['s3','21%','15%',40,20],['s3','84%','56%',34,18],['e','6%','48%',54,14,'📚'],['e','88%','68%',50,18,'✏️']],
 mid:[['o3','8%','34%',62,16,'#6be8d6','#12a89c'],['o3','89%','30%',44,22,'#ffc46b','#ff8a1f'],['s3','20%','16%',34,18],['e','7%','56%',48,14,'📚'],['e','88%','62%',50,20,'🚀']],
 high:[['ring','6%','30%',150,10],['ring','87%','58%',120,14],['o3','13%','64%',26,18,'#f6d27a','#c8962a'],['o3','86%','24%',20,22,'#cdd8ff','#6b7fd6'],['dm','90%','40%',22,14],['dots','4%','76%',120,6]]
};
function buildDecor(){const mn=$('.mn');if(!mn)return;const old=mn.querySelector('.dc');if(old)old.remove();
 const t=B.dataset.tier||'low',c=document.createElement('div');c.className='dc';c.setAttribute('aria-hidden','true');
 c.innerHTML=(DEC[t]||DEC.low).map(([k,x,y,sz,d,a,b2],i)=>{const base=`left:${x};top:${y};--d:${d};--sz:${sz}px;animation-delay:-${i*1.1}s`;
  if(k==='o3')return `<i class="o3 hs${i>2?' hide-s':''}" style="${base};--c1:${a};--c2:${b2}"></i>`;
  if(k==='s3')return `<i class="s3 hs" style="${base}"></i>`;
  if(k==='e')return `<i class="e3 hs hide-s" style="${base}">${a}</i>`;
  if(k==='ring')return `<i class="rg hs" style="${base}"></i>`;
  if(k==='dm')return `<i class="dmd hs hide-s" style="${base}"></i>`;
  return `<i class="dts hide-s" style="${base}"></i>`}).join('');
 mn.insertBefore(c,mn.firstChild);if(window.emojify)emojify(c)}
document.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const mn=$('.mn');if(!mn)return;mn.style.setProperty('--px',((e.clientX/innerWidth-.5)*2).toFixed(3));mn.style.setProperty('--py',((e.clientY/innerHeight-.5)*2).toFixed(3))},{passive:true});
/* ================= PEMASANGAN ================= */
const _home=window.home;
if(typeof _home==='function'){window.home=function(){_home.apply(this,arguments);applyTier();buildDecor()}}
const _skin=window.skin;
window.skin=function(){if(typeof _skin==='function')_skin.apply(this,arguments);applyTier();applyTod();syncNav()};
const _mb=window.musicBtn;if(typeof _mb==='function')window.musicBtn=function(){_mb.apply(this,arguments);syncNav()};
const _sv=window.syncVO;if(typeof _sv==='function')window.syncVO=function(){_sv.apply(this,arguments);syncNav()};
function init(){buildScene();buildNav();applyTier();applyTod();syncNav();if(scr()==='home')buildDecor()}
init();
setInterval(()=>{applyTod();syncNav()},20000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){applyTod();syncNav()}});
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(syncNav,120)});
setTimeout(()=>{applyTier();syncNav()},800);
window.__v14={applyTod,applyTier,syncNav};
})();
