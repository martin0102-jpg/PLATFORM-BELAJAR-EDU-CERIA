/* Edu Ceria — Login akun (username/password) + sinkron progres + Ulasan Keseluruhan.
   Bila API tidak terjangkau (offline/file://), aplikasi tetap jalan dengan mode lokal
   seperti sebelumnya. Token disimpan di localStorage 'educeria_token'. */
(function(){
"use strict";
var LS_TOKEN = 'educeria_token', LS_USER = 'educeria_user';
function getToken(){ try{ return localStorage.getItem(LS_TOKEN); }catch(e){ return null; } }
function refreshAuthBtn(){
  try{
    installNavLogin();
    installAccountRows();
    var u=getUser();
    var label = u&&u.akun ? '👤 '+u.akun.username : '🔐 Masuk';
    ['auBtn','nbLogin'].forEach(function(id){
      var b=document.getElementById(id); if(b) b.textContent=label;
    });
    updateAccountRows();
    syncProfileVisibility();
  }catch(e){}
}
/* Satu tombol profil saja: bila tombol pemain v14 (#nbUser: avatar+nama
   pemain) sudah tampil, tombol akun kuning (#nbLogin) disembunyikan dan
   akses akun dipindah menjadi baris di dropdown pemain. Di ponsel tombol
   pemain v14 selalu tersembunyi, jadi tombol akun tetap ditampilkan
   (akses akun juga tersedia di menu burger). */
function navHasPlayer(){
  var nb=document.getElementById('nb');
  return !!(nb && !nb.classList.contains('nop'));
}
function hasLocalPlayer(){
  try{ return typeof DB!=='undefined' && !!DB.cur; }catch(e){ return false; }
}
/* ===== MODEL v17.1: satu akun, BANYAK profil (tersimpan di database) =====
   Akun adalah wadah login. Setiap profil anak adalah baris profil_siswa
   milik akun itu, dengan nama, karakter, tingkat, dan progres sendiri.
   Perangkat hanya memegang salinan profil yang sedang dipilih; logout
   menghapus salinan itu sehingga tampilan kembali seperti belum login. */
var LS_PROFIL = 'educeria_profil_aktif';   // profil terpilih (dari server)
var LS_PROFILES = 'educeria_profiles';     // cache daftar profil akun
var TINGKAT_ALL = ['tk_a','tk_b','sd1','sd2','sd3','sd4','sd5','sd6'];
function tingkatLabel(t){
  return {tk_a:'TK A',tk_b:'TK B',sd1:'Kelas 1',sd2:'Kelas 2',sd3:'Kelas 3',sd4:'Kelas 4',sd5:'Kelas 5',sd6:'Kelas 6'}[t]||t||'';
}
function getActiveProfile(){
  try{ var s=localStorage.getItem(LS_PROFIL); return s?JSON.parse(s):null; }catch(e){ return null; }
}
function setActiveProfile(pf){
  try{
    if(pf) localStorage.setItem(LS_PROFIL, JSON.stringify(pf));
    else localStorage.removeItem(LS_PROFIL);
  }catch(e){}
}
function getCachedProfiles(){
  try{ var s=localStorage.getItem(LS_PROFILES); return s?JSON.parse(s):[]; }catch(e){ return []; }
}
function cacheProfiles(list){
  try{ localStorage.setItem(LS_PROFILES, JSON.stringify(list||[])); }catch(e){}
}
/* Profil dianggap lengkap bila berasal dari server (selalu lengkap:
   nama+karakter+tingkat wajib saat dibuat). Fungsi lama dipertahankan. */
function profilComplete(pf){
  return !!(pf && pf.id && String(pf.nama_panggilan||'').trim() && (pf.avatar_id==='m'||pf.avatar_id==='f') && pf.tingkat);
}
function ensureLocalPlayerFromProfile(pf){
  try{
    if(!pf || !String(pf.nama_panggilan||'').trim()) return;
    if(typeof DB==='undefined') return;
    var name=String(pf.nama_panggilan).trim().slice(0,20);
    /* Bila nama panggilan profil diganti, buang salinan lokal lama milik
       profil yang sama agar tidak ada pemain yatim di perangkat. */
    if(DB.cur && DB.cur!==name && DB.players[DB.cur] && pf.id && DB.players[DB.cur].profilId===pf.id){
      delete DB.players[DB.cur];
    }
    DB.players[name]=DB.players[name]||{prog:{},created:Date.now()};
    if(pf.avatar_id==='m'||pf.avatar_id==='f') DB.players[name].av=pf.avatar_id;
    DB.players[name].profilId = pf.id || null;
    DB.players[name].tingkatAwal = pf.tingkat || null;
    if(Array.isArray(pf.tingkat_terbuka)) DB.players[name].tingkatTerbuka = pf.tingkat_terbuka;
    DB.cur=name;
    if(String(pf.tingkat||'').indexOf('tk')===0) DB.lastSt='tk';
    else if(pf.tingkat) DB.lastSt='sd';
    if(typeof save==='function') save();
  }catch(e){}
}
/* Bersihkan seluruh pemain lokal (dipanggil saat login akun lain & logout) */
function clearLocalPlayers(){
  try{
    if(typeof DB!=='undefined'){ DB.players={}; DB.cur=null; if(typeof save==='function') save(); }
  }catch(e){}
}
function applyServerProgressRows(rows){
  try{
    if(typeof DB==='undefined'||!DB.cur) return;
    var pl=DB.players[DB.cur]; if(!pl) return;
    pl.prog=pl.prog||{};
    rows.forEach(function(r){
      // Tingkat server (tk_a) -> id tahap lokal (tka)
      var lt=String(r.tingkat||'').replace('_','');
      var key=lt+'|'+r.mapel;
      pl.prog[key]=pl.prog[key]||{};
      var e=pl.prog[key][r.level]||{};
      pl.prog[key][r.level]={
        best:Math.max(e.best||0, parseInt(r.skor_terbaik,10)||0),
        stars:Math.max(e.stars||0, parseInt(r.bintang,10)||0),
        plays:Math.max(e.plays||0, parseInt(r.jumlah_main,10)||0),
        last:e.last||Date.now()
      };
    });
    if(typeof save==='function') save();
  }catch(e){}
}
function pullServerProgress(pf){
  if(!pf || !pf.id || !getToken()) return Promise.resolve(false);
  // Progres diambil untuk SEMUA tingkat milik profil ini dari database,
  // lalu digabungkan (maksimum) ke salinan lokal pemain terpilih.
  return Promise.all(TINGKAT_ALL.map(function(t){
    return api('/api/progress?profil_id='+encodeURIComponent(pf.id)+'&tingkat='+encodeURIComponent(t))
      .then(function(j){ if(j.ok && Array.isArray(j.progres)) applyServerProgressRows(j.progres); return !!j.ok; })
      .catch(function(){ return false; });
  })).then(function(rs){ return rs.some(Boolean); });
}
function loadProfiles(){
  if(!getToken()) return Promise.resolve([]);
  return api('/api/profil')
    .then(function(j){
      if(j.ok && Array.isArray(j.profil)){ cacheProfiles(j.profil); return j.profil; }
      return getCachedProfiles();
    })
    .catch(function(){ return getCachedProfiles(); });
}
function selectProfile(pf){
  if(!pf) return Promise.resolve(false);
  // Pastikan data profil lengkap (termasuk tingkat_terbuka dari server)
  // sebelum dipakai, bukan hanya salinan dasar dari respons login.
  if(!Array.isArray(pf.tingkat_terbuka)){
    return loadProfiles().then(function(list){
      var full=list.find(function(x){return String(x.id)===String(pf.id);})||pf;
      return selectProfile(full);
    });
  }
  setActiveProfile(pf);
  ensureLocalPlayerFromProfile(pf);
  return pullServerProgress(pf).then(function(){
    if(typeof syncProgressNow==='function') syncProgressNow();
    setAuthView(null);
    if(typeof go==='function') go('worlds');
    refreshAuthBtn();
    return true;
  });
}
function charImgFor(pf){
  var tk = String((pf&&pf.tingkat)||'').indexOf('tk')===0;
  var g = pf && pf.avatar_id==='f' ? 'f' : 'm';
  return 'assets/karakter-' + (tk?'tk':'sd') + '-' + g + '.png';
}
function showProfilesBox(){
  var app=document.getElementById('app'); if(!app) return;
  if(!getToken()){ showLoginBox(); return; }
  setAuthView('profiles');
  var user=getUser(), akun=(user&&user.akun)||{};
  var aktif=getActiveProfile();
  function render(list){
    var cards=(list||[]).map(function(pf){
      var isAktif = aktif && pf.id===aktif.id;
      var tuntas = Array.isArray(pf.tingkat_tuntas) ? pf.tingkat_tuntas.length : 0;
      return '<div class="prof-card'+(isAktif?' aktif':'')+'">'
        + '<img src="'+charImgFor(pf)+'" alt="">'
        + '<span class="prof-info"><b>'+esc(pf.nama_panggilan)+'</b><small>'+esc(tingkatLabel(pf.tingkat))+' · '+(pf.avatar_id==='f'?'Perempuan':'Laki-laki')+' · tuntas '+tuntas+' tingkat</small></span>'
        + (isAktif?'<span class="prof-cur">sedang dipakai</span>':'')
        + '<span class="prof-acts">'
        + '<button type="button" class="go" data-pf-main="'+esc(pf.id)+'">▶ Main</button>'
        + '<button type="button" class="alt" data-pf-edit="'+esc(pf.id)+'">Ubah</button>'
        + '<button type="button" class="alt prof-del" data-pf-del="'+esc(pf.id)+'" aria-label="Hapus profil '+esc(pf.nama_panggilan)+'">Hapus</button>'
        + '</span></div>';
    }).join('');
    app.innerHTML='<div class="panel auth-panel"><h2>👋 Pilih Profil</h2>'
      +'<p class="sub">Masuk sebagai <b>'+esc(akun.username||'')+'</b>. Pilih profil untuk bermain, atau buat profil baru — setiap profil menyimpan progresnya sendiri di database.</p>'
      +'<div id="profList">'+(cards||'<p class="sub">Belum ada profil. Buat profil pertamamu ya.</p>')+'</div>'
      +'<p class="sub" id="profMsg" role="status" aria-live="polite"></p>'
      +'<div class="row"><button type="button" class="go" id="profNew">＋ Buat Profil Baru</button>'
      +'<button type="button" class="alt" id="profReview">📊 Ulasan Keseluruhan</button></div>'
      +'<div class="row"><button type="button" class="alt" id="setUser">✏️ Ganti Username</button>'
      +'<button type="button" class="alt" id="setPass">🔑 Ganti Kata Sandi</button>'
      +'<button type="button" class="alt" id="auLogout">Keluar</button></div></div>';
    var msg=document.getElementById('profMsg');
    app.querySelectorAll('[data-pf-main]').forEach(function(b){
      b.addEventListener('click', function(){
        var pf=(list||[]).find(function(x){return String(x.id)===b.getAttribute('data-pf-main');});
        if(pf){ msg.textContent='Memuat profil '+pf.nama_panggilan+'…'; selectProfile(pf); }
      });
    });
    app.querySelectorAll('[data-pf-edit]').forEach(function(b){
      b.addEventListener('click', function(){
        var pf=(list||[]).find(function(x){return String(x.id)===b.getAttribute('data-pf-edit');});
        if(pf) showProfileForm(pf);
      });
    });
    app.querySelectorAll('[data-pf-del]').forEach(function(b){
      b.addEventListener('click', function(){
        var pf=(list||[]).find(function(x){return String(x.id)===b.getAttribute('data-pf-del');});
        if(!pf) return;
        if(!confirm('Hapus profil "'+pf.nama_panggilan+'"? Progres profil ini ikut terhapus.')) return;
        api('/api/profil?action=delete',{method:'POST',body:{id:pf.id}}).then(function(j){
          if(!j.ok){ msg.textContent=j.pesan||'Gagal menghapus profil.'; msg.className='sub bad'; return; }
          cacheProfiles(j.profil||[]);
          if(aktif && String(aktif.id)===String(pf.id)){ setActiveProfile(null); clearLocalPlayers(); }
          aktif=getActiveProfile();
          render(j.profil||[]);
          var m2=document.getElementById('profMsg'); if(m2){ m2.textContent='Profil dihapus.'; m2.className='sub ok'; }
        }).catch(function(){ msg.textContent='Server tidak terjangkau. Coba lagi nanti.'; msg.className='sub bad'; });
      });
    });
    document.getElementById('profNew').addEventListener('click', function(){ showProfileForm(null); });
    document.getElementById('profReview').addEventListener('click', function(){
      if(getActiveProfile()) showReviewBox();
      else { msg.textContent='Pilih profil dengan tombol Main dulu ya, ulasan dibuat per profil.'; msg.className='sub bad'; }
    });
    document.getElementById('setUser').addEventListener('click', showChangeUsernameBox);
    document.getElementById('setPass').addEventListener('click', showChangePasswordBox);
    document.getElementById('auLogout').addEventListener('click', function(){ doLogout(); });
  }
  render(getCachedProfiles());
  loadProfiles().then(function(list){
    if(document.getElementById('profList')) render(list);
  });
}
/* showProfileBox lama (satu profil per akun) dipertahankan sebagai alias:
   kini membuka form profil (buat baru bila pf kosong). */
function showProfileBox(pf){ showProfileForm(pf||null); }
function showProfileForm(pf){
  var app=document.getElementById('app'); if(!app) return;
  if(!getToken()){ showLoginBox(); return; }
  setAuthView('profile');
  var user=getUser(), akun=(user&&user.akun)||{};
  var edit = !!(pf && pf.id);
  var list=getCachedProfiles();
  var prefill = pf ? String(pf.nama_panggilan||'') : (list.length ? '' : String(akun.nama_tampilan||akun.username||''));
  var gender = pf && pf.avatar_id==='f' ? 'f' : 'm';
  /* Dropdown tingkat: untuk profil BARU tidak ada pilihan awal — tampil
     placeholder "Pilih kelas / tingkat" (disabled) yang wajib dipilih.
     Untuk UBAH profil, tingkat yang sekarang tetap terpilih. */
  var tingkatNow = edit && TINGKAT_ALL.indexOf(pf.tingkat)>=0 ? pf.tingkat : '';
  var opts=[['tk_a','Taman Kanak-kanak A'],['tk_b','Taman Kanak-kanak B'],['sd1','Kelas 1'],['sd2','Kelas 2'],['sd3','Kelas 3'],['sd4','Kelas 4'],['sd5','Kelas 5'],['sd6','Kelas 6']];
  app.innerHTML='<div class="panel auth-panel"><h2>'+(edit?'✏️ Ubah Profil':'👋 Buat Profil Baru')+'</h2>'
    +'<p class="sub">Profil ini tersimpan di database pada akun <b>'+esc(akun.username||'')+'</b>. '
    +'Tingkat yang lebih tinggi dari yang dipilih akan terkunci sampai tingkat ini tuntas, sedangkan tingkat di bawahnya selalu bisa dicoba lagi.</p>'
    +'<form id="pfForm">'
    +'<label>Nama panggilan<input id="pfName" required maxlength="20" placeholder="Tulis namamu" autocomplete="off" value="'+esc(prefill)+'"></label>'
    +'<div class="pf-lbl">Pilih karakter</div><div class="pf-chars" role="group" aria-label="Pilih karakter">'
    +'<button type="button" class="pf-ch'+(gender==='m'?' sel':'')+'" data-g="m" aria-pressed="'+(gender==='m')+'"><img src="assets/karakter-sd-m.png" alt="Karakter laki-laki"><b>Laki-laki</b></button>'
    +'<button type="button" class="pf-ch'+(gender==='f'?' sel':'')+'" data-g="f" aria-pressed="'+(gender==='f')+'"><img src="assets/karakter-sd-f.png" alt="Karakter perempuan"><b>Perempuan</b></button>'
    +'</div>'
    +'<label>Kelas / tingkat<select id="pfTingkat" required>'
    +(edit?'':'<option value="" disabled selected>Pilih kelas / tingkat</option>')
    +opts.map(function(o){return '<option value="'+o[0]+'"'+(o[0]===tingkatNow?' selected':'')+'>'+o[1]+'</option>';}).join('')
    +'</select></label>'
    +'<p class="sub" id="pfMsg" role="status" aria-live="polite"></p>'
    +'<div class="row"><button type="submit" class="go">'+(edit?'Simpan Perubahan':'Simpan &amp; Mulai Belajar')+'</button>'
    +(list.length||edit?'<button type="button" class="alt" id="pfBack">⬅️ Kembali</button>':'<button type="button" class="alt" id="pfLogout">Keluar</button>')
    +'</div></form></div>';
  var nameEl=document.getElementById('pfName'), msg=document.getElementById('pfMsg');
  app.querySelectorAll('.pf-ch').forEach(function(c){
    c.addEventListener('click', function(){
      gender=c.getAttribute('data-g');
      app.querySelectorAll('.pf-ch').forEach(function(x){ var on=x===c; x.classList.toggle('sel',on); x.setAttribute('aria-pressed',String(on)); });
    });
  });
  var backBtn=document.getElementById('pfBack');
  if(backBtn) backBtn.addEventListener('click', showProfilesBox);
  var loBtn=document.getElementById('pfLogout');
  if(loBtn) loBtn.addEventListener('click', function(){ doLogout(); });
  document.getElementById('pfForm').addEventListener('submit', function(e){
    e.preventDefault();
    var nama=nameEl.value.trim();
    if(nama.length<1 || nama.length>20){ msg.textContent='Nama panggilan harus 1–20 karakter ya (punyamu '+nama.length+' karakter).'; msg.className='sub bad'; nameEl.focus(); return; }
    var tingkatVal=document.getElementById('pfTingkat').value;
    if(!tingkatVal){ msg.textContent='Pilih kelas / tingkat dulu ya.'; msg.className='sub bad'; document.getElementById('pfTingkat').focus(); return; }
    var pfFormEl=e.currentTarget, pfBtn=pfFormEl.querySelector('[type="submit"]');
    if(pfFormEl.dataset.busy) return;
    pfFormEl.dataset.busy='1';
    if(pfBtn){ pfBtn.dataset.label=pfBtn.textContent; pfBtn.disabled=true; pfBtn.textContent='Menyimpan…'; }
    var pfGagal=()=>{ delete pfFormEl.dataset.busy; if(pfBtn){ pfBtn.disabled=false; pfBtn.textContent=pfBtn.dataset.label||'Simpan'; } };
    msg.textContent='Menyimpan profil di database…'; msg.className='sub';
    var path = edit ? '/api/profil?action=update' : '/api/profil?action=create';
    var body = {nama_panggilan:nama, avatar_id:gender, tingkat:tingkatVal};
    if(edit) body.id=pf.id;
    api(path,{method:'POST',body:body}).then(function(j){
      if(!j.ok){ pfGagal(); msg.textContent=j.pesan||'Gagal menyimpan profil.'; msg.className='sub bad'; return; }
      msg.textContent='Profil tersimpan! 🎉'; msg.className='sub ok';
      loadProfiles().then(function(){
        if(edit){
          var aktif=getActiveProfile();
          if(aktif && String(aktif.id)===String(j.profil.id)){
            setActiveProfile(j.profil);
            ensureLocalPlayerFromProfile(j.profil);
          }
          refreshAuthBtn();
          showProfilesBox();
        } else {
          selectProfile(j.profil);
        }
      });
    }).catch(function(){ pfGagal(); msg.textContent='Server tidak terjangkau. Coba lagi nanti.'; msg.className='sub bad'; });
  });
  setTimeout(function(){ try{ nameEl.focus(); if(prefill) nameEl.select(); }catch(e){} }, 350);
}
function showChangeUsernameBox(){
  var app=document.getElementById('app'); if(!app) return;
  if(!getToken()){ showLoginBox(); return; }
  setAuthView('settings');
  var user=getUser(), akun=(user&&user.akun)||{};
  app.innerHTML='<div class="panel auth-panel"><h2>✏️ Ganti Username</h2>'
    +'<p class="sub">Username saat ini: <b>'+esc(akun.username||'')+'</b>. Username baru 3–20 karakter (huruf kecil, angka, titik, garis bawah) dan harus belum dipakai orang lain.</p>'
    +'<form id="cuForm">'
    +'<label>Username baru<input id="cuUser" required minlength="3" maxlength="20" placeholder="mis. aisyah12" autocomplete="username"></label>'
    +'<p class="sub" id="cuMsg" role="status" aria-live="polite"></p>'
    +'<label>Kata sandi saat ini<input id="cuPass" type="password" required autocomplete="current-password"></label>'
    +'<div class="row"><button type="submit" class="go">Simpan Username</button>'
    +'<button type="button" class="alt" id="cuBack">⬅️ Kembali</button></div></form></div>';
  var userEl=document.getElementById('cuUser'), msg=document.getElementById('cuMsg');
  userEl.addEventListener('input', function(){
    clearTimeout(userEl._t);
    userEl._t=setTimeout(function(){
      var v=userEl.value.trim().toLowerCase();
      if(!v){ msg.textContent=''; msg.className='sub'; return; }
      api('/api/auth?action=check',{method:'POST',body:{username:v},auth:false}).then(function(j){
        msg.textContent=j.tersedia && v!==String(akun.username||'') ? (j.pesan||'') : (v===String(akun.username||'') ? 'Itu username kamu saat ini.' : (j.pesan||''));
        msg.className='sub '+(j.tersedia && v!==String(akun.username||'') ? 'ok':'bad');
      }).catch(function(){});
    },350);
  });
  document.getElementById('cuBack').addEventListener('click', showProfilesBox);
  document.getElementById('cuForm').addEventListener('submit', function(e){
    e.preventDefault();
    msg.textContent='Menyimpan username…'; msg.className='sub';
    api('/api/auth?action=change-username',{method:'POST',body:{username_baru:userEl.value, kata_sandi:document.getElementById('cuPass').value}}).then(function(j){
      if(!j.ok){ msg.textContent=j.pesan||'Gagal mengganti username.'; msg.className='sub bad'; return; }
      var u=getUser()||{};
      setSession(getToken(), j.akun||u.akun, u.profil||null, u.profiles||[]);
      msg.textContent='Username berhasil diganti! 🎉'; msg.className='sub ok';
      setTimeout(showProfilesBox, 800);
    }).catch(function(){ msg.textContent='Server tidak terjangkau. Coba lagi nanti.'; msg.className='sub bad'; });
  });
}
function showChangePasswordBox(){
  var app=document.getElementById('app'); if(!app) return;
  if(!getToken()){ showLoginBox(); return; }
  setAuthView('settings');
  app.innerHTML='<div class="panel auth-panel"><h2>🔑 Ganti Kata Sandi</h2>'
    +'<p class="sub">Masukkan kata sandi lama, lalu kata sandi baru (minimal 8 karakter). Perangkat lain yang sedang masuk akan dikeluarkan.</p>'
    +'<form id="cpForm">'
    +'<label>Kata sandi lama<input id="cpOld" type="password" required autocomplete="current-password"></label>'
    +'<label>Kata sandi baru<input id="cpNew" type="password" required minlength="8" placeholder="minimal 8 karakter" autocomplete="new-password"></label>'
    +'<label>Ulangi kata sandi baru<input id="cpNew2" type="password" required minlength="8" autocomplete="new-password"></label>'
    +'<p class="sub" id="cpMsg" role="status" aria-live="polite"></p>'
    +'<div class="row"><button type="submit" class="go">Simpan Kata Sandi</button>'
    +'<button type="button" class="alt" id="cpBack">⬅️ Kembali</button></div></form></div>';
  var msg=document.getElementById('cpMsg');
  document.getElementById('cpBack').addEventListener('click', showProfilesBox);
  document.getElementById('cpForm').addEventListener('submit', function(e){
    e.preventDefault();
    var baru=document.getElementById('cpNew').value, ulang=document.getElementById('cpNew2').value;
    if(baru.length<8){ msg.textContent='Kata sandi baru minimal 8 karakter.'; msg.className='sub bad'; return; }
    if(baru!==ulang){ msg.textContent='Kata sandi baru dan ulangannya tidak sama.'; msg.className='sub bad'; return; }
    msg.textContent='Menyimpan kata sandi…'; msg.className='sub';
    api('/api/auth?action=change-password',{method:'POST',body:{kata_sandi_lama:document.getElementById('cpOld').value, kata_sandi_baru:baru}}).then(function(j){
      if(!j.ok){ msg.textContent=j.pesan||'Gagal mengganti kata sandi.'; msg.className='sub bad'; return; }
      msg.textContent='Kata sandi berhasil diganti! 🎉'; msg.className='sub ok';
      setTimeout(showProfilesBox, 800);
    }).catch(function(){ msg.textContent='Server tidak terjangkau. Coba lagi nanti.'; msg.className='sub bad'; });
  });
}

function doLogoutLocal(){
  /* Logout: SEMUA tampilan profil hilang seperti belum login. Token,
     data akun, cache daftar profil, profil terpilih, dan salinan pemain
     lokal dibersihkan dari perangkat. Data di database tidak dihapus;
     login kembali dengan akun yang sama akan memuatnya lagi. */
  clearSession();
  setActiveProfile(null);
  try{ localStorage.removeItem(LS_PROFILES); }catch(e){}
  clearLocalPlayers();
  setAuthView(null);
  if(typeof go==='function') { try{ go('home'); }catch(e){} }
  showLoginBox();
}
function doLogout(){
  // Sinkronkan progres profil aktif dulu, cabut sesi di server, baru bersihkan.
  var p = (typeof syncProgressNow==='function') ? syncProgressNow() : Promise.resolve(false);
  Promise.resolve(p).catch(function(){}).then(function(){
    return api('/api/auth?action=logout',{method:'POST',body:{}}).catch(function(){});
  }).then(function(){ doLogoutLocal(); });
}
function syncProfileVisibility(){
  var b=document.getElementById('nbLogin'); if(!b) return;
  var mobile = !!(window.matchMedia && window.matchMedia('(max-width: 760px)').matches);
  var show = !navHasPlayer() || mobile;
  b.style.display = show ? '' : 'none';
}
function updateAccountRows(){
  var u=getUser();
  var txt = u&&u.akun ? ('👤 Akun ' + u.akun.username + ' — Profil & Pengaturan') : '🔐 Masuk / Daftar akun';
  ['acctRowDd','acctRowM'].forEach(function(id){
    var el=document.getElementById(id); if(el) el.textContent=txt;
  });
}
function installAccountRows(){
  var dd=document.getElementById('nbDd');
  if(dd && !document.getElementById('acctRowDd')){
    var btn=document.createElement('button');
    btn.type='button'; btn.className='dd-r'; btn.id='acctRowDd';
    btn.setAttribute('role','menuitem');
    btn.addEventListener('click', function(){ showLoginBox(); });
    var first=dd.querySelector('.dd-r');
    if(first) dd.insertBefore(btn, first); else dd.appendChild(btn);
  }
  var list=document.querySelector('#nbM .m-list');
  if(list && !document.getElementById('acctRowM')){
    var m=document.createElement('button');
    m.type='button'; m.className='m-r'; m.id='acctRowM';
    m.addEventListener('click', function(){ showLoginBox(); });
    list.appendChild(m);
  }
  updateAccountRows();
}
/* Tombol login untuk navbar baru v14 (#nb).
   VERSI LAMA memasang tombol hanya di header lama (.hdr) yang oleh v14.css
   selalu disembunyikan (display:none), sehingga tombol tidak pernah terlihat
   pengguna. Sekarang tombol dipasang di navbar baru SEBELUM tombol pemain,
   termasuk saat belum ada pemain (.zn.nop) dan di layar ponsel. */
function installNavLogin(){
  var right=document.querySelector('#nb .zn-right');
  if(!right || document.getElementById('nbLogin')) return;
  var b=document.createElement('button');
  b.type='button'; b.className='zn-login'; b.id='nbLogin';
  var u=getUser();
  b.textContent = u&&u.akun ? '👤 '+u.akun.username : '🔐 Masuk';
  b.setAttribute('aria-label','Masuk / Akun Edu Ceria');
  b.addEventListener('click', showLoginBox);
  var userBtn=document.getElementById('nbUser');
  if(userBtn && userBtn.parentNode===right) right.insertBefore(b, userBtn);
  else right.appendChild(b);
}
function setSession(token, akun, profil, profiles){
  try{
    if(token) localStorage.setItem(LS_TOKEN, token);
    localStorage.setItem(LS_USER, JSON.stringify({akun:akun, profil:profil||null, profiles:profiles||[]}));
    if(Array.isArray(profiles)) cacheProfiles(profiles);
  }catch(e){}
  refreshAuthBtn();
}
function clearSession(){
  try{
    localStorage.removeItem(LS_TOKEN);
    localStorage.removeItem(LS_USER);
    localStorage.removeItem(LS_PROFIL);
    localStorage.removeItem(LS_PROFILES);
  }catch(e){}
  refreshAuthBtn();
}
function getUser(){ try{ var s=localStorage.getItem(LS_USER); return s?JSON.parse(s):null; }catch(e){ return null; } }
function api(path, opts){
  opts = opts || {};
  var headers = Object.assign({'Content-Type':'application/json'}, opts.headers||{});
  var tok = getToken();
  if(tok && opts.auth !== false) headers.Authorization = 'Bearer ' + tok;
  return fetch(path, { method: opts.method || 'GET', headers: headers, body: opts.body ? JSON.stringify(opts.body) : undefined })
    .then(function(r){ return r.json().catch(function(){ return {ok:false, pesan:'Respons server tidak valid.'}; }).then(function(j){ j._status=r.status; return j; }); });
}

function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }

var AUTH_VIEW_KEY = 'educeria_auth_view'; // 'login' | 'register' | 'review' | null (tidak di layar auth)
function setAuthView(v){
  try{
    if(v) sessionStorage.setItem(AUTH_VIEW_KEY, v); else sessionStorage.removeItem(AUTH_VIEW_KEY);
  }catch(e){}
  try{ if(v) history.replaceState(null,'','#'+v); else history.replaceState(null,' ',location.pathname+location.search); }catch(e){}
}
function getAuthView(){
  try{
    var h=(location.hash||'').replace('#','');
    if(h==='login'||h==='register'||h==='review') return h;
    return sessionStorage.getItem(AUTH_VIEW_KEY);
  }catch(e){ return null; }
}
function showLoginBox(){
  var app = document.getElementById('app'); if(!app) return;
  setAuthView('login');
  var user = getUser();
  if(user && user.akun){
    // Sudah login: tampilkan daftar profil akun ini (banyak profil di database)
    showProfilesBox();
    return;
  }
  var html = '<div class="panel auth-panel"><h2>🔐 Masuk ke Edu Ceria</h2>'
    + '<p class="sub">Masuk dengan username dan kata sandi akunmu untuk mulai belajar. Belum punya akun? Daftar dulu — nama pengguna tidak boleh sama dengan yang lain.</p>'
    + '<form id="auForm" autocomplete="on">'
    + '<label>Username<input id="auUser" required minlength="3" maxlength="20" placeholder="mis. aisyah12" autocomplete="username"></label>'
    + '<label>Kata sandi<input id="auPass" type="password" required minlength="8" placeholder="minimal 8 karakter" autocomplete="current-password"></label>'
    + '<p class="sub" id="auMsg" role="status" aria-live="polite"></p>'
    + '<div class="row"><button type="submit" class="go" id="auLogin">Masuk</button>'
    + '<button type="button" class="alt" id="auToReg">Belum punya akun? Daftar</button></div></form></div>';
  app.innerHTML = html;
  if(!user || !user.akun){
    var form=document.getElementById('auForm'), msg=document.getElementById('auMsg');
    var userEl=document.getElementById('auUser');
    // Catatan: TIDAK ada cek ketersediaan username di form login — cek itu
    // hanya berguna (dan hanya tampil) pada form DAFTAR. Di login cukup
    // pesan "username atau kata sandi salah" bila gagal.
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var btnEl=form.querySelector('[type="submit"]');
      if(form.dataset.busy) return;
      form.dataset.busy='1';
      if(btnEl){ btnEl.dataset.label=btnEl.textContent; btnEl.disabled=true; btnEl.textContent='Memproses…'; }
      var gagal=()=>{ delete form.dataset.busy; if(btnEl){ btnEl.disabled=false; btnEl.textContent=btnEl.dataset.label||'Masuk'; } };
      msg.textContent='Memeriksa…';
      api('/api/auth?action=login',{method:'POST',body:{username:userEl.value, kata_sandi:document.getElementById('auPass').value},auth:false})
        .then(function(j){
          if(!j.ok){ gagal(); msg.textContent=j.pesan||'Gagal masuk.'; msg.className='sub bad'; return; }
          setSession(j.token, j.akun, j.profil, j.profiles||[]);
          msg.textContent='Berhasil masuk! Selamat datang kembali 🎉'; msg.className='sub ok';
          // Isolasi perangkat: salinan pemain lokal milik sesi/akun sebelumnya
          // dibersihkan, profil & progres dimuat BARU dari database akun ini.
          clearLocalPlayers();
          setActiveProfile(null);
          setTimeout(function(){
            loadProfiles().then(function(list){
              if(list.length) showProfilesBox();
              else showProfileForm(null);
            });
          }, 350);
        }).catch(function(){ gagal(); msg.textContent='Server tidak terjangkau. Periksa koneksi lalu coba lagi.'; msg.className='sub bad'; });
    });
    document.getElementById('auToReg').addEventListener('click', showRegisterBox);
  }
}

