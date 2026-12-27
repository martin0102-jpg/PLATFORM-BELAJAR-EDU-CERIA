/* Edu Ceria v3: pembahasan per bank soal, materi per level, mini game, musik per tema */
const TIP={ipa:'Hubungkan dengan hal nyata yang pernah kamu lihat, lalu ucapkan kalimat itu dengan bahasamu sendiri.',ips:'Bayangkan tempat atau orang itu di sekitarmu, lalu hafalkan pasangannya, misalnya tempat dan kegunaannya.',ppkn:'Ingat pasangan sila dengan lambangnya, dan kaitkan sikap dengan nilai baik seperti jujur dan gotong royong.',seni:'Bayangkan bunyinya atau gerakannya, lalu kaitkan dengan asal daerah atau cara memainkannya.',pjok:'Coba gerakkan tubuhmu sesuai soal. Tubuh yang bergerak lebih mudah mengingat.',agama:'Bayangkan dirimu melakukan sikap itu, lalu ceritakan contohnya kepada orang tua.',indo:'Baca keras-keras, lalu pecah kata menjadi suku kata.',ing:'Ucapkan kata Inggrisnya tiga kali sambil membayangkan gambarnya.',def:'Ucapkan jawabannya dengan lantang bersama Ayah atau Bunda.'};
const _w=why;why=function(q,a,i){const r=_w(q,a,i);if(!r.startsWith('Baca soal'))return r;const t=q.q.trim(),ch=q.t==='mc'&&q.o&&i!=null&&i!==q.a&&q.o[i]!=null?`Kamu memilih "${q.o[i]}", itu belum cocok. `:'';
 return ch+(/\.\.\.$/.test(t)?`Kalimat yang benar adalah "${t.replace(/\.\.\.$/,a)}".`:`Soal "${t}" jawabannya ${a}.`)+' '+(TIP[S.sub]||TIP.def)};
function lvEx(){if(!S.lv)return'';let qs=[];try{qs=buildLevel(S.stg,S.sub,S.lv)}catch(e){return''}
 const it=qs.filter(q=>q.t==='mc'&&q.o&&q.o[q.a]!=null).slice(0,3).map(q=>{const a=q.o[q.a],t=q.q.trim();return q.pic?`<div class="ex"><span>${esc(q.pic)}</span><b>${esc(a)}</b></div>`:`<div class="ex t">${esc(/\.\.\.$/.test(t)?t.replace(/\.\.\.$/,a):t+' '+a)}</div>`});
 return it.length?`<div class="exw"><h3>🔎 Kenalan dulu di Level ${S.lv}</h3>${it.join('')}</div>`:''}
const _sl=scrLearn;scrLearn=function(){_sl();if(S.lv){const c=app.querySelectorAll('.lc')[(S.lv-1)%3];if(c){c.classList.add('fk');c.querySelector('b').insertAdjacentText('beforeend',' ⭐ fokus level ini')}}app.querySelector('.tip').insertAdjacentHTML('beforebegin',lvEx())};
/* musik per tema */
const PB=PEN.slice(),CB=CH.map(c=>[c[0],c[1].slice()]),TB={m:TRK.menu.bpm,q:TRK.quiz.bpm},TN={tkb:[7,.85],sd12:[2,1.08],sd34:[5,1.15],sd56:[-3,.92]};
function tune(k){const[s,f]=TN[k]||[0,1];PEN.forEach((_,i)=>PEN[i]=PB[i]+s);CH.forEach((c,i)=>{c[0]=CB[i][0]+s;c[1]=CB[i][1].map(x=>x+s)});TRK.menu.bpm=TB.m*f;TRK.quiz.bpm=TB.q*f}
let tk='';const _sk=skin;skin=function(){_sk();const k=document.body.dataset.th;if(k!==tk){tk=k;tune(k)}
 if(S.scr==='map'){const b=app.querySelector('[data-act=lrn]');if(b)b.insertAdjacentHTML('afterend','<button class="chip b" data-act="gmo" style="margin:0 0 12px 8px">🎮 Main Game</button>')}};
