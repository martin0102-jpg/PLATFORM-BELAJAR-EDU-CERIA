/* Edu Ceria v8: suara pembaca soal yang benar (tambah, kurang, kali, bagi, sama dengan, persen, pangkat dua, singkatan, bahasa Inggris) */
(function(){
'use strict';
/* Pengaturan suara pembaca (text-to-speech bawaan peramban). Ubah di sini saja. */
var VOICE_CERDAS = { pitch: 1.3, pitchFallback: 1.05, rateId: 0.9, rateEn: 0.88 };
const ABBR=[[/\bKPK\b/g,'ka pe ka'],[/\bFPB\b/g,'ef pe be'],[/\bPPKn\b/g,'pe pe ka en'],[/\bPJOK\b/g,'pe jok'],[/\bIPA\b/g,'i pe a'],[/\bIPS\b/g,'i pe es'],[/\bTK\b/g,'te ka'],[/\bSD\b/g,'es de'],[/\bUUD\b/g,'u u de'],[/\bDPR\b/g,'de pe er'],[/\bBPK\b/g,'be pe ka'],[/\bPBB\b/g,'pe be be'],[/\bASEAN\b/g,'a se an'],[/\bOPEC\b/g,'opek'],[/\bMA\b/g,'em a'],[/W\.R\./g,'we er'],[/R\.A\./g,'er a'],[/\bIr\./g,'insinyur'],[/\bkok\b/g,'kok'],[/\bDNA\b/g,'de en a'],[/\bCO2\b/g,'ce o dua']];
const EMO=/[\p{Extended_Pictographic}\u200d\ufe0f\u20e3]|[\u{1F1E6}-\u{1F1FF}]/gu;
const ID_MARK=/\b(yang|dalam|bahasa|adalah|apa|mana|dari|untuk|dengan|ini|itu|artinya|tulis|ketik|berapa|gambar|kata|disebut|inggris|inggrisnya|dan|di|ke|nya|atau|kita|saat|hewan|warna|huruf|angka|bentuk|sebutkan|siapa|kapan|jumlah|setelah|sebelum|termasuk|lawan|persamaan)\b/i;
function prep(t,lang){
 t=String(t);
 for(let i=0;i<3;i++)t=t.replace(/(\d)\.(\d{3})(?!\d)/g,'$1$2');
 t=t.replace(/Rp\s?(\d+)/g,'$1 rupiah');
 t=t.replace(/(\d+)\s?%/g,'$1 persen').replace(/(\d+)\s?²/g,'$1 pangkat dua').replace(/(\d+)\s?³/g,'$1 pangkat tiga');
 t=t.replace(/√\s?(\d+)/g,'akar $1');
 if(lang==='en'){t=t.replace(/_{2,}/g,' blank ').replace(/\s\+\s/g,' plus ')}
 else{
  t=t.replace(/\s*\+\s*/g,' tambah ')
     .replace(/\s+[−–]\s+/g,' kurang ').replace(/(\d)\s*[−–-]\s*(?=\d)/g,'$1 kurang ')
     .replace(/(\d|\))\s*[×✕]\s*(?=\d|\()/g,'$1 kali ').replace(/(\d)\s+x\s+(?=\d)/g,'$1 kali ')
     .replace(/\s*÷\s*/g,' dibagi ').replace(/(\d)\s*:\s*(?=\d)/g,'$1 dibagi ')
     .replace(/=\s*(\.{3}|…)/g,' sama dengan berapa').replace(/\s*=\s*/g,' sama dengan ')
     .replace(/_{2,}/g,' titik titik ');
  ABBR.forEach(([r,v])=>{t=t.replace(r,v)});
 }
 t=t.replace(/(\.{3}|…)/g,', ').replace(/["“”*]/g,'').replace(EMO,'').replace(/\s*\(\s*/g,', ').replace(/\s*\)\s*/g,', ').replace(/\s+/g,' ').replace(/\s+([.,?!])/g,'$1').trim();
 return t}
const isEngSub=()=>typeof S!=='undefined'&&(S.sub==='ing'||S.sub==='ingtk');
function qParts(q){
 const parts=[],txt=q.q,eng=isEngSub();
 const ind=ID_MARK.test(txt);
 if(eng&&!ind)parts.push({t:txt,l:'en'});
 else if(eng&&/"[^"]+"/.test(txt)){
  const quotedEn=/artinya|lampau|bentuk jamak|plural/i.test(txt)&&!/dalam bahasa Inggris/i.test(txt);
  let last=0,m;const re=/"([^"]+)"/g;
  while((m=re.exec(txt))){if(m.index>last)parts.push({t:txt.slice(last,m.index),l:'id'});parts.push({t:m[1],l:quotedEn?'en':'id'});last=re.lastIndex}
  if(last<txt.length)parts.push({t:txt.slice(last),l:'id'});
 }else if(eng&&/What is this|Which one is/i.test(txt)){
  txt.split(/(?<=[?!.])\s+|\s*\(|\)\s*/).filter(Boolean).forEach(s=>parts.push({t:s,l:ID_MARK.test(s)?'id':'en'}))
 }else parts.push({t:txt,l:'id'});
 if(q.t==='mc'){
  const optEn=eng&&(/Inggris|English|^Which|^What|^The |^She |^I |^They |^He |^We |^This |^Yesterday/i.test(txt)||!ind)&&!/artinya/i.test(txt);
  q.o.forEach((o,i)=>{parts.push({t:'Pilihan '+'ABCD'[i]+',',l:'id'});parts.push({t:String(o),l:optEn?'en':'id'})});
 }
 return parts}
let voices=[];const loadV=()=>{try{voices=speechSynthesis.getVoices()||[]}catch(e){}};loadV();try{speechSynthesis.onvoiceschanged=loadV}catch(e){}
function pick(l){const pre=l==='en'?['en-US','en_US','en-GB','en']:['id-ID','id_ID','id'];
 for(const p of pre){const c=voices.filter(v=>(v.lang||'').replace('_','-').toLowerCase().startsWith(p.toLowerCase()));if(c.length)return c.find(v=>/google|natural|online|gadis|andika/i.test(v.name))||c[0]}return null}
window.ttsPrep=prep;
window.speakQ=q=>qParts(q);
window.speak=function(x){try{
 if(!('speechSynthesis' in window))return;speechSynthesis.cancel();loadV();
 const parts=typeof x==='string'?[{t:x,l:'id'}]:x;
 parts.forEach(p=>{const t=prep(p.t,p.l);if(!t||!/[\p{L}\p{N}]/u.test(t))return;const u=new SpeechSynthesisUtterance(t);u.lang=p.l==='en'?'en-US':'id-ID';const v=pick(p.l);if(v)u.voice=v;u.rate=p.l==='en'?VOICE_CERDAS.rateEn:VOICE_CERDAS.rateId;/* Pitch ceria hanya bila suara bahasanya benar-benar ada. Bila fallback ke suara bahasa lain, pitch tetap normal agar tidak terdengar aneh (mis. suara Inggris membaca teks Indonesia). */
const cocok=v&&((v.lang||'').replace('_','-').toLowerCase().startsWith(p.l==='en'?'en':'id'));u.pitch=cocok?VOICE_CERDAS.pitch:VOICE_CERDAS.pitchFallback;speechSynthesis.speak(u)})
}catch(e){}};
const _go=go;go=function(scr,extra){try{speechSynthesis.cancel()}catch(e){}return _go(scr,extra)};

/* status suara (nyala/mati) tersimpan di perangkat */
window.VO={on:(()=>{try{return localStorage.getItem('educeria_vo')!=='0'}catch(e){return true}})()};
window.syncVO=function(){const h=document.getElementById('vo');if(h){h.textContent=VO.on?'🗣️':'🤐';h.setAttribute('aria-pressed',String(VO.on));h.setAttribute('aria-label',VO.on?'Suara pembaca: nyala. Ketuk untuk mematikan':'Suara pembaca: mati. Ketuk untuk menyalakan');h.title=VO.on?'Suara pembaca nyala':'Suara pembaca mati'}
 document.querySelectorAll('.vbtn[data-act=vo]').forEach(b=>{b.textContent=VO.on?'🔊 Suara: Nyala':'🔇 Suara: Mati';b.classList.toggle('off',!VO.on);b.setAttribute('aria-pressed',String(VO.on))})};
window.setVO=function(on){VO.on=!!on;try{localStorage.setItem('educeria_vo',on?'1':'0')}catch(e){}if(!on){try{speechSynthesis.cancel()}catch(e){}}syncVO()};
(function(){const mu=document.getElementById('mu');if(mu&&!document.getElementById('vo'))mu.insertAdjacentHTML('afterend','<button class="chip" id="vo" data-act="vo"></button>');
 const hs=document.getElementById('hs');if(hs)hs.setAttribute('aria-label','Capaianku');syncVO();
 window.musicBtn=function(){const b=document.getElementById('mu');b.textContent=MU.on?'🎵':'🔕';b.setAttribute('aria-label',MU.on?'Musik nyala. Ketuk untuk mematikan':'Musik mati. Ketuk untuk menyalakan');b.title=MU.on?'Musik nyala':'Musik mati'};musicBtn()})();
})();
