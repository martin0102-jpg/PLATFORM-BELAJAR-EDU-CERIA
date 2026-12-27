/* Edu Ceria — Materi & Quiz Resmi Kurikulum Merdeka
   Dasar resmi (terverifikasi dari BKPDM Kemendikdasmen, 23 Juni 2026):
   - CP berlaku: Kepka BSKAP No. 046/H/KR/2025 (PAUD, Dikdas, Dikmen)
   - Diubah terbatas hanya Agama & Budi Pekerti: Kepka BKPDM No. 020/2026
   Elemen CP 046 (SD): Mat(Bilangan,Aljabar,Pengukuran,Geometri,Data&Peluang);
   Indo(Menyimak,Membaca-Memirsa,Berbicara-Mempresentasikan,Menulis);
   IPAS(Pemahaman IPAS,Keterampilan Proses); Pancasila(Pancasila,UUD 1945,Bhinneka,NKRI);
   PJOK(Terampil Bergerak,Belajar melalui Gerak,Bergaya Hidup Aktif,Memilih Hidup Sehat);
   Inggris(Menyimak-Beribicara,Membaca-Memirsa,Menulis-Mempresentasikan).
   Materi di bawah ini RINGKASAN untuk anak dari CP resmi tsb (bukan salinan verbatim).
   Format kompatibel dgn materi-quiz.js & generator quiz app.js (MC/TXT bila ada).
*/
(function(){
"use strict";

var CP_REF = "Sumber resmi: Kepka BSKAP 046/H/KR/2025 tentang Capaian Pembelajaran; CP Agama & Budi Pekerti diubah Kepka BKPDM 020/2026 (BKPDM Kemendikdasmen). Ringkasan disederhanakan untuk anak SD — dokumen resmi lengkap di Ruang GTK / kurikulum.kemendikdasmen.go.id.";
var SUMBER_LINK = [
 ["Dokumen resmi CP Kepka BSKAP 046/H/KR/2025 (PDF Kemendikdasmen)","https://kurikulum.kemendikdasmen.go.id/file/Salinan%20Kepka%20BKPDM%20No.%20020%20Tahun%202026%20tentang%20Perubahan%20atas%20Keputusan%20Kepala%20BSKAP%20Kemendikdasmen%20No.%20046_H_KR_2025.pdf"],
 ["Ruang GTK — CP dan ATP per fase/mapel","https://guru.kemendikdasmen.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/"],
 ["SIBI — Buku teks Kurikulum Merdeka resmi (PDF)","https://buku.kemendikdasmen.go.id/katalog"],
 ["BKPDM Kemendikdasmen — siaran pers CP baru 020/2026","https://bkpdm.kemendikdasmen.go.id/publikasi/capaian-pembelajaran-baru-telah-terbit-yang-berubah-hanya-mata-pelajaran-agama-dan-budi-pekerti"]
];

function M(judul,cp,poin,aktivitas,materi){return{judul:judul,cp:cp,poin:poin,aktivitas:aktivitas,materi:materi};}

var MATERI = {
/* ============ FASE A (Kelas 1-2) ============ */
sd1:{
mat:M("Matematika Fase A — Bilangan, bangun datar & data sederhana",
 "Elemen Bilangan: mengenal bilangan cacah sampai 100, mengurutkan, nilai tempat puluhan-satuan, tambah-kurang sampai 20; Geometri: bangun datar & ruang sederhana; Pengukuran: panjang satuan sederhana; Data: data sederhana.",
 ["Membilang dan menulis angka 1 sampai 100.",
  "Nilai tempat: 24 = 2 puluhan + 4 satuan.",
  "Membandingkan bilangan dengan tanda <, >, =.",
  "Penjumlahan dan pengurangan sampai 20 dengan gambar/benda.",
  "Mengenal lingkaran, persegi, segitiga."],
 "Hitung sendok dan gelas di rumah, lalu bandingkan mana yang lebih banyak.",
 [["Bilangan 1 sampai 20", "Ayo belajar berhitung dari 1 sampai 20! Setiap angka menunjukkan banyaknya benda. Angka 1 berarti satu benda, angka 2 berarti dua benda, dan seterusnya. Untuk mengingat urutan angka, kita bisa berhitung sambil menunjuk benda satu per satu: 1, 2, 3, 4, 5..."],
  ["Nilai tempat puluhan", "Bilangan dua angka punya dua tempat: puluhan (di depan) dan satuan (di belakang). Contoh: angka 24 dibaca 'dua puluh empat'. Artinya ada 2 puluhan (yaitu 20) dan 4 satuan. Kita bisa membayangkannya dengan stik es krim: 1 ikat berisi 10 stik. Angka 24 berarti 2 ikat stik dan 4 stik lepas."],
  ["Tanda banding", "Untuk membandingkan dua bilangan, bayangkan mulut buaya yang selalu terbuka ke bilangan yang lebih besar karena mulutnya lapar. Tanda > dibaca 'lebih dari', tanda < dibaca 'kurang dari', dan tanda = artinya 'sama dengan' atau sama banyak."],
  ["Tambah dan kurang", "Penjumlahan (tambah) artinya menggabungkan dua kelompok benda menjadi satu. Pengurangan (kurang) artinya mengambil sebagian benda dari kelompok. Keduanya paling mudah dibayangkan dengan benda nyata seperti permen, kelereng, atau buku di mejamu."],
  ["Bangun datar", "Bangun datar adalah bentuk datar (tidak punya tebal) yang sisinya berupa garis. Lingkaran sisinya melengkung dan tidak punya sudut. Persegi punya 4 sisi yang sama panjang dan 4 sudut. Segitiga punya 3 sisi dan 3 sudut. Coba cari bentuk-bentuk ini di sekitarmu: jam dinding biasanya berbentuk lingkaran, ubin persegi, dan papan segitiga."]]),
indo:M("Bahasa Indonesia Fase A — Abjad, suku kata & cerita pendek",
 "Elemen Menyimak-Membaca-Memirsa: mengenal huruf A-Z, merangkai suku kata, membaca teks 1-3 kalimat; Berbicara: menceritakan kembali; Menulis: kata dan kalimat sederhana.",
 ["Mengenal huruf besar dan kecil A sampai Z.",
  "Merangkai suku kata: ba-bi-bu-be-bo.",
  "Membaca kata sederhana dari gambar.",
  "Memahami isi cerita pendek 1 sampai 3 kalimat."],
 "Baca buku bergambar bersama orang tua, tunjuk huruf awal setiap kata.",
 [["Abjad", "Ada 26 huruf dalam abjad Indonesia: A sampai Z. Setiap huruf punya bentuk besar dan kecil. Huruf besar dipakai di awal kalimat dan untuk nama orang/tempat. Huruf kecil dipakai di tempat lain. Mengingat abjad paling mudah dengan menyanyikan lagu abjad berulang-ulang."],
  ["Suku kata", "Satu kata dapat dipecah menjadi beberapa bunyi kecil yang disebut suku kata. Cara membacanya: ucapkan dengan tepuk tangan setiap suku kata. Contoh: 'ba-ju' ada 2 suku kata, 'su-su' 2 suku kata, 'se-pe-da' 3 suku kata. Memecah kata menjadi suku kata membuat membaca jauh lebih mudah."],
  ["Kata dari gambar", "Setiap gambar punya nama. Untuk menyebutkan namanya, sebutkan benda pada gambar dengan keras, lalu perhatikan bunyi pertamanya. Bunyi pertama itulah huruf awal kata tersebut. Contoh: gambar kucing, katanya 'kucing', huruf awalnya 'k'."],
  ["Cerita pendek", "Cerita pendek terdiri dari beberapa kalimat yang saling berhubungan. Untuk memahaminya, baca kalimat demi kalimat, lalu cari jawaban atas pertanyaan: siapa tokohnya, ada berapa benda, dan bagaimana keadaannya. Bacaan yang baik selalu menjawab pertanyaan-pertanyaan itu."]]),
ipa:M("IPAS Fase A — Tubuhku, pancaindra & makhluk hidup",
 "Elemen Pemahaman IPAS Fase A: indra dan tubuh, makhluk hidup di sekitar, benda dan wujud sederhana, keluargaku; Keterampilan proses: mengamati dan bertanya dengan arahan guru.",
 ["Lima pancaindra: mata, telinga, hidung, lidah, kulit.",
  "Fungsi setiap indra dalam kehidupan sehari-hari.",
  "Mengamati hewan dan tumbuhan di lingkungan sekitar.",
  "Merawat tanaman dan hewan peliharaan."],
 "Ajak anak mengamati daun dan serangga di taman, sebutkan ciri-cirinya.",
 [["Pancaindra", "Tubuh kita punya lima alat indra (pancaindra) yang bekerja sama dengan otak. Mata untuk melihat, telinga untuk mendengar, hidung untuk mencium bau, lidah untuk merasakan rasa, dan kulit untuk meraba. Tanpa indra-indra ini otak tidak akan tahu apa yang terjadi di sekitarmu."],
  ["Makhluk hidup", "Makhluk hidup adalah semua yang bernapas, tumbuh, makan/minum, dan bisa bergerak atau berkembang biak. Manusia, hewan, dan tumbuhan termasuk makhluk hidup. Meja, buku, dan batu adalah benda mati karena tidak menunjukkan ciri-ciri kehidupan itu."],
  ["Bagian tumbuhan", "Tumbuhan punya bagian-bagian dengan tugas berbeda. Akar berada di dalam tanah untuk menyerap air. Batang menegakkan tumbuhan. Daun adalah dapur tumbuhan tempat membuat makanan. Bunga membantu tumbuhan berkembang biak menjadi buah dan biji."]]),
ips:M("IPAS (sosial) Fase A — Keluargaku & lingkungan rumah",
 "Bagian IPAS Fase A: keluarga inti, tetangga, pekerjaan di lingkungan sekitar, denah sederhana rumah dan sekolah.",
 ["Anggota keluarga inti: ayah, ibu, kakak, adik.",
  "Tetangga adalah orang yang tinggal di dekat rumah kita.",
  "Pekerjaan orang-orang di sekitar kita.",
  "Denah sederhana rumahku."],
 "Gambar denah kamarmu, tandai tempat tidur dan meja belajarnya.",
 [["Keluarga inti", "Keluarga inti adalah anggota keluarga yang tinggal serumah setiap hari: ayah, ibu, dan anak-anaknya (kakak dan adik). Kakek, nenek, paman, dan bibi termasuk keluarga besar karena tidak selalu serumah. Di rumah, setiap anggota punya peran dan saling menyayangi."],
  ["Tetangga", "Tetangga adalah orang yang tinggal di rumah dekat rumah kita. Kita perlu bersikap baik kepada tetangga: menyapa saat bertemu, menolong saat mereka kesusahan, dan tidak membuat berisik. Tetangga yang rukun membuat lingkungan aman dan nyaman."],
  ["Denah", "Denah adalah gambar sederhana suatu ruangan atau tempat dilihat dari atas. Pada denah, setiap kotak melambangkan satu ruangan, misalnya kamar tidur, dapur, atau ruang tamu. Dengan denah orang bisa tahu letak setiap ruangan tanpa harus masuk ke dalamnya."]]),
ppkn:M("Pendidikan Pancasila Fase A — Pancasila & aturan sehari-hari",
 "Elemen Pancasila: mengenal sila dan lambangnya; UUD 1945 secara sederhana; Bhinneka Tunggal Ika; NKRI. Fase A difokuskan pada Pancasila, aturan di rumah/sekolah, dan gotong royong.",
 ["Pancasila terdiri dari 5 sila.",
  "Lambang sila 1 sampai 5.",
  "Aturan di rumah dan di sekolah.",
  "Sikap jujur, disiplin, dan tolong-menolong."],
 "Simulasi antre pengambilan buku dan membersihkan kelas bersama-sama.",
 [["Pancasila", "Pancasila adalah dasar negara sekaligus pedoman hidup berbangsa. Bukan sekadar hafalan, kelima sila harus diterapkan: sila 1 menjaga kerukunan beragama, sila 2 menghormati sesama manusia, sila 3 menjaga persatuan, sila 4 bermusyawarah, sila 5 berlaku adil kepada semua orang. Nilai-nilai ini menjadi sumber hukum dan perilaku bangsa Indonesia."],
  ["Aturan", "Aturan adalah ketentuan yang harus ditaati agar semua berjalan tertib. Di rumah ada aturan buang sampah di tempatnya dan tidak berisik saat belajar. Di sekolah ada aturan datang tepat waktu dan memakai seragam rapi. Anak yang mematuhi aturan disebut disiplin."],
  ["Gotong royong", "Gotong royong artinya bekerja bersama-sama secara sukarela. Membersihkan kelas atau halaman bersama membuat pekerjaan cepat selesai dan ringan. Gotong royong mencerminkan sila ketiga Pancasila, yaitu Persatuan Indonesia."]]),
ing:M("Bahasa Inggris Fase A — Sapaan & kosakata sehari-hari",
 "Elemen Menyimak-Beribicara: sapaan dan kosakata keluarga/benda/warna/angka; Membaca-Memirsa: kata sederhana; Menulis-Mempresentasikan: menulis kata.",
 ["Sapaan: Hello, Good morning, Thank you.",
  "Keluarga: mother, father, brother, sister.",
  "Warna-warna dan angka 1 sampai 10.",
  "Nama benda di kelas: book, pencil, bag."],
 "Main tebak kata bahasa Inggris dari benda nyata di rumah.",
 [["Sapaan", "Sapaan (greeting) adalah kata yang diucapkan saat bertemu orang. 'Hello' dipakai kapan saja saat menyapa. 'Good morning' untuk pagi hari, 'Good afternoon' siang, 'Good evening' sore/malam. 'Thank you' artinya terima kasih, dan 'Goodbye' artinya selamat tinggal."],
  ["Keluarga", "Anggota keluarga dalam bahasa Inggris: mother (ibu), father (ayah), brother (saudara laki-laki), sister (saudara perempuan), baby (bayi), grandmother (nenek), grandfather (kakek). Kata 'my' artinya 'punya saya', misalnya 'my mother' artinya 'ibuku'."],
  ["Warna dan angka", "Warna dalam bahasa Inggris: red (merah), blue (biru), green (hijau), yellow (kuning), orange (oranye), purple (ungu). Angka 1 sampai 10: one, two, three, four, five, six, seven, eight, nine, ten. Berlatih menyebut warna benda dan menghitung benda dalam bahasa Inggris membuat kosakatamu cepat bertambah."],
  ["Benda kelas", "Benda-benda di kelas dalam bahasa Inggris: book (buku), pencil (pensil), bag (tas), chair (kursi), table (meja), ruler (penggaris), eraser (penghapus). Saat guru menyebut nama benda bahasa Inggris, cepat ambil benda itu — cara belajar sambil bermain yang seru!"]]),
seni:M("Seni Budaya Fase A — Warna, gambar & lagu anak",
 "Elemen Seni Rupa: mengenal warna dan menggambar; Seni Musik: lagu anak dan alat ritmis; Seni Tari: gerak sederhana meniru.",
 ["Warna primer: merah, kuning, biru.",
  "Menggambar benda-benda sederhana.",
  "Bernyanyi lagu anak dengan gembira.",
  "Gerak tari meniru hewan dan tumbuhan."],
 "Mewarnai gambar buah, lalu bernyanyi 'Naik Delman' bersama.",
 [["Warna primer", "Warna primer ada tiga: merah, kuning, dan biru. Warna-warna lain dibuat dengan mencampur warna primer. Merah dicampur kuning menjadi oranye, kuning dicampur biru menjadi hijau, dan biru dicampur merah menjadi ungu. Warna hasil campuran disebut warna sekunder."],
  ["Menggambar", "Menggambar dimulai dari bentuk-bentuk dasar. Gambar garis lurus untuk dinding, segitiga untuk atap, dan persegi untuk pintu. Setelah kerangkanya jadi, tambahkan detail seperti jendela, matahari, dan pohon. Jangan takut salah — coretan dapat dihapus atau diubah menjadi bagian gambar lain."],
  ["Musik", "Musik dibuat dari bunyi yang teratur. Alat musik dibagi menurut cara memainkannya: alat pukul (drum, tamborin) dipukul, alat tiup (seruling) ditiup, dan alat petik (gitar) dipetik. Bertepuk tangan mengikuti irama lagu juga termasuk bermusik."]]),
pjok:M("PJOK Fase A — Gerak dasar & hidup bersih",
 "Elemen Terampil Bergerak & Belajar melalui Gerak: berjalan, berlari, melompat; Bergaya Hidup Aktif; Memilih Hidup yang Menyehatkan: kebersihan diri.",
 ["Berjalan, berlari, melompat, dan melempar.",
  "Pemanasan sebelum berolahraga.",
  "Mencuci tangan memakai sabun.",
  "Makan makanan sehat dan cukup istirahat."],
 "Bermain engklek dan lompat tali di halaman rumah.",
 [["Gerak dasar", "Gerak dasar dibagi dua. Gerak lokomotor membuat badan berpindah tempat: berjalan, berlari, melompat. Gerak non-lokomotor dilakukan di tempat: membungkuk, memutar badan, mengayunkan lengan. Menguasai gerak dasar membuat tubuh kuat dan seimbang."],
  ["Kebersihan", "Kebersihan diri mencegah penyakit. Cuci tangan dengan air dan sabun — sabun membunuh kuman yang tidak terlihat. Sikat gigi dua kali sehari, mandi setiap hari, dan potong kuku secara teratur. Tangan yang bersih membuat makanan yang masuk ke tubuh juga bersih."],
  ["Pemanasan", "Sebelum berolahraga tubuh harus disiapkan dulu dengan pemanasan. Peregangan otot perlahan membuat otot lentur dan jantung terlatih, sehingga risiko cedera berkurang. Setelah selesai berolahraga lakukan pendinginan untuk mengembalikan denyut jantung ke normal."]]),
agama:M("Agama dan Budi Pekerti Fase A — Berdoa & akhlak baik",
 "CP 020/2026 Fase A: berdoa dan bersyukur, akhlak terpuji, menghormati orang tua dan guru, hidup rukun dengan teman.",
 ["Berdoa sebelum dan sesudah belajar/makan.",
  "Bersyukur atas nikmat Tuhan.",
  "Patuh dan hormat kepada orang tua dan guru.",
  "Berbagi dan menolong teman."],
 "Ajarkan doa harian singkat sebelum tidur setiap malam.",
 [["Berdoa", "Berdoa adalah cara kita berbicara dan bersyukur kepada Tuhan Yang Maha Esa. Kita berdoa sebelum makan, sebelum belajar, dan sebelum tidur. Dalam doa kita mengucapkan terima kasih atas nikmat dan memohon pertolongan serta keselamatan."],
  ["Akhlak baik", "Akhlak baik (akhlak terpuji) adalah perbuatan yang benar dan menyenangkan. Contohnya jujur (mengatakan yang sebenarnya), sopan, berbagi, dan menolong teman. Anak yang berakhlak baik disukai teman dan guru."],
  ["Hormat", "Hormat berarti menghargai orang yang lebih tua dan berjasa. Kepada orang tua dan guru kita berkata lembut, mendengarkan nasihat, dan membantu pekerjaan mereka. Menghormati orang tua adalah perintah Tuhan dan tuntunan sila pertama Pancasila."]])
},
/* ============ FASE B (Kelas 3-4) ============ */
sd34:{
mat:M("Matematika Fase B — Bilangan sampai 10.000, pecahan & data",
 "Elemen Bilangan: cacah sampai 10.000, tambah-kurang sampai 1.000, kali-bagi sampai 100, kelipatan/faktor, pecahan senilai, desimal dan persen; Aljabar: pola; Pengukuran: satuan baku dan luas sederhana; Geometri: ciri bangun datar; Data: piktogram dan diagram batang.",
 ["Membaca, menulis, membandingkan bilangan sampai 10.000.",
  "Penjumlahan dan pengurangan sampai 1.000.",
  "Perkalian dan pembagian sampai 100.",
  "Pecahan senilai, desimal, dan persen: 0,5 = 1/2 = 50%.",
  "Menyajikan data dalam piktogram/diagram batang."],
 "Buat kue kecil sendiri: takaran 1/2 gelas dan 1/4 sendok teh.",
 [["Nilai tempat", "Bilangan sampai jutaan dibaca dan diuraikan menurut tempatnya: satuan, puluhan, ratusan, ribuan, puluhan ribu, ratusan ribu, jutaan. Bilangan 847.392 terurai menjadi 800.000 + 40.000 + 7.000 + 300 + 90 + 2. Memahami nilai tempat memudahkan membandingkan bilangan besar: bandingkan dari tempat tertinggi lebih dulu."],
  ["Kali dan bagi", "Perkalian adalah penjumlahan berulang: 7 x 8 artinya 8 dijumlahkan sebanyak 7 kali. Pembagian adalah membagi suatu bilangan ke dalam kelompok-kelompok yang sama banyak. Perkalian dan pembagian saling berkebalikan: jika 7 x 8 = 56, maka 56 dibagi 7 hasilnya 8."],
  ["Pecahan senilai", "Pecahan senilai adalah pecahan-pecahan yang nilainya sama walaupun angka pembilang dan penyebutnya berbeda. Contoh: 1/2 = 2/4 = 3/6. Pecahan baru diperoleh dengan mengalikan (atau membagi) pembilang dan penyebut dengan angka yang sama. Bayangkan satu pizza dipotong menjadi 2 bagian atau 4 bagian — setengah pizza tetap sama banyaknya."],
  ["Desimal dan persen", "Desimal adalah pecahan dengan penyebut 10, 100, 1000, ditulis dengan koma (0,5 berarti 5/10). Persen berarti 'per seratus' dan ditulis dengan %: 50% artinya 50 dari 100. Hubungannya: 0,5 = 1/2 = 50%, 0,25 = 1/4 = 25%, 0,75 = 3/4 = 75%. Tanda koma pada desimal di Indonesia memakai koma, bukan titik."],
  ["Diagram batang", "Diagram batang menyajikan data dengan batang-batang tegak atau mendatar yang tingginya sebanding dengan banyaknya data. Untuk membacanya: cari judul dan satuan, lihat label di bawah setiap batang, lalu bandingkan tinggi batang. Batang tertinggi menunjukkan data terbesar, batang terendah menunjukkan data terkecil."]]),
indo:M("Bahasa Indonesia Fase B — Ide pokok & membaca fasih",
 "Elemen Menyimak: ide pokok teks; Membaca-Memirsa: membaca fasih, ide pokok/pendukung/pesan; Berbicara: menyampaikan pendapat; Menulis: teks sederhana dengan kosakata baru.",
 ["Menemukan ide pokok dalam paragraf.",
  "Membaca dengan lafal dan intonasi yang tepat.",
  "Menceritakan kembali isi teks dengan bahasa sendiri.",
  "Mengenal sinonim dan antonim sederhana."],
 "Baca satu paragraf berita anak, tulis ide pokoknya dalam satu kalimat.",
 [["Ide pokok", "Pada jenjang ini kita menemukan ide pokok pada teks informatif dan narasi yang lebih panjang. Ide pokok bisa berada di awal paragraf (deduktif), di akhir paragraf (induktif), atau di awal dan akhir sekaligus. Kalimat pendukung memberikan rincian, contoh, dan alasan bagi ide pokok tersebut."],
  ["Membaca fasih", "Membaca fasih artinya membaca lancar tanpa masih mengeja, dengan lafal yang jelas dan intonasi yang sesuai isi kalimat. Tanda koma (,) menandakan jeda sebentar, tanda titik (.) menandakan berhenti di akhir kalimat, dan tanda tanya (?) diakhiri intonasi bertanya. Membaca fasih membuat pendengar mudah memahami isi bacaan."],
  ["Sinonim-antonim", "Sinonim adalah kata yang maknanya mirip atau sama: pintar bersinonim dengan pandai, cantik dengan indah. Antonim adalah lawan kata: besar lawannya kecil, rajin lawannya malas, panas lawannya dingin. Memperkaya kosakata sinonim dan antonim membuat tulisan dan ceritamu lebih beragam dan menarik."]]),
ipa:M("IPAS Fase B — Makhluk hidup, wujud zat, energi & peta daerah",
 "Elemen Pemahaman IPAS Fase B: ciri makhluk hidup, wujud zat dan perubahannya, energi, listrik dan magnet, gaya, cuaca dan musim, peta kota/kabupaten/provinsi, keragaman budaya, mata uang. Keterampilan Proses dilakukan dengan panduan guru.",
 ["Ciri dan siklus hidup makhluk hidup.",
  "Wujud benda: padat, cair, gas, dan perubahannya.",
  "Energi panas, cahaya, listrik, dan magnet.",
  "Cuaca, musim, dan cara membaca peta sederhana."],
 "Buat peta sederhana dari rumah ke sekolah, tandai arah mata anginnya.",
 [["Siklus hidup", "Setiap makhluk hidup mengalami perubahan bentuk dari lahir sampai dewasa yang disebut siklus hidup. Kupu-kupu: telur menetas menjadi larva (ulat), berubah menjadi pupa (kepompong), lalu keluar sebagai kupu-kupu dewasa. Ayam: telur dierami menjadi anak ayam lalu dewasa. Manusia: bayi, anak, remaja, dewasa, lanjut usia. Pola ini berulang terus-menerus percaturang (turun-temurun)."],
  ["Perubahan wujud zat", "Benda memiliki tiga wujud: padat, cair, dan gas. Wujud dapat berubah karena pengaruh panas atau dingin. Air membeku menjadi es saat dibekukan, air menguap menjadi uap saat dipanaskan, es mencair menjadi air saat memanas, dan uap mengembun menjadi titik-titik air di permukaan dingin. Perubahan bentuk ini disebut perubahan wujud zat."],
  ["Energi", "Energi adalah kemampuan untuk melakukan kerja atau menghasilkan perubahan. Bentuk energi antara lain panas, cahaya, listrik, bunyi, gerak, dan magnet. Energi tidak pernah hilang, tetapi berubah bentuk: lampu mengubah listrik menjadi cahaya dan panas, kipas mengubah listrik menjadi gerak udara. Magnet menarik benda-benda dari besi dan baja."],
  ["Peta", "Peta adalah gambar permukaan bumi yang dibuat lebih kecil dengan perbandingan (skala). Komponen peta yang penting: judul (isi peta), legenda (keterangan simbol), skala, dan penunjuk arah mata angin. Arah mata angin: Utara (U) biasanya di atas, Selatan (S) di bawah, Timur (T) kanan, Barat (B) kiri. Dengan peta kita tahu letak suatu tempat."]]),
ips:M("IPAS (sosial) Fase B — Lingkungan, profesi & uang",
 "Bagian sosial IPAS Fase B: lingkungan tempat tinggal, profesi sesuai bentang alam, uang dan kebutuhan, keragaman budaya daerah.",
 ["Lingkungan tempat tinggal dan denahnya.",
  "Berbagai pekerjaan/profesi di sekitar.",
  "Uang sebagai alat tukar dan cara memakainya.",
  "Pakaian dan rumah adat daerahku."],
 "Wawancarai pedagang di pasar: apa saja yang dijual di sana?",
 [["Profesi dan alam", "Pekerjaan seseorang umumnya sesuai dengan keadaan alam tempat tinggalnya. Di dataran rendah yang subur orang menjadi petani, di laut menjadi nelayan, di hutan menjadi pengrajin atau pemanen hasil hutan. Memahami hubungan profesi dan alam membantu kita menghargai pekerjaan semua orang."],
  ["Uang", "Uang adalah alat tukar yang diterima untuk membeli barang dan jasa. Sebelum ada uang, orang menukar barang dengan barang (barter), tetapi cara itu sulit karena harus menemukan orang yang mau menukar tepat barang yang kita butuhkan. Uang juga berfungsi sebagai satuan hitung sehingga harga barang dapat dibandingkan."]]),
ppkn:M("Pendidikan Pancasila Fase B — Sila, UUD 1945 & hak-kewajiban",
 "Elemen Pancasila: makna sila dalam kehidupan; UUD 1945 sebagai hukum dasar; Bhinneka Tunggal Ika; NKRI. Fase B menekankan hak-kewajiban dan musyawarah.",
 ["Makna tiap sila Pancasila.",
  "UUD 1945 adalah hukum dasar negara.",
  "Hak dan kewajiban anak di rumah dan sekolah.",
  "Musyawarah untuk mengambil keputusan bersama."],
 "Musyawarah memilih ketua kelas dengan pemungutan suara.",
 [["Sila Pancasila", "Setiap sila Pancasila punya makna dan lambang. Sila 1 (bintang): bangsa Indonesia percaya kepada Tuhan Yang Maha Esa. Sila 2 (rantai): menjunjung kemanusiaan yang adil dan beradab. Sila 3 (pohon beringin): persatuan Indonesia. Sila 4 (kepala banteng): kerakyatan dan musyawarah. Sila 5 (padi dan kapas): keadilan sosial bagi seluruh rakyat."],
  ["UUD 1945", "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945 (UUD 1945) adalah hukum dasar dan konstitusi tertulis negara kita. UUD 1945 mengatur cara negara berjalan, hak warga negara, dan bentuk pemerintahan. Karena kedudukannya tertinggi, semua aturan di bawahnya tidak boleh bertentangan dengan UUD 1945."],
  ["Hak dan kewajiban", "Hak adalah sesuatu yang kita terima (contoh: hak belajar, hak bermain, hak mendapat kasih sayang). Kewajiban adalah sesuatu yang harus kita lakukan (contoh: belajar dengan rajin, membantu orang tua, menjaga kebersihan). Keduanya selalu berjalan beriringan: hak tanpa kewajiban akan menimbulkan masalah."]]),
ing:M("Bahasa Inggris Fase B — Kalimat tentang kehidupan sehari-hari",
 "Elemen Menyimak-Beribicara dan Membaca-Memirsa: kosakata tema sehari-hari, kalimat sederhana dengan to be, a/an, dan kata jamak; Menulis.",
 ["Kata kerja bantu: am, is, are.",
  "Kata sandang: a book, an apple.",
  "Kata jamak: book menjadi books.",
  "Kosakata sekolah, keluarga, dan hewan."],
 "Buat kalimat 'I am a student. She is my friend.' untuk temanmu.",
 [["To be", "Kata kerja bantu (to be) dalam bahasa Inggris: am, is, are. 'I am' untuk saya, 'she/he is' untuk dia perempuan/laki-laki dan benda tunggal lainnya, 'they/we/you are' untuk mereka/kami/kamu. Contoh: 'I am a student' (saya seorang siswa), 'She is my sister' (dia saudara perempuanku)."],
  ["A dan an", "Kata sandang 'a' dan 'an' sama-sama berarti 'sebuah' sebelum kata benda tunggal. 'An' dipakai jika kata benda diawali bunyi huruf vokal (a, i, u, e, o): an apple, an egg, an umbrella. 'A' dipakai untuk bunyi konsonan: a book, a pencil, a bag. Perhatikan bunyinya, bukan hanya tulisannya."],
  ["Kata jamak", "Kata jamak (plural) menunjukkan lebih dari satu. Umumnya ditambah -s di akhir kata: book menjadi books, cat menjadi cats. Jika kata berakhiran huruf y didahului huruf konsonan, huruf y berubah menjadi ies: baby menjadi babies. Jika berakhiran s, sh, ch, x, tambahkan -es: box menjadi boxes."]]),
seni:M("Seni Budaya Fase B — Campur warna, tari & lagu daerah",
 "Elemen Seni Rupa: warna sekunder dan gambar dekoratif; Seni Tari: tari daerah; Seni Musik: tangga nada dan lagu wajib.",
 ["Warna sekunder dari warna primer.",
  "Gambar dekoratif dan pola batik sederhana.",
  "Tari daerah seperti Saman dan pengantar Kecak.",
  "Lagu wajib nasional dan tangga nada."],
 "Campur cat merah dan kuning, lalu lukis batik di kertas.",
 [["Warna sekunder", "Warna sekunder dibuat dari dua warna primer. Merah + kuning = oranye. Kuning + biru = hijau. Biru + merah = ungu. Dengan mencampur warna primer secara berbeda-beda kita dapat menghasilkan banyak sekali warna baru untuk lukisan atau gambar."],
  ["Tari daerah", "Setiap daerah di Indonesia punya tari tradisional dengan gerak, kostum, dan iringan musik yang khas. Tari Saman dari Aceh ditarikan duduk berkelompok dengan tepukan yang kompak. Tari Kecak dari Bali diiringi suara 'cak' berulang oleh banyak penari. Tari daerah adalah warisan budaya yang harus kita pelajari dan lestarikan."],
  ["Tangga nada", "Tangga nada adalah urutan nada dari rendah ke tinggi. Tangga nada mayor Indonesia: do, re, mi, fa, sol, la, si, do (delapan nada). Solfege ini membantu menyanyikan lagu dengan nada yang tepat dan membaca notasi lagu. Lagu kebangsaan Indonesia adalah 'Indonesia Raya' karya Wage Rudolf Supratman."]]),
pjok:M("PJOK Fase B — Permainan bola, senam & gizi seimbang",
 "Elemen Terampil Bergerak: permainan bola sederhana, senam lantai; Bergaya Hidup Aktif: kebugaran; Memilih Hidup yang Menyehatkan: gizi seimbang (isi piringku).",
 ["Permainan bola besar dan kecil sederhana.",
  "Senam lantai: guling depan di matras.",
  "Kebugaran melalui lari dan lompat.",
  "Isi piringku: karbohidrat, protein, sayur-buah."],
 "Latihan mengoper bola dengan teman, lalu lakukan pendinginan.",
 [["Olahraga bola", "Permainan bola dibagi menjadi bola besar dan bola kecil. Bola besar: sepak bola (11 pemain satu tim di lapangan), basket (5), voli (6). Bola kecil: bulu tangkis dimainkan dengan raket dan kok, kasti dimainkan dengan bola kecil dan pemukul. Setiap permainan punya aturan, alat, dan jumlah pemain yang berbeda."],
  ["Senam lantai", "Senam lantai adalah gerakan senam yang dilakukan di atas matras tanpa alat. Contoh gerakannya: guling depan, guling belakang, dan kayang. Senam lantai melatih kelenturan, keseimbangan, dan keberanian. Selalu lakukan pemanasan dan pendinginan, serta gunakan matras agar aman."],
  ["Gizi seimbang", "Makanan sehat mengandung zat gizi seimbang: karbohidrat (nasi, jagung) sebagai sumber energi, protein (ikan, telur, daging, tahu-tempe) sebagai pembangun tubuh, vitamin dan mineral dari sayur dan buah untuk menjaga daya tahan. Isi piringku: separuh sayur dan buah, separuh karbohidrat dan protein, serta cukup air putih."]]),
agama:M("Agama dan Budi Pekerti Fase B — Teladan, toleransi & ibadah",
 "CP 020/2026 Fase B: kisah teladan, akhlak mulia (jujur, sabar, peduli), toleransi antarumat beragama, ibadah dan doa harian.",
 ["Kisah teladan orang-orang saleh.",
  "Akhlak mulia: jujur, sabar, peduli.",
  "Toleransi terhadap teman yang berbeda agama.",
  "Ibadah rutin sesuai ajaran masing-masing."],
 "Ceritakan satu kisah teladan, lalu tanyakan sifat baik tokohnya.",
 [["Teladan", "Teladan adalah contoh perbuatan baik yang patut ditiru. Nabi Muhammad SAW adalah teladan utama umat Islam: beliau jujur (al-Amin, dapat dipercaya), sabar, penyayang, dan pemaaf. Dalam keseharian kita meneladani sifat-sifat baik tokoh saleh agar menjadi pribadi yang terpuji."],
  ["Toleransi", "Toleransi berarti menghargai dan menghormati perbedaan, terutama perbedaan agama dan keyakinan. Teman yang berbeda agama berhak menjalankan ibadahnya dengan tenang; kita tidak mengganggu dan bahkan ikut menjaga keamanan ibadah mereka. Toleransi menjaga kerukunan dan persatuan."],
  ["Ibadah", "Ibadah adalah bentuk pengabdian manusia kepada Tuhan sesuai ajaran agamanya, seperti salat, puasa, persembahyangan, atau kebaktian. Melakukan ibadah secara rutin menunjukkan ketaatan dan kedisiplinan. Ibadah juga melatih kita bersyukur atas nikmat Tuhan."]])
},
/* ============ FASE C (Kelas 5-6) ============ */
sd6:{
mat:M("Matematika Fase C — KPK/FPB, pecahan campuran, rasio & peluang",
 "Elemen Bilangan: cacah sampai jutaan, operasi campuran, KPK/FPB, pecahan campuran-desimal-persen, rasio dan skala; Pengukuran/Geometri: keliling-luas bangun datar dan gabungan; Data dan Peluang: piktogram/diagram batang dan peluang sederhana.",
 ["Bilangan cacah sampai 1.000.000 dan nilai tempatnya.",
  "Operasi campuran: kali dan bagi dikerjakan lebih dahulu.",
  "KPK dan FPB menggunakan pohon faktor.",
  "Pecahan campuran, desimal, persen, rasio, dan skala.",
  "Keliling dan luas bangun datar dan gabungan."],
 "Belanja hemat: hitung diskon 25%, buat denah kamar skala 1:50.",
 [["Nilai tempat","Bilangan sampai jutaan dibaca dan diuraikan menurut tempatnya: satuan, puluhan, ratusan, ribuan, puluhan ribu, ratusan ribu, jutaan. Contoh 847.392 terurai menjadi 800.000 + 40.000 + 7.000 + 300 + 90 + 2. Memahami nilai tempat memudahkan membandingkan bilangan besar: bandingkan dari tempat tertinggi lebih dulu."],
  ["Operasi campuran", "Dalam operasi campuran, urutan pengerjaannya tetap: kerjakan yang di dalam kurung terlebih dahulu, kemudian perkalian dan pembagian, terakhir penjumlahan dan pengurangan. Contoh: 17 + 11 x 3. Karena perkalian dikerjakan dulu: 11 x 3 = 33, lalu 17 + 33 = 50. Jika urutannya dibalik hasilnya salah."],
  ["KPK dan FPB", "KPK (Kelipatan Persekutuan Terkecil) adalah kelipatan bersama yang paling kecil dari dua bilangan atau lebih. FPB (Faktor Persekutuan Terbesar) adalah faktor bersama yang paling besar. Cara mencarinya: lakukan faktorisasi prima dengan pohon faktor. Contoh 12 = 2^2 x 3 dan 18 = 2 x 3^2. FPB = 2 x 3 = 6, KPK = 2^2 x 3^2 = 36."],
  ["Pecahan campuran", "Pecahan campuran adalah gabungan bilangan bulat dan pecahan, misalnya 2 1/3. Untuk mengubahnya menjadi pecahan biasa: kalikan bilangan bulat dengan penyebut lalu tambahkan pembilang, hasilnya menjadi pembilang baru (2x3+1=7, menjadi 7/3). Desimal dan persen juga dapat diubah ke pecahan: 0,125 = 125/1000 = 1/8 = 12,5%."],
  ["Rasio dan skala", "Rasio (perbandingan) 2:3 artinya ada dua bagian berbanding tiga bagian, seluruhnya 5 bagian. Skala pada peta atau denah menunjukkan perbandingan jarak gambar dengan jarak sebenarnya. Skala 1:1000 artinya 1 cm di peta sama dengan 1000 cm (10 m) di dunia nyata. Skala memudahkan menggambarkan tempat yang besar menjadi kecil di kertas."]]),
indo:M("Bahasa Indonesia Fase C — Ide pokok lanjutan, pantun & laporan",
 "Elemen Menyimak dan Membaca-Memirsa: teks informatif dan narasi, ide pokok dan pendukung; Berbicara: mempresentasikan; Menulis: pantun, kata baku, kalimat efektif, laporan pengamatan, argumentasi sederhana.",
 ["Ide pokok deduktif (awal) dan induktif (akhir).",
  "Pantun: sampiran-isi, rima a-b-a-b.",
  "Kata baku dibandingkan kata tidak baku.",
  "Laporan pengamatan: judul, tujuan, hasil, simpulan."],
 "Tulis laporan mengamati tumbuhan di halaman sekolah.",
 [["Ide pokok","Pada jenjang ini kita menemukan ide pokok pada teks informatif dan narasi yang lebih panjang. Ide pokok bisa berada di awal paragraf (deduktif), di akhir paragraf (induktif), atau di awal dan akhir sekaligus. Kalimat pendukung memberikan rincian, contoh, dan alasan bagi ide pokok tersebut. Cara menemukannya: baca seluruh paragraf, lalu tanyakan paragraf ini secara umum tentang apa."],
  ["Pantun", "Pantun adalah bentuk puisi lama yang sangat populer. Satu bait pantun terdiri dari empat baris: baris 1 dan 2 adalah sampiran (pembuka yang biasanya berupa ungkapan alam), baris 3 dan 4 adalah isi (pesan atau nasihat). Rima akhir baris 1 dan 3 sama (a), baris 2 dan 4 sama (b): pola a-b-a-b. Setiap baris berisi 8 sampai 12 suku kata."],
  ["Kata baku", "Kata baku adalah kata yang penulisannya sesuai ejaan resmi Bahasa Indonesia (PUEBI) dan Kamus Besar Bahasa Indonesia (KBBI). Kata tidak baku adalah kata yang salah eja dalam bahasa sehari-hari, misalnya 'resiko' seharusnya 'risiko', 'praktek' seharusnya 'praktik', 'apotik' seharusnya 'apotek'. Kalimat efektif juga menuntut subjek jelas dan tidak boros kata."]]),
ipa:M("IPAS Fase C — Sistem organ, ekosistem & energi listrik",
 "Elemen Pemahaman IPAS Fase C: sistem organ dan interaksinya, energi dan listrik, ekosistem dan iklim, bumi dan tata surya, peta provinsi, sejarah lokal; Keterampilan Proses: inkuiri mandiri terbimbing.",
 ["Sistem peredaran darah dan pernapasan.",
  "Fotosintesis pada tumbuhan hijau.",
  "Rantai makanan dan keseimbangan ekosistem.",
  "Rangkaian listrik seri dan paralel.",
  "Rotasi dan revolusi Bumi serta tata surya."],
 "Rakit lampu seri dan paralel dengan baterai, bandingkan terangnya.",
 [["Sistem organ", "Tubuh manusia terdiri dari sistem-sistem organ yang saling bekerja sama. Sistem peredaran darah: jantung memompa darah melalui pembuluh darah ke seluruh tubuh. Sistem pernapasan: paru-paru menukar oksigen dan karbon dioksida pada gelembung halus bernama alveolus. Hati menyaring racun, dan ginjal menyaring darah membentuk urine."],
  ["Fotosintesis", "Fotosintesis adalah proses tumbuhan hijau membuat makanan sendiri. Bahan yang dibutuhkan: karbon dioksida dari udara, air dari tanah yang diserap akar, dan cahaya matahari. Zat hijau daun (klorofil) menangkap cahaya. Hasilnya adalah glukosa (makanan tumbuhan) dan oksigen yang dilepas ke udara untuk makhluk hidup bernapas."],
  ["Listrik", "Energi listrik mengalir melalui rangkaian kawat penghantar. Rangkaian seri adalah satu jalur tertutup: jika satu lampu padam, lampu lain ikut padam dan lampu menyala lebih redup. Rangkaian paralel bercabang: setiap lampu menyala sendiri dan sama terang. Di rumah, lampu umumnya dipasang paralel agar mudah diatur dan hemat energi."]]),
ips:M("IPAS (sosial) Fase C — Ekonomi, ASEAN & sejarah kemerdekaan",
 "Bagian sosial IPAS Fase C: kegiatan ekonomi, pasar dan uang, ASEAN, sejarah kemerdekaan, pelestarian budaya dan bahasa daerah.",
 ["Kegiatan ekonomi dan pasar.",
  "Uang sebagai alat tukar dan satuan hitung.",
  "ASEAN dan negara-negara tetangga.",
  "Proklamasi kemerdekaan 17 Agustus 1945."],
 "Kunjungi pasar, catat harga 5 barang lalu hitung jumlahnya.",
 [["Pasar dan uang", "Pasar adalah tempat bertemunya penjual dan pembeli untuk melakukan kegiatan ekonomi. Perkara ini terjadi karena setiap orang membutuhkan barang yang tidak dapat dibuat sendiri. Uang berfungsi sebagai alat tukar yang diterima umum dan sebagai satuan hitung untuk membandingkan nilai barang, sehingga pertukaran menjadi mudah dan adil."],
  ["ASEAN", "ASEAN (Association of Southeast Asian Nations) adalah organisasi kerja sama negara-negara di kawasan Asia Tenggara. Indonesia adalah salah satu pendiri ASEAN yang ditandatangani di Bangkok pada 8 Agustus 1967. Melalui ASEAN negara-negara anggota bekerja sama di bidang ekonomi, politik, sosial, dan budaya demi perdamaian kawasan."],
  ["Sejarah", "Proklamasi kemerdekaan Indonesia dibacakan oleh Ir. Soekarno didampingi Drs. Mohammad Hatta pada hari Jumat, 17 Agustus 1945 di Jakarta. Peristiwa penting lain: Sumpah Pemuda 28 Oktober 1928 (ikrar satu tanah air, satu bangsa, satu bahasa: Indonesia) dan Hari Pahlawan 10 November (mengenang pertempuran Surabaya 1945). Mempelajari sejarah menumbuhkan rasa cinta tanah air."]]),
ppkn:M("Pendidikan Pancasila Fase C — Pancasila, UUD 1945 & NKRI",
 "Elemen Pancasila: Pancasila sebagai pedoman hidup; UUD 1945; Bhinneka Tunggal Ika; NKRI. Fase C menekankan penerapan nilai dan musyawarah mufakat.",
 ["Pancasila sebagai dasar negara.",
  "Makna pasal UUD 1945 yang berkaitan dengan anak.",
  "Bhinneka Tunggal Ika dalam kehidupan sehari-hari.",
  "Musyawarah dan pemilihan secara demokratis."],
 "Simulasi musyawarah kelas: usulkan lalu pilih satu aturan kelas.",
 [["Pancasila","Pancasila adalah dasar negara sekaligus pedoman hidup berbangsa. Bukan sekadar hafalan, kelima sila harus diterapkan sehari-hari: sila 1 menjaga kerukunan beragama, sila 2 menghormati sesama manusia, sila 3 menjaga persatuan, sila 4 bermusyawarah untuk mengambil keputusan, sila 5 berlaku adil kepada semua orang. Nilai-nilai ini menjadi sumber hukum dan perilaku bangsa Indonesia."],
  ["NKRI", "NKRI adalah singkatan Negara Kesatuan Republik Indonesia. Indonesia adalah negara kepulauan yang terdiri dari ribuan pulau, ratusan suku, dan berbagai agama dan bahasa, tetapi bersatu dalam satu negara. Semboyan Bhinneka Tunggal Ika yang tertulis pada Garuda Pancasila artinya 'berbeda-beda tetapi tetap satu'."]]),
ing:M("Bahasa Inggris Fase C — Past tense & present continuous",
 "Elemen Menyimak-Beribicara: teks pendek informatif; Membaca-Memirsa: simple past dan present continuous; Menulis-Mempresentasikan: jurnal harian sederhana.",
 ["Simple past: went, ate, played.",
  "Present continuous: is reading now.",
  "Keterangan waktu: yesterday, tomorrow, today.",
  "Membaca teks pendek informatif."],
 "Tulis jurnal 5 kalimat bahasa Inggris tentang kegiatanmu kemarin.",
 [["Past tense", "Simple past tense digunakan untuk kejadian yang sudah terjadi di waktu lampau, ditandai kata keterangan seperti yesterday (kemarin). Kata kerja beraturan ditambah -ed: play menjadi played, watch menjadi watched. Kata kerja tak beraturan harus dihafal: go menjadi went, eat menjadi ate, see menjadi saw, buy menjadi bought."],
  ["Present continuous", "Present continuous tense menggambarkan kegiatan yang sedang berlangsung pada saat bicara. Rumusnya: subject + is/am/are + verb-ing. Contoh: 'She is reading a book now' artinya dia (perempuan) sedang membaca buku sekarang. Kata penanda yang sering muncul: now, right now, at the moment."],
  ["Waktu", "Keterangan waktu membantu menentukan bentuk kata kerja yang tepat. Today artinya hari ini, yesterday artinya kemarin (lampau), tomorrow artinya besok (minggu yang akan datang). Contoh: 'I study today', 'I studied yesterday', 'I will study tomorrow'. Menguasai kata waktu membuat ceritamu jelas urutan waktunya."]]),
seni:M("Seni Budaya Fase C — Apresiasi seni & unsur musik",
 "Elemen Seni Rupa: berkarya dua dimensi dan apresiasi; Seni Tari: makna gerak; Seni Musik: tempo, dinamik, irama, dan pencipta lagu nasional.",
 ["Seni rupa: kolase dan lukisan.",
  "Tari tradisional dan makna geraknya.",
  "Unsur musik: tempo, dinamik, irama.",
  "Pencipta lagu kebangsaan Indonesia Raya."],
 "Apresiasi satu tari daerah: asal daerah, kostum, dan maknanya.",
 [["Kolase", "Kolase adalah teknik berkarya seni rupa dua dimensi dengan cara menempelkan berbagai bahan (kertas warna, kain perca, daun kering, biji-bijian, potongan majalah) pada sebuah bidang gambar sehingga membentuk gambar atau pola yang utuh dan menarik. Berbeda dengan sketsa yang hanya gambar awal berpensil, kolase adalah karya jadi yang dapat dinikmati."],
  ["Dinamik", "Dinamik dalam musik adalah tanda yang menunjukkan keras atau lembutnya bunyi. Forte (f) berarti keras, piano (p) berarti lembut. Ada juga mezzo-forte (agak keras) dan crescendo (semakin keras secara bertahap). Penanda dinamik membuat lagu tidak terdengar datar dan monoton, melainkan hidup dan penuh perasaan."],
  ["Tokoh musik", "Lagu kebangsaan Indonesia, 'Indonesia Raya', diciptakan oleh Wage Rudolf Supratman (W.R. Supratman) dan pertama kali diperdengarkan pada Kongres Pemuda II tanggal 28 Oktober 1928. Tokoh musik anak lainnya: Ibu Sud menciptakan lagu 'Pelangi-Pelangi' dan 'Naik Delman'. Ismail Marzuki menciptakan banyak lagu perjuangan seperti 'Gugur Bunga'."]]),
pjok:M("PJOK Fase C — Olahraga, kebugaran & kesehatan",
 "Elemen Terampil Bergerak: bola besar/kecil, atletik, renang dasar; Bergaya Hidup Aktif: kebugaran jasmani; Memilih Hidup yang Menyehatkan: gizi dan kesehatan.",
 ["Permainan bola voli, basket, bulu tangkis dasar.",
  "Atletik: lari, lompat jauh, lempar.",
  "Renang dasar dan keselamatan di air.",
  "Kebugaran jasmani dan gizi seimbang."],
 "Latihan servis voli berpasangan, hitung denyut nadi sebelum-sesudah latihan.",
 [["Atletik", "Atletik disebut induk semua cabang olahraga karena gerakannya adalah gerak dasar manusia: lari, lompat, dan lempar. Nomor-nomor atletik antara lain lari jarak pendek dan jauh, lompat jauh dan lompat tinggi, serta lempar lembing dan tolak peluru. Berlatih atletik melatih kecepatan, kekuatan, dan kelincahan tubuh."],
  ["Kebugaran", "Kebugaran jasmani adalah kemampuan tubuh melakukan aktivitas sehari-hari tanpa kelelahan berlebihan. Tandanya denyut nadi naik saat berolahraga karena jantung bekerja lebih kuat memompa darah, lalu kembali normal saat istirahat. Kebugaran dilatih secara teratur dengan lari, senam, permainan, dan istirahat cukup."],
  ["Gizi", "Zat gizi dalam makanan terbagi menurut fungsinya. Karbohidrat (nasi, jagung, singkong) memberi energi. Protein (ikan, telur, daging, tahu, tempe) membangun dan memperbaiki sel tubuh. Vitamin dan mineral (sayur dan buah) menjaga daya tahan tubuh dari penyakit. Makan beragam makanan sehat setiap hari adalah kebiasaan hidup sehat."]]),
agama:M("Agama dan Budi Pekerti Fase C — Akhlak karimah & kerukunan",
 "CP 020/2026 Fase C: nilai ketuhanan, akhlak karimah dan menghindari akhlak tercela, toleransi dan kerukunan antarumat beragama, tanggung jawab sosial.",
 ["Nilai ketuhanan dalam kehidupan sehari-hari.",
  "Akhlak terpuji dan menghindari sifat tercela.",
  "Kerukunan antarumat beragama.",
  "Tanggung jawab dan kepedulian sosial."],
 "Diskusi kelompok: bagaimana menjaga kerukunan di kelas yang beragam?",
 [["Akhlak karimah", "Akhlak karimah adalah akhlak yang mulia dan terpuji, seperti jujur, amanah (dapat dipercaya), sabar, pemaaf, dan berderma. Lawannya adalah akhlak tercela yang harus dihindari: bohong, curang (termasuk menyontek), dengki, sombong, dan tamak. Akhlak yang baik membuat seseorang dicintai Tuhan dan sesama manusia."],
  ["Kerukunan", "Kerukunan antarumat beragama berarti hidup berdampingan secara damai, saling menghormati ibadah dan hari besar agama lain, serta tidak mengganggu ketenteraman beribadah. Rukun bukan berarti menjadi sama, melainkan menghargai perbedaan. Kerukunan adalah kunci persatuan bangsa Indonesia yang majemuk."]])
}
};

/* ================= BANK SOAL (sumber latihan dari materi di atas) =================
   Format soal: {t:'mc',q,a,w:[...]} dibentuk via MC() bila tersedia; bila MC tidak ada,
   quiz fallback tetap bekerja lewat generator app.js lama. Teks murni dijamin aman. */
function mc(q,a,w){return{q:q,a:a,w:w};}
function tx(q,k){return{q:q,k:k};}

var BANK = {
sd1:{
mat:{mc:[
 mc("Angka setelah 7 adalah ...","8",["6","9","5"]),
 mc("Mana yang lebih banyak: 9 atau 6?","9",["6","sama banyak","Tidak tahu"]),
 mc("3 + 2 = ...","5",["4","6","7"]),
 mc("5 - 2 = ...","3",["2","4","7"]),
 mc("Angka mana yang paling kecil dari 4, 7, 2, dan 9?","2",["4","7","9"]),
 mc("Hitung: 1, 2, 3, 4, ... selanjutnya adalah ...","5",["6","10","0"])],
    txt:[tx("Berapa 4 + 3? Ketik angkanya.","7"),tx("Ada 9 apel, dimakan 4. Berapa sisanya?","5")]},
indo:{mc:[
 mc("Kata 'bola' diawali huruf ...","b",["p","o","s"]),
 mc("Berapa suku kata pada kata 'baju'?","2",["1","3","4"]),
 mc("Lawan kata 'besar' adalah ...","kecil",["mungil","tinggi","baru"]),
 mc("Huruf besar dari huruf 'a' adalah ...","A",["a","B","Z"]),
 mc("Kata yang diawali huruf 's' adalah ...","susu",["bola","kaki","topi"]),
 mc("'Kiko punya 3 apel. Apel itu merah.' Berapa apel Kiko?","3",["2","1","4"])],
    txt:[tx("Ketik huruf awal kata 'kucing'!","k"),tx("Tulis lawan kata dari 'panas'!","dingin|sejuk")]},
ipa:{mc:[
 mc("Alat indra untuk melihat adalah ...","mata",["telinga","hidung","lidah"]),
 mc("Hewan yang berkembang biak dengan bertelur adalah ...","ayam",["kucing","sapi","kambing"]),
 mc("Bagian tumbuhan yang menyerap air adalah ...","akar",["daun","bunga","buah"]),
 mc("Kita bernapas menggunakan ...","hidung",["telinga","tangan","kaki"]),
 mc("Sumber cahaya alami pada siang hari adalah ...","Matahari",["Bulan","Bintang","Lampu"]),
 mc("Tumbuhan membutuhkan ... agar dapat tumbuh.","air dan cahaya",["api dan batu","gula dan garam","plastik dan kayu"])],
    txt:[tx("Sebutkan alat indra untuk merasakan makanan!","lidah"),tx("Bagian tumbuhan yang menyerap air disebut ...","akar")]},
ips:{mc:[
 mc("Ayah, ibu, dan anak yang tinggal serumah disebut ...","keluarga",["kelas","tim bola","pasar"]),
 mc("Tempat kita belajar bersama guru adalah ...","sekolah",["pasar","rumah sakit","stasiun"]),
 mc("Orang yang tinggal di dekat rumah kita disebut ...","tetangga",["saudara jauh","turis","pedagang"]),
 mc("Orang yang mengajar di sekolah adalah ...","guru",["dokter","petani","sopir"]),
 mc("Tempat kita membeli sayur adalah ...","pasar",["sekolah","bandara","perpustakaan"]),
 mc("Kita meminjam buku di ...","perpustakaan",["pasar","stasiun","terminal"])],
    txt:[tx("Sebutkan tempat kita belajar bersama guru!","sekolah"),tx("Orang yang mengobati orang sakit disebut ...","dokter")]},
ppkn:{mc:[
 mc("Bendera Indonesia berwarna merah dan ...","putih",["biru","hijau","kuning"]),
 mc("Lambang negara Indonesia adalah ...","Garuda Pancasila",["Burung Merpati","Singa","Harimau"]),
 mc("Saat upacara bendera kita bersikap ...","tertib dan hormat",["bercanda","berlarian","mengobrol"]),
 mc("Mengatakan yang sebenarnya disebut sikap ...","jujur",["bohong","curang","pelit"]),
 mc("Bahasa persatuan kita adalah bahasa ...","Indonesia",["Inggris","Jawa","Arab"]),
 mc("Membuang sampah pada tempatnya adalah sikap ...","disiplin",["malas","sombong","curang"])],
    txt:[tx("Sebutkan lambang negara Indonesia!","garuda|garuda pancasila"),tx("Bendera Indonesia berwarna merah dan ...","putih")]},
ing:{mc:[
 mc("\"Merah\" dalam bahasa Inggris adalah ...","Red",["Blue","Green","Yellow"]),
 mc("\"Three\" artinya ...","Tiga",["Dua","Empat","Lima"]),
 mc("\"Thank you\" artinya ...","Terima kasih",["Sampai jumpa","Maaf","Tolong"]),
 mc("\"Saya\" dalam bahasa Inggris adalah ...","I",["You","He","She"]),
 mc("\"Good morning\" artinya ...","Selamat pagi",["Selamat malam","Selamat tidur","Selamat siang"]),
 mc("\"Monday\" artinya ...","Senin",["Selasa","Rabu","Minggu"])],
    txt:[tx("Tulis dalam bahasa Inggris: 'kucing'!","cat"),tx("Tulis dalam bahasa Inggris: 'buku'!","book")]},
seni:{mc:[
 mc("Warna primer terdiri dari merah, kuning, dan ...","biru",["hijau","ungu","hitam"]),
 mc("Alat musik yang dipukul adalah ...","drum",["seruling","gitar","biola"]),
 mc("Alat musik yang ditiup adalah ...","seruling",["drum","gitar","piano"]),
 mc("Kegiatan menggambar termasuk seni ...","rupa",["musik","tari","teater"]),
 mc("Kita memakai ... untuk mewarnai gambar.","krayon",["sapu","sendok","palu"]),
 mc("Alat musik yang dipetik adalah ...","gitar",["drum","seruling","terompet"])],
    txt:[tx("Warna primer: merah, kuning, dan ...","biru"),tx("Sebutkan satu alat musik yang ditiup!","seruling|suling|terompet|harmonika|pianika")]},
pjok:{mc:[
 mc("Sebelum berolahraga kita sebaiknya melakukan ...","pemanasan",["tidur","makan banyak","bermain game"]),
 mc("Kita mencuci tangan dengan air dan ...","sabun",["pasir","debu","tanah"]),
 mc("Olahraga menendang bola disebut ...","sepak bola",["renang","lari","senam"]),
 mc("Agar tubuh sehat kita perlu ...","berolahraga",["begadang","makan permen saja","tidur seharian"]),
 mc("Gigi dibersihkan dengan ...","sikat gigi dan pasta gigi",["sabun mandi","sapu","sendok"]),
 mc("Makanan sehat contohnya adalah ...","sayur dan buah",["permen","es krim saja","gorengan saja"])],
    txt:[tx("Sebelum berolahraga kita melakukan ...","pemanasan"),tx("Kita mencuci tangan dengan air dan ...","sabun")]},
agama:{mc:[
 mc("Sebelum belajar kita sebaiknya ...","berdoa",["bermain","berlari","tidur"]),
 mc("Saat dibantu orang lain kita mengucapkan ...","terima kasih",["maaf","tolong","permisi"]),
 mc("Saat berbuat salah kita mengucapkan ...","maaf",["terima kasih","selamat","permisi"]),
 mc("Kita harus hormat kepada ayah dan ...","ibu",["teman","hewan","mainan"]),
 mc("Berbagi dengan teman adalah sikap ...","baik hati",["pelit","sombong","malas"]),
 mc("Mengambil barang milik orang lain disebut ...","mencuri",["berbagi","menolong","berdoa"])],
    txt:[tx("Sebelum belajar kita ...","berdoa"),tx("Setelah dibantu orang, kita mengucapkan ...","terima kasih")]}
},
sd34:{
mat:{mc:[
 mc("Nilai tempat angka 3 pada 4.352 adalah ...","300",["3","30","3.000"]),
 mc("Pecahan 1/2 senilai dengan ...","2/4",["1/4","3/4","1/3"]),
 mc("0,5 sebagai persen adalah ...","50%",["5%","0,5%","500%"]),
 mc("7 x 8 = ...","56",["54","48","63"]),
 mc("Hasil dari 1.250 + 750 = ...","2.000",["1.900","2.100","1.000"]),
 mc("Sebuah persegi bersisi 6 cm. Kelilingnya ... cm.","24",["12","36","18"])],
    txt:[tx("Berapa 25 x 4?","100"),tx("Tulis sebagai persen: 1/4 = ...%","25")]},
indo:{mc:[
 mc("Persamaan kata 'pintar' adalah ...","pandai",["bodoh","malas","pelan"]),
 mc("Lawan kata 'rajin' adalah ...","malas",["pintar","cepat","giat"]),
 mc("Kalimat yang benar penulisannya adalah ...","Budi pergi ke sekolah.",["budi pergi ke sekolah.","Budi pergi ke sekolah","BUDI PERGI KE SEKOLAH."]),
 mc("'Cantik' sinonimnya adalah ...","indah",["jelek","buruk","kecil"]),
 mc("Lawan kata 'jauh' adalah ...","dekat",["luas","tinggi","dalam"]),
 mc("Ide pokok paragraf berarti ...","gambaran besar paragraf",["kata terakhir","nama tokoh","angka"])],
    txt:[tx("Tulis lawan kata dari 'besar'!","kecil"),tx("Tulis persamaan kata dari 'pintar'!","pandai|cerdas")]},
ipa:{mc:[
 mc("Perubahan air menjadi uap disebut ...","menguap",["membeku","mencair","mengembun"]),
 mc("Gas yang kita hirup untuk bernapas adalah ...","oksigen",["karbon dioksida","helium","hidrogen"]),
 mc("Alat untuk mengukur suhu disebut ...","termometer",["penggaris","timbangan","jam"]),
 mc("Magnet dapat menarik benda dari ...","besi",["kayu","plastik","kertas"]),
 mc("Hewan pemakan tumbuhan disebut ...","herbivor",["karnivor","predator","pemangsa"]),
 mc("Pada peta, arah Utara biasanya digambar ke ...","atas",["bawah","kiri","kanan"])],
    txt:[tx("Alat untuk mengukur suhu disebut ...","termometer"),tx("Perubahan wujud air menjadi uap disebut ...","menguap")]},
ips:{mc:[
 mc("Nelayan mencari ikan di ...","laut",["sawah","gunung","hutan"]),
 mc("Petani bekerja di ...","sawah",["laut","bandara","toko"]),
 mc("Alat tukar untuk membeli barang adalah ...","uang",["batu","daun","kertas bekas"]),
 mc("Tari Kecak berasal dari ...","Bali",["Jawa","Sumatra","Papua"]),
 mc("Rumah adat Joglo berasal dari ...","Jawa Tengah",["Sumatra Barat","Bali","Papua"]),
 mc("Tari Saman berasal dari ...","Aceh",["Bali","Jawa Timur","Papua"])],
    txt:[tx("Orang yang mencari ikan di laut disebut ...","nelayan"),tx("Alat tukar untuk membeli barang disebut ...","uang")]},
ppkn:{mc:[
 mc("Jumlah sila dalam Pancasila ada ...","5",["3","4","7"]),
 mc("Lambang sila pertama adalah ...","bintang",["rantai","pohon beringin","kepala banteng"]),
 mc("Semboyan negara: Bhinneka Tunggal ...","Ika",["Tunggal","Bersatu","Jaya"]),
 mc("Bekerja sama membersihkan lingkungan disebut ...","gotong royong",["bermain","berlibur","berdagang"]),
 mc("Kewajiban siswa di sekolah adalah ...","belajar dengan rajin",["bolos","mencontek","mengganggu teman"]),
 mc("Sila ketiga Pancasila adalah Persatuan ...","Indonesia",["Ketuhanan","Kemanusiaan","Keadilan"])],
    txt:[tx("Berapa jumlah sila dalam Pancasila?","5|lima"),tx("Semboyan negara: Bhinneka ... Ika.","tunggal")]},
ing:{mc:[
 mc("I ___ a student.","am",["is","are","be"]),
 mc("She ___ my sister.","is",["am","are","be"]),
 mc("This is ___ apple.","an",["a","two","many"]),
 mc("They ___ happy.","are",["is","am","be"]),
 mc("Bentuk jamak dari 'book' adalah ...","books",["bookes","bookies","book"]),
 mc("Lawan kata 'big' adalah ...","small",["tall","fat","long"])],
    txt:[tx("Tulis dalam bahasa Inggris: 'sekolah'!","school"),tx("Tulis dalam bahasa Inggris: 'teman'!","friend")]},
seni:{mc:[
 mc("Campuran merah dan kuning menghasilkan warna ...","oranye",["hijau","ungu","cokelat"]),
 mc("Angklung berasal dari ...","Jawa Barat",["Bali","Papua","Sumatra Utara"]),
 mc("Kain bermotif yang dibuat dengan lilin dan canting disebut ...","batik",["tenun","songket","flanel"]),
 mc("Campuran biru dan kuning menghasilkan warna ...","hijau",["ungu","oranye","merah"]),
 mc("Tangga nada: do, re, mi, fa, ...","sol",["la","si","do"]),
 mc("Lagu kebangsaan Indonesia adalah ...","Indonesia Raya",["Halo-Halo Bandung","Garuda Pancasila","Maju Tak Gentar"])],
    txt:[tx("Campuran merah dan kuning menjadi warna ...","oranye|jingga"),tx("Angklung berasal dari Jawa ...","barat")]},
pjok:{mc:[
 mc("Satu tim sepak bola terdiri dari ... pemain.","11",["5","7","9"]),
 mc("Satu tim basket di lapangan terdiri dari ... pemain.","5",["6","7","11"]),
 mc("Gerakan lari, lompat, dan lempar termasuk ...","atletik",["renang","senam lantai","bela diri"]),
 mc("Gerakan berguling di matras termasuk ...","senam lantai",["atletik","renang","sepak bola"]),
 mc("Bulu tangkis dimainkan dengan ...","raket dan kok",["bola dan gawang","tongkat","dayung"]),
 mc("Setelah olahraga kita melakukan ...","pendinginan",["begadang","makan banyak","tidur langsung"])],
    txt:[tx("Berapa pemain sepak bola dalam satu tim?","11|sebelas"),tx("Olahraga di dalam air disebut ...","renang")]},
agama:{mc:[
 mc("Menghargai teman yang berbeda agama disebut ...","toleransi",["curiga","bermusuhan","sombong"]),
 mc("Sikap tidak mudah marah disebut ...","sabar",["emosi","tamak","iri"]),
 mc("Berkata sopan kepada orang tua disebut ...","santun",["kasar","sombong","cuek"]),
 mc("Bersyukur artinya ...","berterima kasih atas nikmat Tuhan",["mengeluh","iri pada teman","marah"]),
 mc("Mengembalikan barang yang ditemukan adalah sikap ...","jujur",["serakah","curang","malas"]),
 mc("Menolong teman yang kesusahan adalah sikap ...","peduli",["egois","sombong","acuh"])],
    txt:[tx("Menghargai perbedaan agama disebut ...","toleransi"),tx("Mengatakan yang benar disebut ...","jujur")]}
},
sd6:{
mat:{mc:[
 mc("KPK dari 12 dan 18 adalah ...","36",["6","24","54"]),
 mc("FPB dari 12 dan 18 adalah ...","6",["36","3","2"]),
 mc("2 1/2 sebagai pecahan biasa adalah ...","5/2",["3/2","4/2","7/2"]),
 mc("0,25 sebagai persen adalah ...","25%",["2,5%","250%","20%"]),
 mc("17 + 11 x 3 = ... (perkalian dikerjakan dulu)","50",["84","48","33"]),
 mc("Lingkaran berjari-jari 7 cm, luasnya dengan pi=22/7 adalah ... cm2","154",["44","77","308"])],
    txt:[tx("Berapa KPK dari 4 dan 6?","12"),tx("Tulis 3/4 sebagai persen!","75")]},
indo:{mc:[
 mc("Kata baku dari 'resiko' adalah ...","risiko",["resiko","riziko","resiko besar"]),
 mc("Baris 1 dan 2 pada pantun disebut ...","sampiran",["isi","rima","bait"]),
 mc("Bentuk baku dari kata 'apotik' adalah ...","apotek",["apotik","apotekk","apotiknya"]),
 mc("Ide pokok yang berada di akhir paragraf disebut pola ...","induktif",["deduktif","deduktif-induktif","acak"]),
 mc("Penulisan kata yang baku adalah ...","praktik",["praktek","praktiek","praatek"]),
 mc("Kalimat efektif harus memiliki ...","subjek yang jelas",["kata berulang","tanpa subjek","sangat panjang"])],
    txt:[tx("Tulis bentuk baku dari kata 'resiko'!","risiko"),tx("Pencipta lagu Indonesia Raya adalah W.R. ...","supratman")]},
ipa:{mc:[
 mc("Proses tumbuhan membuat makanan disebut ...","fotosintesis",["respirasi","evaporasi","kondensasi"]),
 mc("Organ pemompa darah adalah ...","jantung",["hati","paru-paru","ginjal"]),
 mc("Zat hijau pada daun disebut ...","klorofil",["karotin","getah","lilin"]),
 mc("Rotasi Bumi menyebabkan ...","siang dan malam",["pergantian musim","gerhana","pasang surut"]),
 mc("Satuan gaya adalah ...","Newton",["Joule","Watt","Kilogram"]),
 mc("Rangkaian listrik satu jalur (satu lampu padam semua padam) disebut ...","seri",["paralel","campuran","lampu redup"])],
    txt:[tx("Proses tumbuhan membuat makanan disebut ...","fotosintesis"),tx("Organ pemompa darah disebut ...","jantung")]},
ips:{mc:[
 mc("Proklamasi kemerdekaan Indonesia terjadi pada tahun ...","1945",["1944","1949","1950"]),
 mc("Proklamasi kemerdekaan dibacakan oleh ...","Ir. Soekarno",["Soeharto","Pangeran Diponegoro","Ki Hajar Dewantara"]),
 mc("Indonesia terletak di antara dua samudra, yaitu ...","Hindia dan Pasifik",["Atlantik dan Pasifik","Hindia dan Atlantik","Arktik dan Pasifik"]),
 mc("Organisasi negara-negara Asia Tenggara disebut ...","ASEAN",["NATO","PBB","OPEC"]),
 mc("Hari Pahlawan diperingati setiap tanggal ...","10 November",["17 Agustus","1 Juni","20 Mei"]),
 mc("Hari Kemerdekaan Indonesia diperingati setiap ...","17 Agustus",["1 Juni","28 Oktober","10 November"])],
    txt:[tx("Proklamasi kemerdekaan Indonesia terjadi tahun ...","1945"),tx("Organisasi negara Asia Tenggara disebut ...","asean")]},
ppkn:{mc:[
 mc("Dasar negara Indonesia adalah ...","Pancasila",["UUD 1945","Bhinneka Tunggal Ika","Garuda"]),
 mc("Konstitusi tertulis negara Indonesia adalah ...","UUD 1945",["Pancasila","Piagam Jakarta","Proklamasi"]),
 mc("Musyawarah dilakukan untuk mencapai ...","mufakat",["pertengkaran","kemenangan sendiri","hadiah"]),
 mc("Lambang sila kelima adalah ...","padi dan kapas",["rantai","bintang","kepala banteng"]),
 mc("Lembaga yang membuat undang-undang adalah ...","DPR",["Mahkamah Agung","BPK","KPK"]),
 mc("Lambang sila keempat adalah kepala ...","banteng",["elang","rantai","padi dan kapas"])],
    txt:[tx("Dasar negara Indonesia adalah ...","pancasila"),tx("Konstitusi negara disebut ... 1945.","uud|undang-undang dasar")]},
ing:{mc:[
 mc("Yesterday I ___ to school.","went",["go","goes","going"]),
 mc("He ___ football every day.","plays",["play","playing","played"]),
 mc("Bentuk lampau dari 'eat' adalah ...","ate",["eated","eats","eating"]),
 mc("She is ___ a book now.","reading",["read","reads","readed"]),
 mc("I have two ___.","brothers",["brother","brothe","brotheres"]),
 mc("\"Kemarin\" dalam bahasa Inggris adalah ...","Yesterday",["Tomorrow","Today","Tonight"])],
    txt:[tx("Tulis dalam bahasa Inggris: 'kemarin'!","yesterday"),tx("Bentuk lampau dari kata 'go' adalah ...","went")]},
seni:{mc:[
 mc("Pencipta lagu Indonesia Raya adalah ...","W.R. Supratman",["Ismail Marzuki","Ibu Sud","Kusbini"]),
 mc("Tanda dinamik 'forte' berarti ...","keras",["lembut","cepat","lambat"]),
 mc("Tari Piring berasal dari ...","Sumatra Barat",["Aceh","Bali","Papua"]),
 mc("Seni lukis termasuk seni ...","rupa",["musik","tari","drama"]),
 mc("Sasando berasal dari ...","Nusa Tenggara Timur",["Aceh","Papua","Bali"]),
 mc("Teknik menempel potongan kertas menjadi gambar disebut ...","kolase",["sketsa","arsir","blok"])],
    txt:[tx("Pencipta lagu Indonesia Raya adalah W.R. ...","supratman"),tx("Tanda dinamik forte artinya ...","keras")]},
pjok:{mc:[
 mc("Satu tim bola voli di lapangan terdiri dari ... pemain.","6",["5","7","11"]),
 mc("Zat gizi pembangun tubuh adalah ...","protein",["karbohidrat","lemak","vitamin"]),
 mc("Sumber karbohidrat adalah ...","nasi",["ikan","bayam","susu"]),
 mc("Vitamin C banyak terdapat pada buah ...","jeruk",["nasi","daging","minyak"]),
 mc("Denyut di pergelangan tangan disebut ...","nadi",["paru","otot","tulang"]),
 mc("Contoh gerak lokomotor adalah ...","berjalan dan berlari",["duduk diam","berdiri diam","tidur"])],
    txt:[tx("Zat gizi pembangun tubuh adalah ...","protein"),tx("Denyut di pergelangan tangan disebut ...","nadi")]},
agama:{mc:[
 mc("Menyontek saat ujian adalah perbuatan ...","tercela",["terpuji","mulia","hebat"]),
 mc("Mengerjakan tugas dengan sungguh-sungguh disebut ...","tanggung jawab",["curang","malas","lalai"]),
 mc("Memberi harta kepada orang yang membutuhkan disebut ...","berderma",["menimbun","menyimpan","menyombongkan"]),
 mc("Menjaga ucapan agar tidak menyakiti orang lain termasuk akhlak ...","terpuji",["tercela","buruk","jahat"]),
 mc("Hidup rukun dengan teman yang berbeda agama disebut ...","kerukunan",["perpecahan","permusuhan","pengucilan"]),
 mc("Menepati janji termasuk sikap dapat ...","dipercaya",["dicurigai","dijauhi","disalahkan"])],
    txt:[tx("Menyontek adalah perbuatan ...","tercela"),tx("Memaafkan orang lain disebut sikap ...","pemaaf")]}
}
};

/* Soal gambar per mapel: memakai emoji sebagai pic (format MC app.js mendukung {pic, big}) */
var PIC = {
mat:[["Bangun datar apa ini?","segitiga",["lingkaran","persegi","hati"],"🔺"],
     ["Bangun datar apa ini?","persegi",["lingkaran","segitiga","hati"],"🟦"],
     ["Bangun datar apa ini?","lingkaran",["segitiga","persegi","bintang"],"⭕"],
     ["Bangun datar apa ini?","bintang",["hati","lingkaran","segitiga"],"⭐"]],
indo:[["Gambar apa ini?","kucing",["anjing","ikan","burung"],"🐱"],
      ["Gambar apa ini?","apel",["pisang","jeruk","anggur"],"🍎"],
      ["Gambar apa ini?","mobil",["sepeda","bus","kapal"],"🚗"]],
ipa:[["Gambar kelompok apa ini?","buah-buahan",["hewan","kendaraan","benda"],"🍎"],
     ["Hewan apa ini?","ikan",["kucing","ayam","sapi"],"🐟"],
     ["Gambar ini termasuk ...","hewan",["buah-buahan","kendaraan","benda"],"🐘"]],
ips:[["Profesi apa pada gambar ini?","dokter",["petani","guru","nelayan"],"👩‍⚕️"],
     ["Profesi apa pada gambar ini?","petani",["nelayan","koki","sopir"],"👨‍🌾"],
     ["Profesi apa pada gambar ini?","guru",["dokter","polisi","pilot"],"👩‍🏫"]],
ppkn:[["Sikap apa pada gambar ini?","berdoa",["bermain","berlari","tidur"],"🙏"],
      ["Sikap apa pada gambar ini?","tolong-menolong",["bermusuhan","egois","malas"],"🤝"],
      ["Sikap apa pada gambar ini?","berbagi",["pelit","sombong","iri"],"🎁"]],
ing:[["What is this in English?","cat",["dog","fish","bird"],"🐱"],
     ["What is this in English?","apple",["banana","orange","grape"],"🍎"],
     ["What is this in English?","car",["bicycle","bus","ship"],"🚗"]],
seni:[["Alat musik apa ini?","drum",["gitar","biola","piano"],"🥁"],
      ["Alat musik apa ini?","gitar",["drum","seruling","saxofon"],"🎸"],
      ["Alat musik apa ini?","piano",["biola","drum","gitar"],"🎹"]],
pjok:[["Olahraga apa ini?","sepak bola",["basket","voli","renang"],"⚽"],
      ["Olahraga apa ini?","basket",["sepak bola","bulu tangkis","renang"],"🏀"],
      ["Olahraga apa ini?","bulu tangkis",["voli","basket","lari"],"🏸"]],
agama:[["Sikap apa pada gambar ini?","berdoa",["bermain","berlari","tidur"],"🙏"],
       ["Sikap apa pada gambar ini?","berbagi",["pelit","sombong","malas"],"🎁"],
       ["Sikap apa pada gambar ini?","tolong-menolong",["egois","acuh","iri"],"🤝"]]
};

/* ================= INTEGRASI ================= */
function faseOf(stgId){
  var n = parseInt((stgId||"").replace("sd",""),10)||1;
  return n<=2?"sd1":(n<=4?"sd34":"sd6");
}
function getMateriResmi(stgId,subId){
  var f = MATERI[faseOf(stgId)];
  return (f && f[subId]) || null;
}
window.CP_REF = CP_REF;
window.getMateriResmi = getMateriResmi;
window.MATERI_RESMI_DATA = MATERI;
window.MATERI_RESmi_DATA = MATERI; // alias lama, dipertahankan agar tidak merusak pemanggil lama

function pick(arr,n,seedStr){
  if(!arr.length) return [];
  var seed = 2166136261;
  for(var c=0;c<seedStr.length;c++){ seed ^= seedStr.charCodeAt(c); seed = Math.imul(seed,16777619); }
  function rnd(){ seed = (Math.imul(seed,1664525) + 1013904223) | 0; return ((seed>>>0)/4294967296); }
  var copy = arr.slice();
  for(var i=copy.length-1;i>0;i--){ var j = Math.floor(rnd()*(i+1)); var t=copy[i]; copy[i]=copy[j]; copy[j]=t; }
  var out = copy.slice(0, Math.min(n, copy.length));
  while(out.length<n) out.push(copy[Math.floor(rnd()*copy.length)]);
  return out;
}

/* Generator quiz resmi: 6 level x 10 soal (5 MC + 3 pic/MC + 2 TXT)
   Kompatibel dengan buildLevel app.js: G ise molde {mc,pic,txt}. */
function makeGen(subId){
  return {
    mc:function(g,L){
      var f=faseOf("sd"+g), bank=(BANK[f]&&BANK[f][subId])||{mc:[],txt:[]};
      var src = bank.mc;
      var list = pick(src,5,"mc"+subId+g+L);
      return list.map(function(it){
        return (window.MC?MC(it.q,it.a,it.w):{t:"mc",q:it.q,a:typeof it.a==="string"?0:it.a,o:[it.a].concat(it.w)});
      });
    },
    pic:function(g,L){
      var src = PIC[subId]||[];
      var list = pick(src,3,"pic"+subId+g+L);
      return list.map(function(p){
        return (window.MC?MC(p[0],p[1],p[2],{pic:p[3]}):{t:"mc",q:p[0],a:0,o:[p[1]].concat(p[2]),pic:p[3]});
      });
    },
    txt:function(g,L){
      var f=faseOf("sd"+g), bank=(BANK[f]&&BANK[f][subId])||{mc:[],txt:[]};
      var list = pick(bank.txt,2,"txt"+subId+g+L);
      return list.map(function(it){
        return (window.TXT?TXT(it.q,it.k):{t:"txt",q:it.q,ok:String(it.k).toLowerCase().split("|"),ans:it.k});
      });
    }
  };
}

/* Pasang: timpa getMateri lama bila ada, agar materi-quiz.js menampilkan materi resmi ini */
function install(){
  try{
    var oldGet = window.getMateri;
    window.getMateri = function(stgId,subId){
      var m = getMateriResmi(stgId,subId);
      if(m) return m;
      return oldGet ? oldGet(stgId,subId) : {judul:subId,cp:CP_REF,poin:[],materi:[],aktivitas:""};
    };
    /* SDG di app.js adalah const lokal (bukan window.SDG), jadi override SDG tidak akan
       memengaruhi buildLevel lama. Jembatannya: bungkus window.buildLevel.
       Fungsi buildLevel dideklarasikan di app.js (global script) -> dapat ditimpa di window,
       dan startQuiz memanggilnya sebagai global, jadi timpaan ini langsung dipakai. */
    var subs = ["mat","indo","ipa","ips","ppkn","ing","seni","pjok","agama"];
    var origBuild = window.buildLevel;
    if(typeof origBuild === "function" && !window.__materiResmiPatchedBuild){
      window.__materiResmiPatchedBuild = true;
      window.buildLevel = function(st,sub,L){
        try{
          if(subs.indexOf(sub)!==-1 && st && st.indexOf("sd")===0){
            var g = parseInt(st.slice(2),10)||1;
            var gen = makeGen(sub);
            var qs = [];
            qs = qs.concat(gen.mc(g,L)).concat(gen.pic(g,L)).concat(gen.txt(g,L));
            if(qs.length>=10) return qs.slice(0,10).map(function(q,i){q.i=i;return q;});
          }
        }catch(e){/* jatuh ke generator lama */}
        return origBuild(st,sub,L);
      };
    }
    /* Tetap coba pasang SDG bila suatu saat app.js mengeksposnya ke window. */
    if(typeof window.SDG==="object" && window.SDG){
      ["mat","indo","ipa","ips","ppkn","ing","seni","pjok","agama"].forEach(function(s){
        if(window.SDG[s]) window.SDG[s] = makeGen(s);
      });
    }
  }catch(e){/* diamkan: app tetap jalan dengan generator lama */}
}
if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",install);}else{install();}
/* app.js didefinisikan setelah file ini bila urutan script diubah; ulangi sekali setelah load */
window.addEventListener("load",function(){setTimeout(install,50);});

/* ================= CONTOH SOAL + PEMBAHASAN per topik =================
   Format tampil di layar Materi: Contoh soal -> Jawaban -> Cara -> Pembahasan,
   setelah itu siswa lanjut ke Quiz untuk latihan. */
var CONTOH = {
sd1:{
mat:{
"Bilangan 1 sampai 20":{soal:"Berapa jumlah apel berikut? 🍎🍎🍎🍎🍎🍎🍎 (tunjuk sambil menghitung)",jawaban:"7",cara:"Hitung satu-satu sambil menunjuk: 1, 2, 3, 4, 5, 6, 7.",pembahasan:"Berhitung yang benar adalah menghitung setiap benda satu kali. Karena ada 7 apel, jawabannya 7."},
"Nilai tempat puluhan":{soal:"Angka 24 terdiri dari berapa puluhan dan satuan?",jawaban:"2 puluhan dan 4 satuan",cara:"Angka di depan (2) adalah puluhan, angka di belakang (4) adalah satuan. 24 = 20 + 4.",pembahasan:"24 dibaca 'dua puluh empat': ada 2 kelompok berisi 10 dan 4 satuan lepas."},
"Tanda banding":{soal:"Isi dengan tanda yang tepat: 8 ... 5",jawaban:"8 > 5",cara:"Bandingkan kedua bilangan: 8 lebih besar dari 5, jadi pakai tanda 'lebih dari' (>). Mulut buaya selalu menghadap ke bilangan yang lebih besar.",pembahasan:"8 dan 5 sama-sama satuan. Mulut tanda > terbuka ke 8 karena 8 lebih besar."},
"Tambah dan kurang":{soal:"Ibu memberi Ani 3 permen. Ani sudah punya 4 permen. Berapa permen Ani sekarang?",jawaban:"7 permen",cara:"4 + 3 = 7. Gabungkan 4 permen Ani dengan 3 permen dari Ibu.",pembahasan:"Penjumlahan berarti menggabungkan. 4 ditambah 3 hasilnya 7."},
"Bangun datar":{soal:"Bangun apa ini? (gambar: bentuk bulat tanpa sudut, seperti bola)",jawaban:"Lingkaran",cara:"Lingkaran tidak punya sudut dan sisinya melengkung menjadi satu garis utuh.",pembahasan:"Persegi punya 4 sudut, segitiga punya 3 sudut. Bentuk bulat tanpa sudut adalah lingkaran."}
},
indo:{
"Abjad":{soal:"Huruf apa yang pertama pada kata 'apel'?",jawaban:"Huruf a",cara:"Ucapkan kata 'apel' perlahan: a-pel. Bunyi pertama adalah huruf a.",pembahasan:"Huruf pertama kata 'apel' adalah huruf vokal a."},
"Suku kata":{soal:"Berapa suku kata pada kata 'baju'?",jawaban:"2 suku kata: ba dan ju",cara:"Ucapkan suku katanya: ba-ju. Ada dua bunyi suku kata.",pembahasan:"Satu kata dapat terdiri dari beberapa suku kata. 'baju' terbagi menjadi ba dan ju."},
"Kata dari gambar":{soal:"Gambar 🐱. Kata apa nama gambar itu, dan diawali huruf apa?",jawaban:"Kucing, diawali huruf k",cara:"Sebut nama gambarnya: kucing. Bunyi pertama adalah huruf k.",pembahasan:"Penamaan gambar yang tepat adalah kata 'kucing' yang berawalan huruf k."},
"Cerita pendek":{soal:"Bacalah: 'Kiko punya 3 apel. Apel itu merah.' Berapa apel Kiko dan apa warnanya?",jawaban:"3 apel, warnanya merah",cara:"Cari angka pada cerita (3) dan kata warna (merah).",pembahasan:"Teks menyebut '3 apel' secara langsung dan 'merah' sebagai warna apel tersebut."}
},
ipa:{
"Pancaindra":{soal:"Alat indra apa yang digunakan untuk mendengar bunyi bel?",jawaban:"Telinga",cara:"Suara masuk melalui telinga menuju otak untuk dikenali.",pembahasan:"Kelima indra: mata melihat, telinga mendengar, hidung mencium, lidah merasa, kulit meraba."},
"Makhluk hidup":{soal:"Manakah yang termasuk makhluk hidup: meja, kucing, buku?",jawaban:"Kucing",cara:"Makhluk hidup bisa tumbuh, makan, dan bergerak. Meja dan buku adalah benda mati.",pembahasan:"Hanya kucing yang menunjukkan ciri kehidupan: bernapas, tumbuh, dan membutuhkan makanan."},
"Bagian tumbuhan":{soal:"Bagian tumbuhan apa yang menyerap air dari tanah?",jawaban:"Akar",cara:"Akar berada di dalam tanah dan menyerap air untuk disalurkan ke batang dan daun.",pembahasan:"Daun membuat makanan, bunga untuk berkembang biak, akar yang menyerap air."}
},
ips:{
"Keluarga inti":{soal:"Siapa saja anggota keluarga inti?",jawaban:"Ayah, ibu, kakak, dan adik",cara:"Keluarga inti adalah anggota keluarga yang tinggal dalam satu rumah.",pembahasan:"Kakek nenek termasuk keluarga besar karena biasanya tidak serumah setiap hari."},
"Tetangga":{soal:"Orang yang tinggal di rumah sebelah rumahmu disebut ...",jawaban:"Tetangga",cara:"Tetangga adalah orang yang rumahnya berdekatan dengan rumah kita.",pembahasan:"Kita harus saling menyapa dan menolong tetangga."},
"Denah":{soal:"Pada denah kamar, gambar kotak besar biasanya menunjukkan ...",jawaban:"Kamar (ruangan)",cara:"Denah digambar dari atas: setiap kotak melambangkan satu ruangan.",pembahasan:"Dengan denah kita dapat melihat letak kamar, pintu, dan perabot tanpa masuk ke ruangan."}
},
ppkn:{
"Pancasila":{soal:"Berapa sila dalam Pancasila dan apa lambang sila pertama?",jawaban:"5 sila; lambang sila pertama adalah bintang",cara:"Hitung sila Pancasila: Ketuhanan, Kemanusiaan, Persatuan, Kerakyatan, Keadilan. Sila 1 dilambangkan bintang.",pembahasan:"Pancasila adalah dasar negara Indonesia yang terdiri dari lima sila."},
"Aturan":{soal:"Membuang sampah pada tempatnya adalah sikap ...",jawaban:"Disiplin (mematuhi aturan)",cara:"Aturan dibuat agar lingkungan bersih dan tertib. Melaksanakannya berarti disiplin.",pembahasan:"Anak yang disiplin selalu mematuhi aturan di rumah dan di sekolah."},
"Gotong royong":{soal:"Membersihkan halaman kelas bersama teman-teman disebut ...",jawaban:"Gotong royong",cara:"Bekerja bersama-sama agar pekerjaan cepat selesai adalah gotong royong.",pembahasan:"Gotong royong mencerminkan sila ketiga Persatuan Indonesia."}
},
ing:{
"Sapaan":{soal:"Apa artinya 'Good morning'?",jawaban:"Selamat pagi",cara:"'Good' artinya baik/selamat dan 'morning' artinya pagi.",pembahasan:"Sapaan pagi hari dalam bahasa Inggris adalah 'Good morning'."},
"Keluarga":{soal:"'Mother' dalam bahasa Inggris artinya ...",jawaban:"Ibu",cara:"Pasangan kata: mother = ibu, father = ayah.",pembahasan:"Keluarga dalam bahasa Inggris: mother (ibu), father (ayah), brother (saudara laki-laki), sister (saudara perempuan)."},
"Warna dan angka":{soal:"Angka 3 dalam bahasa Inggris adalah ... dan warna 🔴 adalah ...",jawaban:"Three dan red",cara:"Hafalkan rangkaian angka: one, two, three. Merah dalam bahasa Inggris adalah red.",pembahasan:"One=1, two=2, three=3. Warna: red merah, blue biru, green hijau, yellow kuning."},
"Benda kelas":{soal:"Benda untuk menulis di kelas dalam bahasa Inggris disebut ...",jawaban:"Pencil",cara:"Pensil digunakan untuk menulis dan menggambar di buku.",pembahasan:"Buku=book, pensil=pencil, tas=bag, kursi=chair, meja=table."}
},
seni:{
"Warna primer":{soal:"Warna merah dicampur kuning menghasilkan warna ...",jawaban:"Oranye",cara:"Warna primer merah, kuning, biru. Merah + kuning = oranye.",pembahasan:"Campuran dua warna primer menghasilkan warna sekunder: oranye, hijau, ungu."},
"Menggambar":{soal:"Langkah pertama menggambar rumah adalah ...",jawaban:"Membuat garis dasar/kerangka sederhana",cara:"Gambar garis untuk dinding, segitiga untuk atap, lalu lengkapi pintunya.",pembahasan:"Menggambar dimulai dari bentuk-bentuk dasar: garis, kotak, segitiga, lingkaran."},
"Musik":{soal:"Alat musik yang dimainkan dengan cara dipukul adalah ...",jawaban:"Drum (gendang)",cara:"Alat pukul menghasilkan bunyi saat dipukul: drum, tamborin, rebana.",pembahasan:"Seruling ditiup, gitar dipetik, drum dipukul. Kenali cara memainkan setiap alat."}
},
pjok:{
"Gerak dasar":{soal:"Berjalan, berlari, dan melompat termasuk gerak ...",jawaban:"Lokomotor (berpindah tempat)",cara:"Gerak lokomotor membuat badan berpindah. Gerak non-lokomotor dilakukan di tempat.",pembahasan:"Contoh non-lokomotor: membungkuk, memutar badan, mengayunkan lengan di tempat."},
"Kebersihan":{soal:"Kita mencuci tangan sebelum makan memakai ...",jawaban:"Air dan sabun",cara:"Sabun membantu membunuh kuman. Cuci tangan 6 langkah selama 20 detik.",pembahasan:"Mencuci tangan dengan sabun mencegah penyakit masuk melalui tangan yang kotor."},
"Pemanasan":{soal:"Sebelum berlari kita harus melakukan ... agar tidak cedera",jawaban:"Pemanasan",cara:"Gerakkan kepala, lengan, dan kaki secara perlahan selama beberapa menit.",pembahasan:"Pemanasan menyiapkan otot dan jantung. Setelah latihan dilakukan pendinginan."}
},
agama:{
"Berdoa":{soal:"Apa yang kita lakukan sebelum mulai belajar?",jawaban:"Berdoa",cara:"Berdoa memohon pertolongan dan keberkahan Tuhan sebelum belajar.",pembahasan:"Berdoa sebelum dan sesudah belajar/makan adalah kebiasaan akhlak terpuji."},
"Akhlak baik":{soal:"Mengatakan yang sebenarnya disebut sikap ...",jawaban:"Jujur",cara:"Jujur berarti berkata benar sesuai kenyataan, tidak berbohong.",pembahasan:"Jujur adalah akhlak terpuji yang membuat orang lain percaya kepada kita."},
"Hormat":{soal:"Kepada siapa kita harus bersikap hormat dan berkata lembut?",jawaban:"Orang tua dan guru",cara:"Orang tua dan guru telah mendidik dan menyayangi kita.",pembahasan:"Menghormati orang tua dan guru adalah perintah agama dan sila pertama Pancasila."}
}
},
sd34:{
mat:{
"Nilai tempat":{soal:"Pada bilangan 4.352, angka 3 bernilai ...",jawaban:"300 (tiga ratus)",cara:"Dari kanan: satuan, puluhan, ratusan, ribuan. Angka 3 menempati tempat ratusan.",pembahasan:"Setiap angka mempunyai nilai berdasarkan tempatnya. 4.352 = 4.000 + 300 + 50 + 2."},
"Kali dan bagi":{soal:"Berapa hasil 8 x 7?",jawaban:"56",cara:"8 x 7 = (8 x 5) + (8 x 2) = 40 + 16 = 56.",pembahasan:"Perkalian dapat dihitung dengan penjumlahan berulang: 7 kelompok berisi 8."},
"Pecahan senilai":{soal:"Pecahan 1/2 senilai dengan ...",jawaban:"2/4 (dan 3/6, 4/8 ...)",cara:"Kalikan pembilang dan penyebut dengan angka yang sama: 1x2/2x2 = 2/4.",pembahasan:"Pecahan senilai nilainya sama walau angka pembilang dan penyebutnya berbeda."},
"Desimal dan persen":{soal:"Ubahlah 0,75 menjadi persen dan pecahan sederhana!",jawaban:"75% dan 3/4",cara:"0,75 = 75/100. Kecilkan dengan membagi 25: 75/100 = 3/4. Persen artinya per seratus.",pembahasan:"0,5 = 50% = 1/2; 0,25 = 25% = 1/4; 0,75 = 75% = 3/4."},
"Diagram batang":{soal:"Diagram batang menunjukkan penjualan: Senin 10, Selasa 15, Rabu 8. Hari apa penjualannya paling banyak?",jawaban:"Selasa (15 batang tertinggi)",cara:"Bandingkan tinggi setiap batang. Batang Selasa paling tinggi.",pembahasan:"Membaca diagram berarti membandingkan tinggi batang untuk menemukan data terbesar/terkecil."}
},
indo:{
"Ide pokok":{soal:"Bacalah paragraf: 'Kucing adalah hewan peliharaan yang lucu. Kucing suka bermain benang dan tidur lama. Banyak orang memelihara kucing di rumah.' Ide pokok paragraf ini adalah ...",jawaban:"Kucing adalah hewan peliharaan yang lucu",cara:"Cari kalimat yang paling umum/inti paragraf. Kalimat pertama memuat gambaran besarnya.",pembahasan:"Ide pokok menjawab pertanyaan: paragraf ini tentang apa? Umumnya berada di awal (deduktif)."},
"Membaca fasih":{soal:"Kenapa membaca harus memperhatikan tanda koma (,) dan titik (.)?",jawaban:"Agar jeda dan intonasi sesuai kalimat",cara:"Koma berarti jeda singkat, titik berarti berhenti. Tanpa jeda yang benar makna kalimat berubah.",pembahasan:"Membaca fasih berarti lafal jelas, intonasi tepat, dan jeda sesuai tanda baca."},
"Sinonim-antonim":{soal:"Tentukan sinonim 'pintar' dan antonim 'rajin'!",jawaban:"Sinonim pintar = pandai; antonim rajin = malas",cara:"Sinonim adalah kata yang maknanya mirip. Antonim adalah lawan kata.",pembahasan:"Contoh lain: cantik = indah; besar lawan kecil; rajin lawan malas."}
},
ipa:{
"Siklus hidup":{soal:"Urutan siklus hidup kupu-kupu yang benar adalah ...",jawaban:"Telur - larva (ulat) - pupa (kepompong) - dewasa",cara:"Kupu-kupu bertelur di daun, menetas menjadi ulat, berpuasa di kepompong, lalu menjadi kupu-kupu dewasa.",pembahasan:"Manusia juga mengalami siklus: bayi, anak, remaja, dewasa, lanjut usia."},
"Perubahan wujud zat":{soal:"Air yang dimasukkan ke freezer berubah menjadi es. Perubahan ini disebut ...",jawaban:"Membeku",cara:"Air cair kehilangan panas menjadi padat (membeku). Kebalikannya mencair/mleleh.",pembahasan:"Perubahan wujud lain: menguap (cair ke gas), mengembun (gas ke cair), menyublim (padat ke gas)."},
"Energi":{soal:"Lampu menyala karena mengubah energi listrik menjadi ...",jawaban:"Cahaya dan panas",cara:"Arus listrik mengalir melalui filamen lampu lalu bercahaya.",pembahasan:"Energi tidak hilang, hanya berubah bentuk: listrik menjadi cahaya dan panas."},
"Peta":{soal:"Pada peta, simbol-simbol dan keterangannya disebut ... dan arah Utara biasanya ke ...",jawaban:"Legenda; ke atas",cara:"Legenda menjelaskan makna simbol pada peta. Arah mata angin membantu menentukan letak.",pembahasan:"Peta yang baik selalu memiliki judul, legenda, skala, dan penunjuk arah."}
},
ips:{
"Profesi dan alam":{soal:"Nelayan bekerja mencari ikan di ... dan petani bekerja di ...",jawaban:"Laut; sawah",cara:"Profesi menyesuaikan keadaan alam tempat tinggalnya.",pembahasan:"Petani di dataran/sawah, nelayan di perairan, pengrajin di desa. Bentang alam menentukan pekerjaan."},
"Uang":{soal:"Untuk apa kita menggunakan uang?",jawaban:"Alat tukar untuk membeli barang dan jasa",cara:"Sebelum uang ada, orang menukar barang dengan barang (barter). Uang memudahkan pertukaran.",pembahasan:"Uang juga berfungsi sebagai satuan hitung: kita dapat membandingkan harga barang."}
},
ppkn:{
"Sila Pancasila":{soal:"Sila yang mengajarkan tentang musyawarah adalah sila ke-...",jawaban:"Sila ke-4 (Kerakyatan):dipimpin oleh hikmat kebijaksanaan",cara:"Lambang sila ke-4 adalah kepala banteng dan bunyi silanya tentang musyawarah.",pembahasan:"Musyawarah adalah cara Indonesia mengambil keputusan bersama secara adil."},
"UUD 1945":{soal:"Konstitusi (hukum dasar) negara Indonesia adalah ...",jawaban:"Undang-Undang Dasar 1945",cara:"UUD 1945 adalah aturan tertinggi yang mengatur cara negara berjalan.",pembahasan:"Semua peraturan di bawahnya tidak boleh bertentangan dengan UUD 1945."},
"Hak dan kewajiban":{soal:"Di rumah, hak anak adalah mendapat kasih sayang. Kewajibannya adalah ...",jawaban:"Membantu orang tua dan menjaga kebersihan (menurut usia)",cara:"Setiap hak selalu disertai kewajiban. Hak tanpa kewajiban menimbulkan masalah.",pembahasan:"Di sekolah hak belajar harus diimbangi kewajiban belajar dengan rajin."}
},
ing:{
"To be":{soal:"Lengkapi: 'She ___ my sister.'",jawaban:"is",cara:"Untuk she/he/it gunakan 'is'. I memakai am, they/we/you memakai are.",pembahasan:"I am, She is, They are. 'She is my sister' artinya 'Dia adalah saudara perempuanku'."},
"A dan an":{soal:"Pilih yang benar: ___ apple / ___ book",jawaban:"an apple; a book",cara:"Kata yang diawali huruf vokal (a,i,u,e,o) memakai 'an'. Bunyi awal apple adalah vokal.",pembahasan:"a book, a pencil (konsonan); an egg, an umbrella (vokal)."},
"Kata jamak":{soal:"Bentuk jamak dari 'book' dan 'baby' adalah ...",jawaban:"books dan babies",cara:"Umumnya tambah -s. Jika berakhiran huruf y didahului konsonan, y menjadi ies.",pembahasan:"one book, two books; one baby, two babies."}
},
seni:{
"Warna sekunder":{soal:"Warna kuning dicampur biru menghasilkan warna ...",jawaban:"Hijau",cara:"Warna primer: merah, kuning, biru. Kuning+biru=hijau, merah+kuning=oranye, biru+merah=ungu.",pembahasan:"Warna sekunder dibuat dari dua warna primer. Campuran ketiganya menjadi cokelat kehitaman."},
"Tari daerah":{soal:"Tari Saman berasal dari daerah ... dan Tari Kecak dari ...",jawaban:"Saman: Aceh; Kecak: Bali",cara:"Ingat ciri khas: Saman adalah tari duduk berkelompok dari Aceh, Kecak dari Bali dengan suara cak.",pembahasan:"Setiap daerah punya kesenian khas. Menghormati budaya daerah adalah sikap baik."},
"Tangga nada":{soal:"Urutan tangga nada yang benar setelah 'fa' adalah ...",jawaban:"sol, la, si, do",cara:"Tangga nada: do re mi fa sol la si do (8 nada).",pembahasan:"Tangga nada digunakan untuk menyanyikan lagu dengan nada yang tepat."}
},
pjok:{
"Olahraga bola":{soal:"Berapa pemain sepak bola dalam satu tim di lapangan?",jawaban:"11 pemain",cara:"Sepak bola: 11 vs 11. Basket 5 vs 5, voli 6 vs 6 (satu tim di lapangan).",pembahasan:"Menghafal jumlah pemain membantu memahami aturan setiap cabang olahraga."},
"Senam lantai":{soal:"Gerakan berguling ke depan di matras disebut ...",jawaban:"Guling depan",cara:"Awali jongkok, tangan menopang, dagu ke dada, lalu badan berguling pelan di matras.",pembahasan:"Senam lantai harus didahului pemanasan dan memakai matras agar aman."},
"Gizi seimbang":{soal:"Zat makanan pembangun tubuh adalah ... dan sumber vitamin C adalah ...",jawaban:"Protein; jeruk (dan buah-buahan lain)",cara:"Protein dari ikan, telur, daging, tahu-tempe. Vitamin C banyak pada jeruk, jambu, tomat.",pembahasan:"Isi piringku: separuh sayur-buah, separuh karbohidrat dan protein, cukup air putih."}
},
agama:{
"Teladan":{soal:"Sifat baik Nabi Muhammad yang dapat kita teladani antara lain ...",jawaban:"Jujur, sabar, penyayang, dan amanah",cara:"Teladan berarti contoh yang baik untuk ditiru dalam kehidupan sehari-hari.",pembahasan:"Tokoh saleh selalu jujur, sabar menghadapi cobaan, dan menyayangi sesama."},
"Toleransi":{soal:"Menghargai teman yang berbeda agama disebut ...",jawaban:"Toleransi",cara:"Kita tidak mengganggu ibadah teman dan hidup rukun walau berbeda keyakinan.",pembahasan:"Toleransi menjaga persatuan. Berbeda bukan berarti bermusuhan."},
"Ibadah":{soal:"Melakukan ibadah sesuai ajaran agama masing-masing secara rutin menunjukkan sikap ...",jawaban:"Taat (ketaatan)",cara:"Ibadah yang rutin melatih kedisiplinan dan kedekatan dengan Tuhan.",pembahasan:"Setiap agama mengajarkan ibadah sebagai bentuk syukur dan ketaatan kepada Tuhan."}
}
},
sd6:{
mat:{
"Nilai tempat":{soal:"Uraikan bilangan 847.392 berdasarkan nilai tempatnya!",jawaban:"800.000 + 40.000 + 7.000 + 300 + 90 + 2",cara:"Sebutkan setiap angka beserta tempatnya: ratusan ribu, puluh ribuan, ribuan, ratusan, puluhan, satuan.",pembahasan:"Penguraian bilangan membantu membandingkan dan mengurutkan bilangan besar."},
"Operasi campuran":{soal:"Hitung 17 + 11 x 3 = ...",jawaban:"50",cara:"Perkalian dikerjakan dulu: 11 x 3 = 33. Lalu 17 + 33 = 50.",pembahasan:"Aturan operasi campuran: kurung, kali/bagi, baru tambah/kurang. Jika dibalik hasilnya 84 (salah)."},
"KPK dan FPB":{soal:"Tentukan KPK dan FPB dari 12 dan 18!",jawaban:"KPK = 36; FPB = 6",cara:"Faktorisasi prima: 12=2x2x3, 18=2x3x3. FPB ambil faktor sama pangkat terkecil (2x3=6). KPK ambil semua faktor pangkat terbesar (2x2x3x3=36).",pembahasan:"KPK berguna menyamakan penyebut waktu, FPB berguna menyederhanakan pecahan."},
"Pecahan campuran":{soal:"Ubahlah 2 1/3 menjadi pecahan biasa, lalu ubah 0,125 menjadi pecahan!",jawaban:"7/3; 0,125 = 1/8",cara:"Pecahan campuran: (2x3+1)/3 = 7/3. 0,125 = 125/1000, perkecil dibagi 125 menjadi 1/8.",pembahasan:"0,5=1/2, 0,25=1/4, 0,75=3/4, 0,125=1/8. Hubungan desimal, pecahan, dan persen harus seimbang."},
"Rasio dan skala":{soal:"Peta berskala 1:1000. Jarak dua kota di peta 5 cm. Berapa jarak sebenarnya?",jawaban:"5.000 cm = 50 m",cara:"Skala 1:1000 artinya 1 cm di peta = 1000 cm asli. 5 x 1000 = 5.000 cm = 50 m.",pembahasan:"Rasio 2:3 berarti ada 5 bagian seluruhnya. Skala membantu menggambar denah besar menjadi kecil."}
},
indo:{
"Ide pokok":{soal:"Paragraf: 'Belajar kelompok membuat pelajaran lebih mudah. Teman dapat saling menjelaskan bagian yang belum dimengerti. Selain itu belajar bersama terasa lebih menyenangkan.' Ide pokoknya adalah ...",jawaban:"Manfaat belajar kelompok",cara:"Kalimat pertama adalah kalimat utama yang paling umum.",pembahasan:"Pola deduktif: ide pokok di awal. Pola induktif: ide pokok di akhir paragraf."},
"Pantun":{soal:"Manakah yang merupakan pantun yang benar?",jawaban:"Baris 1-2 sampiran, baris 3-4 isi, dengan rima akhir a-b-a-b",cara:"Dua baris pertama sampiran, dua baris berikutnya isi. Rima akhir baris 1 dan 3 sama, baris 2 dan 4 sama.",pembahasan:"Contoh: 'Anak udang di tepi rawa (a) / Pulang sekolah langsung belajar (b) / ...' — perhatikan pola rima a-b-a-b nya."},
"Kata baku":{soal:"Manakah penulisan kata yang baku: resiko / risiko, praktek / praktik, apotik / apotek?",jawaban:"risiko, praktik, apotek",cara:"Kata serapan disesuaikan dengan ejaan Bahasa Indonesia baku (PUEBI/KBBI).",pembahasan:"Baku lain: analisis (bukan analisa), sekadar (bukan sekedar), kualitas (bukan kwalitas)."}
},
ipa:{
"Sistem organ":{soal:"Organ apa yang memompa darah ke seluruh tubuh dan tempat pertukaran oksigen?",jawaban:"Jantung (memompa); paru-paru (menukar O2-CO2 di alveolus)",cara:"Jantung berdetak memompa darah. Di paru-paru darah menyerap oksigen dan melepas karbon dioksida.",pembahasan:"Hati menyaring racun, ginjal menyaring darah dan membentuk urine."},
"Fotosintesis":{soal:"Bahan apa saja yang diperlukan tumbuhan untuk fotosintesis dan apa hasilnya?",jawaban:"Karbon dioksida + air + cahaya matahari; hasilnya glukosa dan oksigen",cara:"Daun hijau (klorofil) menangkap cahaya untuk mengubah CO2 dan H2O menjadi makanan (glukosa) dan O2.",pembahasan:"Oksigen hasil fotosintesis sangat penting bagi makhluk hidup untuk bernapas."},
"Listrik":{soal:"Lampu A dan B dirangkai satu jalur. Jika lampu A padam, lampu B ikut padam. Rangkaian ini adalah ...",jawaban:"Rangkaian seri",cara:"Seri: satu jalur aliran listrik. Paralel: bercabang sehingga setiap lampu menyala sendiri.",pembahasan:"Lampu di rumah umumnya dipasang paralel agar menyala independen dan hemat energi."}
},
ips:{
"Pasar dan uang":{soal:"Fungsi uang sebagai alat tukar berarti ...",jawaban:"Kita dapat menukar uang dengan barang yang kita butuhkan tanpa barter",cara:"Barter (tukar barang dengan barang) sulit dilakukan. Uang memudahkan dan diterima umum.",pembahasan:"Fungsi lain uang: satuan hitung untuk membandingkan harga."},
"ASEAN":{soal:"Organisasi negara-negara Asia Tenggara disebut ... Salah satu anggotanya adalah ...",jawaban:"ASEAN; contoh Indonesia, Malaysia, Thailand, Filipina",cara:"ASEAN adalah singkatan Association of Southeast Asian Nations yang beranggotakan negara Asia Tenggara.",pembahasan:"Indonesia adalah salah satu pendiri ASEAN pada 8 Agustus 1967."},
"Sejarah":{soal:"Kapan dan oleh siapa proklamasi kemerdekaan Indonesia dibacakan?",jawaban:"17 Agustus 1945 oleh Ir. Soekarno didampingi Drs. Mohammad Hatta",cara:"Ingat tanggal 17 Agustus sebagai Hari Kemerdekaan setiap tahun.",pembahasan:"Hari Pahlawan 10 November mengenang pertempuran Surabaya; Sumpah Pemuda 28 Oktober adalah hari ikrar pemuda."}
},
ppkn:{
"Pancasila":{soal:"Mengapa Pancasila disebut dasar negara?",jawaban:"Karena menjadi pedoman dan sumber nilai dalam kehidupan berbangsa dan bernegara",cara:"Seluruh aturan dan perilaku bangsa Indonesia harus sesuai dengan nilai kelima sila.",pembahasan:"Pancasila bukan sekadar hafalan: sila 1 Ketuhanan, 2 Kemanusiaan, 3 Persatuan, 4 Kerakyatan, 5 Keadilan sosial."},
"NKRI":{soal:"Apa makna Bhinneka Tunggal Ika?",jawaban:"Berbeda-beda tetapi tetap satu",cara:"Indonesia beragam suku, agama, bahasa, tetapi bersatu sebagai NKRI.",pembahasan:"Semboyan ini tertulis pada lambang Garuda Pancasila dan menjaga persatuan bangsa."}
},
ing:{
"Past tense":{soal:"Ubahlah kalimat 'I go to school yesterday' menjadi bentuk lampau yang benar!",jawaban:"I went to school yesterday",cara:"Kata 'yesterday' menandakan waktu lampau, maka go berubah menjadi went.",pembahasan:"Kata beraturan tambah -ed (play-played). Kata tak beraturan hafal: go-went, eat-ate, see-saw."},
"Present continuous":{soal:"Terjemahkan dan jelaskan: 'She is reading a book now.'",jawaban:"'Dia (perempuan) sedang membaca buku sekarang.'",cara:"Rumus: subject + is/am/are + verb-ing. Kejadian sedang berlangsung sekarang.",pembahasan:"He is playing, They are studying, I am writing. Kata penanda: now, right now."},
"Waktu":{soal:"Apa bahasa Inggris dari kata 'besok', 'kemarin', dan 'hari ini'?",jawaban:"tomorrow, yesterday, today",cara:"yesterday=lampau, today=sekarang, tomorrow=esok hari.",pembahasan:"Kata waktu membantu memilih tense yang tepat dalam kalimat."}
},
seni:{
"Kolase":{soal:"Karya seni yang dibuat dengan menempelkan potongan bahan/paper menjadi gambar disebut ...",jawaban:"Kolase",cara:"Bahan yang ditempel dapat berupa kertas, kain, daun kering, biji-bijian pada bidang gambar.",pembahasan:"Lukisan memakai cat di bidang, kolase memakai bahan tempel. Sketsa adalah gambar awal/kerangka."},
"Dinamik":{soal:"Arti tanda dinamik 'forte' dan 'piano' dalam musik adalah ...",jawaban:"Forte = keras; piano = lembut",cara:"Dinamik mengatur keras-lembutnya bunyi. forte (f), piano (p) dan turunannya.",pembahasan:"Mezzo-forte berarti agak keras, crescendo berarti makin keras secara bertahap."},
"Tokoh musik":{soal:"Siapa pencipta lagu kebangsaan 'Indonesia Raya'?",jawaban:"Wage Rudolf Supratman (W.R. Supratman)",cara:"Lagu ini pertama kali diperdengarkan pada Kongres Pemuda 1928.",pembahasan:"Ibu Sud adalah pencipta lagu anak seperti 'Pelangi-Pelangi'; Ismail Marzuki pencipta banyak lagu perjuangan."}
},
pjok:{
"Atletik":{soal:"Gerakan dasar atletik yang utama disebut ...",jawaban:"Lari, lompat, dan lempar",cara:"Atletik adalah induk semua cabang olahraga karena gerakannya adalah gerak dasar manusia.",pembahasan:"Contoh nomor atletik: lari 100 m, lompat jauh, lempar lembing/cakram."},
"Kebugaran":{soal:"Denyut nadi naik setelah berlari menunjukkan ...",jawaban:"Jantung bekerja lebih kuat memompa darah",cara:"Otot membutuhkan lebih banyak oksigen saat olahraga, sehingga jantung berdetak lebih cepat.",pembahasan:"Kebugaran jasmani dilatih dengan lari, senam, dan permainan secara teratur."},
"Gizi":{soal:"Fungsi protein, karbohidrat, dan vitamin bagi tubuh adalah ...",jawaban:"Protein=pembangun tubuh; karbohidrat=sumber energi; vitamin=pencegah penyakit/penjaga daya tahan",cara:"Ingat isi piringku: karbohidrat (nasi), protein (ikan/telur), sayur-buah, dan air putih.",pembahasan:"Kekurangan zat gizi mengganggu pertumbuhan. Makan beragam makanan sehat setiap hari."}
},
agama:{
"Akhlak karimah":{soal:"Sebutkan dua contoh akhlak terpuji dan dua sifat tercela yang harus dihindari!",jawaban:"Terpuji: jujur, sabar (amanah, pemaaf). Tercela: bohong, curang (dengki, sombong)",cara:"Akhlak terpuji membawa kebaikan; sifat tercela merusak hubungan dengan Tuhan dan sesama.",pembahasan:"Menyontek, menimbun barang saat dibutuhkan, dan berkata kasar termasuk tercela."},
"Kerukunan":{soal:"Mengapa kerukunan antarumat beragama penting?",jawaban:"Agar tercipta persatuan dan kedamaian walau berbeda keyakinan",cara:"Rukun bukan berarti sama. Saling menghormati perbedaan adalah kunci NKRI.",pembahasan:"Contoh rukun: tidak mengganggu ibadah teman, mengucapkan selamat hari raya, tolong-menolong."}
},
}
};
window.getContohMateri = function(stgId, subId, topik){
  var f = faseOf(stgId);
  var bySub = CONTOH[f] && CONTOH[f][subId];
  return (bySub && topik && bySub[topik]) || null;
};
window.CONTOH_MATERI = CONTOH;
window.SUMBER_RESMI = SUMBER_LINK;
window.SUMBER_RESmi = SUMBER_LINK; // alias lama (ejaan tidak konsisten), dipertahankan

/* Latihan mandiri di bagian bawah layar Materi: 3 soal per mapel dari bank yang
   sama dengan quiz (agar mapel selalu sesuai), dengan kunci tersembunyi. */
function escH(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
window.getLatihanMateri = function(stgId, subId){
  try{
    var f = faseOf(stgId);
    var bank = (BANK[f] && BANK[f][subId]) || null;
    if(!bank) return "";
    var items = pick(bank.mc,3,"lat"+stgId+subId).map(function(it,i){
      var opts = [it.a].concat(it.w);
      // acak deterministik berdasar soal
      var seed = 7;
      for(var c=0;c<it.q.length;c++){ seed = (Math.imul(seed,31) + it.q.charCodeAt(c))|0; }
      for(var j=opts.length-1;j>0;j--){ seed=(Math.imul(seed,1664525)+1013904223)|0; var k=Math.floor(((seed>>>0)/4294967296)*(j+1)); var tmp=opts[j]; opts[j]=opts[k]; opts[k]=tmp; }
      var key = String.fromCharCode(65 + opts.indexOf(it.a));
      return {q:it.q, opts:opts, key:key, ans:it.a};
    });
    if(!items.length) return "";
    var html = '<div class="cur-lat"><b>🎯 Latihan dulu — kerjakan tanpa melihat kunci</b>';
    items.forEach(function(it,i){
      html += '<p class="lat-q"><b>'+(i+1)+'. '+escH(it.q)+'</b></p>';
      it.opts.forEach(function(o,oi){
        html += '<label class="lat-opt"><input type="radio" name="lat-'+i+'" value="'+escH(String.fromCharCode(65+oi))+'"> <span>'+String.fromCharCode(65+oi)+'. '+escH(o)+'</span></label>';
      });
      html += '<p class="lat-key" hidden>Kunci '+(i+1)+': <b>'+escH(it.key)+' — '+escH(it.ans)+'</b></p>';
    });
    html += '<button type="button" class="alt lat-show">👀 Lihat kunci jawaban</button></div>';
    return html;
  }catch(e){ return ""; }
};
document.addEventListener("click",function(e){
  var b = e.target.closest && e.target.closest(".lat-show");
  if(!b) return;
  var box = b.closest(".cur-lat");
  if(box){ box.querySelectorAll(".lat-key").forEach(function(k){ k.hidden=false; }); b.textContent="✔ Kunci sudah ditampilkan — lanjut ke Quiz di bawah ya"; b.disabled=true; }
});
})();