function showRegisterBox(){
  var app=document.getElementById('app'); if(!app) return;
  setAuthView('register');
  app.innerHTML = '<div class="panel auth-panel"><h2>📝 Buat Akun Baru</h2>'
    + '<p class="sub">Daftar cukup dengan username dan kata sandi. Username <b>tanpa spasi</b> (mis. <i>budi_santoso</i>) — nama lengkap berspasi diisi nanti sebagai nama panggilan profil setelah masuk.</p>'
    + '<form id="rgForm">'
    + '<label>Username<input id="rgUser" required minlength="3" maxlength="20" placeholder="mis. aisyah12" autocomplete="username"></label>'
    + '<p class="sub" id="rgMsg" role="status" aria-live="polite"></p>'
    + '<label>Kata sandi<input id="rgPass" type="password" required minlength="8" placeholder="minimal 8 karakter" autocomplete="new-password"></label>'
    + '<label>Ulangi kata sandi<input id="rgPass2" type="password" required minlength="8" placeholder="ketik ulang kata sandi yang sama" autocomplete="new-password"></label>'
    + '<div class="row"><button type="submit" class="go">Buat Akun</button><button type="button" class="alt" id="rgBack">Sudah punya akun? Masuk</button></div>'
    + '</form></div>';
  var userEl=document.getElementById('rgUser'), msg=document.getElementById('rgMsg');
  userEl.addEventListener('input', function(){
    clearTimeout(userEl._t);
    userEl._t=setTimeout(function(){
      var v=userEl.value.trim().toLowerCase();
      if(!v){ msg.textContent=''; msg.className='sub'; return; }
      api('/api/auth?action=check',{method:'POST',body:{username:v},auth:false}).then(function(j){
        msg.textContent=j.pesan||''; msg.className='sub '+(j.tersedia?'ok':'bad');
      }).catch(function(){});
    },350);
  });
  document.getElementById('rgForm').addEventListener('submit', function(e){
    e.preventDefault();
    /* Kunci tombol selama proses: tanpa ini, pencetan berulang mengirim
       daftar berkali-kali dan balasan "sudah dipakai" dari percobaan kedua
       menimpa pesan sukses percobaan pertama sehingga tampak tidak ada
       interaksi apa pun. */
    var formEl=e.currentTarget, btnEl=formEl.querySelector('[type="submit"]');
    if(formEl.dataset.busy) return;
    var pass=document.getElementById('rgPass').value;
    if(pass.length<8){ msg.textContent='Kata sandi minimal 8 karakter.'; msg.className='sub bad'; return; }
    if(pass!==document.getElementById('rgPass2').value){ msg.textContent='Kata sandi dan ulangannya tidak sama.'; msg.className='sub bad'; return; }
    formEl.dataset.busy='1';
    if(btnEl){ btnEl.dataset.label=btnEl.textContent; btnEl.disabled=true; btnEl.textContent='Memproses…'; }
    var gagal=()=>{ delete formEl.dataset.busy; if(btnEl){ btnEl.disabled=false; btnEl.textContent=btnEl.dataset.label||'Buat Akun'; } };
    msg.textContent='Membuat akun…';
    api('/api/auth?action=register',{method:'POST',auth:false,body:{
      username:userEl.value, kata_sandi:pass
    }}).then(function(j){
      if(!j.ok){ gagal(); msg.textContent=j.pesan||'Gagal daftar.'; msg.className='sub bad'; return; }
      // Server langsung membuat sesi (token) saat daftar berhasil (auto-login),
      // akun baru belum memiliki profil: langsung ke form buat profil.
      if(j.token && j.akun){
        setSession(j.token, j.akun, null, []);
        clearLocalPlayers();
        setActiveProfile(null);
        msg.textContent='Akun dibuat dan langsung masuk! 🎉'; msg.className='sub ok';
        setTimeout(function(){ showProfileForm(null); }, 350);
        return;
      }
      // Cadangan untuk server lama yang belum mengembalikan token.
      msg.textContent='Akun berhasil dibuat! Sekarang masuk dengan username barumu.'; msg.className='sub ok';
      setTimeout(showLoginBox, 600);
    }).catch(function(){ gagal(); msg.textContent='Server tidak terjangkau. Coba lagi nanti.'; msg.className='sub bad'; });
  });
  document.getElementById('rgBack').addEventListener('click', showLoginBox);
}

