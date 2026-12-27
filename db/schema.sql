-- Edu Ceria — Skema database (PostgreSQL: Neon / Aiven / Supabase)
-- Jalankan SEKALI via: npm run migrate  (atau paste ke Aiven console)
-- Aman diulang (IF NOT EXISTS).

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ============ AKUN LOGIN ============
CREATE TABLE IF NOT EXISTS akun (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username TEXT NOT NULL,
  kata_sandi_hash TEXT NOT NULL CHECK (kata_sandi_hash <> ''),
  nama_tampilan VARCHAR(50) NOT NULL CHECK (char_length(trim(nama_tampilan)) BETWEEN 1 AND 50),
  peran VARCHAR(20) NOT NULL DEFAULT 'siswa' CHECK (peran IN ('siswa','orang_tua','guru','admin')),
  status VARCHAR(20) NOT NULL DEFAULT 'aktif' CHECK (status IN ('aktif','terkunci','nonaktif')),
  gagal_login INTEGER NOT NULL DEFAULT 0 CHECK (gagal_login >= 0),
  terkunci_sampai TIMESTAMPTZ,
  login_terakhir_pada TIMESTAMPTZ,
  kata_sandi_diubah_pada TIMESTAMPTZ NOT NULL DEFAULT now(),
  dibuat_pada TIMESTAMPTZ NOT NULL DEFAULT now(),
  diperbarui_pada TIMESTAMPTZ NOT NULL DEFAULT now(),
  dihapus_pada TIMESTAMPTZ,
  CONSTRAINT akun_username_format CHECK (username ~ '^[a-z0-9_][a-z0-9_.]{2,19}$'),
  CONSTRAINT akun_username_dilarang CHECK (username NOT IN ('admin','administrator','support','dukungan','guru','orangtua','educeria','login','daftar','root'))
);
-- Unik case-insensitive (username selalu disimpan huruf kecil)
CREATE UNIQUE INDEX IF NOT EXISTS akun_username_lower_uidx ON akun (lower(username));

-- ============ PROFIL SISWA (BANYAK profil per akun, tersimpan di database) ============
-- Model v17.1: akun adalah wadah login; setiap profil anak memiliki baris
-- sendiri (nama, jenis kelamin/karakter, tingkat, progres sendiri).
CREATE TABLE IF NOT EXISTS profil_siswa (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  akun_id UUID NOT NULL REFERENCES akun(id) ON DELETE CASCADE,
  nama_panggilan VARCHAR(50) NOT NULL CHECK (char_length(trim(nama_panggilan)) BETWEEN 1 AND 50),
  tingkat VARCHAR(10) NOT NULL CHECK (tingkat IN ('tk_a','tk_b','sd1','sd2','sd3','sd4','sd5','sd6')),
  avatar_id VARCHAR(30) CHECK (avatar_id IS NULL OR avatar_id IN ('m','f')),
  orang_tua_akun_id UUID REFERENCES akun(id) ON DELETE SET NULL,
  dibuat_pada TIMESTAMPTZ NOT NULL DEFAULT now(),
  diperbarui_pada TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT profil_bukan_diri_sendiri CHECK (orang_tua_akun_id IS NULL OR orang_tua_akun_id <> akun_id)
);
CREATE INDEX IF NOT EXISTS profil_akun_idx ON profil_siswa (akun_id, dibuat_pada);
-- Nama panggilan unik per akun (tidak boleh sama persis, huruf besar/kecil diabaikan)
CREATE UNIQUE INDEX IF NOT EXISTS profil_nama_akun_uidx ON profil_siswa (akun_id, lower(nama_panggilan)) WHERE nama_panggilan IS NOT NULL;

