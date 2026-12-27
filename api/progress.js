// Sinkron progres belajar + hitung Ulasan Keseluruhan.
// POST /api/progress { items: [{tingkat, mapel, level, skor, bintang, main}] }
// GET  /api/progress?tingkat=sd4   -> progres mentah milik akun yang login
// GET  /api/review?tingkat=sd4     -> Ulasan Keseluruhan (statistik per mapel + rekomendasi)
const { q, q1, getPool } = require('./_db');
const A = require('./_auth');

const MAPEL_SD = ['mat','indo','ipa','ips','ppkn','ing','seni','pjok','agama'];
const MAPEL_TK = ['ber','huruf','dunia','warna','tubuh','ingtk','agtk'];
const NAMA_MAPEL = {
  mat:'Matematika', indo:'Bahasa Indonesia', ipa:'IPAS', ips:'IPS', ppkn:'PPKn (Pancasila)',
  ing:'Bahasa Inggris', seni:'Seni Budaya', pjok:'PJOK', agama:'Agama & Budi Pekerti',
  ber:'Berhitung', huruf:'Mengenal Huruf', dunia:'Hewan & Alam', warna:'Warna & Bentuk',
  tubuh:'Mengenal Tubuhku', ingtk:'Bahasa Inggris (TK)', agtk:'Budi Pekerti & Agama (TK)',
};

async function sesiValid(req) {
  const tok = A.bearer(req);
  if (!tok) return null;
  return q1(
    `SELECT s.akun_id, a.username, a.nama_tampilan FROM sesi_login s
       JOIN akun a ON a.id=s.akun_id
      WHERE s.token_hash=$1 AND s.dicabut_pada IS NULL AND s.kedaluwarsa_pada > now()`,
    [A.tokenHash(tok)]
  );
}

function validItem(it) {
  if (!it || typeof it !== 'object') return null;
  const tingkat = String(it.tingkat || '');
  const mapel = String(it.mapel || '');
  const level = parseInt(it.level, 10);
  const skor = parseInt(it.skor, 10);
  const bintang = parseInt(it.bintang, 10);
  const main = parseInt(it.main || 1, 10);
  if (!/^(tk_a|tk_b|sd[1-6])$/.test(tingkat)) return null;
  const isTk = tingkat.startsWith('tk');
  if (isTk ? !MAPEL_TK.includes(mapel) : !MAPEL_SD.includes(mapel)) return null;
  if (!(level >= 1 && level <= 6)) return null;
  if (!(skor >= 0 && skor <= 10)) return null;
  if (!(bintang >= 0 && bintang <= 3)) return null;
  return { tingkat, mapel, level, skor, bintang, main: Math.max(1, Math.min(main, 999)) };
}

async function profilMilik(akunId, profilId) {
  if (!profilId) return null;
  return q1('SELECT id, nama_panggilan, tingkat, avatar_id FROM profil_siswa WHERE id=$1 AND akun_id=$2', [profilId, akunId]);
}

