// API auth Edu Ceria: daftar, cek username, login, logout, profil, sesi saya.
// Method: POST /api/auth?action=register|check|login|logout|me|change-password|save-profile
const { q, q1 } = require('./_db');
const A = require('./_auth');

function pubAccount(a) {
  if (!a) return null;
  return {
    id: a.id, username: a.username, nama_tampilan: a.nama_tampilan,
    peran: a.peran, status: a.status,
  };
}
async function getProfil(akunId) {
  // Profil pertama milik akun (kompatibilitas respons lama); daftar lengkap
  // ada di field `profiles` dan di GET /api/profil.
  return q1('SELECT * FROM profil_siswa WHERE akun_id=$1 ORDER BY dibuat_pada, id LIMIT 1', [akunId]);
}
async function daftarProfilDasar(akunId) {
  return q('SELECT id, akun_id, nama_panggilan, tingkat, avatar_id, dibuat_pada FROM profil_siswa WHERE akun_id=$1 ORDER BY dibuat_pada, id', [akunId]);
}
async function sesiValid(req) {
  const tok = A.bearer(req);
  if (!tok) return null;
  return q1(
    `SELECT s.id AS sesi_id, s.akun_id, a.username, a.nama_tampilan, a.peran, a.status
       FROM sesi_login s JOIN akun a ON a.id=s.akun_id
      WHERE s.token_hash=$1 AND s.dicabut_pada IS NULL AND s.kedaluwarsa_pada > now()`,
    [A.tokenHash(tok)]
  );
}