document.addEventListener('click',e=>{if(MU.on&&e.target.closest('button')&&!e.target.closest('.opt'))beep(520+Math.random()*140,.05)},true);
/* mini game */
let G=null;const rnd=a=>[...a].sort(()=>Math.random()-.5);
const _r2=render;render=function(){if(S.scr==='game'){head();scrGame();skin()}else _r2()};
const _rs2=result;result=function(){_rs2();const r=document.querySelector('.res .row');if(r)r.insertAdjacentHTML('beforeend','<button class="alt" data-act="gmo">🎮 Main Game</button>')};
function scrGame(){
 if(!G){app.innerHTML=`${back('lvback','Peta Level')}<div class="panel"><h2>🎮 Main Game</h2><p class="sub">Istirahat sebentar sambil melatih ingatan dan kosakata.</p><div class="grid two"><button class="gcd" data-act="gm" data-v="mem"><span class="em">🃏</span><b>Cocokkan Kartu</b></button><button class="gcd" data-act="gm" data-v="word"><span class="em">🔤</span><b>Susun Kata</b></button></div></div>`;return}
 app.innerHTML=`${back('gmx','Pilih Game')}<div class="panel"><h2>${G.m==='mem'?'🃏 Cocokkan Kartu':'🔤 Susun Kata'}</h2><p class="sub" id="gs"></p><div id="gb"></div></div>`;gDraw()}
function gStart(m){const k=TH(S.stg);if(m==='mem'){const n={tka:6,tkb:6,sd12:8,sd34:8,sd56:10}[k],src=rnd([...new Set(WORDS.map(w=>w.e).concat(FLO[k]))]).slice(0,n);G={m,c:rnd([...src,...src]).map(e=>({e,o:0,d:0})),pk:[],mv:0,d:0,lock:0}}
 else{const r={tka:[3,5],tkb:[3,5],sd12:[4,6],sd34:[5,7],sd56:[6,12]}[k];let p=WORDS.filter(w=>!w.id.includes(' ')&&w.id.length>=r[0]&&w.id.length<=r[1]);if(p.length<5)p=WORDS.filter(w=>!w.id.includes(' '));G={m,l:rnd(p).slice(0,5),i:0};wSet()}go('game')}
function wSet(){G.p=0;G.u=[];G.s=rnd([...G.l[G.i].id])}
function gDraw(){const b=$('#gb'),s=$('#gs');if(!b)return;
 if(G.m==='mem'){const n=G.c.length;s.textContent=`Langkah ${G.mv} · Pasangan ${G.d} dari ${n/2}`;b.innerHTML=`<div class="gbd" style="grid-template-columns:repeat(${n>16?5:4},1fr)">${G.c.map((c,i)=>`<button class="mcd${c.o?' o':''}${c.d?' d':''}" data-act="mc" data-v="${i}">${c.o||c.d?c.e:'❓'}</button>`).join('')}</div>`+(G.d*2===n?`<div class="tip">🎉 Hebat! Selesai dengan ${G.mv} langkah.</div><div class="row"><button class="go" data-act="gm" data-v="mem">Main Lagi</button></div>`:'');return}
 const w=G.l[G.i];if(!w){s.textContent='';b.innerHTML=`<div class="tip">🎉 Selesai! ${G.l.length} kata berhasil kamu susun.</div><div class="row"><button class="go" data-act="gm" data-v="word">Main Lagi</button></div>`;return}
 s.textContent=`Kata ${G.i+1} dari ${G.l.length}`;b.innerHTML=`<div style="font-size:72px;text-align:center">${w.e}</div><div class="gtl">${[...w.id].map((c,i)=>`<b>${i<G.p?c.toUpperCase():''}</b>`).join('')}</div><div class="gtl" id="gl">${G.s.map((c,i)=>`<button class="glt" data-act="lt" data-v="${i}"${G.u.includes(i)?' disabled':''}>${c.toUpperCase()}</button>`).join('')}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,v=b.dataset.v;
 if(a==='gmo'){G=null;return go('game')}if(a==='gmx'){G=null;return go('game')}if(a==='gm')return gStart(v);if(!G)return;
 if(a==='mc'){const c=G.c[+v];if(G.lock||c.o||c.d)return;c.o=1;G.pk.push(c);beep(500,.06);
  if(G.pk.length===2){G.mv++;const[x,y]=G.pk;if(x.e===y.e){x.d=y.d=1;x.o=y.o=0;G.d++;G.pk=[];sOK();if(G.d*2===G.c.length){sWIN();confetti(innerWidth/2,innerHeight/3)}}else{G.lock=1;sNO();setTimeout(()=>{x.o=y.o=0;G.pk=[];G.lock=0;gDraw()},750)}}gDraw()}
 if(a==='lt'){const w=G.l[G.i],i=+v;if(G.s[i]===w.id[G.p]){G.u.push(i);G.p++;beep(600+G.p*60,.1);if(G.p===w.id.length){sOK();confetti(innerWidth/2,innerHeight/3,40);setTimeout(()=>{G.i++;if(G.i<G.l.length)wSet();else sWIN();gDraw()},800)}gDraw()}else{sNO();const l=$('#gl');l&&l.classList.add('shk');setTimeout(()=>l&&l.classList.remove('shk'),300)}}});
