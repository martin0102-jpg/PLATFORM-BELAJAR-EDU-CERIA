// Profil anak (BANYAK per akun, tersimpan di database).
// GET  /api/profil                  -> daftar profil milik akun yang login
// POST /api/profil?action=create    {nama_panggilan, avatar_id('m'|'f'), tingkat}
// POST /api/profil?action=update    {id, nama_panggilan?, avatar_id?, tingkat?}
// POST /api/profil?action=delete    {id}
// Setiap respons profil menyertakan:
//   tingkat_tuntas[]  tingkat yang sudah dituntaskan (semua level lulus)
//   tingkat_terbuka[] tingkat yang boleh dimainkan anak:
//     semua tingkat <= tingkat awal profil, ditambah tingkat berikutnya
//     setelah tingkat sebelumnya tuntas. Tingkat yang lebih rendah dari
//     tingkat awal selalu terbuka untuk mencoba lagi.
const { q, q1 } = require('./_db');
const A = require('./_auth');

const URUTAN = ['tk_a', 'tk_b', 'sd1', 'sd2', 'sd3', 'sd4', 'sd5', 'sd6'];
const MAPEL_TK = ['ber', 'huruf', 'dunia', 'warna', 'tubuh', 'ingtk', 'agtk'];
const MAPEL_SD = ['mat', 'indo', 'ipa', 'ips', 'ppkn', 'ing', 'seni', 'pjok', 'agama'];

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

function validNama(n) {
  const s = String(n || '').trim();
  if (s.length < 1) return 'Nama panggilan tidak boleh kosong ya.';
  if (s.length > 20) return 'Nama panggilan maksimal 20 karakter ya.';
  return null;
}
function validTingkat(t) {
  return URUTAN.includes(t) ? null : 'Tingkat/kelas tidak valid.';
}
function validAvatar(a) {
  return (a === 'm' || a === 'f') ? null : 'Pilih karakter laki-laki atau perempuan ya.';
}

async function hitungTerbuka(profil) {
  const rows = await q(
    `SELECT tingkat, COUNT(*)::int AS lulus FROM progres
      WHERE profil_id=$1 AND lulus=true GROUP BY tingkat`,
    [profil.id]
  );
  const lulusMap = {};
  rows.forEach(r => { lulusMap[r.tingkat] = r.lulus; });
  const tuntas = [];
  for (const t of URUTAN) {
    const need = t.startsWith('tk') ? MAPEL_TK.length * 6 : MAPEL_SD.length * 6;
    if ((lulusMap[t] || 0) >= need) tuntas.push(t);
  }
  const idxAwal = URUTAN.indexOf(profil.tingkat);
  const terbuka = URUTAN.filter((t, i) => i <= idxAwal || (i > 0 && tuntas.includes(URUTAN[i - 1])));
  return { tingkat_tuntas: tuntas, tingkat_terbuka: terbuka };
}

async function pubProfil(p) {
  if (!p) return null;
  const tb = await hitungTerbuka(p);
  return {
    id: p.id, akun_id: p.akun_id, nama_panggilan: p.nama_panggilan,
    tingkat: p.tingkat, avatar_id: p.avatar_id,
    tingkat_tuntas: tb.tingkat_tuntas, tingkat_terbuka: tb.tingkat_terbuka,
    dibuat_pada: p.dibuat_pada,
  };
}
async function daftarProfil(akunId) {
  const rows = await q('SELECT * FROM profil_siswa WHERE akun_id=$1 ORDER BY dibuat_pada, id', [akunId]);
  const out = [];
  for (const r of rows) out.push(await pubProfil(r));
  return out;
}
async function milikSaya(akunId, id) {
  return q1('SELECT * FROM profil_siswa WHERE id=$1 AND akun_id=$2', [id, akunId]);
}