function showReviewBox(){
  var app=document.getElementById('app'); if(!app) return;
  setAuthView('review');
  var pf=getActiveProfile();
  if(!pf){
    app.innerHTML='<div class="panel auth-panel"><h2>📊 Ulasan Keseluruhan</h2><p class="sub bad">Pilih profil dengan tombol Main dulu ya — ulasan dibuat per profil.</p><button class="alt" id="rvBackNone">⬅️ Kembali</button></div>';
    var bn=document.getElementById('rvBackNone'); if(bn) bn.addEventListener('click', showProfilesBox);
    return;
  }
  var tingkat=pf.tingkat||'sd1';
  app.innerHTML='<div class="panel auth-panel"><h2>📊 Ulasan Keseluruhan</h2><p class="sub">Memuat statistik <b>'+esc(pf.nama_panggilan||'')+'</b>…</p></div>';
  api('/api/review?profil_id='+encodeURIComponent(pf.id)+'&tingkat='+encodeURIComponent(tingkat)).then(function(j){
    if(!j.ok){ app.innerHTML='<div class="panel auth-panel"><h2>📊 Ulasan Keseluruhan</h2><p class="sub bad">'+esc(j.pesan||'Gagal memuat.')+'</p><button class="alt" id="rvBackErr">⬅️ Kembali</button></div>'; var be=document.getElementById('rvBackErr'); if(be) be.addEventListener('click',function(){ setAuthView(null); if(typeof go==='function') go('home'); }); return; }
    var u=j.ulasan, det=u.detail_mapel||{}, butuh=u.butuh_latihan||[];
    var rows=Object.values(det).map(function(m){
      var pct=Math.round((m.selesai/6)*100);
      return '<tr><td>'+esc(m.nama)+'</td><td>'+m.selesai+'/6</td><td>'+m.bintang+' ⭐</td><td>'+m.skor_rata2+'</td><td>'+m.jumlah_main+'x</td><td><span class="meter"><i style="width:'+pct+'%"></i></span></td></tr>';
    }).join('');
    var html='<div class="panel auth-panel"><h2>📊 Ulasan Keseluruhan — '+esc(tingkat.toUpperCase())+'</h2>'
      +'<p class="sub">'+esc(u.ringkasan||'')+'</p>'
      +'<p class="sub">⭐ Total bintang: <b>'+u.total_bintang+'</b> · Level selesai: <b>'+u.total_level_selesai+'</b> · Skor rata-rata: <b>'+u.skor_rata_rata+'</b> · Total main: <b>'+u.total_main+'x</b></p>'
      +(u.mapel_terkuat?'<p class="sub">🏆 Terkuat: <b>'+esc(u.mapel_terkuat)+'</b>'+(u.mapel_terlemah?' · 🎯 Perlu latihan: <b>'+esc(u.mapel_terlemah)+'</b>':'')+'</p>':'')
      +'<div style="overflow-x:auto"><table class="rev-table"><colgroup><col style="width:34%"><col style="width:12%"><col style="width:14%"><col style="width:14%"><col style="width:11%"><col style="width:15%"></colgroup><tr><th>Mata pelajaran</th><th>Selesai</th><th>Bintang</th><th>Skor rata-rata</th><th>Main</th><th>Kemajuan</th></tr>'+rows+'</table></div>';
    if(butuh.length){
      html+='<h3>🎯 Kurang di pelajaran ini — ayo latihan:</h3><ul>'
        + butuh.map(function(b){ return '<li><b>'+esc(b.nama)+'</b> — '+esc(b.alasan)+' (rata-rata '+b.skor_rata2+', selesai '+b.selesai+'/6)'; }).join('')
        + '</ul>';
    } else {
      html+='<p class="sub ok">🎉 Semua mapel tuntas di tingkat ini. Hebat!</p>';
    }
    html+='<div class="row"><button class="alt" id="rvBack">⬅️ Kembali</button></div></div>';
    app.innerHTML=html;
    document.getElementById('rvBack').addEventListener('click', function(){ showLoginBox(); });
  }).catch(function(){
    app.innerHTML='<div class="panel auth-panel"><h2>📊 Ulasan Keseluruhan</h2><p class="sub bad">Server tidak terjangkau. Ulasan hanya tersedia saat online.</p><button class="alt" id="rvBackCatch">⬅️ Kembali</button></div>'; var bc=document.getElementById('rvBackCatch'); if(bc) bc.addEventListener('click',function(){ setAuthView(null); if(typeof go==='function') go('home'); });
  });
}

