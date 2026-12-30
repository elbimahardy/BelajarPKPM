/* ============================================================
   SOAL BERGAMBAR + TO PREDIKSI 2027 (tingkat lebih sulit)
   Tipe soal: pilihan ganda {t,o,j,p,g}, isian {t,isian,p,g},
   benar/salah {t,bs:[['pernyataan',true]],p,g}.  g = gambar (FIG.*)
   ============================================================ */
(function(){
const F=FIG;
const PQ=(t,P,Q,j,p,g)=>({t,g:(g||'')+F.tabel([['P','Q'],[P,Q]]),o:['P > Q','P < Q','P = Q','Tidak dapat ditentukan'],j,p});
const DS=(t,s1,s2,j,p)=>({t:`${t}\n(1) ${s1}\n(2) ${s2}`,o:['(1) SAJA cukup, (2) saja tidak','(2) SAJA cukup, (1) saja tidak','Keduanya bersama cukup, masing-masing tidak','Masing-masing SAJA sudah cukup','Keduanya bersama tetap tidak cukup'],j,p});
/* kisi satuan: daftar ruas pendek */
const grid=(h,v)=>{ const s=[]; h.forEach(([y,a,b])=>s.push([a,y,b,y])); v.forEach(([x,a,b])=>s.push([x,a,x,b])); return s; };
const KISI25=grid([[0,0,4],[1,0,4],[2,0,4],[3,0,2],[4,0,2]],[[0,0,4],[1,0,1],[1,2,4],[2,0,4],[3,1,2],[4,0,2]]);
const KISI27=grid([[0,0,3],[1,0,4],[2,0,2],[2,3,4],[3,0,4]],[[0,0,3],[1,0,1],[1,2,3],[2,0,3],[3,0,3],[4,1,3]]);
window.KISI={KISI25,KISI27};

/* ---------- tambahan kuis bergambar per bab ---------- */
const add=(id,list)=>{ const c=MATERI.find(x=>x.id===id); c.kuis.push(...list); };
add('pk9',[{t:'Perhatikan gambar (model soal 2025). Ada berapa persegi seluruhnya?',g:F.kisi(KISI25),o:['12','13','11','14'],p:'8 persegi 1×1 dan 4 persegi 2×2. Perhatikan ruas yang hilang di tengah kiri.'},
  {t:'Luas segitiga KLM pada gambar?',g:F.koordinat([['K',2,3],['L',8,3],['M',6,8]],[[0,1],[1,2],[2,0]],[0,10,0,10]),o:['15','30','18','12'],p:'Alas 6, tinggi 5.'}]);
add('pk10',[{t:'Sudut pusat AOB = 140°. Sudut keliling ACB = ?',g:F.sudutLingkaran('140°','?'),o:['70°','140°','280°','40°'],p:'Setengah sudut pusat.'}]);
add('pk11',[{t:'Kubus rusuk 8. P di tengah FG. Jarak A ke P?',g:F.kubus([['P','F','G']]),o:['12','8√2','10','8√3'],p:'√(64 + 16 + 64) = 12.'}]);
add('pk4',[{t:'Kotak operasi dibaca searah panah baris dan kolom. Nilai P?',g:F.operasi(['18','÷','P','=','3','×','4','=','12','=','4','+','8','=','10','−']),o:['6','3','9','54'],p:'Sisi atas: 18 ÷ P = 3.'}]);
add('pk6',[{t:'Grafik berikut adalah y = a(x + 1)(x − 3). Nilai a?',g:F.kurva([x=>-(x+1)*(x-3)],[-2,5,-4,5],[[0,3,'(0, 3)'],[-1,0,'−1'],[3,0,'3']]),o:['−1','1','−3','3'],p:'a × 1 × (−3) = 3.'}]);
add('pk14',[{t:'Median penjualan pada diagram?',g:F.batang('Buku terjual',['Sen','Sel','Rab','Kam','Jum'],[12,20,16,24,14],24),o:['16','14','20','17,2'],p:'Urut: 12,14,16,20,24.'}]);
add('pk15',[{t:'Total peserta 200 orang. Berapa peserta dari RW yang persentasenya di bawah 20%?',g:F.pie('Peserta senam',[['RW 1',17],['RW 2',13],['RW 3',19],['RW 4',23],['RW 5',28]]),o:['98','102','96','49'],p:'(17 + 13 + 19)% × 200 = 98.'}]);
add('pm1',[{t:'Enam kursi melingkar. D sudah duduk di posisi atas. E harus berseberangan dengan D. Di kursi mana E?',g:F.meja(['D','1','2','3','4','5']),o:['Kursi 3','Kursi 2','Kursi 1','Kursi 5'],p:'Seberang = selisih setengah lingkaran.'}]);
add('pm2',[{t:'Segitiga terluar luasnya 800 m². Jumlah luas semua segitiga bersarang (tak hingga)?',g:F.segitigaBersarang('40 m',4),o:['3.200/3 m²','1.600 m²','1.000 m²','1.200 m²'],p:'800 / (1 − ¼).'}]);
add('pm3',[{t:'Panjang bayangan anak pada gambar?',g:F.lampu('4 m','1 m',3,'','','3 m'),o:['1 m','0,75 m','1,5 m','3 m'],p:'b/(3+b) = 1/4.'},
  {t:'AB = 14, CD = 8. Perbandingan luas segitiga APB : CPD?',g:F.trapesium('8 cm','14 cm'),o:['49 : 16','7 : 4','14 : 8','4 : 7'],p:'(7/4)².'}]);
add('pm4',[{t:'Gudang awalnya kosong. Stok akhir hari Rabu?',g:F.garis('Gula (kuintal)',['Sen','Sel','Rab'],[['Masuk',[8,14,9]],['Terjual',[4,12,8]]],16),o:['7','1','31','9'],p:'4 + 2 + 1.'}]);

/* ---------- TO PREDIKSI 2027 ---------- */
const old={PK:BANK_TO.PK,PM:BANK_TO.PM};
old.PK.nama='Pemanasan PK'; old.PM.nama='Pemanasan PM';
const PK27={nama:'TO Prediksi 2027 · PK', menit:40, catatan:'Level lebih sulit dari tahun lalu. Siapkan kertas coret-coretan.', soal:[
 {t:'[x) didefinisikan: (x + 5)/2 jika x ganjil; x² − 1 jika x genap tak negatif; 3 − x jika x genap negatif. Nilai [[3) − [4)) + [[2) − [5)) = …',o:['−3','2','5','8','−8'],j:1,p:'[3)=4, [4)=15, [−11)=−3. [2)=3, [5)=5, [−2)=5. Jumlah 2.'},
 {t:'Jumlah semua bilangan tiga angka yang bersisa 3 jika dibagi 5, bersisa 4 jika dibagi 7, dan bersisa 5 jika dibagi 9 adalah …',isian:'1419',p:'2n − 1 habis dibagi 5, 7, 9 → n = 158 + 315k: 158, 473, 788.'},
 {t:'Banyak persegi (semua ukuran) pada gambar adalah …',g:F.kisi(KISI27),isian:'11',p:'Ukuran 1×1 ada 7, ukuran 2×2 ada 3, ukuran 3×3 ada 1. Perhatikan ruas yang hilang.'},
 {t:'Peserta lomba 300 orang. Seperempat dari gabungan kelompok yang persentasenya di bawah 20% pindah ke kelompok E. Banyak anggota E sekarang adalah …',g:F.pie('Peserta lomba',[['A',12],['B',18],['C',26],['D',14],['E',30]]),o:['90','101','112','123','132'],j:3,p:'Di bawah 20%: 12+18+14 = 44%. Seperempatnya 11%, E = 41% × 300 = 123.'},
 {t:'Setiap sisi kotak adalah satu operasi (atas dan bawah dibaca ke kanan, kiri dan kanan dibaca ke bawah). R adalah operator. Nilai Q R (P × P) = …',g:F.operasi(['24','÷','P','=','6','×','3','=','18','=','3','R','Q','=','9','−']),o:['1','19','31','60','240'],j:2,p:'P = 4, Q = 24 − 9 = 15, 15 R 3 = 18 → R = +. 15 + 16 = 31.'},
 PQ('a ⊙ b = ab − a + 2b, dan 2 < x < 5.','x ⊙ 3','3 ⊙ x',3,'P = 2x + 6, Q = 5x − 3. Sama saat x = 3, jadi hasilnya bisa berbeda-beda.'),
 DS('a dan b bilangan asli. Apakah a × b ganjil?','a + b genap.','3a + 2b ganjil.',2,'(2) memberi a ganjil. Bersama (1), b juga ganjil.'),
 {t:'f(x) = ax + b dengan a > 0 dan f(f(x)) = 9x + 8. Nilai f⁻¹(29) = …',o:['7','8','9','11','89'],j:2,p:'a = 3, b = 2. 3x + 2 = 29.'},
 {t:'f memenuhi 2ˣ + 1 < f(x) < x² + 6 untuk x bulat positif ≤ 4. Nilai yang MUNGKIN untuk f(3): (1) 10, (2) 9, (3) 14, (4) 15.',o:['(1), (2), (3)','(1) dan (3)','(2) dan (4)','(4) saja','semua'],j:1,p:'9 < f(3) < 15.'},
 {t:'Grafik fungsi kuadrat y = f(x) seperti gambar. Nilai f(5) = …',g:F.kurva([x=>-(x+1)*(x-3)],[-2,5,-4,5],[[0,3,'(0, 3)'],[-1,0,'−1'],[3,0,'3']]),isian:'-12',p:'f(x) = −(x+1)(x−3), f(5) = −12.'},
 {t:'Hasil kali semua nilai m agar garis y = mx − 1 menyinggung parabola y = x² + 3 adalah …',isian:'-16',p:'x² − mx + 4 = 0, D = m² − 16 = 0 → m = ±4.'},
 {t:'2x + 3y + z = 22 dan x + y + z = 11. Nilai 3x + 5y + z = …',isian:'33',p:'2 × persamaan pertama − persamaan kedua.'},
 {t:'Gaji A naik Rp200.000 tiap tahun dan gaji B naik Rp300.000 tiap tahun. Tiga tahun lalu gaji A dua kali gaji B. Jika sekarang gaji A Rp5.000.000, gaji B dua tahun lagi adalah …',o:['Rp3.100.000','Rp3.400.000','Rp3.700.000','Rp4.000.000','Rp4.400.000'],j:2,p:'Dulu A 4,4 jt, B 2,2 jt. Lima tahun kemudian: 2,2 + 1,5 = 3,7 jt.'},
 {t:'Segitiga PQR siku-siku di Q dengan cos P = 2/3. Tentukan benar atau salah.',bs:[['sin P = √5/3',true],['tan R = 2/√5',true],['sin R > cos R',false],['tan P = √5/2',true]],p:'PQ = 2, PR = 3, QR = √5. sin R = 2/3 < cos R = √5/3.'},
 {t:'Luas segitiga ABC pada bidang koordinat berikut adalah …',g:F.koordinat([['A',1,1],['B',7,3],['C',3,7]],[[0,1],[1,2],[2,0]],[0,9,0,8]),o:['12','14','16','18','20'],j:2,p:'Kotak 36 dikurangi tiga segitiga siku: 36 − 6 − 8 − 6 = 16.'},
 PQ('ABCD persegi panjang 8 × 5 dan E titik sebarang pada CD.','Luas △ABE','Luas △ADE + luas △BCE',2,'Luas ABE selalu setengah persegi panjang, sisanya juga setengah.'),
 {t:'Pada gambar, ∠AOB = (3y + 10)° dan ∠ACB = (y + 20)°. Besar ∠ACB dalam derajat adalah …',g:F.sudutLingkaran('(3y+10)°','(y+20)°'),isian:'50',p:'3y + 10 = 2(y + 20) → y = 30.'},
 {t:'Jari-jari lingkaran sepusat mengikuti suatu pola. Keliling lingkaran kelima (berikutnya) adalah …',g:F.sepusat([[100,'100'],[46,'46'],[28,'28'],[22,'22']]),o:['36π','38π','40π','42π','44π'],j:2,p:'Selisih 54, 18, 6, berikutnya 2 → r = 20.'},
 {t:'Kubus ABCD.EFGH berusuk 4, P titik tengah FG. Jarak A ke P = …',g:F.kubus([['P','F','G']]),o:['4√2','5','6','4√3','2√10'],j:2,p:'√(16 + 4 + 16) = 6.'},
 PQ('Barisan geometri dengan rasio negatif dan suku pertama negatif.','U₂₀₂₆','U₂₀₂₇',0,'Suku bernomor genap positif, bernomor ganjil negatif.'),
 {t:'Bola dijatuhkan dari 12 m dan setiap kali memantul setinggi 2/3 tinggi sebelumnya. Panjang seluruh lintasan sampai berhenti (meter) adalah …',isian:'60',p:'12 + 2 × 8/(1 − 2/3) = 60.'},
 {t:'Banyak bilangan genap 4 angka berbeda yang lebih dari 3000, disusun dari angka 0, 1, 2, 3, 4, 5, 6, adalah …',isian:'280',p:'Ribuan 3–6. Ribuan genap (4, 6): 2 × 3 satuan × 5 × 4 = 120. Ribuan ganjil (3, 5): 2 × 4 × 5 × 4 = 160. Total 280.'},
 {t:'Kotak berisi 5 bola merah, 4 biru, 3 hijau. Diambil 2 sekaligus. Peluang keduanya berbeda warna adalah …',o:['19/66','1/2','47/66','47/132','3/4'],j:2,p:'1 − (10 + 6 + 3)/66.'},
 {t:'Rata-rata nilai pada tabel adalah 7,3. Nilai x = …',g:F.tabel([['Nilai','6','7','8','9'],['Banyak siswa','4','x','6','2']]),isian:'8',p:'90 + 7x = 7,3(12 + x).'},
 {t:'Perhatikan diagram, lalu tentukan benar atau salah.',g:F.batang('Buku terjual',['Sen','Sel','Rab','Kam','Jum'],[12,18,15,21,14],24),bs:[['Rata-rata penjualan 16 buku',true],['Median penjualan 15 buku',true],['Jangkauan penjualan 9 buku',true],['Penjualan Kamis 30% lebih banyak dari Selasa',false]],p:'Total 80, rata-rata 16. 21/18 hanya naik sekitar 16,7%.'},
 {t:'Harga modal dinaikkan 25%, lalu diberi diskon d%. Toko masih untung 5%. Nilai d = …',o:['16','18','20','22','25'],j:0,p:'1,25 × (1 − d) = 1,05.'},
 {t:'Jika 4ˣ = 27 dan 9ʸ = 8, maka xy = …',o:['3/2','2','9/4','3','4'],j:2,p:'2^(2x) = 3³ dan 3^(2y) = 2³ → 4xy = 9.'},
 PQ('Bandingkan.','√(7 + 4√3) − √3','2',2,'7 + 4√3 = (2 + √3)².'),
 {t:'Dua bilangan memiliki FPB 12 dan KPK 360. Jika salah satunya 72, bilangan lainnya …',isian:'60',p:'12 × 360 ÷ 72.'},
 {t:'Persegi dibuat di dalam lingkaran berjari-jari 7 cm (π = 22/7). Luas daerah di dalam lingkaran tetapi di luar persegi adalah … cm².',g:'<figure class="fig"><svg viewBox="0 0 200 200" style="max-width:200px" role="img" aria-label="Persegi di dalam lingkaran berjari-jari 7"><circle cx="100" cy="100" r="85" fill="#cfe0ff" stroke="#17244a" stroke-width="2.5"/><rect x="40" y="40" width="120" height="120" fill="#fff" stroke="#17244a" stroke-width="2.5"/><line x1="100" y1="100" x2="185" y2="100" stroke="#ff5d73" stroke-width="3"/><text x="140" y="94" font-weight="800" text-anchor="middle">7</text></svg></figure>',o:['42','49','56','77','105'],j:2,p:'154 − 98 = 56.'}
]};
const PM27={nama:'TO Prediksi 2027 · PM', menit:40, catatan:'Cerita panjang dan bergambar, seperti ujian asli tapi lebih menantang.', soal:[
 {t:'OSIS terdiri dari 8 laki-laki dan 7 perempuan. Akan dipilih ketua, wakil, dan sekretaris. Sekretaris harus perempuan, sedangkan ketua dan wakil harus berbeda jenis kelamin. Banyak cara memilihnya …',isian:'672',p:'7 sekretaris × (8 × 6 × 2).'},
 {t:'Dari 15 pengurus tadi (8 laki-laki, 7 perempuan) dipilih 4 penyanyi acak. Peluang sedikitnya 3 perempuan adalah …',o:['1/39','2/13','3/13','4/13','1/3'],j:2,p:'(C(7,3)×8 + C(7,4)) / C(15,4) = 315/1365.'},
 {t:'Enam orang A–F duduk di meja bundar. A harus bersebelahan dengan B, dan C tidak boleh berseberangan dengan D. Banyak susunan …',g:F.meja(['?','?','?','?','?','?']),isian:'40',p:'A dan B bersebelahan: 2 × 4! = 48. Kurangi yang C–D berseberangan (8). Hasil 40.'},
 {t:'Tinggi pohon pada awal tahun ke-1, 2, 3 adalah 200, 248, dan 284 cm. Pertambahannya membentuk barisan geometri. Pada awal tahun ke berapa tingginya pertama kali melebihi 340 cm?',isian:'6',p:'Tₙ = 200 + 192(1 − (¾)ⁿ⁻¹). Tahun 5 ≈ 331, tahun 6 ≈ 346.'},
 {t:'Program lari: pekan 1 sejauh 3 km, tiap pekan bertambah 0,4 km, tetapi tidak boleh lebih dari 8 km (kalau melewati, tetap 8 km). Total jarak 20 pekan …',g:F.tabel([['Pekan','1','2','3','4','…'],['Jarak (km)','3','3,4','3,8','4,2','…']]),o:['120,0 km','126,2 km','128,4 km','136,0 km','160,0 km'],j:1,p:'Pekan 1–13: 70,2 km. Pekan 14–20: 7 × 8 = 56.'},
 {t:'Lampu setinggi 5 m, anak setinggi 1,5 m berjalan menjauhi tiang 1,4 m per detik. Panjang bayangannya bertambah … meter per detik.',g:F.lampu('5 m','1,5 m',7,'','','d'),isian:'0,6',p:'b = 1,5d/3,5 = 3d/7. 3/7 × 1,4 = 0,6.'},
 {t:'Karton persegi sisi 40 cm berjarak 1 m dari lampu titik. Dinding berjarak 2,5 m dari lampu dan sejajar karton. Luas bayangan di dinding …',o:['0,25 m²','0,4 m²','0,64 m²','1 m²','2,5 m²'],j:3,p:'Sisi dikali 2,5 → 1 m.'},
 {t:'Trapesium ABCD dengan AB = 12 cm sejajar CD = 8 cm. Diagonal berpotongan di P. Jika luas △APB = 36 cm², luas trapesium (cm²) …',g:F.trapesium('8 cm','12 cm'),isian:'100',p:'CPD = 16, APD = BPC = 24. Total 100.'},
 {t:'Tangki tabung berisi 25%. Diisi 70 liter per menit sampai 90% penuh (π = 22/7). Waktu yang diperlukan …',g:F.tabung('0,7 m','2 m'),o:['11,0 menit','22,0 menit','28,6 menit','39,6 menit','44,0 menit'],j:2,p:'Volume 3.080 L; 65% = 2.002 L; ÷ 70 = 28,6.'},
 {t:'Stok awal gudang 5 ton. Berdasarkan grafik, stok di gudang paling banyak pada akhir hari …',g:F.garis('Beras masuk dan keluar (ton)',['Sen','Sel','Rab','Kam','Jum','Sab','Min'],[['Masuk',[12,10,15,8,9,14,6]],['Keluar',[9,11,10,12,7,10,11]]],16),o:['Rabu','Kamis','Jumat','Sabtu','Minggu'],j:3,p:'Stok: 8, 7, 12, 8, 10, 14, 9.'},
 {t:'Masih dari grafik gudang (stok awal 5 ton). Tentukan benar atau salah.',g:F.garis('Beras masuk dan keluar (ton)',['Sen','Sel','Rab','Kam','Jum','Sab','Min'],[['Masuk',[12,10,15,8,9,14,6]],['Keluar',[9,11,10,12,7,10,11]]],16),bs:[['Stok turun pada tepat tiga hari',true],['Rata-rata stok akhir harian lebih dari 10 ton',false],['Total beras keluar 70 ton',true]],p:'Turun Selasa, Kamis, Minggu. Rata-rata 68/7 ≈ 9,7.'},
 {t:'Sampah kota 150 ton per hari. Pemerintah menaikkan porsi daur ulang menjadi 1,5 kali semula, seluruhnya diambil dari jatah TPA. Berat sampah yang masih ke TPA …',g:F.pie('Jenis sampah',[['Organik',45],['Plastik',25],['Kertas',20],['Logam',10]])+F.pie('Pengolahan',[['TPA',40],['Kompos',30],['Daur ulang',20],['Bakar',10]]),o:['30 ton','40 ton','45 ton','50 ton','60 ton'],j:2,p:'Daur ulang 20% → 30%, TPA 40% → 30% × 150 = 45.'},
 {t:'Produksi total 400 ton, 15% di antaranya plastik. Tahun depan plastik naik 40% dan produksi total naik 10%. Porsi plastik menjadi sekitar …',o:['16,5%','19,1%','21,0%','25,0%','55,0%'],j:1,p:'84 / 440.'},
 {t:'Tiga paket alat tulis seperti tabel. Harga 1 buku + 1 pena + 1 penggaris …',g:F.tabel([['Paket','Buku','Pena','Penggaris','Harga'],['A','3','2','0','Rp31.000'],['B','1','4','0','Rp27.000'],['C','2','1','3','Rp28.000']]),o:['Rp12.000','Rp13.000','Rp14.000','Rp15.000','Rp17.000'],j:3,p:'Buku 7.000, pena 5.000, penggaris 3.000.'},
 {t:'Dengan harga dari tabel tadi (buku Rp7.000, pena Rp5.000, penggaris Rp3.000), Rina punya Rp100.000. Ia wajib membeli minimal 4 buku dan 3 pena. Banyak barang paling banyak yang bisa dibawa pulang …',isian:'26',p:'Wajib Rp43.000, sisa Rp57.000 → 19 penggaris. 4 + 3 + 19.'},
 {t:'Laptop seharga Rp8.000.000 diskon 15%. Dibayar DP Rp800.000, sisanya dicicil 15 bulan dengan bunga tunggal 9% per tahun. Cicilan per bulan …',o:['Rp400.000','Rp430.000','Rp445.000','Rp460.000','Rp498.000'],j:2,p:'Pokok 6 juta, bunga 675.000. 6.675.000 ÷ 15.'},
 PQ('Masih soal laptop: harga tunai setelah diskon dibandingkan dengan cicilan.','Selisih total bayar cicilan (termasuk DP) dan harga tunai','Rp700.000',1,'Selisihnya hanya bunga: Rp675.000.'),
 {t:'Mobil A berangkat pukul 06.00 dengan 60 km/jam. Mobil B menyusul dari tempat yang sama pukul 07.30 dengan 90 km/jam. B menyusul A pukul …',o:['09.00','09.30','10.00','10.30','11.00'],j:3,p:'Unggul 90 km, selisih 30 km/jam → 3 jam.'},
 {t:'Jarak kota P dan Q 275 km. Ani berangkat dari P pukul 08.00 dengan 70 km/jam. Budi dari Q ke arah P pukul 08.30 dengan 50 km/jam. Mereka berpapasan pukul …',o:['10.00','10.15','10.30','10.45','11.00'],j:2,p:'Setelah 08.30 sisa 240 km, gabungan 120 km/jam → 2 jam.'},
 {t:'Segitiga siku-siku sama kaki bersisi siku 32 cm. Titik tengah sisi dihubungkan terus-menerus. Jumlah luas semua segitiga (termasuk terluar) …',g:F.segitigaBersarang('32 cm',5),o:['512 cm²','640 cm²','2.048/3 cm²','768 cm²','1.024 cm²'],j:2,p:'512 / (1 − ¼).'}
]};
window.BANK_TO={PK27,PM27,PK:old.PK,PM:old.PM};
})();
