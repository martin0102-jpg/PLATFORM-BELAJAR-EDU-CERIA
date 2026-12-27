// Seed tabel `materi` dari data materi yang sudah ada di aplikasi.
// Sumber data: js/materi-resmi.js (SD, CP Kepka BSKAP 046/H/KR/2025) dan
// js/kurikulum.js (TK/PAUD). Aplikasi tetap berjalan offline dari salinan
// JS tersebut; seed ini mengisi database agar materi juga tersimpan di
// PostgreSQL (untuk API /api/materi dan kelengkapan laporan).
//
// Pakai:  node scripts/seed-materi.js           (butuh DATABASE_URL di .env)
//         node scripts/seed-materi.js --dry-run (hitung saja, tanpa DB)
const fs = require('fs');
const path = require('path');

(function loadEnv() {
  const envPath = path.join(__dirname, '..', '.env');
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
  }
})();

// File materi di browser memakai window/document; sediakan tiruannya di Node.
global.window = global;
window.addEventListener = () => {};
global.document = { addEventListener: () => {}, readyState: 'complete' };

require('../js/kurikulum.js');
require('../js/materi-resmi.js');

const MATERI = window.MATERI_RESMI_DATA;
const CONTOH = window.CONTOH_MATERI || {};
const CP_REF = window.CP_REF || '';
const MATERI_TK = window.MATERI_TK || {};

const FASE_MAP = {
  sd1: { fase: 'A', tingkat: ['sd1', 'sd2'] },
  sd34: { fase: 'B', tingkat: ['sd3', 'sd4'] },
  sd6: { fase: 'C', tingkat: ['sd5', 'sd6'] },
};

function buildRows() {
  const rows = [];
  for (const faseKey of Object.keys(FASE_MAP)) {
    const { fase, tingkat } = FASE_MAP[faseKey];
    const bySub = MATERI[faseKey] || {};
    for (const subId of Object.keys(bySub)) {
      const m = bySub[subId];
      (m.materi || []).forEach((pair) => {
        const topik = String(pair[0]);
        const ex = CONTOH[faseKey] && CONTOH[faseKey][subId] ? CONTOH[faseKey][subId][topik] : null;
        for (const t of tingkat) {
          rows.push({
            fase, tingkat: t, mapel: subId, topik,
            judul: m.judul || topik,
            cp_ringkas: m.cp || '',
            poin_kunci: JSON.stringify(m.poin || []),
            penjelasan: String(pair[1] || ''),
            contoh_soal: ex ? JSON.stringify(ex) : null,
            pembahasan: ex ? (ex.pembahasan || null) : null,
            aktivitas_rumah: m.aktivitas || null,
            sumber_resmi: CP_REF,
          });
        }
      });
    }
  }
  for (const subId of Object.keys(MATERI_TK)) {
    const m = MATERI_TK[subId];
    (m.materi || []).forEach((pair) => {
      for (const t of ['tk_a', 'tk_b']) {
        rows.push({
          fase: 'PAUD', tingkat: t, mapel: subId, topik: String(pair[0]),
          judul: m.judul || String(pair[0]),
          cp_ringkas: m.cp || '',
          poin_kunci: JSON.stringify(m.poin || []),
          penjelasan: String(pair[1] || ''),
          contoh_soal: null,
          pembahasan: null,
          aktivitas_rumah: m.aktivitas || null,
          sumber_resmi: CP_REF,
        });
      }
    });
  }
  return rows;
}

const SQL = `INSERT INTO materi
  (fase, tingkat, mapel, topik, judul, cp_ringkas, poin_kunci, penjelasan, contoh_soal, pembahasan, aktivitas_rumah, sumber_resmi)
  VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
  ON CONFLICT (tingkat, mapel, topik) DO UPDATE SET
    fase=EXCLUDED.fase, judul=EXCLUDED.judul, cp_ringkas=EXCLUDED.cp_ringkas,
    poin_kunci=EXCLUDED.poin_kunci, penjelasan=EXCLUDED.penjelasan,
    contoh_soal=EXCLUDED.contoh_soal, pembahasan=EXCLUDED.pembahasan,
    aktivitas_rumah=EXCLUDED.aktivitas_rumah, sumber_resmi=EXCLUDED.sumber_resmi,
    versi=materi.versi+1, aktif=true`;

(async () => {
  const rows = buildRows();
  const perTingkat = {};
  rows.forEach((r) => { perTingkat[r.tingkat] = (perTingkat[r.tingkat] || 0) + 1; });
  console.log('Baris materi:', rows.length);
  console.log('Per tingkat:', perTingkat);

  if (process.argv.includes('--dry-run')) {
    console.log('DRY RUN: tidak menulis ke database.');
    return;
  }
  if (!process.env.DATABASE_URL) {
    console.error('DATABASE_URL belum di-set. Isi file .env (lihat .env.example) atau jalankan dengan --dry-run.');
    process.exit(1);
  }
  const { getPool } = require('../api/_db');
  const pool = getPool();
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    for (const r of rows) {
      await client.query(SQL, [r.fase, r.tingkat, r.mapel, r.topik, r.judul, r.cp_ringkas, r.poin_kunci, r.penjelasan, r.contoh_soal, r.pembahasan, r.aktivitas_rumah, r.sumber_resmi]);
    }
    await client.query('COMMIT');
    console.log('Seed materi selesai: ' + rows.length + ' baris upsert.');
  } catch (e) {
    try { await client.query('ROLLBACK'); } catch (_) {}
    console.error('Seed materi gagal:', e.message);
    process.exitCode = 1;
  } finally {
    client.release();
    await pool.end();
  }
})();