async function hitungUlasanKeseluruhan(profilId, tingkat) {
  const rows = await q(
    `SELECT mapel, level, skor_terbaik, bintang, jumlah_main, lulus FROM progres
      WHERE profil_id=$1 AND tingkat=$2 ORDER BY mapel, level`,
    [profilId, tingkat]
  );
  const perMapel = {};
  let totalSelesai = 0, totalBintang = 0, totalMain = 0, jumlahSkor = 0, jumlahLevel = 0;
  for (const r of rows) {
    const m = perMapel[r.mapel] || (perMapel[r.mapel] = { mapel: r.mapel, nama: NAMA_MAPEL[r.mapel] || r.mapel, total_level: 6, selesai: 0, bintang: 0, skor_rata2: 0, jumlah_main: 0, _sum: 0, belum: [] });
    m._sum += r.skor_terbaik; m.bintang += r.bintang; m.jumlah_main += r.jumlah_main;
    totalBintang += r.bintang; totalMain += r.jumlah_main; jumlahSkor += r.skor_terbaik; jumlahLevel++;
    if (r.lulus) { m.selesai++; totalSelesai++; }
    else if (r.skor_terbaik > 0) m.belum.push(r.level);
  }
  // level yang belum pernah dikerjakan
  const daftarMapel = (tingkat.startsWith('tk') ? MAPEL_TK : MAPEL_SD);
  for (const mp of daftarMapel) {
    if (!perMapel[mp]) {
      perMapel[mp] = { mapel: mp, nama: NAMA_MAPEL[mp] || mp, total_level: 6, selesai: 0, bintang: 0, skor_rata2: 0, jumlah_main: 0, _sum: 0, belum: [1,2,3,4,5,6] };
    } else {
      const ada = new Set(rows.filter(r => r.mapel === mp).map(r => r.level));
      for (let l = 1; l <= 6; l++) if (!ada.has(l) && !perMapel[mp].belum.includes(l)) perMapel[mp].belum.push(l);
      perMapel[mp].belum.sort((a,b)=>a-b);
    }
    perMapel[mp].skor_rata2 = jumlahLevelFor(rows, mp) ? +(perMapel[mp]._sum / jumlahLevelFor(rows, mp)).toFixed(2) : 0;
    delete perMapel[mp]._sum;
  }
  function jumlahLevelFor(rs, mp) { return rs.filter(r => r.mapel === mp).length; }

  const daftar = Object.values(perMapel).sort((x,y)=>x.skor_rata2 - y.skor_rata2);
  const terlemah = daftar.find(d => d.belum.length > 0 || d.skor_rata2 < 6) || null;
  const terkuat = rows.length ? ([...daftar].sort((x,y)=>y.skor_rata2 - x.skor_rata2)[0] || null) : null;

  const butuh = daftar.filter(d => d.selesai < 6).map(d => {
    let alasan;
    if (d.jumlah_main === 0) alasan = 'Belum pernah mencoba sama sekali. Mulai dari Level 1 ya.';
    else if (d.skor_rata2 < 6) alasan = 'Skor rata-rata masih di bawah 6. Baca materinya lagi lalu coba level yang belum lulus.';
    else if (d.selesai === 0) alasan = 'Sudah mencoba, belum ada yang lulus minimal 6. Fokus ke satu level dulu.';
    else alasan = 'Tinggal ' + (6 - d.selesai) + ' level lagi untuk tuntas.';
    return { mapel: d.mapel, nama: d.nama, skor_rata2: d.skor_rata2, selesai: d.selesai, belum: d.belum, alasan };
  });

  const skorRata = jumlahLevel ? +(jumlahSkor / jumlahLevel).toFixed(2) : 0;
  let ringkasan;
  if (!rows.length) ringkasan = 'Belum ada aktivitas. Ayo mulai belajar!';
  else if (butuh.length === 0) ringkasan = 'Hebat! Semua mapel di tingkat ini sudah tuntas. Pertahankan dengan mengulang sesekali.';
  else ringkasan = 'Sudah menyelesaikan ' + totalSelesai + ' level. Fokus latihan dulu di: ' + butuh.slice(0,3).map(b=>b.nama).join(', ') + '.';

  return {
    tingkat, total_level_selesai: totalSelesai, total_bintang: totalBintang, total_main: totalMain,
    skor_rata_rata: skorRata,
    mapel_terkuat: terkuat ? terkuat.nama : null,
    mapel_terlemah: terlemah ? terlemah.nama : null,
    butuh_latihan: butuh,
    detail_mapel: perMapel,
    ringkasan,
  };
}

