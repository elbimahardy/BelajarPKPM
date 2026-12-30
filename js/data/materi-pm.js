/* ============================================================
   MATERI PENALARAN MATEMATIKA (PM)  —  aman diedit
   Tiap bab: poin (penjelasan), rumus, trik, contoh, kuis.
   Kuis: pilihan PERTAMA di "o" = jawaban benar (diacak otomatis).
   Huruf tebal: **teks**
   ============================================================ */
window.MATERI = window.MATERI || [];
MATERI.push(
{ id:'pm1', jalur:'PM', judul:'Pencacahan & Peluang', ikon:'🎲', warna:'ungu',
  ringkas:'Kursi jabatan, meja bundar, dan ayam yang diambil acak.',
  poin:[
    '**Aturan perkalian:** buat kotak untuk tiap posisi, isi banyak pilihannya, lalu kalikan. Kotak yang punya syarat diisi **paling dulu**.',
    '**Permutasi = urutan penting** (ketua, sekretaris, antrean). **Kombinasi = urutan tidak penting** (milih tim, ambil ayam).',
    '**Meja bundar:** diputar tetap dianggap sama, jadi (n − 1)!.',
    '**Harus sebelahan:** ikat jadi satu paket. **Tidak boleh sebelahan:** susun yang lain dulu, lalu sisipkan di celah.',
    '**Peluang bersyarat:** kalau B sudah pasti terjadi, ruang sampelnya **menyempit** jadi B saja.'
  ],
  rumus:['nPr = n! / (n − r)!','nCr = n! / (r! (n − r)!)','P(A) = n(A) / n(S)','P(A | B) = n(A ∩ B) / n(B)'],
  trik:'Ketemu kata "minimal 1"? Hitung semua dikurangi yang tidak ada sama sekali.',
  contoh:[
    {src:'PM 2025', s:'Ada 15 laki-laki dan 10 perempuan. Dipilih ketua, bendahara, dan sekretaris. Sekretaris harus perempuan. Berapa cara?',
     l:['Isi kotak bersyarat dulu: sekretaris = 10 pilihan.','Ketua: sisa 24 orang.','Bendahara: sisa 23 orang.','10 × 24 × 23 = 5.520.'], a:'5.520 cara'},
    {src:'PM 2025', s:'Dari 25 orang (10 perempuan) dipilih 4 untuk menyanyi. Peluang keempatnya perempuan?',
     l:['Tanpa jabatan, jadi kombinasi.','n(S) = C(25,4) = 12.650.','n(A) = C(10,4) = 210.','210 / 12.650 = 21 / 1.265.'], a:'21/1.265'},
    {src:'PM 2026', s:'16 ayam putih (10 betina, 6 jantan) dan 12 ayam hitam (5 betina, 7 jantan). Dua ayam diambil. Jika diketahui minimal 1 betina, peluang keduanya betina?',
     l:['Total 28 ayam: 15 betina, 13 jantan.','Minimal 1 betina = C(28,2) − C(13,2) = 378 − 78 = 300.','Keduanya betina = C(15,2) = 105.','105 / 300 = 7/20.'], a:'7/20'},
    {src:'PM 2026', s:'6 orang (A–F) duduk melingkar. A dan B bersebelahan, C tidak di sebelah A atau B, D dan E berhadapan. Berapa susunan (putaran dianggap sama)?',
     l:['Kunci D di satu kursi, E otomatis di seberangnya.','A dan B harus menempati satu sisi penuh: 2 pilihan sisi × 2! = 4.','C dan F mengisi sisi satunya: 2! = 2.','4 × 2 = 8.'], a:'8 cara', cat:'Modul berhenti sebelum mengalikan. Hasil 8 sudah dicek dengan menghitung semua susunan.'}
  ],
  kuis:[
    {t:'Memilih 3 orang tim piket (tanpa jabatan) dari 7 orang. Banyak cara?', o:['35','210','21','343'], p:'Tanpa jabatan = kombinasi: C(7,3) = 35.'},
    {t:'5 orang duduk melingkar. Banyak susunan?', o:['24','120','60','25'], p:'(5 − 1)! = 24.'},
    {t:'5 orang berderet, A dan B harus berdampingan. Banyak cara?', o:['48','24','120','12'], p:'Ikat AB: 4! × 2! = 48.'},
    {t:'Dua dadu dilempar. Jika diketahui jumlahnya 8, peluang salah satunya angka 6?', o:['2/5','1/18','11/36','1/3'], p:'Jumlah 8: (2,6)(3,5)(4,4)(5,3)(6,2). Ada 2 dari 5 yang memuat 6.'}
  ]},

{ id:'pm2', jalur:'PM', judul:'Pola, Barisan & Deret', ikon:'📈', warna:'mint',
  ringkas:'Pohon yang tumbuh, balok bertingkat, sampai deret tak hingga.',
  poin:[
    '**Aritmetika:** selisihnya tetap (+b).',
    '**Geometri:** pengalinya tetap (×r).',
    '**Deret tak hingga:** kalau |r| < 1, jumlahnya berhenti di satu angka. Cocok untuk "tinggi maksimum pohon".',
    '**Bertingkat dua:** selisihnya belum tetap, tapi **selisih dari selisih** tetap. Bentuknya Un = An² + Bn + C.',
    '**Pola berbatas:** baca syaratnya, misalnya "setelah lewat 8 km jaraknya tetap".'
  ],
  rumus:['Un = a + (n − 1)b','Sn = n/2 × (a + Un)','Un = a × r^(n−1)','Sn = a(rⁿ − 1)/(r − 1)','S∞ = a / (1 − r),  |r| < 1'],
  trik:'Ditanya rumus Un di pilihan ganda? Tes n = 1 dan n = 2 ke tiap opsi.',
  contoh:[
    {src:'PM 2025', s:'Papan 8×8 diisi 2⁰, 2¹, 2², … berurutan per baris. Berapa isi petak terakhir?',
     l:['Baris ke-n dimulai dari 2^(8n−8).','Cek: n=1 → 2⁰, n=2 → 2⁸. Cocok.','Petak ke-64 berisi 2^(64−1) = 2⁶³.'], a:'2⁶³ (bukan 2⁶⁴!)'},
    {src:'PM 2026', s:'Lari pekan 1 sejauh 2,3 km, naik 0,25 km tiap pekan sampai melebihi 8 km. Mulai pekan ke berapa jaraknya tetap?',
     l:['ln = 2,3 + (n − 1)(0,25) = 0,25n + 2,05.','0,25n + 2,05 > 8 → n > 23,8.','Jadi pekan ke-24 (8,05 km).'], a:'Pekan ke-24'},
    {src:'PM 2026', s:'Tinggi pohon akhir tahun 1–5: 150, 214, 262, 298, 325 cm. Berapa tinggi maksimumnya?',
     l:['Pertambahan: 64, 48, 36, 27 → rasio 3/4.','S∞ = 64 / (1 − 3/4) = 256.','150 + 256 = 406 cm.'], a:'406 cm'},
    {src:'PM 2026', s:'Kelereng: 2, 3, 5, 8, 12, … Rumus suku ke-n?',
     l:['Selisih: 1, 2, 3, 4 → selisih kedua tetap 1.','Kn = n²/2 − n/2 + 2.','Cek n=1,2,3: 2, 3, 5. Cocok.'], a:'Kn = n²/2 − n/2 + 2'}
  ],
  kuis:[
    {t:'Barisan 4, 9, 14, … Suku ke-20?', o:['99','104','94','100'], p:'4 + 19 × 5 = 99.'},
    {t:'Deret 12 + 6 + 3 + … tak hingga bernilai…', o:['24','18','21','36'], p:'12 / (1 − 1/2) = 24.'},
    {t:'Barisan 1, 4, 9, 16, 25. Selisih tingkat duanya?', o:['2','3','1','5'], p:'Selisih 3,5,7,9 → selisih kedua 2.'},
    {t:'Barisan 3, 6, 12, … Jumlah 5 suku pertama?', o:['93','96','48','90'], p:'3(2⁵ − 1)/(2 − 1) = 93.'}
  ]},

{ id:'pm3', jalur:'PM', judul:'Geometri & Bayangan', ikon:'💡', warna:'kuning',
  ringkas:'Nyalakan lampu, geser bendanya, lihat bayangannya memanjang.',
  poin:[
    '**Tripel wajib hafal:** (3,4,5), (5,12,13), (8,15,17), (7,24,25) dan kelipatannya.',
    '**Sebangun:** sisi yang bersesuaian punya perbandingan sama (k).',
    'Kalau perbandingan sisinya k, **perbandingan luasnya k²**.',
    '**Trapesium:** dua diagonal membentuk segitiga atas dan bawah yang sebangun.',
    '**Debit:** waktu = volume yang diisi ÷ debit. Ingat 1 m³ = 1.000 liter.',
    '**Silinder paling hemat bahan:** tinggi = diameter.'
  ],
  rumus:['tinggi benda / tinggi lampu = bayangan / (jarak + bayangan)','Luas₁ / Luas₂ = k²','V = luas alas × tinggi','t = volume ÷ debit'],
  trik:'Sebelum menghitung, gambar ulang jadi dua segitiga. Hampir selalu sebangun.',
  contoh:[
    {src:'PM 2025', s:'Lampu setinggi 4 m menyinari meja datar. Sisi meja AB = 1 m, sisi bayangannya di lantai 5/3 m. Berapa tinggi meja?',
     l:['Perbandingan meja : bayangan = 3 : 5.','Jarak lampu ke meja = 3/5 × 4 = 2,4 m.','Tinggi meja = 4 − 2,4 = 1,6 m.'], a:'1,6 m'},
    {src:'PM 2025', s:'Lanjutan: luas meja 0,5 m². Luas bayangannya?',
     l:['Rasio sisi 5/3 → rasio luas 25/9.','0,5 × 25/9 = 25/18 m².'], a:'1 7/18 m²'},
    {src:'PM 2026', s:'Trapesium sama kaki: AB = 12 m, CD = 6 m, tinggi 4 m. Panjang kaki AD dan diagonal AC?',
     l:['Proyeksi kaki di alas = (12 − 6)/2 = 3.','AD = 5 (tripel 3-4-5).','Jarak mendatar A ke C = 3 + 6 = 9.','AC = √(81 + 16) = √97.'], a:'AD = 5 m, AC = √97 m'},
    {src:'PM 2026', s:'Trapesium AB = 14, CD = 8, diagonal berpotongan di P. Luas APB : luas CPD?',
     l:['APB sebangun CPD, k = 14 : 8 = 7 : 4.','Luas = k² = 49 : 16.'], a:'49 : 16'},
    {src:'PM 2026', s:'Tangki silinder diameter 2,8 m, tinggi 4 m, diisi 80% dengan debit 500 liter/menit. Berapa menit?',
     l:['V = 22/7 × 1,4² × 4 = 24,64 m³ = 24.640 liter.','80% = 19.712 liter.','19.712 ÷ 500 = 39,424.'], a:'39,424 menit'}
  ],
  kuis:[
    {t:'Tiang 2 m berbayang 3 m. Di waktu yang sama pohon berbayang 12 m. Tinggi pohon?', o:['8 m','18 m','6 m','9 m'], p:'2/3 = t/12 → t = 8.'},
    {t:'Dua persegi sebangun dengan sisi 2 : 3. Perbandingan luasnya?', o:['4 : 9','2 : 3','8 : 27','4 : 6'], p:'Luas = k².'},
    {t:'Bak 0,6 m³ diisi 12 liter/menit. Waktunya?', o:['50 menit','5 menit','72 menit','20 menit'], p:'600 liter ÷ 12 = 50.'}
  ]},

{ id:'pm4', jalur:'PM', judul:'Statistika & Diagram', ikon:'📊', warna:'koral',
  ringkas:'Jadi manajer gudang: atur pasokan, pantau stok, baca pie chart.',
  poin:[
    '**Mean:** jumlah data ÷ banyak data.',
    '**Stok akhir = sisa kemarin + pasokan − terjual.** Sisa kemarin jangan lupa!',
    '**Pie chart ganda:** ubah dulu persen jadi angka nyata (ton, kg, orang).',
    '**Naik p%:** nilai baru = lama × (1 + p%). Kalau total ikut berubah, pembaginya juga berubah.'
  ],
  rumus:['x̄ = Σx / n','stok = sisa + masuk − keluar','nilai = persen × total','baru = lama × (1 + p%)'],
  trik:'Baca pertanyaannya dulu, baru cari angkanya di grafik.',
  contoh:[
    {src:'PM 2025', s:'Gula (kuintal): Senin masuk 8 jual 4; Selasa masuk 14 jual 12; Rabu masuk 9 jual 8; Kamis masuk 10 jual 12. Hari apa sisa stok terbanyak?',
     l:['Senin: 8 − 4 = 4.','Selasa: 4 + 14 − 12 = 6.','Rabu: 6 + 9 − 8 = 7.','Kamis: 7 + 10 − 12 = 5.'], a:'Rabu (7 kuintal)'},
    {src:'PM 2025', s:'Penjualan gula seminggu: 4, 12, 8, 12, 8, 14, 12 kuintal. Harga Rp150.000/kuintal, biaya operasional 40% omzet. Untungnya?',
     l:['Total terjual 70 kuintal.','Omzet = 70 × 150.000 = 10.500.000.','Biaya 40% = 4.200.000.','Untung = 6.300.000.'], a:'Rp6,3 juta'},
    {src:'PM 2026', s:'Sampah 120 ton: organik 40%. Pengomposan 10% dari total, semuanya dari organik. Berapa persen organik yang TIDAK dikomposkan?',
     l:['Organik = 48 ton.','Kompos = 12 ton.','Sisa 36 ton → 36/48 = 75%.'], a:'75%'},
    {src:'PM 2026', s:'Sampah 200 kg: plastik 25%. Dari seluruh sampah, 50% didaur ulang (anggap merata untuk tiap jenis). Target daur ulang plastik 60%. Tambahan plastik yang harus didaur ulang?', l:['Plastik = 25% × 200 = 50 kg.','Sekarang didaur ulang 50% = 25 kg.','Target 60% = 30 kg.','Tambahan 30 − 25 = 5 kg.'], a:'5 kg'}
  ],
  kuis:[
    {t:'Sisa kemarin 5, masuk 9, terjual 11. Stok hari ini?', o:['3','7','−2','25'], p:'5 + 9 − 11 = 3.'},
    {t:'Dari 80 siswa, 35% suka matematika. Banyaknya?', o:['28','35','45','24'], p:'35% × 80 = 28.'},
    {t:'Nilai 200 naik 15%. Nilai barunya?', o:['230','215','260','170'], p:'200 × 1,15 = 230.'}
  ]},

{ id:'pm5', jalur:'PM', judul:'SPLDV/SPLTV & Campuran', ikon:'🧺', warna:'biru',
  ringkas:'Gabungkan paket belanja sampai dapat yang ditanyakan.',
  poin:[
    'Pakai huruf depan benda: k = kayu, t = tembok, b = besi.',
    '**Coba jumlahkan/kurangkan persamaan dulu.** Sering yang ditanya langsung muncul tanpa cari satu-satu.',
    '**Mau barang sebanyak mungkin dengan budget tetap?** Beli yang termurah sebanyak-banyaknya (setelah syarat wajib terpenuhi).'
  ],
  rumus:['(1) + (2) → gabungan','(1) − m × (2) → hilangkan variabel'],
  trik:'Lihat koefisien yang ditanya, lalu "masak" persamaan sampai koefisiennya sama.',
  contoh:[
    {src:'PM 2026', s:'2k + 3t + b = 318.000 dan k + 2b = 102.000. Berapa k + t + b?',
     l:['Jumlahkan: 3k + 3t + 3b = 420.000.','Bagi 3.'], a:'Rp140.000'},
    {src:'PM 2026', s:'Dari persamaan yang sama, berapa t − b?',
     l:['(1) − 2×(2): 3t − 3b = 114.000.','Bagi 3.'], a:'Rp38.000'},
    {src:'PM 2026', s:'3a + 2s + i = 440.000; 2a + 2s + i = 350.000; s = i + 10.000. Harga 1 kg masing-masing dijumlah?',
     l:['(1) − (2): a = 90.000.','2s + i = 170.000.','2(i + 10.000) + i = 170.000 → i = 50.000, s = 60.000.','90 + 60 + 50 = 200 ribu.'], a:'Rp200.000'}
  ],
  kuis:[
    {t:'2a + b = 11 dan a + 2b = 10. Berapa a + b?', o:['7','21','1','3'], p:'Jumlahkan: 3a + 3b = 21.'},
    {t:'Harga 1 apel + 1 jeruk Rp7.000; 2 apel + 1 jeruk Rp11.000. Harga apel?', o:['Rp4.000','Rp3.000','Rp5.000','Rp2.000'], p:'Selisihnya 1 apel.'},
    {t:'Budget Rp50.000. Permen Rp2.000 dan cokelat Rp7.000, wajib beli minimal 2 cokelat. Jumlah barang maksimal?', o:['20','25','19','18'], p:'2 cokelat = 14.000, sisa 36.000 → 18 permen. Total 20.'}
  ]},

{ id:'pm6', jalur:'PM', judul:'Aritmetika Sosial & Gerak', ikon:'🏎️', warna:'oranye',
  ringkas:'Hitung cicilan HP, lalu balapan susul-menyusul.',
  poin:[
    '**Harga bersih** = harga awal × (100% − diskon).',
    '**Pokok utang** = harga bersih − DP.',
    '**Bunga tunggal** dihitung dari pokok utang, sebanding lamanya.',
    'Angsuran yang turun tetap membentuk **deret aritmetika**.',
    '**Menyusul** artinya jarak tempuh keduanya sama. Yang berangkat belakangan punya waktu lebih sedikit.'
  ],
  rumus:['bunga = pokok × %/tahun × bulan/12','angsuran = (pokok + bunga) ÷ bulan','s = v × t','v₁(t + Δt) = v₂ × t'],
  trik:'Tulis "waktu si duluan = t + jeda". Hampir semua soal susul selesai dari situ.',
  contoh:[
    {src:'PM 2026', s:'HP Rp10.000.000 diskon 20%, DP 10% dari harga resmi, bunga tunggal 6%/tahun, 20 bulan. Angsuran per bulan?',
     l:['Harga bersih 8.000.000.','DP 1.000.000 → pokok 7.000.000.','Bunga = 7.000.000 × 6% × 20/12 = 700.000.','7.700.000 ÷ 20 = 385.000.'], a:'Rp385.000'},
    {src:'PM 2026', s:'Cara lain: angsuran 1.400.000, 1.300.000, …, 100.000 (14 kali). Totalnya?',
     l:['S = 14/2 × (1.400.000 + 100.000).','= 7 × 1.500.000 = 10.500.000.'], a:'Rp10.500.000 (lebih mahal dari harga resmi)'},
    {src:'Latihan variasi', s:'Kecepatan X : Y = 5 : 7, dengan X = 50 km/jam. Y menambah 20 km/jam tapi berangkat 2 jam setelah X. Setelah berapa jam Y menyusul?',
     l:['X = 50, Y = 70 + 20 = 90.','50(t + 2) = 90t.','40t = 100 → t = 2,5.'], a:'2,5 jam setelah Y berangkat', cat:'Soal asli di modul tidak lengkap (nilai kecepatan tidak ada), jadi angkanya dilengkapi.'}
  ],
  kuis:[
    {t:'Harga Rp250.000 diskon 30%. Harga bayar?', o:['Rp175.000','Rp220.000','Rp75.000','Rp180.000'], p:'250.000 × 70%.'},
    {t:'Pokok Rp2.400.000, bunga tunggal 10%/tahun, 6 bulan. Bunganya?', o:['Rp120.000','Rp240.000','Rp60.000','Rp144.000'], p:'2.400.000 × 10% × 6/12.'},
    {t:'A berjalan 40 km/jam. 1 jam kemudian B menyusul 60 km/jam. B menyusul setelah…', o:['2 jam','1 jam','3 jam','1,5 jam'], p:'40(t + 1) = 60t → t = 2.'}
  ]}
);
