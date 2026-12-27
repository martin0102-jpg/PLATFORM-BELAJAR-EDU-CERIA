/* Edu Ceria — Materi sesuai Kurikulum Merdeka (CP Kepka BSKAP 046/H/KR/2025)
   Fase A: kelas 1-2, Fase B: 3-4, Fase C: 5-6. Materi TK berasal dari CP PAUD.
   Setiap pelajaran: { judul, cp, poin[], aktivitas, materi[] }
   Dipakai di layar pilih pelajaran: 2 pilihan Materi dan Quiz.
   Catatan: untuk SD, materi-resmi.js menimpa getMateri ini dengan materi
   lengkap per topik; file ini menjadi cadangan dan sumber materi TK.
*/
window.KURIKULUM = {
  sd1: {
    mat: {
      judul: 'Bilangan 1–20, tambah–kurang sederhana',
      cp: 'Fase A: Mengenal bilangan cacah sampai 20, membandingkan, menambah & mengurangi dengan benda konkret.',
      poin: [
        'Membilang 1–20 dengan benda (apel, bintang).',
        'Membandingkan: mana lebih banyak/sedikit?',
        'Menambah & mengurangi sampai 10 dengan gambar.'
      ],
      aktivitas: 'Hitung mainan di rumah, pisahkan berdasarkan warna.',
      materi: [
        ['Membilang 1–20', 'Tunjuk 1 jari = 1, 2 jari = 2. Pasangkan dengan gambar.'],
        ['Membandingkan', '3 🍎 lebih banyak dari 1 🍎. Tandai dengan > < = .'],
        ['Tambah–kurang', '2 + 3 = 5 (gabungkan), 5 − 2 = 3 (ambil).']
      ]
    },
    indo: {
      judul: 'Abjad, suku kata, cerita pendek',
      cp: 'Membaca huruf A–Z, merangkai suku kata, memahami cerita 1–2 kalimat.',
      poin: ['Mengenal A–Z besar-kecil.', 'Mengeja ba-bi-bu.', 'Membaca cerita bergambar.'],
      aktivitas: 'Bacakan buku bergambar, tunjuk huruf awal kata.',
      materi: [
        ['Abjad', 'A a, B b ... Z z. Nyanyikan lagu abjad.'],
        ['Suku kata', 'ba + ju = baju, bo + la = bola.'],
        ['Cerita', 'Kiko punya 3 apel. Apel itu merah. Apa warna apel Kiko?']
      ]
    }
  },
  sd6: {
    mat: {
      judul: 'Bilangan cacah s.d. 1.000.000, KPK/FPB, pecahan campuran, rasio & skala',
      cp: 'Fase C (Kelas 5-6): Peserta didik mampu operasi hitung campuran sampai 100.000, menyelesaikan KPK/FPB, mengubah pecahan campuran ↔ desimal ↔ persen, bernalar proporsional dengan rasio/skala, menentukan keliling-luas bangun datar & gabungan, menyajikan data dalam piktogram/diagram batang & menentukan peluang sederhana. (CP Kepka BSKAP 046/H/KR/2025)',
      poin: [
        'Bilangan cacah sampai 1.000.000: nilai tempat, komposisi & dekomposisi.',
        'Operasi campuran: kerjakan × ÷ dulu, contoh 17 + 11 × 3 = 17 + 33 = 50.',
        'KPK = kelipatan persekutuan terkecil, FPB = faktor persekutuan terbesar — cari via pohon faktor.',
        'Pecahan campuran: 2 1/2 = 5/2. Samakan penyebut: 1/3 + 1/2 = 2/6 + 3/6 = 5/6.',
        'Desimal ↔ persen: 0,5 = 50%, 0,25 = 25%, 0,75 = 3/4.',
        'Keliling & luas: persegi s×s, persegi panjang p×l, segitiga ½×a×t, lingkaran πr².'
      ],
      aktivitas: 'Hitung biaya belanja + diskon %, buat denah kamar skala 1:50, ukur keliling meja.',
      materi: [
        ['Nilai tempat 1.000.000', 'Contoh: 847.392 = 800.000+40.000+7.000+300+90+2. Bandingkan dengan > < =.'],
        ['Operasi campuran', 'Aturan: kurung dulu → kali/bagi → tambah/kurang. Contoh (8+4)×2=24, 8+4×2=16.'],
        ['KPK/FPB', 'Faktorisasi prima: 12=2²×3, 18=2×3². FPB=2×3=6, KPK=2²×3²=36.'],
        ['Pecahan campuran & desimal', '2 1/3 = 7/3. 7/3 ÷ 2 = 7/3 × 1/2 = 7/6. 0,125 = 125/1000 = 1/8.'],
        ['Rasio & skala', 'Skala 1:1000 → 1 cm di peta = 1000 cm = 10 m di asli. Rasio 2:3 artinya 5 bagian total.'],
        ['Luas & keliling', 'Lingkaran r=7: keliling 2×22/7×7=44, luas 22/7×49=154. Gunakan π=22/7 bila r kelipatan 7.']
      ]
    },
    indo: {
      judul: 'Ide pokok, pantun, kata baku, laporan pengamatan & teks argumentatif',
      cp: 'Fase C: Mampu menganalisis ide pokok & pendukung pada teks informatif & narasi, membedakan denotatif/konotatif/kiasan, menulis laporan pengamatan sebab-akibat & teks argumentatif dengan kaidah baku.',
      poin: [
        'Ide pokok ada di awal (deduktif), akhir (induktif), atau awal-akhir.',
        'Pantun 4 baris: 1-2 sampiran, 3-4 isi, rima a-b-a-b, 8-12 suku kata.',
        'Kata baku: risiko (bukan resiko), praktik, apotek, sistem, analisis, metode.',
        'Laporan: judul, tujuan, pengamatan, hasil, simpulan, saran.'
      ],
      aktivitas: 'Rangkum berita TV 5W1H, cari contoh kata tidak baku di baliho, tulis pantun tema sekolah.',
      materi: [
        ['Ide pokok', 'Baca paragraf, tanya: kalimat mana paling umum? Contoh: Pantai Parangtritis indah... Maka ide pokok: Keindahan Pantai...'],
        ['Pantun & puisi', 'Anak udang di tepi rawa (sampiran) / Pulang sekolah langsung belajar (isi). Bedakan pantun, syair, gurindam.'],
        ['Kata baku & kalimat efektif', 'Baku: aktivitas, konsistensi, frekuensi. Efektif: Subjek jelas, tidak boros kata.'],
        ['Menulis laporan & argumentasi', 'Sebab-akibat: Karena hujan asam → daun rusak. Argumen + bukti + contoh.']
      ]
    },
    ipa: {
      judul: 'IPAS Fase C: sistem organ, energi & listrik, keragaman budaya & peta',
      cp: 'Fase C: Memahami sistem organ & interaksinya, energi & perubahannya, rangkaian listrik, keanekaragaman hayati-budaya, peta & sejarah lokal, serta keterampilan inkuiri: mengamati, bertanya, merencanakan penyelidikan.',
      poin: [
        'Sistem peredaran darah: jantung memompa darah ke seluruh tubuh, paru tempat pertukaran O2-CO2.',
        'Fotosintesis: 6CO2+6H2O+ cahaya → C6H12O6+6O2 di klorofil daun.',
        'Listrik: rangkaian seri-paralel, hemat energi, sumber energi terbarukan.',
        'IPAS sosial: peta provinsi, keragaman suku & upaya pelestarian, kegiatan ekonomi daerah.'
      ],
      aktivitas: 'Buat rangkaian seri dengan baterai-kabel-lampu, petakan letak sekolah di Google Maps, wawancara profesi warga.',
      materi: [
        ['Sistem organ', 'Jantung 4 ruang, darah mengalir pembuluh. Paru: alveolus tempat O2 masuk. Hati penyaring racun.'],
        ['Energi & perubahan', 'Listrik→ cahaya+panas pada lampu. Gesek → panas. Energi tidak musnah, hanya berubah bentuk.'],
        ['Ekosistem & iklim', 'Rantai: padi→tikus→ular→elang. Pencemaran, deforestasi → perubahan iklim. Mitigasi: tanam pohon, hemat listrik.'],
        ['Peta & budaya', 'Peta: skala, legenda, arah mata angin. Suku, rumah adat, tarian, upaya pelestarian bahasa daerah.']
      ]
    },
    ips: {
      judul: 'Keluarga, profesi, uang & ASEAN — tetap ada meski di KurMer jadi IPAS',
      cp: 'Matpel ini di KurMer dilebur ke IPAS, tetapi untuk juri & kelengkapan Edu Ceria tetap dipertahankan sebagai sampingan dengan poin CP IPAS Fase C.',
      poin: ['Keluarga inti & besar, interaksi tetangga, pasar & uang.', 'Profesi sesuai bentang alam, peta provinsi, ASEAN.', 'Sejarah: proklamasi 1945, Sumpah Pemuda.'],
      aktivitas: 'Buat pohon keluarga, kunjungi pasar dan catat fungsi uang.',
      materi: [['Uang & pasar','Nilai tukar, fungsi uang sebagai alat tukar & satuan hitung.'],['Peta','Baca peta konvensional & digital, letak kabupaten/provinsi.']]
    },
    ppkn: {
      judul: 'Pancasila, Bhinneka, gotong royong, tata tertib',
      cp: 'Fase C: Memaknai Pancasila, sikap toleransi, gotong royong, musyawarah mufakat, hak-kewajiban di sekolah.',
      poin: ['5 sila & lambang, Bhinneka Tunggal Ika, UUD 1945 pasal anak.', 'Musyawarah, pemilu OSIS, aturan kelas.'],
      aktivitas: 'Simulasi musyawarah pemilihan ketua kelas.',
      materi: [['Pancasila','Sila 1 bintang Ketuhanan, 2 rantai Kemanusiaan, 3 beringin Persatuan, 4 banteng Kerakyatan, 5 padi kapas Keadilan.']]
    }
  },
  sd34: {
    mat: {
      judul: 'Bilangan s.d. 10.000, pecahan senilai, desimal & persen',
      cp: 'Fase B: Penjumlahan-pengurangan sampai 1.000, kali-bagi sampai 100, pecahan ± penyebut sama, desimal persepuluhan.',
      poin: ['Nilai tempat ribuan.', 'Pecahan 1/2 = 2/4 (senilai).', '0,5 = 1/2 = 50%.', 'KPK/FPB sederhana.'],
      aktivitas: 'Buat kue resep pakai takaran pecahan.',
      materi: [
        ['Nilai tempat', '4.352 = 4000+300+50+2.'],
        ['Pecahan senilai', 'Lipat kertas: 1/2 = 2/4 = 3/6.'],
        ['Desimal', '0,3 = 3/10, 0,75 = 75/100 = 3/4.']
      ]
    }
  }
};
/* Materi TK (PAUD) — sebelumnya tingkat TK jatuh ke materi generik.
   Isi disamakan dengan bank materi TK yang sudah dipakai layar belajar lama. */