-- UPGRADE AWAL v17.1 (penting: harus SEBELUM tabel progres memakai profil_id):
-- Ubah profil_siswa dari "1 profil per akun" (PK lama = akun_id) menjadi
-- banyak profil per akun dengan PK baru = id. Pada database baru blok ini
-- praktis tidak mengubah apa pun; pada database lama ia mengonversi tabel.
-- Syarat urutan: kolom profil_id pada progres/ulasan mereferensikan
-- profil_siswa(id), jadi id harus ada lebih dulu.
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM pg_constraint c JOIN pg_attribute a ON a.attrelid=c.conrelid AND a.attnum=ANY(c.conkey)
              WHERE c.conname='profil_siswa_pkey' AND c.conrelid='profil_siswa'::regclass AND a.attname='akun_id') THEN
    ALTER TABLE profil_siswa DROP CONSTRAINT profil_siswa_pkey;
  END IF;
END $$;
ALTER TABLE profil_siswa ADD COLUMN IF NOT EXISTS id UUID DEFAULT gen_random_uuid();
UPDATE profil_siswa SET id = gen_random_uuid() WHERE id IS NULL;
ALTER TABLE profil_siswa ALTER COLUMN id SET DEFAULT gen_random_uuid();
ALTER TABLE profil_siswa ALTER COLUMN id SET NOT NULL;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='profil_siswa_pkey' AND conrelid='profil_siswa'::regclass) THEN
    ALTER TABLE profil_siswa ADD CONSTRAINT profil_siswa_pkey PRIMARY KEY (id);
  END IF;
END $$;
CREATE INDEX IF NOT EXISTS profil_akun_idx ON profil_siswa (akun_id, dibuat_pada);

