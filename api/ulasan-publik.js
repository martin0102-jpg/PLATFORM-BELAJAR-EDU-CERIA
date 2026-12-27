// Ulasan publik (testimoni orang tua): wajib moderasi.
// GET  /api/ulasan-publik            -> yang sudah 'tampil'
// POST /api/ulasan-publik {nama_tampil, rating, isi} -> status 'pending' (butuh login)
const { q, q1 } = require('./_db');
const A = require('./_auth');

module.exports = async (req, res) => {
  try {
    if (req.method === 'GET') {
      const rows = await q(`SELECT nama_tampil, rating, isi, dibuat_pada FROM ulasan_publik WHERE status='tampil' ORDER BY dibuat_pada DESC LIMIT 50`);
      return A.sendJson(res, 200, { ok: true, ulasan: rows });
    }
    if (req.method === 'POST') {
      const tok = A.bearer(req);
      if (!tok) return A.sendJson(res, 401, { ok: false, pesan: 'Silakan login dulu untuk memberi ulasan.' });
      const s = await q1(`SELECT s.akun_id FROM sesi_login s WHERE s.token_hash=$1 AND s.dicabut_pada IS NULL AND s.kedaluwarsa_pada>now()`, [A.tokenHash(tok)]);
      if (!s) return A.sendJson(res, 401, { ok: false, pesan: 'Sesi berakhir. Silakan login lagi.' });
      const body = await A.readBody(req);
      const nama = String(body.nama_tampil || '').trim().slice(0, 50);
      const rating = parseInt(body.rating, 10);
      const isi = String(body.isi || '').trim();
      if (!nama) return A.sendJson(res, 400, { ok: false, pesan: 'Isi nama tampil dulu ya.' });
      if (!(rating >= 1 && rating <= 5)) return A.sendJson(res, 400, { ok: false, pesan: 'Rating harus 1 sampai 5 bintang.' });
      if (isi.length < 10 || isi.length > 1000) return A.sendJson(res, 400, { ok: false, pesan: 'Ulasan 10–1000 karakter.' });
      await q('INSERT INTO ulasan_publik (akun_id, nama_tampil, rating, isi) VALUES ($1,$2,$3,$4)', [s.akun_id, nama, rating, isi]);
      return A.sendJson(res, 201, { ok: true, pesan: 'Terima kasih! Ulasanmu menunggu ditinjau sebelum tampil.' });
    }
    return A.sendJson(res, 405, { ok: false, pesan: 'Metode tidak didukung.' });
  } catch (e) {
    console.error(e);
    return A.sendJson(res, 500, { ok: false, pesan: 'Terjadi kesalahan di server.' });
  }
};