// Kumpulkan progres dari localStorage -> kirim ke server
function collectProgress(){
  var items=[];
  try{
    var raw=localStorage.getItem('educeria_v1'); if(!raw) return items;
    var DB=JSON.parse(raw); var players=DB.players||{};
    var cur=DB.cur; var pl=players[cur]; if(!pl||!pl.prog) return items;
    Object.keys(pl.prog).forEach(function(key){
      var parts=key.split('|'); var tingkat=parts[0], mapel=parts[1];
      if(!tingkat||!mapel) return;
      var levels=pl.prog[key]||{};
      Object.keys(levels).forEach(function(lv){
        var e=levels[lv]||{};
        items.push({tingkat:tingkat, mapel:mapel, level:parseInt(lv,10), skor:e.best||0, bintang:e.stars||0, main:e.plays||0});
      });
    });
  }catch(e){}
  return items;
}
function syncProgressNow(){
  if(!getToken()) return Promise.resolve(false);
  var pf=getActiveProfile();
  if(!pf || !pf.id) return Promise.resolve(false);
  var items=collectProgress(); if(!items.length) return Promise.resolve(false);
  return api('/api/progress',{method:'POST',body:{profil_id:pf.id, items:items}})
    .then(function(j){ return !!j.ok; })
    .catch(function(){ return false; });
}

