// Jalankan migrasi skema: node scripts/migrate.js
// Butuh DATABASE_URL (connection string PostgreSQL). Lihat .env.example
const fs = require('fs');
const path = require('path');

// Baca .env di folder project (sama seperti server-local.js). Tanpa ini,
// DATABASE_URL dari file .env tidak terbaca saat menjalankan migrasi.
(function loadEnv() {
  const envPath = path.join(__dirname, '..', '.env');
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
  }
})();

const { getPool } = require('../api/_db');

(async () => {
  const sql = fs.readFileSync(path.join(__dirname, '..', 'db', 'schema.sql'), 'utf8');
  const pool = getPool();
  console.log('Menjalankan migrasi skema...');
  await pool.query(sql);
  console.log('Migrasi selesai. Tabel: akun, profil_siswa, sesi_login, token_reset, percobaan_login, progres, ulasan_keseluruhan, ulasan_mapel, materi, ulasan_publik');
  await pool.end();
})().catch((e) => { console.error('Migrasi gagal:', e.message); process.exit(1); });