module.exports = async (req, res) => {
  try {
    const s = await sesiValid(req);
    if (!s) return A.sendJson(res, 401, { ok: false, pesan: 'Silakan login dulu.' });
    const url = new URL(req.url, 'http://localhost');
    const action = url.searchParams.get('action') || '';

    if (req.method === 'GET') {
      return A.sendJson(res, 200, { ok: true, profil: await daftarProfil(s.akun_id) });
    }
    if (req.method !== 'POST') return A.sendJson(res, 405, { ok: false, pesan: 'Metode tidak didukung.' });

    const body = await A.readBody(req);

    if (action === 'create') {
      const nama = String(body.nama_panggilan || '').trim();
      const tingkat = String(body.tingkat || '');
      const avatar = String(body.avatar_id || '');
      const eNama = validNama(nama); if (eNama) return A.sendJson(res, 400, { ok: false, pesan: eNama });
      const eTingkat = validTingkat(tingkat); if (eTingkat) return A.sendJson(res, 400, { ok: false, pesan: eTingkat });
      const eAvatar = validAvatar(avatar); if (eAvatar) return A.sendJson(res, 400, { ok: false, pesan: eAvatar });
      const ada = await q1('SELECT 1 AS x FROM profil_siswa WHERE akun_id=$1 AND lower(nama_panggilan)=lower($2)', [s.akun_id, nama]);
      if (ada) return A.sendJson(res, 409, { ok: false, pesan: 'Nama panggilan itu sudah ada di akun ini. Pakai nama lain ya.' });
      let row;
      try {
        row = await q1(
          'INSERT INTO profil_siswa (akun_id, nama_panggilan, tingkat, avatar_id) VALUES ($1,$2,$3,$4) RETURNING *',
          [s.akun_id, nama, tingkat, avatar]
        );
      } catch (e) {
        if (e && e.code === '23505') return A.sendJson(res, 409, { ok: false, pesan: 'Nama panggilan itu sudah ada di akun ini. Pakai nama lain ya.' });
        throw e;
      }
      return A.sendJson(res, 201, { ok: true, pesan: 'Profil dibuat.', profil: await pubProfil(row) });
    }

    if (action === 'update') {
      const lama = await milikSaya(s.akun_id, String(body.id || ''));
      if (!lama) return A.sendJson(res, 404, { ok: false, pesan: 'Profil tidak ditemukan.' });
      const nama = body.nama_panggilan !== undefined ? String(body.nama_panggilan).trim() : lama.nama_panggilan;
      const tingkat = body.tingkat !== undefined ? String(body.tingkat) : lama.tingkat;
      const avatar = body.avatar_id !== undefined ? String(body.avatar_id) : lama.avatar_id;
      const eNama = validNama(nama); if (eNama) return A.sendJson(res, 400, { ok: false, pesan: eNama });
      const eTingkat = validTingkat(tingkat); if (eTingkat) return A.sendJson(res, 400, { ok: false, pesan: eTingkat });
      const eAvatar = validAvatar(avatar); if (eAvatar) return A.sendJson(res, 400, { ok: false, pesan: eAvatar });
      const bentrok = await q1('SELECT 1 AS x FROM profil_siswa WHERE akun_id=$1 AND lower(nama_panggilan)=lower($2) AND id<>$3', [s.akun_id, nama, lama.id]);
      if (bentrok) return A.sendJson(res, 409, { ok: false, pesan: 'Nama panggilan itu sudah dipakai profil lain di akun ini.' });
      const row = await q1(
        'UPDATE profil_siswa SET nama_panggilan=$1, tingkat=$2, avatar_id=$3 WHERE id=$4 AND akun_id=$5 RETURNING *',
        [nama, tingkat, avatar, lama.id, s.akun_id]
      );
      return A.sendJson(res, 200, { ok: true, pesan: 'Profil diperbarui.', profil: await pubProfil(row) });
    }

    if (action === 'delete') {
      const lama = await milikSaya(s.akun_id, String(body.id || ''));
      if (!lama) return A.sendJson(res, 404, { ok: false, pesan: 'Profil tidak ditemukan.' });
      await q('DELETE FROM profil_siswa WHERE id=$1 AND akun_id=$2', [lama.id, s.akun_id]);
      return A.sendJson(res, 200, { ok: true, pesan: 'Profil dihapus.', profil: await daftarProfil(s.akun_id) });
    }

    return A.sendJson(res, 400, { ok: false, pesan: 'Aksi tidak dikenal.' });
  } catch (e) {
    console.error(e);
    const noDb = !process.env.DATABASE_URL || /DATABASE_URL|ECONNREFUSED|ENOTFOUND|Connection terminated|Connection closed/.test(String(e && e.message || ''));
    // Kode 42703 = kolom tidak ada: database belum dimigrasikan ke v17.1
    // (profil_id multi-profil). Pesan ini jauh lebih jelas daripada
    // "gagal" generik yang tampak seperti masalah nama panggilan.
    const belumMigrasi = e && e.code === '42703';
    return A.sendJson(res, 500, {
      ok: false,
      pesan: belumMigrasi
        ? 'Database belum dimigrasikan ke versi multi-profil. Jalankan npm run migrate, lalu coba lagi.'
        : noDb ? 'Database belum terhubung. Set DATABASE_URL (PostgreSQL) lalu jalankan npm run migrate.' : 'Terjadi kesalahan di server.',
      detail: process.env.NODE_ENV === 'production' ? undefined : String(e && e.message || e).slice(0, 200),
    });
  }
};
