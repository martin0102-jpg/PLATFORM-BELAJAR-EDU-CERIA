# Edu Ceria

**Belajar, Bermain, Tumbuh Bersama.**

Edu Ceria adalah aplikasi web edukasi untuk anak TK sampai SD kelas 6. Materi setiap
pelajaran disajikan sebagai alur bermain: Penjelasan → Contoh Soal → Jawaban → Cara →
Pembahasan → Latihan Mandiri → Kuis. Anak menyelesaikan kuis per level, mengumpulkan
bintang, dan orang tua/guru dapat melihat Ulasan Keseluruhan untuk mengetahui mata
pelajaran mana yang sudah dikuasai dan mana yang masih perlu latihan.

- **Subtema lomba:** Pendidikan dan Literasi — IT Competition 2026 (HIMATIF Politeknik Negeri Indramayu), cabang Web Development.
- **Demo langsung:** https://edu-ceria.vercel.app/

## Fitur utama

- Alur bermain Pemain → Dunia (TK/SD) → Kelas → Pelajaran, dengan kartu pelajaran.
- Materi "Belajar Dulu" per topik: penjelasan, contoh soal, jawaban, cara, pembahasan,
  latihan mandiri 3 soal, lalu kuis.
- Kuis per level (lulus bila benar ≥ 6 dari 10), hasil dengan karakter 3D berekspresi
  mengikuti jumlah bintang.
- Materi SD disusun per fase dan per mata pelajaran berdasarkan Capaian Pembelajaran:
  Kepka BSKAP 046/H/KR/2025, dengan rujukan khusus Agama dan Budi Pekerti
  Kepka BKPDM 020/2026 (tautan sumber resmi ditampilkan di materi). Materi TK mencakup
  berhitung, mengenal huruf, hewan & alam, warna & bentuk, mengenal tubuhku, bahasa
  Inggris TK, dan budi pekerti & agama TK.
- Karakter 3D (Three.js), Album Stiker, sertifikat, mini game, dan ikon emoji SVG lokal.
- Suara pembaca soal (text-to-speech bawaan browser) untuk soal dan pilihan jawaban,
  dengan konversi simbol matematika/akronimi menjadi bunyi (mis. `×` dibaca "kali").
  Pengaturan pitch/rate berada di konstanta `VOICE_CERDAS` pada `js/voice.js`.
- Musik latar dan toggle suara; tombol kembali di setiap layar.
- Akun online (opsional): username unik, kata sandi minimal 8 karakter di-hash
  **bcrypt**, sesi 30 hari (token hanya disimpan sebagai hash SHA-256). Setelah
  5 kali gagal login, akun terkunci 15 menit.
- Multi-profil: satu akun dapat memiliki banyak profil anak (nama panggilan, karakter
  laki-laki/perempuan — termasuk opsi kerudung pada karakter perempuan — dan tingkat
  awal). Progres tersimpan **per profil** di database, sehingga profil yang berbeda
  tidak tercampur.
- Ulasan Keseluruhan per profil per tingkat: level selesai (x/6), bintang, skor
  rata-rata, jumlah main, mata pelajaran terkuat/terlemah, dan daftar "kurang di
  pelajaran apa" beserta alasannya.
- Mode lokal: bila API tidak terjangkau, aplikasi tetap berjalan dari `localStorage`
  seperti semula (tanpa login dan tanpa Ulasan Keseluruhan online).
- PWA dengan service worker (`sw.js`).

## Teknologi

| Lapisan | Isi |
|---|---|
| Frontend | HTML, CSS, JavaScript vanilla (`js/`) |
| 3D | Three.js (`js/three.min.js`, `js/char3d.js`, `js/char3d2.js`) |
| Backend | Vercel Functions (`api/*.js`), Node.js ≥ 20 |
| Database | PostgreSQL (Neon / Aiven / Supabase), driver `pg` |
| Auth | `bcryptjs`, token sesi SHA-256 (`api/_auth.js`) |
| Server lokal | `server-local.js` (statis + API untuk pengujian lokal) |

Detail teknis dan tabel endpoint ada di [`README-DEPLOY.md`](README-DEPLOY.md).

# Cara menjalankan

Prasyarat: Node.js ≥ 20 dan (opsional) PostgreSQL.

### Tanpa database (tampilan dan mode lokal saja)

```bash
npm install
npm start
# buka http://127.0.0.1:5501/
```