module.exports = async (req, res) => {
  try {
    const s = await sesiValid(req);
    if (!s) return A.sendJson(res, 401, { ok: false, pesan: 'Silakan login dulu.' });
    const url = new URL(req.url, 'http://localhost');

    if (req.method === 'GET') {
      const tingkat = url.searchParams.get('tingkat') || 'sd1';
      if (!/^(tk_a|tk_b|sd[1-6])$/.test(tingkat)) return A.sendJson(res, 400, { ok: false, pesan: 'Tingkat/kelas tidak valid.' });
      const profilId = url.searchParams.get('profil_id') || '';
      const profil = await profilMilik(s.akun_id, profilId);
      if (!profil) return A.sendJson(res, 404, { ok: false, pesan: 'Pilih profil dulu ya. Progres selalu tersimpan per profil.' });
      // Review bisa dipanggil sebagai /api/review (pathname mengandung 'review')
      // maupun /api/progress?review=1 (rewrite lama / server lokal).
      const isReview = url.pathname.includes('review') || url.searchParams.get('review') === '1';
      if (isReview) {
        const ul = await hitungUlasanKeseluruhan(profil.id, tingkat);
        // simpan snapshot harian per profil. Periode WAJIB diisi tanggal: bila
        // NULL, PostgreSQL menganggap NULL != NULL sehingga ON CONFLICT tidak
        // pernah cocok dan setiap tampilan ulasan membuat baris baru.
        await q(
          `INSERT INTO ulasan_keseluruhan (akun_id, profil_id, tingkat, periode_mulai, periode_akhir, total_level_selesai, total_bintang, total_main, skor_rata_rata, mapel_terkuat, mapel_terlemah, butuh_latihan, detail_mapel, ringkasan)
           VALUES ($1,$2,$3,CURRENT_DATE,CURRENT_DATE,$4,$5,$6,$7,$8,$9,$10,$11,$12)
           ON CONFLICT (profil_id, tingkat, periode_mulai, periode_akhir) DO UPDATE SET
             total_level_selesai=EXCLUDED.total_level_selesai, total_bintang=EXCLUDED.total_bintang,
             total_main=EXCLUDED.total_main, skor_rata_rata=EXCLUDED.skor_rata_rata,
             mapel_terkuat=EXCLUDED.mapel_terkuat, mapel_terlemah=EXCLUDED.mapel_terlemah,
             butuh_latihan=EXCLUDED.butuh_latihan, detail_mapel=EXCLUDED.detail_mapel,
             ringkasan=EXCLUDED.ringkasan, dibuat_pada=now()`,
          [s.akun_id, profil.id, tingkat, ul.total_level_selesai, ul.total_bintang, ul.total_main, ul.skor_rata_rata,
           ul.mapel_terkuat, ul.mapel_terlemah, JSON.stringify(ul.butuh_latihan), JSON.stringify(ul.detail_mapel), ul.ringkasan]
        );
        return A.sendJson(res, 200, { ok: true, ulasan: ul });
      }
      const rows = await q('SELECT tingkat,mapel,level,skor_terbaik,bintang,jumlah_main,lulus,waktu_terakhir FROM progres WHERE profil_id=$1 AND tingkat=$2 ORDER BY mapel,level', [profil.id, tingkat]);
      return A.sendJson(res, 200, { ok: true, progres: rows });
    }

    if (req.method === 'POST') {
      const body = await A.readBody(req);
      const profil = await profilMilik(s.akun_id, String(body.profil_id || ''));
      if (!profil) return A.sendJson(res, 404, { ok: false, pesan: 'Pilih profil dulu ya. Progres selalu tersimpan per profil.' });
      const items = Array.isArray(body.items) ? body.items.map(validItem).filter(Boolean) : [];
      if (!items.length) return A.sendJson(res, 400, { ok: false, pesan: 'Tidak ada progres valid.' });
      const client = await getPool().connect();
      try {
        await client.query('BEGIN');
        for (const it of items) {
          // Frontend mengirim TOTAL main kumulatif per level (bukan tambahan),
          // dan sinkron berjalan berkala. Karena itu jumlah_main diambil yang
          // terbesar, BUKAN dijumlahkan — kalau dijumlahkan, angka main akan
          // membengkak setiap sinkronisasi otomatis.
          const before = await client.query(
            'SELECT skor_terbaik FROM progres WHERE profil_id=$1 AND tingkat=$2 AND mapel=$3 AND level=$4',
            [profil.id, it.tingkat, it.mapel, it.level]
          );
          const skorLama = before.rows.length ? before.rows[0].skor_terbaik : null;
          await client.query(
            `INSERT INTO progres (akun_id, profil_id, tingkat, mapel, level, skor_terbaik, bintang, jumlah_main, lulus, waktu_terakhir)
             VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,now())
             ON CONFLICT (profil_id, tingkat, mapel, level) DO UPDATE SET
               skor_terbaik=GREATEST(progres.skor_terbaik, EXCLUDED.skor_terbaik),
               bintang=GREATEST(progres.bintang, EXCLUDED.bintang),
               jumlah_main=GREATEST(progres.jumlah_main, EXCLUDED.jumlah_main),
               lulus=progres.lulus OR EXCLUDED.lulus,
               waktu_terakhir=now()`,
            [s.akun_id, profil.id, it.tingkat, it.mapel, it.level, it.skor, it.bintang, it.main, it.skor >= 6]
          );
          // Catatan ulasan per mapel hanya ditulis saat skor membaik / pertama
          // kali, agar sinkron berkala tidak memenuhi tabel dengan duplikat.
          if (skorLama === null || it.skor > skorLama) {
            await client.query(
              `INSERT INTO ulasan_mapel (akun_id, profil_id, tingkat, mapel, level, skor, bintang, kesimpulan)
               VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,
              [s.akun_id, profil.id, it.tingkat, it.mapel, it.level, it.skor, it.bintang,
               it.skor >= 10 ? 'Sempurna! Pertahankan.' : it.skor >= 6 ? 'Lulus level. Lanjut ke level berikutnya.' : 'Belum lulus, banyak latihan ya.']
            );
          }
        }
        await client.query('COMMIT');
      } catch (e) { try { await client.query('ROLLBACK'); } catch (_) {} throw e; }
      finally { client.release(); }
      return A.sendJson(res, 200, { ok: true, tersimpan: items.length });
    }

    return A.sendJson(res, 405, { ok: false, pesan: 'Metode tidak didukung.' });
  } catch (e) {
    console.error(e);
    const noDb = !process.env.DATABASE_URL || /DATABASE_URL|ECONNREFUSED|ENOTFOUND|Connection terminated|Connection closed/.test(String(e && e.message || ''));
    return A.sendJson(res, 500, {
      ok: false,
      pesan: noDb ? 'Database belum terhubung. Set DATABASE_URL (PostgreSQL) lalu jalankan npm run migrate.' : 'Terjadi kesalahan di server.',
      detail: process.env.NODE_ENV === 'production' ? undefined : String(e && e.message || e).slice(0, 200),
    });
  }
};
// Endpoint review dipetakan Vercel ke file ini lewat rewrites (vercel.json) atau query ?review=1
// Untuk kesederhanaan: GET /api/progress?review=1 juga mengembalikan ulasan.