window.MATERI_TK = {
  ber:{judul:'Berhitung — mengenal angka dan jumlah benda',
    cp:'PAUD: anak mengenal lambang bilangan, membilang benda, dan menyelesaikan masalah sederhana dengan benda konkret.',
    poin:['Membilang 1–10 sambil menunjuk benda.','Menghubungkan jumlah benda dengan lambangnya.','Menambah dan mengurangi dengan benda nyata.'],
    aktivitas:'Ajak anak menghitung sendok, mainan, atau anak tangga di rumah.',
    materi:[['Menghitung','Tunjuk gambar satu per satu sambil menyebut 1, 2, 3. Angka terakhir yang disebut adalah jumlahnya.'],['Menambah','Menambah berarti menggabungkan. 2 benda dan 1 benda digabung menjadi 3 benda.'],['Mengurang','Mengurang berarti mengambil. Ada 4 benda, diambil 1, sisanya 3 benda.']]},
  huruf:{judul:'Mengenal huruf — abjad, huruf awal, besar dan kecil',
    cp:'PAUD: anak mengenal huruf sebagai simbol bunyi, terutama huruf awal kata dan bentuk huruf besar-kecil.',
    poin:['Mengenal huruf A–Z.','Menemukan huruf awal nama benda.','Membedakan huruf besar dan kecil.'],
    aktivitas:'Tunjuk huruf pada kemasan makanan atau papan nama saat berjalan.',
    materi:[['Urutan huruf','A B C D E ... sampai Z. Nyanyikan lagu abjad bersama.'],['Huruf awal','Ucapkan nama benda pelan-pelan. Bunyi pertamanya adalah huruf awal. Ayam dimulai huruf A.'],['Huruf besar dan kecil','A besar punya adik a kecil. B dan b, C dan c. Bentuknya beda, namanya sama.']]},
  dunia:{judul:'Hewan dan alam — tempat hidup, suara, buah dan cuaca sederhana',
    cp:'PAUD: anak mengamati makhluk hidup dan lingkungan sekitar serta mengenal ciri dan tempat hidupnya.',
    poin:['Hewan di darat, air, dan udara.','Suara hewan yang dikenal.','Buah, matahari, dan hujan dalam kehidupan sehari-hari.'],
    aktivitas:'Lihat hewan atau buah sungguhan, lalu tanya anak namanya.',
    materi:[['Hewan di darat, air, udara','Kucing berjalan di darat, ikan berenang di air, burung terbang di udara.'],['Suara hewan','Kucing mengeong, anjing menggonggong, sapi melenguh, ayam berkokok.'],['Buah dan alam','Pisang kuning, apel merah. Matahari memberi cahaya, hujan memberi air.']]},
  warna:{judul:'Warna dan bentuk — mengenal warna dan bangun sederhana',
    cp:'PAUD: anak mengenal warna dan bentuk benda di sekitar melalui pengamatan dan permainan.',
    poin:['Mengenal warna utama dan campurannya.','Mengenal lingkaran, segitiga, persegi.','Mencari warna dan bentuk di sekitar rumah.'],
    aktivitas:'Main tebak warna dan bentuk benda di sekitar anak.',
    materi:[['Warna','Merah seperti apel, biru seperti langit, kuning seperti matahari, hijau seperti daun.'],['Bentuk','Lingkaran bulat tanpa sudut. Segitiga punya 3 sisi. Persegi punya 4 sisi sama panjang.'],['Cari di sekitar','Roda berbentuk lingkaran. Jendela biasanya persegi.']]},
  tubuh:{judul:'Mengenal tubuhku — pancaindra dan cara menjaga tubuh',
    cp:'PAUD: anak mengenal anggota tubuh, fungsi pancaindra, dan kebiasaan hidup bersih dan sehat.',
    poin:['Fungsi mata, telinga, hidung, lidah, dan kulit.','Nama anggota tubuh.','Kebiasaan sehat: sikat gigi, cuci tangan, istirahat.'],
    aktivitas:'Ajak anak menunjuk bagian tubuh sambil bernyanyi.',
    materi:[['Panca indra','Mata untuk melihat, telinga untuk mendengar, hidung untuk mencium.'],['Anggota badan','Mulut untuk makan, tangan untuk memegang, kaki untuk berjalan.'],['Jaga tubuhmu','Sikat gigi, cuci tangan, dan istirahat cukup supaya tubuh sehat.']]},
  ingtk:{judul:'Bahasa Inggris TK — hewan, warna, dan angka sederhana',
    cp:'PAUD: anak mengenal kosakata Bahasa Inggris sederhana secara lisan melalui lagu dan permainan.',
    poin:['Nama hewan dalam Bahasa Inggris.','Warna: red, blue, green, yellow.','Angka: one sampai five.'],
    aktivitas:'Ucapkan kata Inggris bersama-sama, ulangi tiga kali.',
    materi:[['Hewan','cat = kucing, dog = anjing, fish = ikan, bird = burung.'],['Warna','red = merah, blue = biru, green = hijau, yellow = kuning.'],['Angka','one = 1, two = 2, three = 3, four = 4, five = 5.']]},
  agtk:{judul:'Budi pekerti dan agama TK — berdoa, kata ajaib, dan berbagi',
    cp:'PAUD: anak dibiasakan berdoa, bersyukur, berkata sopan, berbagi, dan menghormati orang lain.',
    poin:['Berdoa sebelum belajar dan makan.','Kata ajaib: terima kasih, maaf, tolong.','Berbagi dan hormat kepada ayah, ibu, dan guru.'],
    aktivitas:'Biasakan kata ajaib dalam percakapan sehari-hari.',
    materi:[['Berdoa','Sebelum belajar dan makan kita berdoa sebagai rasa syukur.'],['Kata ajaib','Terima kasih saat dibantu, maaf saat salah, tolong saat meminta bantuan.'],['Berbagi dan hormat','Berbagi dengan teman itu baik. Hormati ayah, ibu, dan guru.']]}
};
window.getMateri = function(stgId, subId){
  // stgId: tk_a/tk_b/sd1..sd6, subId: mat/indo/ipa/... (atau mapel TK)
  if ((stgId||'').indexOf('tk') === 0) {
    if (window.MATERI_TK[subId]) return window.MATERI_TK[subId];
  }
  const fase = (+(stgId||'').replace('sd','')||1) <=2 ? 'sd1' : (+(stgId.replace('sd',''))<=4 ? 'sd34' : 'sd6');
  const faseData = (KURIKULUM[fase]||{});
  if (faseData[subId]) return faseData[subId];
  // fallback umum bila pelajaran lain (ips, ppkn...) belum detail
  return {
    judul: 'Materi sesuai CP Fase ' + fase.toUpperCase(),
    cp: 'Materi disesuaikan dengan CP Kurikulum Merdeka (Kepka BSKAP 046/H/KR/2025) untuk fase ini. Lihat dokumen resmi pada tautan sumber di layar materi.',
    poin: ['Baca CP pada Kepka BSKAP 046/H/KR/2025', 'Fokus: literasi, numerasi, karakter, dan kecakapan hidup'],
    aktivitas: 'Diskusikan bersama orang tua/guru sesuai topik.',
    materi: [['Pengenalan','Materi ringkas fase '+fase]]
  };
};