-- ============ SESI LOGIN (token hanya disimpan hash-nya) ============
CREATE TABLE IF NOT EXISTS sesi_login (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  akun_id UUID NOT NULL REFERENCES akun(id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL UNIQUE,
  user_agent TEXT,
  alamat_ip INET,
  kedaluwarsa_pada TIMESTAMPTZ NOT NULL,
  dicabut_pada TIMESTAMPTZ,
  dibuat_pada TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT sesi_masa_berlaku_valid CHECK (kedaluwarsa_pada > dibuat_pada)
);
CREATE INDEX IF NOT EXISTS sesi_akun_idx ON sesi_login (akun_id, dibuat_pada DESC);
CREATE INDEX IF NOT EXISTS sesi_kedaluwarsa_idx ON sesi_login (kedaluwarsa_pada);

-- ============ TOKEN RESET KATA SANDI (15 menit, sekali pakai) ============
CREATE TABLE IF NOT EXISTS token_reset (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  akun_id UUID NOT NULL REFERENCES akun(id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL UNIQUE,
  kedaluwarsa_pada TIMESTAMPTZ NOT NULL DEFAULT (now() + INTERVAL '15 minutes'),
  dipakai_pada TIMESTAMPTZ,
  dibuat_pada TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS token_reset_akun_idx ON token_reset (akun_id, dibuat_pada DESC);

-- ============ PERCOBAAN LOGIN ============
CREATE TABLE IF NOT EXISTS percobaan_login (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username_dicoba TEXT NOT NULL,
  akun_id UUID REFERENCES akun(id) ON DELETE SET NULL,
  berhasil BOOLEAN NOT NULL,
  alamat_ip INET,
  user_agent TEXT,
  dicoba_pada TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS percobaan_login_idx ON percobaan_login (lower(username_dicoba), dicoba_pada DESC);

-- ============ PROGRES BELAJAR (sinkron dari perangkat) ============
CREATE TABLE IF NOT EXISTS progres (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  akun_id UUID NOT NULL REFERENCES akun(id) ON DELETE CASCADE,
  -- Profil pemilik progres. NULL hanya untuk baris lama sebelum multi-profil.
  profil_id UUID REFERENCES profil_siswa(id) ON DELETE CASCADE,
  tingkat VARCHAR(10) NOT NULL,
  mapel VARCHAR(30) NOT NULL,
  level INT NOT NULL CHECK (level BETWEEN 1 AND 6),
  skor_terbaik INT NOT NULL DEFAULT 0 CHECK (skor_terbaik BETWEEN 0 AND 10),
  bintang INT NOT NULL DEFAULT 0 CHECK (bintang BETWEEN 0 AND 3),
  jumlah_main INT NOT NULL DEFAULT 0 CHECK (jumlah_main >= 0),
  lulus BOOLEAN NOT NULL DEFAULT false,
  waktu_terakhir TIMESTAMPTZ NOT NULL DEFAULT now()
);
-- Kolom profil_id WAJIB ditambahkan sebelum index unik di bawah memakai kolom
-- ini (pada database lama kolomnya belum ada sampai ALTER ini dijalankan).
ALTER TABLE progres ADD COLUMN IF NOT EXISTS profil_id UUID REFERENCES profil_siswa(id) ON DELETE CASCADE;
-- Satu baris per profil+tingkat+mapel+level (NULLS DISTINCT bawaan: baris lama
-- ber-profil_id NULL tidak saling bertabrakan).
CREATE UNIQUE INDEX IF NOT EXISTS progres_profil_uidx ON progres (profil_id, tingkat, mapel, level);
CREATE INDEX IF NOT EXISTS progres_akun_idx ON progres (akun_id, tingkat, mapel);
CREATE INDEX IF NOT EXISTS progres_profil_idx ON progres (profil_id, tingkat, mapel);

-- ============ ULASAN KESELURUHAN (dinamis, di-generate dari progres+ulasan mapel) ============
-- Tabel ini menampung SNAPSHOT ulasan keseluruhan terakhir per akun,
-- agar orang tua/guru dapat melihat riwayat tanpa menghitung ulang dari nol.
CREATE TABLE IF NOT EXISTS ulasan_keseluruhan (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  akun_id UUID NOT NULL REFERENCES akun(id) ON DELETE CASCADE,
  profil_id UUID REFERENCES profil_siswa(id) ON DELETE CASCADE,
  tingkat VARCHAR(10) NOT NULL,
  -- NOT NULL + default tanggal: kunci unik snapshot hanya bekerja bila
  -- periode tidak NULL (di PostgreSQL, NULL tidak pernah sama dengan NULL).
  periode_mulai DATE NOT NULL DEFAULT CURRENT_DATE,
  periode_akhir DATE NOT NULL DEFAULT CURRENT_DATE,
  total_level_selesai INT NOT NULL DEFAULT 0,
  total_bintang INT NOT NULL DEFAULT 0,
  total_main INT NOT NULL DEFAULT 0,
  skor_rata_rata NUMERIC(5,2),
  mapel_terkuat TEXT,
  mapel_terlemah TEXT,
  butuh_latihan JSONB NOT NULL DEFAULT '[]'::jsonb,   -- daftar {mapel, alasan, skor_rata2, level_selesai}
  detail_mapel JSONB NOT NULL DEFAULT '{}'::jsonb,    -- {mapel: {total, selesai, bintang, skor_rata2, main, belum}}
  ringkasan TEXT,
  dibuat_pada TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE ulasan_keseluruhan ADD COLUMN IF NOT EXISTS profil_id UUID REFERENCES profil_siswa(id) ON DELETE CASCADE;
-- Snapshot unik per profil per hari (profil_id NULL = baris lama sebelum multi-profil)
CREATE UNIQUE INDEX IF NOT EXISTS ulasan_profil_uidx ON ulasan_keseluruhan (profil_id, tingkat, periode_mulai, periode_akhir);
CREATE INDEX IF NOT EXISTS ulasan_akun_idx ON ulasan_keseluruhan (akun_id, dibuat_pada DESC);

-- ============ ULASAN PER MAPEL (ditulis sistem setelah kuis selesai) ============
CREATE TABLE IF NOT EXISTS ulasan_mapel (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  akun_id UUID NOT NULL REFERENCES akun(id) ON DELETE CASCADE,
  profil_id UUID REFERENCES profil_siswa(id) ON DELETE CASCADE,
  tingkat VARCHAR(10) NOT NULL,
  mapel VARCHAR(30) NOT NULL,
  level INT NOT NULL CHECK (level BETWEEN 1 AND 6),
  skor INT NOT NULL CHECK (skor BETWEEN 0 AND 10),
  bintang INT NOT NULL CHECK (bintang BETWEEN 0 AND 3),
  kesimpulan TEXT,
  dibuat_pada TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE ulasan_mapel ADD COLUMN IF NOT EXISTS profil_id UUID REFERENCES profil_siswa(id) ON DELETE CASCADE;
CREATE INDEX IF NOT EXISTS ulasan_mapel_idx ON ulasan_mapel (akun_id, mapel, dibuat_pada DESC);

-- ============ MATERI (read-only untuk siswa, hanya admin/guru yang mengubah) ============
CREATE TABLE IF NOT EXISTS materi (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  fase VARCHAR(20) NOT NULL,          -- A / B / C
  tingkat VARCHAR(10) NOT NULL,       -- sd1..sd6, tk_a, tk_b
  mapel VARCHAR(30) NOT NULL,
  topik TEXT NOT NULL,
  judul TEXT NOT NULL,
  cp_ringkas TEXT,
  poin_kunci JSONB NOT NULL DEFAULT '[]'::jsonb,
  penjelasan TEXT,
  contoh_soal TEXT,
  pembahasan TEXT,
  aktivitas_rumah TEXT,
  sumber_resmi TEXT,
  versi INT NOT NULL DEFAULT 1,
  aktif BOOLEAN NOT NULL DEFAULT true,
  diperbarui_oleh UUID REFERENCES akun(id) ON DELETE SET NULL,
  dibuat_pada TIMESTAMPTZ NOT NULL DEFAULT now(),
  diperbarui_pada TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (tingkat, mapel, topik)
);
CREATE INDEX IF NOT EXISTS materi_idx ON materi (tingkat, mapel, aktif);

-- ============ ULASAN PUBLIK (testimoni orang tua, wajib moderasi) ============
CREATE TABLE IF NOT EXISTS ulasan_publik (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  akun_id UUID REFERENCES akun(id) ON DELETE SET NULL,
  nama_tampil VARCHAR(50) NOT NULL,
  rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  isi TEXT NOT NULL CHECK (char_length(isi) BETWEEN 10 AND 1000),
  status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','tampil','ditolak')),
  dibuat_pada TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS ulasan_publik_idx ON ulasan_publik (status, dibuat_pada DESC);

-- ============ TRIGGER diperbarui_pada ============
CREATE OR REPLACE FUNCTION perbarui_waktu() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN NEW.diperbarui_pada = now(); RETURN NEW; END; $$;

DROP TRIGGER IF EXISTS trg_akun_waktu ON akun;
CREATE TRIGGER trg_akun_waktu BEFORE UPDATE ON akun FOR EACH ROW EXECUTE FUNCTION perbarui_waktu();
DROP TRIGGER IF EXISTS trg_profil_waktu ON profil_siswa;
CREATE TRIGGER trg_profil_waktu BEFORE UPDATE ON profil_siswa FOR EACH ROW EXECUTE FUNCTION perbarui_waktu();
DROP TRIGGER IF EXISTS trg_materi_waktu ON materi;
CREATE TRIGGER trg_materi_waktu BEFORE UPDATE ON materi FOR EACH ROW EXECUTE FUNCTION perbarui_waktu();

-- ============ UPGRADE v17: perbaiki snapshot lama yang periodenya NULL ============
-- Aman dijalankan ulang dan hanya berpengaruh bila tabel sudah terbuat
-- oleh skema lama (periode_mulai/akhir masih NULL).
UPDATE ulasan_keseluruhan SET periode_mulai = COALESCE(periode_mulai, dibuat_pada::date, CURRENT_DATE) WHERE periode_mulai IS NULL;
UPDATE ulasan_keseluruhan SET periode_akhir = COALESCE(periode_akhir, periode_mulai, CURRENT_DATE) WHERE periode_akhir IS NULL;
ALTER TABLE ulasan_keseluruhan ALTER COLUMN periode_mulai SET DEFAULT CURRENT_DATE;
ALTER TABLE ulasan_keseluruhan ALTER COLUMN periode_akhir SET DEFAULT CURRENT_DATE;
ALTER TABLE ulasan_keseluruhan ALTER COLUMN periode_mulai SET NOT NULL;
ALTER TABLE ulasan_keseluruhan ALTER COLUMN periode_akhir SET NOT NULL;

-- ============ UPGRADE v17.1: banyak profil per akun (di database) ============
-- Restrukturisasi tabel profil_siswa (PK akun_id -> id) kini dilakukan di
-- blok "UPGRADE AWAL v17.1" di atas, SEBELUM kolom profil_id dibuat.
-- Blok di bawah hanya melengkapi kolom/KUNCI/backfill dan aman diulang.

-- Kolom profil_id pada progres & ulasan (NULL untuk baris lama)
ALTER TABLE progres ADD COLUMN IF NOT EXISTS profil_id UUID REFERENCES profil_siswa(id) ON DELETE CASCADE;
-- Backfill: progres lama (sebelum multi-profil) dilekatkan ke profil pertama
-- pemilik akunnya, agar progres akun yang sudah ada tidak hilang.
UPDATE progres p SET profil_id = pr.id FROM profil_siswa pr
 WHERE p.profil_id IS NULL AND pr.akun_id = p.akun_id
   AND pr.id = (SELECT id FROM profil_siswa WHERE akun_id = p.akun_id ORDER BY dibuat_pada, id LIMIT 1);
UPDATE ulasan_mapel u SET profil_id = pr.id FROM profil_siswa pr
 WHERE u.profil_id IS NULL AND pr.akun_id = u.akun_id
   AND pr.id = (SELECT id FROM profil_siswa WHERE akun_id = u.akun_id ORDER BY dibuat_pada, id LIMIT 1);
UPDATE ulasan_keseluruhan u SET profil_id = pr.id FROM profil_siswa pr
 WHERE u.profil_id IS NULL AND pr.akun_id = u.akun_id
   AND pr.id = (SELECT id FROM profil_siswa WHERE akun_id = u.akun_id ORDER BY dibuat_pada, id LIMIT 1);
ALTER TABLE ulasan_mapel ADD COLUMN IF NOT EXISTS profil_id UUID REFERENCES profil_siswa(id) ON DELETE CASCADE;
ALTER TABLE ulasan_keseluruhan ADD COLUMN IF NOT EXISTS profil_id UUID REFERENCES profil_siswa(id) ON DELETE CASCADE;
CREATE INDEX IF NOT EXISTS progres_profil_idx ON progres (profil_id, tingkat, mapel);
CREATE INDEX IF NOT EXISTS ulasan_mapel_profil_idx ON ulasan_mapel (profil_id, dibuat_pada DESC);

-- Ganti kunci unik lama (per akun) menjadi per profil.
DO $$ DECLARE r record; BEGIN
  FOR r IN SELECT conname FROM pg_constraint WHERE conrelid='progres'::regclass AND contype='u' LOOP
    EXECUTE 'ALTER TABLE progres DROP CONSTRAINT ' || quote_ident(r.conname);
  END LOOP;
END $$;
CREATE UNIQUE INDEX IF NOT EXISTS progres_profil_uidx ON progres (profil_id, tingkat, mapel, level);
DO $$ DECLARE r record; BEGIN
  FOR r IN SELECT conname FROM pg_constraint WHERE conrelid='ulasan_keseluruhan'::regclass AND contype='u' LOOP
    EXECUTE 'ALTER TABLE ulasan_keseluruhan DROP CONSTRAINT ' || quote_ident(r.conname);
  END LOOP;
END $$;
CREATE UNIQUE INDEX IF NOT EXISTS ulasan_profil_uidx ON ulasan_keseluruhan (profil_id, tingkat, periode_mulai, periode_akhir);
