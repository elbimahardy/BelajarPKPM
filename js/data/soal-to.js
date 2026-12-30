/* ============================================================
   BANK SOAL TRY OUT  —  tempel soal barumu di sini
   Pilihan ganda : {t:'soal', o:['A','B','C','D','E'], j:1, p:'pembahasan'}
                   (j = nomor jawaban benar, mulai dari 0)
   Isian angka   : {t:'soal', isian:'84', p:'pembahasan'}
   ============================================================ */
window.BANK_TO = {
 PK:{ nama:'Try Out Prediksi PK', menit:20, soal:[
  {t:'Bilangan 7 digit 42a7135 habis dibagi 9. Nilai a?',o:['3','4','5','6','7'],j:2,p:'4+2+a+7+1+3+5 = 22 + a = 27 → a = 5.'},
  {t:'m dibagi 6 bersisa 4 dan dibagi 8 bersisa 6. Sisa m dibagi 24?',o:['10','14','18','20','22'],j:4,p:'Keduanya kurang 2, jadi m = 24k − 2.'},
  {t:'Nilai terkecil k agar 180 × k menjadi bilangan pangkat 6 sempurna?',o:['2⁴×3⁴×5⁵','2²×3²×5⁴','2⁴×3²×5⁵','2²×3⁴×5³','2³×3⁴×5⁵'],j:0,p:'180 = 2²·3²·5¹.'},
  {t:'x = 3²⁰²⁵ + 3²⁰²⁵ + 3²⁰²⁵. √x = ?',o:['3¹⁰¹³','3²⁰²⁵','9¹⁰¹³','√3 × 3¹⁰¹²','3¹⁰¹²'],j:0,p:'x = 3²⁰²⁶.'},
  {t:'a ⊙ b = ab + a − b. P = 3 ⊙ (2 ⊙ 1), Q = (3 ⊙ 2) ⊙ 1.',o:['P > Q','P < Q','P = Q','P = 2Q','Tidak dapat ditentukan'],j:1,p:'P = 9, Q = 13. (Kunci modul menulis P > Q, itu keliru.)'},
  {t:'f(x) = 3x − 1, g(x) = x² − 2. f(g(3)) − g(f(2)) = ?',o:['23','−3','−7','0','5'],j:1,p:'20 − 23 = −3. (Kunci modul menulis −7, itu keliru.)'},
  {t:'Garis y = 2x + k menyinggung y = x² − 4x + 12. k = ?',o:['5','3','−3','−5','0'],j:1,p:'D = 36 − 4(12 − k) = 0.'},
  {t:'Apakah x² − px + q memotong sumbu-x di dua titik? (1) p² − 4q > 0  (2) q < 0',o:['(1) saja cukup','(2) saja cukup','Keduanya bersama baru cukup','Masing-masing cukup','Tidak cukup'],j:3,p:'Keduanya menjamin D > 0.'},
  {t:'3a + 2b + c = 18 dan a + b = 5. 2a + b + c = ?',o:['13','12','10','8','7'],j:0,p:'18 − 5.'},
  {t:'P = 25 − (a−3)² − (b+1)², Q = 26.',o:['P > Q','P < Q','P = Q','Tidak dapat ditentukan'],j:1,p:'P ≤ 25.'},
  {t:'Segitiga DEF siku-siku di E, tan D = 5/12. sin F = ?',o:['5/13','12/13','5/12','13/12','12/5'],j:1,p:'DE/DF = 12/13.'},
  {t:'Jajargenjang PQRS: P(1,2), Q(7,2), R(9,6). Luasnya?',o:['18','24','28','32','36'],j:1,p:'6 × 4.'},
  {t:'Juring bersudut 72° luasnya 20π cm². Keliling lingkaran?',o:['10π','20π','25π','40π','100π'],j:1,p:'r = 10.'},
  {t:'Kubus rusuk 6, M tengah BC. Jarak M ke H?',o:['6','7','8','9','3√5'],j:3,p:'√81.'},
  {t:'P = luas permukaan kubus rusuk r, Q = volume kubus itu.',o:['P > Q','P < Q','P = Q','Tidak dapat ditentukan'],j:3,p:'6r² vs r³, tergantung r.'},
  {t:'Barisan geometri U3 = 12, U6 = −96. Nilai U8?',isian:'-384',p:'r = −2.'},
  {t:'Banyak susunan huruf dari CERDAS dengan vokal tidak berdampingan?',isian:'480',p:'4! × P(5,2).'},
  {t:'Banyak bilangan ratusan ganjil berdigit beda dari 2,3,4,5,7,8?',isian:'60',p:'3 × 5 × 4 = 60. (Kunci modul menulis 40, itu keliru.)'},
  {t:'a, 3, b, 7, c terurut naik; rata-rata 4,6; median 4; modus tunggal 7. a + c = ?',isian:'9',p:'c = 7, a = 2.'},
  {t:'Dua angka berbeda diambil dari {1,2,3,4,5}. Peluang hasil kalinya genap?',o:['3/10','2/5','1/2','3/5','7/10'],j:4,p:'1 − 3/10.'}
 ]},
 PM:{ nama:'Try Out Prediksi PM', menit:25, catatan:'Soal variasi buatan, mengikuti pola soal di modul PM.', soal:[
  {t:'Dari 12 laki-laki dan 8 perempuan dipilih ketua, sekretaris, bendahara. Sekretaris harus perempuan. Banyak cara?',o:['2.736','3.040','6.840','1.368','456'],j:0,p:'8 × 19 × 18 = 2.736.'},
  {t:'Dari 5 laki-laki dan 4 perempuan dipilih 3 orang. Peluang semuanya perempuan?',o:['1/21','4/9','1/84','4/21','2/21'],j:0,p:'C(4,3)/C(9,3) = 4/84.'},
  {t:'Kandang berisi 6 ayam betina dan 4 jantan. Diambil 2. Jika diketahui minimal 1 betina, peluang keduanya betina?',o:['5/13','1/3','5/9','3/5','2/5'],j:0,p:'C(6,2)=15; C(10,2)−C(4,2)=39; 15/39.'},
  {t:'6 orang duduk melingkar, A dan B harus bersebelahan. Banyak susunan?',isian:'48',p:'(5−1)! × 2 = 48.'},
  {t:'Tinggi tanaman akhir minggu 1–4: 40, 58, 70, 78 cm. Jika pola pertambahan berlanjut, tinggi maksimumnya?',o:['94 cm','90 cm','96 cm','100 cm','86 cm'],j:0,p:'Tambahan 18, 12, 8 (r = 2/3): S∞ = 54, 40 + 54 = 94.'},
  {t:'Menabung Rp20.000 di minggu pertama, naik Rp5.000 tiap minggu. Total 12 minggu (rupiah)?',isian:'570000',p:'12/2 × (40.000 + 55.000) = 570.000.'},
  {t:'Kelereng: 3, 5, 9, 15, 23, … Suku ke-8?',isian:'59',p:'Selisih 2,4,6,8,10,12,14 → 23+10+12+14 = 59.'},
  {t:'Lampu 5 m, anak 1,5 m berdiri 7 m dari tiang lampu. Panjang bayangannya?',o:['3 m','2,1 m','3,5 m','2,5 m','4 m'],j:0,p:'1,5/5 = b/(7+b) → b = 3.'},
  {t:'Trapesium AB ∥ CD dengan AB = 10, CD = 6; diagonal bertemu di P. Luas APB : luas CPD?',o:['25 : 9','5 : 3','10 : 6','100 : 9','9 : 25'],j:0,p:'k = 5/3.'},
  {t:'Balok 2 m × 1,5 m × 1 m diisi sampai 60% dengan debit 45 liter/menit. Berapa menit?',isian:'40',p:'3.000 L × 60% = 1.800; ÷45 = 40.'},
  {t:'Stok awal 0. Senin +12 −7, Selasa +9 −11, Rabu +15 −8. Stok Rabu malam?',isian:'10',p:'5, lalu 3, lalu 10.'},
  {t:'Sampah 150 ton: organik 40%. Kompos 12% dari total (semua dari organik). Persentase organik yang tidak dikomposkan?',o:['70%','28%','30%','60%','75%'],j:0,p:'Organik 60, kompos 18, sisa 42 = 70%.'},
  {t:'2 pensil + 3 buku + 1 pulpen = Rp31.000; 1 pensil + 2 pulpen = Rp11.000. Harga 1 pensil + 1 buku + 1 pulpen?',o:['Rp14.000','Rp12.000','Rp15.000','Rp21.000','Rp10.000'],j:0,p:'Jumlahkan: 3(p+b+l) = 42.000.'},
  {t:'Sepeda Rp4.000.000 diskon 10%, DP Rp600.000, bunga tunggal 8%/tahun, 9 bulan. Angsuran per bulan (rupiah)?',isian:'353333',p:'Pokok 3.000.000; bunga 180.000; 3.180.000/9 ≈ 353.333.'},
  {t:'Motor A berangkat pukul 07.00 (40 km/jam), motor B pukul 07.30 (60 km/jam) searah. B menyusul pukul…',o:['08.30','08.00','09.00','08.15','09.30'],j:0,p:'40(t+0,5) = 60t → t = 1 jam setelah 07.30.'}
 ]}
};
