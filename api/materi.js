// Materi dari database (read-only untuk siswa).
// GET /api/materi?tingkat=sd4&mapel=mat
// Bila tabel kosong, frontend tetap memakai materi bawaan (materi-resmi.js).
const { q } = require('./_db');
const A = require('./_auth');

module.exports = async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    const tingkat = url.searchParams.get('tingkat') || '';
    const mapel = url.searchParams.get('mapel') || '';
    let rows;
    if (tingkat && mapel) {
      rows = await q('SELECT id,fase,tingkat,mapel,topik,judul,cp_ringkas,poin_kunci,penjelasan,contoh_soal,pembahasan,aktivitas_rumah,sumber_resmi,versi FROM materi WHERE aktif=true AND tingkat=$1 AND mapel=$2 ORDER BY topik', [tingkat, mapel]);
    } else if (tingkat) {
      rows = await q('SELECT id,fase,tingkat,mapel,topik,judul FROM materi WHERE aktif=true AND tingkat=$1 ORDER BY mapel, topik', [tingkat]);
    } else {
      rows = await q('SELECT id,fase,tingkat,mapel,topik,judul FROM materi WHERE aktif=true ORDER BY tingkat, mapel, topik LIMIT 500');
    }
    return A.sendJson(res, 200, { ok: true, materi: rows });
  } catch (e) {
    console.error(e);
    return A.sendJson(res, 500, { ok: false, pesan: 'Gagal memuat materi dari database.' });
  }
};
