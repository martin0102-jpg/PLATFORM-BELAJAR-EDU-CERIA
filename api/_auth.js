// Util auth: hash kata sandi (bcrypt), token sesi, validasi username.
const crypto = require('crypto');
const bcrypt = require('bcryptjs');

const USERNAME_RE = /^[a-z0-9_][a-z0-9_.]{2,19}$/;
const RESERVED = new Set(['admin','administrator','support','dukungan','guru','orangtua','educeria','login','daftar','root']);

function normUsername(u) {
  return String(u || '').trim().toLowerCase();
}
function validUsername(u) {
  if (!USERNAME_RE.test(u)) return 'Username 3–20 karakter: huruf kecil, angka, titik, atau garis bawah, tanpa spasi; mulai dengan huruf/angka. Nama lengkap dengan spasi nantinya diisi sebagai nama panggilan profil.';
  if (RESERVED.has(u)) return 'Username itu khusus, tidak bisa dipakai. Coba nama lain.';
  return null;
}
function validPassword(p) {
  if (typeof p !== 'string' || p.length < 8) return 'Kata sandi minimal 8 karakter.';
  if (p.length > 72) return 'Kata sandi terlalu panjang (maks 72 karakter).';
  return null;
}
async function hashPassword(p) { return bcrypt.hash(p, 12); }
async function verifyPassword(p, hash) {
  try { return await bcrypt.compare(String(p || ''), String(hash || '')); } catch { return false; }
}
function tokenRandom() { return crypto.randomBytes(32).toString('hex'); }
function tokenHash(t) { return crypto.createHash('sha256').update(String(t)).digest('hex'); }

function clientIp(req) {
  const xff = (req.headers && req.headers['x-forwarded-for']) || '';
  const first = String(xff).split(',')[0].trim();
  return first || (req.socket && req.socket.remoteAddress) || null;
}
function readBody(req) {
  return new Promise((resolve) => {
    if (req.body && typeof req.body === 'object') return resolve(req.body);
    if (req.body && typeof req.body === 'string') {
      try { return resolve(JSON.parse(req.body)); } catch { return resolve({}); }
    }
    let data = '';
    let done = false;
    const finish = (v) => { if (!done) { done = true; resolve(v); } };
    const parse = () => { if (!data) return {}; try { return JSON.parse(data); } catch { return {}; } };
    req.on('data', (c) => { data += c; if (data.length > 65536) { try { req.destroy(); } catch(e){} } });
    req.on('end', () => finish(parse()));
    req.on('error', () => finish(parse()));
    // JANGAN memakai timeout pendek (body lambat bisa terpotong) dan JANGAN
    // menyelesaikan hanya karena req.complete: pada server lokal, body kecil
    // dari browser bisa sudah ter-buffer parser (complete=true) tetapi belum
    // ter-emit ke listener 'data' di atas — menyelesaikan saat itu juga akan
    // menghasilkan {} sehingga SEMUA field POST hilang (mis. nama panggilan
    // terisi di form tetapi server membaca kosong). Chunk yang ter-buffer
    // akan mengalir ke listener di atas lalu 'end' menutup dengan benar.
    // Hanya bila stream benar-benar sudah berakhir sebelum listener dipasang
    // (readableEnded) kita selesai segera dengan apa yang sempat terkumpul.
    if (req.readableEnded) finish(parse());
  });
}
function sendJson(res, code, obj) {
  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(obj));
}
function bearer(req) {
  const h = (req.headers && req.headers.authorization) || '';
  const m = h.match(/^Bearer\s+(.+)$/i);
  return m ? m[1].trim() : null;
}

const SESSION_DAYS = 30;
module.exports = {
  USERNAME_RE, normUsername, validUsername, validPassword,
  hashPassword, verifyPassword, tokenRandom, tokenHash,
  clientIp, readBody, sendJson, bearer, SESSION_DAYS,
};