module.exports = async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    const action = url.searchParams.get('action') || '';
    const body = req.method === 'POST' ? await A.readBody(req) : {};

    // ---- cek username tersedia (untuk pesan "sudah dipakai") ----
    if (action === 'check') {
      const u = A.normUsername(body.username);
      const err = A.validUsername(u);
      if (err) return A.sendJson(res, 400, { ok: false, pesan: err, tersedia: false });
      const ada = await q1('SELECT 1 AS x FROM akun WHERE lower(username)=$1 AND dihapus_pada IS NULL', [u]);
      return A.sendJson(res, 200, {
        ok: true, tersedia: !ada, username: u,
        pesan: ada ? 'Nama pengguna sudah dipakai. Coba nama lain atau tambahkan angka.' : 'Nama pengguna tersedia.',
      });
    }

    // ---- daftar ----
    if (action === 'register') {
      const u = A.normUsername(body.username);
      // Nama tampilan kini opsional di form daftar (cukup username+password+kelas).
      // Bila tidak dikirim, nama tampilan = username; nama panggilan asli
      // diisi kemudian pada profil pemain (setelah menekan MAIN).
      const nama = String(body.nama_tampilan || '').trim().slice(0, 50) || u;
      // Model v17.1: form daftar HANYA username + kata sandi. Tingkat/kelas
      // diisi kemudian pada profil anak (setelah login), bukan di sini.
      const errU = A.validUsername(u);
      const errP = A.validPassword(body.kata_sandi);
      if (errU) return A.sendJson(res, 400, { ok: false, pesan: errU });
      if (errP) return A.sendJson(res, 400, { ok: false, pesan: errP });

      const ada = await q1('SELECT 1 AS x FROM akun WHERE lower(username)=$1 AND dihapus_pada IS NULL', [u]);
      if (ada) return A.sendJson(res, 409, { ok: false, pesan: 'Nama pengguna sudah dipakai. Coba nama lain atau tambahkan angka.', kode: 'USERNAME_DIPAKAI' });

      const hash = await A.hashPassword(body.kata_sandi);
      // Daftar hanya membuat AKUN (username+kata sandi). Profil anak dibuat
      // belakangan setelah login melalui POST /api/profil?action=create.
      let akun;
      try {
        akun = await q1(
          `INSERT INTO akun (username, kata_sandi_hash, nama_tampilan) VALUES ($1,$2,$3) RETURNING *`,
          [u, hash, nama]
        );
      } catch (e) {
        if (e && e.code === '23505') return A.sendJson(res, 409, { ok: false, pesan: 'Nama pengguna sudah dipakai. Coba nama lain atau tambahkan angka.', kode: 'USERNAME_DIPAKAI' });
        throw e;
      }
      // Langsung masuk (auto-login): buat sesi seperti pada login biasa,
      // agar alur daftar -> buat profil -> MAIN tidak terputus layar login kedua.
      const token = A.tokenRandom();
      const exp = new Date(Date.now() + A.SESSION_DAYS * 86400000);
      const ua = String(req.headers['user-agent'] || '').slice(0, 300);
      await q('INSERT INTO sesi_login (akun_id, token_hash, user_agent, alamat_ip, kedaluwarsa_pada) VALUES ($1,$2,$3,$4,$5)',
        [akun.id, A.tokenHash(token), ua, A.clientIp(req), exp.toISOString()]);
      return A.sendJson(res, 201, { ok: true, pesan: 'Akun dibuat dan langsung masuk.', token, akun: pubAccount(akun), profil: null, profiles: [] });
    }

    // ---- login ----
    if (action === 'login') {
      const u = A.normUsername(body.username);
      const akun = await q1('SELECT * FROM akun WHERE lower(username)=$1 AND dihapus_pada IS NULL', [u]);
      const ip = A.clientIp(req);
      const ua = String(req.headers['user-agent'] || '').slice(0, 300);
      if (!akun) {
        await q('INSERT INTO percobaan_login (username_dicoba, berhasil, alamat_ip, user_agent) VALUES ($1,false,$2,$3)', [u, ip, ua]);
        return A.sendJson(res, 401, { ok: false, pesan: 'Username atau kata sandi salah.' });
      }
      const kunciAktif = akun.status === 'terkunci' && akun.terkunci_sampai && new Date(akun.terkunci_sampai) > new Date();
      if (kunciAktif) {
        await q('INSERT INTO percobaan_login (username_dicoba, akun_id, berhasil, alamat_ip, user_agent) VALUES ($1,$2,false,$3,$4)', [u, akun.id, ip, ua]);
        return A.sendJson(res, 423, { ok: false, pesan: 'Akun terkunci sementara karena terlalu banyak gagal login. Coba lagi nanti.' });
      }
      // Kunci sudah kedaluwarsa: aktifkan kembali akun dan reset hitungan gagal,
      // supaya pengguna bisa login lagi (sebelumnya status 'terkunci' yang
      // kedaluwarsa tetap ditolak selamanya oleh pemeriksaan status).
      if (akun.status === 'terkunci' && akun.terkunci_sampai && new Date(akun.terkunci_sampai) <= new Date()) {
        await q('UPDATE akun SET status=$1, gagal_login=0, terkunci_sampai=NULL WHERE id=$2', ['aktif', akun.id]);
        akun.status = 'aktif';
        akun.gagal_login = 0;
      }
      if (akun.status !== 'aktif') {
        await q('INSERT INTO percobaan_login (username_dicoba, akun_id, berhasil, alamat_ip, user_agent) VALUES ($1,$2,false,$3,$4)', [u, akun.id, ip, ua]);
        return A.sendJson(res, 403, { ok: false, pesan: 'Akun tidak aktif. Hubungi guru/orang tua.' });
      }
      const cocok = await A.verifyPassword(body.kata_sandi, akun.kata_sandi_hash);
      if (!cocok) {
        const gagal = (akun.gagal_login || 0) + 1;
        const kunci = gagal >= 5;
        await q('UPDATE akun SET gagal_login=$1, status=CASE WHEN $3 THEN $4 ELSE status END, terkunci_sampai=CASE WHEN $3 THEN now()+INTERVAL \'15 minutes\' ELSE terkunci_sampai END WHERE id=$2',
          [gagal, akun.id, kunci, 'terkunci']);
        await q('INSERT INTO percobaan_login (username_dicoba, akun_id, berhasil, alamat_ip, user_agent) VALUES ($1,$2,false,$3,$4)', [u, akun.id, ip, ua]);
        return A.sendJson(res, 401, { ok: false, pesan: kunci ? 'Username atau kata sandi salah. Akun terkunci 15 menit karena 5 kali gagal.' : 'Username atau kata sandi salah.' });
      }
      // berhasil
      await q('UPDATE akun SET gagal_login=0, status=CASE WHEN status=$1 THEN $2 ELSE status END, terkunci_sampai=NULL, login_terakhir_pada=now() WHERE id=$3',
        ['terkunci', 'aktif', akun.id]);
      await q('INSERT INTO percobaan_login (username_dicoba, akun_id, berhasil, alamat_ip, user_agent) VALUES ($1,$2,true,$3,$4)', [u, akun.id, ip, ua]);
      const token = A.tokenRandom();
      const exp = new Date(Date.now() + A.SESSION_DAYS * 86400000);
      await q('INSERT INTO sesi_login (akun_id, token_hash, user_agent, alamat_ip, kedaluwarsa_pada) VALUES ($1,$2,$3,$4,$5)',
        [akun.id, A.tokenHash(token), ua, ip, exp.toISOString()]);
      const profiles = await daftarProfilDasar(akun.id);
      return A.sendJson(res, 200, { ok: true, token, akun: pubAccount(akun), profil: profiles[0] || null, profiles });
    }

    // ---- profil/sesi saya ----
    if (action === 'me') {
      const s = await sesiValid(req);
      if (!s) return A.sendJson(res, 401, { ok: false, pesan: 'Sesi berakhir. Silakan login lagi.' });
      const profiles = await daftarProfilDasar(s.akun_id);
      return A.sendJson(res, 200, { ok: true, akun: pubAccount(s), profil: profiles[0] || null, profiles });
    }

    // ---- logout ----
    if (action === 'logout') {
      const tok = A.bearer(req);
      if (tok) await q('UPDATE sesi_login SET dicabut_pada=now() WHERE token_hash=$1', [A.tokenHash(tok)]);
      return A.sendJson(res, 200, { ok: true, pesan: 'Sampai jumpa! Sudah keluar.' });
    }

    // ---- simpan profil pemain ke akun (wajib login) ----
    // Profil (nama panggilan, karakter/jenis kelamin, tingkat) menempel pada
    // AKUN di tabel profil_siswa, bukan hanya di perangkat. Login di
    // perangkat lain akan membaca profil yang sama.
    if (action === 'save-profile') {
      const s = await sesiValid(req);
      if (!s) return A.sendJson(res, 401, { ok: false, pesan: 'Silakan login dulu.' });
      const namaPanggilan = String(body.nama_panggilan || '').trim().slice(0, 20);
      const avatarId = String(body.avatar_id || '');
      const tingkat = String(body.tingkat || 'sd1');
      if (!namaPanggilan) return A.sendJson(res, 400, { ok: false, pesan: 'Isi nama panggilanmu dulu ya.' });
      if (!['m', 'f'].includes(avatarId)) return A.sendJson(res, 400, { ok: false, pesan: 'Pilih karakter (Laki-laki atau Perempuan) dulu ya.' });
      if (!['tk_a','tk_b','sd1','sd2','sd3','sd4','sd5','sd6'].includes(tingkat))
        return A.sendJson(res, 400, { ok: false, pesan: 'Tingkat/kelas tidak valid.' });
      await q(
        `INSERT INTO profil_siswa (akun_id, nama_panggilan, tingkat, avatar_id)
         VALUES ($1,$2,$3,$4)
         ON CONFLICT (akun_id) DO UPDATE SET
           nama_panggilan=EXCLUDED.nama_panggilan, tingkat=EXCLUDED.tingkat,
           avatar_id=EXCLUDED.avatar_id, diperbarui_pada=now()`,
        [s.akun_id, namaPanggilan, tingkat, avatarId]
      );
      const profil = await getProfil(s.akun_id);
      return A.sendJson(res, 200, { ok: true, pesan: 'Profil tersimpan di akunmu.', profil });
    }

    // ---- ganti username (wajib login + kata sandi saat ini) ----
    if (action === 'change-username') {
      const s = await sesiValid(req);
      if (!s) return A.sendJson(res, 401, { ok: false, pesan: 'Silakan login dulu.' });
      const baru = A.normUsername(body.username_baru || body.username);
      const errU = A.validUsername(baru);
      if (errU) return A.sendJson(res, 400, { ok: false, pesan: errU });
      const akun = await q1('SELECT username, kata_sandi_hash FROM akun WHERE id=$1', [s.akun_id]);
      const cocok = await A.verifyPassword(body.kata_sandi, akun.kata_sandi_hash);
      if (!cocok) return A.sendJson(res, 401, { ok: false, pesan: 'Kata sandi salah. Masukkan kata sandi saat ini untuk mengganti username.' });
      if (baru === akun.username) return A.sendJson(res, 400, { ok: false, pesan: 'Username baru masih sama dengan yang sekarang.' });
      let row;
      try {
        row = await q1('UPDATE akun SET username=$1 WHERE id=$2 RETURNING *', [baru, s.akun_id]);
      } catch (e) {
        if (e && e.code === '23505') return A.sendJson(res, 409, { ok: false, pesan: 'Nama pengguna sudah dipakai. Coba nama lain atau tambahkan angka.', kode: 'USERNAME_DIPAKAI' });
        throw e;
      }
      return A.sendJson(res, 200, { ok: true, pesan: 'Username berhasil diganti. Sesi tetap berjalan.', akun: pubAccount(row) });
    }

    // ---- ganti kata sandi (wajib login) ----
    if (action === 'change-password') {
      const s = await sesiValid(req);
      if (!s) return A.sendJson(res, 401, { ok: false, pesan: 'Silakan login dulu.' });
      const errP = A.validPassword(body.kata_sandi_baru);
      if (errP) return A.sendJson(res, 400, { ok: false, pesan: errP });
      const akun = await q1('SELECT kata_sandi_hash FROM akun WHERE id=$1', [s.akun_id]);
      const cocok = await A.verifyPassword(body.kata_sandi_lama, akun.kata_sandi_hash);
      if (!cocok) return A.sendJson(res, 401, { ok: false, pesan: 'Kata sandi lama salah.' });
      const hash = await A.hashPassword(body.kata_sandi_baru);
      await q('UPDATE akun SET kata_sandi_hash=$1, kata_sandi_diubah_pada=now(), gagal_login=0 WHERE id=$2', [hash, s.akun_id]);
      // cabut semua sesi lain
      await q('UPDATE sesi_login SET dicabut_pada=now() WHERE akun_id=$1 AND dicabut_pada IS NULL AND id<>$2', [s.akun_id, s.sesi_id]);
      return A.sendJson(res, 200, { ok: true, pesan: 'Kata sandi berhasil diganti.' });
    }

    return A.sendJson(res, 400, { ok: false, pesan: 'Aksi tidak dikenal.' });
  } catch (e) {
    console.error(e);
    const noDb = !process.env.DATABASE_URL || /DATABASE_URL|ECONNREFUSED|ENOTFOUND|Connection terminated|Connection closed/.test(String(e && e.message || ''));
    return A.sendJson(res, 500, {
      ok: false,
      pesan: noDb
        ? 'Database belum terhubung. Set DATABASE_URL (PostgreSQL) lalu jalankan npm run migrate.'
        : 'Terjadi kesalahan di server. Coba lagi nanti.',
      detail: process.env.NODE_ENV === 'production' ? undefined : String(e && e.message || e).slice(0, 200),
    });
  }
};