// Tombol Masuk di header lama (cadangan) + navbar baru v14, dan sinkron berkala
function installHeader(){
  installNavLogin();
  installAccountRows();
  syncProfileVisibility();
  // Pantau perubahan navbar v14 (.nop berubah saat pemain dibuat/diganti)
  // dan ukuran layar untuk menampilkan tepat SATU tombol profil.
  if(!window.__eduNavObs){
    window.__eduNavObs = true;
    var nb=document.getElementById('nb');
    if(nb && window.MutationObserver){
      new MutationObserver(function(){ installAccountRows(); syncProfileVisibility(); })
        .observe(nb, {attributes:true, attributeFilter:['class']});
    }
    window.addEventListener('resize', syncProfileVisibility);
  }
  var who=document.getElementById('who');
  if(who && !document.getElementById('auBtn')){
    var b=document.createElement('button');
    b.className='chip'; b.id='auBtn';
    var u=getUser();
    b.textContent = u&&u.akun ? '👤 '+u.akun.username : '🔐 Masuk';
    b.setAttribute('aria-label','Masuk / Akun');
    b.addEventListener('click', showLoginBox);
    who.parentNode.insertBefore(b, who.nextSibling);
  }
}
/* Gerbang login: sebelum belajar pengguna WAJIB login dan memilih profil.
   Semua layar selain 'home' diblokir bila belum login; layar 'who'
   (buat/ganti pemain lokal lama) selalu diarahkan ke pemilih profil
   database, dan layar bermain tanpa profil terpilih juga diarahkan ke sana. */
