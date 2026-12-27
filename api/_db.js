// Koneksi database bersama (PostgreSQL: Neon / Aiven / Supabase).
// Di Vercel serverless: JANGAN buat pool besar — tiap fungsi berjalan di proses
// terpisah dan bisa membuka koneksi sendiri. Pakai pool kecil (default 3)
// + idle timeout pendek.
const { Pool } = require('pg');

let pool;
function getPool() {
  if (pool) return pool;
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error('DATABASE_URL belum di-set (connection string PostgreSQL: Neon/Aiven)');
  let maxPool = parseInt(process.env.PGPOOL_MAX || '3', 10);
  if (!Number.isFinite(maxPool) || maxPool < 1) maxPool = 3;
  if (maxPool > 10) maxPool = 10;
  pool = new Pool({
    connectionString,
    ssl: process.env.PGSSL === 'disable' ? false : { rejectUnauthorized: false },
    max: maxPool,
    idleTimeoutMillis: 10000,
    connectionTimeoutMillis: 10000,
  });
  pool.on('error', () => {});
  return pool;
}

async function q(sql, params) {
  const { rows } = await getPool().query(sql, params || []);
  return rows;
}
async function q1(sql, params) {
  const rows = await q(sql, params);
  return rows[0] || null;
}

module.exports = { getPool, q, q1 };