Login akan menampilkan pesan "Database belum terhubung", tetapi materi, kuis, dan mode
lokal tetap berjalan.

### Dengan database

```bash
cp .env.example .env   # isi DATABASE_URL PostgreSQL
npm install
npm run migrate        # membuat/memperbarui skema di db/schema.sql
npm run seed:materi    # opsional: isi tabel materi dari salinan JS aplikasi
npm start
# buka http://127.0.0.1:5501/
```

Variabel lingkungan (lokal di `.env`, produksi di Vercel):

| Variabel | Contoh | Keterangan |
|---|---|---|
| `DATABASE_URL` | `postgresql://USER:PASSWORD@HOST:PORT/DATABASE?sslmode=require` | Connection string PostgreSQL |
| `PGPOOL_MAX` | `3` | Ukuran pool per instance fungsi (tetap kecil untuk serverless) |
| `PGSSL` | `require` | Wajib `require` untuk Neon/Aiven/Supabase |

> Jangan pernah meng-commit file `.env` asli. `.gitignore` sudah menutup `.env*`,
> `node_modules`, dan `.vercel`.

### Deploy

1. Buat PostgreSQL di Neon/Aiven/Supabase, lalu jalankan `npm run migrate` terhadapnya.
2. Import repo ini ke Vercel; frontend statis dan `api/*.js` menjadi Vercel Functions.
3. Atur `DATABASE_URL`, `PGPOOL_MAX=3`, `PGSSL=require` di *Settings → Environment Variables*, lalu deploy ulang.
4. Uji daftar/login/kuis/Ulasan di URL production.

## Struktur folder

```
index.html            halaman utama aplikasi
js/                   logika frontend (app, voice, char3d, kurikulum, materi, games, menu, ...)
css/                  stylesheet per area halaman
api/                  Vercel Functions: auth, profil, progress, review, materi, ulasan-publik
db/schema.sql         skema PostgreSQL (akun, profil_siswa, progres, ulasan, materi)
scripts/              migrate, seed materi, dan script pengujian (test-api, test-body, test-http)
assets/               gambar karakter, logo, ikon PWA, emoji SVG lokal
server-local.js       server statis + API untuk pengujian lokal
sw.js                 service worker (PWA, cache offline)
vercel.json           konfigurasi fungsi Vercel
README-DEPLOY.md      dokumentasi teknis backend, database, dan endpoint API
BACA-SAYA*.txt        catatan perubahan per versi
```

## Endpoint API (ringkasan)

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | `/api/auth?action=check` | Cek ketersediaan username |
| POST | `/api/auth?action=register` | Daftar akun |
| POST | `/api/auth?action=login` | Login (mengembalikan token sesi + daftar profil) |
| POST | `/api/auth?action=logout` | Cabut sesi |
| GET/POST | `/api/profil` | Daftar / buat / ubah / hapus profil anak milik akun |
| POST | `/api/progress` | Sinkron progres per profil |
| GET | `/api/review?tingkat=sd4&profil_id=…` | Ulasan Keseluruhan per profil per tingkat |
| GET | `/api/materi?tingkat=sd4&mapel=mat` | Materi dari database (bila kosong, frontend memakai salinan JS) |

## Cara memakai aplikasi

1. Buka aplikasi, pilih **MAIN**, lalu buat pemain (nama + karakter) atau masuk dengan akun orang tua.
2. Pilih dunia TK/SD, kelas, lalu kartu pelajaran.
3. Tekan **Belajar Dulu** untuk membaca materi, contoh soal, dan pembahasan; kerjakan latihan mandiri.
4. Tekan **Mulai Kuis** — lulus bila benar ≥ 6 dari 10. Hasil menampilkan karakter 3D dan bintang.
5. Untuk memantau: login, pilih profil anak, lalu buka **Ulasan Keseluruhan** untuk melihat mata pelajaran yang kuat dan yang perlu latihan.

## Keterbatasan yang diketahui

- Suara pembaca menggunakan text-to-speech bawaan browser; karakter suara mengikuti
  perangkat pengguna (pitch diatur lewat `VOICE_CERDAS` di `js/voice.js`, bukan suara anak asli).
- Ulasan Keseluruhan hanya tersedia saat online; mode lokal tidak menyinkronkan data.
- Materi dari database bersifat opsional (`npm run seed:materi`); tanpa seed, aplikasi memakai salinan materi di JavaScript.
- Aplikasi tidak memiliki fitur hapus akun; penghapusan data akun dilakukan manual oleh pengelola database.