function installGate(){
  try{
    if(typeof go!=='function' || window.__eduGated) return;
    var origGo=go;
    var gated=function(scr, extra){
      if(scr && scr!=='home'){
        if(!getToken()){ showLoginBox(); return; }
        if(scr==='who' || !getActiveProfile()){ showProfilesBox(); return; }
      }
      return origGo(scr, extra);
    };
    go=gated;
    window.go=gated;
    window.__eduGated=true;
  }catch(e){}
}
window.EduAuth = { showLoginBox:showLoginBox, showRegisterBox:showRegisterBox, showReviewBox:showReviewBox, showProfilesBox:showProfilesBox, showProfileForm:showProfileForm, selectProfile:selectProfile, getActiveProfile:getActiveProfile, doLogout:doLogout, syncProgressNow:syncProgressNow, getToken:getToken, getUser:getUser };
window.__eduBack = function(){ if(typeof go==='function') go('home'); };

function restoreAuthView(){
  var v=getAuthView(); if(!v) return;
  if(v==='login') showLoginBox();
  else if(v==='register') showRegisterBox();
  else if(v==='review') showReviewBox();
  else if(v==='profiles'||v==='profile'||v==='settings') showProfilesBox();
}
function dismissAuthViewToHome(){
  setAuthView(null);
}
document.addEventListener('DOMContentLoaded', function(){
  installHeader();
  installGate();
  setInterval(syncProgressNow, 60000);
  // Validasi sesi tersimpan: bila token sudah dicabut/kedaluwarsa di server,
  // bersihkan sesi + profil lokal agar tampilan seperti belum login.
  if(getToken()){
    api('/api/auth?action=me').then(function(j){
      if(j.ok && j.akun){
        setSession(getToken(), j.akun, j.profil||null, j.profiles||[]);
        loadProfiles();
      } else if(j._status===401){
        doLogoutLocal();
      }
    }).catch(function(){});
  }
  // pulihkan layar auth setelah boot (splash ~3,2 dtk di app.js): tunggu sampai #app ter-render
  var tries=0;
  var iv=setInterval(function(){
    tries++;
    var appEl=document.getElementById('app');
    var ready = appEl && appEl.innerHTML && appEl.innerHTML.length>20 && (typeof S==='undefined' || S.scr);
    if((ready && tries>=2) || tries>30){ clearInterval(iv); restoreAuthView(); }
  },400);
  document.addEventListener('click', function(e){
    var b=e.target.closest && e.target.closest('[data-act=cap], [data-act=rev]');
    if(!b) return;
    if(getToken()) syncProgressNow();
  });
});
})();
