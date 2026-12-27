/* Edu Ceria v12 — Modul Materi & Quiz (sesuai kurikulum Merdeka 2024)
   - Saat pilih pelajaran, tampilkan 2 kartu: Materi (CP) dan Quiz (level)
   - Tetap kompatibel dengan flow lama (tidak menghapus map/quiz)
*/
(function(){
const $ = s=>document.querySelector(s);

function escapeHtml(s){ return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

function scrMateriKur(){
  // State aplikasi ada di binding global `S` (const di app.js), BUKAN di window.S.
  // Membaca window.S selalu menghasilkan default 'mat'/'sd6' — itulah penyebab
  // semua mapel menampilkan materi Matematika. Baca binding `S` langsung.
  const stg = (typeof S!=='undefined' && S.stg) || (window.S && window.S.stg) || 'sd6';
  const sub = (typeof S!=='undefined' && S.sub) || (window.S && window.S.sub) || 'mat';
  const SUB_MAP = {
    ber:{n:'Berhitung', e:'🔢'}, huruf:{n:'Mengenal Huruf', e:'🔤'}, dunia:{n:'Hewan & Alam', e:'🦁'},
    warna:{n:'Warna & Bentuk', e:'🎨'}, tubuh:{n:'Mengenal Tubuhku', e:'🧒'}, ingtk:{n:'Bahasa Inggris', e:'🌎'}, agtk:{n:'Budi Pekerti & Agama', e:'🙏'},
    mat:{n:'Matematika', e:'➗'}, indo:{n:'Bahasa Indonesia', e:'📚'}, ipa:{n:'IPAS', e:'🔬'}, ips:{n:'IPS', e:'🗺️'},
    ppkn:{n:'PPKn (Pancasila)', e:'🇮🇩'}, ing:{n:'Bahasa Inggris', e:'🌎'}, seni:{n:'Seni Budaya', e:'🎨'}, pjok:{n:'PJOK (Olahraga)', e:'⚽'}, agama:{n:'Budi Pekerti & Agama', e:'🙏'}
  };
  const fromSUB = (window.SUB && ([...window.SUB.tk, ...window.SUB.sd].find(x=>x.id===sub)));
  const mapObj = SUB_MAP[sub] || {};
  const subObj = { n: (fromSUB&&fromSUB.n)||mapObj.n||sub, e: (fromSUB&&fromSUB.e)||mapObj.e||'📚' };
  const stgObj = (typeof stgOf==='function' ? stgOf(stg) : {n:stg});
  const m = (window.getMateri ? getMateri(stg, sub) : {judul:subObj.n, cp:'', poin:[], materi:[], aktivitas:''});
  const html = `
  ${typeof back==='function' ? back('sub0','Pilih Pelajaran') : '<button class="bk" data-act="sub0">Kembali</button>'}
  <div class="panel cur-panel">
    <div class="cur-head">
      <span class="cur-ico">${subObj.e||'📚'}</span>
      <div><h2>${escapeHtml(subObj.n||sub)} — ${escapeHtml(stgObj.n||stg)}</h2><small>${escapeHtml(m.judul||'')}</small></div>
    </div>
    <div class="cur-cp"><b>CP Fase</b><p>${escapeHtml(m.cp||'')}</p></div>
    <div class="cur-points"><b>Poin penting</b><ul>${(m.poin||[]).map(p=>`<li>${escapeHtml(p)}</li>`).join('')}</ul></div>
    <div class="cur-src"><b>📚 Sumber resmi</b><p>${escapeHtml((typeof window.CP_REF!=='undefined' && window.CP_REF) || 'Kepka BSKAP 046/H/KR/2025 tentang Capaian Pembelajaran; CP Agama dan Budi Pekerti diubah Kepka BKPDM 020/2026 (BKPDM Kemendikdasmen). Dokumen resmi: Ruang GTK (guru.kemendikdasmen.go.id) dan SIBI buku.kemendikdasmen.go.id.')}</p>${(typeof window.SUMBER_RESMI!=='undefined' && Array.isArray(window.SUMBER_RESMI)) ? '<ul class="cur-srclinks">'+window.SUMBER_RESMI.map(function(x){return '<li><a href="'+escapeHtml(x[1])+'" target="_blank" rel="noopener">'+escapeHtml(x[0])+' ↗</a></li>';}).join('')+'</ul>' : ''}</div>
    <div class="cur-mat">
      ${(m.materi||[]).map((pair,i)=>{
        const [j,isi]=pair;
        const ex = (typeof window.getContohMateri==='function') ? window.getContohMateri(stg, sub, j) : null;
        let body = `<p>${escapeHtml(isi)}</p>`;
        if(ex){
          body += `<div class="cur-ex"><p><b>✚ Contoh soal:</b> ${escapeHtml(ex.soal)}</p>`;
          if(ex.jawaban) body += `<p><b>Jawaban:</b> ${escapeHtml(ex.jawaban)}</p>`;
          if(ex.cara) body += `<p><b>Cara:</b> ${escapeHtml(ex.cara)}</p>`;
          if(ex.pembahasan) body += `<p><b>Pembahasan:</b> ${escapeHtml(ex.pembahasan)}</p>`;
          body += `</div>`;
        }
        return `<details class="cur-det" ${i===0?'open':''}><summary>${escapeHtml(j)}</summary>${body}</details>`;
      }).join('')}
    </div>
    ${m.aktivitas?`<div class="cur-act"><b>Ide aktivitas di rumah</b><p>👨‍👩‍👧 ${escapeHtml(m.aktivitas)}</p></div>`:''}
    ${typeof window.getLatihanMateri==='function' ? window.getLatihanMateri(stg, sub) : ''}
    <div class="row cur-actions">
      <button class="alt" data-act="goquiz">🎯 Lanjut ke Quiz</button>
      <button class="go" data-act="tomap">🗺️ Peta Level</button>
    </div>
    <p class="sub small">Materi merujuk pada CP resmi Kepka BSKAP 046/H/KR/2025; CP Agama &amp; Budi Pekerti diubah Kepka BKPDM 020/2026. Bahasa disederhanakan untuk anak SD. Setelah membaca, lanjut ke Quiz untuk latihan.</p>
  </div>`;
  const app = document.getElementById('app');
  app.innerHTML = html;
}

function scrPilihMode(){
  const stg = (typeof S!=='undefined' && S.stg) || (window.S && window.S.stg) || 'sd6';
  const sub = (typeof S!=='undefined' && S.sub) || (window.S && window.S.sub) || 'mat';
  // Mapping id -> nama & emoji yang bener (hindari 'mat' mentah)
  const SUB_MAP = {
    ber:{n:'Berhitung', e:'🔢'}, huruf:{n:'Mengenal Huruf', e:'🔤'}, dunia:{n:'Hewan & Alam', e:'🦁'},
    warna:{n:'Warna & Bentuk', e:'🎨'}, tubuh:{n:'Mengenal Tubuhku', e:'🧒'}, ingtk:{n:'Bahasa Inggris', e:'🌎'}, agtk:{n:'Budi Pekerti & Agama', e:'🙏'},
    mat:{n:'Matematika', e:'➗'}, indo:{n:'Bahasa Indonesia', e:'📚'}, ipa:{n:'IPAS', e:'🔬'}, ips:{n:'IPS', e:'🗺️'},
    ppkn:{n:'PPKn (Pancasila)', e:'🇮🇩'}, ing:{n:'Bahasa Inggris', e:'🌎'}, seni:{n:'Seni Budaya', e:'🎨'}, pjok:{n:'PJOK (Olahraga)', e:'⚽'}, agama:{n:'Budi Pekerti & Agama', e:'🙏'}
  };
  const fromSUB = (window.SUB && ([...SUB.tk, ...SUB.sd].find(x=>x.id===sub)));
  const mapObj = SUB_MAP[sub] || {};
  const subObj = {
    n: (fromSUB && fromSUB.n) || mapObj.n || sub,
    e: (fromSUB && fromSUB.e) || mapObj.e || '📚'
  };
  const stgObj = (typeof stgOf==='function' ? stgOf(stg) : {n:stg});
  const m = (window.getMateri ? getMateri(stg, sub) : {judul:subObj.n});
  const html = `
  ${typeof back==='function' ? back('sub0','Pilih Pelajaran') : '<button class="bk" data-act="sub0">Kembali</button>'}
  <div class="panel cur-mode">
    <div class="cur-head"><span class="cur-ico">${subObj.e}</span><div><h2>${escapeHtml(subObj.n)}</h2><small>${escapeHtml(stgObj.n||stg)} · ${escapeHtml(m.judul||subObj.n)}</small></div></div>
    <p class="sub">Baca materinya pelan-pelan dulu ya — ada penjelasan, contoh soal, dan pembahasan di setiap topik. Sudah paham? Baru lanjut ke Quiz untuk latihan.</p>
    <div class="mode-grid">
      <button class="mode-card mat" data-act="opmat"><span class="mc-ico">📖</span><b>Materi</b><small>Penjelasan lengkap per topik, contoh soal, cara mengerjakan &amp; pembahasan — sesuai kelasmu</small><em>Baca sampai paham</em></button>
      <button class="mode-card quiz" data-act="goquiz"><span class="mc-ico">🎯</span><b>Quiz</b><small>${typeof NL!=='undefined'?NL:6} level × 10 soal, minimal 6 benar untuk naik level</small><em>Mulai Main</em></button>
    </div>
    <div class="cur-cp mini"><b>CP ringkas</b><p>${escapeHtml((m.poin||[]).slice(0,2).join(' · ') || m.cp || '')}</p></div>
  </div>`;
  document.getElementById('app').innerHTML = html;
  if (typeof emojify==='function') emojify(document.getElementById('app'));
}

// Override flow pilih mapel: masuk ke mode dulu, bukan langsung map
let _origSub = null;
function install(){
  try{
    if (typeof go !== 'function' || typeof S === 'undefined') return setTimeout(install, 300);
    // CATATAN: `go` di atas adalah binding global hasil voice.js (_go wrapper).
    // Menimpa window.go SAJA tidak memengaruhi pemanggil yang memakai binding `go`
    // (mis. v11 pick() dan handler data-act="sub" app.js) — itulah sebabnya materi
    // selalu tampil Matematika (S.sub masih nilai lama). Timpa binding `go` itu sendiri:
    const origGo = go;
    // eslint-disable-next-line no-global-assign
    go = function(scr, extra){
      if(scr==='map' && extra && extra.sub){
        // user baru pilih mapel dari carousel/grid -> tampilkan pilih mode dulu
        S.stg = extra.stg || S.stg;
        S.sub = extra.sub;
        S._nextMap = {sub: extra.sub, stg: S.stg};
        scrPilihMode();
        if (typeof head==='function') head();
        if (typeof skin==='function') skin();
        return;
      }
      return origGo(scr, extra);
    };
    window.go = go;
    window._origGo = origGo;
  }catch(e){ console.error('cur install fail', e); }
}
install();

document.addEventListener('click', e=>{
  const b=e.target.closest('[data-act]'); if(!b) return;
  const a=b.dataset.act;
  if(a==='opmat'){
    scrMateriKur();
    if (typeof head==='function') head();
    if (typeof skin==='function') skin();
  }
  if(a==='goquiz'){
    // lanjut ke peta level (quiz) dengan mapel yang benar-benar dipilih
    const next = (typeof S!=='undefined' && S._nextMap) || (window.S && window.S._nextMap) || {sub: (typeof S!=='undefined'&&S.sub)||'mat', stg: (typeof S!=='undefined'&&S.stg)||'sd6'};
    if(typeof S!=='undefined') delete S._nextMap;
    if(window.S) delete window.S._nextMap;
    if (typeof S!=='undefined'){ S.sub = next.sub; S.stg = next.stg; }
    // render() adalah binding global (bukan window.render) — panggil sebagai global
    // agar diteruskan ke wrapper games.js/render asli dengan S yang sudah benar.
    if (typeof render==='function'){
      S.scr='map';
      document.body.dataset.scr='map';
      if(typeof head==='function') head();
      render();
      if(typeof skin==='function') skin();
      scrollTo(0,0);
    } else if (typeof map==='function'){
      document.body.dataset.scr='map';
      if(typeof head==='function') head();
      map();
      if(typeof skin==='function') skin();
      scrollTo(0,0);
    } else if (window._origGo) {
      window._origGo('map', next);
    }
  }
  if(a==='tomap'){
    // dari materi ke map (peta level) mapel yang sedang dibaca
    const next = {sub: (typeof S!=='undefined'&&S.sub)||'mat', stg: (typeof S!=='undefined'&&S.stg)||'sd6'};
    if(typeof S!=='undefined') delete S._nextMap;
    if(window.S) delete window.S._nextMap;
    if (typeof render==='function'){
      S.scr='map';
      document.body.dataset.scr='map';
      if(typeof head==='function') head();
      render();
      if(typeof skin==='function') skin();
      scrollTo(0,0);
    } else if (typeof map==='function'){
      document.body.dataset.scr='map';
      if(typeof head==='function') head();
      map();
      if(typeof skin==='function') skin();
      scrollTo(0,0);
    }
  }
});
})();
